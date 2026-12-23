import type { Chapter, Lesson } from '../../../types'

/**
 * Macroeconomics — chapter 4 "The IS-LM Machinery" (CLOSED COMPLETE by
 * the EXAM-GAP LANE RUN 46, 2026-12-24 — the ALL-SUBJECTS rotation slot
 * 4: economics-commerce, the macro book's fourth exam-gap chapter, on
 * the RUN 45 staging bank; seats 4.1-4.3 swarm-authored, seat 4.4
 * ORCHESTRATOR-SOLO per the amendment-5 ladder after two empty deaths).
 *
 * The four lessons on the shared world V (C = 200 + 0.75(Y−T), T = 200,
 * I = 550 − 25r, G = 300, L = 0.5Y − 50r, M/P = 1000; IS 3600 − 100r,
 * LM 2000 + 100r, the cross at (8, 2800)): 4.1 'IS Derived'
 * (macro4A — 80/80, 6,361 words, 4 body + 3 solution figures, the
 * 15-exercise census 2/3/3/3/2/2, key [0,1,3,4,2]); 4.2 'LM Derived'
 * (macro4B — 98/98, 6,736 words, 4 + 3 figures, key [4,0,2,1,3]);
 * 4.3 'Comparative Statics' (macro4C — 105/105, 6,172 words, 4 + 3
 * figures, the eight pinned endpoints, key [2,3,1,4,0]); 4.4
 * 'Crowding-Out Priced' (macro4D — 89/89, 6,018 words, 4 + 3 figures,
 * the triplet 400/200/400 and the honesty formula, key [0,2,4,3,1]).
 *
 * THE PIN REGISTER: docs/research/macroeconomics-ch04-wip/
 * pin_check_macro4.py (108/108 GREEN before any prose, RUN 45) pins
 * every number the chapter prints and the four quiz keys as pairwise
 * distinct against the 14 shipped macro keys and the donor census.
 * Engine law held: verify-first, all four engines green before
 * assembly. The assembler keeps each seat's prefixed helpers
 * (macro4A..macro4D); the shipped lesson objects are byte-pass-through
 * from the parts.
 */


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


/**
 * part-macro4B.ts — part file for MACROECONOMICS lesson 4.2
 * "LM Derived" (RUN 46 wave 1, seat B of the four-seat chapter swarm).
 *
 * The lesson: the money side of IS-LM — money demand L = kY − h·r read as
 * two behaviours (transactions demand rising with income, speculative
 * demand falling with the interest rate); the money-market equilibrium
 * condition kY − h·r = M/P and the LM curve it implies: Y = 2000 + 100r
 * for world V (k = 0.5, h = 50, M/P = 1000); the intercept M/(P·k) = 2000
 * and the slope h/k = 100 in Y-r space (dr/dY = k/h = 0.01 in r-Y space);
 * the LM table r = 0/4/8/12/16 → Y = 2000/2400/2800/3200/3600; the
 * money-market diagram behind every point on the curve (L(2400) = 1200 −
 * 50r and L(3200) = 1600 − 50r clearing against M/P = 1000 at r = 4 and
 * r = 12); the shift anatomy (M/P 1000 → 1200 parallel-shifts LM right by
 * 400); the slope anatomy (k/h — steeper when k rises or h falls); the
 * comparative worlds M2 (k = 0.4, h = 40, M/P = 800 → the SAME LM) and M3
 * (h = 25 → Y = 2000 + 50r); the two limit regimes (liquidity trap: h → ∞,
 * LM horizontal at the floor rate; classical: h → 0, LM vertical at
 * Y = (M/P)/k = 2000 = 2·M/P); velocity V = Y/(M/P) = 2.8 at the joint
 * equilibrium (8, 2800) with IS, and the quantity-theory identity
 * π = ΔM − ΔY when V is constant.
 *
 * Pinned numbers (recomputed in v-macro4B.ts): L(2800, 8) = 1000,
 * L(2400, 4) = 1000; LM intercept 2000, slope 100, dr/dY = 0.01; LM table
 * 2000/2400/2800/3200/3600; r(3200) = 12, r(2600) = 6; joint equilibrium
 * (8, 2800) against IS Y = 3600 − 100r; velocity 2.8; M/P = 1200 →
 * r(2800) = 4, M/P = 900 → r(2800) = 10; nominal M = 2000 at P = 2;
 * world M2 → same LM, Y(8) = 2800; world M3 → Y = 2000 + 50r, r(3000) = 20;
 * π = 10% when M grows 15% and Y grows 5% with V fixed.
 * Palette = the COMMON_SPEC vivid warm table only (no blue/indigo, no
 * retired hexes); helpers prefixed macro4B so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette (COMMON_SPEC warm-hue table — no blue/indigo)         */
/* ------------------------------------------------------------------ */
const macro4B = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff',
} as const
const macro4BFONT = 'system-ui, sans-serif'

/* ------------------------------------------------------------------ */
/* macro4B SVG helpers (plain text only inside <text> — no $, no TeX;  */
/* negatives use the Unicode minus U+2212; strokes >= 1.2)             */
/* ------------------------------------------------------------------ */
const r4B = (v: number): number => Math.round(v * 10) / 10

