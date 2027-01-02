import type { Lesson, Block } from '../../../src/data/library/types'

/**
 * SEAT F — lesson 7.6 "Current Gains in a Transistor" (id
 * mod-current-gains-in-a-transistor, export lessonMod7F). EXAM-GAP LANE RUN 67
 * whole-chapter swarm, modern-physics ch.7 'Semiconductor Devices', part file
 * for the orchestrator to assemble into ch-07.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch07-wip/GROUND.md
 * (the census of pin_check_mod7.py, 139/139 GREEN pre-prose, section S6) and
 * recomputed by docs/research/mod-ch07-wip/v-mod7F.ts (77/77 GREEN) — the
 * engine wins over prose. The SEAT F register: the current ledger
 * I_E = I_B + I_C with the worked values I_E = 5.0 mA, I_B = 0.05 mA →
 * I_C = 4.95 mA, α = I_C/I_E = 0.99, β = I_C/I_B = 99, and the identity
 * β = α/(1−α) (α = β/(β+1)); the base-fraction ladder I_B = 2% of I_E → β = 49,
 * 1% → 99, 0.5% → 199 (β + 1 = I_E/I_B: 50, 100, 200 — halving the branch
 * doubles β + 1 exactly); the load line for V_CC = 10 V, R_C = 1 kΩ:
 * I_C(sat) = 10 mA at V_CE = 0, V_CE(off) = 10 V at I_C = 0, slope −1/R_C =
 * −1 mA per V; the Q-point ledger I_B = 40 µA, β = 100 → I_C = 4 mA,
 * V_CE = 6.0 V, active region (R_C drop 4 V, dissipation 24 mW, 0.6 across,
 * 0.4 up); the family register at β = 100: I_B = 10/20/30/40 µA gives
 * I_C = 1/2/3/4 mA. Cross-referenced from 7.5: CE input ~1 kΩ, output ~50 kΩ;
 * CC input ~750 kΩ, output ~50 Ω; CB gain α < 1; the α-ledger 0.98→49,
 * 0.99→99, 0.975→39 and β-ledger 100→0.990099, 200→0.995025.
 *
 * Quiz key [0,3,2,1,1] (probed FREE against the live shipped library).
 * Prerequisites: mod-three-configurations-of-a-transistor (WRITTEN).
 * Sources: openstax-up3-semiconductors, jee-main-2026-syllabus,
 * neet-2026-syllabus, codata-2018.
 * STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise below is OUR
 * OWN engine-checked arithmetic on OUR OWN values; the standard transistor
 * register is cited and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat F palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the COMMON_SPEC vivid table)          */
