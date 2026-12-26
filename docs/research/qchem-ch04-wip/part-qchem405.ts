import type { Lesson } from '../../../src/data/library/types'

/* ==================================================================
 * seat E — lesson 4.5 'Variations of Radial Wave Function R'
 * Quantum Chemistry ch.4 'The Hydrogen Atom's Orbitals'
 * (EXAM-GAP LANE RUN 53, rotation slot 10). The RADIAL register: the
 * six explicit functions R10..R32, the Simpson normalization census,
 * the nucleus-amplitude ladder, the radial-distribution peaks (the 2s
 * twins, the circular law 4/9/16, the 3s numeric triple), the e^(-x/n)
 * decay scale, and the 2s-vs-2p penetration contrast that opens ch.5's
 * shielding door. Lesson 4.3 priced the node arithmetic; lesson 4.6
 * owns the ANGULAR Y functions — this seat never touches them.
 *
 * Every number below is pinned in pin_check_qchem4.py (R45 + EX-45
 * block, GREEN) and recomputed by v-qchem405.ts. Ground registers:
 * GATE CY 2026 syllabus ('Hydrogen and hydrogen-like atoms: atomic
 * orbitals; radial distribution function'), CSIR-NET chemical sciences
 * ('shapes of atomic orbitals'), NIST CODATA-2018 (a0 = 0.5291772 A),
 * OpenStax University Physics 3 §8.1 as discipline map — never
 * reproduced. STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz
 * item and exercise below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat E palette + font (the vivid census — 13 library-wide hexes)     */
/* ------------------------------------------------------------------ */
const cE = {
  ink: '#166534',      // deep green — titles, axes
  mid: '#16a34a',      // green — secondary strokes
  teal: '#0d9488',     // teal — primary curves
  tealInk: '#0f766e',  // deep teal — labels
  amber: '#d97706',    // amber — the 2s curve, highlights
  orange: '#ea580c',   // orange — the 3d curve, hot marks
  red: '#dc2626',      // red — zeros, warnings
  panel: '#fef3c7',    // pale amber fill
  panel2: '#ffedd5',   // pale orange fill
  gold: '#fcd34d',     // gold — fills, chips
  mint: '#5eead4',     // mint — faint grid
  white: '#ffffff',
}

