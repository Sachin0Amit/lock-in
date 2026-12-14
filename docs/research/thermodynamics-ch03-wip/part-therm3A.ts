import type { Lesson } from '../../../src/data/library/types'

/* ==================================================================
 * SEAT A — lesson 3.1 'The Saturation Dome Read Honestly'
 * Thermodynamics ch.3 'Properties of Pure Substances'
 * (compact retry, wave 2 — the exam-gap lane, engineering/thermodynamics,
 * third visit; ch.1 closed COMPLETE in run 7, ch.2 closed COMPLETE in
 * RUN 16 with two lessons).
 *
 * Every arithmetic fact is pinned in
 * docs/research/thermodynamics-ch03-wip/pin_check_therm03.py (57/57
 * GREEN, run BEFORE any prose). The register: saturated-water rows of
 * the cengel-a4-a5-saturation-tables bank (temperature table at
 * 0.01/50/80/100/150/200 °C + the critical point; pressure table at
 * 0.1/0.2/0.5/1/2/10 MPa; superheated rows at 0.1 MPa 200 °C and
 * 1 MPa 200 °C), the SI-brochure bank (R_u = 8.314 kJ/kmol·K, M_water
 * = 18.015 kg/kmol, the triple point 273.16 K), and the exam boards
 * (GATE 2026 ME Section 3; NCEES FE Mechanical item 11). STUDY-NEVER-
 * REPRODUCE: every figure, Illustration, quiz item and exercise below
 * is OUR OWN.
 *
 * This seat owns the therm3A-prefixed helpers and the c3A palette; the
 * sibling seats own their own prefixed namespaces — helpers here are
 * globally unique within the assembled chapter file (no bare names).
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat A palette — the DLD slate 11-hex set ONLY (byte law)           */
/* ------------------------------------------------------------------ */
const c3A = {
  ink: '#1e293b',
  mid: '#64748b',
  teal: '#059669',
  tealInk: '#334155',
  amber: '#d97706',
  orange: '#7c3aed',
  red: '#dc2626',
  green: '#2563eb',
  panel: '#e2e8f0',
  panel2: '#e2e8f0',
  sep: '#94a3b8',
  faint: '#94a3b8',
  white: '#ffffff',
  paper: '#ffffff',
}
const f3A = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r3A = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* therm3A SVG helpers (plain text only — no $, minus is U+2212,       */
/* powers are Unicode superscripts, never a caret)                     */
/* ------------------------------------------------------------------ */
const therm3ATxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c3A.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r3A(x)}" y="${r3A(y)}" font-family="${f3A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const therm3ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c3A.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r3A(x1)}" y1="${r3A(y1)}" x2="${r3A(x2)}" y2="${r3A(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm3ADot = (x: number, y: number, color = c3A.ink, r = 4): string =>
  `<circle cx="${r3A(x)}" cy="${r3A(y)}" r="${r}" fill="${color}"/>`

const therm3ARrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r3A(x)}" y="${r3A(y)}" width="${r3A(w)}" height="${r3A(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm3ARect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r3A(x)}" y="${r3A(y)}" width="${r3A(w)}" height="${r3A(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm3AArrow = (x1: number, y1: number, x2: number, y2: number, color = c3A.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return therm3ALine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r3A(x2)},${r3A(y2)} ${r3A(bx + px * 4.5)},${r3A(by + py * 4.5)} ${r3A(bx - px * 4.5)},${r3A(by - py * 4.5)}" fill="${color}"/>`
}

const therm3ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* number badge (dark ink on a light disc, semantic ring) and a
   computed-width pill (label >= 10 units) */
const therm3ABadge = (x: number, y: number, label: string, ring: string): string =>
  `<circle cx="${r3A(x)}" cy="${r3A(y)}" r="11.5" fill="${c3A.white}" stroke="${ring}" stroke-width="2"/>` +
  therm3ATxt(x, y + 4.2, label, 11.5, c3A.ink, 'middle', '700')

const therm3APill = (cx: number, cy: number, label: string, stroke: string, fill = c3A.white, ink = c3A.ink, size = 10): string => {
  const w = Math.round(label.length * size * 0.6 + 18)
  const h = Math.round(size * 1.9)
  return therm3ARrect(cx - w / 2, cy - h / 2, w, h, h / 2, fill, stroke, 1.8) +
    therm3ATxt(cx, cy + size * 0.36, label, size, ink, 'middle', '700')
}

/* ------------------------------------------------------------------ */
/* pinned register mirrors (kept beside the figures so every plotted   */
/* coordinate is computed from a pinned number, never hand-placed)     */
/* ------------------------------------------------------------------ */
const therm3A_VG = { t206: 206.1, t12: 12.03, t1p67: 1.6720, t0p39: 0.3928, vcr: 0.003155 } as const
const therm3A_VF = { t1: 1.000e-3, t50: 1.0121e-3, t100: 1.043e-3, t150: 1.0905e-3, t200: 1.1565e-3, vcr: 0.003155 } as const
const lg = (v: number): number => Math.log10(v)

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the T-v dome on a log-v axis, with the 0.1 MPa journey on it */
const therm3AFig1 = (o: { aria: string }): string => {
  const W = 880, H = 560
  const p: string[] = []
  p.push(therm3ATxt(440, 24, 'the saturation dome on the T-v plane: every water state lives somewhere on this map', 13.5, c3A.ink, 'middle', '700'))
  /* legend row for the journey legs */
  const legend: Array<[string, string]> = [
    ['leg 1: sensible heat', c3A.teal], ['leg 2: the flat boil', c3A.amber], ['leg 3: superheat', c3A.orange],
  ]
  legend.forEach(([lab, col], i) => {
    const x = 210 + i * 210
    p.push(therm3ALine(x - 30, 52, x - 4, 52, col, 3))
    p.push(therm3ATxt(x, 56, lab, 10.5, c3A.tealInk, 'middle', '700'))
  })
  /* axes: v on a log scale (5+ decades), T linear 0..420 °C */
  const xOf = (lgv: number): number => 150 + (lgv + 3.4) * 110.2
  const yOf = (T: number): number => 500 - T * 0.9286
  p.push(therm3AArrow(150, 500, 800, 500, c3A.ink, 1.8))
  p.push(therm3AArrow(150, 500, 150, 110, c3A.ink, 1.8))
  p.push(therm3ATxt(150, 100, 'T, °C', 11.5, c3A.ink, 'middle', '700'))
  p.push(therm3ATxt(500, 552, 'specific volume v, log scale — each gridline a factor of ten', 11, c3A.tealInk, 'middle', '700'))
  /* decade gridlines + labels */
  const dec: Array<[string, number]> = [['10⁻³', -3], ['10⁻²', -2], ['10⁻¹', -1], ['1', 0], ['10', 1], ['10²', 2]]
  for (const [lab, lgv] of dec) {
    p.push(therm3ALine(xOf(lgv), 500, xOf(lgv), 130, c3A.faint, 1, '2 4'))
    p.push(therm3ATxt(xOf(lgv), 518, lab, 10, c3A.mid, 'middle'))
  }
  /* T ticks */
  for (const [lab, T] of [['0', 0], ['100', 100], ['200', 200], ['300', 300]] as Array<[string, number]>) {
    p.push(therm3ALine(146, yOf(T), 150, yOf(T), c3A.ink, 1.6))
    p.push(therm3ATxt(142, yOf(T) + 4, lab, 10, c3A.mid, 'end'))
  }
  p.push(therm3ATxt(142, yOf(373.95) + 4, '373.95', 10, c3A.mid, 'end'))
  /* the triple line (the dome rests on it) */
  p.push(therm3ALine(xOf(-3), yOf(0.01), xOf(lg(therm3A_VG.t206)), yOf(0.01), c3A.amber, 1.8, '6 4'))
  p.push(therm3ATxt(400, 536, 'the triple line at 0.6117 kPa — solid, liquid and vapour at once', 11, c3A.amber, 'middle', '700'))
  /* the saturated liquid line: nearly vertical, rising to the critical point */
  const liqPts: Array<[number, number]> = [
    [therm3A_VF.t1, 0.01], [therm3A_VF.t50, 50], [therm3A_VF.t100, 100], [therm3A_VF.t150, 150], [therm3A_VF.t200, 200],
  ]
  const liqSegments: string[] = []
  for (let i = 0; i < liqPts.length; i++) {
    const [v, T] = liqPts[i]
    const [v2, T2] = i < liqPts.length - 1 ? liqPts[i + 1] : [therm3A_VF.vcr, 373.95]
    liqSegments.push(`<line x1="${r3A(xOf(lg(v)))}" y1="${r3A(yOf(T))}" x2="${r3A(xOf(lg(v2)))}" y2="${r3A(yOf(T2))}" stroke="${c3A.green}" stroke-width="2.6"/>`)
  }
  p.push(liqSegments.join(''))
  p.push(therm3ATxt(204, 484, 'sat. liquid line', 10.5, c3A.green, 'start', '700'))
  /* the saturated vapour line: from the triple point up-left to the critical point */
  const vapPts: Array<[number, number]> = [
    [therm3A_VG.t206, 0.01], [therm3A_VG.t12, 50], [therm3A_VG.t1p67, 100], [therm3A_VG.t0p39, 150],
  ]
  for (let i = 0; i < vapPts.length; i++) {
    const [v, T] = vapPts[i]
    const [v2, T2] = i < vapPts.length - 1 ? vapPts[i + 1] : [therm3A_VG.vcr, 373.95]
    if (i < vapPts.length - 1) {
      p.push(`<line x1="${r3A(xOf(lg(v)))}" y1="${r3A(yOf(T))}" x2="${r3A(xOf(lg(v2)))}" y2="${r3A(yOf(T2))}" stroke="${c3A.red}" stroke-width="2.6"/>`)
    } else {
      p.push(`<path d="M ${r3A(xOf(lg(v)))} ${r3A(yOf(T))} C 420 300, 330 210, ${r3A(xOf(lg(v2)))} ${r3A(yOf(T2))}" fill="none" stroke="${c3A.red}" stroke-width="2.6"/>`)
    }
  }
  p.push(therm3ATxt(660, 428, 'sat. vapour line', 10.5, c3A.red, 'start', '700'))
  p.push(therm3ALine(656, 424, 610, 430, c3A.sep, 1.2))
  /* the critical point */
  p.push(therm3ADot(xOf(lg(therm3A_VG.vcr)), yOf(373.95), c3A.ink, 6))
  p.push(therm3ALine(xOf(lg(therm3A_VG.vcr)), yOf(373.95) - 4, xOf(lg(therm3A_VG.vcr)), 132, c3A.sep, 1.2))
  p.push(therm3APill(xOf(lg(therm3A_VG.vcr)), 118, 'the critical point: 373.95 °C, 22.064 MPa', c3A.ink, c3A.white, c3A.ink, 10))
  /* region labels (leaders kept short; labels clear of every stroke) */
  p.push(therm3ATxt(120, 292, 'compressed', 10.5, c3A.tealInk, 'end', '700'))
  p.push(therm3ATxt(120, 306, 'liquid', 10.5, c3A.tealInk, 'end', '700'))
  p.push(therm3ALine(124, 296, 192, 296, c3A.sep, 1.2))
  p.push(therm3ATxt(330, 448, 'TWO-PHASE mixture', 11, c3A.tealInk, 'middle', '700'))
  p.push(therm3ATxt(700, 250, 'SUPERHEATED', 11, c3A.tealInk, 'middle', '700'))
  p.push(therm3ATxt(700, 264, 'VAPOUR', 11, c3A.tealInk, 'middle', '700'))
  /* the 0.1 MPa journey: heat the liquid, boil flat, superheat */
  const Tflat = 99.63
  const xB = xOf(lg(therm3A_VF.t100)), xC = xOf(lg(1.6940)), xD = xOf(lg(2.172))
  const yB = yOf(Tflat), yD = yOf(200)
  p.push(therm3ALine(xOf(lg(1.003e-3)), yOf(25), xB, yB, c3A.teal, 3))
  p.push(therm3ALine(xB, yB, xC, yB, c3A.amber, 4.2))
  p.push(therm3ALine(xC, yB, xD, yD, c3A.orange, 3))
  /* state dots + labels */
  p.push(therm3ADot(xOf(lg(1.003e-3)), yOf(25), c3A.teal, 5))
  p.push(therm3ATxt(150, 470, 'state A: 25 °C liquid', 10.5, c3A.ink, 'end', '700'))
  p.push(therm3ALine(152, 466, 190, 474, c3A.sep, 1.2))
  p.push(therm3ABadge(xB, yB - 20, 'B', c3A.amber))
  p.push(therm3ATxt(216, 396, 'the flat boil: 99.63 °C', 10.5, c3A.amber, 'start', '700'))
  p.push(therm3ADot(447.7, yB, c3A.red, 5))
  p.push(therm3ATxt(447.7, 390, 'the kettle state: x = 0.119', 10.5, c3A.red, 'middle', '700'))
  p.push(therm3ADot(xC, yB, c3A.teal, 5))
  p.push(therm3ATxt(545, 428, 'state C: sat. vapour', 10.5, c3A.ink, 'end', '700'))
  p.push(therm3ALine(547, 424, 548, 412, c3A.sep, 1.2))
  p.push(therm3ADot(xD, yD, c3A.orange, 5))
  p.push(therm3ATxt(575, 306, 'state D: 0.1 MPa, 200 °C', 10.5, c3A.ink, 'start', '700'))
  p.push(therm3ATxt(575, 372, 'superheat', 10.5, c3A.orange, 'start', '700'))
  p.push(therm3ATxt(140, 445, 'heat the liquid', 10.5, c3A.teal, 'end', '700'))
  p.push(therm3ALine(142, 448, 190, 448, c3A.sep, 1.2))
  return therm3ASvg(W, H, o.aria, p)
}

/* Fig 2 — the P-v dome: isotherms with their boiling flats, the triple line */
const therm3AFig2 = (o: { aria: string }): string => {
  const W = 880, H = 540
  const p: string[] = []
  p.push(therm3ATxt(440, 24, 'the same dome on the P-v plane: each isotherm crosses the two-phase belt on a flat at its T_sat', 13.5, c3A.ink, 'middle', '700'))
  /* axes: v log (as Fig 1), P log 0.4..40000 kPa */
  const xOf = (lgv: number): number => 150 + (lgv + 3.4) * 110.2
  const yOf = (lgP: number): number => 470 - (lgP + 0.4) * 72
  p.push(therm3AArrow(150, 470, 800, 470, c3A.ink, 1.8))
  p.push(therm3AArrow(150, 470, 150, 110, c3A.ink, 1.8))
  p.push(therm3ATxt(150, 100, 'P, kPa — log scale', 11.5, c3A.ink, 'middle', '700'))
  p.push(therm3ATxt(500, 522, 'v, m³/kg — log scale', 11, c3A.tealInk, 'middle', '700'))
  const decV: Array<[string, number]> = [['10⁻³', -3], ['10⁻²', -2], ['10⁻¹', -1], ['1', 0], ['10', 1], ['10²', 2]]
  for (const [lab, lgv] of decV) {
    p.push(therm3ALine(xOf(lgv), 470, xOf(lgv), 130, c3A.faint, 1, '2 4'))
    p.push(therm3ATxt(xOf(lgv), 488, lab, 10, c3A.mid, 'middle'))
  }
  const decP: Array<[string, number]> = [['1', 0], ['10', 1], ['10²', 2], ['10³', 3], ['10⁴', 4]]
  for (const [lab, lgP] of decP) {
    p.push(therm3ALine(146, yOf(lgP), 150, yOf(lgP), c3A.ink, 1.6))
    p.push(therm3ATxt(142, yOf(lgP) + 4, lab, 10, c3A.mid, 'end'))
  }
  /* the triple line: dashed, spanning the full two-phase width */
  const yTr = yOf(lg(0.6117))
  p.push(therm3ALine(xOf(lg(therm3A_VF.t1)), yTr, xOf(lg(therm3A_VG.t206)), yTr, c3A.amber, 1.8, '6 4'))
  p.push(therm3ATxt(400, yTr + 18, 'the triple line: 0.6117 kPa — the two-phase belt at its widest floor', 11, c3A.amber, 'middle', '700'))
  /* the saturated liquid line up to the critical point */
  const liqPts: Array<[number, number]> = [
    [therm3A_VF.t1, 0.6117], [therm3A_VF.t50, 12.35], [therm3A_VF.t100, 101.42], [therm3A_VF.t150, 476.16], [therm3A_VF.t200, 1554.9],
  ]
  for (let i = 0; i < liqPts.length; i++) {
    const [v, P] = liqPts[i]
    const [v2, P2] = i < liqPts.length - 1 ? liqPts[i + 1] : [therm3A_VG.vcr, 22064]
    p.push(`<line x1="${r3A(xOf(lg(v)))}" y1="${r3A(yOf(lg(P)))}" x2="${r3A(xOf(lg(v2)))}" y2="${r3A(yOf(lg(P2)))}" stroke="${c3A.green}" stroke-width="2.6"/>`)
  }
  /* the saturated vapour line down-left to the critical point */
  const vapPts: Array<[number, number]> = [
    [therm3A_VG.t206, 0.6117], [therm3A_VG.t12, 12.35], [therm3A_VG.t1p67, 101.42], [therm3A_VG.t0p39, 476.16],
  ]
  for (let i = 0; i < vapPts.length; i++) {
    const [v, P] = vapPts[i]
    const [v2, P2] = i < vapPts.length - 1 ? vapPts[i + 1] : [therm3A_VG.vcr, 22064]
    if (i < vapPts.length - 1) {
      p.push(`<line x1="${r3A(xOf(lg(v)))}" y1="${r3A(yOf(lg(P)))}" x2="${r3A(xOf(lg(v2)))}" y2="${r3A(yOf(lg(P2)))}" stroke="${c3A.red}" stroke-width="2.6"/>`)
    } else {
      p.push(`<path d="M ${r3A(xOf(lg(v)))} ${r3A(yOf(lg(P)))} C 420 260, 330 190, ${r3A(xOf(lg(v2)))} ${r3A(yOf(lg(P2)))}" fill="none" stroke="${c3A.red}" stroke-width="2.6"/>`)
    }
  }
  /* isotherm 100 °C: liquid leg, the flat at 101.42, vapour leg */
  const y100 = yOf(lg(101.42))
  p.push(therm3ALine(xOf(lg(therm3A_VF.t100)), y100, xOf(lg(therm3A_VF.t100)) - 4, yOf(lg(3084)), c3A.ink, 2))
  p.push(therm3ALine(xOf(lg(therm3A_VF.t100)), y100, xOf(lg(therm3A_VG.t1p67)), y100, c3A.ink, 2.6))
  p.push(`<path d="M ${r3A(xOf(lg(therm3A_VG.t1p67)))} ${r3A(y100)} C 640 380, 700 410, ${r3A(xOf(lg(therm3A_VG.t206)))} ${r3A(yOf(lg(0.8356)))}" fill="none" stroke="${c3A.ink}" stroke-width="2"/>`)
  p.push(therm3ATxt(370, y100 - 14, '100 °C isotherm — flat at 101.42 kPa', 10.5, c3A.ink, 'middle', '700'))
  /* isotherm 200 °C: liquid leg, the flat at 1554.9, vapour leg through the A-6 row */
  const y200 = yOf(lg(1554.9))
  const xg200 = xOf(lg(0.1272))
  p.push(therm3ALine(xg200, y200, xg200 - 6, yOf(lg(4000)), c3A.ink, 2))
  p.push(therm3ALine(xOf(lg(therm3A_VF.t200)), y200, xg200, y200, c3A.ink, 2.6))
  p.push(`<path d="M ${r3A(xg200)} ${r3A(y200)} C 520 260, 570 290, ${r3A(xOf(lg(2.172)))} ${r3A(yOf(lg(100.5)))}" fill="none" stroke="${c3A.ink}" stroke-width="2"/>`)
  p.push(therm3ADot(xOf(lg(2.172)), yOf(lg(100.5)), c3A.orange, 4.5))
  p.push(therm3ATxt(330, y200 - 14, '200 °C isotherm — flat at 1554.9 kPa', 10.5, c3A.ink, 'middle', '700'))
  /* a supercritical isotherm: no flat anywhere */
  p.push(`<path d="M ${r3A(xOf(lg(0.002)))} ${r3A(yOf(lg(30000)))} C 500 200, 545 265, ${r3A(xOf(lg(2)))} ${r3A(yOf(lg(100)))}" fill="none" stroke="${c3A.teal}" stroke-width="2" stroke-dasharray="6 4"/>`)
  p.push(therm3ATxt(560, 150, 'above the critical isotherm: no flat anywhere', 10.5, c3A.teal, 'start', '700'))
  /* the critical point */
  p.push(therm3ADot(xOf(lg(therm3A_VG.vcr)), yOf(lg(22064)), c3A.ink, 6))
  p.push(therm3APill(xOf(lg(therm3A_VG.vcr)) + 8, 118, 'the critical point: 22.064 MPa', c3A.ink, c3A.white, c3A.ink, 10))
  /* region labels */
  p.push(therm3ATxt(172, 190, 'LIQUID', 11, c3A.tealInk, 'middle', '700'))
  p.push(therm3ATxt(350, 430, 'TWO-PHASE', 11, c3A.tealInk, 'middle', '700'))
  p.push(therm3ATxt(350, 444, 'BELT', 11, c3A.tealInk, 'middle', '700'))
  p.push(therm3ATxt(700, 200, 'SUPERHEATED', 11, c3A.tealInk, 'middle', '700'))
  p.push(therm3ATxt(700, 214, 'VAPOUR', 11, c3A.tealInk, 'middle', '700'))
  p.push(therm3ATxt(440, 512, 'each flat IS a boiling isotherm — the temperature sets the height of the flat', 11.5, c3A.ink, 'middle', '700'))
  return therm3ASvg(W, H, o.aria, p)
}

/* Fig 3 — the saturation ladder: every pressure boils at its own temperature */
const therm3AFig3 = (o: { aria: string }): string => {
  const W = 760, H = 440
  const p: string[] = []
  p.push(therm3ATxt(380, 24, 'the saturation ladder of water: one pressure, one boiling temperature — the one-to-one map', 13.5, c3A.ink, 'middle', '700'))
  /* axes: T linear 0..400, P log 0.4..40000 kPa */
  const xOf = (T: number): number => 110 + T * 1.475
  const yOf = (lgP: number): number => 380 - (lgP + 0.4) * 54
  p.push(therm3AArrow(110, 380, 700, 380, c3A.ink, 1.8))
  p.push(therm3AArrow(110, 380, 110, 110, c3A.ink, 1.8))
  p.push(therm3ATxt(110, 100, 'P, kPa — log scale', 11.5, c3A.ink, 'middle', '700'))
  p.push(therm3ATxt(700, 398, 'T_sat, °C', 11.5, c3A.ink, 'end', '700'))
  for (const [lab, lgP] of [['1', 0], ['10', 1], ['10²', 2], ['10³', 3], ['10⁴', 4]] as Array<[string, number]>) {
    p.push(therm3ALine(106, yOf(lgP), 110, yOf(lgP), c3A.ink, 1.6))
    p.push(therm3ATxt(102, yOf(lgP) + 4, lab, 10, c3A.mid, 'end'))
  }
  for (const T of [0, 100, 200, 300]) {
    p.push(therm3ALine(xOf(T), 380, xOf(T), 384, c3A.ink, 1.6))
    p.push(therm3ATxt(xOf(T), 398, String(T), 10, c3A.mid, 'middle'))
  }
  /* the ladder: a polyline through the nine pinned pairs */
  const pairs: Array<[number, number]> = [
    [0.01, 0.6117], [50, 12.35], [99.63, 100], [120.23, 200], [151.86, 500], [179.91, 1000], [212.42, 2000], [311.06, 10000], [373.95, 22064],
  ]
  const ptsAttr = pairs.map(([T, P]) => `${r3A(xOf(T))},${r3A(yOf(lg(P)))}`).join(' ')
  p.push(`<polyline points="${ptsAttr}" fill="none" stroke="${c3A.ink}" stroke-width="2.6"/>`)
  /* point dots + honest labels (placed clear of the curve) */
  const labels: Array<{ T: number; P: number; txt: string; dx: number; dy: number; anchor: string; col: string }> = [
    { T: 0.01, P: 0.6117, txt: 'the triple point: 0.01 °C, 0.6117 kPa', dx: 10, dy: -8, anchor: 'start', col: c3A.amber },
    { T: 50, P: 12.35, txt: '50 °C — 12.35 kPa', dx: -8, dy: -14, anchor: 'end', col: c3A.ink },
    { T: 99.63, P: 100, txt: '99.63 °C at 100 kPa — the 1-atm boil', dx: 8, dy: 22, anchor: 'start', col: c3A.ink },
    { T: 120.23, P: 200, txt: 'the pressure cooker: 120.23 °C at 200 kPa', dx: 13, dy: 16, anchor: 'start', col: c3A.red },
    { T: 151.86, P: 500, txt: '151.86 °C at 500 kPa', dx: -8, dy: -10, anchor: 'end', col: c3A.ink },
    { T: 179.91, P: 1000, txt: '179.91 °C at 1 MPa', dx: 9, dy: 18, anchor: 'start', col: c3A.ink },
    { T: 212.42, P: 2000, txt: '212.42 °C at 2 MPa', dx: -8, dy: -16, anchor: 'end', col: c3A.ink },
    { T: 311.06, P: 10000, txt: '311.06 °C at 10 MPa', dx: -14, dy: -12, anchor: 'end', col: c3A.ink },
  ]
  for (const l of labels) {
    const x = xOf(l.T) + l.dx, y = yOf(lg(l.P)) + l.dy
    p.push(therm3ADot(xOf(l.T), yOf(lg(l.P)), l.col === c3A.amber ? c3A.amber : c3A.ink, 4.5))
    p.push(therm3ATxt(x, y, l.txt, 10.5, l.col, l.anchor as 'start' | 'end', '700'))
  }
  /* the critical point crowned */
  p.push(therm3ADot(xOf(373.95), yOf(lg(22064)), c3A.ink, 6))
  p.push(therm3APill(600, 100, 'the critical point: 373.95 °C, 22.064 MPa', c3A.ink, c3A.white, c3A.ink, 10))
  p.push(therm3ALine(600, 108, xOf(373.95) - 4, yOf(lg(22064)) - 6, c3A.sep, 1.2))
  p.push(therm3ATxt(400, 424, 'every point: the pressure at which water boils at that temperature', 11.5, c3A.tealInk, 'middle', '700'))
  return therm3ASvg(W, H, o.aria, p)
}

/* Fig 4 — the piston-cylinder journey at 0.1 MPa: three legs, priced */
const therm3AFig4 = (o: { aria: string }): string => {
  const W = 880, H = 470
  const p: string[] = []
  p.push(therm3ATxt(440, 24, 'one kilogram of water rides the 0.1 MPa isobar: the three legs, priced from the pinned register', 13.5, c3A.ink, 'middle', '700'))
  /* panel 1 — sensible heating */
  p.push(therm3ATxt(160, 52, 'leg 1: heating the liquid', 12, c3A.teal, 'middle', '700'))
  p.push(therm3ARect(100, 80, 120, 140, c3A.paper, c3A.ink, 2.4))
  p.push(therm3ARect(102, 96, 116, 122, c3A.panel, c3A.teal, 1.6))
  p.push(therm3ARect(98, 74, 124, 16, c3A.panel2, c3A.green, 2))
  p.push(therm3ALine(98, 90, 222, 90, c3A.sep, 1.2, '4 3'))
  for (const [dx, dy] of [[120, 130], [150, 150], [180, 125], [135, 175], [165, 195], [195, 160], [115, 200]] as Array<[number, number]>) p.push(therm3ADot(dx, dy, c3A.teal, 3))
  p.push(therm3APill(160, 252, 'Q₁ = 312.52 kJ in', c3A.teal, c3A.white, c3A.ink, 10.5))
  p.push(therm3ATxt(160, 284, 'W₁ ≈ 0.004 kJ — nothing moves', 10.5, c3A.mid, 'middle'))
  p.push(therm3ATxt(160, 304, 'T: 25 → 99.63 °C', 10.5, c3A.tealInk, 'middle', '700'))
  /* panel 2 — the flat boil */
  p.push(therm3ATxt(450, 52, 'leg 2: THE FLAT BOIL', 12, c3A.amber, 'middle', '700'))
  p.push(therm3ARect(390, 80, 120, 140, c3A.paper, c3A.ink, 2.4))
  p.push(therm3ARect(392, 170, 116, 48, c3A.panel, c3A.amber, 1.6))
  p.push(therm3ARect(388, 100, 124, 16, c3A.panel2, c3A.green, 2))
  p.push(therm3ALine(388, 150, 512, 150, c3A.sep, 1.2, '4 3'))
  for (const [dx, dy] of [[410, 160], [440, 155], [470, 162], [420, 185], [455, 190], [485, 180], [400, 200], [465, 205]] as Array<[number, number]>) p.push(therm3ADot(dx, dy, c3A.teal, 3))
  p.push(therm3ATxt(450, 130, '99.63 °C — pinned', 10.5, c3A.amber, 'middle', '700'))
  p.push(therm3APill(450, 252, 'Q₂ = 2257.5 kJ — 81.5% of the total', c3A.amber, c3A.white, c3A.ink, 10.5))
  p.push(therm3ATxt(450, 284, 'W₂ = 169.30 — the piston lifts, 7.5% of Q₂', 10.5, c3A.mid, 'middle'))
  p.push(therm3ATxt(450, 304, 'Δu₂ = 2088.20 — the molecules pay 92.5%', 10.5, c3A.tealInk, 'middle', '700'))
  /* panel 3 — superheating */
  p.push(therm3ATxt(740, 52, 'leg 3: superheating', 12, c3A.orange, 'middle', '700'))
  p.push(therm3ARect(680, 80, 120, 140, c3A.paper, c3A.ink, 2.4))
  p.push(therm3ARect(678, 84, 124, 16, c3A.panel2, c3A.green, 2))
  for (const [dx, dy] of [[700, 130], [730, 150], [760, 125], [715, 175], [745, 190], [770, 160], [695, 200]] as Array<[number, number]>) p.push(therm3ADot(dx, dy, c3A.teal, 3))
  p.push(therm3APill(740, 252, 'Q₃ = 200.4 kJ in', c3A.orange, c3A.white, c3A.ink, 10.5))
  p.push(therm3ATxt(740, 284, 'W₃ = 47.8 kJ — 22% of all the work', 10.5, c3A.mid, 'middle'))
  p.push(therm3ATxt(740, 304, 'T: 99.63 → 200 °C', 10.5, c3A.orange, 'middle', '700'))
  /* the Q-share bar */
  p.push(therm3ALine(90, 336, 790, 336, c3A.ink, 1.4))
  p.push(therm3ALine(90, 330, 90, 342, c3A.ink, 1.4))
  p.push(therm3ALine(790, 330, 790, 342, c3A.ink, 1.4))
  p.push(therm3ATxt(440, 328, 'the heat bill: 2770.42 kJ per kg', 11.5, c3A.ink, 'middle', '700'))
  p.push(therm3ARect(90, 352, 79, 26, c3A.paper, c3A.teal, 2))
  p.push(therm3ARect(169, 352, 453, 26, c3A.paper, c3A.amber, 2))
  p.push(therm3ARect(622, 352, 168, 26, c3A.paper, c3A.orange, 2))
  p.push(therm3ATxt(129, 370, '11.3%', 10.5, c3A.teal, 'middle', '700'))
  p.push(therm3ATxt(395, 370, '81.5% — the flat boil eats the heat', 10.5, c3A.amber, 'middle', '700'))
  p.push(therm3ATxt(706, 370, '7.2%', 10.5, c3A.orange, 'middle', '700'))
  p.push(therm3ATxt(440, 402, 'Q₁ = 312.52 + Q₂ = 2257.5 + Q₃ = 200.4 — the shares 11.3 / 81.5 / 7.2', 11, c3A.tealInk, 'middle'))
  p.push(therm3ATxt(440, 424, 'the first law closes: Q 2770.42 − W 217.10 = ΔU 2553.32 — work is 7.8% of the heat paid', 11.5, c3A.ink, 'middle', '700'))
  p.push(therm3ATxt(440, 448, 'the flat line is where the energy actually goes — everything else is a rounding error next to it', 11, c3A.mid, 'middle'))
  return therm3ASvg(W, H, o.aria, p)
}

/* Fig 5 — h_fg decays from 2500.9 to zero across the dome */
const therm3AFig5 = (o: { aria: string }): string => {
  const W = 760, H = 420
  const p: string[] = []
  p.push(therm3ATxt(380, 24, 'the latent heat falls as the dome closes: h_fg from 2500.9 at the triple point to 0 at the critical point', 13.5, c3A.ink, 'middle', '700'))
  /* axes: T linear 0..400, h_fg linear 0..2600 */
  const xOf = (T: number): number => 100 + T * 1.45
  const yOf = (h: number): number => 350 - h * 0.0923
  p.push(therm3AArrow(100, 350, 700, 350, c3A.ink, 1.8))
  p.push(therm3AArrow(100, 350, 100, 100, c3A.ink, 1.8))
  p.push(therm3ATxt(100, 92, 'h_fg, kJ/kg', 11.5, c3A.ink, 'middle', '700'))
  p.push(therm3ATxt(700, 368, 'T, °C', 11.5, c3A.ink, 'end', '700'))
  for (const h of [0, 500, 1000, 1500, 2000, 2500]) {
    p.push(therm3ALine(96, yOf(h), 100, yOf(h), c3A.ink, 1.6))
    p.push(therm3ATxt(92, yOf(h) + 4, String(h), 10, c3A.mid, 'end'))
  }
  for (const T of [0, 100, 200, 300]) {
    p.push(therm3ALine(xOf(T), 350, xOf(T), 354, c3A.ink, 1.6))
    p.push(therm3ATxt(xOf(T), 368, String(T), 10, c3A.mid, 'middle'))
  }
  /* the decay curve through the five pinned rows, diving to zero at the critical point */
  const rows: Array<[number, number]> = [
    [0.01, 2500.9], [50, 2381.9], [100, 2256.5], [150, 2113.7], [200, 1939.8],
  ]
  const ptsAttr = rows.map(([T, h]) => `${r3A(xOf(T))},${r3A(yOf(h))}`).join(' ')
  p.push(`<polyline points="${ptsAttr}" fill="none" stroke="${c3A.ink}" stroke-width="2.6"/>`)
  p.push(`<path d="M ${r3A(xOf(200))} ${r3A(yOf(1939.8))} C 520 240, 580 300, ${r3A(xOf(373.95))} ${r3A(yOf(0))}" fill="none" stroke="${c3A.ink}" stroke-width="2.6"/>`)
  /* the critical point on the axis */
  p.push(therm3ADot(xOf(373.95), yOf(0), c3A.red, 6))
  p.push(therm3ATxt(xOf(373.95), 384, '373.95', 10, c3A.red, 'middle', '700'))
  /* annotations */
  p.push(therm3ADot(xOf(0.01), yOf(2500.9), c3A.amber, 4.5))
  p.push(therm3ATxt(xOf(0.01) + 8, yOf(2500.9) - 8, '2500.9 at the triple point', 10.5, c3A.amber, 'start', '700'))
  p.push(therm3ADot(xOf(100), yOf(2256.5), c3A.ink, 4.5))
  p.push(therm3ATxt(xOf(100) + 8, yOf(2256.5) - 12, '2256.5 at 100 °C — the kettle\'s bill', 10.5, c3A.ink, 'start', '700'))
  p.push(therm3ADot(xOf(200), yOf(1939.8), c3A.ink, 4.5))
  p.push(therm3ATxt(xOf(200) + 8, yOf(1939.8) - 12, '1939.8 at 200 °C', 10.5, c3A.ink, 'start', '700'))
  p.push(therm3ATxt(520, 230, 'the dive to zero', 10.5, c3A.red, 'start', '700'))
  p.push(therm3ALine(516, 236, 560, 290, c3A.sep, 1.2))
  p.push(therm3ATxt(380, 400, 'the flat line gets cheaper as the dome shrinks — and vanishes where the phases merge', 11.5, c3A.tealInk, 'middle', '700'))
  return therm3ASvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* S1 — the 200-L kettle located on the 100 °C isobar, two honest verdicts */
const therm3ASolKettle = (o: { aria: string }): string => {
  const W = 720, H = 410
  const p: string[] = []
  p.push(therm3ATxt(360, 24, 'the 200-L kettle read honestly: 1 kg at 100 °C is a mixture at x = 0.119', 13.5, c3A.ink, 'middle', '700'))
  /* the 100 °C isobar strip on a zoomed linear v axis */
  const xOf = (v: number): number => 90 + v * 2200
  const yT = 172.4
  p.push(therm3AArrow(90, 240, 660, 240, c3A.ink, 1.8))
  p.push(therm3AArrow(90, 240, 90, 100, c3A.ink, 1.8))
  p.push(therm3ATxt(90, 92, 'T, °C', 11.5, c3A.ink, 'middle', '700'))
  p.push(therm3ATxt(370, 258, 'v, m³/kg', 11.5, c3A.ink, 'middle', '700'))
  for (const v of [0, 0.1, 0.2]) {
    p.push(therm3ALine(xOf(v), 240, xOf(v), 244, c3A.ink, 1.6))
    p.push(therm3ATxt(xOf(v), 258 - 14, String(v), 10, c3A.mid, 'middle'))
  }
  p.push(therm3ALine(86, 170, 90, 170, c3A.ink, 1.6))
  p.push(therm3ATxt(82, 174, '100', 10, c3A.mid, 'end'))
  p.push(therm3ALine(90, yT, 640, yT, c3A.amber, 4))
  p.push(therm3ATxt(300, 160, '99.63 °C — the flat', 10.5, c3A.amber, 'middle', '700'))
  p.push(therm3ADot(xOf(0.2), yT, c3A.red, 6))
  p.push(therm3ALine(xOf(0.2), yT + 6, xOf(0.2), 240, c3A.sep, 1.2, '3 3'))
  p.push(therm3ATxt(xOf(0.2), 150, 'the kettle: 0.2 m³/kg', 10.5, c3A.red, 'middle', '700'))
  p.push(therm3ADot(xOf(0.001043), yT, c3A.green, 5))
  p.push(therm3ATxt(xOf(0.001043), 190, 'v_f', 10.5, c3A.green, 'middle', '700'))
  p.push(therm3ATxt(560, 190, 'to v_g = 1.6720 (off scale)', 10.5, c3A.red, 'start', '700'))
  p.push(therm3AArrow(640, yT, 660, yT, c3A.red, 2))
  /* the full-span fraction bar */
  p.push(therm3ATxt(120, 282, 'v_f = 0.001043', 10, c3A.mid, 'start'))
  p.push(therm3ATxt(620, 282, 'v_g = 1.6720', 10, c3A.mid, 'end'))
  p.push(therm3ARect(120, 288, 500, 16, c3A.paper, c3A.sep, 1.6))
  p.push(therm3ADot(179.5, 296, c3A.red, 5))
  p.push(therm3ALine(179.5, 296, 179.5, 304, c3A.sep, 1.2))
  p.push(therm3ATxt(179.5, 320, 'x = 0.119 of the span', 10.5, c3A.red, 'middle', '700'))
  /* the mass-split bar */
  p.push(therm3ARect(120, 336, 59.5, 16, c3A.paper, c3A.amber, 2))
  p.push(therm3ARect(179.5, 336, 440.5, 16, c3A.paper, c3A.teal, 2))
  p.push(therm3ATxt(150, 370, '11.9% of the mass is vapour', 10.5, c3A.amber, 'middle', '700'))
  p.push(therm3ATxt(400, 370, '88.1% liquid', 10.5, c3A.teal, 'middle', '700'))
  p.push(therm3ATxt(400, 396, 'same state, two honest readings: the mass verdict and the volume verdict disagree by design', 11, c3A.tealInk, 'middle'))
  return therm3ASvg(W, H, o.aria, p)
}

/* S2 — the boil-leg bill: Δu + W_b = h_fg at 0.1 MPa */
const therm3ASolBoil = (o: { aria: string }): string => {
  const W = 720, H = 300
  const p: string[] = []
  p.push(therm3ATxt(360, 24, 'the flat line\'s energy bill: Δu + W_b = h_fg at 0.1 MPa', 13.5, c3A.ink, 'middle', '700'))
  /* the total bracket */
  p.push(therm3ALine(160, 56, 560, 56, c3A.ink, 1.6))
  p.push(therm3ALine(160, 50, 160, 62, c3A.ink, 1.6))
  p.push(therm3ALine(560, 50, 560, 62, c3A.ink, 1.6))
  p.push(therm3ATxt(360, 44, 'Q₂ = h_fg = 2257.5 kJ/kg', 12.5, c3A.ink, 'middle', '700'))
  /* the split bar */
  p.push(therm3ARect(160, 90, 370, 60, c3A.paper, c3A.teal, 2.4))
  p.push(therm3ATxt(345, 124, 'Δu = 2088.20 — 92.5%', 13, c3A.teal, 'middle', '700'))
  p.push(therm3ARect(530, 90, 30, 60, c3A.paper, c3A.amber, 2.4))
  p.push(therm3ATxt(545, 170, 'W_b = 169.30 — 7.5%', 11, c3A.amber, 'middle', '700'))
  p.push(therm3ALine(545, 158, 545, 152, c3A.sep, 1.2))
  /* the arithmetic */
  p.push(therm3ATxt(360, 210, 'check: 2088.20 + 169.30 = 2257.50 — the table\'s h_fg, to the decimal', 12.5, c3A.ink, 'middle', '700'))
  p.push(therm3ATxt(360, 240, 'molecules escaping the liquid cost the 92.5%;', 11, c3A.tealInk, 'middle'))
  p.push(therm3ATxt(360, 262, 'shoving the atmosphere back through 1.693 m³/kg pays the 7.5%', 11, c3A.tealInk, 'middle'))
  return therm3ASvg(W, H, o.aria, p)
}

/* S3 — where the journey's heat goes: the 11.3 / 81.5 / 7.2 shares */
const therm3ASolShares = (o: { aria: string }): string => {
  const W = 720, H = 280
  const p: string[] = []
  p.push(therm3ATxt(360, 24, 'where the journey\'s heat goes: 312.52 + 2257.5 + 200.4 = 2770.42 kJ/kg', 13.5, c3A.ink, 'middle', '700'))
  /* the Q-share bar */
  p.push(therm3ARect(100, 70, 58.8, 60, c3A.paper, c3A.teal, 2.2))
  p.push(therm3ARect(158.8, 70, 423.8, 60, c3A.paper, c3A.amber, 2.2))
  p.push(therm3ARect(582.6, 70, 37.4, 60, c3A.paper, c3A.orange, 2.2))
  p.push(therm3ATxt(370, 104, 'Q₂ = 2257.5 — 81.5% — the flat boil', 12, c3A.amber, 'middle', '700'))
  p.push(therm3ATxt(129, 150, 'Q₁ = 312.52', 10.5, c3A.teal, 'middle', '700'))
  p.push(therm3ATxt(129, 164, '11.3%', 10.5, c3A.teal, 'middle'))
  p.push(therm3ATxt(601, 150, 'Q₃ = 200.4', 10.5, c3A.orange, 'middle', '700'))
  p.push(therm3ATxt(601, 164, '7.2%', 10.5, c3A.orange, 'middle'))
  /* the W-share bar */
  p.push(therm3ATxt(360, 196, 'the work side: 0.004 + 169.30 + 47.8 = 217.10 kJ/kg — 7.8% of the heat paid', 11.5, c3A.ink, 'middle', '700'))
  p.push(therm3ARect(100, 214, 405.6, 22, c3A.paper, c3A.amber, 2))
  p.push(therm3ARect(505.6, 214, 114.4, 22, c3A.paper, c3A.orange, 2))
  p.push(therm3ATxt(302, 228, 'W₂ 169.30 — 78%', 10.5, c3A.amber, 'middle', '700'))
  p.push(therm3ATxt(562, 228, 'W₃ 47.8 — 22%', 10.5, c3A.orange, 'middle', '700'))
  p.push(therm3ATxt(100, 250, 'W₁ ≈ 0.004 — invisible at this scale', 10, c3A.mid, 'start'))
  p.push(therm3ATxt(360, 268, 'the first law closes: 2770.42 − 217.10 = 2553.32 = the journey\'s ΔU', 11.5, c3A.tealInk, 'middle', '700'))
  return therm3ASvg(W, H, o.aria, p)
}

/* S4 — the ideal-gas honesty gauge: error bars grow with pressure */
const therm3ASolHonesty = (o: { aria: string }): string => {
  const W = 720, H = 320
  const p: string[] = []
  p.push(therm3ATxt(360, 24, 'the ideal-gas honesty gauge: R·T/P against the real v, and how fast the lie grows', 13.5, c3A.ink, 'middle', '700'))
  /* the 10% reference guide */
  p.push(therm3ALine(510, 60, 510, 200, c3A.faint, 1.2, '4 4'))
  p.push(therm3ATxt(510, 52, '10%', 10, c3A.mid, 'middle'))
  /* row 1 — saturated vapour at 100 °C: +1.56% */
  p.push(therm3ATxt(110, 78, 'near saturation, low pressure', 10.5, c3A.tealInk, 'start', '700'))
  p.push(therm3ARect(110, 88, 64, 22, c3A.paper, c3A.teal, 2))
  p.push(therm3ATxt(190, 104, 'sat. vapour at 100 °C: real 1.6720 vs ideal 1.6980 — +1.56%', 10.5, c3A.ink, 'start', '700'))
  /* row 2 — 1 MPa, 200 °C: +6.0% */
  p.push(therm3ATxt(110, 158, 'deeper superheat, ten times the pressure', 10.5, c3A.tealInk, 'start', '700'))
  p.push(therm3ARect(110, 168, 240, 22, c3A.paper, c3A.amber, 2))
  p.push(therm3ATxt(366, 184, 'at 1 MPa, 200 °C: real 0.2060 vs ideal 0.2184 — +6.0%', 10.5, c3A.ink, 'start', '700'))
  p.push(therm3ATxt(110, 136, 'bar length is proportional to the error', 10, c3A.mid, 'start'))
  /* the rule */
  p.push(therm3ATxt(360, 240, 'the rule: ideal-gas honesty dies as pressure climbs toward the dome\'s peak', 11.5, c3A.ink, 'middle', '700'))
  p.push(therm3ATxt(360, 262, 'at the triple point the ideal estimate 206.1 matches the table\'s ≈ 206 to a whisker;', 11, c3A.tealInk, 'middle'))
  p.push(therm3ATxt(360, 282, 'at 1 MPa the same estimate is 6% high — and the tables, not the model, win', 11, c3A.tealInk, 'middle'))
  return therm3ASvg(W, H, o.aria, p)
}

/* ==================================================================
 * lesson 3.1 — The Saturation Dome Read Honestly
 * (blocks grown in stages: figures -> prose -> quiz + exercises)
 * ================================================================== */
export const lessonTherm3A: Lesson = {
  id: 'therm-saturation-dome-read-honestly',
  number: '3.1',
  title: 'The Saturation Dome Read Honestly',
  concepts: [
    'phase change',
    'saturation temperature and pressure',
    'the saturation dome',
    'quality',
    'latent heat of vaporisation',
    'the critical point and the triple point',
  ],
  objectives: [
    'read the T-v and P-v diagrams fluently: name the five saturation states and place any water state in its region by comparing T with T_sat or v with v_f and v_g',
    'use the one-to-one saturation ladder to predict boiling temperatures from pressure — and explain cookers, mountains and vacuum boiling with the same map',
    'price the flat line: compute the boiling leg as Q = Δu + W_b = h_fg and say exactly where the energy goes (the 92.5 / 7.5 split between escape energy and boundary work)',
    'carry a two-phase state through quality arithmetic — v and h from x, or x from v — using the lever rule at any pinned saturation row',
    'know when the ideal-gas model lies for vapour near the dome and how to repair the compressed-liquid shortcut (the 0.6% correction)',
  ],
  prerequisites: ['therm-systems-boundaries-properties', 'therm-work-heat-path-functions', 'therm-closed-system-energy-balance'],
  sources: ['gate2026-me-syllabus', 'fe-mechanical-specs', 'cengel-a4-a5-saturation-tables', 'si-brochure-2019'],
  blocks: [
    { kind: 'heading', text: 'Phase change: the flat line that breaks the point-function habit' },
    {
      kind: 'para',
      text: 'Put a kettle on the fire and watch a thermometer instead of the clock. From 25 °C to 99.63 °C the mercury climbs — sensible heat, energy you can see as temperature. Then the water boils, and something strange happens: the fire keeps pouring energy in, the pot slowly empties into steam, and the thermometer **refuses to move**. At 100 kPa it is pinned at 99.63 °C while the water disappears. Every joule the burner delivers is going somewhere that is not molecular speed — and temperature, which chapter 1 defined as the measure of molecular kinetic energy, has no idea it is being paid. That refusal is the single most important experimental fact in this chapter: during a phase change at constant pressure, the temperature holds still while the volume explodes and the energy piles up invisibly.',
    },
    {
      kind: 'para',
      text: 'The molecular story explains the refusal, and it explains the volume explosion too. At 100 °C the liquid packs 1.043 × 10⁻³ m³ into every kilogram; the vapour spreads the same kilogram over **1.6720 m³** — a factor of 1603. The molecules are not moving faster (the thermometer proves it); they are **leaving each other**. Boiling tears the liquid\'s contact network apart, and that tearing costs a fixed energy price per kilogram: the **latent heat of vaporisation**, 2256.5 kJ/kg at 100 °C for water. Latent means hidden — the energy enters, but hides in the changed arrangement of the molecules rather than showing up as temperature. Sensible heat changes what the thermometer reads; latent heat changes what the substance **is**.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Sensible versus latent: two fates for one joule',
      text: 'Every joule that crosses a boundary during heating does exactly one of two things: it speeds the molecules (sensible — temperature rises, and the energy is banked as the molecular kinetic part of internal energy), or it re-arranges them against their attractions (latent — temperature freezes, and the energy is banked as the potential part of internal energy plus the work of pushing the boundary out). During the flat line the second fate takes 92.5% of the price and the boundary work takes 7.5% — this lesson computes that split from the pinned register, and the first law of lesson 2.2 is what makes the split add up.',
    },
    {
      kind: 'para',
      text: 'This lesson is the map of that hidden world. Chapter 2 tracked work and heat across a boundary; chapter 3 answers the prior question — what **state** is the substance in as those transfers happen. The map is a diagram: temperature against specific volume, with a bell-shaped curve called the **saturation dome** drawn on it. Everything below the dome is liquid and vapour at once; everything on its shoulders is one or the other; everything above its peak is a substance that can no longer decide. Read the dome honestly — knowing which region a state sits in before touching a table — and the whole property-table machinery of lesson 3.2 becomes arithmetic instead of panic. The census this lesson runs is one kilogram of water driven through a piston-cylinder at 0.1 MPa: three legs, 2770.42 kJ of heat, and 81.5% of it spent on one flat line.',
    },

    { kind: 'heading', text: 'The saturation dome: one diagram, five states, five reading rules' },
    {
      kind: 'para',
      text: 'Build the diagram the way the experimenters did. Heat water at a fixed pressure and plot its specific volume against temperature: the liquid creeps rightward (v_f grows from 1.000 × 10⁻³ at the triple point to 1.043 × 10⁻³ at 100 °C — only 4.3% over a hundred degrees, which is why the liquid line hugs the vertical), then at 99.63 °C the plot **jumps**: the same state point leaps across five decades of volume as the last gram boils, then resumes climbing in the vapour. Repeat at other pressures and the jump-points trace two curves: the **saturated liquid line** (where boiling begins) and the **saturated vapour line** (where it ends). They meet at the top at the **critical point** — 373.95 °C and 22.064 MPa for water — and rest on the **triple line** at the bottom, at 0.01 °C and 0.6117 kPa. The two curves together are the **saturation dome**, and the volume span it covers is so wide — 206.1 m³/kg of triple-point vapour against 0.001 m³/kg of liquid — that an honest drawing needs a logarithmic volume axis: each gridline in the figure below is a factor of ten.',
    },
    {
      kind: 'figure',
      caption: 'The saturation dome on the T-v plane, drawn on a log volume axis because the honest span is five decades wide. The green saturated liquid line hugs the vertical, the red saturated vapour line falls from the triple point to meet it at the critical point (pill), and the amber triple line is the floor. The 0.1 MPa journey is drawn on the map: leg 1 heats the liquid from 25 °C to 99.63 °C, leg 2 crosses the dome on the flat at 99.63 °C (the kettle state at x = 0.119 marked), leg 3 superheats to 200 °C.',
      svg: therm3AFig1({ aria: 'A T-v diagram with a log volume axis from 10 to the minus 3 to 100 cubic metres per kilogram and temperature from 0 to 420 degrees Celsius. A green saturated liquid line rises almost vertically to the critical point at 373.95 degrees and 22.064 megapascals, a red saturated vapour line falls from the triple line at 0.6117 kilopascals to the same point, and the two-phase region between them is labelled. The 0.1 megapascal journey runs as three coloured legs with states A to D and the kettle state marked at x equals 0.119.' }),
    },
    {
      kind: 'para',
      text: 'Five kinds of state live on this map, and every table problem begins by naming which one you hold. **Compressed liquid** (also called subcooled) sits left of the liquid line: warmer than its pressure\'s boiling point, all liquid. **Saturated liquid** is the instant on the line itself — 100% liquid, one degree from boiling. **Saturated vapour** is the other line — 100% vapour, one degree from condensing. **Superheated vapour** sits right of the vapour line: hotter than its pressure\'s boiling point, all gas. And **saturated mixture** — the only genuinely two-phase state — sits somewhere under the dome, a blend of boiling liquid and condensing vapour whose proportions are the business of quality, introduced below. The reading rules are comparisons, not look-ups: compare the state\'s T with T_sat at its pressure, or its v with v_f and v_g at its temperature, and the region names itself.',
    },
    {
      kind: 'table',
      caption: 'The five-state reading card: locate the state first, then choose the table.',
      head: ['the state', 'where it sits on the map', 'the reading rule'],
      rows: [
        ['compressed liquid', 'left of the saturated liquid line', 'T < T_sat at the given pressure; v ≈ v_f at the given temperature'],
        ['saturated liquid', 'on the liquid line', 'exactly T_sat; all liquid — read v_f, h_f, u_f directly'],
        ['saturated mixture', 'under the dome', 'T = T_sat AND v between v_f and v_g; proportions set by quality x'],
        ['saturated vapour', 'on the vapour line', 'exactly T_sat; all vapour — read v_g, h_g, u_g directly'],
        ['superheated vapour', 'right of the vapour line', 'T > T_sat at the given pressure; read the superheated table'],
      ],
    },
    {
      kind: 'para',
      text: 'Use the card at exam time in that order, always. A state given as 500 kPa and 100 °C: the ladder (next section) says water boils at 151.86 °C at 500 kPa, so 100 °C is 51.86 degrees **below** its own boiling point — compressed liquid, no two-phase question to ask. A state given as 1 kg in a 0.2 m³ tank at 100 °C: the specific volume is 0.2 m³/kg, which lies between v_f = 0.001043 and v_g = 1.6720 at 100 °C — under the dome, saturated mixture, and the tank question becomes a quality question. The card converts "what table do I open?" into two comparisons a first-year can do in their head; the panic in property-table problems is almost never arithmetic, it is skipped reading.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where the examiners land on this material',
      text: 'GATE 2026 ME, Section 3, names *properties of pure substances* near the head of its Thermodynamics line, and prices the table craft under the same section\'s property-diagram material — the dome, its regions and the saturation ladder are exactly that territory. The NCEES FE Mechanical specs carry the same work in item 11\'s Thermodynamics outline (10-15 questions): the property-diagram reading joins the topics B and C (energy transfers; processes) already mapped in ch.2, because no process problem on either board can be priced until the state has been placed honestly on this map. Both boards write questions that are, at the core, reading-card questions with numbers attached.',
    },

    { kind: 'heading', text: 'Saturation pressure and temperature: the one-to-one ladder' },
    {
      kind: 'para',
      text: 'The dome hides a second structure, and it is the most exam-useful fact in pure-substance territory: **saturation pressure and saturation temperature are locked one-to-one**. Water at 100 kPa boils at 99.63 °C — not approximately, not usually, but at exactly that temperature as long as both phases coexist. Double the pressure to 200 kPa and the boiling point climbs to 120.23 °C; push to 1 MPa and it is 179.91 °C; at 10 MPa water boils at 311.06 °C. Each pressure owns exactly one boiling temperature and each temperature owns exactly one boiling pressure, and the ladder connecting them is the shadow the dome casts on the P-T plane. The physics is molecular: to escape, a molecule needs a fixed escape energy; raising temperature raises the fraction of molecules holding that energy; raising pressure raises the bar the escaping molecule must beat. One knob therefore sets the other — the ladder is a two-column dictionary, and the engine\'s census pins six of its rungs.',
    },
    {
      kind: 'table',
      caption: 'The saturation ladder of water, from the triple point to the top of the dome (the pinned register).',
      head: ['P', 'T_sat', 'where you meet it'],
      rows: [
        ['0.6117 kPa', '0.01 °C', 'the triple point — water boils under vacuum, at 273.16 K exactly'],
        ['100 kPa', '99.63 °C', 'the open pot at sea level — 0.37 degrees shy of the textbook 100'],
        ['200 kPa', '120.23 °C', 'the pressure cooker — +20.60 K bought for one extra atmosphere'],
        ['500 kPa', '151.86 °C', 'low-pressure boilers and radiators'],
        ['1 MPa', '179.91 °C', 'industrial steam plant territory'],
        ['2 MPa', '212.42 °C', '+92.19 K over the cooker — pressure buys temperature in shrinking returns'],
        ['10 MPa', '311.06 °C', 'supercritical-plant approach: 62.75 MPa of dome left above'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The saturation ladder drawn from the pinned pairs, on a log pressure axis. Each dot is a pressure that boils water at the labelled temperature; the curve climbs steeply through the cooker and boiler range and bends toward the critical point, where the ladder ends because the distinction it tracks ends.',
      svg: therm3AFig3({ aria: 'A pressure-temperature plot on a log pressure axis from 1 to 10000 kilopascals, with nine dots connected by a rising curve: the triple point at 0.01 degrees and 0.6117 kilopascals, the 1-atmosphere boil at 99.63 degrees, the pressure cooker at 120.23 degrees and 200 kilopascals, boiler rungs at 151.86, 179.91, 212.42 degrees, and the top of the dome at 311.06 degrees and 10 megapascals, ending at the critical point pill at 373.95 degrees and 22.064 megapascals.' }),
    },
    {
      kind: 'para',
      text: 'The ladder reads daily life as easily as it reads boiler gauges. A pressure cooker holds 200 kPa and therefore cooks at 120.23 °C — the 20.60 kelvin bonus that cuts cooking times roughly in half, bought with one extra atmosphere. On a mountain the air is thinner: at substantially reduced pressure the boiling point drops accordingly, which is why high-altitude recipes demand longer cooking — the water boils **cooler**, and cooler water cooks slower. And at the ladder\'s first rung, water boils at 0.01 °C under 0.6117 kPa of vacuum: pull enough pressure out of a warm cup and it will boil cold (and, with the latent heat still to pay, freeze as it boils — the vacuum-boiling demonstration that never fails a lecture hall). One map, three household phenomena, zero new physics each time.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The boiling temperature is not 100 °C everywhere',
      text: 'The reflex "water boils at 100 °C" is a property of one pressure, not of water. At 100 kPa the honest figure is 99.63 °C (the textbook 100.00 belongs to the standard atmosphere of 101.325 kPa), at 200 kPa it is 120.23 °C, and on a summit it falls well below 100. Any table problem that hands you a pressure and a temperature must be routed through the ladder **before** the state is named: the comparison T against T_sat is the whole game. Skipping the comparison is how an exam paper converts a compressed liquid into a phantom two-phase mixture — and the sign of every later number follows from that one skipped step.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why one-to-one is a law and not a habit',
      text: 'The ladder is not an empirical accident that water happens to follow; it is what a two-phase equilibrium **means**. Two phases coexist only when molecules leave the liquid at exactly the rate they return, and both rates are set by temperature (the escape energy distribution) and pressure (the return crowding). Fix one and the balance point is fixed — there is no freedom left for the second knob. That is why the flat line on the T-v diagram is flat: while both phases coexist, the state is riding one rung of the ladder, and no amount of heating can move it off that rung until the last molecule of liquid has gone. The ladder, the flat line and the dome are one structure seen from three directions.',
    },

    { kind: 'heading', text: 'Latent heat: pricing the flat line' },
    {
      kind: 'para',
      text: 'The flat line has a price, and the saturation tables publish it: **h_fg**, the latent heat of vaporisation — the enthalpy jump from saturated liquid to saturated vapour at the same pressure. At the 100 °C row the register reads h_f = 419.04, h_fg = 2256.5, h_g = 2675.5 kJ/kg, and the row closes on itself: 419.04 + 2256.5 = 2675.54 ≈ 2675.5 (the tables are internally consistent to the last decimal, a check the engine runs on every row it uses). Note what the price buys: 2256.5 kJ is roughly five times the 419.04 kJ needed to bring that kilogram of liquid from the triple-point reference up to boiling in the first place. The flat line is not a pause between courses — it is the meal.',
    },
    {
      kind: 'derivation',
      title: 'The flat line prices itself: Q = Δu + W_b = h_fg',
      statement: 'Show, from the first law of lesson 2.2, that the heat a closed system absorbs while boiling at constant pressure equals the enthalpy jump h_fg — and verify the identity numerically on the pinned 100 °C row.',
      steps: [
        { label: 'The first law for the leg', formula: 'Q = \\Delta U + W_b', explanation: 'A closed system receiving heat spends it on internal energy and on boundary work — the balance chapter 2 built.' },
        { label: 'The constant-pressure work', formula: 'W_b = P\\,(v_g - v_f)', explanation: 'At 0.1 MPa-class pressures the piston load is constant, so the boundary work collapses to pressure times the volume jump v_fg (the lesson 2.1 rectangle).' },
        { label: 'Recognise the enthalpy jump', formula: 'Q = (u_g - u_f) + P(v_g - v_f) = (u_g + Pv_g) - (u_f + Pv_f) = h_g - h_f = h_{fg}', explanation: 'Group the u and P·v terms and the balance reorganises itself into the enthalpy definition — the constant-pressure heat IS the h-jump, which is why the tables tabulate h at all.' },
        { label: 'Verify on the pinned row', formula: '\\Delta u + W_b = 2087.06 + 169.47 = 2256.53 \\approx 2256.5', explanation: 'The 100 °C row: Δu = 2506.0 − 418.94 = 2087.06 kJ/kg of escape energy; W_b = 101.42 × 1.67096 = 169.47 kJ/kg of room-making; the sum lands on h_fg within table rounding.' },
      ],
      result: '$Q = \\Delta u + W_b = h_{fg}$ at constant pressure: the flat line\'s heat splits into escape energy plus boundary work, and the split is exactly why $h$ exists as a property',
    },
    {
      kind: 'figure',
      caption: 'The journey at 0.1 MPa in three panels: leg 1 warms the liquid (Q₁ = 312.52 kJ, the piston frozen), leg 2 crosses the dome at 99.63 °C (Q₂ = 2257.5 kJ — 81.5% of the bill — while the piston lifts for W₂ = 169.30 kJ), leg 3 superheats to 200 °C (Q₃ = 200.4 kJ, W₃ = 47.8 kJ). The share bar at the bottom prices the three legs; the first-law closing line is the engine\'s census.',
      svg: therm3AFig4({ aria: 'Three piston-cylinder panels showing one kilogram of water at 0.1 megapascal: leg 1 with a full liquid cylinder and Q1 equals 312.52 kilojoules, leg 2 with a half-boiled cylinder pinned at 99.63 degrees and Q2 equals 2257.5 kilojoules at 81.5 percent of the total with boundary work 169.30 and internal energy 2088.20, leg 3 with a vapour-filled cylinder and Q3 equals 200.4 kilojoules; beneath, a share bar reading 11.3, 81.5 and 7.2 percent and the closing line Q 2770.42 minus W 217.10 equals delta U 2553.32.' }),
    },
    {
      kind: 'para',
      text: 'Walk the full journey once, slowly, because it is the chapter\'s flagship census. One kilogram of liquid water at 25 °C sits under a loaded piston holding 0.1 MPa. **Leg 1** — add heat until the liquid reaches its boiling point: Q₁ = h_f@0.1MPa − h_f@25°C = 417.44 − 104.92 = 312.52 kJ, and the boundary work is 0.004 kJ because liquids barely swell (the piston never notices). **Leg 2** — keep heating: the temperature pins at 99.63 °C and the kilogram boils; Q₂ = h_fg = 2257.5 kJ, of which 169.30 kJ leaves as boundary work (the piston lifts the atmosphere through 1.693 m³/kg) and 2088.20 kJ stays as internal energy — the 92.5 / 7.5 split the derivation predicted. **Leg 3** — superheat the vapour to 200 °C: Q₃ = 2875.3 − 2674.9 = 200.4 kJ, W₃ = 47.8 kJ. The bill: 2770.42 kJ of heat, 217.10 kJ of work out, ΔU = 2553.32 kJ banked — and the first law closes on the independent u-endpoint check to within 0.04 kJ. Leg 2 alone carries **81.5%** of the heat: the flat line is where thermodynamics actually happens.',
    },
    {
      kind: 'figure',
      caption: 'The latent heat decays across the dome: h_fg falls from 2500.9 kJ/kg at the triple point through 2381.9 at 50 °C, 2256.5 at 100 °C, 2113.7 at 150 °C and 1939.8 at 200 °C, then dives to zero at the critical point — the flat line is free exactly where the two phases merge.',
      svg: therm3AFig5({ aria: 'A plot of latent heat h fg against temperature: a curve starting at 2500.9 kilojoules per kilogram at the triple point, falling through pinned rows at 50, 100, 150 and 200 degrees Celsius, then diving to zero at 373.95 degrees where a red dot marks the critical point on the temperature axis.' }),
    },
    {
      kind: 'para',
      text: 'The decay is not gentle — it accelerates. As fractions of the triple-point price, the register reads 95.2% at 50 °C, 90.2% at 100 °C, 84.5% at 150 °C and 77.6% at 200 °C, but look at the per-50-kelvin drops: 119.0, then 125.4, then 142.8, then 173.9 kJ/kg — each step steals more than the last, because the two phases are converging and there is less and less left to hide. Extrapolate the dive and it terminates at exactly zero on the critical point: at 373.95 °C the escape price is nothing, because there is no longer an escape to price. That convergence is the subject of section 6; the practical exam point is simply that h_fg is **never a constant** — every quality calculation must pull its h_fg from the row of the state it is actually standing on.',
    },

    { kind: 'heading', text: 'Quality: the two-phase coordinate' },
    {
      kind: 'para',
      text: 'Under the dome the reading card needs one more instrument, because "somewhere between 0.001043 and 1.6720" is not a state — it is a whole continuum of states, every blend of boiling liquid and condensing vapour at the same temperature and pressure. The coordinate that names the blend is **quality**, written x: the fraction of the mass that is vapour. x = 0 is the saturated liquid line, x = 1 the saturated vapour line, and x = 0.4 means forty percent of the kilogram has boiled. Quality is not an extra property to memorise — it is the missing coordinate that the dome demands: at saturation, T and P are locked together by the ladder, so a mixture state needs exactly one independent dial, and that dial is x. The tables hand you the endpoints (v_f, v_g, h_f, h_g, u_f, u_g at each rung); quality walks you between them.',
    },
    {
      kind: 'derivation',
      title: 'The lever rule: any extensive blend from its endpoints',
      statement: 'Show that a saturated mixture of quality x has specific volume v = (1 − x)·v_f + x·v_g, and hence the working forms v = v_f + x·v_fg and h = h_f + x·h_fg.',
      steps: [
        { label: 'Split the mass', formula: 'm = m_f + m_g,\\quad x = m_g / m', explanation: 'Quality is a MASS fraction — one kilogram of mixture holds x kilograms of vapour and (1 − x) kilograms of liquid, by definition.' },
        { label: 'Add the volumes', formula: 'V = m_f v_f + m_g v_g', explanation: 'Volume is extensive: the vessel holds whatever space each phase occupies — no interaction term, the phases share the space additively.' },
        { label: 'Divide through', formula: 'v = V/m = (1-x)\\,v_f + x\\,v_g = v_f + x\\,v_{fg}', explanation: 'The blend is the mass-weighted average of the endpoints — a lever with the fulcrum at x. The same algebra runs on h, u and s, giving h = h_f + x·h_fg and so on.' },
        { label: 'Invert to read x', formula: 'x = \\frac{v - v_f}{v_g - v_f}', explanation: 'Run the lever backwards when the volume is known and the fraction is not — the operation the kettle census below performs.' },
      ],
      result: '$v = v_f + x\\,v_{fg}$ and $h = h_f + x\\,h_{fg}$: quality is the lever rule between the saturated endpoints — and $x$ itself falls out of any known $v$',
    },
    {
      kind: 'example',
      title: 'Illustration — the 200-L kettle read honestly',
      steps: [
        'Sol. Under the dome, the specific volume is the coordinate that names the blend.',
        'Split: v = V/m = 0.200/1 = 0.2 m³/kg, and the 100 °C row reads v_f = 0.001043, v_g = 1.6720 — 0.2 lies between, so saturated mixture.',
        'Take the inverted lever: x = (0.2 − 0.001043)/1.67096 = 0.119.',
        'Now the mass split: m_g = 0.119 kg of vapour, 0.881 kg of liquid — the kettle is mostly liquid by mass.',
        'Check the volume verdict: the vapour occupies 0.119 × 1.6720 = 0.1991 m³ of the 0.2 — 99.6% of the vessel.',
      ],
      answer: 'x = 0.119 — 11.9% of the mass is vapour, yet that vapour fills 99.6% of the vessel.',
    },
    {
      kind: 'para',
      text: 'Run the lever forward once more to see how fast the blend moves. At x = 0.3 on the 100 °C row: v = 0.001043 + 0.3 × 1.67096 = 0.5023 m³/kg and h = 419.04 + 0.3 × 2256.5 = 1095.99 kJ/kg. At x = 0.7: v = 1.1707 m³/kg and h = 1998.59 kJ/kg. Two features deserve a second look. First, the blend is **linear** in x — the lever is a straight edge between the endpoints, so half the quality costs half the jump, every time. Second, look where those h values sit on the ladder of costs: the x = 0.3 mixture at 1095.99 kJ/kg has already banked nearly half the enthalpy of the x = 1 vapour at 2675.5 — no, less than half — while the x = 0.7 mixture at 1998.59 has banked three quarters of it. Quality moves the energy ledger exactly as fast as it moves the volume, because both are the same lever.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'x is a mass fraction — the 99.6% trap',
      text: 'The kettle census produces two perfectly honest fractions that disagree wildly: x = 0.119 by mass, 99.6% by volume. Both are correct and neither is a typo — the vapour\'s specific volume is 1603 times the liquid\'s, so a small mass of vapour commands an enormous share of the space. Exam papers exploit this every year: a vessel described as "mostly vapour" (a volume claim) is routinely "mostly liquid" (a mass claim) at the same instant. Whenever a quality is asked for, answer in mass terms, label it x, and if a volume share is asked, compute it separately from m_g·v_g/V. Never blur the two — they differ here by a factor of eight, and the blur is a mark lost.',
    },
    {
      kind: 'para',
      text: 'Quality is the door into lesson 3.2, where the full steam-table craft waits: reading the superheated tables at their awkward pressure headers, the compressed-liquid approximations, and the interpolation drills that turn a table into a tool. What this lesson supplies is the placement discipline — no quality arithmetic until the reading card has placed the state under the dome, and no dome placement until the ladder has fixed T_sat at the state\'s pressure. One comparison, then one lever, then one multiplication: the whole two-phase machinery in three moves. The exercises drill exactly that sequence, in exactly that order, on the pinned register\'s rows.',
    },

    { kind: 'heading', text: 'The edges of the dome: the triple point and the critical point' },
    {
      kind: 'para',
      text: 'The dome has two edges, and both are exam territory precisely because both are extremes where casual habits break. At the bottom sits the **triple point**: 0.01 °C and 0.6117 kPa for water, the unique state where solid, liquid and vapour coexist in equilibrium — which is why the kelvin was defined for decades to make water\'s triple point exactly 273.16 K. On the T-v diagram every point at 0.01 °C between v_f = 0.001 and v_g = 206.1 m³/kg is a valid three-phase state, so the dome\'s floor is a line, not a point — the triple line. The span is obscene: 2.06 × 10⁵ to one between the widest liquid and vapour volumes, five decades on the log axis. The physical consequence is the vacuum-boiling demonstration: pull the pressure below 0.6117 kPa over a water surface and liquid water has no stable existence — it boils at 0.01 °C, and because the escape price is still 2500.9 kJ/kg, the boiling itself freezes what remains.',
    },
    {
      kind: 'figure',
      caption: 'The dome on the P-v plane, where the two-phase region is a belt under the dome and every isotherm crosses it on a flat at its own T_sat: the 100 °C isotherm rides its flat at 101.42 kPa, the 200 °C isotherm at 1554.9 kPa, and above the critical isotherm no flat exists at any volume. The triple line is the floor at 0.6117 kPa; the critical point closes the dome at 22.064 MPa.',
      svg: therm3AFig2({ aria: 'A P-v diagram on log axes with a green saturated liquid line, a red saturated vapour line meeting at the critical point at 22.064 megapascals, a dashed amber triple line at 0.6117 kilopascals, and two isotherms crossing the two-phase belt: 100 degrees Celsius on a flat at 101.42 kilopascals and 200 degrees Celsius on a flat at 1554.9 kilopascals, plus a dashed teal supercritical isotherm with no flat, labelled above the critical isotherm no flat exists.' }),
    },
    {
      kind: 'para',
      text: 'At the top sits the **critical point** — 373.95 °C, 22.064 MPa, v_cr = 0.003155 m³/kg for water. Three facts make it more than a curiosity. First, the volume reading: 0.003155 is only 3.1 times the 25 °C liquid volume 0.001003 — the "vapour" at the dome\'s peak is nearly liquid-dense, which is why the liquid line and vapour line can merge there at all. Second, the flat line\'s price: h_fg falls to exactly zero at the critical point (the per-50-kelvin drops 119.0 → 125.4 → 142.8 → 173.9 extrapolate to nothing), because a phase change with no distinction between phases charges nothing. Third, the limit it sets: above 22.064 MPa there is no boiling, no flat, no latent heat — heat liquid water at 25 MPa to 400 °C and it passes from liquid-like to vapour-like **continuously**, with no thermometer ever pinning. Supercritical power plants live deliberately on that far side, trading the dome\'s honest two-phase territory for higher working temperatures without a boiling crisis in the tubes.',
    },
    {
      kind: 'para',
      text: 'Water is not the only dome, and its neighbours teach by contrast. Carbon dioxide has no liquid phase at 1 atmosphere at all: its triple point sits at 0.518 MPa — 5.11 standard atmospheres — so at ambient pressure solid CO₂ sublimates straight to gas at −78.5 °C, the dry-ice smoke of every lecture theatre. Its critical point is 31.0 °C and 7.38 MPa, comfortably below water\'s. The lesson is general: every pure substance owns one dome, one ladder, one triple point and one critical point, each at its own coordinates — and the reading rules of this chapter are identical for all of them. Learn the rules on water\'s pinned register and you own every substance\'s map; the coordinates change, the discipline does not.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The dome was mapped in sealed tubes',
      text: 'Charles Cagniard de la Tour heard the meniscus disappear in 1822: rolling a sealed gun barrel with ether inside, he found a temperature at which the splashing liquid sound ceased — no surface, no boiling, both phases one. Thomas Andrews mapped the full behaviour of CO₂ in sealed tubes by 1869, coined the term *critical point* for the pinning temperature and pressure, and demonstrated the continuity of liquid and gas: above it, no experiment can say which phase you hold. The triple point\'s modern role is metrological — from 1954 the kelvin was pinned so water\'s triple point was exactly 273.16 K, until the 2019 SI redefinition rebuilt the kelvin on Boltzmann\'s constant and demoted water to a beautiful fixed point rather than a defining one.',
    },
    {
      kind: 'para',
      text: 'Read the two edges as one lesson about **where the rules live**. The two-phase machinery — quality, the lever rule, h_fg pricing — is legitimate only between the edges: below 373.95 °C, above 0.01 °C, inside the dome. At the edges the machinery dissolves on schedule: the lever loses its endpoints as v_fg → 0, the flat line loses its price as h_fg → 0, and the ladder loses its rungs as the phases merge. This is why honest engineers ask "am I inside the dome?" before "what is the quality?" — outside it the question has no answer, and inside it the answer is a multiplication away. The register\'s last rows exist to keep that boundary visible: at 10 MPa water still boils (at 311.06 °C) with 62.75 MPa of dome above it, and the numbers keep honest all the way to the top.',
    },

    { kind: 'heading', text: 'When the ideal gas lies (and the compressed-liquid shortcut)' },
    {
      kind: 'para',
      text: 'Chapter 1 built the ideal-gas law and chapter 2 leaned on it; this chapter is where the leaning must stop, and the honest way to stop is to quantify the lie. Test the model at three states of the register. At the triple point, the ideal estimate v = RT/P = 0.4615 × 273.16/0.6117 = **206.1 m³/kg** against the table\'s ≈ 206 — honest to well under a percent, because a vapour that sparse has molecules too far apart to feel each other. At the 100 °C saturated-vapour row, the same formula gives 1.6980 against the real 1.6720 — **+1.56%**, the first audible dishonesty as the dome\'s left wall approaches. At 1 MPa and 200 °C the estimate is 0.2184 against the superheated table\'s 0.2060 — **+6.0%**, a lie no exam answer can absorb. The pattern is the rule this lesson hands to lesson 3.2: the ideal gas is a low-pressure instrument, and its error grows with every decade of pressure toward the dome\'s peak.',
    },
    {
      kind: 'para',
      text: 'The liquid side has its own shortcut, and its own honest error budget. Because liquid water is nearly incompressible — a bulk modulus of about 2.2 GPa means a 2 MPa squeeze changes v by only 1952.6/2.2×10⁶ ≈ 0.089% — the **compressed-liquid approximation** reads liquid properties from the saturated row at the state\'s temperature: v ≈ v_f(T), h ≈ h_f(T). For the volume that is superb: sub-tenth-of-a-percent honest across the whole table. For enthalpy it is one notch crude, because pressure does work on the liquid\'s enthalpy directly; the **improved approximation** repairs it: h ≈ h_f(T) + v_f·(P − P_sat). At 2 MPa and 80 °C the repair is 0.0010291 × 1952.6 = 2.01 kJ/kg on top of h_f = 334.91 — 0.60% — small, but exam problems asking for two decimals demand exactly this repair.',
    },
    {
      kind: 'example',
      title: 'Illustration — the compressed-liquid shortcut, corrected',
      steps: [
        'Sol. The state is 2 MPa, 80 °C — the ladder says T_sat = 47.4 kPa\'s row territory, so 80 °C liquid at 2 MPa is compressed liquid.',
        'Crude pass: h ≈ h_f@80°C = 334.91 kJ/kg — temperature only, pressure ignored.',
        'Take the repair term: v_f·(P − P_sat) = 0.0010291 × (2000 − 47.4) = 2.01 kJ/kg.',
        'Now the corrected reading: h ≈ 334.91 + 2.01 = 336.92 kJ/kg.',
        'Check the budget: the repair is 0.60% of the crude value — and the volume shortcut never needed it (0.089%).',
      ],
      answer: 'h ≈ 336.92 kJ/kg (improved) vs 334.91 (crude) — a 0.60% repair, honest to two decimals.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Tables beat models inside the dome\'s shadow',
      text: 'The strategy this lesson leaves you with is an error budget, not a dogma. The ideal gas wins wherever pressure is low enough — near-vacuum vapour to a whisker — and loses 6% of its honesty by 1 MPa. The compressed-liquid shortcut wins on volume (0.089%) and needs a 0.60% repair on enthalpy. The saturation rows are exact within their own rounding — h_f + h_fg closes h_g to the last printed decimal. So the honest order of operations is: place the state (the reading card), take the saturation row if one exists, repair the shortcut if the state is compressed liquid, and reach for the ideal-gas model only when the pressure is far enough below the dome for the lie to be affordable. Every exam mark lost in this chapter is one of those four steps skipped.',
    },
    {
      kind: 'para',
      text: 'The dome is now yours to read honestly: five states on a two-line map, a ladder that prices every boiling temperature from every pressure, a flat line whose energy bill splits 92.5 to the escaping molecules and 7.5 to the atmosphere, a lever that walks any blend between the endpoints, and two edges — the triple line and the critical point — where the machinery winds down on schedule. Lesson 3.2 puts numbers under your fingers: the full steam-table craft, interpolation on the superheated headers, and the quality problems that GATE and the FE set by the dozen. Bring the reading card; it does the thinking, and the tables only do the arithmetic.',
    },

    {
      kind: 'quiz',
      title: 'Self-check',
      items: [
        {
          q: 'A pot of water boils on a lit burner at 100 kPa. What does the thermometer read while the last gram is boiling?',
          options: [
            'it climbs with the volume — temperature and volume rise together',
            'it falls — the escaping molecules carry the thermal energy away',
            'it reads 25 °C — the pot is emptying faster than it heats',
            'it stays pinned at 99.63 °C — the heat is paying the escape price, not the thermometer',
            'it oscillates between liquid and vapour readings at the meniscus',
          ],
          answer: 3,
          explain: 'While both phases coexist the state rides one ladder rung: T_sat is fixed at 99.63 °C for 100 kPa, and every joule goes into h_fg — escape energy plus boundary work. Option 0 describes superheating, which begins only after the last liquid is gone; option 1 invents a falling thermometer the census disproves; option 2 confuses the pot\'s shrinking mass with its pinned state; option 4 describes no equilibrium any table knows.',
        },
        {
          q: 'Water at 200 kPa boils at about',
          options: [
            '120.23 °C — one extra atmosphere buys 20.60 K over the open pot',
            '99.63 °C — boiling temperature is a property of water, not of pressure',
            '179.91 °C — the natural boiling point of water under load',
            '151.86 °C — the temperature any pressure above ambient delivers',
            '100.00 °C — the textbook number holds at every pressure',
          ],
          answer: 0,
          explain: 'The ladder is one-to-one: 200 kPa owns exactly 120.23 °C. Option 1 commits the classic altitude error — 99.63 °C belongs to 100 kPa; option 2 reads the 1 MPa row (179.91); option 3 reads the 500 kPa row (151.86); option 4 forgets that 100.00 °C is the standard-atmosphere value at 101.325 kPa, not a constant of nature.',
        },
        {
          q: 'A rigid vessel holds 1 kg of water at 100 °C in 0.2 m³. The quality is nearest',
          options: [
            '0.30 — three-tenths of the mass has boiled',
            '0.50 — the vessel is half liquid and half vapour by mass',
            '0.08 — divide the specific volume by v_g and round',
            '0.20 — quality equals the specific volume in these units',
            '0.12 — the lever rule: (0.2 − 0.001043)/1.67096',
          ],
          answer: 4,
          explain: 'x = (v − v_f)/(v_g − v_f) = (0.2 − 0.001043)/(1.6720 − 0.001043) = 0.119 ≈ 0.12. Option 0 has no lever behind it; option 1 assumes a symmetry the span does not have — the endpoints are wildly asymmetric in volume; option 2 forgets to subtract v_f before dividing; option 3 confuses the coordinate v with the mass fraction x, which are different quantities by design.',
        },
        {
          q: 'The latent heat of vaporisation h_fg at the CRITICAL point of water is',
          options: [
            '2500.9 kJ/kg — the triple-point value carries to the top of the dome',
            'zero — the phases merge, and the escape price vanishes with them',
            '2256.5 kJ/kg — the flat line survives at every pressure',
            'infinite — the dome has no measurable top',
            '2087.0 kJ/kg — the internal-energy share, unchanged',
          ],
          answer: 1,
          explain: 'The dome closes: at 373.95 °C and 22.064 MPa, v_f = v_g = 0.003155 m³/kg — no volume jump, no escape to price, and the accelerating per-50-K drops (119.0 → 125.4 → 142.8 → 173.9) extrapolate to exactly zero. Option 0 reads the wrong row; option 2 denies the decay the register plots; option 3 invents a divergence the curve never shows; option 4 quotes the 100 °C Δu share, which has no critical-point meaning.',
        },
        {
          q: 'For steam at 1 MPa and 200 °C, the ideal-gas estimate v = RT/P delivers',
          options: [
            'the table value to four decimals — steam is an ideal gas above 100 °C',
            'a value 6% too LOW — real molecules pack tighter than the model admits',
            'a value within 0.1% — the triple-point honesty carries everywhere',
            'a value 6% high only because R was mispinned — recompute with 8.314',
            '0.2184 m³/kg against the real 0.2060 — 6.0% high: take the table',
          ],
          answer: 4,
          explain: 'v_ideal = 0.4615 × 473.15/1000 = 0.2184 against the superheated row\'s 0.2060 — the model overprices the volume by 6.0% near the dome. Option 0 mistakes low-pressure honesty for a law; option 1 inverts the sign of the lie (the ideal gas OVERestimates v); option 2 overextends the triple-point result, which holds only because the pressure there is a vacuum; option 3 blames the constant — R = 0.4615 is exactly right, the model is what fails.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'The Saturation Dome Read Honestly — exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Exam-style: water sits at 500 kPa and 100 °C. Name the state (its region on the map) and justify with the ladder; state which specific volume you would use if a value were needed.',
              solution: [
                'Sol. Route through the ladder before naming anything.',
                'Take T_sat at 500 kPa from the pinned ladder: 151.86 °C.',
                'Compare: 100 < 151.86 — the water sits 51.86 K below its own boiling point.',
                'So the state is compressed (subcooled) liquid; for a volume you would take v ≈ v_f at 100 °C = 0.001043 m³/kg.',
                'Hence the reading card did its whole job: one comparison, one region, one table.',
              ],
              answer: 'Compressed (subcooled) liquid — 100 °C < T_sat = 151.86 °C at 500 kPa; v ≈ v_f(100 °C) = 0.001043 m³/kg.',
            },
            {
              q: 'Three states share the pressure 1 MPa: T = 179.91 °C, T = 200 °C and T = 120 °C. Name each region.',
              solution: [
                'Sol. The ladder pins the reference: T_sat at 1 MPa is 179.91 °C.',
                'First state: T = T_sat exactly — saturated, on the dome; which line it touches depends on the volume.',
                'Second state: 200 > 179.91 — superheated vapour, 20.09 K above its own boil.',
                'Third state: 120 < 179.91 — compressed liquid, 59.91 K below its own boil.',
                'Hence one pressure, three regions, three different tables — the comparison decides.',
              ],
              answer: '179.91 °C: saturated (on the dome); 200 °C: superheated vapour; 120 °C: compressed liquid.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Exam-style: a rigid vessel of 0.2 m³ holds 1 kg of water at 100 °C. Find the quality and name the state.',
              solution: [
                'Sol. Under the dome, the specific volume is the coordinate that names the blend.',
                'Take the specific volume: v = V/m = 0.200/1 = 0.2 m³/kg.',
                'Compare with the 100 °C row: v_f = 0.001043 and v_g = 1.6720 — 0.2 lies between, so saturated mixture.',
                'Now the inverted lever: x = (0.2 − 0.001043)/(1.6720 − 0.001043) = 0.119.',
                'Hence x = 0.119 — and remember the volume verdict is another story: the vapour fills 99.6% of the vessel.',
              ],
              answer: 'x = 0.119 (11.9% vapour by mass) — saturated mixture at 100 °C.',
              figures: [
                {
                  caption: 'The kettle located honestly: the 0.2 m³/kg state sits on the 99.63 °C flat a fifth of the way along a volume axis whose full span reaches 1.6720 off-scale; the span bar converts it to x = 0.119 of the distance, and the mass bar shows 11.9% vapour against 88.1% liquid.',
                  svg: therm3ASolKettle({ aria: 'A zoomed T-v strip at 100 degrees Celsius with the flat drawn at 99.63 degrees, the kettle state marked at 0.2 cubic metres per kilogram, v f at 0.001043 and an arrow running to v g = 1.6720 off scale; beneath, a span bar showing x = 0.119 of the distance from v f to v g, and a mass bar showing 11.9 percent vapour against 88.1 percent liquid.' }),
                },
              ],
            },
            {
              q: 'Exam-style: a mixture at 100 °C has quality x = 0.3. Compute its specific volume and specific enthalpy.',
              solution: [
                'Sol. Quality weights the endpoints — run both levers.',
                'Take the volume lever: v = v_f + x·v_fg = 0.001043 + 0.3 × 1.67096 = 0.5023 m³/kg.',
                'Take the enthalpy lever: h = h_f + x·h_fg = 419.04 + 0.3 × 2256.5 = 1095.99 kJ/kg.',
                'Check the blend: 30% of the mass carries 676.95 of the 2256.5 kJ/kg escape price — the lever is linear.',
                'Hence the mixture prices at v = 0.5023 m³/kg and h = 1095.99 kJ/kg.',
              ],
              answer: 'v = 0.5023 m³/kg; h = 1095.99 kJ/kg.',
            },
            {
              q: 'Exam-style: the pressure cooker holds 200 kPa against the open pot\'s 100 kPa. Compute the cooking-temperature bonus and say what it buys.',
              solution: [
                'Sol. The ladder is a dictionary — read both rungs and subtract.',
                'At 100 kPa the pot boils at 99.63 °C.',
                'At 200 kPa the cooker boils at 120.23 °C.',
                'Now the bonus: 120.23 − 99.63 = 20.60 K.',
                'Hence one extra atmosphere buys 20.60 kelvin of cooking temperature — hotter water, faster chemistry, the same pinned flat line.',
              ],
              answer: '+20.60 K (99.63 → 120.23 °C) — the pressure-cooker bonus at 200 kPa.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Exam-style: the boiling leg at 0.1 MPa costs Q = h_fg = 2257.5 kJ/kg. Split it into boundary work and internal-energy gain, and give both shares.',
              solution: [
                'Sol. The flat line has a two-part bill — pay it honestly.',
                'Take the boundary work: W_b = P·v_fg = 100 × 1.69296 = 169.30 kJ/kg.',
                'Take the escape energy: Δu = Q − W_b = 2257.5 − 169.30 = 2088.20 kJ/kg.',
                'Check the shares: 169.30/2257.5 = 7.5%, so the internal energy carries 92.5%.',
                'Hence the split closes: 2088.20 + 169.30 = 2257.50 — the table\'s h_fg to the decimal.',
              ],
              answer: 'W_b = 169.30 kJ/kg (7.5%); Δu = 2088.20 kJ/kg (92.5%); the sum is h_fg = 2257.5.',
              figures: [
                {
                  caption: 'The boil-leg bill drawn to scale: the 2257.5 kJ/kg total splits into the 2088.20 escape price (92.5% of the bar) and the 169.30 boundary work (7.5%) — the arithmetic 2088.20 + 169.30 = 2257.50 is the table\'s own h_fg.',
                  svg: therm3ASolBoil({ aria: 'A horizontal bill bar totalling Q2 equals h fg equals 2257.5 kilojoules per kilogram, split into a large teal segment labelled delta u equals 2088.20 at 92.5 percent and a small amber segment labelled W b equals 169.30 at 7.5 percent, with the closing arithmetic line beneath.' }),
                },
              ],
            },
            {
              q: 'Exam-style: the compressed-liquid shortcut at 2 MPa, 80 °C. Price h crude, then corrected, and size the repair.',
              solution: [
                'Sol. Liquids are nearly incompressible — quantify "nearly" before trusting it.',
                'Crude: h ≈ h_f at 80 °C = 334.91 kJ/kg — temperature only, pressure ignored.',
                'Correct: h ≈ h_f + v_f·(P − P_sat) = 334.91 + 0.0010291 × (2000 − 47.4) = 334.91 + 2.01.',
                'Now the corrected reading: h ≈ 336.92 kJ/kg.',
                'Hence the repair is 2.01 kJ/kg — 0.60% of the crude value; honest enough to estimate with, never to ship.',
              ],
              answer: 'crude 334.91; corrected h ≈ 336.92 kJ/kg — the pressure term is 2.01 kJ/kg, a 0.60% repair.',
            },
            {
              q: 'Close the 50 °C row: verify h_f + h_fg against h_g, and compute v_fg.',
              solution: [
                'Sol. The rows close on themselves — check before you price.',
                'Take the enthalpy ledger: 209.34 + 2381.9 = 2591.24, against the printed h_g = 2591.3.',
                'Now the volume ledger: v_fg = v_g − v_f = 12.03 − 0.0010121 = 12.0290 m³/kg.',
                'The 0.06 kJ/kg gap is table rounding, not physics — four-significant-figure columns round independently.',
                'Hence the habit: every row you lean on, close it once.',
              ],
              answer: '209.34 + 2381.9 = 2591.24 ≈ 2591.3 = h_g (0.06 rounding); v_fg = 12.0290 m³/kg.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Exam-style: express h_fg at 200 °C as a fraction of its triple-point value, and show that the decay steepens.',
              solution: [
                'Sol. Decay is a pattern — read it as fractions and as steps.',
                'Take the fraction: 1939.8/2500.9 = 77.6% of the triple-point price remains at 200 °C.',
                'Now the steps per 50 K: 119.0, then 125.4, then 142.8, then 173.9 kJ/kg — each drop larger than the last.',
                'So the decay accelerates: the phases converge, and the remaining escape price shrinks faster at every step.',
                'Hence no constant h_fg — every saturation row carries its own price.',
              ],
              answer: '77.6% remains at 200 °C; the per-50-K drops 119.0 → 125.4 → 142.8 → 173.9 kJ/kg steepen monotonically.',
            },
            {
              q: 'Exam-style: test the ideal-gas model at 1 MPa, 200 °C, where the table reads v = 0.2060 m³/kg. Compute the ideal estimate and the error.',
              solution: [
                'Sol. Test the model against the table before using it.',
                'Ideal estimate: v = RT/P = 0.4615 × 473.15/1000 = 0.2184 m³/kg.',
                'Real table: v = 0.2060 m³/kg at the same state.',
                'Now the error: (0.2184 − 0.2060)/0.2060 = +6.0% — the model overprices the volume.',
                'Hence the rule: at ten atmospheres near the dome, the ideal gas lies at the six-percent level — take the table.',
              ],
              answer: 'v_ideal = 0.2184 vs real 0.2060 m³/kg — +6.0% high; use the superheated table.',
              figures: [
                {
                  caption: 'The honesty gauge: bar length proportional to the ideal-gas error — +1.56% for saturated vapour at 100 °C (real 1.6720 vs ideal 1.6980) and +6.0% at 1 MPa and 200 °C (real 0.2060 vs ideal 0.2184), with the 10% reference line showing where the lie stops being affordable.',
                  svg: therm3ASolHonesty({ aria: 'Two horizontal error bars on a proportional scale: a short teal bar for saturated vapour at 100 degrees labelled real 1.6720 versus ideal 1.6980 plus 1.56 percent, and a longer amber bar for 1 megapascal and 200 degrees labelled real 0.2060 versus ideal 0.2184 plus 6.0 percent, with a dashed 10 percent reference line and the rule that ideal-gas honesty dies as pressure climbs.' }),
                },
              ],
            },
            {
              q: 'Read the dome\'s width at three temperatures — the triple point, 100 °C and the critical point — and compute the shrink factors.',
              solution: [
                'Sol. Width is the v_fg span — read it at three temperatures and divide.',
                'Triple point: v_g/v_f ≈ 206.1/0.001 = 2.06 × 10⁵ — five decades of span.',
                'At 100 °C: 1.6720/0.001043 = 1603 — the span has collapsed by a factor of 128.',
                'At the critical point: v_fg = 0 by definition — v_f and v_g merge at 0.003155 m³/kg.',
                'Hence the dome is a wedge: widest under vacuum, closed at 373.95 °C.',
              ],
              answer: 'span 2.06×10⁵ at the triple point, 1603× at 100 °C (128× narrower), 0 at the critical point.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Exam-style: price the full 0.1 MPa journey (25 °C liquid → boiled at 99.63 °C → superheated to 200 °C) — total Q, total W, ΔU, and the leg shares.',
              solution: [
                'Sol. Price the three legs, then let the shares tell the story.',
                'Legs: Q₁ = 417.44 − 104.92 = 312.52; Q₂ = h_fg = 2257.5; Q₃ = 2875.3 − 2674.9 = 200.4 kJ/kg.',
                'Total heat: 312.52 + 2257.5 + 200.4 = 2770.42 kJ/kg.',
                'Work: W₁ ≈ 0.004, W₂ = 169.30, W₃ = 47.8 → 217.10 kJ/kg; ΔU = 2770.42 − 217.10 = 2553.32 kJ/kg.',
                'Hence the shares 11.3 / 81.5 / 7.2 — the flat boil eats 81.5% of everything the burner pays.',
              ],
              answer: 'Q = 2770.42 kJ/kg; W = 217.10; ΔU = 2553.32; shares 11.3/81.5/7.2 — leg 2 is 81.5%.',
              figures: [
                {
                  caption: 'The journey\'s heat bill and work bill to scale: the heat bar splits 312.52 (11.3%), 2257.5 (81.5%) and 200.4 (7.2%); the work bar splits 169.30 (78%) and 47.8 (22%) with leg 1 invisible — and the first law closes at 2770.42 − 217.10 = 2553.32.',
                  svg: therm3ASolShares({ aria: 'A heat-share bar totalling 2770.42 kilojoules per kilogram split into Q1 = 312.52 at 11.3 percent, Q2 = 2257.5 at 81.5 percent labelled the flat boil, and Q3 = 200.4 at 7.2 percent; beneath, a work bar of 217.10 split into W2 at 78 percent and W3 at 22 percent, with the closing line Q 2770.42 minus W 217.10 equals delta U 2553.32.' }),
                },
              ],
            },
            {
              q: 'The kettle\'s two verdicts: from x = 0.119 at 100 °C, compute the mass of vapour, the volume share of the vapour, and explain why they disagree.',
              solution: [
                'Sol. One state, two honest fractions — keep them separate.',
                'Mass: x = 0.119 → m_vapour = 0.119 kg and m_liquid = 0.881 kg.',
                'Volume: the vapour occupies 0.119 × 1.6720 = 0.1991 of the 0.2 m³ — 99.6% of the vessel.',
                'The liquid\'s 0.881 kg spreads over 0.0009 m³ — 0.46% of the vessel.',
                'Hence the trap: quality is a MASS fraction; the 1603-to-one volume ratio turns 11.9% of the mass into 99.6% of the space.',
              ],
              answer: 'x = 0.119 by mass, but the vapour fills 99.6% of the volume — quality is a mass fraction, always.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Exam-style: prove that the boiling leg\'s heat is Q = Δh at constant pressure, and verify the identity on the 0.1 MPa row.',
              solution: [
                'Sol. Algebra first, then the register.',
                'First law (lesson 2.2, closed system): Q = ΔU + W_b.',
                'Constant pressure: W_b = P(v_g − v_f), so Q = (u_g − u_f) + P(v_g − v_f) = (u_g + P·v_g) − (u_f + P·v_f).',
                'Recognise the grouping: it is h_g − h_f = h_fg — the balance is an identity, not an accident.',
                'Numbers at 0.1 MPa: Δu = 2088.20, W_b = 169.30, sum = 2257.50 = the table\'s h_fg to the decimal — which is why the tables tabulate h_fg at all.',
              ],
              answer: 'Q = Δu + W_b = h_g − h_f = h_fg at constant P; verified 2088.20 + 169.30 = 2257.50.',
            },
            {
              q: 'Grade the ideal-gas model at the dome\'s two ends: compute v = RT/P at the triple point and compare with the table\'s ≈ 206 m³/kg; then state the pressure rule the three checks establish.',
              solution: [
                'Sol. Grade the model at the dome\'s two ends and let the gradient speak.',
                'Triple point: v = RT/P = 0.4615 × 273.16/0.6117 = 206.1 m³/kg — the table reads ≈ 206; error well under 1%.',
                'At 100 °C saturation: ideal 1.6980 vs real 1.6720 — +1.56%.',
                'At 1 MPa, 200 °C: ideal 0.2184 vs real 0.2060 — +6.0%.',
                'Hence the rule: honesty is a pressure story — near-vacuum vapour is ideal to a whisker, every decade of pressure buys a bigger lie, and the tables are the honest instrument inside and near the dome.',
              ],
              answer: 'v_ideal = 206.1 m³/kg at the triple point (honest, <1%); the error grows with pressure (+1.56% → +6.0%) — tables win near the dome.',
            },
          ],
        },
      ],
    },

    /* GROW-MARKER — blocks are grown section by section above this line */
  ],
}
