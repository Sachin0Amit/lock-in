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
