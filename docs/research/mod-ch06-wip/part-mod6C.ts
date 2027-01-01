import type { Lesson } from '../../../src/data/library/types'

/**
 * SEAT C — lesson 6.3 "Radioactivity's Law" (id mod-radioactivity-law, export
 * lessonMod6C). EXAM-GAP LANE RUN 66 whole-chapter swarm, modern-physics
 * ch.6 'The Nucleus at First Pass', part file for the orchestrator to
 * assemble into ch-06.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch06-wip/
 * GROUND.md (the census of pin_check_mod6.py, 188/188 GREEN pre-prose) and
 * recomputed by docs/research/mod-ch06-wip/v-mod6C.ts (64/64 GREEN) — the
 * engine wins over prose. The SEAT C register: the decay law N = N0 exp(−λt)
 * with λ = ln2/T½ (ln2 = 0.69314718056) and the Julian year 3.1557600e7 s;
 * the mean life τ = 1/λ = T½/ln2 = 1.4427·T½ (engine 1.4426950408889634) and
 * N/N0 at one mean life = e⁻¹ = 0.36787944 (36.79 percent); the ladder
 * 1→0.5, 2→0.25 (75 percent decayed), 3→0.125 (87.5), 4→0.0625 (93.75),
 * 10→9.77e-4 (99.90 percent decayed); the curie register — Ra-226 T½ = 1600 y
 * → λ = 1.37278e-11 s⁻¹ (engine 1.3727817954e-11), τ = 2308.19 y (engine
 * 2308.312, the register rounding), 1 g = 2.664432e21 atoms (engine fresh
 * division 2.6644e21) → A = 3.65658e10 Bq (engine fresh product 3.66e10 to
 * three figures) vs the 1910 Ci = 3.7e10 Bq, the −1.1749 percent gap NAMED
 * (fresh division −1.15 percent; the register print carries the old mass
 * estimates' rounding); the dating register — C-14 T½ = 5730 y → λ =
 * 3.83330e-12 s⁻¹ (engine 3.8332476e-12), τ = 8266.79 y (engine 8266.64),
 * 1 g pure C-14 = 4.30053e22 atoms → 1.64939e11 Bq/g (engine fresh 1.6485e11)
 * vs the safety register 1.65e11 (the print sits 0.037 percent under it);
 * living carbon: the 1.2e-12 isotope ratio → 6.022e10 C-14 atoms per g →
 * A0 = 0.23078 Bq/g (engine fresh division 0.2306379) vs the 1950 standard
 * 0.226 Bq/g (the −2.077 percent gap NAMED; fresh −2.01 percent); ages
 * 5730 / 11460 / 5752.9 y (the 0.115 Bq/g shard: ratio 2.0055, ln 0.6959) /
 * 22920 y; ten half-lives = 57300 y; the medical register — I-131 T½ =
 * 8.0252 d → λ = 9.99668e-7 s⁻¹, τ = 11.5786 d (engine 11.578), 24 d →
 * 0.12582 (12.58 percent), 48 d → 0.01583 (1.58 percent); Co-60 5.2714 y →
 * λ = 4.16673e-9 s⁻¹; Rn-222 3.8235 d; the geology register — U-238 4.468e9 y
 * → λ = 4.91589e-18 s⁻¹, U-235 7.04e8 y → λ = 3.11996e-17 s⁻¹, the ratio
 * 6.3432 (engine fresh division 6.3466; the register rounding named once);
 * the 6.1 hook — the A = 40 isobar gap K−Ar = 0.0016150435 u.
 * Constants: YR = 365.25·24·3600 = 3.1557600e7 s, ln2 = 0.69314718056,
 * u = 1.66053906660e-27 kg, NA = 6.02214076e23 /mol.
 *
 * Quiz key [3,0,4,4,2] (probed FREE against the live shipped library).
 * Prerequisites: mod-mass-defect, mod-nuclear-arithmetic (both WRITTEN).
 * Sources: codata-2018, ame2020-atomic-masses, openstax-up3-matter-waves,
 * jee-main-2026-syllabus.
 * STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise below is OUR
 * OWN engine-checked arithmetic on OUR OWN values; the OpenStax ground and
 * the history registers are absorbed and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat C palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the COMMON_SPEC vivid table)          */
/* ------------------------------------------------------------------ */
const m6Cpal = {
  ink: '#1c1917', // primary text — warm ink
  mid: '#65a30d', // bright lime — formulas, values, second-level labels
  green: '#16a34a', // structure strokes — boxes, axes, node circles
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  teal: '#0d9488', // vivid teal — captions, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — key values, arrows, highlighted bars
  red: '#dc2626', // refusal / warning / the gone atoms
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const m6Cfont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m6Cr = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* m6C SVG helpers (plain text only — no $, no TeX, minus is U+2212)   */
/* ------------------------------------------------------------------ */
const m6Csvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m6Ctxt = (
  x: number, y: number, s: string,
  size = 12.5, color = m6Cpal.ink, anchor = 'middle', weight = '600', halo = true,
): string =>
  halo
    ? `<text stroke="${m6Cpal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m6Cr(x)}" y="${m6Cr(y)}" font-family="${m6Cfont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
    : `<text x="${m6Cr(x)}" y="${m6Cr(y)}" font-family="${m6Cfont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m6Cline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m6Cpal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m6Cr(x1)}" y1="${m6Cr(y1)}" x2="${m6Cr(x2)}" y2="${m6Cr(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m6Cdot = (x: number, y: number, color = m6Cpal.ink, r = 3.5): string =>
  `<circle cx="${m6Cr(x)}" cy="${m6Cr(y)}" r="${r}" fill="${color}"/>`

const m6Ccircle = (
  cx: number, cy: number, r: number, stroke: string, sw = 2, fill = 'none', dash = '',
): string =>
  `<circle cx="${m6Cr(cx)}" cy="${m6Cr(cy)}" r="${m6Cr(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m6Crect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rx = 0): string =>
  `<rect x="${m6Cr(x)}" y="${m6Cr(y)}" width="${m6Cr(w)}" height="${m6Cr(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${rx ? ` rx="${rx}"` : ''}/>`

const m6Cpoly = (pts: string[], color: string, w = 2.2, dash = ''): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m6Carrow = (x1: number, y1: number, x2: number, y2: number, color = m6Cpal.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return m6Cline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m6Cr(x2)},${m6Cr(y2)} ${m6Cr(bx + px * 4.5)},${m6Cr(by + py * 4.5)} ${m6Cr(bx - px * 4.5)},${m6Cr(by - py * 4.5)}" fill="${color}"/>`
}

/* a kernel dot: whole = warm panel circle, popped = orange burst */
const m6Ckernel = (x: number, y: number, popped: boolean): string => {
  if (!popped) return m6Ccircle(x, y, 9, m6Cpal.ink, 1.6, m6Cpal.panel2)
  return m6Ccircle(x, y, 9, m6Cpal.orange, 1.6, m6Cpal.orange) +
    m6Cline(x - 13, y, x - 17, y, m6Cpal.orange, 1.4) +
    m6Cline(x + 13, y, x + 17, y, m6Cpal.orange, 1.4) +
    m6Cline(x, y - 13, x, y - 17, m6Cpal.orange, 1.4) +
    m6Cline(x, y + 13, x, y + 17, m6Cpal.orange, 1.4)
}

/* ------------------------------------------------------------------ */
/* m6C body figures (all four referenced by the prose)                 */
/* ------------------------------------------------------------------ */

/* body figure 1 — the popcorn lottery: same odds, fresh victims each tick */
const m6CFigPopcorn = (): string => {
  const p: string[] = []
  p.push(m6Ctxt(430, 28, 'THE POPCORN LOTTERY: SAME ODDS, FRESH WINNERS EACH TICK', 13, m6Cpal.tealInk, 'middle', '700'))
  // LEFT panel: tick 1
  p.push(m6Ctxt(235, 62, 'TICK 1', 12.5, m6Cpal.greenInk, 'middle', '700'))
  p.push(m6Crect(60, 76, 350, 240, m6Cpal.paper, m6Cpal.grid, 1.4, 8))
  const pop1 = [2, 5, 9]
  for (let i = 0; i < 12; i++) {
    const kx = 105 + (i % 4) * 80
    const ky = 115 + Math.floor(i / 4) * 62
    p.push(m6Ckernel(kx, ky, pop1.includes(i)))
  }
  p.push(m6Ctxt(235, 296, '3 of 12 popped: 9 still whole', 11.5, m6Cpal.ink, 'middle', '700'))
  // divider
  p.push(m6Cline(440, 50, 440, 320, m6Cpal.sep, 2, '6 6'))
  // RIGHT panel: tick 2
  p.push(m6Ctxt(640, 62, 'TICK 2', 12.5, m6Cpal.greenInk, 'middle', '700'))
  p.push(m6Crect(465, 76, 350, 240, m6Cpal.paper, m6Cpal.grid, 1.4, 8))
  const pop2 = [0, 6, 8, 11]
  for (let i = 0; i < 12; i++) {
    const kx = 510 + (i % 4) * 80
    const ky = 115 + Math.floor(i / 4) * 62
    p.push(m6Ckernel(kx, ky, pop2.includes(i)))
  }
  p.push(m6Ctxt(640, 296, '4 more popped: 8 still whole', 11.5, m6Cpal.ink, 'middle', '700'))
  // note chips
  p.push(m6Crect(120, 336, 620, 30, m6Cpal.panel, m6Cpal.sep, 1.6))
  p.push(m6Ctxt(430, 356, 'you never know WHICH kernel pops next — only how many the batch loses per tick', 11, m6Cpal.tealInk, 'middle', '700'))
  p.push(m6Ctxt(430, 388, 'a nucleus is that kernel: the per kernel per second odds λ never change', 11, m6Cpal.orange, 'middle', '700'))
  return m6Csvg(860, 400, 'The popcorn lottery in two snapshots of a twelve kernel pan: at tick 1 three kernels have popped and nine are whole, at tick 2 four different kernels have popped and eight are whole, teaching that the odds per kernel per tick stay fixed while the winners are random', p)
}