const fE = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const rE = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* seat E SVG helpers (plain text only — no $, no ^, minus is U+2212)   */
/* ------------------------------------------------------------------ */
const qchemETxt = (
  x: number, y: number, s: string,
  size = 12.5, color = cE.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rE(x)}" y="${rE(y)}" font-family="${fE}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const qchemELine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cE.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${rE(x1)}" y1="${rE(y1)}" x2="${rE(x2)}" y2="${rE(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemEDot = (x: number, y: number, color = cE.ink, r = 3.5): string =>
  `<circle cx="${rE(x)}" cy="${rE(y)}" r="${r}" fill="${color}"/>`

const qchemERect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${rE(x)}" y="${rE(y)}" width="${rE(w)}" height="${rE(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="4"/>`

const qchemEArrow = (x1: number, y1: number, x2: number, y2: number, color = cE.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return qchemELine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rE(x2)},${rE(y2)} ${rE(bx + px * 4.5)},${rE(by + py * 4.5)} ${rE(bx - px * 4.5)},${rE(by - py * 4.5)}" fill="${color}"/>`
}

const qchemESvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const qchemECurve = (pts: [number, number][], color: string, w = 2.6, dash = ''): string =>
  `<polyline points="${pts.map(([x, y]) => `${rE(x)},${rE(y)}`).join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/* ------------------------------------------------------------------ */
/* the six radial functions, evaluated for the figure arithmetic        */
/* (x = r/a; mirrors pin_check_qchem4.py R45 exactly)                   */
/* ------------------------------------------------------------------ */
const R10f = (x: number): number => 2 * Math.exp(-x)
const R20f = (x: number): number => (1 / (2 * Math.sqrt(2))) * (2 - x) * Math.exp(-x / 2)
const R21f = (x: number): number => (1 / (2 * Math.sqrt(6))) * x * Math.exp(-x / 2)
const R30f = (x: number): number => (2 / (81 * Math.sqrt(3))) * (27 - 18 * x + 2 * x * x) * Math.exp(-x / 3)
const R31f = (x: number): number => (8 / (27 * Math.sqrt(6))) * (1 - x / 6) * x * Math.exp(-x / 3)
const R32f = (x: number): number => (4 / (81 * Math.sqrt(30))) * x * x * Math.exp(-x / 3)

/* shell census P = x^2 R^2 for the RDF curves */
const P10f = (x: number): number => x * x * R10f(x) ** 2
const P20f = (x: number): number => x * x * R20f(x) ** 2
const P21f = (x: number): number => x * x * R21f(x) ** 2
const P30f = (x: number): number => x * x * R30f(x) ** 2
const P32f = (x: number): number => x * x * R32f(x) ** 2

/* sample a function on a grid and scale it to its own maximum */
const eSample = (f: (x: number) => number, x0: number, x1: number, n = 560): [number, number][] => {
  const pts: [number, number][] = []
  let m = 0
  for (let i = 0; i <= n; i++) {
    const x = x0 + ((x1 - x0) * i) / n
    const v = f(x)
    if (v > m) m = v
    pts.push([x, v])
  }
  if (m <= 0) m = 1
  return pts.map(([x, v]) => [x, v / m])
}

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the nucleus-amplitude ladder: 2 / 0.7071 / 0.3849 and the p/d zero */
const qchemEFig1 = (): string => {
  const p: string[] = []
  const a1s = R10f(0)                       // 2
  const a2s = R20f(0)                       // 0.70710678
  const a3s = R30f(0)                       // 0.38490018
  const TOP = 64, BASE = 316, L = 76
  const yOf = (v: number): number => BASE - (v / 2.2) * (BASE - TOP)
  /* axis + ticks */
  p.push(qchemELine(L, TOP - 14, L, BASE, cE.ink, 1.8))
  for (const v of [0, 0.5, 1, 1.5, 2]) {
    p.push(qchemELine(L, yOf(v), L - 6, yOf(v), cE.mid, 1.4))
    p.push(qchemETxt(L - 12, yOf(v) + 4, `${v}`, 10.5, cE.mid, 'end'))
  }
  p.push(qchemETxt(L - 12, TOP - 20, 'R(0)', 11.5, cE.tealInk, 'end', '700'))
  /* the three s bars */
  const bar = (cx: number, v: number, fill: string, stroke: string, name: string, val: string): void => {
    const yTop = yOf(v)
    p.push(qchemERect(cx - 23, yTop, 46, BASE - yTop, fill, stroke, 2))
    p.push(qchemETxt(cx, yTop - 10, val, 12.5, stroke, 'middle', '700'))
    p.push(qchemETxt(cx, BASE + 22, name, 12.5, cE.ink, 'middle', '700'))
  }
  bar(134, a1s, cE.gold, cE.teal, '1s', '2')
  bar(222, a2s, cE.panel, cE.amber, '2s', '0.7071')
  bar(310, a3s, cE.panel2, cE.orange, '3s', '0.3849')
  /* ratio arrows from the 1s top down to the 2s / 3s tops */
  p.push(qchemEArrow(166, yOf(a1s) + 6, 196, yOf(a2s) - 4, cE.amber, 2))
  p.push(qchemETxt(232, yOf(a1s) + 58, '×0.35355339', 11.5, cE.amber, 'start', '700'))
  p.push(qchemEArrow(170, yOf(a1s) + 10, 288, yOf(a3s) - 4, cE.orange, 2, '4 3'))
  p.push(qchemETxt(244, yOf(a1s) + 106, '×0.19245009', 11.5, cE.orange, 'start', '700'))
  /* right panel: the p/d zero row */
  p.push(qchemELine(400, BASE, 612, BASE, cE.red, 2.2, '6 4'))
  const zdot = (x: number, name: string): void => {
    p.push(qchemEDot(x, BASE, cE.red, 5))
    p.push(qchemETxt(x, BASE + 22, name, 12, cE.red, 'middle', '700'))
    p.push(qchemETxt(x, BASE - 12, '0', 12, cE.red, 'middle', '700'))
  }
  zdot(436, '2p')
  zdot(506, '3p')
  zdot(576, '3d')
  p.push(qchemETxt(506, BASE - 34, 'the angular-momentum zero:', 11.5, cE.red, 'middle', '700'))
  p.push(qchemETxt(506, BASE - 18, 'p and d vanish at the nucleus', 11.5, cE.red, 'middle', '700'))
  p.push(qchemETxt(320, 32, 'the nucleus-amplitude ladder — only s functions reach r = 0', 13.5, cE.ink, 'middle', '700'))
  p.push(qchemETxt(320, 356, 'heights in a-units: each step up n divides the 1s amplitude by n·√n', 11.5, cE.tealInk))
  p.push(qchemETxt(320, 374, 'a nuclear probe feels s density only — the contact register', 11.5, cE.mid))
  return qchemESvg(640, 392, 'Bar ladder of the nuclear amplitudes: 1s at 2, 2s at 0.7071, 3s at 0.3849, with ratio arrows and a dashed zero row for 2p, 3p and 3d', p.join(''))
}

/* Fig 2 — the RDF curves to scale: 2s twins, 2p at 4, 3d at 9 */
const qchemEFig2 = (): string => {
  const p: string[] = []
  const L = 84, R = 604, T = 60, B = 306
  const xOf = (x: number): number => L + (x / 14) * (R - L)
  const yOf = (v: number): number => B - v * (B - T)
  for (const gx of [2, 4, 6, 8, 10, 12]) p.push(qchemELine(xOf(gx), T, xOf(gx), B, cE.mint, 1))
  p.push(qchemELine(L, B, R + 6, B, cE.ink, 1.8))
  p.push(qchemELine(L, T - 8, L, B, cE.ink, 1.8))
  for (const t of [0, 2, 4, 6, 8, 10, 12, 14]) {
    p.push(qchemELine(xOf(t), B, xOf(t), B + 5, cE.mid, 1.2))
    p.push(qchemETxt(xOf(t), B + 20, `${t}`, 10.5, cE.mid))
  }
  p.push(qchemETxt((L + R) / 2, B + 42, 'x = r/a', 11.5, cE.tealInk))
  p.push(qchemECurve(eSample(P20f, 0, 14).map(([x, v]) => [xOf(x), yOf(v)]), cE.amber, 2.8))
  p.push(qchemECurve(eSample(P21f, 0, 14).map(([x, v]) => [xOf(x), yOf(v)]), cE.teal, 2.8))
  p.push(qchemECurve(eSample(P32f, 0, 14).map(([x, v]) => [xOf(x), yOf(v)]), cE.orange, 2.8))
  /* peak markers */
  p.push(qchemELine(xOf(0.763932), T, xOf(0.763932), B, cE.amber, 1.4, '4 3'))
  p.push(qchemELine(xOf(5.236068), T, xOf(5.236068), B, cE.amber, 1.4, '4 3'))
  p.push(qchemELine(xOf(4), T, xOf(4), B, cE.teal, 1.4, '4 3'))
  p.push(qchemELine(xOf(9), T, xOf(9), B, cE.orange, 1.4, '4 3'))
  p.push(qchemEDot(xOf(0.763932), T, cE.amber, 4))
  p.push(qchemEDot(xOf(5.236068), T, cE.amber, 4))
  p.push(qchemEDot(xOf(4), T, cE.teal, 4))
  p.push(qchemEDot(xOf(9), T, cE.orange, 4))
  p.push(qchemETxt(xOf(0.763932), T - 10, '0.764', 10.5, cE.amber, 'middle', '700'))
  p.push(qchemETxt(xOf(5.236068), T - 10, '5.236', 10.5, cE.amber, 'middle', '700'))
  p.push(qchemETxt(xOf(4), T + 16, '4', 10.5, cE.teal, 'middle', '700'))
  p.push(qchemETxt(xOf(9), T + 16, '9', 10.5, cE.orange, 'middle', '700'))
  /* the 2s node on the axis */
  p.push(qchemEDot(xOf(2), B, cE.red, 4))
  p.push(qchemETxt(xOf(2), B + 34, '2s node at 2a', 10.5, cE.red, 'middle', '700'))
  /* curve name labels */
  p.push(qchemETxt(xOf(6.6), B - 118, '2s', 12.5, cE.amber, 'middle', '700'))
  p.push(qchemETxt(xOf(5.0), B - 148, '2p', 12.5, cE.teal, 'middle', '700'))
  p.push(qchemETxt(xOf(10.2), B - 118, '3d', 12.5, cE.orange, 'middle', '700'))
  p.push(qchemETxt(320, 28, 'shell census P(x) = x²·R² — each curve scaled to its own peak', 13, cE.ink, 'middle', '700'))
  p.push(qchemETxt(320, 374, '2s twins at 3 − √5 = 0.763932 and 3 + √5 = 5.236068; the circular law puts 2p at 4a and 3d at 9a', 11.5, cE.tealInk))
  return qchemESvg(640, 392, 'Radial distribution curves for 2s, 2p and 3d against x equals r over a, each scaled to its own peak, with the 2s twin peaks at 0.764 and 5.236, the 2p peak at 4 and the 3d peak at 9 marked', p.join(''))
}

/* Fig 3 — the decay family on one log plot: slopes -1, -1/2, -1/3 */
const qchemEFig3 = (): string => {
  const p: string[] = []
  const L = 86, R = 600, T = 62, B = 308
  const xOf = (x: number): number => L + (x / 9) * (R - L)
  const yOf = (v: number): number => T + (-v / 3.5) * (B - T)
  for (const gy of [-1, -2, -3]) p.push(qchemELine(L, yOf(gy), R, yOf(gy), cE.mint, 1))
  p.push(qchemELine(L, B, R + 6, B, cE.ink, 1.8))
  p.push(qchemELine(L, T - 8, L, B, cE.ink, 1.8))
  for (const t of [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]) {
    p.push(qchemELine(xOf(t), B, xOf(t), B + 5, cE.mid, 1.2))
    p.push(qchemETxt(xOf(t), B + 20, `${t}`, 10.5, cE.mid))
  }
  for (const g of [0, -1, -2, -3]) {
    p.push(qchemELine(L - 6, yOf(g), L, yOf(g), cE.mid, 1.2))
    p.push(qchemETxt(L - 12, yOf(g) + 4, `${g}`.replace('-', '−'), 10.5, cE.mid, 'end'))
  }
  p.push(qchemETxt(L - 12, T - 20, 'ln(R / R(0))', 11.5, cE.tealInk, 'end', '700'))
  p.push(qchemETxt((L + R) / 2, B + 42, 'x = r/a', 11.5, cE.tealInk))
  /* the three straight tails: ln(R/R(0)) = -x/n */
  p.push(qchemECurve([[xOf(0), yOf(0)], [xOf(3.5), yOf(-3.5)]], cE.teal, 2.8))
  p.push(qchemECurve([[xOf(0), yOf(0)], [xOf(7), yOf(-3.5)]], cE.amber, 2.8))
  p.push(qchemECurve([[xOf(0), yOf(0)], [xOf(9), yOf(-3)]], cE.orange, 2.8))
  p.push(qchemETxt(xOf(3.5), yOf(-3.5) - 12, '1s · slope −1', 11.5, cE.teal, 'middle', '700'))
  p.push(qchemETxt(xOf(7), yOf(-3.5) - 12, '2s · slope −1/2', 11.5, cE.amber, 'middle', '700'))
  p.push(qchemETxt(xOf(8.55), yOf(-3) - 30, '3s · slope −1/3', 11.5, cE.orange, 'middle', '700'))
  /* the witnesses on the 1s line */
  p.push(qchemEDot(xOf(1), yOf(-1), cE.tealInk, 4.5))
  p.push(qchemEDot(xOf(2), yOf(-2), cE.tealInk, 4.5))
  p.push(qchemETxt(xOf(1) - 12, yOf(-1) + 4, 'e⁻¹', 11.5, cE.tealInk, 'end', '700'))
  p.push(qchemETxt(xOf(2) - 12, yOf(-2) + 4, 'e⁻²', 11.5, cE.tealInk, 'end', '700'))
  p.push(qchemETxt(343, 28, 'the decay family on one log plot: straight lines of slope −1/n', 13, cE.ink, 'middle', '700'))
  p.push(qchemETxt(343, 374, 'witnesses on the 1s line: at x = 1 the amplitude stands at e⁻¹ = 0.36787944; at x = 2, at e⁻² = 0.13533528', 11.5, cE.tealInk))
  return qchemESvg(640, 392, 'Log plot of the 1s, 2s and 3s amplitude tails as straight lines of slope minus 1, minus one half and minus one third, with the e to the minus 1 and e to the minus 2 witnesses dotted on the 1s line', p.join(''))
}

/* Fig 4 — 2s versus 2p: the inner lobe under the 1s core, means at 6a / 5a */
const qchemEFig4 = (): string => {
  const p: string[] = []
  const L = 80, R = 600, T = 60, B = 302
  const xOf = (x: number): number => L + (x / 12) * (R - L)
  const yOf = (v: number): number => B - v * (B - T)
  for (const gx of [2, 4, 6, 8, 10]) p.push(qchemELine(xOf(gx), T, xOf(gx), B, cE.mint, 1))
  p.push(qchemELine(L, B, R + 6, B, cE.ink, 1.8))
  p.push(qchemELine(L, T - 8, L, B, cE.ink, 1.8))
  for (const t of [0, 2, 4, 6, 8, 10, 12]) {
    p.push(qchemELine(xOf(t), B, xOf(t), B + 5, cE.mid, 1.2))
    p.push(qchemETxt(xOf(t), B + 20, `${t}`, 10.5, cE.mid))
  }
  p.push(qchemETxt((L + R) / 2, B + 42, 'x = r/a', 11.5, cE.tealInk))
  p.push(qchemECurve(eSample(P10f, 0, 12).map(([x, v]) => [xOf(x), yOf(v)]), cE.mid, 2, '6 4'))
  p.push(qchemECurve(eSample(P20f, 0, 12).map(([x, v]) => [xOf(x), yOf(v)]), cE.amber, 2.8))
  p.push(qchemECurve(eSample(P21f, 0, 12).map(([x, v]) => [xOf(x), yOf(v)]), cE.teal, 2.8))
  /* the means */
  p.push(qchemELine(xOf(5), T, xOf(5), B, cE.tealInk, 1.6, '5 4'))
  p.push(qchemELine(xOf(6), T, xOf(6), B, cE.amber, 1.6, '5 4'))
  p.push(qchemETxt(xOf(5) - 6, 50, 'mean 2p = 5a', 11, cE.tealInk, 'end', '700'))
  p.push(qchemETxt(xOf(6) + 6, 50, 'mean 2s = 6a', 11, cE.amber, 'start', '700'))
  /* the 1s core peak and the 2s inner peak */
  p.push(qchemEDot(xOf(1), T, cE.mid, 4))
  p.push(qchemETxt(xOf(1) - 10, 50, '1s core peak at a', 11, cE.mid, 'end', '700'))
  const innerY = yOf(P20f(0.763932) / (27.42 * (2 - 5.236068) ** 2 * Math.exp(-5.236068)))
  p.push(qchemEDot(xOf(0.763932), innerY, cE.amber, 4.5))
  p.push(qchemEArrow(xOf(0.763932) + 4, innerY + 6, xOf(0.763932) + 34, 314, cE.amber, 1.8))
  p.push(qchemETxt(xOf(5.236068), 50, '2s outer peak', 11, cE.amber, 'middle', '700'))
  /* curve name labels */
  p.push(qchemETxt(xOf(6.5), B - 208, '2s', 12.5, cE.amber, 'middle', '700'))
  p.push(qchemETxt(xOf(3.2), B - 224, '2p', 12.5, cE.teal, 'middle', '700'))
  p.push(qchemETxt(340, 28, 'penetration: the 2s census carries an inner lobe the 2p census cannot own', 13, cE.ink, 'middle', '700'))
  p.push(qchemETxt(340, 338, 'the 2s inner peak sits at 0.764a, under the 1s core peak at a — the reaching tail', 11.5, cE.tealInk))
  p.push(qchemETxt(340, 356, 'means marked at 5a and 6a; only the s curve owns the inner lobe', 11.5, cE.mid))
  return qchemESvg(640, 374, 'Radial distribution curves for 1s dashed, 2s and 2p against x equals r over a, with the 1s core peak at a, the 2s inner peak at 0.764a under it, the outer 2s peak and the mean radii marked at 5a and 6a', p.join(''))
}

/* Sol fig A — the 2s peak quadratic solved (for the twin-peak exercise) */
const qchemESolA = (): string => {
  const p: string[] = []
  const L = 70, R = 570, T = 70, B = 180
  const xOf = (x: number): number => L + (x / 8) * (R - L)
  const yOf = (v: number): number => B - v * (B - T)
  p.push(qchemETxt(320, 26, 'the 2s quadratic: x² − 6x + 4 = 0 → x = 3 ± √5', 13, cE.ink, 'middle', '700'))
  p.push(qchemELine(L, B, R, B, cE.ink, 1.8))
  p.push(qchemELine(L, T - 8, L, B, cE.ink, 1.8))
  for (const t of [0, 2, 4, 6, 8]) {
    p.push(qchemELine(xOf(t), B, xOf(t), B + 5, cE.mid, 1.2))
    p.push(qchemETxt(xOf(t), B + 18, `${t}`, 10, cE.mid))
  }
  p.push(qchemECurve(eSample(P20f, 0, 8).map(([x, v]) => [xOf(x), yOf(v)]), cE.amber, 2.8))
  p.push(qchemELine(xOf(2), T - 4, xOf(2), B, cE.red, 1.4, '4 3'))
  p.push(qchemEDot(xOf(0.763932), yOf(P20f(0.763932) / 1.526), cE.amber, 4.5))
  p.push(qchemEDot(xOf(5.236068), yOf(1), cE.amber, 4.5))
  p.push(qchemETxt(xOf(0.763932), B + 32, '0.763932a', 10.5, cE.amber, 'middle', '700'))
  p.push(qchemETxt(xOf(2), B + 32, 'node 2a', 10.5, cE.red, 'middle', '700'))
  p.push(qchemETxt(xOf(5.236068), B + 32, '5.236068a', 10.5, cE.amber, 'middle', '700'))
  p.push(qchemETxt(xOf(6.6), yOf(P20f(6.6) / 1.526) - 10, '2s census', 11, cE.amber, 'middle', '700'))
  p.push(qchemETxt(320, 226, 'both roots real: the inner peak sits under the 1s shell (which peaks at a); the outer lies beyond it', 11.5, cE.tealInk))
  return qchemESvg(640, 244, 'The 2s shell census curve with the two quadratic roots marked at 0.763932a and 5.236068a and the red node dashed line at 2a between them', p.join(''))
}

/* Sol fig B — the circular-law ladder 4 / 9 / 16 (for the circular-law exercise) */
const qchemESolB = (): string => {
  const p: string[] = []
  const yOf = (v: number): number => 190 - (v / 16) * 150
  p.push(qchemETxt(320, 26, 'the circular law: the peak sits at x = n²a', 13, cE.ink, 'middle', '700'))
  p.push(qchemELine(110, 40, 110, 192, cE.ink, 1.8))
  const rung = (v: number, color: string, name: string): void => {
    p.push(qchemELine(110, yOf(v), 300, yOf(v), color, 3))
    p.push(qchemEDot(110, yOf(v), color, 4))
    p.push(qchemETxt(312, yOf(v) + 4, name, 12, color, 'start', '700'))
  }
  rung(16, cE.orange, '4f · 16a (n = 4)')
  rung(9, cE.amber, '3d · 9a (n = 3)')
  rung(4, cE.teal, '2p · 4a (n = 2)')
  p.push(qchemETxt(110, 34, 'x = n²a', 10.5, cE.tealInk, 'middle', '700'))
  p.push(qchemETxt(468, 88, 'from 2n/x − 2/n = 0', 11.5, cE.tealInk, 'middle'))
  p.push(qchemETxt(468, 110, 'x = n² exactly', 12, cE.ink, 'middle', '700'))
  p.push(qchemETxt(468, 132, 'the ladder: 4 · 9 · 16', 11.5, cE.amber, 'middle'))
  p.push(qchemETxt(320, 226, 'one rung per circular state: the peak marches out as the square of the principal quantum number', 11.5, cE.tealInk))
  return qchemESvg(640, 244, 'Ladder of circular-state peaks at 4a, 9a and 16a for 2p, 3d and 4f, derived from the one-line circular law', p.join(''))
}

/* Sol fig C — the 2s census address strip (for the peak-vs-mean-vs-rms exercise) */
const qchemESolC = (): string => {
  const p: string[] = []
  const xOf = (x: number): number => 70 + (x / 8) * 500
  p.push(qchemETxt(320, 26, 'the 2s census addresses on one axis', 13, cE.ink, 'middle', '700'))
  p.push(qchemELine(70, 120, 600, 120, cE.ink, 1.8))
  for (const t of [0, 2, 4, 6, 8]) {
    p.push(qchemELine(xOf(t), 120, xOf(t), 125, cE.mid, 1.2))
    p.push(qchemETxt(xOf(t), 141, `${t}`, 10, cE.mid))
  }
  p.push(qchemEDot(xOf(0.763932), 120, cE.amber, 5))
  p.push(qchemETxt(xOf(0.763932), 106, 'inner 0.764a', 10.5, cE.amber, 'middle', '700'))
  p.push(qchemEDot(xOf(5.236068), 120, cE.amber, 5))
  p.push(qchemETxt(xOf(5.236068), 106, 'outer 5.236068a', 10.5, cE.amber, 'middle', '700'))
  p.push(qchemELine(xOf(6), 60, xOf(6), 120, cE.tealInk, 1.8, '5 4'))
  p.push(qchemETxt(xOf(6) - 6, 88, 'mean 6a', 11, cE.tealInk, 'end', '700'))
  p.push(qchemELine(xOf(6.480741), 60, xOf(6.480741), 120, cE.orange, 1.8, '5 4'))
  p.push(qchemETxt(xOf(6.480741) + 6, 104, 'rms 6.480741a', 11, cE.orange, 'start', '700'))
  p.push(qchemETxt(320, 174, 'the outer peak leads the mean leads the rms: 5.236068 < 6 < 6.480741 — the census leans right', 11.5, cE.tealInk))
  p.push(qchemETxt(320, 192, 'the inner peak at the left edge is the penetration lobe the averages never see', 11.5, cE.mid))
  return qchemESvg(640, 210, 'Axis strip of the 2s census addresses: inner peak 0.764a, outer peak 5.236068a, mean 6a and rms 6.480741a in order', p.join(''))
}

/* Sol fig D — the 1s log-line witnesses (for the decay exercise) */
const qchemESolD = (): string => {
  const p: string[] = []
  const xOf = (x: number): number => 80 + (x / 3.5) * 250
  const yOf = (v: number): number => 50 + (-v / 3.5) * 140
  p.push(qchemETxt(320, 26, 'the 1s tail: two witnesses on one log line', 13, cE.ink, 'middle', '700'))
  p.push(qchemELine(80, 190, 360, 190, cE.ink, 1.6))
  p.push(qchemELine(80, 44, 80, 190, cE.ink, 1.6))
  p.push(qchemECurve([[xOf(0), yOf(0)], [xOf(3.5), yOf(-3.5)]], cE.teal, 2.8))
  p.push(qchemETxt(80, 38, 'ln(R / R(0))', 10.5, cE.tealInk, 'start', '700'))
  p.push(qchemETxt(220, 208, 'x = r/a', 10.5, cE.tealInk))
  p.push(qchemETxt(xOf(1), 206, '1', 10, cE.mid))
  p.push(qchemETxt(xOf(2), 206, '2', 10, cE.mid))
  p.push(qchemEDot(xOf(1), yOf(-1), cE.tealInk, 4.5))
  p.push(qchemEDot(xOf(2), yOf(-2), cE.tealInk, 4.5))
  p.push(qchemETxt(xOf(1) + 10, yOf(-1) - 8, 'e⁻¹ = 0.36787944', 11, cE.tealInk, 'start', '700'))
  p.push(qchemETxt(xOf(2) + 10, yOf(-2) - 8, 'e⁻² = 0.13533528', 11, cE.tealInk, 'start', '700'))
  p.push(qchemETxt(470, 100, 'one factor of e per a-unit:', 11.5, cE.mid, 'middle'))
  p.push(qchemETxt(470, 122, '0.0498 at 3a, 0.0183 at 4a', 11.5, cE.mid, 'middle'))
  return qchemESvg(640, 230, 'Log line of the 1s amplitude tail with the two witnesses e to the minus 1 and e to the minus 2 dotted at one and two Bohr radii', p.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
export const lessonQchemE: Lesson = {
  id: 'qchem-radial-variations',
  number: '4.5',
  title: 'Variations of Radial Wave Function R',
  concepts: [
    'radial wavefunction',
    'normalization',
    'amplitude at the nucleus',
    'radial distribution peak',
    'exponential decay scale',
    'penetration',
    'shielding preview',
  ],
  objectives: [
    'Write the six explicit radial functions R₁₀ through R₃₂ in the x = r/a register and verify each normalizes to 1 at the 10⁻⁶ Simpson census.',
    'Compute the nucleus amplitudes 2, 0.70710678 and 0.38490018 with ratios 0.35355339 and 0.19245009, and state why only s functions reach r = 0.',
    'Locate the radial-distribution peaks exactly: the 2s twins 3 − √5 = 0.763932a and 3 + √5 = 5.236068a, the circular law 4/9/16 for 2p/3d/4f, and the 3s numeric triple 0.74, 4.1859, 13.074.',
    'Read the exponential decay law off the functions — each amplitude falls by a factor e for every a-units of x = r/a divided by n — and price the 1s witnesses 0.36787944 at a and 0.13533528 at 2a.',
    'Contrast 2s and 2p penetration (mean radii 6a against 5a, yet an s-tail that reaches the nucleus) and name the shielding doorway this opens into chapter 5.',
  ],
  prerequisites: ['qchem-node-arithmetic'],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'openstax-university-physics'],
  blocks: [
    /* ---------- section 1: Six Functions Carry the Story ---------- */
    { kind: 'heading', text: 'Six Functions Carry the Story' },
    { kind: 'para', text: 'Every picture of the hydrogen atom that chemistry ever draws — a 1s sphere, a 2p dumbbell, a 3d clover — stands on a radial foundation that this lesson now writes out in full. Lesson 4.3 found the nodes; lesson 4.4 added the spin; lesson 4.6 will dress the angular scaffolding. What remains between them is the atom\u2019s load-bearing wall: the **radial wave function** R, the part of the full wave function Ψ = R·Y that handles distance. Six explicit functions carry the whole story for n = 1, 2 and 3 — R₁₀ through R₃₂ — and every one of the chapter\u2019s later claims (orbital sizes, shapes, shieldings, spectroscopies) is a sentence about one of these six formulas. They are worth writing out, worth normalizing, and worth knowing line by line: not because anyone memorizes coefficients, but because each formula is a small machine whose parts — a prefactor, a polynomial, an exponential — each do one measurable job.' },
    { kind: 'para', text: 'Set the register first. Throughout this lesson the distance variable is $x = r/a$, where $a = a_0 = 0.5291772$ Å is the Bohr radius for nuclear charge $Z = 1$ (the NIST CODATA-2018 value, quoted at the register\u2019s rounding). Measuring distance in units of a makes every formula clean: the polynomials count their nodes at small integers, and the exponentials carry slopes that are simple fractions. Each function below is quoted in the standard units $a^{-3/2}$ — the units R must carry so that $|\\Psi|^2$ integrates to a pure probability — and each is the product of exactly three factors: a **prefactor** (pure bookkeeping that fixes the normalization), a **polynomial** (which owns the radial nodes and the value at the nucleus), and an **exponential** (which owns the reach). Keep those three jobs separate and every puzzle this lesson poses will solve itself.' },
    { kind: 'equation', latex: 'R_{10}(r) = 2\\,a^{-3/2}\\,e^{-r/a}', note: 'R₁₀, the 1s function: a pure exponential, nuclear amplitude $2\\,a^{-3/2}$, no radial node — the atom\u2019s ground-state floor' },
    { kind: 'equation', latex: 'R_{20}(r) = \\dfrac{1}{2\\sqrt{2}}\\,a^{-3/2}\\,(2 - x)\\,e^{-x/2}, \\qquad x = \\dfrac{r}{a}', note: 'R₂₀, the 2s function: one radial node at x = 2, nuclear amplitude $0.70710678\\,a^{-3/2}$ — the polynomial flips sign through the node' },
    { kind: 'equation', latex: 'R_{21}(r) = \\dfrac{1}{2\\sqrt{6}}\\,a^{-3/2}\\,x\\,e^{-x/2}', note: 'R₂₁, the 2p function: rises linearly from the nuclear zero, no radial node — angular momentum in its simplest dress' },
    { kind: 'equation', latex: 'R_{30}(r) = \\dfrac{2}{81\\sqrt{3}}\\,a^{-3/2}\\,(27 - 18x + 2x^2)\\,e^{-x/3}', note: 'R₃₀, the 3s function: two radial nodes inside the same envelope, nuclear amplitude $0.38490018\\,a^{-3/2}$' },
    { kind: 'equation', latex: 'R_{31}(r) = \\dfrac{8}{27\\sqrt{6}}\\,a^{-3/2}\\,\\left(1 - \\dfrac{x}{6}\\right)x\\,e^{-x/3}', note: 'R₃₁, the 3p function: one radial node at x = 6, and the x factor that keeps it out of the nucleus' },
    { kind: 'equation', latex: 'R_{32}(r) = \\dfrac{4}{81\\sqrt{30}}\\,a^{-3/2}\\,x^2\\,e^{-x/3}', note: 'R₃₂, the 3d function: the circular state of n = 3 — no polynomial beyond x², no radial node, the cleanest exponential of the six' },
    { kind: 'para', text: 'Read the six like a family portrait. The three s functions (R₁₀, R₂₀, R₃₀) are the only ones with a nonzero polynomial at x = 0, so they are the only ones that reach the nucleus — a fact this lesson will price numerically in section 3. The polynomial of each non-s function carries the factor $x^l$ (x for p, x² for d), the angular-momentum suppression that keeps those electrons away from r = 0. The exponential\u2019s slope tightens as n grows — $e^{-x}$ for the n = 1 row, $e^{-x/2}$ for n = 2, $e^{-x/3}$ for n = 3 — which is the whole story of orbital reach, made quantitative in section 5. And the prefactors, forbidding as they look ($2/(81\\sqrt{3})$, $4/(81\\sqrt{30})$), are not decoration: each is exactly the constant that makes its function normalize to 1. That claim is the next section\u2019s business, and it can be checked to six decimal places.' },
    { kind: 'callout', tone: 'warn', title: 'Three factors, three jobs — never mix them', text: 'The commonest reading error is to blame the wrong factor for a feature. A **node** lives in the polynomial: no exponential ever crosses zero, so a radial node can only appear where the polynomial does. The **reach** lives in the exponential alone: the prefactor cannot stretch or shrink the tail, it only scales heights. The **absolute scale** — including the nucleus amplitudes of section 3 — lives in the prefactor together with the polynomial\u2019s value at the origin. When an exam sketch shows a 2s function that dips to zero anywhere but x = 2, or a 2p function that starts above the axis at r = 0, the error is a mixed-up factor assignment, and the register table in this section is the fastest diagnosis.' },
    { kind: 'terms', items: [
      { term: 'radial wave function', def: 'the distance part R(r) of the hydrogen wave function Ψ = R·Y: it owns the nodes, the nuclear amplitude, and the exponential reach, while the angular part Y owns the shape' },
      { term: 'normalization', def: 'the contract that total probability is 1: the integral of |R|² times the shell weight r² over all r must equal exactly 1 for every bound-state function' },
      { term: 'amplitude at the nucleus', def: 'the value R(0) read at r = 0: nonzero only for s functions (2, 0.70710678, 0.38490018 in the standard units) — the ladder a nuclear probe actually feels' },
      { term: 'radial distribution', def: 'the shell census P(r) = r²·R²: the probability of finding the electron between r and r + dr, whose peaks locate the orbitals\u2019 most probable radii' },
      { term: 'the x = r/a register', def: 'distance measured in Bohr radii (a = 0.5291772 Å at Z = 1): the unit in which every node, peak and slope of this lesson is a small exact number' },
    ] },
    { kind: 'table', caption: 'The radial register — six functions, one census: nucleus amplitudes, RDF peaks, radial nodes and tail slopes, all engine-recomputed', head: ['function', 'amplitude at nucleus', 'RDF peaks (a units)', 'radial nodes', 'tail slope per a'], rows: [
      ['R₁₀ (1s)', '2', '1 (at a)', 'none', '−1'],
      ['R₂₀ (2s)', '0.70710678', '0.763932 and 5.236068', 'one (at 2a)', '−1/2'],
      ['R₂₁ (2p)', '0', '4', 'none', '−1/2'],
      ['R₃₀ (3s)', '0.38490018', '0.74, 4.1859, 13.074', 'two (near 1.90a and 7.10a)', '−1/3'],
      ['R₃₁ (3p)', '0', '3 and 12', 'one (at 6a)', '−1/3'],
      ['R₃₂ (3d)', '0', '9', 'none', '−1/3'],
    ] },
    { kind: 'para', text: 'Keep this table within reach — it is the lesson\u2019s whole delivery, compressed. Two of its columns are quoted from other lessons\u2019 ground and are re-derived here only where the function itself hands them over: the 2s node at 2a and the 3p node at 6a are read directly off the polynomials (set 2 − x and 1 − x/6 to zero), while the 3s node pair near 1.90a and 7.10a is lesson 4.3\u2019s arithmetic, recomputed here for completeness. The two columns this lesson newly earns are the nucleus amplitudes (section 3) and the RDF peaks (section 4). The tail-slope column is section 5\u2019s whole content in one glance: the reach doubles from 1s to 2s and triples from 1s to 3s, because the exponential\u2019s denominator is n itself.' },
    { kind: 'para', text: 'One habit before the sections turn: whenever a claim below quotes a number — an amplitude, a peak, a ratio — the engine behind this lesson has recomputed it from the six formulas above, not copied it. That is the same discipline you should carry: every figure in the register is two lines of arithmetic away from the formulas, and the sections that follow walk those two lines in full.' },

    /* ---------- section 2: The Normalization Census ---------- */
    { kind: 'heading', text: 'The Normalization Census' },
    { kind: 'para', text: 'A wave function is a promise before it is a prediction: whatever $\\Psi$ may be, the theory stakes its meaning on the claim that the electron is found *somewhere* with probability 1. For a radial function the geometry sharpens the promise. The volume element in spherical coordinates carries $r^2$, so the probability the electron sits between r and r + dr is proportional to $[R(r)]^2 r^2\\,dr$ — the shell weight $r^2$ is not a choice but the price of living in three dimensions. Normalization is the demand that this integrand, gathered over all distances, sums to exactly 1.' },
    { kind: 'equation', latex: '\\int_0^{\\infty} \\left[R_{nl}(r)\\right]^2 r^2\\,dr = 1 \\qquad \\text{for every } n, l', note: 'the orthonormality contract: in the x register the same statement reads as the integral of R² x² dx over x from 0 to infinity' },
    { kind: 'para', text: 'Each prefactor in section 1 is engineered to satisfy that equation exactly — but the claim is checkable, not magical, and checking it is a habit worth building. The engine\u2019s census does it numerically: it samples $[R(x)]^2 x^2$ on a Simpson grid out to x = 200 (beyond which every exponential has decayed below $10^{-28}$) and demands the integral land within $10^{-6}$ of 1. All six pass. The same census, run by hand on the simplest member, is worth one full walk-through, because it shows the machinery with nothing hidden: prefactor, shell weight, exponential, and the factorial integral that closes the deal.' },
    { kind: 'example', title: 'The R₁₀ normalization, by hand', steps: [
      'Take the function: in the x register the a-units cancel against the shell weight, so the 1s census to run is the integral $\\int 4x^2 e^{-2x}\\,dx$.',
      'Now, split the product: the census equals 4 times the factorial integral $\\int x^2 e^{-2x}\\,dx$.',
      'Now, quote the factorial integral: $\\int_0^{\\infty} x^2 e^{-2x}\\,dx = 2!/2^3 = 2/8 = 1/4$ — factorial over the cube of the decay constant.',
      'Take the product: $4 \\times 1/4 = 1$ exactly — the census closes with no rounding at all.',
      'Hence the 1s function keeps the normalization promise identically; the other five keep it the same way, with uglier factorials that the Simpson census verifies to $10^{-6}$.',
    ], answer: 'The integral of R₁₀² x² dx equals 4 × (2/8) = 1 — the ground state keeps its promise exactly.' },
    { kind: 'callout', tone: 'insight', title: 'Normalization is a checkable promise, not a decoration', text: 'Treat every prefactor you will ever meet as a falsifiable claim. If a source hands you a radial function whose integral of R²x² misses 1, the function is wrong — no interpretation can rescue it. The engine\u2019s census (Simpson, all six within 10⁻⁶) is the same reflex a working computational chemist applies before trusting any trial orbital: normalize first, interpret second. The habit costs one integral and catches every slip of a lost factor of 2, a mis-copied square root, or an exponent off by a sign.' },
    { kind: 'para', text: 'The census also closes the units question that the prefactors raise. R carries the units $a^{-3/2}$ because $|\\Psi|^2$ must carry $a^{-3}$ (one over a volume) and the angular part is dimensionless; the shell weight $r^2\\,dr$ then carries $a^3$, and the two cancel to a pure number — which is why the x-register integrand $x^2[R(x)]^2$ is dimensionless and why the same census runs unchanged for any atom scaled by $Z$: for a hydrogen-like ion of nuclear charge $Z$ the radius register simply becomes $x = Zr/a$, the amplitudes grow as $Z^{3/2}$, and the normalization promise is unchanged. Everything priced in this lesson is therefore already in the form the multi-electron chapters will reuse.' },
    { kind: 'para', text: 'Notice what the shell weight did along the way. R₁₀ itself is largest at the nucleus and simply decays; yet the electron is *not* most likely at r = 0, because the census weights by $x^2$ — there are vastly more places to be in a shell of radius x than at the point x = 0. The product $x^2[R(x)]^2$ starts at zero, climbs, and falls: it is a different animal from R, with different peaks, and it is the quantity experiments actually sample. Section 4 gives that product a name, a graph, and a set of exact peak locations; the normalization census has already taught us to integrate it, which is the only skill the peaks will demand.' },

    /* ---------- section 3: At the Nucleus ---------- */
    { kind: 'heading', text: 'At the Nucleus' },
    { kind: 'para', text: 'Walk the six functions to r = 0 and the family splits. The s row walks in with its full amplitude: R₁₀(0) = 2, R₂₀(0) = 0.70710678 (that is, $2 \\times 1/(2\\sqrt{2}) = 1/\\sqrt{2}$), R₃₀(0) = 0.38490018 ($2/(3\\sqrt{3})$). Every non-s function walks in at exactly zero — R₂₁(0) = R₃₁(0) = R₃₂(0) = 0 — because each carries the factor $x^l$, and a positive power of x kills the value at the origin. The split is not an accident of the coefficients; it is structural, and it deserves its derivation before its numbers.' },
    { kind: 'derivation', title: 'Why p and d vanish at the nucleus', statement: 'Insert $r = 0$ into the six functions and only the s row survives. The reason is structural: near the origin, the regular solution of the radial equation behaves as $x^l$, so angular momentum itself — not any choice of coefficients — keeps p and d density away from $r = 0$.', steps: [
      { label: 'Read the small-x behavior', formula: 'R_{nl} \\sim x^{l} \\qquad (x \\to 0)', explanation: 'The radial equation\u2019s regular solution must vanish as x to the l at the origin; any gentler behavior makes the kinetic term diverge and the wave function physically unacceptable.' },
      { label: 'Find the factor in each family', formula: 'R_{21} \\propto x, \\qquad R_{31} \\propto x\\left(1 - \\tfrac{x}{6}\\right), \\qquad R_{32} \\propto x^2', explanation: 'The monomial sits visibly in every non-s formula of section 1: once for p, twice for d — the centrifugal barrier written as algebra.' },
      { label: 'Evaluate at the nucleus', formula: 'R_{21}(0) = R_{31}(0) = R_{32}(0) = 0', explanation: 'A positive power of x is zero at x = 0, exactly and forever — no numerical fine print, no exception for excited states.' },
    ], result: 'Only s functions reach the nucleus, with the ladder $R_{n0}(0) = 2/n^{3/2}$ in $a^{-3/2}$: the values $2$, $0.70710678$, $0.38490018$ for n = 1, 2, 3, and every p and d entry exactly zero.' },
    { kind: 'para', text: 'Now price the s ladder. The values fall as $2/n^{3/2}$ — from 2 to 0.70710678 to 0.38490018 — so the ratios to the ground state are $0.35355339$ (2s over 1s) and $0.19245009$ (3s over 1s). Higher s states still touch the nucleus, but ever more lightly: the n = 3 electron spends its normalization budget mostly farther out, and the register says so exactly — the ratios 0.35355339 and 0.19245009 are the whole hierarchy, quoted at full precision. The physics word for this hierarchy is **penetration**, and its full chemistry is section 6\u2019s destination; here the point is the clean arithmetic — one law, two ratios, no exceptions.' },
    { kind: 'para', text: 'A caution about reading those ratios, because the ladder invites over-interpretation. The falling nucleus amplitudes do **not** say that a 3s electron is somehow fainter or less real than a 1s electron — every function here is normalized to exactly 1 by the last section\u2019s census. What they say is about *distribution*: a higher-n function has agreed to spread its fixed unit of probability over a larger and more distant territory, so less of it remains near the origin. The 3s value 0.38490018 is the 1s value 2 diluted by geometry, not by importance. Keep the distinction in view and the penetration contrast of section 6 — where the 2s tail\u2019s inner reach matters precisely because it is exceptional among n = 2 states — will read as the natural continuation of this ladder rather than a paradox.' },
    { kind: 'figure', svg: qchemEFig1(), caption: 'Figure 1 — the nucleus-amplitude ladder. Bars at 2, 0.7071 and 0.3849 for the three s functions (heights in the standard a-units of R); the ratio arrows mark ×0.35355339 and ×0.19245009 against the 1s bar. The dashed row at zero is the p and d entry: angular momentum keeps every l greater than 0 out of the nucleus.' },
    { kind: 'para', text: 'The split has a laboratory signature, and it is the first place this lesson earns its chemistry keep. A nucleus is a probe of local electron density: hyperfine contact interactions, and the isomer-shift register of Mössbauer-type spectroscopy, read the electron density *at the nucleus* — and by the ladder just derived, they feel s electrons only. When a chemist says an s electron “sees the nucleus” or that spin density at a nucleus reports an unpaired s character, the sentence is this section\u2019s arithmetic wearing laboratory clothes: no s factor, no signal; some s factor, signal proportional to $|R(0)|^2$. The same selectivity will decide, in chapter 5, which electrons hide behind which: an inner shell shields an outer s electron less than an outer p electron, precisely because the s function\u2019s tail walks under the core while p and d stay outside.' },
    { kind: 'formula', name: 'The nucleus-amplitude law', latex: 'R_{n0}(0) = \\dfrac{2}{n^{3/2}\\,a^{3/2}} \\;\\Longrightarrow\\; \\dfrac{R_{n0}(0)}{R_{10}(0)} = n^{-3/2}', note: '2, 0.70710678, 0.38490018 for n = 1, 2, 3 — ratios 0.35355339 and 0.19245009; every l greater than 0 contributes exactly 0' },
    /* ---------- section 4: The Radial Distribution Function ---------- */
    { kind: 'heading', text: 'The Radial Distribution Function' },
    { kind: 'para', text: 'Section 2 built the integrand; this section names it and reads its peaks. The **radial distribution function** — the RDF, and the exact phrase the GATE syllabus uses — is $P(r) = r^2 [R(r)]^2$: the probability per unit dr of finding the electron anywhere in the thin spherical shell between r and r + dr. The distinction from R itself is worth hammering: R measures density *at a point*, P measures census *in a shell*, and the factor r² that separates them is the geometry of three dimensions. A 1s electron has its largest amplitude at the nucleus, yet its RDF is zero there and peaks at a — because near the origin there is almost no shell to live in. When textbooks sketch “the size of an orbital,” they are sketching P, not R; when experiments locate an electron, they sample P. Every peak quoted from here on is a peak of the shell census.' },
    { kind: 'equation', latex: 'P_{nl}(r) = r^2\\,\\left[R_{nl}(r)\\right]^2, \\qquad \\int_0^{\\infty} P_{nl}(r)\\,dr = 1', note: 'the shell census: in the x register, P behaves as x²R², and the peaks are where its logarithmic derivative vanishes' },
    { kind: 'para', text: 'The peaks surrender to one move: take the logarithmic derivative of P, set it to zero, and solve. The logarithm turns products into sums, so each factor of the census — the shell weight $x^2$, the polynomial, the exponential — contributes one clean term, and the polynomial’s zeros are automatically excluded (there the census itself is zero, a node, not a peak). For the six-function register the move produces three kinds of answers: a quadratic for 2s, a one-liner for 2p, and a law for the circular states. Each deserves its derivation.' },
    { kind: 'derivation', title: 'The 2s twin peaks', statement: 'The 2s shell census is $x^2 (2 - x)^2 e^{-x}$ on $x = r/a$ (up to a constant). Two maxima are visible already — an inner lobe and an outer lobe, separated by the node at x = 2. Find both exactly.', steps: [
      { label: 'Take the logarithmic derivative', formula: '\\frac{d}{dx}\\ln P = \\frac{2}{x} - \\frac{2}{2 - x} - 1 = 0', explanation: 'The shell weight contributes 2/x, the squared polynomial 2/(2 − x) with a sign, the exponential the constant −1.' },
      { label: 'Clear the denominators', formula: '2(2 - x) - 2x - x(2 - x) = 0 \\;\\Longrightarrow\\; x^2 - 6x + 4 = 0', explanation: 'Multiplying through by x(2 − x) folds the census into one quadratic; the factors x and 2 − x are the boundary zeros, not stationary points.' },
      { label: 'Solve the quadratic', formula: 'x = \\frac{6 \\pm \\sqrt{36 - 16}}{2} = 3 \\pm \\sqrt{5}', explanation: 'The discriminant 20 keeps both roots real and positive — an inner and an outer maximum, twins separated by the node.' },
      { label: 'Quote the register', formula: '3 - \\sqrt{5} = 0.763932, \\qquad 3 + \\sqrt{5} = 5.236068', explanation: 'Engine-bisected on the log derivative and agreeing with the quadratic to every quoted digit.' },
    ], result: 'The 2s radial distribution peaks at $0.763932\\,a$ and $5.236068\\,a$ — an inner lobe buried inside the 1s shell (which peaks at $a$) and an outer lobe beyond it.' },
    { kind: 'para', text: 'The twin structure is the 2s function’s signature, and it is worth reading slowly. The inner peak at 0.763932a sits *inside* the 1s most-probable radius: when the 2s electron dips toward the nucleus, it genuinely passes under the 1s shell, which is the fact that will make s electrons hard to shield in chapter 5. The outer peak at 5.236068a is where the 2s electron usually lives, farther out than the 2p peak at 4a — so by its outer lobe the 2s electron looks *bigger* than 2p, while by its inner lobe it looks *closer in*. Both statements are true simultaneously, and the RDF carries both honestly. Every sketch of “2s” that shows only one lobe has quietly erased half the physics.' },
    { kind: 'figure', svg: qchemEFig2(), caption: 'Figure 2 — the shell census P(x) = x²R² for 2s, 2p and 3d, each curve scaled to its own peak for shape comparison. The 2s twins stand at 3 − √5 = 0.763932 and 3 + √5 = 5.236068, split by the node at 2a; 2p peaks at 4; 3d at 9. The exponential tails all march to the right, longer for larger n.' },
    { kind: 'para', text: 'Now the one-liner and the law. For 2p the census is $x^4 e^{-x}$ (shell weight plus the squared monomial), and its logarithmic derivative $4/x - 1 = 0$ gives the peak at x = 4 — one line, no quadratic, because a pure monomial times a pure exponential has no interior structure beyond its single maximum. The 3d census is $x^6 e^{-2x/3}$, and $6/x - 2/3 = 0$ gives x = 9. Look at the sequence 4, 9 for 2p, 3d: these are n² for n = 2, 3. That is not a coincidence — it is the circular-state law, and 4f completes it at 16.' },
    { kind: 'derivation', title: 'The circular-state peak law', statement: 'For a circular state, $l = n - 1$, the radial function is one monomial times one exponential: $R \\propto x^{n-1} e^{-x/n}$. The shell census then has a single maximum, at a memorable address.', steps: [
      { label: 'Build the census', formula: 'P \\propto x^2 [R]^2 \\propto x^{2n} e^{-2x/n}', explanation: 'The shell weight adds two powers to the monomial: 2(n − 1) + 2 = 2n — the whole polynomial melts into one exponent.' },
      { label: 'Set the logarithmic derivative to zero', formula: '\\frac{d \\ln P}{dx} = \\frac{2n}{x} - \\frac{2}{n} = 0', explanation: 'One maximum only — no polynomial wiggles remain for circular states, so the census has no inner lobes to find.' },
      { label: 'Solve and check the register', formula: 'x = n^2: \\quad 2p \\to 4, \\qquad 3d \\to 9, \\qquad 4f \\to 16', explanation: 'The peak marches out as the square of the principal quantum number — and every circular member of the six-function register lands on the law.' },
    ], result: 'Circular states (l = n − 1) peak at $n^2 a$: the law behind 2p at $4a$, 3d at $9a$ and 4f at $16a$, and the anchor every radial-distribution sketch is graded against.' },
    { kind: 'para', text: 'The 3s row shows what the census does when the polynomial keeps its wiggles. With two nodes inside the envelope, the 3s census has **three** peaks — and the outer two flank the nodes while the innermost huddles near the nucleus. The logarithmic derivative $2/x + 2(4x - 18)/(27 - 18x + 2x^2) - 2/3 = 0$ mixes a rational term with the quadratic, so the roots no longer come out of a school quadratic; the engine finds them by bisection and pins them at 0.74, 4.1859 and 13.074. The middle value is fascinating: the 3s census has a peak at 4.1859a, almost exactly where the 2p census peaks (4a) — three shells, one neighborhood. And note the honest asymmetry of the outermost: the 3s census leans far out to 13.074a, well past the 3d peak at 9a, because the s envelope keeps a long quiet tail.' },
    { kind: 'algorithm', title: 'The bisection census for the 3s peaks', lines: [
      { code: 'form the log derivative: dlnP(x) = 2/x + 2·dQ/Q − 2/3, with Q = 27 − 18x + 2x², dQ = 4x − 18', note: 'the derivative of ln of the census; Q is the 3s polynomial' },
      { code: 'bracket the sign changes: (0.3, 1.5), (2.2, 5.5), (7.5, 16.0)', note: 'one bracket per peak; the census is zero at the two nodes inside these windows' },
      { code: 'bisect each bracket 80 rounds, keeping the half where dlnP changes sign', note: 'the window shrinks below any display rounding long before the last round' },
      { code: 'report to 4 decimals: 0.74, 4.1859, 13.074', note: 'the pinned triple, engine-recomputed and ordered inner to outer' },
    ], note: 'Pure arithmetic, no imports beyond mathematics: the same census the lesson engine runs on every reload.' },
    { kind: 'para', text: 'One honesty note before the tail: the peak is the *most probable* radius, not the mean. For 2s the two disagree loudly — the outer peak sits at 5.236068a while the mean radius (section 6’s ledger) is 6a, because the census leans right: its long tail drags the average beyond the most-likely address. For the circular states the gap is smaller but real (2p peaks at 4a, mean 5a). Nothing is wrong when peak and mean differ; they answer different questions, and exams love to set the confusion as a trap. Quote the peak for “most probable radius,” the mean for “average radius,” and never swap the labels.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: GATE CY on the radial distribution function', text: 'The GATE 2026 CY syllabus, Section-1 “Structure”, reads verbatim: “Rotational motion: Angular momentum operators, Rigid rotor. Hydrogen and hydrogen-like atoms: atomic orbitals; radial distribution function. Multi-electron atoms: orbital approximation; electron spin; Pauli exclusion principle; slater determinants.” The phrase “radial distribution function” is this section’s exact ground: expect one-mark peak locations (2p at 4a; the circular law n²a), two-mark derivations (the 2s quadratic x² − 6x + 4 = 0), and sketch questions where the twins and the node must all appear. Every number quoted here is engine-recomputed from the six functions — safe to cite.' },

    /* ---------- section 5: The Exponential Tail ---------- */
    { kind: 'heading', text: 'The Exponential Tail' },
    { kind: 'para', text: 'Every one of the six functions ends its formula with an exponential, and the denominators follow a pattern too clean to be decoration: $e^{-x}$ for the n = 1 row, $e^{-x/2}$ for n = 2, $e^{-x/3}$ for n = 3. The tail law is $e^{-x/n}$ — read it directly off the register, no derivation needed, because the exponential factor of $R_{nl}$ is $e^{-\\rho/2}$ with $\\rho = 2x/n$, and $\\rho/2$ is just $x/n$. In plain language: **the amplitude falls by a factor e for every n Bohr radii of distance**. The 1s amplitude thins by e each a-units; the 2s by e every 2a; the 3s by e every 3a. Angular momentum does not enter the tail at all — the register table’s slope column reads −1, −1/2, −1/3, −1/3 by n alone, which is why 2s and 2p share one slope and 3s, 3p, 3d share another.' },
    { kind: 'equation', latex: 'R_{nl}(x) \\sim e^{-x/n} \\qquad \\text{with } x = r/a', note: 'the decay scale law: the e-folding length is n·a, set by the principal quantum number alone — l plays no role in the tail' },
    { kind: 'para', text: 'Price the law with the 1s witnesses, because they are the numbers every subsequent chapter silently assumes. One Bohr radius out, the 1s amplitude has fallen to $e^{-1} = 0.36787944$ of its nuclear value — a little over a third. Two Bohr radii out, $e^{-2} = 0.13533528$ — about one-seventh, and every further a-units takes another full factor of e: 0.0498 at 3a, 0.0183 at 4a. That cascade is why the 1s electron is a point-dweller by orbital standards and why chemistry happens where orbitals overlap: by 3a-units the 1s function is effectively gone. The same witnesses, shifted by the law, locate the 2s and 3s tails: the 2s amplitude stands at e⁻¹ of its own nuclear value at 2a, the 3s at 3a — the tail family on the log plot is three straight lines of slope −1/n, and the slopes are the whole story.' },
    { kind: 'figure', svg: qchemEFig3(), caption: 'Figure 3 — the decay family on one log plot. The logarithm of each amplitude (scaled to its own nuclear value) is a straight line of slope −1/n: −1 for 1s, −1/2 for 2s, −1/3 for 3s. The witnesses sit on the 1s line: e⁻¹ = 0.36787944 at x = 1 and e⁻² = 0.13533528 at x = 2. Straightness is the exponential’s fingerprint.' },
    { kind: 'para', text: 'Why should bigger n mean a longer reach? The energy ledger behind the register says the n-th shell sits higher by $1/n^2$ (lesson 4.1’s ladder), and a loosely bound electron has every reason to wander: the exponential’s e-folding length is n·a precisely because the tail must reach far enough to carry its normalization budget over a larger territory. The consequence for chemistry is immediate. Valence electrons — the outer shells chemistry bonds with — have tails that overlap neighbors many a-units away, while core electrons are locked in by tails that die within one or two. When chapter 7 builds molecular orbitals from atomic ones, the overlap integrals that decide bonding strengths are, at heart, products of these tails evaluated at neighboring distances.' },
    { kind: 'callout', tone: 'warn', title: 'The tail is set by n, not by l', text: 'A persistent misconception reads the tail off the orbital label: “d orbitals are more compact than s orbitals.” The register says otherwise. Within one shell the exponential is shared — 3s, 3p and 3d all decay as e to the −x/3 — so all three reach equally far in principle. What differs is the *interior*: the x-to-the-l factor pushes the onset of density outward, and the polynomials scatter nodes and inner lobes. Compactness is an interior statement (where the census concentrates), reach is an n statement. Keep the two axes separate: n owns the tail, l owns the interior.' },

    /* ---------- section 6: Penetration and the Doorway ---------- */
    { kind: 'heading', text: 'Penetration and the Doorway to Many Electrons' },
    { kind: 'para', text: 'Set the two n = 2 census curves side by side and the picture seems contradictory. By the outer lobe, 2s is the bigger orbital: its census peaks at 5.236068a against 2p’s 4a, and its mean radius is 6a against 2p’s 5a — so the average 2s electron is *farther* out than the average 2p electron. Yet by the inner lobe, 2s is the closer-in orbital: its census rises again at 0.763932a, under the 1s core shell, while the 2p census — pinned by the x factor — stays essentially shut out of the core. Both readings are correct, and the pair of them is exactly what **penetration** means: not a smaller mean radius, but inner weight — density delivered to regions the other electron never visits. The rms radii make the outer reading quantitative: the 2s census spreads to $\\sqrt{42}\\,a = 6.480741a$ against 2p’s $\\sqrt{30}\\,a = 5.477226a$.' },
    { kind: 'figure', svg: qchemEFig4(), caption: 'Figure 4 — the penetration picture. The 1s core census (dashed) peaks at a; the 2s census (amber) carries twin lobes — an inner peak at 0.764a under the core, an outer peak beyond it; the 2p census (teal) peaks at 4a with no inner lobe at all. The mean radii are marked at 6a (2s) and 5a (2p): penetration is the inner lobe, not a smaller mean.' },
    { kind: 'para', text: 'In a one-electron atom the contradiction costs nothing, because nothing competes with the nucleus for the electron’s attention: hydrogen’s energies depend on n alone, and $E_{2s} = E_{2p}$ exactly — the degeneracy that lesson 4.1’s ladder displays and that this lesson’s two functions still share. The accident is the pure Coulomb potential’s own symmetry; it is hydrogen’s signature and it will not survive company. Put other electrons around the nucleus and each outer electron now feels the nucleus partly hidden behind the inner shells — shielded, in proportion to how much of its density sits *inside* the core. The 2s electron, with its 0.764a lobe and its nonzero nuclear amplitude, spends some of its probability where the 1s electrons cannot hide the nucleus; the 2p electron, locked outside by its x factor, never does. Less shielding means a lower, tighter energy: in any multi-electron atom $E_{2s}$ falls below $E_{2p}$, and the n-degeneracy of the hydrogen ladder is lifted shell by shell.' },
    { kind: 'para', text: 'This is the lesson’s doorway, and it is priced deliberately as chapter 5’s opening argument. Everything the shielding rules of multi-electron atoms need is already on the table: the s-only nuclear amplitudes (section 3), the inner-lobe geography (this section), the mean-and-rms radii that quantify which census leans outward. Chapter 5 will convert the geography into numbers — effective nuclear charges, shielding constants, the rebuilt ladder of multi-electron atoms — but the *direction* of every one of those numbers is fixed here. When an exam asks why 4s fills before 3d, the honest first line of the answer is the one this lesson earned: penetrate the core, and the core shields you less.' },
    { kind: 'example', title: 'The penetration ledger for n = 2', steps: [
      'Take the outer reading: the 2s census peaks at 5.236068a and averages 6a; the 2p census peaks at 4a and averages 5a — by mean radius the 2s electron is farther out, by the ratio 6/5 = 1.2.',
      'Now, take the inner reading: the 2s census rises again at 0.763932a, under the 1s shell, and its amplitude at the nucleus is 0.70710678 in the standard units; the 2p amplitude there is exactly 0.',
      'Now, weigh the spread: the rms radii are 6.480741a (2s) against 5.477226a (2p) — the 2s census is the wider one, confirming that its outer lobe dominates its average.',
      'Hence penetration is inner weight, not a smaller mean: the s electron pays for its far-reaching envelope with a tail that visits the core, and the p electron pays nothing because it never enters.',
    ], answer: 'By mean radius 2s is outer (6a vs 5a, ratio 1.2); by inner lobe 2s alone reaches the core (0.763932a under the 1s shell) — and that inner weight is the shielding door chapter 5 walks through.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: CSIR-NET on shapes of atomic orbitals', text: 'The CSIR-NET Chemical Sciences syllabus reads verbatim: “exactly-solvable systems: particle-in-a-box, harmonic oscillator and the hydrogen atom, including shapes of atomic orbitals; orbital and spin angular momenta.” The phrase “shapes of atomic orbitals” rides this lesson’s ground: every shape question — which orbital reaches the nucleus, which carries an inner lobe, where each census peaks — is answered by the radial register of this lesson before any angular drawing is made. Expect paired questions: the peak law (n²a for circular states) beside the penetration contrast (2s inner lobe, 2p none), and NEET/JEE drills that ask the same two facts in one line each.' },
    { kind: 'list', marker: 'roman', items: [
      '(i) the normalization census — all six functions pass the Simpson census to 10⁻⁶; normalization is a checkable promise, and the hand census for R₁₀ closes at 4 × (2/8) = 1;',
      '(ii) the nucleus ladder — only s functions reach r = 0, at 2, 0.70710678, 0.38490018 with ratios 0.35355339 and 0.19245009; every p and d entry is exactly zero;',
      '(iii) the peak register — 2s twins at 0.763932a and 5.236068a from x² − 6x + 4 = 0; 2p at 4a; the circular law 9a (3d) and 16a (4f); the 3s numeric triple 0.74, 4.1859, 13.074;',
      '(iv) the decay and the door — tails fall as e per n·a (witnesses 0.36787944 and 0.13533528), and the 2s inner lobe against the 2p void opens chapter 5’s shielding argument.',
    ] },
    /* ---------- closing: formula cards, quiz, exercises ---------- */
    { kind: 'formula', name: 'The radial distribution function', latex: 'P_{nl}(r) = r^2\\,[R_{nl}(r)]^2, \\qquad \\int_0^{\\infty} P_{nl}(r)\\,dr = 1', note: 'the shell census — the GATE CY syllabus\u2019s exact phrase; its peaks are the most probable radii, its total is 1' },
    { kind: 'formula', name: 'The normalization contract', latex: '\\int_0^{\\infty} \\left[R_{nl}(r)\\right]^2 r^2\\,dr = 1', note: 'the Simpson census passes for all six functions to 10⁻⁶; the hand check for R₁₀ closes at 4 × (2/8) = 1' },
    { kind: 'formula', name: 'The nucleus-amplitude law', latex: 'R_{n0}(0) = \\dfrac{2}{n^{3/2}\\,a^{3/2}}, \\qquad R_{nl}(0) = 0 \\quad (l > 0)', note: '2, 0.70710678, 0.38490018 for n = 1, 2, 3; ratios 0.35355339 and 0.19245009 — a nuclear probe feels s density only' },
    { kind: 'formula', name: 'The circular-state peak law', latex: 'P \\propto x^{2n} e^{-2x/n} \\;\\Longrightarrow\\; \\text{peak at } x = n^2', note: '2p at 4a, 3d at 9a, 4f at 16a; the 2s twins 0.763932a and 5.236068a come from the polynomial census instead' },
    { kind: 'formula', name: 'The decay scale law', latex: 'R_{nl}(x) \\sim e^{-x/n}, \\qquad x = r/a', note: 'the e-folding length is n·a — witnesses 0.36787944 at a and 0.13533528 at 2a on the 1s tail' },
    { kind: 'formula', name: 'Mean and rms radii of the n = 2 shell', latex: '\\text{mean: } 6a\\ (2s),\\ 5a\\ (2p); \\qquad \\text{rms: } \\sqrt{42}\\,a = 6.480741a\\ (2s),\\ \\sqrt{30}\\,a = 5.477226a\\ (2p)', note: 'the mean ratio 6/5 = 1.2 says outer; the inner lobe at 0.763932a says penetration — chapter 5\u2019s door' },
    { kind: 'quiz', title: 'Checkpoint — the radial register', items: [
      {
        q: 'A hyperfine-type nuclear probe sits at r = 0 and reads local electron density. Which radial amplitudes can it feel?',
        options: [
          'R₁₀, R₂₀ and R₃₀ — every s function, with values 2, 0.70710678 and 0.38490018 in the standard units',
          'all six equally — normalization forces every function onto the nucleus',
          'R₂₁, R₃₁ and R₃₂ — angular momentum piles p and d density onto the nucleus',
          'only R₁₀ — no excited-state function reaches r = 0',
          'none of them — the nucleus is unreachable by any bound electron',
        ],
        answer: 0,
        explain: 'Near the origin every radial function behaves as $x^l$, so only $l = 0$ survives there: the s row walks in at $2$, $0.70710678$ and $0.38490018$ while $R_{21}(0) = R_{31}(0) = R_{32}(0) = 0$ exactly. Normalization says nothing about the origin (option 1 confuses total probability with local density), excited s states do reach it (option 3 is wrong), and the probe reads exactly the s density — the contact register.',
      },
      {
        q: 'The outer radial-distribution peak of the 2s electron sits at',
        options: [
          '2a — right at the radial node, where the census vanishes',
          '4a — the same address as the 2p peak, since both states belong to n = 2',
          '3 + √5 = 5.236068a, the outer root of the quadratic x² − 6x + 4 = 0',
          '6a — at the mean radius of the 2s census',
          '9a — by the circular-state law n²a with n = 3',
        ],
        answer: 2,
        explain: 'The 2s census $x^2(2 - x)^2 e^{-x}$ has logarithmic derivative $2/x - 2/(2 - x) - 1$, which folds to $x^2 - 6x + 4 = 0$ with roots $3 \\pm \\sqrt{5}$: 0.763932 and 5.236068. The node at 2a is a zero, not a peak (option 0); 4a is 2p\u2019s address (option 1); the mean 6a exceeds the outer peak because the census leans right (option 3); and the circular law needs a pure monomial census, which 2s is not (option 4).',
      },
      {
        q: 'For a circular state (l = n − 1) the radial-distribution peak obeys a one-line law. Where does the 3d census peak?',
        options: [
          'at 3a — one Bohr radius per quantum number',
          'at 9a — the circular law puts the peak at n²a with n = 3',
          'at 6a — the same address as the 3p radial node',
          'at 12a — twice the 3p peak',
          'at 4a — shared with the 2p census',
        ],
        answer: 1,
        explain: 'For $l = n - 1$ the census melts to $x^{2n} e^{-2x/n}$, and $2n/x - 2/n = 0$ gives $x = n^2$. The 3d rung of the law is 9 (n = 3), with 4 = 2p and 16 = 4f beside it. The direct check $6/x - 2/3 = 0$ on the 3d census $x^6 e^{-2x/3}$ confirms 9; options 0, 2, 3 and 4 confuse the peak with node addresses, neighbor states, or the wrong rung of the law.',
      },
      {
        q: 'The tail law says every radial amplitude falls by a factor e for every n a-units of distance. Where does the 3s amplitude stand at e⁻¹ of its own nuclear value?',
        options: [
          'at r = a — the e-folding length never moves',
          'at r = 2a — the same address as the 1s tail\u2019s second witness',
          'at r = 4a — the tail scales with n²',
          'at r = 6a — three times the 2s e-folding length',
          'at r = 3a — the e-folding length is n·a, and n = 3',
        ],
        answer: 4,
        explain: 'The exponential of every n-row reads $e^{-x/n}$, so one full factor of e costs n a-units: 1a for 1s, 2a for 2s, 3a for 3s. The 1s witnesses 0.36787944 (at a) and 0.13533528 (at 2a) shift their addresses with n but keep their sizes. Options 0, 1, 2 and 3 misread the scale: at 4a the 3s amplitude stands at $e^{-4/3}$, not $e^{-1}$.',
      },
      {
        q: 'In a multi-electron atom the 2s level drops below the 2p level, even though the 2s mean radius (6a) exceeds the 2p mean (5a). Why?',
        options: [
          'the 2s census carries an inner peak at 0.763932a and a nonzero nuclear amplitude, so part of its density sits under the 1s core and is shielded less',
          'the 2s electron is lighter, so it sinks deeper in the atom\u2019s potential well',
          'the 2p census peaks farther in, at 4a, so p electrons are closer to the core on average',
          'the 2s tail decays faster, keeping its electron nearer the nucleus everywhere',
          'the Pauli principle forbids 2p electrons from the core region entirely',
        ],
        answer: 0,
        explain: 'Penetration is inner weight, not a smaller mean. The 2s census alone rises again at 0.763932a under the 1s shell and touches the nucleus at 0.70710678 (standard units), while the 2p census is x-suppressed to exactly 0 there — so the 1s electrons hide the nucleus more completely from 2p, and $E_{2s}$ falls below $E_{2p}$. Mass never enters (option 1); the 2p peak at 4a is outside the core (option 2); both n = 2 tails share one slope (option 3); and Pauli caps occupancy, it does not carve core holes (option 4).',
      },
    ] },
    /* pinned exercise keys (pin_check_qchem4.py EX-45): e45_R10_0, e45_R20_0,
     * e45_R20_ratio, e45_R30_ratio, e45_peak2p, e45_peak2s_in, e45_peak2s_out,
     * e45_peak3d, e45_peak4f, e45_peaks3s, e45_decay, e45_psi2a, e45_pen_ratio,
     * e45_rms2s, e45_rms2p — answers quote ONLY these keys\u2019 register values */
    { kind: 'exercises', title: 'Exercises — the radial register, drilled', sets: [
      { level: 'L1', questions: [
        {
          q: 'Read the nuclear amplitude of the 1s function off its formula, and state the corresponding value for 2p with the structural reason for the difference.',
          solution: [
            'Sol. The 1s formula reads $R_{10} = 2\\,a^{-3/2} e^{-x}$ in the x register; at x = 0 the exponential is 1 and the prefactor stands alone.',
            'Now, the nucleus value: $R_{10}(0) = 2\\,a^{-3/2}$ — the register quotes it as 2.',
            'Now, the 2p formula carries the monomial $x$: $R_{21} = (1/2\\sqrt{6})\\,x\\,e^{-x/2}$, so $R_{21}(0) = 0$ exactly.',
            'Hence the nuclear ladder opens at 2 for 1s and 0 for 2p — the x factor, not any choice of prefactor, keeps p density out of the nucleus.',
          ],
          answer: 'R₁₀(0) = 2 (standard units); R₂₁(0) = 0 — the angular-momentum zero.',
        },
        {
          q: 'Compute the ratio of the 2s nuclear amplitude to the 1s nuclear amplitude, and read it as a dilution law in n.',
          solution: [
            'Sol. Read the two amplitudes: $R_{10}(0) = 2\\,a^{-3/2}$ and $R_{20}(0) = 2 \\times \\tfrac{1}{2\\sqrt{2}}\\,a^{-3/2} = \\tfrac{1}{\\sqrt{2}}\\,a^{-3/2}$.',
            'Now, divide: $R_{20}(0)/R_{10}(0) = \\tfrac{1}{2\\sqrt{2}} = 0.35355339$.',
            'Now, read the law: the nucleus-amplitude ladder falls as $n^{-3/2}$, and $2^{-3/2} = 0.35355339$ confirms it on the n = 2 rung.',
            'Hence normalization dilutes the 2s nuclear presence to about thirty-five hundredths of the ground state\u2019s — the ratio is the exact fraction 1/(2√2), the n = 2 rung of the ladder n to the −3/2.',
          ],
          answer: 'R₂₀(0)/R₁₀(0) = 0.35355339 = 2 to the power −3/2.',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'State the 2s nuclear amplitude as an exact expression and as the register\u2019s decimal, verifying it straight from the formula.',
          solution: [
            'Sol. Set x = 0 in the 2s formula: the exponential is 1 and the polynomial (2 − x) equals 2, so $R_{20}(0) = 2 \\times \\tfrac{1}{2\\sqrt{2}}\\,a^{-3/2}$.',
            'Now, simplify: $2/(2\\sqrt{2}) = 1/\\sqrt{2}$.',
            'Now, quote the register: $1/\\sqrt{2} = 0.70710678\\,a^{-3/2}$.',
            'Hence the 2s function reaches the nucleus at 0.70710678 in the standard units — light but real, unlike any p or d state of the register.',
          ],
          answer: 'R₂₀(0) = 1/√2 = 0.70710678 (standard units).',
        },
        {
          q: 'The 3s nuclear amplitude is 0.38490018 in the standard units. Verify it from the formula and express its ratio to the 1s value as both a decimal and a power of 3.',
          solution: [
            'Sol. From the 3s formula at x = 0: $R_{30}(0) = \\tfrac{2}{81\\sqrt{3}} \\times 27\\,a^{-3/2} = \\tfrac{54}{81\\sqrt{3}}\\,a^{-3/2}$.',
            'Now, simplify: $54/81 = 2/3$, so $R_{30}(0) = \\tfrac{2}{3\\sqrt{3}}\\,a^{-3/2} = 0.38490018\\,a^{-3/2}$.',
            'Now, the ratio to 1s: $0.38490018/2 = 0.19245009 = 3^{-3/2}$.',
            'Hence the nucleus-amplitude law $2/n^{3/2}$ is verified on the n = 3 rung, and the ladder 2, 0.70710678, 0.38490018 is complete.',
          ],
          answer: 'R₃₀(0) = 2/(3√3) = 0.38490018; the ratio to 1s is 0.19245009 = 3 to the power −3/2.',
        },
        {
          q: 'Find the radial-distribution peak of the 2p electron exactly, in a units.',
          solution: [
            'Sol. The 2p shell census behaves as $x^4 e^{-x}$: the shell weight x² doubles the monomial\u2019s two powers.',
            'Now, set the logarithmic derivative to zero: $4/x - 1 = 0$.',
            'Now, solve: x = 4.',
            'Hence the 2p census peaks at 4a — and 4 is 2²: the circular-state law already at work on the simplest non-s shell.',
          ],
          answer: 'The 2p radial distribution peaks at 4a, from 4/x − 1 = 0.',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Derive both radial-distribution peaks of the 2s electron exactly, and state which twin sits inside the 1s shell.',
          solution: [
            'Sol. The 2s census is $x^2 (2 - x)^2 e^{-x}$; its logarithmic derivative is $2/x - 2/(2 - x) - 1$.',
            'Now, clear the denominators by multiplying through by x(2 − x): the result is the quadratic $x^2 - 6x + 4 = 0$.',
            'Now, solve: $x = 3 \\pm \\sqrt{5}$, that is $3 - \\sqrt{5} = 0.763932$ and $3 + \\sqrt{5} = 5.236068$.',
            'Check: both roots are positive and the node at x = 2 separates the twins — the census is zero between them.',
            'Hence the inner peak at 0.763932a sits under the 1s shell (which peaks at a) and the outer peak at 5.236068a lies beyond it.',
          ],
          answer: 'The 2s census peaks at 0.763932a and 5.236068a; the inner twin is the one inside the 1s shell.',
          figures: [
            { caption: 'the 2s twin peaks solved from x² − 6x + 4 = 0 — roots at 0.763932a and 5.236068a, split by the node at 2a', svg: qchemESolA() },
          ],
        },
        {
          q: 'State the circular-state peak law and use it to locate the 3d and 4f radial-distribution peaks; confirm one of them from its own logarithmic derivative.',
          solution: [
            'Sol. A circular state has l = n − 1, so its radial function is one monomial times one exponential: $R \\propto x^{n-1} e^{-x/n}$.',
            'Now, the census gains the shell weight: $P \\propto x^{2n} e^{-2x/n}$, whose logarithmic derivative $2n/x - 2/n = 0$ gives x = n².',
            'Now, apply the law: 3d is the circular state of n = 3, so its census peaks at 9a; 4f is circular for n = 4, so its peak is 16a.',
            'Check the 3d rung directly: the 3d census behaves as $x^6 e^{-2x/3}$, and $6/x - 2/3 = 0$ gives x = 9 — the law confirmed from the function itself.',
            'Hence the circular ladder reads 4, 9, 16 for 2p, 3d, 4f: the anchor of every radial-distribution sketch.',
          ],
          answer: 'Circular states peak at n²a: 3d at 9a and 4f at 16a, with 2p completing the ladder at 4a.',
          figures: [
            { caption: 'the circular-law ladder — peaks at 4a, 9a, 16a for 2p, 3d, 4f: x = n² exactly', svg: qchemESolB() },
          ],
        },
        {
          q: 'The 3s shell census has three peaks. Explain why no single quadratic catches them, describe the bisection census, and quote the pinned triple.',
          solution: [
            'Sol. The 3s census carries the full polynomial: $P \\propto x^2 (27 - 18x + 2x^2)^2 e^{-2x/3}$.',
            'Now, its logarithmic derivative $2/x + 2(4x - 18)/(27 - 18x + 2x^2) - 2/3 = 0$ mixes a rational term with the quadratic — no school-quadratic root survives.',
            'Now, bisect: bracket each sign change of the log derivative — (0.3, 1.5), (2.2, 5.5), (7.5, 16.0) — and halve each window eighty times, keeping the half where the sign flips.',
            'Hence the triple, to the register\u2019s four decimals: 0.74, 4.1859 and 13.074 — inner, middle and outer peaks, the middle almost coinciding with the 2p peak at 4a.',
          ],
          answer: 'The 3s census peaks at 0.74a, 4.1859a and 13.074a, found by bisection on its logarithmic derivative.',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'The 1s amplitude falls by a factor e per a-unit. What fraction of its nuclear value survives at r = a, and at r = 2a? Quote both witnesses.',
          solution: [
            'Sol. The 1s tail reads $e^{-x}$ in the x register, so the surviving fraction at distance x is $e^{-x}$.',
            'Now, at one Bohr radius: $e^{-1} = 0.36787944$ — a little over a third of the nuclear amplitude.',
            'Now, at two Bohr radii: $e^{-2} = 0.13533528$ — about one-seventh, and every further a-unit costs another full factor of e.',
            'Hence the two witnesses 0.36787944 and 0.13533528: the 1s function is effectively gone by three a-units, where 0.0498 survives.',
          ],
          answer: 'At r = a the 1s amplitude stands at e⁻¹ = 0.36787944 of its nuclear value; at r = 2a, at e⁻² = 0.13533528.',
          figures: [
            { caption: 'the 1s tail on one log line — the witnesses e⁻¹ at one a-unit and e⁻² at two', svg: qchemESolD() },
          ],
        },
        {
          q: 'The tail law gives every amplitude an e-folding length of n a-units. At what distance does the 3s amplitude first stand at e⁻¹ of its own nuclear value, and which 1s witness marks the same fractional fall?',
          solution: [
            'Sol. The exponential of every n-row reads $e^{-x/n}$, so one full factor of e costs n a-units.',
            'Now, for n = 3: the e-folding length is 3a, so the 3s amplitude stands at e⁻¹ of its nuclear value at x = 3 — that is, r = 3a.',
            'Now, the same fractional fall for the 1s happens at x = 1, where the register quotes the witness $e^{-1} = 0.36787944$.',
            'Hence the law shifts the witness\u2019s address, never its size: 3a for the 3s electron against one a-unit for the 1s — and at 2a the 1s witness reads 0.13533528 for comparison.',
          ],
          answer: 'The 3s amplitude stands at e⁻¹ of its nuclear value at r = 3a; the matching 1s witness is 0.36787944 (0.13533528 at 2a).',
        },
        {
          q: 'Compute the ratio of the 2s mean radius to the 2p mean radius, and state the penetration fact that the ratio alone hides.',
          solution: [
            'Sol. The mean radii of the n = 2 shell are 6a for 2s and 5a for 2p — the engine census integrates $x^2 R^2$ weighted by x to exactly these.',
            'Now, divide: 6/5 = 1.2 — the average 2s electron is twenty percent farther out than the average 2p electron.',
            'Now, the hidden fact: the 2s census also rises at 0.763932a under the 1s shell, and its nuclear amplitude is 0.70710678, while the 2p value there is exactly 0.',
            'Hence the ratio 1.2 says outer, the inner lobe says inner: penetration is the inner weight, and that is the fact the mean alone hides.',
          ],
          answer: 'The mean-radius ratio is 6/5 = 1.2; the hidden fact is the 2s inner lobe at 0.763932a (nuclear amplitude 0.70710678 against exactly 0 for 2p).',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Compute the rms radii of the 2s and 2p censuses from their second moments, and state which orbital is wider by this measure.',
          solution: [
            'Sol. The rms radius is the square root of the second moment $\\langle x^2 \\rangle$ of the census.',
            'Now, the moments: integrating $x^4 R^2$ for the two n = 2 functions gives 42a² for 2s and 30a² for 2p.',
            'Now, take the square roots: $\\sqrt{42}\\,a = 6.480741a$ for 2s and $\\sqrt{30}\\,a = 5.477226a$ for 2p.',
            'Hence the 2s census is the wider one by the rms measure too (6.480741a against 5.477226a) — its outer lobe dominates the spread while its inner lobe supplies the penetration.',
          ],
          answer: 'rms(2s) = √42 a = 6.480741a and rms(2p) = √30 a = 5.477226a — the 2s census is wider.',
        },
        {
          q: 'Locate the 2s census\u2019s outer peak, mean radius and rms radius, and order the three addresses. Why do they disagree?',
          solution: [
            'Sol. Read the three addresses off the register: the outer peak at 5.236068a (the quadratic\u2019s outer root), the mean at 6a, the rms at $\\sqrt{42}\\,a = 6.480741a$.',
            'Now, order them: 5.236068 < 6 < 6.480741 — the outer peak leads the mean leads the rms.',
            'Now, explain the drift: the census leans right — its long exponential tail drags the average beyond the most-likely address, and the squared moment is dragged further still.',
            'Hence the three addresses answer three different questions: most probable radius, average radius, spread — and the inner peak at 0.763932a, invisible to all three, is the penetration lobe.',
          ],
          answer: 'Outer peak 5.236068a < mean 6a < rms 6.480741a — the census leans right, and the inner lobe at 0.763932a stays invisible to all three averages.',
          figures: [
            { caption: 'the 2s census addresses in order — outer peak 5.236068a, mean 6a, rms 6.480741a, with the inner peak at the left edge', svg: qchemESolC() },
          ],
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Essay, exam-style: in a multi-electron atom E₂ₛ falls below E₂ₚ even though the 2s mean radius exceeds the 2p mean. Build the full argument from the radial register, quoting the register\u2019s numbers.',
          solution: [
            'Sol. Open with the hydrogen accident: with only the Coulomb potential at work, energies depend on n alone and $E_{2s} = E_{2p}$ — nothing in the one-electron ladder separates them.',
            'Now, add company: inner-shell electrons hide the nucleus from an outer electron in proportion to how much of that electron\u2019s density sits inside the core.',
            'Now, read the geography: the 2s census rises again at 0.763932a, under the 1s shell, and its nuclear amplitude is 0.70710678; the 2p census is x-suppressed to exactly 0 at the nucleus and carries no inner lobe.',
            'Now, face the honesty check: by the outer measures the 2s electron is farther out — mean 6a against 5a, ratio 1.2, rms 6.480741a against 5.477226a — so penetration is not a smaller mean but inner weight.',
            'Hence the 2s electron is shielded less where it counts, its level falls below E₂ₚ, and the hydrogen degeneracy is lifted — chapter 5\u2019s shielding argument, priced here as a doorway.',
          ],
          answer: 'The 2s inner lobe at 0.763932a (nuclear amplitude 0.70710678) buys less shielding and a lower level, despite mean 6a vs 5a (ratio 1.2) and rms 6.480741a vs 5.477226a — penetration is inner weight.',
        },
        {
          q: 'Synthesis drill: from the six functions alone, assemble the complete n = 2 radial dossier — nuclear amplitudes, census peaks, mean radii and tail slopes for 2s and 2p — with one honesty note.',
          solution: [
            'Sol. Nuclear amplitudes first: $R_{20}(0) = 0.70710678$ and $R_{21}(0) = 0$ — the s function reaches the nucleus, the p function is x-suppressed to zero.',
            'Now, the census peaks: 2s at 0.763932a and 5.236068a (the quadratic twins), 2p at 4a (the one-liner 4/x − 1 = 0).',
            'Now, the means: 6a for 2s against 5a for 2p — ratio 1.2, the outer reading.',
            'Now, the tails: both rows decay as $e^{-x/2}$ — slope −1/2 each, set by n alone, untouched by l.',
            'Hence the honesty note: the same pair of functions is simultaneously farther out (means 6a vs 5a) and closer in (inner peak under the 1s core) — and only the full dossier keeps both truths alive.',
          ],
          answer: '2s: 0.70710678 at the nucleus, peaks 0.763932a and 5.236068a, mean 6a, slope −1/2; 2p: exactly 0 at the nucleus, peak 4a, mean 5a, slope −1/2 — one dossier, two honest readings.',
        },
      ] },
    ] },
  ],
}