const macro4BSvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${r4B(w)} ${r4B(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${macro4BFONT}">${body}</svg>`

const macro4BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color: string = macro4B.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${r4B(x)}" y="${r4B(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro4BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = macro4B.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r4B(x1)}" y1="${r4B(y1)}" x2="${r4B(x2)}" y2="${r4B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro4BDot = (x: number, y: number, color: string = macro4B.ink, r = 3.4): string =>
  `<circle cx="${r4B(x)}" cy="${r4B(y)}" r="${r}" fill="${color}"/>`

const macro4BRect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${r4B(x)}" y="${r4B(y)}" width="${r4B(w)}" height="${r4B(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

const macro4BArrow = (x1: number, y1: number, x2: number, y2: number, color: string = macro4B.conn, w = 2.2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hl = 8
  const hx = x2 - hl * Math.cos(ang)
  const hy = y2 - hl * Math.sin(ang)
  const px = 3.6 * Math.sin(ang)
  const py = -3.6 * Math.cos(ang)
  const head = `${r4B(x2)},${r4B(y2)} ${r4B(hx + px)},${r4B(hy + py)} ${r4B(hx - px)},${r4B(hy - py)}`
  return `<line x1="${r4B(x1)}" y1="${r4B(y1)}" x2="${r4B(hx)}" y2="${r4B(hy)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${head}" fill="${color}"/>`
}

const macro4BPill = (x: number, y: number, label: string, color: string = macro4B.teal, size = 10, fill: string = macro4B.white): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return `<rect x="${r4B(x)}" y="${r4B(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${color}" stroke-width="1.6"/>` +
    `<text x="${r4B(x + w / 2)}" y="${r4B(y + h / 2 + size * 0.36)}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600">${label}</text>`
}

const macro4BBadge = (cx: number, cy: number, digit: string, color: string = macro4B.mid): string =>
  `<circle cx="${r4B(cx)}" cy="${r4B(cy)}" r="9" fill="#fef3c7" stroke="${color}" stroke-width="2"/>` +
  `<text x="${r4B(cx)}" y="${r4B(cy + 3.9)}" font-size="11" fill="#166534" text-anchor="middle" font-weight="700">${digit}</text>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the LM schedule: the 5 table points on Y = 2000 + 100r         */
const macro4BFig1 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.14 * Y       // Y in [0,4000] → [70,630]
  const Yv = (r: number): number => 345 - 15 * r       // r in [0,20] → [345,45]
  p.push(macro4BRect(8, 8, 664, 414, macro4B.white, macro4B.structure, 1.4, 10))
  p.push(macro4BTxt(340, 30, 'the LM schedule — Y = 2000 + 100r, the money market cleared at every point', 13, macro4B.ink, 'middle', '700'))
  for (const r of [4, 8, 12, 16]) {
    p.push(macro4BLine(70, Yv(r), 630, Yv(r), macro4B.grid, 1.3, '2 5'))
    p.push(macro4BTxt(60, Yv(r) + 4, String(r), 10.5, macro4B.tealInk, 'end'))
  }
  p.push(macro4BTxt(60, Yv(0) + 4, '0', 10.5, macro4B.tealInk, 'end'))
  for (const Y of [2000, 2400, 2800, 3200, 3600]) {
    p.push(macro4BLine(X(Y), 45, X(Y), 345, macro4B.grid, 1.3, '2 5'))
    p.push(macro4BTxt(X(Y), 361, String(Y), 10.5, macro4B.tealInk))
  }
  p.push(macro4BLine(70, 45, 70, 345, macro4B.ink, 2))
  p.push(macro4BLine(70, 345, 630, 345, macro4B.ink, 2))
  p.push(macro4BTxt(88, 58, 'interest rate r (%)', 11.5, macro4B.ink, 'start', '700'))
  p.push(macro4BTxt(628, 380, 'income Y', 11.5, macro4B.ink, 'end', '700'))
  // the LM line through the five pinned points
  p.push(macro4BLine(350, 345, 574, 105, macro4B.accent, 2.8))
  const pts: Array<[number, number]> = [[2000, 0], [2400, 4], [2800, 8], [3200, 12], [3600, 16]]
  for (const [Y, r] of pts) p.push(macro4BDot(X(Y), Yv(r), macro4B.accent, 4))
  // annotations: intercept, joint equilibrium, top row
  p.push(macro4BBadge(334, 331, '1', macro4B.accent))
  p.push(macro4BTxt(350, 379, 'intercept 2000 = M/(P·k) — the r = 0 anchor', 10.5, macro4B.ink, 'middle', '600'))
  p.push(macro4BBadge(452, 209, '2', macro4B.accent))
  p.push(macro4BTxt(500, 196, 'joint equilibrium (2800, 8)', 11, macro4B.ink, 'start', '700'))
  p.push(macro4BLine(462, 212, 496, 202, macro4B.ink, 1.2))
  p.push(macro4BBadge(590, 128, '3', macro4B.accent))
  p.push(macro4BTxt(560, 86, 'Y = 3600 at r = 16', 10.5, macro4B.ink, 'end', '600'))
  p.push(macro4BPill(150, 396, 'read the slope two ways: h/k = 100 of Y per unit r — and dr/dY = k/h = 0.01', macro4B.mid, 10.5, macro4B.tintA))
  return macro4BSvg(680, 430, 'LM schedule: the line Y = 2000 + 100r in income-interest space through the five money-market points from income 2000 at interest 0 to income 3600 at interest 16, intercept 2000 marked', p.join(''))
}

/* F2 — the money-market pair: two L(r) lines against M/P = 1000       */
const macro4BFig2 = (): string => {
  const p: string[] = []
  const Mx = (L: number): number => 70 + 0.35 * L      // L in [0,1600] → [70,630]
  const Yv = (r: number): number => 345 - 15 * r       // r in [0,20] → [345,45]
  p.push(macro4BRect(8, 8, 664, 414, macro4B.white, macro4B.structure, 1.4, 10))
  p.push(macro4BTxt(340, 30, 'the money market behind every LM point — demand slides, the rate answers', 13, macro4B.ink, 'middle', '700'))
  for (const r of [4, 8, 12, 16]) {
    p.push(macro4BLine(70, Yv(r), 630, Yv(r), macro4B.grid, 1.3, '2 5'))
    p.push(macro4BTxt(60, Yv(r) + 4, String(r), 10.5, macro4B.tealInk, 'end'))
  }
  p.push(macro4BTxt(60, Yv(0) + 4, '0', 10.5, macro4B.tealInk, 'end'))
  for (const L of [400, 800, 1200, 1600]) {
    p.push(macro4BLine(Mx(L), 45, Mx(L), 345, macro4B.grid, 1.3, '2 5'))
    p.push(macro4BTxt(Mx(L), 361, String(L), 10.5, macro4B.tealInk))
  }
  p.push(macro4BLine(70, 45, 70, 345, macro4B.ink, 2))
  p.push(macro4BLine(70, 345, 630, 345, macro4B.ink, 2))
  p.push(macro4BTxt(88, 58, 'interest rate r (%)', 11.5, macro4B.ink, 'start', '700'))
  p.push(macro4BTxt(628, 380, 'real money demanded L, supplied M/P', 11.5, macro4B.ink, 'end', '700'))
  // the two money-demand lines
  p.push(macro4BLine(490, 345, 140, 45, macro4B.teal, 2.6))
  p.push(macro4BLine(630, 345, 280, 45, macro4B.accent, 2.6))
  p.push(macro4BTxt(280, 70, 'L(2400) = 1200 − 50r', 11, macro4B.tealInk, 'middle', '700'))
  p.push(macro4BLine(270, 80, 235, 120, macro4B.tealInk, 1.2))
  p.push(macro4BTxt(560, 70, 'L(3200) = 1600 − 50r', 11, macro4B.accent, 'middle', '700'))
  p.push(macro4BLine(566, 78, 590, 290, macro4B.accent, 1.2))
  // the vertical real money supply
  p.push(macro4BLine(420, 45, 420, 345, macro4B.ink, 2.8))
  p.push(macro4BTxt(428, 58, 'M/P = 1000', 11.5, macro4B.ink, 'start', '700'))
  // equilibria r = 4 and r = 12
  p.push(macro4BLine(70, 285, 420, 285, macro4B.tealInk, 1.4, '5 4'))
  p.push(macro4BLine(70, 165, 420, 165, macro4B.accent, 1.4, '5 4'))
  p.push(macro4BDot(420, 285, macro4B.teal, 4.4))
  p.push(macro4BDot(420, 165, macro4B.accent, 4.4))
  p.push(macro4BPill(452, 274, 'r = 4', macro4B.teal, 11, macro4B.white))
  p.push(macro4BPill(452, 154, 'r = 12', macro4B.accent, 11, macro4B.white))
  // the +Y slide arrow
  p.push(macro4BArrow(322, 205, 446, 205, macro4B.conn, 2.2))
  p.push(macro4BTxt(384, 190, 'Y rises 2400 → 3200:', 11, macro4B.conn, 'middle', '700'))
  p.push(macro4BTxt(384, 224, 'demand slides right, r rises 4 → 12', 10.5, macro4B.conn, 'middle', '700'))
  p.push(macro4BPill(120, 396, 'each point of LM is one cleared money market: pick Y, read the r that makes L = M/P', macro4B.mid, 10.5, macro4B.tintA))
  return macro4BSvg(680, 430, 'Money market diagram: money demand lines for income 2400 and income 3200 falling in the interest rate, against the vertical real money supply line M/P = 1000, clearing at interest 4 and interest 12', p.join(''))
}

/* F3 — the LM shift: M/P 1000 → 1200 moves the line parallel right    */
const macro4BFig3 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.125 * Y      // Y in [0,4400] → [70,620]
  const Yv = (r: number): number => 320 - 14 * r       // r in [0,20] → [320,40]
  p.push(macro4BRect(8, 8, 664, 384, macro4B.white, macro4B.structure, 1.4, 10))
  p.push(macro4BTxt(340, 30, 'the LM shift — M/P 1000 → 1200 lifts the intercept 2000 → 2400, slope unmoved', 13, macro4B.ink, 'middle', '700'))
  for (const r of [4, 8, 12, 16]) {
    p.push(macro4BLine(70, Yv(r), 630, Yv(r), macro4B.grid, 1.3, '2 5'))
    p.push(macro4BTxt(60, Yv(r) + 4, String(r), 10.5, macro4B.tealInk, 'end'))
  }
  p.push(macro4BTxt(60, Yv(0) + 4, '0', 10.5, macro4B.tealInk, 'end'))
  for (const Y of [2000, 2400, 2800, 3200, 3600, 4000]) {
    p.push(macro4BLine(X(Y), 45, X(Y), 320, macro4B.grid, 1.3, '2 5'))
    p.push(macro4BTxt(X(Y), 336, String(Y), 10.5, macro4B.tealInk))
  }
  p.push(macro4BLine(70, 45, 70, 320, macro4B.ink, 2))
  p.push(macro4BLine(70, 320, 630, 320, macro4B.ink, 2))
  p.push(macro4BTxt(88, 58, 'interest rate r (%)', 11.5, macro4B.ink, 'start', '700'))
  p.push(macro4BTxt(628, 356, 'income Y', 11.5, macro4B.ink, 'end', '700'))
  // the two parallel lines
  p.push(macro4BLine(320, 320, 520, 96, macro4B.accent, 2.8))
  p.push(macro4BLine(370, 320, 570, 96, macro4B.teal, 2.8))
  p.push(macro4BTxt(210, 160, 'LM: M/P = 1000', 11, macro4B.accent, 'middle', '700'))
  p.push(macro4BTxt(210, 176, 'Y = 2000 + 100r', 11, macro4B.accent, 'middle', '700'))
  p.push(macro4BTxt(200, 250, 'LM′: M/P = 1200', 11, macro4B.tealInk, 'middle', '700'))
  p.push(macro4BTxt(200, 266, 'Y = 2400 + 100r', 11, macro4B.tealInk, 'middle', '700'))
  p.push(macro4BLine(252, 253, 390, 290, macro4B.tealInk, 1.2))
  // the r = 8 read: 2800 slides to 3200
  p.push(macro4BLine(70, 208, 470, 208, macro4B.tealInk, 1.4, '5 4'))
  p.push(macro4BDot(420, 208, macro4B.accent, 4.4))
  p.push(macro4BDot(470, 208, macro4B.teal, 4.4))
  p.push(macro4BTxt(420, 232, '2800', 10.5, macro4B.accent, 'middle', '700'))
  p.push(macro4BTxt(470, 232, '3200', 10.5, macro4B.tealInk, 'middle', '700'))
  p.push(macro4BArrow(428, 192, 462, 192, macro4B.conn, 2.2))
  p.push(macro4BTxt(445, 182, '+400', 11, macro4B.conn, 'middle', '700'))
  p.push(macro4BPill(120, 358, 'M/P up: every point 400 right — intercept rises, slope never budges', macro4B.mid, 10.5, macro4B.tintA))
  return macro4BSvg(680, 400, 'LM shift: real balances rising from 1000 to 1200 moves the LM line from Y = 2000 + 100r to Y = 2400 + 100r, a parallel right shift of 400 at every interest rate', p.join(''))
}

/* F4 — the slope anatomy: the k arm and the h arm, two panels         */
const macro4BFig4 = (): string => {
  const p: string[] = []
  p.push(macro4BRect(8, 8, 664, 394, macro4B.white, macro4B.structure, 1.4, 10))
  p.push(macro4BTxt(340, 30, 'the slope anatomy — dr/dY = k/h: one dial on transactions, one on speculation', 13, macro4B.ink, 'middle', '700'))
  // panel A — the k arm (fix h = 50, M/P = 1000; vary k)
  const XA = (Y: number): number => 40 + 0.07 * Y      // Y in [0,4000] → [40,320]
  const YA = (r: number): number => 290 - 12 * r       // r in [0,20] → [290,50]
  p.push(macro4BRect(20, 40, 310, 288, macro4B.white, macro4B.sep, 1.6, 8))
  p.push(macro4BTxt(135, 62, 'the k arm', 12, macro4B.ink, 'middle', '700'))
  p.push(macro4BLine(40, 50, 40, 290, macro4B.ink, 2))
  p.push(macro4BLine(40, 290, 320, 290, macro4B.ink, 2))
  p.push(macro4BTxt(44, 76, 'r', 11, macro4B.ink, 'start', '700'))
  p.push(macro4BTxt(316, 306, 'Y', 11, macro4B.ink, 'end', '700'))
  for (const Y of [1000, 2000, 3000]) {
    p.push(macro4BTxt(XA(Y), 304, String(Y), 10.5, macro4B.tealInk))
  }
  // k = 1.0: r = 0.02Y − 20 from (1000, 0) to (2000, 20)
  p.push(macro4BLine(XA(1000), YA(0), XA(2000), YA(20), macro4B.accent, 2.6))
  // k = 0.5: r = 0.01Y − 20 from (2000, 0) to (3600, 16)
  p.push(macro4BLine(XA(2000), YA(0), XA(3600), YA(16), macro4B.teal, 2.6))
  p.push(macro4BTxt(150, 90, 'k = 1.0', 10.5, macro4B.accent, 'start', '700'))
  p.push(macro4BTxt(150, 106, 'dr/dY = 0.02', 10.5, macro4B.accent, 'start', '700'))
  p.push(macro4BTxt(110, 322, 'k = 0.5 → dr/dY = 0.01', 10.5, macro4B.tealInk, 'start', '700'))
  p.push(macro4BTxt(46, 124, 'k up: steeper,', 10.5, macro4B.warn, 'start', '600'))
  p.push(macro4BTxt(46, 140, 'anchor slides left', 10.5, macro4B.warn, 'start', '600'))
  // panel B — the h arm (fix k = 0.5, M/P = 1000; vary h)
  const XB = (Y: number): number => 370 + 0.06 * Y     // Y in [0,4000] → [370,610]
  const YB = (r: number): number => 290 - 12 * r
  p.push(macro4BRect(350, 40, 310, 288, macro4B.white, macro4B.sep, 1.6, 8))
  p.push(macro4BTxt(435, 62, 'the h arm', 12, macro4B.ink, 'middle', '700'))
  p.push(macro4BLine(370, 50, 370, 290, macro4B.ink, 2))
  p.push(macro4BLine(370, 290, 650, 290, macro4B.ink, 2))
  p.push(macro4BTxt(374, 76, 'r', 11, macro4B.ink, 'start', '700'))
  p.push(macro4BTxt(646, 306, 'Y', 11, macro4B.ink, 'end', '700'))
  for (const Y of [3000, 4000]) {
    p.push(macro4BTxt(XB(Y), 304, String(Y), 10.5, macro4B.tealInk))
  }
  // all three lines pass through (2000, 0): h pivots the line about that anchor
  p.push(macro4BLine(XB(2000), YB(0), XB(3000), YB(20), macro4B.warn, 2.6))   // h = 25 → slope 0.02
  p.push(macro4BLine(XB(2000), YB(0), XB(3600), YB(16), macro4B.teal, 2.6))   // h = 50 → slope 0.01
  p.push(macro4BLine(XB(2000), YB(0), XB(4000), YB(10), macro4B.mid, 2.6))    // h = 100 → slope 0.005
  p.push(macro4BDot(XB(2000), YB(0), macro4B.ink, 4))
  p.push(macro4BTxt(560, 66, 'h = 25 → 0.02', 10.5, macro4B.warn, 'start', '700'))
  p.push(macro4BTxt(585, 126, 'h = 50 → 0.01', 10.5, macro4B.tealInk, 'start', '700'))
  p.push(macro4BTxt(580, 150, 'h = 100 → 0.005', 10.5, macro4B.mid, 'start', '700'))
  p.push(macro4BTxt(505, 322, 'all three pivot through Y = 2000', 10.5, macro4B.ink, 'middle', '600'))
  p.push(macro4BTxt(505, 352, 'h up: flatter — the rate answers more', 10.5, macro4B.warn, 'middle', '600'))
  p.push(macro4BPill(120, 366, 'world V anatomy: dr/dY = k/h = 0.5/50 = 0.01 — one unit of r buys 100 of Y', macro4B.mid, 10.5, macro4B.tintA))
  return macro4BSvg(680, 410, 'Slope anatomy in two panels: raising the transaction coefficient k steepens the LM line and pulls its income anchor left, while raising the interest sensitivity h flattens the line as it pivots around income 2000', p.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (exercises)                                        */
/* ------------------------------------------------------------------ */

/* SF1 — the fixed-Y receipts: M/P variants read at Y = 2800           */
const macro4BSF1 = (): string => {
  const p: string[] = []
  p.push(macro4BRect(6, 6, 328, 218, macro4B.white, macro4B.structure, 1.4, 8))
  p.push(macro4BTxt(170, 26, 'fixed Y = 2800 — real balances set the rate', 12, macro4B.ink, 'middle', '700'))
  const bar = (y: number, mpv: number, r: number, color: string) => {
    p.push(macro4BRect(110, y, r * 14, 26, color === macro4B.ink ? macro4B.white : macro4B.tintA, color, 2, 5))
    p.push(macro4BTxt(104, y + 18, `M/P = ${mpv}`, 11, macro4B.ink, 'end', '700'))
    p.push(macro4BTxt(116 + r * 14, y + 18, `r = ${r}`, 12, color, 'start', '700'))
  }
  bar(44, 1200, 4, macro4B.teal)
  bar(90, 1000, 8, macro4B.ink)
  bar(136, 900, 10, macro4B.accent)
  p.push(macro4BLine(110, 182, 260, 182, macro4B.tealInk, 1.4, '3 4'))
  p.push(macro4BTxt(110, 198, 'rate scale: each 14 px is one point of r', 10.5, macro4B.tealInk, 'start', '600'))
  p.push(macro4BTxt(170, 174, 'M/P up → r down; M/P down → r up — one cleared market, two directions', 10.5, macro4B.warn, 'middle', '600'))
  p.push(macro4BTxt(170, 214, 'every row: 0.5 × 2800 − 50r = M/P', 11, macro4B.mid, 'middle', '700'))
  return macro4BSvg(340, 224, 'Receipt bars at fixed income 2800: the money market clears at interest 4 with real balances 1200, at interest 8 with real balances 1000 and at interest 10 with real balances 900', p.join(''))
}

/* SF2 — world M3: the steeper LM Y = 2000 + 50r                       */
const macro4BSF2 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 40 + 0.07 * Y      // Y in [0,4000] → [40,320]
  const Yv = (r: number): number => 230 - 9 * r       // r in [0,20] → [230,50]
  p.push(macro4BRect(6, 6, 348, 258, macro4B.white, macro4B.structure, 1.4, 8))
  p.push(macro4BTxt(180, 26, 'world M3 (h = 25) — the steeper LM', 12, macro4B.ink, 'middle', '700'))
  p.push(macro4BLine(40, 44, 40, 230, macro4B.ink, 2))
  p.push(macro4BLine(40, 230, 330, 230, macro4B.ink, 2))
  p.push(macro4BTxt(44, 56, 'r (%)', 10.5, macro4B.ink, 'start', '700'))
  p.push(macro4BTxt(326, 246, 'income Y', 10.5, macro4B.ink, 'end', '700'))
  for (const Y of [2000, 3000, 4000]) p.push(macro4BTxt(X(Y), 244, String(Y), 10.5, macro4B.tealInk))
  // both lines share the r = 0 anchor 2000: h pivots
  p.push(macro4BLine(X(2000), Yv(0), X(3600), Yv(16), macro4B.accent, 2.4))
  p.push(macro4BLine(X(2000), Yv(0), X(3000), Yv(20), macro4B.warn, 2.4))
  p.push(macro4BTxt(56, 118, 'baseline: h = 50', 10.5, macro4B.accent, 'start', '700'))
  p.push(macro4BTxt(56, 134, 'Y = 2000 + 100r', 10.5, macro4B.accent, 'start', '700'))
  p.push(macro4BTxt(90, 170, 'M3: h = 25', 10.5, macro4B.warn, 'start', '700'))
  p.push(macro4BTxt(90, 186, 'Y = 2000 + 50r', 10.5, macro4B.warn, 'start', '700'))
  // the fixed-Y read at 3000
  p.push(macro4BLine(X(3000), 50, X(3000), 230, macro4B.tealInk, 1.4, '3 4'))
  p.push(macro4BDot(X(3000), Yv(20), macro4B.warn, 4.4))
  p.push(macro4BDot(X(3000), Yv(10), macro4B.accent, 4.4))
  p.push(macro4BTxt(X(3000) + 8, Yv(20) - 4, 'r = 20', 11, macro4B.warn, 'start', '700'))
  p.push(macro4BTxt(X(3000) + 8, Yv(10) + 4, 'r = 10', 11, macro4B.accent, 'start', '700'))
  p.push(macro4BTxt(180, 214, 'at Y = 3000 the tighter money demand needs r = 20, not 10', 10.5, macro4B.ink, 'middle', '600'))
  return macro4BSvg(360, 264, 'World M3 with interest sensitivity 25 gives the steeper LM line Y = 2000 + 50r, reading interest 20 at income 3000 against the baseline interest 10 on Y = 2000 + 100r', p.join(''))
}

/* SF3 — the two limit regimes: trap flat, classical vertical          */
const macro4BSF3 = (): string => {
  const p: string[] = []
  p.push(macro4BRect(6, 6, 348, 248, macro4B.white, macro4B.structure, 1.4, 8))
  p.push(macro4BTxt(180, 26, 'the two limits of the LM family', 12, macro4B.ink, 'middle', '700'))
  // left panel — the liquidity trap
  p.push(macro4BRect(14, 38, 160, 192, macro4B.white, macro4B.sep, 1.6, 8))
  p.push(macro4BTxt(94, 56, 'the liquidity trap', 11.5, macro4B.ink, 'middle', '700'))
  p.push(macro4BLine(30, 62, 30, 212, macro4B.ink, 2))
  p.push(macro4BLine(30, 212, 166, 212, macro4B.ink, 2))
  p.push(macro4BTxt(34, 74, 'r', 11, macro4B.ink, 'start', '700'))
  p.push(macro4BTxt(162, 226, 'Y', 11, macro4B.ink, 'end', '700'))
  p.push(macro4BLine(100, 212, 164, 190, macro4B.teal, 1.8, '5 4'))
  p.push(macro4BTxt(110, 176, 'normal LM', 10.5, macro4B.tealInk, 'middle', '600'))
  p.push(macro4BLine(30, 196, 166, 196, macro4B.warn, 2.8))
  p.push(macro4BTxt(98, 188, 'LM flat — r at its floor', 10.5, macro4B.warn, 'middle', '700'))
  p.push(macro4BTxt(94, 238, 'h → ∞: k/h → 0 — demand infinitely elastic', 10.5, macro4B.warn, 'middle', '600'))
  // right panel — the classical corner
  p.push(macro4BRect(182, 38, 160, 192, macro4B.white, macro4B.sep, 1.6, 8))
  p.push(macro4BTxt(262, 56, 'the classical corner', 11.5, macro4B.ink, 'middle', '700'))
  p.push(macro4BLine(198, 62, 198, 212, macro4B.ink, 2))
  p.push(macro4BLine(198, 212, 334, 212, macro4B.ink, 2))
  p.push(macro4BTxt(202, 74, 'r', 11, macro4B.ink, 'start', '700'))
  p.push(macro4BTxt(330, 226, 'Y', 11, macro4B.ink, 'end', '700'))
  p.push(macro4BLine(268, 212, 332, 190, macro4B.teal, 1.8, '5 4'))
  p.push(macro4BTxt(304, 176, 'normal LM', 10.5, macro4B.tealInk, 'middle', '600'))
  p.push(macro4BLine(268, 62, 268, 212, macro4B.warn, 2.8))
  p.push(macro4BTxt(276, 96, 'LM vertical', 10.5, macro4B.warn, 'start', '700'))
  p.push(macro4BTxt(276, 110, 'at Y = 2000 = 2·M/P', 10.5, macro4B.warn, 'start', '700'))
  p.push(macro4BTxt(268, 226, '2000', 10.5, macro4B.tealInk, 'middle'))
  p.push(macro4BTxt(262, 238, 'h → 0: dr/dY → ∞ — output pinned by M/P', 10.5, macro4B.warn, 'middle', '600'))
  return macro4BSvg(360, 254, 'The two limit regimes of the LM family: in the liquidity trap the line is flat with the rate pinned at its floor, in the classical case the line is vertical with output pinned at 2000', p.join(''))
}

/* ------------------------------------------------------------------ */
/* THE LESSON                                                          */
/* ------------------------------------------------------------------ */


/**
 * part-macro4C.ts — part file for MACROECONOMICS lesson 4.3
 * "Comparative Statics" (LockIn Library, chapter 4 "The IS-LM Machinery",
 * RUN 46 wave 1, seat C).
 *
 * The lesson: what the machinery DOES once lessons 4.1 and 4.2 have built
 * it — move a lever, re-solve the joint system, land the endpoint, and read
 * the receipts. The joint solve is formalized once
 * (r* = (a_IS − a_LM)/(β + γ)) and then re-run for every pinned shift of
 * world V: the fiscal lever (ΔG = +100 → (10, 3000) with the crowding
 * preview ΔI = −50), the monetary lever (ΔM/P = +200 → (6, 3000)), the
 * accommodated pair (→ (8, 3200) with Δr = 0 and the full multiplier
 * riding), the tax cut (T = 160 → (8.6, 2860)), the balanced-budget
 * increase (→ (8.5, 2850), ratio 0.5), the steep-IS regime (d = 15 →
 * (10, 3000)), the flat-LM regime (h = 150 → (4, 3200)), and the policy
 * mix that holds Y = 2800 by draining M/P to 800.
 *
 * Pinned endpoints re-solved from primitives in v-macro4C.ts. Palette =
 * the SPEC-macro4C warm table (no blue/indigo); helpers prefixed macro4C
 * so sibling seats cannot collide. Quiz key [2, 3, 1, 4, 0]. 15 exercises
 * L1..L6 = 2/3/3/3/2/2, answers per the spec census. 4 body figures +
 * 3 solution figures (tax-cut receipt, slope-regime panel, policy-mix
 * panel).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (SPEC-macro4C pinned table — no blue/indigo)   */
/* ------------------------------------------------------------------ */
const macro4C = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff',
} as const
const macro4CFONT = 'system-ui, sans-serif'

/* ------------------------------------------------------------------ */
/* macro4C SVG helpers (plain text only inside <text> — no $, no TeX,  */
/* no caret; negatives use the Unicode minus U+2212; strokes >= 1.2)   */
/* ------------------------------------------------------------------ */
const r4C = (v: number): number => Math.round(v * 10) / 10

const macro4CSvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${r4C(w)} ${r4C(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${macro4CFONT}">${body}</svg>`

const macro4CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color: string = macro4C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${r4C(x)}" y="${r4C(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro4CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = macro4C.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r4C(x1)}" y1="${r4C(y1)}" x2="${r4C(x2)}" y2="${r4C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro4CDot = (
  x: number, y: number, color: string = macro4C.ink, r = 4.2, hollow = false,
): string =>
  `<circle cx="${r4C(x)}" cy="${r4C(y)}" r="${r}" fill="${hollow ? macro4C.white : color}" stroke="${color}" stroke-width="2"/>`

const macro4CRect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${r4C(x)}" y="${r4C(y)}" width="${r4C(w)}" height="${r4C(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

const macro4CArrow = (x1: number, y1: number, x2: number, y2: number, color: string = macro4C.conn, w = 2.2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hl = 8
  const hx = x2 - hl * Math.cos(ang)
  const hy = y2 - hl * Math.sin(ang)
  const px = 3.6 * Math.sin(ang)
  const py = -3.6 * Math.cos(ang)
  const head = `${r4C(x2)},${r4C(y2)} ${r4C(hx + px)},${r4C(hy + py)} ${r4C(hx - px)},${r4C(hy - py)}`
  return `<line x1="${r4C(x1)}" y1="${r4C(y1)}" x2="${r4C(hx)}" y2="${r4C(hy)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${head}" fill="${color}"/>`
}

const macro4CPill = (x: number, y: number, label: string, color: string = macro4C.teal, size = 10.5): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return `<rect x="${r4C(x)}" y="${r4C(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${macro4C.white}" stroke="${color}" stroke-width="1.6"/>` +
    `<text x="${r4C(x + w / 2)}" y="${r4C(y + h / 2 + size * 0.36)}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600">${label}</text>`
}

/* macro4C shared body-figure frame: 680 × 420, axes at x = 70, y = 380 */
const macro4CFrame = (title: string, yLabel: string, xLabel: string): string => {
  const p: string[] = []
  p.push(macro4CRect(8, 8, 664, 404, macro4C.white, macro4C.structure, 1.4, 10))
  p.push(macro4CTxt(340, 30, title, 13, macro4C.ink, 'middle', '700'))
  p.push(macro4CLine(70, 36, 70, 380, macro4C.ink, 2))
  p.push(macro4CLine(70, 380, 630, 380, macro4C.ink, 2))
  p.push(macro4CTxt(84, 52, yLabel, 11.5, macro4C.ink, 'start', '700'))
  p.push(macro4CTxt(78, 372, xLabel, 11.5, macro4C.ink, 'start', '700'))
  // r ticks 4/8/12/16
  for (const [r, y] of [[4, 294], [8, 208], [12, 122], [16, 36]] as const) {
    p.push(macro4CLine(64, y, 70, y, macro4C.ink, 1.6))
    p.push(macro4CTxt(58, y + 4, String(r), 10.5, macro4C.tealInk, 'end', '600'))
  }
  // Y ticks 2000/3000/4000
  for (const [Y, x] of [[2000, 350], [3000, 490], [4000, 630]] as const) {
    p.push(macro4CLine(x, 380, x, 386, macro4C.ink, 1.6))
    p.push(macro4CTxt(x, 398, String(Y), 10.5, macro4C.tealInk, 'middle', '600'))
  }
  return p.join('')
}

/* map helpers for the 680 × 420 frame: income 0..4000 → x 70..630,     */
/* interest 0..16 → y 380..36                                           */
const macro4CX = (Y: number): number => 70 + 0.14 * Y
const macro4CR = (r: number): number => 380 - 21.5 * r

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the IS × LM cross: world V settles at r* = 8, Y* = 2800        */
const macro4CFig1 = (): string => {
  const p: string[] = []
  p.push(macro4CFrame('the IS × LM cross — world V settles at r* = 8, Y* = 2800', 'r (percent)', 'income Y'))
  // dotted guides to the equilibrium
  p.push(macro4CLine(macro4CX(2800), 380, macro4CX(2800), macro4CR(8), macro4C.tealInk, 1.3, '3 4'))
  p.push(macro4CLine(70, macro4CR(8), macro4CX(2800), macro4CR(8), macro4C.tealInk, 1.3, '3 4'))
  // the two schedules
  p.push(macro4CLine(macro4CX(3600), macro4CR(0), macro4CX(2000), macro4CR(16), macro4C.accent, 2.8))
  p.push(macro4CLine(macro4CX(2000), macro4CR(0), macro4CX(3600), macro4CR(16), macro4C.teal, 2.8))
  // schedule labels with leaders
  p.push(macro4CTxt(98, 78, 'IS: Y = 3600 − 100r', 11.5, macro4C.accent, 'start', '700'))
  p.push(macro4CLine(230, 84, 355, 44, macro4C.accent, 1.2))
  p.push(macro4CTxt(582, 58, 'LM: 2000+100r', 11.5, macro4C.teal, 'start', '700'))
  p.push(macro4CLine(590, 64, 568, 42, macro4C.teal, 1.2))
  // curve tags sitting on the lines
  p.push(macro4CPill(526, 318, 'IS', macro4C.accent))
  p.push(macro4CPill(386, 293, 'LM', macro4C.teal))
  // the equilibrium
  p.push(macro4CDot(macro4CX(2800), macro4CR(8), macro4C.accent, 5))
  p.push(macro4CTxt(500, 222, 'E* = (8, 2800)', 12, macro4C.ink, 'start', '700'))
  return macro4CSvg(680, 420, 'IS and LM curves crossing at income 2800 and interest rate 8, the equilibrium marked E star with dotted guides', p.join(''))
}

/* F2 — the fiscal shift: IS slides to 4000 − 100r, the ride ALONG LM  */
const macro4CFig2 = (): string => {
  const p: string[] = []
  p.push(macro4CFrame('the fiscal lever — ΔG = +100 slides IS right; the endpoint rides ALONG LM', 'r (percent)', 'income Y'))
  // legend: dashed = before, solid = after
  p.push(macro4CLine(170, 46, 200, 46, macro4C.ink, 2.2, '5 4'))
  p.push(macro4CTxt(206, 50, 'before the shift', 10.5, macro4C.tealInk, 'start', '600'))
  p.push(macro4CLine(330, 46, 360, 46, macro4C.ink, 2.6))
  p.push(macro4CTxt(366, 50, 'after the shift', 10.5, macro4C.tealInk, 'start', '600'))
  // LM (unchanged) + old IS dashed + new IS solid
  p.push(macro4CLine(macro4CX(2000), macro4CR(0), macro4CX(3600), macro4CR(16), macro4C.teal, 2.8))
  p.push(macro4CLine(macro4CX(3600), macro4CR(0), macro4CX(2000), macro4CR(16), macro4C.accent, 2.2, '6 5'))
  p.push(macro4CLine(macro4CX(4000), macro4CR(0), macro4CX(2400), macro4CR(16), macro4C.accent, 2.8))
  // labels
  p.push(macro4CTxt(98, 78, 'IS: 3600 − 100r (old)', 11.5, macro4C.accent, 'start', '600'))
  p.push(macro4CLine(240, 84, 355, 44, macro4C.accent, 1.2))
  p.push(macro4CTxt(440, 64, 'IS′: 4000 − 100r', 11.5, macro4C.accent, 'start', '700'))
  p.push(macro4CTxt(96, 300, 'LM: 2000 + 100r — unchanged', 11, macro4C.teal, 'start', '600'))
  p.push(macro4CLine(296, 298, 364, 342, macro4C.teal, 1.2))
  // equilibria and the movement arrow along LM
  p.push(macro4CDot(macro4CX(2800), macro4CR(8), macro4C.accent, 4.6, true))
  p.push(macro4CDot(macro4CX(3000), macro4CR(10), macro4C.accent, 5))
  p.push(macro4CArrow(468, 199, 486, 171, macro4C.conn, 2.4))
  p.push(macro4CTxt(500, 150, 'slide along LM', 10.5, macro4C.conn, 'start', '700'))
  // the r-rise arrow on the right margin
  p.push(macro4CArrow(600, macro4CR(8), 600, macro4CR(10), macro4C.conn, 2.4))
  p.push(macro4CTxt(600, 222, 'r: 8 → 10', 11, macro4C.conn, 'middle', '700'))
  // receipts
  p.push(macro4CTxt(340, 410, 'receipts: ΔI = −50 (350 → 300) · ΔC = +150 (2150 → 2300) · 2300 + 300 + 400 = 3000', 11, macro4C.conn, 'middle', '600'))
  return macro4CSvg(680, 420, 'Fiscal shift: IS slides right from 3600 minus 100r to 4000 minus 100r and the equilibrium moves along the unchanged LM curve from rate 8 income 2800 to rate 10 income 3000', p.join(''))
}

/* F3 — the monetary shift: LM slides to 2400 + 100r, the ride ALONG IS */
const macro4CFig3 = (): string => {
  const p: string[] = []
  p.push(macro4CFrame('the monetary lever — ΔM/P = +200 slides LM right', 'r (percent)', 'income Y'))
  // legend
  p.push(macro4CLine(170, 46, 200, 46, macro4C.ink, 2.2, '5 4'))
  p.push(macro4CTxt(206, 50, 'before the shift', 10.5, macro4C.tealInk, 'start', '600'))
  p.push(macro4CLine(330, 46, 360, 46, macro4C.ink, 2.6))
  p.push(macro4CTxt(366, 50, 'after the shift', 10.5, macro4C.tealInk, 'start', '600'))
  // IS (unchanged) + old LM dashed + new LM solid
  p.push(macro4CLine(macro4CX(3600), macro4CR(0), macro4CX(2000), macro4CR(16), macro4C.accent, 2.8))
  p.push(macro4CLine(macro4CX(2000), macro4CR(0), macro4CX(3600), macro4CR(16), macro4C.teal, 2.2, '6 5'))
  p.push(macro4CLine(macro4CX(2400), macro4CR(0), macro4CX(4000), macro4CR(16), macro4C.teal, 2.8))
  // labels
  p.push(macro4CTxt(96, 300, 'IS: 3600 − 100r — unchanged', 11, macro4C.accent, 'start', '600'))
  p.push(macro4CLine(300, 298, 544, 356, macro4C.accent, 1.2))
  p.push(macro4CTxt(510, 304, 'LM′: 2400+100r', 11.5, macro4C.teal, 'middle', '700'))
  p.push(macro4CLine(505, 292, 478, 262, macro4C.teal, 1.2))
  p.push(macro4CTxt(98, 78, 'LM: 2000 + 100r (old)', 11.5, macro4C.teal, 'start', '600'))
  p.push(macro4CLine(245, 84, 500, 150, macro4C.teal, 1.2))
  // equilibria and the movement arrow along IS
  p.push(macro4CDot(macro4CX(2800), macro4CR(8), macro4C.teal, 4.6, true))
  p.push(macro4CDot(macro4CX(3000), macro4CR(6), macro4C.teal, 5))
  p.push(macro4CArrow(468, 214, 484, 240, macro4C.conn, 2.4))
  p.push(macro4CTxt(500, 280, 'slide along IS', 10.5, macro4C.conn, 'start', '700'))
  // the r-fall arrow on the right margin
  p.push(macro4CArrow(600, macro4CR(8), 600, macro4CR(6), macro4C.conn, 2.4))
  p.push(macro4CTxt(600, 266, 'r: 8 → 6', 11, macro4C.conn, 'middle', '700'))
  // receipts
  p.push(macro4CTxt(340, 410, 'receipts: ΔI = +50 (350 → 400) · ΔC = +150 (2150 → 2300) · 2300 + 400 + 300 = 3000', 11, macro4C.conn, 'middle', '600'))
  return macro4CSvg(680, 420, 'Monetary shift: LM slides right from 2000 plus 100r to 2400 plus 100r and the equilibrium moves along the unchanged IS curve from rate 8 income 2800 to rate 6 income 3000', p.join(''))
}

/* F4 — the accommodation overlay: both shift, Δr = 0, Y carries it all */
const macro4CFig4 = (): string => {
  const p: string[] = []
  p.push(macro4CFrame('accommodation — both levers, Δr = 0, the full multiplier', 'r (percent)', 'income Y'))
  // old pair dashed, new pair solid
  p.push(macro4CLine(macro4CX(3600), macro4CR(0), macro4CX(2000), macro4CR(16), macro4C.accent, 2.2, '6 5'))
  p.push(macro4CLine(macro4CX(2000), macro4CR(0), macro4CX(3600), macro4CR(16), macro4C.teal, 2.2, '6 5'))
  p.push(macro4CLine(macro4CX(4000), macro4CR(0), macro4CX(2400), macro4CR(16), macro4C.accent, 2.8))
  p.push(macro4CLine(macro4CX(2400), macro4CR(0), macro4CX(4000), macro4CR(16), macro4C.teal, 2.8))
  // legend
  p.push(macro4CLine(170, 46, 200, 46, macro4C.ink, 2.2, '5 4'))
  p.push(macro4CTxt(206, 50, 'before the shifts', 10.5, macro4C.tealInk, 'start', '600'))
  p.push(macro4CLine(330, 46, 360, 46, macro4C.ink, 2.6))
  p.push(macro4CTxt(366, 50, 'after both', 10.5, macro4C.tealInk, 'start', '600'))
  // labels
  p.push(macro4CTxt(345, 64, 'IS′: 4000 − 100r', 11.5, macro4C.accent, 'end', '700'))
  p.push(macro4CLine(350, 68, 438, 88, macro4C.accent, 1.2))
  p.push(macro4CTxt(628, 360, 'LM′: 2400 + 100r', 11.5, macro4C.teal, 'end', '700'))
  // equilibria at the SAME rate
  p.push(macro4CLine(70, macro4CR(8), macro4CX(3200), macro4CR(8), macro4C.tealInk, 1.3, '3 4'))
  p.push(macro4CLine(macro4CX(3200), 380, macro4CX(3200), macro4CR(8), macro4C.tealInk, 1.3, '3 4'))
  p.push(macro4CDot(macro4CX(2800), macro4CR(8), macro4C.ink, 4.6, true))
  p.push(macro4CDot(macro4CX(3200), macro4CR(8), macro4C.structure, 5.4))
  // the Δr = 0 highlight: double arrow at the shared rate
  p.push(macro4CArrow(470, 186, 510, 186, macro4C.conn, 2.2))
  p.push(macro4CArrow(510, 186, 470, 186, macro4C.conn, 2.2))
  p.push(macro4CTxt(490, 176, 'Δr = 0', 11.5, macro4C.conn, 'middle', '700'))
  // leaders to the two equilibria
  p.push(macro4CTxt(336, 240, 'new E = (8, 3200)', 11.5, macro4C.ink, 'end', '700'))
  p.push(macro4CLine(342, 236, 510, 212, macro4C.ink, 1.2))
  p.push(macro4CTxt(300, 300, 'old E* = (8, 2800)', 11, macro4C.ink, 'end', '600'))
  p.push(macro4CLine(306, 296, 454, 214, macro4C.ink, 1.2))
  // receipts
  p.push(macro4CTxt(340, 410, 'receipts: Δr = 0 · ΔI = 0 · ΔC = +300 (2150 → 2450) · 2450 + 350 + 400 = 3200', 11, macro4C.conn, 'middle', '600'))
  return macro4CSvg(680, 420, 'Accommodation overlay: both IS and LM slide right, the interest rate stays at 8 while income rises from 2800 to 3200, highlighted by a double arrow at zero rate change', p.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (exercises)                                        */
/* ------------------------------------------------------------------ */

/* SF1 — the tax-cut receipt: T 200 → 160, IS 3600 → 3720, (8.6, 2860) */
const macro4CSF1 = (): string => {
  const p: string[] = []
  // mini frame: income 2000..4000 → x 36..216, r 0..16 → y 168..32
  const xY = (Y: number): number => 36 + (Y - 2000) * 0.09
  const yR = (r: number): number => 168 - 8.5 * r
  p.push(macro4CRect(6, 6, 328, 198, macro4C.white, macro4C.structure, 1.4, 8))
  p.push(macro4CTxt(170, 26, 'the tax-cut endpoint (8.6, 2860)', 12, macro4C.ink, 'middle', '700'))
  p.push(macro4CLine(30, 168, 240, 168, macro4C.ink, 1.8))
  p.push(macro4CLine(30, 168, 30, 30, macro4C.ink, 1.8))
  p.push(macro4CTxt(238, 178, 'Y', 10.5, macro4C.ink, 'end', '700'))
  p.push(macro4CTxt(40, 38, 'r', 10.5, macro4C.ink, 'start', '700'))
  // LM solid (unchanged), old IS dashed, new IS solid
  p.push(macro4CLine(xY(2000), yR(0), xY(3600), yR(16), macro4C.teal, 2.4))
  p.push(macro4CLine(xY(3600), yR(0), xY(2000), yR(16), macro4C.accent, 1.8, '5 4'))
  p.push(macro4CLine(xY(3720), yR(0), xY(2120), yR(16), macro4C.accent, 2.4))
  p.push(macro4CTxt(244, 60, 'LM', 10.5, macro4C.teal, 'start', '700'))
  p.push(macro4CTxt(60, 46, 'IS′', 10.5, macro4C.accent, 'start', '700'))
  p.push(macro4CTxt(96, 120, 'IS', 10.5, macro4C.accent, 'start', '600'))
  // equilibria
  p.push(macro4CDot(xY(2800), yR(8), macro4C.accent, 3.6, true))
  p.push(macro4CDot(xY(2860), yR(8.6), macro4C.accent, 4.4))
  p.push(macro4CTxt(xY(2860) + 10, yR(8.6) - 4, '(8.6, 2860)', 10.5, macro4C.ink, 'start', '700'))
  // receipt strip
  p.push(macro4CTxt(170, 196, 'T: 200 → 160 · A: 900 → 930 · IS: 3600 → 3720 · ΔY = +60', 10.5, macro4C.conn, 'middle', '600'))
  return macro4CSvg(340, 210, 'Tax cut diagram: IS slides slightly right from 3600 to 3720, equilibrium moves along LM from 8 and 2800 to 8.6 and 2860', p.join(''))
}

/* SF2 — the slope-regime panel: steep IS (d = 15) and flat LM (h = 150) */
const macro4CSF2 = (): string => {
  const p: string[] = []
  p.push(macro4CRect(6, 6, 328, 198, macro4C.white, macro4C.structure, 1.4, 8))
  p.push(macro4CTxt(170, 24, 'slope regimes — steep IS, flat LM', 12, macro4C.ink, 'middle', '700'))
  // left mini-panel: steep IS (d = 15): Y = 3600 − 60r vs LM 2000 + 100r
  const xL = (Y: number): number => 24 + (Y - 2000) * 0.04
  const yS = (r: number): number => 172 - 8 * r
  p.push(macro4CTxt(87, 40, 'steep IS (d = 15)', 10.5, macro4C.conn, 'middle', '700'))
  p.push(macro4CLine(18, 172, 140, 172, macro4C.ink, 1.6))
  p.push(macro4CLine(18, 172, 18, 44, macro4C.ink, 1.6))
  p.push(macro4CLine(xL(2000), yS(0), xL(3600), yS(16), macro4C.teal, 2.2))
  p.push(macro4CLine(xL(3600), yS(0), xL(2000), yS(16), macro4C.accent, 1.6, '5 4'))
  p.push(macro4CLine(xL(3600), yS(0), xL(2640), yS(16), macro4C.accent, 2.4))
  p.push(macro4CDot(xL(3000), yS(10), macro4C.accent, 4))
  p.push(macro4CTxt(xL(3000) + 6, yS(10) - 6, '(10, 3000)', 10.5, macro4C.ink, 'start', '700'))
  p.push(macro4CTxt(87, 196, '1600 = 160r → r = 10', 10.5, macro4C.conn, 'middle', '600'))
  // right mini-panel: flat LM (h = 150): Y = 2000 + 300r vs IS 3600 − 100r
  const xR = (Y: number): number => 190 + (Y - 2000) * 0.04
  p.push(macro4CTxt(253, 40, 'flat LM (h = 150)', 10.5, macro4C.conn, 'middle', '700'))
  p.push(macro4CLine(184, 172, 314, 172, macro4C.ink, 1.6))
  p.push(macro4CLine(184, 172, 184, 44, macro4C.ink, 1.6))
  p.push(macro4CLine(xR(3600), yS(0), xR(2000), yS(16), macro4C.accent, 2.2))
  p.push(macro4CLine(xR(2000), yS(0), xR(3600), yS(16), macro4C.teal, 1.6, '5 4'))
  p.push(macro4CLine(xR(2000), yS(0), xR(5000), yS(10), macro4C.teal, 2.4))
  p.push(macro4CDot(xR(3200), yS(4), macro4C.teal, 4))
  p.push(macro4CTxt(xR(3200) + 6, yS(4) - 6, '(4, 3200)', 10.5, macro4C.ink, 'start', '700'))
  p.push(macro4CTxt(253, 196, '1600 = 400r → r = 4', 10.5, macro4C.conn, 'middle', '600'))
  return macro4CSvg(340, 210, 'Two mini panels: a steeper IS curve crossing LM at rate 10 income 3000, and a flatter LM curve crossing IS at rate 4 income 3200', p.join(''))
}

/* SF3 — the policy-mix panel: IS 4000 − 100r wants r = 12 at Y = 2800; */
/* the LM must pass (2800, 12) → intercept 1600 → M/P = 800             */
const macro4CSF3 = (): string => {
  const p: string[] = []
  const xY = (Y: number): number => 36 + (Y - 2000) * 0.09
  const yR = (r: number): number => 172 - 8.75 * r
  p.push(macro4CRect(6, 6, 328, 198, macro4C.white, macro4C.structure, 1.4, 8))
  p.push(macro4CTxt(170, 26, 'the policy mix — hold Y = 2800 at r = 12', 12, macro4C.ink, 'middle', '700'))
  p.push(macro4CLine(30, 172, 250, 172, macro4C.ink, 1.8))
  p.push(macro4CLine(30, 172, 30, 30, macro4C.ink, 1.8))
  p.push(macro4CTxt(248, 182, 'Y', 10.5, macro4C.ink, 'end', '700'))
  p.push(macro4CTxt(40, 38, 'r', 10.5, macro4C.ink, 'start', '700'))
  // old LM dashed, new IS solid, required LM solid
  p.push(macro4CLine(xY(2000), yR(0), xY(3600), yR(16), macro4C.teal, 1.8, '5 4'))
  p.push(macro4CLine(xY(4000), yR(0), xY(2400), yR(16), macro4C.accent, 2.4))
  p.push(macro4CLine(xY(1800), yR(0), xY(3200), yR(16), macro4C.teal, 2.4))
  p.push(macro4CTxt(254, 60, 'LM', 10.5, macro4C.teal, 'start', '700'))
  p.push(macro4CTxt(96, 46, 'IS′', 10.5, macro4C.accent, 'start', '700'))
  p.push(macro4CTxt(238, 96, 'LM req', 10.5, macro4C.teal, 'start', '700'))
  // the anchor point the required LM must pass through
  p.push(macro4CLine(xY(2800), 172, xY(2800), yR(12), macro4C.tealInk, 1.3, '3 4'))
  p.push(macro4CLine(30, yR(12), xY(2800), yR(12), macro4C.tealInk, 1.3, '3 4'))
  p.push(macro4CDot(xY(2800), yR(12), macro4C.conn, 4.4))
  p.push(macro4CTxt(xY(2800) + 8, yR(12) - 8, '(2800, 12)', 10.5, macro4C.ink, 'start', '700'))
  // the fiscal-alone landing, for contrast
  p.push(macro4CDot(xY(3000), yR(10), macro4C.accent, 3.6, true))
  p.push(macro4CTxt(xY(3000) + 8, yR(10) + 12, 'fiscal alone: (10, 3000)', 10.5, macro4C.accent, 'start', '600'))
  // receipt strip
  p.push(macro4CTxt(170, 196, 'M/P: 1000 → 800 (ΔM/P = −200) · Y held at 2800', 10.5, macro4C.conn, 'middle', '600'))
  return macro4CSvg(340, 210, 'Policy mix diagram: the shifted IS wants rate 12 at income 2800, so the required LM curve with real balances 800 passes through the point income 2800 rate 12', p.join(''))
}

/* ------------------------------------------------------------------ */
/* THE LESSON                                                          */
/* ------------------------------------------------------------------ */


/**
 * part-macro4D.ts — part file for MACROECONOMICS lesson 4.4
 * "Crowding-Out Priced" (EXAM-GAP LANE RUN 46, seat D; the swarm
 * launch died empty twice with nothing staged, so the lesson is
 * authored ORCHESTRATOR-SOLO per the amendment-5 ladder, the
 * run-5/13/33 precedent).
 *
 * The lesson: what the joint IS-LM market does to the multiplier
 * promise — ΔG = +100 promised ΔY = 400 (4 × 100) but delivered
 * ΔY = 200 at (10, 3000); the wedge 200 = mult × |ΔI| = 4 × 50 with
 * ΔI = d·Δr = 25 × 2 = 50 (investment 350 → 300 as r rises 8 → 10);
 * the honesty formula ΔY_actual = promise − mult·d·Δr = 400 − 200
 * = 200; the fiscal ratio 2 vs the accommodated ratio 4 (ΔM/P = +200
 * pins r = 8, endpoint (8, 3200), ΔI = 0, the promise kept); the two
 * limit regimes — the liquidity trap (h→∞, horizontal LM: fiscal full
 * 400, monetary 0) and the classical region (h→0, vertical LM at
 * Y = 2·M/P = 2000: fiscal 0, monetary +400); the balanced-budget
 * receipt ΔY = 50, ratio 0.5, as the honest-crowding cousin.
 *
 * Pinned numbers (recomputed in v-macro4D.ts): promise 400; actual
 * 200; accommodated 400; gap 200 = 4 × 50; ΔI = 50; fiscal ratio 2;
 * accommodated ratio 4; trap receipts (400, 0); classical receipts
 * (0, +400); balanced-budget ΔY = 50; the triplet (400, 200, 400).
 * Palette = macro4D (vivid warm table only); helpers prefixed macro4D
 * so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (COMMON_SPEC warm-hue table — no blue/indigo)  */
/* ------------------------------------------------------------------ */
const macro4D = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff',
} as const
const macro4DFONT = 'system-ui, sans-serif'

/* ------------------------------------------------------------------ */
/* macro4D SVG helpers (plain text only inside <text> — no $, no TeX,  */
/* no caret; negatives use the Unicode minus U+2212; strokes >= 1.2)   */
/* ------------------------------------------------------------------ */
const r4D = (v: number): number => Math.round(v * 10) / 10

const macro4DSvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${r4D(w)} ${r4D(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${macro4DFONT}">${body}</svg>`

const macro4DTxt = (
  x: number, y: number, s: string,
  size = 12.5, color: string = macro4D.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${r4D(x)}" y="${r4D(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro4DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = macro4D.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r4D(x1)}" y1="${r4D(y1)}" x2="${r4D(x2)}" y2="${r4D(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro4DDot = (
  x: number, y: number, color: string = macro4D.ink, r = 4.2, hollow = false,
): string =>
  `<circle cx="${r4D(x)}" cy="${r4D(y)}" r="${r}" fill="${hollow ? macro4D.white : color}" stroke="${color}" stroke-width="2"/>`

const macro4DRect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${r4D(x)}" y="${r4D(y)}" width="${r4D(w)}" height="${r4D(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

const macro4DArrow = (x1: number, y1: number, x2: number, y2: number, color: string = macro4D.conn, w = 2.2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hl = 8
  const hx = x2 - hl * Math.cos(ang)
  const hy = y2 - hl * Math.sin(ang)
  const px = 3.6 * Math.sin(ang)
  const py = -3.6 * Math.cos(ang)
  const head = `${r4D(x2)},${r4D(y2)} ${r4D(hx + px)},${r4D(hy + py)} ${r4D(hx - px)},${r4D(hy - py)}`
  return `<line x1="${r4D(x1)}" y1="${r4D(y1)}" x2="${r4D(hx)}" y2="${r4D(hy)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${head}" fill="${color}"/>`
}

const macro4DPill = (x: number, y: number, label: string, color: string = macro4D.teal, size = 10.5): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return `<rect x="${r4D(x)}" y="${r4D(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${macro4D.white}" stroke="${color}" stroke-width="1.6"/>` +
    `<text x="${r4D(x + w / 2)}" y="${r4D(y + h / 2 + size * 0.36)}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600">${label}</text>`
}

/* macro4D shared body-figure frame: 680 × 420, axes at x = 70, y = 380 */
const macro4DFrame = (title: string, yLabel: string, xLabel: string): string => {
  const p: string[] = []
  p.push(macro4DRect(8, 8, 664, 404, macro4D.white, macro4D.structure, 1.4, 10))
  p.push(macro4DTxt(340, 30, title, 13, macro4D.ink, 'middle', '700'))
  p.push(macro4DLine(70, 36, 70, 380, macro4D.ink, 2))
  p.push(macro4DLine(70, 380, 630, 380, macro4D.ink, 2))
  p.push(macro4DTxt(84, 52, yLabel, 11.5, macro4D.ink, 'start', '700'))
  p.push(macro4DTxt(78, 372, xLabel, 11.5, macro4D.ink, 'start', '700'))
  // r ticks 4/8/12/16
  for (const [r, y] of [[4, 294], [8, 208], [12, 122], [16, 36]] as const) {
    p.push(macro4DLine(64, y, 70, y, macro4D.ink, 1.6))
    p.push(macro4DTxt(58, y + 4, String(r), 10.5, macro4D.tealInk, 'end', '600'))
  }
  // Y ticks 2000/3000/4000
  for (const [Y, x] of [[2000, 350], [3000, 490], [4000, 630]] as const) {
    p.push(macro4DLine(x, 380, x, 386, macro4D.ink, 1.6))
    p.push(macro4DTxt(x, 398, String(Y), 10.5, macro4D.tealInk, 'middle', '600'))
  }
  return p.join('')
}

/* map helpers for the 680 × 420 frame: income 0..4000 → x 70..630,     */
/* interest 0..16 → y 380..36                                           */
const macro4DX = (Y: number): number => 70 + 0.14 * Y
const macro4DR = (r: number): number => 380 - 21.5 * r

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the triplet bar register: 400 / 200 / 400                      */
const macro4DFig1 = (): string => {
  const p: string[] = []
  p.push(macro4DRect(8, 8, 664, 404, macro4D.white, macro4D.structure, 1.4, 10))
  p.push(macro4DTxt(340, 30, 'the crowding-out ledger — the triplet (400, 200, 400)', 13, macro4D.ink, 'middle', '700'))
  // baseline
  p.push(macro4DLine(80, 340, 620, 340, macro4D.ink, 2))
  // scale: 400 → 260px tall (y 340 → 80)
  const bars: Array<[number, number, string, string, string]> = [
    [130, 400, macro4D.teal, 'promise', '4 × 100'],
    [330, 200, macro4D.accent, 'actual', 'the joint market'],
    [530, 400, macro4D.mid, 'accommodated', 'ΔM/P = +200'],
  ]
  for (const [cx, val, color, name, sub] of bars) {
    const h = (val / 400) * 260
    p.push(macro4DRect(cx - 55, 340 - h, 110, h, color, '', 0, 6))
    p.push(macro4DTxt(cx, 340 - h + 22, String(val), 15, macro4D.white, 'middle', '700'))
    p.push(macro4DTxt(cx, 362, name, 12.5, macro4D.ink, 'middle', '700'))
    p.push(macro4DTxt(cx, 380, sub, 10.5, macro4D.tealInk, 'middle', '600'))
  }
  // the gap bracket between promise and actual
  p.push(macro4DLine(185, 80, 185, 340, macro4D.warn, 1.3, '3 4'))
  p.push(macro4DLine(330, 80, 330, 140, macro4D.warn, 1.3, '3 4'))
  p.push(macro4DArrow(185, 110, 330, 110, macro4D.warn, 2))
  p.push(macro4DTxt(258, 100, 'gap 200', 12, macro4D.warn, 'middle', '700'))
  p.push(macro4DTxt(230, 132, 'the wedge', 10.5, macro4D.warn, 'middle', '600'))
  return macro4DSvg(680, 420, 'Bar register of the crowding-out ledger: the promise of 400, the actual 200, the accommodated 400, with the 200 gap annotated as the crowding-out wedge.', p.join(''))
}

/* F2 — the crowding-out wedge on the cross                            */
const macro4DFig2 = (): string => {
  const p: string[] = []
  p.push(macro4DFrame('the wedge on the cross — promised 3200, delivered 3000', 'r (percent)', 'income Y'))
  // base schedules
  p.push(macro4DLine(macro4DX(3600), macro4DR(0), macro4DX(2000), macro4DR(16), macro4D.accent, 2.4))
  p.push(macro4DLine(macro4DX(2000), macro4DR(0), macro4DX(3600), macro4DR(16), macro4D.teal, 2.4))
  // shifted IS (ΔG = +100): Y = 4000 − 100r
  p.push(macro4DLine(macro4DX(4000), macro4DR(0), macro4DX(2400), macro4DR(16), macro4D.accent, 2.8))
  // base E
  p.push(macro4DDot(macro4DX(2800), macro4DR(8), macro4D.ink, 4.2))
  p.push(macro4DTxt(macro4DX(2800) - 16, macro4DR(8) + 22, 'E (8, 2800)', 10.5, macro4D.ink, 'middle', '600'))
  // promised landing (8, 3200) hollow on the shifted IS at old r
  p.push(macro4DDot(macro4DX(3200), macro4DR(8), macro4D.accent, 4.6, true))
  p.push(macro4DTxt(524, 172, 'promised (8, 3200)', 10.5, macro4D.accent, 'start', '600'))
  // actual landing (10, 3000) filled
  p.push(macro4DDot(macro4DX(3000), macro4DR(10), macro4D.warn, 5))
  p.push(macro4DTxt(420, 140, 'actual (10, 3000)', 10.5, macro4D.warn, 'middle', '700'))
  p.push(macro4DLine(430, 146, 458, 162, macro4D.warn, 1.2))
  // the wedge: promised 3200 → actual 3000 along r = 8, then the ride down LM
  p.push(macro4DArrow(macro4DX(3200), macro4DR(8), macro4DX(3000), macro4DR(8), macro4D.warn, 2))
  p.push(macro4DArrow(macro4DX(3000), macro4DR(8), macro4DX(3000), macro4DR(10), macro4D.conn, 2))
  p.push(macro4DTxt(524, 150, 'wedge 200', 10.5, macro4D.warn, 'start', '700'))
  p.push(macro4DLine(556, 158, 490, 204, macro4D.warn, 1.2))
  p.push(macro4DTxt(500, 244, 'r: 8 → 10', 10.5, macro4D.conn, 'start', '700'))
  // labels
  p.push(macro4DTxt(96, 96, 'IS: Y = 3600 − 100r', 11, macro4D.accent, 'start', '700'))
  p.push(macro4DLine(150, 88, 404, 112, macro4D.accent, 1.2))
  p.push(macro4DTxt(98, 78, 'IS′: Y = 4000 − 100r', 11, macro4D.accent, 'start', '700'))
  p.push(macro4DTxt(596, 58, 'LM: Y = 2000 + 100r', 11, macro4D.teal, 'end', '700'))
  return macro4DSvg(680, 420, 'The crowding-out wedge on the IS-LM cross: the fiscal shift promises a landing at (8, 3200), but the rising rate rides the economy along LM to the actual endpoint (10, 3000), leaving a 200 wedge.', p.join(''))
}

/* F3 — the extreme regimes: horizontal vs vertical LM                 */
const macro4DFig3 = (): string => {
  const p: string[] = []
  p.push(macro4DRect(8, 8, 664, 404, macro4D.white, macro4D.structure, 1.4, 10))
  p.push(macro4DTxt(340, 30, 'the two limits — the trap and the classical region', 13, macro4D.ink, 'middle', '700'))
  // divider
  p.push(macro4DLine(340, 44, 340, 392, macro4D.sep, 1.6, '4 5'))
  // LEFT: liquidity trap — horizontal LM at r = 4 (visual), IS shifted right
  p.push(macro4DTxt(184, 56, 'liquidity trap (h → ∞)', 12, macro4D.teal, 'middle', '700'))
  p.push(macro4DLine(30, 356, 320, 356, macro4D.ink, 1.8)) // x-axis left
  p.push(macro4DLine(40, 70, 40, 356, macro4D.ink, 1.8)) // y-axis left
  p.push(macro4DLine(40, 160, 320, 160, macro4D.teal, 3)) // horizontal LM
  p.push(macro4DTxt(296, 150, 'LM flat', 11, macro4D.teal, 'end', '700'))
  p.push(macro4DLine(150, 340, 210, 100, macro4D.accent, 2.4)) // steep IS
  p.push(macro4DLine(190, 340, 250, 100, macro4D.accent, 2.4)) // shifted IS
  p.push(macro4DArrow(160, 200, 220, 200, macro4D.accent, 2))
  p.push(macro4DDot(181, 160, macro4D.ink, 4))
  p.push(macro4DDot(226, 160, macro4D.warn, 4.6))
  p.push(macro4DTxt(184, 380, 'fiscal rides the flat LM: full 400', 10.5, macro4D.tealInk, 'middle', '600'))
  p.push(macro4DTxt(184, 120, 'Δr = 0, ΔI = 0', 10.5, macro4D.teal, 'middle', '700'))
  // RIGHT: classical — vertical LM at Y = 2000 (visual)
  p.push(macro4DTxt(500, 56, 'classical region (h → 0)', 12, macro4D.tealInk, 'middle', '700'))
  p.push(macro4DLine(360, 356, 640, 356, macro4D.ink, 1.8))
  p.push(macro4DLine(370, 70, 370, 356, macro4D.ink, 1.8))
  p.push(macro4DLine(480, 80, 480, 356, macro4D.teal, 3)) // vertical LM
  p.push(macro4DTxt(492, 96, 'LM vertical', 11, macro4D.teal, 'start', '700'))
  p.push(macro4DTxt(480, 372, 'Y = 2·M/P', 10.5, macro4D.tealInk, 'middle', '700'))
  p.push(macro4DLine(410, 340, 560, 120, macro4D.accent, 2.4)) // flat IS
  p.push(macro4DLine(440, 340, 590, 120, macro4D.accent, 2.4)) // shifted IS
  p.push(macro4DArrow(520, 230, 560, 230, macro4D.accent, 2))
  p.push(macro4DDot(486, 208, macro4D.ink, 4))
  p.push(macro4DTxt(452, 196, 'E', 10.5, macro4D.ink, 'start', '700'))
  p.push(macro4DDot(480, 160, macro4D.warn, 4.6, true))
  p.push(macro4DTxt(500, 168, 'fiscal lands here', 10.5, macro4D.warn, 'start', '600'))
  p.push(macro4DTxt(500, 392, 'fiscal 0 — only money moves Y', 10.5, macro4D.tealInk, 'middle', '600'))
  p.push(macro4DTxt(590, 108, 'ΔY = +400', 10.5, macro4D.conn, 'start', '700'))
  return macro4DSvg(680, 420, 'Two mini-panels of the LM limit regimes: the liquidity trap with a horizontal LM where fiscal policy delivers the full 400, and the classical region with a vertical LM at Y = 2 M over P where fiscal delivers nothing and money delivers 400.', p.join(''))
}

/* F4 — the two ratios: 2 vs 4 on the same ΔG = 100                    */
const macro4DFig4 = (): string => {
  const p: string[] = []
  p.push(macro4DRect(8, 8, 664, 404, macro4D.white, macro4D.structure, 1.4, 10))
  p.push(macro4DTxt(340, 30, 'the same ΔG = 100, two ratios — 2 without, 4 with accommodation', 13, macro4D.ink, 'middle', '700'))
  p.push(macro4DLine(80, 330, 620, 330, macro4D.ink, 2))
  const bars: Array<[number, number, string, string]> = [
    [240, 2, macro4D.accent, 'crowded: ΔY = 200'],
    [440, 4, macro4D.mid, 'accommodated: ΔY = 400'],
  ]
  for (const [cx, ratio, color, label] of bars) {
    const h = ratio * 60
    p.push(macro4DRect(cx - 60, 330 - h, 120, h, color, '', 0, 6))
    p.push(macro4DTxt(cx, 330 - h + 24, String(ratio), 16, macro4D.white, 'middle', '700'))
    p.push(macro4DTxt(cx, 352, label, 11, macro4D.ink, 'middle', '700'))
  }
  p.push(macro4DLine(180, 270, 180, 330, macro4D.warn, 1.3, '3 4'))
  p.push(macro4DTxt(340, 272, 'wedge 200', 11.5, macro4D.warn, 'middle', '700'))
  p.push(macro4DArrow(180, 286, 380, 286, macro4D.warn, 2))
  p.push(macro4DTxt(340, 382, 'ΔY per unit of ΔG — the ratio IS the honesty report', 11, macro4D.tealInk, 'middle', '600'))
  return macro4DSvg(680, 420, 'Two bars comparing the fiscal ratio 2 without accommodation against the accommodated ratio 4, with the 200 wedge arrow between them.', p.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES                                                    */
/* ------------------------------------------------------------------ */

/* SF1 — the ΔI ladder: r 8 → 10 taxes investment 350 → 300           */
const macro4DSF1 = (): string => {
  const p: string[] = []
  p.push(macro4DRect(8, 8, 472, 240, macro4D.white, macro4D.tealInk, 1.4, 10))
  p.push(macro4DTxt(236, 30, 'the investment displacement — ΔI = d·Δr = 25 × 2 = 50', 12, macro4D.ink, 'middle', '700'))
  p.push(macro4DLine(60, 200, 430, 200, macro4D.ink, 1.8))
  p.push(macro4DLine(60, 40, 60, 200, macro4D.ink, 1.8))
  // investment schedule I = 550 − 25r: r=8 → 350, r=10 → 300
  p.push(macro4DLine(100, 70, 420, 175, macro4D.teal, 2.6))
  p.push(macro4DTxt(330, 78, 'I = 550 − 25r', 11.5, macro4D.teal, 'middle', '700'))
  p.push(macro4DLine(180, 200, 180, 108, macro4D.tealInk, 1.3, '3 4'))
  p.push(macro4DDot(180, 108, macro4D.ink, 4))
  p.push(macro4DTxt(180, 214, 'r = 8', 10.5, macro4D.tealInk, 'middle', '600'))
  p.push(macro4DTxt(96, 112, 'I = 350', 10.5, macro4D.ink, 'end', '700'))
  p.push(macro4DLine(260, 200, 260, 132, macro4D.tealInk, 1.3, '3 4'))
  p.push(macro4DDot(260, 132, macro4D.warn, 4.6))
  p.push(macro4DTxt(260, 214, 'r = 10', 10.5, macro4D.tealInk, 'middle', '600'))
  p.push(macro4DTxt(96, 136, 'I = 300', 10.5, macro4D.warn, 'end', '700'))
  p.push(macro4DArrow(180, 90, 260, 90, macro4D.warn, 2))
  p.push(macro4DTxt(220, 84, 'ΔI = −50', 11, macro4D.warn, 'middle', '700'))
  return macro4DSvg(480, 240, 'Solution figure: the investment schedule I = 550 minus 25r read at r = 8 and r = 10, showing investment displaced from 350 to 300, a wedge of 50.', p.join(''))
}

/* SF2 — the balanced-budget receipt: (8.5, 2850), ΔY = 50            */
const macro4DSF2 = (): string => {
  const p: string[] = []
  p.push(macro4DFrame('balanced budget — A: 900 → 925, IS: 3600 → 3700', 'r (percent)', 'income Y'))
  p.push(macro4DLine(macro4DX(3600), macro4DR(0), macro4DX(2000), macro4DR(16), macro4D.accent, 2.2))
  p.push(macro4DLine(macro4DX(3700), macro4DR(0), macro4DX(2100), macro4DR(16), macro4D.accent, 2.8))
  p.push(macro4DLine(macro4DX(2000), macro4DR(0), macro4DX(3600), macro4DR(16), macro4D.teal, 2.4))
  p.push(macro4DDot(macro4DX(2800), macro4DR(8), macro4D.ink, 4))
  p.push(macro4DTxt(macro4DX(2800) - 40, macro4DR(8) + 20, '(8, 2800)', 10.5, macro4D.ink, 'middle', '600'))
  p.push(macro4DDot(macro4DX(2850), macro4DR(8.5), macro4D.warn, 5))
  p.push(macro4DTxt(macro4DX(2850) + 10, macro4DR(8.5) + 20, '(8.5, 2850)', 10.5, macro4D.warn, 'start', '700'))
  p.push(macro4DArrow(macro4DX(2800), macro4DR(8), macro4DX(2850), macro4DR(8.5), macro4D.conn, 2))
  p.push(macro4DTxt(96, 72, 'IS: 3600 − 100r', 11, macro4D.accent, 'start', '700'))
  p.push(macro4DTxt(96, 92, 'IS′: 3700 − 100r', 11, macro4D.accent, 'start', '700'))
  p.push(macro4DTxt(596, 58, 'LM: 2000 + 100r', 11, macro4D.teal, 'end', '700'))
  p.push(macro4DTxt(560, 96, 'ΔY = 50, ratio 0.5', 10.5, macro4D.conn, 'end', '700'))
  return macro4DSvg(680, 420, 'Solution figure: the balanced-budget shift slides IS from 3600 to 3700 and the endpoint moves from (8, 2800) to (8.5, 2850), an income gain of 50, ratio 0.5.', p.join(''))
}

/* SF3 — the honesty-formula bridge: 400 − 200 = 200                   */
const macro4DSF3 = (): string => {
  const p: string[] = []
  p.push(macro4DRect(8, 8, 472, 240, macro4D.white, macro4D.tealInk, 1.4, 10))
  p.push(macro4DTxt(236, 30, 'the honesty formula — ΔY = promise − mult·d·Δr', 12, macro4D.ink, 'middle', '700'))
  p.push(macro4DRect(40, 80, 100, 140, macro4D.teal, '', 0, 6))
  p.push(macro4DTxt(90, 96, 'promise', 10.5, macro4D.white, 'middle', '700'))
  p.push(macro4DTxt(90, 130, '400', 14, macro4D.white, 'middle', '700'))
  p.push(macro4DTxt(160, 130, '−', 16, macro4D.warn, 'middle', '700'))
  p.push(macro4DRect(180, 150, 100, 70, macro4D.warn, '', 0, 6))
  p.push(macro4DTxt(230, 166, 'mult·d·Δr', 10, macro4D.white, 'middle', '700'))
  p.push(macro4DTxt(230, 196, '4·25·2 = 200', 11.5, macro4D.white, 'middle', '700'))
  p.push(macro4DTxt(300, 130, '=', 16, macro4D.ink, 'middle', '700'))
  p.push(macro4DRect(320, 120, 100, 100, macro4D.accent, '', 0, 6))
  p.push(macro4DTxt(370, 136, 'actual', 10.5, macro4D.white, 'middle', '700'))
  p.push(macro4DTxt(370, 180, '200', 14, macro4D.white, 'middle', '700'))
  p.push(macro4DArrow(90, 238, 370, 238, macro4D.tealInk, 2))
  p.push(macro4DTxt(230, 231, 'the wedge is priced, not apologized for', 10.5, macro4D.tealInk, 'middle', '600'))
  return macro4DSvg(480, 240, 'Solution figure: the honesty-formula bridge, a promise bar of 400 minus the wedge bar of 200 equals the actual bar of 200.', p.join(''))
}

/* ------------------------------------------------------------------ */
/* THE LESSON                                                          */
/* ------------------------------------------------------------------ */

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

export const lessonMacro4B: Lesson = {
  id: 'macro-isl-lm-derived',
  number: '4.2',
  title: 'LM Derived',
  concepts: ['money demand', 'real balances', 'the LM curve', 'the k/h slope anatomy', 'the money-market diagram', 'liquidity trap versus classical limits', 'nominal versus real money'],
  objectives: [
    'Derive the LM curve from money-market equilibrium: $kY - h\\,r = M/P$ rearranged into $Y = (M/P)/k + (h/k)\\,r$, pinned in world V as $Y = 2000 + 100\\,r$',
    'Read the LM table both ways — income from rate and rate from income — using the intercept $2000 = M/(P \\cdot k)$ and the inverse $r = 0.01Y - 20$',
    'Separate shifts of the LM curve (changes in $M/P$, the intercept) from movements along it (changes in $Y$ or $r$)',
    'Explain the slope anatomy $dr/dY = k/h$: steeper when the transaction coefficient $k$ rises, flatter when the interest sensitivity $h$ rises, and compare worlds M2 and M3',
    'Locate the liquidity-trap and classical limits of the family and connect the classical corner to velocity and the quantity theory',
  ],
  prerequisites: ['macro-mon-lm-groundwork', 'macro-isl-is-derived'],
  sources: ['ncert-12-macro-leec103', 'ncert-macro-income-determination', 'mankiw-macro-arc'],
  blocks: [
    { kind: 'para', text: 'Lesson 4.1 ended with a promise it could not keep alone. The IS curve gave us, for every interest rate, the income that clears the goods market — but the interest rate itself was still an outsider, a number handed down from nowhere. This lesson gives the rate a home. The money market — where households and firms decide how much real purchasing power to hold as money — will pin down which interest rate belongs to which income, and the schedule that records the pairing is the LM curve. Once it exists, the two curves of this chapter can finally meet, and the joint equilibrium (8, 2800) that the comparative-statics lessons will push around is already visible on both of them.' },
    { kind: 'para', text: 'The method is a deliberate mirror of lesson 4.1, and the symmetry is worth naming before any algebra appears. There, one market (goods), one equilibrium condition (planned spending equals output), one curve (IS: $Y = 3600 - 100\\,r$ in world V). Here, one market (money), one equilibrium condition (money demanded equals money supplied), one curve (LM: $Y = 2000 + 100\\,r$ in world V). Two markets, two curves, two unknowns — income and the interest rate — and the chapter’s machinery is complete the moment this lesson’s derivation lands. Everything afterwards is comparative statics on the pair.' },
    { kind: 'heading', text: 'Money Demand, Read as Two Behaviours' },
    { kind: 'para', text: 'From the groundwork lesson we inherit the money-demand function in the linear form this chapter uses everywhere: $L = kY - h\\,r$, with $k = 0.5$ and $h = 50$ in world V. The two coefficients are the whole anatomy of the function, and each is a behaviour, not a bookkeeping mark. The term $kY$ is transactions demand: higher income means more wages paid, more invoices settled, more purchases staged — and all of that needs real money balances standing by. The coefficient $k = 0.5$ says that in world V, every unit of income carries half a unit of real money demand along with it. The term $-h\\,r$ is the speculative (or opportunity-cost) response: money held earns nothing, so the interest rate is the price of liquidity, and $h = 50$ says that every percentage-point rise in the rate makes the economy shed 50 units of real money balances in favour of interest-bearing assets.' },
    { kind: 'para', text: 'One register point before the algebra: everything in this lesson is REAL. The function $L = kY - h\\,r$ and the supply $M/P$ are both measured in goods — purchasing power — not in rupee notes. World V’s real supply is $M/P = 1000$: whatever the nominal money stock $M$ is, dividing by the price level $P$ converts it into the quantity of output-equivalents the central bank has made available for holding. This discipline pays off twice — it makes the LM curve independent of the price level’s units, and it sets up the nominal-versus-real distinction that the shift analysis (and the inflation arithmetic of the quantity theory) runs on later in the lesson.' },
    { kind: 'callout', tone: 'definition', title: 'Money demand and the LM curve', text: 'Money demand is $L = kY - h\\,r$ with $k > 0$ (the transactions coefficient) and $h > 0$ (the interest sensitivity). The LM curve is the set of income–interest pairs $(Y, r)$ that clear the money market: $kY - h\\,r = M/P$, real supply $M/P$ on the other side. Solving for income gives the LM equation $Y = (M/P)/k + (h/k)\\,r$. World V: $k = 0.5$, $h = 50$, $M/P = 1000$, so $Y = 2000 + 100\\,r$.' },
    { kind: 'heading', text: 'Deriving the LM Curve' },
    { kind: 'para', text: 'The derivation is one equation rearranged, but each rearrangement buys a reading. The clearing condition says: transactions demand plus the speculative response equals the real balances available. Solving it for $Y$ produces the LM curve in the income-as-a-function-of-rate form that matches the IS curve’s shape and makes the table trivial to build; solving it for $r$ produces the inverse form that the money-market diagram and the slope anatomy read most naturally. World V carries the arithmetic.' },
    { kind: 'derivation', title: 'From money-market clearing to LM: Y = 2000 + 100r', statement: 'World V’s money market: demand $L = 0.5Y - 50\\,r$, real supply $M/P = 1000$, clearing at every point of the LM curve.', steps: [
      { label: 'Write the clearing condition', explanation: 'Money demanded equals money supplied at equilibrium: $0.5Y - 50\\,r = 1000$.', formula: '0.5Y - 50\\,r = 1000' },
      { label: 'Isolate the income term', explanation: 'Add $50\\,r$ to both sides to gather the income term on the left: $0.5Y = 1000 + 50\\,r$.', formula: '0.5Y = 1000 + 50\\,r' },
      { label: 'Divide through by k = 0.5', explanation: 'Dividing by 0.5 doubles everything on both sides: $Y = 2000 + 100\\,r$ — the LM curve of world V.', formula: 'Y = \\frac{1000}{0.5} + \\frac{50}{0.5}\\,r = 2000 + 100\\,r' },
      { label: 'Read the two constants', explanation: 'The intercept $2000 = (M/P)/k$ is the income that clears the market when the rate is zero; the slope $100 = h/k$ is the income each unit of interest rate drags into the money market. Inverting gives $r = 0.01Y - 20$.', formula: 'r = \\frac{k}{h}\\,Y - \\frac{M/P}{h} = 0.01\\,Y - 20' },
    ], result: 'Hence $Y = 2000 + 100\\,r$ — the LM curve of world V, every point a cleared money market.' },
    { kind: 'para', text: 'Read the two constants slowly, because exams quote them back out of context more often than any other numbers in this chapter. The intercept 2000 is money-market arithmetic, not a forecast of equilibrium income: it is the income at which transactions demand alone would swallow the entire real money supply if the interest rate charged nothing ($r = 0$ makes the speculative term vanish, leaving $0.5Y = 1000$). The slope 100 is the money market’s exchange rate between the two axes: each percentage point of interest rate must be paid for with 100 units of income worth of extra transactions demand. Run the same equation the other way — $r = 0.01Y - 20$ — and the readings flip into the rate’s own language: income must reach 2000 before the market can clear at a zero rate, and every extra 100 of income raises the clearing rate by one point. Both forms describe the same line; the exercises use both directions.' },
    { kind: 'figure', caption: 'Figure 1 · The LM schedule: Y = 2000 + 100r drawn in income–interest space through the five table points, with the intercept 2000 and the joint-equilibrium point (2800, 8) marked.', svg: macro4BFig1() },
    { kind: 'para', text: 'Figure 1 plots the line. Five points anchor it — the table below builds them one row at a time — and three deserve a second look. The intercept 2000 sits on the horizontal axis at $r = 0$: the pure-transaction anchor where the speculative term is switched off. The point (2800, 8) is not just any row — it is where the IS curve of lesson 4.1 crosses, the joint equilibrium of world V that lesson 4.3 will compute properly; notice in passing that IS says $Y = 3600 - 100 \\times 8 = 2800$ there, so both markets agree at once. And the top row (3600, 16) shows the family’s reach: at very high incomes the clearing rate is high too, because transactions demand has eaten deep into the fixed real supply and only a punishing rate restores the balance.' },
    { kind: 'table', caption: 'World V LM table: the money market clears on every row (checks in the last column)', head: ['Interest rate r (%)', 'LM income Y = 2000 + 100r', 'The check: 0.5Y − 50r'], rows: [
      ['0', '2000', '0.5 × 2000 − 0 = 1000 ✓'],
      ['4', '2400', '0.5 × 2400 − 200 = 1000 ✓'],
      ['8', '2800', '0.5 × 2800 − 400 = 1000 ✓'],
      ['12', '3200', '0.5 × 3200 − 600 = 1000 ✓'],
      ['16', '3600', '0.5 × 3600 − 800 = 1000 ✓'],
    ] },
    { kind: 'para', text: 'The table is worth carrying in your head as a rhythm, not a list: income starts at 2000 and steps up 400 for every 4 points of rate — 100 per point, the slope $h/k$ in table form. The check column is the habit that makes the table self-verifying: substitute any row back into the clearing condition $0.5Y - 50r$ and the answer must return the real supply 1000. Every row does. A row that failed would mean an arithmetic slip somewhere upstream, and one glance at the check catches it — the same two-sided verification the consumption ledger taught in chapter 3, now running on the money market.' },
    { kind: 'heading', text: 'The Money Market Behind Every Point' },
    { kind: 'para', text: 'Why does the curve tilt up at all? The honest answer is drawn, not derived: each point of LM is a complete money market, and the market’s picture explains the curve’s shape. Fix an income — say $Y = 2400$. Money demand is then a line in the interest rate alone: $L = 0.5 \\times 2400 - 50r = 1200 - 50r$, starting at 1200 when the rate is free and falling 50 units per point of rate as the opportunity cost bites. Against the vertical supply line $M/P = 1000$, this demand line clears exactly once: $1200 - 50r = 1000$ gives $r = 4$. Now fix instead $Y = 3200$: the demand line slides right to $L = 1600 - 50r$ (the transactions term fattened by 400), and the same vertical supply clears it higher, at $r = 12$. Income rose, demand slid right, the rate rose to choke off the extra transactions appetite — that vertical read is the whole content of the LM curve.' },
    { kind: 'figure', caption: 'Figure 2 · The money-market pair: demand lines L = 1200 − 50r (at Y = 2400) and L = 1600 − 50r (at Y = 3200) against the vertical M/P = 1000, clearing at r = 4 and r = 12.', svg: macro4BFig2() },
    { kind: 'para', text: 'Figure 2 shows the pair and the slide. Both demand lines share the same slope $-h = -50$ — the interest sensitivity does not depend on income — so the $+Y$ move shifts the line horizontally without tilting it, and the clearing rate rises from 4 to 12. That constancy of slope is exactly what makes LM a straight line rather than a curve: the demand lines all stack parallel, each 400 of income sliding its line 400 right, and the locus of crossings against the fixed vertical supply inherits the pattern. Notice also what the diagram does to the inverse form: reading $r$ at a given $Y$ is nothing but finding where that income’s demand line meets the supply — which is why $r = 0.01Y - 20$ earns the name of a market-clearing rule rather than an abstract rearrangement.' },
    { kind: 'callout', tone: 'insight', title: 'Every point of LM is an equilibrium', text: 'The LM curve is not a menu of possible money demands — it is the ledger of CLEARED markets, one equilibrium per income. Off the curve, the market is out of balance: at a point above LM the rate is too high for that income’s demand (excess supply of money, demand line short of the supply line), at a point below LM the rate is too low (excess demand). Lesson 4.3’s adjustment story — how the rate actually moves when the markets are displaced — stands on exactly this reading.' },
    { kind: 'heading', text: 'What Moves the LM Curve' },
    { kind: 'para', text: 'The LM equation $Y = (M/P)/k + (h/k)\\,r$ separates its two constants with unusual cleanliness: everything multiplying $r$ is behavioural (the slope $h/k$), everything added is the money side (the intercept $(M/P)/k$). So the shift question has a one-line answer: whatever changes $(M/P)/k$ moves the WHOLE line, point for point, parallel. World V’s receipt: real balances $1000 \\to 1200$ lift the intercept $2000 \\to 2400$ — every row of the table gains 400, the line slides right by 400 at every rate, and the slope stays 100. The LM equation rewrites itself as $Y = 2400 + 100\\,r$, and the joint equilibrium (which lesson 4.3 will chase) moves because the money market now offers more liquidity at every rate.' },
    { kind: 'figure', caption: 'Figure 3 · The LM shift: M/P rising from 1000 to 1200 carries the line from Y = 2000 + 100r to Y = 2400 + 100r — parallel right, +400 at every rate.', svg: macro4BFig3() },
    { kind: 'para', text: 'Figure 3 shows the slide. Two details reward attention. First, the shift is PARALLEL — the slope $h/k$ contains neither $M$ nor $P$, so the money side can never tilt the line, only transport it. Second, the +400 is not magic: it is $\\Delta(M/P)/k = 200/0.5$, the change in real balances grossed up by the transactions coefficient — exactly the extra income the extra liquidity can finance at unchanged rates. The same formula runs the price-level channel in reverse: with nominal $M$ fixed, a rise in $P$ SHRINKS real balances and marches the line LEFT. Real balances are the pivot, and they have two masters — the central bank (via $M$) and the price level (via $P$) — a duality the next section makes concrete.' },
    { kind: 'callout', tone: 'warn', title: 'Shifts versus movements — the recurring trap', text: 'A change in $Y$ or $r$ NEVER shifts the LM curve — income and rate are the curve’s own axes, so changing either walks you ALONG it. Only the intercept’s ingredients ($M$, $P$, $k$) move the line itself. And $k$ is the sneaky one: it sits in BOTH constants — $(M/P)/k$ and $h/k$ — so a change in $k$ shifts AND rotates the line at once (world M2 below exploits this). An exam answer that “LM shifts right when income rises” has confused the curve with a coordinate.' },
    { kind: 'heading', text: 'Nominal Money, Real Money, and the Price Level' },
    { kind: 'para', text: 'The two masters of real balances deserve their own arithmetic. World V’s real supply $M/P = 1000$ is a ratio, and exam questions probe the ratio from either side. From the supply side: if the price level is $P = 2$, the nominal money stock standing behind the ratio is $M = P \\times (M/P) = 2 \\times 1000 = 2000$ — the central bank has issued 2000 units of money, which at prices of 2 per unit of output buys exactly 1000 units of real purchasing power. From the inflation side: hold $M$ at 2000 and let prices rise to 2.5, and real balances fall to $2000/2.5 = 800$ — the LM line jumps to $Y = 1600 + 100\\,r$, 400 to the LEFT, without the central bank touching anything. Inflation is monetary contraction in real terms; keeping LM still while prices rise 25% would take nominal $M$ up to $2.5 \\times 1000 = 2500$ in step. This is the discipline behind every “what happens to LM when prices rise” question, and the engine of the quantity-theory identity the limits section derives.' },
    { kind: 'example', title: 'The two faces of real balances, in one read', steps: [
      'Split: world V runs $M/P = 1000$ with prices $P = 2$, so nominal money is $M = 2 \\times 1000 = 2000$.',
      'Take: prices rise to 2.5 with $M$ unchanged — real balances fall to $2000/2.5 = 800$.',
      'Now, the LM intercept follows: $(M/P)/k = 800/0.5 = 1600$, so the line reads $Y = 1600 + 100\\,r$ — a parallel left shift of 400.',
      'Check: to hold LM in place, the central bank must match inflation — $M = 2.5 \\times 1000 = 2500$ keeps $M/P$ at 1000.',
      'Hence prices govern the REAL side of money, the central bank only the nominal side, and LM obeys the ratio, never the rupee count.',
    ], answer: 'M = 2000 at P = 2; P rising to 2.5 cuts M/P to 800 and shifts LM left to Y = 1600 + 100r; holding the line takes M = 2500.' },
    { kind: 'heading', text: 'The Slope Anatomy: Two Dials, k and h' },
    { kind: 'para', text: 'With shifts settled, the tilt question opens: what makes one economy’s LM steeper than another’s? The slope in rate-income space is $dr/dY = k/h$, and it is a pure ratio of the two behavioural coefficients — neither $M$ nor $P$ appears. Each coefficient is a dial with its own signature. Turn the transactions dial $k$ up (from 0.5 to 1.0, say, with $h = 50$ held) and the slope doubles to $1.0/50 = 0.02$: each extra unit of income now demands a full unit of real balances, so the clearing rate must rise twice as fast along the line. The r = 0 crossing moves too — $(M/P)/k$ falls from 2000 to 1000 — so the whole line swings up on a leftward-moving hinge. Turn the speculative dial $h$ up (from 50 to 100, $k = 0.5$ held) and the slope halves to $0.005$: money demand now answers the rate more eagerly, so a small rate rise chokes off plenty of demand and the line flattens. The r = 0 crossing does NOT move — it is $(M/P)/k$, blind to $h$ — so the line pivots about the point (2000, 0) as $h$ turns.' },
    { kind: 'figure', caption: 'Figure 4 · The slope anatomy in two panels: the k arm (k up steepens and slides the r = 0 anchor left) and the h arm (h up flattens the line about the unmoving anchor at Y = 2000).', svg: macro4BFig4() },
    { kind: 'para', text: 'Figure 4 sketches both dials on world V’s frame. The k panel draws $k = 0.5$ (slope 0.01, crossing at 2000) against $k = 1.0$ (slope 0.02, crossing at 1000) — steeper and hinged left, the classical-limit income shrinking as each unit of output demands more balances. The h panel draws three lines through the shared anchor (2000, 0): $h = 25$ rises at 0.02, $h = 50$ at 0.01, $h = 100$ at 0.005 — the pivot made visible. Comparative worlds make the anatomy exact, and two of them are pinned for the exercises. World M2 chooses $k = 0.4$, $h = 40$, $M/P = 800$ — every parameter different from world V’s — and yet its LM works out to $Y = 2000 + 100\\,r$: intercept $800/0.4 = 2000$, slope $40/0.4 = 100$, the same line. World M3 changes one dial alone — $h$ falls to 25 with $k$ and $M/P$ held — and gets $Y = 2000 + 50\\,r$, steeper, reading $r = 20$ at income 3000 where the baseline reads 10. Same-line-by-different-parameters (M2) and steeper-by-one-dial (M3) are the two comparisons the exam corner drills.' },
    { kind: 'example', title: 'World M2: the same LM line from different parameters', steps: [
      'Split: M2 runs $k = 0.4$, $h = 40$, real balances $M/P = 800$ — three parameters, none shared with world V.',
      'Now, build the LM constants: intercept $(M/P)/k = 800/0.4 = 2000$ and slope $h/k = 40/0.4 = 100$.',
      'So, M2’s LM reads $Y = 2000 + 100\\,r$ — identical to world V’s line, parameter for parameter different.',
      'Check the money identity at the joint point: $L = 0.4 \\times 2800 - 40 \\times 8 = 1120 - 320 = 800 = M/P$ — cleared, as required.',
      'Hence the LM line records a RATIO structure ($(M/P)/k$ and $h/k$), not the raw parameters — M2 proves the point by landing on the same line.',
    ], answer: 'World M2: Y = 2000 + 100r — the same LM as world V, with Y(8) = 2800 and the money identity cleared at M/P = 800.' },
    { kind: 'para', text: 'World M3 completes the anatomy from the other side: changing $h$ alone rotates the line about the unmoving anchor. With $h = 25$, the slope halves to $25/0.5 = 50$ — in income-per-rate language the line supplies only 50 of income per point of rate — and the inverse steepens to $dr/dY = 0.5/25 = 0.02$. Read it as behaviour: money demand that barely notices the rate (small $h$) lets transactions demand dominate, and the clearing rate must swing widely as income moves — the steep, money-hostile regime. Money demand that notices keenly (large $h$) stabilizes the rate — the flat, money-friendly regime. The exercises carry M3’s receipt ($r = 20$ at $Y = 3000$) and the M2 census; lesson 4.4 prices the extremes, where the flat regime becomes the liquidity trap and the steep one the classical corner.' },
    { kind: 'heading', text: 'The Two Limits: Trap and Classical' },
    { kind: 'para', text: 'Every linear LM sits between two honest extremes, and the slope ratio $k/h$ names them. Send $h$ to infinity — money demand that will absorb any quantity of balances at some floor rate, infinitely elastic — and $k/h$ collapses to zero: the LM line lies flat, pinning the interest rate at its floor no matter what income does. That is the liquidity trap. Send $h$ to zero — money demand with no speculative term at all, transactions only — and $k/h$ explodes to infinity: the LM line stands vertical, pinning income at $(M/P)/k$ no matter what the rate does. That is the classical corner. World V ($dr/dY = 0.01$) lives between them, tilted but far from either wall, which is precisely why its comparative statics are interesting — both policy channels work, each partly, and lesson 4.4 computes the exact shares.' },
    { kind: 'para', text: 'The trap deserves its behavioural story, not just its algebra. At some low floor rate — say rates near zero or a percent or two — holding bonds instead of money stops paying: the yield forgone is negligible against the risk. Speculative demand becomes effectively unlimited; the public absorbs whatever real balances the central bank supplies at the floor rate and nothing pushes the rate lower. On the diagram, $k/h \\to 0$ makes LM horizontal at that floor, and the policy consequences are famous: extra $M/P$ vanishes into idle balances without touching income or rates (monetary policy powerless), while any demand-side expansion works at full multiplier strength because the rate never rises to crowd anything out. The panel below (in the exercises) sketches the flat line; lesson 4.4 prices the regime at fiscal 400, monetary 0 for a standard +100 shock.' },
    { kind: 'para', text: 'The classical corner is the mirror regime and the older one. With $h = 0$, the clearing condition collapses to $kY = M/P$ — income is pinned by real balances alone at $(M/P)/k = 1000/0.5 = 2000$, which is $2 \\cdot M/P$ because $1/k = 2$. Velocity is the tell: $V = Y/(M/P) = 1/k = 2$, CONSTANT, because with no speculative term nothing can make the public hold more or less money per unit of income. Constant velocity is exactly the classical assumption, and it converts the money market into the quantity theory: $M \\cdot V = P \\cdot Y$ with $V$ fixed means the price level moves one-for-one with nominal money relative to output — in growth-rate language, $\\pi = \\Delta M - \\Delta Y$ when $V$ is constant. The pinned receipt: money growing 15% while output grows 5% gives $\\pi = 10\\%$. Policy shares flip too: monetary expansion moves the vertical LM right one-for-one in real balances ($\\Delta M/P = +200$ slides the line 2000 to 2400, and with IS given the rate falls while income rises), while fiscal expansion cannot move income at all — the money market simply reprices the rate upward, the regime lesson 4.4 scores as fiscal 0, monetary +400.' },
    { kind: 'callout', tone: 'historical', title: 'Where the two limits came from', text: 'The vocabulary is Keynes’s 1936 liquidity-preference apparatus: money demanded for transactions, precaution and speculation, with the speculative term breaking the classical link between money and prices. The liquidity trap entered the literature from the interwar experience of near-floor rates and unresponsive money demand; the classical corner codifies the older quantity-theory tradition, in which velocity is an institutionally stable constant and money governs prices rather than output. The linear $kY - h\\,r$ used here is the teaching reduction that keeps both regimes as limit cases of one function — $h$ to infinity recovers the trap, $h$ to zero recovers the classics — which is why modern exam boards still teach the LM family through these two dials. The historical claims here are the literature’s public record; the arithmetic remains our own.' },
    { kind: 'heading', text: 'Where LM Meets IS — and What Velocity Says There' },
    { kind: 'para', text: 'With both curves in hand, the chapter’s payoff is one subtraction away. The goods market says $Y = 3600 - 100\\,r$ (IS, lesson 4.1); the money market says $Y = 2000 + 100\\,r$ (LM, this lesson). Setting them equal — the only pair $(Y, r)$ that clears BOTH markets — gives $2000 + 100r = 3600 - 100r$, so $200r = 1600$ and $r^{*} = 8$; back-substitution lands $Y^{*} = 2800$ on either curve. The velocity receipt at that point closes the loop with the money block of chapter 2: $V = Y/(M/P) = 2800/1000 = 2.8$. And velocity has a shape on LM worth keeping: substituting the LM equation into the definition gives $V = 1/k + (h \\, r)/(k \\cdot (M/P))$, which in world V reads $V = 2 + 0.1r$ — check it at the joint point, $2 + 0.8 = 2.8$. Velocity rises with the rate (higher opportunity cost, leaner cash per unit of income) and is constant only in the classical corner, where $h = 0$ freezes it at $1/k = 2$.' },
    { kind: 'example', title: 'Reading the joint point on both ledgers', steps: [
      'Split: IS supplies $Y = 3600 - 100\\,r$; LM supplies $Y = 2000 + 100\\,r$ — two ledgers, two unknowns.',
      'Now, clear both markets at once: $2000 + 100r = 3600 - 100r$ gathers to $200r = 1600$.',
      'So, $r^{*} = 8$ and $Y^{*} = 2800$ — and both curves agree: $2000 + 800 = 2800$ on LM, $3600 - 800 = 2800$ on IS.',
      'Check the money identity: $L(2800, 8) = 0.5 \\times 2800 - 50 \\times 8 = 1400 - 400 = 1000 = M/P$, and velocity $V = 2800/1000 = 2.8$.',
      'Hence the joint equilibrium (8, 2800) is the double-clearing point — the object lesson 4.3 pushes around and lesson 4.4 prices.',
    ], answer: 'r* = 8, Y* = 2800, with velocity 2.8 — both markets cleared at once.' },
    { kind: 'formula', name: 'The LM curve (money-market clearing)', latex: 'kY - h\\,r = \\frac{M}{P} \\;\\Longleftrightarrow\\; Y = \\frac{M/P}{k} + \\frac{h}{k}\\,r', note: 'world V: $k = 0.5$, $h = 50$, $M/P = 1000$ — hence $Y = 2000 + 100\\,r$ and $r = 0.01Y - 20$' },
    { kind: 'formula', name: 'The LM constants and their dials', latex: '\\text{intercept} = \\frac{M/P}{k}, \\qquad \\text{slope} = \\frac{h}{k}, \\qquad \\frac{dr}{dY} = \\frac{k}{h}', note: 'shifts come only from $M$, $P$ (parallel, $\\Delta Y = \\Delta(M/P)/k$); tilts come from $k$ and $h$; world V: $dr/dY = 0.01$' },
    { kind: 'formula', name: 'Velocity on LM and the quantity theory', latex: 'V = \\frac{Y}{M/P} = \\frac{1}{k} + \\frac{h\\,r}{k\\,(M/P)}; \\qquad M\\,V = P\\,Y \\;\\Rightarrow\\; \\pi = \\Delta M - \\Delta Y \\text{ when } V \\text{ is fixed}', note: 'world V at (8, 2800): $V = 2.8$ ($2 + 0.1r$); classical corner: $h = 0$ freezes $V = 1/k = 2$' },
    { kind: 'list', marker: 'roman', items: [
      'The LM curve is derived, not assumed: clearing $kY - h\\,r = M/P$ and solving for income gives $Y = (M/P)/k + (h/k)\\,r$ — world V’s $Y = 2000 + 100\\,r$.',
      'The intercept $(M/P)/k = 2000$ is a clearing anchor at a zero rate, not equilibrium income; the slope $h/k = 100$ is income per point of rate, and its inverse $k/h = 0.01$ is the rate per 100 of income.',
      'Shifts are parallel and come only from the intercept’s ingredients: $\\Delta(M/P)/k$ moves the line by that many units ($1000 \\to 1200$ shifts it 400 right); changes in $Y$ or $r$ move you ALONG the line.',
      'The slope anatomy is two dials: $k$ up steepens and slides the r = 0 anchor left; $h$ up flattens the line about the unmoving anchor. World M2 changes everything and lands on the same line; world M3 changes $h$ alone and steepens to $Y = 2000 + 50\\,r$.',
      'The limits frame the family: the trap ($h \\to \\infty$) makes LM horizontal at the floor rate; the classical case ($h \\to 0$) makes it vertical at $Y = (M/P)/k = 2 \\cdot M/P = 2000$ with velocity frozen at $1/k = 2$.',
      'At the joint equilibrium with IS, (8, 2800), the money identity reads $0.5 \\times 2800 - 50 \\times 8 = 1000$ and velocity reads $2800/1000 = 2.8$ — the receipts every later lesson builds on.',
    ] },
    { kind: 'callout', tone: 'exam', title: 'The exam corner', text: 'The LM drills recur across boards with the same five shapes. CUET and CBSE class 12: read an LM table (given $r$, produce $Y$, or the reverse — $Y = 3200$ demands $r = 12$), state the direction of an LM shift when $M$ rises or $P$ rises, and explain why a rate change is a movement, not a shift. UGC-NET Economics unit 2: derive LM from money-market equilibrium, compute the intercept $(M/P)/k$ and slope $h/k$ from parameters, and compare steeper/flatter regimes — world M2 (same line from different parameters) and world M3 ($h = 25$ steepens to $Y = 2000 + 50\\,r$, $r = 20$ at $Y = 3000$) are exactly this question in costume. IES paper 2 wraps the pair with IS and asks for the joint equilibrium — one subtraction, $r^{*} = 8$, $Y^{*} = 2800$ — and then the velocity identity $V = 2800/1000 = 2.8$. The drill to overlearn: parameters → intercept and slope → one table row → one shift receipt, four marks in ninety seconds.' },
    { kind: 'para', text: 'A closing word on the derivation habit, because the lesson’s real content is a move, not a number. Every LM question you will ever meet reduces to the same three-step reflex: write the clearing condition $kY - h\\,r = M/P$ with the world’s parameters; solve for whichever variable the question wants ($Y$ for tables and shifts, $r$ for rate reads); then verify by substitution — the check column habit that returned 1000 on every row. The numbers change, the move never does. World V’s arithmetic ($2000 + 100\\,r$, $r = 0.01Y - 20$, the 400-unit shift, the 0.01 slope, the 2.8 velocity) is one honest instance of the move; worlds M2 and M3 are two more; and the exercises below run the reflex across all three until it is reflexive.' },
    { kind: 'para', text: 'The next lesson puts the two curves to work together. Comparative statics asks what happens to the joint point (8, 2800) when government spending rises, when real balances rise, when both move together — and every answer is read off the same two equations derived in lessons 4.1 and 4.2. The crowding-out lesson after that prices the interaction: how much of a fiscal expansion the money market absorbs through the rate. Both lessons assume you can produce $Y = 2000 + 100\\,r$ from $0.5Y - 50r = 1000$ without hesitation — which is precisely the fluency this lesson was built to leave you with.' },
    { kind: 'terms', items: [
      { term: 'Money demand function', def: 'The behavioural schedule $L = kY - h\\,r$ giving real balances demanded at each income and rate. World V: $0.5Y - 50r$ — $k = 0.5$, $h = 50$.' },
      { term: 'Transactions demand (kY)', def: 'The income-driven share of money demand: more output means more payments in flight, so real balances held rise with $Y$ at the rate $k = 0.5$ per unit.' },
      { term: 'Speculative demand (−h·r)', def: 'The rate-driven share: money held forgoes interest, so demand falls $h = 50$ units per percentage point of the rate as the opportunity cost bites.' },
      { term: 'Real balances (M/P)', def: 'Nominal money divided by the price level — the purchasing-power quantity the money market clears. World V: $M/P = 1000$; with $P = 2$ the nominal stock is $M = 2000$.' },
      { term: 'The LM curve', def: 'The locus of income–rate pairs clearing the money market: $Y = (M/P)/k + (h/k)\\,r$. World V: $Y = 2000 + 100\\,r$, every point a cleared market.' },
      { term: 'LM intercept (M/(P·k))', def: 'The income that clears the market at a zero rate: $(M/P)/k = 1000/0.5 = 2000$ in world V. Its ingredients $M$, $P$, $k$ are the only shift levers.' },
      { term: 'LM slope (h/k) and dr/dY = k/h', def: 'Income per unit of rate: $h/k = 100$; the inverse, rate per unit of income: $k/h = 0.01$. World M3 ($h = 25$) steepens to $dr/dY = 0.02$; the trap drives it to 0, the classical corner to infinity.' },
      { term: 'LM shift versus movement', def: 'Changes in $M/P$ (or $k$) shift the whole line parallel by $\\Delta(M/P)/k$; changes in $Y$ or $r$ are movements ALONG the line — the axis variables cannot shift their own curve.' },
      { term: 'Liquidity trap', def: 'The $h \\to \\infty$ limit: money demand infinitely elastic at a floor rate, LM horizontal, monetary expansion absorbed as idle balances. Lesson 4.4 prices it: fiscal full strength, monetary 0.' },
      { term: 'Classical limit', def: 'The $h = 0$ limit: transactions demand only, LM vertical at $Y = (M/P)/k = 2 \\cdot M/P = 2000$, velocity frozen at $1/k = 2$ — the constant-velocity world of the quantity theory, $\\pi = \\Delta M - \\Delta Y$ when output is given.' },
      { term: 'Velocity (V)', def: 'Income per unit of real balances, $V = Y/(M/P)$. On world V’s LM it reads $V = 2 + 0.1r$, so 2.8 at the joint point (8, 2800); constant only in the classical corner, where it equals $1/k$.', },
    ] },
    { kind: 'quiz', title: 'Self-check — the LM machinery', items: [
      { q: 'In world V’s LM equation $Y = 2000 + 100\\,r$, the intercept 2000 is best read as:', options: ['the joint-equilibrium income with IS', 'the income given up per percentage point of r', 'the nominal money supply M', 'the floor rate of the liquidity trap', 'real balances per unit of k: (M/P)/k = 1000/0.5'], answer: 4, explain: 'The intercept is $(M/P)/k = 1000/0.5 = 2000$, option E at index 4 as pinned — the income that clears the money market at a zero rate, when the speculative term $-50\\,r$ vanishes and $0.5Y = 1000$ alone. Option A quotes the joint equilibrium (2800, 8), a different income; option B describes the SLOPE $h/k = 100$ (income per point of rate); option C is the numeric trap — nominal M happens to equal 2000 only because $P = 2$, and the intercept would move if P changed while M stood still, so it cannot BE the nominal stock; option D names a rate floor, a property of the trap regime, not an income anchor. Guard: LM intercepts on the income axis are real quantities — always $(M/P)/k$.' },
      { q: 'Reading the LM curve in the inverse direction, the money-market clearing rate at income $Y = 3200$ is:', options: ['12', '8', '16', '20', '4'], answer: 0, explain: 'Invert the line: $r = 0.01Y - 20$, so at $Y = 3200$ the rate is $32 - 20 = 12$, option A at index 0 as pinned — the fourth table row, $3200 = 2000 + 100 \\times 12$. Option B (8) is the joint-equilibrium rate, which belongs to $Y = 2800$; option C (16) pairs with $Y = 3600$; option D (20) is world M3’s steep read at $Y = 3000$, not the baseline at 3200; option E (4) pairs with $Y = 2400$ — or with the $M/P = 1200$ read at 2800. Speed route: count rungs — 3200 sits 1200 above the intercept 2000, at 100 of income per point of rate, so 12.' },
      { q: 'Which one of these moves the WHOLE LM curve to the right?', options: ['a rise in the interest rate r', 'a fall in the interest rate r', 'a rise in real balances M/P', 'a rise in the price level P', 'a fall in nominal money M'], answer: 2, explain: 'Only the intercept’s ingredients can shift LM. A rise in real balances $M/P$ lifts $(M/P)/k$ point for point — a parallel right shift of $\\Delta(M/P)/k$ — which is option C at index 2 as pinned. Options A and B change $r$, an axis variable: they walk you ALONG the line and shift nothing. Option D ($P$ up) shrinks $M/P$ and marches LM LEFT; option E ($M$ down) shrinks $M/P$ the same way. Guard: name the intercept $(M/P)/k$, name its ingredients $M$, $P$ and $k$, and reject anything the curve already uses as a coordinate.' },
      { q: 'Drawn with r vertical and Y horizontal, the LM curve gets steeper when:', options: ['h rises or k falls', 'h falls or k rises', 'h and k rise in the same proportion', 'M/P rises', 'the economy moves up along the curve'], answer: 1, explain: 'The inverse slope is $dr/dY = k/h$: a smaller $h$ (money demand barely answers the rate) or a larger $k$ (each income unit demands more balances) steepens the line — option B at index 1 as pinned, and world M3 is the live receipt ($h$ 50 to 25 doubles $dr/dY$ to 0.02). Option A inverts both dials — that flattens; option C leaves the RATIO $k/h$ untouched, so the slope never changes (world M2 changes every parameter proportionally and lands on the SAME line); option D shifts the line parallel without touching its slope; option E is a movement along the line, not a property of it. Guard: the slope is a pure ratio — $M/P$ never appears in it.' },
      { q: 'The two limit regimes of the LM family are best summarized as:', options: ['both horizontal — the rate never moves', 'the trap vertical at the floor rate, the classical case horizontal', 'both vertical at Y = 2·M/P', 'trap horizontal with r pinned at its floor, classical vertical with Y pinned at (M/P)/k = 2000', 'both passing through the joint point (8, 2800)'], answer: 3, explain: 'The two limits are the slope ratio’s extremes: $h \\to \\infty$ drives $k/h \\to 0$ — LM horizontal, the rate pinned at its floor (the liquidity trap); $h \\to 0$ drives $k/h \\to \\infty$ — LM vertical at $Y = (M/P)/k = 1000/0.5 = 2000 = 2 \\cdot M/P$ (the classical corner). That pairing is option D at index 3 as pinned. Option A collapses the family into one regime; option B swaps the two; option C is the classical corner alone, mislabeled as both; option E confuses the limits with the IS junction point (8, 2800). The regime table to memorize: trap horizontal (r floor), classical vertical (Y pinned by real balances).' },
    ] },
    { kind: 'exercises', title: 'Exercises — the LM machinery', sets: [
      { level: 'L1', questions: [
        { q: 'Evaluate world V’s money demand at the joint equilibrium: $L(2800, 8)$.', answer: 'L = 1000 — the market clears', solution: [
          'Split: $L = kY - h\\,r = 0.5 \\times 2800 - 50 \\times 8$.',
          'Now, the two terms: $0.5 \\times 2800 = 1400$ and $50 \\times 8 = 400$.',
          'So, $L = 1400 - 400 = 1000$.',
          'Hence money demand is exactly 1000 — equal to $M/P$, so the money market clears at (2800, 8).',
          'Hence the receipt to keep: the joint point satisfies the money identity $0.5 \\times 2800 - 50 \\times 8 = 1000$ by construction, before any comparison is drawn.'
        ] },
        { q: 'Evaluate world V’s money demand at the table row $(Y, r) = (2400, 4)$.', answer: 'L = 1000 — cleared again', solution: [
          'Split: $L = 0.5 \\times 2400 - 50 \\times 4$.',
          'Now, $0.5 \\times 2400 = 1200$ and $50 \\times 4 = 200$.',
          'So, $L = 1200 - 200 = 1000$.',
          'Hence the row (2400, 4) also clears — a second point on the LM curve, $2400 = 2000 + 100 \\times 4$.',
        ] },
      ] },
      { level: 'L2', questions: [
        { q: 'From world V’s LM curve, find the income that clears the money market when $r = 0$.', answer: 'Y = 2000', solution: [
          'Split: LM reads $Y = 2000 + 100\\,r$.',
          'Now, at $r = 0$ the slope term vanishes: $Y = 2000 + 0$.',
          'So, $Y = 2000$ — the intercept $(M/P)/k = 1000/0.5$, the pure-transaction anchor.',
          'Check the clearing condition: $0.5 \\times 2000 - 0 = 1000 = M/P$ — verified.',
          'Hence Y(0) = 2000: with the rate free, transactions demand alone accounts for the whole real supply.',
        ] },
        { q: 'Read the clearing rate at $Y = 3200$ from the inverse LM form.', answer: 'r = 12', solution: [
          'Split: invert the LM line to $r = (Y - 2000)/100 = 0.01Y - 20$.',
          'Now, $0.01 \\times 3200 = 32$, so $r = 32 - 20$.',
          'So, r = 12 — the table’s fourth row, since $3200 = 2000 + 100 \\times 12$.',
          'Check: $L(3200, 12) = 1600 - 600 = 1000 = M/P$ — cleared.',
          'Hence r = 12: the fourth rung of 100 income above the anchor costs one point of rate each.',
        ] },
        { q: 'Compute $dr/dY$ on world V’s LM and interpret it in one sentence.', answer: 'dr/dY = k/h = 0.01', solution: [
          'Split: the inverse slope is the coefficient ratio $k/h$.',
          'Now, $k/h = 0.5/50 = 0.01$.',
          'So, each extra 100 of income raises the clearing rate by one point.',
          'Hence $dr/dY = 0.01$ — the money market reprices gently as income moves, the signature of a healthy $h$.',
        ] },
      ] },
      { level: 'L3', questions: [
        { q: 'Real balances rise to $M/P = 1200$. Find the clearing rate at $Y = 2800$.', answer: 'r = 4', solution: [
          'Split: the new LM intercept is $1200/0.5 = 2400$, so the line reads $Y = 2400 + 100\\,r$.',
          'Now, at $Y = 2800$: $2800 = 2400 + 100\\,r$ gives $100\\,r = 400$.',
          'So, r = 4 — down from 8 on the baseline.',
          'Check the clearing: $L(2800, 4) = 1400 - 200 = 1200 = M/P$ — verified.',
          'Hence richer real balances buy a lower clearing rate at the same income.',
        ], figures: [{ caption: 'The fixed-Y receipts: at Y = 2800 the clearing rate reads 4 with M/P = 1200, 8 with M/P = 1000 and 10 with M/P = 900.', svg: macro4BSF1() }] },
        { q: 'Real balances fall to $M/P = 900$. Find the clearing rate at $Y = 2800$.', answer: 'r = 10', solution: [
          'Split: the intercept falls to $900/0.5 = 1800$, so the line reads $Y = 1800 + 100\\,r$.',
          'Now, at $Y = 2800$: $2800 = 1800 + 100\\,r$ gives $100\\,r = 1000$.',
          'So, r = 10 — up from 8 on the baseline.',
          'Check: $L(2800, 10) = 1400 - 500 = 900 = M/P$ — verified.',
          'Hence scarcer real balances force a higher rate at the same income — the mirror image of the M/P = 1200 read.',
        ] },
        { q: 'World V runs $P = 2$ behind $M/P = 1000$. Compute the nominal money stock $M$.', answer: 'M = 2000', solution: [
          'Split: nominal money is the price level times real balances, $M = P \\times (M/P)$.',
          'Now, $M = 2 \\times 1000$.',
          'So, $M = 2000$ — two thousand rupee-units buy 1000 units of output at prices of 2.',
          'Hence M = 2000, and the guard: if $P$ rose to 2.5 with $M$ held, $M/P$ would fall to $2000/2.5 = 800$ and LM would shift LEFT — the ratio, never the rupee count, governs the curve.',
        ] },
      ] },
      { level: 'L4', questions: [
        { q: 'World M2 runs $k = 0.4$, $h = 40$, $M/P = 800$. Derive its LM curve and read $Y$ at $r = 8$.', answer: 'Y = 2000 + 100r — the same LM as world V; Y(8) = 2800', solution: [
          'Split: build the constants — intercept $(M/P)/k = 800/0.4$ and slope $h/k = 40/0.4$.',
          'Now, $800/0.4 = 2000$ and $40/0.4 = 100$.',
          'So, M2’s LM reads $Y = 2000 + 100\\,r$ — identical to world V’s, though every parameter differs.',
          'Check the money identity at $r = 8$: $L(2800, 8) = 0.4 \\times 2800 - 40 \\times 8 = 1120 - 320 = 800 = M/P$ — verified.',
          'Hence Y(8) = 2800: the LM line records a ratio structure, not raw parameters.',
        ] },
        { q: 'World M3 lowers $h$ to 25, holding $k = 0.5$ and $M/P = 1000$. Derive its LM and read $r$ at $Y = 3000$.', answer: 'Y = 2000 + 50r; r = 20', solution: [
          'Split: the slope is $h/k = 25/0.5 = 50$; the intercept is unchanged at $1000/0.5 = 2000$.',
          'Now, M3’s LM reads $Y = 2000 + 50\\,r$ — steeper, pivoting about the same anchor.',
          'So, at $Y = 3000$: $3000 = 2000 + 50\\,r$ gives $50\\,r = 1000$.',
          'Hence r = 20 — double the baseline’s 10 at the same income, because money demand barely answers the rate.',
          'Hence the receipt: $L(3000, 20) = 1500 - 500 = 1000 = M/P$ — verified on both sides.'
        ], figures: [{ caption: 'World M3’s steeper LM: both lines share the anchor Y = 2000 at r = 0, and at Y = 3000 the M3 line reads r = 20 against the baseline’s r = 10.', svg: macro4BSF2() }] },
        { q: 'At the joint equilibrium (8, 2800), compute velocity $V = Y/(M/P)$.', answer: 'V = 2.8', solution: [
          'Split: $V = Y/(M/P)$ with $Y = 2800$ and $M/P = 1000$.',
          'Now, $2800/1000 = 2.8$.',
          'So, each unit of real balances supports 2.8 units of income at the joint point.',
          'Hence V = 2.8 — and on world V’s LM velocity reads $V = 2 + 0.1r$: rising with the rate, frozen at $1/k = 2$ only in the classical corner.',
        ] },
      ] },
      { level: 'L5', questions: [
        { q: 'In the classical limit velocity $V$ is constant. Money grows 15% and output grows 5%. What is inflation?', answer: 'π = 10%', solution: [
          'Split: the quantity theory $M \\cdot V = P \\cdot Y$, in growth rates, reads $m + v = \\pi + y$.',
          'Now, with $v = 0$: $\\pi = m - y$.',
          'So, $\\pi = 15\\% - 5\\% = 10\\%$.',
          'Hence inflation is 10% — money growth beyond output growth lands entirely on prices.',
          'Hence this is the vertical-LM world: $Y = (M/P)/k$ pins income, and prices absorb the rest of the money growth.'
        ] },
        { q: 'Read the clearing rate at $Y = 2600$ on world V’s baseline LM.', answer: 'r = 6', solution: [
          'Split: the inverse form is $r = 0.01Y - 20$.',
          'Now, $0.01 \\times 2600 = 26$, so $r = 26 - 20$.',
          'So, r = 6 — the halfway reading between the anchor 2000 and the row 3200.',
          'Check: $L(2600, 6) = 1300 - 300 = 1000 = M/P$ — cleared.',
          'Hence r = 6: six rungs of 100 income above the anchor, one point of rate each.',
        ] },
      ] },
      { level: 'L6', questions: [
        { q: 'Explain the liquidity-trap limit of the LM family: what happens to $k/h$, to the curve, and to monetary policy as $h \\to \\infty$?', answer: 'LM horizontal at the floor rate — k/h → 0, monetary policy powerless', solution: [
          'Split: the inverse slope is $dr/dY = k/h$.',
          'Now, as $h \\to \\infty$, $k/h \\to 0$ — the line flattens to horizontal.',
          'So, LM pins the rate at its floor for every income: money demand is infinitely elastic and absorbs any supply at the floor.',
          'Hence monetary expansion loses traction — extra real balances sit idle as speculative holdings — while fiscal expansion keeps full multiplier strength because the rate never rises to crowd anything out.',
          'Hence the panel sketch below: the flat LM at the floor against the classical vertical, one lever alive in each.'
        ], figures: [{ caption: 'The two limit regimes side by side: the trap’s flat LM at the floor rate and the classical corner’s vertical LM at Y = 2000.', svg: macro4BSF3() }] },
        { q: 'Explain the classical limit: what happens to money demand and the LM curve as $h \\to 0$, and what does velocity do?', answer: 'LM vertical at Y = (M/P)/k = 2000 = 2·M/P; velocity frozen at 1/k = 2', solution: [
          'Split: with $h = 0$ the speculative term vanishes, and clearing collapses to $kY = M/P$.',
          'Now, $Y = (M/P)/k = 1000/0.5 = 2000$, which is $2 \\cdot M/P$ because $1/k = 2$.',
          'So, LM stands vertical: the rate no longer sets income — real balances do, alone.',
          'Hence velocity is constant at $V = 1/k = 2$, the quantity theory takes over ($\\pi = \\Delta M - \\Delta Y$ with $V$ fixed), and fiscal expansion cannot move income while monetary policy moves it one-for-one in real balances ($\\Delta M/P = +200$ slides the line 2000 to 2400).',
          'Hence the panel’s right side: the vertical LM at 2000, where only money moves income.'
        ] },
      ] },
    ] },
  ],
}

export {}

export const lessonMacro4C: Lesson = {
  id: 'macro-isl-comparative-statics',
  number: '4.3',
  title: 'Comparative Statics',
  concepts: ['the joint solve', 'the fiscal shift endpoint', 'the monetary shift endpoint', 'policy accommodation', 'the crowding preview', 'steep-IS / flat-LM regimes', 'the policy mix'],
  objectives: [
    'Run the joint solve r = (a_IS − a_LM)/(β + γ) on any shifted IS–LM pair and land the endpoint (r, Y) with a built-in check',
    'Derive the fiscal endpoint (10, 3000) and close its receipts ledger: ΔI = −50, ΔC = +150, identity 2300 + 300 + 400 = 3000',
    'Derive the monetary endpoint (6, 3000) and the accommodated endpoint (8, 3200), and explain why Δr = 0 under accommodation',
    'Price the tax cut (8.6, 2860) and the balanced-budget increase (8.5, 2850) through the same three-line solve',
    'Explain how steep-IS and flat-LM regimes reshape endpoints, and design the policy mix (ΔM/P = −200) that pins Y = 2800',
  ],
  prerequisites: ['macro-isl-is-derived', 'macro-isl-lm-derived'],
  sources: ['ncert-macro-income-determination', 'mankiw-macro-arc'],
  blocks: [
    { kind: 'para', text: 'Lessons 4.1 and 4.2 each solved half of a two-market system: 4.1 built the IS curve out of the goods market, 4.2 built the LM curve out of the money market, and the pair crossed once — at r* = 8, Y* = 2800 in world V. A single equilibrium, though, is only the machinery idling. The questions that pay rent in exam halls and policy rooms all have the same shape: the government raises spending, the central bank injects money, the tax code changes — and the crossing MOVES. Comparative statics is the discipline of moving the crossing honestly: shift the one schedule the lever actually moves, hold the other fixed, re-solve the joint system from primitives, and read off the new endpoint (r, Y). No dynamics, no story about the path between — just two stills, compared with full arithmetic.' },
    { kind: 'para', text: 'Every shift in this lesson follows one recipe, and the recipe is worth stating before any lever moves. First, translate the lever into a new schedule: which intercept or slope changes, and by exactly how much. Second, re-solve the pair — the algebra never changes, only the coefficients do. Third, land the endpoint and read the receipts: the interest rate almost always moves too, and that rate move feeds back into investment and consumption, which is where the receipts ledger comes from. And keep one warning in view throughout: the output change is almost never the naive multiplier times the lever. The multiplier is what the IS slide promises; the joint market delivers something less — or, under accommodation, exactly that promise.' },
    { kind: 'heading', text: 'The Joint Solve, Formalized' },
    { kind: 'para', text: 'Write the two schedules in their most general linear dress: IS as $Y = a_{IS} - \\beta r$ and LM as $Y = a_{LM} + \\gamma r$. In world V, $a_{IS} = 3600$ and $a_{LM} = 2000$, and both slope magnitudes are 100 — $\\beta = 100$ is the IS slope, the multiplier 4 stamped onto the interest sensitivity of investment ($4 \\times 25$), and $\\gamma = 100$ is the LM slope, the money-demand sensitivity $h = 50$ divided by $k = 0.5$. One unknown $r$, one unknown $Y$, two equations: set the right sides equal and the system collapses to a single unknown. That collapse is the joint solve, and once it is formalized it never needs re-deriving — every shift in this lesson is the same three lines wearing different numbers.' },
    {
      kind: 'derivation',
      title: 'The joint solve',
      statement: 'Given any shifted pair — IS: $Y = a_{IS} - \\beta r$, LM: $Y = a_{LM} + \\gamma r$ — find the unique crossing $(r, Y)$ in three moves that never change.',
      steps: [
        { label: 'Equate the two expressions for Y', formula: 'a_{IS} - \\beta r = a_{LM} + \\gamma r', explanation: 'The equilibrium must lie on BOTH schedules at once: the income that clears the goods market at rate r must also clear the money market at that same rate. Setting the right sides equal encodes exactly that.' },
        { label: 'Collect the r terms', formula: 'a_{IS} - a_{LM} = (\\beta + \\gamma)\\, r', explanation: 'Move the rate terms to one side and the intercept gap to the other. The intercept gap is the policy story; the slope sum is the price the joint market charges for it.' },
        { label: 'Solve for r, then substitute back', formula: 'r^{\\star} = \\frac{a_{IS} - a_{LM}}{\\beta + \\gamma}, \\qquad Y^{\\star} = a_{IS} - \\beta r^{\\star}', explanation: 'The rate is the intercept gap divided by the sum of slopes; landing Y back on the shifted IS gives the output endpoint. Substituting into the OTHER schedule is the built-in check — both must agree.' },
        { label: 'World V arithmetic', formula: 'r^{\\star} = \\frac{3600 - 2000}{100 + 100} = \\frac{1600}{200} = 8, \\qquad Y^{\\star} = 3600 - 100 \\times 8 = 2800', explanation: 'The base crossing of lessons 4.1 and 4.2 re-derived in one breath — and the template every endpoint in this lesson will reuse.' },
      ],
      result: 'The joint solve is a template, not a one-off: shift an intercept or a slope, re-run the same three lines, and the new endpoint falls out with its receipts attached.',
    },
    { kind: 'para', text: 'Why the SUM of slopes, and not one of them alone? Because both markets must adjust to absorb the same intercept gap. If the goods market is steep (small β), most of the adjustment lands on the money market, and r must move a lot to coax a little extra income out of it; if the money market is flat (large γ), r barely has to move. The formula $r = (a_{IS} - a_{LM})/(\\beta + \\gamma)$ makes the sharing explicit — each slope is the other market’s willingness to adjust, and their sum is the total absorption capacity of the joint system. Every endpoint below is this one line with different constants, which is why the lesson drills it once and then re-runs it eight times.' },
    { kind: 'formula', name: 'The joint solve', latex: 'r^{\\star} = \\dfrac{a_{IS} - a_{LM}}{\\beta + \\gamma} \\qquad \\text{then} \\qquad Y^{\\star} = a_{IS} - \\beta r^{\\star}', note: 'The workhorse of the whole lesson: the rate is the intercept gap priced by the slope sum, and output lands on the shifted IS (then re-checked on the shifted LM).' },
    { kind: 'figure', caption: 'Figure 1 · The IS × LM cross: world V settles where the two schedules meet, at r* = 8 and Y* = 2800 — the point every shift in this lesson moves away from and back to.', svg: macro4CFig1() },
    { kind: 'callout', tone: 'definition', title: 'Comparative statics', text: 'Compare two equilibria — the one before a lever moves and the one after — without modeling the journey between. The schedule the lever shifts moves; the other schedule stays put; the joint solve re-runs; the difference between the endpoints is the answer. If your arithmetic ever claims the UN-shifted curve moved, you have priced the wrong market. If it claims both moved when only one lever fired, you have double-counted.' },
    { kind: 'terms', items: [
      { term: 'joint solve', def: 'Setting the IS and LM expressions for Y equal and solving for r first, then Y: the three-line template every comparative-statics answer re-runs.' },
      { term: 'policy lever', def: 'A parameter the government or the central bank sets directly — G, T, or M/P — whose change slides one schedule and moves the crossing.' },
      { term: 'endpoint', def: 'The new equilibrium (r, Y) after a shift, landed by the joint solve and always re-checked on the schedule that did not move.' },
      { term: 'movement along a curve', def: 'What the endpoint rides: a fiscal shift moves the equilibrium along the fixed LM; a monetary shift moves it along the fixed IS. The rate does the traveling.' },
      { term: 'accommodation', def: 'Firing both levers so the interest-rate move cancels (Δr = 0) and income carries the full multiplier with no crowding.' },
      { term: 'crowding out (preview)', def: 'The investment lost when the rate rises: ΔI = d × Δr = 25 × 2 = 50 after the fiscal shift. Lesson 4.4 prices the full gap this creates.' },
      { term: 'steep-IS regime', def: 'A small investment sensitivity d makes the IS curve steeper (slope −4d): fiscal policy lands harder, monetary policy softer.' },
      { term: 'flat-LM regime', def: 'A large money-demand sensitivity h makes the LM curve flatter (slope h/k): fiscal policy lands harder, monetary policy softer.' },
      { term: 'policy mix', def: 'A deliberate pair of opposite levers — fiscal out, money in — chosen to pin one endpoint (here Y = 2800) while the rate absorbs the difference.' },
    ] },
    { kind: 'heading', text: 'The Fiscal Lever — and the Ride Along LM' },
    { kind: 'para', text: 'The government raises G by 100, from 300 to 400. Before any crossing is computed, the lever must be translated into a schedule. In lesson 4.1 the IS intercept came from the autonomous-demand aggregate $A = C_0 - bT + I_0 + G = 900$, stamped up by the multiplier 4 into the intercept 3600. The spending rise lifts A to 1000 and the intercept to 4000: the new goods market reads $Y = 4000 - 100r$, a parallel slide 400 wide. The slope does not move — nothing about investment’s rate sensitivity changed — so this is a pure intercept shift, and the bridge that produced it is worth memorizing: $\\Delta a_{IS} = 4\\,\\Delta G$ when taxes stand still.' },
    { kind: 'para', text: 'Now the joint solve on the new pair: $4000 - 100r = 2000 + 100r$ gives $2000 = 200r$, so $r = 10$ and $Y = 4000 - 1000 = 3000$. Read the geometry honestly: the IS curve slid 400 right, but the equilibrium did NOT slide 400 right — it rode UP the unmoved LM, from (8, 2800) to (10, 3000). Income gained 200, not 400, and the rate rose 2 points. Why must the rate rise? At the old rate 8, the goods market now demands 3200 of output — but 3200 of income would demand more money balances than the fixed $M/P = 1000$ supplies. The money market tightens, and the rate is the price that clears it.' },
    { kind: 'figure', caption: 'Figure 2 · The fiscal shift: IS slides 400 right, and the endpoint rides ALONG the unmoved LM from (8, 2800) to (10, 3000) as the rate rises 8 → 10.', svg: macro4CFig2() },
    { kind: 'callout', tone: 'exam', title: 'The 400 trap', text: 'The IS shift is 400 — the multiplier stamped on ΔG = 100 — and the lazy exam answer is ΔY = 400. The joint market delivers 200: the LM curve did not move, so the rate had to rise, and the rising rate taxed investment back down. On objective papers, “ΔY = 4 × ΔG” is the option planted for readers who forgot the money market exists. Compute the endpoint; never quote the promise.' },
    { kind: 'formula', name: 'Lever-to-schedule bridge', latex: '\\Delta a_{IS} = \\frac{\\Delta G - b\\,\\Delta T}{1 - b}, \\qquad \\Delta a_{LM} = \\frac{\\Delta M/P}{k}', note: 'With b = 0.75 and k = 0.5: every unit of ΔG lifts the IS intercept 4; every unit of tax CUT lifts it 3 (that is b × 4); every unit of real balance lifts the LM intercept 2.' },
    { kind: 'para', text: 'Distinguish the SLIDE from the TRAVEL, because the diagram shows both and only one is the shift. The slide is horizontal: at every rate, planned demand is 400 higher, so the whole IS curve relocates 400 to the right. The travel is along the LM curve: from (8, 2800) to (10, 3000) the endpoint moves up a curve whose own slope — rise 2, run 200 — reflects the money market’s terms. The slide is fixed by the multiplier; the travel is fixed by the LM slope. Exams love to blur them, and the honest sentence is: the shift is what the lever does to a schedule, the travel is what the OTHER market does in response.' },
    { kind: 'para', text: 'The receipts ledger closes the story. At the new endpoint (10, 3000): investment is $I = 550 - 25 \\times 10 = 300$, down 50 from 350 — that is the crowding the rate rise bought. Consumption is $C = 200 + 0.75 \\times (3000 - 200) = 2300$, up 150 — households earned 200 more income and spent three-quarters of it. The goods identity must close on the NEW numbers: $2300 + 300 + 400 = 3000$. It does. The money identity closes too: $0.5 \\times 3000 - 50 \\times 10 = 1000$, exactly the unchanged money supply. Two markets, two identities, both clear — the endpoint is real, not asserted.' },
    { kind: 'heading', text: 'The Monetary Lever — the Rate Buys the Money In' },
    { kind: 'para', text: 'Now the central bank: real balances rise from 1000 to 1200 (ΔM/P = +200). The money-market schedule keys off the intercept $M/(Pk) = 1000/0.5 = 2000$, so the new LM reads $Y = 2400 + 100r$ — again a parallel slide, this time 400 wide on the money side of the joint system. The width is worth deriving once: each unit of real balance supports $1/k = 2$ units of income, because only half of every rupee held is transacted (that is what k = 0.5 means), so 200 of new money releases 400 of income capacity at any given rate. The IS curve does not move: spending plans at any given interest rate are untouched by how much money circulates, so the goods market keeps its old address.' },
    { kind: 'para', text: 'Joint solve on the new pair: $3600 - 100r = 2400 + 100r$ gives $1200 = 200r$, so $r = 6$ and $Y = 3600 - 600 = 3000$. The mirror image of the fiscal story: this time the equilibrium rode DOWN the unmoved IS, and the rate FELL 2 points. The fall is not decoration — it is the transmission mechanism. Fresh money first makes balances plentiful (at the old rate and income, people hold more cash than they want), so the rate drops until the excess is absorbed; the cheaper rate then pulls investment up: $I = 550 - 150 = 400$, up 50. Cheaper credit plus higher income lift consumption to 2300, and the ledger closes: $2300 + 400 + 300 = 3000$, with the money identity reading $0.5 \\times 3000 - 50 \\times 6 = 1200$ against the new supply.' },
    { kind: 'figure', caption: 'Figure 3 · The monetary shift: LM slides 400 right, and the endpoint rides DOWN the unmoved IS from (8, 2800) to (6, 3000) as the rate falls 8 → 6.', svg: macro4CFig3() },
    { kind: 'callout', tone: 'insight', title: 'One price clears the hand-off', text: 'Every comparative-statics move in this chapter is a story about a single price, r, clearing the hand-off between two markets. Fiscal expansion needs more money to finance more transactions — the rate rises to ration the fixed supply. Monetary expansion supplies more money than transactions need — the rate falls until spending absorbs it. If your answer has income moving with NO rate move, you have silently assumed accommodation; if it has the rate moving with no output move, you have silently assumed a vertical IS. Neither is this world.' },
    { kind: 'para', text: 'One receipt deserves its own sentence, because examiners love it: the monetary multiplier here is ΔY/ΔM = 200/200 = 1. The LM intercept rose 400 — the 200 of new real balances divided by k = 0.5 — but the crossing delivered only half of that as income: the slope sum 200 priced the rate fall, and the goods market converted the rest through investment. Keep the ratio in a drawer. When lesson 4.4 asks how much of a lever survives the joint market, this one-in-one-out arithmetic is the baseline the slope regimes below will bend in both directions.' },
    { kind: 'heading', text: 'Policy Accommodation — When Both Levers Fire Together' },
    { kind: 'para', text: 'Put the two shifts on top of each other: G rises to 400, giving IS as $Y = 4000 - 100r$, AND real balances rise to 1200, giving LM as $Y = 2400 + 100r$. The joint solve: $4000 - 100r = 2400 + 100r$ gives $1600 = 200r$, so $r = 8$ — back to the base rate exactly — and $Y = 4000 - 800 = 3200$. This is accommodation: the central bank supplies precisely the extra money the fiscal expansion’s extra transactions demand, the rate move cancels to zero, and the crowding never gets a chance to happen.' },
    { kind: 'para', text: 'How much money does full accommodation require? The joint solve answers in one line. Holding r fixed means the numerator of $r = (a_{IS} - a_{LM})/(\\beta + \\gamma)$ must not change — so the LM intercept must rise by exactly what the IS intercept rose: $\\Delta a_{LM} = \\Delta a_{IS} = 400$. Converting through the bridge, $\\Delta M/P = k \\times \\Delta a_{LM} = 0.5 \\times 400 = 200$ — precisely the shift the central bank delivered. That is the whole design rule of accommodation: match the intercept moves, and the rate never has to move. Any less, and the rate rises with crowding; any more, and the rate falls with the opposite bias.' },
    { kind: 'para', text: 'The receipts make the contrast with the single-lever worlds brutal. Investment: $I = 550 - 200 = 350$ — the rate never moved, so investment never moved either; ΔI = 0. Consumption: $C = 200 + 0.75 \\times 3000 = 2450$, up 300 — three-quarters of the full 400 income gain, and more than the 150 either lever alone would have delivered, because the two income gains reinforce each other. The identity closes: $2450 + 350 + 400 = 3200$. And the output arithmetic is the textbook multiplier un-masked: ΔY = 400 on a ΔG of 100 — all four for one, nothing confiscated by the money market, because the money market moved too. The full multiplier rides when both curves slide.' },
    { kind: 'figure', caption: 'Figure 4 · Accommodation: both schedules slide 400 right, the crossing moves horizontally from (8, 2800) to (8, 3200), and the Δr = 0 highlight shows the rate never left home.', svg: macro4CFig4() },
    { kind: 'callout', tone: 'insight', title: 'Accommodation is a choice, not a law', text: 'The full multiplier appeared only because the central bank CHOSE to move M/P by exactly the amount that pins the old rate — 200 here. A central bank can undershoot (partial accommodation: the rate still rises, crowding still bites) or overshoot. When an exam says “suppose monetary policy accommodates the fiscal expansion,” translate it immediately into schedule arithmetic: the LM intercept rises by just enough to hold r fixed. Finding that exact amount — here 200 — is itself a joint-solve exercise, and the policy mix at the end of this lesson runs the same calculation in reverse.' },
    { kind: 'heading', text: 'Slopes Rule the Endpoints — Steep IS, Flat LM' },
    { kind: 'para', text: 'Every endpoint so far shared the same plumbing: $\\beta = 100$ and $\\gamma = 100$. But those slopes are not constants of nature — they are deep parameters wearing multiplier makeup, and regimes change them. The IS slope is $-4d$: investment’s rate sensitivity $d = 25$ gives $-100$. Let investment turn less rate-sensitive — $d$ falls to 15 — and the SAME autonomous demand now hangs on a steeper curve, $Y = 3600 - 60r$, while the LM is untouched. Joint solve: $3600 - 60r = 2000 + 100r$ gives $1600 = 160r$, so $r = 10$ and $Y = 3600 - 600 = 3000$. The calibration hands us a free teaching hook: this lands on exactly the fiscal endpoint (10, 3000), by a completely different route — a slope change, not a spending rise. The joint solve does not care where the numbers came from; equal intercept gaps over equal slope sums land on the same point.' },
    { kind: 'para', text: 'What the steep-IS regime really buys is a different SPLIT of any future adjustment. In this world the same 2-point rate rise costs only $15 \\times 2 = 30$ of investment instead of 50 — a steeper IS is a goods market that absorbs rate moves with less investment damage. Run the fiscal experiment here and the difference shows up immediately: IS becomes $4000 - 60r$, the solve gives $2000 = 160r$, so $r = 12.5$ and $Y = 4000 - 750 = 3250$ — a ΔY of 250 on the SAME ΔG of 100 that delivered 200 before. Fiscal policy lands harder in steep-IS worlds, and monetary policy lands softer. Lesson 4.4 prices exactly this trade.' },
    { kind: 'para', text: 'The LM slope is $h/k$: with $h = 50$ and $k = 0.5$ it is 100. Let money demand turn far more rate-sensitive — $h$ rises to 150 — and the same money supply hangs on a much flatter curve: $Y = 2000 + 300r$. The intercept $M/(Pk)$ is unchanged; only the slope moved. Joint solve against the unmoved IS: $3600 - 100r = 2000 + 300r$ gives $1600 = 400r$, so $r = 4$ and $Y = 3600 - 400 = 3200$. A flat LM is a money market that clears with tiny rate moves, so pressure placed on it releases income easily and barely stirs r. Run the fiscal experiment here: IS as $4000 - 100r$ against $2000 + 300r$ gives $2000 = 400r$, so $r = 5$ and $Y = 3500$ — a ΔY of 300 from the new base 3200, again harder than the 200 the base plumbing delivered. The two regimes say one thing: when you ride a flat curve, output does the adjusting; when you ride a steep one, the rate does.' },
    { kind: 'callout', tone: 'warn', title: 'Two slope traps', text: 'First trap: confusing the intercept shift with the output change. The slides here are 400 wide, but no endpoint moved 400 — the slope sum always taxes the move. Second trap: mixing up the regimes. Steep IS means investment barely flinches when r moves — good for FISCAL policy, bad for MONETARY. Flat LM means the rate barely moves when income does — again good for fiscal, bad for monetary. “Steep” and “flat” are properties of curves, not of policies; always re-run the solve instead of pattern-matching the adjectives.' },
    { kind: 'heading', text: 'The Tax Cut, the Balanced Budget, and the Policy Mix' },
    { kind: 'para', text: 'The third fiscal lever works through the intercept bridge with a minus sign. Taxes fall from 200 to 160 (ΔT = −40), so $A = 200 - 0.75 \\times 160 + 550 + 300 = 930$ — up 30, because every rupee of tax cut releases $b = 0.75$ of spending. The intercept rises $4 \\times 30 = 120$: the new goods market reads $Y = 3720 - 100r$. Joint solve: $3720 - 100r = 2000 + 100r$ gives $1720 = 200r$, so $r = 8.6$ and $Y = 3720 - 860 = 2860$. The rate rose 0.6 of a point, crowding out $\\Delta I = 25 \\times 0.6 = 15$; consumption gained $0.75 \\times 60 = 45$ to 2225; and the realized tax multiplier is $\\Delta Y / \\Delta T = 60 / (-40) = -1.5$ — the goods market alone promised 3 per rupee of cut, and the joint market halved it, exactly as it halved the spending multiplier.' },
    {
      kind: 'example',
      title: 'Worked example — the balanced-budget multiplier',
      steps: [
        'Split the lever: ΔG = +100 raises the autonomous aggregate A by 100; the matching ΔT = +100 lowers it by b × ΔT = 0.75 × 100 = 75.',
        'Net: ΔA = 100 − 75 = 25, so the IS intercept rises 4 × 25 = 100 — the new goods market reads Y = 3700 − 100r.',
        'Now equate with the untouched LM: 3700 − 100r = 2000 + 100r gives 1700 = 200r.',
        'So: r = 8.5 — the rate rises half a point from 8.',
        'Check: Y = 3700 − 100 × 8.5 = 3700 − 850 = 2850, and the LM reads 2000 + 850 = 2850. The two agree.',
        'Hence: ΔY = 50 on a ΔG of 100 — the balanced-budget ratio is 0.5, half the unit multiplier, because (1 − b) = 0.25 of every borrowed rupee leaks straight back into taxes.',
      ],
      answer: 'Endpoint (8.5, 2850); ΔY = 50; balanced-budget ratio ΔY/ΔG = 0.5.',
    },
    { kind: 'para', text: 'The last endpoint is a design problem, and it inverts the recipe: instead of asking where the crossing goes, choose the second lever to PLACE the crossing. The spending rise stays (G = 400, IS as $Y = 4000 - 100r$), but the government wants to hold output at Y = 2800 — fiscal support without the boom. What rate does the new IS imply at 2800? $2800 = 4000 - 100r$ gives $r = 12$. So the LM must be re-engineered to pass through (2800, 12): its intercept must be $2800 - 100 \\times 12 = 1600$, which means $M/P = 1600 \\times 0.5 = 800$ — a withdrawal of 200, the exact mirror image of accommodation. The mix sells fiscal support and buys money tightness: investment pays the full bill, ΔI = −100 (350 → 250, that is $25 \\times 4$ points of rate), while consumption is pinned at 2150 and the identity closes at $2150 + 250 + 400 = 2800$.' },
    { kind: 'table', caption: 'The comparative-statics census of world V — every endpoint re-solvable by the joint solve from primitives', head: ['Lever', 'Schedule(s) after the shift', 'Endpoint (r, Y)', 'Receipt'], rows: [
      ['ΔG = +100 (G = 400)', 'IS: Y = 4000 − 100r', '(10, 3000)', 'ΔI = −50; ΔC = +150; 2300 + 300 + 400 = 3000'],
      ['ΔM/P = +200 (M/P = 1200)', 'LM: Y = 2400 + 100r', '(6, 3000)', 'ΔI = +50; ΔC = +150; 2300 + 400 + 300 = 3000'],
      ['Both levers (accommodation)', 'IS 4000 − 100r, LM 2400 + 100r', '(8, 3200)', 'Δr = 0; ΔI = 0; ΔC = +300; full multiplier'],
      ['ΔT = −40 (T = 160)', 'IS: Y = 3720 − 100r', '(8.6, 2860)', 'A: 900 → 930; ΔI = −15; ΔY/ΔT = −1.5'],
      ['ΔG = ΔT = +100 (balanced)', 'IS: Y = 3700 − 100r', '(8.5, 2850)', 'ΔY = 50; ratio 0.5'],
      ['d: 25 → 15 (steep IS)', 'IS: Y = 3600 − 60r', '(10, 3000)', '1600 = 160r; crowding 15 per rate point'],
      ['h: 50 → 150 (flat LM)', 'LM: Y = 2000 + 300r', '(4, 3200)', '1600 = 400r; tiny rate moves clear money'],
      ['Policy mix: G = 400, hold Y', 'IS 4000 − 100r, LM: Y = 1600 + 100r', '(12, 2800)', 'M/P: 1000 → 800 (ΔM/P = −200); ΔI = −100'],
    ] },
    { kind: 'callout', tone: 'exam', title: 'The exam corner', text: 'Four endpoints are pure muscle memory: fiscal (10, 3000), monetary (6, 3000), accommodated (8, 3200), and the mix (12, 2800) with ΔM/P = −200. Know the bridge (Δa_IS = 4ΔG − 3ΔT on the goods side, Δa_LM = 2ΔM/P on the money side), know the solve (intercept gap over slope sum), and know that every answer must survive the receipts ledger — C + I + G = Y on the new numbers, and 0.5Y − 50r = M/P. If either identity fails, the endpoint is wrong; there is no appeal.' },
    { kind: 'heading', text: 'The Crowding Preview and the Five-Move Recipe' },
    { kind: 'para', text: 'One number from the fiscal endpoint is deliberately left on the table: ΔI = −50. Multiply it by the multiplier — $4 \\times 50 = 200$ — and you have the whole gap between the promised 400 and the delivered 200. Lesson 4.4 is devoted to pricing that gap, naming it crowding out, and mapping the regimes (steep IS, flat LM, liquidity trap, classical vertical) where the gap swings from zero to everything. This lesson’s job was the machinery itself: every gap that 4.4 will price arrives from a joint solve exactly like the eight census endpoints above — shift, solve, land, close the identities.' },
    { kind: 'list', marker: 'roman', items: [
      'Translate the lever into a schedule — Δa_IS = 4ΔG − 3ΔT on the goods side, Δa_LM = 2ΔM/P on the money side; touch the slope only when a deep parameter (d or h) actually moved.',
      'Equate the shifted pair and collect the rate terms: the intercept gap over the slope sum is the new rate.',
      'Land Y on the shifted IS, then re-check it on the shifted LM — one equation verifies the other for free.',
      'Close the receipts ledger: consumption from C = 200 + 0.75(Y − T), investment from I = 550 − 25r, then insist that C + I + G = Y and 0.5Y − 50r = M/P both hold on the NEW endpoint.',
      'Name the ride: fiscal endpoints travel along LM (the rate rises, crowding bites); monetary endpoints travel along IS (the rate falls, investment revives); accommodated endpoints travel horizontally (Δr = 0).',
    ] },
    { kind: 'para', text: 'A closing scorecard, because the three realized multipliers belong side by side. The fiscal lever delivered 2 units of income per unit of spending (200 on 100); the monetary lever delivered 1 unit per unit of real balance (200 on 200); the accommodated pair delivered the full 4. None of those numbers is a property of the multiplier alone — each is the multiplier BRUISED BY THE SLOPE SUM by a different amount. Carry the scorecard into lesson 4.4, where the bruise gets a name (crowding out), a ledger (the gap 200 = 4 × 50), and regimes that range from zero bruise to total. The machinery you drilled here is the only tool that page needs.' },
    { kind: 'quiz', title: 'Checkpoint — the machinery answers back', items: [
      {
        q: 'World V: IS gives $Y = 3600 - 100r$ and LM gives $Y = 2000 + 100r$. The joint solve lands the equilibrium interest rate at',
        options: ['4 percent', '6 percent', '8 percent', '10 percent', '12 percent'],
        answer: 2,
        explain: 'The solve is intercept gap over slope sum: $(3600 - 2000)/(100 + 100) = 1600/200 = 8$. The distractors are this chapter’s other starred rates in a joint-solve costume: 6 is the monetary endpoint’s rate, 10 the fiscal endpoint’s, 12 the policy mix’s, and 4 would come from dividing by 400 — the slope sum of the flat-LM regime, not this world.',
      },
      {
        q: 'Government spending rises by 100 (G = 400), shifting IS to $Y = 4000 - 100r$. At the new equilibrium the interest rate',
        options: ['falls from 8 to 6', 'stays at 8', 'rises to 9', 'rises to 10', 'rises to 12'],
        answer: 3,
        explain: 'The LM curve did not move, so the extra transactions demand for money must be rationed by a higher rate: $r = (4000 - 2000)/200 = 10$, and income rides up the unmoved LM to 3000. A fall to 6 is the monetary shift’s direction; staying at 8 forgets the money market entirely; 9 is a division slip against the slope sum 200; 12 is the rate the policy mix engineers at Y = 2800.',
      },
      {
        q: 'Real balances rise by 200 (M/P = 1200), shifting LM to $Y = 2400 + 100r$. At the new equilibrium the interest rate',
        options: ['rises from 8 to 10', 'falls from 8 to 6', 'stays at 8', 'falls to 4', 'falls to 2'],
        answer: 1,
        explain: 'Money is now plentiful, so the rate must fall until extra spending absorbs it: $r = (3600 - 2400)/200 = 6$, and income rides down the unmoved IS to 3000. A rise to 10 is the fiscal direction; staying at 8 assumes no transmission; 4 is the flat-LM regime’s endpoint rate (with h = 150); 2 is not produced by any schedule in this chapter.',
      },
      {
        q: 'Both levers fire together: G = 400 AND M/P = 1200. The accommodated endpoint is',
        options: ['(8, 2800)', '(10, 3000)', '(6, 3000)', '(10, 3200)', '(8, 3200)'],
        answer: 4,
        explain: 'Both intercepts rise by 400: $r = (4000 - 2400)/200 = 8$ — the rate move cancels exactly — and $Y = 4000 - 800 = 3200$, the full multiplier with no crowding (ΔI = 0, ΔC = +300). (8, 2800) is no shift at all; (10, 3000) and (6, 3000) are the single-lever endpoints; (10, 3200) pastes the fiscal rate onto the accommodated output, which no joint solve produces.',
      },
      {
        q: 'The policy mix: with G = 400 (IS: $Y = 4000 - 100r$) the government wants to hold output at Y = 2800. The money supply must',
        options: ['fall by 200, to M/P = 800', 'rise by 200, to M/P = 1200', 'stay at M/P = 1000', 'be irrelevant while T absorbs the shift', 'double to M/P = 2000'],
        answer: 0,
        explain: 'The new IS implies $r = (4000 - 2800)/100 = 12$ at Y = 2800; the LM must pass through (2800, 12), so its intercept is $2800 - 1200 = 1600$ and $M/P = 1600 \\times 0.5 = 800$ — a withdrawal of 200. Raising M/P to 1200 is accommodation (Y would rise to 3200); leaving it at 1000 delivers the fiscal endpoint (10, 3000), not the pin; and a tax offset is a different lever entirely, not this mix.',
      },
    ] },
    {
      kind: 'exercises',
      title: 'Exercises — re-solve every shifted system',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Solve the world-V pair — IS: $Y = 3600 - 100r$, LM: $Y = 2000 + 100r$ — for the equilibrium interest rate r*.',
              solution: [
                'Split: the equilibrium must satisfy both schedules, so equate the two expressions for Y — $3600 - 100r = 2000 + 100r$.',
                'Take: collect the rate terms — $3600 - 2000 = 200r$, that is $1600 = 200r$.',
                'So: $r = 1600/200 = 8$.',
                'Check: substitute into LM — $Y = 2000 + 800 = 2800$, and IS agrees: $3600 - 800 = 2800$.',
                'Hence the joint solve lands r* = 8.',
              ],
              answer: 'r* = 8',
            },
            {
              q: 'With r* = 8 from the joint solve, land the equilibrium income Y* and verify it on both schedules.',
              solution: [
                'Substitute into the IS schedule: $Y = 3600 - 100 \\times 8 = 3600 - 800 = 2800$.',
                'Now: re-check on the LM schedule: $Y = 2000 + 100 \\times 8 = 2800$ — the two agree, so the crossing is genuine.',
                'Check the receipts too: $C = 200 + 0.75 \\times 2600 = 2150$, $I = 550 - 200 = 350$, and $2150 + 350 + 300 = 2800$.',
                'Hence Y* = 2800, verified on both schedules and the goods identity.',
              ],
              answer: 'Y* = 2800',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Government spending rises to G = 400. Derive the new IS schedule (multiplier 4, autonomous aggregate A rises from 900 to 1000) and solve for the new equilibrium interest rate.',
              solution: [
                'Split: rebuild the autonomous aggregate — $A = 200 - 0.75 \\times 200 + 550 + 400 = 1000$.',
                'Take: stamp the multiplier — intercept $= 4 \\times 1000 = 4000$, so IS reads $Y = 4000 - 100r$ (slope unchanged, pure intercept slide of 400).',
                'Now: equate with the unmoved LM — $4000 - 100r = 2000 + 100r$ gives $2000 = 200r$.',
                'So: $r = 10$.',
                'Hence the fiscal endpoint carries an interest rate of 10, up 2 points from 8.',
              ],
              answer: 'IS: Y = 4000 − 100r; r = 10',
            },
            {
              q: 'At the same fiscal shift (IS: $Y = 4000 - 100r$), land the new equilibrium income Y and verify it on the LM side.',
              solution: [
                'Substitute $r = 10$ into the shifted IS: $Y = 4000 - 100 \\times 10 = 3000$.',
                'Now: verify on the unmoved LM: $Y = 2000 + 100 \\times 10 = 3000$ — agreement confirmed.',
                'Check: the IS slid 400 but income gained only $3000 - 2800 = 200$, because the 2-point rate rise rode the multiplier down along LM.',
                'Hence Y = 3000 at the fiscal endpoint.',
              ],
              answer: 'Y = 3000',
            },
            {
              q: 'Real balances rise to M/P = 1200 (ΔM/P = +200). Derive the new LM schedule and solve for the new equilibrium interest rate, with IS unchanged at $Y = 3600 - 100r$.',
              solution: [
                'Split: the LM intercept is $M/(Pk) = 1200/0.5 = 2400$ — up 400, because each unit of real balance supports 1/k = 2 units of income.',
                'Take: the slope $h/k = 50/0.5 = 100$ is unchanged, so LM reads $Y = 2400 + 100r$.',
                'Now: equate with the unmoved IS — $3600 - 100r = 2400 + 100r$ gives $1200 = 200r$.',
                'So: $r = 6$.',
                'Hence the monetary endpoint carries an interest rate of 6, down 2 points from 8.',
              ],
              answer: 'LM: Y = 2400 + 100r; r = 6',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'At the monetary endpoint (r = 6, Y = 3000): compute investment $I = 550 - 25r$, state the change ΔI against the base 350, and confirm Y on the IS schedule.',
              solution: [
                'Split: investment at the new rate — $I = 550 - 25 \\times 6 = 550 - 150 = 400$.',
                'Take: the change against base — $\\Delta I = 400 - 350 = +50$; cheaper credit revived investment.',
                'Now: confirm income on the unmoved IS — $Y = 3600 - 100 \\times 6 = 3000$.',
                'Check: the money identity reads $0.5 \\times 3000 - 50 \\times 6 = 1500 - 300 = 1200$, the new money supply.',
                'Hence Y = 3000 with ΔI = +50 (350 → 400).',
              ],
              answer: 'Y = 3000; ΔI = +50 (350 → 400)',
            },
            {
              q: 'Both levers fire together: G = 400 AND M/P = 1200. Write both shifted schedules and solve for the accommodated endpoint (r, Y).',
              solution: [
                'Split: the goods side reads $Y = 4000 - 100r$ (intercept 4 × 1000); the money side reads $Y = 2400 + 100r$ (intercept 1200/0.5).',
                'Take: equate — $4000 - 100r = 2400 + 100r$ gives $1600 = 200r$.',
                'So: $r = 8$ — exactly the base rate; the two 2-point moves cancel.',
                'Now: land Y on the shifted IS — $Y = 4000 - 800 = 3200$, and the shifted LM agrees: $2400 + 800 = 3200$.',
                'Hence the accommodated endpoint is (8, 3200), with Δr = 0 and the full multiplier riding.',
              ],
              answer: '(r, Y) = (8, 3200)',
            },
            {
              q: 'At the fiscal endpoint (10, 3000): compute consumption $C = 200 + 0.75(Y - T)$ with T = 200, state ΔC against the base 2150, and verify the goods identity $C + I + G = Y$ with G = 400.',
              solution: [
                'Split: consumption at the new income — $C = 200 + 0.75 \\times (3000 - 200) = 200 + 0.75 \\times 2800 = 2300$.',
                'Take: the change against base — $\\Delta C = 2300 - 2150 = +150$: households earned 200 more and spent three-quarters of it.',
                'Now: investment at r = 10 is $550 - 250 = 300$, so the identity runs $2300 + 300 + 400 = 3000$.',
                'Check: it closes exactly, and the money identity $0.5 \\times 3000 - 50 \\times 10 = 1000$ closes too.',
                'Hence ΔC = +150 (2150 → 2300) and the goods identity holds at the fiscal endpoint.',
              ],
              answer: 'ΔC = +150 (2150 → 2300); 2300 + 300 + 400 = 3000',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Taxes fall to T = 160 (ΔT = −40). Show the IS intercept change (A: 900 → 930), derive the new IS schedule, and solve the endpoint (r, Y).',
              solution: [
                'Split: rebuild A with the lower tax — $A = 200 - 0.75 \\times 160 + 550 + 300 = 930$; the cut released $0.75 \\times 40 = 30$ of spending.',
                'Take: stamp the multiplier — intercept $= 4 \\times 930 = 3720$, so IS reads $Y = 3720 - 100r$ (a slide of 120, not 160 — the leakage keeps a quarter).',
                'Now: equate with the unmoved LM — $3720 - 100r = 2000 + 100r$ gives $1720 = 200r$.',
                'So: $r = 8.6$.',
                'Check: land Y on IS — $Y = 3720 - 860 = 2860$; the LM agrees ($2000 + 860 = 2860$).',
                'Hence the tax-cut endpoint is (8.6, 2860).',
              ],
              answer: '(r, Y) = (8.6, 2860)',
              figures: [{ caption: 'The tax cut slides IS from 3600 to 3720; the endpoint rides LM from (8, 2800) to (8.6, 2860).', svg: macro4CSF1() }],
            },
            {
              q: 'The monetary shift delivered ΔY = +200 on ΔM/P = +200. Compute the monetary multiplier ΔY/ΔM and explain why the 400-wide LM slide only half-realized as income.',
              solution: [
                'Split: the output change is $\\Delta Y = 3000 - 2800 = 200$; the balance change is $\\Delta M/P = 200$.',
                'Take: the multiplier ratio — $\\Delta Y/\\Delta M = 200/200 = 1$.',
                'Now: explain the halves — the LM intercept rose $\\Delta M/(Pk) = 200/0.5 = 400$, but the crossing formula delivers $\\Delta Y = \\frac{\\beta}{\\beta + \\gamma} \\times \\Delta a_{LM} = \\frac{100}{200} \\times 400 = 200$: the slope sum priced a 2-point rate fall, and the goods market converted the rest through investment.',
                'Hence the monetary multiplier is exactly 1 in this calibration.',
              ],
              answer: 'ΔY/ΔM = 1 (200 on 200); the 400 slide is halved by the slope sum 200',
            },
            {
              q: 'Balanced-budget increase: ΔG = ΔT = +100. Show A: 900 → 925, derive the IS schedule $Y = 3700 - 100r$, solve the endpoint, and state ΔY and the ratio ΔY/ΔG.',
              solution: [
                'Split: rebuild A — $A = 200 - 0.75 \\times 300 + 550 + 400 = 925$: the spending added 100, the tax took back 75.',
                'Take: intercept $= 4 \\times 925 = 3700$, so IS reads $Y = 3700 - 100r$.',
                'Now: equate — $3700 - 100r = 2000 + 100r$ gives $1700 = 200r$, so $r = 8.5$.',
                'Check: $Y = 3700 - 850 = 2850$, and LM agrees: $2000 + 850 = 2850$.',
                'So: $\\Delta Y = 2850 - 2800 = 50$, and the balanced-budget ratio is $50/100 = 0.5$.',
                'Hence the endpoint is (8.5, 2850) with ΔY = 50 on ΔG = 100.',
              ],
              answer: '(8.5, 2850); ΔY = 50; ΔY/ΔG = 0.5',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Investment turns less rate-sensitive: d falls from 25 to 15 (T, G, M/P unchanged). Derive the new IS slope and schedule, and solve the new endpoint with the unmoved LM — the steep-IS receipt $1600 = 160r$.',
              solution: [
                'Split: the IS slope is $-4d = -60$; the intercept $4 \\times 900 = 3600$ is unchanged, so IS reads $Y = 3600 - 60r$.',
                'Take: equate with LM — $3600 - 60r = 2000 + 100r$ gives $1600 = 160r$.',
                'So: $r = 10$.',
                'Now: land Y — $Y = 3600 - 600 = 3000$, and LM agrees: $2000 + 1000 = 3000$.',
                'Check the regime receipt: the same 2-point rate rise now costs only $15 \\times 2 = 30$ of investment, against 50 in the base world.',
                'Hence the steep-IS endpoint is (10, 3000).',
              ],
              answer: 'IS: Y = 3600 − 60r; endpoint (10, 3000)',
              figures: [{ caption: 'The two slope regimes: a steeper IS (d = 15) lands at (10, 3000); a flatter LM (h = 150) lands at (4, 3200).', svg: macro4CSF2() }],
            },
            {
              q: 'Money demand turns more rate-sensitive: h rises from 50 to 150 (M/P = 1000, k = 0.5). Derive the new LM schedule $Y = 2000 + 300r$ and solve the endpoint with the unmoved IS — the flat-LM receipt $1600 = 400r$.',
              solution: [
                'Split: the LM slope is $h/k = 150/0.5 = 300$; the intercept $M/(Pk) = 2000$ is unchanged, so LM reads $Y = 2000 + 300r$.',
                'Take: equate with IS — $3600 - 100r = 2000 + 300r$ gives $1600 = 400r$.',
                'So: $r = 4$.',
                'Now: land Y — $Y = 3600 - 400 = 3200$, and LM agrees: $2000 + 1200 = 3200$.',
                'Check the money identity on the new slope: $0.5 \\times 3200 - 150 \\times 4 = 1600 - 600 = 1000$ — the same supply clears on the flatter curve.',
                'Hence the flat-LM endpoint is (4, 3200).',
              ],
              answer: 'LM: Y = 2000 + 300r; endpoint (4, 3200)',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Policy mix: with G = 400 (IS: $Y = 4000 - 100r$) the government wants to HOLD output at Y = 2800. Find the rate the new IS implies at 2800, the real-balance level that puts the LM through that point, and state ΔM/P.',
              solution: [
                'Split: on the shifted IS, the rate at the pinned income is $2800 = 4000 - 100r$, giving $r = 12$.',
                'Take: the LM must pass through (2800, 12) — its intercept must be $2800 - 100 \\times 12 = 1600$.',
                'Now: convert to real balances — $M/P = 1600 \\times k = 1600 \\times 0.5 = 800$, a withdrawal of $\\Delta M/P = -200$.',
                'Check: joint solve on the engineered pair — $r = (4000 - 1600)/200 = 12$ and $Y = 4000 - 1200 = 2800$; the money identity reads $0.5 \\times 2800 - 50 \\times 12 = 800$, the new supply.',
                'Hence the mix holds Y = 2800 by draining M/P to 800: ΔM/P = −200.',
              ],
              answer: 'r = 12; M/P = 800; ΔM/P = −200',
              figures: [{ caption: 'The mix pins Y = 2800: the shifted IS wants r = 12 there, and the required LM — built on M/P = 800 — passes exactly through (2800, 12).', svg: macro4CSF3() }],
            },
            {
              q: 'State the general joint-solve formula for r in terms of $a_{IS}$, $\\beta$, $a_{LM}$, $\\gamma$, and evaluate it for world V (a_IS = 3600, a_LM = 2000, both slopes 100).',
              solution: [
                'Split: write both schedules — IS: $Y = a_{IS} - \\beta r$; LM: $Y = a_{LM} + \\gamma r$.',
                'Take: equate and collect — $a_{IS} - a_{LM} = (\\beta + \\gamma)\\, r$.',
                'So: $r = \\dfrac{a_{IS} - a_{LM}}{\\beta + \\gamma}$ — the intercept gap over the slope sum.',
                'Now: evaluate for world V — $r = \\dfrac{3600 - 2000}{100 + 100} = \\dfrac{1600}{200} = 8$.',
                'Hence the joint-solve formula is r = (a_IS − a_LM)/(β + γ), equal to 8 in world V.',
              ],
              answer: 'r = (a_IS − a_LM)/(β + γ) = 1600/200 = 8',
            },
          ],
        },
      ],
    },
  ],
}

export const lessonMacro4D: Lesson = {
  id: 'macro-isl-crowding-out-priced',
  number: '4.4',
  title: 'Crowding-Out Priced',
  concepts: ['the promise', 'the wedge', 'the investment displacement', 'the honesty formula', 'the fiscal ratio', 'policy accommodation', 'the liquidity-trap limit', 'the classical limit'],
  objectives: [
    'Compute the multiplier promise attached to any ΔG and say precisely what it assumes.',
    'Re-run the joint solve on the shifted IS and report the actual endpoint (10, 3000).',
    'Dissect the wedge: ΔI = d·Δr = 25 × 2 = 50, and the gap identity gap = mult × |ΔI| = 4 × 50.',
    'State and apply the honesty formula ΔY_actual = promise − mult·d·Δr.',
    'Read the two policy ratios — fiscal 2, accommodated 4 — off the same ΔG = 100.',
    'Re-derive the trap and classical receipts and name which lever dies in which limit.',
  ],
  prerequisites: ['macro-isl-comparative-statics'],
  blocks: [
    { kind: 'heading', text: 'The Promise and the Price' },
    { kind: 'para', text: 'Chapter 3 left you with a heady number: in the Keynesian cross, every unit of government spending multiplies into four units of income, because the spending becomes someone’s income, three-quarters of that gets spent, and the rounds keep rolling. That machinery is real — but it ran with the interest rate bolted to the floor. The moment the money market entered (lesson 4.2), the bolt came off: more income means more transactions, more transactions mean tighter money, and tighter money means a higher $r$, and a higher $r$ taxes investment back down. The multiplier promise and the money market are now in the same room, and this lesson prices the argument between them.' },
    { kind: 'para', text: 'Set the scene in world V exactly as lessons 4.1–4.3 left it. The goods side: $C = 200 + 0.75(Y - T)$, $T = 200$, $I = 550 - 25r$, $G = 300$, so IS reads $Y = 3600 - 100r$. The money side: $L = 0.5Y - 50r$ against real balances $M/P = 1000$, so LM reads $Y = 2000 + 100r$. The joint equilibrium sits at $r^{\\star} = 8$, $Y^{\\star} = 2800$, with consumption 2150, investment 350, and both market identities closing exactly. Now fire one lever: $\\Delta G = +100$, government spending from 300 to 400. What does the economy deliver?' },
    { kind: 'para', text: 'The promise is easy to state and seductive to quote. In the cross model, $\\Delta Y = 4 \\times 100 = 400$: the multiplier stamped on the injection. Keep that number — it is not wrong, it is INCOMPLETE. It is what the goods market alone would deliver if the rate could stay at 8. The joint model has one more equation to satisfy, and the extra equation charges a fee. This lesson’s whole job is to compute the fee, dissect it line by line, and then ask when the fee vanishes (accommodation, the trap) and when it swallows the policy whole (the classical region).' },
    { kind: 'terms', items: [
      { term: 'The promise', def: 'the multiplier arithmetic of the goods market alone: ΔY = mult × ΔG = 4 × 100 = 400. It assumes r never moves — an assumption the money market exists to deny.' },
      { term: 'Crowding out', def: 'the displacement of private investment by expansionary fiscal policy, working through the rate: ΔG raises income, income raises money demand, money demand raises r, and the higher r cuts I.' },
      { term: 'The wedge', def: 'the gap between the promise and the actual delivery: 400 − 200 = 200 here. It factors exactly as mult × |ΔI| = 4 × 50.' },
      { term: 'The honesty formula', def: 'ΔY_actual = promise − mult·d·Δr — the promise net of the multiplier’s price on displaced investment.' },
      { term: 'Policy accommodation', def: 'a monetary expansion timed to hold r fixed while fiscal expands: here ΔM/P = +200, endpoint (8, 3200), ΔI = 0, the promise kept in full.' },
      { term: 'Liquidity trap', def: 'the h → ∞ limit where LM is horizontal: the rate cannot be budged, so crowding out cannot operate — fiscal full-strength, monetary dead.' },
      { term: 'Classical region', def: 'the h → 0 limit where LM is vertical at Y = 2·M/P = 2000: income is pinned by real balances, fiscal moves nothing, monetary moves everything.' },
    ] },
    { kind: 'callout', tone: 'definition', title: 'Crowding out, formalized', text: 'Crowding out is the chain ΔG ↑ → Y ↑ → L ↑ → r ↑ → I ↓. Every arrow is a market clearing, and the last one is where the promise leaks. The size of the leak is exactly mult × d × Δr: the multiplier converting displaced investment into lost income. If d = 0 (investment indifferent to the rate) the chain snaps and the cross-model promise holds; if d is large, the promise dies young. The calibration decides — and in world V, d = 25.' },
    { kind: 'heading', text: 'The Actual Endpoint — the Joint Solve Re-Run' },
    { kind: 'para', text: 'Fire the lever. With $G = 400$, autonomous spending rises from $A = 900$ to $A = 1000$, and the IS intercept rises $4 \\times 100 = 400$: the shifted schedule reads $Y = 4000 - 100r$ (lesson 4.1’s shift arithmetic, unchanged). The LM curve did not move — no money-market lever fired — so it still reads $Y = 2000 + 100r$. The joint solve: $4000 - 100r = 2000 + 100r$ gives $1600 = 200r$, so $r = 10$, and income lands on the shifted IS at $Y = 4000 - 1000 = 3000$. The endpoint is (10, 3000).' },
    { kind: 'para', text: 'Read the delivery against the promise. Actual $\\Delta Y = 3000 - 2800 = 200$. The promise was 400. The wedge is 200 — the market kept half and taxed back half. Nothing went wrong; this is what the extra equation charges. The rate rose from 8 to 10 to ration the fixed real balances across the extra transactions demand that 200 more income (and the fiscal program itself) generates, and every point of $r$ shaved 25 off investment.' },
    { kind: 'derivation', title: 'The honesty formula', statement: 'Why the delivery is exactly promise − mult·d·Δr — and why the wedge factors as mult × |ΔI|.', steps: [
      { label: 'Write the delivery', formula: '\\Delta Y = \\Delta a_{IS} - \\beta\\,\\Delta r', explanation: 'income lands on the shifted IS: the intercept rise Δa_IS = mult·ΔG = 400, minus the slope times the rate move.' },
      { label: 'Split the intercept rise', formula: '\\Delta a_{IS} = \\text{promise}', explanation: 'the 400 intercept rise IS the promise — the multiplier arithmetic priced at the old rate. So the delivery is promise − β·Δr.' },
      { label: 'Price the rate move', formula: '\\Delta r = \\frac{\\Delta a_{IS}}{\\beta + \\gamma}', explanation: 'from the joint solve on the shifted system: the intercept gap over the slope sum, with γ = h/k = 100 here — 400/200 = 2.' },
      { label: 'Substitute the rate back', formula: '\\Delta Y = \\text{promise} - \\beta \\cdot \\frac{\\text{promise}}{\\beta + \\gamma} = \\text{promise} \\cdot \\frac{\\gamma}{\\beta + \\gamma}', explanation: 'with β = γ = 100 the delivery is promise × 1/2 = 200 — the slope sum split the promise 50/50 between delivered income and the rate fee.' },
      { label: 'Name the fee in investment terms', formula: '\\beta\\,\\Delta r = \\text{mult} \\cdot d\\,\\Delta r = \\text{mult} \\cdot |\\Delta I|', explanation: 'β = mult·d (here 4 × 25 = 100), so the fee is the multiplier stamped on displaced investment: 4 × 50 = 200.' },
    ], result: '\\Delta Y_{\\text{actual}} = \\text{promise} - \\text{mult}\\cdot d\\,\\Delta r = 400 - 4 \\times 25 \\times 2 = 200' },
    { kind: 'formula', name: 'The honesty formula', latex: '\\Delta Y_{\\text{actual}} = (\\text{mult}\\cdot \\Delta G) - (\\text{mult}\\cdot d\\,\\Delta r)', note: 'The wedge is the multiplier converting displaced investment — ΔI = d·Δr = 25 × 2 = 50 here — into lost income: 4 × 50 = 200. Promise 400, wedge 200, actual 200.' },
    { kind: 'figure', caption: 'Figure 1 · The crowding-out ledger: the promise 400, the actual 200, the accommodated 400 — with the 200 gap factored as mult × |ΔI| = 4 × 50.', svg: macro4DFig1() },
    { kind: 'callout', tone: 'insight', title: 'Half the promise is the honest default', text: 'Notice the arithmetic coincidence with a deep cause: with β = γ (equal slopes), the delivery is exactly half the promise — γ/(β+γ) = 1/2. The split is the slope sum’s verdict on who absorbs the injection: the goods side through income, the money side through the rate. Change the slopes and the split moves — a steeper LM (smaller h) pushes more of the promise into the fee; a flatter LM returns it to income. The 50/50 here is not a law of nature, it is this world’s calibration reporting.' },
    { kind: 'heading', text: 'Who Sets the Split — the Slopes Decide' },
    { kind: 'para', text: 'Lesson 4.3 taught you that slopes rule the endpoints; here they rule the SPLIT, and it is worth walking the two dials explicitly. The wedge is mult·d·Δr, and the rate move itself is Δr = mult·ΔG/(β + γ) on a pure fiscal shift (with β = mult·d). Run the dials. Raise d (investment more rate-sensitive, IS flatter): the fee coefficient mult·d rises in the numerator of the wedge, but Δr falls because the slope sum grows — the two effects compound to a wedge that grows as d·mult·ΔG/(mult·d + γ), an increasing, saturating function. In words: investment that flinches easily takes a bigger hit, but it also absorbs more of the adjustment through quantity rather than price, so the wedge grows toward but never beyond the promise itself. At d → ∞ the wedge swallows everything — the flat-IS limit where fiscal delivers almost nothing, the mirror image of the trap.' },
    { kind: 'para', text: 'Now the money dial. Shrink h (money demand less rate-sensitive, LM steeper): γ = h/k falls, the slope sum shrinks, Δr grows, and the wedge mult·d·Δr grows — the same injection crowds MORE when money demand is rate-inelastic, because a fixed money stock rations harder through price. Stretch h: γ grows, Δr shrinks, the wedge fades, and the delivery approaches the promise — which is exactly the trap limit where h → ∞ pins Δr at zero and the fee vanishes. So the whole lesson compresses into one sweep: the wedge you pay is written by the two slopes you inherited, and the exam question “how much of the multiplier survives?” is always a question about β + γ before it is a question about policy.' },
    { kind: 'callout', tone: 'warn', title: 'The slope-sum slip', text: 'The classic derivation error: quoting Δr = mult·ΔG/(β + γ) with the UN-shifted intercept in the numerator. The numerator is the intercept RISE — mult·ΔG = 400 here — not the old intercept gap 1600. The rate move prices the SHOCK, not the world: 400/200 = 2, hence r: 8 → 10. Writing 1600/200 = 8 and calling it the new rate quietly re-solves the base world and scores zero on every shift question that follows.' },
    { kind: 'heading', text: 'The Wedge on the Cross — Where the Promise Leaks' },
    { kind: 'figure', caption: 'Figure 2 · The wedge on the cross: the shifted IS promises (8, 3200) at the old rate; the money market rides the economy along LM to the actual (10, 3000), leaving a 200 wedge.', svg: macro4DFig2() },
    { kind: 'para', text: 'Figure 2 shows the anatomy. The shifted IS crosses the vertical through the old rate at the promised point (8, 3200) — hollow, because nothing lands there. The actual crossing sits down the LM line at (10, 3000): the horizontal gap between promise and reality is the 200 wedge, and the vertical ride from $r = 8$ to $r = 10$ is the fee’s payment mechanism. The displacement it buys: investment falls from $I(8) = 550 - 200 = 350$ to $I(10) = 550 - 250 = 300$ — exactly $d\\,\\Delta r = 25 \\times 2 = 50$.' },
    { kind: 'para', text: 'Now watch the ledger close. At the actual endpoint, consumption is $C = 200 + 0.75(3000 - 200) = 2300$ — up 150 on the base 2150, because households earned 200 more and spent three-quarters. Investment is 300 — down 50. Government is 400 — up 100. The identity: $2300 + 300 + 400 = 3000$. Every receipt sits where the honesty formula said it would: the +100 injection and the +150 consumption response are the +250 of realized demand growth, and the −50 investment displacement is the fee that holds the total to +200 instead of +400.' },
    { kind: 'callout', tone: 'warn', title: 'The exam trap: quoting the promise as the answer', text: 'Objective papers plant “ΔY = 4 × ΔG = 400” as an option precisely because it is the correct answer to the WRONG model. If the question says IS-LM, the money market is in the room and the rate WILL move unless told otherwise. The give-away phrase is “assuming the interest rate remains unchanged” — quote the promise only when the question grants that assumption explicitly, or when it says the central bank accommodates. Also watch the mirror trap: ΔY = 200 is not “crowding out of 200 income by 200 government spending” — the crowding is 50 of investment, multiplied by 4.' },
    { kind: 'formula', name: 'The investment displacement', latex: '\\Delta I = -d\\,\\Delta r = -25 \\times 2 = -50', note: 'The displacement mechanism in one line: every point of rate rise shaves d = 25 off investment. The chain from ΔG to ΔI runs through two markets and one joint solve — there is no shortcut.' },
    { kind: 'heading', text: 'Accommodation — the Promise Kept' },
    { kind: 'para', text: 'The promise dies because real balances are fixed while income tries to grow. So fix them: let the central bank raise $M/P$ by exactly enough to hold $r$ at 8. Lesson 4.3’s policy-mix arithmetic runs in reverse: at $Y = 3200$ and $r = 8$, money demand is $0.5 \\times 3200 - 50 \\times 8 = 1600 - 400 = 1200$, so the required real balance is $M/P = 1200$ — a $\\Delta M/P = +200$ accommodation. Both schedules now slide 400 right: IS to $4000 - 100r$, LM to $2400 + 100r$. The joint solve: $4000 - 100r = 2400 + 100r$ gives $1600 = 200r$, so $r = 8$ — the rate never left home — and $Y = 3200$.' },
    { kind: 'para', text: 'The delivery is the whole promise: $\\Delta Y = 400$, the cross-model multiplier performing live. And the crowding is zero: investment at $r = 8$ is still $I = 350$, $\\Delta I = 0$; consumption rises to $C = 200 + 0.75(3200 - 200) = 2450$, up 300 — the +100 injection and +300 consumption response summing to the full +400. Accommodation does not repeal crowding out; it removes the mechanism, pinning the rate so there is no $\\Delta r$ to tax investment with. That is why the accommodated ratio is the promise ratio: $\\Delta Y/\\Delta G = 400/100 = 4$, against the crowded ratio of $200/100 = 2$ on the same injection.' },
    { kind: 'figure', caption: 'Figure 3 · The two limits: in the liquidity trap (h → ∞) LM lies flat and fiscal rides it at full strength; in the classical region (h → 0) LM stands vertical at Y = 2·M/P and fiscal moves nothing.', svg: macro4DFig3() },
    { kind: 'callout', tone: 'exam', title: 'The extreme-case receipts — quote them both', text: 'Two limit regimes bookend the lesson and examiners love both. Liquidity trap (h → ∞, LM horizontal): the rate is stuck at its floor, Δr = 0, so the fee mult·d·Δr is ZERO — fiscal delivers the full 400, and monetary policy delivers 0 (sliding a flat LM along itself moves nothing). Classical region (h → 0, LM vertical at Y = 2·M/P = 2000): income is pinned by real balances, so fiscal delivers 0 — the whole promise leaks into the rate, which rises until investment falls by the full ΔG — while monetary expansion moves Y one-for-two with M/P (ΔM/P = +200 → Y = 2400, ΔY = +400). Quote the pair, not one: “fiscal strong when money demand is rate-saturated, money strong when it is not.”' },
    { kind: 'heading', text: 'The Ledger, the Ratios and the Limits' },
    { kind: 'table', caption: 'The crowding-out census of world V — every cell re-solvable from primitives', head: ['Regime', 'LM after', 'Endpoint (r, Y)', 'ΔY on ΔG = +100', 'ΔI', 'Ratio ΔY/ΔG'], rows: [
      ['Base joint market', 'Y = 2000 + 100r', '(10, 3000)', '200', '−50', '2'],
      ['Accommodated (ΔM/P = +200)', 'Y = 2400 + 100r', '(8, 3200)', '400', '0', '4'],
      ['Liquidity trap (h → ∞)', 'horizontal', 'r frozen', '400 (full)', '0', '4'],
      ['Classical (h → 0)', 'vertical at 2000', 'Y = 2000', '0', '−100', '0'],
      ['Balanced budget (ΔG = ΔT = +100)', 'Y = 2000 + 100r', '(8.5, 2850)', '50', '−12.5', '0.5'],
    ] },
    { kind: 'callout', tone: 'definition', title: 'The two ratios', text: 'The fiscal ratio ΔY/ΔG = 2 is the crowded multiplier — the honest output return on public spending in a fixed-money world. The accommodated ratio 4 is the promise multiplier — the return when the central bank pins the rate. The wedge between them, 2 per unit of ΔG, is the price of the money market. Neither number is “the” multiplier: which one applies is a question about what the central bank does, and the question is always worth asking before quoting either.' },
    { kind: 'para', text: 'The balanced-budget row deserves its own glance, because it is crowding in its most honest costume. $\\Delta G = \\Delta T = +100$: the injection adds 4 × 100 = 400 to the IS intercept, the tax takes back $0.75 \\times 100 = 75$ of it, so the intercept rises only 25 and IS reads $Y = 3700 - 100r$. The joint solve: $3700 - 100r = 2000 + 100r$ gives $r = 8.5$ and $Y = 2850$ — $\\Delta Y = 50$, the balanced-budget multiplier 0.5. The rate rose half a point, investment fell $25 \\times 0.5 = 12.5$, and the wedge $4 \\times 12.5 = 50$ swallowed the entire remaining promise. A balanced-budget expansion still expands — but here it expands by exactly the fee it pays.' },
    { kind: 'para', text: 'Examiners price this lesson from every direction, and it pays to recognize the costumes. The direct form asks for the triplet on given calibrations — you have that muscle memory now. The disguised form hides the calibration inside a story (“an economy where money demand is highly responsive to the rate”) and expects you to READ the slopes first: rate-responsive money demand means a flat LM, a small Δr, a thin wedge, a fiscal-friendly world. The comparative form hands you two countries and asks which finance minister gets the bigger bang — the answer is always the one whose partner central bank accommodates, or whose money demand is rate-saturated. And the trap-door form quotes a delivery (say ΔY = 250 on a promise of 400) and asks for the fee or the displacement it implies — the honesty formula run in reverse, exactly as exercise L6b does. Every costume reduces to the same three moves: read the slopes, price the shock, audit the receipts.' },
    { kind: 'heading', text: 'Beyond the Closed Economy — Where the Wedge Goes Next' },
    { kind: 'para', text: 'The ledger you priced is the closed-economy edition, and its edges show the doorways. Open the economy to trade and the injection leaks abroad: part of every induced round of spending buys imports, the IS curve flattens, and the multiplier itself — not just the fee — shrinks. Crowding out survives the trip, but it changes costume: a fiscal expansion that raises income also raises imports, and under flexible exchange rates the currency story (higher income, then higher rates, capital inflow, appreciation, export loss) becomes a second crowding channel that operates on net exports instead of investment. Under fixed rates the exchange-rate channel is bolted shut and the reserve story takes over. Which channel dominates is the open-economy chapters’ business — what you carry from this lesson is the method: name the market that rations, find the price it moves, and multiply the displaced quantity.' },
    { kind: 'para', text: 'The supply side bolts a harder cap still. Everything in this chapter assumes production happily meets demand at a fixed price level — the AS curve flat. Once prices respond, the delivery shrinks again: a fiscal expansion that pushes income toward capacity raises prices, prices shrink real balances, the LM curve tightens from the south, and crowding out arrives early through inflation instead of arriving on time through the rate. The classical vertical LM you met as a limit regime is, in the long-run reading, not a curiosity but the destination: at full capacity, real balances pin income, and the fiscal lever truly moves nothing but the rate and the price level. The chapters ahead walk that transition from the short run you just priced to the long run the classicals lived in — and the triplet (400, 200, 400) is the short-run benchmark they will all be measured against.' },
    { kind: 'para', text: 'A final word on writing the answer, because pricing the wedge and COMMUNICATING the price are different skills. A full-credit script does four things in order: states the calibration (the schedules and the base point, so the examiner sees the world you are solving); names the mechanism before the number (the money market rations the fixed balances through the rate; the rate taxes investment at d per point); delivers the arithmetic in audit order (the solve, the endpoint, the displacement, the factored wedge, the identities); and closes with the honesty formula as a check, not a decoration. What loses marks is never the missing wedge — it is the wedge asserted without the mechanism, or the promise quoted while the question said IS-LM. Write as if the reader will re-derive every line, and the receipts ledger is your insurance: identities that close leave no room for the marker’s pen.' },
    { kind: 'example', title: 'Worked example — pricing the triplet from scratch', steps: [
      'State the promise: ΔG = +100 with multiplier 4 gives ΔY = 400 at a frozen rate.',
      'Re-run the joint solve on the shifted system: 4000 − 100r = 2000 + 100r gives 1600 = 200r, so r = 10.',
      'Land income: Y = 4000 − 100 × 10 = 3000, so the actual delivery is ΔY = 200.',
      'Price the rate move in investment: ΔI = −d·Δr = −25 × 2 = −50 (350 → 300).',
      'Factor the wedge: mult × |ΔI| = 4 × 50 = 200, and check 400 − 200 = 200.',
      'Close the receipts: C = 2300 (+150), I = 300 (−50), G = 400 (+100); the identity 2300 + 300 + 400 = 3000 holds.',
    ], answer: 'The triplet (promise, actual, accommodated) = (400, 200, 400); the wedge is 200 = 4 × 50.', figures: [{ caption: 'The honesty-formula bridge: the promise 400, minus the wedge 200 built from mult·d·Δr, delivers the actual 200.', svg: macro4DSF3() }] },
    { kind: 'figure', caption: 'Figure 4 · The same ΔG = 100 under two monetary postures: the crowded ratio 2 against the accommodated ratio 4, the wedge 200 marked between them.', svg: macro4DFig4() },
    { kind: 'callout', tone: 'exam', title: 'The exam corner', text: 'Four numbers are pure muscle memory: the triplet (400, 200, 400), the displacement 50, the wedge identity 200 = 4 × 50, and the ratio pair (2, 4). Know the honesty formula in both directions — forward to predict the delivery from promise and fee, backward to infer d or Δr from an observed delivery. And carry the limit receipts: trap (fiscal 400, money 0) and classical (fiscal 0, money +400). Every answer must survive the two identities — C + I + G = Y and 0.5Y − 50r = M/P — on the new numbers; if either fails, re-run the solve.' },
    { kind: 'callout', tone: 'historical', title: 'A century of arguing about this wedge', text: 'The ledger you just priced was once the bloodiest battlefield in macroeconomics. Keynes wrote the General Theory (1936) assuming the trap limit — money demand so rate-saturated that fiscal expansion faced no fee, which is why his policy conclusion was fiscal. Pigou and the classicals answered with the vertical-LM world: money-neutral, fiscal futile. The 1970s monetarist-fiscalist debate replayed the same argument with estimated slopes — Friedman’s verdict turned on a steep LM, the Keynesians’ on a flat one. Barro’s Ricardian equivalence (1974) added a third, more radical leakage: if households internalize the future taxes behind today’s borrowing, they save the injection and the multiplier itself — not just the wedge — collapses toward zero. Modern intermediate textbooks teach the wedge you priced here as the SURVIVING, precisely-measurable leakage, with the trap and the classical region as its two limiting costumes and Ricardian behavior as the frontier beyond.' },
    { kind: 'para', text: 'One closing honesty note about the model itself. The crowding mechanism here runs entirely through the rate and private investment; it says nothing about other leakages the real world adds — import leakages (an open-economy IS is flatter and the crowding smaller), supply constraints (a vertical AS caps the delivery long before the money market objects), or expectations (announced future tightening can crowd now). IS-LM prices ONE leakage precisely. That precision is its teaching value; the census of leakages it does not price is the doorway to the chapters ahead — and the reason every number in this lesson is a model answer, not a forecast.' },
    { kind: 'para', text: 'And one design note, because the ratios are also a manual. A finance ministry that wants the promise and a central bank that fears inflation are not enemies in this model — they are the two dials of the same ledger. Coordination (the accommodated row) buys the full multiplier at the price of the money stock; independence (the base row) buys price discipline at the price of half the promise. Which posture a country chooses is a question this model cannot answer — but it can say EXACTLY what each choice costs, in income, in investment displaced, and in the rate paid. That accounting — not any single number — is the chapter’s lasting export to every policy debate you will read about next.' },
    { kind: 'para', text: 'The vocabulary of this lesson travels well beyond it, which is why the terms block above is worth a slow read. “The promise” will reappear whenever any model claims a full multiplier — in the open-economy chapters with import leakages, in the growth chapters with crowding-in when public capital raises private returns (the wedge NEGATIVE, the delivery exceeding the promise, the same ledger read from the other side). The honesty habit — promise, mechanism, fee, receipt — is the transferable part. Models will keep promising; the discipline of pricing the promise before banking it is what turns a student of diagrams into a reader of policy.' },
    { kind: 'quiz', title: 'Checkpoint — the machinery answers back', items: [
      {
        q: 'Government spending rises 100 (G: 300 → 400) in world V, where the multiplier is 4. The PROMISE attached to this injection is',
        options: ['ΔY = 100', 'ΔY = 200', 'ΔY = 300', 'ΔY = 400', 'ΔY = 800'],
        answer: 0,
        explain: 'The promise is the goods-market arithmetic alone: mult × ΔG = 4 × 100 = 400 — the delivery IF the rate stayed at 8. 200 is the actual joint-market delivery, 300 has no schedule in this world, 800 doubles the multiplier, and 100 forgets the multiplier exists.',
      },
      {
        q: 'The shifted IS (Y = 4000 − 100r) meets the unmoved LM (Y = 2000 + 100r). The ACTUAL delivery of the injection is',
        options: ['ΔY = 400, r unchanged', 'ΔY = 300, r rises 8 → 9.5', 'ΔY = 200, r rises 8 → 10', 'ΔY = 0, r rises 8 → 12', 'ΔY = 400, r rises 8 → 10'],
        answer: 2,
        explain: 'The joint solve gives 1600 = 200r, so r = 10 and Y = 4000 − 1000 = 3000: delivery 3000 − 2800 = 200. ΔY = 400 with any rate rise is incoherent (the promise requires Δr = 0); 300 invents a slope sum of 133; ΔY = 0 with r = 12 is the classical-limit costume for a non-classical world; and option five re-quotes the promise while granting the rate moved.',
      },
      {
        q: 'Across the fiscal shift the rate rises from 8 to 10. The investment displacement ΔI equals',
        options: ['0', '25', '100', '200', '50'],
        answer: 4,
        explain: 'I = 550 − 25r, so ΔI = −d·Δr = −25 × 2 = −50: from 350 to 300. Zero is the accommodated case (Δr = 0), 25 prices a one-point rise, 100 would need d = 50, and 200 confuses the income wedge with the investment displacement that generates it.',
      },
      {
        q: 'The central bank accommodates the fiscal expansion so the rate never leaves 8. The endpoint and the delivery are',
        options: ['(10, 3000), ΔY = 200', '(8, 2800), ΔY = 0', '(8.5, 2850), ΔY = 50', '(8, 3200), ΔY = 400', '(6, 3000), ΔY = 200'],
        answer: 3,
        explain: 'Accommodation pins r = 8 by raising M/P to 1200 (money demand at (3200, 8) is 0.5 × 3200 − 400 = 1200); both schedules slide 400 and land at (8, 3200) with ΔY = 400, the full promise, ΔI = 0. (10, 3000) is the crowded endpoint, (8.5, 2850) the balanced budget, (6, 3000) the pure monetary endpoint.',
      },
      {
        q: 'In the classical limit (h → 0, LM vertical at Y = 2·M/P = 2000), the receipts of the two levers on ΔG = +100 and ΔM/P = +200 are respectively',
        options: ['fiscal 400, monetary 0', 'fiscal 0, monetary +400', 'fiscal 200, monetary 200', 'fiscal 400, monetary 400', 'fiscal 0, monetary 0'],
        answer: 1,
        explain: 'With LM vertical, income is pinned by real balances: fiscal shifts slide IS along the wall — the entire promise leaks into the rate and investment (ΔY = 0, ΔI = −ΔG·mult = −100 in income terms via the rate) — while monetary expansion moves the wall itself: M/P = 1200 pins Y = 2400, ΔY = +400. Fiscal 400 / monetary 0 is the trap receipt, the mirror image.',
      },
    ] },
    { kind: 'exercises', title: 'Exercises — price every promise before you trust it', sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'World V sits at (8, 2800) with I = 550 − 25r. The fiscal expansion pushes r to 10. Compute investment before and after, and state ΔI.',
            solution: [
              'Split: read the schedule at both rates — I(8) = 550 − 25 × 8 = 550 − 200 = 350; I(10) = 550 − 250 = 300.',
              'Take: the change — ΔI = 300 − 350 = −50.',
              'Check: it matches the mechanism d·Δr = 25 × 2 = 50 displaced.',
              'Hence investment falls from 350 to 300: ΔI = −50.',
            ],
            answer: 'I: 350 → 300; ΔI = −50',
          },
          {
            q: 'ΔG = +100 with multiplier 4 in world V. State the promise and name the assumption it carries.',
            solution: [
              'Split: the promise is the cross-model arithmetic — mult × ΔG = 4 × 100 = 400.',
              'Take: the assumption — the interest rate stays at 8 while income expands 400.',
              'Now: say why it matters — holding r fixed while Y rises violates the money identity 0.5Y − 50r = M/P = 1000: at (3200, 8) money demand is 1600 − 400 = 1200, above the fixed 1000.',
              'Hence the promise is 400, and it assumes a frozen rate that the fixed money supply cannot honor.',
            ],
            answer: 'promise ΔY = 400 (assumes r stays at 8)',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Re-run the joint solve on the shifted system (IS: Y = 4000 − 100r; LM: Y = 2000 + 100r) and state the actual endpoint and ΔY.',
            solution: [
              'Split: equate — 4000 − 100r = 2000 + 100r gives 1600 = 200r.',
              'Take: r = 10.',
              'Now: land income — Y = 4000 − 1000 = 3000, and the LM agrees: 2000 + 1000 = 3000.',
              'Check: ΔY = 3000 − 2800 = 200.',
              'Hence the actual endpoint is (10, 3000) with ΔY = 200.',
            ],
            answer: '(10, 3000); ΔY = 200',
          },
          {
            q: 'Compute the wedge between promise and actual delivery, and verify the money identity at the new endpoint.',
            solution: [
              'Split: promise 400, actual 200 — the wedge is 400 − 200 = 200.',
              'Take: verify the money side — at (10, 3000), money demand is 0.5 × 3000 − 50 × 10 = 1500 − 500 = 1000 = M/P.',
              'Now: the identity closing confirms the endpoint is a genuine equilibrium, not an arithmetic slip.',
              'Hence the wedge is 200 and the money identity holds at (10, 3000).',
            ],
            answer: 'wedge = 200; 0.5 × 3000 − 500 = 1000 = M/P',
          },
          {
            q: 'Factor the wedge as mult × |ΔI| using the pinned displacement, and show it equals the promise-minus-actual gap.',
            solution: [
              'Split: the displacement is ΔI = 50 (from L1a); the multiplier is 4.',
              'Take: mult × |ΔI| = 4 × 50 = 200.',
              'Now: compare with the gap — 400 − 200 = 200. They match exactly.',
              'Check: the factorization is the honesty formula’s second half — every unit of displaced investment removes mult units of income.',
              'Hence the wedge is 200 = 4 × 50, factored and verified.',
            ],
            answer: 'wedge = mult × |ΔI| = 4 × 50 = 200 = 400 − 200',
            figures: [{ caption: 'The displacement ladder: the investment schedule read at r = 8 and r = 10, the −50 wedge bracketed.', svg: macro4DSF1() }],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'At the accommodated endpoint (8, 3200), compute investment and state ΔI against the base 350. Why is it zero?',
            solution: [
              'Split: investment reads off the schedule — I(8) = 550 − 200 = 350.',
              'Take: ΔI = 350 − 350 = 0.',
              'Now: why — accommodation pinned r at 8, and with Δr = 0 the displacement d·Δr = 25 × 0 = 0. The crowding mechanism needs a rate move; none occurred.',
              'Hence ΔI = 0 at (8, 3200): the promise kept because its fee was never charged.',
            ],
            answer: 'I = 350; ΔI = 0 (Δr = 0 removes the mechanism)',
          },
          {
            q: 'Compute the crowded fiscal ratio ΔY/ΔG for world V’s injection, and the accommodated ratio. State both.',
            solution: [
              'Split: crowded — ΔY = 200 on ΔG = 100 gives 200/100 = 2.',
              'Take: accommodated — ΔY = 400 on the same injection gives 400/100 = 4.',
              'Now: the pair brackets the promise — the truth lives at 2 unless the central bank pins the rate, in which case it lives at 4.',
              'Hence the fiscal ratio is 2 and the accommodated ratio is 4.',
            ],
            answer: 'crowded ratio 2; accommodated ratio 4',
          },
          {
            q: 'Show that the wedge identity gap = mult × |ΔI| is the honesty formula in disguise: rewrite mult·d·Δr and compare.',
            solution: [
              'Split: the honesty formula’s fee term is mult·d·Δr.',
              'Take: substitute the displacement d·Δr = |ΔI| — the fee reads mult·|ΔI|.',
              'Now: with mult = 4 and |ΔI| = 50 the fee is 200, which is exactly the gap 400 − 200.',
              'Hence gap = mult × |ΔI| = mult·d·Δr: one formula, two costumes.',
            ],
            answer: 'mult·d·Δr = mult·|ΔI| = 4 × 50 = 200 = gap',
          },
        ],
      },
      {
        level: 'L4',
        questions: [
          {
            q: 'Liquidity trap: h → ∞ makes LM horizontal. What does ΔG = +100 deliver, and what does ΔM/P = +200 deliver? Justify both from the honesty formula.',
            solution: [
              'Split: a horizontal LM holds r at its floor — Δr = 0 whatever income does.',
              'Take: the fee term mult·d·Δr = 4 × 25 × 0 = 0, so the delivery equals the promise: ΔY = 400.',
              'Now: monetary policy slides a flat LM along itself — the crossing never moves: ΔY = 0.',
              'Hence the trap receipts: fiscal 400 (full), monetary 0.',
            ],
            answer: 'fiscal ΔY = 400; monetary ΔY = 0',
          },
          {
            q: 'Classical region: h → 0 makes LM vertical at Y = 2·M/P = 2000. What do the same two levers deliver?',
            solution: [
              'Split: with LM vertical, income is pinned by real balances — fiscal cannot move Y.',
              'Take: the fiscal delivery is ΔY = 0: the whole promise leaks into r (rising until investment falls by the full multiplied injection).',
              'Now: monetary policy moves the wall — M/P = 1200 pins Y = 2 × 1200 = 2400, so ΔM/P = +200 delivers ΔY = +400.',
              'Hence the classical receipts: fiscal 0, monetary +400 — the mirror image of the trap.',
            ],
            answer: 'fiscal ΔY = 0; monetary ΔY = +400 (Y: 2000 → 2400)',
          },
          {
            q: 'Confirm the displacement arithmetic from primitives: rate 8 → 10, I = 550 − 25r. Then state the fee mult·d·Δr.',
            solution: [
              'Split: I(8) = 550 − 25 × 8 = 350; I(10) = 550 − 25 × 10 = 300.',
              'Take: ΔI = −50, and d·Δr = 25 × 2 = 50 confirms it.',
              'Now: the fee is the multiplier on the displacement — 4 × 50 = 200.',
              'Hence the fee mult·d·Δr = 200, the exact size of the wedge.',
            ],
            answer: 'ΔI = −50 via d·Δr = 25 × 2; fee = 4 × 50 = 200',
          },
        ],
      },
      {
        level: 'L5',
        questions: [
          {
            q: 'At the accommodated endpoint (8, 3200), state Δr and explain in one chain why the multiplier promise survives intact.',
            solution: [
              'Split: the solve on the doubly-shifted system gave r = 8 — the base rate. Δr = 0.',
              'Take: with Δr = 0, the fee mult·d·Δr = 0 and the delivery equals the promise.',
              'Now: the chain — the extra real balances (ΔM/P = +200) supply exactly the transactions money the extra income needs at the old rate, so no rationing, no rate rise, no displacement.',
              'Hence Δr = 0 and the promise ΔY = 400 survives because its fee was never triggered.',
            ],
            answer: 'Δr = 0; the fee is zero, so delivery = promise = 400',
          },
          {
            q: 'Balanced-budget expansion: ΔG = ΔT = +100. Derive the endpoint (8.5, 2850), state ΔY, and price the wedge.',
            solution: [
              'Split: rebuild autonomous spending — A = 200 − 0.75 × 300 + 550 + 400 = 925: the injection added 100, the tax took back 75.',
              'Take: intercept 4 × 925 = 3700, so IS reads Y = 3700 − 100r.',
              'Now: equate with LM — 3700 − 100r = 2000 + 100r gives 1700 = 200r, so r = 8.5; income Y = 3700 − 850 = 2850.',
              'Check: ΔY = 50, ratio 0.5; the displacement is d·Δr = 25 × 0.5 = 12.5, and the fee 4 × 12.5 = 50 — the wedge is the whole delivery.',
              'Hence the balanced-budget endpoint is (8.5, 2850) with ΔY = 50, ratio 0.5.',
            ],
            answer: '(8.5, 2850); ΔY = 50, ratio 0.5',
            figures: [{ caption: 'The balanced-budget receipt: IS slides 100 (A + 25 × 4), the endpoint (8.5, 2850), ΔY = 50.', svg: macro4DSF2() }],
          },
        ],
      },
      {
        level: 'L6',
        questions: [
          {
            q: 'Assemble the triplet receipt (promise, actual, accommodated) for world V’s ΔG = +100 and verify every cell against the identities.',
            solution: [
              'Split: promise — 4 × 100 = 400 at a frozen rate.',
              'Take: actual — the joint solve on IS(4000 − 100r) vs LM(2000 + 100r) gives (10, 3000), ΔY = 200; identity 2300 + 300 + 400 = 3000 holds.',
              'Now: accommodated — the joint solve on IS(4000 − 100r) vs LM(2400 + 100r) gives (8, 3200), ΔY = 400; identity 2450 + 350 + 400 = 3200 holds.',
              'Check: the wedge 200 = 4 × 50 factors through the displacement; the money identity closes at both endpoints (1000 at r = 10, 1200 at r = 8 with M/P = 1200).',
              'Hence the triplet is (400, 200, 400), every cell identity-checked.',
            ],
            answer: '(400, 200, 400) — all cells identity-checked',
          },
          {
            q: 'State the honesty formula, apply it to predict the delivery from promise 400 and fee mult·d·Δr, then use it in reverse to infer d from an observed delivery of 200 with Δr = 2 and mult = 4.',
            solution: [
              'Split: forward — ΔY_actual = promise − mult·d·Δr = 400 − 4 × 25 × 2 = 400 − 200 = 200.',
              'Take: reverse — given ΔY_actual = 200, promise 400, mult 4, Δr 2: the fee is 200 = 4·d·2, so d = 200/8 = 25.',
              'Now: the inferred d = 25 matches the calibration — the formula runs both ways, predicting deliveries and recovering parameters.',
              'Hence the honesty formula prices the delivery forward at 200 and recovers d = 25 backward.',
            ],
            answer: 'forward ΔY = 200; reverse d = 25',
            figures: [{ caption: 'The honesty bridge re-read: the wedge bar carries the fee mult·d·Δr = 200, leaving the actual 200.', svg: macro4DSF3() }],
          },
        ],
      },
    ] },
  ],
}


export const chapter4: Chapter = {
  number: 4,
  slug: 'is-lm-model',
  title: 'The IS-LM Machinery',
  summary:
    'The IS curve derived from the investment register; the LM curve from the money-market arithmetic; the joint equilibrium solved with the comparative statics — fiscal and monetary shifts read; crowding-out priced; and the model\u2019s limitations told honestly.',
  status: 'complete',
  lessons: [lessonMacro4A, lessonMacro4B, lessonMacro4C, lessonMacro4D],
}
