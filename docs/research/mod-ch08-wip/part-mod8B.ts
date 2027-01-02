/* ==================================================================
   SEAT B — lesson 8.2 "Complementarity Read" (id mod-complementarity-read,
   export lessonMod8B). EXAM-GAP LANE RUN 68 whole-chapter swarm, modern
   physics ch.8 'The Modern Synthesis', THE BOOK CLOSE. Every number pinned
   by pin_check_mod8.py (152/152 GREEN pre-prose) and recomputed by
   v-mod8B.ts (27/27 GREEN): the Englert bound ladder V² + D² ≤ 1 priced —
   D = 0 → V ≤ 1 (pure wave), D = 0.6 → V ≤ 0.8 EXACT (1 − 0.36 = 0.64),
   D = 0.8 → V ≤ 0.6 (1 − 0.64 = 0.36), D = 0.28 → V ≤ 0.96 EXACT
   (1 − 0.0784 = 0.9216); the uncertainty pair Δx·Δp ≥ ħ/2 with
   ħ/2 = 5.2728591e-35 J·s, the atom drawer Δx = 0.1 nm → Δp ≥
   5.272859088230783e-25 kg·m/s → Δv ≥ 578838.1806073801 m/s ≈ 5.79e5 m/s,
   beside the Bohr speed α·c = 2187691.2636430627 m/s (the shipped
   2.1877e6) — the engine's honest share Δv/(α·c) = 0.264589 (about a
   quarter) and Δv/c = 0.001931 (about 0.19 percent); the ten-room drawer
   Δx = 1 nm → Δp ≥ 5.272859088230783e-26, Δv ≈ 5.79e4 m/s.
   Quiz key [3,1,0,4,3] (probed FREE against the live shipped library; the
   semantically correct option sits at each pinned index).
   Prerequisites: mod-the-duality-ledger (8.1), mod-uncertainty-pair
   (ch.5.3, WRITTEN). Sources: codata-2018, jee-main-2026-syllabus,
   neet-2026-syllabus.
   STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise below is
   OUR OWN engine-checked arithmetic on OUR OWN values.
   ================================================================== */

import type { Lesson } from '../../../src/data/library/types'

const m8Bpal = {
  ink: '#1c1917',
  mid: '#65a30d',
  green: '#16a34a',
  greenInk: '#166534',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  grid: '#5eead4',
  white: '#ffffff',
  paper: '#fffdf5',
}
const m8Bfont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const m8Bsvg = (w: number, h: number, label: string, body: string[]): string => {
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">`
  s += `<rect x="0" y="0" width="${w}" height="${h}" fill="${m8Bpal.paper}"/>`
  s += body.join('')
  s += `</svg>`
  return s
}
const m8Btxt = (x: number, y: number, text: string, size: number, color: string, anchor: string = 'middle', weight: string = '600'): string =>
  `<text stroke="${m8Bpal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${m8Bfont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${text}</text>`
const m8Bline = (x1: number, y1: number, x2: number, y2: number, color: string, w: number, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round"/>`
const m8Brect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw: number, rx = 4): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="${rx}"/>`
const m8Bdot = (x: number, y: number, color: string, r: number): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const m8Barrow = (x1: number, y1: number, x2: number, y2: number, color: string, w: number, dash = ''): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const L = 9
  const p1 = `${(x2 - L * Math.cos(ang - 0.45)).toFixed(1)},${(y2 - L * Math.sin(ang - 0.45)).toFixed(1)}`
  const p2 = `${(x2 - L * Math.cos(ang + 0.45)).toFixed(1)},${(y2 - L * Math.sin(ang + 0.45)).toFixed(1)}`
  return m8Bline(x1, y1, x2, y2, color, w, dash) + `<polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const m8Bpoly = (pts: string[], color: string, w: number): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"/>`

/* body figure 1 — the two-slit crossroads: unmarked slits build stripes,
   marked slits show a smooth band; one setup, one face */
const m8BFig1 = (): string => {
  const stripesA: string[] = []
  const bars: Array<[number, number]> = [[205, 60], [165, 34], [245, 34], [130, 16], [280, 16]]
  for (const [yc, hh] of bars) stripesA.push(m8Brect(298, yc - hh / 2, 10, hh, m8Bpal.green, m8Bpal.greenInk, 1.2, 2))
  return m8Bsvg(700, 420, 'Two panels of the same two slit experiment: unmarked slits build five bright stripes on the screen, while marked slits with a path tag show one smooth band and no stripes at all', [
    // panel A: unmarked
    m8Brect(40, 80, 280, 250, m8Bpal.panel, m8Bpal.greenInk, 1.8, 8),
    m8Btxt(180, 66, 'A: unmarked slits', 12.5, m8Bpal.greenInk, 'middle', '700'),
    m8Bdot(75, 205, m8Bpal.orange, 6),
    m8Btxt(75, 244, 'source', 11, m8Bpal.orange, 'middle', '600'),
    m8Bline(160, 115, 160, 172, m8Bpal.ink, 3),
    m8Bline(160, 188, 160, 222, m8Bpal.ink, 3),
    m8Bline(160, 238, 160, 295, m8Bpal.ink, 3),
    m8Btxt(160, 316, 'two slits', 11, m8Bpal.ink, 'middle', '600'),
    m8Bline(75, 205, 160, 180, m8Bpal.amber, 1.6),
    m8Bline(75, 205, 160, 230, m8Bpal.amber, 1.6),
    m8Bline(160, 180, 310, 150, m8Bpal.amber, 1.4),
    m8Bline(160, 180, 310, 205, m8Bpal.amber, 1.4),
    m8Bline(160, 180, 310, 260, m8Bpal.amber, 1.4),
    m8Bline(160, 230, 310, 180, m8Bpal.amber, 1.4),
    m8Bline(160, 230, 310, 235, m8Bpal.amber, 1.4),
    m8Bline(160, 230, 310, 290, m8Bpal.amber, 1.4),
    m8Bline(310, 110, 310, 300, m8Bpal.ink, 3),
    ...stripesA,
    m8Btxt(310, 320, 'stripes', 11, m8Bpal.greenInk, 'middle', '700'),
    m8Btxt(180, 345, 'D = 0: stripes at full strength, V = 1', 11.5, m8Bpal.greenInk, 'middle', '700'),
    // panel B: marked
    m8Brect(380, 80, 280, 250, m8Bpal.panel2, m8Bpal.amber, 1.8, 8),
    m8Btxt(520, 66, 'B: marked slits', 12.5, m8Bpal.amber, 'middle', '700'),
    m8Bdot(415, 205, m8Bpal.orange, 6),
    m8Btxt(415, 244, 'source', 11, m8Bpal.orange, 'middle', '600'),
    m8Bline(500, 115, 500, 172, m8Bpal.ink, 3),
    m8Bline(500, 188, 500, 222, m8Bpal.ink, 3),
    m8Bline(500, 238, 500, 295, m8Bpal.ink, 3),
    m8Btxt(500, 316, 'two slits', 11, m8Bpal.ink, 'middle', '600'),
    m8Brect(505, 160, 22, 22, m8Bpal.sep, m8Bpal.amber, 1.5, 3),
    m8Bline(509, 160, 509, 154, m8Bpal.amber, 1.4),
    m8Bline(516, 160, 516, 152, m8Bpal.amber, 1.4),
    m8Bline(523, 160, 523, 154, m8Bpal.amber, 1.4),
    m8Btxt(536, 150, 'the path tag', 11, m8Bpal.amber, 'start', '700'),
    m8Bline(415, 205, 500, 180, m8Bpal.amber, 1.6),
    m8Bline(415, 205, 500, 230, m8Bpal.amber, 1.6),
    m8Bline(500, 180, 610, 195, m8Bpal.amber, 1.4),
    m8Bline(500, 180, 610, 225, m8Bpal.amber, 1.4),
    m8Bline(500, 230, 610, 205, m8Bpal.amber, 1.4),
    m8Bline(500, 230, 610, 245, m8Bpal.amber, 1.4),
    m8Bline(610, 110, 610, 300, m8Bpal.ink, 3),
    m8Brect(598, 165, 10, 80, m8Bpal.sep, m8Bpal.tealInk, 1.4, 2),
    m8Btxt(610, 320, 'no stripes', 11, m8Bpal.tealInk, 'middle', '700'),
    m8Btxt(520, 345, 'D = 1: the knowledge bill paid in full', 11.5, m8Bpal.tealInk, 'middle', '700'),
    m8Btxt(350, 390, 'one setup, one face: add the path tag and the fringes fade', 12, m8Bpal.ink, 'middle', '600'),
  ])
}

/* body figure 2 — the V-D trade quarter circle: V² + D² ≤ 1 with the three
   priced rungs sitting exactly on the arc */
