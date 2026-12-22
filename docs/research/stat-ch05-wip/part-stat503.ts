import type { Lesson } from '/home/z/my-project/src/data/library/types'

/* ==================================================================
 * seat C — lesson 5.3 "Student's t"
 * Statistics ch.5 'Probability Meets Data: Sampling Distributions'
 * (EXAM-GAP LANE RUN 42 — ORCHESTRATOR-WRITES per the standing
 * empty-death precedent: the wave and two solo relaunches died empty,
 * so the orchestrator authored this seat directly, on the eng-RUN-31
 * and cs-RUN-69 ladder law.)
 *
 * Every arithmetic fact below is pinned in
 * docs/research/stat-ch05-wip/pin_check_stat5.py (171/171 GREEN, run
 * BEFORE any prose; the t table and tail prices were COMPUTED by
 * numeric integration of the t density — closed forms at df 1-2 —
 * and cross-checked against scipy to 3 dp): the batch register
 * (n = 9 pigment batch strengths vs the 10.0 target — mean 10.1111,
 * s² 0.07361, s 0.2713, t = 1.2286, df 8, two-tail 0.05 critical
 * 2.306, NOT significant); the brewing register (n = 4 vs 12.0 —
 * mean 13.1, s² 0.1 exactly, s 0.3162, t = 6.957, df 3, critical
 * 3.182, significant); the tail prices at 2.0 (df 1 = 0.1476 by the
 * Cauchy closed form, df 3 = 0.0697, df 10 = 0.0367, normal
 * 0.0228); the two-tail 0.05 table df 1..10 (12.706, 4.303, 3.182,
 * 2.776, 2.571, 2.447, 2.365, 2.306, 2.262, 2.228), df 100 -> 1.984,
 * the z limit 1.960. Historical register (cited honestly, told in
 * OUR OWN words): William Sealy Gosset, Guinness brewery Dublin,
 * quality control on very small samples, published 1908 under the
 * pseudonym 'Student' — 'The Probable Error of the Mean',
 * Biometrika; the brewery's trade-secret concern motivated the pen
 * name. Ground: OpenStax Introductory Statistics (the t chapters —
 * CC BY, cited as ground, reproduced nowhere). Quiz key C:
 * [4, 0, 4, 3, 4] — RE-PINNED at RUN 42 STATE (the old [2,4,1,0,2]
 * was shipped by the cs lane's algorithms chapter; the replacement
 * probed FREE against the live shipped bank, 733 tuples) and
 * pairwise distinct across the whole statistics book.
 * STUDY-NEVER-REPRODUCE: every sentence, figure, table, exercise and
 * quiz item below is OUR OWN.
 * ================================================================== */

const cC = {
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
const fC = 'ui-sans-serif, system-ui, sans-serif'
const rC = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* seat C SVG helpers (plain text only — no TeX, no ^, minus U+2212)   */
/* ------------------------------------------------------------------ */
const statCTxt = (
  x: number, y: number, s: string, size = 12, fill = cC.tealInk,
  anchor: 'start' | 'middle' | 'end' = 'start', weight = 'normal', style = '',
): string =>
  `<text stroke="${cC.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rC(x)}" y="${rC(y)}" font-family="${fC}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}"${style ? ` font-style="${style}"` : ''}>${s}</text>`

const statCLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cC.ink, w = 2, dash = '',
): string =>
  `<line x1="${rC(x1)}" y1="${rC(y1)}" x2="${rC(x2)}" y2="${rC(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const statCDot = (x: number, y: number, color = cC.orange, r = 4): string =>
  `<circle cx="${rC(x)}" cy="${rC(y)}" r="${r}" fill="${color}"/>`

const statCRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rad = 4): string =>
  `<rect x="${rC(x)}" y="${rC(y)}" width="${rC(w)}" height="${rC(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="${rad}"/>`

const statCArrow = (x1: number, y1: number, x2: number, y2: number, color = cC.ink, w = 2.2, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 10, by = y2 - uy * 10
  const px = -uy, py = ux
  return statCLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rC(x2)},${rC(y2)} ${rC(bx + px * 4)},${rC(by + py * 4)} ${rC(bx - px * 4)},${rC(by - py * 4)}" fill="${color}"/>`
}

const statCSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* a symmetric bell polyline with an adjustable tail weight: the      */
/* density value at horizontal distance du (in sigma units) is        */
/* height * (1 + du²/df)^( -(df+1)/2 )-style shaping, normalised at 0. */
const statCBell = (cx: number, baseY: number, height: number, pts: [number, number][], color: string): string => {
  const p = pts.map(([du, dv]) => `${rC(cx + du)},${rC(baseY - dv * height)}`).join(' ')
  return `<polyline points="${p}" fill="none" stroke="${color}" stroke-width="2"/>`
}

