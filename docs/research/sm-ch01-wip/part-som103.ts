import type { Block, Lesson } from '../../../src/data/library/types'

/* part-som103 — seat 1.3 'Stress on the Oblique Plane' (ENG RUN 21).
 * Every number rides the 134 GREEN pins of scripts/pin_check_sm1.py at the
 * pinned rounding exactly (sigma0 = 200 MPa, the handoff rod; the theta
 * census 0°: (200, 0), 15°: (186.6025, 50.0000), 30°: (150.0000, 86.6025),
 * 45°: (100, 100) with tau MAX = sigma0/2, 60°: (50.0000, 86.6025), 75°:
 * (13.3975, 50.0000), 90°: (0, 0) — the longitudinal plane carries nothing;
 * the perpendicular-pair invariant at 30°: prime (50.0000, -86.6025) with
 * sigma + sigma' = 200.0000 ALWAYS and tau' = -tau; the resultant identity
 * R = sigma0 · cos theta, at 30°: 173.2051; the two 45°-families +100/-100;
 * W7 the stress cube sigma_x = 120, tau_xy = 40 MPa, side 5 mm: face
 * 25 mm², normal 3000 N, shear 1000 N, complementary couples 5000 N·mm;
 * variants E1 (112.5, 64.9519) and (40, 40), E2 theta 18.4349°/71.5651°,
 * E3 (105.9627, 38.5673) with R = 112.7631, E4 (164.2788, 76.6044) prime
 * (35.7212, -76.6044), E6 face 16 mm² forces 1440/-640/480 N couple
 * 1920 N·mm; S1 the 30° decomposition P cos30 = 34.641 / P sin30 = 20 kN
 * on A/cos30 = 230.9401 mm²).
 * Helper family somC (stems somC, c103, f103), palette c103 value-identical
 * to the DLD slate. STUDY-NEVER-REPRODUCE absolute: every witness, figure,
 * quiz item and exercise below is OUR OWN. Reference ground: Beer ch.1
 * register read live from the LC catdir TOC (1.11 the oblique plane, 1.12
 * the components of stress) + MIT 2.001 lectures 12-13 + NPTEL IITKGP
 * lectures 2-6 (SOURCE_LOG eng-sm-ch01-ground). */