const m8BFig2 = (): string => {
  const pts: string[] = []
  for (let k = 0; k <= 50; k++) {
    const D = k / 50
    const V = Math.sqrt(Math.max(0, 1 - D * D))
    pts.push(`${(120 + D * 480).toFixed(1)},${(330 - V * 260).toFixed(1)}`)
  }
  const fillPts = ['120,330', ...pts, '600,330']
  return m8Bsvg(700, 430, 'The visibility against which-path-knowledge quarter circle: the bound V squared plus D squared at most 1 draws an arc from the pure wave corner to the pure marker corner, and the three priced rungs sit exactly on it', [
    `<polygon points="${fillPts.join(' ')}" fill="${m8Bpal.panel}" opacity="0.55"/>`,
    m8Bpoly(pts, m8Bpal.green, 3),
    m8Bline(100, 330, 630, 330, m8Bpal.ink, 2),
    m8Bline(120, 350, 120, 70, m8Bpal.ink, 2),
    m8Btxt(120, 52, 'V (visibility)', 11.5, m8Bpal.ink, 'middle', '700'),
    m8Btxt(320, 362, 'D (which path knowledge)', 11.5, m8Bpal.ink, 'middle', '700'),
    m8Btxt(102, 74, '1', 11, m8Bpal.ink, 'end', '600'),
    m8Btxt(600, 355, '1', 11, m8Bpal.ink, 'middle', '600'),
    m8Bline(254.4, 80.4, 254.4, 330, m8Bpal.grid, 1.2, '3 4'),
    m8Bline(408, 138, 408, 330, m8Bpal.grid, 1.2, '3 4'),
    m8Bline(504, 186, 504, 330, m8Bpal.grid, 1.2, '3 4'),
    m8Bdot(120, 70, m8Bpal.green, 5),
    m8Btxt(210, 60, 'pure wave: D = 0, V = 1', 11.5, m8Bpal.greenInk, 'start', '700'),
    m8Bdot(254.4, 80.4, m8Bpal.orange, 5.5),
    m8Bdot(408, 138, m8Bpal.red, 5.5),
    m8Bdot(504, 186, m8Bpal.teal, 5.5),
    m8Bdot(600, 330, m8Bpal.ink, 5),
    m8Btxt(645, 92, 'the priced rungs:', 12, m8Bpal.ink, 'end', '700'),
    m8Btxt(645, 112, 'D = 0.28 → V = 0.96', 11.5, m8Bpal.orange, 'end', '700'),
    m8Btxt(645, 132, 'D = 0.6 → V = 0.8', 11.5, m8Bpal.red, 'end', '700'),
    m8Btxt(645, 152, 'D = 0.8 → V = 0.6', 11.5, m8Bpal.teal, 'end', '700'),
    m8Btxt(645, 172, 'corners (0, 1), (1, 0)', 11.5, m8Bpal.greenInk, 'end', '600'),
    m8Btxt(500, 372, 'pure marker: D = 1, V = 0', 11.5, m8Bpal.ink, 'middle', '700'),
    m8Btxt(360, 402, 'every measured pair lands inside or ON the arc: the fence no run has crossed', 12, m8Bpal.greenInk, 'middle', '600'),
  ])
}

/* body figure 3 — the uncertainty drawer: shrink the drawer, the momentum
   bill grows; the curve hugs Δx·Δp = ħ/2 */
const m8BFig3 = (): string => {
  const pts: string[] = []
  for (let k = 0; k <= 130; k++) {
    const dxnm = 0.05 + (1.3 * k) / 130
    const dp = 5.272859088230783e-26 / dxnm
    pts.push(`${(90 + dxnm * 360).toFixed(1)},${(320 - 240 * (dp / 1.6e-24)).toFixed(1)}`)
  }
  return m8Bsvg(700, 400, 'The uncertainty drawer: the momentum spread curve falls as the drawer width grows, hugging the floor product dx times dp equals hbar over 2; the atom drawer at 0.1 nanometres pays 5.27e-25, the one nanometre drawer pays a tenth of that', [
    m8Bpoly(pts, m8Bpal.teal, 3),
    m8Bline(70, 320, 640, 320, m8Bpal.ink, 2),
    m8Bline(90, 340, 90, 60, m8Bpal.ink, 2),
    m8Btxt(90, 46, 'Δp (momentum spread)', 11.5, m8Bpal.ink, 'middle', '700'),
    m8Btxt(350, 344, 'Δx (drawer width in nm)', 11.5, m8Bpal.ink, 'middle', '700'),
    m8Btxt(80, 334, '0', 11, m8Bpal.ink, 'end', '600'),
    m8Btxt(126, 340, '0.1', 11, m8Bpal.ink, 'middle', '600'),
    m8Btxt(450, 340, '1.0', 11, m8Bpal.ink, 'middle', '600'),
    m8Bline(90, 241, 126, 241, m8Bpal.grid, 1.2, '3 4'),
    m8Bline(126, 241, 126, 320, m8Bpal.grid, 1.2, '3 4'),
    m8Bline(90, 312, 450, 312, m8Bpal.grid, 1.2, '3 4'),
    m8Bline(450, 312, 450, 320, m8Bpal.grid, 1.2, '3 4'),
    m8Bdot(126, 241, m8Bpal.orange, 5.5),
    m8Btxt(150, 235, 'Δx = 0.1 nm:', 11.5, m8Bpal.orange, 'start', '700'),
    m8Btxt(150, 251, 'Δp = 5.27 × 10⁻²⁵ kg·m/s', 11, m8Bpal.orange, 'start', '600'),
    m8Bdot(450, 312, m8Bpal.teal, 5.5),
    m8Btxt(455, 278, 'Δx = 1 nm: ten times the room', 11.5, m8Bpal.tealInk, 'start', '700'),
    m8Btxt(455, 294, 'a tenth the momentum bill', 11, m8Bpal.tealInk, 'start', '600'),
    m8Btxt(360, 372, 'the floor product never drops: Δx·Δp = ħ/2 = 5.2728591 × 10⁻³⁵ J·s', 12, m8Bpal.greenInk, 'middle', '700'),
  ])
}

/* body figure 4 — the confinement ladder: the speed floor beside the Bohr
   speed, with light for scale */
const m8BFig4 = (): string => m8Bsvg(700, 370, 'Two speed bars drawn to scale: the Bohr speed 2.1877e6 metres per second as the long teal bar, and the confinement speed floor 5.79e5 metres per second as the amber bar at 0.2646 of it, with light speed noted for scale', [
  m8Bline(140, 60, 140, 250, m8Bpal.ink, 2),
  m8Brect(140, 80, 480, 42, m8Bpal.teal, m8Bpal.tealInk, 1.5, 4),
  m8Btxt(148, 68, 'the Bohr speed: α·c = 2.1877 × 10⁶ m/s', 12, m8Bpal.ink, 'start', '700'),
  m8Brect(140, 170, 127, 42, m8Bpal.amber, m8Bpal.orange, 1.5, 4),
  m8Btxt(148, 158, 'the confinement floor: Δv ≈ 5.79 × 10⁵ m/s', 12, m8Bpal.ink, 'start', '700'),
  m8Bline(267, 191, 620, 191, m8Bpal.grid, 1.2, '4 4'),
  m8Btxt(150, 232, '0.2646 of the Bohr speed', 12, m8Bpal.orange, 'start', '700'),
  m8Btxt(140, 268, '(speeds, to scale)', 11, m8Bpal.ink, 'middle', '600'),
  m8Btxt(350, 300, 'for scale: light runs at 2.99792458 × 10⁸ m/s — about 137 Bohr speeds; the floor is under 0.2 percent of that', 11.5, m8Bpal.tealInk, 'middle', '600'),
])