/* small label helper for the curve rungs (text depends on the rung) */
const m6CrungLabel = (n: number): string => (n === 1 ? '1 half life: 0.5' : n === 2 ? '2: 0.25' : n === 3 ? '3: 0.125' : '4: 0.0625')

/* body figure 2 — the exponential curve with the half-life ladder + mean life */
const m6CFigCurve = (): string => {
  const p: string[] = []
  const X = (n: number): number => 90 + n * 118           // n = half lives, 0..6
  const Y = (f: number): number => 350 - f * 300         // f = fraction left, 0..1
  // axes
  p.push(m6Carrow(90, 350, 820, 350, m6Cpal.ink, 2.2))
  p.push(m6Carrow(90, 350, 90, 45, m6Cpal.ink, 2.2))
  p.push(m6Ctxt(104, 60, 'fraction left N/N₀', 11.5, m6Cpal.ink, 'start', '700'))
  p.push(m6Ctxt(816, 392, 'time (in half lives)', 11.5, m6Cpal.ink, 'end', '700'))
  // y grid at 0.25 / 0.5 / 0.75 / 1
  for (const g of [0.25, 0.5, 0.75, 1]) {
    p.push(m6Cline(90, Y(g), 810, Y(g), m6Cpal.grid, 1.2, '4 5'))
    p.push(m6Ctxt(80, Y(g) + 4, `${g}`, 11, m6Cpal.teal, 'end'))
  }
  p.push(m6Ctxt(80, 354, '0', 11, m6Cpal.teal, 'end'))
  // x ticks 0..6
  for (let n = 0; n <= 6; n++) {
    p.push(m6Cline(X(n), 350, X(n), 356, m6Cpal.amber, 2))
    p.push(m6Ctxt(X(n), 370, `${n}`, 11, m6Cpal.amber, 'middle', '700'))
  }
  // the ladder rungs: dashed drops at 1,2,3,4 half lives
  const rungs: [number, number, string][] = [[1, 0.5, '0.5'], [2, 0.25, '0.25'], [3, 0.125, '0.125'], [4, 0.0625, '0.0625']]
  for (const [n, f] of rungs) {
    p.push(m6Cline(X(n), 350, X(n), Y(f), m6Cpal.mid, 1.6, '5 4'))
    p.push(m6Cline(X(n), Y(f), 90, Y(f), m6Cpal.mid, 1.6, '5 4'))
    p.push(m6Cdot(X(n), Y(f), m6Cpal.greenInk, 4.5))
    p.push(m6Ctxt(X(n) + 6, Y(f) - 10, m6CrungLabel(n), 11, m6Cpal.greenInk, 'start', '700'))
  }
  // the curve N = exp(−n·ln2)
  const pts: string[] = []
  for (let i = 0; i <= 90; i++) {
    const n = (6 * i) / 90
    pts.push(`${m6Cr(X(n))},${m6Cr(Y(Math.exp(-n * Math.LN2)))}`)
  }
  p.push(m6Cpoly(pts, m6Cpal.tealInk, 2.8))
  // the mean-life read at 1.4427 half lives
  const xm = X(1.4427), ym = Y(0.36787944)
  p.push(m6Cdot(xm, ym, m6Cpal.orange, 5))
  p.push(m6Ccircle(xm, ym, 10, m6Cpal.orange, 1.8))
  p.push(m6Cline(xm, ym, xm, 350, m6Cpal.orange, 1.4, '4 3'))
  p.push(m6Ctxt(xm + 14, ym - 12, 'at one mean life τ: e⁻¹ = 0.36787944', 11, m6Cpal.orange, 'start', '700'))
  p.push(m6Ctxt(xm, 388, 'τ = 1.4427 half lives', 11, m6Cpal.orange, 'middle', '700'))
  p.push(m6Ctxt(455, 408, 'each halving is a fixed rung: 0.5, 0.25, 0.125, 0.0625 — the batch never reaches zero', 11, m6Cpal.tealInk, 'middle'))
  return m6Csvg(860, 420, 'The exponential decay curve of the fraction left against time in half lives, with dashed ladder rungs dropping to 0.5 at one half life, 0.25 at two, 0.125 at three and 0.0625 at four, and the mean life ringed at 1.4427 half lives where the fraction reads 0.36787944', p)
}

/* body figure 3 — the three dials of Ra-226 */
const m6CFigDials = (): string => {
  const p: string[] = []
  p.push(m6Ctxt(430, 28, 'ONE ISOTOPE, THREE DIALS: RADIUM 226', 13, m6Cpal.tealInk, 'middle', '700'))
  const dial = (cx: number, cy: number, label1: string, label2: string, value: string, col: string) => {
    p.push(m6Ccircle(cx, cy, 46, col, 2.4, m6Cpal.paper))
    p.push(m6Cline(cx - 34, cy + 34, cx + 34, cy + 34, col, 1.4))
    p.push(m6Cline(cx, cy + 36, cx - 22, cy - 24, col, 2.6))
    p.push(m6Cdot(cx, cy, m6Cpal.ink, 3.5))
    p.push(m6Ctxt(cx, cy - 62, label1, 12, m6Cpal.greenInk, 'middle', '700'))
    p.push(m6Ctxt(cx, cy + 62, value, 12, col, 'middle', '700'))
    p.push(m6Ctxt(cx, cy + 80, label2, 10.8, m6Cpal.teal, 'middle'))
  }
  dial(170, 170, 'the half life T½', 'the halving clock, set by the isotope', 'T½ = 1600 y', m6Cpal.tealInk)
  dial(430, 170, 'the mean life τ', 'the average wait per atom', 'τ = 2308.19 y', m6Cpal.amber)
  dial(690, 170, 'the activity A = λN', 'the clicks per second the batch makes', '3.65658 × 10¹⁰ Bq', m6Cpal.orange)
  p.push(m6Crect(200, 296, 460, 32, m6Cpal.panel, m6Cpal.sep, 1.6))
  p.push(m6Ctxt(430, 318, 'τ = T½/ln2 = 1.4427 × T½ and A/A₀ = N/N₀: three dials, one law', 11.5, m6Cpal.greenInk, 'middle', '700'))
  p.push(m6Ctxt(430, 356, 'the first two dials are fixed forever; the third falls as the atoms go', 11, m6Cpal.teal, 'middle'))
  return m6Csvg(860, 380, 'Three gauge dials for radium 226: the half life dial reading 1600 years, the mean life dial reading 2308.19 years which is 1.4427 times the half life, and the activity dial reading 3.65658 times ten to the tenth becquerel per gram, tied by the law A over A0 equals N over N0', p)
}

