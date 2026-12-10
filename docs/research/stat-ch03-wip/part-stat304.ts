import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c31 = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // mid text — bright lime
  teal: '#0d9488', // captions, light strokes, secondary structure
  tealInk: '#0f766e', // teal ink text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — arrows, highlights, key values
  red: '#dc2626', // warning / negative verdict
  green: '#16a34a', // structure strokes — vivid green
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators
  faint: '#5eead4', // faint grids, unpicked borders, dots
  white: '#ffffff',
  paper: '#fffdf5',
}
const f31 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* stat3D SVG helpers (plain text only — no $, minus is U+2212,        */
/* ranges use the en dash, never a hyphen before a digit)              */
/* ------------------------------------------------------------------ */
const r31 = (v: number): number => Math.round(v * 10) / 10

const stat3DTxt = (
  x: number, y: number, s: string,
  size = 13, color = c31.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r31(x)}" y="${r31(y)}" font-family="${f31}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const stat3DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c31.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${r31(x1)}" y1="${r31(y1)}" x2="${r31(x2)}" y2="${r31(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const stat3DDot = (x: number, y: number, color = c31.ink, r = 4): string =>
  `<circle cx="${r31(x)}" cy="${r31(y)}" r="${r}" fill="${color}"/>`

const stat3DRing = (x: number, y: number, color = c31.green, r = 10): string =>
  `<circle cx="${r31(x)}" cy="${r31(y)}" r="${r}" fill="${c31.panel}" stroke="${color}" stroke-width="2"/>`

const stat3DBar = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 1.8, opacity = 1,
): string =>
  `<rect x="${r31(x)}" y="${r31(y)}" width="${r31(w)}" height="${r31(h)}" fill="${fill}" fill-opacity="${opacity}" stroke="${stroke}" stroke-width="${sw}"/>`

const stat3DRail = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 1.8,
): string =>
  `<rect x="${r31(x)}" y="${r31(y)}" width="${r31(w)}" height="${r31(h)}" rx="10" fill="${fill}" fill-opacity="0.6" stroke="${stroke}" stroke-width="${sw}"/>`

const stat3DHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r31(x)},${r31(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const stat3DArrow = (
  x1: number, y1: number, x2: number, y2: number, color = c31.orange, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return stat3DLine(x1, y1, x2, y2, color, w, dash) + stat3DHead(x2, y2, a, color, 8.5)
}

const stat3DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* THE PINNED DATASETS — every number computed here in code, never     */
/* eyeballed (engine v-stat304.ts recomputes them all)                 */
/* ------------------------------------------------------------------ */
const PA = [40, 45, 50, 55, 60]
const PB = [30, 35, 40, 45, 50]
const PX = [40, 60, 70, 50, 55]
const PY = [55, 45, 50, 60, 65]
const FC_F = [4, 6, 10, 8, 7, 5]
const FC_MID = [5, 15, 25, 35, 45, 55]

/* ------------------------------------------------------------------ */
/* F1 — the two-ruler contrast: the SAME sigma band 5*sqrt(2) drawn    */
/* on both scales, the relative bands 14.14% vs 17.68% boxed           */
/* ------------------------------------------------------------------ */
const stat3DTwoRulerFig = (): string => {
  const W = 768, H = 330
  const Xa = (v: number): number => 70 + (v - 28) * 8
  const Xb = (v: number): number => 70 + (v - 18) * 8
  const p: string[] = []
  p.push(stat3DTxt(384, 26, 'the two-ruler contrast: one sigma band, two levels, two CVs', 13, c31.ink, 'middle', '700'))
  // ruler A — mean 50
  p.push(stat3DRail(40, 80, 560, 64, c31.panel, c31.green, 1.8))
  p.push(stat3DTxt(56, 104, 'A', 13, c31.ink, 'middle', '700'))
  p.push(stat3DLine(70, 126, 400, 126, c31.green, 2.5))
  p.push(stat3DBar(189.4, 112, 113.1, 28, c31.panel2, c31.orange, 1.8))
  p.push(stat3DRing(246, 126, c31.orange, 10))
  p.push(stat3DTxt(246, 98, 'mean 50', 12, c31.orange, 'middle', '700'))
  for (const [v, x] of [[30, 86], [40, 166], [50, 246], [60, 326]] as Array<[number, number]>) {
    p.push(stat3DLine(x, 122, x, 130, c31.tealInk, 1.6))
    p.push(stat3DTxt(x, 142, String(v), 11.5, c31.tealInk, 'middle', '600'))
    p.push(stat3DDot(Xa(v), 126, c31.tealInk, 4.5))
  }
  p.push(stat3DTxt(246, 168, 'σ = 5√2 ≈ 7.0711', 11.5, c31.amber, 'middle', '700'))
  p.push(stat3DBar(620, 84, 100, 44, c31.panel2, c31.orange, 2))
  p.push(stat3DTxt(670, 112, 'CV = 14.14%', 13, c31.orange, 'middle', '700'))
  // ruler B — mean 40, the SAME band width
  p.push(stat3DRail(40, 190, 560, 64, c31.panel, c31.green, 1.8))
  p.push(stat3DTxt(56, 214, 'B', 13, c31.ink, 'middle', '700'))
  p.push(stat3DLine(70, 236, 400, 236, c31.green, 2.5))
  p.push(stat3DBar(209.4, 222, 113.1, 28, c31.panel2, c31.orange, 1.8))
  p.push(stat3DRing(246, 236, c31.orange, 10))
  p.push(stat3DTxt(246, 208, 'mean 40', 12, c31.orange, 'middle', '700'))
  for (const [v, x] of [[20, 86], [30, 166], [40, 246], [50, 326]] as Array<[number, number]>) {
    p.push(stat3DLine(x, 232, x, 240, c31.tealInk, 1.6))
    p.push(stat3DTxt(x, 252, String(v), 11.5, c31.tealInk, 'middle', '600'))
    p.push(stat3DDot(Xb(v), 236, c31.tealInk, 4.5))
  }
  p.push(stat3DTxt(246, 278, 'σ = 5√2 ≈ 7.0711 (the same band)', 11.5, c31.amber, 'middle', '700'))
  p.push(stat3DBar(620, 194, 100, 44, c31.panel2, c31.orange, 2))
  p.push(stat3DTxt(670, 222, 'CV = 17.68%', 13, c31.orange, 'middle', '700'))
  p.push(stat3DTxt(384, 306, 'the same σ band on both rulers — B is relatively wilder: 17.68% > 14.14%', 12, c31.teal, 'middle', '600'))
  return stat3DSvg(W, H, 'The two-ruler contrast for the A and B datasets: the same sigma band of width 5 root 2 drawn on the mean 50 scale and the mean 40 scale, with CV boxes 14.14 percent and 17.68 percent, showing B is relatively wilder', p)
}

/* ------------------------------------------------------------------ */
/* F2 — the X/Y face-off: two dot-rows about the same centre 55,       */
/* sigma 10 vs sigma 5*sqrt(2), the CV verdicts boxed                  */
/* ------------------------------------------------------------------ */
const stat3DFaceoffFig = (): string => {
  const W = 740, H = 350
  const X = (v: number): number => 80 + (v - 35) * 9.5
  const p: string[] = []
  p.push(stat3DTxt(370, 26, 'the face-off: same mean 55, different σ — the lower CV wins', 13, c31.ink, 'middle', '700'))
  p.push(stat3DLine(297.5, 90, 297.5, 280, c31.amber, 1.6, '4 4'))
  // row X
  p.push(stat3DBar(202.5, 106, 190, 28, c31.panel, c31.tealInk, 1.8))
  p.push(stat3DTxt(80, 124, 'X', 13, c31.tealInk, 'middle', '700'))
  for (const v of PX) {
    p.push(stat3DDot(X(v), 120, c31.tealInk, 6))
    p.push(stat3DTxt(X(v), v === 55 ? 92 : 96, String(v), 11.5, c31.tealInk, 'middle', '700'))
  }
  p.push(stat3DRing(297.5, 120, c31.tealInk, 10))
  p.push(stat3DTxt(420, 124, 'σ = 10', 12, c31.amber, 'start', '700'))
  p.push(stat3DBar(560, 96, 140, 50, c31.panel2, c31.tealInk, 2))
  p.push(stat3DTxt(630, 118, 'CV = 18.18%', 13, c31.tealInk, 'middle', '700'))
  p.push(stat3DTxt(630, 140, 'wilder', 11.5, c31.tealInk, 'middle', '600'))
  // row Y
  p.push(stat3DBar(225.3, 226, 144.4, 28, c31.panel2, c31.orange, 1.8))
  p.push(stat3DTxt(80, 244, 'Y', 13, c31.orange, 'middle', '700'))
  for (const v of PY) {
    p.push(stat3DDot(X(v), 240, c31.orange, 6))
    p.push(stat3DTxt(X(v), v === 55 ? 212 : 216, String(v), 11.5, c31.orange, 'middle', '700'))
  }
  p.push(stat3DRing(297.5, 240, c31.orange, 10))
  p.push(stat3DTxt(420, 244, 'σ = 5√2 ≈ 7.0711', 12, c31.amber, 'start', '700'))
  p.push(stat3DBar(560, 216, 140, 50, c31.panel2, c31.orange, 2))
  p.push(stat3DTxt(630, 238, 'CV = 12.86%', 13, c31.orange, 'middle', '700'))
  p.push(stat3DTxt(630, 260, 'more consistent', 11.5, c31.orange, 'middle', '700'))
  p.push(stat3DTxt(370, 320, 'same centre 55 — the relative spread alone decides: Y is the more consistent series', 12, c31.teal, 'middle', '600'))
  return stat3DSvg(W, H, 'The face-off of datasets X and Y: two dot rows sharing the centre 55 on a dashed guide, the sigma 10 band of X versus the narrower sigma 7.07 band of Y, with verdict boxes CV 18.18 percent wilder and CV 12.86 percent more consistent', p)
}

/* ------------------------------------------------------------------ */
/* F3 — the two-thermometers picture: the same sigma bar attached at   */
/* 20 deg C and at 68 deg F, the CV labels 25% vs 13.24%               */
/* ------------------------------------------------------------------ */
const stat3DThermoFig = (): string => {
  const W = 700, H = 380
  const T = (v: number): number => 260 - 4 * v
  const U = (v: number): number => 300 - 3 * v
  const p: string[] = []
  p.push(stat3DTxt(350, 26, 'the zero-shift trap: one climate, two CVs', 13, c31.ink, 'middle', '700'))
  // Celsius thermometer
  p.push(stat3DTxt(200, 108, 'Celsius', 12.5, c31.ink, 'middle', '700'))
  p.push(stat3DBar(192, 120, 16, 160, c31.paper, c31.green, 2))
  p.push(stat3DBar(186, 160, 28, 40, c31.panel, c31.orange, 1.8))
  p.push(stat3DBar(195, 180, 10, 100, c31.orange, c31.orange, 1.2))
  p.push(`<circle cx="200" cy="300" r="20" fill="${c31.orange}" stroke="${c31.tealInk}" stroke-width="2"/>`)
  p.push(stat3DLine(186, 180, 214, 180, c31.orange, 2))
  for (const v of [0, 5, 10, 15, 20, 25]) {
    p.push(stat3DLine(184, T(v), 192, T(v), c31.tealInk, 1.6))
    p.push(stat3DTxt(178, T(v) + 4, String(v), 11.5, c31.tealInk, 'end', '600'))
  }
  p.push(stat3DTxt(250, 162, 'σ = 5°C', 12, c31.amber, 'start', '700'))
  p.push(stat3DTxt(250, 184, 'mean 20°C', 12, c31.orange, 'start', '700'))
  p.push(stat3DTxt(200, 344, 'CV = 5/20 × 100 = 25%', 12.5, c31.tealInk, 'middle', '700'))
  // the same-climate arrow
  p.push(stat3DArrow(240, 205, 460, 205, c31.orange, 2.4, '6 5'))
  p.push(stat3DTxt(350, 221, 'the same climate', 11.5, c31.amber, 'middle', '700'))
  // Fahrenheit thermometer
  p.push(stat3DTxt(500, 58, 'Fahrenheit', 12.5, c31.ink, 'middle', '700'))
  p.push(stat3DBar(492, 80, 16, 220, c31.paper, c31.green, 2))
  p.push(stat3DBar(486, 69, 28, 54, c31.panel, c31.orange, 1.8))
  p.push(stat3DBar(495, 96, 10, 204, c31.orange, c31.orange, 1.2))
  p.push(`<circle cx="500" cy="320" r="20" fill="${c31.orange}" stroke="${c31.tealInk}" stroke-width="2"/>`)
  p.push(stat3DLine(486, 96, 514, 96, c31.orange, 2))
  for (const v of [0, 20, 40, 60]) {
    p.push(stat3DLine(484, U(v), 492, U(v), c31.tealInk, 1.6))
    p.push(stat3DTxt(478, U(v) + 4, String(v), 11.5, c31.tealInk, 'end', '600'))
  }
  p.push(stat3DTxt(550, 78, 'σ = 9°F', 12, c31.amber, 'start', '700'))
  p.push(stat3DTxt(550, 100, 'mean 68°F', 12, c31.orange, 'start', '700'))
  p.push(stat3DTxt(500, 352, 'CV = 9/68 × 100 ≈ 13.24%', 12.5, c31.tealInk, 'middle', '700'))
  p.push(stat3DTxt(350, 374, 'the spread rescales ×1.8, the zero re-anchors — the CV collapses from 25% to 13.24%', 12, c31.teal, 'middle', '600'))
  return stat3DSvg(W, H, 'Two thermometers holding the same climate: the Celsius tube shows mean 20 degrees with the sigma 5 band 15 to 25 and CV 25 percent, the Fahrenheit tube shows mean 68 with the sigma 9 band 59 to 77 and CV 13.24 percent, joined by a same-climate arrow', p)
}

/* ------------------------------------------------------------------ */
/* F4 — the grouped CV bars: G1 34.99% vs the ch.2 table 48.72%        */
/* ------------------------------------------------------------------ */
const stat3DGroupedBarsFig = (): string => {
  const W = 640, H = 320
  const p: string[] = []
  p.push(stat3DTxt(320, 22, 'the grouped verdict: two CV bars', 13, c31.ink, 'middle', '700'))
  p.push(stat3DLine(60, 170, 580, 170, c31.sep, 1.4, '4 4'))
  p.push(stat3DTxt(52, 174, '20%', 11.5, c31.tealInk, 'end', '600'))
  p.push(stat3DLine(60, 90, 580, 90, c31.sep, 1.4, '4 4'))
  p.push(stat3DTxt(52, 94, '40%', 11.5, c31.tealInk, 'end', '600'))
  p.push(stat3DLine(60, 250, 580, 250, c31.green, 2.5))
  p.push(stat3DBar(130, 110, 120, 140, c31.teal, c31.tealInk, 1.8, 0.75))
  p.push(stat3DTxt(190, 98, '34.99%', 13, c31.tealInk, 'middle', '700'))
  p.push(stat3DBar(340, 55, 120, 195, c31.panel2, c31.orange, 2))
  p.push(stat3DTxt(400, 44, '48.72%', 13, c31.orange, 'middle', '700'))
  p.push(stat3DTxt(190, 272, 'G1 (the 3.1 + 3.3 table)', 11.5, c31.ink, 'middle', '700'))
  p.push(stat3DTxt(190, 292, 'mean 35, σ = 5√6 ≈ 12.2474', 11.5, c31.tealInk, 'middle', '600'))
  p.push(stat3DTxt(400, 272, 'ch. 2 table', 11.5, c31.ink, 'middle', '700'))
  p.push(stat3DTxt(400, 292, 'mean 30.75, σ ≈ 14.9812', 11.5, c31.tealInk, 'middle', '600'))
  p.push(stat3DTxt(320, 314, 'the ch. 2 group is relatively more spread: 48.72% against 34.99%', 12, c31.teal, 'middle', '600'))
  return stat3DSvg(W, H, 'Two grouped CV bars against a percent axis: the G1 table bar at 34.99 percent and the chapter 2 forty student table bar at 48.72 percent, with means and sigmas beneath, the chapter 2 group relatively more spread', p)
}

/* ------------------------------------------------------------------ */
/* Solution figure S1 (Ex7) — the face-off fragment                    */
/* ------------------------------------------------------------------ */
const stat3DFaceMiniFig = (): string => {
  const W = 620, H = 230
  const X = (v: number): number => 70 + (v - 40) * 8
  const p: string[] = []
  p.push(stat3DTxt(310, 24, 'the X/Y face-off: same mean 55, lower CV wins', 12.5, c31.ink, 'middle', '700'))
  p.push(stat3DLine(190, 50, 190, 190, c31.amber, 1.6, '4 4'))
  p.push(stat3DBar(110, 66, 160, 28, c31.panel, c31.tealInk, 1.8))
  p.push(stat3DTxt(46, 84, 'X', 12.5, c31.tealInk, 'middle', '700'))
  for (const v of PX) p.push(stat3DDot(X(v), 80, c31.tealInk, 5.5))
  p.push(stat3DRing(190, 80, c31.tealInk, 9))
  p.push(stat3DTxt(420, 84, 'CV = 18.18%', 12, c31.tealInk, 'start', '700'))
  p.push(stat3DBar(133.4, 136, 113.2, 28, c31.panel2, c31.orange, 1.8))
  p.push(stat3DTxt(46, 154, 'Y', 12.5, c31.orange, 'middle', '700'))
  for (const v of PY) p.push(stat3DDot(X(v), 150, c31.orange, 5.5))
  p.push(stat3DRing(190, 150, c31.orange, 9))
  p.push(stat3DTxt(420, 154, 'CV = 12.86%', 12, c31.orange, 'start', '700'))
  p.push(stat3DTxt(310, 200, 'Y is the more consistent: 12.86% < 18.18%', 12, c31.teal, 'middle', '600'))
  return stat3DSvg(W, H, 'Face-off fragment for exercise 7: the X row and the Y row about the shared centre 55, the Y band narrower, verdicts CV 18.18 percent and CV 12.86 percent', p)
}

/* ------------------------------------------------------------------ */
/* Solution figure S2 (Ex8) — the same-sigma band fragment             */
/* ------------------------------------------------------------------ */
const stat3DBandMiniFig = (): string => {
  const W = 640, H = 230
  const X = (v: number): number => 60 + (v - 20) * 3.4
  const p: string[] = []
  p.push(stat3DTxt(320, 24, 'the same σ = 9 band, two levels', 12.5, c31.ink, 'middle', '700'))
  p.push(stat3DLine(60, 100, 320, 100, c31.green, 2.5))
  p.push(stat3DBar(91.8, 86, 61.2, 28, c31.panel2, c31.orange, 1.8))
  p.push(stat3DRing(122.4, 100, c31.orange, 9))
  p.push(stat3DTxt(122.4, 70, 'mean 36', 12, c31.orange, 'middle', '700'))
  for (const v of [20, 40, 60, 80]) {
    p.push(stat3DLine(X(v), 96, X(v), 104, c31.tealInk, 1.6))
    p.push(stat3DTxt(X(v), 118, String(v), 11.5, c31.tealInk, 'middle', '600'))
  }
  p.push(stat3DTxt(330, 104, 'CV = 25%', 12, c31.amber, 'start', '700'))
  p.push(stat3DLine(60, 180, 320, 180, c31.green, 2.5))
  p.push(stat3DBar(214.2, 166, 61.2, 28, c31.panel2, c31.orange, 1.8))
  p.push(stat3DRing(244.8, 180, c31.orange, 9))
  p.push(stat3DTxt(244.8, 150, 'mean 72', 12, c31.orange, 'middle', '700'))
  for (const v of [20, 40, 60, 80]) {
    p.push(stat3DLine(X(v), 176, X(v), 184, c31.tealInk, 1.6))
    p.push(stat3DTxt(X(v), 198, String(v), 11.5, c31.tealInk, 'middle', '600'))
  }
  p.push(stat3DTxt(330, 184, 'CV = 12.5%', 12, c31.amber, 'start', '700'))
  p.push(stat3DTxt(320, 220, 'same spread, different level — the lower level doubles the CV', 12, c31.teal, 'middle', '600'))
  return stat3DSvg(W, H, 'Band fragment for exercise 8: the same sigma 9 band drawn on the mean 36 ruler with CV 25 percent and on the mean 72 ruler with CV 12.5 percent', p)
}

/* ------------------------------------------------------------------ */
/* Solution figure S3 (Ex12) — the grouped CV bars fragment            */
/* ------------------------------------------------------------------ */
const stat3DBarsMiniFig = (): string => {
  const W = 560, H = 250
  const p: string[] = []
  p.push(stat3DTxt(260, 24, 'the grouped CV bars', 12.5, c31.ink, 'middle', '700'))
  p.push(stat3DLine(50, 200, 510, 200, c31.green, 2.5))
  p.push(stat3DBar(110, 95, 120, 105, c31.teal, c31.tealInk, 1.8, 0.75))
  p.push(stat3DTxt(170, 83, '34.99%', 12.5, c31.tealInk, 'middle', '700'))
  p.push(stat3DBar(310, 54, 120, 146, c31.panel2, c31.orange, 2))
  p.push(stat3DTxt(380, 44, '48.72%', 12.5, c31.orange, 'middle', '700'))
  p.push(stat3DTxt(170, 220, 'G1', 11.5, c31.ink, 'middle', '700'))
  p.push(stat3DTxt(370, 220, 'ch. 2 table', 11.5, c31.ink, 'middle', '700'))
  p.push(stat3DTxt(280, 242, 'routes agree: σ² = 224.4375 both ways', 12, c31.teal, 'middle', '600'))
  return stat3DSvg(W, H, 'CV bars fragment for exercise 12: the G1 bar at 34.99 percent and the chapter 2 table bar at 48.72 percent with the two routes agreeing on sigma squared 224.4375', p)
}

/* ================================================================== */
/* LESSON 3.4 — The Coefficient of Variation                            */
/* ================================================================== */
export const lessonStat304: Lesson = {
  id: 'stat-the-coefficient-of-variation',
  number: '3.4',
  title: 'The Coefficient of Variation',
  concepts: [
    'coefficient of variation',
    'relative spread',
    'consistency',
    'unit-free comparison',
    'zero-shift trap',
    'grouped coefficient of variation',
    'more-consistent verdict',
  ],
  objectives: [
    'Define the coefficient of variation $\\text{CV} = \\frac{\\sigma}{\\bar{x}} \\cdot 100$ and compute it for ungrouped and grouped data',
    'Decide the more-consistent verdict between two series from their CVs, and say exactly when the verdict is licensed',
    'Diagnose the zero-shift trap: why the same climate shows CV 25% in Celsius and 13.24% in Fahrenheit, and why CV is honest only on ratio scales',
    'Compute grouped CVs from reused tables (G1 and the ch.2 40-student table) and rank them by relative spread',
    'State the scale law $\\text{CV}(kx) = \\text{CV}(x)$ and the shift law of the CV, and name the failure modes of relative spread',
  ],
  prerequisites: ['stat-variance-and-standard-deviation-derived', 'stat-the-mean-ungrouped-and-grouped'],
  sources: ['openstax-intro-statistics', 'ncert-11-statistics', 'cengage-m2-statistics'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'From Absolute to Relative: the Instrument That Carries No Units' },
    {
      kind: 'para',
      text: 'Lesson 3.3 handed this chapter its most powerful absolute instrument: the variance $\\sigma^2$ and its square root $\\sigma$, computed from squared deviations about the mean. With it, the spread of ten study hours and the spread of forty grouped marks both collapsed to single honest numbers. But the standard deviation carries its data’s units wherever it goes: a σ of 8 marks, a σ of 8 rupees and a σ of 8 minutes are three different animals wearing one symbol. Comparing an 8-mark spread with an 8-rupee spread is not a calculation, it is a category error — marks and rupees do not live on a common ruler, so no absolute number can arbitrate between them.',
    },
    {
      kind: 'para',
      text: 'What a cross-scale comparison needs is an instrument that sheds its units: the spread measured not in marks or rupees but as a FRACTION of the level. That instrument is the relative spread — σ taken as a proportion of the mean — and its percentaged public face is the coefficient of variation. A series with σ = 8 about a mean of 40 carries 0.2 units of spread per unit of level; a series with the same σ = 8 about a mean of 20 carries 0.4. The absolute spread is identical; the relative spread has doubled, because the same turbulence sits on half the base. Every comparison this lesson makes — across scales, across units, across tables — is decided by this one ratio, never by σ alone.',
    },
    {
      kind: 'para',
      text: 'Four pinned threads run through the lesson. The A/B pair carries the same σ = 5√2 ≈ 7.0711 on two different levels, and the two-ruler contrast of Figure F1 shows the identical band widening relatively as the level drops. The X/Y pair shares the mean 55 with different spreads, and the face-off of Figure F2 turns their CVs into the classic “more consistent” verdict. The two thermometers of Figure F3 hold ONE climate in two scales and expose the zero-shift trap — the CV’s darkest honesty. And the grouped pair, G1 against the ch.2 forty-student table, lands the CV bars of Figure F4 on real examination tables. Every number is recomputed by the engine before any prose; the exercises then grade the same crafts L1 to L6.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why relative spread deserves its own lesson',
      text: 'The mean, the deviation, the variance and σ all answer questions about ONE dataset at ONE scale. The coefficient of variation answers a different question entirely: how turbulent is this series FOR ITS SIZE? That is the question an investor asks of two funds, a coach asks of two batsmen, a quality engineer asks of two filling machines. The instrument is one division — but the division rewrites what comparisons are legal, which verdicts are licensed, and where the trapdoor sits. One ratio, audited honestly, closes the chapter.',
    },
    /* -------------------------------------------------------------- */
    /* 2. CV defined                                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Coefficient of Variation, Defined' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The coefficient of variation',
      text: 'For a series with mean $\\bar{x}$ (with $\\bar{x} \\neq 0$) and standard deviation $\\sigma$, the coefficient of variation is $\\text{CV} = \\frac{\\sigma}{\\bar{x}} \\times 100$. It reads: the spread per hundred units of level. Its un-percentaged form $\\frac{\\sigma}{\\bar{x}}$ is the coefficient of standard deviation. The CV carries no units at all: marks cancel marks, rupees cancel rupees, so two series on any scales whatsoever can finally be compared — provided the comparison is honest about where zero sits (Section 4).',
    },
    {
      kind: 'para',
      text: 'Compute the CV of series A = [40, 45, 50, 55, 60] and watch the machinery engage. The deviations from the mean 50 are −10, −5, 0, 5, 10, their squares sum to 100 + 25 + 0 + 25 + 100 = 250, and σ² = 250/5 = 50 — so σ = √50 = 5√2 ≈ 7.0711 marks. The CV is therefore $\\text{CV}_A = \\frac{5\\sqrt{2}}{50} \\times 100 = 10\\sqrt{2} \\approx 14.14\\%$: per 100 marks of level, series A scatters about 14.14 marks. The number has no units left in it; the marks cancelled in the division. What remains is pure relative shape, portable across any scale in the book.',
    },
    {
      kind: 'para',
      text: 'Now series B = [30, 35, 40, 45, 50]. Its deviations from the mean 40 are −10, −5, 0, 5, 10 — the IDENTICAL multiset — so σ² = 50 and σ = 5√2 again, exactly as for A. But the CV is $\\text{CV}_B = \\frac{5\\sqrt{2}}{40} \\times 100 = 12.5\\sqrt{2} \\approx 17.68\\%$. Same absolute spread, higher relative spread: the engine’s ratio check confirms CV_B/CV_A = 50/40 = 1.25, the inverse ratio of the means. B is relatively wilder, not because it scatters more (it does not — the bands are the same width) but because the same turbulence stands on a lower base. Figure F1 draws this two-ruler contrast: one band of width 5√2, two levels, two CVs.',
    },
    {
      kind: 'derivation',
      title: 'The scale law: multiplying every value by k leaves the CV unchanged',
      statement: 'Prove that for any dataset and any positive constant $k$, $\\text{CV}(kx) = \\text{CV}(x)$.',
      steps: [
        {
          label: 'Apply the scale laws of Lessons 2.1 and 3.3',
          formula: '\\sigma(kx) = k\\,\\sigma(x), \\qquad \\overline{kx} = k\\bar{x}',
          explanation: 'Lesson 3.3 proved that scaling every observation by k multiplies σ by k, and Lesson 2.1 proved the mean obeys the same law. Both level and spread scale together.',
        },
        {
          label: 'Form the CV of the scaled series',
          formula: '\\text{CV}(kx) = \\frac{\\sigma(kx)}{\\overline{kx}} \\times 100 = \\frac{k\\,\\sigma(x)}{k\\,\\bar{x}} \\times 100',
          explanation: 'The factor k appears in both numerator and denominator.',
        },
        {
          label: 'Cancel',
          formula: '\\text{CV}(kx) = \\frac{\\sigma(x)}{\\bar{x}} \\times 100 = \\text{CV}(x)',
          explanation: 'The k cancels exactly. The CV measures the shape of the data, not its size — which is precisely why it is the honest cross-scale instrument.',
        },
      ],
      result: '$\\text{CV}(kx) = \\text{CV}(x)$: the coefficient of variation is invariant under uniform scaling. Witnessed by the engine on series A doubled: [80, 90, 100, 110, 120] has σ = 10√2 and CV = 14.14% — bit-for-bit the CV of A.',
    },
    { kind: 'figure', caption: 'Figure F1 — the two-ruler contrast of the A/B pair. The SAME σ band of width 5√2 ≈ 7.0711 rides both number lines; on the mean-50 ruler it is the relative band 14.14%, on the mean-40 ruler the identical band spans 17.68% of the level. B is relatively wilder though the absolute spread is bit-for-bit equal.', svg: stat3DTwoRulerFig() },
    {
      kind: 'para',
      text: 'Read the two-ruler picture until it is reflex. The amber bands are physically congruent — same width in pixels, same width in marks — yet the lower ruler owns the larger CV, because a fixed width is a larger FRACTION of a smaller level. This is the grammar every examination question of the “which is more consistent?” family is written in: equal σ never means equal relative behaviour. When two series share σ, the series with the higher mean is automatically the more consistent one, and the CVs make the verdict numeric: 14.14% against 17.68%. The scale law proved above is the deep reason: rescale B upwards onto A’s level and its CV cannot change — so the verdict must be read off the levels, not off σ.',
    },
    /* -------------------------------------------------------------- */
    /* 3. the consistency verdict                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Consistency Verdict: Same Mean, Lower CV Wins' },
    {
      kind: 'para',
      text: 'The classic examination craft pairs two series with the SAME mean and asks which is more consistent — steadier, more uniform, more reliable. Here the pinned pair: X = [40, 60, 70, 50, 55] and Y = [55, 45, 50, 60, 65]. Both sum to 275, so both means are $\\bar{x} = 55$: the two series are two crowds hovering about one centre. For X the deviations are −15, 5, 15, −5, 0, the squares sum to 225 + 25 + 225 + 25 + 0 = 500, and σ² = 500/5 = 100, so σ_X = 10. Its CV is $\\text{CV}_X = \\frac{10}{55} \\times 100 = \\frac{200}{11} \\approx 18.18\\%$.',
    },
    {
      kind: 'para',
      text: 'For Y the deviations about the same 55 are 0, −10, −5, 5, 10, the squares sum to 0 + 100 + 25 + 25 + 100 = 250, and σ² = 50, so σ_Y = 5√2 ≈ 7.0711. The CV is $\\text{CV}_Y = \\frac{5\\sqrt{2}}{55} \\times 100 = \\frac{100\\sqrt{2}}{11} \\approx 12.86\\%$ (exactly 12.8565 to four decimals). Same centre, half the variance: the engine confirms 12.86% < 18.18%, and Y is declared the more consistent series. Because the means are equal here, σ alone tells the same story (7.07 < 10) — but the CV is the instrument you cite, because the verdict must survive even when the means drift apart.',
    },
    { kind: 'figure', caption: 'Figure F2 — the face-off at the shared centre 55. The X row scatters across a σ = 10 band; the Y row hugs a σ = 5√2 ≈ 7.07 band of the same amber family. The dashed guide pins the common mean; the verdict boxes read CV = 18.18% (wilder) against CV = 12.86% (more consistent).', svg: stat3DFaceoffFig() },
    {
      kind: 'para',
      text: 'The verdict grammar deserves its exact words. When the means are EQUAL, σ and CV agree — the smaller σ is automatically the smaller CV, and either citation earns the marks. When the means DIFFER, σ alone is disqualified (Section 1’s category error) and the CV is the only legal arbiter. And when the verdict is asked in the reverse voice — “which series is more variable?” — the same ratio answers: the larger CV belongs to the relatively more variable series. Exercise 13 stages the sharpest version: a batsman with σ = 9 about a mean of 45 (CV 20%) loses the consistency verdict to a batsman with the LARGER σ = 10.5 about a mean of 60 (CV 17.5%). The absolute spread grew; the relative spread shrank; the CV, not σ, holds the gavel.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Do not crown the winner from σ when the means differ',
      text: 'The single most repeated error in this unit: two series with different means, a glance at the two σ values, and a verdict. Wrong instrument. A σ of 12 about a mean of 60 (CV 20%) is MORE consistent than a σ of 9 about a mean of 30 (CV 30%), even though 9 < 12. Compare CVs always when means differ; σ may be cited only alongside equal means. If an option set offers a σ-based verdict for unequal means, it is a trap built from this exact mistake.',
    },
    /* -------------------------------------------------------------- */
    /* 4. the zero-shift trap                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Zero-Shift Trap: the CV’s Dark Honesty' },
    {
      kind: 'para',
      text: 'Everything so far treated the CV as the honest instrument. It is — within a licence that must now be read carefully. The CV divides by the mean, and the mean depends on WHERE THE ZERO OF THE SCALE SITS. Slide the zero and the denominator moves while σ does not budge: the CV changes though the data’s scatter has not. A spread of 5 about a mean of 20 is 25% of the level; the same physical spread about a mean of 68 is 9/68 ≈ 13.24% — the witness below makes it concrete. The CV, unlike σ, is not shift-blind, and pretending it is produces the most elegant lie in elementary statistics.',
    },
    {
      kind: 'para',
      text: 'The witness is one city’s climate. In Celsius the daily means have average 20°C with σ = 5°C, so the CV is $\\text{CV}_C = \\frac{5}{20} \\times 100 = 25\\%$ — exactly, the engine confirms. Now report the same weather in Fahrenheit: the conversion $F = 1.8C + 32$ rescales the SPREAD by 1.8 (σ = 9°F, a pure multiplication, since $1.8 \\times 5 = 9$) and re-anchors the LEVEL ($1.8 \\times 20 + 32 = 68$°F). The CV becomes $\\text{CV}_F = \\frac{9}{68} \\times 100 \\approx 13.24\\%$. Same city, same days, same physical variability — two CVs, 25% against 13.24%. Nothing about the climate changed; only the zero moved, because the two scales anchor zero at different physical states.',
    },
    { kind: 'figure', caption: 'Figure F3 — the two thermometers holding one climate. The Celsius tube marks mean 20°C with its σ = 5 band (15–25°C) and CV = 25%; the Fahrenheit tube marks mean 68°F with its σ = 9 band (59–77°F) and CV ≈ 13.24%. The bands are the same physical weather; the zero-shift collapsed the ratio.', svg: stat3DThermoFig() },
    {
      kind: 'derivation',
      title: 'The shift law: adding c moves the CV even though σ stands still',
      statement: 'Prove that $\\text{CV}(x + c) = \\frac{\\sigma(x)}{\\bar{x} + c} \\times 100$, and derive the Fahrenheit collapse from it.',
      steps: [
        {
          label: 'Shift the series and recall the shift laws',
          formula: '\\overline{x + c} = \\bar{x} + c, \\qquad \\sigma(x + c) = \\sigma(x)',
          explanation: 'Lesson 2.1: adding a constant adds it to the mean. Lesson 3.3: adding a constant leaves σ untouched — the scatter does not care where zero sits.',
        },
        {
          label: 'Form the CV of the shifted series',
          formula: '\\text{CV}(x + c) = \\frac{\\sigma(x)}{\\bar{x} + c} \\times 100',
          explanation: 'The numerator is frozen; only the denominator moves. The CV therefore DRIFTS under every shift c, unlike σ.',
        },
        {
          label: 'Derive the Fahrenheit collapse',
          formula: '\\bar{x}_F = 1.8 \\times 20 + 32 = 68, \\quad \\sigma_F = 1.8 \\times 5 = 9, \\quad \\text{CV}_F = \\frac{9}{68} \\times 100 \\approx 13.24\\%',
          explanation: 'The 1.8 cancels if it appears top and bottom — but the +32 lands only in the denominator, breaking the proportionality. The engine’s ratio: CV_F/CV_C = 9/17 ≈ 0.5294; no clean rescaling survives.',
        },
        {
          label: 'Locate the trapdoor',
          formula: '\\text{CV} \\to \\infty \\quad \\text{as} \\quad \\bar{x} + c \\to 0',
          explanation: 'Shift the data until the mean approaches zero and the CV explodes without bound, though σ never changed. A denominator near zero is a lie amplifier.',
        },
      ],
      result: '$\\text{CV}(x + c) = \\frac{\\sigma}{\\bar{x} + c} \\times 100$: the CV is scale-invariant but NOT shift-invariant. It is licensed only on scales whose zero is a true zero.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Ratio scales only: the licence behind the instrument',
      text: 'A CV is honest exactly when the scale’s zero means ZERO — none of the quantity. Marks (0 = no marks), rupees (0 = no money), heights, masses, lifespans: ratio scales, and CV territory. Temperature in °C or °F is an interval scale: its zero is a convention (freezing water, a brine mix), not an absence of heat, so a temperature CV answers nothing. This is why the trap above is the lesson’s honesty crown: the instrument works everywhere EXCEPT where careless users most want it.',
    },
    /* -------------------------------------------------------------- */
    /* 5. the grouped CV                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Grouped Coefficient of Variation' },
    {
      kind: 'para',
      text: 'Grouped data enter the CV through the same door — compute σ by any route of Lesson 3.3, divide by the mean, percentage. The chapter’s shared table G1 (classes 10–20 through 50–60, frequencies 6, 8, 10, 12, 4) already paid its dues: mean $\\bar{x} = 35$ exactly and σ² = 150, so σ = √150 = 5√6 ≈ 12.2474 marks. Its CV is $\\text{CV}_{G1} = \\frac{5\\sqrt{6}}{35} \\times 100 = \\frac{\\sqrt{6}}{7} \\times 100 \\approx 34.99\\%$. Per 100 marks of level, the G1 group scatters about 35 — a restless table, and the number is engine-verified to four decimals (34.9927%).',
    },
    {
      kind: 'para',
      text: 'The second grouped witness is the ch.2 forty-student table (classes 0–60, frequencies 4, 6, 10, 8, 7, 5, mean $\\bar{x} = 30.75$), whose σ² is computed HERE by both routes as the engine demands. Route one, about the mean: Σf(x − 30.75)² = 8977.5, so σ² = 8977.5/40 = 224.4375 and σ ≈ 14.9812. Route two, the assumed-mean craft at A = 25: Σf(x − 25)² = 10300 and Σf(x − 25) = 230, so σ² = 10300/40 − (230/40)² = 257.5 − 33.0625 = 224.4375 — the routes agree to the last decimal, as they must. The CV is $\\text{CV} = \\frac{14.9812}{30.75} \\times 100 \\approx 48.72\\%$. Table 1 lays out both routes column by column.',
    },
    {
      kind: 'table',
      caption: 'The ch.2 forty-student table, reused for its CV: route one about the mean (f(x − 30.75)²) and route two about A = 25 (f(x − 25)²) both land on the same σ² of 224.4375 (σ ≈ 14.9812); the CV is 14.9812 ÷ 30.75 × 100 ≈ 48.72%.',
      head: ['Class', 'f', 'mark x', 'fx', 'x − 30.75', 'f(x − 30.75)²', 'x − 25', 'f(x − 25)²'],
      rows: [
        ['0–10', '4', '5', '20', '−25.75', '2652.25', '−20', '1600'],
        ['10–20', '6', '15', '90', '−15.75', '1488.375', '−10', '600'],
        ['20–30', '10', '25', '250', '−5.75', '330.625', '0', '0'],
        ['30–40', '8', '35', '280', '4.25', '144.5', '10', '800'],
        ['40–50', '7', '45', '315', '14.25', '1421.4375', '20', '2800'],
        ['50–60', '5', '55', '275', '24.25', '2940.3125', '30', '4500'],
        ['Total', '40', '—', '1230', '0', '8977.5', '230', '10300'],
      ],
    },
    { kind: 'figure', caption: 'Figure F4 — the CV bars for the grouped pair. G1 (mean 35, σ = 5√6 ≈ 12.2474) reaches 34.99%; the ch.2 table (mean 30.75, σ ≈ 14.9812) reaches 48.72%. The taller bar is relatively more spread — the verdict the grouped craft exists to deliver.', svg: stat3DGroupedBarsFig() },
    {
      kind: 'para',
      text: 'The grouped verdict now writes itself. The ch.2 group’s CV bars stand at 48.72% against G1’s 34.99%, so the ch.2 forty students are relatively more spread — their marks wander further per unit of their own level. Note the engine’s quiet warning inside the comparison: here σ and CV agree in DIRECTION (14.9812 > 12.2474 and 48.72% > 34.99%) because the means 30.75 and 35 are close; with means this near each other the two instruments rarely quarrel. But the licensed instrument is still the CV, because the tables could have come from different scales entirely — one in marks, one in rupees — and only the unit-free ratio would have survived the trip.',
    },
    /* -------------------------------------------------------------- */
    /* 6. failure modes                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Failure Modes, Honestly' },
    {
      kind: 'para',
      text: 'An instrument this convenient attracts misuse, so the census of its failure modes is part of the lesson, not an appendix. Failure mode (a): the mean near zero. As the shift law showed, the CV explodes as the mean approaches zero — a series with mean 0 has NO coefficient of variation at all, and a series with mean 0.1 and σ 2 posts a CV of 2000% that means nothing except that the denominator is small. Exercise 9 witnesses the drift on real data: [12, 15, 18] has mean 15, σ = √6 ≈ 2.4495 and CV ≈ 16.33%; shifting every value by +30 leaves σ untouched but dilutes the CV to ≈ 5.44%, exactly one third, because the mean tripled. Nothing about the scatter changed — the zero moved.',
    },
    {
      kind: 'para',
      text: 'Failure mode (b): the CV is blind to SHAPE. Two series can share the same mean and the same σ — hence the same CV — while one is symmetric and the other badly skewed. The CV compresses an entire distribution into one ratio; skewness, outliers on one side only, bimodality, all vanish in the division. It is the same blindness σ itself suffers (both are moment-based instruments), inherited untouched. When shape matters, the quartile instruments of Lesson 3.1 — the IQR, the box plot, the fence test — see what the CV cannot.',
    },
    {
      kind: 'para',
      text: 'Failure mode (c): comparing CVs across DIFFERENT KINDS of things answers nothing. The CV was built to compare same-kind series across scales — two mark lists, two rupee incomes, two bulb lifetimes. Asking whether 12% of marks is “more variable” than 8% of body temperatures revives the category error in percentaged clothing: the quantities are not commensurable, so no ratio between them carries meaning. The licence is: same kind of thing, ratio-scale units, non-zero mean. Everything else is arithmetic without semantics.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Three ways the CV lies if you let it',
      text: 'One: mean near zero — the CV explodes or vanishes into nonsense (the temperature trap is the canonical witness). Two: shape-blindness — equal CV never means equal distribution; the skew you ignored is still there. Three: cross-kind comparisons — a CV of marks versus a CV of weights decides nothing, because the units were never commensurable. Quote the CV with its licence attached, or not at all.',
    },
    /* -------------------------------------------------------------- */
    /* 7. worked illustrations                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Worked Illustrations' },
    {
      kind: 'example',
      title: 'Compute the coefficient of variation of A = [40, 45, 50, 55, 60] and B = [30, 35, 40, 45, 50] line by line, and state which series is relatively wilder.',
      steps: [
        'Split the work: both series have five values, so compute mean, σ², σ and CV for each in turn.',
        'Take A: the sum is 40 + 45 + 50 + 55 + 60 = 250, so the mean is 250 ÷ 5 = 50.',
        'Now, the deviations from 50 are −10, −5, 0, 5, 10; their squares sum to 250, so σ² = 50 and σ = 5√2 ≈ 7.0711.',
        'Hence CV_A = (5√2 ÷ 50) × 100 = 10√2 ≈ 14.14%.',
        'Take B: the sum is 30 + 35 + 40 + 45 + 50 = 200, so the mean is 40, and the deviations −10, −5, 0, 5, 10 give the same σ² = 50 and σ = 5√2.',
        'So, CV_B = (5√2 ÷ 40) × 100 = 12.5√2 ≈ 17.68%.',
        'Compare: the σ values are identical (5√2 both), so the verdict lives entirely in the denominators — B, at the lower level, is relatively wilder (17.68% > 14.14%).',
      ],
      answer: 'CV_A ≈ 14.14%, CV_B ≈ 17.68%; the same σ = 5√2 on two levels — B is relatively wilder.',
    },
    {
      kind: 'example',
      title: 'X = [40, 60, 70, 50, 55] and Y = [55, 45, 50, 60, 65] share the mean 55. Which series is more consistent? Give the full CV arithmetic.',
      steps: [
        'Check the centres: X sums to 275 and Y sums to 275, so both means are 55 — the verdict will be decided by spread alone.',
        'Take X: the deviations are −15, 5, 15, −5, 0; the squares sum to 500, so σ²_X = 100 and σ_X = 10.',
        'Hence CV_X = (10 ÷ 55) × 100 = 200/11 ≈ 18.18%.',
        'Take Y: the deviations are 0, −10, −5, 5, 10; the squares sum to 250, so σ²_Y = 50 and σ_Y = 5√2 ≈ 7.0711.',
        'So, CV_Y = (5√2 ÷ 55) × 100 = 100√2/11 ≈ 12.86% (exactly 12.8565 to four decimals).',
        'Compare: 12.86% < 18.18% at the same mean — Y is the more consistent series.',
        'Check the sanity clause: with equal means, σ agrees (7.07 < 10), so the two instruments tell one story here; the CV is cited because it is the verdict that survives unequal means.',
      ],
      answer: 'CV_X ≈ 18.18%, CV_Y ≈ 12.86%; Y is the more consistent series at the shared mean 55.',
    },
    {
      kind: 'example',
      title: 'One city reports a mean daily temperature of 20°C with σ = 5°C. Convert the climate to Fahrenheit and explain why the CV collapses from 25% to about 13.24%.',
      steps: [
        'Take the Celsius CV first: σ = 5 on a mean of 20 gives CV = (5 ÷ 20) × 100 = 25% exactly.',
        'Now, convert: F = 1.8C + 32 moves the level to 1.8 × 20 + 32 = 68°F and the spread to 1.8 × 5 = 9°F.',
        'So, the Fahrenheit CV is (9 ÷ 68) × 100 ≈ 13.24%.',
        'Check where the asymmetry entered: the factor 1.8 multiplies BOTH level and spread, so it cancels inside any ratio — but the +32 is added to the level only, and a sum cannot cancel.',
        'Compare: 25% against 13.24% for the SAME climate — the engine’s ratio check gives 9/17 ≈ 0.53, no clean rescaling.',
        'Hence the verdict: the CV depends on where the zero of the scale sits; it is licensed only on ratio scales (marks, rupees, heights), never on °C or °F, whose zeros are conventions.',
      ],
      answer: 'CV: 25% in Celsius → ≈ 13.24% in Fahrenheit for the same climate; the +32 re-anchored the zero.',
    },
    {
      kind: 'example',
      title: 'Compute the CV of the grouped pair: G1 (classes 10–60, f = 6, 8, 10, 12, 4, mean 35, σ² = 150) and the ch.2 forty-student table (classes 0–60, f = 4, 6, 10, 8, 7, 5, mean 30.75), and rank the two groups by relative spread.',
      steps: [
        'Take G1: reuse the Lesson 3.3 results — mean 35 exactly, σ² = 150, σ = 5√6 ≈ 12.2474.',
        'Hence CV_G1 = (5√6 ÷ 35) × 100 = (√6 ÷ 7) × 100 ≈ 34.99% (engine: 34.9927%).',
        'Take the ch.2 table by route one: Σf(x − 30.75)² = 8977.5, so σ² = 8977.5 ÷ 40 = 224.4375 and σ ≈ 14.9812.',
        'Check by route two (A = 25): Σf(x − 25)² = 10300 and Σf(x − 25) = 230, so σ² = 10300/40 − (230/40)² = 257.5 − 33.0625 = 224.4375 — the routes agree.',
        'So, the ch.2 CV is (14.9812 ÷ 30.75) × 100 ≈ 48.72% (engine: 48.7195%).',
        'Compare: 48.72% > 34.99% — the ch.2 group is relatively more spread, even though its mean is lower and its σ larger; the CV bars of Figure F4 carry the verdict.',
      ],
      answer: 'CV_G1 ≈ 34.99%, ch.2 table ≈ 48.72% (σ² = 224.4375 by both routes); the ch.2 group is relatively more spread.',
    },
    /* -------------------------------------------------------------- */
    /* 8. properties + exam corner                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Properties of the Coefficient of Variation' },
    {
      kind: 'para',
      text: 'From the derivations and witnesses above, the working properties of the CV can be harvested in one place. Each is a one-line theorem with an engine-verified instance on the pinned data:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'The CV is unit-free: σ and x̄ carry the same units, which cancel — 14.14% of marks and 14.14% of rupees are the same relative statement.',
        'The CV is scale-invariant: CV(kx) = CV(x); doubling A to [80, 90, 100, 110, 120] moves σ to 10√2 and the mean to 100, and the CV stays 14.14% (E39).',
        'The CV is NOT shift-invariant: CV(x + c) = σ/(x̄ + c) × 100; adding 10 to A moves the mean to 60, keeps σ = 5√2, and dilutes the CV to ≈ 11.79% (E41).',
        'Lower CV means more consistent: at the shared mean 55, Y (12.86%) beats X (18.18%) — the verdict grammar of Section 3.',
        'Equal σ never implies equal relative spread: A and B share σ = 5√2 yet post 14.14% and 17.68% — the two-ruler contrast.',
        'The CV needs a licence: non-zero mean (it explodes near 0), ratio-scale zero (it lies on °C/°F), same-kind comparison (it is speechless across kinds).',
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where examinations put the coefficient of variation',
      text: 'JEE Main 2026 keeps Statistics as a small, high-yield unit, and its consistency questions are almost always CV questions: two series with stated (or computable) means and σ² values, and the verdict “more consistent” decided by the lower CV — with unequal means planted precisely so that σ alone misleads. CUET and general aptitude data-interpretation sets run the same craft on business tables (two branches, two product lines) under the name “coefficient of variation” or “relative variability”. IB and A-Level Statistics ask for the relative spread explicitly and expect a sentence on why σ cannot be compared across units; SAT Problem Solving and Data Analysis prefers the plain-English version — which dataset is steadier relative to its size. All items in this lesson’s exercise sets that mimic such formats are labelled exam-style; they are practice questions, not past-paper quotations.',
    },
    /* -------------------------------------------------------------- */
    /* 9. terms                                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Vocabulary of Relative Spread' },
    {
      kind: 'terms',
      items: [
        { term: 'Coefficient of variation', def: 'The percentaged relative spread $\\text{CV} = \\frac{\\sigma}{\\bar{x}} \\times 100$: units cancel, so series on different scales become comparable. The chapter’s closing instrument.' },
        { term: 'Relative spread', def: 'Spread measured as a fraction of level, σ/x̄, instead of in data units. The same absolute σ is a larger relative spread on a lower level (the two-ruler contrast).' },
        { term: 'Consistency', def: 'Steadiness relative to level: between two series, the lower CV is the more consistent one. The verdict is licensed for equal or unequal means alike — unlike a σ verdict.' },
        { term: 'Coefficient of standard deviation', def: 'The un-percentaged CV, σ/x̄. Same information as the CV without the × 100; some textbooks quote it when decimals are preferred to percentages.' },
        { term: 'Ratio scale', def: 'A measurement scale whose zero means none of the quantity (marks, rupees, heights). Only on ratio scales is the division σ/x̄ semantically honest.' },
        { term: 'Zero-shift trap', def: 'The CV changes when the scale’s zero moves, though σ and the data’s scatter do not: 25% in Celsius, 13.24% in Fahrenheit, one climate. The instrument’s darkest honesty.' },
        { term: 'More consistent verdict', def: 'The examination conclusion “Y is more consistent because CV_Y < CV_X”. Always computed from CVs; σ may corroborate only when the means are equal.' },
        { term: 'Grouped coefficient of variation', def: 'The CV of a frequency table: grouped σ (by any Lesson 3.3 route) divided by the grouped mean, × 100. G1 posts ≈ 34.99%, the ch.2 table ≈ 48.72%.' },
        { term: 'Scale law of the CV', def: 'CV(kx) = CV(x) for k > 0: uniform rescaling leaves the CV untouched, because σ and x̄ scale together. The CV measures shape, not size.' },
        { term: 'Shift law of the CV', def: 'CV(x + c) = σ/(x̄ + c) × 100: adding a constant freezes σ but moves the denominator, so the CV drifts — and explodes as the shifted mean approaches 0.' },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 10. formula cards                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Formula Cards' },
    { kind: 'formula', name: 'The coefficient of variation', latex: '\\text{CV} = \\frac{\\sigma}{\\bar{x}} \\times 100', note: 'Spread per hundred units of level. A: 5√2/50 × 100 = 10√2 ≈ 14.14%; B: 5√2/40 × 100 = 12.5√2 ≈ 17.68%.' },
    { kind: 'formula', name: 'The consistency verdict', latex: '\\text{CV}_Y < \\text{CV}_X \\; \\Rightarrow \\; \\text{Y more consistent}', note: 'X vs Y at mean 55: 18.18% > 12.86%, so Y wins. With unequal means the CV is the ONLY legal arbiter.' },
    { kind: 'formula', name: 'The scale law of the CV', latex: '\\text{CV}(kx) = \\text{CV}(x) \\quad (k > 0)', note: 'σ(kx) = kσ and x̄(kx) = kx̄ cancel. Witness: CV(2A) = 14.14% = CV(A), bit for bit.' },
    { kind: 'formula', name: 'The shift law of the CV', latex: '\\text{CV}(x + c) = \\frac{\\sigma}{\\bar{x} + c} \\times 100', note: 'The zero-shift engine: 20°C/5°C → 25% but 68°F/9°F → 13.24%; A + 10 → CV ≈ 11.79%.' },
    { kind: 'formula', name: 'The grouped CV', latex: '\\text{CV} = \\frac{\\sigma_{\\text{grouped}}}{\\bar{x}} \\times 100', note: 'G1: 5√6/35 × 100 ≈ 34.99%; ch.2 table: σ² = 224.4375 (both routes), σ ≈ 14.9812, CV ≈ 48.72%.' },
    /* -------------------------------------------------------------- */
    /* 11. quiz                                                        */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check on the coefficient of variation',
      items: [
        {
          q: 'Two bottling machines fill with the same σ = 6 ml: machine L at mean 300 ml, machine S at mean 30 ml. Which is relatively more variable, and what are the CVs?',
          options: [
            'Neither — equal σ forces equal CV',
            'Machine L, because 300 is the bigger number',
            'Machine S, because it fills less, so it must be worse',
            'The verdict is impossible without the raw fill data',
            'Machine S: CV = 6/30 × 100 = 20% against 2% for L',
          ],
          answer: 4,
          explain: 'The CV divides σ by the mean, so equal σ on unequal means gives unequal CVs: machine L posts 6/300 × 100 = 2% while machine S posts 6/30 × 100 = 20%. The smaller machine is relatively ten times wilder, even though both scatter by exactly 6 ml. Option “equal σ forces equal CV” forgets the denominator; “300 is bigger” confuses level with spread; “fills less so it must be worse” is not a statistical argument at all; and the raw fills are unnecessary — the pinned (σ, mean) pair already decides the verdict.',
        },
        {
          q: 'X = [40, 60, 70, 50, 55] and Y = [55, 45, 50, 60, 65] both have mean 55. Which series is more consistent?',
          options: [
            'X, because it contains the largest single value 70',
            'X, because its σ² = 100 is the larger variance',
            'Neither — the means are equal so the series tie',
            'Y: CV = 5√2/55 × 100 ≈ 12.86% < 18.18% = CV of X',
            'Y, because its values are all within 10 of the mean',
          ],
          answer: 3,
          explain: 'Y carries σ² = 50, σ = 5√2 ≈ 7.0711, and CV = 100√2/11 ≈ 12.86%; X carries σ² = 100, σ = 10, and CV = 200/11 ≈ 18.18%. At the same mean the lower CV wins, so Y is the more consistent series. Option X-by-70 confuses one extreme value with spread; X-by-larger-variance inverts the verdict (more variance is wilder, not more consistent); “the series tie” is false — equal means do not make equal spreads; and Y’s own values reach 10 from the mean, so “all within 10” is also true of X, whose values reach 15.',
        },
        {
          q: 'One climate shows CV 25% in Celsius (mean 20°C, σ 5°C) and CV ≈ 13.24% in Fahrenheit (mean 68°F, σ 9°F). What single principle explains the collapse?',
          options: [
            'Fahrenheit exaggerates the spread of the same weather',
            'CV is honest only on scales with a true zero (ratio scales); °C and °F re-anchor the zero, so the denominator moved',
            'The weather must have changed between the two measurements',
            'σ should be converted by subtracting 32, which was omitted',
            'CV is defined only in Celsius',
          ],
          answer: 1,
          explain: 'The conversion F = 1.8C + 32 multiplies the spread by 1.8 (5°C → 9°F) but re-anchors the level with +32 (20°C → 68°F). The CV’s numerator rescales, its denominator re-zeroes, and the ratio collapses — same climate, different CV. That is the zero-shift trap, and it is why CV comparisons are licensed only on ratio scales whose zero means none of the quantity. Fahrenheit does not exaggerate the spread (σ rescaled exactly 1.8×); the weather did not change; subtracting 32 from σ is a units error; and the CV formula is scale-blind — the fault is in the scale’s zero, not the formula.',
        },
        {
          q: 'The chapter’s grouped table G1 (classes 10–60, f = 6, 8, 10, 12, 4) has mean 35 and σ² = 150. Its coefficient of variation is:',
          options: [
            '≈ 34.99%, from σ = 5√6 ≈ 12.2474 divided by the mean 35',
            '150%, the variance read as a percentage',
            '≈ 12.25%, the σ alone with the division forgotten',
            '≈ 70%, doubling the CV for the two tails',
            'Undefined, because grouped data have no mean',
          ],
          answer: 0,
          explain: 'σ = √150 = 5√6 ≈ 12.2474 marks and the mean is exactly 35, so CV = (5√6/35) × 100 = (√6/7) × 100 ≈ 34.99%. Option 150% mistakes σ² for the CV — the square root and the division by 35 are both missing; 12.25% quotes σ without dividing by the level at all; 70% has no basis in any formula; and grouped data certainly have means — G1’s is 1400/40 = 35, computed back in Lesson 3.1 and reused ever since.',
        },
        {
          q: 'Every value of a dataset is doubled. What happens to the coefficient of variation?',
          options: [
            'It doubles, like σ',
            'It halves, because the mean doubles',
            'It is unchanged — CV(kx) = CV(x), since σ and the mean scale together',
            'It becomes the square of its old value',
            'It depends on whether the data are grouped',
          ],
          answer: 2,
          explain: 'Doubling every value doubles σ (the scale law of Lesson 3.3) and doubles the mean (Lesson 2.1); the factor k appears in numerator and denominator and cancels, so CV(kx) = CV(x). The engine witnesses it: 2A = [80, 90, 100, 110, 120] has σ = 10√2, mean 100, CV = 14.14% — bit-for-bit the CV of A. Option “doubles” tracks σ and forgets the denominator; “halves” tracks the mean and forgets the numerator; the square and the grouped-data clauses invent laws that no derivation supports.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 12. exercises                                                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises on the Coefficient of Variation',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Find the coefficient of variation of the readings 10, 20, 30, 40, 50.',
              solution: [
                'Take the mean: the sum is 150, so $\\bar{x} = \\frac{150}{5} = 30$.',
                'Now, the deviations from 30 are $-20, -10, 0, 10, 20$, and their squares sum to $400 + 100 + 0 + 100 + 400 = 1000$.',
                'So, $\\sigma^2 = \\frac{1000}{5} = 200$ and $\\sigma = \\sqrt{200} = 10\\sqrt{2} \\approx 14.1421$.',
                'Hence $\\text{CV} = \\frac{10\\sqrt{2}}{30} \\times 100 \\approx 47.14\\%$.',
              ],
              answer: 'CV ≈ 47.14% (mean 30, σ = 10√2)',
            },
            {
              q: 'Series P has σ = 4 about a mean of 25; series Q has σ = 5 about a mean of 50. Which series is relatively more variable?',
              solution: [
                'Take each CV in turn: $\\text{CV}_P = \\frac{4}{25} \\times 100 = 16\\%$.',
                'Now, $\\text{CV}_Q = \\frac{5}{50} \\times 100 = 10\\%$.',
                'Compare: 16% > 10%, so P carries the larger spread per unit of level.',
                'Hence P is relatively more variable — even though its σ (4) is the smaller one.',
              ],
              answer: 'CV_P = 16%, CV_Q = 10% — series P is relatively more variable',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A series has mean 32 and σ = 4. Compute its CV, and state what the number means.',
              solution: [
                'Take the definition: $\\text{CV} = \\frac{\\sigma}{\\bar{x}} \\times 100$.',
                'Now, $\\text{CV} = \\frac{4}{32} \\times 100 = 12.5\\%$.',
                'So, the series scatters 12.5 units for every 100 units of level.',
                'Hence the CV is 12.5% — a fairly steady series, and unit-free by construction.',
              ],
              answer: 'CV = 12.5% (12.5 units of spread per 100 of level)',
            },
            {
              q: 'Series P has mean 45 and σ = 9; series Q has mean 30 and σ = 7.5. Which is more consistent?',
              solution: [
                'Take $\\text{CV}_P = \\frac{9}{45} \\times 100 = 20\\%$.',
                'Now, $\\text{CV}_Q = \\frac{7.5}{30} \\times 100 = 25\\%$.',
                'Compare: 20% < 25%, so P carries the smaller relative spread.',
                'Check the trap: σ alone would have crowned Q (7.5 < 9) — but the means differ, so σ is disqualified and the CV decides.',
                'Hence P is the more consistent series.',
              ],
              answer: 'CV_P = 20%, CV_Q = 25% — P is more consistent (the σ-based verdict was the trap)',
            },
            {
              q: 'A series has CV = 25% and mean 80. Find its σ.',
              solution: [
                'Take the definition and solve for σ: $\\sigma = \\frac{\\text{CV} \\times \\bar{x}}{100}$.',
                'Now, $\\sigma = \\frac{25 \\times 80}{100} = 20$.',
                'Check: $\\frac{20}{80} \\times 100 = 25\\%$ — the CV is recovered.',
                'Hence σ = 20.',
              ],
              answer: 'σ = 20 (from CV 25% on mean 80)',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Compute the CVs of A = [40, 45, 50, 55, 60] and B = [30, 35, 40, 45, 50] in full, and state which series is relatively wilder.',
              solution: [
                'Take A: mean $\\frac{250}{5} = 50$; deviations $-10, -5, 0, 5, 10$; $\\sigma^2 = \\frac{250}{5} = 50$; $\\sigma = 5\\sqrt{2} \\approx 7.0711$.',
                'Hence $\\text{CV}_A = \\frac{5\\sqrt{2}}{50} \\times 100 = 10\\sqrt{2} \\approx 14.14\\%$.',
                'Take B: mean $\\frac{200}{5} = 40$; the SAME deviations; so $\\sigma^2 = 50$ and $\\sigma = 5\\sqrt{2}$ again.',
                'So, $\\text{CV}_B = \\frac{5\\sqrt{2}}{40} \\times 100 = 12.5\\sqrt{2} \\approx 17.68\\%$.',
                'Compare: equal σ, unequal means — B is relatively wilder (17.68% > 14.14%).',
              ],
              answer: 'CV_A ≈ 14.14%, CV_B ≈ 17.68% (σ² = 50 both) — B is relatively wilder',
            },
            {
              q: 'X = [40, 60, 70, 50, 55] and Y = [55, 45, 50, 60, 65] share the mean 55. Decide the more-consistent verdict by the full CV arithmetic.',
              solution: [
                'Check: both series sum to 275, so both means are 55.',
                'Take X: deviations $-15, 5, 15, -5, 0$ give $\\sigma^2 = 100$, $\\sigma = 10$, and $\\text{CV}_X = \\frac{10}{55} \\times 100 \\approx 18.18\\%$.',
                'Take Y: deviations $0, -10, -5, 5, 10$ give $\\sigma^2 = 50$, $\\sigma = 5\\sqrt{2}$, and $\\text{CV}_Y = \\frac{5\\sqrt{2}}{55} \\times 100 \\approx 12.86\\%$.',
                'Compare: 12.86% < 18.18% at the same mean.',
                'Hence Y is the more consistent series — the face-off fragment below shows the two bands about the shared centre.',
              ],
              answer: 'CV_X ≈ 18.18%, CV_Y ≈ 12.86% — Y is the more consistent series',
              figures: [
                { caption: 'The face-off fragment of Ex7: rows X and Y about the shared centre 55; the Y band is narrower and its CV 12.86% beats 18.18%.', svg: stat3DFaceMiniFig() },
              ],
            },
            {
              q: 'Two series have the same σ = 9, with means 36 and 72. Compute both CVs and explain the half-versus-double pattern.',
              solution: [
                'Take the low level: $\\text{CV} = \\frac{9}{36} \\times 100 = 25\\%$.',
                'Take the high level: $\\text{CV} = \\frac{9}{72} \\times 100 = 12.5\\%$.',
                'Compare: the identical σ band is 25% of the level 36 but 12.5% of the level 72.',
                'So, doubling the level (36 → 72) halves the relative spread while the absolute spread never moves.',
                'Hence the higher-level series is the more consistent one — the same-σ band fragment below shows one band on two rulers.',
              ],
              answer: 'CV = 25% and 12.5% — the higher level halves the relative spread',
              figures: [
                { caption: 'The same-σ band fragment of Ex8: one band of width 9 on the mean-36 ruler (CV 25%) and on the mean-72 ruler (CV 12.5%).', svg: stat3DBandMiniFig() },
              ],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The series 12, 15, 18 has mean 15 and σ = √6 ≈ 2.4495. Every value is shifted by +30. Compute the CV before and after, and explain the drift.',
              solution: [
                'Take the original: $\\text{CV} = \\frac{\\sqrt{6}}{15} \\times 100 \\approx 16.33\\%$.',
                'Now, shift: the values become 42, 45, 48; the mean is 45 and σ is STILL √6 (the shift law of Lesson 3.3).',
                'So, the new CV is $\\frac{\\sqrt{6}}{45} \\times 100 \\approx 5.44\\%$.',
                'Check the ratio: $16.33 \\div 5.44 = 3$, exactly the factor by which the mean grew (15 → 45) — the numerator froze, the denominator tripled.',
                'Hence the CV drifted from ≈ 16.33% to ≈ 5.44% though nothing about the scatter moved: the zero re-anchored.',
              ],
              answer: 'CV falls from ≈ 16.33% to ≈ 5.44% (σ = √6 unchanged; the mean moved 15 → 45)',
            },
            {
              q: 'Exam-style (the colder-city trap): a hill station reports mean 10°C with σ = 4°C. Compute the CV in Celsius; then convert to Fahrenheit (mean 50°F, σ = 7.2°F) and recompute. What does the pair teach?',
              solution: [
                'Take the Celsius CV: $\\frac{4}{10} \\times 100 = 40\\%$.',
                'Now, convert: $F = 1.8C + 32$ gives mean $1.8 \\times 10 + 32 = 50$°F and σ $= 1.8 \\times 4 = 7.2$°F.',
                'So, the Fahrenheit CV is $\\frac{7.2}{50} \\times 100 = 14.4\\%$.',
                'Compare: 40% against 14.4% — the SAME station, the SAME weather.',
                'Hence the lesson: temperature scales are interval scales with conventional zeros, so temperature CVs answer nothing; the pair is a pure zero-shift artifact.',
              ],
              answer: 'CV 40% in Celsius against 14.4% in Fahrenheit — one climate, two zeros',
            },
            {
              q: 'Exam-style (JEE pattern): for the grouped table G1 — classes 10–60, frequencies 6, 8, 10, 12, 4 — verify mean 35 and σ² = 150 from scratch, then compute the CV.',
              solution: [
                'Build the sums: class marks 15, 25, 35, 45, 55 give $\\sum fx = 90 + 200 + 350 + 540 + 220 = 1400$, so $\\bar{x} = \\frac{1400}{40} = 35$.',
                'Now, $\\sum f(x - 35)^2 = 6(400) + 8(100) + 10(0) + 12(100) + 4(400) = 2400 + 800 + 0 + 1200 + 1600 = 6000$.',
                'So, $\\sigma^2 = \\frac{6000}{40} = 150$ and $\\sigma = 5\\sqrt{6} \\approx 12.2474$.',
                'Hence $\\text{CV} = \\frac{5\\sqrt{6}}{35} \\times 100 \\approx 34.99\\%$ — the grouped craft, engine-verified.',
              ],
              answer: 'CV ≈ 34.99% (mean 35, σ = 5√6 ≈ 12.2474)',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Exam-style (the two-routes audit): for the ch.2 forty-student table — classes 0–60, f = 4, 6, 10, 8, 7, 5, mean 30.75 — compute σ² by BOTH routes, then the CV, and confirm the routes agree.',
              solution: [
                'Take route one (about the mean): $\\sum f(x - 30.75)^2 = 4(663.0625) + 6(248.0625) + 10(33.0625) + 8(18.0625) + 7(203.0625) + 5(588.0625) = 8977.5$.',
                'Now, $\\sigma^2 = \\frac{8977.5}{40} = 224.4375$ and $\\sigma \\approx 14.9812$.',
                'Take route two (A = 25): $\\sum f(x - 25)^2 = 1600 + 600 + 0 + 800 + 2800 + 4500 = 10300$ and $\\sum f(x - 25) = 230$.',
                'So, $\\sigma^2 = \\frac{10300}{40} - \\left(\\frac{230}{40}\\right)^2 = 257.5 - 33.0625 = 224.4375$ — the routes agree to the last decimal.',
                'Hence $\\text{CV} = \\frac{14.9812}{30.75} \\times 100 \\approx 48.72\\%$: the bars fragment below carries the verdict against G1’s 34.99%.',
              ],
              answer: 'σ² = 224.4375 by both routes; σ ≈ 14.9812; CV ≈ 48.72%',
              figures: [
                { caption: 'The CV bars fragment of Ex12: G1 at 34.99% against the ch.2 table at 48.72%; the routes agree on σ² = 224.4375.', svg: stat3DBarsMiniFig() },
              ],
            },
            {
              q: 'Exam-style (the gavel twist): batsman A averages 45 with σ = 9; batsman B averages 60 with σ = 10.5. Which batsman is more consistent, and why does the larger σ lose?',
              solution: [
                'Take the CVs: $\\text{CV}_A = \\frac{9}{45} \\times 100 = 20\\%$ and $\\text{CV}_B = \\frac{10.5}{60} \\times 100 = 17.5\\%$.',
                'Compare: 17.5% < 20%, so B scatters less per run of his own level.',
                'Now, face the twist: B’s σ (10.5) is the LARGER absolute spread — and yet B is the more consistent batsman.',
                'So, the means differ (45 ≠ 60), the σ verdict is disqualified, and the CV holds the gavel.',
                'Hence B is more consistent: relative spread, not absolute spread, is the licensed instrument for unequal levels.',
              ],
              answer: 'CV_A = 20%, CV_B = 17.5% — B is more consistent despite σ_B = 10.5 > 9',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Prove the shift law $\\text{CV}(x + c) = \\frac{\\sigma}{\\bar{x} + c} \\times 100$, witness it on the Celsius/Fahrenheit pair (20°C, σ 5°C against 68°F, σ 9°F), and conclude with the exact licence under which CV comparisons are honest.',
              solution: [
                'Prove: shifting adds c to the mean ($\\bar{x} + c$) and leaves σ untouched (Lesson 3.3), so $\\text{CV}(x + c) = \\frac{\\sigma}{\\bar{x} + c} \\times 100$ — the numerator is frozen while the denominator moves.',
                'Witness: the Celsius CV is $\\frac{5}{20} \\times 100 = 25\\%$; the Fahrenheit CV is $\\frac{1.8 \\times 5}{1.8 \\times 20 + 32} \\times 100 = \\frac{9}{68} \\times 100 \\approx 13.24\\%$.',
                'Now, locate the asymmetry: the factor 1.8 sits top and bottom and cancels, but the +32 lands only in the denominator — the proportionality breaks exactly where the zero re-anchors.',
                'So, one climate owns two CVs (25% against 13.24%; the engine’s ratio is 9/17 ≈ 0.53), and as $\\bar{x} + c \\to 0$ the CV explodes without bound.',
                'Hence the licence: CV comparisons are honest only for same-kind series on ratio scales (a true zero: marks, rupees, heights) with non-zero means — never across kinds, never on interval scales such as °C and °F.',
              ],
              answer: '25% → ≈ 13.24% under the same climate; the CV is licensed only on ratio scales with non-zero means',
            },
            {
              q: 'Prove the scale law $\\text{CV}(kx) = \\text{CV}(x)$ for k > 0, witness it on A = [40, 45, 50, 55, 60] doubled, and explain why this invariance is precisely what makes the CV the honest cross-scale instrument — and what it cannot see.',
              solution: [
                'Prove: scaling by k gives $\\sigma(kx) = k\\sigma(x)$ and $\\overline{kx} = k\\bar{x}$, so $\\text{CV}(kx) = \\frac{k\\sigma}{k\\bar{x}} \\times 100 = \\text{CV}(x)$ — the k cancels.',
                'Witness: $2A = [80, 90, 100, 110, 120]$ has mean 100 and $\\sigma = 10\\sqrt{2}$, so its CV is $\\frac{10\\sqrt{2}}{100} \\times 100 = 14.14\\%$ — bit-for-bit the CV of A.',
                'Now, read the meaning: the CV survives any change of unit (marks to percent, rupees to thousands), because changing units rescales both σ and the mean by the same factor.',
                'So, the CV measures the SHAPE of the scatter, never its SIZE — which is exactly the licence that lets it cross scales.',
                'Hence the boundary: shape-blindness is the price of the invariance — skew, outliers and bimodality hide inside one ratio, and the quartile instruments of Lesson 3.1 must be summoned when shape matters.',
              ],
              answer: 'CV(2A) = CV(A) = 14.14% unchanged — the CV measures shape, not size',
            },
          ],
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 13. the chapter close                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chapter Closes: the Census of Spread' },
    {
      kind: 'para',
      text: 'Chapter 3 set out to price spread, and it built five instruments in escalating order of ambition. The range (3.1) counts the poles and nothing between — two observations decide everything, which is exactly why one outlier shatters it. The interquartile range and the quartile deviation (3.1) buy immunity to the poles by reading only the middle half, and pay for it with blindness to the tails’ size. The mean deviation (3.2) finally consults every observation, but takes absolute values — a cost that makes the minimality theorem (MD about the median is the smallest MD) the price tag of its own honesty. The variance and σ (3.3) square instead of absolving, unlocking the algebra of shift and scale laws at the cost of units squared and of exaggerating distant outliers.',
    },
    {
      kind: 'para',
      text: 'This lesson added the fifth instrument and changed the question. Range, IQR, MD and σ all price spread in the data’s own units; the CV prices it per unit of level, and in doing so it is the only instrument in the census that crosses scales. Each census entry carries its named failure mode, and the lesson made the CV’s three explicit: it explodes near a zero mean, it is blind to shape, and it is speechless across different kinds of things — with the Celsius/Fahrenheit trap as the permanent witness that even the honest instrument needs a licence. The verdict grammar (“more consistent” = lower CV) and the two-ruler contrast (equal σ, unequal relative spread) are the two reflexes the chapter wants automated before the examination hall.',
    },
    {
      kind: 'para',
      text: 'One table carried the chapter’s craft across all four lessons: G1, the forty students of classes 10–60, introduced at the ogive in 3.1, deviation-audited in 3.2, step-deviated to σ² = 150 in 3.3, and CV-rated at 34.99% here; beside it, the ch.2 forty-student table returned with its σ² = 224.4375 certified by both routes and its CV of 48.72%. Reuse was the method: the same numbers, re-verified at each station, so that every new instrument was measured against old witnesses rather than fresh data. That is the book’s discipline in miniature — nothing is asserted that the engine has not recomputed.',
    },
    {
      kind: 'para',
      text: 'One variable, fully instrumented: centre (chapter 2) and spread (this chapter) — level and turbulence, each with its honest crafts and named failure modes. But data rarely arrive one variable at a time. A student’s study hours and marks rise and fall together; height and stride length, price and demand, hours practised and errors made — two columns, one question: do they MOVE TOGETHER? That question needs a new instrument that prices not scatter but alignment, and its name is correlation. Chapter 4 opens on exactly that doorstep: two variables at last, and the first joint instrument of the book.',
    },
  ],
}