/* ------------------------------------------------------------------ */
const m7Fpal = {
  ink: '#1c1917', // primary text — warm ink
  mid: '#65a30d', // bright lime — formulas, values, second-level labels
  green: '#16a34a', // structure strokes — boxes, axes, node circles
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  teal: '#0d9488', // vivid teal — captions, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — key values, arrows, highlighted bars
  red: '#dc2626', // the tiny base sliver, warnings
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const m7Ffont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m7Fr = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* m7F SVG helpers (plain text only — no $, no TeX, minus is U+2212,   */
/* no caret ^, no hyphen-minus inside <text> content)                  */
/* ------------------------------------------------------------------ */
const m7Fsvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m7Ftxt = (
  x: number, y: number, s: string,
  size = 12.5, color = m7Fpal.ink, anchor = 'middle', weight = '600', halo = true,
): string =>
  halo
    ? `<text stroke="${m7Fpal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m7Fr(x)}" y="${m7Fr(y)}" font-family="${m7Ffont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
    : `<text x="${m7Fr(x)}" y="${m7Fr(y)}" font-family="${m7Ffont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m7Fline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m7Fpal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m7Fr(x1)}" y1="${m7Fr(y1)}" x2="${m7Fr(x2)}" y2="${m7Fr(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m7Fdot = (x: number, y: number, color = m7Fpal.ink, r = 3.5): string =>
  `<circle cx="${m7Fr(x)}" cy="${m7Fr(y)}" r="${r}" fill="${color}"/>`

const m7Fcircle = (
  cx: number, cy: number, r: number, stroke: string, sw = 2, fill = 'none', dash = '',
): string =>
  `<circle cx="${m7Fr(cx)}" cy="${m7Fr(cy)}" r="${m7Fr(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m7Frect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rx = 0): string =>
  `<rect x="${m7Fr(x)}" y="${m7Fr(y)}" width="${m7Fr(w)}" height="${m7Fr(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${rx ? ` rx="${rx}"` : ''}/>`

const m7Fpoly = (pts: string[], color: string, w = 2.2, dash = ''): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m7Farrow = (x1: number, y1: number, x2: number, y2: number, color = m7Fpal.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return m7Fline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m7Fr(x2)},${m7Fr(y2)} ${m7Fr(bx + px * 4.5)},${m7Fr(by + py * 4.5)} ${m7Fr(bx - px * 4.5)},${m7Fr(by - py * 4.5)}" fill="${color}"/>`
}

/* ------------------------------------------------------------------ */
/* m7F figure builders (body figures F1..F4, solution figures)         */
/* ------------------------------------------------------------------ */

/* F1 — the river-split ledger, drawn to scale at 100 px per mA */
const m7FFig1 = (): string =>
  m7Fsvg(680, 300, 'One river in, two branches out: the emitter current 5.0 mA splits into the collector current 4.95 mA and the base current 0.05 mA, drawn at 100 px per mA', [
    m7Ftxt(340, 28, 'One river in, two branches out: the 99:1 split', 15, m7Fpal.greenInk, 'middle', '700'),
    m7Frect(60, 58, 500, 30, m7Fpal.panel, m7Fpal.amber, 2, 5),
    m7Ftxt(310, 78, 'I_E = 5.0 mA in', 13, m7Fpal.ink, 'middle', '700'),
    m7Fline(560, 73, 600, 73, m7Fpal.amber, 2.2),
    m7Fline(600, 73, 600, 130, m7Fpal.amber, 2.2),
    m7Farrow(600, 130, 560, 160, m7Fpal.amber, 2.2),
    m7Farrow(600, 73, 620, 130, m7Fpal.amber, 2.2),
    m7Frect(60, 160, 495, 30, m7Fpal.panel2, m7Fpal.green, 2, 5),
    m7Ftxt(307, 180, 'I_C = 4.95 mA on to the collector', 13, m7Fpal.greenInk, 'middle', '700'),
    m7Frect(60, 214, 5, 22, m7Fpal.red, m7Fpal.red, 1.2, 2),
    m7Farrow(200, 225, 74, 225, m7Fpal.red, 2),
    m7Ftxt(210, 230, 'I_B = 0.05 mA back to the base (the 5 px sliver)', 12, m7Fpal.red, 'start', '700'),
    m7Ftxt(340, 262, 'the ledger: I_E = I_B + I_C, so 5.0 = 0.05 + 4.95 (mA)', 13, m7Fpal.tealInk, 'middle', '700'),
    m7Ftxt(340, 286, 'drawn at 100 px per mA: collector bar 495 px, base sliver 5 px', 11.5, m7Fpal.tealInk, 'middle', '600'),
  ])

/* F2 — the base-fraction ladder: halve the branch, double beta+1 */
const m7FFig2 = (): string => {
  const bar = (cx: number, beta: number, fill: string, stroke: string, aLab: string, fLab: string): string => {
    const h = m7Fr(beta * 1.1)
    return m7Frect(cx - 55, 260 - h, 110, h, fill, stroke, 2, 6) +
      m7Ftxt(cx, 260 - h - 10, `β = ${beta}`, 13.5, m7Fpal.greenInk, 'middle', '700') +
      m7Ftxt(cx, 260 - h / 2, aLab, 12, m7Fpal.ink, 'middle', '600') +
      m7Ftxt(cx, 278, fLab, 12, m7Fpal.ink, 'middle', '700')
  }
  return m7Fsvg(680, 300, 'The base-fraction ladder: a base current of 2 percent of the emitter current gives beta 49, 1 percent gives beta 99, 0.5 percent gives beta 199', [
    m7Ftxt(280, 26, 'Halve the base branch and β + 1 doubles: 50 → 100 → 200', 15, m7Fpal.greenInk, 'middle', '700'),
    m7Fline(40, 260, 640, 260, m7Fpal.ink, 2.2),
    bar(140, 49, m7Fpal.panel, m7Fpal.amber, 'α = 0.98', 'I_B = 2% of I_E'),
    bar(340, 99, m7Fpal.panel2, m7Fpal.orange, 'α = 0.99', 'I_B = 1% of I_E'),
    bar(540, 199, m7Fpal.sep, m7Fpal.red, 'α = 0.995', 'I_B = 0.5% of I_E'),
    m7Ftxt(340, 294, 'bar heights drawn at 1.1 px per unit of β — the ladder climbs as the branch shrinks', 11.5, m7Fpal.tealInk, 'middle', '600'),
  ])
}

/* F3 — the CE output characteristics family at fixed I_B */
const m7FFig3 = (): string => {
  const X0 = 80, XS = 52 // V_CE axis: 52 px per volt, 0..10 V
  const Y0 = 290, YS = 48 // I_C axis: 48 px per mA, 0..5 mA
  const curve = (level: number, color: string, ib: string): string => {
    const kneeX = X0 + XS * 0.6
    const kneeY = Y0 - YS * level * 0.95
    const flatY = Y0 - YS * level
    return m7Fpoly([`${X0},${Y0}`, `${m7Fr(kneeX)},${m7Fr(kneeY)}`, `${X0 + XS * 10},${m7Fr(flatY)}`], color, 2.4) +
      m7Ftxt(X0 + XS * 10 + 8, flatY + 4, ib, 11.5, color, 'start', '700')
  }
  const xt = (v: number): string => m7Ftxt(X0 + XS * v, 308, `${v}`, 11.5, m7Fpal.ink, 'middle', '600') +
    m7Fline(X0 + XS * v, 290, X0 + XS * v, 295, m7Fpal.ink, 1.2)
  const yt = (v: number): string => m7Ftxt(X0 - 10, Y0 - YS * v + 4, `${v}`, 11.5, m7Fpal.ink, 'end', '600') +
    m7Fline(X0 - 5, Y0 - YS * v, X0, Y0 - YS * v, m7Fpal.ink, 1.2)
  const qx = X0 + XS * 6, qy = Y0 - YS * 4
  return m7Fsvg(720, 340, 'The CE output characteristics: collector current against collector emitter voltage for fixed base currents of 10, 20, 30 and 40 microamp, with the saturation knee, the flat active region and the Q point at 6.0 V and 4.0 mA', [
    m7Ftxt(360, 26, 'The output family: each I_B step buys one flat I_C shelf', 15, m7Fpal.greenInk, 'middle', '700'),
    m7Frect(X0, Y0 - YS * 5, XS * 10, YS * 5, m7Fpal.paper, m7Fpal.grid, 1.2),
    curve(1, m7Fpal.teal, 'I_B = 10 µA'),
    curve(2, m7Fpal.green, 'I_B = 20 µA'),
    curve(3, m7Fpal.mid, 'I_B = 30 µA'),
    curve(4, m7Fpal.orange, 'I_B = 40 µA'),
    m7Farrow(X0, Y0, X0, 44, m7Fpal.ink, 2.2),
    m7Farrow(X0, Y0, X0 + XS * 10 + 14, Y0, m7Fpal.ink, 2.2),
    yt(1), yt(2), yt(3), yt(4), yt(5),
    xt(2), xt(4), xt(6), xt(8), xt(10),
    m7Ftxt(X0 + 14, 58, 'I_C (mA)', 12, m7Fpal.ink, 'start', '700'),
    m7Ftxt(X0 + XS * 10 + 10, 326, 'V_CE (V)', 12, m7Fpal.ink, 'end', '700'),
    m7Ftxt(170, 76, 'saturation: the crowded knee', 11.5, m7Fpal.red, 'start', '700'),
    m7Ftxt(430, 168, 'active region: nearly flat shelves', 11.5, m7Fpal.tealInk, 'start', '700'),
    m7Ftxt(270, 281, 'cutoff: I_B = 0 hugs the axis', 11.5, m7Fpal.tealInk, 'end', '700'),
    m7Fline(qx, qy, qx, Y0, m7Fpal.amber, 1.6, '4 4'),
    m7Fline(qx, qy, X0, qy, m7Fpal.amber, 1.6, '4 4'),
    m7Fcircle(qx, qy, 8, m7Fpal.orange, 2.4, m7Fpal.panel),
    m7Fdot(qx, qy, m7Fpal.orange, 3.5),
    m7Ftxt(qx + 6, qy - 12, 'Q: I_B = 40 µA → I_C = 4.0 mA', 12, m7Fpal.orange, 'start', '700'),
    m7Ftxt(qx + 6, Y0 - 8, '6.0 V', 11.5, m7Fpal.amber, 'start', '700'),
    m7Ftxt(X0 + 8, qy - 8, '4.0 mA', 11.5, m7Fpal.amber, 'start', '700'),
  ])
}

/* F4 — the load line and the Q-point for V_CC = 10 V, R_C = 1 kOhm */
const m7FFig4 = (): string => {
  const X0 = 80, XS = 52 // V_CE: 0..10 V
  const Y0 = 290, YS = 22 // I_C: 0..10 mA
  const qx = X0 + XS * 6, qy = Y0 - YS * 4
  const xt = (v: number): string => m7Ftxt(X0 + XS * v, 308, `${v}`, 11.5, m7Fpal.ink, 'middle', '600') +
    m7Fline(X0 + XS * v, 290, X0 + XS * v, 295, m7Fpal.ink, 1.2)
  const yt = (v: number): string => m7Ftxt(X0 - 10, Y0 - YS * v + 4, `${v}`, 11.5, m7Fpal.ink, 'end', '600') +
    m7Fline(X0 - 5, Y0 - YS * v, X0, Y0 - YS * v, m7Fpal.ink, 1.2)
  return m7Fsvg(680, 340, 'The load line for a 10 V supply and a 1 kOhm collector resistor: it joins I_C(sat) = 10 mA on the current axis to V_CE(off) = 10 V on the voltage axis, and crosses the I_B = 40 µA curve at the Q point, 6.0 V and 4.0 mA', [
    m7Ftxt(340, 26, 'The load line: every allowed pair, and the Q point where the circuit rests', 15, m7Fpal.greenInk, 'middle', '700'),
    m7Frect(X0, Y0 - YS * 10, XS * 10, YS * 10, m7Fpal.paper, m7Fpal.grid, 1.2),
    m7Fline(qx, qy, qx, Y0, m7Fpal.amber, 1.6, '4 4'),
    m7Fline(qx, qy, X0, qy, m7Fpal.amber, 1.6, '4 4'),
    m7Fpoly([`${X0},${Y0}`, `${m7Fr(X0 + XS * 1.0)},${m7Fr(Y0 - YS * 3.8)}`, `${X0 + XS * 10},${m7Fr(Y0 - YS * 4)}`], m7Fpal.grid, 2.2),
    m7Fline(X0, Y0 - YS * 10, X0 + XS * 10, Y0, m7Fpal.orange, 2.8),
    m7Fcircle(qx, qy, 9, m7Fpal.red, 2.4, m7Fpal.panel),
    m7Fdot(qx, qy, m7Fpal.red, 3.5),
    m7Ftxt(qx + 12, qy - 6, 'Q: 6.0 V, 4.0 mA', 12.5, m7Fpal.red, 'start', '700'),
    m7Ftxt(X0 + 64, Y0 - YS * 10 - 4, 'I_C(sat) = 10 mA at V_CE = 0', 12, m7Fpal.greenInk, 'start', '700'),
    m7Ftxt(270, 286, 'V_CE(off) = 10 V at I_C = 0', 12, m7Fpal.greenInk, 'end', '700'),
    m7Ftxt(qx + 8, Y0 - 8, '6.0 V', 11.5, m7Fpal.amber, 'start', '700'),
    m7Ftxt(X0 + 8, qy - 8, '4.0 mA', 11.5, m7Fpal.amber, 'start', '700'),
    m7Ftxt(470, 150, 'slope = −1/R_C = −1 mA per V', 12, m7Fpal.tealInk, 'middle', '700'),
    m7Farrow(X0, Y0, X0, 46, m7Fpal.ink, 2.2),
    m7Farrow(X0, Y0, X0 + XS * 10 + 14, Y0, m7Fpal.ink, 2.2),
    yt(2), yt(4), yt(6), yt(8), yt(10),
    xt(2), xt(4), xt(6), xt(8), xt(10),
    m7Ftxt(X0 + 12, 58, 'I_C (mA)', 12, m7Fpal.ink, 'start', '700'),
    m7Ftxt(X0 + XS * 10 + 10, 326, 'V_CE (V)', 12, m7Fpal.ink, 'end', '700'),
    m7Ftxt(340, 268, 'the faint curve is the I_B = 40 µA member of the family; the circuit must live where it crosses the line', 11.5, m7Fpal.tealInk, 'middle', '600'),
  ])
}

/* sol figure — the worked ledger as a stacked bar (L2 q1) */
const m7FSolLedger = (): string =>
  m7Fsvg(520, 280, 'The worked ledger as stacked bars: the emitter total 5.0 mA splits into the collector 4.95 mA and a base sliver 0.05 mA at 92 px per mA', [
    m7Ftxt(260, 26, 'The ledger stack, at 92 px per mA', 14, m7Fpal.greenInk, 'middle', '700'),
    m7Frect(30, 44, 460, 34, m7Fpal.panel, m7Fpal.amber, 2, 5),
    m7Ftxt(260, 66, 'I_E = 5.0 mA (the whole river)', 12.5, m7Fpal.ink, 'middle', '700'),
    m7Frect(30, 112, 455, 34, m7Fpal.panel2, m7Fpal.green, 2, 5),
    m7Ftxt(258, 134, 'I_C = 4.95 mA (the big branch)', 12.5, m7Fpal.greenInk, 'middle', '700'),
    m7Frect(30, 180, 5, 34, m7Fpal.red, m7Fpal.red, 1.2, 2),
    m7Farrow(210, 197, 44, 197, m7Fpal.red, 2),
    m7Ftxt(220, 202, 'I_B = 0.05 mA (the sliver, 5 px wide)', 12, m7Fpal.red, 'start', '700'),
    m7Ftxt(260, 244, 'check: 4.95 + 0.05 = 5.0 mA, and 4.95/0.05 = 99', 12.5, m7Fpal.tealInk, 'middle', '700'),
    m7Ftxt(260, 266, 'β = I_C/I_B counts the branch 99 times over', 11.5, m7Fpal.tealInk, 'middle', '600'),
  ])

/* sol figure — the load line with the Q-point (L4 q3) */
const m7FSolLoad = (): string => {
  const X0 = 70, XS = 44 // V_CE: 0..10 V
  const Y0 = 260, YS = 20 // I_C: 0..10 mA
  const qx = X0 + XS * 6, qy = Y0 - YS * 4
  return m7Fsvg(560, 300, 'A compact load line from 10 mA to 10 V with the Q point at 6.0 V and 4.0 mA marked by dashed guides', [
    m7Ftxt(280, 24, 'Where the Q point sits on the line', 14, m7Fpal.greenInk, 'middle', '700'),
    m7Fline(qx, qy, qx, Y0, m7Fpal.amber, 1.6, '4 4'),
    m7Fline(qx, qy, X0, qy, m7Fpal.amber, 1.6, '4 4'),
    m7Fline(X0, Y0 - YS * 10, X0 + XS * 10, Y0, m7Fpal.orange, 2.6),
    m7Fcircle(qx, qy, 8, m7Fpal.red, 2.4, m7Fpal.panel),
    m7Fdot(qx, qy, m7Fpal.red, 3.5),
    m7Ftxt(qx + 12, qy - 8, 'Q: 6.0 V, 4.0 mA', 12.5, m7Fpal.red, 'start', '700'),
    m7Ftxt(X0 + 8, Y0 - YS * 10 - 6, '10 mA', 11.5, m7Fpal.greenInk, 'start', '700'),
    m7Ftxt(X0 + XS * 10 - 4, Y0 + 18, '10 V', 11.5, m7Fpal.greenInk, 'end', '700'),
    m7Ftxt(qx + 6, Y0 - 6, '6.0 V', 11.5, m7Fpal.amber, 'start', '700'),
    m7Ftxt(X0 + 6, qy - 6, '4.0 mA', 11.5, m7Fpal.amber, 'start', '700'),
    m7Farrow(X0, Y0, X0, 44, m7Fpal.ink, 2),
    m7Farrow(X0, Y0, X0 + XS * 10 + 12, Y0, m7Fpal.ink, 2),
    m7Ftxt(34, 64, 'I_C (mA)', 11.5, m7Fpal.ink, 'middle', '700'),
    m7Ftxt(X0 + XS * 10 + 6, 284, 'V_CE (V)', 11.5, m7Fpal.ink, 'end', '700'),
    m7Ftxt(280, 292, 'guides: 6.0 V across, 4.0 mA up — resting inside the active region', 11.5, m7Fpal.tealInk, 'middle', '600'),
  ])
}

/* sol figure — the alpha-to-beta bridge map (L6 q1) */
const m7FSolMap = (): string =>
  m7Fsvg(560, 260, 'The conversion map: alpha equals I_C over I_E, beta equals I_C over I_B, and the bridge beta equals alpha over one minus alpha carries alpha 0.99 to beta 99', [
    m7Ftxt(280, 26, 'Two doors, one ledger: the α → β bridge', 14, m7Fpal.greenInk, 'middle', '700'),
    m7Frect(30, 60, 220, 60, m7Fpal.panel, m7Fpal.amber, 2, 8),
    m7Ftxt(140, 86, 'the share door', 12, m7Fpal.ink, 'middle', '600'),
    m7Ftxt(140, 108, 'α = I_C / I_E', 14, m7Fpal.greenInk, 'middle', '700'),
    m7Frect(310, 60, 220, 60, m7Fpal.panel2, m7Fpal.orange, 2, 8),
    m7Ftxt(420, 86, 'the multiple door', 12, m7Fpal.ink, 'middle', '600'),
    m7Ftxt(420, 108, 'β = I_C / I_B', 14, m7Fpal.greenInk, 'middle', '700'),
    m7Farrow(250, 90, 310, 90, m7Fpal.teal, 2.4),
    m7Ftxt(280, 80, 'divide', 11.5, m7Fpal.tealInk, 'middle', '600'),
    m7Frect(150, 170, 260, 54, m7Fpal.sep, m7Fpal.green, 2, 8),
    m7Ftxt(280, 192, 'the bridge', 12, m7Fpal.ink, 'middle', '600'),
    m7Ftxt(280, 214, 'β = α / (1 − α)', 14, m7Fpal.greenInk, 'middle', '700'),
    m7Farrow(140, 120, 220, 170, m7Fpal.amber, 2.2),
    m7Farrow(420, 120, 340, 170, m7Fpal.amber, 2.2),
    m7Ftxt(280, 248, 'worked: α = 0.99 → β = 0.99 / 0.01 = 99', 12.5, m7Fpal.tealInk, 'middle', '700'),
  ])

/* ------------------------------------------------------------------ */
/* m7F prose blocks — opening: the river and the tiny branch           */
/* ------------------------------------------------------------------ */
const m7Fb1: Block[] = [
  { kind: 'para', text: 'Picture a wide river sliding toward a fork. Almost all of the water pours down the main channel and rushes on. A thread so thin you could step across it peels away sideways. Now here is the strange, wonderful part: nudge that thread and the whole river answers. Widen it a hair and the main channel surges. Pinch it shut and the flood stops dead. The tiniest branch is running the show.' },
  { kind: 'para', text: 'That is a transistor, and lesson 7.5 already gave you the machine in three outfits — common emitter, common base, common collector. What it kept quiet about was the arithmetic inside. This lesson opens the meter cabinet and counts the currents. Two small divisions — the share α and the multiple β — turn out to run everything: the amplifier, the switch, the exam paper. We will build the ledger, climb a ladder, and then let a battery and a resistor draw one straight line that tells the transistor where to rest.' },
  { kind: 'heading', text: 'The Current Ledger: One River, Two Branches' },
  { kind: 'para', text: 'Stand at the emitter terminal and watch. The whole current — call it I_E, the emitter current — enters the transistor. Inside, it splits. The big branch, I_C, the collector current, sweeps on through to the collector. The tiny branch, I_B, the base current, slips out through the base lead and back to the source. Nothing is created and nothing is destroyed, so the books must balance: I_E = I_B + I_C. That one line is the current ledger, and every gain we compute this lesson is cashed against it.' },
  { kind: 'para', text: 'The names carry pictures, so keep them. The emitter emits — it is where the carriers pour in, the river mouth. The collector collects — it is the harbor that takes almost all of them. The base is the thin control slab in between, the gatekeeper whose whisper steers the crowd. In a working transistor the split is wildly lopsided: the collector branch takes 99 parts in 100, the base barely 1. Hold that lopsidedness in your head, because both of our gain numbers are just two ways of reading it.' },
  { kind: 'callout', tone: 'definition', title: 'Current gain (α and β)', text: 'A transistor is said to have a common-emitter current gain β (beta) defined as β = I_C/I_B, the ratio of the collector current to the base current, and a common-base current gain α (alpha) defined as α = I_C/I_E, the fraction of emitter current that reaches the collector. The two are linked by β = α/(1−α) and α = β/(β+1). In five-year-old words: α asks what share of the river stayed on course, and β asks how many times bigger the big branch is than the tiny one — 0.99 of the river staying on course is the same fact as the big branch being 99 times the tiny one.' },
  { kind: 'para', text: 'Read the definition once more, because the two gains measure different things and exams love to swap them. α = I_C/I_E compares the collector branch with the whole river. It is a share, a fraction between 0 and 1 — and it is always a whisker below 1, because the base branch always takes its crumb. β = I_C/I_B instead compares the big branch with the tiny one. It is a multiple, and it can be 49, 99, 199 — hundreds. Same ledger, two currencies: a fraction and a multiplier.' },
  { kind: 'para', text: 'Here is the show-then-tell scene before any algebra. A meter on the emitter lead reads 5.0 mA. A meter on the base lead reads 0.05 mA — one fiftieth of a milliampere, a whisper. The ledger then hands you the collector current for free: I_C = I_E − I_B = 5.0 − 0.05 = 4.95 mA. Now ask both gain questions. Share: α = 4.95/5.0 = 0.99 — ninety-nine percent stayed on course. Multiple: β = 4.95/0.05 = 99 — the big branch is ninety-nine times the whisper. These are the GROUND numbers, and we will meet them again and again.' },
  { kind: 'figure', caption: 'The river-split ledger drawn honestly to scale, at 100 px per mA: the emitter river of 5.0 mA arrives, the collector branch of 4.95 mA sweeps on, and the base branch of 0.05 mA is a 5-pixel sliver — yet that sliver is the steering wheel. The balance line at the bottom is the current ledger I_E = I_B + I_C.', svg: m7FFig1() },
  { kind: 'para', text: 'Look hard at the figure above. The collector bar is 495 pixels wide and the base sliver is 5 pixels — a 99:1 picture of the ledger. Now the paradox that makes the transistor worth a Nobel prize: the enormous branch cannot decide anything by itself. It simply follows the sliver. Feed the base a little more current and the collector multiplies it by 99. Starve the base and the collector shuts. A whisper at the gate becomes a flood at the harbor.' },
  { kind: 'para', text: 'Why does the base branch get to run things? Because the base is a thin slab sitting between two crowded carrier zones. The tiny base current tunes how many carriers are invited across that slab. Tune it up and the collector pour grows 99-fold. Tune it down and the pour shrinks 99-fold. The ratio 99 is not decoration — it is the gear ratio of the whole machine, and lesson 7.5 already showed you where each outfit (common emitter, common base, common collector) reads this same machine differently.' },
  { kind: 'para', text: 'One honesty clause before we climb the ladder. α can never reach 1, because I_B is never exactly zero — the ledger forbids it. β, on the other hand, has no such ceiling: as the base branch shrinks toward nothing, the multiple I_C/I_B explodes. In lesson 7.5 we quoted β = 100 giving α = 0.990099, and even β = 1,000,000 gives α = 0.999999 — forever stuck just under 1. So remember the pairing: α is modest and capped; β is bold and unbounded. They are the same fact wearing two costumes.' },
  { kind: 'terms', items: [
    { term: 'Emitter current (I_E)', def: 'The whole river: the total current entering the transistor at the emitter terminal. In the worked ledger it is 5.0 mA, and it always equals I_B + I_C.' },
    { term: 'Collector current (I_C)', def: 'The big branch: the current that sweeps through to the collector. In the worked ledger it is 4.95 mA — 99 parts in 100 of the river.' },
    { term: 'Base current (I_B)', def: 'The tiny steering branch that slips out of the base lead. In the worked ledger it is 0.05 mA, one percent of I_E — yet it rules the other 99 percent.' },
    { term: 'The current ledger', def: 'The bookkeeping identity I_E = I_B + I_C: nothing created, nothing destroyed, the split must balance. Every gain number in this lesson is read off this ledger.' },
    { term: 'Alpha (α)', def: 'The share currency: α = I_C/I_E, the fraction of the emitter river that reaches the collector. Always less than 1; here 0.99.' },
    { term: 'Beta (β)', def: 'The multiple currency and THE current gain of the common-emitter stage: β = I_C/I_B. Here 99 — the big branch is 99 times the whisper.' },
    { term: 'The base-fraction ladder', def: 'The register linking the base share to the gain: 2% of I_E gives β = 49, 1% gives 99, 0.5% gives 199. Halving the branch doubles β + 1.' },
    { term: 'The Q-point', def: 'The resting spot a circuit chooses on its load line: here 6.0 V and 4.0 mA, chosen by I_B = 40 µA and β = 100. The transistor idles here between signals.' },
  ] },
]

/* ------------------------------------------------------------------ */
/* m7F prose blocks — section 2: the worked ledger and the bridge      */
/* ------------------------------------------------------------------ */
const m7Fb2: Block[] = [
  { kind: 'heading', text: 'The Worked Ledger: 5.0 mA In, 0.05 mA Back' },
  { kind: 'para', text: 'Time to put real numbers on the bench, the same trio the whole lesson will keep returning to. Clip a milliammeter into the emitter lead: it reads 5.0 mA. Clip a sensitive meter into the base lead: it reads 0.05 mA — fifty microamperes, a whisper. The collector meter you do not even need, because the ledger does the job. The river arrived as 5.0 mA; the sliver took 0.05 mA; so the big branch must be carrying 5.0 − 0.05 = 4.95 mA. Three meter readings, one subtraction, and the whole interior of the transistor is mapped.' },
  { kind: 'para', text: 'Notice what the ledger just did for you. Measuring the collector current directly is easy in a textbook and fiddly on a real bench — but the emitter and base leads are right there on the outside of the can. The identity I_E = I_B + I_C means you can deduce the hidden branch from the two visible ones. That deduction is not a trick; it is conservation of charge wearing a transistor costume. Examiners set it constantly, which is why the worked ledger below deserves a slow read.' },
  { kind: 'example', title: 'The worked ledger, meter by meter', steps: [
    'Read the meters: the emitter lead carries I_E = 5.0 mA and the base lead carries I_B = 0.05 mA.',
    'Split the ledger: I_E = I_B + I_C, so I_C = I_E − I_B = 5.0 − 0.05 = 4.95 mA.',
    'Take the share: α = I_C/I_E = 4.95/5.0 = 0.99 — ninety-nine percent of the river stayed on course.',
    'Take the multiple: β = I_C/I_B = 4.95/0.05 = 99 — the collector branch is ninety-nine times the base whisper.',
    'Check the pairing: α + I_B/I_E = 0.99 + 0.01 = 1, so the two readings of one split agree perfectly.',
  ], answer: 'I_C = 4.95 mA; α = 0.99; β = 99 — one ledger, two gains, zero waste' },
  { kind: 'para', text: 'Two numbers fell out of one split: the share 0.99 and the multiple 99. They are not independent facts. If you know either gain and the ledger, you can reconstruct the other — and the machine that connects them deserves its own little derivation, because examiners ask for it by name. We will need nothing but the ledger and two divisions.' },
  { kind: 'derivation', title: 'The bridge: β = α/(1−α)', statement: 'Claim: for any transistor, the two current gains are locked together by β = α/(1−α), with the reverse door α = β/(β+1). Both follow from the ledger I_E = I_B + I_C alone.', steps: [
    { label: 'Start from the ledger', formula: 'I_E = I_B + I_C', explanation: 'The split must balance; this is the only physics the argument needs.' },
    { label: 'Divide the ledger by I_B', formula: '\\frac{I_E}{I_B} = 1 + \\frac{I_C}{I_B}', explanation: 'The right side now contains β = I_C/I_B, so the left side is simply β + 1: the river is one sliver more than 99 times the sliver.' },
    { label: 'Divide the ledger by I_E instead', formula: '1 = \\frac{I_B}{I_E} + \\frac{I_C}{I_E} \\;\\Rightarrow\\; \\frac{I_B}{I_E} = 1 - \\alpha', explanation: 'Here I_C/I_E is exactly α, so the base fraction is the leftover share 1 − α — with the worked numbers, 1 − 0.99 = 0.01.' },
    { label: 'Invert the base fraction', formula: '\\beta + 1 = \\frac{I_E}{I_B} = \\frac{1}{1 - \\alpha}', explanation: 'The reciprocal of the leftover share counts how many slivers make the whole river: with 0.01 left over, the river is 100 slivers big.' },
    { label: 'Peel off the 1', formula: '\\beta = \\frac{1}{1 - \\alpha} - 1 = \\frac{\\alpha}{1 - \\alpha}', explanation: 'Subtract the one and fold the fractions: the bridge is built. Run it on the worked register — 0.99/0.01 = 99, exactly the meter reading.' },
  ], result: 'β = α/(1 − α)  and  α = β/(β + 1) — one ledger, two divisions apart; worked: α = 0.99 → β = 0.99/0.01 = 99' },
  { kind: 'para', text: 'Test both doors before you trust them. Forward door: α = 0.99 gives β = 0.99/(1 − 0.99) = 0.99/0.01 = 99 — the meter value, exactly. Reverse door: β = 99 gives α = 99/100 = 0.99 — again the meter value. The bridge carries you across the ledger in one hop, no new measurements needed. And it explains the pairing you saw a moment ago: because the denominator is the leftover share 1 − α, the share can crawl toward 1 forever without ever reaching it, while the multiple grows without limit.' },
  { kind: 'para', text: "The same bridge reorganizes lesson 7.5's register in seconds. α = 0.98 hands you β = 0.98/0.02 = 49. α = 0.975 hands you β = 0.975/0.025 = 39. Run it backwards: β = 100 gives α = 100/101 = 0.990099, and β = 200 gives α = 200/201 = 0.995025 — those long decimals are just the bridge refusing to round. Keep the two forms paired in your memory: share and multiple, one ledger, one division apart." },
  { kind: 'formula', name: 'The current ledger', latex: 'I_E = I_B + I_C', note: 'Conservation of charge at the split. In the worked register: 5.0 = 0.05 + 4.95 mA.' },
  { kind: 'formula', name: 'Alpha, the share gain', latex: '\\alpha = \\frac{I_C}{I_E}', note: 'The fraction of the river that reaches the collector. Always just under 1; worked value 0.99.' },
  { kind: 'formula', name: 'Beta, the multiple gain', latex: '\\beta = \\frac{I_C}{I_B}', note: 'How many times the collector branch exceeds the base whisper. Worked value 99.' },
  { kind: 'formula', name: 'The bridge between them', latex: '\\beta = \\frac{\\alpha}{1 - \\alpha}, \\qquad \\alpha = \\frac{\\beta}{\\beta + 1}', note: 'Both doors of the same ledger. α = 0.99 → β = 99; β = 100 → α = 0.990099.' },
  { kind: 'equation', latex: 'I_E = I_B + I_C \\;\\Longleftrightarrow\\; \\frac{I_C}{I_E} + \\frac{I_B}{I_E} = 1', note: 'The ledger in share language: the collector share plus the base share must total exactly 1 — here 0.99 + 0.01.' },
]

/* ------------------------------------------------------------------ */
/* m7F prose blocks — section 3: the base-fraction ladder              */
/* ------------------------------------------------------------------ */
const m7Fb3: Block[] = [
  { kind: 'heading', text: 'The Base-Fraction Ladder: 2%, 1%, Half a Percent' },
  { kind: 'para', text: "Here is a game you can play at the breakfast table. Steer a shopping cart with one finger on the side rail: a feather touch bends the whole cart. The lighter the touch, the more surprising the steering power. The transistor plays the same game with its base branch, and the score is easy to tabulate. The rule is one line — β + 1 = I_E/I_B, the bridge's middle step — so the gain is decided entirely by how big a share of the river the base branch dares to take." },
  { kind: 'para', text: 'Run the rule at three rungs and watch the ladder build itself. Let the base take 2% of the emitter current: the leftover 98% goes to the collector, so β = 98/2 = 49. Let the base take just 1%: β = 99 — that is exactly our worked ledger, where 0.05 mA is one percent of 5.0 mA. Let the base take half a percent: β = 199. Same transistor behavior, same river, three very different multiples — all decided by the branch share alone.' },
  { kind: 'table', caption: 'The base-fraction ladder for the worked river I_E = 5.0 mA: shrink the base branch and the gain climbs rung by rung.', head: ['Base share of I_E', 'I_B (mA)', 'I_C (mA)', 'α', 'β + 1 = I_E/I_B', 'β'], rows: [
    ['2%', '0.10', '4.90', '0.98', '50', '49'],
    ['1%', '0.05', '4.95', '0.99', '100', '99'],
    ['0.5%', '0.025', '4.975', '0.995', '200', '199'],
  ] },
  { kind: 'figure', caption: 'The ladder as bars, heights drawn at 1.1 px per unit of β: the 2% rung stands at β = 49, the 1% rung at β = 99, the half-percent rung at β = 199. Each halving of the branch share doubles β + 1 — 50 to 100 to 200 — so the bar for β nearly doubles too.', svg: m7FFig2() },
  { kind: 'para', text: "Read the figure and the table together and the pattern snaps into focus. Halve the branch share and β + 1 doubles — always, exactly, because β + 1 is the reciprocal of the share. From 2% to 1%: fifty becomes one hundred. From 1% to half a percent: one hundred becomes two hundred. The β values 49, 99, 199 are each just one less than those clean reciprocals, because one of the river's slivers is the base's own." },
  { kind: 'para', text: 'Spot the middle rung and you spot our old friend: the 1% line of the table IS the worked ledger — I_B = 0.05 mA, I_C = 4.95 mA, α = 0.99, β = 99. The ladder is not three separate facts; it is one fact (the reciprocal rule) stamped at three pressures. That is why examiners ask it so often: it tests whether you carry the rule or just memorized a number.' },
  { kind: 'para', text: 'One trap guards the ladder, and it is worth naming now. The rungs above are shares of the EMITTER current. If a paper says the base current is 2% of the COLLECTOR current instead, the ledger changes shape: I_B = 0.02·I_C means β = I_C/I_B = 1/0.02 = 50, not 49. Two percent of which current? Ask that question of every percentage you meet, and the trap stays shut. The difference is small — 49 versus 50 — which is exactly what makes it dangerous on a multiple-choice grid.' },
  { kind: 'callout', tone: 'insight', title: 'Why the ladder matters beyond exams', text: "A designer chooses the base share the way you choose a steering wheel: too heavy a touch (a fat base current) wastes power and heats the chip; too light (a sliver) makes the gain enormous but the control delicate. The ladder is the designer's price list — 49, 99, 199 for 2%, 1%, 0.5% — and every amplifier stage you will ever meet was priced on it." },
  { kind: 'para', text: 'And notice what the ladder quietly promises: big gains are cheap. To multiply a signal 199-fold you do not build a bigger transistor; you feed the base a thinner whisper — 0.025 mA instead of 0.05 mA. The collector does not care how hard you push; it cares how precisely you ration the branch. That asymmetry — tiny input, huge output — is the entire business model of the amplifier, and the next section draws it as a family of curves.' },
]

/* ------------------------------------------------------------------ */
/* m7F prose blocks — section 4: the output family                     */
/* ------------------------------------------------------------------ */
const m7Fb4: Block[] = [
  { kind: 'heading', text: 'The Output Family: I_C against V_CE at Fixed I_B' },
  { kind: 'para', text: 'Now for the measurement that fills a whole page of every datasheet. Wire a transistor in the common-emitter outfit from lesson 7.5. Hold the base current frozen at some chosen whisper — say 40 µA. Then sweep the collector-to-emitter voltage V_CE from zero upward and record the collector current I_C at every step. Plot the pairs. You get one curve: a steep climb that flattens into a long, nearly level shelf.' },
  { kind: 'para', text: 'Nothing forces you to stop at one whisper. Freeze the base at 30 µA and sweep again: another curve, a similar shape, resting one shelf lower. Freeze at 20 µA, then 10 µA: two more. The datasheet page fills with a family of curves, one per base current, all siblings with the same climb-and-shelf shape. This family is THE output characteristics of the transistor, and learning to read it is learning to read the device itself.' },
  { kind: 'figure', caption: 'The CE output family at β = 100: fixing I_B at 10, 20, 30, 40 µA buys shelves at I_C = 1, 2, 3, 4 mA. Each curve rises steeply through the saturation knee near the I_C axis, then runs nearly flat across the active region. The marked point is our Q at I_B = 40 µA, V_CE = 6.0 V, I_C = 4.0 mA.', svg: m7FFig3() },
  { kind: 'para', text: 'Start at the left edge, where the curves crowd together and bend. For small V_CE the collector is not yet gripping hard: the current climbs steeply as the voltage grows, and all the curves bunch into a narrow band. This crowded zone is the saturation region, and the bend where the climb turns into the shelf is the knee. Here the transistor behaves less like a controlled valve and more like a closed switch with a small leftover resistance — useful for switching circuits, useless for faithful amplification.' },
  { kind: 'para', text: 'Past the knee the picture changes character completely. Each curve runs nearly horizontal: you can raise V_CE from 2 V to 10 V and the collector current barely twitches. The current is no longer taking orders from the voltage; it is taking orders from the base current. That flat stretch is the active region, and it is where an amplifier lives. The flatness IS the amplification: it means I_C answers to I_B alone, at the β-to-1 exchange rate, immune to the collector voltage.' },
  { kind: 'para', text: 'Now measure the spacing between shelves, because it encodes the gain. Equal steps of base current — 10 µA, 20 µA, 30 µA, 40 µA — buy equal shelves of collector current at 1, 2, 3, 4 mA in our β = 100 register. The family is a visual long-division of the ledger: read any shelf, divide by its base current, and β falls out. Equal spacing means constant β; a family with crowded lower shelves would be telling you the gain sags at small currents.' },
  { kind: 'para', text: 'And along the very bottom of the family lies the floor: the I_B = 0 curve, hugging the horizontal axis. With no base whisper there is essentially no collector flood — the valve is shut, the transistor is in cutoff, and the only current left is a leakage trick so small our ledger ignores it. Cutoff, active, saturation: three neighborhoods, and every operating point of every circuit lives in exactly one of them. The next section builds the line that picks the neighborhood.' },
  { kind: 'callout', tone: 'warn', title: 'Three traps hiding in the family', text: 'Trap one: the knee is NOT the active region — curves are rising in saturation and flat only after the knee, so a Q-point parked on the climb is saturated, not amplifying. Trap two: the family is not the load line — the curves belong to the transistor, the load line belongs to the circuit, and the operating point is where they cross. Trap three: do not read β off the spacing of V_CE steps; only the vertical shelf spacing against the fixed I_B steps gives the gain.' },
]

/* ------------------------------------------------------------------ */
/* m7F prose blocks — section 5: the load line and the Q-point         */
/* ------------------------------------------------------------------ */
const m7Fb5: Block[] = [
  { kind: 'heading', text: 'The Load Line and the Q-Point' },
  { kind: 'para', text: 'A transistor cannot choose its voltage and current independently — the circuit around it votes too. Picture the simplest vote: a supply V_CC = 10 V pushing current through a resistor R_C = 1 kΩ into the collector, then down through the transistor to ground. Walk the loop with a voltmeter and Kirchhoff hands you the rule of the whole circuit: the supply splits into two shares, the resistor drop I_C·R_C plus the transistor share V_CE. So V_CE = V_CC − I_C·R_C. One equation, one straight line.' },
  { kind: 'para', text: 'Every allowed operating point must satisfy that line, so draw it on the family. At one extreme the transistor hogged nothing: set V_CE = 0 and the whole 10 V sits across the resistor, giving I_C = V_CC/R_C = 10/1 = 10 mA — the saturation-current end. At the other extreme the valve shut: set I_C = 0 and no drop remains on the resistor, so V_CE = V_CC = 10 V — the cutoff end. The load line is the straight edge joining 10 mA on the current axis to 10 V on the voltage axis, and its slope is −1/R_C, here −1 mA per volt.' },
  { kind: 'equation', latex: 'V_{CE} = V_{CC} - I_C R_C \\;\\Rightarrow\\; \\frac{I_C}{V_{CC}/R_C} + \\frac{V_{CE}}{V_{CC}} = 1', note: 'The load line in intercept form: the current end is I_C(sat) = V_CC/R_C = 10 mA and the voltage end is V_CE(off) = V_CC = 10 V. The slope is −1/R_C.' },
  { kind: 'para', text: 'Here is the quiet beauty of it: the transistor proposes points from its family (which shelf, given I_B), the resistor-and-battery insists on points from the line, and the circuit can only rest where both agree — where the chosen curve crosses the line. Pick the base current and you pick the crossing. That crossing is the quiescent point, the Q-point for short: the spot where the transistor idles between signals, chosen once by the designer and inherited by every wiggle that follows.' },
  { kind: 'figure', caption: 'The load line for V_CC = 10 V and R_C = 1 kΩ, from the 10 mA saturation end to the 10 V cutoff end, slope −1/R_C = −1 mA per V. The faint member of the family for I_B = 40 µA crosses the line at the Q-point: V_CE = 6.0 V, I_C = 4.0 mA — the ledger split as 4 V on the resistor, 6 V on the transistor.', svg: m7FFig4() },
  { kind: 'para', text: 'Work the Q-point ledger slowly once, and every exam version of it becomes a three-move dance. Choose the base current 40 µA. The transistor, obeying its β = 100 register, promises a shelf: I_C = β·I_B = 100 × 0.04 = 4.0 mA. The circuit then collects its tax: the resistor takes I_C·R_C = 4.0 × 1 = 4 V, leaving V_CE = 10 − 4 = 6.0 V for the transistor. Check it on the line: 4/10 + 6/10 = 1 — the point sits exactly on the load line, in the flat active region, comfortably clear of the knee and of cutoff.' },
  { kind: 'example', title: 'The Q-point ledger, worked', steps: [
    'Read the circuit: V_CC = 10 V, R_C = 1 kΩ, and a base drive of I_B = 40 µA into a transistor with β = 100.',
    'Convert the units: 40 µA = 0.04 mA, so the shelf is I_C = β·I_B = 100 × 0.04 = 4.0 mA.',
    'Collect the resistor tax: the drop is I_C·R_C = 4.0 mA × 1 kΩ = 4.0 V.',
    'Pay the transistor what remains: V_CE = V_CC − 4.0 = 6.0 V.',
    'Check the line: I_C/I_C(sat) + V_CE/V_CC = 4/10 + 6/10 = 1, so the point rides the load line; and 6.0 V is far past the knee, so the Q rests in the active region.',
    'Price the idling: the transistor dissipates P = V_CE × I_C = 6.0 × 4.0 = 24 mW while it waits.',
  ], answer: 'I_C = 4.0 mA, V_CE = 6.0 V — an active-region Q-point, 4 V on the resistor, 6 V on the transistor, 24 mW of heat' },
  { kind: 'para', text: 'Why park the Q in the active region at all? Because the flat shelves are the only honest territory for amplifying. Resting at 6.0 V, our Q has 6 V of room to swing down toward the knee and 4 V of room to swing up toward the 10 V end — a wide, level playing field on which an incoming wiggle of base current becomes a faithful, larger wiggle of collector voltage. Park the Q on the knee instead and the wiggle crashes into saturation on one side; park it near cutoff and it crashes into shutdown on the other. The active-region Q is headroom, bought with arithmetic.' },
  { kind: 'formula', name: 'The load line', latex: 'V_{CE} = V_{CC} - I_C R_C', note: 'Kirchhoff around the output loop. Slope −1/R_C; here −1 mA per volt against a 1 kΩ resistor.' },
  { kind: 'formula', name: 'The two ends of the line', latex: 'I_C(\\text{sat}) = \\frac{V_{CC}}{R_C} = 10\\ \\text{mA}, \\qquad V_{CE}(\\text{off}) = V_{CC} = 10\\ \\text{V}', note: 'Current end when the transistor takes nothing; voltage end when it carries nothing. For V_CC = 10 V and R_C = 1 kΩ both read 10.' },
  { kind: 'formula', name: 'The Q-point shelf', latex: 'I_C = \\beta I_B, \\qquad V_{CE} = V_{CC} - \\beta I_B R_C', note: 'Pick I_B and the ledger does the rest. At I_B = 40 µA, β = 100: I_C = 4 mA, V_CE = 6.0 V.' },
  { kind: 'callout', tone: 'exam', title: 'The load-line register examiners ask', text: 'Three moves, always the same three. Find the ends: I_C(sat) = V_CC/R_C and V_CE(off) = V_CC — here 10 mA and 10 V. Find the Q: convert I_B to mA, multiply by β, subtract β·I_B·R_C from V_CC — here 4.0 mA and 6.0 V. Test the neighborhood: a Q far above the knee and far below the saturation end is active; on the climb it is saturated; hugging the axis it is cutoff. Marks die by unit slips (µA against mA) and by forgetting the resistor drop.' },
]

/* ------------------------------------------------------------------ */
/* m7F prose blocks — section 6: the exam register and the door        */
/* ------------------------------------------------------------------ */
const m7Fb6: Block[] = [
  { kind: 'heading', text: 'The Exam Register and the Amplifier Door' },
  { kind: 'para', text: 'Step back and count what JEE and NEET actually ask about gains. Three families, and you have met them all. Ledger questions: hand you two of the three currents and ask for the third plus the gains — the worked ledger, meter by meter. Ladder questions: give a base share (2%, 1%, 0.5%) and ask for β — the reciprocal rule, rung by rung. Load-line questions: give V_CC and R_C and ask for the ends, then a Q-point — the two ends, the shelf, the neighborhood test. Every past-paper variant is one of these three wearing a different costume.' },
  { kind: 'para', text: 'The ditches are just as consistent. Swapping the gains — quoting α where β was asked, or 0.99 where 99 was meant — is the classic sin, and the guard is to always ask: share of the whole river, or multiple of the whisper? The percentage ambiguity is the second: 2% of I_E gives 49, but 2% of I_C gives 50, and the paper will not warn you which. The third is unit rot: 40 µA entering a formula as 40 instead of 0.04 mA turns a 4 mA shelf into a 4000 mA fantasy. Slow down at each hand-off of units and the ditches stay empty.' },
  { kind: 'para', text: 'And where does all this lead? Straight through the amplifier door. Lesson 7.5 gave you the stage registers — the common-emitter outfit with its ~1 kΩ input and ~50 kΩ output, the common-collector buffer with ~750 kΩ in and ~50 Ω out — and this lesson gave you the reason those registers matter: the CE stage multiplies current by β and inverts, which is the raw engine of voltage gain. The full small-signal story — voltage gain formulas, input impedance, the emitter bypass — is the electronics shelf\'s deep book, waiting for you when this register feels small. Here you have the ledger it all stands on.' },
  { kind: 'callout', tone: 'historical', title: 'A whisper that shook the world', text: 'The transistor was born at Bell Labs in 1947, and William Shockley followed with the junction theory behind these very characteristic curves in 1949. The three inventors collected the Nobel Prize in 1956. Every number in this lesson — a 0.05 mA whisper steering a 4.95 mA flood — is a descendant of that demonstration.' },
  { kind: 'list', marker: 'roman', items: [
    'Write the ledger first: I_E = I_B + I_C — every later move cashes against it.',
    'Compute both gains and say them with units of meaning: α the share (0.99), β the multiple (99).',
    'Convert across the bridge: β = α/(1−α) and α = β/(β+1) — never re-measure what one division gives.',
    'For percentages, ask "of which current?" — of I_E the ladder reads 49, 99, 199; of I_C it reads 50, 100, 200 at 2%, 1%, 0.5%.',
    'Draw the load line ends (V_CC/R_C and V_CC), drop the Q (β·I_B shelf, subtract β·I_B·R_C), then test the neighborhood.',
  ] },
  { kind: 'para', text: 'One last glance at the whole lesson as a single picture. A river splits 99:1; two divisions name the split (0.99 and 99); one bridge joins the names; a ladder prices every possible split; a family of curves shows what the split buys at each whisper; a straight line drawn by a battery and a resistor picks the resting point — 6.0 V, 4.0 mA, humming quietly in the active region. Next lesson the same transistor puts on new hats: the Zener that holds voltage steady, the LED that spends each electron as light. The ledger habit you built here — count in, count out, name the split — travels with you.' },
]

/* ------------------------------------------------------------------ */
/* m7F quiz (pinned key [0,3,2,1,1]) — LAST content block before the   */
/* exercises                                                           */
/* ------------------------------------------------------------------ */
const m7Fb7: Block[] = [
  { kind: 'quiz', title: 'Check your grip on the gains', items: [
    {
      q: 'In one breath: what does the current gain β measure in the common-emitter outfit?',
      options: [
        'How many times the collector current exceeds the base current: β = I_C/I_B',
        'How many times the collector current exceeds the emitter current: β = I_C/I_E',
        'The fraction of the emitter current that leaks out of the base: I_B/I_E',
        'The ratio of the output resistance to the input resistance of the stage',
        'The voltage gain of the stage, V_out/V_in',
      ],
      answer: 0,
      explain: 'β divides the big branch by the whisper: β = I_C/I_B, which reads 99 in the worked ledger. Option 1 states a correct ratio but for the OTHER gain — I_C/I_E is the share α = 0.99. Option 2 is the base fraction, the leftover 0.01. Option 3 compares resistances, not currents. Option 4 is a voltage ratio, while β is strictly a current multiple.',
    },
    {
      q: 'A common-emitter stage carries I_E = 5.0 mA and I_B = 0.05 mA. What is its β?',
      options: [
        '0.99 — that is α, misread as β',
        '4.95 — the collector current itself, not a ratio',
        '9.9 — a decimal slip in the ledger subtraction',
        '99',
        '100 — a rounding-up slip',
      ],
      answer: 3,
      explain: 'The ledger gives I_C = I_E − I_B = 5.0 − 0.05 = 4.95 mA, so β = I_C/I_B = 4.95/0.05 = 99 exactly. Option 0 quotes the share gain α = 4.95/5.0. Option 1 quotes the current and forgets to divide. Option 2 drops a factor of ten. Option 4 rounds 99 up to the neighboring round register — the answer is exactly 99, no rounding.',
    },
    {
      q: 'The base branch carries just 1% of the emitter current. What is β on this rung of the ladder?',
      options: [
        '9',
        '49 — the 2% rung',
        '99',
        '199 — the 0.5% rung',
        '100',
      ],
      answer: 2,
      explain: 'The rule is β + 1 = I_E/I_B, and at a 1% share the river is 100 slivers, so β = 100 − 1 = 99. Option 0 garbles the rule entirely. Option 1 is the 2% rung, where β + 1 = 50. Option 3 is the 0.5% rung, where β + 1 = 200. Option 4 forgets to subtract the base sliver itself: β + 1 equals 100, not β.',
    },
    {
      q: 'On the CE output characteristics, what do we call the nearly flat stretch of each curve, where I_C barely changes while V_CE grows?',
      options: [
        'The saturation knee, where the climb bends over',
        'The active region',
        'The cutoff floor along the V_CE axis',
        'The load line drawn by V_CC and R_C',
        'The breakdown cliff at the far right',
      ],
      answer: 1,
      explain: 'Past the knee each curve runs nearly flat, and that shelf is the active region — I_C takes orders from I_B alone at the β-to-1 rate, which is where an amplifier parks its Q. Option 0 names the crowded bend, not the flat stretch. Option 2 is the I_B = 0 floor hugging the axis. Option 3 belongs to the circuit, not the device family. Option 4 is not part of this register at all.',
    },
    {
      q: 'For a load line built from V_CC = 10 V and R_C = 1 kΩ, where does the line meet the I_C axis?',
      options: [
        'At 4.0 mA, the Q-point shelf current',
        'At 10 mA, because I_C(sat) = V_CC/R_C',
        'At 10 V — that is where it meets the V_CE axis instead',
        'At 6.0 mA, the Q-point voltage misread as a current',
        'At 1 mA, a slip that divides 10 V by 10 kΩ',
      ],
      answer: 1,
      explain: 'On the I_C axis the transistor holds no voltage, so V_CE = 0 and the whole supply sits across R_C: I_C(sat) = 10/1 = 10 mA. Option 0 is an interior point of the line, not the axis end. Option 2 names the other end, where I_C = 0 and V_CE = 10 V. Option 3 confuses the two axes. Option 4 slips both the resistance and the quotient.',
    },
  ] },
]

/* ------------------------------------------------------------------ */
/* m7F exercises — 15 questions, L1:2 L2:3 L3:3 L4:3 L5:2 L6:2,        */
/* >= 4 exam-style, exactly 3 solution figures on 3 distinct questions */
/* ------------------------------------------------------------------ */
const m7Fb8: Block[] = [
  { kind: 'exercises', title: 'The gain yardstick', sets: [
    { level: 'L1', questions: [
      {
        q: "In one breath: what does β measure for a transistor, and what makes it such a powerful number?",
        solution: [
          'Sol. Split the definition from the power.',
          'Take the definition: β = I_C/I_B, the collector current divided by the base current — the multiple door of the ledger.',
          'Now, the power: the base branch is a whisper (0.05 mA in the worked ledger) while the collector branch is a flood (4.95 mA), and β counts the flood as 99 whispers.',
          'Check the companion: α = I_C/I_E = 0.99 is the share door — the same split read two ways, joined by β = α/(1−α).',
          'Hence β measures how many times the big branch exceeds the tiny one, and its power is naming the amplification with a single division.',
        ],
        answer: 'β = I_C/I_B: how many times the collector flood exceeds the base whisper — 99 in the worked ledger',
      },
      {
        q: "Why is the base current I_B so tiny compared with I_C — and why is that tininess the whole point of a transistor amplifier?",
        solution: [
          'Sol. Walk the split, then ask what the sliver buys.',
          'Take the geometry: the base is a thin control slab and the collector a wide collecting zone, so the carriers overwhelmingly pour on to the collector and only a crumb exits the base.',
          'Now, the ledger: I_E = I_B + I_C forces the crumb to be the river minus the flood — here 5.0 − 4.95 = 0.05 mA, one percent of the emitter current.',
          'Now, the point: β = I_C/I_B explodes as the crumb shrinks — a 1% share gives 99 — so a tiny input current steers a huge output current.',
          'Check the steering: feed the base a little more and the collector multiplies it by β; starve it and the flood shuts off — the whisper runs the show.',
          'Hence the tininess is the design, not a defect: a small, controllable branch riding a big, obedient one.',
        ],
        answer: "I_B is a 1%-scale sliver because the thin base slab lets only a crumb escape, and that smallness is exactly what makes β = I_C/I_B large — the whisper steers the flood",
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'exam-style (NEET register): In a CE stage the emitter meter reads I_E = 5.0 mA and the base meter reads I_B = 0.05 mA. Build the full ledger: I_C, α and β.',
        solution: [
          'Sol. Subtract for the hidden branch, then divide twice.',
          'Take the ledger: I_E = I_B + I_C gives I_C = 5.0 − 0.05 = 4.95 mA.',
          'Now, the share: α = I_C/I_E = 4.95/5.0 = 0.99 — ninety-nine percent of the river stayed on course.',
          'Now, the multiple: β = I_C/I_B = 4.95/0.05 = 99 — the flood is 99 whispers.',
          'Check the bridge: β = α/(1−α) = 0.99/0.01 = 99, agreeing with the direct division.',
          'Hence I_C = 4.95 mA, α = 0.99 and β = 99 — one ledger, three readings.',
        ],
        answer: 'I_C = 4.95 mA; α = 0.99; β = 99 — the worked ledger, closed in three moves',
        figures: [{ svg: m7FSolLedger(), caption: 'The solution picture: the ledger stack at 92 px per mA — 5.0 mA in, 4.95 mA on, the 0.05 mA sliver back, and the ratio 4.95/0.05 = 99.' }],
      },
      {
        q: 'A different transistor stage runs with I_E = 8.0 mA and I_C = 7.92 mA. Compute I_B, α and β, and confirm β across the bridge.',
        solution: [
          'Sol. The collector meter is visible this time; the ledger hands you the rest.',
          'Take the sliver: I_B = I_E − I_C = 8.0 − 7.92 = 0.08 mA.',
          'Now, the share: α = I_C/I_E = 7.92/8.0 = 0.99 — the same 99% split as the worked ledger.',
          'Now, the multiple: β = I_C/I_B = 7.92/0.08 = 99.',
          'Check the bridge: β = α/(1−α) = 0.99/0.01 = 99 — the two doors agree.',
          'Hence I_B = 0.08 mA, α = 0.99, β = 99: a bigger river, the same 99:1 split.',
        ],
        answer: 'I_B = 0.08 mA; α = 0.99; β = 99 — the split fraction sets the gains, not the river size',
      },
      {
        q: 'exam-style (JEE Main register): Work BACKWARD from the gain. A stage with β = 199 carries I_B = 0.025 mA. Find I_C and I_E, then compute α.',
        solution: [
          'Sol. Run the shelf rule in reverse and close the ledger.',
          'Take the shelf: I_C = β·I_B = 199 × 0.025 = 4.975 mA.',
          'Now, the ledger: I_E = I_B + I_C = 0.025 + 4.975 = 5.0 mA.',
          'Now, the share: α = I_C/I_E = 4.975/5.0 = 0.995.',
          'Check the rung: I_B/I_E = 0.025/5.0 = 0.005 — the half-percent rung, whose ladder value is exactly β = 199.',
          'Hence I_C = 4.975 mA, I_E = 5.0 mA, α = 0.995 — β = 199 rebuilt from the bottom up.',
        ],
        answer: 'I_C = 4.975 mA; I_E = 5.0 mA; α = 0.995 — the half-percent rung in reverse',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'A base branch takes 2% of the emitter current, and the emitter river is I_E = 5.0 mA. Compute I_B, I_C, α and β, and name the ladder rung.',
        solution: [
          'Sol. Split the river by the share, then divide for both gains.',
          'Take the sliver: I_B = 0.02 × 5.0 = 0.10 mA.',
          'Now, the flood: I_C = 5.0 − 0.10 = 4.90 mA.',
          'Now, the share: α = I_C/I_E = 4.90/5.0 = 0.98.',
          'Now, the multiple: β = I_C/I_B = 4.90/0.10 = 49 — the 2% rung.',
          'Check the bridge: β = α/(1−α) = 0.98/0.02 = 49, and β + 1 = 50 = I_E/I_B.',
          'Hence I_B = 0.10 mA, I_C = 4.90 mA, α = 0.98, β = 49.',
        ],
        answer: 'I_B = 0.10 mA; I_C = 4.90 mA; α = 0.98; β = 49 — the 2% rung',
      },
      {
        q: 'The half-percent rung: a base branch of I_B = 0.025 mA rides an emitter river of I_E = 5.0 mA. Compute I_C, α, β and β + 1, and say what halving the branch did to β + 1.',
        solution: [
          'Sol. Cash the tiniest sliver of the ladder.',
          'Take the flood: I_C = 5.0 − 0.025 = 4.975 mA.',
          'Now, the share: α = 4.975/5.0 = 0.995.',
          'Now, the multiple: β = 4.975/0.025 = 199, so β + 1 = 200.',
          'Check the doubling: at 1% the river was 100 slivers; halving the share to 0.5% doubled the count to 200 — the ladder law in action.',
          'Hence I_C = 4.975 mA, α = 0.995, β = 199, β + 1 = 200.',
        ],
        answer: 'I_C = 4.975 mA; α = 0.995; β = 199; β + 1 = 200 — halving the branch doubled β + 1',
      },
      {
        q: 'exam-style (board register): A datasheet quotes α = 0.995 for a transistor. Use the bridge to find β, and confirm the result matches a ladder rung.',
        solution: [
          'Sol. One division across the bridge, then a ladder check.',
          'Take the leftover share: 1 − α = 1 − 0.995 = 0.005.',
          'Now, the bridge: β = α/(1−α) = 0.995/0.005 = 199.',
          'Now, the ladder read: a leftover share of 0.005 is the half-percent rung, whose register is β + 1 = 200, so β = 199.',
          'Check the reverse door: α = β/(β+1) = 199/200 = 0.995 — the datasheet value, recovered.',
          'Hence β = 199 — the bridge and the ladder tell one story.',
        ],
        answer: 'β = 0.995/0.005 = 199 — the half-percent rung, with α = 199/200 = 0.995 recovered in reverse',
      },
    ] },
    { level: 'L4', questions: [
      {
        q: 'A stage runs from a supply V_CC = 10 V through R_C = 1 kΩ. Find both ends of the load line and its slope.',
        solution: [
          'Sol. Push the line to its two extremes, then read the tilt.',
          'Take the current end: set V_CE = 0, so the whole supply sits on the resistor and I_C(sat) = V_CC/R_C = 10/1 = 10 mA.',
          'Now, the voltage end: set I_C = 0, so no drop remains on the resistor and V_CE(off) = V_CC = 10 V.',
          'Now, the slope: the line joins (0 V, 10 mA) to (10 V, 0 mA), so its slope is (0 − 10)/(10 − 0) = −1 mA per volt.',
          'Check the physics: the slope is −1/R_C = −1/(1 kΩ) = −1 mA per V — the resistor sets the tilt.',
          'Hence the ends are 10 mA and 10 V, and the slope is −1 mA per volt.',
        ],
        answer: 'I_C(sat) = 10 mA; V_CE(off) = 10 V; slope = −1/R_C = −1 mA per volt',
      },
      {
        q: 'exam-style (JEE Main register): A stage runs V_CC = 10 V, R_C = 2 kΩ, with I_B = 25 µA into a transistor of β = 100. Find the load-line ends and the Q-point, and name its region.',
        solution: [
          'Sol. Ends first, then the shelf, then the neighborhood.',
          'Take the ends: I_C(sat) = 10/2 = 5 mA and V_CE(off) = 10 V.',
          'Now, the shelf: convert 25 µA = 0.025 mA, so I_C = β·I_B = 100 × 0.025 = 2.5 mA.',
          'Now, the tax: the resistor drop is I_C·R_C = 2.5 × 2 = 5.0 V, so V_CE = 10 − 5.0 = 5.0 V.',
          'Check the line: I_C/I_C(sat) + V_CE/V_CC = 2.5/5 + 5/10 = 1 — the Q rides the line.',
          'Check the region: 5.0 V sits well past the knee and 2.5 mA is halfway between the ends — an active-region Q, the classic mid-point rest.',
          'Hence the ends are 5 mA and 10 V, and the Q rests at 5.0 V, 2.5 mA in the active region.',
        ],
        answer: 'ends: 5 mA and 10 V; Q: I_C = 2.5 mA, V_CE = 5.0 V — active region',
      },
      {
        q: 'The worked line: V_CC = 10 V, R_C = 1 kΩ, I_B = 40 µA, β = 100. Find I_C and V_CE at the Q-point and verify the point lies on the load line.',
        solution: [
          'Sol. Shelf by the gain, tax by the resistor, verify by the intercepts.',
          'Take the conversion: 40 µA = 0.04 mA.',
          'Now, the shelf: I_C = β·I_B = 100 × 0.04 = 4.0 mA.',
          'Now, the tax: I_C·R_C = 4.0 × 1 = 4.0 V, so V_CE = 10 − 4.0 = 6.0 V.',
          'Check the line: I_C/I_C(sat) + V_CE/V_CC = 4/10 + 6/10 = 1 — exactly on the load line.',
          'Hence the Q rests at 4.0 mA and 6.0 V: 4 V across the resistor, 6 V across the transistor.',
        ],
        answer: 'I_C = 4.0 mA, V_CE = 6.0 V — on the line, with the 10 V split as 4 V plus 6 V',
        figures: [{ svg: m7FSolLoad(), caption: 'The solution picture: the compact load line from 10 mA to 10 V, with dashed guides dropping 6.0 V across and rising 4.0 mA up to the Q.' }],
      },
    ] },
    { level: 'L5', questions: [
      {
        q: 'exam-style (JEE Main register): A meter on the collector reads I_C = 4.95 mA and a meter on the base reads I_B = 0.05 mA — but the emitter meter is broken. Find I_E, verify the ledger identity, and state α and β.',
        solution: [
          'Sol. Rebuild the missing reading from conservation, then name both gains.',
          'Take the ledger: I_E = I_B + I_C = 0.05 + 4.95 = 5.0 mA.',
          'Now, verify it: the three readings obey 5.0 = 0.05 + 4.95 exactly — nothing created, nothing destroyed.',
          'Now, the gains: α = I_C/I_E = 4.95/5.0 = 0.99 and β = I_C/I_B = 4.95/0.05 = 99.',
          'Check the pairing: the base share I_B/I_E = 0.05/5.0 = 0.01, and α + 0.01 = 1 — the share books balance.',
          'Hence I_E = 5.0 mA, α = 0.99, β = 99 — the emitter meter was never needed.',
        ],
        answer: 'I_E = 5.0 mA (0.05 + 4.95); α = 0.99; β = 99 — conservation replaced the broken meter',
      },
      {
        q: 'exam-style (NEET register): For the worked line, decide the neighborhood of the Q-point at V_CE = 6.0 V, I_C = 4.0 mA. State the three-region test with numbers, and explain why an amplifier refuses the other two neighborhoods.',
        solution: [
          'Sol. Test the Q against the three neighborhoods, then defend the choice.',
          'Take the test: the knee zone (saturation) hugs the I_C axis where curves climb; cutoff hugs the V_CE axis where I_B = 0; active is the flat shelf between them.',
          'Now, the numbers: 6.0 V is many times the sub-volt knee and 4.0 mA is far below the 10 mA saturation end, while the point obeys 4/10 + 6/10 = 1 on the line.',
          'Now, the verdict: comfortably clear of both axes — the Q rests in the active region.',
          'Check the refusals: park on the knee and the signal crashes into saturation on one swing; park near cutoff and it crashes into shutdown on the other — the flat shelf alone amplifies faithfully.',
          'Hence the Q at 6.0 V, 4.0 mA is active, and the amplifier stays there for the headroom on both sides.',
        ],
        answer: '6.0 V far past the knee, 4.0 mA far below the 10 mA end, 4/10 + 6/10 = 1 on the line — active region, the only shelf with swing room on both sides',
      },
    ] },
    { level: 'L6', questions: [
      {
        q: 'Derive the bridge from scratch: starting only from the ledger I_E = I_B + I_C, prove β = α/(1−α) and its reverse door α = β/(β+1), then verify both with α = 0.99.',
        solution: [
          'Sol. Two divisions of one ledger build the whole bridge.',
          'Take the first division: divide the ledger by I_B to get I_E/I_B = 1 + I_C/I_B, and read off β + 1 = I_E/I_B.',
          'Now, the second: divide the same ledger by I_E to get I_B/I_E + I_C/I_E = 1, and read off I_B/I_E = 1 − α.',
          'Now, combine: β + 1 = I_E/I_B = 1/(1 − α), so β = 1/(1 − α) − 1 = α/(1 − α).',
          'Now, invert: β + 1 = (β + 1)/(β + 1) rearranged gives α = β/(β + 1) — the reverse door.',
          'Check the worked value: α = 0.99 gives β = 0.99/0.01 = 99, and 99/100 = 0.99 comes back — both doors verified.',
          'Hence β = α/(1−α) and α = β/(β+1), built from the ledger alone.',
        ],
        answer: 'β + 1 = I_E/I_B = 1/(1 − α) gives β = α/(1−α); inverting gives α = β/(β+1) — verified at α = 0.99 → β = 99',
        figures: [{ svg: m7FSolMap(), caption: 'The solution picture: the two doors of the ledger — α = I_C/I_E and β = I_C/I_B — joined by the bridge β = α/(1−α), worked at α = 0.99 → β = 99.' }],
      },
      {
        q: "Show that the load line's slope must be −1/R_C, first by algebra and second by the two ends, and compute the slope for R_C = 1 kΩ.",
        solution: [
          'Sol. One equation, two readings of the same tilt.',
          'Take the algebra: the loop rule V_CE = V_CC − I_C·R_C is linear in I_C with slope −R_C when V_CE is plotted against I_C, so plotting I_C against V_CE flips the axes and gives slope −1/R_C.',
          'Now, by the ends: the line joins (V_CE = 0, I_C = V_CC/R_C) to (V_CE = V_CC, I_C = 0).',
          'Now, the two-point slope: (0 − V_CC/R_C)/(V_CC − 0) = −1/R_C — the supply cancels, leaving only the resistor.',
          'Check the worked line: R_C = 1 kΩ gives slope −1/(1000 Ω) = −1 mA per volt, matching (0 − 10 mA)/(10 V − 0).',
          'Hence the slope is −1/R_C, set by the resistor alone: −1 mA per volt at 1 kΩ.',
        ],
        answer: 'slope = −1/R_C by algebra and by the two ends — −1 mA per volt for R_C = 1 kΩ; the supply sets the reach, the resistor sets the tilt',
      },
    ] },
  ] },
]

/* ------------------------------------------------------------------ */
/* the lesson assembly                                                 */
/* ------------------------------------------------------------------ */
const lessonMod7F: Lesson = {
  id: 'mod-current-gains-in-a-transistor',
  number: '7.6',
  title: 'Current Gains in a Transistor',
  concepts: [
    'the current ledger I_E = I_B + I_C',
    'α = I_C/I_E, the share gain',
    'β = I_C/I_B, the multiple gain',
    'the bridge β = α/(1−α)',
    'the base-fraction ladder 49/99/199',
    'the CE output characteristics family',
    'the load line and the Q-point',
    'I_C(sat) = V_CC/R_C and V_CE(off) = V_CC',
  ],
  objectives: [
    'run the current ledger I_E = I_B + I_C from any two of the three currents, meter by meter',
    'compute α and β from one split and convert across the bridge in both directions',
    'climb the base-fraction ladder — 2% gives 49, 1% gives 99, 0.5% gives 199 — and dodge the 2%-of-I_C trap (50)',
    'read the CE output family: the saturation knee, the flat active region, the cutoff floor',
    'draw a load line from V_CC and R_C, place the Q-point (10 V and 1 kΩ rest at 6.0 V, 4.0 mA) and test its region',
  ],
  prerequisites: ['mod-three-configurations-of-a-transistor'],
  sources: ['openstax-up3-semiconductors', 'jee-main-2026-syllabus', 'neet-2026-syllabus', 'codata-2018'],
  blocks: [...m7Fb1, ...m7Fb2, ...m7Fb3, ...m7Fb4, ...m7Fb5, ...m7Fb6, ...m7Fb7, ...m7Fb8],
}

export { lessonMod7F }