/* body figure 4 — the C-14 dating timeline */
const m6CFigTimeline = (): string => {
  const p: string[] = []
  const X = (y: number): number => 90 + (y / 22920) * 690   // years
  const Y = (f: number): number => 330 - f * 240            // fraction of living activity
  // axes
  p.push(m6Carrow(90, 330, 820, 330, m6Cpal.ink, 2.2))
  p.push(m6Carrow(90, 330, 90, 55, m6Cpal.ink, 2.2))
  p.push(m6Ctxt(104, 84, 'activity (Bq/g of carbon)', 11.5, m6Cpal.ink, 'start', '700'))
  p.push(m6Ctxt(816, 380, 'age (years)', 11.5, m6Cpal.ink, 'end', '700'))
  // y grid: living, half, quarter, sixteenth
  for (const [f, lab] of [[1, '0.23078'], [0.5, '0.11539'], [0.25, '0.057695'], [0.0625, '0.014424']] as [number, string][]) {
    p.push(m6Cline(90, Y(f), 810, Y(f), m6Cpal.grid, 1.2, '4 5'))
    p.push(m6Ctxt(78, Y(f) + 4, lab, 10.5, m6Cpal.teal, 'end'))
  }
  // the decay curve in years (uses λ from T½ = 5730 y)
  const pts: string[] = []
  for (let i = 0; i <= 80; i++) {
    const yr = (22920 * i) / 80
    pts.push(`${m6Cr(X(yr))},${m6Cr(Y(Math.exp(-yr * Math.LN2 / 5730)))}`)
  }
  p.push(m6Cpoly(pts, m6Cpal.tealInk, 2.8))
  // ladder markers
  const marks: [number, number, string, string][] = [
    [0, 1, 'living carbon: 0.23078 Bq/g', '0 y'],
    [5730, 0.5, 'one half life: 0.11539', '5730 y'],
    [11460, 0.25, 'two: 0.057695', '11460 y'],
    [22920, 0.0625, 'four: 0.014424', '22920 y'],
  ]
  for (const [yr, f, lab, yrLab] of marks) {
    p.push(m6Cdot(X(yr), Y(f), m6Cpal.greenInk, 4.5))
    p.push(m6Cline(X(yr), Y(f), X(yr), 330, m6Cpal.mid, 1.4, '4 3'))
    p.push(m6Ctxt(X(yr), 348, yrLab, 11, m6Cpal.amber, 'middle', '700'))
    const anchor = yr === 0 ? 'start' : yr === 22920 ? 'end' : 'middle'
    const lx = yr === 0 ? X(yr) + 16 : yr === 22920 ? X(yr) - 6 : X(yr)
    const ly = yr === 0 ? Y(f) - 26 : Y(f) - 12
    p.push(m6Ctxt(lx, ly, lab, 10.8, m6Cpal.greenInk, anchor, '700'))
  }
  // the shard read
  const xs = X(5752.9), ys = Y(0.115)
  p.push(m6Cdot(xs, ys, m6Cpal.orange, 5))
  p.push(m6Ccircle(xs, ys, 10, m6Cpal.orange, 1.8))
  p.push(m6Ctxt(xs + 14, ys + 22, 'the hearth shard: 0.115 Bq/g → 5752.9 y', 11, m6Cpal.orange, 'start', '700'))
  p.push(m6Ctxt(455, 388, 'just under one halving left → the clock reads just over one half life', 11, m6Cpal.tealInk, 'middle'))
  return m6Csvg(860, 400, 'The carbon 14 dating timeline: the activity curve falls from the living value 0.23078 becquerel per gram through 0.11539 at 5730 years, 0.057695 at 11460 years and 0.014424 at 22920 years, with the hearth shard ringed at 0.115 becquerel per gram where the clock reads 5752.9 years', p)
}

/* ------------------------------------------------------------------ */
/* m6C solution figures (compact diagrams inside exercise solutions)   */
/* ------------------------------------------------------------------ */

/* solution figure — the curie gap, drawn to scale (exercise: the Ci gap) */
const m6CSolCurie = (): string => {
  const p: string[] = []
  const W = 330
  p.push(m6Crect(60, 40, (3.65658 / 3.7) * W, 34, m6Cpal.teal, m6Cpal.teal, 1.4))
  p.push(m6Ctxt(60 + (3.65658 / 3.7) * W / 2, 62, 'engine ledger: 3.65658 × 10¹⁰ Bq', 11.5, m6Cpal.white, 'middle', '700', false))
  p.push(m6Crect(60, 104, W, 34, m6Cpal.panel2, m6Cpal.orange, 1.6))
  p.push(m6Ctxt(60 + W / 2, 126, 'the 1910 curie: 3.7 × 10¹⁰ Bq', 11.5, m6Cpal.orange, 'middle', '700'))
  p.push(m6Carrow(60 + (3.65658 / 3.7) * W, 57, 60 + W, 57, m6Cpal.red, 1.6))
  p.push(m6Ctxt(60 + W - 4, 96, 'the named gap: 1.1749 percent', 11, m6Cpal.red, 'end', '700'))
  p.push(m6Ctxt(240, 176, 'one gram of radium 226, both registers to scale', 11, m6Cpal.tealInk, 'middle', '700'))
  return m6Csvg(480, 200, 'Two to scale bars for one gram of radium 226: the engine ledger bar at 3.65658 times ten to the tenth becquerel sits 1.1749 percent shorter than the 1910 curie bar at 3.7 times ten to the tenth becquerel', p)
}

/* solution figure — the shard read on the dating timeline (exercise: age) */
const m6CSolShard = (): string => {
  const p: string[] = []
  const X = (y: number): number => 50 + (y / 11460) * 380
  p.push(m6Carrow(50, 150, 445, 150, m6Cpal.ink, 2))
  p.push(m6Cdot(X(0), 150, m6Cpal.greenInk, 5))
  p.push(m6Ctxt(X(0), 170, 'living: 0.23078', 11, m6Cpal.greenInk, 'middle', '700'))
  for (const yr of [5730, 11460]) {
    p.push(m6Cline(X(yr), 145, X(yr), 155, m6Cpal.mid, 1.6))
    p.push(m6Ctxt(X(yr), 170, `${yr} y`, 11, m6Cpal.mid, 'middle', '700'))
  }
  const xs = X(5752.9)
  p.push(m6Cdot(xs, 150, m6Cpal.orange, 5))
  p.push(m6Ccircle(xs, 150, 10, m6Cpal.orange, 1.8))
  p.push(m6Cline(xs, 138, xs + 40, 96, m6Cpal.amber, 1.4))
  p.push(m6Ctxt(xs + 46, 92, 'shard: 0.115 Bq/g → 5752.9 y', 11, m6Cpal.orange, 'start', '700'))
  p.push(m6Ctxt(240, 40, 'a hair under half the living activity left', 11.5, m6Cpal.tealInk, 'middle', '700'))
  p.push(m6Ctxt(240, 60, 'so the clock lands just past one half life', 11, m6Cpal.teal, 'middle'))
  return m6Csvg(480, 200, 'The shard read on a compact timeline: the ringed orange dot at 5752.9 years sits just past the 5730 year half life tick, because 0.115 is just under half of the living 0.23078 becquerel per gram', p)
}