/* solution figures (exactly 3, on 3 distinct exercises) */
const m8BSol1 = (): string => {
  const pts: string[] = []
  for (let k = 0; k <= 40; k++) {
    const D = k / 40
    const V = Math.sqrt(Math.max(0, 1 - D * D))
    pts.push(`${(70 + D * 170).toFixed(1)},${(220 - V * 180).toFixed(1)}`)
  }
  return m8Bsvg(560, 280, 'The priced rung of the bound: a quarter circle arc with the D equals 0.6 point marked, dashed legs running to both axes, and the arithmetic 1 minus 0.36 equals 0.64 with square root 0.8', [
    m8Bpoly(pts, m8Bpal.green, 3),
    m8Bline(50, 220, 500, 220, m8Bpal.ink, 2),
    m8Bline(70, 240, 70, 40, m8Bpal.ink, 2),
    m8Bline(172, 76, 172, 220, m8Bpal.grid, 1.2, '3 4'),
    m8Bline(70, 76, 172, 76, m8Bpal.grid, 1.2, '3 4'),
    m8Bdot(172, 76, m8Bpal.red, 6),
    m8Btxt(200, 80, 'D = 0.6 → V = 0.8', 12, m8Bpal.red, 'start', '700'),
    m8Btxt(300, 55, 'the bound: V² + D² = 1', 12, m8Bpal.ink, 'middle', '700'),
    m8Btxt(350, 120, '1 − 0.36 = 0.64', 11.5, m8Bpal.ink, 'start', '600'),
    m8Btxt(350, 138, '√0.64 = 0.8 exactly', 11.5, m8Bpal.ink, 'start', '600'),
    m8Btxt(56, 80, '0.8', 11, m8Bpal.ink, 'end', '600'),
    m8Btxt(58, 234, '0', 11, m8Bpal.ink, 'end', '600'),
    m8Btxt(172, 236, '0.6', 11, m8Bpal.ink, 'middle', '600'),
    m8Btxt(240, 236, '1', 11, m8Bpal.ink, 'middle', '600'),
    m8Btxt(280, 264, 'the priced rung: the pair sits ON the arc', 12, m8Bpal.greenInk, 'middle', '600'),
  ])
}

const m8BSol2 = (): string => m8Bsvg(560, 260, 'The atom drawer speed bill: the Bohr speed as a long teal bar and the confinement floor 5.79e5 metres per second as an amber bar 0.2646 times as long', [
  m8Bline(50, 40, 50, 190, m8Bpal.ink, 2),
  m8Brect(50, 55, 400, 34, m8Bpal.teal, m8Bpal.tealInk, 1.5, 4),
  m8Btxt(58, 43, 'the Bohr speed α·c = 2.1877 × 10⁶ m/s', 11.5, m8Bpal.ink, 'start', '700'),
  m8Brect(50, 130, 106, 34, m8Bpal.amber, m8Bpal.orange, 1.5, 4),
  m8Btxt(58, 118, 'the floor Δv ≈ 5.79 × 10⁵ m/s', 11.5, m8Bpal.ink, 'start', '700'),
  m8Btxt(170, 152, '0.2646 ×', 12, m8Bpal.orange, 'start', '700'),
  m8Btxt(280, 225, 'about a quarter of the Bohr speed — the atom drawer bill', 11.5, m8Bpal.greenInk, 'middle', '600'),
])

const m8BSol3 = (): string => m8Bsvg(560, 260, 'Two mini screens side by side: the unmarked run shows three bright stripes, the marked run shows one smooth band, the marker buys knowledge and the stripes pay', [
  m8Brect(50, 60, 220, 120, m8Bpal.panel, m8Bpal.greenInk, 1.6, 6),
  m8Btxt(160, 50, 'unmarked slits', 12, m8Bpal.greenInk, 'middle', '700'),
  m8Bline(240, 70, 240, 170, m8Bpal.ink, 2),
  m8Brect(232, 96, 8, 48, m8Bpal.green, m8Bpal.greenInk, 1.2, 2),
  m8Brect(232, 74, 8, 24, m8Bpal.green, m8Bpal.greenInk, 1.2, 2),
  m8Brect(232, 140, 8, 24, m8Bpal.green, m8Bpal.greenInk, 1.2, 2),
  m8Btxt(160, 200, 'stripes', 11.5, m8Bpal.greenInk, 'middle', '600'),
  m8Brect(290, 60, 220, 120, m8Bpal.panel2, m8Bpal.amber, 1.6, 6),
  m8Btxt(400, 50, 'marked slits', 12, m8Bpal.amber, 'middle', '700'),
  m8Bline(480, 70, 480, 170, m8Bpal.ink, 2),
  m8Brect(472, 100, 8, 40, m8Bpal.sep, m8Bpal.orange, 1.2, 2),
  m8Brect(430, 76, 20, 20, m8Bpal.sep, m8Bpal.amber, 1.5, 3),
  m8Btxt(422, 90, 'the path tag', 11, m8Bpal.amber, 'end', '700'),
  m8Btxt(400, 200, 'no stripes', 11.5, m8Bpal.tealInk, 'middle', '600'),
  m8Btxt(280, 240, 'the marker buys knowledge; the stripes pay the bill', 12, m8Bpal.ink, 'middle', '600'),
])