/* ------------------------------------------------------------------ */
/* body figure 1 — the t density vs the normal density at df 3         */
/* ------------------------------------------------------------------ */
const statCFig1 = (): string => {
  const p: string[] = []
  p.push(statCRect(0, 0, 640, 280, cC.white, cC.white, 1.2, 0))
  p.push(statCTxt(320, 18, 'THE HEAVY-TAILED CONTEST: t AT df 3 AGAINST THE NORMAL', 12, cC.tealInk, 'middle', '700'))
  // axis: t from -5 to 5 mapped to 60..580; base y = 220
  const x0 = 60, x1 = 580, y0 = 220
  const mx = (t: number): number => x0 + ((t + 5) / 10) * (x1 - x0)
  p.push(statCLine(x0, y0, x1, y0, cC.ink, 1.6))
  for (let t = -4; t <= 4; t++) {
    p.push(statCLine(mx(t), y0, mx(t), y0 + 5, cC.ink, 1.2))
    p.push(statCTxt(mx(t), y0 + 20, `${t}`, 11, cC.mid, 'middle'))
  }
  // normal curve (shape values of the standard normal density)
  const nPts: [number, number][] = []
  for (let k = -20; k <= 20; k++) {
    const t = (k / 20) * 5
    nPts.push([mx(t) - mx(0), Math.exp(-t * t / 2)])
  }
  p.push(statCBell(mx(0), y0, 130, nPts, cC.structure))
  // t curve at df 3 (density proportional to (1 + t²/3)^-2)
  const tPts: [number, number][] = []
  for (let k = -20; k <= 20; k++) {
    const t = (k / 20) * 5
    tPts.push([mx(t) - mx(0), Math.pow(1 + (t * t) / 3, -2) / Math.pow(1, 1)])
  }
  p.push(statCBell(mx(0), y0, 96, tPts, cC.orange))
  // criticals
  p.push(statCLine(mx(1.960), y0, mx(1.960), 70, cC.amber, 1.8, '5 4'))
  p.push(statCTxt(mx(1.960), 62, 'normal 0.05 tail: 1.960', 11, cC.amber, 'middle', '700'))
  p.push(statCLine(mx(3.182), y0, mx(3.182), 110, cC.red, 1.8, '5 4'))
  p.push(statCTxt(mx(3.182) - 8, 104, 't df 3: 3.182', 11, cC.red, 'end', '700'))
  p.push(statCTxt(mx(-1.6), 92, 'the t curve rides LOWER at the centre and HIGHER in the tails', 11.5, cC.tealInk, 'middle'))
  p.push(statCTxt(320, 264, 'both curves schematic in shape, true to their density laws; the printed criticals are the pinned 1.960 and 3.182', 11, cC.mid, 'middle'))
  return statCSvg(640, 280, 'The t density at df 3 against the standard normal: the t curve lower at the centre, heavier in the tails, with the two-tail criticals 3.182 and 1.960 marked', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 2 — the tail-price ladder at 2.0                        */
/* ------------------------------------------------------------------ */
const statCFig2 = (): string => {
  const p: string[] = []
  p.push(statCRect(0, 0, 400, 240, cC.white, cC.white, 1.2, 0))
  p.push(statCTxt(200, 18, 'WHAT IS P(T > 2)? FOUR ENGINES, FOUR PRICES', 12, cC.tealInk, 'middle', '700'))
  const rows = [
    { y: 70, v: 0.1476, label: 'Cauchy (df 1)', val: '0.1476', color: cC.red, note: 'the t family\u2019s heaviest tail' },
    { y: 110, v: 0.0697, label: 't at df 3', val: '0.0697', color: cC.orange, note: 'still ~3x the normal price' },
    { y: 150, v: 0.0367, label: 't at df 10', val: '0.0367', color: cC.amber, note: '1.6x and closing' },
    { y: 190, v: 0.0228, label: 'normal Z', val: '0.0228', color: cC.structure, note: 'the limit the family approaches' },
  ]
  const x0 = 130, scale = 190 / 0.15
  rows.forEach((rw) => {
    p.push(statCRect(x0, rw.y - 12, rw.v * scale, 24, rw.color, rw.color, 1.4, 3))
    p.push(statCTxt(x0 - 8, rw.y + 4, rw.label, 11, cC.ink, 'end', '700'))
    p.push(statCTxt(x0 + rw.v * scale + 8, rw.y + 4, rw.val, 12, rw.color, 'start', '700'))
    p.push(statCTxt(x0 + 4, rw.y + 22, rw.note, 10.5, cC.mid, 'start'))
  })
  p.push(statCTxt(200, 228, 'the same threshold 2.0 — heavier tails, larger surprise mass', 11.5, cC.tealInk, 'middle'))
  return statCSvg(400, 240, 'The tail-price ladder at the threshold 2.0: bars of 0.1476 for the Cauchy, 0.0697 at df 3, 0.0367 at df 10 and 0.0228 for the normal', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 3 — the critical-value shrink curve df 1..10            */
/* ------------------------------------------------------------------ */
const statCFig3 = (): string => {
  const p: string[] = []
  p.push(statCRect(0, 0, 640, 260, cC.white, cC.white, 1.2, 0))
  p.push(statCTxt(320, 18, 'THE CRITICALS COLLAPSE: TWO-TAIL 0.05 FROM df 1 TO df 10', 12, cC.tealInk, 'middle', '700'))
  const crits: [number, number][] = [[1, 12.706], [2, 4.303], [3, 3.182], [4, 2.776], [5, 2.571], [6, 2.447], [7, 2.365], [8, 2.306], [9, 2.262], [10, 2.228]]
  const x0 = 70, x1 = 560, y0 = 200
  const mx = (d: number): number => x0 + ((d - 1) / 9) * (x1 - x0)
  const my = (v: number): number => y0 - ((v - 2) / 11) * 150
  p.push(statCLine(x0, y0, x1, y0, cC.ink, 1.6))
  p.push(statCLine(x0, y0, x0, 40, cC.ink, 1.6))
  for (let d = 1; d <= 10; d++) {
    p.push(statCLine(mx(d), y0, mx(d), y0 + 5, cC.ink, 1.2))
    p.push(statCTxt(mx(d), y0 + 20, `${d}`, 11, cC.mid, 'middle'))
  }
  // polyline through the pinned criticals
  const poly = crits.map(([d, v]) => `${rC(mx(d))},${rC(my(v))}`).join(' ')
  p.push(`<polyline points="${poly}" fill="none" stroke="${cC.tealInk}" stroke-width="2.2"/>`)
  crits.forEach(([d, v]) => {
    p.push(statCDot(mx(d), my(v), d === 1 ? cC.red : d === 8 ? cC.orange : cC.tealInk, 4))
    if ([1, 2, 3, 5, 8, 10].includes(d)) p.push(statCTxt(mx(d) + (d === 1 ? 4 : 0), my(v) - 8, `${v}`, 11, cC.ink, d === 1 ? 'start' : 'middle', '700'))
  })
  // the z limit line (its label lives at the LEFT end — the right end crowds
  // the df 8/df 10 value labels and the df 100 point)
  p.push(statCLine(x0, my(1.960), x1, my(1.960), cC.amber, 1.8, '5 4'))
  p.push(statCTxt(x0 + 4, my(1.960) - 7, 'the z limit: 1.960', 11, cC.amber, 'start', '700'))
  p.push(statCDot(x1 + 12, my(1.984), cC.amber, 4))
  p.push(statCTxt(x1 + 8, my(1.984) + 14, 'df 100', 11, cC.amber, 'start', '700'))
  p.push(statCTxt(x1 + 8, my(1.984) + 28, '1.984', 11, cC.amber, 'start', '700'))
  p.push(statCTxt(320, 244, 'df 1\u2019s 12.706 is the family\u2019s shock value; the curve collapses onto the normal limit as df grows', 11.5, cC.tealInk, 'middle'))
  return statCSvg(640, 260, 'The critical-value shrink curve: the two-tail 0.05 criticals from 12.706 at df 1 down to 2.228 at df 10, with the 1.984 point at df 100 and the 1.960 z-limit line', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 4 — the twin registers: batch vs brewing                */
/* ------------------------------------------------------------------ */
const statCFig4 = (): string => {
  const p: string[] = []
  p.push(statCRect(0, 0, 640, 260, cC.white, cC.white, 1.2, 0))
  p.push(statCTxt(320, 18, 'THE TWIN REGISTERS: ONE t BELOW ITS LINE, ONE ABOVE ITS LINE', 12, cC.tealInk, 'middle', '700'))
  // left panel: batch register (df 8, t 1.2286 vs critical 2.306)
  p.push(statCRect(20, 40, 290, 180, cC.panel2, cC.structure, 1.6, 4))
  p.push(statCTxt(165, 60, 'BATCH REGISTER (df = 8)', 11.5, cC.ink, 'middle', '700'))
  const bl = 150, br = 300, base = 190
  p.push(statCLine(40, base, bl + 120, base, cC.ink, 1.5))
  p.push(statCRect(bl, base - 60, 40, 60, cC.structure, cC.structure, 1.5, 3))
  p.push(statCTxt(bl + 20, base - 66, 't = 1.2286', 12, cC.ink, 'middle', '700'))
  p.push(statCLine(40, base - 112, bl + 120, base - 112, cC.red, 1.8, '5 4'))
  p.push(statCTxt(52, base - 118, 'critical 2.306', 11, cC.red, 'start', '700'))
  p.push(statCTxt(165, 214, 't sits BELOW the line: not significant', 11.5, cC.red, 'middle', '700'))
  // right panel: brewing register (df 3, t 6.957 vs critical 3.182)
  p.push(statCRect(330, 40, 290, 180, cC.panel, cC.amber, 1.6, 4))
  p.push(statCTxt(465, 60, 'BREWING REGISTER (df 3)', 11.5, cC.ink, 'middle', '700'))
  p.push(statCLine(350, base, 460 + 120, base, cC.ink, 1.5))
  p.push(statCRect(560, base - 150, 40, 150, cC.amber, cC.amber, 1.5, 3))
  p.push(statCTxt(580, base - 156, 't = 6.957', 12, cC.ink, 'middle', '700'))
  p.push(statCLine(350, base - 72, 470 + 110, base - 72, cC.red, 1.8, '5 4'))
  p.push(statCTxt(362, base - 78, 'critical 3.182', 11, cC.red, 'start', '700'))
  p.push(statCTxt(475, 214, 't sits ABOVE the line: significant', 11.5, cC.amber, 'middle', '700'))
  p.push(statCTxt(320, 244, 'sample size caps CERTIFICATION, not discovery: nine quiet batches vs four loud ones', 11.5, cC.tealInk, 'middle'))
  return statCSvg(640, 260, 'The twin-register contrast: the batch register\u2019s t of 1.2286 below its 2.306 critical line and the brewing register\u2019s t of 6.957 above its 3.182 line', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 1 — the batch register's denominator arithmetic     */
/* ------------------------------------------------------------------ */
const statCSol1 = (): string => {
  const p: string[] = []
  p.push(statCRect(0, 0, 400, 230, cC.white, cC.white, 1.2, 0))
  p.push(statCTxt(200, 18, 'THE BATCH REGISTER\u2019S t, STEP BY STEP', 12, cC.tealInk, 'middle', '700'))
  const rows = [
    { y: 62, a: 'mean x-bar = 10.1111', b: 'target mu0 = 10.0', note: 'the signal: +0.1111 above target' },
    { y: 104, a: 's² = 0.07361', b: 's = 0.2713', note: 'the noise: nine batches\u2019 own scatter' },
    { y: 146, a: 's / sqrt(n) = 0.2713 / 3', b: 'denominator = 0.0904', note: 'the standard error replaces sigma/sqrt(n)' },
    { y: 188, a: 't = 0.1111 / 0.0904', b: 't = 1.2286', note: 'the price: 1.2286 against 2.306' },
  ]
  rows.forEach((rw) => {
    p.push(statCRect(30, rw.y - 17, 340, 38, cC.panel2, cC.structure, 1.2, 3))
    p.push(statCTxt(42, rw.y + 2, rw.a, 11.5, cC.ink, 'start', '700'))
    p.push(statCTxt(205, rw.y + 2, rw.b, 11.5, cC.tealInk, 'start', '700'))
    p.push(statCTxt(42, rw.y + 16, rw.note, 10.5, cC.mid, 'start'))
  })
  p.push(statCTxt(200, 222, 'every denominator is a GUESS at sigma — the t family prices it', 11.5, cC.tealInk, 'middle'))
  return statCSvg(400, 230, 'The batch-register solution figure: four rows pricing the signal 0.1111, the noise s 0.2713, the denominator 0.0904 and the t statistic 1.2286', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 2 — the df = n-1 ladder                            */
/* ------------------------------------------------------------------ */
const statCSol2 = (): string => {
  const p: string[] = []
  p.push(statCRect(0, 0, 640, 220, cC.white, cC.white, 1.2, 0))
  p.push(statCTxt(320, 18, 'DEGREES OF FREEDOM: ONE CONSTRAINT SPENT ESTIMATING mu', 12, cC.tealInk, 'middle', '700'))
  const rungs = [[4, 'n = 4', 'df 3', 'critical 3.182'], [9, 'n = 9', 'df 8', 'critical 2.306'], [10, 'n = 10', 'df 9', 'critical 2.262']]
  rungs.forEach(([n, nl, dl, cl], k) => {
    const x = 80 + k * 180
    p.push(statCRect(x - 60, 60, 120, 110, k === 0 ? cC.panel : cC.panel2, cC.structure, 1.4, 4))
    p.push(statCTxt(x, 84, `${nl}`, 12.5, cC.ink, 'middle', '700'))
    p.push(statCTxt(x, 106, `${dl}`, 12, cC.orange, 'middle', '700'))
    p.push(statCTxt(x, 128, 'critical', 10.5, cC.mid, 'middle'))
    p.push(statCTxt(x, 146, `${cl}`, 12, cC.tealInk, 'middle', '700'))
    if (k > 0) p.push(statCArrow(x - 120, 115, x - 70, 115, cC.amber, 1.8))
  })
  p.push(statCTxt(320, 200, 'df = n \u2212 1 at every rung: the s in the denominator costs one piece of freedom, and the criticals climb as df falls', 11.5, cC.tealInk, 'middle'))
  return statCSvg(640, 220, 'The degrees-of-freedom ladder: n = 4 giving df 3 with critical 3.182, n = 9 giving df 8 with 2.306, n = 10 giving df 9 with 2.262', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figure 3 — the two-tail picture at df 8                    */
/* ------------------------------------------------------------------ */
const statCSol3 = (): string => {
  const p: string[] = []
  p.push(statCRect(0, 0, 400, 230, cC.white, cC.white, 1.2, 0))
  p.push(statCTxt(200, 18, 'TWO TAILS AT df 8: WHY 2.306, NOT 1.960', 12, cC.tealInk, 'middle', '700'))
  const x0 = 40, x1 = 360, y0 = 175
  const mx = (t: number): number => x0 + ((t + 5) / 10) * (x1 - x0)
  p.push(statCLine(x0, y0, x1, y0, cC.ink, 1.6))
  for (let t = -4; t <= 4; t += 2) {
    p.push(statCLine(mx(t), y0, mx(t), y0 + 5, cC.ink, 1.2))
    p.push(statCTxt(mx(t), y0 + 19, `${t}`, 10.5, cC.mid, 'middle'))
  }
  // t curve at df 8
  const tPts: [number, number][] = []
  for (let k = -16; k <= 16; k++) {
    const t = (k / 16) * 5
    tPts.push([mx(t) - mx(0), Math.pow(1 + (t * t) / 8, -4.5)])
  }
  p.push(statCBell(mx(0), y0, 110, tPts, cC.tealInk))
  // both tails beyond ±2.306
  p.push(`<rect x="${rC(mx(2.306))}" y="60" width="${rC(x1 - mx(2.306))}" height="${rC(y0 - 60)}" fill="${cC.red}" fill-opacity="0.22"/>`)
  p.push(`<rect x="${rC(x0)}" y="60" width="${rC(mx(-2.306) - x0)}" height="${rC(y0 - 60)}" fill="${cC.red}" fill-opacity="0.22"/>`)
  p.push(statCLine(mx(2.306), y0, mx(2.306), 66, cC.red, 1.8, '5 4'))
  p.push(statCLine(mx(-2.306), y0, mx(-2.306), 66, cC.red, 1.8, '5 4'))
  p.push(statCTxt(mx(2.306) - 6, 60, '+2.306', 11, cC.red, 'end', '700'))
  p.push(statCTxt(mx(-2.306) + 6, 60, '\u22122.306', 11, cC.red, 'start', '700'))
  p.push(statCTxt(200, 78, 'the two shaded tails together hold 5% — the batch register\u2019s t = 1.2286 never enters them', 11, cC.tealInk, 'middle'))
  p.push(statCTxt(200, 216, 'the batch verdict is honest: 1.2286 < 2.306 — a small sample cannot certify a small effect', 11.5, cC.tealInk, 'middle'))
  return statCSvg(400, 230, 'The two-tail solution figure: the t density at df 8 with both tails beyond plus-minus 2.306 shaded, holding 5% in total', p.join(''))
}

/* ================================================================== */
/* the Lesson export — 5.3 "Student's t"                               */
/* ================================================================== */
export const lessonStatC: Lesson = {
  id: 'stat-students-t',
  number: '5.3',
  title: "Student's t",
  prerequisites: ['stat-the-sample-mean-as-a-random-variable', 'stat-the-central-limit-engine-applied'],
  concepts: [
    "Student's t distribution",
    'degrees of freedom',
    't statistic',
    'heavy tails',
    'critical value',
    'two-tail probability',
    'Cauchy limit',
    'pseudonym Student',
  ],
  objectives: [
    'Explain why replacing a known sigma with an estimated s changes the game: the denominator itself wobbles, and the t family prices that extra randomness.',
    'Compute the t statistic t = (x-bar − mu0)/(s/sqrt(n)) with df = n − 1 and read a two-tail 0.05 critical from the computed table.',
    'Price the heavy tails: P(T > 2) at df 1, 3 and 10 against the normal 0.0228, and say what heavier tails do to every verdict.',
    'Tell the Gosset register honestly: Guinness quality control, very small samples, the 1908 Biometrika paper, the brewery-safe pseudonym.',
    'Judge the twin registers correctly: a big effect survives a tiny sample (t = 6.957 at df 3), a small effect is certified by nothing small (t = 1.2286 at df 8) — and significance is not importance.',
  ],
  blocks: [
    /* ============================ section 1 ========================= */
    { kind: 'heading', text: 'The Small-Sample Wall' },
    { kind: 'para', text: 'Lesson 5.2\u2019s engine has a quiet assumption hiding in its denominator: sigma, the population\u2019s standard deviation, is KNOWN. In a dice census or a bolt line under long stable production, that is fair — the population has been measured to death. But a new pigment batch, a revised process, a clinical pilot: the population\u2019s sigma has never been measured, and the only estimate on hand is the sample\u2019s own s. Swap the denominator and the engine\u2019s geometry changes, because s is itself a random quantity — one sample prices it one way, the next sample prices it another. The z recipe pretended the denominator was a constant; it never was.' },
    { kind: 'para', text: 'The CLT\u2019s honest caveat makes the wall visible: the theorem licenses the SHAPE of x-bar\u2019s distribution at large n, and at large n the wobble of s is small — s concentrates near sigma, and the denominator\u2019s randomness is a second-order affair. At n = 9 it is not second-order at all: dividing by a quantity that itself swings wildly fattens the tails of the resulting distribution far beyond the normal\u2019s. The small-sample wall is exactly this: the normal price understates surprise precisely when the sample is too small to pin sigma down. Pretending otherwise makes small samples look MORE certain than big ones — the backwards verdict no exam will forgive.' },
    { kind: 'para', text: 'The historical problem that cracked the wall was not academic. At the Guinness brewery in Dublin around the turn of the twentieth century, quality control ran on very small samples — a handful of barrels, a few lots of hops — because that is what the business could afford to test. Waiting for n = 100 was not caution; it was unsellable beer. The brewery\u2019s problem was the wall itself: with n as small as 4 to 8, what distribution DOES the quantity (x-bar \u2212 mu0)/(s/sqrt(n)) follow? Answering that question correctly, for workers who needed a usable table rather than an asymptotic promise, is the next section\u2019s story.' },

    /* ============================ section 2 ========================= */
    { kind: 'heading', text: 'Gosset, 1908' },
    { kind: 'para', text: 'William Sealy Gosset was Guinness\u2019s in-house chemist-brewer — Oxford science degrees hired into industrial quality control, a genuinely new species of job at the time. Working the small-sample register of barrel and hop-lot testing, he derived the distribution of the standardised mean with s in the denominator and wrote it up in 1908: \u2018The Probable Error of the Mean\u2019, in the journal Biometrika. What the paper priced was precisely the wall: the probable error — the honest spread — of a sample mean when the spread must be ESTIMATED from the same small sample that produced the mean.' },
    { kind: 'para', text: 'The paper carries a stranger\u2019s name on it: \u2018Student\u2019. Guinness\u2019s management worried that publishing even the mathematics of quality control would hand competitors the brewery\u2019s working methods — trade secrets lived in procedures, and a paper describing how small samples were handled was uncomfortably close to describing what the brewery did all day. The compromise was a pseudonym, and it stuck so thoroughly that the distribution itself is still called Student\u2019s t more than a century later: the statistician\u2019s name vanished into the brewery\u2019s need for quiet, and the small-sample world got its engine.' },
    { kind: 'para', text: 'The register is worth carrying for two reasons beyond the anecdote\u2019s charm. First, the t distribution\u2019s rise from brewery practice to every small-sample inference in science is a genuine arc: clinical trials, pilot studies, A/B tests, assay validations — anywhere n is small and sigma is estimated, Gosset\u2019s derivation is the operating engine, and NEET-PG and USMLE-style small clinical samples price it constantly. Second, the story is a lesson in what EXAM mathematics is for: the t table was computed so a working brewer could look up a verdict, and that table-first craft — a number, a df row, a comparison — is exactly what this lesson\u2019s exercises run. JEE Main\u2019s statistics unit stays descriptive and does not price the t table; A-Level and IB statistics do. Named honestly, both ways.' },
    { kind: 'callout', tone: 'definition', title: 'The historical register, pinned', text: 'William Sealy Gosset; the Guinness brewery, Dublin; quality control on very small samples (n as small as 4 to 8); \u2018The Probable Error of the Mean\u2019, Biometrika, 1908; published under the pseudonym \u2018Student\u2019 at the brewery\u2019s trade-secret insistence; the t distribution\u2019s subsequent rise to universal small-sample duty. Every element here is cited history told in this book\u2019s own words — his prose is quoted nowhere.' },

    /* ============================ section 3 ========================= */
    { kind: 'heading', text: 'The t Statistic and Its Degrees of Freedom' },
    { kind: 'para', text: 'The statistic keeps the z recipe\u2019s shape and swaps the known denominator for the estimated one: t = (x-bar \u2212 mu0)/(s/sqrt(n)), where mu0 is the target being tested against and s is the sample\u2019s own standard deviation — the n\u22121-divisor version ch.3 derived. The distribution of this quantity, when the population is normal (or nearly so), is Student\u2019s t with **degrees of freedom df = n \u2212 1**. The one constraint spent is precise: estimating mu from the sample consumes one piece of the sample\u2019s freedom — the deviations must sum to zero around x-bar, so only n \u2212 1 of them can move independently, and s inherits exactly that many degrees of freedom.' },
    { kind: 'para', text: 'Work the chapter\u2019s first register end to end. Nine pigment batch strengths are tested against the 10.0 target: the values are 10.2, 9.8, 10.5, 9.9, 10.1, 10.3, 9.7, 10.4, 10.1. The mean is x-bar = 10.1111 (4 dp); the sample variance is s² = 0.07361 (5 dp), so s = 0.2713 (4 dp); the standard error is s/sqrt(9) = 0.2713/3 = 0.0904. The statistic: t = (10.1111 \u2212 10)/0.0904 = 1.2286 (4 dp), on df = 8. The two-tail 0.05 critical at df 8 is 2.306. The comparison: 1.2286 < 2.306 — **not significant**. Nine batches showing a +0.1111 drift cannot certify the drift is real; the sample\u2019s own scatter (s = 0.2713, three times the signal) is too loud for the sample\u2019s size to quiet.' },
    { kind: 'para', text: 'Read the verdict honestly, because it is the lesson\u2019s most reusable sentence: **a small sample cannot certify a small effect**. The t engine did not say \u2018no drift\u2019 — it said \u2018this register cannot DEMONSTRATE drift\u2019. Those are different claims, and exams price the difference: a not-significant result with a small n is an insufficiency of evidence, never evidence of absence. The figure below prices the denominator\u2019s craft step by step, and the two-tail picture at df 8 shows where 1.2286 sits relative to the shaded 5% — comfortably inside, which is the whole verdict.' },
    { kind: 'figure', svg: statCSol1(), caption: 'The batch register\u2019s t, priced step by step: the signal 0.1111, the noise s = 0.2713, the estimated denominator 0.0904, and the statistic t = 1.2286 that the df 8 critical 2.306 overshadows.' },
    { kind: 'para', text: 'Where exactly does the z engine overstate its certainty here? In the denominator\u2019s relative wobble. The standard error 0.0904 was built from s = 0.2713, an estimate formed from eight free deviations; a second sample of nine batches would deliver a different s — this register\u2019s neighbours might price s anywhere near 0.20 to 0.35 — and the z engine treats the resulting 0.074 to 0.117 spread of denominators as if it were one fixed number. The t family\u2019s heavy tails are precisely that spread, folded honestly into the distribution\u2019s shape: the statistic\u2019s own uncertainty about its scale. At n = 49 the same wobble shrinks to a few percent and the two engines nearly agree; at n = 9 it is the dominant uncertainty, and pretending otherwise is how small samples purchase false confidence.' },

    /* ============================ section 4 ========================= */
    { kind: 'heading', text: 'The Heavy Tails, Priced' },
    { kind: 'para', text: 'What does admitting the wobble of s do to the distribution\u2019s shape? It fattens the tails, and the fattening is measurable to four decimals. Ask every engine the same question: what is P(engine variable > 2)? The normal answers 0.0228 (lesson 5.2\u2019s constant). Student\u2019s t answers 0.0697 at df 3 — about three times the normal price — 0.0367 at df 10, still 1.6 times, and 0.1476 at df 1, where the t family\u2019s first member (the **Cauchy** distribution) prices a tail more than six times the normal\u2019s. The figure below lines the four prices up: the fewer degrees of freedom, the heavier the tail, the larger the surprise mass at any threshold.' },
    { kind: 'figure', svg: statCFig2(), caption: 'The tail-price ladder at the threshold 2.0: 0.1476 for the Cauchy limit at df 1, 0.0697 at df 3, 0.0367 at df 10, 0.0228 for the normal — the same question priced by four engines.' },
    { kind: 'para', text: 'Heavier tails mean **more conservative verdicts**: the critical values grow, so a t statistic must clear a higher bar to be called significant. The two-tail 0.05 table — computed for this book by numerically integrating the t density, closed forms at df 1 and 2 and numerical elsewhere, cross-checked against scipy to 3 dp — reads: df 1: 12.706; df 2: 4.303; df 3: 3.182; df 4: 2.776; df 5: 2.571; df 6: 2.447; df 7: 2.365; df 8: 2.306; df 9: 2.262; df 10: 2.228. The collapse from 12.706 to 2.228 across ten rows is the family learning sigma from the data: every extra degree of freedom shrinks the bar, and the figure below draws the shrink against the normal\u2019s limit line.' },
    { kind: 'figure', svg: statCFig3(), caption: 'The critical-value shrink curve: the two-tail 0.05 criticals from 12.706 at df 1 to 2.228 at df 10, the 1.984 point at df 100, and the 1.960 z-limit the family approaches.' },
    { kind: 'para', text: 'The limit row completes the family\u2019s story: at df 100 the critical is 1.984, at df 1000 it would print 1.962, and the floor is the normal\u2019s 1.960 — **t collapses onto z as df grows**, because an s estimated from a hundred observations has almost no wobble left to price. This is the arithmetic behind the n >= 30 folklore: large samples do not change the recipe, they drive the t family onto the normal row. The craft is to know which row you are on: small df earns heavy tails and tall bars; large df earns the z engine back. The df 1 row\u2019s enormity — 12.706, a bar no ordinary experiment clears — is the Cauchy limit\u2019s shock value, priced honestly in the exercises.' },
    { kind: 'table', caption: 'The two-tail 0.05 criticals, computed by integration and cross-checked against scipy to 3 dp: the family\u2019s whole ladder from the Cauchy shock row to the normal floor.', head: ['df', 'critical', 'df', 'critical'], rows: [
      ['1', '12.706', '6', '2.447'],
      ['2', '4.303', '7', '2.365'],
      ['3', '3.182', '8', '2.306'],
      ['4', '2.776', '9', '2.262'],
      ['5', '2.571', '10', '2.228'],
      ['100', '1.984', 'limit', '1.960'],
    ] },
    { kind: 'para', text: 'One member of the family deserves a warning label, because it breaks a rule the rest of the book obeys. The Cauchy limit at df 1 has NO finite variance — its tails decay so slowly that the integral defining sigma² diverges — which means lesson 5.2\u2019s first gate (finite sigma) is not merely unmet at df 1 but unmeetable: no sample size, however large, drags a Cauchy\u2019s mean onto the CLT\u2019s normal rails. The t family walks right up to that edge and stops: the family\u2019s second moment E[T²] = df/(df \u2212 2) still divides by zero at df 2, and only from df 3 upward are the moments the practitioner prices actually finite. The lesson is not that heavy tails are strange; it is that the family\u2019s own boundary rows price what happens when the averaging engine\u2019s hypothesis is starved.' },
    { kind: 'figure', svg: statCFig1(), caption: 'The heavy-tailed contest at df 3: the t density rides lower at the centre and higher in the tails than the normal, and its 0.05 critical sits at 3.182 where the normal\u2019s sits at 1.960.' },

    /* ============================ section 5 ========================= */
    { kind: 'heading', text: 'The Brewing Register: a Big Effect in a Tiny Sample' },
    { kind: 'para', text: 'The second register is Gosset\u2019s own world in miniature. Four brewing lots are tested against the 12.0 target: the values are 12.9, 13.5, 12.8, 13.2. The mean is 13.1; the deviations from it are 0.2, 0.4, \u22120.3, 0.1, whose squares sum to 0.3, and s² = 0.3/3 = **0.1 exactly** — so s = 0.3162 (4 dp). The standard error is s/sqrt(4) = 0.3162/2 = 0.1581, and the statistic is t = (13.1 \u2212 12)/0.1581 = 6.957 (3 dp), on df = 3. The two-tail 0.05 critical at df 3 is 3.182. The comparison: 6.957 > 3.182 — **significant**. A sample of FOUR certifies a full-unit effect, because the effect is enormous relative to the scatter: the signal 1.1 is eleven times the standard error.' },
    { kind: 'para', text: 'Set the twin registers side by side and the family\u2019s economics appear. The batch register: n = 9, signal 0.1111, noise s = 0.2713 — t = 1.2286, below its 2.306 line, not significant. The brewing register: n = 4, signal 1.1, noise s = 0.3162 — t = 6.957, above its 3.182 line, significant. The SMALLER sample won, because significance prices the ratio of signal to noise scaled by sample size, not the sample size alone. **Sample size caps certification, not discovery**: four loud lots demonstrate what nine quiet batches cannot. The figure below draws the two verdicts against their critical lines, and the exercises ask you to design the register where even df 3 cannot certify — the mirror image that completes the craft.' },
    { kind: 'figure', svg: statCFig4(), caption: 'The twin registers: the batch register\u2019s t = 1.2286 sits below its df 8 critical 2.306; the brewing register\u2019s t = 6.957 clears its df 3 critical 3.182 — the smaller sample certifies the bigger effect.' },
    { kind: 'para', text: 'The natural next question is the design one: how many batches WOULD certify the batch register\u2019s quiet drift? The arithmetic is a fixed-point, because the critical falls as n rises. With the same scatter s = 0.2713 and signal 0.1111, certification needs t = 0.1111/(0.2713/sqrt(n)) to clear the df n \u2212 1 critical; at n = 25 the statistic reaches 2.0475 and just misses the df 24 bar of 2.064, while at n = 26 it reaches 2.0881 and clears the df 25 bar of 2.060. **Twenty-six batches, not twenty-five** — the fixed-point arithmetic the process engineer actually runs. The same ladder, read backwards, is ch.6\u2019s sample-size determination: the margin\u2013confidence\u2013size tradeoff priced exactly, with the t family\u2019s own criticals.' },
    { kind: 'para', text: 'One caution closes the section, and it is the sentence ch.7 will spend a whole chapter earning: **significance is not importance**. The brewing register\u2019s t = 6.957 licenses \u2018the lots\u2019 mean differs from 12.0\u2019 — it does not license \u2018the difference matters\u2019; that judgment needs the effect\u2019s size against the process\u2019s tolerance, the cost of the drift, and the register\u2019s context, none of which live in the t statistic. Conversely the batch register\u2019s not-significant verdict does not certify the process is on target — it confesses the sample cannot tell. The t engine prices evidence, and evidence is not the same currency as consequence. What ch.6 will do is put INTERVALS on the unknowns this lesson standardised; what ch.7 will do is make the accept/reject decision craft explicit, with the honest-limits census this chapter keeps promising.' },

    /* ============================ section 6 ========================= */
    { kind: 'heading', text: 'Closing Calibration: When t Is the Engine' },
    { kind: 'para', text: 'The t engine\u2019s working conditions, stated for the bench: the sample is small; the population\u2019s sigma is unknown and estimated by s; the population is roughly symmetric (a normal population is the textbook case; moderate skew is tolerated in practice by the CLT\u2019s averaging); and the question is about the MEAN against a target. Under those conditions t = (x-bar \u2212 mu0)/(s/sqrt(n)) on df = n \u2212 1 is the honest statistic, and the two-tail table\u2019s row at your df is the honest bar. Outside them the engine\u2019s price degrades: for very skewed small samples no table row is honest, and the register needs either more data or a different statistic — a boundary the next chapter\u2019s confidence intervals will mark again.' },
    { kind: 'para', text: 'What the chapter spends next: 5.4 introduces the chi-square and F families — the tables the testing chapters will spend — and ch.6 runs the t engine backwards to build confidence intervals (the same df = n \u2212 1 arithmetic, priced as a margin instead of a verdict). The Gosset register\u2019s last word belongs here: the t distribution was not invented to make exams harder. It was computed because beer had to ship, because four barrels were what the plant could spare, and because pretending a denominator is known when it is not ships bad beer and worse science. The table\u2019s every row is a price on honesty.' },
    { kind: 'para', text: 'One family member is named forward so the exercises\u2019 vocabulary is complete: the TWO-SAMPLE t, which ch.7 spends when two registers must be compared against each other rather than one register against a target. Its craft is the same lesson at a new address — each sample\u2019s estimated denominator contributes its own wobble, the degrees of freedom pool accordingly, and the family\u2019s heavy tails keep charging for every degree of freedom the pooling cannot borrow. Nothing in this lesson\u2019s arithmetic changes; only the numerator\u2019s question moves from \u2018differs from a target\u2019 to \u2018do two targets differ from each other\u2019, and the table rows this chapter computed serve both.' },
    { kind: 'terms', title: 'Terms this lesson pinned', items: [
      { term: "Student's t distribution", def: 'the distribution of (x-bar \u2212 mu0)/(s/sqrt(n)) when sigma is estimated from the sample; derived by Gosset at Guinness, published 1908 under the pseudonym Student.' },
      { term: 'degrees of freedom', def: 'df = n \u2212 1 for the single-sample t: one constraint spent estimating mu, leaving n \u2212 1 free deviations for s.' },
      { term: 't statistic', def: 't = (x-bar \u2212 mu0)/(s/sqrt(n)) — the z recipe\u2019s shape with the estimated denominator the family prices.' },
      { term: 'heavy tails', def: 'the fattened tails of the t family versus the normal; fewer df, heavier tails — more surprise mass at every threshold.' },
      { term: 'critical value', def: 'the bar a statistic must clear for a stated tail budget; the two-tail 0.05 row runs 12.706 at df 1 down to 2.228 at df 10.' },
      { term: 'two-tail probability', def: 'the price of deviations in EITHER direction; 5% total means 2.5% per tail at the printed critical.' },
      { term: 'Cauchy limit', def: 'the t family\u2019s df 1 member, with density 1/(pi(1 + t²)) and tail 0.1476 at the threshold 2.0 — the family\u2019s heaviest tail.' },
      { term: "pseudonym 'Student'", def: 'the brewery-safe pen name on the 1908 Biometrika paper; the name the distribution still carries.' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'Where the exams price this lesson', text: 'NEET-PG and USMLE-style small clinical samples price the t engine constantly (a mean against a target, df = n \u2212 1, a table read). A-Level and IB statistics require reading t tables and two-tail criticals; the Gosset register is a favourite context question. JEE Main\u2019s statistics unit stays descriptive and does not price the t table — named honestly. The twin-register contrast (a big effect certified at df 3, a small one not certified at df 8) is the discriminating question every such paper sets.' },

    /* ============================ exercises ========================= */
    { kind: 'exercises', title: 'Exercises 5.3', sets: [
      { level: 'L1', questions: [
        { q: 'Say in one sentence why the t distribution exists at all — what the z engine cannot price.',
          solution: [
            'Sol. The z engine\u2019s denominator sigma is treated as known; when sigma must be ESTIMATED by the sample\u2019s own s, the denominator itself wobbles, and the z price understates surprise.',
            'Now, the t distribution is the honest price of that wobble: the same standardised mean, with the extra randomness of s folded into heavier tails and larger criticals.',
            'So, the t exists to price the small-sample regime where the estimate\u2019s uncertainty is first-order — at large n the wobble vanishes and t collapses onto z.',
            'Hence the one sentence: t is the z engine\u2019s honesty surcharge for estimating sigma, priced by degrees of freedom.',
          ],
          answer: 't prices the wobble of the estimated denominator s that the z engine pretends is a known constant.' },
        { q: 'What exactly does the single degree of freedom get spent on when a sample of size n is reduced to df = n − 1?',
          solution: [
            'Sol. The constraint is the mean: the n deviations x_i − x-bar must sum to exactly zero by construction of x-bar.',
            'Now, that identity means any n \u2212 1 of the deviations determine the last one — only n \u2212 1 of them can vary freely.',
            'So, s, which is built entirely from those deviations, carries exactly n \u2212 1 degrees of freedom — one piece of the sample\u2019s freedom was spent buying the estimate of mu.',
            'Hence df = n \u2212 1 is not a ritual subtraction: it is the bookkeeping of the constraint the estimation imposes.',
          ],
          answer: 'The deviations must sum to zero around x-bar, so only n − 1 vary freely — the one spent constraint buys the estimate of mu.' },
      ] },
      { level: 'L2', questions: [
        { q: 'For the batch register (s² = 0.07361, n = 9), compute s, the standard error, and the t statistic against the 10.0 target with x-bar = 10.1111.',
          solution: [
            'Sol. The spread: s = sqrt(0.07361) = 0.2713 (4 dp).',
            'Now, the denominator: s/sqrt(n) = 0.2713/3 = 0.0904 — the estimated standard error replacing sigma/sqrt(n).',
            'So, the statistic: t = (10.1111 \u2212 10)/0.0904 = 0.1111/0.0904 = 1.2286 (4 dp).',
            'Hence t = 1.2286 on df = 8 — the number the df 8 critical will judge in the next part.',
          ],
          figures: [{ svg: statCSol1(), caption: 'The batch register\u2019s arithmetic priced step by step: s 0.2713 from s² 0.07361, the denominator 0.0904, and the statistic t = 1.2286.' }],
          answer: 's = 0.2713; standard error 0.0904; t = 1.2286 on df 8.' },
        { q: 'State the batch register\u2019s verdict against the df 8 two-tail 0.05 critical, and read the verdict honestly — what it does and does not claim.',
          solution: [
            'Sol. The comparison: t = 1.2286 vs critical 2.306 — the statistic sits inside the non-shaded middle, 1.2286 < 2.306.',
            'Now, the verdict: NOT significant at the two-tail 0.05 level.',
            'So, what it does claim: this register — nine batches, scatter s = 0.2713 — cannot DEMONSTRATE the +0.1111 drift.',
            'Check, what it does NOT claim: that there is no drift, or that the process is on target — absence of evidence is not evidence of absence at n = 9.',
            'Hence the honest sentence: a small sample cannot certify a small effect.',
          ],
          answer: '1.2286 < 2.306: not significant — the register cannot demonstrate the drift; it does not certify the process is on target.' },
        { q: 'Verify from the four deviations that the brewing register\u2019s sample variance is s² = 0.1 exactly (values 12.9, 13.5, 12.8, 13.2 against their mean 13.1).',
          solution: [
            'Sol. The deviations from 13.1: 12.9 \u2212 13.1 = \u22120.2; 13.5 \u2212 13.1 = 0.4; 12.8 \u2212 13.1 = \u22120.3; 13.2 \u2212 13.1 = 0.1.',
            'Now, the squares: 0.04, 0.16, 0.09, 0.01 — summing to 0.30.',
            'So, the n \u2212 1 divisor: s² = 0.30/3 = 0.1 exactly, and s = sqrt(0.1) = 0.3162 (4 dp).',
            'Hence the register\u2019s scatter is pinned: a standard deviation of 0.3162 around 13.1, one third the size of the signal 1.1 it must be judged against.',
          ],
          answer: 'Deviations ±0.2, 0.4, ±0.3, 0.1 square-sum to 0.30; s² = 0.30/3 = 0.1 exactly; s = 0.3162.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Read the two-tail 0.05 criticals at df 3 and df 8 from the computed table, and use them to re-state both registers\u2019 bars.',
          solution: [
            'Sol. The table rows: df 3 prints 3.182; df 8 prints 2.306.',
            'Now, the bars: the brewing register (df 3) must clear 3.182; the batch register (df 8) must clear 2.306.',
            'So, the SMALLER sample faces the TALLER bar — 3.182 vs 2.306 — because fewer degrees of freedom mean a less certain s and heavier tails to price.',
            'Hence the bars encode the estimation\u2019s cost: every df lost raises the critical the family demands.',
          ],
          figures: [{ svg: statCSol2(), caption: 'The degrees-of-freedom ladder: n = 4 earns df 3 and the 3.182 bar; n = 9 earns df 8 and the 2.306 bar; n = 10 earns df 9 and the 2.262 bar.' }],
          answer: 'df 3: 3.182; df 8: 2.306 — the smaller sample\u2019s bar is taller because its s is less certain.' },
        { q: 'Explain why the df 1 critical (12.706) is enormous, in terms of what one degree of freedom can and cannot know about sigma.',
          solution: [
            'Sol. At df 1 the estimate of sigma rests on a single free deviation — the least informed estimate of spread a sample can produce.',
            'Now, an s built from one deviation can be almost anything: tiny samples of a wide population will routinely understate the spread, and the t family must price that overshoot risk.',
            'So, the 0.05 tail budget is pushed absurdly far out — 12.706 — because the family refuses to let a one-deviation estimate buy a normal-like verdict.',
            'Hence the row\u2019s size is not a curiosity: it is the price of knowing almost nothing about sigma with confidence.',
          ],
          answer: 'One free deviation cannot pin sigma; the 12.706 bar is the family refusing to let that estimate claim normal-like certainty.' },
        { q: 'The df 100 critical is 1.984. State where the family is heading and what that limit means for the n >= 30 folklore.',
          solution: [
            'Sol. The heading: the normal\u2019s 1.960 — the df 100 row sits at 1.984, a df 1000 row would print 1.962, and the floor is 1.960.',
            'Now, the meaning: t collapses onto z as df grows, because an s estimated from many degrees of freedom has almost no wobble left to price.',
            'So, the folklore\u2019s arithmetic: large n does not change the recipe — it drives the t table onto the normal row the z engine already owns.',
            'Hence \u2018use z at large n\u2019 is not a different law; it is the t table\u2019s last row read aloud.',
          ],
          answer: 'The family collapses onto z: df 100 gives 1.984, the limit is 1.960 — the folklore is the t table\u2019s limit row, not a separate rule.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Compare P(T > 2) at df 3 with the normal P(Z > 2), then with the Cauchy df 1 price; state each ratio to one decimal.',
          solution: [
            'Sol. The three prices: 0.0697 at df 3, 0.0228 for the normal, 0.1476 at df 1.',
            'Now, the ratios: 0.0697/0.0228 = 3.1 — about 3x; 0.1476/0.0228 = 6.5 — about 6.4x.',
            'So, the same threshold 2.0 buys three different surprise masses: the heavier the tail, the likelier the exceedance.',
            'Hence ignoring the family and reading z at small df understates the tail by a factor of 3 to 6 — the direction of the error is always over-confidence.',
          ],
          figures: [{ svg: statCFig2(), caption: 'The four prices of P(engine > 2): 0.1476 (Cauchy), 0.0697 (df 3), 0.0367 (df 10), 0.0228 (normal) — the lesson\u2019s tail-price ladder.' }],
          answer: 'df 3: 0.0697 (~3x normal 0.0228); df 1: 0.1476 (~6.4x) — z at small df always overstates certainty.' },
        { q: 'Why do heavier tails make tests more conservative? Answer with the critical-value table\u2019s movement, not with adjectives.',
          solution: [
            'Sol. A conservative test calls significant LESS often: its bar is higher, its rejection region smaller.',
            'Now, the table\u2019s movement: as df falls the two-tail 0.05 critical rises — 2.228 at df 10, 2.776 at df 4, 3.182 at df 3, 12.706 at df 1 — each step is the family charging for a noisier s.',
            'So, a statistic that would clear the normal\u2019s 1.960 may fail the df 3 bar of 3.182: the same data earns a more cautious verdict.',
            'Hence heavier tails are not decoration — they are the mechanism by which the family withholds significance until the evidence survives the estimation\u2019s cost.',
          ],
          answer: 'Heavier tails raise the criticals (2.228 at df 10 up to 12.706 at df 1), shrinking rejection regions — conservatism by arithmetic, not adjectives.' },
        { q: 'A pilot study of n = 5 measures a mean of 2.4 units above target with s = 3.0. Compute t, name the df, and say what the df 4 critical 2.776 decides.',
          solution: [
            'Sol. The denominator: s/sqrt(n) = 3.0/sqrt(5) = 3.0/2.2361 = 1.3416.',
            'Now, the statistic: t = 2.4/1.3416 = 1.7890 (4 dp), on df = n \u2212 1 = 4.',
            'So, the comparison: 1.7890 < 2.776 — not significant at the two-tail 0.05 level.',
            'Hence the pilot\u2019s honest verdict: a 2.4-unit signal against s = 3.0 noise at n = 5 cannot certify itself — the register needs more data or a louder effect, exactly the batch register\u2019s lesson at a new address.',
          ],
          answer: 't = 1.7890 on df 4; 1.7890 < 2.776 — not significant; the pilot cannot certify a 2.4-unit signal against s = 3.0.' },
      ] },
      { level: 'L5', questions: [
        { q: 'State the brewing register\u2019s full verdict (t = 6.957, df 3, critical 3.182) — what it licenses, and what it explicitly does NOT.',
          solution: [
            'Sol. The comparison: 6.957 > 3.182 — the statistic clears the df 3 bar; the verdict is significant at two-tail 0.05.',
            'Now, what it licenses: the four lots\u2019 mean genuinely differs from the 12.0 target — a full-unit effect surviving a tiny sample, because signal 1.1 towers over noise s = 0.3162.',
            'So, what it does NOT license: that the difference is IMPORTANT (that needs the process\u2019s tolerance and the drift\u2019s cost, not the t statistic), and it does not license any claim about future lots beyond the evidence\u2019s strength.',
            'Hence the twin sentence with 5.2\u2019s register: significance prices evidence, not consequence — significance is not importance.',
          ],
          answer: '6.957 > 3.182: significant — the effect is real; the verdict prices evidence, not importance or consequence.' },
        { q: 'Design a register where n = 4 CANNOT certify: pick a target-crossing whose signal-to-noise ratio fails at df 3, and show the arithmetic that convicts it.',
          solution: [
            'Sol. Mirror the brewing register\u2019s shape: n = 4 lots against a target, mean x-bar = 12.4 (signal 0.4 above 12.0), with the same scatter s = 0.3162.',
            'Now, the arithmetic: standard error 0.3162/2 = 0.1581; t = 0.4/0.1581 = 2.5302 (4 dp).',
            'So, the comparison at df 3: 2.5302 < 3.182 — NOT significant, even though the signal (0.4) exceeds the scatter\u2019s size.',
            'Check, the mirror\u2019s lesson: the brewing register certified because its signal was 1.1 (t = 6.957); a 0.4 signal at identical noise earns only 2.5302, and the df 3 bar refuses it.',
            'Hence the design principle: at tiny n only LOUD signals certify — quiet drift needs degrees of freedom, not courage.',
          ],
          answer: 'Signal 0.4 with s = 0.3162 at n = 4 gives t = 2.5302 < 3.182 — not significant; tiny samples certify only loud signals.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove the Cauchy limit: the t density at df 1 is proportional to 1/(1 + t²); integrate to price P(T > 2) and verify the pinned 0.1476.',
          solution: [
            'Sol. The df 1 density: the t family\u2019s general shape (1 + t²/df)^{−(df+1)/2} specialises at df 1 to (1 + t²)^{−1} — the Cauchy density, up to the constant pi.',
            'Now, the tail integral: P(T > 2) = (1/pi) ∫ from 2 to infinity of dt/(1 + t²) = (1/pi) × [arctan t] from 2 to infinity = (1/pi)(pi/2 − arctan 2).',
            'So, the price: 0.5 − arctan(2)/pi = 0.5 − 1.10715/3.14159 = 0.5 − 0.35242 = 0.1476 (4 dp) — the pinned register, by hand.',
            'Hence the df 1 row\u2019s shock value is provable in one line of calculus: no table lookup was needed, only the family\u2019s shape and the arctan integral.',
          ],
          answer: 'P(T > 2) = 0.5 − arctan(2)/pi = 0.1476 — the Cauchy tail, derived from the df 1 density 1/(pi(1 + t²)).' },
        { q: 'Essay: why did a BREWERY produce the right mathematics for the small-sample problem? Argue from the register, not from folklore.',
          solution: [
            'Sol. The register first: Guinness\u2019s quality control ran on samples of 4 to 8 barrels and hop lots, because the business could not afford larger tests — the small sample was the POINT of the work, not an approximation to be tolerated.',
            'Now, the mathematics followed the need: the quantity that mattered (the mean against a target, with s in the denominator) had a distribution that only a small-sample theory could price, and Gosset computed it — the probable error of the mean when sigma is estimated.',
            'So, the brewery context supplied what a lecture hall could not: an industrial regime where n = 4 was routine, a tolerance for tables over proofs, and a management that (via the pseudonym) let the mathematics ship without the trade secrets.',
            'Check, the counterfactual: an asymptotic theory of large samples was already at hand in the universities; what was missing was the small-n row, and only a small-n industry needed it enough to compute it.',
            'Hence the essay\u2019s claim: the t distribution is industrial mathematics — the right answer produced by the right constraint — and every small-sample science since has been drinking from that barrel.',
          ],
          answer: 'The brewery needed small-n verdicts daily, so pricing the estimated denominator was the business problem itself — the t table is industrial mathematics, not academic decoration.' },
      ] },
    ] },

    /* ============================ quiz ============================== */
    { kind: 'quiz', title: "Check yourself — Student's t", items: [
      { q: 'The denominator of the t statistic differs from the z recipe\u2019s denominator because…',
        options: [
          'the sample mean x-bar is replaced by the sample median',
          'the degrees of freedom shrink the numerator',
          'the population mean mu0 is unknown and estimated from the sample',
          'the t statistic uses variance where z used standard deviation',
          'sigma is unknown and replaced by the sample\u2019s own estimate s, which itself wobbles',
        ],
        answer: 4,
        explain: 'Option 5 is the swap the whole lesson priced: s/sqrt(n) replaces sigma/sqrt(n), and s\u2019s own randomness is what the heavy tails pay for. Option 1 invents a median swap that no t recipe makes; option 2 misidentifies where the freedom goes — df prices the denominator, it does not shrink the numerator; option 3 misidentifies the unknown, since mu0 is the stated TARGET the numerator is built against; option 4 confuses variance with standard deviation, which the statistic never does.' },
      { q: 'A single-sample register with n = 10 carries how many degrees of freedom, and why?',
        options: [
          'df = 9 — one constraint is spent estimating the mean x-bar',
          'df = 10 — every observation contributes freely',
          'df = 8 — two constraints, for the mean and the variance',
          'df = 11 — the estimate adds one back',
          'df depends on the population\u2019s skew, not on n',
        ],
        answer: 0,
        explain: 'Option 1 is the bookkeeping: the n deviations must sum to zero around x-bar, so n \u2212 1 = 9 vary freely. Option 2 ignores the constraint the estimation imposes; option 3 double-counts — the variance is COMPUTED from the same n \u2212 1 free deviations, it spends no second constraint; option 4 runs the ledger backwards; option 5 confuses the distribution\u2019s df (a property of the statistic) with the population\u2019s shape.' },
      { q: 'Other things equal, what do heavier tails do to a test\u2019s two-tail 0.05 critical value?',
        options: [
          'they leave it unchanged — tails only affect probabilities beyond 3',
          'they lower it — heavier tails make significance easier to reach',
          'they make it depend on the sample\u2019s skew rather than df',
          'they remove the critical value entirely, leaving a p-value craft',
          'they raise it — the bar grows from 1.960 toward 3.182 at df 3 and 12.706 at df 1',
        ],
        answer: 4,
        explain: 'Option 5 is the table\u2019s movement: heavier tails push the 5% budget outward, so the bar rises as df falls — 2.228 at df 10, 2.776 at df 4, 3.182 at df 3, 12.706 at df 1. Option 1 underestimates the tails\u2019 reach; option 2 reverses the arithmetic — heavier tails make significance HARDER to reach at small df; option 3 confuses the df parameter with the population\u2019s shape; option 4 abolishes the machinery the lesson\u2019s registers actually used.' },
      { q: 'As degrees of freedom grow without bound, the t family…',
        options: [
          'diverges — the criticals grow without limit',
          'becomes the Cauchy distribution',
          'approaches a uniform distribution on the target\u2019s range',
          'collapses onto the standard normal, whose two-tail 0.05 critical is 1.960',
          'stays at 2.306 forever',
        ],
        answer: 3,
        explain: 'Option 4 is the limit row: df 100 prints 1.984, df 1000 would print 1.962, and the floor is the normal\u2019s 1.960 — an s estimated from many degrees of freedom has no wobble left to price. Option 1 reverses the family\u2019s movement (the criticals SHRINK with df); option 2 is the family\u2019s df 1 member, its starting point not its limit; option 3 invents a limit no distribution law supplies; option 5 freezes the family at its df 8 row.' },
      { q: 'The batch register (n = 9, t = 1.2286, critical 2.306) versus the brewing register (n = 4, t = 6.957, critical 3.182): the honest paired reading is…',
        options: [
          'the batch register is significant because n = 9 exceeds n = 4',
          'neither register can ever be judged at such small samples',
          'the brewing register\u2019s verdict is invalid because Gosset\u2019s table starts at df 5',
          'both registers say exactly the same thing about their populations',
          'the brewing register certifies a big effect at df 3 while the batch register cannot certify a small one at df 8 — sample size caps certification, not discovery',
        ],
        answer: 4,
        explain: 'Option 5 is the twin registers\u2019 whole lesson: significance prices the signal-to-noise ratio scaled by df, not n alone — four loud lots certify what nine quiet batches cannot, and 6.957 > 3.182 while 1.2286 < 2.306. Option 1 worships sample size over signal size; option 2 denies the family\u2019s entire purpose; option 3 is historically false — the 1908 table priced the smallest registers first, and this book\u2019s computed table prints df 1 through 10; option 4 erases the signal-to-noise difference that produced opposite verdicts.' },
    ] },
  ],
}

