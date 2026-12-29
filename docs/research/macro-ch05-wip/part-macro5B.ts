import type { Lesson } from '../../../src/data/library/types'

/**
 * part-macro5B.ts — part file for MACROECONOMICS lesson 5.2
 * "The AS Register" (RUN 59 wave 1, seat B of the four-seat chapter swarm).
 *
 * The lesson: the supply side of AD-AS — the second blade of the scissors.
 * Three supply stories live in ONE economy (world W, chained from ch.4's
 * world V by nominal money M = 1000): the Keynesian horizontal floor at
 * P = 1 (slack economy, output expands at a fixed price), the classical
 * vertical at Y_FE = 3050 (full employment, no long-run output gift), and
 * the modern expectations-graded SRAS P = 1 + (Y − 2800)/1600 with slope
 * dP/dY = 1/1600 = 0.000625 (sticky input prices and wage contracts build
 * the wedge). SRAS table Y = 2000/2400/2800/3200/3600 → P = 0.5/0.75/1.0/
 * 1.25/1.5. The short-run equilibrium: AD × SRAS at (2800, 1) — the SAME
 * point the Keynesian floor gives; the classical vertical crosses AD at
 * (3050, 0.8); the recessionary gap 3050 − 2800 = 250; the classical
 * closure slide (2800, 1) → (3050, 0.8) along AD with P falling 20%; the
 * expectations shift Pᵉ 1 → 1.25 lifting SRAS +0.25 at every Y; and the
 * two-regime honesty of one ΔM = +250: the Keynesian receipt (Y 2800 →
 * 3050 at the fixed floor, ΔP = 0, via the ladder M/P 1000 → 1250, r 8 →
 * 5.5, I 350 → 412.5, ΔY = 4 × 62.5 = 250) versus the classical receipt
 * (P_FE 0.8 → 1.0 via P_FE = M/(Y_FE − 1800) = M/1250, Y fixed) — the
 * classical neutrality theorem exact: M +25% → P_FE +25%, Y_FE unchanged.
 *
 * Pinned numbers (recomputed in v-macro5B.ts): AD Y = 1800 + 1000/P with
 * table 3400/3050/2800/2600/2300 at P = 0.625/0.8/1/1.25/2 and r = 18 − 10/P
 * giving 2/5.5/8/10/13; at (2800, 1): M/P = 1000, r = 8, I = 350, C = 2150;
 * SRAS five rows as above, slope 1/1600 = 0.000625, rung rhythm +400 Y →
 * +0.25 P; crossings (2800, 1) short-run (twice: SRAS and the floor) and
 * (3050, 0.8) long-run; gap 250; closure slide P 1 → 0.8 = −20%; expectations
 * lift +0.25 (SRAS₁: P = 1.25 + (Y − 2800)/1600); Keynesian receipt +250 at
 * ΔP = 0; classical receipt 0.8 → 1.0 (+25%) with the identity 1250/1000 =
 * 1.0/0.8 = 1.25; AD shift at fixed P: +312.5 at P = 0.8.
 * Palette = the COMMON_SPEC vivid warm table only (no blue/indigo, no
 * retired hexes); helpers prefixed macro5B so sibling seats cannot collide.
 * ELI5 law holds: tiny sentences, home-first analogies, name-and-gloss at
 * first use, "In five-year-old words:" inside every definition callout.
 */

/* ------------------------------------------------------------------ */
/* vivid palette (COMMON_SPEC warm-hue table — no blue/indigo)         */
/* ------------------------------------------------------------------ */
const macro5B = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff',
} as const
const macro5BFONT = 'system-ui, sans-serif'

/* ------------------------------------------------------------------ */
/* macro5B SVG helpers (plain text only inside <text> — no $, no TeX;  */
/* negatives use the Unicode minus U+2212; strokes >= 1.2, fonts       */
/* >= 10.5)                                                            */
/* ------------------------------------------------------------------ */
const macro5BRound = (v: number): number => Math.round(v * 10) / 10