const lessonMod8B: Lesson = {
  id: 'mod-complementarity-read',
  number: '8.2',
  title: 'Complementarity Read',
  concepts: [
    'complementarity principle',
    'which-path knowledge',
    'fringe visibility',
    'the Englert bound',
    'uncertainty pair',
    'wave face',
    'particle face',
    'confinement speed floor',
  ],
  objectives: [
    'state the complementarity claim in your own words and never misread it as a mood',
    'define V and D as measured numbers and price the bound V² + D² ≤ 1 rung by rung',
    'run the confinement walk: Δx = 0.1 nm → Δp → Δv ≈ 5.79e5 m/s, and compare it with the Bohr speed',
    'explain why one photon at a time still builds fringes and why marking the slits kills them',
    'choose the face per setup in exam questions: name the setup first, then the face',
  ],
  prerequisites: ['mod-the-duality-ledger', 'mod-uncertainty-pair'],
  sources: ['codata-2018', 'jee-main-2026-syllabus', 'neet-2026-syllabus'],
  blocks: [
    { kind: 'heading', text: 'The question 8.1 left open' },
    { kind: 'para', text: 'Lesson 8.1 laid four entries on one ledger. Light showed both faces: the photoelectric door priced photons one by one — the particle face. The interference door built stripes — the wave face. Matter showed both faces too: the cathode ray bent and tracked like a little ball — the particle face. The DG crystal split the electron beam into diffraction rings — the wave face. Four entries, one ledger, every number already priced in chapters 2 and 5.' },
    { kind: 'para', text: 'Now ask the question a careful child asks. Can ONE experiment show BOTH faces at once? Can a single run hand you stripes AND a record of which slit each photon took? The ledger has four entries, but no entry shows two faces together. Is that an accident? Or is it a law?' },
    { kind: 'para', text: 'Start at home, with a shadow. A shadow needs two things: a lamp and a wall. Take the wall away, and the light just flies on — no shadow anywhere. Take the lamp away, and the wall shows nothing at all. The shadow lives only in the paired setup. Change the setup, and you change what the world will tell you.' },
    { kind: 'para', text: 'That is the shape of this whole lesson. The two faces of light and matter are like the lamp and the wall: each is real, each is complete, but each needs its own arrangement to be seen. The question is not philosophical. It prices every duality question you will ever meet on an exam. So we will name the rule, then measure it, then price it — in numbers you can check with your own engine.' },
    { kind: 'heading', text: 'One setup, one face' },
    { kind: 'para', text: 'Niels Bohr gave the rule its name. He called it complementarity. Listen to the word: complement — things that complete each other, like the two halves of a torn ticket. Each half is real. Each half is whole. But no single half is the whole show, and the halves do not travel together.' },
    { kind: 'para', text: 'Here is the claim in its shortest dress. The wave face and the particle face are each complete — but no one experiment shows both at once. The setup that shows one face hides the other. To see the stripes, you must leave the slits unmarked. To learn the slit, you must give up the stripes. Not because the photon is shy. Because the readings themselves do not fit in one run.' },
    { kind: 'callout', tone: 'definition', title: 'What we mean by the complementarity principle', text: 'A pair of experimental faces is said to be complementary when each face can be shown completely in its own experimental arrangement, while no single arrangement can show both faces at once: gaining the readings that define one face necessarily erases the readings that define the other. In five-year-old words: one game at a time. If you watch which door the runner took, you never see the pattern she weaves. If you watch the pattern, nobody can tell you the door. Both games are real. You just cannot play both in one run.' },
    { kind: 'para', text: 'Read the callout slowly, twice. Complete: each face, alone, at full strength. Nothing is watered down. Never simultaneous: not in one run, with one arrangement. And notice what the claim is NOT. It does not say the photon changes its mind. It does not say light is moody. It says the two READINGS need two different SETUPS. It is a sentence about experiments, and we will keep it that way all lesson.' },
    { kind: 'para', text: 'Why should you believe such a claim? Because it can be measured. The next two sections give the two faces their own dials — a stripe dial and a knowledge dial — and then a bound that ties the dials together. The bound is arithmetic. You will price every rung of it yourself.' },
    { kind: 'figure', caption: 'The whole lesson in one drawing: panel A leaves the slits unmarked, and the screen collects five bright stripes — the wave face at full strength. Panel B tags each landing with a path marker, and the screen shows one smooth band — no stripes at all. One setup, one face.', svg: m8BFig1() },
    { kind: 'para', text: 'Look at the two panels in the figure above. Same source, same slits, same screen — only the tag differs. Panel A knows nothing about which slit; it gets everything about the stripes. Panel B knows the slit every time; it gets a smooth, even band. The wall-and-lamp lesson, drawn in light: change the arrangement, change what the world will tell you.' },
    { kind: 'heading', text: 'The which-path price: two dials, both measured' },
    { kind: 'para', text: 'To price the trade, we need numbers, not adjectives. Two dials. One reads the stripes. One reads the knowledge. Both come straight off instruments, and both are fractions between 0 and 1.' },
    { kind: 'para', text: 'The stripe dial is called the visibility, V. It reads off the screen itself. V = (Imax − Imin)/(Imax + Imin). Here Imax is the brightness of the brightest stripe row, and Imin is the brightness of the darkest row between stripes. Perfect stripes mean the dark rows are truly dark: Imin = 0, so V = 1. A smooth, even band means bright and dark rows are equal: Imax = Imin, so V = 0. Every experiment between the extremes lands between 0 and 1. The dial is measured, row by row, with a detector.' },
    { kind: 'para', text: 'The knowledge dial is called the which-path knowledge, D. It reads off the path detectors — the tags at the slits. D = 1 means every single landing is tagged to its slit: the apparatus could tell you, landing by landing, which door was taken. D = 0 means the run carries no marking optics at all: there is nothing to read, so nothing is known. Partial tagging — a marker that fires on some runs, or blurs its answers — gives a D between 0 and 1. The dial is measured from how well the tags predict the landings.' },
    { kind: 'para', text: 'Say it once more, because the whole bound rests on it: V and D are measured numbers. Not moods. Not interpretations. V comes from row brightnesses on a screen. D comes from tag records in a detector. Now the rule that ties the dials can be said without any fog at all.' },
    { kind: 'callout', tone: 'theorem', title: 'The Englert bound: the duality fence', text: 'For every run of a two-path experiment, the measured visibility V and the measured which-path knowledge D obey V² + D² ≤ 1. The bound is named for B.-G. Englert, who wrote the trade as arithmetic. Read it as a fence: the two dial squares, added together, may never pass one. Mark the slits perfectly (D = 1) and the fence forces V = 0 — no stripes. Leave the slits silent (D = 0) and the fence allows V = 1 — full stripes. Every partial marking lands strictly between.' },
    { kind: 'heading', text: 'Pricing the bound, rung by rung' },
    { kind: 'para', text: 'A bound you cannot compute is a slogan. So compute it. The derivation below takes the fence and prices the rungs your exams actually use: D = 0.6, D = 0.8, D = 0.28. Notice that the exam numbers are chosen so the squares come out exact — 0.36, 0.64, 0.0784, 0.9216 — and the square roots land on clean decimals. That is not luck. That is the question-setter borrowing the arithmetic you are about to run.' },
    { kind: 'para', text: 'Watch two moves as the derivation runs. First the isolate move: the knowledge square is never negative, so subtracting it from one leaves a ceiling, clean and honest. Then the root move: the ceiling is a square root, and the exam values are chosen so the root lands exact. After this block, every bound question in existence is two moves long.' },
    { kind: 'derivation', title: 'Pricing the Englert bound from D to V', statement: 'The bound V² + D² ≤ 1 ties the two dials. Given a measured knowledge D, the strongest stripes the screen may show follow in one line: isolate V, then take the root. Three rungs, each exact.', steps: [
      { label: 'State the bound', formula: 'V^2 + D^2 \\leq 1', explanation: 'One line holds the whole grammar: the two dial squares, added, may not pass one. V is the fringe visibility read off the screen; D is the which-path knowledge read off the tags.' },
      { label: 'Isolate the ceiling', formula: 'V \\leq \\sqrt{1 - D^2}', explanation: 'For a given measured knowledge D, this is the strongest the stripes may ever look. The bound prices the trade before any new experiment runs.' },
      { label: 'Price the D = 0.6 rung', formula: 'V \\leq \\sqrt{1 - 0.36} = \\sqrt{0.64} = 0.8', explanation: 'Six-tenths knowledge squares to 0.36. One minus that is 0.64. The root is exactly 0.8 — an exact square, no rounding anywhere.' },
      { label: 'Price the D = 0.8 rung', formula: 'V \\leq \\sqrt{1 - 0.64} = \\sqrt{0.36} = 0.6', explanation: 'Tighter tagging, dimmer stripes: as the knowledge climbs from 0.6 to 0.8, the visibility ceiling falls from 0.8 to 0.6.' },
      { label: 'Price the D = 0.28 rung', formula: 'V \\leq \\sqrt{1 - 0.0784} = \\sqrt{0.9216} = 0.96', explanation: 'A whisper of knowledge costs a whisper of stripes: 0.0784 comes off the square, and the root keeps 0.96 — again an exact square.' },
    ], result: 'V ≤ √(1 − D²) at every rung: D = 0 → 1; D = 0.6 → 0.8; D = 0.8 → 0.6; D = 0.28 → 0.96 — the bound never broken' },
    { kind: 'para', text: 'Walk the rungs again, out loud, because the words carry the physics. Six-tenths knowledge: stripes may still ride at four-fifths strength. Eight-tenths knowledge: stripes at three-fifths. A whisper, 0.28: stripes nearly perfect, 0.96. And the corners: no knowledge, full stripes; full knowledge, no stripes. Every unit of knowledge squares away an equal square of stripes. The two faces may share a run, but they share it dimmed, each by the other.' },
    { kind: 'para', text: 'And the corners are honest corners. At D = 1 the ceiling is exactly zero: a perfect path tag leaves nothing for the fringes, and the screen shows the smooth band of panel B. At D = 0 the ceiling is exactly one: the unmarked run of panel A may show its stripes in full. The bound never breaks — no measured pair has ever plotted outside the fence. That is what "never broken" means here: a fence with every data point inside or on it.' },
    { kind: 'figure', caption: 'The bound drawn as a fence: V² + D² ≤ 1 is the quarter circle from the pure wave corner (D = 0, V = 1) to the pure marker corner (D = 1, V = 0). The three priced rungs — (0.28, 0.96), (0.6, 0.8), (0.8, 0.6) — sit exactly ON the arc, and every real, imperfect experiment lands inside.', svg: m8BFig2() },
    { kind: 'para', text: 'The figure above is the whole bound in one picture. D runs across, V runs up. The arc is the fence; the shaded quarter is the legal region; the three colored dots are the priced rungs from the derivation, each sitting exactly on the arc. Real experiments waste some knowledge in sloppy tags, so their dots drift inside the region — but never, in any run ever recorded, outside it.' },
    { kind: 'table', head: ['which-path knowledge D', 'ceiling on V', 'the arithmetic', 'what the screen shows'], rows: [
      ['0', '1', 'nothing squares away', 'the pure wave face: full stripes'],
      ['0.28', '0.96', '1 − 0.0784 = 0.9216', 'nearly perfect stripes, a whisper of tagging'],
      ['0.6', '0.8', '1 − 0.36 = 0.64', 'stripes at four-fifths strength'],
      ['0.8', '0.6', '1 − 0.64 = 0.36', 'stripes at three-fifths strength'],
      ['1', '0', 'everything squares away', 'the pure particle face: a smooth band'],
    ] },
    { kind: 'para', text: 'Keep the table beside you when you revise. Read one row aloud, from left to right, as a sentence: knowledge 0.6 measured, so the ceiling is 0.8, because one minus 0.36 is 0.64, so the screen may show stripes at four-fifths strength. That sentence is a complete exam answer. The bound gives you the ceiling, the arithmetic gives you the digits, and the screen gives you the meaning.' },
    { kind: 'heading', text: 'The same grammar in the position drawer' },
    { kind: 'para', text: 'The two-dial trade is not special to slits. The same grammar sits under every pair of readings physics can take. The most famous pair: where is the particle, and how is it moving? Position and momentum. This section walks the same fence in that new drawer, and the fence prices in the same kind of exact arithmetic.' },
    { kind: 'para', text: 'Picture a bead in a drawer. If the drawer is wide, the bead may sit anywhere inside it — its position is blurry, its freedom large. If the drawer is narrow, you know where the bead can be — but physics charges for that knowledge. Squeeze the drawer and the bead refuses to also have a tidy speed. The narrower the drawer you allow, the wider the speed spread you must accept. That is the grammar, at home first.' },
    { kind: 'equation', latex: '\\Delta x\\,\\Delta p \\geq \\frac{\\hbar}{2} = 5.2728591\\times 10^{-35}\\ \\text{J}\\cdot\\text{s}', note: 'The ch.5 grammar re-read: Δx is the position spread, Δp the momentum spread, and ħ/2 the floor product — one constant from the CODATA-2018 register, h/(4π).' },
    { kind: 'para', text: 'Define the spreads precisely, because the pair is a measured statement, not a shrug. Δx is not a wall. It is the width of the region the particle is held inside — the spread of positions the run allows. Δp is the spread of momentums the particle then carries. The pair says one thing and one thing only: the product of those two spreads may not fall below ħ/2. That floor is ħ/2 = 5.2728591 × 10⁻³⁵ J·s — a constant of the world, pinned in the CODATA-2018 register.' },
    { kind: 'para', text: 'You met this pair in lesson 5.3, the uncertainty lesson. Now read it again with new eyes. It is the SAME grammar as V² + D² ≤ 1, in a different drawer. Sharpen one reading — squeeze the position — and the other reading must blur — the momentum spreads. The bound holds the floor either way. Both bounds are arithmetic. Neither is a mood.' },
    { kind: 'figure', caption: 'The uncertainty drawer drawn as a trade: the curve hugs the floor product Δx·Δp = ħ/2 = 5.2728591 × 10⁻³⁵ J·s. The atom drawer at Δx = 0.1 nm pays Δp = 5.27 × 10⁻²⁵ kg·m/s; the ten-times-wider drawer at 1 nm pays a tenth of that bill. Shrink the drawer, the momentum bill grows.', svg: m8BFig3() },
    { kind: 'para', text: 'The figure above shows the trade as a falling curve. Wide drawer (right side): small momentum bill. Narrow drawer (left side): the bill towers. The two marked points are the registers this lesson prices: the atom drawer at 0.1 nm, and the ten-times-more-room drawer at 1 nm. The curve is the fence; the points sit where the exams sit.' },
    { kind: 'para', text: 'Now walk the atom drawer honestly, digit by digit. An electron is held inside a region of width Δx = 0.1 nm — the size of an atom. The pair demands Δp ≥ ħ/(2Δx). Feed the register: ħ/2 = 5.2728591 × 10⁻³⁵ J·s, so the momentum floor is Δp ≥ 5.272859088230783 × 10⁻²⁵ kg·m/s. Divide by the electron mass, 9.1093837015 × 10⁻³¹ kg, and the speed floor reads Δv ≥ 578838.1806073801 m/s — call it 5.79 × 10⁵ m/s. The worked chain, step by step:' },
    { kind: 'example', title: 'The atom drawer, worked end to end', steps: [
      'Sol. State the drawer: Δx = 0.1 nm = 1 × 10⁻¹⁰ m — the size of an atom, the tightest drawer the exams ask about.',
      'Now, write the pair: Δx·Δp ≥ ħ/2, with ħ/2 = 5.2728591 × 10⁻³⁵ J·s from the register.',
      'So, isolate the bill: Δp ≥ (ħ/2)/Δx = 5.2728591 × 10⁻³⁵ ÷ 1 × 10⁻¹⁰ = 5.272859088230783 × 10⁻²⁵ kg·m/s.',
      'Check, the product: 1 × 10⁻¹⁰ m × 5.272859088230783 × 10⁻²⁵ kg·m/s = 5.2728591 × 10⁻³⁵ J·s — exactly ħ/2, so the atom drawer sits ON the bound, the tightest legal case.',
      'Hence the atom cannot hold an electron gently: the drawer width forces the momentum bill, pinned by the register to the last digit.',
    ], answer: 'Δp ≥ 5.272859088230783 × 10⁻²⁵ kg·m/s at Δx = 0.1 nm — the ħ/2 floor, priced.' },
    { kind: 'para', text: 'A momentum bill of 5.272859088230783 × 10⁻²⁵ kg·m/s is abstract. Turn it into a speed and it becomes vivid. Divide by the electron mass: Δv ≥ 578838.1806073801 m/s. Now compare. The Bohr speed — the electron pace in the hydrogen ground state — is α·c = 2187691.2636430627 m/s, shipped in chapter 3 as 2.1877 × 10⁶ m/s. The drawer floor is 0.2646 of that: about a quarter of the Bohr speed. And against light itself, c = 2.99792458 × 10⁸ m/s, the floor is 0.00193 — under 0.2 percent. Big on the atomic scale. Small on the light scale. Both honest, both engine-checked.' },
    { kind: 'figure', caption: 'The confinement ladder drawn to scale: the Bohr speed 2.1877 × 10⁶ m/s as the long teal bar, the atom-drawer speed floor 5.79 × 10⁵ m/s as the amber bar at 0.2646 of it. Light itself, 2.99792458 × 10⁸ m/s, would need a bar about 137 times longer — the floor sits under 0.2 percent of that.', svg: m8BFig4() },
    { kind: 'para', text: 'Read the bars in the figure above and hold the lesson: the atom drawer forces a speed spread about a quarter of the Bohr speed. No experiment can shrink it below the bound. This is why the electron in an atom is never still and never slow — the confinement IS the grammar, priced. The uncertainty pair is not a warning about clumsy instruments. It is the fence, drawn in the position drawer, and the atom lives right on it.' },
    { kind: 'example', title: 'The ten-room drawer: the trade worked both ways', steps: [
      'Sol. Widen the drawer: Δx = 1 nm = 10 × 0.1 nm — ten times the room the atom allowed.',
      'Now, run the same pair: Δp ≥ ħ/(2Δx) = 5.2728591 × 10⁻³⁵ ÷ 1 × 10⁻⁹ = 5.272859088230783 × 10⁻²⁶ kg·m/s.',
      'Check, the trade: ten times the room gave a tenth the momentum bill — the product still pins at ħ/2 = 5.2728591 × 10⁻³⁵ J·s.',
      'So, convert to speed: Δv = Δp/m_e = 57883.81806073801 m/s ≈ 5.79 × 10⁴ m/s — ten times gentler than the atom drawer.',
      'Hence the grammar works both ways: squeeze and the bill towers; release and it gentles — the fence never moves, only the point on it.',
    ], answer: 'Δx = 1 nm → Δp ≥ 5.272859088230783 × 10⁻²⁶ kg·m/s, Δv ≈ 5.79 × 10⁴ m/s — a tenth the atom-drawer bill.' },
    { kind: 'heading', text: 'Why not both at once: the honest physics' },
    { kind: 'para', text: 'Why does the tag dim the stripes? Here is the honest chain. To learn which slit a photon took, something must carry that information out of the apparatus — a glint at the slit, a recoil, some physical exchange. The tag is not free. The exchange is the price the which-path dial reads. And the bound says the price is real: knowledge squared comes off the stripes squared.' },
    { kind: 'para', text: 'Be careful with the story you tell here. It is tempting to say "the marker knocked the photon off course — fix the marker and the stripes come back." That story is too small. The bound is deeper than any one disturbance tale: it ties the READINGS themselves, whatever the mechanism. A cleverer marker does not dodge the fence. It only moves your dot along the arc, from the wave corner toward the marker corner.' },
    { kind: 'para', text: 'Now the single-photon register, named gently because exams love it. Send one photon in the apparatus at a time — minutes or hours between landings — with the slits unmarked. Each landing is one dot. But dot after dot, the dots land on the stripe rows and avoid the dark rows, and the stripes build up over time. The wave face needs no crowd. It needs the unmarked setup, and the crowd is only for SEEING the pattern.' },
    { kind: 'para', text: 'Add the path optics to that same single-photon run and the story stays honest: the tags now record D landing by landing, and the bound charges for it — the stripes fade, rung by rung, exactly as the fence allows. The pattern fades per the bound, not per the crowd.' },
    { kind: 'callout', tone: 'insight', title: 'One grammar, two drawers', text: 'The lesson has shown you the same fence twice. Drawer one, the slits: visibility against which-path knowledge, V² + D² ≤ 1. Drawer two, the track: position spread against momentum spread, Δx·Δp ≥ ħ/2. Same shape, same honesty, same arithmetic discipline: two readings trade against a pinned constant, and neither reading can be sharpened for free. When an exam shows you any "you cannot know both" setup, reach for the fence that fits the drawer.' },
    { kind: 'callout', tone: 'warn', title: 'Caution: three misreads to refuse', text: 'First misread: "the photon decides which face to show." No — the SETUP decides what can be read; nothing needs a mind. Second misread: "better detectors will break the bound." No — the bound ties the readings, not the craftsmanship; a better tag only sharpens D, and the fence charges it. Third misread: "this is poetry, not physics." No — V is row brightness, D is tag records, ħ/2 is a pinned constant; every claim in this lesson is a measured number or arithmetic on one.' },
    { kind: 'heading', text: 'The exam register' },
    { kind: 'para', text: 'How does this lesson meet the paper? JEE Main and NEET ask the duality face per setup: given an experiment, name the face and say why. Boards ask the complementarity sentence itself: state the principle, draw the two panels, name what the marker does. The deep books — quantum mechanics, when you reach that shelf — price the formal bound with its full mathematical dress. Your job today is the habit that unlocks all three.' },
    { kind: 'para', text: 'The chapter arc taught you the order: understand first, aim second. The bound is the understanding. The census is the aim. The table below is the aim written in five rows — memorize the pattern behind the rows, and every fresh question becomes an old friend in a new hat.' },
    { kind: 'table', head: ['the setup', 'what it prices', 'the face shown'], rows: [
      ['photoelectric cell', 'photon energy, one photon at a time', 'the particle face'],
      ['two slits, unmarked', 'fringe spacing, visibility V', 'the wave face'],
      ['cathode ray, tracked', 'a bent, trackable path', 'the particle face'],
      ['DG crystal, electrons', 'diffraction rings at 1.77 Å', 'the wave face'],
      ['two slits, marked', 'which-path knowledge D', 'the face the bound allows: dimmed stripes'],
    ] },
    { kind: 'para', text: 'Read the census table row by row and notice the pattern: the SETUP carries the face. Light on metal shows particles; slits show waves; tracked beams show particles; crystals show waves. No row shows both at full strength — the last row shows exactly what the bound permits, dimmed stripes bought with knowledge. That is the whole exam logic in five rows.' },
    { kind: 'list', marker: 'roman', items: [
      'Name the setup first: photoelectric, slits, crystal, tracked beam — the apparatus decides the drawer.',
      'Name the face second: particle readings or wave readings, per the census table above.',
      'Name the measured numbers third: V from row brightness, D from tag records, Δx and Δp from the spreads.',
      'Price the bound last: V² + D² ≤ 1 for the slit drawer, Δx·Δp ≥ ħ/2 for the track drawer — exact squares, exact registers.',
    ] },
    { kind: 'para', text: 'The roman list above is the habit, four moves long. Walk it on any duality question and the answer assembles itself. Setup, face, numbers, bound. No guessing. No mood language. And when the question hands you D = 0.6 or D = 0.28, you already know the ceiling to the last digit, because you priced those rungs yourself in this lesson.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: what this lesson feeds', text: 'Carry these numbers and this habit. The bound rungs: D = 0 → V ≤ 1; D = 0.6 → V ≤ 0.8; D = 0.8 → V ≤ 0.6; D = 0.28 → V ≤ 0.96 — all exact squares, all one line of arithmetic each. The drawer registers: ħ/2 = 5.2728591 × 10⁻³⁵ J·s; the atom drawer Δx = 0.1 nm → Δp ≥ 5.272859088230783 × 10⁻²⁵ kg·m/s → Δv ≥ 5.79 × 10⁵ m/s; the wide drawer Δx = 1 nm → Δv ≈ 5.79 × 10⁴ m/s. The comparison: the floor is 0.2646 of the Bohr speed α·c = 2.1877 × 10⁶ m/s and under 0.2 percent of light speed. Boards ask the sentence; JEE Main and NEET ask the face per setup; the deep books ask the bound itself.' },
    { kind: 'heading', text: 'The honesty beat' },
    { kind: 'para', text: 'One last paragraph, and it is the most examinable one. Complementarity is a statement about experiments, not about moods. It does not say nature is shy or mysterious. It says: the two readings need two setups, the readings are measured, and the trade between them obeys a fence you can price. V is brightness rows. D is tag records. ħ/2 is a pinned constant. The bound is squares and roots. Nothing here is poetry, and nothing here is invented — every digit in this lesson came out of the register and through the engine.' },
    { kind: 'para', text: 'So carry the lesson as a tool, not a tale. When a question shows you stripes, ask what the tags could read. When a question hands you knowledge, price the ceiling. When a question squeezes an electron into an atom, pay the momentum bill — 5.79 × 10⁵ m/s of it. The fence holds everywhere, in every drawer, in every run. Next lesson steps back from the fence to see the whole map: the four deep doors, and where the deep books wait.' },
    { kind: 'formula', name: 'The Englert bound', latex: 'V^2 + D^2 \\leq 1', note: 'The duality fence, priced rung by rung: D = 0 → V ≤ 1; D = 0.6 → V ≤ 0.8 (1 − 0.36 = 0.64); D = 0.8 → V ≤ 0.6 (1 − 0.64 = 0.36); D = 0.28 → V ≤ 0.96 (1 − 0.0784 = 0.9216). Every measured pair inside or on the fence.' },
    { kind: 'formula', name: 'Fringe visibility', latex: 'V = \\frac{I_{\\max} - I_{\\min}}{I_{\\max} + I_{\\min}}', note: 'The stripe dial, measured off the screen: perfect stripes give Imin = 0 and V = 1; a smooth band gives Imax = Imin and V = 0.' },
    { kind: 'formula', name: 'The uncertainty pair', latex: '\\Delta x\\,\\Delta p \\geq \\frac{\\hbar}{2},\\qquad \\frac{\\hbar}{2} = 5.2728591\\times 10^{-35}\\ \\text{J}\\cdot\\text{s}', note: 'The same grammar in the position drawer. The atom drawer Δx = 0.1 nm forces Δp ≥ 5.272859088230783 × 10⁻²⁵ kg·m/s.' },
    { kind: 'formula', name: 'The confinement speed floor', latex: '\\Delta v \\geq \\frac{\\hbar}{2\\,m\\,\\Delta x}', note: 'The drawer bill as a speed: for an electron at Δx = 0.1 nm, Δv ≥ 578838.1806073801 m/s ≈ 5.79 × 10⁵ m/s — 0.2646 of the Bohr speed α·c = 2.1877 × 10⁶ m/s.' },
    { kind: 'terms', items: [
      { term: 'complementarity principle', def: 'the claim that the wave face and the particle face are each complete in their own experimental arrangement, while no single arrangement shows both at once' },
      { term: 'wave face', def: 'the readings that show interference: stripes, fringe spacing, visibility — the door the unmarked slits open' },
      { term: 'particle face', def: 'the readings that show one landing, one track, one counted photon — the door the photoelectric cell and the tagged slit open' },
      { term: 'visibility V', def: 'the stripe dial: V = (Imax − Imin)/(Imax + Imin), measured from the row brightnesses; 1 is perfect stripes, 0 is a smooth band' },
      { term: 'which-path knowledge D', def: 'the knowledge dial: how well the tags at the slits predict each landing; 1 is full tagging, 0 is no marking optics' },
      { term: 'the Englert bound', def: 'the fence V² + D² ≤ 1 tying the two dials: knowledge squared comes off the stripes squared, at every run' },
      { term: 'the uncertainty pair', def: 'the same fence in the position drawer: Δx·Δp ≥ ħ/2, with ħ/2 = 5.2728591 × 10⁻³⁵ J·s pinned by the register' },
      { term: 'the Bohr speed', def: 'α·c = 2187691.2636430627 m/s ≈ 2.1877 × 10⁶ m/s — the electron pace in the hydrogen ground state, the yardstick for the confinement floor' },
    ] },
    { kind: 'quiz', items: [
      { q: 'One apparatus, one run: what may it show?',
        options: [
          'both faces at full strength, if the light is bright enough',
          'the wave face on odd days and the particle face on even days',
          'whichever face the photon feels like showing on that run',
          'one face only: the setup that reads one face erases the readings for the other',
          'neither face — a single run is too small to show anything at all',
        ],
        answer: 3,
        explain: 'Complementarity is a claim about setups: the arrangement that reads one face destroys the readings that define the other, so one run shows one face. Option 0 buys brightness as if it were a second setup — brightness changes how many runs, never what can be read. Options 1 and 2 make the face a property of calendars or moods; the faces belong to the apparatus. Option 4 overcorrects: each face alone shows completely — complete, just never simultaneous.' },
      { q: 'A which-path mark reads D = 0.6 on a two-slit run. The bound prices the strongest fringes the screen may still show as:',
        options: [
          'V = 1 — knowing the path cannot touch the stripes',
          'V = 0.8 — from 1 − 0.36 = 0.64 and the exact square root',
          'V = 0.6 — the knowledge subtracts straight from the visibility',
          'V = 0.4 — the visibility pays one for one with the knowledge',
          'V = 0 — any knowledge at all kills every stripe on the screen',
        ],
        answer: 1,
        explain: 'The Englert bound is quadratic: V² ≤ 1 − D² = 1 − 0.36 = 0.64, and the square root of 0.64 is exactly 0.8. Option 0 ignores the fence; option 2 reads D as a straight discount, wrong because the bound charges squares, not values; option 3 doubles the payment; option 4 overstates the price — only the perfect marker D = 1 forces V = 0, and 0.6 of knowledge leaves 0.8 of stripes.' },
      { q: 'An electron sits in a drawer of width Δx = 0.1 nm. The uncertainty pair puts a floor on its speed spread. The floor reads:',
        options: [
          'Δv ≈ 5.79 × 10⁵ m/s — about a quarter of the Bohr speed',
          'Δv ≈ 5.79 × 10⁵ km/s — a spread faster than light itself',
          'Δv = 0 — a narrow drawer limits position but never speed',
          'Δv ≈ 5.79 × 10² m/s — a gentle, almost classical stroll',
          'Δv = c = 2.99792458 × 10⁸ m/s — the drawer ejects the electron at light speed',
        ],
        answer: 0,
        explain: 'The pair gives Δp ≥ ħ/(2Δx) = 5.272859088230783 × 10⁻²⁵ kg·m/s, and dividing by the electron mass gives Δv ≥ 578838.1806073801 m/s ≈ 5.79 × 10⁵ m/s — 0.2646 of the Bohr speed and under 0.2 percent of light. Option 1 misconverts metres to kilometres (that would beat light); option 2 denies the fence; option 3 drops three orders of magnitude; option 4 sets the SPREAD equal to light speed, a category error.' },
      { q: 'Unmarked slits, one photon in the apparatus at a time, hours of runs. What collects on the screen?',
        options: [
          'one bright dot that never moves — one photon, one dot, forever',
          'a smooth, even glow — the lonely photons average into a plain band',
          'two bright dots — each photon lands behind the slit it took',
          'darkness — single photons are too feeble to make a mark',
          'the full stripe pattern — each dot lands where the wave says, and the stripes build dot by dot',
        ],
        answer: 4,
        explain: 'With no marking optics, D = 0, so the bound leaves V ≤ 1: the wave face at full strength, built one landing at a time. Option 0 is right that one photon makes one dot and wrong that the dot never moves — the dots scatter along the stripe rows. Option 1 is the marked-screen read; option 2 is the two-door habit from a world without fences; option 3 forgets the detector clicks every landing.' },
      { q: 'The pair Δx·Δp ≥ ħ/2 belongs to the same grammar as V² + D² ≤ 1. What do the two bounds share?',
        options: [
          'nothing — one is a rule for light and the other a rule for stones',
          'both are guesses about what clumsy detectors fail to see',
          'both are rounding habits for sloppy lab work',
          'both trade two readings against each other: sharpen one, blur the other, the product or the square sum never falls below the pinned floor',
          'both hold only for photons — electrons live by different rules',
        ],
        answer: 3,
        explain: 'The shared thing is the fence shape: two readings trade against a pinned constant — ħ/2 in the position drawer, one in the visibility drawer — and neither reading sharpens for free. Option 0 is false: the DG crystal put electrons under the wave face, so the grammar is universal. Options 1 and 2 demote exact arithmetic to excuses; the bounds are measured floors, not apologies. Option 4 forgets chapter 5 and the atom drawer this very lesson priced.' },
    ] },
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'In one breath: what does complementarity claim, and what does it NOT claim?',
          solution: [
            'Sol. State the claim: the wave face and the particle face are each complete — but no ONE experiment shows both at once; the apparatus chooses which readings the run will allow.',
            'Now, fence off the misreads: it does not say light changes its mind, and it does not say knowing more makes physics vague — it says the two READINGS need two different SETUPS.',
            'Hence the sentence to carry: complete, but never simultaneous — a statement about experiments, not about moods.',
          ],
          answer: 'Complete but never simultaneous: each face shows at full strength in its own setup; no one run shows both.' },
        { q: 'Name the two measured numbers of the duality grammar and say, for each, what instrument reading sets it.',
          solution: [
            'Sol. Take the stripes first: the visibility V reads off the screen itself — V = (Imax − Imin)/(Imax + Imin) — so perfect stripes give V = 1 and a smooth band gives V = 0.',
            'Now, take the knowledge: the which-path knowledge D reads off the path detectors — D = 1 when every landing is tagged to its slit, D = 0 when the run carries no marking optics at all.',
            'Check, the units: both are pure fractions between 0 and 1 — no joules, no metres — because each measures a share of the best possible reading.',
            'Hence the grammar has two dials, one per face: V for the wave face, D for the particle face — measured, never guessed.',
          ],
          answer: 'V from the screen rows via (Imax − Imin)/(Imax + Imin); D from the tag records; both measured fractions between 0 and 1.' },
      ] },
      { level: 'L2', questions: [
        { q: 'exam-style: A two-slit run carries which-path optics that reads D = 0.6. Price the strongest fringes the screen may show.',
          solution: [
            'Sol. Write the bound: V² + D² ≤ 1, with D = 0.6 already measured on the tags.',
            'Now, isolate the ceiling: V ≤ √(1 − D²) = √(1 − 0.36) = √0.64.',
            'So, take the root: √0.64 = 0.8 — an exact square, no rounding anywhere.',
            'Hence the fringes may ride at four-fifths of full strength, and never stronger: the bound never breaks.',
          ],
          answer: 'V ≤ 0.8 — exact, from 1 − 0.36 = 0.64 and √0.64 = 0.8.',
          figures: [{ caption: 'The priced rung drawn on the fence: D = 0.6 climbs to the arc, and the arc hands back V = 0.8 through 1 − 0.36 = 0.64.', svg: m8BSol1() }] },
        { q: 'Tighten the tagging to D = 0.8. What is the ceiling on V now, and how did the extra knowledge dim the stripes?',
          solution: [
            'Sol. Square the knowledge: D² = 0.64, so the fence leaves 1 − 0.64 = 0.36 for the wave face.',
            'Now, take the root: V ≤ √0.36 = 0.6.',
            'Check, the step from the last rung: at D = 0.6 the ceiling was 0.8; the extra 0.2 of knowledge cost exactly 0.2 of visibility — on this rung the squares trade one for one.',
            'Hence more knowledge, dimmer stripes: V ≤ 0.6, and the payment is arithmetic, not noise.',
          ],
          answer: 'V ≤ 0.6 — from 1 − 0.64 = 0.36; the stripes fall from 0.8 to 0.6 as D climbs from 0.6 to 0.8.' },
        { q: 'A whisper of tagging: D = 0.28. Price the ceiling on V exactly.',
          solution: [
            'Sol. Square the whisper: 0.28² = 0.0784.',
            'Now, subtract from one: 1 − 0.0784 = 0.9216.',
            'So, take the root: √0.9216 = 0.96 — again an exact square.',
            'Hence a tiny path-knowledge tax barely dims the wave face: V ≤ 0.96, stripes nearly perfect while the slit is no longer perfectly hidden.',
          ],
          answer: 'V ≤ 0.96 — exact, from 1 − 0.0784 = 0.9216.' },
      ] },
      { level: 'L3', questions: [
        { q: 'An electron sits in a drawer of width Δx = 0.1 nm — the size of an atom. Price the floor on its momentum spread Δp.',
          solution: [
            'Sol. Write the pair: Δx·Δp ≥ ħ/2, with ħ/2 = 5.2728591 × 10⁻³⁵ J·s from the register.',
            'Now, isolate the floor: Δp ≥ (ħ/2)/Δx = 5.2728591 × 10⁻³⁵ ÷ 1 × 10⁻¹⁰ kg·m/s.',
            'So, divide: the floor reads Δp ≥ 5.272859088230783 × 10⁻²⁵ kg·m/s.',
            'Check, the product: 1 × 10⁻¹⁰ m × 5.272859088230783 × 10⁻²⁵ kg·m/s = 5.2728591 × 10⁻³⁵ J·s — exactly ħ/2, the tightest legal case.',
            'Hence the atom drawer forces a pinned momentum bill: 5.272859088230783 × 10⁻²⁵ kg·m/s, not one digit less.',
          ],
          answer: 'Δp ≥ 5.272859088230783 × 10⁻²⁵ kg·m/s — the ħ/2 floor at the atom drawer.' },
        { q: 'Turn that momentum floor into a speed floor Δv for the same electron.',
          solution: [
            'Sol. Divide by the mass: Δv = Δp/m_e, with m_e = 9.1093837015 × 10⁻³¹ kg from the register.',
            'Now, run the division: 5.272859088230783 × 10⁻²⁵ ÷ 9.1093837015 × 10⁻³¹ = 578838.1806073801 m/s.',
            'So, round honestly: Δv ≈ 5.79 × 10⁵ m/s — the speed spread the atom drawer forces on any electron it holds.',
            'Hence confinement has a speed bill: about 5.79 × 10⁵ m/s, and no experiment can price it below the bound.',
          ],
          answer: 'Δv ≥ 578838.1806073801 m/s ≈ 5.79 × 10⁵ m/s.',
          figures: [{ caption: 'The speed bill beside the yardstick: the floor bar reaches 0.2646 of the Bohr speed bar — about a quarter of the electron pace in hydrogen.', svg: m8BSol2() }] },
        { q: 'Quote the ħ/2 register and confirm it three ways: from h, from the floor product, and as the fence the drawer cannot dodge.',
          solution: [
            'Sol. Take the register: ħ = h/(2π) = 1.0545718176 × 10⁻³⁴ J·s, so ħ/2 = 5.2728591 × 10⁻³⁵ J·s.',
            'Now, check it from h directly: h/(4π) = 6.62607015 × 10⁻³⁴ ÷ 12.566370614359172 = 5.272859088230783 × 10⁻³⁵ J·s — the same number, digit for digit.',
            'Check, the floor product: (1 × 10⁻¹⁰ m) × (5.272859088230783 × 10⁻²⁵ kg·m/s) = 5.272859088230783 × 10⁻³⁵ J·s — the register again.',
            'Hence ħ/2 is the hinge of the whole drawer: one constant, three arrivals, zero freedom.',
          ],
          answer: 'ħ/2 = 5.2728591 × 10⁻³⁵ J·s — from h/(4π), from the floor product, and as the drawer fence.' },
      ] },
      { level: 'L4', questions: [
        { q: 'exam-style: Marked slits kill the stripes. Explain the kill in three moves: what the marker does, what the bound says, what the screen shows.',
          solution: [
            'Sol. Move one, the marker: to learn the slit, the path optics must touch each landing — a glint, a recoil, some exchange — and how well that exchange tags the landing is exactly what D measures.',
            'Now, move two, the bound: with D up, the fence reads V² ≤ 1 − D² — every unit of knowledge squares away an equal square of stripes.',
            'So, move three, the screen: at D = 1 the ceiling is V = 0, a smooth band; at D = 0.6 the stripes may still ride at 0.8.',
            'Hence the kill is not mystery but arithmetic: the marker buys knowledge, the fence charges the wave face, and the screen displays the receipt.',
          ],
          answer: 'The marker buys knowledge D; the fence charges V² ≤ 1 − D²; the screen shows stripes only as strong as the receipt allows.',
          figures: [{ caption: 'The receipt, drawn: the unmarked screen keeps its three bright stripes; the tagged screen shows one smooth band — knowledge bought, stripes paid.', svg: m8BSol3() }] },
        { q: 'Unmarked slits, one photon in the apparatus at a time. Why do fringes still build over hours?',
          solution: [
            'Sol. Follow one run: the photon leaves the source alone, meets both slits unmarked, and lands as ONE dot — the click is the particle face of that single landing.',
            'Now, add the runs: dot after dot, the landings avoid the dark rows and pile onto the bright rows — the wave shape needs no crowd, only the unmarked setup.',
            'Check, the grammar: no path optics means D = 0, so the fence leaves V ≤ 1 — the wave face at full strength, one landing at a time.',
            'Hence the stripes are the statistics of the landings, not a tug of war between photons: the crowd is only for SEEING the pattern.',
          ],
          answer: 'One photon, one dot; many runs, the stripes — D = 0 leaves V ≤ 1, so the wave face builds at full strength over time.' },
        { q: 'What shape does the bound V² + D² ≤ 1 draw, and why is "never broken" the honest reading of it?',
          solution: [
            'Sol. Draw the pair: V up, D across, both between 0 and 1 — the fence V² + D² = 1 is a quarter circle from the pure wave corner to the pure marker corner.',
            'Now, place the priced rungs: (0, 1) and (1, 0) are the corners; (0.28, 0.96), (0.6, 0.8) and (0.8, 0.6) sit exactly ON the arc.',
            'Check, the inside: any pair with V² + D² < 1 is legal too — real tags waste some knowledge, so experiments land inside or on the arc.',
            'Hence "never broken" means: no run, however clever, has ever plotted outside the quarter circle — the fence has held every measured pair.',
          ],
          answer: 'A quarter circle in the V-D plane; every measured pair sits inside or on it — that is what never broken means.' },
      ] },
      { level: 'L5', questions: [
        { q: 'exam-style: For each setup, name the face it shows — the photoelectric cell, the unmarked two slits, the tracked cathode ray, the DG crystal — then state the habit the four reads teach.',
          solution: [
            'Sol. Take the doors in order: the photoelectric cell prices photons one by one — the particle face; the unmarked slits build stripes — the wave face; the tracked cathode ray bends like a little ball — the particle face; the DG crystal diffracts the beam — the wave face.',
            'Now, read the pattern: the SETUP carries the face — light on metal and tracked beams read particles; slits and crystals read waves.',
            'So, state the habit: read the question for the apparatus first, then announce the face — never the reverse.',
            'Hence the census: two particle doors, two wave doors, zero doors that show both at full strength — complementarity, already on the exam table before any bound is quoted.',
          ],
          answer: 'Photoelectric cell and cathode track: the particle face. Unmarked slits and the DG crystal: the wave face. Habit: name the setup first, then the face.' },
        { q: 'exam-style: Compare the atom-drawer speed floor with the Bohr speed and with light speed — price both ratios from the registers.',
          solution: [
            'Sol. Gather the registers: Δv ≥ 578838.1806073801 m/s; the Bohr speed α·c = 2187691.2636430627 m/s, shipped as 2.1877 × 10⁶ m/s; light c = 2.99792458 × 10⁸ m/s.',
            'Now, divide by the Bohr speed: 578838.1806073801 ÷ 2187691.2636430627 = 0.2646 — the atom drawer forces about a quarter of the Bohr speed as a bare minimum spread.',
            'Check, against light: 578838.1806073801 ÷ 2.99792458 × 10⁸ = 0.00193 — under 0.2 percent of c, so the floor is honest to state with no relativity needed.',
            'Hence the ladder: a quarter of the Bohr speed, a fifth of a percent of light — big on the atomic scale, small on the light scale.',
          ],
          answer: 'Δv/(α·c) = 0.2646 (about a quarter of the Bohr speed); Δv/c = 0.00193 (under 0.2 percent of light).' },
      ] },
      { level: 'L6', questions: [
        { q: 'Derive Δp ≥ ħ/(2Δx) from the uncertainty pair, then price the ten-times-more-room case: the same electron in a Δx = 1 nm drawer.',
          solution: [
            'Sol. Start at the pair: Δx·Δp ≥ ħ/2 — the product of the two spreads has a floor set by ħ/2 alone.',
            'Now, isolate: divide both sides by the positive spread Δx — Δp ≥ ħ/(2Δx), the momentum bill per unit of room.',
            'Take the bigger drawer: Δx = 1 nm = 10 × 0.1 nm, so the bill falls ten-fold: Δp ≥ 5.272859088230783 × 10⁻²⁶ kg·m/s.',
            'Check, the speed: Δv = Δp/m_e = 57883.81806073801 m/s ≈ 5.79 × 10⁴ m/s — ten times gentler than the atom drawer.',
            'Hence the trade is inverse and exact: ten times the room, a tenth the bill, the product pinned at ħ/2 either way.',
          ],
          answer: 'Δp ≥ ħ/(2Δx); at Δx = 1 nm: Δp ≥ 5.272859088230783 × 10⁻²⁶ kg·m/s and Δv ≈ 5.79 × 10⁴ m/s.' },
        { q: 'Argue the bound from the two-panel experiment — no formula beyond V² + D² ≤ 1 priced. The unmarked panel reads V = 1, D = 0; the perfectly marked panel reads D = 1, V = 0. Why must every partial marking land inside the quarter circle?',
          solution: [
            'Sol. Fix the corners: the unmarked panel gives perfect stripes and zero path knowledge — the pair (D, V) = (0, 1); the perfectly marked panel gives full knowledge and a smooth band — (1, 0).',
            'Now, dial the marker from off to on: the knowledge D climbs continuously from 0 toward 1, and the stripes fade continuously — no run jumps outside the two ends.',
            'Take the honest bookkeeping: at every dial setting, V and D are measured on the SAME run, and the reading that adds knowledge is the reading that fades stripes — the two dials are not free.',
            'So, plot the rungs: (0.28, 0.96), (0.6, 0.8), (0.8, 0.6) — each sits exactly on V² + D² = 1, and sloppier tags land strictly inside.',
            'Hence the bound is the fence the two-panel experiment walks: from corner to corner, always inside or on the quarter circle — that is complementarity, priced.',
          ],
          answer: 'Dialing the marker walks the pair from (0, 1) toward (1, 0) along or inside V² + D² = 1 — the fence no run has crossed.' },
      ] },
    ] },
  ],
}
export { lessonMod8B }
