import type { Lesson } from '/home/z/my-project/src/data/library/types'

/* ==================================================================
 * seat B — lesson 5.2 'The Central Limit Engine, Applied'
 * Statistics ch.5 'Probability Meets Data: Sampling Distributions'
 * (EXAM-GAP LANE RUN 42 — ORCHESTRATOR-WRITES per the standing
 * empty-death precedent: the wave and two solo relaunches died empty,
 * so the orchestrator authored this seat directly, on the eng-RUN-31
 * and cs-RUN-69 ladder law.)
 *
 * Every arithmetic fact below is pinned in
 * docs/research/stat-ch05-wip/pin_check_stat5.py (171/171 GREEN, run
 * BEFORE any prose): the skewed teaching population {1, 2, 2, 3, 7}
 * (mu 3, var 4.4, sigma 2.0976), SD(x-bar) = 0.29966 at n = 49,
 * z = 1.6686 -> tail 0.0476; the die-36 honesty register (the outcome
 * space 6^36 = 10314424798490535546171949056, EXACT P(sum >= 144) =
 * 0.04379 by full enumeration, naive normal tail 0.0395 at
 * z = 1.7566, continuity-corrected tail 0.0438 at z = 1.7078); the
 * service register (SD 0.25, P(x-bar <= 4.4) = 0.9452, P(x-bar > 4.5)
 * = 0.0228); the bolts register (SD 0.16, tail 0.1056, within-band
 * 0.9392); the proportion engine (SD(p-hat) = 0.030984, np = 100,
 * n(1-p) = 150, tail 0.0533); the binomial honesty trio (EXACT 0.1013,
 * naive 0.0786, continuity-corrected 0.1015). Ground: OpenStax
 * Introductory Statistics (the sampling-distribution and CLT chapters
 * — CC BY, the standard open register this teaching line follows;
 * cited as ground, reproduced nowhere). Quiz key B: [0, 2, 4, 1, 0] —
 * probed FREE against the live shipped bank (733 tuples at RUN 42
 * STATE) and pairwise distinct across the whole statistics book.
 * STUDY-NEVER-REPRODUCE: every sentence, figure, table, exercise and
 * quiz item below is OUR OWN.
 * ================================================================== */

const cB = {
  structure: '#16a34a',
  ink: '#166534',
  mid: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  faint: '#5eead4',
  white: '#ffffff',
}
const fB = 'ui-sans-serif, system-ui, sans-serif'
const rB = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* seat B SVG helpers (plain text only — no TeX, no ^, minus U+2212)   */
/* ------------------------------------------------------------------ */
const statBTxt = (
  x: number, y: number, s: string, size = 12, fill = cB.tealInk,
  anchor: 'start' | 'middle' | 'end' = 'start', weight = 'normal', style = '',
): string =>
  `<text stroke="${cB.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rB(x)}" y="${rB(y)}" font-family="${fB}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}"${style ? ` font-style="${style}"` : ''}>${s}</text>`

const statBLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cB.ink, w = 2, dash = '',
): string =>
  `<line x1="${rB(x1)}" y1="${rB(y1)}" x2="${rB(x2)}" y2="${rB(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const statBDot = (x: number, y: number, color = cB.orange, r = 4): string =>
  `<circle cx="${rB(x)}" cy="${rB(y)}" r="${r}" fill="${color}"/>`

const statBRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rad = 4): string =>
  `<rect x="${rB(x)}" y="${rB(y)}" width="${rB(w)}" height="${rB(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="${rad}"/>`

const statBArrow = (x1: number, y1: number, x2: number, y2: number, color = cB.ink, w = 2.2, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 10, by = y2 - uy * 10
  const px = -uy, py = ux
  return statBLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rB(x2)},${rB(y2)} ${rB(bx + px * 4)},${rB(by + py * 4)} ${rB(bx - px * 4)},${rB(by - py * 4)}" fill="${color}"/>`
}

const statBArr2 = (x1: number, y1: number, x2: number, y2: number, color = cB.amber, w = 1.8, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const px = -uy, py = ux
  const head = (hx: number, hy: number, dir: number) => {
    const bx = hx - ux * 9 * dir, by = hy - uy * 9 * dir
    return `<polygon points="${rB(hx)},${rB(hy)} ${rB(bx + px * 4)},${rB(by + py * 4)} ${rB(bx - px * 4)},${rB(by - py * 4)}" fill="${color}"/>`
  }
  return statBLine(x1 + ux * 7, y1 + uy * 7, x2 - ux * 7, y2 - uy * 7, color, w, dash) +
    head(x1, y1, 1) + head(x2, y2, -1)
}

const statBSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* a normal-bell polyline on a local panel: centre cx, sigma s mapped  */
/* so that the axis unit u corresponds to (px / uSpan) pixels.          */
const statBBell = (cx: number, baseY: number, s: number, uSpan: number, pxPerUnit: number, height: number, color: string): string => {
  const pts: string[] = []
  for (let k = -14; k <= 14; k++) {
    const du = (k / 14) * uSpan
    const y = baseY - height * Math.exp(-(du * du) / (2 * s * s))
    pts.push(`${rB(cx + du * pxPerUnit)},${rB(y)}`)
  }
  return `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="2"/>`
}

