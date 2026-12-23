import type { Lesson } from '../../../src/data/library/types'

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