/* solution figure — the I-131 washout ladder (exercise: 48 day washout) */
const m6CSolWashout = (): string => {
  const p: string[] = []
  const W = 360
  p.push(m6Ctxt(240, 30, 'THE IODINE WASHOUT, TO SCALE', 12, m6Cpal.tealInk, 'middle', '700'))
  p.push(m6Cline(50, 44, 50, 168, m6Cpal.ink, 2))
  p.push(m6Ctxt(50, 186, '0', 11, m6Cpal.teal, 'middle'))
  // half-way reference
  p.push(m6Cline(50 + W / 2, 44, 50 + W / 2, 168, m6Cpal.grid, 1.2, '4 5'))
  p.push(m6Ctxt(50 + W / 2, 186, 'half the dose', 11, m6Cpal.teal, 'middle'))
  // 24 d bar: 0.12582
  p.push(m6Crect(50, 60, 0.12582 * W, 34, m6Cpal.amber, m6Cpal.amber, 1.4))
  p.push(m6Ctxt(50 + 0.12582 * W + 10, 82, 'after 24 d: 0.12582 left (12.58 percent)', 11.5, m6Cpal.amber, 'start', '700'))
  // 48 d bar: 0.01583
  p.push(m6Crect(50, 122, 0.01583 * W, 34, m6Cpal.red, m6Cpal.red, 1.4))
  p.push(m6Ctxt(50 + 0.01583 * W + 10, 144, 'after 48 d: 0.01583 left (1.58 percent)', 11.5, m6Cpal.red, 'start', '700'))
  return m6Csvg(480, 200, 'The iodine 131 washout bars to scale: after 24 days 0.12582 of the dose remains, after 48 days only 0.01583 remains, both measured against a dashed half dose line', p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
const lessonMod6C: Lesson = {
  id: 'mod-radioactivity-law',
  number: '6.3',
  title: "Radioactivity's Law",
  concepts: [
    'the decay law N = N₀ exp(−λt)',
    'the decay constant λ as per atom per second odds',
    'half life and the halving ladder',
    'mean life τ = 1.4427 × T½',
    'activity A = λN and the becquerel',
    'the curie register and its named gap',
    'radiocarbon dating',
    'the medical and geology clocks',
  ],
  objectives: [
    'by the end you will read the decay law N = N₀ exp(−λt) as a per atom lottery, not an aging process',
    'by the end you will convert any half life into a decay constant with λ = ln2/T½ and the Julian year',
    'by the end you will run the three dials — half life, mean life, activity — for radium 226, iodine 131 and carbon 14',
    'by the end you will date a wood shard from its carbon activity and name the register gaps honestly',
    'by the end you will explain why the U-235/U-238 asymmetry makes rock clocks possible',
  ],
  prerequisites: ['mod-mass-defect', 'mod-nuclear-arithmetic'],
  sources: ['codata-2018', 'ame2020-atomic-masses', 'openstax-up3-matter-waves', 'jee-main-2026-syllabus'],
  blocks: [
    { kind: 'heading', text: "The shake that won't stop" },
    { kind: 'para', text: "Put a pan of popcorn on the stove. Nothing happens for a while. Then one kernel snaps. Then another. You cannot tell WHICH kernel will pop next, and no kernel pops because you asked it to. Each kernel pops when IT decides. Keep watching and you notice something strange: the pan never finishes politely. A few stubborn kernels rattle on and on, and there is always a next snap coming, quieter and quieter, but never quite done." },
    { kind: 'para', text: "Some nuclei are popcorn. Lesson 6.1 already whispered this: among the A = 40 isobars, potassium 40 was the heaviest — 39.963998166 u against argon 40's 39.9623831225 u, a gap of 0.0016150435 u. That extra weight is the wiggle room. An overweight nucleus can shed a piece — an alpha, a beta, a gamma ray — and settle into a lighter, tighter home. This shedding is called radioactive decay: the nucleus breaks apart on its own clock, and nobody can hurry it or tell it to wait." },
    { kind: 'callout', tone: 'definition', title: 'Radioactive decay', text: "A nucleus is said to be radioactive if it transforms spontaneously into another nucleus by emitting radiation, without being struck or heated into it. In five-year-old words: an overweight nucleus is a popcorn kernel — it pops when IT decides, and all you can ever know is the batch's odds, never one kernel's moment." },
    { kind: 'para', text: "The name arrived before the explanation. In 1896 Henri Becquerel left uranium salts on a photographic plate in a drawer, and the plate fogged anyway. Something in the mineral was shooting rays with no light and no battery in sight. In 1898 Marie and Pierre Curie pounded through tonnes of pitchblende and pulled out polonium, named for Marie's homeland; radium came the same year, glowing pale in the dark like a jar of trapped starlight." },
    { kind: 'para', text: "In 1899 Ernest Rutherford sorted the mystery rays by how far they pierce: the stoppable ones he called alpha, the piercing ones beta. In 1900 Paul Villard added a third, even stranger kind — gamma, which slides through a whole person like wind through a doorway. And in 1902 Rutherford with Frederick Soddy wrote down the law this lesson teaches: the rays fade not because the atoms get tired, but because the atoms RUN OUT. That 1902 law is the oldest exact law of chance in all of physics." },
    { kind: 'para', text: "The honours stacked up like the clicks on a counter: Marie Curie's second Nobel in 1911, this time in chemistry, for discovering polonium and radium. In 1913 Soddy coined the word isotope for atoms that share a name but differ in weight — the same Z, different A, the very ladder you climbed in lesson 6.1. The vocabulary you are using today was assembled in eleven frantic years." },
    { kind: 'callout', tone: 'historical', title: 'The eleven year assembly', text: "1896 Becquerel finds uranium rays. 1898 the Curies announce polonium. 1899 Rutherford names alpha and beta. 1900 Villard names gamma. 1902 Rutherford and Soddy state the decay law. 1911 Marie's second Nobel. 1913 Soddy coins 'isotope'. No other corner of physics was mapped so fast by so small a cast." },
    { kind: 'heading', text: 'The law of the leftover' },
    { kind: 'para', text: "Before the algebra, watch one atom. An overweight nucleus carries a tiny probability of decaying in the next second — call it λ. Here is the strange part: that probability NEVER changes. Not after a billion years, not if you heat it, not if the nucleus has 'waited' a long time already. The nucleus has no memory. It does not age, rust, or wear thin. Every second is a fresh coin toss with the same biased coin." },
    { kind: 'para', text: "Now zoom out to the batch. If each atom tosses the same loaded coin every second, the batch loses a fixed SLICE of whatever it currently holds — not a fixed amount. A crowd of a million loses more atoms per second than a crowd of a thousand, but each crowd loses the same FRACTION. What fraction per second? Exactly λ. So the shrink rate is proportional to the crowd: the bigger the batch, the faster the drain, in strict proportion. That single sentence is the whole law; the calculus just cashes it." },
    { kind: 'para', text: "Why does such a soft guess land such an exact law? Because of the crowd. One atom's coin toss is unknowable — a burst, a silence, no rhythm at all. But a batch of a million atoms smooths the noise the way a stadium wave smooths a thousand random stands. Probability written on ONE atom becomes near-certainty written on MANY: the batch loses, every second, a fraction that wobbles by less and less as the crowd grows. Rutherford and Soddy could never predict the next click. They did not need to. The law lives in the thousands, and the thousands obey." },
    { kind: 'para', text: "And notice what the law refuses to say. There is no 'after enough time, it must be done' clause, no calendar sewn into the nucleus. Cut the wait in half, and the fraction that still waits is unchanged in character: the same odds, the same coin. That is why half life works as a clock even for rocks older than the oceans — the law never wears out, because it never runs on time. It runs on odds." },
    { kind: 'figure', caption: 'The popcorn lottery, drawn: two snapshots of the same pan. The winners are random, but the odds per kernel per tick never move — the same rule your nuclei obey, one coin toss per atom per second.', svg: m6CFigPopcorn() },
    { kind: 'derivation', title: 'The decay law from one honest guess', statement: 'Guess only this: each atom carries a fixed per second decay probability λ, so a batch of N atoms loses λN of them per second. Everything else follows.', steps: [
      { label: 'Count the losses', formula: '\\frac{dN}{dt} = -\\lambda N', explanation: 'The batch shrinks at rate λ per atom per second, so the drain is λ times whatever N currently is. The minus sign says the count only falls.' },
      { label: 'Separate the crowds', formula: '\\frac{dN}{N} = -\\lambda\\, dt', explanation: 'Divide both sides by N so all the atom language sits on the left and all the time language sits on the right.' },
      { label: 'Integrate both sides', formula: '\\ln N = -\\lambda t + C', explanation: 'The integral of 1/N is the natural logarithm; the constant C is set by how many atoms you started with.' },
      { label: 'Fix the starting line', formula: '\\ln\\frac{N}{N_0} = -\\lambda t', explanation: 'At t = 0 the batch is N₀, so C = ln N₀. The leftover fraction is now visible: it is an exponential in disguise.' },
      { label: 'Exponentiate', formula: 'N = N_0 e^{-\\lambda t}', explanation: 'Raise e to both sides. Out pops the law Rutherford and Soddy wrote in 1902 — pure chance, no aging anywhere in it.' },
      { label: 'Meet the half life', formula: '\\lambda = \\frac{\\ln 2}{T_{1/2}}', explanation: 'Set N = N₀/2 and solve: the time that halves the batch obeys ln 2 = λT½. With ln 2 = 0.69314718056, any half life converts straight into a decay constant.' },
    ], result: 'N = N₀ exp(−λt) with λ = ln2/T½: equal fractions in equal times, the half life converts to the constant through ln 2 = 0.69314718056' },
    { kind: 'para', text: "Read the law out loud: the count left equals the starting count times e to the minus λt. There is no t anywhere on its own — no deadline, no expiry date. That is why no atom ages. A radium atom formed in a rock four billion years ago and a radium atom born this afternoon carry the SAME 1.37278e-11 per second odds. The law only counts heads; it never checks birth certificates." },
    { kind: 'callout', tone: 'warn', title: 'The tired atom trap', text: "Exams love the trap: 'this sample is old, so its atoms decay faster now.' Wrong every time. Age changes nothing about λ. What age changes is N — how many atoms are still in the batch. Activity falls because the crowd thins, not because the survivors weaken. If a question hints that decay speeds up or slows down with time, temperature or pressure, refuse the hint: λ is the isotope's fingerprint, and fingerprints do not fade." },
    { kind: 'heading', text: 'The three dials' },
    { kind: 'para', text: "One isotope, three dials on the dashboard. Dial one: the half life T½, the time for half the batch to go. Dial two: the mean life τ — the average wait of all the atoms, which turns out to be τ = 1/λ = T½/ln2 ≈ 1.4427·T½, since 1/ln2 = 1.4426950408889634. Dial three: the activity A = λN — the clicks per second the whole batch makes right now. The first two dials are bolted to the isotope; the third one falls as the atoms leave." },
    { kind: 'para', text: "The mean life has an honest meaning most books skip. At t = τ, the law reads N/N₀ = e⁻¹ = 0.36787944 — about 36.79 percent still there. So τ is NOT the time when 'most atoms are gone'; it is the time when barely more than a third remain. The average wait is longer than the half life because a few patient atoms wait very long indeed, and they drag the average up, the way one slow shopper drags up a queue's average time." },
    { kind: 'figure', caption: 'The decay curve with its ladder rungs: 0.5 at one half life, 0.25 at two, 0.125 at three, 0.0625 at four. The orange ring marks one mean life τ = 1.4427 half lives, where 0.36787944 of the batch survives — the average wait is NOT the halfway point.', svg: m6CFigCurve() },
    { kind: 'equation', latex: 'A(t) = \\lambda N(t) = A_0 e^{-\\lambda t}, \\qquad \\frac{A}{A_0} = \\frac{N}{N_0}', note: 'the clicks fade by the same exponential as the atoms — activity is just the atom count priced per second' },
    { kind: 'table', caption: 'The half-life ladder: equal times, equal fractions. The engine checks every row.', head: ['half lives gone', 'fraction left N/N₀', 'percent decayed', 'the read'], rows: [
      ['1', '0.5', '50', 'half the batch is gone'],
      ['2', '0.25', '75', 'three quarters gone — decayed ≠ 2 × half gone'],
      ['3', '0.125', '87.5', 'one eighth left'],
      ['4', '0.0625', '93.75', 'one sixteenth left'],
      ['10', '9.77 × 10⁻⁴', '99.90', 'a thousandth left — but never zero'],
    ] },
    { kind: 'para', text: "Run the ladder with your thumb: after one half life half remains. After two, a quarter — because the halving happened AGAIN on whatever was left. After three, an eighth. After four, a sixteenth: 93.75 percent decayed, 6.25 percent stubborn. After ten, 9.77e-4 — about a thousandth, which is why 'ten half lives' is the practical finish line for any contamination scare. The batch approaches zero the way a patient queue approaches the front: always closer, never quite there." },
    { kind: 'formula', name: 'the decay law', latex: 'N = N_0 e^{-\\lambda t}', note: 'equal fractions in equal times; no atom ages — t never appears on its own' },
    { kind: 'formula', name: 'the decay constant', latex: '\\lambda = \\frac{\\ln 2}{T_{1/2}}', note: 'ln 2 = 0.69314718056; a per second probability, the isotope fingerprint' },
    { kind: 'formula', name: 'the mean life', latex: '\\tau = \\frac{1}{\\lambda} = \\frac{T_{1/2}}{\\ln 2} \\approx 1.4427\\, T_{1/2}', note: 'at t = τ the survival read is e⁻¹ = 0.36787944' },
    { kind: 'formula', name: 'the activity', latex: 'A = \\lambda N', note: 'clicks per second; SI unit the becquerel, 1 Bq = 1 decay per second' },
    { kind: 'list', marker: 'roman', items: [
      'the half life T½ — the halving clock, bolted to the isotope forever;',
      'the mean life τ = 1.4427 × T½ — the average wait, longer because patient atoms skew it;',
      'the activity A = λN — the only dial that falls, and only because N falls.',
    ] },
    { kind: 'para', text: "Which dial does a Geiger counter actually read? The third. Every click is one atom's coin toss landing tails. So the counter reads λN — the odds per atom times how many atoms still own coins. The activity is the batch's chorus, not any one atom's voice. Keep those three dials straight and the rest of this lesson is just three registers of the same tune: radium for the curie, carbon for the clock, iodine for the clinic." },
    { kind: 'para', text: "Here is a lab habit worth stealing: you can measure a half life WITHOUT knowing N at all. Watch the counter, write down the clicks at t = 0, wait until the rate halves, and that wait IS T½ — because the activity fades by the same exponential as the count. Two counters, even a hundred times apart in strength, still halve in step. The dials all share one heartbeat, and the heartbeat is exp(−λt). That is the deep reason the exam can hand you an activity fraction and ask for an age, or hand you an age and ask for the clicks — the two questions are the same question wearing different coats." },
    { kind: 'figure', caption: 'The three dials of radium 226 at a glance: T½ = 1600 y bolted on, τ = 2308.19 y = 1.4427 × T½, and the falling dial A = 3.65658e10 Bq per gram — three dials, one law.', svg: m6CFigDials() },
    { kind: 'heading', text: 'The curie register' },
    { kind: 'para', text: "Time to weigh the click. Radium 226 carries a half life of 1600 years — patient, human-scale, perfect for a laboratory standard. Convert once: one Julian year is 365.25 days of 86400 seconds, exactly 3.1557600e7 s, so 1600 years is 5.049216e10 s. The decay constant is λ = ln2/T½ = 0.69314718056/5.049216e10 = 1.37278e-11 per second. Per year that is 4.33217e-4 — about 4 atoms in every 10,000 take the plunge each year. Tiny odds per atom; a gram makes them roar." },
    { kind: 'para', text: "Why does a gram roar? Because a gram holds an ocean of atoms. Lesson 6.1 taught the division: 1 g divided by the AME2020 mass 226.0254098 u (with u = 1.66053906660e-27 kg) gives 2.6644e21 atoms — the pinned register prints 2.664432e21. Now multiply the odds by the crowd: A = λN = 1.37278e-11 × 2.6644e21 = 3.66e10 decays per second to three figures. Three point six six times ten to the tenth clicks, every second, from a speck you could lose under your thumbnail." },
    { kind: 'example', title: 'The one gram radium ledger', steps: [
      'Take the clock: Ra-226 carries T½ = 1600 y, and one Julian year is exactly 3.1557600e7 s, so T½ = 5.049216e10 s.',
      'Now, the constant: λ = ln2/T½ = 0.69314718056/5.049216e10 = 1.37278e-11 per second (about 4 in every 10,000 atoms each year).',
      'Now, the crowd: N = 1 g / (226.0254098 u × 1.66053906660e-27 kg) = 2.6644e21 atoms — the register prints 2.664432e21.',
      'Now, the clicks: A = λN = 1.37278e-11 × 2.6644e21 = 3.66e10 Bq to three figures.',
      'Check against the register: the pinned ledger prints A = 3.65658e10 Bq — the same three figures, a named rounding, nothing more.',
      'Hence 1 g of radium clicks about 3.66e10 times per second: the register value 3.65658e10 Bq, a whisker under the 1910 curie.',
    ], answer: 'N = 2.6644e21 atoms and A = 3.66e10 Bq fresh; the pinned register reads 3.65658e10 Bq — about a 1.17 percent shortfall against the curie' },
    { kind: 'para', text: "That whisker has a name. In 1910 the curie was fixed at exactly 3.7e10 decays per second — the activity of one gram of radium, as best the lab could weigh it then. Today's ledger reads 3.65658e10 Bq for that same gram, so the old register sits (3.65658e10 − 3.7e10)/3.7e10 = −1.17 percent from the fresh division — the pinned gap is −1.1749 percent. The 1910 crew did nothing wrong: they carried crude mass estimates, and their mass was off by a whisker. The unit survived anyway, because a standard that everyone shares beats a standard that no one does." },
    { kind: 'callout', tone: 'insight', title: 'Two registers, one honest gap', text: "The engine ledger and the 1910 curie disagree by −1.1749 percent (the fresh division says −1.15 percent — the same story, named rounding on named rounding). We keep BOTH numbers because physics books do: textbook answers quote the curie register 3.7e10 Bq, and the honest engine value 3.65658e10 Bq sits right beside it. Naming the gap is not pedantry — it is how a science stays honest when a unit outlives its own accuracy." },
    { kind: 'para', text: "Mind the units when you brag about activity. The SI unit is the becquerel: 1 Bq is one decay per second — a small, honest click. The curie is 3.7e10 Bq — a whole gram's worth, a roar. A kitchen banana rates about 15 Bq of potassium 40; a gram of radium rates 3.65658e10. When an exam quotes activities in curies or millicuries, convert through 3.7e10 before comparing anything." },
    { kind: 'heading', text: 'The dating register' },
    { kind: 'para', text: "Now the loveliest trick: reading time from a fraction. Carbon 14 has a half life of 5730 years, so λ = ln2/T½ = 0.69314718056/(5730 × 3.1557600e7 s) = 3.83330e-12 per second — and its mean life is the register's 8266.79 years, 1.4427 times the half life. Pure carbon 14 would click hard: one gram holds 4.30053e22 atoms, giving 1.64939e11 Bq/g (the fresh division says 1.6485e11 — the safety-data register rounds to 1.65e11, and the pinned print sits just 0.037 percent under it). That number is why nobody keeps a jar of the stuff on the desk." },
    { kind: 'para', text: "But living things never hold pure carbon 14. Cosmic rays brew a trickle of it high in the sky, and while you breathe and eat, your carbon keeps the sky's ratio: about 1.2e-12 of all carbon atoms are carbon 14. Run the ledger: one gram of natural carbon carries about 6.022e10 carbon 14 atoms, so living carbon clicks at A₀ = 0.23078 Bq/g (the fresh division gives 0.2306379). The 1950 laboratory standard set this at 0.226 Bq/g — a named gap of −2.077 percent, born of the same old-register honesty as the curie." },
    { kind: 'para', text: "The magic: the moment a tree falls or a shell seals, the exchange stops. No new carbon 14 arrives; the stock just decays by the law. So the fraction of living activity that REMAINS is a clock face. Half the living value: 5730 years. A quarter: 11460 years. One sixteenth: 22920 years. And anything in between lands inside the law — read the fraction, take the logarithm, collect the age." },
    { kind: 'figure', caption: 'The carbon 14 clock face: activity falls from the living 0.23078 Bq/g along the law. The ringed orange dot is a hearth shard reading 0.115 Bq/g — just under half — so the clock reads 5752.9 years, just past one half life.', svg: m6CFigTimeline() },
    { kind: 'example', title: "The wood shard's clock", steps: [
      'Take the living ledger: the engine division gives A₀ = 0.2306379 Bq/g — the 1.2e-12 isotope ratio priced at λ = 3.83330e-12 per second.',
      'Now, the read: the hearth shard measures 0.115 Bq/g, so the survival ratio is A₀/A = 0.2306379/0.115 = 2.0055.',
      'Now, the logarithm: ln(2.0055) = 0.6959 — just over ln 2 = 0.69314718056, which is the give-away that we sit just past one half life.',
      'Now, the age: t = T½ × ln(A₀/A)/ln2 = 5730 × 0.6959/0.69314718056 = 5752.9 years.',
      'Check the sense: 0.115 is a hair under half of 0.2306, so the age must sit a hair past 5730 — and 5752.9 does.',
      'Hence the hearth burned about 5752.9 years ago.',
    ], answer: 't = 5752.9 y — the shard lost just under half its carbon 14, so the clock lands just past one half life' },
    { kind: 'para', text: "The dating register has a horizon. Ten half lives take the shard to 9.77e-4 of living activity — 57300 years — where the signal drowns in noise. So carbon 14 dates campfires, mummies and shipwrecks, but not dinosaurs; those need the million-year clocks of the geology register below. And it dates the MOMENT OF SEPARATION, not the carving: a wooden beam cut from a felled oak tells you when the oak stopped breathing, not when the carpenter raised the roof." },
    { kind: 'heading', text: 'The medical and geology registers' },
    { kind: 'para', text: "Iodine 131 is the clinic's favourite scout because its clock is sprint-sized: T½ = 8.0252 days, λ = 9.99668e-7 per second, mean life 11.5786 days. Swallow it and the thyroid grabs the iodine; meanwhile the clock washes the dose away. After 24 days — three half lives — the fraction left is 0.5³ = 0.12582 (12.58 percent). After 48 days, 0.12582² = 0.01583 (1.58 percent). Six days of scan, six weeks of near-vanishing: the dose does its job and then politely leaves." },
    { kind: 'para', text: "Two more clinic clocks. Cobalt 60 (T½ = 5.2714 y, λ = 4.16673e-9 per second) sits in radiotherapy bunkers, its long half life meaning a source stays strong for years of daily treatments. Radon 222 (T½ = 3.8235 d) is the uninvited guest — a radioactive gas seeping from rock into basements, living long enough to be inhaled, which is exactly why building codes track it. Same law, same dials, three very different rooms." },
    { kind: 'para', text: "The geology register runs the SAME law on patience itself. Uranium 238: T½ = 4.468e9 years, λ = 4.91589e-18 per second. Uranium 235: T½ = 7.04e8 years, λ = 3.11996e-17 per second. Divide and you get the pinned asymmetry λ₂₃₅/λ₂₃₈ = 6.3432 (the fresh division says 6.347 to four figures — a named register rounding): U-235 decays about six times faster, which is why Earth's rocks have burned through most of their U-235 while their U-238 mostly remains. Two clocks in one rock, ticking at different speeds, is a gift: cross-checks for ages spanning billions of years." },
    { kind: 'para', text: "Feel the fit between clock and job. Iodine's 8 days suit a clinic because a scan needs days, not centuries. Carbon's 5730 years suit archaeology because a campfire needs millennia resolved, not centuries. Uranium's 4.468e9 years suit geology because mountains need billions. The lesson: every timescale in this chapter is just one law wearing a different half life — pick the isotope whose halving matches the history you want to read, and the mathematics never changes." },
    { kind: 'para', text: "Notice what all five registers share. One law — N = N₀ exp(−λt). One conversion — λ = ln2/T½ with ln 2 = 0.69314718056. One activity law — A = λN. Only the half lives change: 8 days for iodine, 1600 years for radium, 5730 years for carbon, 4.468e9 years for uranium. The exam calls all of it 'the Nuclei chapter', and it asks for exactly three moves: convert half life to λ, run the ladder or the logarithm, price the crowd with A = λN." },
    { kind: 'callout', tone: 'exam', title: 'The JEE and NEET Nuclei register', text: "Every year the papers ask this chapter in the same four costumes: (1) convert T½ to λ — mind the Julian year 3.1557600e7 s and ln 2 = 0.69314718056; (2) ladder reads — 'after 3 half lives what remains?' (0.125), 'what percent decayed after 2?' (75 percent); (3) activity — A = λN with the 1-g radium register 3.65658e10 Bq and the curie 3.7e10 Bq; (4) ages — t = T½ × ln(A₀/A)/ln2. The mean life τ = 1.4427·T½ and its e⁻¹ = 0.36787944 read are the sneak questions. Drill the moves, quote the register, name the gap if the options wobble." },
    { kind: 'terms', items: [
      { term: 'radioactive decay', def: 'a nucleus transforms spontaneously by emitting radiation; the 1902 Rutherford-Soddy law says the batch fades by equal fractions in equal times' },
      { term: 'decay constant λ', def: 'the per atom, per second decay probability — the isotope fingerprint, blind to age, batch size, temperature and pressure; λ = ln2/T½' },
      { term: 'half life T½', def: 'the time for half the batch to decay; after n of them, N/N₀ = 0.5ⁿ (the ladder: 0.5, 0.25, 0.125, 0.0625)' },
      { term: 'mean life τ', def: 'the average wait per atom: τ = 1/λ = T½/ln2 ≈ 1.4427·T½; at one mean life the survival read is e⁻¹ = 0.36787944' },
      { term: 'activity A', def: 'the decays per second of the batch: A = λN; it fades by the same exponential as N, so A/A₀ = N/N₀' },
      { term: 'becquerel and curie', def: '1 Bq = 1 decay per second; the 1910 curie = 3.7e10 Bq — about 1.17 percent above the fresh 1-g radium ledger of 3.65658e10 Bq, the gap named' },
      { term: 'radiocarbon dating', def: 'living carbon holds the 1.2e-12 isotope ratio (0.23078 Bq/g engine, 0.226 standard); after death the stock decays, and the surviving fraction reads the age' },
      { term: 'the geology asymmetry', def: 'λ(U-235)/λ(U-238) = 6.3432: U-235 decays about six times faster, giving rocks two independent clocks that cross-check over billions of years' },
    ] },
    { kind: 'quiz', title: 'Quick check — five tosses of the coin', items: [
      {
        q: 'A freshly sealed cobalt-60 source and a twin sealed ten years ago sit side by side. What differs between them?',
        options: [
          'the older source has a larger decay constant λ',
          'the older source decays faster per atom',
          'nothing at all differs — the two are identical in every way',
          'only the atom count N differs: λ and T½ are the isotope fingerprint, so the older twin just makes fewer clicks per second',
          'the older source has a larger activity per atom',
        ],
        answer: 3,
        explain: 'The per atom odds λ = ln2/T½ never change with age — no atom ages, so options 1, 2 and 5 are the tired-atom trap. Option 3 overreaches: the two sources are NOT identical, because ten years of decay thinned the older batch, so its activity A = λN is lower. What survives unchanged is the fingerprint; what changed is the crowd.',
      },
      {
        q: 'After exactly ONE mean life τ = 1/λ, what fraction of the starting batch remains?',
        options: [
          'exactly one half, 0.5',
          'one quarter, 0.25',
          '0.632 — the share that has decayed',
          '0.75 — two half lives worth',
          'e⁻¹ = 0.36787944, about 36.79 percent',
        ],
        answer: 0,
        explain: 'At t = τ the law reads N/N₀ = exp(−λτ) = exp(−1) = 0.36787944, so option 4 is correct and the rest are classic confusions: 0.5 belongs to the HALF life (which is 1.4427 times SHORTER than the mean life), 0.25 to two half lives, 0.75 to nothing at all here, and 0.632 is the DECAYED share at one mean life, not the surviving one.',
      },
      {
        q: 'A sample has sat for exactly 4 half lives. What percent of it has decayed?',
        options: [
          '50 percent',
          '75 percent',
          '87.5 percent',
          '6.25 percent',
          '93.75 percent',
        ],
        answer: 4,
        explain: 'Four halvings leave 0.5⁴ = 0.0625 of the batch, so the decayed share is 1 − 0.0625 = 0.9375 = 93.75 percent. Option 3 quotes what REMAINS, not what went; 87.5 percent belongs to three half lives and 75 percent to two; 50 percent is one. The exam traps exactly this remains-versus-decayed flip.',
      },
      {
        q: 'The 1910 curie was fixed at 3.7e10 decays per second for one gram of radium-226. What does the fresh ledger read for that same gram?',
        options: [
          'exactly 3.7e10 Bq — the register still holds to the digit',
          'about 7.4e10 Bq, double the old register',
          'about 1.8e10 Bq, half the old register',
          'about 3.0e10 Bq, a fifth short',
          '3.65658e10 Bq — a named shortfall of 1.1749 percent against the curie',
        ],
        answer: 4,
        explain: 'The fresh division runs N = 2.6644e21 atoms per gram and λ = 1.37278e-11 per second, giving 3.66e10 Bq to three figures — the register print 3.65658e10 Bq. That sits 1.1749 percent under the 1910 value, because the curie was set on crude mass estimates. Options 1 to 3 invent gaps of zero, plus or minus a factor of two that no ledger supports.',
      },
      {
        q: 'A wood shard measures one quarter of the living carbon-14 activity. How old is the wood?',
        options: [
          '5730 years',
          '2865 years',
          '11460 years',
          '22920 years',
          '5752.9 years',
        ],
        answer: 2,
        explain: 'One quarter is 0.5², which takes TWO halvings, so the age is 2 × 5730 = 11460 years. Option 1 is the read for HALF the living activity and option 4 for one sixteenth; option 2 halves the half life, which no rung of the ladder does; option 5 is the read for the specific 0.115 Bq/g shard of the worked example, not for a quarter.',
      },
    ] },
    { kind: 'exercises', title: 'Exercises — the decay-law register', sets: [
      { level: 'L1', questions: [
        {
          q: 'In one plain sentence each: what does the decay constant λ measure for a single atom, and what does it NOT depend on?',
          solution: [
            'Sol. Split the measure from the dependence.',
            'Take the measure: λ is the per atom, per second probability of decay — the odds one overweight nucleus carries for each second it lives.',
            'Now, the scale check: Ra-226 carries λ = 1.37278e-11 per second, which is 4.33217e-4 per year — about 4 atoms in every 10,000 take the plunge each year.',
            'Now, the NOT list: λ does not depend on the atom age, the batch size N, the temperature, or the pressure.',
            'Check the split: age and batch size change how many atoms are LEFT, never the odds each survivor carries — λ is the isotope fingerprint.',
            'Hence λ measures the fixed per atom per second decay odds, and it depends on the isotope alone.',
          ],
          answer: 'λ = the per atom, per second decay probability — fixed by the isotope, blind to age, batch size, temperature and pressure',
        },
        {
          q: 'Two identical radium-226 sources: one fresh, one ten times older. Explain why neither source ages the way a battery does, and state the one thing that does differ between them.',
          solution: [
            'Sol. Split the lottery from the bookkeeping.',
            'Take the lottery: every Ra-226 nucleus carries the same 1.37278e-11 per second odds from its first second to its last — decay is a coin toss, not a wearing out.',
            'Now, the battery contrast: a battery ages because its chemistry drains; a nucleus has no memory and no clock inside it that reads elapsed time.',
            'Now, what does differ: the older source has fewer atoms left — after ten half lives only 0.5¹⁰ = 9.77e-4 of the crowd survives.',
            'Check the consequence: with the crowd thinned by a factor of 1024, the activity A = λN is 1024 times smaller — same odds, smaller chorus.',
            'Hence nothing about each atom ages; the older source simply holds fewer atoms and clicks 1024 times less per gram.',
          ],
          answer: 'no atom ages — the older source just holds 9.77e-4 of the crowd (1024 times fewer atoms), so A = λN is 1024 times smaller',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'A detector film starts with N₀ carrier atoms. Reading ONLY the half-life ladder, what fraction remains after 3 half lives, and what percent has decayed?',
          solution: [
            'Sol. Split the ladder read from the percent.',
            'Take the ladder: each half life keeps half of whatever is there, so three of them keep 0.5 × 0.5 × 0.5 = 0.5³.',
            'Now, the read: 0.5³ = 0.125 — one eighth of the batch survives.',
            'Now, the decayed share: 1 − 0.125 = 0.875, which is 87.5 percent.',
            'Check the trap: 87.5 percent is NOT 3 × 50 percent — the halvings compound on what is left, they do not add.',
            'Hence 0.125 remains and 87.5 percent has decayed after 3 half lives.',
          ],
          answer: 'N/N₀ = 0.125 (one eighth) remains; 87.5 percent decayed — the halvings compound, they never add',
        },
        {
          q: 'Show that after 2 half lives exactly 75 percent of a sample has decayed, and explain why the surviving 25 percent does not all decay in the following instant.',
          solution: [
            'Sol. Split the compounding from the lottery.',
            'Take the two halvings: after one half life the fraction left is 0.5; after two it is 0.5 × 0.5 = 0.25.',
            'Now, the decayed share: 1 − 0.25 = 0.75 — exactly 75 percent gone, engine-checked.',
            'Now, the lottery clause: the surviving quarter is not a tired remnant — each survivor carries the SAME per second odds λ it always carried.',
            'Check the odds: a half life later exactly half of THAT quarter goes — the batch halves again, it never fires all at once.',
            'Hence 75 percent decayed after 2 half lives, and the surviving quarter keeps tossing its unbiased-by-time coin.',
          ],
          answer: '0.5² = 0.25 remains, so 1 − 0.25 = 75 percent decayed; the survivors carry the same odds as ever, so they halve again — never vanish at once',
        },
        {
          q: 'Compute the surviving fraction after exactly ONE MEAN LIFE τ = 1/λ, and give the percent to two decimal places.',
          solution: [
            'Sol. Split the substitution from the read.',
            'Take the law: N/N₀ = exp(−λt), and at one mean life t = τ = 1/λ.',
            'Now, the exponent: −λt = −λ × (1/λ) = −1 — the λ cancels clean, for every isotope at once.',
            'Now, the read: N/N₀ = e⁻¹ = 0.36787944.',
            'Check the percent: 0.36787944 × 100 = 36.79 percent to two decimals.',
            'Hence one mean life leaves e⁻¹ = 0.36787944 of the batch — 36.79 percent, far past the halfway point.',
          ],
          answer: 'N/N₀ = e⁻¹ = 0.36787944 — 36.79 percent survives at one mean life, because τ is the AVERAGE wait, not the halfway mark',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'exam-style (JEE Main register): The half-life of radium-226 is 1600 y and one Julian year is 3.1557600e7 s. Compute the decay constant λ in per second units and quote the register value.',
          solution: [
            'Sol. Split the clock from the constant.',
            'Take the seconds: T½ = 1600 × 3.1557600e7 s = 5.049216e10 s.',
            'Now, the conversion: λ = ln2/T½ = 0.69314718056/5.049216e10.',
            'Now, the division: λ = 1.37278e-11 per second — the register value, engine-exact to six figures.',
            'Check the size: per year this is λ × 3.1557600e7 = 4.33217e-4 — about 4 decays in every 10,000 atoms each year, plausibly patient.',
            'Hence λ(Ra-226) = 1.37278e-11 per second.',
          ],
          answer: 'λ = ln2/T½ = 0.69314718056/5.049216e10 s = 1.37278e-11 per second (the register value)',
        },
        {
          q: 'The iodine-131 half-life is 8.0252 days. Compute λ in per second units and the mean life τ in days, quoting the register values.',
          solution: [
            'Sol. Split the day clock from the mean wait.',
            'Take the seconds: T½ = 8.0252 × 86400 s = 693377.28 s.',
            'Now, the constant: λ = ln2/T½ = 0.69314718056/693377.28 = 9.99668e-7 per second — the register value.',
            'Now, the mean life: τ = 1/λ = 1.0003e6 s, and 1.0003e6/86400 = 11.58 days.',
            'Check against the register: the pinned print is τ = 11.5786 days — the same 11.58 at four figures, and note τ = 1.4427 × 8.0252 as the law demands.',
            'Hence λ(I-131) = 9.99668e-7 per second and τ = 11.5786 days (register).',
          ],
          answer: 'λ = 9.99668e-7 per second; τ = 1/λ = 11.58 days — the register print 11.5786 d, and τ = 1.4427 × T½ holds',
        },
        {
          q: 'Radiocarbon half-life is 5730 y. Compute the decay constant λ in per second units (Julian year 3.1557600e7 s), and give λ per year so you can feel the odds.',
          solution: [
            'Sol. Split the per second value from the per year feel.',
            'Take the seconds: T½ = 5730 × 3.1557600e7 s = 1.80825048e14 s.',
            'Now, the constant: λ = ln2/T½ = 0.69314718056/1.80825048e14 = 3.83330e-12 per second — the register value.',
            'Now, the per year odds: λ × 3.1557600e7 = ln2/5730 = 1.20968e-4 per year.',
            'Check the feel: 1.20968e-4 means about 1 atom in every 8300 takes the plunge each year — a slow, steady siphon.',
            'Hence λ(C-14) = 3.83330e-12 per second, or 1.20968e-4 per year.',
          ],
          answer: 'λ = 3.83330e-12 per second (register) = 1.20968e-4 per year — about 1 atom in 8300 each year',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'exam-style (NEET register): Work the one gram radium-226 ledger — from T½ = 1600 y and the AME2020 mass 226.0254098 u, find N per gram, then A, and quote the register activity.',
          solution: [
            'Sol. Split the crowd from the clicks.',
            'Take the crowd: N = 1 g/(226.0254098 u × 1.66053906660e-27 kg) = 2.6644e21 atoms — the register prints 2.664432e21.',
            'Now, the constant: λ = ln2/T½ = 0.69314718056/(1600 × 3.1557600e7 s) = 1.37278e-11 per second.',
            'Now, the clicks: A = λN = 1.37278e-11 × 2.6644e21 = 3.66e10 Bq to three figures.',
            'Check the register: the pinned ledger reads 3.65658e10 Bq — the same three figures, the named rounding.',
            'Hence one gram of Ra-226 clicks 3.66e10 times per second: the register value 3.65658e10 Bq.',
          ],
          answer: 'N = 2.6644e21 atoms (register 2.664432e21); A = 3.66e10 Bq fresh — the pinned register 3.65658e10 Bq',
        },
        {
          q: 'The 1910 curie was fixed at 3.7e10 decays per second for one gram of radium-226. By what percent does the register activity 3.65658e10 Bq fall short of it? Name the gap and its cause.',
          solution: [
            'Sol. Split the percent from the cause.',
            'Take the gap: 3.65658e10 − 3.7e10 = −0.04342e10 Bq.',
            'Now, the percent: −0.04342e10/3.7e10 × 100 = −1.17 percent to three figures.',
            'Now, the register: the pinned gap is −1.1749 percent — the fresh division says −1.15 percent, a named rounding on a named rounding.',
            'Check the cause: the 1910 crew set the curie on crude mass estimates; today the AME2020 mass 226.0254098 u prices the same gram a whisker lower.',
            'Hence the shortfall is 1.17 percent (register −1.1749 percent), the honest gap every book names and no exam hides.',
          ],
          answer: '(3.65658e10 − 3.7e10)/3.7e10 = −1.17 percent — the pinned register gap −1.1749 percent, born of the 1910 crude mass estimates',
          figures: [{ svg: m6CSolCurie(), caption: 'The gap, drawn to scale: the engine register bar of 3.65658e10 Bq against the 1910 curie bar of 3.7e10 Bq — 1.1749 percent of missing bar.' }],
        },
        {
          q: 'Compute the specific activity of PURE carbon-14 per gram: take the atoms per gram from the AME2020 mass 14.0032419884 u, multiply by λ = 3.83330e-12 per second, and quote the register value and the safety register beside it.',
          solution: [
            'Sol. Split the crowd from the specific activity.',
            'Take the crowd: N = 1 g/(14.0032419884 u × 1.66053906660e-27 kg) = 4.30053e22 atoms per gram.',
            'Now, the clicks: A = λN = 3.83330e-12 × 4.30053e22 = 1.6485e11 Bq/g to five figures.',
            'Now, the register: the pinned print is 1.64939e11 Bq/g — the same five-figure story within the register tolerance.',
            'Check the safety shelf: the safety-data register rounds to 1.65e11 Bq/g, and the pinned print sits just 0.037 percent under it.',
            'Hence pure C-14 clicks at 1.64939e11 Bq/g (register) — 1.65e11 on the safety shelf, a hundred billion reasons to keep it jarred.',
          ],
          answer: 'N = 4.30053e22 atoms per gram; A = 1.64939e11 Bq/g (register, fresh division 1.6485e11) — 0.037 percent under the safety register 1.65e11 Bq/g',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'exam-style (JEE Main register): Charcoal from an ancient hearth measures 0.115 Bq/g of carbon-14 activity. Living carbon carries A₀ = 0.2306379 Bq/g on the engine ledger. Compute the age of the wood.',
          solution: [
            'Sol. Split the survival ratio from the age.',
            'Take the ratio: A₀/A = 0.2306379/0.115 = 2.0055 — just over one halving.',
            'Now, the logarithm: ln(2.0055) = 0.6959, just over ln 2 = 0.69314718056.',
            'Now, the clock: t = T½ × ln(A₀/A)/ln2 = 5730 × 0.6959/0.69314718056.',
            'Now, the division: 0.6959/0.69314718056 = 1.0040, so t = 5730 × 1.0040 = 5752.9 years.',
            'Check the sense: 0.115 is a hair under half of 0.2306, so the clock must sit a hair past one half life — 5752.9 does.',
            'Hence the hearth burned about 5752.9 years ago.',
          ],
          answer: 't = 5730 × ln(2.0055)/ln 2 = 5752.9 y — just past one half life, because the shard kept just under half its living activity',
          figures: [{ svg: m6CSolShard(), caption: 'The shard read: the ringed dot at 5752.9 years sits just past the 5730-year half-life tick on the dating timeline.' }],
        },
        {
          q: 'exam-style (NEET register): A patient receives a dose of iodine-131, whose half-life is 8.0252 days. What fraction of the dose remains after 24 days, and after 48 days? Quote the register fractions and say what they mean for the washout.',
          solution: [
            'Sol. Split the two reads from their meaning.',
            'Take the first window: 24 days is 24/8.0252 = 2.9906 half lives, so the fraction left is 0.5 raised to the 2.9906 power.',
            'Now, the read: 0.5 to the 2.9906 power = 0.12582 — the register fraction, 12.58 percent of the dose.',
            'Now, the second window: 48 days is double the time, so the fraction squares: 0.12582² = 0.01583.',
            'Check the meaning: after six weeks only 1.58 percent of the dose remains — the scout has scanned the thyroid and then left the building.',
            'Hence 0.12582 remains at 24 days and 0.01583 at 48 days — the washout the clinic counts on.',
          ],
          answer: 'after 24 d: 0.12582 remains (12.58 percent); after 48 d: 0.01583 remains (1.58 percent) — the dose scans, then washes out',
          figures: [{ svg: m6CSolWashout(), caption: 'The washout to scale: 0.12582 of the dose after 24 days, 0.01583 after 48 days, against the dashed half-dose line.' }],
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Derive the mean life τ = 1/λ from the decay law, then show τ = T½/ln2 and prove the 1.4427 factor. Where does the e⁻¹ read come from?',
          solution: [
            'Sol. Split the average from the factor.',
            'Take the averaging setup: the surviving atoms at time t number N₀ exp(−λt), and in a short window dt the batch loses λN₀ exp(−λt) atoms whose lifetime was t.',
            'Now, the average: τ = (integral of t × λ exp(−λt) dt from 0 to ∞) = 1/λ — integration by parts, the exponential hands the answer over.',
            'Now, the half-life bridge: λ = ln2/T½, so τ = 1/λ = T½/ln2.',
            'Now, the factor: 1/ln2 = 1/0.69314718056 = 1.4426950408889634 — quoted as 1.4427, the mean life runs 44 percent longer than the half life.',
            'Check the read: at t = τ the law gives N/N₀ = exp(−λτ) = exp(−1) = 0.36787944 — the average wait is NOT the halfway point.',
            'Hence τ = 1/λ = T½/ln2 = 1.4427 × T½, and one mean life leaves 36.79 percent alive.',
          ],
          answer: 'τ = (integral of t λ exp(−λt) dt) = 1/λ = T½/ln2 = 1.4426950408889634 × T½ (quote 1.4427); at t = τ, N/N₀ = e⁻¹ = 0.36787944',
        },
        {
          q: 'The geology register pins λ(U-235)/λ(U-238) = 6.3432 with T½(U-238) = 4.468e9 y and T½(U-235) = 7.04e8 y. Show why the ratio equals T½(238)/T½(235), verify it, and explain what the asymmetry does for rock clocks.',
          solution: [
            'Sol. Split the ratio law from its job.',
            'Take the ratio law: both lambdas share the same ln2 numerator, so λ₂₃₅/λ₂₃₈ = (ln2/T½₂₃₅)/(ln2/T½₂₃₈) = T½₂₃₈/T½₂₃₅ — the half lives swap.',
            'Now, the division: 4.468e9/7.04e8 = 6.347 to four figures.',
            'Now, the register: the pinned print is 6.3432 — the same six-and-a-bit ratio, a named rounding at the fifth figure.',
            'Check the job: because U-235 decays about six times faster, old rocks have burned most of their U-235 while U-238 mostly survives — two clocks in one stone.',
            'Now, the cross-check: each uranium chain crawls down to its own lead isotope, so the two lead reads must agree — and when they do, the age is trusted across billions of years.',
            'Hence the ratio 6.3432 (register) is why geology can date rocks twice over and catch any clock that lies.',
          ],
          answer: 'λ₂₃₅/λ₂₃₈ = T½(238)/T½(235) = 4.468e9/7.04e8 = 6.347 (register print 6.3432): U-235 decays about six times faster, giving rocks two independent lead clocks that cross-check over Gyr',
        },
      ] },
    ] },
  ],
}

export { lessonMod6C }