/* ------------------------------------------------------------------ */
/* body figure 1 — the skewed teaching population {1, 2, 2, 3, 7}      */
/* ------------------------------------------------------------------ */
const statBFig1 = (): string => {
  const p: string[] = []
  p.push(statBRect(0, 0, 400, 250, cB.white, cB.white, 1.2, 0))
  p.push(statBTxt(200, 18, 'THE SKEWED TEACHING POPULATION: FIVE UNITS, ONE LONG TAIL', 12, cB.tealInk, 'middle', '700'))
  const centers = [63, 133, 203, 273, 343]
  const values = [1, 2, 2, 3, 7]
  centers.forEach((cx, k) => {
    const h = (values[k] / 7) * 150
    p.push(statBRect(cx - 21, 210 - h, 42, h, values[k] === 7 ? cB.panel : cB.panel2, cB.structure, 1.8, 3))
    p.push(statBTxt(cx, 204 - h, `${values[k]}`, 12, cB.ink, 'middle', '700'))
    p.push(statBTxt(cx, 226, `unit ${k + 1}`, 11, cB.mid, 'middle'))
  })
  // the mu = 3 balance line
  p.push(statBLine(30, 210 - (3 / 7) * 150, 375, 210 - (3 / 7) * 150, cB.amber, 1.8, '5 4'))
  p.push(statBTxt(373, 210 - (3 / 7) * 150 - 7, 'mu = 3', 11.5, cB.amber, 'end', '700'))
  p.push(statBTxt(200, 245, 'values 1, 2, 2, 3, 7:  mu = 3,  var = 4.4,  sigma = 2.0976 — the tail is the lesson', 11.5, cB.tealInk, 'middle'))
  return statBSvg(400, 250, 'The skewed teaching population: five bars of heights 1, 2, 2, 3 and 7 with the mean line mu = 3 and the register mu 3, var 4.4, sigma 2.0976', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 2 — the CLT convergence strip for the die census        */
/* ------------------------------------------------------------------ */
const statBFig2 = (): string => {
  const p: string[] = []
  p.push(statBRect(0, 0, 640, 260, cB.white, cB.white, 1.2, 0))
  p.push(statBTxt(320, 18, 'THE ENGINE\u2019S FIRST THREE TURNS: SAME CENTRE 3.5, SHRINKING SPREAD', 12, cB.tealInk, 'middle', '700'))
  const panels = [
    { cx: 110, n: 'n = 1 (one roll)', s: 1.7078, label: 'SD(x-bar) = 1.7078' },
    { cx: 320, n: 'n = 9 (nine rolls)', s: 0.5693, label: 'SD(x-bar) = 0.5693' },
    { cx: 530, n: 'n = 36 (36 rolls)', s: 0.2846, label: 'SD(x-bar) = 0.2846' },
  ]
  panels.forEach((pn, idx) => {
    const x0 = idx * 210 + 10
    p.push(statBRect(x0, 40, 190, 150, idx === 2 ? cB.panel : cB.panel2, cB.structure, 1.4, 4))
    // axis from face 0 to 7 mapped to x0+15 .. x0+175
    p.push(statBLine(x0 + 15, 170, x0 + 175, 170, cB.ink, 1.6))
    for (let face = 0; face <= 7; face++) {
      const fx = x0 + 15 + (face / 7) * 160
      p.push(statBLine(fx, 170, fx, 175, cB.ink, 1.2))
      if (face % 2 === 1) p.push(statBTxt(fx, 186, `${face}`, 11, cB.mid, 'middle'))
    }
    // the bell: height scaled 110 for the widest so all three share centre
    const pxPerUnit = 160 / 7
    p.push(statBBell(x0 + 15 + (3.5 / 7) * 160, 170, pn.s, 3.2, pxPerUnit, 110, cB.tealInk))
    // the one-sigma band
    const sPx = pn.s * pxPerUnit
    const cX = x0 + 15 + (3.5 / 7) * 160
    p.push(`<rect x="${rB(cX - sPx)}" y="42" width="${rB(2 * sPx)}" height="146" fill="${cB.faint}" fill-opacity="0.25"/>`)
    p.push(statBTxt(x0 + 95, 56, pn.n, 11.5, cB.ink, 'middle', '700'))
    p.push(statBTxt(x0 + 95, 206, pn.label, 11, cB.tealInk, 'middle', '700'))
  })
  p.push(statBTxt(320, 235, 'same centre mu = 3.5 throughout; the shaded one-sigma band narrows as sigma over root n', 11.5, cB.tealInk, 'middle'))
  p.push(statBTxt(320, 252, 'schematic curves; the three printed spreads are the pinned ladder 1.7078 / 0.5693 / 0.2846', 11, cB.mid, 'middle'))
  return statBSvg(640, 260, 'The CLT convergence strip: three panels of the die census sampling distributions at n = 1, 9 and 36 with the same centre 3.5 and standard errors 1.7078, 0.5693 and 0.2846', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 3 — the die-36 honesty register (three priced tails)    */
/* ------------------------------------------------------------------ */
const statBFig3 = (): string => {
  const p: string[] = []
  p.push(statBRect(0, 0, 400, 240, cB.white, cB.white, 1.2, 0))
  p.push(statBTxt(200, 18, 'THE DIE-36 HONESTY REGISTER: THREE ANSWERS TO ONE QUESTION', 12, cB.tealInk, 'middle', '700'))
  p.push(statBTxt(200, 36, 'P(sum of 36 dice >= 144) — exact vs naive vs continuity-corrected', 11, cB.mid, 'middle'))
  const rows = [
    { y: 80, v: 0.0395, label: 'naive normal', val: '0.0395', color: cB.red, note: 'z = 1.7566, no correction' },
    { y: 124, v: 0.0438, label: 'continuity-corrected', val: '0.0438', color: cB.amber, note: 'z = 1.7078, the 143.5 half-step' },
    { y: 168, v: 0.04379, label: 'EXACT (all 6 to the 36 outcomes)', val: '0.04379', color: cB.structure, note: 'the full enumeration\u2019s verdict' },
  ]
  const x0 = 130, wMax = 210, scale = wMax / 0.05
  rows.forEach((rw) => {
    p.push(statBRect(x0, rw.y - 14, rw.v * scale, 28, rw.color, rw.color, 1.4, 3))
    p.push(statBTxt(x0 - 8, rw.y + 5, rw.label, 11, cB.ink, 'end', '700'))
    p.push(statBTxt(x0 + rw.v * scale + 8, rw.y + 5, rw.val, 12, rw.color, 'start', '700'))
    p.push(statBTxt(x0 + 4, rw.y + 26, rw.note, 10.5, cB.mid, 'start'))
  })
  p.push(statBTxt(200, 215, 'the naive tail misses the exact price by 0.0043; the corrected tail lands on it', 11.5, cB.tealInk, 'middle'))
  return statBSvg(400, 240, 'The die-36 honesty register: three horizontal bars pricing the same tail at 0.0395 naive, 0.0438 corrected and 0.04379 exact', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 4 — the sample-proportion engine at p = 0.4, n = 250    */
/* ------------------------------------------------------------------ */
const statBFig4 = (): string => {
  const p: string[] = []
  p.push(statBRect(0, 0, 640, 250, cB.white, cB.white, 1.2, 0))
  p.push(statBTxt(320, 18, 'THE SAMPLE-PROPORTION ENGINE: p = 0.4, n = 250', 12, cB.tealInk, 'middle', '700'))
  p.push(statBTxt(320, 36, 'SD(p-hat) = 0.030984; the success-failure law holds: np = 100, n(1\u2212p) = 150', 11, cB.mid, 'middle'))
  // axis 0.28 .. 0.52 mapped to 40 .. 600
  const x0 = 40, x1 = 600, y0 = 200
  const mx = (v: number): number => x0 + ((v - 0.28) / 0.24) * (x1 - x0)
  p.push(statBLine(x0, y0, x1, y0, cB.ink, 1.6))
  for (let v = 0.30; v <= 0.51; v += 0.05) {
    p.push(statBLine(mx(v), y0, mx(v), y0 + 5, cB.ink, 1.2))
    p.push(statBTxt(mx(v), y0 + 20, v.toFixed(2), 11, cB.mid, 'middle'))
  }
  // shaded tail beyond 0.45
  p.push(`<path d="M ${rB(mx(0.45))} ${y0} L ${rB(mx(0.52))} ${y0} L ${rB(mx(0.52))} ${y0 - 110} Z" fill="${cB.amber}" fill-opacity="0.35"/>`)
  p.push(statBBell(mx(0.40), y0, 0.030984, 0.09, (x1 - x0) / 0.24, 110, cB.tealInk))
  p.push(statBLine(mx(0.45), y0, mx(0.45), 60, cB.amber, 1.8, '5 4'))
  p.push(statBTxt(mx(0.45) + 8, 66, '0.45: z = 1.6137', 11.5, cB.amber, 'start', '700'))
  p.push(statBTxt(mx(0.45) + 8, 82, 'tail = 0.0533', 11.5, cB.amber, 'start', '700'))
  p.push(statBDot(mx(0.40), y0, cB.orange, 4.5))
  p.push(statBTxt(mx(0.40), y0 - 122, 'centre p = 0.40', 11.5, cB.ink, 'middle', '700'))
  p.push(statBTxt(320, 236, 'the shaded tail answers: P(p-hat > 0.45) = 0.0533 — the engine\u2019s first proportion price', 11.5, cB.tealInk, 'middle'))
  return statBSvg(640, 250, 'The sample-proportion engine: a normal curve centred at 0.40 with standard deviation 0.030984 and the 0.45 threshold shading a tail of 0.0533', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 1 — the service-time z recipe annotated on a curve  */
/* ------------------------------------------------------------------ */
const statBSol1 = (): string => {
  const p: string[] = []
  p.push(statBRect(0, 0, 400, 230, cB.white, cB.white, 1.2, 0))
  p.push(statBTxt(200, 18, 'THE SERVICE REGISTER: ONE z RECIPE, TWO QUESTIONS', 12, cB.tealInk, 'middle', '700'))
  const x0 = 40, x1 = 360, y0 = 180
  const mx = (v: number): number => x0 + ((v - 3.4) / 1.2) * (x1 - x0)
  p.push(statBLine(x0, y0, x1, y0, cB.ink, 1.6))
  for (let v = 3.5; v <= 4.51; v += 0.25) {
    p.push(statBLine(mx(v), y0, mx(v), y0 + 5, cB.ink, 1.2))
    p.push(statBTxt(mx(v), y0 + 19, v.toFixed(2), 10.5, cB.mid, 'middle'))
  }
  // shade P(x-bar <= 4.4) — the body left of 4.4
  p.push(`<rect x="${rB(x0)}" y="60" width="${rB(mx(4.4) - x0)}" height="${rB(y0 - 60)}" fill="${cB.faint}" fill-opacity="0.25"/>`)
  p.push(statBBell(mx(4.0), y0, 0.25, 0.7, (x1 - x0) / 1.2, 105, cB.tealInk))
  p.push(statBLine(mx(4.4), y0, mx(4.4), 55, cB.amber, 1.8, '5 4'))
  p.push(statBTxt(mx(4.4) + 6, 62, '4.4 min', 11.5, cB.amber, 'start', '700'))
  p.push(statBTxt(mx(4.0), 45, 'centre 4.0', 11.5, cB.ink, 'middle', '700'))
  p.push(statBTxt(x0 + 6, 96, 'shaded: 0.9452', 11, cB.tealInk, 'start', '700'))
  p.push(statBTxt(x0 + 6, 112, '(z = 1.6)', 11, cB.tealInk, 'start'))
  p.push(statBTxt(200, 216, 'the recipe: z = (4.4 \u2212 4.0) / 0.25 = 1.6, then Phi(1.6) = 0.9452', 11.5, cB.tealInk, 'middle'))
  return statBSvg(400, 230, 'The service-time solution figure: the sampling distribution of the mean centred at 4.0 minutes with standard error 0.25, the 4.4 threshold and the shaded probability 0.9452', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 2 — the success-failure law against the 10 floor    */
/* ------------------------------------------------------------------ */
const statBSol2 = (): string => {
  const p: string[] = []
  p.push(statBRect(0, 0, 400, 230, cB.white, cB.white, 1.2, 0))
  p.push(statBTxt(200, 18, 'THE SUCCESS-FAILURE LAW: BOTH COUNTS CLEAR THE FLOOR', 12, cB.tealInk, 'middle', '700'))
  const bars = [
    { x: 90, v: 100, label: 'np', val: '100', color: cB.structure },
    { x: 240, v: 150, label: 'n(1\u2212p)', val: '150', color: cB.teal },
  ]
  const scale = 110 / 150
  bars.forEach((b) => {
    const h = b.v * scale
    p.push(statBRect(b.x, 190 - h, 70, h, b.color, b.color, 1.6, 3))
    p.push(statBTxt(b.x + 35, 182 - h, b.val, 13, cB.ink, 'middle', '700'))
    p.push(statBTxt(b.x + 35, 208, b.label, 12, cB.mid, 'middle', '700'))
  })
  // the floor line at 10
  const fy = 190 - 10 * scale
  p.push(statBLine(40, fy, 360, fy, cB.red, 1.8, '5 4'))
  p.push(statBTxt(362, fy + 4, 'the floor: 10', 11, cB.red, 'end', '700'))
  p.push(statBTxt(200, 226, 'p = 0.4, n = 250: both counts sit an order of magnitude above the floor — the engine may run', 11, cB.tealInk, 'middle'))
  return statBSvg(400, 230, 'The success-failure solution figure: bars of 100 successes and 150 failures standing far above the red floor line at 10', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 3 — the lattice vs curve picture (29.5 boundary)    */
/* ------------------------------------------------------------------ */
const statBSol3 = (): string => {
  const p: string[] = []
  p.push(statBRect(0, 0, 640, 250, cB.white, cB.white, 1.2, 0))
  p.push(statBTxt(320, 18, 'THE LATTICE AND THE CURVE: WHY THE HALF-STEP 29.5', 12, cB.tealInk, 'middle', '700'))
  // binomial bars n = 50, p = 0.5 for k = 23 .. 34 (true scale, peak 0.1123)
  const pmf: Record<number, number> = { 23: 0.0788, 24: 0.0962, 25: 0.1123, 26: 0.1080, 27: 0.0960, 28: 0.0788, 29: 0.0598, 30: 0.0419, 31: 0.0270, 32: 0.0160, 33: 0.0087, 34: 0.0044 }
  const bw = 26, gap = 6, x0 = 60, baseY = 190
  const hScale = 150 / 0.1123
  for (let k = 23; k <= 34; k++) {
    const x = x0 + (k - 23) * (bw + gap)
    const h = pmf[k] * hScale
    const shaded = k >= 30
    p.push(statBRect(x, baseY - h, bw, h, shaded ? cB.panel : cB.panel2, shaded ? cB.amber : cB.structure, 1.5, 2))
    if (k % 2 === 1 || k >= 29) p.push(statBTxt(x + bw / 2, baseY + 16, `${k}`, 10.5, cB.mid, 'middle'))
    p.push(statBLine(x, baseY, x + bw, baseY, cB.ink, 1.2))
  }
  // the 29.5 boundary
  const bX = x0 + (29.5 - 23) * (bw + gap) - gap / 2
  p.push(statBLine(bX, 60, bX, baseY, cB.red, 1.9, '5 4'))
  p.push(statBTxt(bX - 6, 55, 'the 29.5 boundary', 11.5, cB.red, 'end', '700'))
  p.push(statBTxt(bX + 6, 72, 'lattice half-step:', 11, cB.red, 'start'))
  p.push(statBTxt(bX + 6, 88, 'z = (29.5 \u2212 25) / 3.5355', 11, cB.red, 'start'))
  p.push(statBTxt(320, 222, 'amber bars are the counted tail k >= 30; the curve reads the SAME question at the half-step 29.5 — tail 0.1015 vs exact 0.1013', 11.5, cB.tealInk, 'middle'))
  p.push(statBTxt(320, 240, 'bar heights true to the binomial pmf at n = 50, p = 0.5 (peak 0.1123 at k = 25)', 11, cB.mid, 'middle'))
  return statBSvg(640, 250, 'The lattice-versus-curve solution figure: binomial bars for counts 23 to 34 with the shaded tail beyond 29.5 marking the continuity-corrected boundary', p.join(''))
}

/* ================================================================== */
/* the Lesson export — 5.2 'The Central Limit Engine, Applied'         */
/* ================================================================== */
export const lessonStatB: Lesson = {
  id: 'stat-the-central-limit-engine-applied',
  number: '5.2',
  title: 'The Central Limit Engine, Applied',
  prerequisites: ['stat-the-sample-mean-as-a-random-variable', 'stat-variance-and-standard-deviation-derived'],
  concepts: [
    'central limit theorem',
    'sampling distribution of the mean',
    'standard error of the mean',
    'continuity correction',
    'sample proportion',
    'success-failure condition',
    'lattice distribution',
    'normal approximation',
  ],
  objectives: [
    'State what the central limit theorem licenses in practice and what it still leaves unproved: the shape of the sample mean\u2019s distribution turns normal as n grows, whatever the population\u2019s shape, provided sigma is finite and the draws are independent.',
    'Run the z recipe for the sample mean end to end: standardise with sigma over root n, read the normal tail, and price the answer at four decimal places.',
    'Compare an exact enumeration against the naive and continuity-corrected normal approximations on the same question, and say precisely what the correction buys.',
    'Operate the sample-proportion engine with the success-failure condition as its gate: SD(p-hat) = sqrt(p(1\u2212p)/n), np >= 10 and n(1\u2212p) >= 10.',
    'Name the failure modes honestly — lattice boundaries, small n, infinite sigma — and hand each one to the right next engine (5.3\u2019s t, ch.6\u2019s intervals, ch.7\u2019s tests).',
  ],
  blocks: [
    /* ============================ section 1 ========================= */
    { kind: 'heading', text: 'Why the Shape Stops Mattering' },
    { kind: 'para', text: 'Lesson 5.1 built the sampling distribution of x-bar honestly: enumerate the samples, compute the mean on each, pair values with probabilities. That construction is exact for any population and any n — but it is also expensive, and for a continuous population it is impossible. The central limit theorem is the escape from that cost, and its practical claim is startling: **whatever shape the population has**, the distribution of the sample mean x-bar approaches a normal shape as the sample size grows, with centre mu and standard deviation sigma over root n. The theorem\u2019s proof lives in Probability Theory\u2019s house and this book borrows only the licence it grants — an honest borrowing, named as one.' },
    { kind: 'para', text: 'Two conditions gate the licence, and both deserve a sentence each. The population must have **finite standard deviation**: a distribution whose variance diverges (the Cauchy family is the canonical offender, and 5.3 meets it honestly at one degree of freedom) never hands the engine a working sigma, so the theorem\u2019s hypothesis is simply not met. And the draws must be **independent** — or at least behave nearly so; sampling without replacement from a small finite population bends the spread by the finite-population correction 5.1 derived, which is a small price the engine absorbs rather than a failure of the theorem.' },
    { kind: 'para', text: 'To see the promise against a hostile case, this lesson carries one deliberately ugly population everywhere it goes: the five-unit register {1, 2, 2, 3, 7} in the figure below. Its mean is mu = 15/5 = 3; its variance is the mean squared deviation (4 + 1 + 1 + 0 + 16)/5 = 22/5 = 4.4; its standard deviation is sigma = sqrt(4.4) = 2.0976. Nothing about it is bell-shaped — the unit 7 hangs off the right edge like a tail with no counterweight, and the figure shows it plainly. If the engine can squeeze near-normal means out of THIS, it can squeeze them out of almost anything an exam or a lab will serve you.' },
    { kind: 'figure', svg: statBFig1(), caption: 'The skewed teaching population {1, 2, 2, 3, 7}: five bars with the balance line mu = 3 and the register mu 3, var 4.4, sigma 2.0976 printed beneath. The right tail is the point — a normal engine must be built from this.' },
    { kind: 'table', caption: 'The skewed register pinned: five units, the deviations from mu = 3, their squares, and the variance 22/5 = 4.4 that the engine inherits as its sigma².', head: ['Unit value', 'Deviation from mu = 3', 'Deviation squared'], rows: [
      ['1', '\u22122', '4'],
      ['2', '\u22121', '1'],
      ['2', '\u22121', '1'],
      ['3', '0', '0'],
      ['7', '4', '16'],
      ['sum / mean', '\u22120 / 0', '22 / 4.4 = sigma²'],
    ] },

    /* ============================ section 2 ========================= */
    { kind: 'heading', text: 'The Engine\u2019s First Turn' },
    { kind: 'para', text: 'Run the engine on the skewed register at a realistic sample size: n = 49 units drawn independently from {1, 2, 2, 3, 7} with replacement. The sampling distribution of x-bar now has centre mu = 3 (lesson 5.1\u2019s unbiasedness, no computation needed) and standard error SD(x-bar) = sigma/sqrt(n) = 2.0976/7 = 0.29966 (5 dp). The ugly population has not changed — the ENGINE\u2019S output is what changed, and the strip in the figure below shows the same convergence on the die census, where every rung of the ladder 1.7078, 0.5693, 0.2846 is one division by a square root.' },
    { kind: 'para', text: 'Now ask a genuine applied question of the skewed register: in a sample of 49 units, how likely is the sample mean to reach 3.5 or more? The engine answers in one standardisation. The z recipe for the sample mean is z = (x-bar \u2212 mu)/(sigma/sqrt(n)) — the observed mean, pulled to the population centre, then scaled by the standard error. Here z = (3.5 \u2212 3)/0.29966 = 0.5/0.29966 = 1.6686 (4 dp), and the normal tail beyond 1.6686 is 0.0476 (4 dp). That is the whole craft: **standardise, read the tail**. The same two moves price every applied register in this lesson.' },
    { kind: 'para', text: 'Notice what did NOT go into that answer: the population\u2019s shape. The calculation used only mu, sigma and n — three numbers, none of them a histogram. That is the central limit theorem\u2019s everyday gift, and it is why the engine prices registers from service desks to bolt factories to opinion polls without ever meeting the raw population. The price is honesty at the edges: the answer 0.0476 is a normal-table price, not an enumeration, and the next section asks exactly how much that license costs on a question where the exact answer can be computed to the last digit.' },
    { kind: 'para', text: 'The table-reading craft deserves its own sentence, because every price in this lesson is a table lookup. Three anchors carry most of the traffic: beyond z = 1 the curve holds about 15.9% of its area, beyond z = 2 about 2.28% (the service register\u2019s second question priced exactly this), and within ±2 about 95.44% — the source of the famous 68-95-99.7 shorthand, whose 95% row the t family will spend a whole lesson refining in 5.3. Interpolating between the anchors is legitimate but must be named: the answer 0.0476 was read at z = 1.6686, between the 1.645 and 1.960 rows, and a coarser table that forced interpolation from 1.67 would print the same four decimals here. The engine\u2019s numbers live or die by the table\u2019s precision, which is why every register in this chapter prints four.' },
    { kind: 'figure', svg: statBFig2(), caption: 'The CLT convergence strip for the die census: three panels sharing the centre 3.5, with the pinned spreads 1.7078 at n = 1, 0.5693 at n = 9 and 0.2846 at n = 36. Curves are schematic; the printed standard errors are the pinned ladder.' },

    /* ============================ section 3 ========================= */
    { kind: 'heading', text: 'Exact vs Approximated: the Die-36 Honesty Register' },
    { kind: 'para', text: 'Here is a question big enough to be interesting and small enough to be settled forever: roll 36 honest dice and add the faces. What is the chance the sum reaches at least 144 — an average of 4 or better? The outcome space is enormous but finite: each of 36 dice shows one of six faces, so the register holds 6 to the power 36 equally likely outcomes. Written out once, because it is worth seeing once: **6 to the 36 = 10314424798490535546171949056**. A computer can enumerate every one of those outcomes by dynamic programming over the dice — no simulation, no rounding beyond the final decimal — and it reports the EXACT tail probability: P(sum >= 144) = 0.04379 (5 dp).' },
    { kind: 'para', text: 'The engine, run naively, disagrees. The sum of 36 dice has mean 36 × 3.5 = 126 and standard deviation sqrt(36) × 1.7078 = 10.2470, so the naive z reads z = (144 \u2212 126)/10.2470 = 1.7566 (4 dp) and prices the tail at 0.0395 (4 dp). Against the exact 0.04379 the naive answer is short by 0.0043 — more than a tenth of the true tail, all of it missing. The error has a name and a shape: the sum of dice lives on whole numbers (a **lattice distribution**), so the event \u2018sum >= 144\u2019 begins at the bar centred on 144, but the smooth curve was asked to start at the point 144 and silently threw away the lower half of that bar.' },
    { kind: 'para', text: 'The **continuity correction** repairs exactly that theft: treat the integer 144 as the interval it occupies, from 143.5 to 144.5, and ask the curve for the area beyond the half-step 143.5. The corrected z reads z = (143.5 \u2212 126)/10.2470 = 1.7078 (4 dp) — a pleasing coincidence that the digits echo the die\u2019s own sigma, and entirely accidental — and prices the tail at 0.0438 (4 dp), matching the exact enumeration to 3 decimal places. The register below lines the three answers up, and the moral is the section\u2019s whole point: **the engine is good, and the correction makes it honest at lattice boundaries**. When the quantity lives on whole numbers — counts, sums of dice, successes — spend the half-step.' },
    { kind: 'figure', svg: statBFig3(), caption: 'The die-36 honesty register: the naive tail 0.0395 (red), the continuity-corrected tail 0.0438 (amber) and the exact enumeration\u2019s 0.04379 (green) asked the identical question. The naive bar\u2019s shortfall is the theft the half-step repairs.' },
    { kind: 'callout', tone: 'definition', title: 'The continuity correction, stated once', text: 'When a normal curve approximates the distribution of a quantity that takes whole-number values, replace each integer k by the interval it occupies — from k \u2212 0.5 to k + 0.5 — before standardising. A right-tail event \u2018count >= k\u2019 becomes \u2018curve variable > k \u2212 0.5\u2019; a left-tail event \u2018count <= k\u2019 becomes \u2018curve variable < k + 0.5\u2019. The half-step adds no information the data did not carry; it restores the half of the boundary bar that the smooth curve was silently discarding.' },

    /* ============================ section 4 ========================= */
    { kind: 'heading', text: 'Aisles of the Engine' },
    { kind: 'para', text: 'Three applied registers, walked the same way, show how little changes from aisle to aisle — only the mu, the sigma and the question. **Aisle one: service times.** A help desk serves customers in a mean of 4 minutes with standard deviation 1.5 minutes; the serving times skew right (a few long calls), but a sample of n = 36 calls averages out the skew. The standard error is 1.5/6 = 0.25 exactly. What is the chance the MEAN service time of 36 calls stays at or below 4.4 minutes? z = (4.4 \u2212 4)/0.25 = 1.6, and Phi(1.6) = 0.9452 (4 dp). The companion question — the chance the mean EXCEEDS 4.5 minutes — reads z = 2 and prices 0.0228 (4 dp): one call may crawl, but the average of 36 calls rarely does.' },
    { kind: 'para', text: '**Aisle two: bolts.** A production line turns out bolts with nominal length 60.0 mm and standard deviation 0.8 mm; batches of n = 25 are clamped and measured. The standard error is 0.8/5 = 0.16. The chance a batch mean exceeds 60.2 mm is the tail beyond z = (60.2 \u2212 60)/0.16 = 1.25, priced 0.1056 (4 dp) — about one batch in ten, an honest alarm rate for a quality desk. The chance a batch mean lands within ±0.3 mm of nominal is the band between z = \u22121.875 and z = 1.875, which prices 0.9392 (4 dp). Two different questions, one recipe, no new machinery — that is the point of walking three aisles.' },
    { kind: 'para', text: '**Aisle three: proportions.** Opinion polls and defect counts average a different object: not the measurement itself but an indicator that is 1 when the property holds and 0 when it fails. The **sample proportion** p-hat — successes over n — is such an average, so the same engine prices it, with the population\u2019s p playing mu and the quantity sqrt(p(1\u2212p)/n) playing the standard error. At p = 0.4 and n = 250: SD(p-hat) = sqrt(0.4 × 0.6/250) = sqrt(0.24/250) = 0.030984 (6 dp). The gate before running: **the success-failure condition**, np >= 10 and n(1\u2212p) >= 10 — here np = 100 and n(1\u2212p) = 150, both clearing the floor an order of magnitude deep. The question \u2018is the true proportion above 45%?\u2019 then reads z = (0.45 \u2212 0.4)/0.030984 = 1.6137 (4 dp), tail 0.0533 (4 dp) — the figure below shades it.' },
    { kind: 'figure', svg: statBFig4(), caption: 'The sample-proportion engine at p = 0.4, n = 250: the curve centred 0.40 with the pinned spread 0.030984, the 0.45 threshold and its shaded tail 0.0533. The success-failure law holds with np = 100 and n(1\u2212p) = 150.' },
    { kind: 'derivation', title: 'Why the proportion engine is the same engine', statement: 'SD(p-hat) = sqrt(p(1\u2212p)/n) falls out of SD(x-bar) = sigma/sqrt(n) the moment the averaging object is a 0/1 indicator.', steps: [
      { label: 'The population', explanation: 'code success as 1 and failure as 0; the population mean of those indicators IS p, and p-hat (successes over n) IS the sample mean of the indicators — the same x-bar in different clothes.' },
      { label: 'The population variance', explanation: 'the squared deviations from p are (1 \u2212 p)² on the successes and p² on the failures; weighting by p and (1 \u2212 p) gives sigma² = p(1 \u2212 p)² + (1 \u2212 p)p² = p(1 \u2212 p)(p + 1 \u2212 p) = p(1 \u2212 p).' },
      { label: 'Substitute', explanation: 'feed that sigma² into the sample-mean engine: SD(p-hat) = sigma/sqrt(n) = sqrt(p(1 \u2212 p))/sqrt(n) = sqrt(p(1 \u2212 p)/n). At p = 0.4, n = 250: sqrt(0.24/250) = 0.030984 — the pinned register.' },
    ], result: 'One engine, two costumes: means and proportions share the standardise-then-read craft, differing only in the variance formula they inherit.' },

    /* ============================ section 5 ========================= */
    { kind: 'heading', text: 'When the Engine Misleads' },
    { kind: 'para', text: 'The engine\u2019s honesty register has a second floor, and it is the one exams love to probe: **small n on a lattice**. Ask the binomial question directly — n = 50 tosses of a fair coin, what is P(X >= 30 heads)? The exact count over the lattice is 0.1013 (4 dp). The naive engine, run without ceremony, standardises at z = (30 \u2212 25)/3.5355 = 1.4142 and prices 0.0786 (4 dp) — short of the truth by 0.0227, which is **22% of the true tail gone**. The continuity-corrected engine asks the curve from the half-step 29.5: z = (29.5 \u2212 25)/3.5355 = 1.2728 (4 dp), tail 0.1015 (4 dp), which lands within 0.0002 of the exact price. The solution figure below draws the picture: amber bars are the counted tail, and the red dashed boundary is the half-step the curve needed.' },
    { kind: 'para', text: 'The guard rails are three, and they are cheap to carry. First, the **success-failure law**: below np = 10 or n(1\u2212p) = 10 the lattice is too coarse for any curve, corrected or not — the approximation\u2019s own hypothesis fails before the correction can save it. Second, **always spend the half-step on a lattice**: the die-36 register priced the correction\u2019s value at 0.0043, and this register at 0.0227 — the smaller the tail, the larger the correction\u2019s relative worth. Third, **check the sigma exists**: a population without finite variance (the heavy-tailed Cauchy family 5.3 meets at df = 1) voids the engine\u2019s hypothesis outright, no matter how large the sample.' },
    { kind: 'para', text: 'What remains when the guard rails fail? When n is small and the population is roughly symmetric but sigma must be ESTIMATED from the sample, the z engine\u2019s denominator is a guess, and pretending otherwise overstates certainty — that is the small-sample wall, and 5.3\u2019s t distribution is the honest way through it. When the question is about a proportion and the counts are small, exact binomial computation (as the trio above shows) is cheap on any machine and always correct. The engine is a workhorse, not a religion: run it where its conditions hold, and name the tool it hands off to where they do not.' },
    { kind: 'para', text: 'One corner of the map deserves its own marker before the hand-off: **small n with sigma genuinely KNOWN**. If the population\u2019s spread really has been measured to death — a calibration standard, a physics constant, a supplier\u2019s certified sigma — then even a sample of 5 can run the z engine honestly, because the denominator carries no wobble to price. The small-sample wall is a wall about ESTIMATED spreads, not about sample counts alone; that is precisely why 5.3\u2019s t family prices the degrees of freedom of the ESTIMATE rather than inventing a blanket sample-size rule. Reading the two engines side by side — z when sigma is known, t when it is estimated — is the craft this chapter assembles, and the exercise sets below rehearse the diagnosis as often as the arithmetic.' },
    { kind: 'example', title: 'The trio, priced side by side', steps: [
      'Sol. Exact enumeration of the lattice: P(X >= 30) for n = 50, p = 0.5 counts every outcome from 30 heads to 50 — the price is 0.1013 (4 dp).',
      'Now, the naive curve: z = (30 \u2212 25)/sqrt(50 × 0.5 × 0.5) = 5/3.5355 = 1.4142; the tail is 0.0786 — off by 0.0227, a fifth of the truth.',
      'So, the corrected curve: z = (29.5 \u2212 25)/3.5355 = 1.2728; the tail is 0.1015 — off by 0.0002, inside the fourth decimal.',
      'Check, the die-36 register repeats the shape: exact 0.04379, naive 0.0395 (gap 0.0043), corrected 0.0438 (gap under 0.0001 at the printed digits).',
      'Hence the rule of practice: on a lattice, the half-step is not optional garnish — it is the difference between an answer and an apology.',
    ] },

    /* ============================ section 6 ========================= */
    { kind: 'heading', text: 'Closing Calibration: What the Engine Buys' },
    { kind: 'para', text: 'The central limit theorem\u2019s purchase, restated plainly: **normal prices from non-normal worlds**. A skewed service register, a dice sum, a defect count, an opinion poll — each yields to the same two moves (standardise, read the tail) using only mu, sigma and n. The engine\u2019s conditions are few and checkable: finite sigma, independent draws, and — on lattice questions — the half-step plus the success-failure floor. Everything this lesson priced sits at four decimal places, because exams price it there: the digital SAT asks sampling-proportion questions in exactly this grammar, JEE Main\u2019s probability unit runs the normal approximation of binomial sums, and A-Level and IB statistics papers walk the same recipe against the same tables.' },
    { kind: 'para', text: 'Where the engine hands off: small samples with estimated sigma go to 5.3\u2019s t distribution, which prices the extra randomness of s itself; questions about how far the estimate may sit from the truth go to ch.6\u2019s confidence intervals, which run the engine backwards; and questions that DECIDE — accept or reject — wait for ch.7\u2019s testing craft, which spends the z, t, chi-square and F engines this chapter is assembling. The engine\u2019s final gift is that vocabulary: after this lesson, \u2018standard error\u2019, \u2018continuity correction\u2019 and \u2018success-failure\u2019 are tools on your bench, not names on a page.' },
    { kind: 'terms', title: 'Terms this lesson pinned', items: [
      { term: 'central limit theorem', def: 'the license that the sample mean\u2019s distribution approaches a normal shape as n grows, whatever the population\u2019s shape, given finite sigma and independent draws; its proof stays Probability Theory\u2019s promise.' },
      { term: 'sampling distribution of the mean', def: 'the distribution of x-bar over all samples of size n drawn the stated way; built by enumeration in 5.1, approximated by the engine here.' },
      { term: 'standard error of the mean', def: 'SD(x-bar) = sigma/sqrt(n): the spread the method inherits; every extra factor of 4 in n halves it.' },
      { term: 'continuity correction', def: 'the half-step 0.5 spent at lattice boundaries before standardising; it restores the half of the boundary bar a smooth curve silently discards.' },
      { term: 'sample proportion', def: 'p-hat, the successes over n; the sample mean of 0/1 indicators, with variance p(1\u2212p)/n.' },
      { term: 'success-failure condition', def: 'np >= 10 and n(1\u2212p) >= 10 — the gate the proportion engine must clear before its normal price means anything.' },
      { term: 'lattice distribution', def: 'a distribution living on whole numbers (counts, dice sums, successes); the native habitat of the continuity correction.' },
      { term: 'normal approximation', def: 'pricing a non-normal question with the normal curve; honest only with its conditions met and its corrections spent.' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'Where the exams price this lesson', text: 'The digital SAT\u2019s Problem Solving and Data Analysis asks sampling-proportion questions in exactly this grammar (a sample proportion, its spread, a tail read). JEE Main\u2019s statistics-and-probability unit prices the normal approximation of binomial sums — the trio\u2019s naive-vs-corrected contrast is the trap they set. A-Level and IB statistics require the continuity correction by name and the success-failure floor as a checking step; CUET-UG\u2019s domain papers repeat both. No register here is decorative: every number above is an exam-table number.' },

    /* ============================ exercises ========================= */
    { kind: 'exercises', title: 'Exercises 5.2', sets: [
      { level: 'L1', questions: [
        { q: 'State in one sentence what the central limit theorem licenses in practice, and name the two conditions that must hold for the license to be valid.',
          solution: [
            'Sol. The license: whatever the population\u2019s shape, the sampling distribution of the sample mean x-bar approaches a normal shape as n grows, with centre mu and spread sigma over root n.',
            'Now, the two gates: the population must have finite standard deviation, and the draws must be independent (or nearly so, with the finite-population correction absorbing small departures).',
            'So, the theorem says nothing about how the proof is earned — that stays Probability Theory\u2019s promise — and nothing about small n on coarse lattices, where the corrections of this lesson carry the honesty.',
            'Hence the one-sentence form: finite sigma and independent draws buy a near-normal x-bar at large n, at whatever shape the population started.',
          ],
          answer: 'A near-normal x-bar at large n whatever the population\u2019s shape — gated by finite sigma and independent draws.' },
        { q: 'Explain, with no computation, why samples drawn from the skewed population {1, 2, 2, 3, 7} can still have near-normal sample means at n = 49.',
          solution: [
            'Sol. Averaging is a mixing operation: one draw may land on the tail unit 7, but a mean of 49 draws needs MANY of them to tilt far right, and independent draws rarely conspire that way.',
            'Now, the mean\u2019s sampling distribution is built from sums of many small independent contributions; the central limit theorem\u2019s content is precisely that such sums shed the population\u2019s shape as n grows.',
            'So, the population\u2019s skew lives on in each individual observation, but the AVERAGE of 49 of them wanders in a near-bell pattern centred on mu = 3 with spread 2.0976/7 = 0.29966.',
            'Hence the shape of the inputs does not survive averaging — the engine\u2019s whole promise — and the skewed register is the proof by hostile example.',
          ],
          answer: 'Averaging many independent draws washes out the population\u2019s shape; the mean of 49 units wanders near-bell around mu = 3.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Service times on a help desk have mu = 4 minutes and sigma = 1.5 minutes. For a sample of n = 36 calls, find P(x-bar <= 4.4) and state each step of the z recipe.',
          solution: [
            'Sol. The standard error first: SD(x-bar) = sigma/sqrt(n) = 1.5/sqrt(36) = 1.5/6 = 0.25 minutes.',
            'Now, standardise the threshold: z = (4.4 \u2212 4)/0.25 = 0.4/0.25 = 1.6.',
            'So, read the normal table: Phi(1.6) = 0.9452 — the chance the mean of 36 calls stays at or below 4.4 minutes.',
            'Hence P(x-bar <= 4.4) = 0.9452 (4 dp): one long call is common, but the average of 36 rarely drifts a full 1.6 standard errors high.',
          ],
          figures: [{ svg: statBSol1(), caption: 'The service register\u2019s z recipe annotated on the sampling curve: centre 4.0, standard error 0.25, the 4.4 threshold at z = 1.6 and the shaded answer 0.9452.' }],
          answer: 'SD(x-bar) = 0.25; z = 1.6; P(x-bar <= 4.4) = 0.9452.' },
        { q: 'For the same service register, find P(x-bar > 4.5) for n = 36 and interpret the price in one sentence.',
          solution: [
            'Sol. Standardise: z = (4.5 \u2212 4)/0.25 = 0.5/0.25 = 2 exactly.',
            'Now, read the upper tail: P(Z > 2) = 0.0228 (4 dp).',
            'So, the chance the 36-call average exceeds 4.5 minutes is about one in 44 samples of this size.',
            'Hence P(x-bar > 4.5) = 0.0228: individual waits may crawl past 4.5 often, but the AVERAGE crossing that line is a two-standard-error event — rare by design.',
          ],
          answer: 'z = 2; P(x-bar > 4.5) = 0.0228 — a two-standard-error event, roughly one sample in 44.' },
        { q: 'Bolts leave a line with mu = 60.0 mm and sigma = 0.8 mm; batches of n = 25 are measured. Find P(x-bar > 60.2) and state the standard error used.',
          solution: [
            'Sol. The standard error: SD(x-bar) = 0.8/sqrt(25) = 0.8/5 = 0.16 mm.',
            'Now, standardise the threshold: z = (60.2 \u2212 60)/0.16 = 0.2/0.16 = 1.25.',
            'So, read the tail: P(Z > 1.25) = 0.1056 (4 dp).',
            'Hence about one batch in ten runs more than 0.2 mm hot on the mean — the alarm rate a quality desk can plan around.',
          ],
          answer: 'SD(x-bar) = 0.16; z = 1.25; P(x-bar > 60.2) = 0.1056 — roughly one batch in ten.' },
      ] },
      { level: 'L3', questions: [
        { q: 'For the skewed teaching population {1, 2, 2, 3, 7} (mu = 3, sigma = 2.0976), compute SD(x-bar) at n = 49 and price P(x-bar >= 3.5) with the z recipe.',
          solution: [
            'Sol. The standard error: SD(x-bar) = 2.0976/sqrt(49) = 2.0976/7 = 0.29966 (5 dp).',
            'Now, standardise: z = (3.5 \u2212 3)/0.29966 = 0.5/0.29966 = 1.6686 (4 dp).',
            'So, read the upper tail: P(Z > 1.6686) = 0.0476 (4 dp).',
            'Hence the hostile register still submits to the two-move craft: 0.0476 — under five percent — with every digit pinned by the chapter\u2019s register.',
          ],
          answer: 'SD(x-bar) = 0.29966; z = 1.6686; P(x-bar >= 3.5) = 0.0476.' },
        { q: 'In the die-36 register, the naive normal engine prices P(sum >= 144) at 0.0395 while the exact enumeration says 0.04379. Show the naive z and name the theft the continuity correction repairs.',
          solution: [
            'Sol. The sum\u2019s engine numbers: mean 36 × 3.5 = 126, standard deviation sqrt(36) × 1.7078 = 10.2470.',
            'Now, the naive standardisation: z = (144 \u2212 126)/10.2470 = 1.7566, tail 0.0395 — short of the exact 0.04379 by 0.0043.',
            'So, the theft: the sum lives on whole numbers, the event starts at the bar centred on 144, and the smooth curve read from the POINT 144 discarded the lower half of that boundary bar.',
            'Hence the correction restores the half-step (the curve reads from 143.5) and pays the missing 0.0043 back — the honesty mechanism the next question verifies.',
          ],
          answer: 'z = 1.7566, tail 0.0395 vs exact 0.04379 — a 0.0043 shortfall caused by discarding half the boundary bar.' },
        { q: 'For the bolt register (mu = 60.0, sigma = 0.8, n = 25), find the probability a batch mean lands within ±0.3 mm of nominal, and show the z values that price it.',
          solution: [
            'Sol. The standard error: 0.8/5 = 0.16 mm; the band is 60.0 ± 0.3.',
            'Now, standardise both edges: z = ±0.3/0.16 = ±1.875.',
            'So, the band probability is P(\u22121.875 < Z < 1.875) = 2 × Phi(1.875) \u2212 1 = 2 × 0.9696 \u2212 1 = 0.9392 (4 dp).',
            'Hence 0.9392 of batch means sit inside the band — the twin-tail craft, priced once and reused forever.',
          ],
          answer: 'z = ±1.875; P(within ±0.3 mm) = 0.9392.' },
      ] },
      { level: 'L4', questions: [
        { q: 'For p = 0.4 and n = 250, compute SD(p-hat) and verify the success-failure condition; then price P(p-hat > 0.45).',
          solution: [
            'Sol. The spread: SD(p-hat) = sqrt(p(1 \u2212 p)/n) = sqrt(0.4 × 0.6/250) = sqrt(0.24/250) = 0.030984 (6 dp).',
            'Now, the gate: np = 250 × 0.4 = 100 and n(1 \u2212 p) = 250 × 0.6 = 150 — both an order of magnitude above the floor of 10.',
            'So, the engine may run: z = (0.45 \u2212 0.4)/0.030984 = 1.6137 (4 dp), and the tail is 0.0533 (4 dp).',
            'Hence P(p-hat > 0.45) = 0.0533 — a five-percent alarm, priced with the same standardise-then-read craft as the mean registers.',
          ],
          figures: [{ svg: statBSol2(), caption: 'The success-failure law verified: np = 100 and n(1\u2212p) = 150 both stand far above the red floor of 10, licensing the normal price that follows.' }],
          answer: 'SD(p-hat) = 0.030984; np = 100, n(1\u2212p) = 150 (both >= 10); z = 1.6137, tail 0.0533.' },
        { q: 'A poll with p = 0.4 and n = 250 is repeated many times. State what SD(p-hat) = 0.030984 quantifies, and why the sampling distribution of p-hat is centred at 0.4.',
          solution: [
            'Sol. SD(p-hat) is the standard error of the METHOD: over all samples of 250 respondents, the proportions p-hat wander around their centre with spread 0.030984.',
            'Now, the centre: p-hat is a sample mean of 0/1 indicators, and lesson 5.1\u2019s unbiasedness carries over — E[p-hat] = p = 0.4 for every n, no large-sample licence needed.',
            'So, one drawn poll\u2019s p-hat is one draw from that distribution; a two-standard-error miss (about ±0.062) covers roughly 95% of polls at this size.',
            'Hence the number 0.030984 prices the poll\u2019s wobble, and the centre 0.4 is guaranteed by linearity alone.',
          ],
          answer: 'It is the method\u2019s spread over all possible samples; the centre E[p-hat] = 0.4 holds by unbiasedness for every n.' },
        { q: 'Explain why the success-failure condition needs BOTH np >= 10 and n(1\u2212p) >= 10, using p close to 0 or close to 1 as the witness.',
          solution: [
            'Sol. The condition guards the LATTICE, not the mean: the binomial\u2019s bars must be numerous and finely spaced before any curve can shadow them.',
            'Now, at p = 0.02, n = 100: np = 2 — the distribution piles against the left edge with almost no counts available; the normal curve, symmetric about a centre near the boundary, cannot shadow a one-sided heap.',
            'So, a large n(1 \u2212 p) = 98 does not rescue it: the failing side is where the action is, and one clear count cannot license a curve over a sparse lattice.',
            'Hence BOTH counts clear the floor or the engine does not run — the pair of checks is one condition with two edges.',
          ],
          answer: 'Each edge of the lattice needs its own headroom: a p near 0 starves np, a p near 1 starves n(1\u2212p) — one failing edge voids the approximation.' },
      ] },
      { level: 'L5', questions: [
        { q: 'For n = 50, p = 0.5, price P(X >= 30) three ways — exact, naive normal, continuity-corrected normal — and state the honesty gap each approximation leaves.',
          solution: [
            'Sol. The exact enumeration over the lattice: P(X >= 30) = 0.1013 (4 dp).',
            'Now, the naive engine: z = (30 \u2212 25)/3.5355 = 1.4142, tail 0.0786 — short of the truth by 0.0227, a fifth of the tail lost.',
            'So, the corrected engine: z = (29.5 \u2212 25)/3.5355 = 1.2728, tail 0.1015 — within 0.0002 of the exact price.',
            'Hence the honesty ledger: naive 0.0786 (gap 0.0227), corrected 0.1015 (gap 0.0002), exact 0.1013 — the half-step is the whole difference.',
          ],
          figures: [{ svg: statBSol3(), caption: 'The trio\u2019s picture: the binomial bars at n = 50, p = 0.5 with the counted tail shaded amber and the continuity-corrected boundary drawn at the half-step 29.5.' }],
          answer: 'Exact 0.1013; naive 0.0786 (gap 0.0227); corrected 0.1015 (gap 0.0002).' },
        { q: 'Apply the continuity correction to the die-36 register: compute the corrected z for P(sum >= 144), price the tail, and compare it with the exact 0.04379.',
          solution: [
            'Sol. The lattice half-step: the event \u2018sum >= 144\u2019 is read from 143.5 — the boundary bar\u2019s lower edge.',
            'Now, the corrected standardisation: z = (143.5 \u2212 126)/10.2470 = 17.5/10.2470 = 1.7078 (4 dp).',
            'So, the corrected tail: P(Z > 1.7078) = 0.0438 (4 dp).',
            'Check, against the exact enumeration: 0.0438 vs 0.04379 — matching to 3 decimal places, while the naive 0.0395 missed by 0.0043.',
            'Hence the corrected engine is the honest engine on this register: the half-step bought back the boundary bar the naive run discarded.',
          ],
          answer: 'z = 1.7078; tail 0.0438, matching the exact 0.04379 to 3 dp (the naive 0.0395 missed by 0.0043).' },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove SD(p-hat) = sqrt(p(1\u2212p)/n) from the sample-mean engine, using the 0/1 indicator coding; then verify the register at p = 0.4, n = 250.',
          solution: [
            'Sol. Code success as 1 and failure as 0. The population mean of these indicators is p, and the sample proportion p-hat is exactly the sample mean of the indicators — the x-bar engine in different clothes.',
            'Now, the population variance of the indicators: deviations are (1 \u2212 p) on the successes (mass p) and p on the failures (mass 1 \u2212 p), so sigma² = p(1 \u2212 p)² + (1 \u2212 p)p² = p(1 \u2212 p)(p + (1 \u2212 p)) = p(1 \u2212 p).',
            'So, substitute into SD(x-bar) = sigma/sqrt(n): SD(p-hat) = sqrt(p(1 \u2212 p))/sqrt(n) = sqrt(p(1 \u2212 p)/n).',
            'Check, the register: p = 0.4, n = 250 gives sqrt(0.4 × 0.6/250) = sqrt(0.00096) = 0.030984 — the pinned value, by derivation rather than decree.',
            'Hence one engine prices both aisles: means and proportions differ only in the variance formula the indicator coding hands over.',
          ],
          answer: 'sigma² = p(1\u2212p) for the 0/1 population, so SD(p-hat) = sqrt(p(1\u2212p)/n); at p = 0.4, n = 250 this is 0.030984.' },
        { q: 'Essay: when is the continuity correction worth its cost? Price both honesty registers — the die-36 gap pair and the n = 50 coin trio — and state the rule of practice you would carry into an exam.',
          solution: [
            'Sol. The cost side first: the correction is one subtraction of 0.5 before standardising — no new table, no extra assumption; its only \u2018cost\u2019 is remembering to spend it.',
            'Now, the die-36 ledger: naive 0.0395 vs exact 0.04379 misses by 0.0043; corrected 0.0438 lands within 0.0001 of the exact price at the printed digits.',
            'So, the coin trio\u2019s ledger is starker: naive 0.0786 vs exact 0.1013 misses by 0.0227 — a fifth of the tail — while corrected 0.1015 misses by 0.0002.',
            'Check, the pattern in both ledgers: the correction\u2019s worth is LARGEST when the tail is small relative to the lattice\u2019s spacing — exactly the regime exams set as traps.',
            'Hence the rule of practice: on any lattice question — counts, dice sums, successes — spend the half-step before reading the curve; the two tables above show it is never the expensive move, only the honest one.',
          ],
          answer: 'Spend it on every lattice question: die-36 naive gap 0.0043 vs corrected under 0.0001; coin trio naive gap 0.0227 vs corrected 0.0002.' },
      ] },
    ] },

    /* ============================ quiz ============================== */
    { kind: 'quiz', title: 'Check yourself — the central limit engine, applied', items: [
      { q: 'The central limit theorem\u2019s practical license is best stated as…',
        options: [
          'the sample mean\u2019s distribution turns normal as n grows, whatever the population\u2019s shape, provided sigma is finite and the draws are independent',
          'the population\u2019s own distribution turns normal as more data is collected',
          'any histogram of 30 or more observations is automatically normal',
          'the sample mean always equals mu once n exceeds 30',
          'skewed populations can never be analysed with normal tables',
        ],
        answer: 0,
        explain: 'Option 1 is the theorem\u2019s actual content: shape of the METHOD\u2019S distribution, gated by finite sigma and independence. Option 2 misplaces the normality — the population never changes, the sampling distribution does; option 3 invents a magic sample size and confuses data with the method\u2019s distribution; option 4 claims unbiasedness delivers equality in one sample, which no theorem grants; option 5 denies the very promise the skewed register proved, since {1,2,2,3,7} yields near-normal means at n = 49.' },
      { q: 'For samples of size n from a population with mean mu and standard deviation sigma, the z recipe for the sample mean reads…',
        options: [
          'z = (x-bar \u2212 mu) × sigma × n',
          'z = (x-bar \u2212 mu)/(sigma × n)',
          'z = (x-bar \u2212 mu)/(sigma/sqrt(n))',
          'z = (x-bar \u2212 mu)/(sigma²/n)',
          'z = (mu \u2212 x-bar)/sqrt(n)',
        ],
        answer: 2,
        explain: 'The denominator must be the STANDARD ERROR sigma/sqrt(n) — option 3 — as every register in the lesson priced it (service: 0.4/0.25 = 1.6). Option 1 multiplies where it should divide; option 2 scales by n instead of sqrt(n); option 4 inserts the variance sigma²/n, which is the square of the correct denominator; option 5 flips the sign and drops sigma entirely, changing the answer\u2019s meaning.' },
      { q: 'A question asks for P(X >= 30) where X counts heads in 50 fair tosses. The continuity-corrected z uses the threshold…',
        options: [
          '30.5, because the event starts above the top of the 30 bar',
          '29, one unit below the count',
          '30, unchanged — the correction applies only to two-sided questions',
          '25.5, the mid-lattice point',
          '29.5, the lower edge of the boundary bar that the point 30 occupies',
        ],
        answer: 4,
        explain: 'Option 5 is the half-step: the integer 30 occupies the interval 29.5 to 30.5, and the right-tail event \u2018X >= 30\u2019 is read from 29.5 — pricing 0.1015 against the exact 0.1013. Option 1 adds a full unit and answers a different event (X >= 31); option 2 shifts a whole unit the wrong way; option 3 is the classic misconception — the correction is precisely FOR one-sided lattice reads; option 4 invents a mid-lattice anchor no rule supplies.' },
      { q: 'The success-failure condition for running the normal engine on a sample proportion at p = 0.4, n = 250 is…',
        options: [
          'satisfied only if p = 0.5 exactly, where the lattice is symmetric',
          'satisfied: np = 100 and n(1\u2212p) = 150 both clear the floor of 10',
          'violated, because n(1\u2212p) = 150 exceeds 100',
          'satisfied only when n exceeds 1000 respondents',
          'violated whenever p is not a round decimal',
        ],
        answer: 1,
        explain: 'Option 2 checks both edges honestly: 100 successes and 150 failures each stand an order of magnitude above the floor. Option 1 invents a symmetry requirement the condition never states; option 3 misreads an abundance of failures as a violation — the condition asks counts >= 10, not equality; option 4 confuses the floor of 10 with an arbitrary big-n rule the lesson never sets; option 5 is numerology — the condition counts successes and failures, not decimal aesthetics.' },
      { q: 'In the n = 50 fair-coin trio, the naive normal answer (0.0786) against the exact price (0.1013) demonstrates that…',
        options: [
          'on a lattice, skipping the continuity correction can cost a fifth of the true tail — 0.0227 here',
          'the normal engine always overstates tail probabilities',
          'the exact answer must always be 0.5 for fair coins',
          'the continuity correction is only worth spending when n is below 30',
          'the naive answer fails because sigma was estimated from the sample',
        ],
        answer: 0,
        explain: 'Option 1 is the lesson\u2019s honesty ledger: naive 0.0786, exact 0.1013, gap 0.0227 — and the corrected price 0.1015 closes it. Option 2 gets the direction wrong (the naive engine UNDER-prices this right tail); option 3 confuses the coin\u2019s per-toss probability with a tail sum; option 4 invents an n-threshold the registers contradict (die-36 at n = 36 still needed the half-step); option 5 misattributes the failure — here sigma = 3.5355 is the KNOWN population spread, and the defect was the discarded boundary bar, not an estimated sigma.' },
    ] },
  ],
}

