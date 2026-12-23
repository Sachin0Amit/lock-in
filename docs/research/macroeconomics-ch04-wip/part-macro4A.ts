import type { Lesson } from '../../../src/data/library/types'

/**
 * part-macro4A.ts — part file for MACROECONOMICS lesson 4.1
 * "IS Derived" (RUN 46 wave 1, seat A of the four-seat chapter-4 swarm).
 *
 * The lesson: how the goods market, threaded through the interest rate,
 * becomes the IS curve — the investment schedule I = 550 − 25r feeding
 * the Keynesian cross; the equilibrium ladder solved line by line into
 * Y = 3600 − 100r; autonomous spending A = 900 and the intercept 4 × 900;
 * the slope anatomy −mult·d = −4 × 25 = −100; the goods-market cross at
 * r = 8 landing on the joint equilibrium (8, 2800); fiscal shifts of the
 * whole schedule (ΔG right, ΔT left); the leakage-injection identity
 * S + T = I + G = 650 at the cross; the exam corner.
 *
 * World V (pinned, shared spine with lessons 4.2-4.4; recomputed in
 * v-macro4A.ts): C = 200 + 0.75(Y − T); T = 200; I = 550 − 25r;
 * G = 300; L = 0.5Y − 50r; M/P = 1000; multiplier 4. A = 900;
 * IS: Y = 3600 − 100r; table r = 0/4/8/12/16 → Y = 3600/3200/2800/2400/2000;
 * at (8, 2800): C = 2150, I = 350, C+I+G = 2800, S+T = 650 = I+G.
 * Exercise worlds: V2 (b = 0.8, mult 5, A = 890 → 4450 − 125r) and
 * V3 (t = 0.2, mult 2.5 → 2625 − 62.5r).
 * Palette = macro4A (vivid warm table only — no blue/indigo); helpers
 * prefixed macro4A so sibling seats B/C/D cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (COMMON_SPEC warm-hue table — no blue/indigo)  */
/* ------------------------------------------------------------------ */
const macro4A = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff',
} as const
const macro4AFONT = 'system-ui, sans-serif'

/* ------------------------------------------------------------------ */
/* macro4A SVG helpers (plain text only inside <text> — no $, no TeX;  */
/* negatives use the Unicode minus U+2212; strokes >= 1.2)             */
/* ------------------------------------------------------------------ */
const macro4AR = (v: number): number => Math.round(v * 10) / 10