const macro5BSvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${macro5BRound(w)} ${macro5BRound(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${macro5BFONT}">${body}</svg>`

const macro5BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color: string = macro5B.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${macro5BRound(x)}" y="${macro5BRound(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro5BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = macro5B.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${macro5BRound(x1)}" y1="${macro5BRound(y1)}" x2="${macro5BRound(x2)}" y2="${macro5BRound(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro5BPoly = (points: string, color: string, w = 2.6, dash = ''): string =>
  `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro5BDot = (x: number, y: number, color: string = macro5B.ink, r = 3.4): string =>
  `<circle cx="${macro5BRound(x)}" cy="${macro5BRound(y)}" r="${r}" fill="${color}"/>`

const macro5BRect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${macro5BRound(x)}" y="${macro5BRound(y)}" width="${macro5BRound(w)}" height="${macro5BRound(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

const macro5BArrow = (x1: number, y1: number, x2: number, y2: number, color: string = macro5B.conn, w = 2.2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hl = 8
  const hx = x2 - hl * Math.cos(ang)
  const hy = y2 - hl * Math.sin(ang)
  const px = 3.6 * Math.sin(ang)
  const py = -3.6 * Math.cos(ang)
  const head = `${macro5BRound(x2)},${macro5BRound(y2)} ${macro5BRound(hx + px)},${macro5BRound(hy + py)} ${macro5BRound(hx - px)},${macro5BRound(hy - py)}`
  return `<line x1="${macro5BRound(x1)}" y1="${macro5BRound(y1)}" x2="${macro5BRound(hx)}" y2="${macro5BRound(hy)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${head}" fill="${color}"/>`
}

const macro5BPill = (x: number, y: number, label: string, color: string = macro5B.teal, size = 11, fill: string = macro5B.white): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return `<rect x="${macro5BRound(x)}" y="${macro5BRound(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${color}" stroke-width="1.6"/>` +
    `<text x="${macro5BRound(x + w / 2)}" y="${macro5BRound(y + h / 2 + size * 0.36)}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600">${label}</text>`
}

const macro5BBadge = (cx: number, cy: number, digit: string, color: string = macro5B.mid): string =>
  `<circle cx="${macro5BRound(cx)}" cy="${macro5BRound(cy)}" r="9" fill="#fef3c7" stroke="${color}" stroke-width="2"/>` +
  `<text x="${macro5BRound(cx)}" y="${macro5BRound(cy + 3.9)}" font-size="11" fill="#166534" text-anchor="middle" font-weight="700">${digit}</text>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the three-regime AS overlay on the AD hyperbola                */
const macro5BFig1 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + (Y - 1500) * 0.21   // Y 1500..4000 → 70..595
  const Yv = (P: number): number => 345 - 150 * P           // P 0..2 → 345..45
  p.push(macro5BRect(8, 8, 664, 414, macro5B.white, macro5B.structure, 1.4, 10))
  p.push(macro5BTxt(340, 30, 'three supply regimes over the AD curve — the second blade of the scissors', 13, macro5B.ink, 'middle', '700'))
  for (const P of [0.5, 1.0, 1.5]) {
    p.push(macro5BLine(70, Yv(P), 630, Yv(P), macro5B.grid, 1.3, '2 5'))
    p.push(macro5BTxt(60, Yv(P) + 4, String(P), 10.5, macro5B.tealInk, 'end'))
  }
  p.push(macro5BTxt(60, Yv(0) + 4, '0', 10.5, macro5B.tealInk, 'end'))
  for (const Y of [2000, 2400, 2800, 3200, 3600]) {
    p.push(macro5BLine(X(Y), 45, X(Y), 345, macro5B.grid, 1.3, '2 5'))
    p.push(macro5BTxt(X(Y), 361, String(Y), 10.5, macro5B.tealInk))
  }
  p.push(macro5BLine(70, 45, 70, 345, macro5B.ink, 2))
  p.push(macro5BLine(70, 345, 630, 345, macro5B.ink, 2))
  p.push(macro5BTxt(88, 58, 'price level P', 11.5, macro5B.ink, 'start', '700'))
  p.push(macro5BTxt(628, 380, 'income Y', 11.5, macro5B.ink, 'end', '700'))
  // the AD hyperbola Y = 1800 + 1000/P, P in [0.5, 2]
  const adPts = [0.5, 0.55, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1, 1.25, 1.4, 1.6, 1.8, 2.0]
    .map((P) => `${macro5BRound(X(1800 + 1000 / P))},${macro5BRound(Yv(P))}`).join(' ')
  p.push(macro5BPoly(adPts, macro5B.accent, 2.8))
  p.push(macro5BTxt(100, 100, 'AD: Y = 1800 + 1000/P', 11, macro5B.accent, 'start', '700'))
  // the Keynesian floor
  p.push(macro5BLine(70, Yv(1), 511, Yv(1), macro5B.teal, 2.6))
  p.push(macro5BTxt(150, 188, 'Keynesian floor P = 1', 11, macro5B.tealInk, 'start', '700'))
  // the classical vertical
  p.push(macro5BLine(X(3050), 45, X(3050), 345, macro5B.warn, 2.8))
  p.push(macro5BTxt(404, 60, 'Classical vertical Y = 3050', 11, macro5B.warn, 'start', '700'))
  // the expectations-graded SRAS
  p.push(macro5BLine(X(2000), Yv(0.5), X(3600), Yv(1.5), macro5B.structure, 2.8))
  p.push(macro5BTxt(560, 100, 'SRAS: P = 1 + (Y − 2800)/1600', 11, macro5B.structure, 'end', '700'))
  // the two pinned crossings
  p.push(macro5BDot(X(2800), Yv(1), macro5B.ink, 4.6))
  p.push(macro5BDot(X(3050), Yv(0.8), macro5B.ink, 4.6))
  p.push(macro5BPill(375, 172, 'E_SR (2800, 1)', macro5B.ink, 11, macro5B.tintA))
  p.push(macro5BPill(505, 280, 'E_LR (3050, 0.8)', macro5B.accent, 11, macro5B.tintB))
  p.push(macro5BLine(503, 281, 404, 232, macro5B.accent, 1.2))
  p.push(macro5BPill(110, 396, 'three supply stories, one economy — floor, wedge, vertical', macro5B.mid, 10.5, macro5B.tintA))
  return macro5BSvg(680, 430, 'Three supply regimes over the aggregate demand hyperbola: the Keynesian horizontal floor at price level 1, the upward expectations-graded short-run supply line through the point 2800 comma 1, and the classical vertical at full-employment income 3050 crossing demand at 3050 comma 0.8', p.join(''))
}

/* F2 — the SRAS table points + the slope 1/1600 anatomy               */
const macro5BFig2 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + (Y - 1500) * 0.21
  const Yv = (P: number): number => 345 - 150 * P
  p.push(macro5BRect(8, 8, 664, 414, macro5B.white, macro5B.structure, 1.4, 10))
  p.push(macro5BTxt(340, 30, 'the expectations-graded SRAS — five pinned rows and the 1/1600 wedge', 13, macro5B.ink, 'middle', '700'))
  for (const P of [0.5, 0.75, 1.0, 1.25, 1.5]) {
    p.push(macro5BLine(70, Yv(P), 630, Yv(P), macro5B.grid, 1.3, '2 5'))
    p.push(macro5BTxt(60, Yv(P) + 4, String(P), 10.5, macro5B.tealInk, 'end'))
  }
  for (const Y of [2000, 2400, 2800, 3200, 3600]) {
    p.push(macro5BLine(X(Y), 45, X(Y), 345, macro5B.grid, 1.3, '2 5'))
    p.push(macro5BTxt(X(Y), 361, String(Y), 10.5, macro5B.tealInk))
  }
  p.push(macro5BLine(70, 45, 70, 345, macro5B.ink, 2))
  p.push(macro5BLine(70, 345, 630, 345, macro5B.ink, 2))
  p.push(macro5BTxt(88, 58, 'price level P', 11.5, macro5B.ink, 'start', '700'))
  p.push(macro5BTxt(628, 380, 'income Y', 11.5, macro5B.ink, 'end', '700'))
  // the SRAS line through the five rows
  p.push(macro5BLine(X(2000), Yv(0.5), X(3600), Yv(1.5), macro5B.structure, 2.8))
  const rows: Array<[number, number]> = [[2000, 0.5], [2400, 0.75], [2800, 1.0], [3200, 1.25], [3600, 1.5]]
  for (const [Y, P] of rows) {
    p.push(macro5BDot(X(Y), Yv(P), macro5B.structure, 4.4))
    p.push(macro5BTxt(X(Y) - 10, Yv(P) + 4, String(P), 10.5, macro5B.tealInk, 'end', '700'))
  }
  // slope triangle: run 400 at fixed P, then rise 0.25
  p.push(macro5BLine(X(2400), Yv(0.75), X(2800), Yv(0.75), macro5B.conn, 2.2, '5 4'))
  p.push(macro5BLine(X(2800), Yv(0.75), X(2800), Yv(1.0), macro5B.conn, 2.2, '5 4'))
  p.push(macro5BTxt((X(2400) + X(2800)) / 2, Yv(0.75) + 15, 'run +400 Y', 10.5, macro5B.conn, 'middle', '700'))
  p.push(macro5BTxt(X(2800) + 34, (Yv(0.75) + Yv(1.0)) / 2 + 4, 'rise +0.25 P', 10.5, macro5B.conn, 'start', '700'))
  p.push(macro5BTxt(455, 246, 'slope = 0.25 / 400', 11, macro5B.ink, 'start', '700'))
  p.push(macro5BTxt(455, 262, '= 1/1600 = 0.000625', 11, macro5B.ink, 'start', '700'))
  p.push(macro5BTxt(628, 148, 'Pᵉ = 1 at the anchor', 11, macro5B.structure, 'end', '700'))
  p.push(macro5BTxt(560, 105, 'top row: Y = 3600 → P = 1.5', 10.5, macro5B.ink, 'middle', '600'))
  p.push(macro5BBadge(X(2800) + 17, Yv(1) + 17, '1', macro5B.structure))
  p.push(macro5BBadge((X(2400) + X(2800)) / 2 - 20, Yv(0.75) + 30, '2', macro5B.conn))
  p.push(macro5BPill(120, 396, 'each +400 of Y lifts P by +0.25 — the sticky-price wedge, priced', macro5B.mid, 10.5, macro5B.tintA))
  return macro5BSvg(680, 430, 'The expectations-graded short-run supply line rising through five pinned rows from price 0.5 at income 2000 to price 1.5 at income 3600, with a slope triangle showing a run of 400 income and a rise of 0.25 in price, slope 1 over 1600', p.join(''))
}

/* F3 — the two equilibria + the 250 gap bar                           */
const macro5BFig3 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + (Y - 1500) * 0.21
  const Yv = (P: number): number => 345 - 150 * P
  p.push(macro5BRect(8, 8, 664, 414, macro5B.white, macro5B.structure, 1.4, 10))
  p.push(macro5BTxt(340, 30, 'two equilibria, one gap — the short run sits 250 short of full employment', 13, macro5B.ink, 'middle', '700'))
  for (const P of [0.5, 0.8, 1.0]) {
    p.push(macro5BLine(70, Yv(P), 630, Yv(P), macro5B.grid, 1.3, '2 5'))
    p.push(macro5BTxt(60, Yv(P) + 4, String(P), 10.5, macro5B.tealInk, 'end'))
  }
  for (const Y of [2000, 2400, 2800, 3200, 3600]) {
    p.push(macro5BLine(X(Y), 45, X(Y), 345, macro5B.grid, 1.3, '2 5'))
    p.push(macro5BTxt(X(Y), 361, String(Y), 10.5, macro5B.tealInk))
  }
  p.push(macro5BLine(70, 45, 70, 345, macro5B.ink, 2))
  p.push(macro5BLine(70, 345, 630, 345, macro5B.ink, 2))
  p.push(macro5BTxt(88, 58, 'price level P', 11.5, macro5B.ink, 'start', '700'))
  p.push(macro5BTxt(628, 380, 'income Y', 11.5, macro5B.ink, 'end', '700'))
  // the three curves, floor de-emphasised
  const adPts = [0.5, 0.55, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1, 1.25, 1.4, 1.6, 1.8, 2.0]
    .map((P) => `${macro5BRound(X(1800 + 1000 / P))},${macro5BRound(Yv(P))}`).join(' ')
  p.push(macro5BPoly(adPts, macro5B.accent, 2.8))
  p.push(macro5BTxt(100, 100, 'AD', 11.5, macro5B.accent, 'start', '700'))
  p.push(macro5BLine(X(2000), Yv(0.5), X(3600), Yv(1.5), macro5B.structure, 2.8))
  p.push(macro5BTxt(560, 100, 'SRAS', 11.5, macro5B.structure, 'end', '700'))
  p.push(macro5BLine(X(3050), 45, X(3050), 345, macro5B.warn, 2.8))
  p.push(macro5BTxt(404, 60, 'Classical vertical Y = 3050', 11, macro5B.warn, 'start', '700'))
  p.push(macro5BLine(70, Yv(1), 511, Yv(1), macro5B.teal, 2.2, '7 5'))
  p.push(macro5BTxt(150, 188, 'Keynesian floor P = 1', 10.5, macro5B.tealInk, 'start', '600'))
  // the two equilibria
  p.push(macro5BDot(X(2800), Yv(1), macro5B.ink, 4.6))
  p.push(macro5BDot(X(3050), Yv(0.8), macro5B.ink, 4.6))
  p.push(macro5BTxt(240, 212, 'E_SR: (2800, 1)', 11, macro5B.ink, 'middle', '700'))
  p.push(macro5BPill(505, 280, 'E_LR: (3050, 0.8)', macro5B.accent, 11, macro5B.tintB))
  p.push(macro5BLine(503, 281, 404, 232, macro5B.accent, 1.2))
  // the gap bar with guides
  p.push(macro5BLine(X(2800), Yv(1) + 6, X(2800), 300, macro5B.ink, 1.2, '3 4'))
  p.push(macro5BArrow(X(2800), 300, X(3050), 300, macro5B.conn, 2.4))
  p.push(macro5BArrow(X(3050), 300, X(2800), 300, macro5B.conn, 2.4))
  p.push(macro5BTxt(360, 320, 'gap = 250', 11.5, macro5B.conn, 'middle', '700'))
  p.push(macro5BTxt(250, 340, 'the recessionary gap: 3050 − 2800 = 250', 11, macro5B.ink, 'middle', '600'))
  // bottom caption bar — widened rect so the label sits fully inside
  p.push(macro5BRect(84, 396, 512, 20, macro5B.tintA, macro5B.mid, 1.6, 10))
  p.push(macro5BTxt(340, 409.8, 'same economy, two honest equilibria — the gap between them is 250 of output', 10.5, macro5B.mid, 'middle', '600'))
  return macro5BSvg(680, 430, 'Short-run and long-run equilibria on the aggregate demand curve: the short run at 2800 comma 1 where the upward supply line crosses, the long run at 3050 comma 0.8 where the classical vertical crosses, and a double arrow marking the recessionary gap of 250 between the two income levels', p.join(''))
}

/* F4 — the neutrality panel: classical only-P vs Keynesian only-Y     */
const macro5BFig4 = (): string => {
  const p: string[] = []
  p.push(macro5BRect(8, 8, 664, 394, macro5B.white, macro5B.structure, 1.4, 10))
  p.push(macro5BTxt(340, 30, 'one ΔM = +250, two honest receipts — neutrality is the long-run read', 13, macro5B.ink, 'middle', '700'))
  // panel A — the classical receipt: only P moves
  const XA = (Y: number): number => 40 + (Y - 2600) * 0.116
  const YA = (P: number): number => 290 - 170 * (P - 0.5)
  p.push(macro5BRect(20, 40, 310, 288, macro5B.white, macro5B.sep, 1.6, 8))
  p.push(macro5BTxt(175, 62, 'the classical receipt — only P moves', 11.5, macro5B.ink, 'middle', '700'))
  p.push(macro5BLine(40, 137, 40, 300, macro5B.ink, 2))
  p.push(macro5BLine(40, 300, 320, 300, macro5B.ink, 2))
  p.push(macro5BTxt(44, 150, 'P', 11, macro5B.ink, 'start', '700'))
  p.push(macro5BTxt(316, 314, 'Y', 11, macro5B.ink, 'end', '700'))
  p.push(macro5BTxt(XA(3050), 314, '3050', 10.5, macro5B.tealInk))
  const adA0 = [1.25, 1.0, 0.8, 0.7, 0.625].map((P) => `${macro5BRound(XA(1800 + 1000 / P))},${macro5BRound(YA(P))}`).join(' ')
  p.push(macro5BPoly(adA0, macro5B.accent, 2.6))
  const adA1 = [1.25, 1.0, 0.8, 0.7, 0.625].map((P) => `${macro5BRound(XA(1800 + 1250 / P))},${macro5BRound(YA(P))}`).join(' ')
  p.push(macro5BPoly(adA1, macro5B.teal, 2.6))
  p.push(macro5BLine(XA(3050), 137, XA(3050), 300, macro5B.warn, 2.8))
  p.push(macro5BTxt(250, 255, 'AD (M = 1000)', 10.5, macro5B.accent, 'middle', '700'))
  p.push(macro5BTxt(250, 150, 'AD′ (M = 1250)', 10.5, macro5B.tealInk, 'middle', '700'))
  p.push(macro5BDot(XA(3050), YA(0.8), macro5B.accent, 4.4))
  p.push(macro5BDot(XA(3050), YA(1.0), macro5B.teal, 4.4))
  p.push(macro5BTxt(XA(3050) - 10, YA(0.8) + 4, '0.8', 10.5, macro5B.accent, 'end', '700'))
  p.push(macro5BTxt(XA(3050) + 18, YA(1.0) - 3, '1.0', 10.5, macro5B.tealInk, 'start', '700'))
  p.push(macro5BArrow(XA(3050) + 10, YA(0.8) - 4, XA(3050) + 10, YA(1.0) + 4, macro5B.conn, 2.2))
  p.push(macro5BTxt(XA(3050) + 28, (YA(0.8) + YA(1.0)) / 2 + 4, 'only P moves', 10.5, macro5B.conn, 'start', '700'))
  p.push(macro5BTxt(175, 342, 'M +25% → P_FE +25%: 0.8 → 1.0', 10.5, macro5B.ink, 'middle', '600'))
  // panel B — the Keynesian receipt: only Y moves
  const XB = (Y: number): number => 370 + (Y - 2700) * 0.16
  const YB = YA
  p.push(macro5BRect(350, 40, 310, 288, macro5B.white, macro5B.sep, 1.6, 8))
  p.push(macro5BTxt(505, 62, 'the Keynesian receipt — only Y moves', 11.5, macro5B.ink, 'middle', '700'))
  p.push(macro5BLine(370, 100, 370, 300, macro5B.ink, 2))
  p.push(macro5BLine(370, 300, 650, 300, macro5B.ink, 2))
  p.push(macro5BTxt(374, 112, 'P', 11, macro5B.ink, 'start', '700'))
  p.push(macro5BTxt(646, 314, 'Y', 11, macro5B.ink, 'end', '700'))
  p.push(macro5BTxt(XB(2800), 314, '2800', 10.5, macro5B.tealInk))
  p.push(macro5BTxt(XB(3050), 314, '3050', 10.5, macro5B.tealInk))
  const adB0 = [1.111, 1.0, 0.9, 0.8, 0.7, 0.667].map((P) => `${macro5BRound(XB(1800 + 1000 / P))},${macro5BRound(YB(P))}`).join(' ')
  p.push(macro5BPoly(adB0, macro5B.accent, 2.6))
  const adB1 = [1.389, 1.25, 1.111, 1.0, 0.9, 0.833].map((P) => `${macro5BRound(XB(1800 + 1250 / P))},${macro5BRound(YB(P))}`).join(' ')
  p.push(macro5BPoly(adB1, macro5B.teal, 2.6))
  p.push(macro5BLine(370, YB(1), 650, YB(1), macro5B.teal, 2.8))
  p.push(macro5BTxt(640, YB(1) - 7, 'floor P = 1', 10.5, macro5B.tealInk, 'end', '700'))
  p.push(macro5BTxt(375, 280, 'AD: M = 1000', 10.5, macro5B.accent, 'start', '700'))
  p.push(macro5BTxt(500, 130, 'AD′: M = 1250', 10.5, macro5B.tealInk, 'start', '700'))
  p.push(macro5BLine(495, 134, 432, 200, macro5B.tealInk, 1.2))
  p.push(macro5BDot(XB(2800), YB(1), macro5B.accent, 4.4))
  p.push(macro5BDot(XB(3050), YB(1), macro5B.teal, 4.4))
  p.push(macro5BArrow(XB(2800) + 8, YB(1) - 7, XB(3050) - 8, YB(1) - 7, macro5B.conn, 2.2))
  p.push(macro5BTxt((XB(2800) + XB(3050)) / 2 + 38, YB(1) - 12, '+250', 11, macro5B.conn, 'middle', '700'))
  p.push(macro5BTxt(505, 342, 'M +25% → Y +250: 2800 → 3050, P fixed', 10.5, macro5B.ink, 'middle', '600'))
  // bottom caption bar — widened rect so the label sits fully inside
  p.push(macro5BRect(84, 366, 512, 20, macro5B.tintA, macro5B.mid, 1.6, 10))
  p.push(macro5BTxt(340, 379.8, 'same ΔM = +250 — one regime moves only Y, the other only P, honestly', 10.5, macro5B.mid, 'middle', '600'))
  return macro5BSvg(680, 410, 'Neutrality panel with two sides: on the left the classical receipt where demand shifts right along a vertical full-employment line so only the price level moves from 0.8 to 1.0; on the right the Keynesian receipt where demand shifts right along a horizontal price floor at 1 so only income moves from 2800 to 3050', p.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (exercises)                                        */
/* ------------------------------------------------------------------ */

/* SF1 — the classical closure slide along AD                          */
const macro5BSF1 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 30 + (Y - 2700) * 0.28   // Y 2700..3800 → 30..338
  const Yv = (P: number): number => 236 - 150 * (P - 0.5)   // P 0.5..1.5 → 236..86
  p.push(macro5BRect(6, 6, 348, 300, macro5B.white, macro5B.structure, 1.4, 8))
  p.push(macro5BTxt(180, 26, 'the classical closure slide', 12.5, macro5B.ink, 'middle', '700'))
  p.push(macro5BLine(26, 60, 26, 250, macro5B.ink, 2))
  p.push(macro5BLine(26, 250, 330, 250, macro5B.ink, 2))
  p.push(macro5BTxt(32, 72, 'P', 11, macro5B.ink, 'start', '700'))
  p.push(macro5BTxt(326, 264, 'Y', 11, macro5B.ink, 'end', '700'))
  const adPts = [1.111, 1.0, 0.9, 0.8, 0.7, 0.625, 0.5714]
    .map((P) => `${macro5BRound(X(1800 + 1000 / P))},${macro5BRound(Yv(P))}`).join(' ')
  p.push(macro5BPoly(adPts, macro5B.accent, 2.6))
  p.push(macro5BTxt(278, 222, 'AD', 11, macro5B.accent, 'start', '700'))
  p.push(macro5BLine(X(2700), Yv(0.9375), X(3200), Yv(1.25), macro5B.structure, 2.6))
  p.push(macro5BTxt(180, 118, 'SRAS', 11, macro5B.structure, 'start', '700'))
  p.push(macro5BDot(X(2800), Yv(1), macro5B.ink, 4.4))
  p.push(macro5BDot(X(3050), Yv(0.8), macro5B.accent, 4.4))
  p.push(macro5BLine(X(2800), Yv(1), 26, Yv(1), macro5B.ink, 1.2, '3 4'))
  p.push(macro5BLine(X(2800), Yv(1), X(2800), 250, macro5B.ink, 1.2, '3 4'))
  p.push(macro5BLine(X(3050), Yv(0.8), 26, Yv(0.8), macro5B.accent, 1.2, '3 4'))
  p.push(macro5BLine(X(3050), Yv(0.8), X(3050), 250, macro5B.accent, 1.2, '3 4'))
  p.push(macro5BTxt(22, Yv(1) + 4, '1.0', 10.5, macro5B.ink, 'end', '700'))
  p.push(macro5BTxt(22, Yv(0.8) + 4, '0.8', 10.5, macro5B.accent, 'end', '700'))
  p.push(macro5BTxt(X(2800), 264, '2800', 10.5, macro5B.tealInk))
  p.push(macro5BTxt(X(3050), 264, '3050', 10.5, macro5B.tealInk))
  p.push(macro5BArrow(64, 166, 120, 186, macro5B.conn, 2.4))
  p.push(macro5BTxt(210, 180, 'P falls 20%: 1 → 0.8', 10.5, macro5B.conn, 'start', '700'))
  p.push(macro5BTxt(210, 205, 'Y rises 2800 → 3050', 10.5, macro5B.ink, 'start', '700'))
  p.push(macro5BTxt(180, 292, 'the slide is a movement ALONG AD, never a shift', 10.5, macro5B.ink, 'middle', '600'))
  return macro5BSvg(360, 306, 'Closure slide: from the short-run point 2800 comma 1 the economy moves along the demand curve to the long-run point 3050 comma 0.8, income rising 250 while the price level falls 20 percent', p.join(''))
}

/* SF2 — the expectations shift: Pᵉ 1 → 1.25 lifts SRAS +0.25          */
const macro5BSF2 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 30 + (Y - 1800) * 0.11   // Y 1800..3800 → 30..250
  const Yv = (P: number): number => 236 - 150 * (P - 0.5)   // P 0.5..1.75 → 236..48.5
  p.push(macro5BRect(6, 6, 348, 300, macro5B.white, macro5B.structure, 1.4, 8))
  p.push(macro5BTxt(180, 26, 'the expectations shift: Pᵉ 1 → 1.25', 12.5, macro5B.ink, 'middle', '700'))
  p.push(macro5BLine(26, 60, 26, 250, macro5B.ink, 2))
  p.push(macro5BLine(26, 250, 330, 250, macro5B.ink, 2))
  p.push(macro5BTxt(32, 72, 'P', 11, macro5B.ink, 'start', '700'))
  p.push(macro5BTxt(326, 264, 'Y', 11, macro5B.ink, 'end', '700'))
  p.push(macro5BLine(X(2000), Yv(0.5), X(3600), Yv(1.5), macro5B.structure, 2.6))
  p.push(macro5BLine(X(2000), Yv(0.75), X(3600), Yv(1.75), macro5B.warn, 2.6))
  p.push(macro5BTxt(85, 258, 'SRAS₀: Pᵉ = 1', 10.5, macro5B.structure, 'middle', '700'))
  p.push(macro5BTxt(272, 66, 'SRAS₁: Pᵉ = 1.25', 10.5, macro5B.warn, 'start', '700'))
  p.push(macro5BDot(X(2800), Yv(1), macro5B.structure, 4.2))
  p.push(macro5BDot(X(2800), Yv(1.25), macro5B.warn, 4.2))
  p.push(macro5BTxt(X(2800) - 10, Yv(1) + 4, '1.0', 10.5, macro5B.tealInk, 'end', '700'))
  p.push(macro5BTxt(X(2800) - 10, Yv(1.25) + 4, '1.25', 10.5, macro5B.warn, 'end', '700'))
  p.push(macro5BArrow(X(2800), Yv(1) - 4, X(2800), Yv(1.25) + 4, macro5B.conn, 2.2))
  p.push(macro5BTxt(X(2800) + 10, (Yv(1) + Yv(1.25)) / 2 + 4, '+0.25', 11, macro5B.conn, 'start', '700'))
  p.push(macro5BTxt(X(2800), 264, '2800', 10.5, macro5B.tealInk))
  p.push(macro5BTxt(X(3200), 264, '3200', 10.5, macro5B.tealInk))
  p.push(macro5BTxt(180, 292, 'a parallel lift: +0.25 at every Y, slope 1/1600 unmoved', 10.5, macro5B.ink, 'middle', '600'))
  return macro5BSvg(360, 306, 'Expectations shift: the supply line rises from SRAS zero anchored at price 1 to SRAS one anchored at price 1.25, a parallel lift of 0.25 at every income with the slope unchanged', p.join(''))
}

/* SF3 — the two-regime receipt bars (same ΔM, two honest receipts)    */
const macro5BSF3 = (): string => {
  const p: string[] = []
  p.push(macro5BRect(6, 6, 348, 236, macro5B.white, macro5B.structure, 1.4, 8))
  p.push(macro5BTxt(180, 26, 'one ΔM = +250, two honest receipts', 12.5, macro5B.ink, 'middle', '700'))
  p.push(macro5BTxt(112, 44, 'the Keynesian receipt — floor P = 1', 10.5, macro5B.tealInk, 'start', '700'))
  p.push(macro5BRect(112, 50, 125, 22, macro5B.teal, '', 0, 4))
  p.push(macro5BTxt(104, 65, 'ΔY', 11, macro5B.ink, 'end', '700'))
  p.push(macro5BTxt(174, 65, '+250', 11, macro5B.white, 'middle', '700'))
  p.push(macro5BTxt(243, 65, 'Y 2800 → 3050', 10.5, macro5B.ink, 'start', '600'))
  p.push(macro5BRect(112, 80, 4, 22, macro5B.tealInk, '', 0, 2))
  p.push(macro5BTxt(104, 95, 'ΔP', 11, macro5B.ink, 'end', '700'))
  p.push(macro5BTxt(124, 95, '0 — P holds at the floor', 10.5, macro5B.ink, 'start', '600'))
  p.push(macro5BLine(20, 108, 340, 108, macro5B.sep, 1.4, '4 4'))
  p.push(macro5BTxt(112, 126, 'the classical receipt — vertical Y = 3050', 10.5, macro5B.warn, 'start', '700'))
  p.push(macro5BRect(112, 132, 4, 22, macro5B.warn, '', 0, 2))
  p.push(macro5BTxt(104, 147, 'ΔY', 11, macro5B.ink, 'end', '700'))
  p.push(macro5BTxt(124, 147, '0 — Y holds at 3050', 10.5, macro5B.ink, 'start', '600'))
  p.push(macro5BRect(112, 162, 75, 22, macro5B.warn, '', 0, 4))
  p.push(macro5BTxt(104, 177, 'ΔP', 11, macro5B.ink, 'end', '700'))
  p.push(macro5BTxt(149, 177, '+0.25', 11, macro5B.white, 'middle', '700'))
  p.push(macro5BTxt(193, 177, '= +25% of 0.8', 10.5, macro5B.ink, 'start', '600'))
  p.push(macro5BTxt(180, 205, 'same money change — different regime, different receipt', 10.5, macro5B.ink, 'middle', '600'))
  p.push(macro5BTxt(180, 222, 'bar scales: Y 0.5 px per unit · P 300 px per unit', 10.5, macro5B.tealInk, 'middle', '600'))
  return macro5BSvg(360, 242, 'Receipt bars comparing the two regimes after the same money rise of 250: the Keynesian receipt shows income up 250 with price change zero, the classical receipt shows income change zero with price up 0.25 which is 25 percent', p.join(''))
}

/* ------------------------------------------------------------------ */
/* THE LESSON                                                          */
/* ------------------------------------------------------------------ */
export const lessonMacro5B: Lesson = {
  id: 'macro-as-register',
  number: '5.2',
  title: 'The AS Register',
  concepts: ['the aggregate supply register', 'the sticky-price wedge', 'the short-run equilibrium', 'the classical vertical', 'the recessionary gap', 'monetary neutrality', 'the two-regime honesty'],
  objectives: [
    'State the three supply regimes of world W — the Keynesian floor $P = 1$, the expectations-graded SRAS $P = 1 + (Y - 2800)/1600$ with slope $1/1600$, and the classical vertical at $Y_{FE} = 3050$ — and the crossing each makes with AD',
    'Read the SRAS table $Y = 2000/2400/2800/3200/3600$ giving $P = 0.5/0.75/1.0/1.25/1.5$, and explain the sticky-price wedge anatomy: contracts, menu costs, and the price-wage wedge',
    'Pin the short-run equilibrium $(2800, 1)$ on AD, SRAS and the Keynesian floor at once, and measure the recessionary gap $3050 - 2800 = 250$',
    'Trace the classical closure slide $(2800, 1) \\to (3050, 0.8)$ along AD — prices fall 20% — and the expectations shift $P^e$ from 1 to 1.25 lifting SRAS by $+0.25$ at every Y',
    'Prove the two-regime honesty: the same $\\Delta M = +250$ buys $+250$ of income at the fixed floor but a 25% rise in $P_{FE}$ in the classical long run, where $P_{FE} = M/1250$ — monetary neutrality, exact',
  ],
  prerequisites: ['macro-ad-assembled'],
  sources: ['keynes-1936-general-theory', 'ncert-macro-xii-income-determination'],
  blocks: [
    { kind: 'para', text: 'A bakery near your home keeps its price stickers fixed. Same stickers all year. Now imagine the queue grows and grows. What does the bakery do? It bakes more bread. It sells more bread. And the price? Unchanged, because the stickers are unchanged. That one little scene is the seed of everything in this lesson. Keep it close. You will use it three times.' },
    { kind: 'para', text: 'Lesson 5.1 built one blade of a pair of scissors. The aggregate demand curve — **aggregate demand (AD)**, meaning all the spending in the economy at each price level — came out as $Y = 1800 + 1000/P$. Sweep the price level $P$ and it hands you the income $Y$ that clears both markets. But notice what AD alone cannot do. It pairs every price with an income. It never picks the pair. Demand alone cannot set a price, any more than one blade can cut. You need the second blade. You need the supply side.' },
    { kind: 'heading', text: 'Three Supply Stories, One Economy' },
    { kind: 'para', text: 'Here is the star of the lesson. **Aggregate supply (AS)** is the total output firms will sell at each price level. Draw that relation and you have the second blade. Economists tell three stories about it, and — this is the lovely part — all three are TRUE of our one economy. They just describe different moments. In the shortest moment, prices are stuck. In the longest moment, everything adjusts. In between, some prices move and some are stuck. Three stories, one economy, one register.' },
    { kind: 'para', text: 'Story one is the bakery with fixed stickers. Firms have contracts and printed menus. For a while they cannot (or will not) reprice. So when demand grows, they simply sell more at the same price. Output stretches; prices sit still. On a diagram this is a flat line: any amount of output at one price. Our economy\u2019s sticker price is $P = 1$, the price level the ch.4 world was built on. We call it the **Keynesian horizontal** — the flat supply story named for Keynes. It crosses AD at exactly $(2800, 1)$.' },
    { kind: 'para', text: 'Story two is the long run. Every contract can eventually be renegotiated. Every price can be reprinted. Wages, rents, stickers — all adjustable. What remains fixed? Only the economy\u2019s capacity: its workers, its machines, its know-how. So in the longest run output sits at **full-employment output** — the most the economy can produce with everyone employed at normal hours — written $Y_{FE}$, and our world pins it at $Y_{FE} = 3050$. Prices then absorb ALL the adjustment. On a diagram this is a vertical line at 3050. We call it the **classical vertical**, the old-school supply story. It crosses AD at $(3050, 0.8)$.' },
    { kind: 'para', text: 'Story three is the honest middle, and it is the line you will use most. In the short run, SOME prices are stuck — input contracts, wage agreements — and some can move. So when firms sell more output, their costs creep up, and they pass some of that creep into prices. Prices rise gently with output. Not flat, not vertical: a gentle upward line. We call it the **short-run aggregate supply curve (SRAS)** — the price level firms charge at each output level, given the price expectations already locked into their contracts. Its gentle tilt is the **sticky-price wedge**: prices rise with output only because some of them are sticky.' },
    { kind: 'callout', tone: 'definition', title: 'The AS register, formally', text: 'An economy is said to have a **short-run aggregate supply schedule** $P = \\text{SRAS}(Y)$ when the price level firms charge at output $Y$ equals the expected price level $P^e$ built into existing contracts plus an output wedge: $P = P^e + (Y - Y^{\\ast}) \\cdot s$, where $Y^{\\ast}$ is the expectations anchor and $s$ is the wedge slope. World W pins $P^e = 1$, $Y^{\\ast} = 2800$, $s = 1/1600 = 0.000625$, so SRAS reads $P = 1 + (Y - 2800)/1600$. In five-year-old words: the bakery\u2019s sticker says 1, but the busier the shop gets, the more the sticker price creeps up — a quarter of a rupee for every 400 extra loaves of demand.' },
    { kind: 'figure', caption: 'Figure 1 · The three supply regimes over the AD hyperbola: the Keynesian floor P = 1, the expectations-graded SRAS through (2800, 1), and the classical vertical at Y_FE = 3050 crossing AD at (3050, 0.8).', svg: macro5BFig1() },
    { kind: 'para', text: 'Figure 1 lays all three stories over the AD curve in one picture. Find the two marked points first. The filled dot at $(2800, 1)$ is where SRAS meets AD — and look again: the flat floor passes through that same point, because the floor sits at $P = 1$ and AD at $P = 1$ delivers $Y = 2800$. Two different supply stories, one identical crossing. The second dot at $(3050, 0.8)$ is where the classical vertical meets AD. Same demand curve, different supply blade, different answer. That pair of crossings — short run and long run — is the plot of this whole lesson. Everything that follows is the arithmetic of getting from one to the other.' },
    { kind: 'heading', text: 'The Expectations-Graded SRAS' },
    { kind: 'para', text: 'Now take the middle story apart, piece by piece: $P = 1 + (Y - 2800)/1600$. Three numbers, three meanings. The **1** is $P^e$ — the expected price level already written into wage contracts and supplier agreements. Firms price around what they promised their workers. The **2800** is the expectations anchor — the income at which actual prices match expected prices, so the wedge vanishes. It is no accident that 2800 is the ch.4 cross: world W is world V with $P = 1$, and $P^e = 1$ was set where that world actually sat. The **1600** is the wedge divisor — the income run that lifts prices by exactly 1 unit. It sets the tilt.' },
    { kind: 'table', caption: 'World W SRAS table: the wedge in action on every row (checks in the last column)', head: ['Income Y', 'SRAS price P = 1 + (Y − 2800)/1600', 'The check: 1 + (Y − 2800)/1600'], rows: [
      ['2000', '0.5', '1 + (−800)/1600 = 1 − 0.5 = 0.5 ✓'],
      ['2400', '0.75', '1 + (−400)/1600 = 1 − 0.25 = 0.75 ✓'],
      ['2800', '1.0', '1 + 0/1600 = 1.0 ✓ — the expectations anchor'],
      ['3200', '1.25', '1 + 400/1600 = 1 + 0.25 = 1.25 ✓'],
      ['3600', '1.5', '1 + 800/1600 = 1 + 0.5 = 1.5 ✓'],
    ] },
    { kind: 'para', text: 'Read the table as a rhythm, not a list. Every 400 of income moves the price by exactly 0.25. Down 400, price drops a quarter. Up 400, price gains a quarter. The anchor row is the freebie: at $Y = 2800$ the wedge is zero and the price equals the promised 1. That rhythm is the slope in table clothes — $1/1600$ of a price unit per income unit — and once you can chant it, every SRAS question becomes a counting game. How far from 2800? Divide by 1600. Add or subtract. Done.' },
    { kind: 'figure', caption: 'Figure 2 · The SRAS line through the five pinned table rows, with the slope triangle marking run +400 Y and rise +0.25 P — the wedge priced at 1/1600 = 0.000625.', svg: macro5BFig2() },
    { kind: 'para', text: 'Why does the line tilt at all? Three honest frictions, each worth naming. First, **sticky prices** — prices that take time to change because contracts lock them in for months or years. Second, **menu costs** — the literal cost of changing a price: reprinting menus, updating tags, re-labelling shelves. A bakery does not reprint its sticker board for a 1% cost wobble. Third, the **price-wage wedge** — wages promised in old contracts are slow, output prices are quicker, so selling more at strained capacity squeezes profit margins and firms nudge prices up. None of these lasts forever. That is exactly why the line is gentle: $0.000625$ of a price unit per unit of income is a whisper, not a shout.' },
    { kind: 'para', text: 'And what happens when the promises themselves change? The contracts expire, and the new round is written for higher prices — expectations reset. Say $P^e$ moves from 1 to 1.25. The whole line lifts by exactly 0.25 at every income: the new curve reads $P = 1.25 + (Y - 2800)/1600$. The anchor 2800 does not move. The slope $1/1600$ does not move. Only the LEVEL moves. Check it on the table: every row gains 0.25 — $0.75$, $1.0$, $1.25$, $1.5$, $1.75$. A parallel lift, the supply-side twin of the parallel AD shifts you met in 5.1.' },
    { kind: 'callout', tone: 'insight', title: 'Why three regimes coexist', text: 'The three stories are not rivals. They are horizons. The floor $P = 1$ is the economy in its shortest moment — stickers frozen, output free to stretch, the story true while every contract still binds. The graded SRAS is the same economy one notch later — some prices free, some stuck, the wedge doing the talking. The classical vertical is the longest horizon — all contracts settled, only capacity left to pin. One picture (Figure 1) holds all three because one economy passes through all three as time and adjustment do their work. Exam boards love the trio; the honest name for the trio is the AS register.' },
    { kind: 'para', text: 'One more habit before the blades meet. Practise the rung game until it is automatic. Pick an income. Count how far it sits from the anchor 2800, in 400s. That count, times 0.25, is the wedge. Add it to the promised 1 and you have the SRAS price. Y = 2000 is two rungs below, so the price is 1 − 0.5 = 0.5. Y = 3600 is two rungs above, so the price is 1 + 0.5 = 1.5. No calculator needed — just rungs. The exercises run this game six ways, and the quiz will ask you to trust it at speed. Fluency here is what makes the next section feel easy.' },
    { kind: 'heading', text: 'The Short-Run Equilibrium' },
    { kind: 'para', text: 'Two blades. Time to cut. The short-run equilibrium is the pair $(Y, P)$ where the demand blade and the supply blade agree — where AD and SRAS pass through the same point. Show, then tell. First show: read SRAS at the anchor. $P = 1 + (2800 - 2800)/1600 = 1$. Now read AD at that price: $Y = 1800 + 1000/1 = 2800$. Each curve hands you the other\u2019s coordinates. The pair $(2800, 1)$ sits on both. That is the short-run equilibrium, and it is exactly where ch.4 already lived.' },
    { kind: 'derivation', title: 'Pinning the short-run equilibrium: AD × SRAS → (2800, 1)', statement: 'World W carries AD as $Y = 1800 + 1000/P$ (lesson 5.1) and SRAS as $P = 1 + (Y - 2800)/1600$ (this lesson). The crossing is the pair both curves agree on.', steps: [
      { label: 'Write both curves', explanation: 'AD pairs price with demanded income; SRAS pairs income with the price firms charge.', formula: 'Y = 1800 + \\frac{1000}{P}, \\qquad P = 1 + \\frac{Y - 2800}{1600}' },
      { label: 'Read SRAS at the anchor', explanation: 'At $Y = 2800$ the wedge term vanishes and SRAS charges exactly the expected price 1.', formula: '\\text{SRAS}(2800) = 1 + \\frac{0}{1600} = 1' },
      { label: 'Read AD at that price', explanation: 'Feed $P = 1$ into AD: the hyperbola returns $1800 + 1000 = 2800$ — the anchor income back again.', formula: 'Y = 1800 + \\frac{1000}{1} = 2800' },
      { label: 'Probe uniqueness', explanation: 'Below the anchor the order flips. At $Y = 2400$: SRAS says $P = 0.75$, but AD at $P = 0.75$ demands $3133\\tfrac{1}{3}$ — far more than 2400, so AD sits right of SRAS. At $Y = 3200$: SRAS says $P = 1.25$, and AD at 1.25 demands only 2600 — AD sits left. A sign flip brackets exactly one crossing.', formula: '1800 + \\tfrac{1000}{0.75} = 3133.\\overline{3} > 2400, \\qquad 1800 + \\tfrac{1000}{1.25} = 2600 < 3200' },
      { label: 'Confirm by substitution', explanation: 'Substituting the SRAS price into AD and clearing the quadratic $16P^2 - 6P - 10 = 0$ gives roots $P = 1$ and $P = -0.625$; the negative root is refused (prices are positive), leaving $P = 1$, $Y = 2800$.', formula: '16(1)^2 - 6(1) - 10 = 0' },
    ], result: 'Hence AD and SRAS cross at exactly $(2800, 1)$ — the short-run equilibrium of world W, unique in the positive plane.' },
    { kind: 'para', text: 'Now the honest reading, the one the spec of this lesson pins. The Keynesian floor also crosses AD at $(2800, 1)$. Think about why. The floor holds prices at 1. AD at a price of 1 demands 2800. And SRAS at 2800 charges 1. All three — AD, SRAS, the floor — pass through one point. The short-run equilibrium sits on the flat story AND the graded story at once. This is not a coincidence to memorise. It is the design of world W: the anchor row of SRAS IS the floor, because $P^e = 1$ was read off the very price the floor enforces. The three curves agree because they were built to agree at the moment the economy actually occupied.' },
    { kind: 'example', title: 'Three curves, one point', steps: [
      'Split: AD says $Y = 1800 + 1000/P$; SRAS says $P = 1 + (Y - 2800)/1600$; the floor says $P = 1$.',
      'Take: test $(2800, 1)$ on each in turn.',
      'Now, SRAS at 2800: $1 + 0/1600 = 1$ — passes.',
      'So, AD at $P = 1$: $1800 + 1000 = 2800$ — passes; and the floor IS $P = 1$ at any $Y$ — passes.',
      'Check the goods market there: $C = 200 + 0.75 \\times (2800 - 200) = 2150$, $I = 550 - 25 \\times 8 = 350$, so $C + I + G = 2150 + 350 + 300 = 2800$ — cleared.',
      'Hence all three supply stories agree at $(2800, 1)$ — the short-run equilibrium, and the exact spot where chapter 4 parked the economy.',
    ], answer: 'AD, SRAS and the Keynesian floor all pass through (2800, 1) — the short-run equilibrium of world W.' },
    { kind: 'heading', text: 'The Long Run and the Gap' },
    { kind: 'para', text: 'Slide your eyes along Figure 1 to the second dot. The classical vertical stands at $Y_{FE} = 3050$. Why 3050 and not some bigger number? Because 3050 is what this economy\u2019s workers, capital and technology can sustain with everyone employed at normal intensity — the full-employment capacity pinned by the chapter\u2019s world. The vertical line says: in the long run, output does not follow prices. Prices follow output. Ask the vertical line what price accompanies full employment, and the answer comes from AD\u2019s inverse read: $P = 1000/(Y - 1800) = 1000/1250 = 0.8$. The long-run crossing is $(3050, 0.8)$.' },
    { kind: 'para', text: 'Now compare the two crossings and a shortfall appears. Short-run output: 2800. Full-employment output: 3050. The economy, at its short-run equilibrium, produces 250 LESS than it could with everyone working. That shortfall has a name: the **recessionary gap** — the amount by which actual output falls short of full-employment output. Here it is $3050 - 2800 = 250$. The gap is not a price, not a rate. It is 250 units of bread, clothes and machines that COULD exist but do not, because demand at $P = 1$ only calls for 2800. Figure 3 draws the two equilibria and bars the gap between them.' },
    { kind: 'figure', caption: 'Figure 3 · The two equilibria and the gap: E_SR at (2800, 1) on SRAS (and the floor), E_LR at (3050, 0.8) on the classical vertical, with the recessionary gap 3050 − 2800 = 250 barred between the two income levels.', svg: macro5BFig3() },
    { kind: 'para', text: 'Does the gap heal itself? The classical story says yes — slowly, through prices. Unemployed workers and idle machines put downward pressure on wage deals and input contracts as they renew. Expectations drift down with them. Costs ease, firms reprice, and the economy glides ALONG the AD curve from $(2800, 1)$ toward $(3050, 0.8)$. Follow the arithmetic: income rises 250, and the price that accompanies it on AD falls from 1 to $1000/1250 = 0.8$. That is a 20% price fall — $0.2/1 = 20\\%$. The move is called the **classical closure**: the gap closing itself through price adjustment, with no policy push at all. Two warnings keep this honest, and they are the classic exam slips.' },
    { kind: 'callout', tone: 'warn', title: 'Two classic slips on the AS register', text: 'Slip one: reading the vertical AS like a micro supply curve. In the market for ONE good, a supply curve answers "how much will firms sell at each PRICE of that good?" The classical vertical answers nothing of the sort — it is not a behavioural menu at all. It is a CAPACITY line: output is pinned at $Y_{FE} = 3050$ whatever prices do, and prices adjust around it. If you catch yourself saying "firms supply 3050 when the price level is high enough", stop — capacity, not willingness, pins the line. Slip two: confusing a shift of AD along SRAS with a shift of SRAS. When demand grows and the economy climbs the graded line (price up, output up), SRAS itself has NOT moved — the economy moved along it. SRAS shifts only when its own ingredients change: the expected price $P^e$, the anchor, or the wedge. Movements travel on the curves; shifts rebuild them.' },
    { kind: 'heading', text: 'The Two-Regime Honesty' },
    { kind: 'para', text: 'Now the question that ties the register together. Suppose the central bank raises nominal money by 250: $M$ moves from 1000 to 1250 — a 25% rise. From lesson 5.1 you know what this does to demand: AD shifts outward to $Y = 1800 + 1250/P$. What happens to the ECONOMY? Here is the honest answer: it depends which supply story is running — and both stories are honest. Same money change. Two receipts. Neither lies.' },
    { kind: 'para', text: 'Receipt one, the Keynesian story. The floor holds $P = 1$ — stickers frozen, remember. So read the NEW demand curve at the floor: $Y = 1800 + 1250/1 = 3050$. Income jumps from 2800 to 3050. The price change is exactly zero: $\\Delta P = 0$. The gap closes entirely — output lands ON full employment at an unchanged price. And the ladder behind it (from 5.1) is worth chanting once more: real balances $M/P$ rise from 1000 to 1250; the interest rate falls from 8 to 5.5; investment rises from 350 to 412.5; the multiplier 4 turns the extra 62.5 of investment into $4 \\times 62.5 = 250$ of income. Every rung exact.' },
    { kind: 'para', text: 'Receipt two, the classical story. Output is pinned at $Y_{FE} = 3050$ — capacity, remember. So the new demand must be served at a new price. Where does the vertical meet the NEW demand curve? Use the inverse read: $P = M/(Y - 1800) = M/1250$. Before: $P_{FE} = 1000/1250 = 0.8$. After: $P_{FE} = 1250/1250 = 1.0$. The price rises from 0.8 to 1.0 — a 25% rise, matching the 25% money rise exactly. Income does not budge. The formula $P_{FE} = M/1250$ is worth framing: with capacity fixed, the long-run price level is nominal money divided by a constant.' },
    { kind: 'figure', caption: 'Figure 4 · The neutrality panel: the classical receipt (left — AD shifts along the vertical, only P moves 0.8 → 1.0) and the Keynesian receipt (right — AD shifts along the floor, only Y moves 2800 → 3050).', svg: macro5BFig4() },
    { kind: 'para', text: 'Figure 4 puts the two receipts side by side and the symmetry is the whole lesson. Left panel: the vertical is rigid, so the demand shift has nowhere to go but UP the price axis — $0.8$ to $1.0$, only $P$ moves. Right panel: the floor is rigid, so the demand shift has nowhere to go but OUT along the income axis — $2800$ to $3050$, only $Y$ moves. Each panel is the same experiment through a different supply blade. The long-run story among them carries a famous name.' },
    { kind: 'para', text: 'So which receipt is the TRUE one? Both — and saying so is the honesty, not a hedge. The floor receipt is true while contracts bind: real money growth really does close real gaps in the short run. The vertical receipt is true once every contract has renewed: money really cannot lift capacity. What is NEVER true is mixing the two — claiming +250 of income AND +25% of prices from one money rise. That double-counts the same adjustment twice, once in bread and once in stickers. Pick the regime, state the horizon, take the receipt it offers. That discipline — one regime, one receipt — is the habit lesson 5.4 will price when a disinflation must choose its path.' },
    { kind: 'callout', tone: 'theorem', title: 'The classical neutrality theorem, pinned', text: 'Money is said to be **neutral** (in the classical long run) when a change in nominal money $M$ changes the price level in the same proportion and leaves every real quantity — output, employment, real balances at the new equilibrium — unchanged. World W\u2019s exact receipt: with $Y_{FE} = 3050$ fixed, $P_{FE} = M/(Y_{FE} - 1800) = M/1250$, so $M$ up 25% (1000 to 1250) forces $P_{FE}$ up 25% (0.8 to 1.0) while $Y_{FE}$ never moves. In five-year-old words: more money does not bake more bread. It only raises the stickers — by the same slice as the money itself.' },
    { kind: 'example', title: 'One ΔM, two receipts, zero cheating', steps: [
      'Split: $M$ rises 1000 → 1250; AD becomes $Y = 1800 + 1250/P$. Two supply regimes are standing.',
      'Take: the Keynesian floor first — $P$ stays 1.',
      'Now, read the new AD at $P = 1$: $Y = 1800 + 1250 = 3050$. Income gains $+250$; $\\Delta P = 0$.',
      'So, the ladder confirms it: $M/P = 1250$, $r = 5.5$, $I = 412.5$, and $4 \\times 62.5 = 250$ — the gap closes at a frozen price.',
      'Check: the classical receipt must agree on the totals — $P_{FE} = 1250/1250 = 1.0$, up 25% from 0.8, with $Y$ pinned at 3050.',
      'Hence one $\\Delta M$, two honest receipts: only $Y$ moves on the floor, only $P$ moves on the vertical — and $+25\\%$ money means $+25\\%$ prices in the long run.',
    ], answer: 'Keynesian receipt: Y 2800 → 3050 (+250) at ΔP = 0. Classical receipt: P_FE 0.8 → 1.0 (+25%) at ΔY = 0. Neutrality, exact.' },
    { kind: 'callout', tone: 'historical', title: 'Where the three stories came from', text: 'The flat story belongs to Keynes\u2019s General Theory (1936), written into a depression where factories and workers sat idle and output clearly COULD stretch at unchanged prices — the source this lesson cites directly. The vertical story is the older classical tradition: money governs prices, capacity governs output, and neutrality is the long-run verdict. The graded middle line is the modern synthesis, built by economists who wanted sticky contracts taken seriously without surrendering the long run. Textbooks draw the trio as one diagram — exam boards (NCERT class 12 included) still ask for all three ranges by name — but the honest reading is the one this lesson takes: three horizons of one economy, not three economies.' },
    { kind: 'heading', text: 'The Exam Corner and the Register' },
    { kind: 'callout', tone: 'exam', title: 'The exam corner', text: 'UGC-NET Economics unit 2 asks the three ranges BY NAME — horizontal (Keynesian), upward-sloping (intermediate), vertical (classical) — and expects the SRAS shift story: expectations reset, parallel lift. CUET and CBSE class 12 (income determination unit) drill the readings: evaluate SRAS at a given $Y$ from $P = 1 + (Y - 2800)/1600$, read a table row, and compute the recessionary gap $Y_{FE} - Y_{SR}$. IES paper 2 likes the closure slide: given the short-run equilibrium and the vertical, find the long-run price on AD\u2019s inverse read — here $1000/1250 = 0.8$, a 20% fall. A-Level and IB economics ask the neutrality receipt: a 25% money rise with output fixed must raise the price level 25% — and want the warning that this holds only in the long run. The drill to overlearn: anchor row, wedge rhythm, two crossings, gap, slide, receipts — six marks in six sentences.' },
    { kind: 'formula', name: 'The expectations-graded SRAS (world W)', latex: 'P = P^e + \\frac{Y - 2800}{1600} = 1 + \\frac{Y - 2800}{1600}, \\qquad \\frac{dP}{dY} = \\frac{1}{1600} = 0.000625', note: 'expectations shift: $P^e$ 1 → 1.25 lifts every row by $+0.25$ — $P = 1.25 + (Y - 2800)/1600$, slope unmoved' },
    { kind: 'formula', name: 'The three crossings and the gap', latex: '\\text{SRAS} \\times \\text{AD}: (2800, 1); \\quad \\text{floor} \\times \\text{AD}: (2800, 1); \\quad \\text{vertical} \\times \\text{AD}: (3050, 0.8)', note: 'gap $= Y_{FE} - Y_{SR} = 3050 - 2800 = 250$; closure slide $(2800, 1) \\to (3050, 0.8)$ along AD — $P$ falls 20%' },
    { kind: 'formula', name: 'The neutrality identity', latex: 'P_{FE} = \\frac{M}{Y_{FE} - 1800} = \\frac{M}{1250} \\;\\Rightarrow\\; \\hat{P}_{FE} = \\hat{M}', note: '$M = 1000 \\to P_{FE} = 0.8$; $M = 1250 \\to P_{FE} = 1.0$ — money up 25%, prices up 25%, $Y_{FE}$ fixed' },
    { kind: 'list', marker: 'roman', items: [
      'Demand alone cannot set a price: AD pairs every $P$ with a $Y$; the AS register supplies the blade that picks the pair — three stories, one economy.',
      'The Keynesian horizontal holds $P = 1$ while output stretches; it crosses AD at $(2800, 1)$ — the same point SRAS gives at its anchor.',
      'The expectations-graded SRAS is $P = 1 + (Y - 2800)/1600$: anchor 2800, promised level 1, wedge slope $1/1600 = 0.000625$ — every 400 of income moves the price 0.25.',
      'The classical vertical pins $Y_{FE} = 3050$; it crosses AD at $(3050, 0.8)$, and the recessionary gap at the short run is $3050 - 2800 = 250$.',
      'The classical closure slides the economy along AD from $(2800, 1)$ to $(3050, 0.8)$ — a 20% price fall — and SRAS shifts only when $P^e$ moves ($1 \\to 1.25$ lifts it $+0.25$ at every $Y$).',
      'One $\\Delta M = +250$, two honest receipts: $+250$ of income at the frozen floor ($\\Delta P = 0$), or $+25\\%$ on $P_{FE} = M/1250$ with income pinned — neutrality, exact.',
    ] },
    { kind: 'terms', items: [
      { term: 'Aggregate supply (AS)', def: 'The total output firms will sell at each price level — the second blade of the AD-AS scissors. In world W it appears in three regimes: floor, graded line, vertical.' },
      { term: 'Keynesian horizontal', def: 'The flat supply regime at the frozen price $P = 1$: slack capacity lets output expand at unchanged prices while contracts bind. Crosses AD at $(2800, 1)$.' },
      { term: 'Classical vertical', def: 'The capacity regime at $Y_{FE} = 3050$: in the long run output is pinned and prices adjust. Crosses AD at $(3050, 0.8)$.' },
      { term: 'Short-run aggregate supply (SRAS)', def: 'The expectations-graded middle line $P = 1 + (Y - 2800)/1600$ — the price firms charge at each output, given contracts. Slope $dP/dY = 1/1600 = 0.000625$.' },
      { term: 'Sticky prices', def: 'Prices that take time to change because contracts and habits lock them in — the friction behind the wedge and the floor alike.' },
      { term: 'Menu costs', def: 'The real cost of changing a price — reprinting menus, re-tagging shelves — one reason firms repricing is slow and the wedge is gentle.' },
      { term: 'Price-wage wedge', def: 'The gap between slow contract wages and quicker output prices: selling more squeezes margins, so firms nudge prices up with income.' },
      { term: 'Expectations anchor Y∗ = 2800', def: 'The income where SRAS charges exactly the promised price $P^e = 1$ — world W sets it at the ch.4 cross. $P^e$ 1 → 1.25 lifts SRAS $+0.25$ at every $Y$.' },
      { term: 'Recessionary gap', def: 'Full-employment output minus short-run output: $3050 - 2800 = 250$ units of unsung production while demand calls for only 2800.' },
      { term: 'Classical closure', def: 'The self-healing slide along AD from $(2800, 1)$ to $(3050, 0.8)$: contracts renew cheaper, prices fall 20%, the gap closes with no policy.' },
      { term: 'Monetary neutrality', def: 'The classical long-run verdict: $P_{FE} = M/1250$, so $M$ up 25% (1000 → 1250) raises $P_{FE}$ up 25% (0.8 → 1.0) and leaves $Y_{FE}$ unmoved.' },
      { term: 'The two-regime honesty', def: 'One $\\Delta M = +250$, two true receipts: $Y +250$ at $\\Delta P = 0$ on the frozen floor; $P_{FE} +25\\%$ at $\\Delta Y = 0$ on the vertical. Both exact, neither lying.' },
    ] },
    { kind: 'para', text: 'One closing glance at the map. You now hold both blades: AD from 5.1, the AS register from this lesson. The short-run equilibrium $(2800, 1)$ carries a recessionary gap of 250. What is 250 of missing output, in human terms? It is jobs not offered, hours not worked. Lesson 5.3 makes that translation exact: it turns the gap into unemployment and the price story into inflation arithmetic — the Phillips curve, where a pinned trade-off between the two lives for a while and then famously breaks. Bring this lesson\u2019s two crossings with you. The next one stands on them.' },
    { kind: 'quiz', title: 'Self-check — the AS register', items: [
      { q: 'Reading world W\u2019s expectations-graded SRAS, $P = 1 + (Y - 2800)/1600$, at the anchor $Y = 2800$ gives:', options: ['P = 0.5', 'P = 0.75', 'P = 1.25', 'P = 1.0 — the wedge vanishes and the price equals the promised Pᵉ = 1', 'P = 1.5'], answer: 3, explain: 'Substitute: $1 + (2800 - 2800)/1600 = 1 + 0 = 1.0$ — option D at index 3 as pinned. The anchor row is where actual price meets promised price, so the wedge contributes nothing. Option A (0.5) is the Y = 2000 row, 800 BELOW the anchor; option B (0.75) pairs with Y = 2400; option C (1.25) pairs with Y = 3200 — the same number the shifted line charges at 2800 after Pᵉ rises, which is exactly the confusion to avoid; option E (1.5) pairs with Y = 3600. Guard: at the anchor, SRAS reads the promise, never the wedge.' },
      { q: 'The slope of world W\u2019s SRAS line, dP/dY, equals:', options: ['4', '1/1600 = 0.000625', '1600', '0.25', '0.01'], answer: 1, explain: 'The line lifts 0.25 of price for every 400 of income, and $0.25/400 = 1/1600 = 0.000625$ — option B at index 1 as pinned. Option A (4) is the multiplier, a goods-market number with no business on a supply slope; option C (1600) is the DIVISOR, not the slope — the slope is one OVER the divisor; option D (0.25) is the per-400-run RISE, not the per-unit slope; option E (0.01) is chapter 4\u2019s LM slope k/h — a money-market tilt from a different lesson entirely. Guard: rung rhythm first, divide last.' },
      { q: 'The classical vertical AS at $Y_{FE} = 3050$ crosses the AD curve $Y = 1800 + 1000/P$ at:', options: ['(2800, 1)', '(3050, 1.0)', '(3050, 1.25)', '(3400, 0.625)', '(3050, 0.8)'], answer: 4, explain: 'On the vertical, income is pinned at 3050; the price comes from AD\u2019s inverse read: $P = 1000/(3050 - 1800) = 1000/1250 = 0.8$ — option E at index 4 as pinned. Option A is the SHORT-run crossing with SRAS and the floor, a different blade; option B (1.0) is where the vertical meets the demand curve AFTER money rises to 1250 — the shifted receipt, not the baseline; option C (1.25) is where SRAS₁ would sit at the anchor after the expectations lift; option D quotes an AD table row (P = 0.625 → Y = 3400) that never touches the vertical. Guard: inverse read, $P = 1000/(Y - 1800)$ — divide, do not guess.' },
      { q: 'At the short-run equilibrium, the recessionary gap in world W measures:', options: ['3050 units', '2800 units', '250 units of output — the shortfall 3050 − 2800 below full employment', '20%', '62.5 units'], answer: 2, explain: 'The gap is a QUANTITY of missing output: $Y_{FE} - Y_{SR} = 3050 - 2800 = 250$ — option C at index 2 as pinned. Option A quotes the full-employment LEVEL, not the shortfall; option B quotes the short-run income LEVEL; option D is the percentage price fall of the closure SLIDE — a price number wearing a gap costume; option E (62.5) is the investment jump ΔI inside 5.1\u2019s Keynes-effect ladder. Guard: gap means subtraction — full employment minus actual, never a level alone.' },
      { q: 'Money rises 25% (M 1000 → 1250). In the classical long run, the neutrality receipt is:', options: ['P_FE rises 25% — from 0.8 to 1.0 — with Y_FE unchanged at 3050', 'Y_FE rises 25% to about 3812', 'P_FE and Y_FE both rise 25%', 'P_FE unchanged at 0.8', 'P_FE falls to 0.625'], answer: 0, explain: 'Neutrality is a PROPORTIONAL receipt: $P_{FE} = M/1250$, so money up 25% forces the long-run price up 25% — $0.8 \\times 1.25 = 1.0$ — while real capacity never moves: option A at index 0 as pinned. Option B promises real output from nominal money, exactly what the vertical refuses; option C doubles the sin — capacity is pinned, so only the price leg can move; option D denies any adjustment, but AD has shifted and something must give — on the vertical it is the price; option E quotes the AD table row at P = 0.625 (Y = 3400), direction inverted. Guard: same slice on the stickers, none in the oven.' },
    ] },
    { kind: 'exercises', title: 'Exercises — the AS register', sets: [
      { level: 'L1', questions: [
        { q: 'Evaluate world W\u2019s SRAS at the expectations anchor: $\\text{SRAS}(2800)$.', answer: 'P = 1.0 — the promised price, wedge at zero', solution: [
          'Split: the line reads $P = 1 + (Y - 2800)/1600$.',
          'Now, at $Y = 2800$ the wedge term is $(2800 - 2800)/1600 = 0/1600 = 0$.',
          'So, $P = 1 + 0 = 1.0$ — the price firms charge at the anchor is exactly the promised $P^e = 1$.',
          'Check the design: 2800 is the ch.4 cross, so the anchor row IS the floor price — three curves agree there.',
          'Hence SRAS(2800) = 1.0: at the anchor, actual price meets expected price and the sticky-price wedge vanishes.',
        ] },
        { q: 'Evaluate world W\u2019s SRAS at $Y = 3200$.', answer: 'P = 1.25 — one full rung above the anchor', solution: [
          'Split: $P = 1 + (Y - 2800)/1600$ with $Y = 3200$.',
          'Now, the wedge term is $(3200 - 2800)/1600 = 400/1600 = 0.25$.',
          'So, $P = 1 + 0.25 = 1.25$.',
          'Check the rhythm: 3200 sits one 400-run above the anchor, and each run costs 0.25 of price — consistent.',
          'Hence SRAS(3200) = 1.25: the table\u2019s fourth row, one rung of squeeze above the promised price.',
        ] },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute the slope of world W\u2019s SRAS line, $dP/dY$, and give it as a decimal.', answer: 'dP/dY = 1/1600 = 0.000625', solution: [
          'Split: the line is $P = 1 + (Y - 2800)/1600$ — the slope is the coefficient of $Y$.',
          'Now, $dP/dY = 1/1600$.',
          'So, $1/1600 = 0.000625$ — about six hundredths of a price unit per thousand units of income.',
          'Check against the table: a 400 rung lifts the price 0.25, and $0.25/400 = 0.000625$ — the same ratio, two costumes.',
          'Hence the wedge slope is 1/1600 = 0.000625: a whisper of price pressure per unit of income.',
        ] },
        { q: 'Evaluate SRAS at $Y = 2000$ and name where it sits relative to the promised price.', answer: 'P = 0.5 — half a unit BELOW the promised 1, 800 of income under the anchor', solution: [
          'Split: $P = 1 + (2000 - 2800)/1600$.',
          'Now, the wedge term is $(2000 - 2800)/1600 = -800/1600 = -0.5$.',
          'So, $P = 1 - 0.5 = 0.5$.',
          'Check the direction: below-anchor income means slack, and slack pulls actual prices under the promise — the wedge works both ways.',
          'Hence SRAS(2000) = 0.5: the table\u2019s first row, two full rungs (2 × 0.25) below the promised price.',
        ] },
        { q: 'Show that AD and SRAS cross at $(2800, 1)$: test both curves at the point.', answer: 'Both curves read (2800, 1) — the short-run equilibrium', solution: [
          'Split: AD says $Y = 1800 + 1000/P$; SRAS says $P = 1 + (Y - 2800)/1600$.',
          'Now, test SRAS at $Y = 2800$: $P = 1 + 0/1600 = 1$.',
          'So, test AD at $P = 1$: $Y = 1800 + 1000/1 = 2800$ — the anchor income returns.',
          'Check both directions: each curve passes through the coordinates the other supplied, so the pair $(2800, 1)$ lies on both at once.',
          'Hence AD × SRAS cross at exactly $(2800, 1)$ — the short-run equilibrium, and the very point where chapter 4 parked the economy.',
        ] },
      ] },
      { level: 'L3', questions: [
        { q: 'Find where the classical vertical AS ($Y_{FE} = 3050$) crosses the AD curve $Y = 1800 + 1000/P$.', answer: '(3050, 0.8) — the long-run point', solution: [
          'Split: on the vertical, income is pinned at 3050; the price must come from AD\u2019s inverse read $P = 1000/(Y - 1800)$.',
          'Now, $P = 1000/(3050 - 1800) = 1000/1250 = 0.8$.',
          'So, the crossing is $(3050, 0.8)$.',
          'Check by forward read: AD at $P = 0.8$ gives $Y = 1800 + 1000/0.8 = 1800 + 1250 = 3050$ — back on the vertical, verified.',
          'Hence the long-run point is (3050, 0.8): full employment served at a price 20% below the short run\u2019s 1.',
        ] },
        { q: 'Compute world W\u2019s recessionary gap at the short-run equilibrium.', answer: '250 units of output (3050 − 2800)', solution: [
          'Split: the gap is defined as $Y_{FE} - Y_{SR}$ — full-employment output minus actual short-run output.',
          'Now, $Y_{FE} = 3050$ and $Y_{SR} = 2800$ (the AD × SRAS crossing).',
          'So, the gap is $3050 - 2800 = 250$.',
          'Check the ladder echo: 250 is exactly the income the Keynesian receipt later delivers ($4 \\times 62.5$) — the gap is precisely the slack money policy can close at the floor.',
          'Hence the recessionary gap is 250 units: the bread, clothes and machines the short run fails to bake.',
        ] },
        { q: 'Show that the Keynesian price floor $P = 1$ crosses AD at $(2800, 1)$ — the same point as the SRAS crossing.', answer: 'Y = 1800 + 1000/1 = 2800 — the same short-run point', solution: [
          'Split: the floor holds prices frozen at $P = 1$ at every income.',
          'Now, read AD at that price: $Y = 1800 + 1000/1 = 1800 + 1000 = 2800$.',
          'So, the floor crossing is $(2800, 1)$.',
          'Check agreement: SRAS at 2800 also charges 1 — so SRAS, the floor and AD all pass through one point.',
          'Hence the floor crossing is (2800, 1): the short-run equilibrium sits on the flat story and the graded story at once, by design.',
        ] },
      ] },
      { level: 'L4', questions: [
        { q: 'Trace the classical closure: from $(2800, 1)$ the economy slides along AD to the vertical AS. Give the end point and the percentage fall in $P$.', answer: 'Slide (2800, 1) → (3050, 0.8) along AD; P falls 20%', solution: [
          'Split: closure moves income toward $Y_{FE} = 3050$ ALONG the AD curve — demand is the track, adjustment is the engine.',
          'Now, the price at the end of the track is the inverse read: $P = 1000/(3050 - 1800) = 1000/1250 = 0.8$.',
          'So, the slide runs $(2800, 1) \\to (3050, 0.8)$, and the price fall is $(1 - 0.8)/1 = 0.2 = 20\\%$.',
          'Check the discipline: both endpoints satisfy AD ($1800 + 1000/1 = 2800$; $1800 + 1250 = 3050$) — the economy moved ON the curve, never off it; a movement, not a shift.',
          'Hence the closure slide is (2800, 1) → (3050, 0.8) with prices falling 20% — the gap heals itself through repricing, no policy required.',
        ], figures: [{ caption: 'The closure slide: from (2800, 1) the economy moves along AD to (3050, 0.8) — income +250, price −20%.', svg: macro5BSF1() }, { caption: 'The two-regime receipt bars: after the same ΔM = +250, the Keynesian receipt moves only Y (+250, ΔP = 0) and the classical receipt moves only P (+0.25 = +25%, ΔY = 0).', svg: macro5BSF3() }] },
        { q: 'The Keynesian receipt: money rises $M$ 1000 → 1250 while the floor holds $P = 1$. What happens to income?', answer: '+250: Y 2800 → 3050 at an unchanged P = 1 (ΔP = 0)', solution: [
          'Split: money shifts demand to $Y = 1800 + 1250/P$; the floor pins the price at 1.',
          'Now, read the new demand at the floor: $Y = 1800 + 1250/1 = 3050$.',
          'So, income rises $3050 - 2800 = +250$ while $\\Delta P = 0$ — output does all the work.',
          'Check the ladder: $M/P$ 1000 → 1250, $r$ 8 → 5.5, $I$ 350 → 412.5, and $4 \\times 62.5 = 250$ — every rung exact, landing on full employment.',
          'Hence the Keynesian receipt is +250 of income at a frozen price: the recessionary gap closes entirely on the floor.',
        ] },
        { q: 'The classical receipt: the same $\\Delta M = +250$ with income pinned at $Y_{FE} = 3050$. What happens to the long-run price?', answer: 'P_FE 0.8 → 1.0 (+25%), Y unchanged', solution: [
          'Split: with output pinned, the long-run price obeys $P_{FE} = M/(Y_{FE} - 1800) = M/1250$.',
          'Now, before: $P_{FE} = 1000/1250 = 0.8$; after: $P_{FE} = 1250/1250 = 1.0$.',
          'So, the price rises $1.0 - 0.8 = 0.2$, and $0.2/0.8 = 25\\%$ — the same slice as the money rise.',
          'Check the identity: $1250/1000 = 1.25$ and $1.0/0.8 = 1.25$ — proportional move for proportional money, exactly.',
          'Hence the classical receipt is P_FE 0.8 → 1.0 (+25%) with income unmoved — neutrality, the long-run verdict.',
        ] },
      ] },
      { level: 'L5', questions: [
        { q: 'Wage contracts reset: expected price $P^e$ rises from 1 to 1.25. Give the new SRAS line and the lift it applies at every income.', answer: 'P = 1.25 + (Y − 2800)/1600 — lifted +0.25 at every Y, slope unmoved', solution: [
          'Split: SRAS carries $P^e$ as its promised level; the anchor 2800 and the slope 1/1600 are untouched by the reset.',
          'Now, swap the level: the line becomes $P = 1.25 + (Y - 2800)/1600$.',
          'So, every row of the table gains exactly 0.25 — SRAS(2800) moves 1 → 1.25 and SRAS(3200) moves 1.25 → 1.5.',
          'Check the shift discipline: the LIFT is parallel — same slope, new level — the supply-side twin of 5.1\u2019s parallel AD shifts.',
          'Hence the new line is P = 1.25 + (Y − 2800)/1600: a +0.25 lift at every income, expectations doing the lifting.',
        ], figures: [{ caption: 'The expectations shift: Pᵉ 1 → 1.25 lifts SRAS₀ to SRAS₁ — a parallel +0.25 at every income, slope 1/1600 unmoved.', svg: macro5BSF2() }] },
        { q: 'The sticky-price wedge read: at $Y = 3200$, how far above the floor does SRAS sit — and why does the wedge exist at all?', answer: 'P = 1.25 — a wedge of +0.25 above the floor price 1', solution: [
          'Split: read the line at 3200: $P = 1 + (3200 - 2800)/1600$.',
          'Now, the wedge term is $400/1600 = 0.25$, so $P = 1.25$.',
          'So, the price sits 0.25 ABOVE the floor\u2019s 1 — that gap is the sticky-price wedge, made visible.',
          'Check the why: contracts freeze input wages, menu costs delay repricing, so pushing output past the anchor squeezes margins and firms pass a quarter-unit of price per 400-unit rung.',
          'Hence SRAS(3200) = 1.25, a +0.25 wedge above the floor — the measurable price of stickiness as the queue grows.',
        ] },
      ] },
      { level: 'L6', questions: [
        { q: 'Name the three crossings pinned in this lesson — SRAS × AD, floor × AD, vertical × AD — with full coordinates.', answer: '(2800, 1), (2800, 1) and (3050, 0.8) — two short-run crossings coincide, the long-run stands apart', solution: [
          'Split: three supply curves, three crossings with AD — take them in turn.',
          'Now, SRAS × AD: both curves pass through $(2800, 1)$ — SRAS charges 1 at the anchor and AD demands 2800 at $P = 1$.',
          'So, floor × AD: the floor holds $P = 1$ and AD at 1 gives $Y = 2800$ — the SAME point $(2800, 1)$, by design.',
          'And vertical × AD: $P = 1000/(3050 - 1800) = 1000/1250 = 0.8$, so $(3050, 0.8)$ — the long-run point.',
          'Hence the register pins (2800, 1) twice and (3050, 0.8) once: the 250 between the two income levels is the recessionary gap the next lesson prices in unemployment.',
        ] },
        { q: 'Prove the neutrality identity: with $Y_{FE}$ fixed, $P_{FE} = M/(Y_{FE} - 1800)$, so a 25% money rise forces a 25% price rise.', answer: 'P_FE = M/1250: 0.8 → 1.0 as M 1000 → 1250, Y_FE never moves', solution: [
          'Split: the long-run point sits where AD meets the vertical, so income equals $Y_{FE}$ and the price comes from AD\u2019s inverse read.',
          'Now, for general money $M$: $P_{FE} = M/(Y_{FE} - 1800)$, and with $Y_{FE} = 3050$ the divisor is $3050 - 1800 = 1250$.',
          'So, $P_{FE} = M/1250$ — the long-run price is money over a constant: proportional by construction.',
          'Check the numbers: $M = 1000 \\to P_{FE} = 0.8$; $M = 1250 \\to P_{FE} = 1.0$; and $1250/1000 = 1.0/0.8 = 1.25$ — the price ratio equals the money ratio, exact.',
          'Hence P_FE = M/(Y_FE − 1800) is the neutrality proof: money up 25% means prices up 25%, capacity untouched — the classical theorem, receipt and all.',
        ] },
      ] },
    ] },
  ],
}

export {}