/* ============ figure builders (computed from the pinned bank) ============ */
const c103 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f103 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somCSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somCTxt = (x: number, y: number, s: string, size = 13, color = c103.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f103}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somCLine = (x1: number, y1: number, x2: number, y2: number, color = c103.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somCRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somCCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somCDot = (x: number, y: number, color = c103.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somCArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c103.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const somCArrow = (x1: number, y1: number, x2: number, y2: number, color = c103.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const somCDim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c103.mid, off = 14): string => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  const vertical = Math.abs(x2 - x1) < Math.abs(y2 - y1)
  const lbl = vertical
    ? somCTxt(mx + 9, my + 4, label, 11.5, color, 'start')
    : somCTxt(mx, my - off, label, 11.5, color)
  return somCLine(x1, y1, x2, y2, color, 1.2) + somCDot(x1, y1, color, 2.2) + somCDot(x2, y2, color, 2.2) + lbl
}
const somCBadge = (x: number, y: number, label: string, fill = c103.green): string => {
  const wpx = Math.max(26, label.length * 7.4 + 14)
  return `<rect x="${x - wpx / 2}" y="${y - 11}" width="${wpx}" height="22" rx="11" fill="${fill}"/>` +
    somCTxt(x, y + 4.5, label, 11, c103.white, 'middle', '700')
}
const somCHatch = (x: number, y: number, w: number, color = c103.mid): string => {
  const out: string[] = [somCLine(x, y, x + w, y, color, 2.2)]
  for (let i = 0; i <= w; i += 9) out.push(somCLine(x + i, y + 7, x + i - 6, y, color, 1.3))
  return out.join('')
}
const somCPin = (x: number, y: number): string =>
  `<circle cx="${x}" cy="${y}" r="7" fill="${c103.white}" stroke="${c103.ink}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2.6" fill="${c103.ink}"/>`
const somCNum = (x: number, y: number, n: string, ring = c103.green): string =>
  `<circle cx="${x}" cy="${y}" r="12" fill="${c103.white}" stroke="${ring}" stroke-width="3"/>` +
  somCTxt(x, y + 4.5, n, 13, c103.ink, 'middle', '700')

/* F1 — the oblique cut on the handoff rod: P decomposed into the normal/shear pair on the theta plane (30° shown, to scale). */
function somCF1(): string {
  const b: string[] = []
  b.push(somCTxt(300, 24, 'the oblique cut at 30° — one flow, two components', 13, c103.ink, 'middle', '700'))
  // the rod with end pulls, and the inclined cut at 30° from the transverse plane
  const y0 = 108
  b.push(somCRect(90, y0, 380, 26, c103.panel, c103.ink, 2.5))
  b.push(somCHatch(58, y0 - 4, 30, c103.mid)); b.push(somCArrow(90, y0 + 13, 40, y0 + 13, c103.amber, 2.4))
  b.push(somCArrow(470, y0 + 13, 520, y0 + 13, c103.amber, 2.4))
  b.push(somCTxt(34, y0 + 4, 'P = 40 kN', 10.5, c103.amber, 'end', '700'))
  b.push(somCTxt(530, y0 + 4, 'P = 40 kN', 10.5, c103.amber, 'start', '700'))
  // the inclined cut: rises 30° above vertical (from the transverse plane), through the rod
  b.push(somCLine(280, y0 - 8, 195, y0 + 36, c103.red, 2.4, '7 5'))
  b.push(somCTxt(238, y0 - 14, 'the 30° cut', 11, c103.red))
  // the wedge below-right of the cut: normal component (perpendicular to the plane) + shear (along the plane)
  const nx = 238, ny = y0 + 74
  b.push(somCArrow(nx, ny, nx + 34.641 * 2.4, ny, c103.teal, 2.4))
  b.push(somCTxt(nx + 34.641 * 2.4 + 6, ny + 4, 'normal 34.641 kN', 11, c103.teal, 'start', '700'))
  b.push(somCArrow(nx, ny, nx + 20 * 2.4, ny - 20 * 2.4 * 0.0 + 26, c103.orange, 2.4))
  b.push(somCTxt(nx + 52, ny + 42, 'shear 20 kN (along the plane)', 11, c103.orange, 'start', '700'))
  // the angle arc between the transverse plane (vertical dashed) and the cut
  b.push(somCArc(280, y0 + 13, 30, Math.PI / 2, Math.PI / 2 + Math.PI / 6, c103.mid, 1.6))
  b.push(somCTxt(304, y0 - 4, 'θ = 30°', 10.5, c103.mid, 'start'))
  // the census badges
  b.push(somCBadge(300, 240, 'σ_θ = 150.0000 MPa · τ_θ = 86.6025 MPa', c103.teal))
  b.push(somCTxt(300, 272, 'the area grows as 1/cos θ: A_θ = 200 ÷ cos30° = 230.9401 mm²', 11.5, c103.tealInk, 'middle', '700'))
  b.push(somCTxt(300, 296, 'one axial flow of 40 kN, seen slantwise, carries BOTH a push and a slide', 11.5, c103.mid))
  return somCSvg(600, 320, 'The witness rod pulled by forty kilonewtons at both ends is cut on a plane inclined thirty degrees from the transverse plane; the axial flow decomposes into a normal component of thirty four point six four one kilonewtons pressing perpendicular to the incline and a shear component of twenty kilonewtons sliding along it, reading one hundred fifty and eighty six point six zero two five megapascals over the enlarged inclined area of two hundred thirty point nine four zero one square millimetres', b.join(''))
}

/* F2 — the sigma_theta/tau_theta curves vs theta (0-90°, computed every 5° from the closed forms; the 45° crossing marked). */
function somCF2(): string {
  const b: string[] = []
  b.push(somCTxt(300, 24, 'the theta census as curves — σ_θ and τ_θ versus θ, computed every 5°', 13, c103.ink, 'middle', '700'))
  // plot frame: x = 90..510 maps theta 0..90; y = 250 (zero) .. 60 (200 MPa); scale 0.95 px per MPa
  const x0 = 90, x1 = 510, y0 = 250, s = 0.95
  b.push(somCRect(x0, 60, x1 - x0, y0 - 60, c103.white, c103.sep, 1.4))
  // gridlines every 50 MPa
  for (let m = 50; m <= 200; m += 50) {
    const gy = y0 - m * s
    b.push(somCLine(x0, gy, x1, gy, c103.panel, 1))
    b.push(somCTxt(x0 - 8, gy + 4, `${m}`, 10, c103.mid, 'end'))
  }
  b.push(somCTxt(x0 - 8, y0 + 4, '0', 10, c103.mid, 'end'))
  // theta ticks every 15°
  for (let d = 0; d <= 90; d += 15) {
    const gx = x0 + (x1 - x0) * d / 90
    b.push(somCLine(gx, y0, gx, y0 + 5, c103.mid, 1.2))
    b.push(somCTxt(gx, y0 + 20, `${d}°`, 10, c103.mid))
  }
  // the two curves, computed every 5 degrees from the closed forms
  const sigPts: string[] = [], tauPts: string[] = []
  for (let d = 0; d <= 90; d += 5) {
    const th = (d * Math.PI) / 180
    const sig = 200 * Math.cos(th) ** 2
    const tau = 100 * Math.sin(2 * th)
    const px = (x0 + (x1 - x0) * d / 90).toFixed(1)
    sigPts.push(`${px},${(y0 - sig * s).toFixed(1)}`)
    tauPts.push(`${px},${(y0 - tau * s).toFixed(1)}`)
  }
  b.push(`<polyline points="${sigPts.join(' ')}" fill="none" stroke="${c103.teal}" stroke-width="2.6"/>`)
  b.push(`<polyline points="${tauPts.join(' ')}" fill="none" stroke="${c103.orange}" stroke-width="2.6"/>`)
  // the 45-degree crossing: sigma = tau = 100
  const cx45 = x0 + (x1 - x0) * 45 / 90, cy45 = y0 - 100 * s
  b.push(somCCirc(cx45, cy45, 5.5, c103.white, c103.red, 2.4))
  b.push(somCDot(cx45, y0, c103.mid, 2.6))
  b.push(somCTxt(cx45 + 10, cy45 - 10, '45°: σ = τ = 100', 10.5, c103.red, 'start', '700'))
  // legend + endpoints
  b.push(somCTxt(470, 80, 'σ_θ = 200 cos²θ', 11, c103.teal, 'end', '700'))
  b.push(somCTxt(470, 98, 'τ_θ = 100 sin 2θ', 11, c103.orange, 'end', '700'))
  b.push(somCTxt(120, 150, 'τ max at 45°', 10.5, c103.orange, 'start'))
  b.push(somCBadge(300, 292, 'σ peaks at 0° (200) · τ peaks at 45° (100 = σ0/2) · both die at 90°', c103.green))
  return somCSvg(600, 320, 'Two computed curves against the incline angle from zero to ninety degrees: the normal stress falls from two hundred megapascals on a cosine-squared path to zero, while the shear stress rises from zero to a hundred megapascals at forty five degrees and falls back, the two curves crossing exactly at the forty five degree mark where both read one hundred', b.join(''))
}

/* F3 — the 45°-plane family + the weld joint teaching: transverse bonds carry no shear, 45° bonds carry the peak. */
function somCF3(): string {
  const b: string[] = []
  b.push(somCTxt(300, 24, 'where a bond should sit — the weld-plane census', 13, c103.ink, 'middle', '700'))
  // panel 1: the transverse bond: pure tension across it
  b.push(somCRect(70, 80, 150, 90, c103.panel, c103.ink, 2.2))
  b.push(somCRect(220, 80, 150, 90, c103.panel, c103.ink, 2.2))
  b.push(somCLine(220, 80, 220, 170, c103.green, 3.4))
  b.push(somCTxt(220, 66, 'bond at 0°', 11, c103.green, 'middle', '700'))
  b.push(somCArrow(70, 125, 40, 125, c103.amber, 2.2)); b.push(somCArrow(370, 125, 400, 125, c103.amber, 2.2))
  b.push(somCTxt(220, 196, 'σ = 200 MPa across it · τ = 0 — PURE TENSION', 11, c103.teal, 'middle', '700'))
  // panel 2: the 45-degree bond: the peak shear rides it
  b.push(somCRect(410, 96, 120, 90, c103.panel, c103.ink, 2.2))
  b.push(somCRect(530, 76, 52, 110, c103.panel, c103.ink, 2.2))
  b.push(somCLine(460, 96, 530, 186, c103.red, 3.4))
  b.push(somCTxt(494, 66, 'bond at 45°', 11, c103.red, 'middle', '700'))
  // shear arrows along the 45-degree bond
  b.push(somCArrow(478, 118, 496, 108, c103.orange, 2))
  b.push(somCArrow(502, 156, 484, 166, c103.orange, 2))
  b.push(somCTxt(494, 210, 'σ = 100 MPa · τ = 100 MPa — PEAK SHEAR', 11, c103.orange, 'middle', '700'))
  // the teaching badges
  b.push(somCBadge(180, 250, 'a tension-critical joint: bond transversely (τ = 0)', c103.teal))
  b.push(somCBadge(480, 250, 'a shear-critical bond: avoid 45° (τ = σ0/2 there)', c103.red))
  b.push(somCTxt(300, 292, 'the SAME rod, two bond angles, two completely different demands on the glue', 11.5, c103.tealInk, 'middle', '700'))
  return somCSvg(600, 320, 'Two butt-jointed plates under the same axial pull: the first bonded on the transverse plane carries two hundred megapascals of pure tension with zero shear, the second bonded on a forty five degree plane carries one hundred megapascals of tension plus the peak shear of one hundred megapascals sliding along the bond, teaching that the bond angle decides whether the glue is pulled or sheared', b.join(''))
}

/* F4 — the perpendicular-plane invariant two-panel: at 30° and 120°, sigma + sigma' = sigma0 always; tau' = -tau. */
function somCF4(): string {
  const b: string[] = []
  b.push(somCTxt(300, 24, 'the perpendicular pair — two reads of one flow', 13, c103.ink, 'middle', '700'))
  // panel 1: the 30-degree plane
  b.push(somCRect(60, 74, 100, 70, c103.panel, c103.ink, 2))
  b.push(somCLine(60, 74, 118, 144, c103.teal, 2.6))
  b.push(somCArrow(118, 144, 150, 138, c103.teal, 2))
  b.push(somCTxt(118, 62, 'plane at 30°', 11, c103.teal, 'middle', '700'))
  b.push(somCTxt(110, 170, 'σ = 150.0000 · τ = 86.6025', 11, c103.teal, 'middle', '700'))
  // panel 2: the 120-degree plane (perpendicular companion)
  b.push(somCRect(340, 74, 100, 70, c103.panel, c103.ink, 2))
  b.push(somCLine(340, 144, 440, 74, c103.orange, 2.6))
  b.push(somCArrow(340, 74, 312, 80, c103.orange, 2))
  b.push(somCTxt(390, 62, 'plane at 120° (⊥ companion)', 11, c103.orange, 'middle', '700'))
  b.push(somCTxt(390, 170, 'σ′ = 50.0000 · τ′ = −86.6025', 11, c103.orange, 'middle', '700'))
  // the plus sign between panels
  b.push(somCTxt(258, 118, '+', 26, c103.ink, 'middle', '700'))
  // the invariant badge
  b.push(somCBadge(300, 226, 'σ + σ′ = 200.0000 ALWAYS — and τ′ = −τ (the complementary read)', c103.green))
  b.push(somCTxt(300, 262, 'the two normal reads sum to the axial flow; the two shears cancel exactly', 11.5, c103.tealInk, 'middle', '700'))
  b.push(somCTxt(300, 290, '150.0000 + 50.0000 = 200.0000 · 86.6025 + (−86.6025) = 0', 11.5, c103.mid))
  return somCSvg(600, 320, 'Two panels show perpendicular planes through the same rod: the thirty degree plane reads one hundred fifty megapascals normal with eighty six point six zero two five shear, the one hundred twenty degree plane reads fifty normal with the shear reversed in sign, and the badge states the invariant that the two normal reads always sum to two hundred megapascals while the shears cancel', b.join(''))
}

/* F5 — the stress cube: nine components + the complementary-shear couple pair (W7: sigma_x 120, tau_xy 40, side 5 mm). */
function somCF5(): string {
  const b: string[] = []
  b.push(somCTxt(300, 24, 'the stress cube — general loading, nine components, one census', 13, c103.ink, 'middle', '700'))
  // the cube in flat isometric: front face square, top and right faces parallelograms
  const fx = 200, fy = 120, s = 100, dx = 46, dy = -30
  const px = (i: number, j: number, k: number): [number, number] => [fx + i * s + k * dx, fy + j * s + k * dy]
  const poly = (pts: [number, number][], fill: string, stroke = c103.ink, sw = 2): string =>
    `<polygon points="${pts.map(p => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
  b.push(poly([px(1, 0, 0), px(1, 1, 0), px(1, 1, 1), px(1, 0, 1)], c103.panel, c103.ink, 2))
  b.push(poly([px(0, 0, 1), px(1, 0, 1), px(1, 1, 1), px(0, 1, 1)], '#f1f5f9', c103.ink, 2))
  b.push(poly([px(0, 0, 0), px(1, 0, 0), px(1, 1, 0), px(0, 1, 0)], c103.white, c103.ink, 2.4))
  // sigma_x on the x-faces (normal, 120 MPa -> 3000 N per face)
  b.push(somCArrow(px(1, 0.5, 0.5)[0], px(1, 0.5, 0.5)[1], px(1.55, 0.5, 0.5)[0], px(1.55, 0.5, 0.5)[1], c103.teal, 2.4))
  b.push(somCArrow(px(0, 0.5, 0.5)[0], px(0, 0.5, 0.5)[1], px(-0.55, 0.5, 0.5)[0], px(-0.55, 0.5, 0.5)[1], c103.teal, 2.4))
  b.push(somCTxt(px(1.6, 0.5, 0.5)[0] + 6, px(1.6, 0.5, 0.5)[1] + 4, 'σ_x = 120 MPa', 11, c103.teal, 'start', '700'))
  // tau_xy on the top face (along y on the x-face: 40 MPa -> 1000 N)
  const t1 = px(0.85, 0, 0.5), t2 = px(0.85, -0.42, 0.5)
  b.push(somCArrow(t1[0], t1[1], t2[0], t2[1], c103.orange, 2.2))
  b.push(somCTxt(t2[0] + 6, t2[1] - 4, 'τ_xy = 40 MPa', 11, c103.orange, 'start', '700'))
  // the complementary tau_yx on the front-right edge
  const u1 = px(1, 0.62, 0.35), u2 = px(1.42, 0.62, 0.35)
  b.push(somCArrow(u1[0], u1[1], u2[0], u2[1], c103.orange, 2.2))
  b.push(somCTxt(u2[0] + 6, u2[1] + 14, 'τ_yx = 40 MPa', 11, c103.orange, 'start', '700'))
  // the side readout: face 25 mm², forces 3000 N and 1000 N, couples 5000 N·mm
  b.push(somCBadge(300, 296, 'face 5×5 = 25 mm² · normal 3000 N · shear 1000 N · couple 5000 N·mm', c103.green))
  b.push(somCTxt(300, 326, 'τ_xy = τ_yx — the moment balance FORCES the complement; nine letters, three normals + six shears, one symmetry', 11, c103.tealInk, 'middle', '700'))
  return somCSvg(600, 350, 'A stress cube drawn with its front, top and right faces: normal arrows of one hundred twenty megapascals pull on the x faces, shear arrows of forty megapascals slide along the top and right faces, and the readout prices each five by five millimetre face at twenty five square millimetres with three thousand newtons normal, one thousand newtons shear and complementary couples of five thousand newton millimetres', b.join(''))
}

/* F6 — the sign-convention census: positive face, positive direction, the subscript read sigma_xy = on-plane-x / along-y. */
function somCF6(): string {
  const b: string[] = []
  b.push(somCTxt(300, 24, 'reading the subscripts — σ_xy: on the x-plane, along y', 13, c103.ink, 'middle', '700'))
  // a 2D square element with its four faces labeled and arrows
  const x = 220, y = 90, s = 120
  b.push(somCRect(x, y, s, s, c103.white, c103.ink, 2.4))
  // positive x-face (right): outward normal +x; tau_xy along +y
  b.push(somCArrow(x + s + 4, y + s / 2, x + s + 56, y + s / 2, c103.teal, 2.4))
  b.push(somCTxt(x + s + 62, y + s / 2 + 4, 'σ_x', 11.5, c103.teal, 'start', '700'))
  b.push(somCArrow(x + s - 14, y + s - 26, x + s - 14, y + s - 84, c103.orange, 2.2))
  b.push(somCTxt(x + s + 8, y + s - 66, 'τ_xy', 11.5, c103.orange, 'start', '700'))
  // negative x-face (left): outward normal -x; tau along -y
  b.push(somCArrow(x - 4, y + s / 2, x - 56, y + s / 2, c103.teal, 2.4))
  b.push(somCTxt(x - 62, y + s / 2 + 4, '−σ_x', 11.5, c103.teal, 'end', '700'))
  b.push(somCArrow(x + 14, y + 26, x + 14, y + 84, c103.orange, 2.2))
  b.push(somCTxt(x - 8, y + 66, 'τ', 11.5, c103.orange, 'end', '700'))
  // face labels
  b.push(somCNum(x - 40, y - 24, 'x− face', c103.teal))
  b.push(somCNum(x + s + 40, y + s + 24, 'x+ face', c103.teal))
  // the reading rule badges
  b.push(somCBadge(300, 268, 'first subscript = the PLANE the stress acts on · second = the DIRECTION it points', c103.green))
  b.push(somCTxt(300, 300, 'σ_xx: on the x-plane, along x (normal) · σ_xy: on the x-plane, along y (shear)', 11.5, c103.tealInk, 'middle', '700'))
  b.push(somCTxt(300, 326, 'positive face (outward normal along +axis) + positive direction (+axis) = positive stress', 11.5, c103.mid))
  return somCSvg(600, 350, 'A square two-dimensional element with arrows on its left and right faces showing the normal stress sigma x pulling outward and the shear stress tau x y sliding along the faces, with the subscript rule spelled out: the first subscript names the plane the stress acts on and the second names the direction it points', b.join(''))
}

/* S1 — the 30°-plane decomposition triangle to scale (P cos30 = 34.641 / P sin30 = 20 kN on A/cos30 = 230.9401 mm²). */
function somCS1(): string {
  const b: string[] = []
  b.push(somCTxt(280, 24, 'the 30° plane on the witness rod — the decomposition, to scale', 13, c103.ink, 'middle', '700'))
  // the decomposition triangle: P = 40 vertical-ish flow resolved on the incline
  const ox = 210, oy = 210, s = 4.4
  b.push(somCArrow(ox, oy, ox, oy - 40 * s, c103.amber, 2.6))
  b.push(somCTxt(ox + 10, oy - 40 * s + 14, 'P = 40 kN', 11.5, c103.amber, 'start', '700'))
  b.push(somCArrow(ox, oy - 40 * s, ox + 34.641 * s, oy - 40 * s + 20 * s, c103.teal, 2.4))
  b.push(somCTxt(ox + 34.641 * s + 10, oy - 40 * s + 20 * s + 4, '34.641 kN ⊥', 11, c103.teal, 'start', '700'))
  b.push(somCArrow(ox + 34.641 * s, oy - 40 * s + 20 * s, ox, oy - 40 * s + 40 * s, c103.orange, 2.4))
  b.push(somCTxt(ox - 12, oy - 40 * s + 40 * s + 16, '20 kN ∥', 11, c103.orange, 'end', '700'))
  // right-angle mark between the components
  b.push(somCRect(ox + 34.641 * s - 20, oy - 40 * s + 20 * s - 8, 9, 9, 'none', c103.mid, 1.2))
  // the two areas compared
  b.push(somCRect(360, 96, 70, 50, c103.panel, c103.ink, 2))
  b.push(somCTxt(395, 124, 'A = 200', 11.5, c103.ink, 'middle', '700'))
  b.push(somCTxt(395, 166, 'transverse plane', 10.5, c103.mid))
  somCPolyInclined(b)
  b.push(somCBadge(300, 292, 'σ = 34641 ÷ 230.9401 = 150.0000 MPa · τ = 20000 ÷ 230.9401 = 86.6025 MPa', c103.teal))
  b.push(somCTxt(300, 322, 'the incline trades a longer lever of area for components of the same 40 kN flow', 11.5, c103.tealInk, 'middle', '700'))
  return somCSvg(560, 350, 'A to-scale decomposition of the forty kilonewton axial flow on a thirty degree plane: the normal component thirty four point six four one kilonewtons and the shear component twenty kilonewtons close a right-angled triangle with the pull, beside the comparison of the two hundred square millimetre transverse area against the inclined plane\'s two hundred thirty point nine four zero one square millimetres, with the stress reads of one hundred fifty and eighty six point six zero two five megapascals', b.join(''))
}
function somCPolyInclined(b: string[]): void {
  // the inclined area parallelogram sketch beside the triangle
  b.push(somCLine(360, 210, 430, 186, c103.teal, 2))
  b.push(somCLine(430, 186, 444, 214, c103.teal, 2))
  b.push(somCLine(360, 210, 374, 238, c103.teal, 2))
  b.push(somCLine(374, 238, 444, 214, c103.teal, 2))
  b.push(somCTxt(404, 244, 'A_θ = 230.9401', 11, c103.teal, 'middle', '700'))
}

/* S2 — the cube moment-balance couple census: the two 5000 N·mm couples equal and opposite. */
function somCS2(): string {
  const b: string[] = []
  b.push(somCTxt(280, 24, 'the cube\u2019s moment balance — τ_xy and τ_yx fight as equal couples', 13, c103.ink, 'middle', '700'))
  // the 2D square element with the two complementary shear couples drawn
  const x = 190, y = 90, s = 120
  b.push(somCRect(x, y, s, s, c103.white, c103.ink, 2.4))
  // couple 1 on the x-faces: tau_xy = 40 MPa over 5x5 face -> 1000 N at a 5 mm lever = 5000 N·mm (counterclockwise pair)
  b.push(somCArrow(x + s, y + s - 34, x + s - 54, y + s - 34, c103.orange, 2.2))
  b.push(somCArrow(x, y + 34, x + 54, y + 34, c103.orange, 2.2))
  b.push(somCTxt(x + s + 8, y + s - 30, '1000 N', 10.5, c103.orange, 'start', '700'))
  b.push(somCTxt(x - 8, y + 30, '1000 N', 10.5, c103.orange, 'end', '700'))
  // couple 2 on the y-faces: tau_yx matching, opposite sense
  b.push(somCArrow(x + s - 34, y, x + s - 34, y + 54, c103.teal, 2.2))
  b.push(somCArrow(x + 34, y + s, x + 34, y + s - 54, c103.teal, 2.2))
  b.push(somCTxt(x + s - 30, y - 10, '1000 N', 10.5, c103.teal, 'middle', '700'))
  b.push(somCTxt(x + 34, y + s + 18, '1000 N', 10.5, c103.teal, 'middle', '700'))
  // the couple census badges
  b.push(somCBadge(300, 272, 'couple 1: 40 MPa × 25 mm² × 5 mm = 5000 N·mm', c103.orange))
  b.push(somCBadge(300, 302, 'couple 2: 40 MPa × 25 mm² × 5 mm = 5000 N·mm', c103.teal))
  b.push(somCTxt(300, 332, 'ΣM = 5000 − 5000 = 0 — the moment balance DEMANDS τ_xy = τ_yx', 11.5, c103.tealInk, 'middle', '700'))
  return somCSvg(560, 360, 'A square element carrying two complementary shear couples: the orange pair on the x faces and the teal pair on the y faces, each force one thousand newtons on a five millimetre lever arm, giving five thousand newton millimetre couples that balance exactly and force the two shear components to be equal', b.join(''))
}
export const lessonSom103: Lesson = {
  id: 'som-oblique-plane-stress',
  number: '1.3',
  title: 'Stress on the Oblique Plane',
  concepts: ['oblique plane', 'stress transformation', 'complementary shear', 'maximum shearing stress', 'stress components', 'sign convention'],
  objectives: [
    'Cut the witness rod on a slanted plane and price what appears: at θ = 30° the same 40 kN flow reads σ_θ = 150.0000 MPa and τ_θ = 86.6025 MPa over the enlarged area A_θ = 200 ÷ cos30° = 230.9401 mm² — the 200 MPa normal read was a property of the TRANSVERSE plane, not of the rod.',
    'Derive the two closed forms from wedge equilibrium — σ_θ = σ0 cos²θ and τ_θ = (σ0/2) sin2θ — and re-derive the whole theta census from them: 0°: (200, 0), 15°: (186.6025, 50.0000), 30°: (150.0000, 86.6025), 45°: (100, 100), 60°: (50.0000, 86.6025), 75°: (13.3975, 50.0000), 90°: (0, 0).',
    'State the two extremes as physical facts: shear peaks at 45° with τ_max = σ0/2 = 100 MPa, and the longitudinal plane at 90° carries NOTHING — the sliding-planes teaching that explains why a chalk stick snaps across and a deck of cards shears along.',
    'Use the perpendicular-pair invariant as a working tool: the plane at θ + 90° reads σ′ = σ0 sin²θ with τ′ = −τ, so σ + σ′ = σ0 = 200.0000 ALWAYS — at 25° that is (164.2788, 76.6044) against prime (35.7212, −76.6044), summing to 200.0000.',
    'Price a bond or weld plane by its angle: a transverse bond carries pure tension (τ = 0), a 45° bond carries the PEAK shear (100 MPa) — and the resultant on any plane is R = σ0 cosθ, 173.2051 MPa at 30°, an identity usable as a check.',
    'Read the stress cube\'s nine components with the subscript grammar and enforce the moment balance: σ_x = 120 MPa on a 5 mm cube gives 3000 N normal per face, τ_xy = 40 MPa gives 1000 N shear, and the couples 40 · 25 · 5 = 5000 N·mm force τ_xy = τ_yx — symmetry is not a convention, it is equilibrium.',
  ],
  prerequisites: ['som-normal-shear-bearing-stress'],
  sources: ['beer-mechanics-of-materials', 'mit-2001-multiaxial-stress', 'nptel-iitkgp-som'],
  blocks: [
    /* ==================== section 1: the transverse plane was a choice ==================== */
    { kind: 'heading', text: 'A transverse plane is a choice, not a law' },
    { kind: 'para', text: 'Two lessons of census-making have priced the witness rod at 200 MPa — but look carefully at WHERE that number was read. Every cut so far ran perpendicular to the rod\'s axis: the transverse plane. Nothing about the rod forces that choice. A plane sliced at 30° to the cross-section, or 45°, or 89°, is just as legal a cut, the flow through it is still 40 kN of equilibrium-honest resultant — and the stress read on it is NOT 200 MPa. This lesson slants the cut and follows what happens, because real failure modes live on slanted planes: a chalk stick under lengthwise pull snaps across at right angles (tension rules there), while the same stick under a twisting grip breaks along a spiral (shear rules there). Where the dangerous plane sits is not a detail; it is the whole question.' },
    { kind: 'para', text: 'The reader from lesson 1.1 already owns the tool: any plane can be cut, either half can be kept, equilibrium can be written. The only new honesties are geometric — an inclined plane has MORE area than the transverse one it leans on (the same rod, sliced diagonally, presents a longer ellipse of material), and the 40 kN flow no longer meets that area head-on. Both facts are one sentence of trigonometry, and the wedge derivation below turns them into two closed forms that price EVERY oblique plane at once.' },
    {
      kind: 'derivation',
      title: 'The oblique plane, derived from the wedge',
      statement: 'Claim: on a plane inclined θ from the transverse plane of a bar under axial stress σ0, the reads are σ_θ = σ0 cos²θ and τ_θ = (σ0/2) sin2θ.',
      steps: [
        { label: 'The inclined area', explanation: 'Slice the bar of transverse area A on a plane tilted θ from the cross-section. The slice is an ellipse whose area grows exactly as the tilt lengthens the chord: $A_\\theta = A/\\cos\\theta$ — at 30°, 200 mm² becomes 230.9401 mm².' },
        { label: 'Resolve the flow, not the stress', explanation: 'The wedge kept beyond the cut is held by the axial flow P = σ0 · A alone. Decompose it on the incline: the component perpendicular to the plane is P cosθ, the component sliding along it is P sinθ. Components of FORCE, resolved once, honestly.' },
        { label: 'Divide by the inclined area', explanation: 'Normal stress on the plane: $\\sigma_\\theta = P\\cos\\theta / A_\\theta = \\sigma_0 A \\cos\\theta \\div (A/\\cos\\theta) = \\sigma_0\\cos^2\\theta$. Shear: $\\tau_\\theta = P\\sin\\theta / A_\\theta = \\sigma_0\\sin\\theta\\cos\\theta = (\\sigma_0/2)\\sin 2\\theta$.' },
        { label: 'Read the two forms', explanation: 'The normal read falls as cos²θ — slow at first, then collapsing to zero at 90°. The shear read is a sine wave in 2θ, peaking when 2θ = 90°, that is, θ = 45°, at exactly σ0/2. Two angles carry the whole story: 0° is pure tension, 45° is the shear summit.' },
      ],
      result: 'Hence $\\sigma_\\theta = \\sigma_0\\cos^2\\theta$ and $\\tau_\\theta = \\sigma_0\\sin\\theta\\cos\\theta = (\\sigma_0/2)\\sin 2\\theta$ — every oblique plane of an axially loaded bar priced by two closed forms.',
    },
    { kind: 'figure', caption: 'Figure 1 — the oblique cut at 30° on the witness rod: the 40 kN flow decomposed into the normal component 34.641 kN and the shear component 20 kN on the inclined area 230.9401 mm², reading 150.0000 and 86.6025 MPa.', svg: somCF1() },
    { kind: 'example', title: 'Illustration 1 — the 30° plane on the witness rod', steps: [
      'The geometry: A = 200 mm², σ0 = 200 MPa, cut at θ = 30° from the transverse plane.',
      'The inclined area: A_θ = 200/cos30° = 230.9401 mm² — the slant presents a quarter more material.',
      'The force components: normal to the plane, P cos30° = 40 × 0.86603 = 34.641 kN; along the plane, P sin30° = 20 kN.',
      'The reads: σ_θ = 34641/230.9401 = 150.0000 MPa; τ_θ = 20000/230.9401 = 86.6025 MPa.',
      'Check against the closed forms: σ0 cos²30° = 200 × 0.75 = 150.0000 ✓; (σ0/2) sin60° = 100 × 0.86603 = 86.6025 ✓ — wedge equilibrium and the formulas agree to the last digit.',
    ], answer: 'σ_θ = 150.0000 MPa, τ_θ = 86.6025 MPa on the 30° plane — the 200 MPa read was the transverse plane\'s private number.' },

    /* ==================== section 2: the theta census ==================== */
    { kind: 'heading', text: 'The theta census: every plane, priced in one table' },
    { kind: 'para', text: 'Two closed forms make the rod\'s ENTIRE plane census a two-line computation. Sweep θ from 0° to 90° and watch the two reads trade: the normal stress starts at its full 200 MPa and decays along a cosine-squared path, while the shear starts at zero, climbs to a summit of exactly 100 MPa at 45°, and descends symmetrically. The table below is the census the lesson will keep referring back to — every entry computed from σ_θ = 200 cos²θ and τ_θ = 100 sin2θ at the pinned four-decimal rounding.' },
    { kind: 'table', caption: 'The theta census on the witness rod (σ0 = 200 MPa): every oblique plane priced by the two closed forms', head: ['θ from the transverse plane', 'σ_θ (MPa)', 'τ_θ (MPa)', 'the read'], rows: [
      ['0°', '200.0000', '0.0000', 'pure tension — the transverse plane'],
      ['15°', '186.6025', '50.0000', 'mostly tension, a quarter of it shear'],
      ['30°', '150.0000', '86.6025', 'tension and shear sharing the flow'],
      ['45°', '100.0000', '100.0000', 'the shear summit — τ_max = σ0/2'],
      ['60°', '50.0000', '86.6025', 'shear now dominates, tension fading'],
      ['75°', '13.3975', '50.0000', 'nearly sliding — tension almost gone'],
      ['90°', '0.0000', '0.0000', 'the longitudinal plane carries NOTHING'],
    ] },
    { kind: 'figure', caption: 'Figure 2 — the census as curves: σ_θ = 200 cos²θ falls from 200 to zero, τ_θ = 100 sin2θ rises to the 45° summit of 100 MPa and returns; the two curves cross exactly at 45° where both read 100. Computed every 5° from the closed forms.', svg: somCF2() },
    { kind: 'callout', tone: 'theorem', title: 'The two extremes of an axial member', text: 'Maximum NORMAL stress: σ0 at θ = 0°, the transverse plane — axial members under pure pull fail across if the material is weaker in tension. Maximum SHEARING stress: σ0/2 at θ = 45° — always exactly half the normal stress, on the 45° plane, and this is where ductile members under axial load actually yield: mild steel\'s stretched test piece develops its slip bands near 45° because that is where the shear flow peaks. The two extremes belong to different planes, and neither design nor failure analysis may quote one without locating the other.' },
    { kind: 'para', text: 'The 90° row deserves its own sentence, because it looks like an error and is instead the deepest fact in the table. A plane PARALLEL to the rod\'s axis — the longitudinal cut — carries σ = 0 AND τ = 0. Not a small number: zero. The rod\'s fibres slide past one another with no resistance called into play, like the pages of a book pushed parallel to their faces. This sliding-planes fact explains ordinary observations: a bundle of straws held end-to-end in compression buckles into individual bows rather than shearing along its length, and a rope pulled lengthwise develops no tendency to split along its fibres — the planes parallel to the axis have nothing to carry. The material\'s own grain can exploit this: wood splits along the grain (longitudinal planes, no glue-strength needed) far more easily than across it.' },

    { kind: 'para', text: 'The census also has a symmetry worth naming, because it halves the memorizing. The table\u2019s rows pair up: 30° and 60° carry the SAME shear (86.6025 MPa) while their normals trade (150.0000 against 50.0000, summing to the invariant\u2019s 200); likewise 15° and 75° share 50.0000 MPa of shear with normals 186.6025 and 13.3975. The pairing is sin2(90° \u2212 θ) = sin2θ \u2014 the doubled angle of a mirror plane lands at the same height of the sine wave. So the plane census needs only half the table plus the law of mirrors; every plane\u2019s twin is found by subtracting from 90°, and the pair\u2019s two normals always reassemble σ0.' },
    { kind: 'para', text: 'One more generality costs two sentences: the census is SIGNED, so a compression member runs through the same forms with σ0 negative. For a strut carrying σ0 = \u2212200 MPa, the transverse plane reads \u2212200 (compression), the 30° plane reads \u2212150.0000, and the shear read \u2212(100) sin2θ flips sense \u2014 but the MAGNITUDE of the 45° summit is still 100 MPa. That is why the ductile-failure teaching survives compression unchanged: slip still concentrates on the planes nearest 45°, only the slide\u2019s sense reverses. Signs carry the physics; the magnitudes carry the design.' },

    { kind: 'para', text: 'The census also has a symmetry worth naming, because it halves the memorizing. The table\u2019s rows pair up: 30° and 60° carry the SAME shear (86.6025 MPa) while their normals trade (150.0000 against 50.0000, summing to the invariant\u2019s 200); likewise 15° and 75° share 50.0000 MPa of shear with normals 186.6025 and 13.3975. The pairing is sin2(90° − θ) = sin2θ — the doubled angle of a mirror plane lands at the same height of the sine wave. So the plane census needs only half the table plus the law of mirrors; every plane\u2019s twin is found by subtracting from 90°, and the pair\u2019s two normals always reassemble σ0.' },
    { kind: 'para', text: 'One more generality costs two sentences: the census is SIGNED, so a compression member runs through the same forms with σ0 negative. For a strut carrying σ0 = −200 MPa, the transverse plane reads −200 (compression), the 30° plane reads −150.0000, and the shear read −(100) sin2θ flips sense — but the MAGNITUDE of the 45° summit is still 100 MPa. That is why the ductile-failure teaching survives compression unchanged: slip still concentrates on the planes nearest 45°, only the slide\u2019s sense reverses. Signs carry the physics; the magnitudes carry the design.' },

    /* ==================== section 3: bonds and welds ==================== */
    { kind: 'heading', text: 'Bonds, welds and glued joints: the angle decides the demand' },
    { kind: 'para', text: 'The census becomes a design tool the moment a member is made of TWO pieces joined along a plane — a glued scarf joint, a brazed seam, a weld line, a glued lap in a wood specimen. The bond plane is an oblique plane somebody chose, and the census prices exactly what that choice asks of the glue. Bond perpendicular to the axis (θ = 0°): the bond carries the full 200 MPa in pure tension and zero shear — ideal if the glue is strongest in tension, terrible if it is weakest there. Bond at 45°: the demand halves to 100 MPa of tension but adds the PEAK shear of 100 MPa sliding along the seam — ideal for a glue strong in shear, fatal for one weak in it. Most real adhesives and many braze alloys are notably weaker in shear than in tension, and for them the transverse bond is the safe choice; a scarf angle is chosen precisely to walk the demand from the shear column toward the tension column of the census.' },
    { kind: 'figure', caption: 'Figure 3 — the weld-plane census: the same rod, butt-bonded at 0° (pure tension, no shear) and at 45° (the peak shear rides the seam). The bond angle decides whether the glue is pulled or sheared.', svg: somCF3() },
    { kind: 'para', text: 'One more plane belongs in this section: the mirror angle. The census\'s shear read is signed — τ_θ = (σ0/2) sin2θ is POSITIVE for θ between 0° and 90° and NEGATIVE for θ between 90° and 180°. The plane at 45° carries +100 MPa of shear; the plane at 135° carries −100 MPa — same magnitude, opposite sense of slide. The sign is not decoration: it says the material between the two planes is being pushed one way on one face and the other way on its mirror, a pair of arrows rotating the little element between them. Two sections from now, that sign bookkeeping becomes the stress cube\'s grammar; here it simply says that every oblique plane has a twin carrying the same magnitudes with the slide reversed.' },
    { kind: 'callout', tone: 'warn', title: 'Do not confuse the plane\'s angle with the flow\'s angle', text: 'The θ in every formula above measures the PLANE\'s tilt from the transverse plane — not the force\'s angle of attack. The flow stays axial in this whole lesson; only the cut moves. The commonest census slip is reading θ = 30° as "the load attacks at 30°" and pricing a combined-loading problem the lesson never asked for. One flow, many planes: the load never moves, the cut does.' },
    /* ==================== section 4: the perpendicular pair ==================== */
    { kind: 'heading', text: 'The perpendicular pair: two planes that share one flow' },
    { kind: 'para', text: 'Cut the rod at θ and then at θ + 90° — the second plane is perpendicular to the first, and together the two cuts bound a little wedge of the rod. Each plane carries its own read, and the pair is not independent: the perpendicular companion of the 30° plane (which read 150.0000 MPa normal) is the 120° plane, and it reads σ′ = 200 cos²120° = 50.0000 MPa with τ′ = −86.6025 MPa. Two facts leap out. First, the normal reads SUM to 200.0000 MPa — the axial flow itself — for every pair, at every angle: σ + σ′ = σ0 ALWAYS. Second, the shears are exact negatives: τ′ = −τ, the complementary read, each plane\'s slide cancelling its companion\'s. Neither fact is a coincidence; both are the wedge\'s equilibrium, viewed twice.' },
    {
      kind: 'derivation',
      title: 'The invariant, derived in one line each',
      statement: 'Claim: the perpendicular companion at θ + 90° reads σ′ = σ0 sin²θ and τ′ = −τ_θ, whence σ + σ′ = σ0 for every θ.',
      steps: [
        { label: 'The angle shift', explanation: 'Substitute θ + 90° into the closed forms. The cosines turn to sines and the sine of the doubled angle flips sign: cos(θ + 90°) = −sinθ, sin2(θ + 90°) = −sin2θ.' },
        { label: 'The companion\'s normal read', explanation: 'σ′ = σ0 cos²(θ + 90°) = σ0 sin²θ — the mirror of the first plane\'s read: where cos²θ falls, sin²θ rises, and they cross at 0.5 when θ = 45°.' },
        { label: 'The companion\'s shear read', explanation: 'τ′ = (σ0/2) sin2(θ + 90°) = −(σ0/2) sin2θ = −τ — the slide reverses, the mirror-image arrows rotating the element between the planes.' },
        { label: 'The invariant itself', explanation: 'Add the normals: σ0 cos²θ + σ0 sin²θ = σ0 — the Pythagorean identity wearing stress clothes. The flow was always σ0 · A; the two planes merely split the accounting, and the split must reassemble to the whole.' },
      ],
      result: 'Hence $\\sigma_\\theta + \\sigma_{\\theta+90°} = \\sigma_0$ and $\\tau_{\\theta+90°} = -\\tau_\\theta$ — one flow, two planes, the books always balancing.',
    },
    { kind: 'figure', caption: 'Figure 4 — the perpendicular-pair invariant: the 30° plane reads (150.0000, 86.6025), its 120° companion reads (50.0000, −86.6025); the normals sum to 200.0000 always, the shears cancel exactly.', svg: somCF4() },
    { kind: 'example', title: 'Illustration 2 — the perpendicular pair at 25°', steps: [
      'The ask: price the 25° plane and its 115° companion on the witness rod, then check the invariant.',
      'The 25° read: σ = 200 cos²25° = 200 × 0.821394 = 164.2788 MPa; τ = 100 sin50° = 76.6044 MPa.',
      'The companion at 115°: σ′ = 200 sin²25° = 200 × 0.178606 = 35.7212 MPa; τ′ = −76.6044 MPa.',
      'Check the invariant: 164.2788 + 35.7212 = 200.0000 exactly — the normals reassemble the flow.',
      'Check the shear pair: 76.6044 + (−76.6044) = 0 — the complementary reads cancel, the wedge\'s moment balance intact.',
    ], answer: '25°: (164.2788, 76.6044); 115°: (35.7212, −76.6044); σ + σ′ = 200.0000 and τ′ = −τ — the invariant working at an arbitrary angle.' },
    { kind: 'para', text: 'The invariant is more than a check — it is a forecasting tool. If a design needs to know the tension on two perpendicular faces of a glued or welded assembly, one read buys both: measure θ on one plane, and the other plane\'s normal read is σ0 minus it. The crossing point tells its own story too: at θ = 45° the two normal reads are EQUAL (100 and 100) — the angle where the flow\'s accounting is split exactly in half, which is of course the same angle where the shear peaks. Symmetry, summit, invariant: one angle, three facts, all from two closed forms.' },

    /* ==================== section 5: the resultant identity ==================== */
    { kind: 'heading', text: 'The resultant on the plane: a third identity, for free' },
    { kind: 'para', text: 'Normal and shear are components; the FLOW on the plane is their resultant. Square-and-add the two closed forms and the cross terms conspire: σ_θ² + τ_θ² = σ0² cos⁴θ + σ0² sin²θcos²θ = σ0² cos²θ(cos²θ + sin²θ) = σ0² cos²θ. So R = √(σ_θ² + τ_θ²) = σ0 cosθ — the resultant on ANY oblique plane is just the axial stress discounted by one cosine. At 30°: √(150.0000² + 86.6025²) = √30000 = 173.2051 MPa, and σ0 cos30° = 200 × 0.86603 = 173.2051 ✓. The identity doubles as the cheapest error-catcher this lesson owns: any computed pair (σ, τ) that fails to recombine to σ0 cosθ is arithmetically wrong, no matter how plausible the digits look.' },
    { kind: 'example', title: 'Illustration 3 — the resultant identity at 20° on a lighter rod', steps: [
      'The witness: σ0 = 120 MPa, plane at θ = 20°.',
      'The two reads: σ = 120 cos²20° = 120 × 0.883022 = 105.9627 MPa; τ = 60 sin40° = 38.5673 MPa.',
      'The resultant from the components: R = √(105.9627² + 38.5673²) = √12712.2 = 112.7631 MPa.',
      'Check the identity: σ0 cos20° = 120 × 0.939693 = 112.7631 MPa — component square-root and one-cosine shortcut agree to the fourth decimal.',
      'Hence, the census\'s three-layer check: components from the closed forms, resultant from the components, resultant from the identity — all three must name the same digits.',
    ], answer: '(105.9627, 38.5673) MPa with R = 112.7631 = 120 · cos20° — the resultant identity closing the census.' },

    { kind: 'para', text: 'Why one cosine, and not the trade the components suggest? Flow conservation answers: the resultant times the inclined area must reproduce the whole axial flow — R · A_θ = σ0 · A = P — because EVERY plane through the rod, however tilted, carries the same 40 kN; that is what a one-dimensional member means. Divide both sides by A_θ = A/cosθ and R = σ0 cosθ falls out: the “discount” on the resultant is precisely the inclined plane’s area growth, nothing more. The components split the flow; the resultant reunites it; and the reunion is exact on every plane at once. Any (σ, τ) pair that fails to recombine has miscounted the flow — the identity is the census’s conservation law wearing stress clothes.' },

    { kind: 'para', text: 'Why one cosine, and not the trade the components suggest? Flow conservation answers: the resultant times the inclined area must reproduce the whole axial flow \u2014 R \u00b7 A_θ = σ0 · A = P — because EVERY plane through the rod, however tilted, carries the same 40 kN; that is what a one-dimensional member means. Divide both sides by A_θ = A/cosθ and R = σ0 cosθ falls out: the “discount” on the resultant is precisely the inclined plane’s area growth, nothing more. The components split the flow; the resultant reunites it; and the reunion is exact on every plane at once. Any (σ, τ) pair that fails to recombine has miscounted the flow — the identity is the census’s conservation law wearing stress clothes.' },
    /* ==================== section 6: the stress cube ==================== */
    { kind: 'heading', text: 'The stress cube: when the flow stops being one-dimensional' },
    { kind: 'para', text: 'Everything above priced a ONE-flow body: a rod, one axial stress, planes distinguished only by their tilt. General loading breaks the simplicity — a pressure-vessel wall carries normal stresses in two directions at once; a shaft in torsion carries shear on every face; a beam\'s web carries both together. The language for all of them is the stress cube: a vanishingly small cubic element at the point of interest, with a normal stress σ on each of its three face-pairs and two shear components on each pair — nine numbers, written with two-letter subscripts and read by one grammar: the FIRST subscript names the plane the stress acts on, the SECOND names the direction it points. σ_x is the normal on the x-facing planes; τ_xy acts ON the x-plane and points ALONG y; τ_yx acts on the y-plane and points along x.' },
    { kind: 'figure', caption: 'Figure 5 — the stress cube under W7\'s census: σ_x = 120 MPa pulling on the x-faces, τ_xy = 40 MPa sliding along them, with the face census 5 × 5 = 25 mm², normal 3000 N, shear 1000 N, couples 5000 N·mm.', svg: somCF5() },
    {
      kind: 'derivation',
      title: 'Why τ_xy = τ_yx: the moment balance that no convention can escape',
      statement: 'Claim: the two shear components on perpendicular planes through one edge are EQUAL — τ_xy = τ_yx — and the equality is equilibrium, not symmetry taste.',
      steps: [
        { label: 'The cube\'s moment arm', explanation: 'Take a cube of side s = 5 mm with τ_xy on its x-faces and τ_yx on its y-faces. Each shear force is τ × s² = 40 × 25 = 1000 N — the stress spread over the 25 mm² face.' },
        { label: 'The couple on one diagonal', explanation: 'The τ_xy pair on the two x-faces sits s = 5 mm apart, forming a couple of 1000 × 5 = 5000 N·mm trying to spin the cube one way.' },
        { label: 'The counter-couple', explanation: 'The τ_yx pair on the y-faces forms the counter-couple, τ_yx × 25 × 5 N·mm, spinning the cube the other way.' },
        { label: 'The balance', explanation: 'The cube has no size left to hide in and no inertia worth pricing at equilibrium scale: ΣM = 0 demands the couples cancel exactly, hence τ_xy · 25 · 5 = τ_yx · 25 · 5 and the stresses are EQUAL. Only two of the four faces\' shears are independent — the other two follow.' },
      ],
      result: 'Hence $\\tau_{xy} = \\tau_{yx}$ — the complementary-shear law, forcing the nine-component census down to six independent numbers (three normals, three shears).',
    },
    { kind: 'figure', caption: 'Figure 6 — reading the subscripts: σ acts ON the plane named first and points ALONG the direction named second; positive face (outward normal along the +axis) with positive direction makes a positive stress.', svg: somCF6() },
    { kind: 'example', title: 'Illustration 4 — the W7 cube census, priced', steps: [
      'The cube: σ_x = 120 MPa, τ_xy = 40 MPa, side s = 5 mm.',
      'The face areas: s² = 25 mm² on every face of interest.',
      'The normal force on an x-face: 120 × 25 = 3000 N — pulling the cube apart along x.',
      'The shear force per face: 40 × 25 = 1000 N, sliding along the face.',
      'The couples: 1000 N on a 5 mm arm gives 5000 N·mm per pair — and the complementary pair must match it exactly, which prices τ_yx = 40 MPa without ever measuring it.',
    ], answer: 'Face 25 mm²; normal 3000 N, shear 1000 N per face; complementary couples 5000 N·mm equal and opposite — τ_xy = τ_yx enforced by ΣM = 0.' },
    { kind: 'example', title: 'Illustration 5 — the census transfers: a smaller, mixed cube', steps: [
      'The variant: σ_x = 90 MPa, σ_y = −40 MPa (compression on the y-faces), τ_xy = 30 MPa, cube side 4 mm.',
      'The face area: 4 × 4 = 16 mm².',
      'The normal forces: 90 × 16 = 1440 N pulling on the x-faces; −40 × 16 = −640 N pressing ON the y-faces — the sign convention reporting compression honestly.',
      'The shear force: 30 × 16 = 480 N per face, and the couples 480 × 4 = 1920 N·mm must cancel pairwise — τ_yx = 30 MPa follows.',
      'Hence, the same grammar prices any cube: areas, forces, couples, and the complementary law closing the books every time.',
    ], answer: 'Face 16 mm²; forces 1440 N and −640 N normal, 480 N shear; couples 1920 N·mm — the cube census running on a mixed-sign witness.' },
    { kind: 'para', text: 'The complementary-shear law has a counting consequence worth stating: of the nine lettered components, only SIX are independent — three normals (σ_x, σ_y, σ_z) and three shears (τ_xy, τ_yz, τ_zx), their mirrors forced by ΣM = 0. In the commonest engineering situation, PLANE STRESS — thin members whose faces carry no load, like a sheet plate or a vessel wall — the two z-face components vanish as well and the whole state prices with THREE numbers: σ_x, σ_y, τ_xy. The rod of this chapter was plane stress with one of the three zero. Every later chapter that prices a beam’s web, a shaft’s surface or a vessel’s wall is filling in this same three-number form — the cube is not new machinery to learn, it is the one grammar the shelf will keep speaking.' },
    { kind: 'callout', tone: 'insight', title: 'What the cube buys the rest of the book', text: 'The rod\'s plane census was a one-component special case: every oblique read traded σ0 between normal and shear. The cube is the general language — two (plane stress) or three (full 3-D) normal components with their complementary shears, and oblique planes in that world are priced by the same equilibrium logic with more bookkeeping. The bookkeeping\'s crown jewel, Mohr\'s circle — a graphical machine that turns every plane-angle question into a circle walk — waits for its own chapter; this lesson\'s closed forms are its one-dimensional seed.' },
    { kind: 'para', text: 'The chapter\'s arc closes here, and it is worth seeing whole. Lesson 1.1 cut the rod transversely and learned to census internal forces along members. Lesson 1.2 widened the census to shear and bearing on real joints. This lesson slanted the cut and found the trade: normal fading as cos²θ, shear peaking at σ0/2 on the 45° plane, the invariant pinning every perpendicular pair, the cube generalizing the grammar. One method — section, free body, equilibrium — carried all of it; only the surfaces multiplied. The next chapter leaves the cut at a single point and asks what the material DOES with the stress: the strain, the modulus, the honest stress-strain diagram.' },

    /* ==================== quiz ==================== */
    { kind: 'quiz', title: 'Check yourself — 1.3', items: [
      { q: 'The witness rod carries σ0 = 200 MPa on its transverse plane. What does the TRANSVERSE plane itself carry, and why was lesson 1.1\'s read exact?',
        options: ['σ = 200 MPa and τ = 0 — cos²0° = 1 and sin0° = 0, so the transverse plane is the pure-tension read',
          'σ = 200 MPa and τ = 100 MPa — every plane of an axial member shares the peak shear',
          'σ = 100 MPa and τ = 100 MPa — the transverse plane is the 45° plane in disguise',
          'σ = 0 and τ = 0 — the transverse plane is the longitudinal one, carrying nothing',
          'σ = 173.2051 MPa — every read must be discounted by cos30° regardless of the plane'],
        answer: 0,
        explain: 'At θ = 0° the closed forms give σ = 200 cos²0° = 200 and τ = 100 sin0° = 0 — pure tension, which is why 1.1\'s read needed no shear term. B is the 45° read misplaced; C confuses the transverse with the shear summit; D describes the 90° longitudinal plane; E wrongly applies the resultant\'s cosine to the normal read itself.' },
      { q: 'On the same rod, where does the shearing stress peak, and what is its value?',
        options: ['At 0°, where the whole 200 MPa is available to shear',
          'At 90°, where the normal read has faded and shear takes over',
          'At 30°, because the trigonometric functions peak near there',
          'At 60°, the mirror of 30°, where shear exceeds tension',
          'At 45°, where τ = σ0/2 = 100 MPa — the sine of 2θ peaks when 2θ = 90°'],
        answer: 4,
        explain: 'τ_θ = (σ0/2) sin2θ maximizes when 2θ = 90°, i.e. θ = 45°, giving exactly σ0/2 = 100 MPa — the shear summit. A is impossible (sin0° = 0); B is the longitudinal plane\'s zero read; C invents a trigonometry rule; D confuses 60°\'s equal reads (50, 86.6025) with the summit.' },
      { q: 'The longitudinal plane — cut PARALLEL to the axis, θ = 90° — carries:',
        options: ['the full normal stress, 200 MPa, because it is the largest plane',
          'the peak shear, 100 MPa, because it is halfway around the census',
          'σ = 100 MPa and τ = 0, the mirror of the transverse read',
          'σ = 200 MPa and τ = 200 MPa, doubled by the doubled angle',
          'nothing at all — σ = 0 and τ = 0, the sliding-planes fact'],
        answer: 4,
        explain: 'At θ = 90°: σ = 200 cos²90° = 0 and τ = 100 sin180° = 0 — the longitudinal plane carries nothing; the fibres slide past with no resistance called into play. A reverses the physics (bigger area, less flow per unit); B misplaces the summit; C invents a mirror rule; D doubles nothing that can double.' },
      { q: 'The 30° plane reads σ = 150.0000 MPa. What does its perpendicular companion (the 120° plane) read, and what always holds for such a pair?',
        options: ['σ′ = 150.0000 MPa — perpendicular planes always share the normal read',
          'σ′ = 100.0000 MPa — the companion always reads the census\'s mid value',
          'σ′ = −50.0000 MPa — the companion flips the normal\'s sign along with the shear\'s',
          'σ′ = 50.0000 MPa with τ′ = −86.6025 MPa — and σ + σ′ = σ0 = 200.0000 ALWAYS, τ′ = −τ',
          'σ′ = 86.6025 MPa — the companion reads the first plane\'s shear as its normal'],
        answer: 3,
        explain: 'σ′ = σ0 sin²30° = 50.0000 and τ′ = −τ = −86.6025; the invariant σ + σ′ = σ0 holds for every angle, and the complementary shears cancel. A is false (the reads cross only at 45°); B invents a mid-value rule; C flips the shear but wrongly flips the normal too; E swaps the components\' roles.' },
      { q: 'The stress cube shows τ_xy = 40 MPa. What does the moment balance of the cube demand about τ_yx, the shear on the y-plane pointing along x?',
        options: ['τ_yx = −40 MPa — the complementary shear must oppose',
          'τ_yx = 0 — only the subscripted pair exists',
          'τ_yx = 80 MPa — the couple doubles the demand on the companion plane',
          'τ_yx = 40 MPa — the couples 40 × 25 × 5 = 5000 N·mm must cancel, forcing equality',
          'τ_yx is free — the convention may choose either value'],
        answer: 3,
        explain: 'The τ_xy couple (1000 N on a 5 mm arm = 5000 N·mm) and the τ_yx counter-couple must balance: ΣM = 0 forces τ_xy = τ_yx — equilibrium, not taste. A confuses the complementary read\'s sign flip across a single plane with the cube\'s equality law; B erases half the census; D doubles what equality requires; E is the exact opposite of the balance\'s verdict.' },
    ] },
    /* ==================== exercises ==================== */
    { kind: 'exercises', title: 'Practice — 1.3 (L1 recall · L2 read · L3 build · L4 connect · L5 price · L6 stretch)', sets: [
      { level: 'L1', questions: [
        { q: 'The witness rod carries σ0 = 200 MPa axial. Price the transverse plane (θ = 0°) with both closed forms.',
          solution: ['Split: substitute θ = 0° into the two closed forms.',
            'Take the normal read: σ = 200 cos²0° = 200 × 1 = 200.0000 MPa.',
            'Check the shear: τ = 100 sin0° = 0.0000 MPa.',
            'So, the transverse plane is the pure-tension read — lesson 1.1\'s number, now with the reason it needed no shear term.'],
          answer: 'σ = 200.0000 MPa, τ = 0 — the transverse plane is the pure-tension read.' },
        { q: 'A rod of transverse area A = 200 mm² is cut at θ = 30° from the cross-section. Compute the inclined plane\'s area.',
          solution: ['Split: the incline lengthens the chord by 1/cosθ.',
            'Take the rule: A_θ = A/cosθ.',
            'Compute: 200/cos30° = 200/0.866025 = 230.9401 mm².',
            'Check the sense: a quarter more material presents itself to the same flow — the stress read must fall accordingly.'],
          answer: 'A_θ = 230.9401 mm² — the slant presents 15.47 percent more area.' },
        { q: 'Price the longitudinal plane (θ = 90°) of the same rod, and state the sliding-planes fact it demonstrates.',
          solution: ['Split: substitute θ = 90°.',
            'Take the normal read: σ = 200 cos²90° = 0.',
            'Check the shear: τ = 100 sin180° = 0.',
            'So, the longitudinal plane carries NOTHING — like a book\'s pages, the fibres slide past with no resistance called into play, which is why wood splits along the grain and straws buckle individually.'],
          answer: 'σ = 0, τ = 0 — the longitudinal plane carries nothing (the sliding-planes fact).' },
      ] },
      { level: 'L2', questions: [
        { q: 'From the theta census table, price the 60° plane of the witness rod and say which demand now dominates.',
          solution: ['Split: closed forms at θ = 60°.',
            'Take the normal: σ = 200 cos²60° = 200 × 0.25 = 50.0000 MPa.',
            'Check the shear: τ = 100 sin120° = 100 × 0.866025 = 86.6025 MPa.',
            'So, shear now dominates — 86.6025 against 50.0000 — the mirror image of the 30° plane, where tension led.'],
          answer: '60°: (50.0000, 86.6025) MPa — shear dominates, the mirror of 30°.' },
        { q: 'A lighter rod carries σ0 = 80 MPa. Price its 45° plane.',
          solution: ['Split: the 45° plane has its own pair of one-line reads.',
            'Take the normal: σ = 80 cos²45° = 80 × 0.5 = 40.0000 MPa.',
            'Check the shear: τ = 40 sin90° = 40.0000 MPa — at 45° both reads equal σ0/2.',
            'So, (40, 40): the summit\'s signature is the tie — σ_θ = τ_θ = σ0/2 at exactly 45°.'],
          answer: '45°: (40.0000, 40.0000) MPa — the reads tie at σ0/2 each.' },
        { q: 'The 30° plane of the witness rod reads σ = 150.0000 MPa. Without recomputing from scratch, price the 120° companion\'s normal read.',
          solution: ['Split: use the perpendicular-pair invariant — the normals reassemble the flow.',
            'Take the invariant: σ + σ′ = σ0 = 200.0000, always.',
            'Compute: σ′ = 200 − 150.0000 = 50.0000 MPa.',
            'Check against the direct form: 200 cos²120° = 200 × 0.25 = 50.0000 ✓ — the invariant and the closed form agree, as they must.'],
          answer: 'σ′ = 50.0000 MPa — one subtraction, by the invariant.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Decompose the witness rod\'s flow on its 30° plane: P = 40 kN, A = 200 mm². Find the inclined area, both force components, and both stress reads.',
          solution: ['Split: components of FORCE first, then divide by the inclined AREA.',
            'Take the area: A_θ = 200/cos30° = 230.9401 mm².',
            'Resolve the flow: normal to the plane P cos30° = 34.641 kN; along the plane P sin30° = 20 kN.',
            'Now, divide: σ = 34641/230.9401 = 150.0000 MPa; τ = 20000/230.9401 = 86.6025 MPa.',
            'Check the closed forms: 200 cos²30° = 150.0000 and 100 sin60° = 86.6025 — wedge equilibrium and formulas agree to the digit.',
            'Hence, the decomposition triangle below, drawn to scale, is the whole computation in one picture.'],
          figures: [{ caption: 'The 30° decomposition to scale: P = 40 kN resolved into the normal 34.641 kN and the shear 20 kN, closing a right-angled triangle, beside the transverse area 200 mm² against the inclined 230.9401 mm² — the reads 150.0000 and 86.6025 MPa.', svg: somCS1() }],
          answer: 'A_θ = 230.9401 mm²; 34.641 kN normal and 20 kN shear; σ = 150.0000 MPa, τ = 86.6025 MPa.' },
        { q: 'A rod carries σ0 = 150 MPa. Price its 30° plane.',
          solution: ['Split: the closed forms, one substitution each.',
            'Take the normal: σ = 150 cos²30° = 150 × 0.75 = 112.5000 MPa.',
            'Check the shear: τ = 75 sin60° = 75 × 0.866025 = 64.9519 MPa.',
            'So, the reads scale linearly with σ0 — the lighter rod\'s 30° plane carries exactly three-quarters of the witness\'s pair (112.5/150 = 64.9519/86.6025 = 0.75).'],
          answer: '30° on σ0 = 150: (112.5000, 64.9519) MPa — the census scales with σ0.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Inverse problem: on the witness rod (σ0 = 200 MPa), a plane is wanted whose shear read is exactly 60 MPa. Find both angles that deliver it.',
          solution: ['Split: run the shear form backwards — an arcsine problem.',
            'Take the form: 60 = 100 sin2θ, so sin2θ = 0.6.',
            'Compute the principal value: 2θ = arcsin0.6 = 36.8699°, hence θ = 18.4349°.',
            'Now, the mirror: sin2θ = 0.6 also at 2θ = 180° − 36.8699° = 143.1301°, hence θ = 71.5651°.',
            'Check both: cos²18.4349° and cos²71.5651° differ (the normal reads are 179.4 and 20.6 MPa scale) — same shear, two very different planes; the pair sums to 90°, the census\'s own symmetry.'],
          answer: 'θ = 18.4349° and 71.5651° — sin2θ = 0.6 has exactly two solutions in 0-90°.' },
        { q: 'The cube census transfers: σ_x = 90 MPa, σ_y = −40 MPa, τ_xy = 30 MPa, cube side 4 mm. Price the face area, all three forces, and the moment-balance couple.',
          solution: ['Split: area first, forces second, couples as the close.',
            'Take the face: 4 × 4 = 16 mm².',
            'Compute the normals: 90 × 16 = 1440 N on the x-faces (tension); −40 × 16 = −640 N on the y-faces (compression, the sign reporting honestly).',
            'Now, the shear: 30 × 16 = 480 N per face.',
            'Check the balance: the couple is 480 × 4 = 1920 N·mm, and the complementary couple must match — τ_yx = 30 MPa follows from ΣM = 0.',
            'Hence, the mixed-sign cube prices exactly like the W7 witness — the grammar is load-independent.'],
          figures: [{ caption: 'The couple census on the 4 mm cube: the 480 N shear pair on a 4 mm arm makes the 1920 N·mm couple, matched exactly by its complementary pair — the moment balance forcing τ_xy = τ_yx = 30 MPa.', svg: somCS2() }],
          answer: 'Face 16 mm²; forces 1440 / −640 / 480 N; couple 1920 N·mm — τ_xy = τ_yx = 30 MPa.' },
      ] },
      { level: 'L5', questions: [
        { q: 'A rod carries σ0 = 120 MPa. Price its 20° plane and verify the resultant identity R = σ0 cosθ.',
          solution: ['Split: components first, resultant second, identity as the check.',
            'Take the reads: σ = 120 cos²20° = 105.9627 MPa; τ = 60 sin40° = 38.5673 MPa.',
            'Compute the resultant: R = √(105.9627² + 38.5673²) = √12712.2 = 112.7631 MPa.',
            'Check the identity: σ0 cos20° = 120 × 0.939693 = 112.7631 MPa — exact agreement.',
            'So, any computed (σ, τ) pair that fails to recombine to σ0 cosθ is wrong, however plausible the digits — the cheapest error-catcher the census owns.'],
          answer: '(105.9627, 38.5673) MPa; R = 112.7631 = 120 cos20° — the identity closing the census.' },
        { q: 'Price the perpendicular pair at 25° on the witness rod (σ0 = 200 MPa) and verify both halves of the invariant.',
          solution: ['Split: the 25° read, then its 115° companion, then the two invariant checks.',
            'Take the 25° read: σ = 200 cos²25° = 164.2788 MPa; τ = 100 sin50° = 76.6044 MPa.',
            'Now, the companion at 115°: σ′ = 200 sin²25° = 35.7212 MPa; τ′ = −76.6044 MPa.',
            'Check the normal invariant: 164.2788 + 35.7212 = 200.0000 — the flow reassembled exactly.',
            'Check the shear pair: 76.6044 + (−76.6044) = 0 — the complementary reads cancel.',
            'Hence, at an arbitrary angle (25°, not a table favorite) both laws hold to the fourth decimal — they are equilibrium, not coincidence.'],
          answer: '25°: (164.2788, 76.6044); 115°: (35.7212, −76.6044); σ + σ′ = 200.0000 and τ′ = −τ.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The two 45°-families: the plane at 45° carries shear +100 MPa and the plane at 135° carries −100 MPa (both with σ = 100). Explain what the SIGN of the shear records physically, why a bond that must resist shear should never sit at 45°, and how the census\'s sign bookkeeping scales up to the stress cube\'s τ_xy = τ_yx law.',
          solution: ['Split the sign: τ_θ = (σ0/2) sin2θ is positive on 0-90° and negative on 90-180° — the magnitude is the slide\'s size, the sign is its SENSE.',
            'Now, the physical read: on the 45° plane the material above the plane slides one way relative to the material below; on the 135° plane the slide reverses — the pair of arrows would spin the little element between them. Sign records rotation sense, and that is why it survives every transformation: the wedge\'s moment balance would catch a wrong sign instantly.',
            'Take the bond design: a shear-limited bond avoids 45° because there τ = σ0/2 = 100 MPa is the PEAK — the worst plane in the census for a glue weak in shear; the transverse bond carries τ = 0, and intermediate angles walk the demand down the sine curve toward safety.',
            'Check the scale-up: the same moment-balance logic, run on the 3-D cube with lever arms s on two perpendicular face pairs, is what forces τ_xy = τ_yx — the 45° lesson\'s sign discipline becomes the cube\'s complementary-shear law; neither is a convention, both are ΣM = 0.',
            'So, the honest close: signs are physics (rotation sense), 45° is the shear summit (avoid it for shear-limited bonds, seek it when testing shear strength), and the bookkeeping that kept the wedge honest is the same bookkeeping that makes the nine-component cube legal.'],
          answer: 'The shear\'s sign records the slide\'s sense (the 45°/135° pair spin the element oppositely); shear-limited bonds avoid 45° because τ = σ0/2 peaks there; and the same moment-balance logic forces τ_xy = τ_yx on the cube — sign bookkeeping is equilibrium, scaled up.' },
      ] },
    ] },
  ],
}