const macro4ASvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${macro4AR(w)} ${macro4AR(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${macro4AFONT}">${body}</svg>`

const macro4ATxt = (
  x: number, y: number, s: string,
  size = 12.5, color: string = macro4A.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${macro4AR(x)}" y="${macro4AR(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro4ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = macro4A.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${macro4AR(x1)}" y1="${macro4AR(y1)}" x2="${macro4AR(x2)}" y2="${macro4AR(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro4ADot = (x: number, y: number, color: string = macro4A.ink, r = 3.6): string =>
  `<circle cx="${macro4AR(x)}" cy="${macro4AR(y)}" r="${r}" fill="${color}"/>`

const macro4ARect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${macro4AR(x)}" y="${macro4AR(y)}" width="${macro4AR(w)}" height="${macro4AR(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

const macro4AArrow = (x1: number, y1: number, x2: number, y2: number, color: string = macro4A.conn, w = 2.2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hl = 8
  const hx = x2 - hl * Math.cos(ang)
  const hy = y2 - hl * Math.sin(ang)
  const px = 3.6 * Math.sin(ang)
  const py = -3.6 * Math.cos(ang)
  const head = `${macro4AR(x2)},${macro4AR(y2)} ${macro4AR(hx + px)},${macro4AR(hy + py)} ${macro4AR(hx - px)},${macro4AR(hy - py)}`
  return `<line x1="${macro4AR(x1)}" y1="${macro4AR(y1)}" x2="${macro4AR(hx)}" y2="${macro4AR(hy)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${head}" fill="${color}"/>`
}

const macro4APill = (x: number, y: number, label: string, color: string = macro4A.teal, size = 10.5, fill: string = macro4A.white): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return `<rect x="${macro4AR(x)}" y="${macro4AR(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${color}" stroke-width="1.6"/>` +
    `<text x="${macro4AR(x + w / 2)}" y="${macro4AR(y + h / 2 + size * 0.36)}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600">${label}</text>`
}

const macro4ABadge = (cx: number, cy: number, digit: string, color: string = macro4A.mid): string =>
  `<circle cx="${macro4AR(cx)}" cy="${macro4AR(cy)}" r="9" fill="${macro4A.tintA}" stroke="${color}" stroke-width="2"/>` +
  `<text x="${macro4AR(cx)}" y="${macro4AR(cy + 3.9)}" font-size="11" fill="${macro4A.ink}" text-anchor="middle" font-weight="700">${digit}</text>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* shared plane maps for the IS figures: Y in [1800,4000], r in [0,20]  */
const macro4AX = (Y: number): number => 80 + 0.2454545 * (Y - 1800)
const macro4AY = (r: number): number => 360 - 15.5 * r

/* F1 — the IS schedule: Y = 3600 − 100r with the five table points    */
const macro4AFig1 = (): string => {
  const p: string[] = []
  p.push(macro4ARect(8, 8, 664, 414, macro4A.white, macro4A.structure, 1.4, 10))
  p.push(macro4ATxt(340, 30, 'the IS schedule — Y = 3600 − 100r (r in percent points)', 13, macro4A.ink, 'middle', '700'))
  // vertical gridlines + Y ticks
  for (const Y of [2000, 2400, 2800, 3200, 3600]) {
    p.push(macro4ALine(macro4AX(Y), 50, macro4AX(Y), 360, macro4A.grid, 1.3, '2 5'))
    p.push(macro4ATxt(macro4AX(Y), 376, String(Y), 10.5, macro4A.tealInk))
  }
  // r ticks
  for (const r of [0, 4, 8, 12, 16, 20]) {
    p.push(macro4ATxt(68, macro4AY(r) + 4, String(r), 10.5, macro4A.tealInk, 'end'))
    p.push(macro4ALine(75, macro4AY(r), 80, macro4AY(r), macro4A.ink, 1.4))
  }
  p.push(macro4ATxt(46, 364, '0', 10.5, macro4A.tealInk, 'end'))
  // axes
  p.push(macro4ALine(80, 50, 80, 360, macro4A.ink, 2))
  p.push(macro4ALine(80, 360, 620, 360, macro4A.ink, 2))
  p.push(macro4ATxt(86, 88, 'interest rate r (%)', 11.5, macro4A.ink, 'start', '700'))
  p.push(macro4ATxt(90, 413, 'aggregate income Y', 11.5, macro4A.ink, 'start', '700'))
  // the IS line from (3600, r=0) to (2000, r=16)
  p.push(macro4ALine(macro4AX(3600), macro4AY(0), macro4AX(2000), macro4AY(16), macro4A.accent, 2.6))
  // the five table points
  const pts: Array<[number, number]> = [[0, 3600], [4, 3200], [8, 2800], [12, 2400], [16, 2000]]
  for (const [r, Y] of pts) p.push(macro4ADot(macro4AX(Y), macro4AY(r), macro4A.accent, 4.2))
  // value labels 3600 / 2800 / 2000 in accent
  p.push(macro4ATxt(macro4AX(3600), 392, '3600', 11, macro4A.accent, 'middle', '700'))
  p.push(macro4ATxt(macro4AX(2800), 392, '2800', 11, macro4A.accent, 'middle', '700'))
  p.push(macro4ATxt(macro4AX(2000), 392, '2000', 11, macro4A.accent, 'middle', '700'))
  // intercept leader + point pill at the joint equilibrium
  p.push(macro4ALine(macro4AX(3600), macro4AY(0), macro4AX(3600), 360, macro4A.accent, 1.2, '4 4'))
  p.push(macro4ATxt(macro4AX(3600) - 12, macro4AY(0) - 8, 'intercept 3600 = 4 × 900', 10.5, macro4A.accent, 'end', '700'))
  p.push(macro4APill(macro4AX(2800) - 66, macro4AY(8) + 10, 'r = 8 → Y = 2800', macro4A.teal, 10.5))
  p.push(macro4ALine(macro4AX(2800), macro4AY(8), macro4AX(2800), macro4AY(8) + 9, macro4A.tealInk, 1.2))
  // slope tag
  p.push(macro4ATxt(240, 130, 'slope −100 per point of r', 10.5, macro4A.warn, 'middle', '700'))
  return macro4ASvg(680, 430, 'The IS schedule: the downward line Y = 3600 − 100r with the five table points at r 0, 4, 8, 12 and 16 giving income 3600, 3200, 2800, 2400 and 2000', p.join(''))
}

/* F2 — the goods-market cross at r = 8: AE = 700 + 0.75Y vs 45°       */
const macro4AFig2 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.175 * Y
  const Yv = (v: number): number => 360 - 0.09375 * v
  p.push(macro4ARect(8, 8, 664, 414, macro4A.white, macro4A.structure, 1.4, 10))
  p.push(macro4ATxt(340, 30, 'the goods-market cross at r = 8 — planned spending 700 + 0.75Y meets income at 2800', 13, macro4A.ink, 'middle', '700'))
  for (const Y of [800, 1600, 2400, 3200]) {
    p.push(macro4ALine(X(Y), 40, X(Y), 360, macro4A.grid, 1.3, '2 5'))
    p.push(macro4ATxt(X(Y), 376, String(Y), 10.5, macro4A.tealInk))
  }
  p.push(macro4ATxt(60, 376, '0', 10.5, macro4A.tealInk))
  p.push(macro4ALine(70, 40, 70, 360, macro4A.ink, 2))
  p.push(macro4ALine(70, 360, 630, 360, macro4A.ink, 2))
  p.push(macro4ATxt(88, 54, 'planned spending', 11.5, macro4A.ink, 'start', '700'))
  p.push(macro4ATxt(90, 413, 'income Y', 11.5, macro4A.ink, 'start', '700'))
  // the two lines
  p.push(macro4ALine(70, Yv(0), 630, Yv(3200), macro4A.teal, 2.2, '7 5'))
  p.push(macro4ALine(70, Yv(700), 630, Yv(3100), macro4A.accent, 2.6))
  // crossing E + dashed guides
  p.push(macro4ALine(X(2800), Yv(2800), X(2800), 360, macro4A.ink, 1.4, '4 4'))
  p.push(macro4ALine(70, Yv(2800), X(2800), Yv(2800), macro4A.ink, 1.4, '4 4'))
  p.push(macro4ADot(X(2800), Yv(2800), macro4A.accent, 4.6))
  p.push(macro4ATxt(X(2800) + 14, Yv(2800) - 8, 'E', 12, macro4A.accent, 'middle', '700'))
  p.push(macro4ATxt(X(2800), 392, '2800', 11, macro4A.accent, 'middle', '700'))
  p.push(macro4ATxt(58, Yv(2800) + 4, '2800', 10.5, macro4A.accent, 'end', '700'))
  // line labels
  p.push(macro4ATxt(340, 290, '45° line (planned spending = income)', 11, macro4A.tealInk, 'middle', '700'))
  p.push(macro4ATxt(140, 224, 'C+I+G at r = 8:', 11, macro4A.accent, 'middle', '700'))
  p.push(macro4ATxt(140, 240, '700 + 0.75Y', 11, macro4A.accent, 'middle', '700'))
  // intercept tag
  p.push(macro4ATxt(110, 255, '700 = A(8)', 10.5, macro4A.conn, 'start', '700'))
  p.push(macro4ADot(70, Yv(700), macro4A.conn, 3.2))
  return macro4ASvg(680, 430, 'The goods-market cross at interest rate 8: the planned-spending line 700 + 0.75Y crosses the 45-degree line at income 2800, the point E', p.join(''))
}

/* F3 — the fiscal shift pair: 3600 − 100r and 4000 − 100r             */
const macro4AFig3 = (): string => {
  const p: string[] = []
  p.push(macro4ARect(8, 8, 664, 414, macro4A.white, macro4A.structure, 1.4, 10))
  p.push(macro4ATxt(340, 30, 'a fiscal push shifts IS right: ΔG = +100 moves the intercept 3600 → 4000', 13, macro4A.ink, 'middle', '700'))
  for (const Y of [2000, 2400, 2800, 3200, 3600, 4000]) {
    p.push(macro4ALine(macro4AX(Y), 50, macro4AX(Y), 360, macro4A.grid, 1.3, '2 5'))
    p.push(macro4ATxt(macro4AX(Y), 376, String(Y), 10.5, macro4A.tealInk))
  }
  for (const r of [0, 4, 8, 12, 16]) p.push(macro4ATxt(68, macro4AY(r) + 4, String(r), 10.5, macro4A.tealInk, 'end'))
  p.push(macro4ALine(80, 50, 80, 360, macro4A.ink, 2))
  p.push(macro4ALine(80, 360, 620, 360, macro4A.ink, 2))
  p.push(macro4ATxt(96, 62, 'r (%)', 11.5, macro4A.ink, 'start', '700'))
  p.push(macro4ATxt(90, 413, 'aggregate income Y', 11.5, macro4A.ink, 'start', '700'))
  // the two parallel IS lines
  p.push(macro4ALine(macro4AX(3600), macro4AY(0), macro4AX(2000), macro4AY(16), macro4A.teal, 2.4))
  p.push(macro4ALine(macro4AX(4000), macro4AY(0), macro4AX(2400), macro4AY(16), macro4A.accent, 2.6))
  p.push(macro4ATxt(230, 150, 'IS: 3600 − 100r', 11, macro4A.tealInk, 'middle', '700'))
  p.push(macro4ALine(282, 153, 470, 230, macro4A.tealInk, 1.2))
  p.push(macro4ATxt(230, 170, 'IS′: 4000 − 100r', 11, macro4A.accent, 'middle', '700'))
  p.push(macro4ALine(284, 173, 500, 240, macro4A.accent, 1.2))
  // the intercept arrow 3600 → 4000
  p.push(macro4AArrow(macro4AX(3600) + 4, 348, macro4AX(4000) - 4, 348, macro4A.conn, 2.4))
  p.push(macro4ATxt((macro4AX(3600) + macro4AX(4000)) / 2, 338, '+400 = 4 × 100', 11, macro4A.conn, 'middle', '700'))
  // the horizontal displacement at r = 8
  p.push(macro4ALine(macro4AX(2800), macro4AY(8), macro4AX(3200), macro4AY(8), macro4A.warn, 1.4, '5 4'))
  p.push(macro4ADot(macro4AX(2800), macro4AY(8), macro4A.teal, 4))
  p.push(macro4ADot(macro4AX(3200), macro4AY(8), macro4A.accent, 4))
  p.push(macro4ATxt((macro4AX(2800) + macro4AX(3200)) / 2, macro4AY(8) - 10, 'same r, Y up 400', 10.5, macro4A.warn, 'middle', '700'))
  p.push(macro4APill(96, 132, 'ΔG = +100', macro4A.mid, 10.5))
  return macro4ASvg(680, 430, 'The IS shift pair: government spending up 100 shifts the schedule from Y = 3600 − 100r to Y = 4000 − 100r, a parallel right move of 400 at every interest rate', p.join(''))
}

/* F4 — slope anatomy: the two arms and the Δr = 1 cascade             */
const macro4AFig4 = (): string => {
  const p: string[] = []
  p.push(macro4ARect(8, 8, 664, 414, macro4A.white, macro4A.structure, 1.4, 10))
  p.push(macro4ATxt(340, 30, 'slope anatomy: −mult·d = −(4 × 25) = −100 — two arms, one product', 13, macro4A.ink, 'middle', '700'))
  // the two arms
  p.push(macro4ARect(40, 52, 250, 66, macro4A.tintA, macro4A.conn, 2, 8))
  p.push(macro4ATxt(165, 78, 'multiplier arm', 11.5, macro4A.ink, 'middle', '700'))
  p.push(macro4ATxt(165, 100, '1/(1 − 0.75) = 4', 12, macro4A.conn, 'middle', '700'))
  p.push(macro4ATxt(306, 94, '×', 16, macro4A.ink, 'middle', '700'))
  p.push(macro4ARect(322, 52, 250, 66, macro4A.tintB, macro4A.accent, 2, 8))
  p.push(macro4ATxt(447, 78, 'interest-sensitivity arm', 11.5, macro4A.ink, 'middle', '700'))
  p.push(macro4ATxt(447, 100, 'd = 25 per point of r', 12, macro4A.accent, 'middle', '700'))
  // the product bar
  p.push(macro4ARect(100, 136, 480, 40, macro4A.white, macro4A.warn, 2.2, 8))
  p.push(macro4ATxt(340, 162, 'slope of IS = −(multiplier × interest arm) = −(4 × 25) = −100', 12, macro4A.warn, 'middle', '700'))
  // the cascade: Δr = 1 → ΔI = −25 → rounds −18.75, −14.06, −10.55 …
  p.push(macro4ATxt(340, 204, 'the chain behind the slope: r up 1 point → I down 25, then the multiplier stretches it', 11.5, macro4A.ink, 'middle', '700'))
  const rows: Array<[string, number, string]> = [
    ['round 1', 25, '−25'],
    ['round 2', 18.75, '−18.75'],
    ['round 3', 14.06, '−14.06'],
    ['round 4', 10.55, '−10.55'],
  ]
  const baseX = 520
  rows.forEach(([name, v, tag], i) => {
    const y = 218 + i * 28
    const w = v * 3.5
    p.push(macro4ARect(baseX - w, y, w, 20, macro4A.white, macro4A.teal, 1.6, 4))
    p.push(macro4ATxt(baseX - w - 8, y + 15, name, 10.5, macro4A.tealInk, 'end'))
    p.push(macro4ATxt(baseX + 12, y + 15, tag, 10.5, macro4A.ink, 'start', '700'))
  })
  p.push(macro4ATxt(baseX - 8, 334, '… shrinking by 0.75 each round', 10.5, macro4A.tealInk, 'end'))
  // total bar
  const ty = 342
  const tw = 100 * 3.5
  p.push(macro4ARect(baseX - tw, ty, tw, 26, macro4A.tintB, macro4A.accent, 2.2, 5))
  p.push(macro4ATxt(baseX - tw / 2, ty + 18, 'total ΔY = −100 per point of r', 11, macro4A.accent, 'middle', '700'))
  p.push(macro4ATxt(100, 356, 'the multiplier arm', 11, macro4A.ink, 'middle', '700'))
  p.push(macro4ATxt(100, 372, 'stretches the hit;', 11, macro4A.ink, 'middle', '700'))
  p.push(macro4ATxt(95, 388, 'the interest arm sizes it', 11, macro4A.ink, 'middle', '700'))
  return macro4ASvg(680, 430, 'Slope anatomy of the IS curve: the multiplier arm 4 times the interest-sensitivity arm 25 gives slope minus 100, shown with the shrinking spending cascade from minus 25 to a total of minus 100', p.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (on exercises L3b, L4b, L5a)                       */
/* ------------------------------------------------------------------ */

/* SF1 — the tax-parallel IS: 3600 − 100r → 3720 − 100r                */
const macro4ASF1 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 30 + 0.14 * (Y - 2000)
  const Yr = (r: number): number => 130 - 6 * r
  p.push(macro4ARect(6, 6, 328, 218, macro4A.white, macro4A.structure, 1.4, 8))
  p.push(macro4ATxt(170, 24, 'the tax cut shift: T 200 → 160', 12, macro4A.ink, 'middle', '700'))
  p.push(macro4ALine(X(3600), Yr(0), X(2000), Yr(16), macro4A.teal, 2.2))
  p.push(macro4ALine(X(3720), Yr(0), X(2120), Yr(16), macro4A.accent, 2.2))
  p.push(macro4ADot(X(2800), Yr(8), macro4A.teal, 3.4))
  p.push(macro4ADot(X(2920), Yr(8), macro4A.accent, 3.4))
  p.push(macro4ALine(X(2800), Yr(8), X(2920), Yr(8), macro4A.warn, 1.3, '4 3'))
  p.push(macro4ATxt(X(3600) - 4, Yr(0) + 16, '3600 − 100r', 10.5, macro4A.tealInk, 'middle', '700'))
  p.push(macro4ATxt(X(3720) + 8, Yr(0) + 30, '3720 − 100r', 10.5, macro4A.accent, 'middle', '700'))
  p.push(macro4ATxt(X(2920) + 40, Yr(8) - 6, 'at r = 8: 2800 → 2920', 10.5, macro4A.warn, 'start', '700'))
  // zoom number line on the intercepts
  const z = (Y: number): number => 40 + 1.3 * (Y - 3560)
  p.push(macro4ALine(40, 182, 300, 182, macro4A.ink, 1.6))
  p.push(macro4AArrow(z(3600), 182, z(3720), 182, macro4A.conn, 2))
  p.push(macro4ADot(z(3600), 182, macro4A.teal, 3.2))
  p.push(macro4ADot(z(3720), 182, macro4A.accent, 3.2))
  p.push(macro4ATxt(z(3600), 198, '3600', 10.5, macro4A.tealInk, 'middle', '700'))
  p.push(macro4ATxt(z(3720), 198, '3720', 10.5, macro4A.accent, 'middle', '700'))
  p.push(macro4ATxt((z(3600) + z(3720)) / 2, 172, '+120 = 4 × 0.75 × 40', 10.5, macro4A.conn, 'middle', '700'))
  p.push(macro4ATxt(170, 216, 'a tax cut of 40 lifts autonomous spending 30 and the intercept 120', 10.5, macro4A.ink, 'middle', '600'))
  return macro4ASvg(340, 230, 'Solution figure: the tax cut from 200 to 160 shifts the IS curve parallel right from Y = 3600 − 100r to Y = 3720 − 100r, a 120-unit intercept move', p.join(''))
}

/* SF2 — the V2 world: flatter IS at 4450 − 125r                       */
const macro4ASF2 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 30 + 0.1077 * (Y - 2000)
  const Yr = (r: number): number => 130 - 6 * r
  p.push(macro4ARect(6, 6, 328, 218, macro4A.white, macro4A.structure, 1.4, 8))
  p.push(macro4ATxt(170, 24, 'world V2: b = 0.8 flattens the IS', 12, macro4A.ink, 'middle', '700'))
  p.push(macro4ALine(X(3600), Yr(0), X(2000), Yr(16), macro4A.teal, 2.2))
  p.push(macro4ALine(X(4450), Yr(0), X(2450), Yr(16), macro4A.accent, 2.2))
  p.push(macro4ADot(X(2800), Yr(8), macro4A.teal, 3.4))
  p.push(macro4ADot(X(3450), Yr(8), macro4A.accent, 3.4))
  p.push(macro4ALine(X(2800), Yr(8), X(3450), Yr(8), macro4A.warn, 1.3, '4 3'))
  p.push(macro4ATxt(X(2800), Yr(8) - 8, '2800', 10.5, macro4A.tealInk, 'middle', '700'))
  p.push(macro4ATxt(X(3450), Yr(8) - 8, '3450', 10.5, macro4A.accent, 'middle', '700'))
  p.push(macro4ATxt(X(3600) - 30, Yr(0) + 16, 'V: 3600 − 100r', 10.5, macro4A.tealInk, 'middle', '700'))
  p.push(macro4ATxt(X(4450) - 8, Yr(0) + 30, 'V2: 4450 − 125r', 10.5, macro4A.accent, 'middle', '700'))
  p.push(macro4ATxt(170, 176, 'b 0.75 → 0.8: multiplier 4 → 5', 10.5, macro4A.ink, 'middle', '600'))
  p.push(macro4ATxt(170, 194, 'slope −100 → −125: same 25, stretched further', 10.5, macro4A.ink, 'middle', '600'))
  p.push(macro4ATxt(170, 212, 'at r = 8 the V2 economy is 650 richer: 3450', 10.5, macro4A.warn, 'middle', '700'))
  return macro4ASvg(340, 230, 'Solution figure: world V2 with marginal propensity 0.8 gives a flatter IS curve Y = 4450 − 125r, sitting 650 units right of the baseline at interest rate 8', p.join(''))
}

/* SF3 — the proportional-tax world V3: 2625 − 62.5r                   */
const macro4ASF3 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 30 + 0.12 * (Y - 1800)
  const Yr = (r: number): number => 130 - 6 * r
  p.push(macro4ARect(6, 6, 328, 218, macro4A.white, macro4A.structure, 1.4, 8))
  p.push(macro4ATxt(170, 24, 'world V3: the proportional tax t = 0.2', 12, macro4A.ink, 'middle', '700'))
  p.push(macro4ALine(X(3600), Yr(0), X(2000), Yr(16), macro4A.teal, 2.2))
  p.push(macro4ALine(X(2625), Yr(0), X(1875), Yr(12), macro4A.accent, 2.2))
  p.push(macro4ADot(X(2800), Yr(8), macro4A.teal, 3.4))
  p.push(macro4ADot(X(2125), Yr(8), macro4A.accent, 3.4))
  p.push(macro4ALine(X(2125), Yr(8), X(2800), Yr(8), macro4A.warn, 1.3, '4 3'))
  p.push(macro4ATxt(X(2800), Yr(8) - 8, '2800', 10.5, macro4A.tealInk, 'middle', '700'))
  p.push(macro4ATxt(X(2125), Yr(8) - 8, '2125', 10.5, macro4A.accent, 'middle', '700'))
  p.push(macro4ATxt(X(3600) - 40, Yr(0) + 16, 'V: 3600 − 100r', 10.5, macro4A.tealInk, 'middle', '700'))
  p.push(macro4ATxt(X(2625) + 6, Yr(0) + 16, 'V3: 2625 − 62.5r', 10.5, macro4A.accent, 'middle', '700'))
  p.push(macro4ATxt(170, 176, 'taxes now grow with income: the leak widens', 10.5, macro4A.ink, 'middle', '600'))
  p.push(macro4ATxt(170, 194, 'multiplier 4 → 2.5, slope −100 → −62.5', 10.5, macro4A.ink, 'middle', '600'))
  p.push(macro4ATxt(170, 212, 'steeper IS: each point of r buys only 62.5 of Y', 10.5, macro4A.warn, 'middle', '700'))
  return macro4ASvg(340, 230, 'Solution figure: world V3 with a proportional tax rate 0.2 gives a steeper IS curve Y = 2625 − 62.5r, pulling income at interest rate 8 down to 2125', p.join(''))
}

export const lessonMacro4A: Lesson = {
  id: 'macro-isl-is-derived',
  number: '4.1',
  title: 'IS Derived',
  concepts: [
    'the IS curve',
    'the investment schedule',
    'the goods-market equilibrium ladder',
    'the multiplier-slope bridge',
    'fiscal shifts of IS',
    'the leakage-injection identity',
  ],
  objectives: [
    'Build the IS curve from primitives: consumption with taxes, the investment schedule, and government spending',
    'Solve the goods-market equilibrium ladder line by line into Y = 3600 − 100r',
    'Read the intercept 3600 = 4 × 900 and the slope −mult·d = −4 × 25 = −100 off the IS equation',
    'Trace a fiscal change (ΔG or ΔT) into a parallel shift of IS and size the shift with the multiplier',
    'Verify the leakage-injection identity S + T = I + G at any point on the IS curve',
    'Recompute intercept and slope in variant worlds (V2 with b = 0.8, V3 with a proportional tax)',
  ],
  prerequisites: ['macro-kc-mpc-ledger', 'macro-kc-multiplier-geometry'],
  sources: ['keynes-1936-general-theory', 'ncert-macro-xii-income-determination'],
  blocks: [
    { kind: 'para', text: 'Chapter 3 ended with a machine that had one dial: income. Consumption responded to income, income responded to spending, and the multiplier told us how far any push travelled — but investment sat outside the loop, a number fixed by fiat. Chapter 4 wires the missing cable. Investment, it turns out, is not a fiat number but a decision, and the price that disciplines that decision is the interest rate. Once investment is given a price tag, the whole goods market pivots on it: every interest rate the financial system can quote produces its own level of income at which planned spending exactly matches output. The curve that collects all those pairs is the IS curve, and this lesson derives it from scratch — no shortcuts, no borrowed geometry — so that lesson 4.2 can place the LM curve beside it and lesson 4.3 can read the joint equilibrium where the two cross.' },
    { kind: 'para', text: 'The world we compute in — call it world V, the shared spine of the whole chapter — runs on five lines. Consumption is $C = 200 + 0.75(Y - T)$, now net of taxes, with a lump-sum tax bill of $T = 200$. Investment responds to the interest rate r (quoted in percentage points): $I = 550 - 25r$. Government spending is a flat $G = 300$. The money market (unused until the next lesson) holds $L = 0.5Y - 50r$ against a real money supply $M/P = 1000$. The multiplier, from chapter 3\u2019s machinery, is $1/(1 - 0.75) = 4$. Every number in this lesson — the intercept 3600, the slope −100, the joint equilibrium (8, 2800) — descends from those five lines, and the engine file recomputes each one from scratch as a standing audit.' },
    { kind: 'callout', tone: 'definition', title: 'The IS curve', text: 'The IS curve is the set of all pairs (r, Y) at which the goods market is in equilibrium — planned spending on goods exactly equals output, or equivalently leakages from the spending stream exactly equal injections into it. For world V it is the line $Y = 3600 - 100r$: at any interest rate r, the income Y on the line is the unique level at which $C + I + G$ adds up to Y itself. "IS" stands for Investment-Saving, the two faces of the same equilibrium: I = planned investment, S = realised saving, and the goods market clears precisely when they are consistent given taxes and government spending.' },
    { kind: 'heading', text: 'The Investment Schedule: Giving I a Price Tag' },
    { kind: 'para', text: 'Chapter 3 treated investment as a constant; here it becomes a schedule, and the reason deserves its own slow paragraph. A firm weighing a new machine compares two flows: the machine\u2019s expected return (the stream of profits it will throw off) and the cost of financing it (the interest rate at which funds can be borrowed, or the return forgone by using retained earnings). When r falls, projects that previously failed the comparison — the marginal, borderline investments — now clear the bar, so planned investment rises; when r rises, borderline projects are shelved and planned investment falls. The linear schedule $I = 550 - 25r$ is the simplest function carrying exactly that regularity: at a zero interest rate firms would plan 550 of investment (the autonomous floor I0), and each percentage point on the interest rate shaves 25 off the plan. The coefficient d = 25 is the interest-sensitivity of investment — the number that will later decide, jointly with the multiplier, how steep the IS curve is.' },
    { kind: 'para', text: 'Read the schedule at the specific rates this chapter uses. At $r = 4$, investment is $550 - 25 \\times 4 = 550 - 100 = 450$. At $r = 8$ — the rate where the chapter\u2019s joint equilibrium will land — investment is $550 - 200 = 350$. At $r = 12$ it is $550 - 300 = 250$. Every point of r moves planned spending directly through this channel, and then indirectly through the consumption that the changed income generates — the second, amplified wave is what the multiplier arm of Figure 4 will stretch out. Note what the schedule does NOT say: it says nothing about output feeding back into investment (that refinement is accelerator theory, parked for later), and nothing about expectations — the interest rate is the only argument. Simple by design; every exam question this chapter drills keeps that simplicity.' },
    { kind: 'heading', text: 'The Equilibrium Ladder: Solving the Goods Market' },
    { kind: 'para', text: 'The goods market is in equilibrium when output equals planned spending: $Y = C + I + G$. Three of those terms now carry structure — C responds to after-tax income, I responds to r, G is policy — and one (Y) is the unknown we are solving for. The derivation below walks the ladder one rung at a time: substitute, collect, divide. Watch where each parameter lands: the marginal propensity to consume b governs the division (it is the leak), the lump-sum tax T enters only through the term bT (it leaks a fixed amount), and d — the interest-sensitivity of investment — rides alongside r in the numerator, which is why it reappears in the slope.' },
    { kind: 'derivation', title: 'Deriving the IS curve of world V', statement: 'Goods-market equilibrium: $Y = C + I + G$ with $C = 200 + 0.75(Y - T)$, $T = 200$, $I = 550 - 25r$, $G = 300$. Solve for Y in terms of r.', steps: [
      { label: 'Substitute the three behaviours', formula: 'Y = 200 + 0.75(Y - 200) + 550 - 25r + 300', explanation: 'Consumption carries after-tax income; investment carries the interest rate; government spending is flat. One equation, one unknown Y, one parameter r doing the pivoting.' },
      { label: 'Expand the consumption term', formula: 'Y = 200 + 0.75Y - 150 + 550 - 25r + 300', explanation: 'The tax term 0.75 × 200 = 150 is the fixed leakage from the household ledger. Collecting it with the autonomous pieces gives the autonomous-spending total.' },
      { label: 'Collect autonomous spending on the right', formula: 'Y = 900 + 0.75Y - 25r', explanation: 'The constant is A = a + I0 + G − bT = 200 + 550 + 300 − 150 = 900 — autonomous consumption, autonomous investment, policy, minus the tax drag. This 900 is the intercept\u2019s raw material.' },
      { label: 'Move the income term left', formula: 'Y - 0.75Y = 900 - 25r', explanation: 'Only 0.25 of each rupee of income survives the saving leak, so the coefficient on Y shrinks from 1 to 0.25. This shrink is the multiplier in disguise.' },
      { label: 'Divide by the leak, 0.25', formula: 'Y = \\frac{900 - 25r}{0.25} = 3600 - 100r', explanation: 'Dividing by 0.25 is multiplying by the multiplier 4: the intercept becomes 4 × 900 = 3600 and the interest term becomes 4 × 25 = 100. Both faces of the IS line are now on the table.' },
    ], result: 'The IS curve of world V is $Y = 3600 - 100r$: intercept $4 \\times 900 = 3600$, slope $-4 \\times 25 = -100$.' },
    { kind: 'figure', caption: 'Figure 1 · The IS schedule: the line Y = 3600 − 100r with the five table points dotted in; the intercept 3600 = 4 × 900 at r = 0 and the joint-equilibrium point (8, 2800) are tagged.', svg: macro4AFig1() },
    { kind: 'para', text: 'Figure 1 is the lesson\u2019s first object of study, and it rewards a slow read. The vertical axis carries the interest rate in percentage points, the horizontal axis carries income. Each point on the drawn line answers a different question from every other point: "if the financial market holds r at this level, what income makes the goods market balance?" At $r = 0$ the answer is the intercept 3600 — the multiplier stretched over all 900 of autonomous spending with no investment drag. At $r = 4$ investment has shed 100 (to 450), so income must shed 4 × 100 = 400 to keep spending equal to output: 3200. At $r = 8$ income sits at 2800, the level lesson 4.3 will confirm as the economy\u2019s resting point. At $r = 12$ and $r = 16$ the line gives 2400 and 2000 — five points, five complete goods-market equilibria, one line.' },
    { kind: 'table', caption: 'The IS table of world V: each row is a complete goods-market equilibrium at that interest rate', head: ['Interest rate r (%)', 'Investment I = 550 − 25r', 'Autonomous spending A(r) = 900 − 25r', 'Income Y = 4 × A(r) = 3600 − 100r'], rows: [
      ['0', '550', '900', '3600'],
      ['4', '450', '800', '3200'],
      ['8', '350', '700', '2800'],
      ['12', '250', '600', '2400'],
      ['16', '150', '500', '2000'],
    ] },
    { kind: 'para', text: 'The table deserves a second look because it exposes the IS curve\u2019s inner clockwork. Fix a row — say r = 8. Investment there is 350, so the autonomous spending that survives to start the multiplier is $900 - 25 \\times 8 = 700$. The multiplier then stretches that 700 into $4 \\times 700 = 2800$ of income. Every row repeats the same two-step: the interest arm shaves 25 off autonomous spending per point of r, then the multiplier arm multiplies whatever is left. Read down the Y column and you can see both arms at work — income falls by 400 for every 4-point step in r, which is 100 per point, which is exactly the slope. The table is the curve; the curve is the table drawn continuously.' },
    { kind: 'callout', tone: 'insight', title: 'Why IS slopes down — two stories, one algebra', text: 'Story one, the quantity story: a lower interest rate makes investment cheaper, planned spending rises, and the multiplier turns each unit of extra spending into several units of income — so low r pairs with high Y. Story two, the ledger story: rewrite equilibrium as S + T = I + G. Higher income raises saving (the leak S responds to Y), so to balance against a FIXED injection I + G, income must adjust; a lower r raises I, and the extra injection needs extra saving, which needs higher Y — again r down, Y up. Both stories compress into the slope −mult·d: the algebra has no preference for which story you tell, but the exam does — be ready to give either.' },
    { kind: 'heading', text: 'One Point, Seen Whole: the Cross at r = 8' },
    { kind: 'para', text: 'The IS curve packages infinitely many goods markets into one line, but a single package is worth unpacking completely. Hold r at 8 and rebuild the Keynesian cross of chapter 3 with the chapter-4 plumbing. Planned spending is now $C + I(8) + G = 200 + 0.75(Y - 200) + 350 + 300$. Collect the constants: $200 - 150 + 350 + 300 = 700$ — that is A(8), the autonomous spending at this interest rate, exactly the 700 the table row shows. So planned spending is the line $700 + 0.75Y$: intercept 700, slope 0.75. Where does it cross the 45° line? Set $700 + 0.75Y = Y$; the leak absorbs a quarter of income, $0.25Y = 700$, and income is $700/0.25 = 2800$. The cross at r = 8 lands on income 2800 — the fourth row of the IS table, nothing new, but now seen from inside.' },
    { kind: 'figure', caption: 'Figure 2 · The goods-market cross at r = 8: planned spending 700 + 0.75Y (slope 0.75, intercept A(8) = 700) crosses the 45° line at E, where income is 2800.', svg: macro4AFig2() },
    { kind: 'para', text: 'Now verify the point E from the spending side, the way an exam solution would. At $Y = 2800$ with taxes 200, disposable income is $2800 - 200 = 2600$, so consumption is $200 + 0.75 \\times 2600 = 200 + 1950 = 2150$. Investment at $r = 8$ is 350. Government spending is 300. Planned spending is $2150 + 350 + 300 = 2800$ — equal to output, exactly as the cross promised. Every number on the IS line survives this audit, and the three components matter for what comes next: consumption 2150 is the household ledger\u2019s verdict, investment 350 is the interest rate\u2019s verdict, and the sum 2800 is the market\u2019s verdict. When lesson 4.2 adds the money market, it will quote r = 8 as a candidate and this lesson\u2019s cross is the machine that either accepts or rejects it.' },
    { kind: 'callout', tone: 'warn', title: 'The two classic slips on the IS line', text: 'Slip one: forgetting that taxes enter consumption, not output — writing $C = 200 + 0.75Y$ instead of $C = 200 + 0.75(Y - T)$. That error makes A = 1050 and an intercept of 4200: every subsequent number is wrong by exactly the tax drag bT = 150. Slip two: reading the IS curve as a supply curve — "higher r causes higher Y". The IS line is a locus of EQUILIBRIA, not a causal production function; the arrow of causation (for now) runs from the financial market\u2019s r to the goods market\u2019s Y, and only lesson 4.3 closes the loop.' },
    { kind: 'heading', text: 'Fiscal Shifts: Moving the Whole Schedule' },
    { kind: 'para', text: 'The IS curve is not a fixture; policy can pick it up and move it, and the arithmetic of the move is the most examinable result in the lesson. Suppose government spending rises from 300 to 400, with everything else frozen. Autonomous spending jumps from 900 to $200 + 550 + 400 - 150 = 1000$ — up by exactly the policy change ΔG = 100. The intercept, being 4 × A, jumps from 3600 to 4000, up by $4 \\times 100 = 400$. The slope? Untouched: d is still 25 and the multiplier still 4, so the new schedule is $Y = 4000 - 100r$, parallel to the old one and 400 to its right at every single interest rate. Figure 3 draws the pair: at r = 8 the goods market now balances at 3200 instead of 2800, and the same +400 holds at r = 0, r = 12, everywhere — parallelism is the visual signature of an autonomous-spending shock.' },
    { kind: 'figure', caption: 'Figure 3 · The IS shift pair: ΔG = +100 lifts the intercept 3600 → 4000 (the arrow +400 = 4 × 100), moving the whole schedule parallel right; at r = 8 equilibrium income jumps 2800 → 3200.', svg: macro4AFig3() },
    { kind: 'para', text: 'Taxes move the schedule too, but by a smaller and opposite amount, and the reason is worth pinning. A change ΔT enters the ledger only through consumption\u2019s response: autonomous spending moves by $-b\\,\\Delta T$, not by ΔT itself, because only the consumed fraction of the tax change leaks out of spending. With b = 0.75, a tax cut of ΔT = −40 raises A by $0.75 \\times 40 = 30$ and the intercept by $4 \\times 30 = 120$ — the IS curve slides right by 120 to $Y = 3720 - 100r$. Compare the two levers per unit of budget: one rupee of extra G shifts the intercept 4 rupees right, while one rupee of tax CUT shifts it only 3 rupees right ($b \\times mult = 0.75 \\times 4$). That 4-versus-3 asymmetry — the government-spending multiplier 4 against the tax multiplier 3 — is why balanced-budget expansions are not neutral, and it is one of the most reliably asked distinctions in this chapter\u2019s exam corner.' },
    { kind: 'para', text: 'Investment confidence shifts IS the same way G does. If firms\u2019 plans strengthen so that the autonomous floor I0 rises from 550 to 610, autonomous spending rises by the full 60 (investment changes enter undiluted), the intercept rises by $4 \\times 60 = 240$, and the schedule becomes $Y = 3840 - 100r$ — parallel right, 240 units. The pattern is now general enough to state once: ANY change that adds X to autonomous spending — through a, I0, or G — shifts IS right by $4X$; any change that removes $bX$ from it — through T — shifts IS LEFT by $4bX$. Slope never moves in this lesson because neither d nor b nor the multiplier is disturbed; only worlds that change b or t (exercised below) can tilt the line.' },
    { kind: 'heading', text: 'Slope Anatomy: the Multiplier-Slope Bridge' },
    { kind: 'para', text: 'The slope −100 is not one number but two arms working together, and separating them is what makes the formula transferable to any world. Rewrite the IS solution generally: $Y = \\frac{A - dr}{1 - b} = \\frac{A}{1 - b} - \\frac{d}{1 - b}\\,r$. The slope is $-\\frac{d}{1-b}$, and the product form makes the anatomy readable: the multiplier $\\frac{1}{1-b} = 4$ is one arm, the interest-sensitivity $d = 25$ is the other, and the slope is their product with a minus sign — $-4 \\times 25 = -100$. Figure 4 spreads the two arms out and then traces what one unit of r actually does to income: investment drops 25; the first round of income falls 25; the second round, consumption\u2019s echo, falls $0.75 \\times 25 = 18.75$; then 14.06, then 10.55, each round 0.75 of the last, the geometric series converging to exactly 100. The interest arm sizes the initial hit; the multiplier arm stretches it.' },
    { kind: 'figure', caption: 'Figure 4 · Slope anatomy: the multiplier arm 4 and the interest-sensitivity arm 25 multiply to the slope −100; the cascade below shows one point of r working through the rounds 25, 18.75, 14.06, 10.55 … to a total of 100.', svg: macro4AFig4() },
    { kind: 'para', text: 'The bridge runs both ways, which is what makes it a diagnostic tool rather than a slogan. Hold d fixed and raise b from 0.75 to 0.8: the multiplier arm stretches from 4 to 5, so the slope deepens to $-5 \\times 25 = -125$ — each point of r now buys 125 units of income response instead of 100, and the IS curve flattens in the (Y, r) plane (more horizontal Y-run per unit of r). Hold b fixed and raise d: the interest arm thickens and the slope deepens again. Now shrink either arm — a d of 10 would mean investment barely notices the interest rate, giving slope $-40$ and a nearly vertical IS; a multiplier of 2 (as in the taxed world V3 below) gives slope $-2 \\times 25 = -50$. Extreme cases discipline the intuition: if d were zero, investment would ignore r entirely and IS would stand vertical — no interest rate could move the goods market; if b were zero, the multiplier would be 1 and IS would have slope −d with no amplification. Every exam question that asks "what happens to the IS slope if…" is really asking which arm moved.' },
    { kind: 'callout', tone: 'insight', title: 'The multiplier-slope bridge in one line', text: 'Slope = −(multiplier) × (interest arm): $-\\frac{d}{1-b} = -mult \\cdot d$. The multiplier amplifies whatever the interest rate does to investment. A hair-trigger investment schedule (big d) or a big multiplier (big b) both make IS flatter in the (Y, r) plane — more income response per point of r — and that flatness is exactly why the equilibrium of lesson 4.3 will be so sensitive to which curve you trust when both move at once.' },
    { kind: 'heading', text: 'The Leakage-Injection Identity at Every IS Point' },
    { kind: 'para', text: 'There is a second, equivalent way to define goods-market equilibrium, and it will earn its keep repeatedly in the exercises: equilibrium holds exactly when leakages from the spending stream equal injections into it. The leakages are saving S (income earned but not spent by households) and taxes T (income claimed by the government before households see it). The injections are investment I (firms\u2019 fresh spending) and government purchases G. Rearranging $Y = C + I + G$ with $Y = C + S + T$ gives $S + T = I + G$ — an identity at every IS point, not an extra condition. Check it at the joint point (8, 2800): saving is disposable income minus consumption, $S = (2800 - 200) - 2150 = 450$; taxes are 200; so leakages are $450 + 200 = 650$. Injections are $350 + 300 = 650$. The two sides match to the rupee — as they must, because the IS condition and the leakage condition are the same equation wearing different clothes.' },
    { kind: 'example', title: 'Verifying the point (8, 2800) both ways, slowly', steps: [
      'Split: the spending route computes C, I, G separately; the leakage route computes S and T separately — both must end at the same place.',
      'Take the spending route: disposable income $2800 - 200 = 2600$, so $C = 200 + 0.75 \\times 2600 = 2150$; $I(8) = 350$; $G = 300$; planned spending $2150 + 350 + 300 = 2800 = Y$ — equilibrium confirmed.',
      'Now, the leakage route: $S = 2600 - 2150 = 450$, so leakages $S + T = 450 + 200 = 650$; injections $I + G = 350 + 300 = 650$.',
      'Check: $650 = 650$ — the identity closes to the rupee, and saving 450 exactly absorbs the gap that investment 350 plus the budget deficit $G - T = 100$ leave open.',
      'Hence both readings agree: (8, 2800) is a genuine goods-market equilibrium, verifiable from either side of the ledger in under a minute.',
    ] },
    { kind: 'para', text: 'The identity also explains, in one breath, why the IS curve must slope down. Injections I + G respond to r (only I moves): a lower r raises I, enlarging the injection side. For the leakage side S + T to match, saving must rise, and saving rises only when income does — so the pair (lower r, higher Y) is forced. Conversely a higher r strangles investment, and the only way leakages can shrink to meet the smaller injections is for income to fall. The IS curve is the leakage-injection balance sheet plotted in (r, Y) space, and its downward tilt is the balance sheet refusing any other combination. Lesson 4.4 will re-read this identity as a loanable-funds market — national saving plus the budget balance supplying funds, investment demanding them — but the arithmetic you just verified is the whole content.' },
    { kind: 'callout', tone: 'exam', title: 'The exam corner', text: 'The IS derivation is one of the most reliably set pieces in CUET economics, CBSE class 12 macroeconomics and UGC-NET Economics unit: given C, T, I, G, "derive the IS equation and find equilibrium income at r = 8". The drill pattern: substitute, collect A, divide by (1 − b) — three moves, and the intercept/slope fall out as $mult \\times A$ and $-mult \\times d$. Follow-ups arrive in a fixed rotation: shift IS by a ΔG or ΔT and re-solve; compute C, I, S at the equilibrium and verify S + T = I + G; compare the government-spending multiplier (4) with the tax multiplier (3); and — the L6 tier — re-derive slope and intercept in a variant world (bigger b, or a proportional tax). IES paper 1 wraps the same machinery with a transfer term or a foreign sector; the three-move ladder still answers it. Speed comes from A and the two-arm slope: write $Y = mult \\times (A - dr)$ first, and every follow-up is one substitution away.' },
    { kind: 'heading', text: 'Other Worlds, Same Ladder' },
    { kind: 'para', text: 'The ladder does not care which parameters you feed it, and the exercises drill two systematically different worlds to prove it. World V2 keeps every number of V except the marginal propensity to consume, raised to b = 0.8: the multiplier stretches to 5, autonomous spending becomes $200 + 550 + 300 - 0.8 \\times 200 = 890$, and the IS curve is $Y = 4450 - 125r$ — a fatter intercept (5 × 890) and a deeper slope (5 × 25), each traced to exactly one arm. World V3 instead replaces the lump-sum tax with a proportional one, $T = 0.2Y$: now every extra rupee of income leaks 0.25 into saving AND 0.20 into taxes, the effective leak is $1 - b(1 - t) = 1 - 0.6 = 0.4$, the multiplier halves to 2.5, and the IS curve is $Y = 2625 - 62.5r$ — same interest arm 25, smaller multiplier arm. The comparison teaches the lesson\u2019s deepest habit: never carry numbers across worlds; carry the LADDER, and let the new parameters re-derive everything.' },
    { kind: 'formula', name: 'The IS curve (linear world)', latex: 'Y = \\frac{a + I_0 + G - bT}{1 - b} - \\frac{d}{1 - b}\\,r', note: 'world V: $Y = 3600 - 100r$ — intercept $4 \\times 900 = 3600$, slope $-4 \\times 25 = -100$' },
    { kind: 'formula', name: 'Autonomous spending A', latex: 'A = a + I_0 + G - bT', note: 'world V: $A = 200 + 550 + 300 - 150 = 900$; A(r) on the curve is $A - dr$ (700 at r = 8)' },
    { kind: 'formula', name: 'The multiplier-slope bridge', latex: '\\text{slope of IS} = -mult \\cdot d = -\\frac{d}{1 - b}', note: 'world V: $-4 \\times 25 = -100$; V2: $-5 \\times 25 = -125$; V3: $-2.5 \\times 25 = -62.5$' },
    { kind: 'formula', name: 'Fiscal shift of the IS intercept', latex: '\\Delta Y_{IS} = mult \\times \\Delta G, \\qquad \\Delta Y_{IS} = -mult \\cdot b\\,\\Delta T', note: 'ΔG = +100 shifts IS right 400; ΔT = −40 shifts IS right $4 \\times 0.75 \\times 40 = 120$ — the 4-vs-3 asymmetry' },
    { kind: 'formula', name: 'The leakage-injection identity', latex: 'S + T = I + G', note: 'at (8, 2800): $450 + 200 = 350 + 300 = 650$ — the goods-market equilibrium, read from the other side of the ledger' },
    { kind: 'equation', latex: 'Y = C(Y - T) + I(r) + G \\;\\Longleftrightarrow\\; S(Y) + T = I(r) + G', note: 'the two costumes of one equilibrium: the planned-spending form and the leakage-injection form — every point of Figure 1 satisfies both' },
    { kind: 'terms', items: [
      { term: 'IS curve', def: 'The locus of (r, Y) pairs at which planned spending equals output. World V: $Y = 3600 - 100r$. Every point is a complete goods-market equilibrium; the curve collects them for the financial market to choose among.' },
      { term: 'Investment schedule', def: 'Investment as a function of the interest rate: $I = I_0 - dr$. World V: $I = 550 - 25r$ — an autonomous floor of 550 and a sensitivity d = 25 per percentage point of r.' },
      { term: 'Interest-sensitivity of investment (d)', def: 'The fall in planned investment per point of interest rate — the arm of the slope that sizes the hit before the multiplier stretches it. World V: d = 25; slope contribution 4 × 25 = 100.' },
      { term: 'Autonomous spending (A)', def: 'The part of planned spending independent of income: $A = a + I_0 + G - bT$. World V: $900$; the IS intercept is the multiplier times it, $4 \\times 900 = 3600$.' },
      { term: 'Goods-market equilibrium ladder', def: 'The three-move solve: substitute behaviours into $Y = C + I + G$, collect constants into A, divide by $1 - b$. The ladder works unchanged in every linear world — the exercises rerun it for V2 and V3.' },
      { term: 'Multiplier-slope bridge', def: 'The product form of the IS slope: $-mult \\cdot d = -d/(1-b)$. A bigger multiplier or a bigger interest-sensitivity both flatten IS in the (Y, r) plane; a smaller one steepens it.' },
      { term: 'Fiscal shift of IS', def: 'A change in G or T that moves the WHOLE schedule parallel: ΔG shifts the intercept by $mult \\times \\Delta G$, ΔT by $-mult \\cdot b\\,\\Delta T$. Parallelism signals that b, d and the multiplier are untouched.' },
      { term: 'Government-spending vs tax multiplier', def: 'One rupee of ΔG moves income 4 (multiplied undiluted); one rupee of ΔT moves it 3 (diluted by b = 0.75 first). The gap of 1 is why a balanced-budget expansion still raises income.' },
      { term: 'Leakage-injection identity', def: 'At every IS point, leakages $S + T$ equal injections $I + G$. World V at (8, 2800): $450 + 200 = 350 + 300 = 650$. Equivalent to the IS condition, not an extra one.' },
      { term: 'Joint equilibrium (8, 2800)', def: 'The pair where BOTH the goods market (this lesson) and — from lesson 4.2 — the money market agree. This lesson builds the goods-market half: C = 2150, I = 350, G = 300 sum to 2800.' },
    ] },
    { kind: 'para', text: 'A closing orientation before the drills. The IS curve is half of chapter 4\u2019s machinery: it tells you which income accompanies each interest rate IF the goods market is to clear. The other half — the LM curve of lesson 4.2 — tells you which interest rate accompanies each income if the money market is to clear. Neither curve alone pins down the economy; both together select the single pair (8, 2800) that satisfies both books at once. Everything you built here travels forward unchanged: the ladder, the two-arm slope, the shift arithmetic and the leakage-injection identity are exactly the tools lessons 4.2 through 4.4 will reach for when policy questions start mixing the money market into the goods market. Master this lesson\u2019s derivations and the rest of the chapter is assembly, not invention.' },
    { kind: 'quiz', title: 'Self-check — the IS curve', items: [
      { q: 'In world V (C = 200 + 0.75(Y − T), T = 200, I = 550 − 25r, G = 300), what is the IS intercept — the income at r = 0?', options: ['3600', '900', '1050', '4200', '4900'], answer: 0, explain: 'The intercept is the multiplier times autonomous spending: 4 × (200 + 550 + 300 − 0.75 × 200) = 4 × 900 = 3600, which is option A as pinned. Option B (900) is A itself, forgetting the division by 0.25; option C (1050) is A without the tax drag bT = 150; option D (4200) is 4 × 1050, the answer if taxes are dropped from consumption; option E (4900) has no world in this lesson. Guard: write A first, multiply second — never multiply the consumption parameters alone.' },
      { q: 'The slope of the IS curve in world V is:', options: ['−400', '−100', '−25', '−4', '−125'], answer: 1, explain: 'Slope = −mult·d = −4 × 25 = −100, option B at index 1 as pinned — income falls 100 per point of r. Option A (−400) is the shift size from ΔG = 100, not the slope; option C (−25) is the interest arm alone, unamplified; option D (−4) is the multiplier arm alone; option E (−125) belongs to world V2 where b = 0.8, not to world V. The anatomy check — name both arms before multiplying — separates −25, −100 and −125 instantly.' },
      { q: 'Reading the IS table of world V: what income accompanies r = 12?', options: ['3200', '2800', '2000', '2400', '1200'], answer: 3, explain: 'Y = 3600 − 100 × 12 = 3600 − 1200 = 2400, option D at index 3 as pinned. Option A (3200) is the r = 4 row; option B (2800) is the r = 8 row; option C (2000) is the r = 16 row; option E (1200) is the interest term subtracted, not the income that remains. A ten-second guard: each 4-point step in r removes 400 of income, so from 2800 at r = 8 one more step of 4 lands on 2400.' },
      { q: 'Which change shifts the IS curve of world V to the RIGHT?', options: ['A rise in T', 'A fall in I0', 'A fall in G', 'A rise in r', 'A rise in G'], answer: 4, explain: 'A rise in G adds to autonomous spending undiluted, shifting the intercept right by mult × ΔG, option E at index 4 as pinned. Option A (a rise in T) shifts IS LEFT — it leaks bΔT out of spending; option B (a fall in I0) strangles investment and shifts IS left; option C (a fall in G) removes injections, again left; option D (a rise in r) moves the economy ALONG the existing IS curve — no shift at all, the classic confusion of a movement along with a movement of. Rule of thumb: only a, I0, G or T can shift IS; r never does.' },
      { q: 'At the joint point (r = 8, Y = 2800) in world V, the leakage-injection identity reads:', options: ['S + T = 550', 'I + G = 900', 'S + T = I + G = 650', 'S = G = 300', 'C + I + G = 3600'], answer: 2, explain: 'S = 450 and T = 200 give leakages 650, while I = 350 and G = 300 give injections 650 — option C at index 2 as pinned. Option A (550) is injections without G; option B (900) is A at r = 0, not the injections at r = 8; option D invents a saving figure equal to G — actual S is 450; option E (3600) is the IS intercept, not the accounting at this point. The identity is checked by computing S from disposable income: (2800 − 200) − 2150 = 450.' },
    ] },
    { kind: 'exercises', title: 'Exercises — the IS curve', sets: [
      { level: 'L1', questions: [
        { q: 'In world V (C = 200 + 0.75(Y − T), T = 200), compute consumption at the goods-market equilibrium income 2800.', answer: 'C = 2150', solution: [
          'Split: consumption runs on disposable income, so first compute $Y - T = 2800 - 200 = 2600$.',
          'Now, substitute: $C = 200 + 0.75 \\times 2600$.',
          'Take the slope term: $0.75 \\times 2600 = 1950$, so $C = 200 + 1950$.',
          'Check the sum: $C + I(8) + G = 2150 + 350 + 300 = 2800$ — planned spending closes on output, so the 2150 is audit-proof.',
          'Hence $C = 2150$ at the equilibrium income 2800.',
        ] },
        { q: 'Using the investment schedule of world V, compute planned investment at the interest rate r = 8.', answer: 'I = 350', solution: [
          'Split: the schedule is $I = 550 - 25r$; at $r = 8$ the interest term is $25 \\times 8$.',
          'Now, $25 \\times 8 = 200$, so $I = 550 - 200$.',
          'Check the rung: each 4-point step in r costs 100 of investment (450 at r = 4, 350 at r = 8, 250 at r = 12) — the 350 sits exactly on schedule.',
          'Hence $I = 350$ at r = 8.',
        ] },
      ] },
      { level: 'L2', questions: [
        { q: 'From the IS curve of world V, Y = 3600 − 100r, read the equilibrium income at r = 4 and confirm it against the IS table.', answer: 'Y = 3200', solution: [
          'Split: substitute $r = 4$ into $Y = 3600 - 100r$.',
          'Now, the interest term is $100 \\times 4 = 400$, so $Y = 3600 - 400$.',
          'Check from primitives: at r = 4 investment is 450, A(r) = 900 − 100 = 800, and the multiplier stretches $4 \\times 800 = 3200$ — two routes, one answer.',
          'Hence $Y = 3200$ — the second row of the IS table.',
        ] },
        { q: 'From the same IS curve, read the equilibrium income at r = 12.', answer: 'Y = 2400', solution: [
          'Split: substitute $r = 12$ into $Y = 3600 - 100r$.',
          'Now, $100 \\times 12 = 1200$, so $Y = 3600 - 1200$.',
          'Check by ladder arithmetic: investment at r = 12 is $550 - 300 = 250$, autonomous spending $900 - 300 = 600$, and $4 \\times 600 = 2400$ — confirmed.',
          'Hence $Y = 2400$ — the fourth row of the table.',
        ] },
        { q: 'Derive the multiplier of world V from its marginal propensity to consume, and state how it enters the IS curve.', answer: 'multiplier k = 4', solution: [
          'Split: the multiplier is $k = 1/(1 - b)$ with $b = 0.75$.',
          'Now, $1 - b = 0.25$, so $k = 1/0.25 = 4$.',
          'So, every rupee of autonomous spending becomes 4 rupees of equilibrium income.',
          'Take: the IS intercept is $k \\times A = 4 \\times 900 = 3600$ and the slope is $-k \\times d = -4 \\times 25 = -100$ — the multiplier enters BOTH faces of the curve.',
          'Hence k = 4, the number that turns the raw ledger into the IS line.',
        ] },
      ] },
      { level: 'L3', questions: [
        { q: 'In world V, government spending rises from 300 to 400. Derive the new IS curve and read equilibrium income at r = 8.', answer: 'Y = 3200 on IS: 4000 − 100r', solution: [
          'Split: rebuild autonomous spending with the new policy: $A = 200 + 550 + 400 - 150 = 1000$.',
          'Now, multiply by the multiplier 4: the new IS intercept is $4 \\times 1000 = 4000$, giving $Y = 4000 - 100r$ — parallel to the old curve.',
          'Take: at $r = 8$, $Y = 4000 - 800 = 3200$.',
          'Check the shift size: ΔG = 100 enters undiluted, so the intercept moved $4 \\times 100 = 400$ right — 2800 + 400 = 3200 at the old curve\u2019s r = 8 row.',
          'Hence the new IS is $Y = 4000 - 100r$ and income at r = 8 is 3200.',
        ] },
        { q: 'In world V, the lump-sum tax falls from 200 to 160. Derive the new IS curve and read equilibrium income at r = 8.', answer: 'Y = 2920 on IS: 3720 − 100r', solution: [
          'Split: a tax cut enters through consumption only: the change in A is $-b\\,\\Delta T = -0.75 \\times (-40) = +30$, so $A = 900 + 30 = 930$.',
          'Now, the new intercept is $4 \\times 930 = 3720$: the new IS is $Y = 3720 - 100r$, parallel right by 120.',
          'Take: at $r = 8$, $Y = 3720 - 800 = 2920$.',
          'Check the dilution: a 40 tax cut moved income only $4 \\times 30 = 120$ — the tax multiplier is $b \\times mult = 3$, not 4, which is why 2920 and not 3320.',
          'Hence the new IS is $Y = 3720 - 100r$ and income at r = 8 is 2920.',
        ], figures: [{ caption: 'The tax-parallel shift: T 200 → 160 slides IS right by exactly 120 (4 × 0.75 × 40), from 3600 − 100r to 3720 − 100r.', svg: macro4ASF1() }] },
        { q: 'Compute the slope of the IS curve of world V directly from its two faces — the intercept at r = 0 and the income at r = 8 — and match it to the product −mult·d.', answer: 'slope = −100 = −mult·d = −4 × 25', solution: [
          'Split: the slope is the income change per point of r, so take two points on the curve: $Y(0) = 3600$ and $Y(8) = 2800$.',
          'Now, $\\Delta Y = 2800 - 3600 = -800$ over $\\Delta r = 8$: slope $= -800/8 = -100$.',
          'So, the two-point read gives −100 — the same line, measured from its own geometry.',
          'Take the product: $-mult \\cdot d = -4 \\times 25 = -100$ — the arms explain the number the points revealed.',
          'Hence slope = −100, confirmed both by the table\u2019s geometry and by the product formula.',
        ] },
      ] },
      { level: 'L4', questions: [
        { q: 'In world V, firms\u2019 confidence lifts the autonomous investment floor I0 from 550 to 610. Derive the new IS curve and read income at r = 8.', answer: 'Y = 3040 on IS: 3840 − 100r', solution: [
          'Split: the floor rises by ΔI0 = 60, entering autonomous spending undiluted: $A = 900 + 60 = 960$.',
          'Now, the intercept is $4 \\times 960 = 3840$, so the new IS is $Y = 3840 - 100r$.',
          'Take: at $r = 8$, $Y = 3840 - 800 = 3040$.',
          'Check: 3040 is exactly 240 above the old 2800, and $4 \\times 60 = 240$ — the multiplier did the stretching, as always.',
          'Hence the new IS is $Y = 3840 - 100r$ and income at r = 8 is 3040.',
        ] },
        { q: 'World V2 changes one parameter: b = 0.8 (T stays 200, a = 200, I0 = 550, G = 300, d = 25). Derive V2\u2019s IS curve and its income at r = 8.', answer: 'Y = 3450, slope −125', solution: [
          'Split: rebuild the two ingredients from scratch. Multiplier: $k = 1/(1 - 0.8) = 5$. Autonomous spending: $A = 200 + 550 + 300 - 0.8 \\times 200 = 890$.',
          'Now, the IS curve is $Y = 5 \\times (890 - 25r) = 4450 - 125r$ — a fatter intercept and a deeper slope than world V.',
          'Take: at $r = 8$, $Y = 4450 - 125 \\times 8 = 4450 - 1000 = 3450$.',
          'Check the slope\u2019s anatomy: $-mult \\cdot d = -5 \\times 25 = -125$ — only the multiplier arm grew; the interest arm is untouched.',
          'Hence V2 runs on $Y = 4450 - 125r$: income 3450 at r = 8, slope −125, and a flatter line in the (Y, r) plane.',
        ], figures: [{ caption: 'World V2 vs V: b = 0.8 stretches the multiplier arm to 5, flattening IS to 4450 − 125r and lifting income at r = 8 from 2800 to 3450.', svg: macro4ASF2() }] },
        { q: 'At the equilibrium (r = 8, Y = 2800) of world V, compute saving S and verify the leakage-injection identity S + T = I + G.', answer: 'S + T = I + G: 450 + 200 = 350 + 300 = 650', solution: [
          'Split: saving is disposable income not consumed: $S = (Y - T) - C$ with $Y = 2800$, $T = 200$, $C = 2150$.',
          'Now, $S = 2600 - 2150 = 450$, so leakages are $S + T = 450 + 200 = 650$.',
          'Take: injections are $I + G = 350 + 300 = 650$ at r = 8.',
          'So, $650 = 650$ — the identity closes to the rupee.',
          'Hence the point (8, 2800) passes the leakage audit: every rupee leaked as saving or taxes returns as an injection of investment or government spending.',
        ] },
      ] },
      { level: 'L5', questions: [
        { q: 'World V3 replaces the lump-sum tax with a proportional one, T = 0.2Y (b = 0.75, a = 200, I0 = 550, G = 300, d = 25). Derive the multiplier, the IS curve, and income at r = 8.', answer: 'Y = 2125 on IS: 2625 − 62.5r, multiplier 2.5', solution: [
          'Split: with $T = tY$, each extra rupee of income leaks $b(1 - t) = 0.75 \\times 0.8 = 0.6$, so the multiplier is $k = 1/0.4 = 2.5$.',
          'Now, autonomous spending has no tax term: $A = 200 + 550 + 300 = 1050$, so the IS curve is $Y = 2.5 \\times (1050 - 25r) = 2625 - 62.5r$.',
          'Take: at $r = 8$, $Y = 2625 - 62.5 \\times 8 = 2625 - 500 = 2125$.',
          'Check the slope: $-mult \\cdot d = -2.5 \\times 25 = -62.5$ — the same interest arm, a halved multiplier arm, so the line is steeper than world V\u2019s.',
          'Hence V3 runs on $Y = 2625 - 62.5r$ with multiplier 2.5, and income at r = 8 is 2125.',
        ], figures: [{ caption: 'World V3: the proportional tax t = 0.2 halves the multiplier to 2.5, steepening IS to 2625 − 62.5r and pulling income at r = 8 down to 2125.', svg: macro4ASF3() }] },
        { q: 'At what interest rate does the IS curve of world V pass through income 3000? Verify by substitution.', answer: 'r = 6', solution: [
          'Split: the IS equation is $Y = 3600 - 100r$; set $Y = 3000$ and solve for r.',
          'Now, $3000 = 3600 - 100r$ gives $100r = 600$.',
          'So, $r = 6$.',
          'Check by substitution: $Y(6) = 3600 - 600 = 3000$ — the point (6, 3000) sits on the curve.',
          'Hence the IS curve of world V passes through income 3000 at r = 6, one row above the table\u2019s r = 8 row in the arithmetic ladder.',
        ] },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove that the slope of a linear IS curve is −d/(1 − b), and evaluate it for world V; then state what each arm contributes.', answer: 'slope = −d/(1 − b) = −100', solution: [
          'Split: solve the general equilibrium $Y = a + b(Y - T) + I_0 - dr + G$ for Y before substituting any world\u2019s numbers.',
          'Now, collect: $(1 - b)Y = A - dr$ with $A = a + I_0 + G - bT$, so $Y = \\frac{A}{1 - b} - \\frac{d}{1 - b}\\,r$.',
          'So, the coefficient on r — the slope — is $-\\frac{d}{1 - b}$.',
          'Take world V: $-\\frac{25}{0.25} = -100$, which factors as $-mult \\cdot d = -4 \\times 25$ — the multiplier arm and the interest arm in one product.',
          'Hence slope = −d/(1 − b) = −100 for world V; the proof holds for every linear world, which is why the formula transfers to V2 (−125) and V3 (−62.5) unchanged.',
        ] },
        { q: 'Re-read the equilibrium point (r = 8, Y = 2800) of world V as a loanable-funds market clearing: show that national saving plus the budget balance equals investment demand.', answer: 'loanable funds: 650 = 650 clears at (8, 2800)', solution: [
          'Split: the loanable-funds reading asks who supplies funds and who demands them at (8, 2800). Supply: national saving $S = 450$ plus the government\u2019s budget balance $T - G = 200 - 300 = -100$.',
          'Now, total supply of funds is $S + (T - G) = 450 - 100 = 350$.',
          'Take: the demand side is investment at this rate, $I(8) = 350$.',
          'So, funds supplied 350 = funds demanded 350 — equivalently, in the leakage form, $S + T = 650$ matches injections $I + G = 650$.',
          'Hence the loanable-funds market clears at (8, 2800): investment 350 is exactly financed by private saving 450 net of the government\u2019s 100 draw — the same 650 = 650 receipt viewed as a market for funds rather than as a flow identity.',
        ] },
      ] },
    ] },
  ],
}

export {}
