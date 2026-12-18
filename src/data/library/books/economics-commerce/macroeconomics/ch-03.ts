import type { Chapter, Lesson } from '../../../types'

/**
 * Macroeconomics — chapter 3 "The Keynesian Cross" (CLOSED COMPLETE by
 * the EXAM-GAP LANE RUN 34, 2026-12-19 — the ALL-SUBJECTS rotation slot
 * 4: economics-commerce, the macro book's third exam-gap chapter; the
 * whole chapter as a five-lesson swarm, authored ORCHESTRATOR-SOLO per
 * the amendment-5 ladder after the swarm launches returned empty).
 *
 * The five lessons: 3.1 'The MPC Ledger' (macro301 — 60/60, 6,020+
 * words, 4 body + 6 solution figures; the consumption schedule
 * 120/270/420/480/570/720/870, APC glide 1.35→0.87, break-even 480,
 * key [0,0,0,1,4]); 3.2 'The Multiplier Geometry' (macro302 — 62/62,
 * 6,076 words, 4 + 6 figures; the rounds 60→14.24, the series sum 240,
 * k-ladder 2/2.5/4/5/10, E 1080→E′ 1320, the +60 wedge, key [3,3,3,4,2]);
 * 3.3 'The Thrift Paradox' (macro303 — 58/58, 6,043 words, 4 + 6
 * figures; the collapse −120 = 4×(−30), S pinned at 150, APS
 * 0.1389→0.15625, the classical boundary named, key [4,4,4,0,1]);
 * 3.4 'S and I Balance' (macro304 — 52/52, 6,112 words, 4 + 6 figures;
 * the two-gap census 20-short/30-over, ex-post identity vs ex-ante
 * condition, the I=190 shift → 1240, key [1,2,1,2,4]); 3.5 'The
 * Determination of Income and Employment' (macro305 — 52/52, 6,149
 * words, 5 + 6 figures; Y* 1080 below Yf 1200, the gap identity
 * 120 = 4×30, closure +30, the inflationary mirror 90/360, the
 * fixed-price boundary honest, key [2,3,2,0,2]).
 *
 * THE PIN REGISTER: docs/research/macro-ch03-wip/pin_check_macro301.py
 * (52/52 GREEN before any prose) pins every number the chapter prints
 * and the five quiz keys as pairwise distinct and library-fresh against
 * the live all-book census. Engine law held: verify-first, all five
 * engines green before assembly. The assembler keeps each seat's
 * prefixed helpers (macro3A..macro3E); the shipped lesson objects are
 * byte-pass-through from the parts.
 */


/**
 * part-macro301.ts — part file for MACROECONOMICS lesson 3.1
 * "The MPC Ledger" (EXAM-GAP LANE RUN 33, seat 33-a; the whole-chapter
 * swarm died empty nine launches, so the lesson is authored
 * ORCHESTRATOR-SOLO per the amendment-5 ladder, the run-5/13 precedent).
 *
 * The lesson: why consumption is the ledger of aggregate demand — the
 * consumption function's two parameters (the autonomous intercept a = 120
 * and the slope b = 0.75); the income schedule and the 45° geometry with
 * the break-even crossing at 480; MPC = 0.75 and MPS = 0.25 read from
 * every rung; the APC glide 1.35 → 0.87 and the APS mirror ladder; the
 * MPC + MPS = 1 and APC + APS = 1 identities derived; the exam corner.
 *
 * Pinned numbers (recomputed in v-macro301.ts): schedule
 * 0/200/400/480/600/800/1000 → C 120/270/420/480/570/720/870,
 * S −120/−70/−20/0/30/80/130; APC 1.35/1.05/1.00/0.95/0.90/0.87;
 * APS −0.35/−0.05/0/0.05/0.10/0.13; break-even 480 = 120/0.25.
 * Variant world V1 for exercises: a = 100, b = 0.8 → break-even 500,
 * C(250) = 300, APC 1.2, S(600) = 20.
 * Palette = macro3A (vivid warm table only); helpers prefixed macro3A so
 * sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (COMMON_SPEC warm-hue table — no blue/indigo)  */
/* ------------------------------------------------------------------ */
const macro3A = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff', inkOnPaper: '#1c1917', paper: '#fffdf5',
} as const
const macro3AFONT = 'system-ui, sans-serif'

/* ------------------------------------------------------------------ */
/* macro3A SVG helpers (plain text only inside <text> — no $, no TeX;  */
/* negatives use the Unicode minus U+2212; strokes >= 1.2)             */
/* ------------------------------------------------------------------ */
const r3A = (v: number): number => Math.round(v * 10) / 10

const macro3ASvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${r3A(w)} ${r3A(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${macro3AFONT}">${body}</svg>`

const macro3ATxt = (
  x: number, y: number, s: string,
  size = 12.5, color: string = macro3A.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${r3A(x)}" y="${r3A(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro3ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = macro3A.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r3A(x1)}" y1="${r3A(y1)}" x2="${r3A(x2)}" y2="${r3A(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro3ADot = (x: number, y: number, color: string = macro3A.ink, r = 3.4): string =>
  `<circle cx="${r3A(x)}" cy="${r3A(y)}" r="${r}" fill="${color}"/>`

const macro3ARect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${r3A(x)}" y="${r3A(y)}" width="${r3A(w)}" height="${r3A(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

const macro3AArrow = (x1: number, y1: number, x2: number, y2: number, color: string = macro3A.conn, w = 2.2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hl = 8
  const hx = x2 - hl * Math.cos(ang)
  const hy = y2 - hl * Math.sin(ang)
  const px = 3.6 * Math.sin(ang)
  const py = -3.6 * Math.cos(ang)
  const head = `${r3A(x2)},${r3A(y2)} ${r3A(hx + px)},${r3A(hy + py)} ${r3A(hx - px)},${r3A(hy - py)}`
  return `<line x1="${r3A(x1)}" y1="${r3A(y1)}" x2="${r3A(hx)}" y2="${r3A(hy)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${head}" fill="${color}"/>`
}

const macro3APill = (x: number, y: number, label: string, color: string = macro3A.teal, size = 10, fill: string = macro3A.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return `<rect x="${r3A(x)}" y="${r3A(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${color}" stroke-width="1.6"/>` +
    `<text x="${r3A(x + w / 2)}" y="${r3A(y + h / 2 + size * 0.36)}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600">${label}</text>`
}

const macro3ABadge = (cx: number, cy: number, digit: string, color: string = macro3A.mid): string =>
  `<circle cx="${r3A(cx)}" cy="${r3A(cy)}" r="9" fill="#fef3c7" stroke="${color}" stroke-width="2"/>` +
  `<text x="${r3A(cx)}" y="${r3A(cy + 3.9)}" font-size="11" fill="#1c1917" text-anchor="middle" font-weight="700">${digit}</text>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the consumption cross: C = 120 + 0.75Y against the 45° line    */
const macro3AFig1 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.56 * Y      // Y in [0,1000] → [70,630]
  const Yv = (v: number): number => 360 - 0.3 * v      // value [0,1000] → [360,60]
  p.push(macro3ARect(8, 8, 664, 404, macro3A.paper, macro3A.structure, 1.4, 10))
  p.push(macro3ATxt(340, 30, 'the consumption cross — C = 120 + 0.75Y against the 45° line', 13, macro3A.ink, 'middle', '700'))
  // gridlines + ticks
  for (const y of [200, 400, 600, 800, 1000]) {
    p.push(macro3ALine(X(y), 40, X(y), 360, macro3A.grid, 1.3, '2 5'))
    p.push(macro3ATxt(X(y), 376, String(y), 10.5, macro3A.tealInk))
  }
  p.push(macro3ATxt(60, 376, '0', 10.5, macro3A.tealInk))
  // axes
  p.push(macro3ALine(70, 40, 70, 360, macro3A.ink, 2))
  p.push(macro3ALine(70, 360, 630, 360, macro3A.ink, 2))
  p.push(macro3ATxt(88, 54, 'consumption C', 11.5, macro3A.ink, 'start', '700'))
  p.push(macro3ATxt(628, 394, 'income Y (₹ crore)', 11.5, macro3A.ink, 'end', '700'))
  // dissaving wedge tint (left of break-even, between C line and 45° line)
  p.push(`<polygon points="70,${r3A(Yv(120))} 338.8,${r3A(Yv(480))} 70,360" fill="${macro3A.tintB}" opacity="0.55"/>`)
  // the two lines
  p.push(macro3ALine(70, Yv(0), 630, Yv(1000), macro3A.teal, 2.2, '7 5'))
  p.push(macro3ALine(70, Yv(120), 630, Yv(870), macro3A.accent, 2.6))
  // labels with leaders, clear of both lines
  p.push(macro3ATxt(505, 78, '45° line (C = Y)', 11, macro3A.tealInk, 'middle', '700'))
  p.push(macro3ALine(508, 84, 543, 100, macro3A.tealInk, 1.2))
  p.push(macro3ATxt(158, 250, 'C = 120 + 0.75Y', 11.5, macro3A.accent, 'middle', '700'))
  p.push(macro3ALine(160, 256, 180, 278, macro3A.accent, 1.2))
  // dissaving + saving region labels
  p.push(macro3ATxt(168, 302, 'dissaving', 11, macro3A.warn, 'middle', '700'))
  p.push(macro3ATxt(522, 182, 'saving opens up', 11, macro3A.mid, 'middle', '700'))
  // break-even
  p.push(macro3ADot(338.8, Yv(480), macro3A.ink, 4))
  p.push(macro3ABadge(338.8, Yv(480) - 26, '1', macro3A.accent))
  p.push(macro3ATxt(430, 250, 'break-even: Y = 480', 11, macro3A.ink, 'start', '700'))
  p.push(macro3ALine(350, 226, 420, 244, macro3A.ink, 1.2))
  return macro3ASvg(680, 420, 'Consumption cross: the C = 120 + 0.75Y line against the 45 degree line, crossing at break-even income 480, dissaving region shaded to the left', p.join(''))
}

/* F2 — the MPC staircase: every 200 of income raises C by 150         */
const macro3AFig2 = (): string => {
  const p: string[] = []
  p.push(macro3ARect(8, 8, 664, 304, macro3A.paper, macro3A.structure, 1.4, 10))
  p.push(macro3ATxt(340, 30, 'the MPC staircase — every ΔY of 200 raises C by 150', 13, macro3A.ink, 'middle', '700'))
  const boxes = [
    { x: 60, yTop: 250, yt: 'Y = 200', ct: 'C = 270' },
    { x: 280, yTop: 160, yt: 'Y = 400', ct: 'C = 420' },
    { x: 500, yTop: 70, yt: 'Y = 600', ct: 'C = 570' },
  ]
  for (const b of boxes) {
    p.push(macro3ARect(b.x, b.yTop, 150, 56, macro3A.white, macro3A.structure, 2, 8))
    p.push(macro3ATxt(b.x + 75, b.yTop + 24, b.yt, 11.5, macro3A.ink, 'middle', '700'))
    p.push(macro3ATxt(b.x + 75, b.yTop + 44, b.ct, 11.5, macro3A.accent, 'middle', '700'))
  }
  // income arrows between boxes (amber) and consumption arrows (orange, below)
  p.push(macro3AArrow(214, 262, 276, 180, macro3A.conn, 2.2))
  p.push(macro3ATxt(243, 224, 'ΔY = 200', 11, macro3A.conn, 'middle', '700'))
  p.push(macro3AArrow(434, 172, 496, 90, macro3A.conn, 2.2))
  p.push(macro3ATxt(463, 134, 'ΔY = 200', 11, macro3A.conn, 'middle', '700'))
  p.push(macro3ATxt(243, 244, 'ΔC = 150', 11, macro3A.accent, 'middle', '700'))
  p.push(macro3ATxt(463, 154, 'ΔC = 150', 11, macro3A.accent, 'middle', '700'))
  p.push(macro3APill(196, 288, 'MPC = ΔC / ΔY = 150 / 200 = 0.75 at every rung', macro3A.mid, 11, macro3A.tintA))
  return macro3ASvg(680, 320, 'MPC staircase: income steps of 200 from 200 to 600 raise consumption from 270 to 570, each rung adding exactly 150, so MPC is 0.75 throughout', p.join(''))
}

/* F3 — the APC glide: the average propensity to consume falls         */
const macro3AFig3 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.56 * Y
  const Yv = (apc: number): number => 300 - (apc - 0.75) * (240 / 0.7)
  p.push(macro3ARect(8, 8, 664, 344, macro3A.paper, macro3A.structure, 1.4, 10))
  p.push(macro3ATxt(340, 30, 'the APC glide — the average falls as income grows', 13, macro3A.ink, 'middle', '700'))
  p.push(macro3ALine(70, 40, 70, 310, macro3A.ink, 2))
  p.push(macro3ALine(70, 310, 630, 310, macro3A.ink, 2))
  // break-even dashed at APC = 1
  p.push(macro3ALine(70, Yv(1), 630, Yv(1), macro3A.tealInk, 1.6, '7 5'))
  p.push(macro3ATxt(96, Yv(1) - 8, 'APC = 1.00 — the break-even level (Y = 480)', 11, macro3A.tealInk, 'start', '700'))
  const pts: Array<[number, number, string, number, number]> = [
    [200, 1.35, '1.35', 0, -14],
    [400, 1.05, '1.05', 26, 4],
    [480, 1.0, '1.00', 0, 22],
    [600, 0.95, '0.95', 30, 12],
    [800, 0.9, '0.90', 34, 8],
    [1000, 0.87, '0.87', -30, 14],
  ]
  const path = pts.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${r3A(X(pt[0]))} ${r3A(Yv(pt[1]))}`).join(' ')
  p.push(`<path d="${path}" fill="none" stroke="${macro3A.accent}" stroke-width="2.6" stroke-linecap="round"/>`)
  for (const [Y, apc, lbl, dx, dy] of pts) {
    p.push(macro3ADot(X(Y), Yv(apc), macro3A.accent, 3.6))
    p.push(macro3ATxt(X(Y) + dx, Yv(apc) + dy, lbl, 10.5, macro3A.ink, 'middle', '700'))
  }
  for (const y of [200, 400, 600, 800, 1000]) p.push(macro3ATxt(X(y), 326, String(y), 10.5, macro3A.tealInk))
  p.push(macro3ATxt(58, 326, '0', 10.5, macro3A.tealInk))
  p.push(macro3ATxt(628, 342, 'income Y (₹ crore)', 11.5, macro3A.ink, 'end', '700'))
  p.push(macro3ATxt(88, 54, 'APC', 11.5, macro3A.ink, 'start', '700'))
  return macro3ASvg(680, 360, 'APC glide: average propensity to consume falls from 1.35 at income 200 through 1.00 at the break-even 480 to 0.87 at income 1000', p.join(''))
}

/* F4 — the savings schedule: S = −120 + 0.25Y crosses zero at 480     */
const macro3AFig4 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.56 * Y
  const Yv = (s: number): number => 190 - s // S in [−150,150] → [340,40]
  p.push(macro3ARect(8, 8, 664, 344, macro3A.paper, macro3A.structure, 1.4, 10))
  p.push(macro3ATxt(340, 30, 'the savings schedule — S = −120 + 0.25Y turns positive at 480', 13, macro3A.ink, 'middle', '700'))
  p.push(macro3ALine(70, 40, 70, 320, macro3A.ink, 2))
  p.push(macro3ALine(70, 320, 630, 320, macro3A.ink, 2))
  p.push(macro3ALine(70, Yv(0), 630, Yv(0), macro3A.tealInk, 1.4, '7 5'))
  p.push(macro3ATxt(600, Yv(0) - 8, 'S = 0', 10.5, macro3A.tealInk, 'end', '700'))
  p.push(`<rect x="70" y="${r3A(Yv(0))}" width="560" height="${r3A(320 - Yv(0))}" fill="${macro3A.tintB}" opacity="0.4"/>`)
  p.push(macro3ALine(70, Yv(-120), 630, Yv(130), macro3A.accent, 2.6))
  p.push(macro3ATxt(170, 235, 'S < 0 — dissaving', 11, macro3A.warn, 'middle', '700'))
  p.push(macro3ATxt(480, 158, 'S > 0 — saving', 11, macro3A.mid, 'middle', '700'))
  p.push(macro3ADot(X(480), Yv(0), macro3A.ink, 4))
  p.push(macro3ABadge(X(480), Yv(0) + 26, '1', macro3A.accent))
  p.push(macro3ATxt(430, 268, 'break-even: S = 0 at Y = 480', 11, macro3A.ink, 'start', '700'))
  p.push(macro3ALine(348, 196, 420, 262, macro3A.ink, 1.2))
  for (const y of [200, 400, 600, 800, 1000]) {
    p.push(macro3ALine(X(y), 320, X(y), 326, macro3A.tealInk, 1.4))
    p.push(macro3ATxt(X(y), 342, String(y), 10.5, macro3A.tealInk))
  }
  p.push(macro3ATxt(58, 342, '0', 10.5, macro3A.tealInk))
  p.push(macro3ATxt(628, 358, 'income Y (₹ crore)', 11.5, macro3A.ink, 'end', '700'))
  p.push(macro3ATxt(88, 54, 'saving S', 11.5, macro3A.ink, 'start', '700'))
  return macro3ASvg(680, 360, 'Savings schedule: S equals minus 120 plus 0.25 times Y, negative until income 480 and rising to 130 at income 1000', p.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (exercises)                                        */
/* ------------------------------------------------------------------ */
const macro3ASF1 = (): string => {
  const p: string[] = []
  p.push(macro3ARect(6, 6, 328, 188, macro3A.paper, macro3A.structure, 1.4, 8))
  p.push(macro3ATxt(170, 26, 'the saving read at Y = 600', 12, macro3A.ink, 'middle', '700'))
  const bar = (y: number, w: number, label: string, fill: string, stroke: string, val: string) => {
    p.push(macro3ARect(60, y, w, 30, fill, stroke, 2, 5))
    p.push(macro3ATxt(64 + Math.min(w - 8, 150), y + 20, label, 11, macro3A.ink, 'start', '700'))
    p.push(macro3ATxt(60 + w + 10, y + 20, val, 11.5, macro3A.accent, 'start', '700'))
  }
  bar(46, 280, 'income Y', macro3A.white, macro3A.ink, '600')
  bar(90, 266, 'consumption C', macro3A.tintA, macro3A.conn, '570')
  bar(134, 14, '', macro3A.tintB, macro3A.accent, 'S = 30')
  p.push(macro3ATxt(84, 154, 'saving S (the thin sliver)', 11, macro3A.warn, 'start', '700'))
  p.push(macro3ALine(76, 146, 78, 156, macro3A.warn, 1.2))
  p.push(macro3ATxt(170, 182, 'S = Y − C = 600 − 570 = 30', 11.5, macro3A.ink, 'middle', '700'))
  return macro3ASvg(340, 200, 'At income 600 the bar splits into consumption 570 and saving 30', p.join(''))
}

const macro3ASF2 = (): string => {
  const p: string[] = []
  p.push(macro3ARect(6, 6, 328, 178, macro3A.paper, macro3A.structure, 1.4, 8))
  p.push(macro3ATxt(170, 26, 'the APC arrow read at Y = 800', 12, macro3A.ink, 'middle', '700'))
  p.push(macro3ARect(50, 44, 100, 34, macro3A.tintA, macro3A.conn, 2, 6))
  p.push(macro3ATxt(100, 66, 'C = 720', 11.5, macro3A.ink, 'middle', '700'))
  p.push(macro3ALine(50, 92, 150, 92, macro3A.ink, 2))
  p.push(macro3ARect(50, 100, 100, 34, macro3A.white, macro3A.ink, 2, 6))
  p.push(macro3ATxt(100, 122, 'Y = 800', 11.5, macro3A.ink, 'middle', '700'))
  p.push(macro3AArrow(160, 90, 204, 90, macro3A.conn, 2.2))
  p.push(macro3ATxt(258, 96, '0.90', 15, macro3A.accent, 'middle', '700'))
  p.push(macro3ATxt(170, 162, 'APC = C / Y = 720 / 800 = 0.90', 11.5, macro3A.ink, 'middle', '700'))
  return macro3ASvg(340, 190, 'APC at income 800 is consumption 720 over income 800, which is 0.90', p.join(''))
}

const macro3ASF3 = (): string => {
  const p: string[] = []
  p.push(macro3ARect(6, 6, 328, 188, macro3A.paper, macro3A.structure, 1.4, 8))
  p.push(macro3ATxt(170, 26, 'break-even zoom: C meets the 45° line', 12, macro3A.ink, 'middle', '700'))
  p.push(macro3ALine(40, 150, 290, 60, macro3A.tealInk, 2, '7 5'))
  p.push(macro3ALine(40, 166, 290, 106, macro3A.accent, 2.4))
  p.push(macro3ADot(165, 111, macro3A.ink, 4.4))
  p.push(macro3ATxt(165, 138, 'C = Y = 480', 11, macro3A.ink, 'middle', '700'))
  p.push(macro3ATxt(56, 46, '45° line', 10.5, macro3A.tealInk, 'start', '700'))
  p.push(macro3ATxt(56, 196, 'C line', 10.5, macro3A.accent, 'start', '700'))
  p.push(macro3ATxt(240, 40, 'left: C above Y (dissaving)', 10.5, macro3A.warn, 'end', '600'))
  p.push(macro3ATxt(296, 170, 'right: C below Y (saving)', 10.5, macro3A.mid, 'end', '600'))
  return macro3ASvg(340, 200, 'Zoom at the break-even point where the consumption line crosses the 45 degree line at income 480', p.join(''))
}

const macro3ASF4 = (): string => {
  const p: string[] = []
  p.push(macro3ARect(6, 6, 328, 168, macro3A.paper, macro3A.structure, 1.4, 8))
  p.push(macro3ATxt(170, 26, 'the ratio bars behind MPC', 12, macro3A.ink, 'middle', '700'))
  p.push(macro3ARect(60, 46, 200, 26, macro3A.white, macro3A.ink, 2, 5))
  p.push(macro3ATxt(66, 64, 'ΔY = 200', 11, macro3A.ink, 'start', '700'))
  p.push(macro3ARect(60, 86, 150, 26, macro3A.tintA, macro3A.conn, 2, 5))
  p.push(macro3ATxt(66, 104, 'ΔC = 150', 11, macro3A.ink, 'start', '700'))
  p.push(macro3ATxt(170, 140, 'MPC = 150 / 200 = 0.75', 11.5, macro3A.accent, 'middle', '700'))
  p.push(macro3ATxt(170, 158, 'MPS = 50 / 200 = 0.25', 11.5, macro3A.mid, 'middle', '700'))
  return macro3ASvg(340, 180, 'Ratio bars: the 150 consumption rise over the 200 income rise gives MPC 0.75, the remaining 50 gives MPS 0.25', p.join(''))
}

const macro3ASF5 = (): string => {
  const p: string[] = []
  p.push(macro3ARect(6, 6, 328, 188, macro3A.paper, macro3A.structure, 1.4, 8))
  p.push(macro3ATxt(170, 26, 'the V1 schedule strip (C = 100 + 0.8Y)', 12, macro3A.ink, 'middle', '700'))
  const rows = ['Y = 0 → C = 100', 'Y = 100 → C = 180', 'Y = 200 → C = 260', 'Y = 300 → C = 340', 'Y = 400 → C = 420', 'Y = 500 → C = 500']
  rows.forEach((r, i) => {
    const y = 44 + i * 23
    p.push(macro3ARect(40, y, 250, 19, i === 5 ? macro3A.tintA : macro3A.white, macro3A.structure, 1.2, 4))
    p.push(macro3ATxt(165, y + 14, r, 10.5, i === 5 ? macro3A.accent : macro3A.ink, 'middle', '600'))
  })
  p.push(macro3ATxt(170, 182, 'break-even at Y = 500 (C catches Y)', 11, macro3A.accent, 'middle', '700'))
  return macro3ASvg(340, 200, 'Variant schedule strip for C = 100 + 0.8Y reaching consumption 500 at income 500', p.join(''))
}

const macro3ASF6 = (): string => {
  const p: string[] = []
  p.push(macro3ARect(6, 6, 328, 168, macro3A.paper, macro3A.structure, 1.4, 8))
  p.push(macro3ATxt(170, 26, 'why APC + APS = 1 at every income', 12, macro3A.ink, 'middle', '700'))
  p.push(macro3ARect(40, 44, 120, 40, macro3A.tintA, macro3A.conn, 2, 6))
  p.push(macro3ATxt(100, 60, 'APC = C/Y', 11, macro3A.ink, 'middle', '700'))
  p.push(macro3ARect(180, 44, 120, 40, macro3A.white, macro3A.ink, 2, 6))
  p.push(macro3ATxt(240, 60, 'APS = S/Y', 11, macro3A.ink, 'middle', '700'))
  p.push(macro3AArrow(164, 64, 176, 64, macro3A.conn, 2))
  p.push(macro3AArrow(176, 84, 164, 84, macro3A.conn, 2))
  p.push(macro3ATxt(170, 112, 'C/Y + S/Y = (C + S)/Y = Y/Y = 1', 11.5, macro3A.accent, 'middle', '700'))
  p.push(macro3ATxt(170, 140, 'at Y = 800: 0.90 + 0.10 = 1', 11, macro3A.mid, 'middle', '700'))
  p.push(macro3ATxt(170, 158, 'APC > 1 below break-even, APS < 0', 10.5, macro3A.warn, 'middle', '600'))
  return macro3ASvg(340, 180, 'The identity APC plus APS equals 1 because consumption plus saving equals income, checked at income 800', p.join(''))
}

/* ------------------------------------------------------------------ */
/* THE LESSON                                                          */
/* ------------------------------------------------------------------ */


/**
 * part-macro302.ts — part file for MACROECONOMICS lesson 3.2
 * "The Multiplier Geometry" (EXAM-GAP LANE RUN 34, seat 34-b;
 * authored ORCHESTRATOR-SOLO per the amendment-5 ladder — the swarm
 * launches returned empty, the run-5/13/33 precedent).
 *
 * The lesson: one injection of spending propagates through the
 * consumption ledger into a many-round chain — the round-by-round
 * table (60, 45, 33.75, 25.3125, 18.984375, 14.23828125 …), the
 * geometric series that sums to ΔI/(1−b), the multiplier defined
 * k = 1/(1−MPC) = 1/MPS with the ladder 0.5→2, 0.6→2.5, 0.75→4,
 * 0.8→5, 0.9→10, the parallel AE shift read on the cross (E at 1080
 * to E′ at 1320, ΔY = 240 = 4×60, the +60 excess-demand wedge at the
 * old equilibrium), and the named NCERT cross-check pair.
 *
 * Pinned numbers (recomputed in v-macro302.ts): Y* = 1080; Y₁ = 1320;
 * ΔY = 240; rounds and partial sums as above; remainder after round 6
 * = 42.71484375; AD(1080) = 1140, excess 60; variant V2 a = 90,
 * b = 0.8, I = 110 → Y* = 1000, +50 → 1250, k = 5, rounds 50/40/32.
 * Palette = macro3B (vivid warm table only); helpers prefixed macro3B
 * so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (COMMON_SPEC warm-hue table — no blue/indigo)  */
/* ------------------------------------------------------------------ */
const macro3B = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff', inkOnPaper: '#1c1917', paper: '#fffdf5',
} as const
const macro3BFONT = 'system-ui, sans-serif'

/* ------------------------------------------------------------------ */
/* macro3B SVG helpers (plain text only inside <text> — no $, no TeX;  */
/* negatives use the Unicode minus U+2212; strokes >= 1.2)             */
/* ------------------------------------------------------------------ */
const r3B = (v: number): number => Math.round(v * 10) / 10

const macro3BSvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${r3B(w)} ${r3B(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${macro3BFONT}">${body}</svg>`

const macro3BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color: string = macro3B.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${r3B(x)}" y="${r3B(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro3BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = macro3B.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r3B(x1)}" y1="${r3B(y1)}" x2="${r3B(x2)}" y2="${r3B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro3BDot = (x: number, y: number, color: string = macro3B.ink, r = 3.4): string =>
  `<circle cx="${r3B(x)}" cy="${r3B(y)}" r="${r}" fill="${color}"/>`

const macro3BRect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${r3B(x)}" y="${r3B(y)}" width="${r3B(w)}" height="${r3B(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

const macro3BArrow = (x1: number, y1: number, x2: number, y2: number, color: string = macro3B.conn, w = 2.2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hl = 8
  const hx = x2 - hl * Math.cos(ang)
  const hy = y2 - hl * Math.sin(ang)
  const px = 3.6 * Math.sin(ang)
  const py = -3.6 * Math.cos(ang)
  const head = `${r3B(x2)},${r3B(y2)} ${r3B(hx + px)},${r3B(hy + py)} ${r3B(hx - px)},${r3B(hy - py)}`
  return `<line x1="${r3B(x1)}" y1="${r3B(y1)}" x2="${r3B(hx)}" y2="${r3B(hy)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${head}" fill="${color}"/>`
}

const macro3BPill = (x: number, y: number, label: string, color: string = macro3B.teal, size = 10, fill: string = macro3B.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return `<rect x="${r3B(x)}" y="${r3B(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${color}" stroke-width="1.6"/>` +
    `<text x="${r3B(x + w / 2)}" y="${r3B(y + h / 2 + size * 0.36)}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600">${label}</text>`
}

const macro3BBadge = (cx: number, cy: number, digit: string, color: string = macro3B.mid): string =>
  `<circle cx="${r3B(cx)}" cy="${r3B(cy)}" r="9" fill="#fef3c7" stroke="${color}" stroke-width="2"/>` +
  `<text x="${r3B(cx)}" y="${r3B(cy + 3.9)}" font-size="11" fill="#1c1917" text-anchor="middle" font-weight="700">${digit}</text>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the cross shift: AE₀ (intercept 270) to AE₁ (intercept 330)    */
const macro3BFig1 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3889 * Y      // Y in [0,1440] → [70,630]
  const Yv = (v: number): number => 350 - 0.2153 * v    // v in [0,1440] → [350,40]
  p.push(macro3BRect(8, 8, 664, 384, macro3B.paper, macro3B.structure, 1.4, 10))
  p.push(macro3BTxt(340, 30, 'the cross shift — a +60 injection moves AE up in parallel', 13, macro3B.ink, 'middle', '700'))
  p.push(macro3BLine(70, 40, 70, 350, macro3B.ink, 2))
  p.push(macro3BLine(70, 350, 630, 350, macro3B.ink, 2))
  // the 45 degree line
  p.push(macro3BLine(70, Yv(0), 630, Yv(1440), macro3B.tealInk, 1.8, '8 5'))
  p.push(macro3BTxt(120, Yv(60) - 10, '45° line', 11, macro3B.tealInk, 'start', '700'))
  // AE0 and AE1
  p.push(macro3BLine(70, Yv(270), 630, Yv(270 + 0.75 * 1440), macro3B.mid, 2.6))
  p.push(macro3BLine(70, Yv(330), 630, Yv(330 + 0.75 * 1440), macro3B.accent, 2.6))
  p.push(macro3BTxt(150, Yv(270) + 16, 'AE₀ (I = 150)', 11, macro3B.ink, 'start', '700'))
  p.push(macro3BTxt(110, Yv(330) - 8, 'AE₁ (I = 210)', 11, macro3B.accent, 'start', '700'))
  // equilibria
  p.push(macro3BDot(X(1080), Yv(1080), macro3B.ink, 4))
  p.push(macro3BBadge(X(1080) - 4, Yv(1080) + 24, '1', macro3B.accent))
  p.push(macro3BBadge(X(1320) - 24, Yv(1320) - 20, '2', macro3B.accent))
  p.push(macro3BDot(X(1320), Yv(1320), macro3B.accent, 4))
  p.push(macro3BTxt(X(1320) - 36, Yv(1320) + 30, 'E′ at (1320, 1320)', 11, macro3B.accent, 'start', '700'))
  // the wedge at the old Y*
  p.push(macro3BLine(X(1080), Yv(1140), X(1080), Yv(1080), macro3B.warn, 3))
  p.push(macro3BTxt(X(1080) + 8, Yv(1110) - 16, '+60', 11, macro3B.warn, 'start', '700'))
  // axis ticks
  for (const y of [1080, 1320]) p.push(macro3BTxt(X(y), 366, String(y), 10.5, macro3B.tealInk))
  p.push(macro3BTxt(64, 366, '0', 10.5, macro3B.tealInk))
  p.push(macro3BTxt(628, 384, 'income Y (₹ crore)', 11.5, macro3B.ink, 'end', '700'))
  p.push(macro3BTxt(88, 54, 'planned expenditure', 11.5, macro3B.ink, 'start', '700'))
  p.push(macro3BPill(420, 62, 'ΔY = 240 = 4 × 60', macro3B.conn, 11, macro3B.tintA))
  return macro3BSvg(680, 400, 'Cross shift: AE0 with intercept 270 and AE1 with intercept 330 rise in parallel, equilibria move from E at income 1080 to E prime at 1320, and a 60-unit excess demand wedge sits at the old equilibrium', p.join(''))
}

/* F2 — the rounds bars: 60, 45, 33.75, 25.31, 18.98, 14.24 decaying   */
const macro3BFig2 = (): string => {
  const p: string[] = []
  const rounds = [60, 45, 33.75, 25.31, 18.98, 14.24]
  p.push(macro3BRect(8, 8, 664, 336, macro3B.paper, macro3B.structure, 1.4, 10))
  p.push(macro3BTxt(340, 30, 'the spending rounds — each is 0.75 of the one before', 13, macro3B.ink, 'middle', '700'))
  const base = 292
  const scale = 1.9 // 60 → 114 px; the 240 limit rides above the bars
  rounds.forEach((v, i) => {
    const x = 90 + i * 88
    const h = v * scale
    p.push(macro3BRect(x, base - h, 56, h, i === 0 ? macro3B.accent : macro3B.mid, macro3B.ink, 1.2, 4))
    p.push(macro3BTxt(x + 28, base - h - 8, String(rounds[i]), 10.5, macro3B.ink, 'middle', '700'))
    p.push(macro3BTxt(x + 28, base + 16, `R${i + 1}`, 10.5, macro3B.tealInk, 'middle', '700'))
    if (i < rounds.length - 1) {
      p.push(macro3BTxt(x + 72, base - h - 22, '×0.75', 10.5, macro3B.conn, 'middle', '700'))
    }
  })
  p.push(macro3BLine(70, base, 630, base, macro3B.ink, 2))
  p.push(macro3BTxt(600, 310, 'round', 10.5, macro3B.tealInk, 'end', '700'))
  p.push(macro3BPill(232, 52, 'each round shrinks by MPC = 0.75, so the chain converges', macro3B.conn, 11, macro3B.tintA))
  p.push(macro3BTxt(90, 82, 'spending of round R1 = the injection ΔI = 60', 11, macro3B.ink, 'start', '700'))
  return macro3BSvg(680, 352, 'Rounds bars: the injection 60 is followed by 45, 33.75, 25.31, 18.98 and 14.24, every round 0.75 times the previous one, a decaying chain that converges', p.join(''))
}

/* F3 — the partial-sums staircase climbing toward the 240 asymptote   */
const macro3BFig3 = (): string => {
  const p: string[] = []
  const sums = [60, 105, 138.75, 164.06, 183.05, 197.29]
  p.push(macro3BRect(8, 8, 664, 336, macro3B.paper, macro3B.structure, 1.4, 10))
  p.push(macro3BTxt(340, 30, 'the partial sums climb the staircase to 240', 13, macro3B.ink, 'middle', '700'))
  const Yv = (v: number): number => 292 - v * 0.95  // 240 → 63.8
  p.push(macro3BLine(70, 40, 70, 292, macro3B.ink, 2))
  p.push(macro3BLine(70, 292, 630, 292, macro3B.ink, 2))
  // the 240 asymptote
  p.push(macro3BLine(70, Yv(240), 630, Yv(240), macro3B.warn, 1.8, '7 5'))
  p.push(macro3BTxt(626, Yv(240) - 8, 'total = 240', 11, macro3B.warn, 'end', '700'))
  // staircase
  const x0 = 110
  const step = 80
  let px = x0
  let py = Yv(0)
  sums.forEach((v, i) => {
    const nx = px + step
    const ny = Yv(v)
    p.push(macro3BLine(px, py, nx, py, macro3B.mid, 2.2))
    p.push(macro3BLine(nx, py, nx, ny, macro3B.accent, 2.2))
    p.push(macro3BDot(nx, ny, macro3B.accent, 3.6))
    p.push(macro3BTxt(nx + 6, ny - 8, String(sums[i]), 10.5, macro3B.ink, 'start', '700'))
    p.push(macro3BTxt(nx, 310, `R${i + 1}`, 10.5, macro3B.tealInk, 'middle', '700'))
    px = nx
    py = ny
  })
  p.push(macro3BTxt(70, 310, '0', 10.5, macro3B.tealInk, 'middle', '700'))
  p.push(macro3BTxt(90, 84, 'six rounds reach 197.29 — the remaining 42.71 trails in across later rounds', 11, macro3B.ink, 'start', '700'))
  p.push(macro3BTxt(88, 54, 'cumulative ΔY', 11.5, macro3B.ink, 'start', '700'))
  return macro3BSvg(680, 352, 'Partial sums staircase: cumulative income change climbs 60, 105, 138.75, 164.06, 183.05 and 197.29 toward the dashed total of 240', p.join(''))
}

/* F4 — the k-vs-MPC curve through the five ladder points              */
const macro3BFig4 = (): string => {
  const p: string[] = []
  const X = (m: number): number => 90 + (m - 0.4) * (540 / 0.55)  // m in [0.4,0.95]
  const Yv = (k: number): number => 300 - k * 25                  // k in [0,10]
  p.push(macro3BRect(8, 8, 664, 336, macro3B.paper, macro3B.structure, 1.4, 10))
  p.push(macro3BTxt(340, 30, 'the multiplier curve — k = 1/(1 − MPC) explodes as MPC nears 1', 13, macro3B.ink, 'middle', '700'))
  p.push(macro3BLine(70, 40, 70, 300, macro3B.ink, 2))
  p.push(macro3BLine(70, 300, 630, 300, macro3B.ink, 2))
  // curve through sampled points up to m = 0.9 (k = 10 — beyond, the curve exits the frame)
  const pts: string[] = []
  for (let m = 0.4; m <= 0.901; m += 0.02) pts.push(`${r3B(X(m))},${r3B(Yv(1 / (1 - m)))}`)
  p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${macro3B.accent}" stroke-width="2.8" stroke-linecap="round"/>`)
  const ladder: Array<[number, number, string]> = [
    [0.5, 2, 'k = 2'], [0.6, 2.5, 'k = 2.5'], [0.75, 4, 'k = 4'], [0.8, 5, 'k = 5'], [0.9, 10, 'k = 10'],
  ]
  ladder.forEach(([m, k, lbl], i) => {
    p.push(macro3BDot(X(m), Yv(k), macro3B.accent, 4))
    const leftSide = i === 2 || i === 3
    p.push(macro3BTxt(X(m) + (leftSide ? -10 : 8), Yv(k) - (leftSide ? 8 : 10), lbl, 10.5, macro3B.ink, leftSide ? 'end' : 'start', '700'))
    p.push(macro3BTxt(X(m), 316, String(m), 10.5, macro3B.tealInk, 'middle', '700'))
  })
  p.push(macro3BBadge(X(0.75) + 22, Yv(4) + 20, 'W', macro3B.conn))
  p.push(macro3BTxt(X(0.75) + 36, Yv(4) + 24, 'world W runs here', 11, macro3B.ink, 'start', '700'))
  p.push(macro3BTxt(64, 316, '0', 10.5, macro3B.tealInk))
  p.push(macro3BTxt(628, 332, 'MPC', 11.5, macro3B.ink, 'end', '700'))
  p.push(macro3BTxt(88, 54, 'multiplier k', 11.5, macro3B.ink, 'start', '700'))
  return macro3BSvg(680, 352, 'Multiplier curve: k equals 1 over 1 minus MPC, passing through k 2 at MPC 0.5, 2.5 at 0.6, 4 at 0.75, 5 at 0.8 and 10 at 0.9, rising steeply toward MPC 1', p.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (attached to exercise questions)                   */
/* ------------------------------------------------------------------ */

/* SF1 — the E → E′ read on the cross zoom                             */
const macro3BSF1 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 60 + (Y - 900) * 0.95
  const Yv = (v: number): number => 280 - (v - 900) * 0.36
  p.push(macro3BRect(8, 8, 664, 312, macro3B.paper, macro3B.structure, 1.4, 10))
  p.push(macro3BTxt(340, 30, 'the shift read on the cross: E → E′', 13, macro3B.ink, 'middle', '700'))
  p.push(macro3BLine(X(900), Yv(900), X(1500), Yv(1500), macro3B.tealInk, 1.8, '8 5'))
  p.push(macro3BLine(X(900), Yv(945), X(1500), Yv(1395), macro3B.mid, 2.4))
  p.push(macro3BLine(X(900), Yv(1005), X(1500), Yv(1455), macro3B.accent, 2.4))
  p.push(macro3BTxt(66, 300, '45°', 11, macro3B.tealInk, 'start', '700'))
  p.push(macro3BTxt(66, 240, 'AE₀', 11, macro3B.ink, 'start', '700'))
  p.push(macro3BTxt(66, 224, 'AE₁', 11, macro3B.accent, 'start', '700'))
  p.push(macro3BDot(X(1080), Yv(1080), macro3B.ink, 4))
  p.push(macro3BDot(X(1320), Yv(1320), macro3B.accent, 4))
  p.push(macro3BTxt(X(1080), 308, 'E (1080, 1080)', 11, macro3B.ink, 'middle', '700'))
  p.push(macro3BTxt(X(1320) + 8, Yv(1320) - 12, 'E′', 11, macro3B.accent, 'start', '700'))
  p.push(macro3BLine(X(1080), Yv(1080), X(1080), 296, macro3B.ink, 1.4, '5 4'))
  p.push(macro3BLine(X(1320), Yv(1320), X(1320), 296, macro3B.accent, 1.4, '5 4'))
  p.push(macro3BArrow(X(1080), 296, X(1320), 296, macro3B.conn, 2))
  p.push(macro3BTxt((X(1080) + X(1320)) / 2, 286, 'ΔY = 240', 11.5, macro3B.conn, 'middle', '700'))
  return macro3BSvg(680, 320, 'Zoom on the cross: the parallel AE lines cross the 45 degree line at E with income 1080 and at E prime with income 1320, a rise of 240', p.join(''))
}

/* SF2 — the wedge zoom at the old Y* = 1080                           */
const macro3BSF2 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 60 + (Y - 1020) * 4
  const Yv = (v: number): number => 260 - (v - 1000) * 1.1
  p.push(macro3BRect(8, 8, 664, 312, macro3B.paper, macro3B.structure, 1.4, 10))
  p.push(macro3BTxt(340, 30, 'the excess-demand wedge at the old equilibrium Y = 1080', 13, macro3B.ink, 'middle', '700'))
  p.push(macro3BLine(60, Yv(1020), 420, Yv(1110), macro3B.tealInk, 1.8, '8 5'))
  p.push(macro3BLine(60, Yv(1035), 420, Yv(1112.5), macro3B.mid, 2.4))
  p.push(macro3BLine(60, Yv(1095), 420, Yv(1162.5), macro3B.accent, 2.4))
  p.push(macro3BTxt(66, 296, '45°', 11, macro3B.tealInk, 'start', '700'))
  p.push(macro3BTxt(66, 236, 'AE₀', 11, macro3B.ink, 'start', '700'))
  p.push(macro3BTxt(66, 96, 'AE₁', 11, macro3B.accent, 'start', '700'))
  p.push(macro3BLine(X(1080), Yv(1140), X(1080), Yv(1080), macro3B.warn, 3))
  p.push(macro3BDot(X(1080), Yv(1080), macro3B.ink, 4))
  p.push(macro3BDot(X(1080), Yv(1140), macro3B.accent, 4))
  p.push(macro3BTxt(X(1080) + 12, Yv(1080) + 16, 'E at (1080, 1080)', 11, macro3B.ink, 'start', '700'))
  p.push(macro3BTxt(X(1080) + 12, Yv(1140) + 16, 'AD point (1080, 1140)', 11, macro3B.accent, 'start', '700'))
  p.push(macro3BTxt(X(1080) + 12, Yv(1110) + 4, '+60', 11.5, macro3B.warn, 'start', '700'))
  p.push(macro3BPill(60, 286, 'spending wanted 1140 against output 1080 — inventories drain, output expands', macro3B.warn, 10.5, macro3B.tintB))
  return macro3BSvg(680, 320, 'Wedge zoom at income 1080: the new AE line sits 60 above the old one, so demand 1140 exceeds output 1080 and inventories drain', p.join(''))
}

/* SF3 — the chain boxes: 60 → 45 → 33.75 → …                          */
const macro3BSF3 = (): string => {
  const p: string[] = []
  p.push(macro3BRect(8, 8, 664, 280, macro3B.paper, macro3B.structure, 1.4, 10))
  p.push(macro3BTxt(340, 30, 'the first three rounds of the chain', 13, macro3B.ink, 'middle', '700'))
  const boxes = [
    { x: 50, r: 'R1', v: 'spends 60' },
    { x: 250, r: 'R2', v: 'spends 45' },
    { x: 450, r: 'R3', v: 'spends 33.75' },
  ]
  boxes.forEach((b) => {
    p.push(macro3BRect(b.x, 110, 150, 74, macro3B.white, macro3B.structure, 2, 8))
    p.push(macro3BTxt(b.x + 75, 138, b.r, 11.5, macro3B.tealInk, 'middle', '700'))
    p.push(macro3BTxt(b.x + 75, 166, b.v, 11.5, macro3B.accent, 'middle', '700'))
  })
  p.push(macro3BArrow(200, 147, 250, 147, macro3B.conn, 2.2))
  p.push(macro3BTxt(225, 136, '×0.75', 10.5, macro3B.conn, 'middle', '700'))
  p.push(macro3BArrow(400, 147, 450, 147, macro3B.conn, 2.2))
  p.push(macro3BTxt(425, 136, '×0.75', 10.5, macro3B.conn, 'middle', '700'))
  p.push(macro3BTxt(625, 152, '…', 15, macro3B.ink, 'middle', '700'))
  p.push(macro3BPill(258, 226, '60 + 45 + 33.75 + 25.31 + … = 240', macro3B.conn, 11, macro3B.tintA))
  p.push(macro3BTxt(60, 260, 'every recipient re-spends three quarters of what it receives', 11, macro3B.ink, 'start', '700'))
  return macro3BSvg(680, 288, 'Chain boxes: round 1 spends 60, round 2 spends 45, round 3 spends 33.75, each 0.75 of the previous, continuing toward the 240 total', p.join(''))
}

/* SF4 — the k ladder pair: MPC 0.75 → k 4, MPC 0.8 → k 5              */
const macro3BSF4 = (): string => {
  const p: string[] = []
  p.push(macro3BRect(8, 8, 664, 340, macro3B.paper, macro3B.structure, 1.4, 10))
  p.push(macro3BTxt(340, 30, 'the same injection, two slopes: k at 0.75 vs 0.8', 13, macro3B.ink, 'middle', '700'))
  const base = 250
  const scale = 30
  p.push(macro3BRect(200, base - 4 * scale, 90, 4 * scale, macro3B.mid, macro3B.ink, 1.2, 4))
  p.push(macro3BTxt(245, base - 4 * scale - 8, 'k = 4', 11.5, macro3B.ink, 'middle', '700'))
  p.push(macro3BTxt(245, base + 20, 'MPC 0.75', 11, macro3B.tealInk, 'middle', '700'))
  p.push(macro3BRect(380, base - 5 * scale, 90, 5 * scale, macro3B.accent, macro3B.ink, 1.2, 4))
  p.push(macro3BTxt(425, base - 5 * scale - 8, 'k = 5', 11.5, macro3B.ink, 'middle', '700'))
  p.push(macro3BTxt(425, base + 20, 'MPC 0.8', 11, macro3B.tealInk, 'middle', '700'))
  p.push(macro3BLine(70, base, 630, base, macro3B.ink, 2))
  p.push(macro3BPill(198, 296, 'the same 60 injection lifts income 240 against 300', macro3B.conn, 11, macro3B.tintA))
  p.push(macro3BTxt(70, 60, 'k = 1/(1 − MPC): a fifth of extra saving leaks away each round in the 0.8 world', 11, macro3B.ink, 'start', '700'))
  return macro3BSvg(680, 348, 'Two bars: the multiplier is 4 at MPC 0.75 and 5 at MPC 0.8, so the same 60 injection raises income 240 versus 300', p.join(''))
}

/* SF5 — the V2 cross: a = 90, b = 0.8, I = 110 → Y* 1000 → 1250       */
const macro3BSF5 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.42 * Y
  const Yv = (v: number): number => 340 - 0.22 * v
  p.push(macro3BRect(8, 8, 664, 372, macro3B.paper, macro3B.structure, 1.4, 10))
  p.push(macro3BTxt(340, 30, 'variant world V2: C = 90 + 0.8Y, I = 110 → the shift', 13, macro3B.ink, 'middle', '700'))
  p.push(macro3BLine(70, 40, 70, 340, macro3B.ink, 2))
  p.push(macro3BLine(70, 340, 630, 340, macro3B.ink, 2))
  p.push(macro3BLine(70, Yv(0), X(1300), Yv(1300), macro3B.tealInk, 1.8, '8 5'))
  p.push(macro3BLine(70, Yv(200), X(1300), Yv(200 + 0.8 * 1300), macro3B.mid, 2.4))
  p.push(macro3BLine(70, Yv(250), X(1300), Yv(250 + 0.8 * 1300), macro3B.accent, 2.4))
  p.push(macro3BTxt(84, 300, 'AE₀ (a + I = 200)', 11, macro3B.ink, 'start', '700'))
  p.push(macro3BTxt(84, 268, 'AE₁ (a + I = 250)', 11, macro3B.accent, 'start', '700'))
  p.push(macro3BTxt(96, Yv(30) - 10, '45°', 11, macro3B.tealInk, 'start', '700'))
  p.push(macro3BDot(X(1000), Yv(1000), macro3B.ink, 4))
  p.push(macro3BTxt(500, 140, 'E (1000, 1000)', 11, macro3B.ink, 'start', '700'))
  p.push(macro3BDot(X(1250), Yv(1250), macro3B.accent, 4))
  p.push(macro3BTxt(X(1250) - 120, Yv(1250) - 12, 'E′ (1250, 1250)', 11, macro3B.accent, 'start', '700'))
  p.push(macro3BPill(380, 90, 'ΔY = 250 = 5 × 50', macro3B.conn, 10.5, macro3B.tintA))
  p.push(macro3BTxt(628, 358, 'income', 11.5, macro3B.ink, 'end', '700'))
  return macro3BSvg(680, 380, 'V2 cross: AE0 intercept 200 crosses 45 degrees at 1000, AE1 intercept 250 crosses at 1250, the multiplier 5 lifting income by 250', p.join(''))
}

/* SF6 — the series sum strip: segments sum to 240                     */
const macro3BSF6 = (): string => {
  const p: string[] = []
  p.push(macro3BRect(8, 8, 664, 300, macro3B.paper, macro3B.structure, 1.4, 10))
  p.push(macro3BTxt(340, 30, 'the geometric series as one stacked bar: 240 in total', 13, macro3B.ink, 'middle', '700'))
  const segs = [
    { v: 60, lbl: '60', name: 'R1', fill: macro3B.accent, txt: macro3B.white },
    { v: 45, lbl: '45', name: 'R2', fill: macro3B.mid, txt: macro3B.white },
    { v: 33.75, lbl: '33.75', name: 'R3', fill: macro3B.teal, txt: macro3B.white },
    { v: 25.31, lbl: '25.31', name: 'R4', fill: macro3B.sep, txt: macro3B.inkOnPaper },
    { v: 18.98, lbl: '18.98', name: 'R5', fill: macro3B.grid, txt: macro3B.inkOnPaper },
    { v: 14.24, lbl: '14.24', name: 'R6', fill: macro3B.tintB, txt: macro3B.inkOnPaper },
    { v: 42.71, lbl: '42.71', name: 'later', fill: macro3B.tintA, txt: macro3B.inkOnPaper },
  ]
  let x = 70
  const yTop = 140
  const hgt = 54
  const unit = 520 / 240
  for (const s of segs) {
    const w = s.v * unit
    p.push(macro3BRect(x, yTop, w, hgt, s.fill, macro3B.ink, 1.2, 3))
    p.push(macro3BTxt(x + w / 2, yTop + hgt / 2 + 4, s.lbl, 10.5, s.txt, 'middle', '700'))
    p.push(macro3BTxt(x + w / 2, yTop + hgt + 16, s.name, 10.5, macro3B.tealInk, 'middle', '700'))
    x += w
  }
  p.push(macro3BLine(70, 118, 590, 118, macro3B.conn, 1.6))
  p.push(macro3BTxt(330, 110, 'total ΔY = 240', 11.5, macro3B.conn, 'middle', '700'))
  p.push(macro3BTxt(70, 250, 'each segment is 0.75 of the one before — the tail shrinks forever and adds up to exactly 42.71 here', 11, macro3B.ink, 'start', '700'))
  return macro3BSvg(680, 300, 'Stacked bar: rounds 60, 45, 33.75, 25.31, 18.98, 14.24 and the later tail of 42.71 compose the total income change of 240', p.join(''))
}


/**
 * part-macro303.ts — part file for MACROECONOMICS lesson 3.3
 * "The Thrift Paradox" (EXAM-GAP LANE RUN 34, seat 34-c;
 * authored ORCHESTRATOR-SOLO per the amendment-5 ladder — the swarm
 * launches returned empty, the run-5/13/33 precedent).
 *
 * The lesson: thrift — a fall in autonomous consumption — runs the
 * multiplier machine of lesson 3.2 in reverse. On world W, a = 120
 * falls to 90 (Δa = −30) with I = 150 fixed: income collapses
 * 1080 → 960 (ΔY = −120 = 4 × (−30)) through the contraction rounds
 * −30, −22.5, −16.875, −12.65625, −9.4921875 …, while equilibrium
 * saving is PINNED at 150 = I at both equilibria (S′ = −90 + 0.25 × 960
 * = 150 = S*). The APS rises 150/1080 ≈ 0.1389 → 150/960 = 0.15625 —
 * income fell, saving did not. The saving schedule shifts UP 30 at
 * every income (30/60/110/160 at 480/600/800/1000 against the old
 * 0/30/80/130). The honest boundary: with autonomous investment the
 * paradox binds; an interest-elastic investment reply (the classical
 * answer) is named, not resolved. Variant V3: a = 140, b = 0.6,
 * I = 100 → Y* = 600; thrift Δa = −20 → Y′ = 550; k = 2.5; S pinned
 * at 100.
 *
 * Pinned numbers (recomputed in v-macro303.ts): Y* = 1080; Y′ = 960;
 * ΔY = −120 = k × (−30); S* = S′ = 150 = I; APS 0.1389 → 0.15625
 * (= 5/32); contraction rounds as above; the new S schedule rows;
 * V3's world. Palette = macro3C (vivid warm table only); helpers
 * prefixed macro3C so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (COMMON_SPEC warm-hue table — no blue/indigo)  */
/* ------------------------------------------------------------------ */
const macro3C = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff', inkOnPaper: '#1c1917', paper: '#fffdf5',
} as const
const macro3CFONT = 'system-ui, sans-serif'

/* ------------------------------------------------------------------ */
/* macro3C SVG helpers (plain text only inside <text> — no $, no TeX;  */
/* negatives use the Unicode minus U+2212; strokes >= 1.2)             */
/* ------------------------------------------------------------------ */
const r3C = (v: number): number => Math.round(v * 10) / 10

const macro3CSvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${r3C(w)} ${r3C(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${macro3CFONT}">${body}</svg>`

const macro3CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color: string = macro3C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${r3C(x)}" y="${r3C(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro3CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = macro3C.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r3C(x1)}" y1="${r3C(y1)}" x2="${r3C(x2)}" y2="${r3C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro3CDot = (x: number, y: number, color: string = macro3C.ink, r = 3.4): string =>
  `<circle cx="${r3C(x)}" cy="${r3C(y)}" r="${r}" fill="${color}"/>`

const macro3CRect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${r3C(x)}" y="${r3C(y)}" width="${r3C(w)}" height="${r3C(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

const macro3CArrow = (x1: number, y1: number, x2: number, y2: number, color: string = macro3C.conn, w = 2.2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hl = 8
  const hx = x2 - hl * Math.cos(ang)
  const hy = y2 - hl * Math.sin(ang)
  const px = 3.6 * Math.sin(ang)
  const py = -3.6 * Math.cos(ang)
  const head = `${r3C(x2)},${r3C(y2)} ${r3C(hx + px)},${r3C(hy + py)} ${r3C(hx - px)},${r3C(hy - py)}`
  return `<line x1="${r3C(x1)}" y1="${r3C(y1)}" x2="${r3C(hx)}" y2="${r3C(hy)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${head}" fill="${color}"/>`
}

const macro3CPill = (x: number, y: number, label: string, color: string = macro3C.teal, size = 10, fill: string = macro3C.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return `<rect x="${r3C(x)}" y="${r3C(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${color}" stroke-width="1.6"/>` +
    `<text x="${r3C(x + w / 2)}" y="${r3C(y + h / 2 + size * 0.36)}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600">${label}</text>`
}

const macro3CBadge = (cx: number, cy: number, digit: string, color: string = macro3C.mid): string =>
  `<circle cx="${r3C(cx)}" cy="${r3C(cy)}" r="9" fill="#fef3c7" stroke="${color}" stroke-width="2"/>` +
  `<text x="${r3C(cx)}" y="${r3C(cy + 3.9)}" font-size="11" fill="#1c1917" text-anchor="middle" font-weight="700">${digit}</text>`


/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the downward consumption shift: C₀ (a = 120) to C₁ (a = 90)    */
const macro3CFig1 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3889 * Y
  const Yv = (v: number): number => 350 - 0.2153 * v
  p.push(macro3CRect(8, 8, 664, 384, macro3C.paper, macro3C.structure, 1.4, 10))
  p.push(macro3CTxt(340, 30, 'the thrift shift — consumption falls 30 at every income', 13, macro3C.ink, 'middle', '700'))
  p.push(macro3CLine(70, 40, 70, 350, macro3C.ink, 2))
  p.push(macro3CLine(70, 350, 630, 350, macro3C.ink, 2))
  p.push(macro3CLine(70, Yv(0), 630, Yv(1440), macro3C.tealInk, 1.8, '8 5'))
  p.push(macro3CTxt(96, Yv(50) - 10, '45° line', 11, macro3C.tealInk, 'start', '700'))
  p.push(macro3CLine(70, Yv(120), 630, Yv(120 + 0.75 * 1440), macro3C.mid, 2.6))
  p.push(macro3CLine(70, Yv(90), 630, Yv(90 + 0.75 * 1440), macro3C.accent, 2.6))
  p.push(macro3CTxt(130, Yv(120) + 18, 'C₀ (a = 120)', 11, macro3C.ink, 'start', '700'))
  p.push(macro3CTxt(110, 300, 'C₁ (a = 90)', 11, macro3C.accent, 'start', '700'))
  p.push(macro3CDot(X(1080), Yv(1080), macro3C.ink, 4))
  p.push(macro3CBadge(X(1080) - 4, Yv(1080) + 24, '1', macro3C.accent))
  p.push(macro3CTxt(X(1080) - 40, Yv(1080) + 42, 'E at (1080, 1080)', 11, macro3C.ink, 'start', '700'))
  p.push(macro3CBadge(X(960) - 22, Yv(960) + 16, '2', macro3C.accent))
  p.push(macro3CDot(X(960), Yv(960), macro3C.accent, 4))
  p.push(macro3CTxt(X(960) - 132, Yv(960) - 12, 'E″ at (960, 960)', 11, macro3C.accent, 'start', '700'))
  p.push(macro3CPill(400, 62, 'ΔY = −120 = 4 × (−30)', macro3C.conn, 11, macro3C.tintA))
  for (const y of [960, 1080]) p.push(macro3CTxt(X(y), 366, String(y), 10.5, macro3C.tealInk))
  p.push(macro3CTxt(64, 366, '0', 10.5, macro3C.tealInk))
  p.push(macro3CTxt(628, 384, 'income Y (₹ crore)', 11.5, macro3C.ink, 'end', '700'))
  p.push(macro3CTxt(88, 54, 'consumption', 11.5, macro3C.ink, 'start', '700'))
  return macro3CSvg(680, 400, 'Thrift shift: the consumption line drops 30 from C0 with intercept 120 to C1 with intercept 90, and equilibrium moves from E at income 1080 to E double prime at 960', p.join(''))
}

/* F2 — the saving schedules shift UP 30; both crossings sit at 150     */
const macro3CFig2 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3889 * Y
  const Yv = (s: number): number => 300 - 0.7429 * (s + 150)
  p.push(macro3CRect(8, 8, 664, 384, macro3C.paper, macro3C.structure, 1.4, 10))
  p.push(macro3CTxt(340, 30, 'the saving schedules — S shifts up 30, but S = I at both crossings', 13, macro3C.ink, 'middle', '700'))
  p.push(macro3CLine(70, 40, 70, 320, macro3C.ink, 2))
  p.push(macro3CLine(70, 320, 630, 320, macro3C.ink, 2))
  p.push(macro3CLine(70, Yv(-120), X(1200), Yv(-120 + 0.25 * 1200), macro3C.mid, 2.4))
  p.push(macro3CLine(70, Yv(-90), X(1200), Yv(-90 + 0.25 * 1200), macro3C.accent, 2.4))
  p.push(macro3CLine(70, Yv(150), 600, Yv(150), macro3C.conn, 2.2))
  p.push(macro3CTxt(84, 276, 'S₀ (old: −120 + 0.25Y)', 11, macro3C.ink, 'start', '700'))
  p.push(macro3CTxt(84, 254, 'S₁ (new: −90 + 0.25Y)', 11, macro3C.accent, 'start', '700'))
  p.push(macro3CTxt(350, 49, 'I = 150', 11, macro3C.conn, 'middle', '700'))
  p.push(macro3CDot(X(1080), Yv(150), macro3C.ink, 4))
  p.push(macro3CDot(X(960), Yv(150), macro3C.accent, 4))
  p.push(macro3CPill(90, 60, 'both crossings save exactly 150 = I', macro3C.warn, 11, macro3C.tintA))
  p.push(macro3CTxt(X(480), 336, '480', 10.5, macro3C.tealInk))
  p.push(macro3CTxt(X(800), 336, '800', 10.5, macro3C.tealInk))
  p.push(macro3CTxt(X(960), 336, '960', 10.5, macro3C.accent, 'middle', '700'))
  p.push(macro3CTxt(X(1080), 350, '1080', 10.5, macro3C.ink, 'middle', '700'))
  p.push(macro3CTxt(64, 336, '0', 10.5, macro3C.tealInk))
  p.push(macro3CTxt(628, 372, 'income Y (₹ crore)', 11.5, macro3C.ink, 'end', '700'))
  p.push(macro3CTxt(88, 54, 'saving S', 11.5, macro3C.ink, 'start', '700'))
  return macro3CSvg(680, 400, 'Saving schedules: the thrift shift moves S up 30 at every income, and both the old and new schedules cross the flat investment line of 150, so equilibrium saving is unchanged', p.join(''))
}

/* F3 — the contraction bars: −30, −22.5, −16.875, −12.66, −9.49       */
const macro3CFig3 = (): string => {
  const p: string[] = []
  const rounds = [30, 22.5, 16.88, 12.66, 9.49]
  p.push(macro3CRect(8, 8, 664, 336, macro3C.paper, macro3C.structure, 1.4, 10))
  p.push(macro3CTxt(340, 30, 'the contraction rounds — each is 0.75 of the one before', 13, macro3C.ink, 'middle', '700'))
  const base = 120
  const scale = 2.2
  rounds.forEach((v, i) => {
    const x = 90 + i * 88
    const h = v * scale
    p.push(macro3CRect(x, base, 56, h, i === 0 ? macro3C.warn : macro3C.accent, macro3C.ink, 1.2, 4))
    p.push(macro3CTxt(x + 28, base + h + 14, `−${rounds[i]}`, 10.5, macro3C.ink, 'middle', '700'))
    p.push(macro3CTxt(x + 28, base - 10, `R${i + 1}`, 10.5, macro3C.tealInk, 'middle', '700'))
    if (i < rounds.length - 1) p.push(macro3CTxt(x + 72, base + 30, '×0.75', 10.5, macro3C.conn, 'middle', '700'))
  })
  p.push(macro3CLine(70, base, 630, base, macro3C.ink, 2))
  p.push(macro3CTxt(600, 106, 'income lost each round', 10.5, macro3C.tealInk, 'end', '700'))
  p.push(macro3CPill(210, 268, 'the rounds sum to −120 = 4 × (−30)', macro3C.warn, 11, macro3C.tintA))
  p.push(macro3CTxt(90, 236, 'the missing demand: round 1 removes 30 of spending, and every round after removes 0.75 of the last', 11, macro3C.ink, 'start', '700'))
  return macro3CSvg(680, 352, 'Contraction bars: income falls 30, then 22.5, 16.88, 12.66 and 9.49, each round 0.75 of the previous, the chain summing to a total fall of 120', p.join(''))
}

/* F4 — the APS pair: 0.1389 vs 0.15625 on a shared scale              */
const macro3CFig4 = (): string => {
  const p: string[] = []
  p.push(macro3CRect(8, 8, 664, 336, macro3C.paper, macro3C.structure, 1.4, 10))
  p.push(macro3CTxt(340, 30, 'the APS rises — same saving 150, smaller income', 13, macro3C.ink, 'middle', '700'))
  const base = 250
  const scale = 900
  p.push(macro3CRect(210, base - 0.1389 * scale, 100, 0.1389 * scale, macro3C.mid, macro3C.ink, 1.2, 4))
  p.push(macro3CTxt(260, base - 0.1389 * scale - 10, '0.1389', 11.5, macro3C.ink, 'middle', '700'))
  p.push(macro3CTxt(260, base + 22, 'Y = 1080', 11, macro3C.tealInk, 'middle', '700'))
  p.push(macro3CRect(390, base - 0.15625 * scale, 100, 0.15625 * scale, macro3C.warn, macro3C.ink, 1.2, 4))
  p.push(macro3CTxt(440, base - 0.15625 * scale - 10, '0.15625', 11.5, macro3C.ink, 'middle', '700'))
  p.push(macro3CTxt(440, base + 22, 'Y = 960', 11, macro3C.tealInk, 'middle', '700'))
  p.push(macro3CLine(70, base, 630, base, macro3C.ink, 2))
  p.push(macro3CBadge(340, base - 140, 'S', macro3C.conn))
  p.push(macro3CPill(200, 292, 'saving 150 in both — the average moves against the level', macro3C.conn, 11, macro3C.tintA))
  p.push(macro3CTxt(88, 60, 'APS = S/Y: income fell 120, saving did not move, so the ratio RISES', 11, macro3C.ink, 'start', '700'))
  return macro3CSvg(680, 352, 'APS columns: the average propensity to save rises from 0.1389 at income 1080 to 0.15625 at income 960 because the same saving of 150 sits on a smaller income', p.join(''))
}


/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (attached to exercise questions)                   */
/* ------------------------------------------------------------------ */

/* SF1 — the E → E″ collapse read on the cross zoom                    */
const macro3CSF1 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 60 + (Y - 850) * 1.0
  const Yv = (v: number): number => 280 - (v - 850) * 0.38
  p.push(macro3CRect(8, 8, 664, 312, macro3C.paper, macro3C.structure, 1.4, 10))
  p.push(macro3CTxt(340, 30, 'the collapse read on the cross: E → E″', 13, macro3C.ink, 'middle', '700'))
  p.push(macro3CLine(X(850), Yv(850), X(1350), Yv(1350), macro3C.tealInk, 1.8, '8 5'))
  p.push(macro3CLine(X(850), Yv(907.5), X(1350), Yv(1282.5), macro3C.mid, 2.4))
  p.push(macro3CLine(X(850), Yv(877.5), X(1350), Yv(1252.5), macro3C.accent, 2.4))
  p.push(macro3CTxt(66, 296, '45°', 11, macro3C.tealInk, 'start', '700'))
  p.push(macro3CTxt(66, 240, 'C₀ + I', 11, macro3C.ink, 'start', '700'))
  p.push(macro3CTxt(66, 222, 'C₁ + I', 11, macro3C.accent, 'start', '700'))
  p.push(macro3CDot(X(1080), Yv(1080), macro3C.ink, 4))
  p.push(macro3CDot(X(960), Yv(960), macro3C.accent, 4))
  p.push(macro3CTxt(X(1080) + 8, Yv(1080) - 12, 'E', 11, macro3C.ink, 'start', '700'))
  p.push(macro3CTxt(X(960) - 16, Yv(960) - 12, 'E″', 11, macro3C.accent, 'end', '700'))
  p.push(macro3CTxt(X(1080), 310, 'old crossing: income 1080', 10.5, macro3C.ink, 'middle', '700'))
  p.push(macro3CTxt(X(960), 288, 'new crossing: income 960', 10.5, macro3C.accent, 'middle', '700'))
  p.push(macro3CLine(X(1080), Yv(1080), X(1080), 296, macro3C.ink, 1.4, '5 4'))
  p.push(macro3CLine(X(960), Yv(960), X(960), 296, macro3C.accent, 1.4, '5 4'))
  p.push(macro3CArrow(X(1080), 296, X(960), 296, macro3C.conn, 2))
  p.push(macro3CTxt((X(1080) + X(960)) / 2, 288, 'ΔY = −120', 11.5, macro3C.conn, 'middle', '700'))
  return macro3CSvg(680, 320, 'Zoom on the cross: the thrift shift moves the crossing from E at income 1080 to E double prime at 960, an income fall of 120', p.join(''))
}

/* SF2 — both S crossings at 150: the pinning read                     */
const macro3CSF2 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3889 * Y
  const Yv = (s: number): number => 300 - 0.7429 * (s + 150)
  p.push(macro3CRect(8, 8, 664, 320, macro3C.paper, macro3C.structure, 1.4, 10))
  p.push(macro3CTxt(340, 30, 'the pinning read: S = I at BOTH equilibria', 13, macro3C.ink, 'middle', '700'))
  p.push(macro3CLine(70, 40, 70, 300, macro3C.ink, 2))
  p.push(macro3CLine(70, 300, 630, 300, macro3C.ink, 2))
  p.push(macro3CLine(70, Yv(-120), X(1200), Yv(180), macro3C.mid, 2.4))
  p.push(macro3CLine(70, Yv(-90), X(1200), Yv(210), macro3C.accent, 2.4))
  p.push(macro3CLine(70, Yv(150), 620, Yv(150), macro3C.conn, 2.2))
  p.push(macro3CTxt(150, 250, 'S₁ (new)', 11, macro3C.accent, 'start', '700'))
  p.push(macro3CTxt(80, 292, 'S₀ (old)', 11, macro3C.ink, 'start', '700'))
  p.push(macro3CTxt(150, 60, 'I = 150', 11, macro3C.conn, 'middle', '700'))
  p.push(macro3CDot(X(1080), Yv(150), macro3C.ink, 4))
  p.push(macro3CDot(X(960), Yv(150), macro3C.accent, 4))
  p.push(macro3CTxt(X(960), 316, '960', 10.5, macro3C.accent, 'middle', '700'))
  p.push(macro3CTxt(X(1080), 316, '1080', 10.5, macro3C.ink, 'middle', '700'))
  p.push(macro3CTxt(64, 316, '0', 10.5, macro3C.tealInk))
  p.push(macro3CTxt(628, 316, 'income', 11.5, macro3C.ink, 'end', '700'))
  return macro3CSvg(680, 328, 'Both saving schedules cross the flat investment line at saving 150, at incomes 1080 and 960 — equilibrium saving is pinned at 150 either way', p.join(''))
}

/* SF3 — the contraction chain boxes: −30 → −22.5 → −16.875            */
const macro3CSF3 = (): string => {
  const p: string[] = []
  p.push(macro3CRect(8, 8, 664, 280, macro3C.paper, macro3C.structure, 1.4, 10))
  p.push(macro3CTxt(340, 30, 'the first three rounds of the contraction', 13, macro3C.ink, 'middle', '700'))
  const boxes = [
    { x: 50, r: 'R1', v: '−30' },
    { x: 250, r: 'R2', v: '−22.5' },
    { x: 450, r: 'R3', v: '−16.875' },
  ]
  boxes.forEach((b) => {
    p.push(macro3CRect(b.x, 110, 150, 74, macro3C.white, macro3C.structure, 2, 8))
    p.push(macro3CTxt(b.x + 75, 138, b.r, 11.5, macro3C.tealInk, 'middle', '700'))
    p.push(macro3CTxt(b.x + 75, 166, b.v, 11.5, macro3C.warn, 'middle', '700'))
  })
  p.push(macro3CArrow(200, 147, 250, 147, macro3C.conn, 2.2))
  p.push(macro3CTxt(225, 136, '×0.75', 10.5, macro3C.conn, 'middle', '700'))
  p.push(macro3CArrow(400, 147, 450, 147, macro3C.conn, 2.2))
  p.push(macro3CTxt(425, 136, '×0.75', 10.5, macro3C.conn, 'middle', '700'))
  p.push(macro3CTxt(625, 152, '…', 15, macro3C.ink, 'middle', '700'))
  p.push(macro3CPill(258, 226, '−30 − 22.5 − 16.875 − … = −120', macro3C.warn, 11, macro3C.tintA))
  p.push(macro3CTxt(60, 260, 'every round removes three quarters of what the last removed', 11, macro3C.ink, 'start', '700'))
  return macro3CSvg(680, 288, 'Contraction chain: round 1 removes 30 of spending, round 2 removes 22.5, round 3 removes 16.875, the chain summing to a fall of 120', p.join(''))
}

/* SF4 — the along-the-schedule slide: the crossing slides on I = 150  */
const macro3CSF4 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3889 * Y
  const Yv = (s: number): number => 300 - 0.7429 * (s + 150)
  p.push(macro3CRect(8, 8, 664, 328, macro3C.paper, macro3C.structure, 1.4, 10))
  p.push(macro3CTxt(340, 30, 'the slide: the crossing travels ALONG I = 150', 13, macro3C.ink, 'middle', '700'))
  p.push(macro3CLine(70, 40, 70, 300, macro3C.ink, 2))
  p.push(macro3CLine(70, 300, 630, 300, macro3C.ink, 2))
  p.push(macro3CLine(70, Yv(-120), X(1100), Yv(155), macro3C.mid, 2.2, '9 5'))
  p.push(macro3CLine(70, Yv(-90), X(1100), Yv(185), macro3C.accent, 2.4))
  p.push(macro3CLine(70, Yv(150), 620, Yv(150), macro3C.conn, 2.4))
  p.push(macro3CTxt(80, 244, 'S₁ (after thrift)', 11, macro3C.accent, 'start', '700'))
  p.push(macro3CTxt(80, 294, 'S₀ (dashed, old)', 11, macro3C.ink, 'start', '700'))
  p.push(macro3CTxt(150, 60, 'I = 150', 11, macro3C.conn, 'middle', '700'))
  p.push(macro3CDot(X(1080), Yv(150), macro3C.ink, 4))
  p.push(macro3CDot(X(960), Yv(150), macro3C.accent, 4))
  p.push(macro3CArrow(X(1080) - 8, Yv(150) - 12, X(960) + 8, Yv(150) - 12, macro3C.warn, 2.2))
  p.push(macro3CTxt(330, 56, 'the crossing slides along I', 11, macro3C.warn, 'middle', '700'))
  p.push(macro3CTxt(X(960), 316, '960', 10.5, macro3C.accent, 'middle', '700'))
  p.push(macro3CTxt(X(1080), 316, '1080', 10.5, macro3C.ink, 'middle', '700'))
  p.push(macro3CTxt(64, 316, '0', 10.5, macro3C.tealInk))
  p.push(macro3CTxt(628, 316, 'income', 11.5, macro3C.ink, 'end', '700'))
  return macro3CSvg(680, 336, 'The saving schedule shifts up while investment stays at 150, so the equilibrium slides along the I line from income 1080 to income 960', p.join(''))
}

/* SF5 — the V3 cross: a = 140, b = 0.6, I = 100 → 600 → 550           */
const macro3CSF5 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.7 * Y
  const Yv = (v: number): number => 340 - 0.42 * v
  p.push(macro3CRect(8, 8, 664, 372, macro3C.paper, macro3C.structure, 1.4, 10))
  p.push(macro3CTxt(340, 30, 'variant world V3: C = 140 + 0.6Y → thrift Δa = −20', 13, macro3C.ink, 'middle', '700'))
  p.push(macro3CLine(70, 40, 70, 340, macro3C.ink, 2))
  p.push(macro3CLine(70, 340, 630, 340, macro3C.ink, 2))
  p.push(macro3CLine(70, Yv(0), X(700), Yv(700), macro3C.tealInk, 1.8, '8 5'))
  p.push(macro3CLine(70, Yv(240), X(700), Yv(240 + 0.6 * 700), macro3C.mid, 2.4))
  p.push(macro3CLine(70, Yv(220), X(700), Yv(220 + 0.6 * 700), macro3C.accent, 2.4))
  p.push(macro3CTxt(84, 296, 'AE₀ (240 + 0.6Y)', 11, macro3C.ink, 'start', '700'))
  p.push(macro3CTxt(84, 274, 'AE₁ (220 + 0.6Y)', 11, macro3C.accent, 'start', '700'))
  p.push(macro3CTxt(92, Yv(40) - 10, '45°', 11, macro3C.tealInk, 'start', '700'))
  p.push(macro3CDot(X(600), Yv(600), macro3C.ink, 4))
  p.push(macro3CTxt(X(600) + 10, Yv(600) + 20, 'E (600, 600)', 11, macro3C.ink, 'start', '700'))
  p.push(macro3CDot(X(550), Yv(550), macro3C.accent, 4))
  p.push(macro3CTxt(X(550) - 112, Yv(550) - 12, 'E″ (550, 550)', 11, macro3C.accent, 'start', '700'))
  p.push(macro3CPill(400, 88, 'ΔY = −50 = 2.5 × (−20)', macro3C.conn, 10.5, macro3C.tintA))
  p.push(macro3CTxt(628, 358, 'income', 11.5, macro3C.ink, 'end', '700'))
  return macro3CSvg(680, 380, 'V3 cross: AE0 intercept 240 crosses 45 degrees at 600, AE1 intercept 220 crosses at 550, the multiplier 2.5 pricing the 20-unit thrift fall', p.join(''))
}

/* SF6 — the APS pair mini-columns                                     */
const macro3CSF6 = (): string => {
  const p: string[] = []
  p.push(macro3CRect(8, 8, 664, 300, macro3C.paper, macro3C.structure, 1.4, 10))
  p.push(macro3CTxt(340, 30, 'the APS ledger: 150 over 1080 against 150 over 960', 13, macro3C.ink, 'middle', '700'))
  const base = 220
  const scale = 800
  p.push(macro3CRect(190, base - 0.1389 * scale, 110, 0.1389 * scale, macro3C.mid, macro3C.ink, 1.2, 4))
  p.push(macro3CTxt(245, base - 0.1389 * scale - 10, '150/1080 = 0.1389', 11, macro3C.ink, 'middle', '700'))
  p.push(macro3CTxt(245, base + 22, 'income 1080', 11, macro3C.tealInk, 'middle', '700'))
  p.push(macro3CRect(390, base - 0.15625 * scale, 110, 0.15625 * scale, macro3C.warn, macro3C.ink, 1.2, 4))
  p.push(macro3CTxt(445, base - 0.15625 * scale - 10, '150/960 = 0.15625', 11, macro3C.ink, 'middle', '700'))
  p.push(macro3CTxt(445, base + 22, 'income 960', 11, macro3C.tealInk, 'middle', '700'))
  p.push(macro3CLine(70, base, 630, base, macro3C.ink, 2))
  p.push(macro3CPill(190, 262, 'same numerator, smaller denominator — the ratio rises', macro3C.conn, 11, macro3C.tintA))
  return macro3CSvg(680, 300, 'APS pair: the ratio 150 over 1080 is 0.1389 and 150 over 960 is 0.15625, so the average propensity to save rises after thrift', p.join(''))
}


/**
 * part-macro304.ts — part file for MACROECONOMICS lesson 3.4
 * "S and I Balance" (EXAM-GAP LANE RUN 34, seat 34-d;
 * authored ORCHESTRATOR-SOLO per the amendment-5 ladder — the swarm
 * launches returned empty, the run-5/13/33 precedent).
 *
 * The lesson: the saving side of the cross. The saving function
 * S = −120 + 0.25Y (derived from C = 120 + 0.75Y) meets the flat
 * planned-investment line I = 150 at exactly Y* = 1080 — the same
 * economy 3.3 started from. BELOW the crossing, planned saving falls
 * short of planned investment (at Y = 1000: S 130 vs I 150, gap 20 →
 * unplanned inventory DEcumulation of 20 → output expands); ABOVE it,
 * saving overshoots (at Y = 1200: S 180 vs I 150, excess 30 → unplanned
 * inventory ACCUMULATION of 30 → output contracts). The ex-post identity
 * realized S ≡ realized I ALWAYS (unintended inventory investment
 * closes every gap) vs the ex-ante behavioral condition planned S =
 * planned I ONLY at equilibrium. A shift read from the saving side:
 * I 150 → 190 moves the crossing to 1240, ΔY = 160 = 4 × 40 — the
 * multiplier re-derived without the consumption schedule. The
 * leakage-injection census: S the only leak, I the only injection;
 * equilibrium ⟺ leakage = injection. Variant V4: S = −60 + 0.2Y,
 * I = 90 → Y* = 750; at Y = 600 planned S 60, gap 30; I = 110 → 850.
 *
 * Pinned numbers (recomputed in v-macro304.ts): Y* = 1080; gaps at
 * 1000/1080/1200; the I = 190 variant → 1240; V4's world. Palette =
 * macro3D (vivid warm table only); helpers prefixed macro3D so sibling
 * seats cannot collide.
 *
 * The lesson: thrift — a fall in autonomous consumption — runs the
 * multiplier machine of lesson 3.2 in reverse. On world W, a = 120
 * falls to 90 (Δa = −30) with I = 150 fixed: income collapses
 * 1080 → 960 (ΔY = −120 = 4 × (−30)) through the contraction rounds
 * −30, −22.5, −16.875, −12.65625, −9.4921875 …, while equilibrium
 * saving is PINNED at 150 = I at both equilibria (S′ = −90 + 0.25 × 960
 * = 150 = S*). The APS rises 150/1080 ≈ 0.1389 → 150/960 = 0.15625 —
 * income fell, saving did not. The saving schedule shifts UP 30 at
 * every income (30/60/110/160 at 480/600/800/1000 against the old
 * 0/30/80/130). The honest boundary: with autonomous investment the
 * paradox binds; an interest-elastic investment reply (the classical
 * answer) is named, not resolved. Variant V3: a = 140, b = 0.6,
 * I = 100 → Y* = 600; thrift Δa = −20 → Y′ = 550; k = 2.5; S pinned
 * at 100.
 *
 * Pinned numbers (recomputed in v-macro303.ts): Y* = 1080; Y′ = 960;
 * ΔY = −120 = k × (−30); S* = S′ = 150 = I; APS 0.1389 → 0.15625
 * (= 5/32); contraction rounds as above; the new S schedule rows;
 * V3's world. Palette = macro3D (vivid warm table only); helpers
 * prefixed macro3D so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (COMMON_SPEC warm-hue table — no blue/indigo)  */
/* ------------------------------------------------------------------ */
const macro3D = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff', inkOnPaper: '#1c1917', paper: '#fffdf5',
} as const
const macro3DFONT = 'system-ui, sans-serif'

/* ------------------------------------------------------------------ */
/* macro3D SVG helpers (plain text only inside <text> — no $, no TeX;  */
/* negatives use the Unicode minus U+2212; strokes >= 1.2)             */
/* ------------------------------------------------------------------ */
const r3D = (v: number): number => Math.round(v * 10) / 10

const macro3DSvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${r3D(w)} ${r3D(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${macro3DFONT}">${body}</svg>`

const macro3DTxt = (
  x: number, y: number, s: string,
  size = 12.5, color: string = macro3D.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${r3D(x)}" y="${r3D(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro3DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = macro3D.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r3D(x1)}" y1="${r3D(y1)}" x2="${r3D(x2)}" y2="${r3D(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro3DDot = (x: number, y: number, color: string = macro3D.ink, r = 3.4): string =>
  `<circle cx="${r3D(x)}" cy="${r3D(y)}" r="${r}" fill="${color}"/>`

const macro3DRect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${r3D(x)}" y="${r3D(y)}" width="${r3D(w)}" height="${r3D(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

const macro3DArrow = (x1: number, y1: number, x2: number, y2: number, color: string = macro3D.conn, w = 2.2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hl = 8
  const hx = x2 - hl * Math.cos(ang)
  const hy = y2 - hl * Math.sin(ang)
  const px = 3.6 * Math.sin(ang)
  const py = -3.6 * Math.cos(ang)
  const head = `${r3D(x2)},${r3D(y2)} ${r3D(hx + px)},${r3D(hy + py)} ${r3D(hx - px)},${r3D(hy - py)}`
  return `<line x1="${r3D(x1)}" y1="${r3D(y1)}" x2="${r3D(hx)}" y2="${r3D(hy)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${head}" fill="${color}"/>`
}

const macro3DPill = (x: number, y: number, label: string, color: string = macro3D.teal, size = 10, fill: string = macro3D.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return `<rect x="${r3D(x)}" y="${r3D(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${color}" stroke-width="1.6"/>` +
    `<text x="${r3D(x + w / 2)}" y="${r3D(y + h / 2 + size * 0.36)}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600">${label}</text>`
}

const macro3DBadge = (cx: number, cy: number, digit: string, color: string = macro3D.mid): string =>
  `<circle cx="${r3D(cx)}" cy="${r3D(cy)}" r="9" fill="#fef3c7" stroke="${color}" stroke-width="2"/>` +
  `<text x="${r3D(cx)}" y="${r3D(cy + 3.9)}" font-size="11" fill="#1c1917" text-anchor="middle" font-weight="700">${digit}</text>`



/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the S-I crossing: S = −120 + 0.25Y meets I = 150 at Y* = 1080  */
const macro3DFig1 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3889 * Y
  const Yv = (s: number): number => 300 - 0.7429 * (s + 150)
  p.push(macro3DRect(8, 8, 664, 384, macro3D.paper, macro3D.structure, 1.4, 10))
  p.push(macro3DTxt(340, 30, 'the saving side of the cross — S = I pins equilibrium income', 13, macro3D.ink, 'middle', '700'))
  p.push(macro3DLine(70, 40, 70, 320, macro3D.ink, 2))
  p.push(macro3DLine(70, 320, 630, 320, macro3D.ink, 2))
  p.push(macro3DLine(70, Yv(-120), X(1200), Yv(180), macro3D.mid, 2.4))
  p.push(macro3DLine(70, Yv(150), 620, Yv(150), macro3D.conn, 2.2))
  p.push(macro3DTxt(84, 262, 'S = −120 + 0.25Y', 11, macro3D.ink, 'start', '700'))
  p.push(macro3DTxt(150, 60, 'I = 150 (planned)', 11, macro3D.conn, 'middle', '700'))
  p.push(macro3DDot(X(1080), Yv(150), macro3D.ink, 4))
  p.push(macro3DBadge(X(1080) - 2, Yv(150) - 22, 'E', macro3D.accent))
  p.push(macro3DTxt(X(1080) + 8, Yv(150) + 22, 'E: S = I = 150 at Y = 1080', 11, macro3D.ink, 'start', '700'))
  // the gap bands at 1000 and 1200
  p.push(macro3DLine(X(1000), Yv(150), X(1000), Yv(130), macro3D.warn, 2.6))
  p.push(macro3DTxt(X(1000) - 6, Yv(140) - 4, '20 short', 10.5, macro3D.warn, 'end', '700'))
  p.push(macro3DLine(X(1200), Yv(150), X(1200), Yv(180), macro3D.accent, 2.6))
  p.push(macro3DTxt(X(1200) + 6, Yv(165) - 4, '30 over', 10.5, macro3D.accent, 'start', '700'))
  for (const y of [480, 800, 1000, 1080, 1200]) p.push(macro3DTxt(X(y), 336, String(y), 10.5, macro3D.tealInk))
  p.push(macro3DTxt(64, 336, '0', 10.5, macro3D.tealInk))
  p.push(macro3DTxt(628, 352, 'income Y (₹ crore)', 11.5, macro3D.ink, 'end', '700'))
  p.push(macro3DTxt(88, 54, 'saving / investment', 11.5, macro3D.ink, 'start', '700'))
  return macro3DSvg(680, 400, 'The saving schedule rises from minus 120 and crosses the flat planned investment line of 150 at income 1080; at income 1000 saving falls 20 short and at 1200 it runs 30 over', p.join(''))
}

/* F2 — the two-gap census zoom: 20 short at 1000, 30 over at 1200     */
const macro3DFig2 = (): string => {
  const p: string[] = []
  p.push(macro3DRect(8, 8, 664, 336, macro3D.paper, macro3D.structure, 1.4, 10))
  p.push(macro3DTxt(340, 30, 'the two-gap census — what the gaps do to inventories', 13, macro3D.ink, 'middle', '700'))
  const boxes = [
    { x: 60, t: 'Y = 1000', s1: 'planned S = 130', s2: 'planned I = 150', gap: 'gap: S short 20', act: 'inventories FALL 20', col: macro3D.warn, act2: 'output EXPANDS' },
    { x: 250, t: 'Y = 1080', s1: 'planned S = 150', s2: 'planned I = 150', gap: 'gap: zero', act: 'inventories steady', col: macro3D.mid, act2: 'output HOLDS' },
    { x: 440, t: 'Y = 1200', s1: 'planned S = 180', s2: 'planned I = 150', gap: 'gap: S over 30', act: 'inventories RISE 30', col: macro3D.accent, act2: 'output CONTRACTS' },
  ]
  boxes.forEach((b) => {
    p.push(macro3DRect(b.x, 66, 180, 210, macro3D.white, macro3D.structure, 1.6, 8))
    p.push(macro3DTxt(b.x + 90, 90, b.t, 12, macro3D.ink, 'middle', '700'))
    p.push(macro3DTxt(b.x + 90, 116, b.s1, 11, macro3D.ink, 'middle', '600'))
    p.push(macro3DTxt(b.x + 90, 138, b.s2, 11, macro3D.conn, 'middle', '600'))
    p.push(macro3DTxt(b.x + 90, 168, b.gap, 11, b.col, 'middle', '700'))
    p.push(macro3DTxt(b.x + 90, 196, b.act, 11, b.col, 'middle', '700'))
    p.push(macro3DTxt(b.x + 90, 224, b.act2, 11.5, b.col, 'middle', '700'))
    p.push(macro3DLine(b.x + 30, 148, b.x + 150, 148, macro3D.sep, 1.4))
    p.push(macro3DLine(b.x + 30, 208, b.x + 150, 208, macro3D.sep, 1.4))
  })
  p.push(macro3DArrow(240, 170, 250, 170, macro3D.mid, 2))
  p.push(macro3DArrow(430, 170, 440, 170, macro3D.mid, 2))
  p.push(macro3DPill(170, 296, 'unplanned inventory investment closes every gap — the arrow always points back to 1080', macro3D.conn, 11, macro3D.tintA))
  return macro3DSvg(680, 352, 'Two-gap census: at income 1000 saving runs 20 short so inventories fall and output expands; at 1080 the gap is zero and output holds; at 1200 saving runs 30 over so inventories rise and output contracts', p.join(''))
}

/* F3 — the injection shift: I 150 → 190 moves the crossing 1080 → 1240 */
const macro3DFig3 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3889 * Y
  const Yv = (s: number): number => 300 - 0.7429 * (s + 150)
  p.push(macro3DRect(8, 8, 664, 384, macro3D.paper, macro3D.structure, 1.4, 10))
  p.push(macro3DTxt(340, 30, 'a shift read from the saving side — I rises 40, income rises 160', 13, macro3D.ink, 'middle', '700'))
  p.push(macro3DLine(70, 40, 70, 320, macro3D.ink, 2))
  p.push(macro3DLine(70, 320, 630, 320, macro3D.ink, 2))
  p.push(macro3DLine(70, Yv(-120), X(1300), Yv(205), macro3D.mid, 2.4))
  p.push(macro3DLine(70, Yv(150), 620, Yv(150), macro3D.conn, 2.2))
  p.push(macro3DLine(70, Yv(190), 620, Yv(190), macro3D.accent, 2.2))
  p.push(macro3DTxt(84, Yv(-50) + 16, 'S = −120 + 0.25Y', 11, macro3D.ink, 'start', '700'))
  p.push(macro3DTxt(420, Yv(150) - 8, 'I = 150', 11, macro3D.conn, 'middle', '700'))
  p.push(macro3DTxt(430, Yv(190) + 16, 'I = 190', 11, macro3D.accent, 'middle', '700'))
  p.push(macro3DDot(X(1080), Yv(150), macro3D.ink, 4))
  p.push(macro3DDot(X(1240), Yv(190), macro3D.accent, 4))
  p.push(macro3DTxt(X(1080) + 6, Yv(150) + 20, 'old: 1080', 10.5, macro3D.ink, 'start', '700'))
  p.push(macro3DTxt(X(1240) - 6, Yv(190) + 20, 'new: 1240', 10.5, macro3D.accent, 'end', '700'))
  p.push(macro3DLine(X(1080), Yv(150), X(1080), 296, macro3D.ink, 1.3, '5 4'))
  p.push(macro3DLine(X(1240), Yv(190), X(1240), 296, macro3D.accent, 1.3, '5 4'))
  p.push(macro3DArrow(X(1080), 296, X(1240), 296, macro3D.conn, 2))
  p.push(macro3DTxt((X(1080) + X(1240)) / 2, 288, 'ΔY = 160 = 4 × 40', 11, macro3D.conn, 'middle', '700'))
  for (const y of [1080, 1240]) p.push(macro3DTxt(X(y), 336, String(y), 10.5, macro3D.tealInk))
  p.push(macro3DTxt(64, 336, '0', 10.5, macro3D.tealInk))
  p.push(macro3DTxt(628, 352, 'income Y (₹ crore)', 11.5, macro3D.ink, 'end', '700'))
  return macro3DSvg(680, 400, 'The investment line rises from 150 to 190 and the crossing slides along the saving schedule from income 1080 to 1240, an income gain of 160', p.join(''))
}

/* F4 — the two-sector circular flow: S the leak out, I the injection in */
const macro3DFig4 = (): string => {
  const p: string[] = []
  p.push(macro3DRect(8, 8, 664, 352, macro3D.paper, macro3D.structure, 1.4, 10))
  p.push(macro3DTxt(340, 30, 'the two-sector circular flow — one leak, one injection', 13, macro3D.ink, 'middle', '700'))
  p.push(macro3DRect(120, 110, 180, 90, macro3D.white, macro3D.structure, 2, 8))
  p.push(macro3DTxt(210, 148, 'HOUSEHOLDS', 12.5, macro3D.ink, 'middle', '700'))
  p.push(macro3DTxt(210, 172, 'own the factors, save S', 10.5, macro3D.ink, 'middle', '600'))
  p.push(macro3DRect(380, 110, 180, 90, macro3D.white, macro3D.structure, 2, 8))
  p.push(macro3DTxt(470, 148, 'FIRMS', 12.5, macro3D.ink, 'middle', '700'))
  p.push(macro3DTxt(470, 172, 'produce, invest I', 10.5, macro3D.ink, 'middle', '600'))
  p.push(macro3DArrow(300, 128, 380, 128, macro3D.mid, 2.6))
  p.push(macro3DTxt(340, 120, 'spending on output', 10.5, macro3D.ink, 'middle', '700'))
  p.push(macro3DArrow(380, 182, 300, 182, macro3D.conn, 2.6))
  p.push(macro3DTxt(340, 200, 'factor incomes', 10.5, macro3D.ink, 'middle', '700'))
  p.push(macro3DArrow(160, 200, 160, 268, macro3D.warn, 2.6))
  p.push(macro3DTxt(150, 240, 'S leaks out', 10.5, macro3D.warn, 'end', '700'))
  p.push(macro3DArrow(520, 268, 520, 200, macro3D.accent, 2.6))
  p.push(macro3DTxt(530, 240, 'I injects back', 10.5, macro3D.accent, 'start', '700'))
  p.push(macro3DLine(160, 268, 520, 268, macro3D.sep, 1.6, '7 5'))
  p.push(macro3DTxt(340, 288, 'the financial circuit', 10.5, macro3D.tealInk, 'middle', '700'))
  p.push(macro3DPill(180, 312, 'equilibrium ⟺ the leak (S) equals the injection (I)', macro3D.conn, 11, macro3D.tintA))
  return macro3DSvg(680, 360, 'Circular flow: spending runs from households to firms and incomes return; saving leaks out into the financial circuit and investment injects back, and equilibrium requires the leak to equal the injection', p.join(''))
}



/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (attached to exercise questions)                   */
/* ------------------------------------------------------------------ */

/* SF1 — the unplanned-inventory read at Y = 1000                      */
const macro3DSF1 = (): string => {
  const p: string[] = []
  p.push(macro3DRect(8, 8, 664, 300, macro3D.paper, macro3D.structure, 1.4, 10))
  p.push(macro3DTxt(340, 30, 'the inventory read at Y = 1000: demand outruns saving’s restraint', 13, macro3D.ink, 'middle', '700'))
  const bars = [
    { x: 160, v: 130, lbl: 'planned S = 130', col: macro3D.mid, txt: macro3D.white },
    { x: 400, v: 150, lbl: 'planned I = 150', col: macro3D.conn, txt: macro3D.white },
  ]
  const base = 220
  bars.forEach((b) => {
    p.push(macro3DRect(b.x, base - b.v, 110, b.v, b.col, macro3D.ink, 1.2, 4))
    p.push(macro3DTxt(b.x + 55, base - b.v - 10, b.lbl, 11, macro3D.ink, 'middle', '700'))
    p.push(macro3DTxt(b.x + 55, base - b.v / 2 + 4, String(b.v), 11.5, b.txt, 'middle', '700'))
  })
  p.push(macro3DLine(90, base, 580, base, macro3D.ink, 2))
  p.push(macro3DBadge(345, 150, '20', macro3D.warn))
  p.push(macro3DTxt(345, 122, 'the shortfall: inventories DECUMULATE 20', 11, macro3D.warn, 'middle', '700'))
  p.push(macro3DPill(150, 252, 'stocks drain — production rises — income expands toward 1080', macro3D.warn, 11, macro3D.tintB))
  return macro3DSvg(680, 308, 'At income 1000 planned saving of 130 falls 20 short of planned investment of 150, so inventories drain by 20 and output expands', p.join(''))
}

/* SF2 — the I = 190 crossing at 1240                                  */
const macro3DSF2 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3889 * Y
  const Yv = (s: number): number => 300 - 0.7429 * (s + 150)
  p.push(macro3DRect(8, 8, 664, 340, macro3D.paper, macro3D.structure, 1.4, 10))
  p.push(macro3DTxt(340, 30, 'the new crossing: I = 190 meets S at Y = 1240', 13, macro3D.ink, 'middle', '700'))
  p.push(macro3DLine(70, 40, 70, 300, macro3D.ink, 2))
  p.push(macro3DLine(70, 300, 630, 300, macro3D.ink, 2))
  p.push(macro3DLine(70, Yv(-120), X(1300), Yv(205), macro3D.mid, 2.4))
  p.push(macro3DLine(70, Yv(190), 620, Yv(190), macro3D.accent, 2.2))
  p.push(macro3DTxt(84, Yv(-40) + 18, 'S = −120 + 0.25Y', 11, macro3D.ink, 'start', '700'))
  p.push(macro3DTxt(430, Yv(190) + 16, 'I = 190', 11, macro3D.accent, 'middle', '700'))
  p.push(macro3DDot(X(1240), Yv(190), macro3D.accent, 4))
  p.push(macro3DTxt(X(1240) - 8, Yv(190) - 14, 'S = I = 190', 11, macro3D.accent, 'end', '700'))
  p.push(macro3DLine(X(1240), Yv(190), X(1240), 296, macro3D.accent, 1.3, '5 4'))
  p.push(macro3DTxt(X(1240), 312, '1240', 10.5, macro3D.accent, 'middle', '700'))
  p.push(macro3DTxt(64, 312, '0', 10.5, macro3D.tealInk))
  p.push(macro3DTxt(628, 312, 'income', 11.5, macro3D.ink, 'end', '700'))
  p.push(macro3DPill(90, 60, 'solve −120 + 0.25Y = 190: 0.25Y = 310 → Y = 1240', macro3D.conn, 11, macro3D.tintA))
  return macro3DSvg(680, 348, 'The investment line at 190 crosses the saving schedule at income 1240 where saving equals 190', p.join(''))
}

/* SF3 — the two-gap bars at 1000 and 1200 (two panels)                */
const macro3DSF3 = (): string => {
  const p: string[] = []
  p.push(macro3DRect(8, 8, 664, 300, macro3D.paper, macro3D.structure, 1.4, 10))
  p.push(macro3DTxt(340, 30, 'the two gaps side by side: 20 short, 30 over', 13, macro3D.ink, 'middle', '700'))
  const base = 240
  // panel A: Y = 1000
  p.push(macro3DRect(60, 48, 260, 210, macro3D.white, macro3D.structure, 1.4, 8))
  p.push(macro3DTxt(190, 70, 'Y = 1000', 11.5, macro3D.ink, 'middle', '700'))
  p.push(macro3DRect(100, base - 110.5, 70, 110.5, macro3D.mid, macro3D.ink, 1.2, 4))
  p.push(macro3DTxt(135, base - 120.5, 'S = 130', 11, macro3D.ink, 'middle', '700'))
  p.push(macro3DRect(220, base - 127.5, 70, 127.5, macro3D.conn, macro3D.ink, 1.2, 4))
  p.push(macro3DTxt(255, base - 137.5, 'I = 150', 11, macro3D.ink, 'middle', '700'))
  p.push(macro3DBadge(195, 160, '20', macro3D.warn))
  p.push(macro3DTxt(190, 274, 'saving 20 short — output expands', 10.5, macro3D.warn, 'middle', '700'))
  p.push(macro3DLine(80, base, 300, base, macro3D.ink, 1.6))
  // panel B: Y = 1200
  p.push(macro3DRect(360, 48, 260, 210, macro3D.white, macro3D.structure, 1.4, 8))
  p.push(macro3DTxt(490, 70, 'Y = 1200', 11.5, macro3D.ink, 'middle', '700'))
  p.push(macro3DRect(400, base - 153, 70, 153, macro3D.accent, macro3D.ink, 1.2, 4))
  p.push(macro3DTxt(435, base - 163, 'S = 180', 11, macro3D.ink, 'middle', '700'))
  p.push(macro3DRect(520, base - 127.5, 70, 127.5, macro3D.conn, macro3D.ink, 1.2, 4))
  p.push(macro3DTxt(555, base - 137.5, 'I = 150', 11, macro3D.ink, 'middle', '700'))
  p.push(macro3DBadge(495, 160, '30', macro3D.accent))
  p.push(macro3DTxt(490, 274, 'saving 30 over — output contracts', 10.5, macro3D.accent, 'middle', '700'))
  p.push(macro3DLine(380, base, 600, base, macro3D.ink, 1.6))
  p.push(macro3DPill(150, 286, 'both gaps resolve toward 1080 — inventories close them', macro3D.conn, 11, macro3D.tintA))
  return macro3DSvg(680, 316, 'Two panels: at income 1000 saving 130 sits 20 under investment 150; at 1200 saving 180 stands 30 over investment 150', p.join(''))
}

/* SF4 — the circular flow chip                                        */
const macro3DSF4 = (): string => {
  const p: string[] = []
  p.push(macro3DRect(8, 8, 664, 260, macro3D.paper, macro3D.structure, 1.4, 10))
  p.push(macro3DTxt(340, 30, 'the loop at equilibrium: leak = injection = 150', 13, macro3D.ink, 'middle', '700'))
  p.push(macro3DRect(140, 90, 160, 70, macro3D.white, macro3D.structure, 2, 8))
  p.push(macro3DTxt(220, 130, 'HOUSEHOLDS', 11.5, macro3D.ink, 'middle', '700'))
  p.push(macro3DRect(380, 90, 160, 70, macro3D.white, macro3D.structure, 2, 8))
  p.push(macro3DTxt(460, 130, 'FIRMS', 11.5, macro3D.ink, 'middle', '700'))
  p.push(macro3DArrow(300, 108, 380, 108, macro3D.mid, 2.4))
  p.push(macro3DTxt(340, 100, 'spending', 10.5, macro3D.ink, 'middle', '700'))
  p.push(macro3DArrow(380, 142, 300, 142, macro3D.conn, 2.4))
  p.push(macro3DTxt(340, 158, 'incomes', 10.5, macro3D.ink, 'middle', '700'))
  p.push(macro3DArrow(170, 160, 170, 214, macro3D.warn, 2.4))
  p.push(macro3DTxt(160, 192, 'S = 150', 10.5, macro3D.warn, 'end', '700'))
  p.push(macro3DArrow(510, 214, 510, 160, macro3D.accent, 2.4))
  p.push(macro3DTxt(520, 192, 'I = 150', 10.5, macro3D.accent, 'start', '700'))
  p.push(macro3DLine(170, 214, 510, 214, macro3D.sep, 1.4, '7 5'))
  p.push(macro3DPill(220, 228, 'any imbalance changes INCOME until the loop balances', macro3D.conn, 11, macro3D.tintA))
  return macro3DSvg(680, 268, 'Circular flow chip: saving of 150 leaks out of the household-firm loop and investment of 150 injects back, the balance that holds income at 1080', p.join(''))
}

/* SF5 — the V4 crossing: S = −60 + 0.2Y meets I = 90 at 750           */
const macro3DSF5 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.45 * Y
  const Yv = (s: number): number => 280 - 1.05 * s
  p.push(macro3DRect(8, 8, 664, 340, macro3D.paper, macro3D.structure, 1.4, 10))
  p.push(macro3DTxt(340, 30, 'variant world V4: S = −60 + 0.2Y, I = 90 → Y* = 750', 13, macro3D.ink, 'middle', '700'))
  p.push(macro3DLine(70, 40, 70, 280, macro3D.ink, 2))
  p.push(macro3DLine(70, 280, 630, 280, macro3D.ink, 2))
  p.push(macro3DLine(70, Yv(-60), X(1000), Yv(140), macro3D.mid, 2.4))
  p.push(macro3DLine(70, Yv(90), 620, Yv(90), macro3D.conn, 2.2))
  p.push(macro3DTxt(84, Yv(-20) + 16, 'S = −60 + 0.2Y', 11, macro3D.ink, 'start', '700'))
  p.push(macro3DTxt(540, Yv(90) - 8, 'I = 90', 11, macro3D.conn, 'middle', '700'))
  p.push(macro3DDot(X(750), Yv(90), macro3D.ink, 4))
  p.push(macro3DTxt(X(750) + 8, Yv(90) + 18, 'S = I = 90 at 750', 11, macro3D.ink, 'start', '700'))
  p.push(macro3DLine(X(750), Yv(90), X(750), 280, macro3D.ink, 1.3, '5 4'))
  p.push(macro3DTxt(X(750), 296, '750', 10.5, macro3D.tealInk, 'middle', '700'))
  p.push(macro3DPill(90, 56, 'check: −60 + 0.2 × 750 = 90 = I', macro3D.conn, 11, macro3D.tintA))
  p.push(macro3DTxt(628, 296, 'income', 11.5, macro3D.ink, 'end', '700'))
  return macro3DSvg(680, 348, 'V4 cross: the saving schedule from minus 60 crosses the investment line of 90 at income 750', p.join(''))
}

/* SF6 — the ex-post identity strip                                    */
const macro3DSF6 = (): string => {
  const p: string[] = []
  p.push(macro3DRect(8, 8, 664, 280, macro3D.paper, macro3D.structure, 1.4, 10))
  p.push(macro3DTxt(340, 30, 'ex-post vs ex-ante: the identity and the condition', 13, macro3D.ink, 'middle', '700'))
  const rows = [
    { y: 70, t: 'AT Y = 1000 (off equilibrium)', s: 'planned S 130 ≠ planned I 150', u: 'unplanned I = −20 → realized S 130 = realized I 130' },
    { y: 130, t: 'AT Y = 1080 (equilibrium)', s: 'planned S 150 = planned I 150', u: 'unplanned I = 0 → realized S 150 = realized I 150' },
    { y: 190, t: 'AT Y = 1200 (off equilibrium)', s: 'planned S 180 ≠ planned I 150', u: 'unplanned I = +30 → realized S 180 = realized I 180' },
  ]
  rows.forEach((r) => {
    p.push(macro3DRect(50, r.y - 22, 564, 44, macro3D.white, macro3D.structure, 1.4, 6))
    p.push(macro3DTxt(60, r.y - 4, r.t, 10.5, macro3D.tealInk, 'start', '700'))
    p.push(macro3DTxt(60, r.y + 14, r.s + '  |  ' + r.u, 10.5, macro3D.ink, 'start', '600'))
  })
  p.push(macro3DPill(150, 240, 'realized S ≡ realized I ALWAYS; planned S = planned I ONLY at 1080', macro3D.conn, 11, macro3D.tintA))
  return macro3DSvg(680, 288, 'Identity strip: off equilibrium planned saving differs from planned investment but realized saving always equals realized investment through unplanned inventory investment', p.join(''))
}


/**
 * part-macro305.ts — part file for MACROECONOMICS lesson 3.5
 * "The Determination of Income and Employment" (EXAM-GAP LANE RUN 34,
 * seat 34-e; authored ORCHESTRATOR-SOLO per the amendment-5 ladder —
 * the swarm launches returned empty, the run-5/13/33 precedent).
 *
 * The lesson: the full determination story and the gap pair. The cross
 * assembles (AD = C + I against the 45° line; E at 1080) and lands
 * BELOW full employment Yf = 1200 — the Keynesian boundary case where
 * involuntary unemployment exists AT equilibrium. AD(Yf) = 1170, so
 * the DEFLECTIONARY (recessionary) gap is 30 measured at Yf; the
 * income shortfall is 120 = 4 × 30 (the two measures tie by the
 * multiplier). Closure: ΔI = +30 lands income exactly on 1200. The
 * inflationary mirror: I = 270 → Y = 1560; AD(Yf) = 1290, the
 * INFLATIONARY gap is 90, the overshoot 360 = 4 × 90; closure
 * ΔI = −90. The inventory arrows match lesson 3.4 (AD(1000) = 1020 →
 * stocks fall 20; AD(1200) = 1170 → stocks rise 30). The fixed-price +
 * excess-capacity assumption is named as the model's boundary;
 * classical vs Keynesian named honestly; the gap pair as the policy
 * register. Variants V5 (a = 100, b = 0.8, I = 140 → Y* 1200; Yf =
 * 1500; AD(Yf) = 1440; gap 60; income 300 = 5 × 60; closure +60) and
 * V6 (I = 260 → Y 1800; AD(Yf) = 1560; excess 60; overshoot 300;
 * closure −60).
 *
 * Pinned numbers (recomputed in v-macro305.ts): Y* = 1080; Yf = 1200;
 * AD(Yf) = 1170; gap pair 30/120; inflationary 90/360; the two
 * closures; V5+V6 worlds. Palette = macro3E (vivid warm table only);
 * helpers prefixed macro3E so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (COMMON_SPEC warm-hue table — no blue/indigo)  */
/* ------------------------------------------------------------------ */
const macro3E = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff', inkOnPaper: '#1c1917', paper: '#fffdf5',
} as const
const macro3EFONT = 'system-ui, sans-serif'

/* ------------------------------------------------------------------ */
/* macro3E SVG helpers (plain text only inside <text> — no $, no TeX;  */
/* negatives use the Unicode minus U+2212; strokes >= 1.2)             */
/* ------------------------------------------------------------------ */
const r3E = (v: number): number => Math.round(v * 10) / 10

const macro3ESvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${r3E(w)} ${r3E(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${macro3EFONT}">${body}</svg>`

const macro3ETxt = (
  x: number, y: number, s: string,
  size = 12.5, color: string = macro3E.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${r3E(x)}" y="${r3E(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro3ELine = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = macro3E.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r3E(x1)}" y1="${r3E(y1)}" x2="${r3E(x2)}" y2="${r3E(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro3EDot = (x: number, y: number, color: string = macro3E.ink, r = 3.4): string =>
  `<circle cx="${r3E(x)}" cy="${r3E(y)}" r="${r}" fill="${color}"/>`

const macro3ERect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${r3E(x)}" y="${r3E(y)}" width="${r3E(w)}" height="${r3E(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

const macro3EArrow = (x1: number, y1: number, x2: number, y2: number, color: string = macro3E.conn, w = 2.2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hl = 8
  const hx = x2 - hl * Math.cos(ang)
  const hy = y2 - hl * Math.sin(ang)
  const px = 3.6 * Math.sin(ang)
  const py = -3.6 * Math.cos(ang)
  const head = `${r3E(x2)},${r3E(y2)} ${r3E(hx + px)},${r3E(hy + py)} ${r3E(hx - px)},${r3E(hy - py)}`
  return `<line x1="${r3E(x1)}" y1="${r3E(y1)}" x2="${r3E(hx)}" y2="${r3E(hy)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${head}" fill="${color}"/>`
}

const macro3EPill = (x: number, y: number, label: string, color: string = macro3E.teal, size = 10, fill: string = macro3E.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return `<rect x="${r3E(x)}" y="${r3E(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${color}" stroke-width="1.6"/>` +
    `<text x="${r3E(x + w / 2)}" y="${r3E(y + h / 2 + size * 0.36)}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600">${label}</text>`
}

const macro3EBadge = (cx: number, cy: number, digit: string, color: string = macro3E.mid): string =>
  `<circle cx="${r3E(cx)}" cy="${r3E(cy)}" r="9" fill="#fef3c7" stroke="${color}" stroke-width="2"/>` +
  `<text x="${r3E(cx)}" y="${r3E(cy + 3.9)}" font-size="11" fill="#1c1917" text-anchor="middle" font-weight="700">${digit}</text>`




/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the full cross with Yf = 1200 and the 30-unit deflationary wedge */
const macro3EFig1 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3889 * Y
  const Yv = (v: number): number => 350 - 0.2153 * v
  p.push(macro3ERect(8, 8, 664, 384, macro3E.paper, macro3E.structure, 1.4, 10))
  p.push(macro3ETxt(340, 30, 'equilibrium below full employment — the deflationary gap', 13, macro3E.ink, 'middle', '700'))
  p.push(macro3ELine(70, 40, 70, 350, macro3E.ink, 2))
  p.push(macro3ELine(70, 350, 630, 350, macro3E.ink, 2))
  p.push(macro3ELine(70, Yv(0), 630, Yv(1440), macro3E.tealInk, 1.8, '8 5'))
  p.push(macro3ETxt(100, Yv(40) - 8, '45° line', 11, macro3E.tealInk, 'start', '700'))
  p.push(macro3ELine(70, Yv(270), 630, Yv(270 + 0.75 * 1440), macro3E.mid, 2.6))
  p.push(macro3ETxt(140, Yv(270) + 18, 'AD = 270 + 0.75Y', 11, macro3E.ink, 'start', '700'))
  // the Yf dashed vertical
  p.push(macro3ELine(X(1200), 40, X(1200), 350, macro3E.accent, 1.6, '6 4'))
  p.push(macro3ETxt(X(1200) + 6, 52, 'Yf = 1200', 11, macro3E.accent, 'start', '700'))
  // E at (1080, 1080)
  p.push(macro3EDot(X(1080), Yv(1080), macro3E.ink, 4))
  p.push(macro3EBadge(X(1080) - 4, Yv(1080) + 24, '1', macro3E.accent))
  p.push(macro3ETxt(X(1080) - 44, Yv(1080) + 42, 'E at (1080, 1080)', 11, macro3E.ink, 'start', '700'))
  // the wedge at Yf: AD(1200) = 1170 vs output 1200
  p.push(macro3EDot(X(1200), Yv(1170), macro3E.accent, 4))
  p.push(macro3ETxt(X(1200) - 8, Yv(1170) - 10, 'AD(1200) = 1170', 11, macro3E.accent, 'end', '700'))
  p.push(macro3ELine(X(1200), Yv(1200), X(1200), Yv(1170), macro3E.warn, 3))
  p.push(macro3ETxt(X(1200) - 8, Yv(1185) - 6, 'gap 30', 11, macro3E.warn, 'end', '700'))
  for (const y of [1080, 1200]) p.push(macro3ETxt(X(y), 366, String(y), 10.5, macro3E.tealInk))
  p.push(macro3ETxt(64, 366, '0', 10.5, macro3E.tealInk))
  p.push(macro3ETxt(628, 384, 'income Y (₹ crore)', 11.5, macro3E.ink, 'end', '700'))
  p.push(macro3ETxt(88, 54, 'aggregate demand', 11.5, macro3E.ink, 'start', '700'))
  p.push(macro3EPill(150, 62, 'the economy rests 120 short of Yf', macro3E.warn, 11, macro3E.tintA))
  return macro3ESvg(680, 400, 'The full cross: aggregate demand crosses the 45 degree line at income 1080, below full employment 1200, where demand 1170 falls 30 short — the deflationary gap', p.join(''))
}

/* F2 — the closure shift: AE rises 30 and E lands on (1200, 1200)     */
const macro3EFig2 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3889 * Y
  const Yv = (v: number): number => 350 - 0.2153 * v
  p.push(macro3ERect(8, 8, 664, 384, macro3E.paper, macro3E.structure, 1.4, 10))
  p.push(macro3ETxt(340, 30, 'closing the gap — ΔI = +30 lands income exactly on Yf', 13, macro3E.ink, 'middle', '700'))
  p.push(macro3ELine(70, 40, 70, 350, macro3E.ink, 2))
  p.push(macro3ELine(70, 350, 630, 350, macro3E.ink, 2))
  p.push(macro3ELine(70, Yv(0), 630, Yv(1440), macro3E.tealInk, 1.8, '8 5'))
  p.push(macro3ELine(70, Yv(270), 630, Yv(270 + 0.75 * 1440), macro3E.mid, 2.4))
  p.push(macro3ELine(70, Yv(300), 630, Yv(300 + 0.75 * 1440), macro3E.accent, 2.6))
  p.push(macro3ETxt(84, Yv(270) + 20, 'AD₀ (I = 150)', 11, macro3E.ink, 'start', '700'))
  p.push(macro3ETxt(84, Yv(300) - 8, 'AD₁ (I = 180)', 11, macro3E.accent, 'start', '700'))
  p.push(macro3ELine(X(1200), 40, X(1200), 350, macro3E.accent, 1.6, '6 4'))
  p.push(macro3ETxt(X(1200) + 6, 52, 'Yf = 1200', 11, macro3E.accent, 'start', '700'))
  p.push(macro3EDot(X(1080), Yv(1080), macro3E.ink, 4))
  p.push(macro3ETxt(500, Yv(1080) + 24, 'E (1080, 1080)', 11, macro3E.ink, 'start', '700'))
  p.push(macro3EDot(X(1200), Yv(1200), macro3E.accent, 4))
  p.push(macro3ETxt(X(1200) - 10, 72, 'E* at (1200, 1200)', 11, macro3E.accent, 'end', '700'))
  p.push(macro3EPill(360, 66, 'the 30-unit lift closes a 120-unit shortfall — k = 4', macro3E.conn, 11, macro3E.tintA))
  for (const y of [1080, 1200]) p.push(macro3ETxt(X(y), 366, String(y), 10.5, macro3E.tealInk))
  p.push(macro3ETxt(64, 366, '0', 10.5, macro3E.tealInk))
  p.push(macro3ETxt(628, 384, 'income Y (₹ crore)', 11.5, macro3E.ink, 'end', '700'))
  return macro3ESvg(680, 400, 'The closure: aggregate demand shifts up 30 in parallel and the crossing lands exactly on the full-employment vertical at income 1200', p.join(''))
}

/* F3 — the inflationary mirror: I = 270, E′ at 1560, the 90-unit wedge */
const macro3EFig3 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3233 * Y
  const Yv = (v: number): number => 350 - 0.1674 * v
  p.push(macro3ERect(8, 8, 664, 384, macro3E.paper, macro3E.structure, 1.4, 10))
  p.push(macro3ETxt(340, 30, 'the inflationary mirror — demand outruns capacity by 90 at Yf', 13, macro3E.ink, 'middle', '700'))
  p.push(macro3ELine(70, 40, 70, 350, macro3E.ink, 2))
  p.push(macro3ELine(70, 350, 630, 350, macro3E.ink, 2))
  p.push(macro3ELine(70, Yv(0), 630, Yv(1730), macro3E.tealInk, 1.8, '8 5'))
  p.push(macro3ELine(70, Yv(390), 630, Yv(390 + 0.75 * 1730), macro3E.accent, 2.6))
  p.push(macro3ETxt(110, Yv(390) + 20, 'AD = 390 + 0.75Y (I = 270)', 11, macro3E.accent, 'start', '700'))
  p.push(macro3ELine(X(1200), 40, X(1200), 350, macro3E.accent, 1.6, '6 4'))
  p.push(macro3ETxt(X(1200) + 6, 52, 'Yf = 1200', 11, macro3E.accent, 'start', '700'))
  p.push(macro3EDot(X(1560), Yv(1560), macro3E.accent, 4))
  p.push(macro3ETxt(X(1560) - 10, Yv(1560) - 12, 'E′ at (1560, 1560)', 11, macro3E.accent, 'end', '700'))
  p.push(macro3EDot(X(1200), Yv(1290), macro3E.warn, 4))
  p.push(macro3ETxt(X(1200) + 6, Yv(1290) + 22, 'AD(1200) = 1290', 11, macro3E.warn, 'start', '700'))
  p.push(macro3ELine(X(1200), Yv(1290), X(1200), Yv(1200), macro3E.warn, 3))
  p.push(macro3ETxt(X(1200) - 8, Yv(1245) - 6, 'gap 90', 11, macro3E.warn, 'end', '700'))
  for (const y of [1200, 1560]) p.push(macro3ETxt(X(y), 366, String(y), 10.5, macro3E.tealInk))
  p.push(macro3ETxt(64, 366, '0', 10.5, macro3E.tealInk))
  p.push(macro3ETxt(628, 384, 'income Y (₹ crore)', 11.5, macro3E.ink, 'end', '700'))
  p.push(macro3EPill(120, 62, 'the 90-unit excess at Yf mirrors the 30-unit shortfall', macro3E.warn, 11, macro3E.tintB))
  return macro3ESvg(680, 400, 'The inflationary mirror: with investment 270, demand crosses the 45 degree line at 1560, past full employment 1200 where demand 1290 exceeds capacity by 90', p.join(''))
}

/* F4 — the inventory arrows at 1000 and 1200                           */
const macro3EFig4 = (): string => {
  const p: string[] = []
  p.push(macro3ERect(8, 8, 664, 336, macro3E.paper, macro3E.structure, 1.4, 10))
  p.push(macro3ETxt(340, 30, 'the adjustment mechanism — inventories do the talking', 13, macro3E.ink, 'middle', '700'))
  const boxes = [
    { x: 60, t: 'AT Y = 1000', l1: 'AD(1000) = 1020', l2: 'demand exceeds output by 20', l3: 'inventories FALL 20', l4: 'output EXPANDS', col: macroE_warning() },
    { x: 250, t: 'AT Y = 1080', l1: 'AD(1080) = 1080', l2: 'demand equals output', l3: 'stocks steady', l4: 'output HOLDS', col: macro3E.mid },
    { x: 440, t: 'AT Y = 1200 (Yf)', l1: 'AD(1200) = 1170', l2: 'demand falls short by 30', l3: 'inventories RISE 30', l4: 'output CONTRACTS', col: macro3E.accent },
  ]
  boxes.forEach((b) => {
    p.push(macro3ERect(b.x, 62, 180, 190, macro3E.white, macro3E.structure, 1.6, 8))
    p.push(macro3ETxt(b.x + 90, 86, b.t, 11.5, macro3E.ink, 'middle', '700'))
    p.push(macro3ETxt(b.x + 90, 112, b.l1, 11, macro3E.ink, 'middle', '600'))
    p.push(macro3ETxt(b.x + 90, 134, b.l2, 11, macro3E.ink, 'middle', '600'))
    p.push(macro3ETxt(b.x + 90, 164, b.l3, 11, b.col, 'middle', '700'))
    p.push(macro3ETxt(b.x + 90, 192, b.l4, 11.5, b.col, 'middle', '700'))
    p.push(macro3ELine(b.x + 30, 146, b.x + 150, 146, macro3E.sep, 1.4))
    p.push(macro3ELine(b.x + 30, 176, b.x + 150, 176, macro3E.sep, 1.4))
  })
  p.push(macro3EArrow(240, 158, 250, 158, macro3E.mid, 2))
  p.push(macro3EArrow(430, 158, 440, 158, macro3E.mid, 2))
  p.push(macro3EPill(140, 286, 'the stock signal always points back toward equilibrium — but equilibrium need not be full employment', macro3E.conn, 11, macro3E.tintA))
  return macro3ESvg(680, 352, 'Inventory arrows: at 1000 demand exceeds output by 20 and stocks fall; at 1080 the plans agree; at full employment 1200 demand falls short by 30 and stocks rise', p.join(''))
}

/* helper for the warn color used inside Fig4's data table              */
function macroE_warning(): string {
  return macro3E.warn
}

/* F5 — the gap-pair ledger: 30/120 against 90/360                     */
const macro3EFig5 = (): string => {
  const p: string[] = []
  p.push(macro3ERect(8, 8, 664, 336, macro3E.paper, macro3E.structure, 1.4, 10))
  p.push(macro3ETxt(340, 30, 'the gap pair on one scale — AD gap against income gap', 13, macro3E.ink, 'middle', '700'))
  const base = 270
  const scale = 0.55
  const bars = [
    { x: 90, v: 30, lbl: '30', name: 'deflationary AD gap', col: macro3E.mid, txt: macroE_white() },
    { x: 210, v: 120, lbl: '120', name: 'deflationary income gap', col: macro3E.warn, txt: macroE_white() },
    { x: 390, v: 90, lbl: '90', name: 'inflationary AD gap', col: macro3E.sep, txt: macro3E.inkOnPaper },
    { x: 510, v: 360, lbl: '360', name: 'inflationary overshoot', col: macro3E.accent, txt: macroE_white() },
  ]
  bars.forEach((b) => {
    p.push(macro3ERect(b.x, base - b.v * scale, 80, b.v * scale, b.col, macro3E.ink, 1.2, 4))
    p.push(macro3ETxt(b.x + 40, base - b.v * scale - 8, b.lbl, 11.5, macro3E.ink, 'middle', '700'))
    p.push(macro3ETxt(b.x + 40, base + 16, b.name, 10.5, macro3E.tealInk, 'middle', '700'))
  })
  p.push(macro3ELine(70, base, 630, base, macro3E.ink, 2))
  p.push(macro3EPill(180, 66, 'both income measures are k = 4 times their AD gaps', macro3E.conn, 11, macro3E.tintA))
  p.push(macro3ETxt(88, 92, 'the same multiplier prices both directions — 4 × 30 and 4 × 90', 11, macro3E.ink, 'start', '700'))
  return macro3ESvg(680, 352, 'Gap-pair bars: the deflationary case pairs an AD gap of 30 with an income shortfall of 120, the inflationary case pairs 90 with 360', p.join(''))
}

/* helpers for palette colors used in figure data                      */
function macroE_white(): string {
  return macro3E.white
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (attached to exercise questions)                   */
/* ------------------------------------------------------------------ */

/* SF1 — the gap read at Yf: demand 1170 against capacity 1200         */
const macro3ESF1 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3889 * Y
  const Yv = (v: number): number => 350 - 0.2153 * v
  p.push(macro3ERect(8, 8, 664, 320, macro3E.paper, macro3E.structure, 1.4, 10))
  p.push(macro3ETxt(340, 30, 'the gap read at the full-employment vertical', 13, macro3E.ink, 'middle', '700'))
  p.push(macro3ELine(70, 40, 70, 280, macro3E.ink, 2))
  p.push(macro3ELine(70, 280, 630, 280, macro3E.ink, 2))
  p.push(macro3ELine(70, Yv(0), 630, Yv(1440), macro3E.tealInk, 1.8, '8 5'))
  p.push(macro3ELine(70, Yv(270), 630, Yv(270 + 0.75 * 1440), macro3E.mid, 2.4))
  p.push(macro3ETxt(84, Yv(270) + 20, 'AD = 270 + 0.75Y', 11, macro3E.ink, 'start', '700'))
  p.push(macro3ETxt(96, Yv(30) - 10, '45°', 11, macro3E.tealInk, 'start', '700'))
  p.push(macro3ELine(X(1200), 40, X(1200), 280, macro3E.accent, 1.6, '6 4'))
  p.push(macro3ETxt(X(1200) + 6, 52, 'Yf = 1200', 11, macro3E.accent, 'start', '700'))
  p.push(macro3EDot(X(1200), Yv(1200), macro3E.ink, 4))
  p.push(macro3EDot(X(1200), Yv(1170), macro3E.accent, 4))
  p.push(macro3ELine(X(1200), Yv(1200), X(1200), Yv(1170), macro3E.warn, 3))
  p.push(macro3ETxt(X(1200) - 8, Yv(1185) - 6, 'gap 30', 11, macro3E.warn, 'end', '700'))
  p.push(macro3ETxt(X(1200) - 8, Yv(1200) - 14, 'capacity 1200', 11, macro3E.ink, 'end', '700'))
  p.push(macro3ETxt(X(1200) - 8, Yv(1170) + 18, 'demand 1170', 11, macro3E.accent, 'end', '700'))
  p.push(macro3ETxt(628, 296, 'income', 11.5, macro3E.ink, 'end', '700'))
  p.push(macro3ETxt(64, 296, '0', 10.5, macro3E.tealInk))
  return macro3ESvg(680, 328, 'At the full-employment vertical of 1200, demand sits 30 below capacity — the deflationary gap measured at Yf', p.join(''))
}

/* SF2 — the closure landing: crossings 1080 → 1200                    */
const macro3ESF2 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3889 * Y
  const Yv = (v: number): number => 350 - 0.2153 * v
  p.push(macro3ERect(8, 8, 664, 320, macro3E.paper, macro3E.structure, 1.4, 10))
  p.push(macro3ETxt(340, 30, 'the closure lands income exactly on Yf', 13, macro3E.ink, 'middle', '700'))
  p.push(macro3ELine(70, 40, 70, 280, macro3E.ink, 2))
  p.push(macro3ELine(70, 280, 630, 280, macro3E.ink, 2))
  p.push(macro3ELine(70, Yv(0), 630, Yv(1440), macro3E.tealInk, 1.8, '8 5'))
  p.push(macro3ELine(70, Yv(270), 630, Yv(1350), macro3E.mid, 2.2))
  p.push(macro3ELine(70, Yv(300), 630, Yv(1380), macro3E.accent, 2.6))
  p.push(macro3ETxt(84, Yv(270) + 20, 'AD₀ (I = 150)', 11, macro3E.ink, 'start', '700'))
  p.push(macro3ETxt(96, Yv(300) - 10, 'AD₁ (I = 180)', 11, macro3E.accent, 'start', '700'))
  p.push(macro3ELine(X(1200), 40, X(1200), 280, macro3E.accent, 1.6, '6 4'))
  p.push(macro3ETxt(X(1200) + 6, 52, 'Yf = 1200', 11, macro3E.accent, 'start', '700'))
  p.push(macro3EDot(X(1080), Yv(1080), macro3E.ink, 4))
  p.push(macro3EDot(X(1200), Yv(1200), macro3E.accent, 4))
  p.push(macro3ELine(X(1080), Yv(1080), X(1080), 296, macro3E.ink, 1.3, '5 4'))
  p.push(macro3ELine(X(1200), Yv(1200), X(1200), 296, macro3E.accent, 1.3, '5 4'))
  p.push(macro3EArrow(X(1080), 296, X(1200), 296, macro3E.conn, 2))
  p.push(macro3ETxt((X(1080) + X(1200)) / 2, 288, 'the 120 journey', 11, macro3E.conn, 'middle', '700'))
  p.push(macro3ETxt(628, 312, 'income', 11.5, macro3E.ink, 'end', '700'))
  p.push(macro3ETxt(64, 312, '0', 10.5, macro3E.tealInk))
  return macro3ESvg(680, 328, 'The closure: the 30-unit parallel lift moves the crossing from 1080 to exactly 1200, the full-employment vertical', p.join(''))
}

/* SF3 — the inflationary wedge zoom at Yf                             */
const macro3ESF3 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3889 * Y
  const Yv = (v: number): number => 350 - 0.2153 * v
  p.push(macro3ERect(8, 8, 664, 320, macro3E.paper, macro3E.structure, 1.4, 10))
  p.push(macro3ETxt(340, 30, 'the inflationary wedge at Yf: demand 1290, capacity 1200', 13, macro3E.ink, 'middle', '700'))
  p.push(macro3ELine(70, 40, 70, 280, macro3E.ink, 2))
  p.push(macro3ELine(70, 280, 630, 280, macro3E.ink, 2))
  p.push(macro3ELine(70, Yv(0), 630, Yv(1440), macro3E.tealInk, 1.8, '8 5'))
  p.push(macro3ELine(70, Yv(390), 630, Yv(390 + 0.75 * 1440), macro3E.accent, 2.6))
  p.push(macro3ETxt(84, Yv(390) + 20, 'AD = 390 + 0.75Y', 11, macro3E.accent, 'start', '700'))
  p.push(macro3ETxt(96, Yv(30) - 10, '45°', 11, macro3E.tealInk, 'start', '700'))
  p.push(macro3ELine(X(1200), 40, X(1200), 280, macro3E.accent, 1.6, '6 4'))
  p.push(macro3ETxt(X(1200) + 6, 52, 'Yf = 1200', 11, macro3E.accent, 'start', '700'))
  p.push(macro3EDot(X(1200), Yv(1290), macro3E.warn, 4))
  p.push(macro3EDot(X(1200), Yv(1200), macro3E.ink, 4))
  p.push(macro3ELine(X(1200), Yv(1290), X(1200), Yv(1200), macro3E.warn, 3))
  p.push(macro3ETxt(X(1200) + 8, Yv(1245) + 4, 'gap 90', 11, macro3E.warn, 'start', '700'))
  p.push(macro3ETxt(X(1200) + 8, Yv(1290) - 12, 'AD(1200) = 1290', 11, macro3E.warn, 'start', '700'))
  p.push(macro3ETxt(X(1200) + 8, Yv(1200) + 16, 'capacity 1200', 11, macro3E.ink, 'start', '700'))
  p.push(macro3ETxt(628, 312, 'income', 11.5, macro3E.ink, 'end', '700'))
  p.push(macro3ETxt(64, 312, '0', 10.5, macro3E.tealInk))
  return macro3ESvg(680, 328, 'At Yf demand 1290 exceeds capacity 1200 by 90 — the inflationary gap that becomes price pressure, not product', p.join(''))
}

/* SF4 — the inventory arrows chip                                     */
const macro3ESF4 = (): string => {
  const p: string[] = []
  p.push(macro3ERect(8, 8, 664, 280, macro3E.paper, macro3E.structure, 1.4, 10))
  p.push(macro3ETxt(340, 30, 'the stock signals on world W’s baseline AD', 13, macro3E.ink, 'middle', '700'))
  const rows = [
    { y: 74, t: 'Y = 1000', s: 'AD 1020 vs output 1000', u: 'stocks fall 20', d: 'output EXPANDS', col: macro3E.mid },
    { y: 130, t: 'Y = 1080', s: 'AD 1080 vs output 1080', u: 'stocks steady', d: 'output HOLDS', col: macro3E.ink },
    { y: 186, t: 'Y = 1200', s: 'AD 1170 vs output 1200', u: 'stocks rise 30', d: 'output CONTRACTS', col: macro3E.accent },
  ]
  rows.forEach((r) => {
    p.push(macro3ERect(50, r.y - 22, 564, 44, macro3E.white, macro3E.structure, 1.4, 6))
    p.push(macro3ETxt(62, r.y - 4, r.t, 10.5, r.col, 'start', '700'))
    p.push(macro3ETxt(150, r.y - 4, r.s, 10.5, macro3E.ink, 'start', '600'))
    p.push(macro3ETxt(340, r.y - 4, r.u, 10.5, r.col, 'start', '700'))
    p.push(macro3ETxt(460, r.y - 4, r.d, 10.5, r.col, 'start', '700'))
  })
  p.push(macro3EPill(140, 232, 'both signals point to 1080 — the mechanism stabilizes the plans’ agreement', macro3E.conn, 11, macro3E.tintA))
  return macro3ESvg(680, 288, 'Stock signals: at 1000 demand exceeds output by 20 so stocks fall; at 1080 they agree; at 1200 demand falls 30 short so stocks rise', p.join(''))
}

/* SF5 — the V5 cross: crossings 1200 → 1500                           */
const macro3ESF5 = (): string => {
  const p: string[] = []
  const X = (Y: number): number => 70 + 0.3233 * Y
  const Yv = (v: number): number => 350 - 0.1674 * v
  p.push(macro3ERect(8, 8, 664, 372, macro3E.paper, macro3E.structure, 1.4, 10))
  p.push(macro3ETxt(340, 30, 'variant world V5: C = 100 + 0.8Y, I = 140, Yf = 1500', 13, macro3E.ink, 'middle', '700'))
  p.push(macro3ELine(70, 40, 70, 340, macro3E.ink, 2))
  p.push(macro3ELine(70, 340, 630, 340, macro3E.ink, 2))
  p.push(macro3ELine(70, Yv(0), 630, Yv(1850), macro3E.tealInk, 1.8, '8 5'))
  p.push(macro3ELine(70, Yv(240), 630, Yv(240 + 0.8 * 1850), macro3E.mid, 2.4))
  p.push(macro3ELine(70, Yv(300), 630, Yv(300 + 0.8 * 1850), macro3E.accent, 2.2))
  p.push(macro3ETxt(84, Yv(240) + 20, 'AD₀ = 240 + 0.8Y', 11, macro3E.ink, 'start', '700'))
  p.push(macro3ETxt(96, Yv(300) - 10, 'AD₁ (closure: +60)', 11, macro3E.accent, 'start', '700'))
  p.push(macro3ELine(X(1500), 40, X(1500), 340, macro3E.accent, 1.6, '6 4'))
  p.push(macro3ETxt(X(1500) - 6, 52, 'Yf = 1500', 11, macro3E.accent, 'end', '700'))
  p.push(macro3EDot(X(1200), Yv(1200), macro3E.ink, 4))
  p.push(macro3ETxt(X(1200) - 10, Yv(1200) + 22, 'E (1200, 1200)', 11, macro3E.ink, 'end', '700'))
  p.push(macro3EDot(X(1500), Yv(1500), macro3E.accent, 4))
  p.push(macro3ETxt(X(1500) - 10, Yv(1500) + 22, 'landing (1500, 1500)', 11, macro3E.accent, 'end', '700'))
  p.push(macro3EPill(120, 62, 'gap 60, carried fivefold to a 300 shortfall', macro3E.conn, 11, macro3E.tintA))
  p.push(macro3ETxt(628, 358, 'income', 11.5, macro3E.ink, 'end', '700'))
  return macro3ESvg(680, 380, 'V5 cross: AD0 crosses 45 degrees at 1200, the closure line lands on the full-employment vertical at 1500', p.join(''))
}

/* SF6 — the gap-pair bars                                             */
const macro3ESF6 = (): string => {
  const p: string[] = []
  p.push(macro3ERect(8, 8, 664, 300, macro3E.paper, macro3E.structure, 1.4, 10))
  p.push(macro3ETxt(340, 30, 'one gap, two measures — k times on both worlds', 13, macro3E.ink, 'middle', '700'))
  const base = 220
  const scale = 0.42
  const bars = [
    { x: 100, v: 30, lbl: '30', name: 'W gap', col: macro3E.mid, txt: macroE_white() },
    { x: 200, v: 120, lbl: '120', name: 'W shortfall = 4 × 30', col: macro3E.warn, txt: macroE_white() },
    { x: 360, v: 60, lbl: '60', name: 'V5 gap', col: macro3E.teal, txt: macroE_white() },
    { x: 460, v: 300, lbl: '300', name: 'V5 shortfall = 5 × 60', col: macro3E.accent, txt: macroE_white() },
  ]
  bars.forEach((b) => {
    p.push(macro3ERect(b.x, base - b.v * scale, 80, b.v * scale, b.col, macro3E.ink, 1.2, 4))
    p.push(macro3ETxt(b.x + 40, base - b.v * scale - 8, b.lbl, 11.5, macro3E.ink, 'middle', '700'))
    p.push(macro3ETxt(b.x + 40, base + 16, b.name, 10.5, macro3E.tealInk, 'middle', '700'))
  })
  p.push(macro3ELine(70, base, 630, base, macro3E.ink, 2))
  p.push(macro3EPill(180, 248, 'the identity ties each pair: shortfall = k × gap', macro3E.conn, 11, macro3E.tintA))
  return macro3ESvg(680, 308, 'Gap bars on two worlds: 30 and 120 on W, 60 and 300 on V5, each income measure the multiplier times its gap', p.join(''))
}

export const lessonMacro301: Lesson = {
  id: 'macro-kc-mpc-ledger',
  number: '3.1',
  title: 'The MPC Ledger',
  concepts: ['consumption function', 'autonomous consumption', 'marginal propensity to consume', 'marginal propensity to save', 'average propensity to consume', 'break-even income', 'dissaving', '45° line'],
  objectives: [
    'Read a consumption schedule and extract the two parameters a and b of the consumption function',
    'Compute MPC and MPS from any consecutive pair of income rows and verify MPC + MPS = 1',
    'Locate the break-even income on the 45° diagram and explain the dissaving region below it',
    'Track the APC glide and the APS ladder and prove APC + APS = 1',
    'Carry the propensities into variant economies (a = 100, b = 0.8) without re-deriving from scratch',
  ],
  prerequisites: ['macro-mon-ncert-money-banking'],
  sources: ['ncert-macro-income-determination', 'mankiw-macro-arc'],
  blocks: [
    { kind: 'para', text: 'Chapter 2 followed money around the economy — how it is measured, demanded and priced. This chapter turns to the demand side itself and asks the question the classical economists thought they had already settled: what determines the level of national income in the short run? The Keynesian answer begins with a single household decision, repeated across the whole economy: out of every extra rupee of income, how much do we spend? That one ratio — the marginal propensity to consume — will turn out to govern everything this chapter computes: the multiplier of lesson 3.2, the thrift paradox of lesson 3.3, the saving-investment balance of lesson 3.4 and the output gaps of lesson 3.5. This lesson builds the ledger that all of them draw on.' },
    { kind: 'para', text: 'Aggregating millions of household ledgers into one line is the boldest step, and it deserves a sentence of honesty. Households differ enormously — a landless labourer and a salaried professional respond to an extra hundred rupees very differently — yet the short-run macroeconomics this chapter builds needs only the SUM of their responses, and the empirical regularity is remarkably stable: aggregate consumption rises with aggregate income, by less than the rise, with a roughly constant marginal rate over the range that matters. The linear form is the simplest function carrying exactly that regularity, which is why every introductory text — and every exam board — builds the theory on it. When the details matter (distribution, wealth, expectations), richer functions replace it; nothing in this chapter’s arithmetic depends on those refinements.' },
    { kind: 'heading', text: 'Why Households Need a Ledger' },
    { kind: 'para', text: 'Aggregate demand in a two-sector economy — households and firms, no government, no foreign trade — has exactly two components: consumption C and investment I. Investment is treated here as an autonomous given, a number fixed by the plans of firms (lesson 3.2 will shift it; chapter 4 will price it). Consumption is different: it is the response of millions of households to their own income, and it must be modelled as a function. The simplest function that captures how households actually behave is linear: $C = a + bY$, where $Y$ is income, $a$ is autonomous consumption (the spending that happens even at zero income, financed from past savings or borrowing) and $b$ is the marginal propensity to consume — the fraction of each additional rupee that is spent.' },
    { kind: 'para', text: 'Our reference economy — call it world W — runs on $C = 120 + 0.75Y$ throughout this chapter. The two parameters are worth reading slowly. The intercept $a = 120$ crore says that even an economy with zero current income would still consume 120 crore, out of dissaving: selling assets, drawing down past savings, or borrowing. The slope $b = 0.75$ says that out of every additional rupee of income, 75 paise are consumed and the remaining 25 paise are saved. Every table, every figure and every exercise in this lesson is pinned to that one line, and the chapter-wide numbers (equilibrium income 1080, multiplier 4) all descend from it.' },
    { kind: 'callout', tone: 'definition', title: 'The consumption function', text: 'Consumption is said to follow the linear Keynesian form $C = a + bY$ if consumption is the sum of an autonomous component $a$ (independent of income) and an income-driven component $bY$, where $b$ — the marginal propensity to consume — lies strictly between 0 and 1. In world W: $C = 120 + 0.75Y$.' },
    { kind: 'heading', text: 'The Schedule and the 45° Geometry' },
    { kind: 'para', text: 'A function becomes a ledger when you write its rows. Evaluating $C = 120 + 0.75Y$ at the seven incomes 0, 200, 400, 480, 600, 800 and 1000 gives consumption 120, 270, 420, 480, 570, 720 and 870 respectively. Each row is worth checking by hand once: at $Y = 400$, consumption is $120 + 0.75 \\times 400 = 120 + 300 = 420$; at $Y = 800$ it is $120 + 600 = 720$. Saving is defined as income not consumed, $S = Y - C$, so the same rows give saving −120, −70, −20, 0, 30, 80 and 130. Notice what the saving column does: it is negative at every income below 480, exactly zero at 480, and positive beyond. Income 480 is the break-even income of world W.' },
    { kind: 'figure', caption: 'Figure 1 · The consumption cross: the C = 120 + 0.75Y line against the 45° line, crossing at the break-even income 480; the wedge left of the crossing is dissaving.', svg: macro3AFig1() },
    { kind: 'para', text: 'Figure 1 draws the geometry. The 45° line is the set of points where consumption would exactly equal income — it is the reference against which spending is judged, and later the axis on which equilibrium is read. The consumption line starts higher (at 120, thanks to the autonomous intercept) but climbs more gently (slope 0.75 against the 45° line\u2019s slope of 1), so the two lines cross exactly once. That crossing is the break-even income: solve $120 + 0.75Y = Y$ and you get $0.25Y = 120$, so $Y = 480$. To the left of the crossing the consumption line lies above the 45° line — spending exceeds income, which is precisely the dissaving wedge shaded in the figure. To the right, income outpaces consumption and saving opens up.' },
    { kind: 'para', text: 'Read the schedule as a two-sided contract. On the consumption side, every row answers the question “how much spending does this income support?”; on the saving side, the SAME row answers “how much is left over?” — and the two answers must always add up to the income itself. That adding-up is why the ledger is self-verifying: any row you compute twice, once as $S = Y - C$ and once from the saving function directly, must agree, and in world W every row does. The habit of checking both sides costs one line of arithmetic and catches most transcription slips before they reach an exam sheet. It is also the first glimpse of the equilibrium logic to come: an economy’s income level is exactly the row where the two sides of ITS ledger are consistent with firms’ plans — the theme lesson 3.4 develops from the saving side.' },
    { kind: 'callout', tone: 'insight', title: 'Why the break-even income matters', text: 'The break-even income $Y_B = a/(1-b)$ is where saving crosses zero. In world W it is $120/0.25 = 480$. Every short-run equilibrium this chapter computes (1080 in the baseline) sits to the RIGHT of break-even — the economy as a whole saves — but individual households below the break-even row still dissave, which is why aggregate consumption can exceed aggregate income only over the region left of the crossing.' },
    { kind: 'heading', text: 'MPC, MPS and the Two Marginal Propensities' },
    { kind: 'para', text: 'The marginal propensity to consume is defined on a change: $MPC = \\Delta C / \\Delta Y$. Take any two consecutive rows of the schedule. From $Y = 200$ to $Y = 400$, consumption rises from 270 to 420: $\\Delta C = 150$ on $\\Delta Y = 200$, so $MPC = 150/200 = 0.75$. From 600 to 800: $\\Delta C = 150$ again, $MPC = 0.75$ again. Because the consumption function is linear, every rung of the ladder gives the same answer — the MPC is the slope of the line, and a line has one slope. Figure 2 walks the staircase; the ratio 150/200 is the same at every step.' },
    { kind: 'figure', caption: 'Figure 2 · The MPC staircase: each ΔY of 200 lifts C by exactly 150, so the ratio ΔC/ΔY is 0.75 at every rung of the schedule.', svg: macro3AFig2() },
    { kind: 'para', text: 'The marginal propensity to save is the mirror: $MPS = \\Delta S / \\Delta Y$. Since every extra rupee is either consumed or saved, $MPC + MPS = 1$ — the deepest identity of this lesson. In world W, $MPS = 1 - 0.75 = 0.25$; on the schedule, saving rises by 50 for every 200 of income ($-70$ to $-20$, $-20$ to $30$, and so on), and $50/200 = 0.25$ confirms it row by row. Figure SF4 below draws the two bars that split the 200-unit income rung.' },
    { kind: 'derivation', title: 'MPC + MPS = 1', statement: 'Every rupee of additional income is split between consumption and saving, and nothing else.', steps: [
      { label: 'Start from the definitions', explanation: 'The change in income must equal the change in consumption plus the change in saving: $\\Delta Y = \\Delta C + \\Delta S$.' },
      { label: 'Divide by the change in income', explanation: 'Dividing both sides by $\\Delta Y$ (taken positive) gives $1 = \\Delta C/\\Delta Y + \\Delta S/\\Delta Y$.' },
      { label: 'Recognize the propensities', explanation: 'The two fractions are exactly the MPC and the MPS, so $1 = MPC + MPS$.' },
      { label: 'World W check', explanation: 'With MPC = 0.75 the identity forces MPS = 0.25, and the schedule\u2019s saving column (rising 50 per 200 of income) agrees row by row.' },
    ], result: 'Hence $MPC + MPS = 1$ always; in world W, $0.75 + 0.25 = 1$.' },
    { kind: 'para', text: 'Why must the MPC lie strictly between 0 and 1? Keynes called the underlying regularity a fundamental psychological law: households raise consumption when income rises, but by less than the full rise in income. If $MPC = 0$, every extra rupee would be saved and consumption would never respond to income — contradicted by any household survey. If $MPC = 1$, every extra rupee would be spent and saving would never grow — contradicted by the fact that richer economies save more in absolute terms. The honest range is $0 < MPC < 1$, which in world W takes the concrete value 0.75. The multiplier arithmetic of the next lesson is precisely what this bound makes possible: because some of each round leaks into saving, the spending chain gets smaller each round and eventually converges.' },
    { kind: 'heading', text: 'APC and APS: the Averages Drift' },
    { kind: 'para', text: 'The evidence for the fundamental psychological law deserves its own paragraph, named honestly. Household budget studies run over and over — across decades and countries — find the same two regularities: richer households consume more in absolute terms, and the fraction of income consumed FALLS as income rises. Both are exactly what $APC = a/Y + b$ delivers: the marginal stays near-constant while the average glides down. Time-series checks add a nuance the cross-sections miss: over very long horizons the APC of economies does not keep falling — the intercept term is not fixed forever, as prosperity shifts what counts as “autonomous”. The short-run ledger this chapter uses is the right instrument for the short-run questions it answers; the long-run drift is named here so the model’s boundary is never mistaken for a fact about the world.' },
    { kind: 'para', text: 'Where the marginal propensities describe the last rupee, the average propensities describe the whole income. $APC = C/Y$ and $APS = S/Y$; since $C + S = Y$ at every income, $APC + APS = 1$ identically. But — and this is the point examiners love — the averages are NOT constant even when the marginals are. Dividing the schedule row by row: at $Y = 200$, $APC = 270/200 = 1.35$; at 400, $420/400 = 1.05$; at the break-even 480, $480/480 = 1.00$; at 600, $570/600 = 0.95$; at 800, $720/800 = 0.90$; at 1000, $870/1000 = 0.87$. The average propensity to consume glides down as income grows.' },
    { kind: 'para', text: 'The Indian register gives the glide a concrete face, named qualitatively and pinned nowhere. India’s household sector has historically consumed a large share of income — its average propensity to consume has been high by world standards, and official surveys have tracked its drift across decades of growth; the saving rate that mirrors it (the APS ladder’s economy-wide cousin) has been the policy variable behind every calculation of India’s investible surplus. None of those survey numbers is pinned in this lesson — the arithmetic of the propensities is the lesson’s own — but the SHAPE is the same one you just watched on Figure 3: as income grows, the average propensity to consume slides down the same algebraic rail $a/Y + b$, and the surplus that slides up on the other side is what a growing economy invests. The exam corner below carries the exact syllabus hooks; the prose here carries the reason the ledger matters beyond the classroom.' },
    { kind: 'figure', caption: 'Figure 3 · The APC glide: the average propensity to consume falls from 1.35 at Y = 200 through 1.00 at the break-even 480 to 0.87 at Y = 1000.', svg: macro3AFig3() },
    { kind: 'para', text: 'The glide has a one-line algebraic reason. Divide the consumption function by income: $APC = C/Y = a/Y + b$. The slope term $b$ is constant — that is the MPC — but the intercept term $a/Y$ shrinks as $Y$ grows. In world W, $APC = 120/Y + 0.75$: at $Y = 200$ the intercept contributes $0.60$, giving $1.35$; at $Y = 1000$ it contributes only $0.12$, giving $0.87$. The average approaches the marginal from above, never reaching it. The same logic in reverse gives the APS ladder: $APS = 1 - APC = -120/Y + 0.25$, rising from $-0.35$ at income 200 through $0$ at 480 to $0.13$ at 1000. Negative APS is the arithmetic signature of dissaving: below break-even, consumption exceeds income and the average propensity to save is genuinely below zero.' },
    { kind: 'table', caption: 'World W ledger: income, consumption, saving and the four propensities', head: ['Income Y', 'Consumption C', 'Saving S', 'APC = C/Y', 'APS = S/Y', 'MPC', 'MPS'], rows: [
      ['0', '120', '−120', '—', '—', '0.75', '0.25'],
      ['200', '270', '−70', '1.35', '−0.35', '0.75', '0.25'],
      ['400', '420', '−20', '1.05', '−0.05', '0.75', '0.25'],
      ['480', '480', '0', '1.00', '0.00', '0.75', '0.25'],
      ['600', '570', '30', '0.95', '0.05', '0.75', '0.25'],
      ['800', '720', '80', '0.90', '0.10', '0.75', '0.25'],
      ['1000', '870', '130', '0.87', '0.13', '0.75', '0.25'],
    ] },
    { kind: 'callout', tone: 'warn', title: 'APC versus MPC — the classic confusion', text: 'Below break-even, $APC > 1$ while $MPC$ stays at 0.75. Both are true at the same time: the average is pulled above 1 by the autonomous 120 spread over a small income, while the marginal — the ratio of two CHANGES — is the slope of the line and never moves. An exam question that quotes an APC of 1.35 is testing whether you reach for $a/Y + b$, not for the slope.' },
    { kind: 'heading', text: 'The Savings Schedule Read Alone' },
    { kind: 'para', text: 'Because $S = Y - C$, the saving function of world W follows by subtraction: $S = Y - (120 + 0.75Y) = -120 + 0.25Y$. Its intercept is $-a = -120$ (at zero income, saving is pure dissaving of 120) and its slope is $1 - b = 0.25$, the MPS. Figure 4 draws it: the line starts at −120, crosses the zero axis exactly at the break-even income 480, and climbs to 130 at income 1000. This saving line is the protagonist of lesson 3.4 — the entire S = I theory of equilibrium is read off it — and the thrift paradox of lesson 3.3 is what happens when this line shifts.' },
    { kind: 'figure', caption: 'Figure 4 · The savings schedule: S = −120 + 0.25Y crosses zero at the break-even income 480 and reaches 130 at income 1000.', svg: macro3AFig4() },
    { kind: 'derivation', title: 'Deriving the saving function from the consumption function', statement: 'Saving is income not consumed: $S = Y - C$. Substituting the linear consumption function gives the saving ledger in one move.', steps: [
      { label: 'Start from the definition', explanation: 'By definition, every rupee of income is either consumed or saved: $S = Y - C$.' },
      { label: 'Substitute the consumption function', explanation: 'With $C = a + bY$, saving is $S = Y - a - bY$.' },
      { label: 'Collect the terms', explanation: 'Grouping, $S = -a + (1-b)Y$: the intercept flips sign and the slope becomes $1 - b$, the MPS.' },
      { label: 'World W check', explanation: '$S = -120 + 0.25Y$ — intercept −120 at zero income, slope 0.25, zero crossing at $120/0.25 = 480$, exactly the schedule’s saving column.' },
    ], result: 'Hence $S = -a + (1-b)\\,Y$; in world W, $S = -120 + 0.25Y$ with break-even 480.' },
    { kind: 'list', marker: 'roman', items: [
      'The saving function is the mirror of the consumption function: intercept $-a$, slope $1 - b$. World W: $S = -120 + 0.25Y$.',
      'The break-even income can be read off either schedule: consumption catches income at $a/(1-b)$; saving crosses zero at the same $a/(1-b)$. Both give 480.',
      'The slope of the saving line is the MPS, not the MPC — a slope of 0.25 on the S schedule and 0.75 on the C schedule describe the same household behaviour.',
      'Below break-even the whole household sector dissaves in aggregate terms; the wedge between the C line and the 45° line in Figure 1 is that dissaving made visible.',
    ] },
    { kind: 'example', title: 'Reading the ledger once, slowly: Y = 800', steps: [
      'Split: at income 800 the consumption row gives $C = 120 + 0.75 \\times 800 = 120 + 600 = 720$.',
      'Take: saving is the remainder, $S = 800 - 720 = 80$, which matches the schedule row.',
      'Check the marginals: one rung down, income 600 → consumption 570, so $\\Delta C = 150$ on $\\Delta Y = 200$ and MPC $= 0.75$.',
      'Check the averages: $APC = 720/800 = 0.90$ and $APS = 80/800 = 0.10$; they sum to 1.',
      'Hence one income row pins all four propensities — the ledger is self-consistent.',
    ], answer: 'At Y = 800: C = 720, S = 80, APC = 0.90, APS = 0.10, MPC = 0.75, MPS = 0.25.' },
    { kind: 'example', title: 'Deriving V1\u2019s break-even slowly, twice', steps: [
      'Split: V1 consumes $C = 100 + 0.8Y$; break-even asks where consumption catches income.',
      'Route one: set $C = Y$, so $100 + 0.8Y = Y$; now $0.2Y = 100$ and $Y = 500$.',
      'Route two: use the saving form $S = -100 + 0.2Y$ and set $S = 0$; now $0.2Y = 100$ again.',
      'Check: at $Y = 500$, consumption is $100 + 400 = 500$ and saving $500 - 500 = 0$ — both routes land on the same row.',
      'Hence V1 breaks even at 500, and the saving form agrees with the consumption form because they are the same ledger read from two sides.',
    ], answer: 'V1\u2019s break-even income is 500, by both routes.' },
    { kind: 'callout', tone: 'historical', title: 'Where the ledger came from', text: 'Keynes laid out the consumption-function sketch in his 1936 General Theory argument that effective demand, not full-employment flexibility, sets the short-run income level; the linear $C = a + bY$ ledger form used throughout this chapter is the teaching simplification that later econometric work (starting with household budget studies in the 1940s) made standard. The vocabulary carried here is his: propensity (a disposition to consume), autonomous (independent of income), and the psychological law that binds them. Later work sharpened the ledger — life-cycle and permanent-income reasoning re-derived the intercept from wealth and expectations — but the short-run teaching core this chapter builds on has kept its shape for ninety years because it carries exactly the regularity the theory needs: spending responds to income, by less than the full change, steadily enough to multiply. Our world W is our own arithmetic; the historical claims here are the literature\u2019s public record.' },
    { kind: 'callout', tone: 'exam', title: 'The exam corner', text: 'CUET economics and CBSE class 12 macroeconomics ask this lesson\u2019s drills almost verbatim: extract MPC from a schedule, find the break-even income, convert between APC and APS, and explain why APC can exceed 1 while MPC cannot. UGC-NET Economics unit 2 expects the same ledger fluency plus the $a/Y + b$ decomposition of APC. IES general economics paper 1 wraps the schedule in a two-sector model and asks for the equilibrium — which is lesson 3.5\u2019s work, built on this ledger. The drill pattern to overlearn: a schedule table with one blank row, a propensity asked from it, and a break-even demanded at the end — three marks, three moves, ninety seconds, every year.' },
    { kind: 'heading', text: 'Reading Other Worlds: the V1 Ledger' },
    { kind: 'para', text: 'Every skill in this lesson transfers unchanged to any other linear ledger, and the exercises drill one systematically: variant world V1 runs on $C = 100 + 0.8Y$ — a bigger autonomous share (100 of every 500 at break-even, against 120 of 480 in world W) and a steeper MPC (0.8 against 0.75). Steeper means every income rung lifts consumption more (80 per 100 instead of 150 per 200) and the break-even sits further right ($100/0.2 = 500$ against 480). The full V1 ledger reads: at incomes 0, 100, 250, 500 and 600, consumption is 100, 180, 300, 500 and 580; saving is −100, −80, −50, 0 and 20; the APC column runs —, 1.80, 1.20, 1.00, 0.967. Note the last value: $580/600 = 29/30$, about 0.967 — still shy of one, because V1 is only a fifth of the way between its break-even and the next rung, while world W at income 1000 (more than twice ITS break-even) has already glided to 0.87. Same algebra, different parameters, different pace — the point of a variant is that the ALGORITHM never moves.' },
    { kind: 'para', text: 'The comparison also sharpens the marginal-versus-average contrast one last time. V1’s MPC (0.8) is HIGHER than world W’s (0.75), and a multiplier built on V1 would be $1/0.2 = 5$ — one whole unit bigger than world W’s 4 — so the steeper slope propagates any shock further, which is the entire story of the next lesson. Yet at the same absolute income (600), V1’s APC (0.967) towers over world W’s (0.95): its fatter intercept term $100/Y$ keeps the average pinned near one long after world W’s has slipped away. Exams love exactly this pairing — “higher MPC, higher APC, bigger multiplier” sounds contradictory until you write the two formulas, $APC = a/Y + b$ and $k = 1/(1-b)$, and see that they are independent consequences of the same two parameters, answering different questions about the same ledger.' },
    { kind: 'callout', tone: 'warn', title: 'Two worlds, one habit', text: 'When a question switches economy mid-paper (from $C = 120 + 0.75Y$ to $C = 100 + 0.8Y$), re-derive EVERYTHING from the new parameters before answering: the break-even ($100/0.2 = 500$, not 480), the saving function ($S = -100 + 0.2Y$, not $-120 + 0.25Y$), the multiplier ($5$, not $4$). Half the marks lost on propensity questions are lost by carrying a number across worlds.' },
    { kind: 'para', text: 'One subtlety of the two-world comparison is worth a full paragraph because it recurs in every chapter that follows: the parameters are independent dials. World W chose its intercept and slope together ($120, 0.75$) and V1 chose ($100, 0.8$), but nothing forces a bigger intercept to travel with a steeper slope — an economy could run on $C = 200 + 0.5Y$ (a fat autonomous floor, a lazy response) or $C = 40 + 0.9Y$ (a thin floor, a hair-trigger). Each pairing produces its own break-even ($400$ and $400$ here — the ratio $a/(1-b)$ can coincide for very different worlds), its own glide speed, its own multiplier ($2$ and $10$). The lesson\u2019s four moves work on every pairing without modification; that invariance is precisely why the linear ledger is the teaching standard — the method does not care which economy you point it at, only that the two parameters are written down honestly.' },
    { kind: 'table', caption: 'Variant world V1 ledger: C = 100 + 0.8Y', head: ['Income Y', 'Consumption C', 'Saving S', 'APC = C/Y', 'APS = S/Y'], rows: [
      ['0', '100', '−100', '—', '—'],
      ['100', '180', '−80', '1.80', '−0.80'],
      ['250', '300', '−50', '1.20', '−0.20'],
      ['500', '500', '0', '1.00', '0.00'],
      ['600', '580', '20', '0.967', '0.033'],
    ] },
    { kind: 'para', text: 'One more reading before the chapter moves on: everything the next three lessons compute is already latent in the slope. The multiplier of lesson 3.2 will be $1/(1-b)$ — in world W, $1/0.25 = 4$ — so the ledger’s slope decides how far any spending shock travels. The thrift paradox of lesson 3.3 will move the INTERCEPT $a$ and watch the slope carry the damage fourfold. The saving-investment balance of lesson 3.4 will read the same slope off the S line, and the gap arithmetic of lesson 3.5 will close every gap by multiplying the slope’s complement. When this lesson says “the MPC is the most important ratio in short-run macroeconomics”, the claim is not rhetoric — it is a table of contents. Master the slope, and the rest of the chapter is bookkeeping.' },
    { kind: 'formula', name: 'Consumption function (linear Keynesian form)', latex: 'C = a + bY, \\quad 0 < b < 1', note: 'world W: $C = 120 + 0.75Y$ — intercept a = 120, slope b = MPC = 0.75' },
    { kind: 'formula', name: 'Saving function', latex: 'S = -a + (1-b)\\,Y', note: 'world W: $S = -120 + 0.25Y$; break-even at $Y = a/(1-b) = 480$' },
    { kind: 'formula', name: 'The propensity identities', latex: 'MPC + MPS = 1, \\qquad APC + APS = 1, \\qquad APC = \\frac{a}{Y} + b', note: 'the marginals are constant; the averages glide toward b as Y grows' },
    { kind: 'para', text: 'A last word on speed, because exams time these moves. The fastest MPC read is not from the table but from the printed function: the slope IS the MPC, so $C = 120 + 0.75Y$ announces 0.75 before any arithmetic. The fastest APC read is the two-term formula, $a/Y + b$, which turns a division into a division plus a constant. The fastest break-even read is $a/(1-b)$, one division. When a paper hands you the function, none of the four moves needs the schedule at all; when it hands you only the schedule, build the function first ($a$ = the Y = 0 row, $b$ = any rung\u2019s ratio) and then enjoy the shortcuts. The exercises below are arranged so that every one of the four moves is drilled at least twice across the two worlds, in both directions \u2014 from function to schedule and from schedule back to function.' },
    { kind: 'para', text: 'A closing habit ties the lesson together: every question this ledger can ask reduces to one of four moves — READ a row (substitute an income, get C and S), TAKE a change (divide a difference by a difference to get the marginals), AVERAGE a level (divide a level by its income to get APC and APS), or LOCATE the break-even (set C = Y or S = 0 and solve for $a/(1-b)$). The schedule, the cross diagram and the saving line are three views of the same two parameters, and the identities are the glue: MPC + MPS = 1 on every change, APC + APS = 1 on every level, APC = MPC + a/Y linking the two families. Practice the four moves until they are reflexes, because the rest of this chapter — multiplier, paradox, balance, gaps — assumes them without saying so. The next lesson picks up exactly one of them, the change move, and builds an entire machine on it.' },
    { kind: 'terms', items: [
      { term: 'Autonomous consumption (a)', def: 'The part of consumption independent of current income — spending financed from past savings, assets or borrowing. World W: a = 120 crore, so C = 120 even at Y = 0.' },
      { term: 'Marginal propensity to consume (MPC)', def: 'The fraction of an additional rupee of income that is consumed: MPC = ΔC/ΔY, the slope of the consumption line. World W: 0.75.' },
      { term: 'Marginal propensity to save (MPS)', def: 'The fraction of an additional rupee that is saved: MPS = ΔS/ΔY = 1 − MPC. World W: 0.25 — the slope of the saving line.' },
      { term: 'Average propensity to consume (APC)', def: 'Consumption divided by income, C/Y = a/Y + b. Falls as income grows; exceeds 1 below the break-even income. World W: 1.35 at Y = 200 down to 0.87 at Y = 1000.' },
      { term: 'Average propensity to save (APS)', def: 'Saving divided by income, S/Y = 1 − APC. Negative below break-even (dissaving), zero exactly at break-even, positive beyond. World W: 0 at Y = 480.' },
      { term: 'Break-even income', def: 'The income at which consumption exactly equals income and saving is zero: Y_B = a/(1−b). World W: 480 crore. Left of it the economy dissaves; right of it saving opens up.' },
      { term: 'Dissaving', def: 'Consumption in excess of current income, financed by drawing down past savings or borrowing — the negative-saving region of the schedule.' },
      { term: 'Propensity', def: 'The umbrella term for the four consumption-income ratios of this lesson: marginal and average, each for consuming and for saving. The marginals are slopes (constant on a linear ledger); the averages are levels that drift with income.' },
      { term: 'Fundamental psychological law', def: 'Keynes’s name for the regularity that $0 < MPC < 1$: households raise consumption when income rises, but by less than the full rise — the empirical seed of every multiplier, paradox and gap this chapter computes.' },
      { term: '45° line', def: 'The reference line C = Y on the cross diagram; the consumption line crosses it at the break-even income, and the vertical gap between the two lines measures saving (above) or dissaving (below).' },
    ] },
    { kind: 'quiz', title: 'Self-check — the MPC ledger', items: [
      { q: 'In world W (C = 120 + 0.75Y), what is consumption at income 400?', options: ['420', '400', '450', '300', '520'], answer: 0, explain: 'C = 120 + 0.75 × 400 = 120 + 300 = 420, which is option A as pinned. Option B (400) confuses consumption with income itself; option C (450) would need MPC = 0.825; option D (300) forgets the autonomous 120; option E (520) adds the income instead of scaling it. A thirty-second guard: compute the slope contribution first ($0.75 \\times 400 = 300$) and add the intercept last.' },
      { q: 'The marginal propensity to save in world W is:', options: ['0.25', '1.75', '0.75', '1.00', '0.50'], answer: 0, explain: 'MPS = 1 − MPC = 1 − 0.75 = 0.25, which is option A as pinned — and the schedule agrees, since saving rises 50 per 200 of income. Option B (1.75) is nonsense arithmetic; option C quotes the MPC; option D quotes the identity sum MPC + MPS; option E (0.50) has no schedule support in W. The schedule cross-check — saving rising 50 per 200 — is the fastest way to separate 0.25 from any distractor.' },
      { q: 'The break-even income of world W is:', options: ['480', '120', '360', '600', '800'], answer: 0, explain: 'Break-even solves a/(1 − b) = 120/0.25 = 480, option A as pinned — the income where C catches the 45° line and S = 0. Option B quotes the autonomous intercept alone; option C is 120 × (1 − b), the formula inverted; options D and E are distractor incomes from the schedule where saving is already positive. Note the answer can be read THREE ways: C = Y, S = 0, or APC = 1 — all one equation in three costumes.' },
      { q: 'At income 800, the average propensity to consume in world W is:', options: ['1.05', '0.90', '0.95', '0.87', '1.00'], answer: 1, explain: 'APC = 720/800 = 0.90, option B at index 1 as pinned. Option A (1.05) is the APC at income 400; option C (0.95) belongs to income 600; option D (0.87) is the APC at 1000; option E (1.00) is the break-even APC at 480. Remember APC = a/Y + b: at 800 the intercept term contributes 0.15 — that is the entire gap between 0.90 and the MPC 0.75.' },
      { q: 'Which statement about the APC of a linear consumption function is true as income grows?', options: ['APC rises toward 1', 'APC equals MPC at every income', 'APC stays constant at the intercept a', 'APC rises further above MPC forever', 'APC falls toward MPC from above'], answer: 4, explain: 'APC = a/Y + b with a > 0, so APC = MPC + a/Y: the average exceeds the marginal by the shrinking term a/Y and falls TOWARD b, never below it — option E at index 4 as pinned. Option A inverts the direction; option B is true only if a = 0; option C confuses the intercept with the whole average; option D denies the shrinkage of a/Y. The condition a > 0 is doing all the work here — with a = 0 the APC would sit ON the MPC forever, the borderline case the proof in exercise 14 rules out.' },
    ] },
    { kind: 'exercises', title: 'Exercises — the MPC ledger', sets: [
      { level: 'L1', questions: [
        { q: 'In world W (C = 120 + 0.75Y), compute consumption at income 400.', answer: 'C = 420 crore', solution: [
          'Split: substitute the row, $C = 120 + 0.75 \\times 400$.',
          'Now, $0.75 \\times 400 = 300$, so $C = 120 + 300$.',
          'Hence $C = 420$ crore — the schedule\u2019s third row.',
          'Check the split: the saving row is $400 - 420 = -20$, exactly as the schedule shows — dissaving, because 400 sits below break-even 480.',
        ] },
        { q: 'In the variant economy V1 (C = 100 + 0.8Y), compute consumption at income 250.', answer: 'C = 300', solution: [
          'Split: $C = 100 + 0.8 \\times 250$.',
          'Now, $0.8 \\times 250 = 200$, so $C = 100 + 200$.',
          'Hence $C = 300$ — and note APC here is $300/250 = 1.2$, still dissaving.',
          'Cross-check with the saving form $S = -100 + 0.2Y$: at 250 it gives $-50$, and indeed $250 - 300 = -50$ — two routes, one row.',
        ] },
      ] },
      { level: 'L2', questions: [
        { q: 'From world W\u2019s schedule, extract the MPC between incomes 600 and 800 and confirm it equals the slope of the consumption line.', answer: 'MPC = 0.75', solution: [
          'Take: $\\Delta Y = 800 - 600 = 200$ and $\\Delta C = 720 - 570 = 150$.',
          'Now, $MPC = \\Delta C/\\Delta Y = 150/200$.',
          'So, MPC $= 0.75$, which is the slope $b$ of $C = 120 + 0.75Y$.',
          'Hence the marginal propensity is constant and equals the line\u2019s slope at every rung.',
        ], figures: [{ caption: 'The ΔC/ΔY ratio bars: 150 over 200 gives MPC 0.75 and the remaining 50 over 200 gives MPS 0.25.', svg: macro3ASF4() }] },
        { q: 'Find the break-even income of world W and verify it on the schedule.', answer: 'Y_B = 480', solution: [
          'Split: break-even is where $C = Y$, so $120 + 0.75Y = Y$.',
          'Now, $0.25Y = 120$ gives $Y = 480$.',
          'Check: at $Y = 480$, $C = 120 + 360 = 480$ and $S = 0$ — the schedule\u2019s fourth row.',
          'Hence the break-even income is 480 crore.',
          'Read it three ways: consumption catches income there, saving crosses zero there, and APC = 1 there — one equation in three costumes.',
        ] },
        { q: 'In V1 (C = 100 + 0.8Y), find the break-even income.', answer: 'Y_B = 500', solution: [
          'Split: solve $100 + 0.8Y = Y$.',
          'Now, $0.2Y = 100$ gives $Y = 500$.',
          'Check: $C = 100 + 400 = 500 = Y$, so saving is exactly zero.',
          'Hence V1 breaks even at 500, higher than world W\u2019s 480 because its intercept is bigger relative to (1 − b).',
        ] },
      ] },
      { level: 'L3', questions: [
        { q: 'Compute the APC of world W at income 800 and reconcile it with the MPC.', answer: 'APC = 0.90', solution: [
          'Split: $APC = C/Y = 720/800$.',
          'Now, $720/800 = 0.90$ exactly.',
          'Reconcile: $APC = a/Y + b = 120/800 + 0.75 = 0.15 + 0.75$.',
          'Hence APC = 0.90 exceeds the MPC 0.75 by the shrinking intercept term 0.15.',
        ], figures: [{ caption: 'The APC arrow read at income 800: consumption 720 over income 800 is 0.90.', svg: macro3ASF2() }] },
        { q: 'Compute the APS of world W at income 600 and check the identity APC + APS = 1 there.', answer: 'APS = 0.05', solution: [
          'Split: $S = 600 - 570 = 30$, so $APS = 30/600$.',
          'Now, $APS = 0.05$ and $APC = 570/600 = 0.95$.',
          'Check: $0.95 + 0.05 = 1$ — the identity holds row by row.',
          'Hence APS = 0.05 at income 600.',
          'Guard: APS is positive here only because 600 sits above break-even — at income 400 the same formula gives $-0.05$, the dissaving sign.',
        ] },
        { q: 'In V1 (C = 100 + 0.8Y), compute APC at income 250 and state whether the economy is dissaving there.', answer: 'APC = 1.20 — dissaving', solution: [
          'Split: $C = 100 + 0.8 \\times 250 = 300$, so $APC = 300/250$.',
          'Now, $APC = 1.20$, which exceeds 1.',
          'So, saving is $250 - 300 = -70$: the economy dissaves 70 at this income.',
          'Hence APC = 1.20 confirms dissaving below V1\u2019s break-even of 500.',
        ] },
      ] },
      { level: 'L4', questions: [
        { q: 'Compute saving at income 600 in world W and show the split C + S = Y.', answer: 'S = 30', solution: [
          'Split: $C = 120 + 0.75 \\times 600 = 570$.',
          'Now, $S = 600 - 570 = 30$.',
          'Check: $570 + 30 = 600$ — the split closes.',
          'Hence saving is 30 crore, the thin sliver in the figure.',
        ], figures: [{ caption: 'The saving read at income 600: the income bar of 600 splits into consumption 570 and a saving sliver of 30.', svg: macro3ASF1() }] },
        { q: 'Given MPC = 0.75 in world W, derive MPS without touching the schedule, then verify it against the saving rows.', answer: 'MPS = 0.25', solution: [
          'Split: the identity gives $MPS = 1 - MPC$.',
          'Now, $MPS = 1 - 0.75 = 0.25$.',
          'Check: saving rises 50 per 200 of income (−70 → −20 → 30 → 80), and $50/200 = 0.25$.',
          'Hence MPS = 0.25 by identity and by schedule alike.',
        ] },
        { q: 'In V1, compute saving at income 600 and the APC there.', answer: 'S = 20, APC ≈ 0.967', solution: [
          'Split: $C = 100 + 0.8 \\times 600 = 580$, so $S = 600 - 580$.',
          'Now, $S = 20$ and $APC = 580/600 = 29/30 ≈ 0.967$.',
          'So, the economy saves but its average propensity is still close to 1, twelve rungs above break-even.',
          'Hence S = 20 and APC ≈ 0.967 — the glide continues.',
          'Compare world W at the same income: APC 0.95 versus 0.967 — V1 stays closer to 1 because its intercept term $100/600$ is fatter than W\u2019s $120/800$ was.',
        ] },
      ] },
      { level: 'L5', questions: [
        { q: 'At which incomes does world W\u2019s household sector dissave, and what is the largest dissaving on the schedule?', answer: 'Below 480; largest is −120 at Y = 0', solution: [
          'Split: dissaving means $S < 0$, which holds left of break-even 480.',
          'Take: the schedule rows 0, 200, 400 carry S = −120, −70, −20.',
          'Now, the largest dissaving is at $Y = 0$: $S = -120 = -a$, the full autonomous consumption.',
          'Hence the sector dissaves below 480 and the deepest hole is −120 at zero income.',
        ], figures: [{ caption: 'Break-even zoom: the C line meets the 45° line at 480; left of it C lies above Y (dissaving), right of it saving opens up.', svg: macro3ASF3() }] },
        { q: 'Construct the full consumption schedule of V1 at incomes 0, 100, 200, 300, 400, 500 and mark its break-even row.', answer: 'C = 100/180/260/340/420/500; break-even at 500', solution: [
          'Split: apply $C = 100 + 0.8Y$ row by row.',
          'Now, the rows are 100, 180, 260, 340, 420 and 500 — each rung adds 80.',
          'Check: at $Y = 500$, $C = 100 + 400 = 500$, so saving is zero there.',
          'Hence the schedule is built and the break-even row is the last one.',
          'Read the rung: each step of 100 income lifts consumption by 80 — the MPC 0.8 in schedule form, eight paise of every extra rupee.',
        ], figures: [{ caption: 'The V1 schedule strip: C = 100 + 0.8Y climbs in 80-unit rungs and catches income at 500.', svg: macro3ASF5() }] },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove that the APC of a linear consumption function with a > 0 strictly exceeds the MPC at every finite income, and that APC falls toward MPC as income grows.', answer: 'APC = MPC + a/Y > MPC, falling in Y', solution: [
          'Split: write $APC = C/Y = (a + bY)/Y$.',
          'Now, $APC = a/Y + b = MPC + a/Y$.',
          'So, with $a > 0$ and finite $Y$, $a/Y > 0$ and therefore $APC > MPC$.',
          'Take the derivative in $Y$: $d(APC)/dY = -a/Y^2 < 0$, so APC strictly falls.',
          'Hence APC → MPC as $Y \\to \\infty$ but never reaches it — the glide is permanent.',
        ], figures: [{ caption: 'The identity APC + APS = 1 with the glide arrow: APC = MPC + a/Y falls toward MPC as income grows.', svg: macro3ASF6() }] },
        { q: 'Verify on world W\u2019s schedule that APC + APS = 1 at every income with a finite APC, and explain why the identity fails to constrain MPC + MPS in any way beyond 1.', answer: 'APC + APS = 1 at all six rows; the marginals are separate ratios', solution: [
          'Split: the identity is algebra, not data: $C/Y + S/Y = (C + S)/Y = Y/Y = 1$.',
          'Now, the rows confirm: 1.35 + (−0.35), 1.05 + (−0.05), 1.00 + 0.00, 0.95 + 0.05, 0.90 + 0.10, 0.87 + 0.13 — all sum to 1.',
          'Take: the marginal identity MPC + MPS = 1 is the CHANGE version, $\\Delta C + \\Delta S = \\Delta Y$ divided through.',
          'Hence the two identities mirror each other, but APC ≠ MPC in general — only the sums are pinned.',
          'The deepest line: the marginal identity lives on CHANGES, the average identity on LEVELS — confusing the two is the single most common error on this topic.',
        ] },
      ] },
    ] },
  ],
}

export {}

export const lessonMacro302: Lesson = {
  id: 'macro-kc-multiplier-geometry',
  number: '3.2',
  title: 'The Multiplier Geometry',
  concepts: ['the multiplier', 'autonomous investment shift', 'the rounds chain', 'geometric series', 'marginal propensity to consume', 'parallel AE shift', 'excess demand wedge'],
  objectives: [
    'Trace one investment injection through the round-by-round spending chain it generates on world W',
    'Sum the rounds as a geometric series and derive ΔY = ΔI/(1 − b) = 240 for the ΔI = 60 shift',
    'Define the multiplier k = 1/(1 − MPC) = 1/MPS and read the k-ladder from MPC 0.5 to 0.9',
    'Read the parallel AE shift on the cross: E at 1080 to E′ at 1320, with the +60 excess-demand wedge at the old equilibrium',
    'Carry the whole machine to variant world V2 (C = 90 + 0.8Y, I = 110) where k = 5',
  ],
  prerequisites: ['macro-kc-mpc-ledger'],
  sources: ['ncert-macro-income-determination', 'mankiw-macro-arc'],
  blocks: [
    { kind: 'para', text: 'Lesson 3.1 built the consumption ledger and ended with a promise: the slope b would turn out to govern everything this chapter computes. This lesson keeps that promise. It begins with the smallest possible experiment — firms raise planned investment by 60 crore and hold it there — and asks what happens to national income. The naive answer is “income rises by 60”. The true answer on world W is that income rises by 240, four times the injection, and the lesson’s job is to make that factor of four feel inevitable rather than magical. The extra 180 is not created out of nothing: it is the injection being spent, received, re-spent, received again — passed along the consumption ledger in ever-smaller rounds until the chain dies away.' },
    { kind: 'para', text: 'The mechanism deserves a name before the arithmetic: this is the multiplier, the single most quoted number in Keynesian macroeconomics and a fixture of every exam board this chapter serves. CUET economics asks its definition; CBSE class 12 asks its numericals; UGC-NET Economics unit 2 asks for its derivation from the consumption function; IES general economics paper 1 embeds it inside two-sector and three-sector models. All of those questions reduce to one geometric picture — a chain of shrinking spending rounds converging to a finite total — and one algebraic object, the geometric series. By the end of this lesson you will be able to produce the picture, the series and the number k = 4 in about ninety seconds, which is exactly the pace the papers demand.' },
    { kind: 'heading', text: 'One Injection, Many Rounds' },
    { kind: 'para', text: 'Set the scene precisely on world W. The baseline equilibrium was computed in lesson 3.1’s cross-preview and re-derived here: aggregate expenditure is $AE = C + I = 120 + 0.75Y + 150 = 270 + 0.75Y$, and equilibrium income solves $270 + 0.75Y = Y$, giving $Y^* = 270/0.25 = 1080$ crore. At that income, households consume $120 + 0.75 \\times 1080 = 930$, firms invest 150, and every rupee of output finds a buyer. Now suppose firms decide to spend 60 more on plant and equipment every period — a permanent rise of planned investment from 150 to 210. Nothing else changes: the consumption function keeps its intercept 120 and its slope 0.75.' },
    { kind: 'para', text: 'Follow the 60 through the economy round by round. Round 1: firms pay 60 to workers, suppliers and contractors — national income rises by exactly 60 in that period. Round 2: those recipients now have 60 of extra income, and out of every extra rupee they spend 0.75, so consumption rises by $0.75 \\times 60 = 45$ — income rises another 45. Round 3: the 45 earned in round 2 generates $0.75 \\times 45 = 33.75$ of new spending. Round 4: $0.75 \\times 33.75 = 25.3125$. Each round takes the previous round’s income, multiplies it by the MPC 0.75, and passes it on; the remaining 0.25 of each round leaks into saving and drops out of the demand stream forever. Figure 1 draws the decaying bars; the arithmetic is the geometry.' },
    { kind: 'para', text: 'Where does each round physically come from? From the same inventory signal that lesson 3.1 previewed and lesson 3.4 will formalise. In round 1 the firms’ 60 crore of new plant orders become 60 crore of wages, profits and materials payments — that is income created, no mystery. In round 2 the recipients buy 45 crore of goods, and the shops and factories that sell them discover the sales not by reading the papers but by watching their own shelves: stocks run down 45 faster than planned, so production schedules are raised 45 for the next period, and those raises become round 2’s income payments. Round 3 repeats the discovery at the smaller scale 33.75. The chain is thus not an abstraction layered on the ledger — it IS the ledger responding, period by period, to stock movements that every round leaves behind. This is also why the model assumes firms ACCOMMODATE demand rather than raise prices: the inventory drain is the news, and output, not price, is the messenger — the fixed-price assumption lesson 3.5 will name as the model’s boundary.' },
    { kind: 'para', text: 'Two features of the chain are worth naming now because they carry the whole lesson. First, it is a CONSTANT-ratio chain: each round is exactly 0.75 of the previous one, because the MPC is the same at every level of income on a linear consumption function — the constancy that lesson 3.1 proved on the schedule is precisely what makes the chain a geometric progression. Second, the chain is INFINITE in length but FINITE in total: the rounds never reach zero, yet they shrink fast enough that their sum converges. The total of the chain, whatever it is, is the total rise in equilibrium income — and computing that total is the next heading’s work.' },
    { kind: 'callout', tone: 'definition', title: 'The multiplier', text: 'The multiplier k is the ratio of the change in equilibrium income to the change in autonomous spending that caused it: $k = \\Delta Y / \\Delta I$. On world W, a ΔI of 60 ultimately raises Y by 240, so $k = 240/60 = 4$. Equivalently — and this is the form the next derivation proves — $k = 1/(1 - MPC) = 1/MPS$.' },
    { kind: 'heading', text: 'The Rounds Table and the Geometric Series' },
    { kind: 'para', text: 'Write the chain as a table and the series appears on its own. Round 1 contributes 60 (the injection itself). Round 2 contributes $60 \\times 0.75 = 45$. Round 3 contributes $60 \\times 0.75^2 = 33.75$; round 4, $60 \\times 0.75^3 = 25.3125$; round 5, $60 \\times 0.75^4 = 18.984375$; round 6, $60 \\times 0.75^5 = 14.23828125$. The running totals tell the convergence story: after round 1 the income gain so far is 60; after round 2, 105; after round 3, 138.75; after round 4, 164.0625; after round 5, 183.046875; after round 6, 197.28515625. The rounds are still adding something — but each addition is three quarters of the last, and the totals are visibly flattening toward a ceiling.' },
    { kind: 'table', caption: 'The round-by-round chain on world W for ΔI = 60', head: ['Round', 'Spending this round', 'Running total ΔY', 'Still to come'], rows: [
      ['R1', '60', '60', '180'],
      ['R2', '45', '105', '135'],
      ['R3', '33.75', '138.75', '101.25'],
      ['R4', '25.3125', '164.0625', '75.9375'],
      ['R5', '18.984375', '183.046875', '56.953125'],
      ['R6', '14.23828125', '197.28515625', '42.71484375'],
      ['… to ∞', '→ 0', '240', '0'],
    ] },
    { kind: 'para', text: 'The last row of the table is the engine-check that keeps the arithmetic honest: the rounds after round 6 must add exactly $240 - 197.28515625 = 42.71484375$, and the geometric formula will confirm that number to the last decimal. Notice how the “still to come” column itself shrinks by 0.75 each row — the tail of the series is a smaller copy of the whole series, which is the self-similar structure that makes the algebra below work. Figure 2 walks the running total up the staircase toward the dashed 240 line; six rounds get you 82 percent of the way, and the endless tail contributes the remaining 42.71 in ever-tinier instalments.' },
    { kind: 'para', text: 'The “still to come” column rewards one more look, because it is a formula in disguise. After n rounds, the remaining tail is always the next-round spending divided by the leakage: $\\Delta I \\times b^n / (1 - b)$. After round 6 that is $60 \\times 0.75^6 / 0.25 = 42.71484375$ — precisely the table’s last entry, and the engine confirms the identity to the last decimal. The tail shrinks by 0.75 per row because the tail IS the unspent remainder: whatever has not yet been re-spent is exactly what still can be, and each round spends three quarters of it. Six rounds carry 197.28515625 of the 240 — about 82 percent — so a student who sums only six rounds on a timed paper and then “estimates the rest” lands within 43 of the truth; the formula closes those last 43 exactly, and examiners expect it closed.' },
    { kind: 'figure', caption: 'Figure 1 · The spending rounds: 60, 45, 33.75, 25.31, 18.98 and 14.24 — every round is 0.75 of the one before, a decaying chain that converges.', svg: macro3BFig2() },
    { kind: 'derivation', title: 'Summing the chain: the geometric series', statement: 'The total income change is the sum of all rounds: $\\Delta Y = 60 + 60 \\times 0.75 + 60 \\times 0.75^2 + \\cdots$, an infinite geometric series with first term 60 and common ratio 0.75.', steps: [
      { label: 'Write the sum', formula: '\\Delta Y = \\Delta I \\left(1 + b + b^2 + b^3 + \\cdots\\right)', explanation: 'with ΔI = 60 the injection and b = 0.75 the re-spending ratio.' },
      { label: 'Multiply by the ratio', formula: 'b \\cdot \\Delta Y = \\Delta I \\left(b + b^2 + b^3 + \\cdots\\right)', explanation: 'every term shifts one place — the tail of the original series.' },
      { label: 'Subtract', formula: '\\Delta Y - b\\,\\Delta Y = \\Delta I', explanation: 'the infinite tails cancel, leaving only the first term on the right.' },
      { label: 'Solve', formula: '\\Delta Y (1 - b) = \\Delta I \\;\\Rightarrow\\; \\Delta Y = \\frac{\\Delta I}{1 - b}', explanation: 'the series sum formula: first term over (1 − ratio).' },
      { label: 'Evaluate on world W', formula: '\\Delta Y = \\frac{60}{1 - 0.75} = \\frac{60}{0.25} = 240', explanation: 'the six visible rounds reached 197.28515625; the tail after round 6 is 240 − 197.28515625 = 42.71484375, and indeed 60 × 0.75⁶ / 0.25 = 42.71484375 — the table’s last row confirmed.' },
    ], result: 'The chain sums to $\\Delta Y = \\Delta I / (1 - b) = 240$: one round of spending is amplified exactly fourfold by the re-spending it triggers.' },
    { kind: 'para', text: 'The subtraction trick in step three is worth one more sentence, because it is the same move every exam model solution uses. The series S and the series b·S differ only by their first term: everything from the second term of S onward IS the whole of b·S. So S − b·S collapses an infinite sum to a single first term — the tail cancels by construction, not by approximation. That is why the answer 240 is EXACT, not “240 and a bit”: the rounds continue forever, but the series was closed algebraically in four lines. When a marking scheme prints the multiplier derivation, these are the four lines it prints, and the numbers substituted after them are the ones this table pinned.' },
    { kind: 'figure', caption: 'Figure 2 · The partial-sums staircase: 60, 105, 138.75, 164.06, 183.05 and 197.29 after six rounds, climbing toward the dashed total of 240.', svg: macro3BFig3() },
    { kind: 'para', text: 'Read k = 1/MPS from the saving side and the multiplier stops being mysterious. Each round leaks into saving — 0.25 of every rupee on world W — and the chain continues only with what is NOT leaked. So the total amplification is the reciprocal of the fraction lost per round: leak a quarter, amplify fourfold; leak a fifth, amplify fivefold; leak a tenth, amplify tenfold. This is the reading that makes the policy debates of the 1930s and 1940s — and every modern stimulus argument — intelligible: an injection works through the rounds, and its reach is priced by the household saving decision, not by the size of the public programme. The same reading prices the danger lesson 3.3 will dramatise: anything that RAISES the leak per round (a thrift drive, for instance) shortens the chain and shrinks the income the same injection can carry — the multiplier and the propensity ledger are one mechanism viewed from its two ends.' },
    { kind: 'heading', text: 'The Multiplier Defined' },
    { kind: 'para', text: 'The series answer hides a shortcut that examiners expect you to find. Look at the result $\\Delta Y = \\Delta I/(1-b)$: the amplification factor depends ONLY on the slope b, not on the size of the injection, not on the level of income, not on where the economy started. That factor is the multiplier: $k = 1/(1-b)$. On world W, $k = 1/(1-0.75) = 1/0.25 = 4$. Since $1 - b$ is the MPS, the multiplier is equally $k = 1/MPS$ — the two propensity identities of lesson 3.1 now price how hard any injection works. A thrifty economy (large MPS) spends a small share of each round and lets the chain die fast; a spendthrift economy (large MPC) passes nearly everything along and lets the chain run far.' },
    { kind: 'derivation', title: 'Deriving k = 1/(1 − b) from equilibrium, without the series', statement: 'Equilibrium requires income to equal aggregate expenditure. Write the equilibrium condition before and after the injection, subtract, and the multiplier falls out in three lines.', steps: [
      { label: 'Equilibrium before and after', formula: 'Y = a + bY + I \\quad\\text{and}\\quad Y + \\Delta Y = a + b(Y + \\Delta Y) + I + \\Delta I', explanation: 'the consumption function absorbs its own income change — that is the feedback.' },
      { label: 'Subtract the first from the second', formula: '\\Delta Y = b\\,\\Delta Y + \\Delta I', explanation: 'the a, I and Y terms cancel; only the changes survive.' },
      { label: 'Collect the ΔY terms', formula: '\\Delta Y (1 - b) = \\Delta I', explanation: 'income rises by the injection plus the induced consumption b·ΔY.' },
      { label: 'Divide', formula: 'k = \\frac{\\Delta Y}{\\Delta I} = \\frac{1}{1 - b} = \\frac{1}{MPS}', explanation: 'on world W: k = 1/0.25 = 4, so ΔY = 4 × 60 = 240 — the series answer, reached without summing anything.' },
    ], result: '$k = \\dfrac{1}{1-b} = \\dfrac{1}{MPS}$ — the multiplier is the reciprocal of the leakage rate out of each round.' },
    { kind: 'para', text: 'The ladder of multipliers makes the sensitivity concrete, and it is the form in which CUET and CBSE papers print the question. At MPC 0.5 half of every round leaks away and $k = 2$; at 0.6, $k = 2.5$; at our world’s 0.75, $k = 4$; at 0.8, $k = 5$; at 0.9, $k = 10$. The steps GROW as MPC rises — the same 0.05 step from 0.75 to 0.8 adds one whole unit to k, while the step from 0.5 to 0.6 added half. Figure 4 draws the curve: flat and gentle at low MPC, rising steeply, and exploding toward infinity as MPC approaches 1 — an economy that re-spends everything would never settle, the no-leakage pathology the theory politely excludes by insisting $0 < MPC < 1$.' },
    { kind: 'table', caption: 'The k-ladder: the multiplier at five MPCs', head: ['MPC', 'MPS = 1 − MPC', 'k = 1/(1 − MPC)'], rows: [
      ['0.5', '0.5', '2'],
      ['0.6', '0.4', '2.5'],
      ['0.75 (world W)', '0.25', '4'],
      ['0.8', '0.2', '5'],
      ['0.9', '0.1', '10'],
    ] },
    { kind: 'figure', caption: 'Figure 3 · The multiplier curve k = 1/(1 − MPC) through the five ladder points, with world W running at MPC 0.75 where k = 4.', svg: macro3BFig4() },
    { kind: 'callout', tone: 'theorem', title: 'The multiplier theorem (two-sector form)', text: 'In a two-sector economy with a linear consumption function $C = a + bY$ and autonomous investment I, a permanent change ΔI in investment changes equilibrium income by $\\Delta Y = k \\cdot \\Delta I$ with $k = 1/(1-b)$, PROVIDED $0 < b < 1$. The convergence condition is exactly the psychological-law bound of lesson 3.1: the chain converges if and only if some positive fraction of every round leaks into saving.' },
    { kind: 'callout', tone: 'insight', title: 'Why k does not care how big the shock is', text: 'Nothing in $k = 1/(1-b)$ mentions ΔI. A 6-crore injection and a 600-crore injection are amplified by the same 4 on world W — the multiplier is a PROPERTY of the consumption slope, not of the shock. Exam questions exploit this from both ends: given ΔI and k, find ΔY (multiply); given ΔY and ΔI, find k (divide); given k, find MPC via $b = 1 - 1/k$. Three question shapes, one identity.' },
    { kind: 'heading', text: 'The Cross Geometry of the Shift' },
    { kind: 'para', text: 'Now put the same story back on the 45° diagram where lesson 3.1 taught you to read equilibrium. Before the shift, aggregate expenditure is $AE_0 = 270 + 0.75Y$ and crosses the 45° line at $E = (1080, 1080)$. After the shift, investment is 210, so $AE_1 = 330 + 0.75Y$ — the SAME slope, an intercept 60 higher. That is the geometric signature of an autonomous spending change: the whole AE line LIFTS in parallel, it does not pivot. Figure 4 draws both lines; E′ sits where $AE_1$ crosses the 45° line, at $Y = 330/0.25 = 1320$. The horizontal distance between the two crossings is $1320 - 1080 = 240$ — the multiplier arithmetic of the last two headings, read as pure geometry.' },
    { kind: 'figure', caption: 'Figure 4 · The cross shift: AE₀ (intercept 270) and AE₁ (intercept 330) rise in parallel; the equilibrium moves from E at 1080 to E′ at 1320, and the +60 excess-demand wedge opens at the old equilibrium.', svg: macro3BFig1() },
    { kind: 'para', text: 'The wedge at the old equilibrium is the geometry of the ADJUSTMENT, and it is where examiners hide their trickiest options. At the old income 1080, the new spending line promises $330 + 0.75 \\times 1080 = 1140$ of planned expenditure against output of only 1080: demand exceeds supply by exactly 60, the vertical gap drawn in Figure 4. Firms discover this gap not by reading diagrams but by their STOCKS: orders exceed output, inventories drain by 60 that period, and the drain is the signal to produce more. Output rises, income rises, consumption rises with it — and the gap shrinks each period by the leak, until output has climbed the full 240 to 1320 where planned spending exactly equals output again and inventories hold steady. The wedge is 60; the journey it launches is 240 = 4 × 60; the stop is E′.' },
    { kind: 'para', text: 'The pace of the journey is worth a paragraph because exam options sometimes ask for it. After n periods of adjustment, the remaining gap is $\\Delta I \\times b^n$ — the unspent remainder of the original wedge — so income at that moment stands at $Y^* + \\Delta Y(1 - b^n)$. After four periods on world W the gap has shrunk to $60 \\times 0.75^4 = 18.98$, and income has covered $240 - 75.94 = 164.06$ of its journey — the same numbers as the rounds table, of course, because the adjustment IS the chain wearing different clothes. One honest caveat names the model’s silence: a “period” is one pass of the ledger (one production-and-payment cycle), not a calendar month, so the geometry says nothing about whether the full 240 takes six weeks or six quarters to land. What the geometry does guarantee is the SEQUENCE — each period closes three quarters of whatever gap remains — and that sequence is the multiplier’s fingerprint in any data set that records the adjustment honestly.' },
    { kind: 'example', title: 'One shift, three equivalent computations', steps: [
      'Split: the injection is ΔI = 60 on world W (k = 4), so the series route gives the rounds 60, 45, 33.75, 25.31, … summing to 240.',
      'Now, the formula route: ΔY = ΔI/(1 − b) = 60/0.25 = 240 — the same answer in one line.',
      'Check: the geometry route — new equilibrium Y = (120 + 210)/0.25 = 330/0.25 = 1320, old equilibrium 1080, difference 240.',
      'Hence all three routes agree: ΔY = 240, and any exam answer that prints 60, 105 or 1320 alone has stopped one step short.',
      '∴ The multiplier is the bridge between the rounds story and the cross story — 240 is both the sum of the chain and the distance from E to E′.',
    ], answer: 'ΔY = 240 by series, formula and geometry alike' },
    { kind: 'callout', tone: 'warn', title: 'The parallel-shift trap', text: 'An autonomous change (ΔI = +60, or a fall in autonomous consumption in lesson 3.3) SHIFTS the AE line in parallel: intercept moves, slope stays at b. An MPC change PIVOTS the line around its intercept. Exams blur them: if the question says “investment rises by 60”, the slope must remain 0.75 — an answer that re-derives a new MPC or a new k has misread the sentence. Before computing ΔY, ask: which parameter moved?' },
    { kind: 'heading', text: 'The Exam Corner' },
    { kind: 'para', text: 'The multiplier is the most heavily drilled object in the short-run macro register, and each board asks it in a characteristic costume. CBSE class 12 macroeconomics prints the numericals almost verbatim from this lesson’s exercises: given C and I, find equilibrium; given ΔI and MPC, find ΔY; state the value of k. CUET economics drills the definition and the k-ladder. UGC-NET Economics unit 2 adds the derivation (the three-line subtract-equilibria proof above is its model answer) and pairs the multiplier with the paradox of thrift — lesson 3.3’s story. IES general economics paper 1 embeds the two-sector machine inside questions about the effectiveness of public investment, where the multiplier is the reason a 60-crore programme can move a 240-crore income aggregate. The drill to overlearn: read a and b off the function, form k = 1/(1−b), multiply — three moves, ninety seconds.' },
    { kind: 'para', text: 'The idea has a history worth one honest paragraph, named rather than claimed. The amplification argument entered economics in the early 1930s — Richard Kahn’s employment multiplier circulated first, and Keynes’s General Theory carried the investment multiplier into the core of macroeconomics two years later; our lesson’s language of rounds, leakages and the reciprocal of the leak is the teaching distillation of that argument, standard in every introductory text since. What the history adds is a caution the arithmetic already shows: the multiplier is only as big as the leak is small, so its estimates moved with the data — early advocacy priced it high, later econometrics found smaller values as leakages (taxes, imports, price responses) entered the ledger. This chapter’s two-sector world deliberately keeps only the saving leak, which is why k = 4 here is a teaching number, not a forecast; the multi-sector extensions are chapter 4’s register. Our world W remains our own arithmetic throughout — the historical claims are the literature’s public record.' },
    { kind: 'para', text: 'One honest cross-check closes the lesson, cited rather than reproduced. NCERT’s Introductory Macroeconomics runs its own multiplier chapter on the pair $C = 40 + 0.8Y$ with investment rising from 10 to 20: there the multiplier is $1/0.2 = 5$, the equilibrium climbs from 250 to 300, and the income change is $\\Delta Y = 50 = 5 \\times 10$ — the SAME machine, different parameters, different numbers. Our world W (120, 0.75, 150 → 210) is our own arithmetic and pins 1080 → 1320, ΔY = 240 = 4 × 60; the NCERT pair appears here only to show that the method transfers unchanged and that the multiplier always equals $1/(1-b)$ whatever a and b happen to be. If an exam question quotes NCERT’s numbers, use NCERT’s k of 5; if it quotes world W, use 4 — never carry a multiplier across worlds.' },
    { kind: 'callout', tone: 'exam', title: 'The exam corner', text: 'Three question shapes cover nearly every multiplier mark ever printed: (1) compute k from MPC or MPS and apply it ($k = 1/(1-b) = 1/MPS$); (2) run the rounds table for n rounds and find the remaining tail ($60 \\times 0.75^6/0.25$ style); (3) reconstruct the shift on the cross — new intercept, new crossing, ΔY as the horizontal distance. The distractor to refuse: reading ΔY = ΔI (the first-round-only answer) or ΔY = k × Y (multiplying by income instead of the injection). The units are always crore and the answer is always the FULL chain, not its first round.' },
    { kind: 'list', marker: 'roman', items: [
      'Identify the parameters: read a, b and I off the consumption and investment lines, and the change ΔI off the sentence.',
      'Form the multiplier: $k = 1/(1-b) = 1/MPS$ — one division, and MPS is its complement.',
      'Multiply: $\\Delta Y = k \\times \\Delta I$, the full chain total, never its first round.',
      'Verify on the cross: intercept (a + I) rises by ΔI, the crossing moves to (a + I + ΔI)/(1 − b), and the horizontal distance must equal ΔY.',
    ] },
    { kind: 'heading', text: 'Reading Another World: V2’s Steeper Chain' },
    { kind: 'para', text: 'Every skill transfers to any other linear world, and the exercises drill variant V2 systematically: $C = 90 + 0.8Y$ with autonomous investment $I = 110$. The baseline equilibrium is $Y^* = (90 + 110)/0.2 = 1000$; the multiplier is $k = 1/(1-0.8) = 5$; an investment rise of 50 (to 160) lifts the AE intercept from 200 to 250 in parallel and moves the crossing to $Y_1 = 250/0.2 = 1250$, so $\\Delta Y = 250 = 5 \\times 50$. The rounds run 50, 40, 32 — a slower decay (each round is four fifths of the last) that sums to the bigger total. Figure SF5 in the exercises draws V2’s shift; note how the steeper slope 0.8 makes the AE line hug the 45° line more tightly, so the same-sized parallel lift pushes the crossing much further — 250 of income per 50 of injection against world W’s 240 per 60.' },
    { kind: 'para', text: 'The comparison prices the slope one last time. World W’s MPC of 0.75 leaks a quarter of each round; V2’s 0.8 leaks only a fifth — and the multiplier feels that difference as 4 versus 5. Geometrically, V2’s AE line sits closer to the 45° line, so its excess-demand wedge (50 at the old equilibrium of 1000: $AD(1000) = 250 + 0.8 \\times 1000 = 1050$) takes longer to close and travels further. The lesson’s machine — rounds, series, k, parallel shift, wedge, new crossing — is invariant across worlds; only the parameters change. Master it once on world W and V2 is the same five moves with different constants, which is precisely why every exam board reuses the same question skeleton with fresh numbers each year.' },
    { kind: 'para', text: 'A last calibration before the drill: check the V2 wedge against V2’s own geometry the way the heading-4 wedge was checked on W. At V2’s old equilibrium of 1000, the new line promises $250 + 0.8 \\times 1000 = 1050$ against output 1000 — a wedge of exactly 50, the injection itself, as it must be. But the JOURNEY the wedge launches is 250, five times as far, because each round of V2’s adjustment closes only four fifths of the remaining gap. Same wedge, longer journey — that sentence is the whole difference between a multiplier of 4 and a multiplier of 5, and it is the sentence to reach for whenever an exam asks “which economy’s income responds more?” without printing a single function: the one that leaks less per round.' },
    { kind: 'formula', name: 'The multiplier (two-sector)', latex: 'k = \\frac{1}{1-b} = \\frac{1}{MPS}, \\qquad \\Delta Y = k \\cdot \\Delta I', note: 'world W: k = 1/0.25 = 4; the ΔI = 60 shift → ΔY = 240' },
    { kind: 'formula', name: 'The geometric series sum', latex: '\\Delta Y = \\Delta I\\left(1 + b + b^2 + \\cdots\\right) = \\frac{\\Delta I}{1-b}', note: 'six rounds reach 197.28515625; the tail 42.71484375 closes the sum to 240 exactly' },
    { kind: 'formula', name: 'The parallel AE shift', latex: 'AE_0 = (a + I) + bY \\;\\longrightarrow\\; AE_1 = (a + I + \\Delta I) + bY', note: 'intercept 270 → 330, slope unchanged 0.75; the crossing moves 1080 → 1320' },
    { kind: 'para', text: 'A closing habit, then the drill. Every multiplier question decomposes into the same four moves: IDENTIFY the parameters (a, b, I, and the change ΔI), FORM the multiplier $k = 1/(1-b)$, MULTIPLY to get ΔY, and VERIFY on the cross (new intercept, new crossing, the distance between them). The rounds table is the story of WHY the formula works; the formula is the story’s shortcut; the cross is where both land. Lesson 3.3 now runs the machine in reverse — an autonomous FALL in consumption — and finds that the same k that amplifies investment amplifies thrift’s damage, which is where the multiplier stops being a curiosity and becomes a paradox.' },
    { kind: 'terms', items: [
      { term: 'Multiplier (k)', def: 'The ratio of the final change in equilibrium income to the autonomous spending change that caused it: $k = \\Delta Y/\\Delta I = 1/(1-b) = 1/MPS$. World W: 4.' },
      { term: 'Round (of the chain)', def: 'One pass of the injection’s purchasing power through the economy: income received becomes 0.75 of it re-spent. World W’s first six rounds: 60, 45, 33.75, 25.3125, 18.984375, 14.23828125.' },
      { term: 'Geometric series sum', def: 'The closure of the infinite chain: $\\Delta I/(1-b)$ — exact, not approximate, because the tail cancels in the S − bS subtraction. World W: 60/0.25 = 240.' },
      { term: 'Parallel shift', def: 'The geometric effect of an autonomous spending change: the AE line’s intercept rises by ΔI while the slope b stays fixed. Intercepts 270 → 330 on world W’s shift.' },
      { term: 'Excess-demand wedge', def: 'The vertical gap between planned expenditure and output at the OLD equilibrium after a positive shift — exactly ΔI wide (60 at income 1080). It is the inventory drain that drives the adjustment.' },
      { term: 'Convergence condition', def: 'The chain sums to a finite total if and only if $0 < b < 1$ — some of every round leaks into saving. At b = 1 the series diverges and no equilibrium exists.' },
      { term: 'k-ladder', def: 'The multiplier’s sensitivity table: MPC 0.5 → k 2, 0.6 → 2.5, 0.75 → 4, 0.8 → 5, 0.9 → 10. The same MPC step buys more k as MPC grows.' },
      { term: 'Inverse multiplier read', def: 'Working backwards: $\\Delta I = \\Delta Y / k$, and from a given k the MPC follows as $b = 1 - 1/k$. A k of 4 implies MPC 0.75 and MPS 0.25.' },
    ] },
    { kind: 'quiz', title: 'Self-check — the multiplier geometry', items: [
      { q: 'On world W (C = 120 + 0.75Y, I = 150), a permanent ΔI of +60 ultimately raises equilibrium income by:', options: ['60', '105', '180', '240', '300'], answer: 3, explain: 'ΔY = k × ΔI = 4 × 60 = 240, which is option D as pinned. Option A (60) stops after round 1 — the first-round-only error; option B (105) adds only the second round; option C (180) subtracts the injection from the total instead of multiplying; option E (300) applies k = 5, V2’s multiplier, to world W’s shock. The chain check: 60 + 45 + 33.75 + … converges to exactly 240.' },
      { q: 'The value of the multiplier k in world W is:', options: ['2', '2.5', '3', '4', '5'], answer: 3, explain: 'k = 1/(1 − MPC) = 1/(1 − 0.75) = 1/0.25 = 4, which is option D as pinned — equally 1/MPS = 1/0.25. Option A is the MPC 0.5 multiplier; option B belongs to MPC 0.6; option C has no world-W support; option E is the k of MPC 0.8 (V2). A thirty-second guard: k is the reciprocal of the LEAKAGE rate, so a leakage of 0.25 gives 4.' },
      { q: 'After the ΔI = +60 shift, the new equilibrium income of world W is:', options: ['1080', '1140', '1200', '1320', '1440'], answer: 3, explain: 'The new crossing solves (120 + 210)/0.25 = 330/0.25 = 1320, which is option D as pinned. Option A is the OLD equilibrium; option B is AD(1080) = 1140, the spending PROMISE at the old income — the wedge, not the landing; option C is an unsourced midpoint; option E would need ΔI of 90. Cross-check: 1080 + 240 = 1320, the old equilibrium plus the multiplied injection.' },
      { q: 'Which of these MPCs produces the LARGEST multiplier?', options: ['0.5', '0.6', '0.75', '0.8', '0.9'], answer: 4, explain: 'k = 1/(1 − MPC) grows with MPC: 2, 2.5, 4, 5 and 10 across the five options — so MPC 0.9 with k = 10 is option E at index 4 as pinned. The leak is only 0.1 per round, so the chain runs longest. Option A is the smallest; the middle three sit progressively higher on the k-ladder; the curve of Figure 3 shows k exploding as MPC approaches 1.' },
      { q: 'When investment rises from 150 to 210 on world W, the AE line:', options: ['pivots steeper around its intercept', 'shifts down 60 with the slope unchanged', 'shifts up 60 with the slope unchanged at 0.75', 'stays exactly where it is', 'shifts up 240'], answer: 2, explain: 'An autonomous change lifts the intercept by ΔI and leaves the slope alone: AE goes from 270 + 0.75Y to 330 + 0.75Y — a parallel shift of 60, which is option C at index 2 as pinned. Option A confuses an MPC change with an investment change; option B has the direction backwards; option D ignores the injection; option E shifts by the INCOME change 240 instead of the SPENDING change 60 — the intercept moves 60, the crossing moves 240.' },
    ] },
    { kind: 'exercises', title: 'Exercises — the multiplier geometry', sets: [
      { level: 'L1', questions: [
        { q: 'On world W, investment rises permanently by 60. What is the spending of round 2 of the chain, and why is it not 60?', answer: 'Round 2 spends 45 — 0.75 × 60', solution: [
          'Split: round 1 delivers ΔI = 60 of new income to households.',
          'Now, re-spending is the MPC: $0.75 \\times 60 = 45$.',
          'So, round 2 adds 45, and the missing 15 leaked into saving ($0.25 \\times 60$).',
          'Hence the chain decays from its first step — only the injection itself is ever the full 60.',
        ] },
        { q: 'Compute the multiplier of variant world V2 (C = 90 + 0.8Y).', answer: 'k = 5', solution: [
          'Split: read the slope, MPC = 0.8, so the leakage MPS = 0.2.',
          'Now, $k = 1/(1 - 0.8) = 1/0.2$.',
          'So, k = 5 — each round passes on four fifths, and five times the injection lands as income.',
          'Hence V2 multiplies harder than world W (5 against 4) because it leaks less each round.',
        ] },
      ] },
      { level: 'L2', questions: [
        { q: 'Derive the baseline equilibrium income of world W from the expenditure lines C = 120 + 0.75Y and I = 150.', answer: 'Y* = 1080', solution: [
          'Split: aggregate expenditure is $AE = 120 + 0.75Y + 150 = 270 + 0.75Y$.',
          'Now, equilibrium sets $AE = Y$, so $270 + 0.75Y = Y$.',
          'So, $0.25Y = 270$ gives $Y^* = 1080$.',
          'Check: at 1080, $C = 120 + 810 = 930$ and $930 + 150 = 1080$ — the accounts close.',
          'Hence the economy rests at 1080 crore before any shift.',
        ] },
        { q: 'Using the multiplier shortcut, compute the total income change when world W’s investment rises permanently by 60.', answer: 'ΔY = 240', solution: [
          'Split: form the multiplier first: $k = 1/(1 - 0.75) = 4$.',
          'Now, $\\Delta Y = k \\times \\Delta I = 4 \\times 60$.',
          'So, ΔY = 240 — the rounds 60, 45, 33.75, 25.31, … must sum to this.',
          'Hence income travels from 1080 to 1320, four steps of the injection’s size.',
        ], figures: [{ caption: 'The E → E′ read: the parallel lift of 60 moves the crossing from 1080 to 1320 — a horizontal distance of 240.', svg: macro3BSF1() }] },
        { q: 'Find the baseline equilibrium income of V2 (C = 90 + 0.8Y, I = 110).', answer: 'Y* = 1000', solution: [
          'Split: $AE = 90 + 0.8Y + 110 = 200 + 0.8Y$.',
          'Now, $200 + 0.8Y = Y$ gives $0.2Y = 200$.',
          'So, $Y^* = 1000$.',
          'Hence V2 rests at 1000 crore — a smaller economy than world W with a bigger multiplier waiting inside it.',
        ] },
      ] },
      { level: 'L3', questions: [
        { q: 'After world W’s ΔI = +60, compute the new equilibrium income directly from the shifted expenditure line.', answer: 'Y₁ = 1320', solution: [
          'Split: investment is now 210, so $AE_1 = 120 + 0.75Y + 210 = 330 + 0.75Y$.',
          'Now, $330 + 0.75Y = Y$ gives $0.25Y = 330$.',
          'So, $Y_1 = 1320$.',
          'Check: $1320 - 1080 = 240 = 4 \\times 60$ — the multiplier agrees with the direct solve.',
          'Hence the new resting point is 1320 crore.',
        ] },
        { q: 'At the OLD equilibrium income of 1080, how large is the excess demand after the shift, and what does it do to inventories?', answer: 'Excess demand = 60; inventories drain', solution: [
          'Split: planned spending at 1080 on the new line is $330 + 0.75 \\times 1080 = 330 + 810 = 1140$.',
          'Now, output is still 1080, so the gap is $1140 - 1080 = 60$.',
          'So, orders outrun output: firms meet the extra 60 out of stocks, and inventories FALL by 60.',
          'Hence the drain is the production signal — it is the wedge that starts the 240 climb.',
        ], figures: [{ caption: 'The wedge zoom at Y = 1080: the new AE line promises 1140 against output 1080 — a 60-unit gap that drains stocks.', svg: macro3BSF2() }] },
        { q: 'In V2, investment rises permanently by 50. Compute the total income change and the new equilibrium.', answer: 'ΔY = 250; Y₁ = 1250', solution: [
          'Split: V2’s multiplier is $k = 1/0.2 = 5$.',
          'Now, $\\Delta Y = 5 \\times 50 = 250$.',
          'So, income climbs from 1000 to $1000 + 250 = 1250$.',
          'Check: the shifted line $250 + 0.8Y = Y$ gives $0.2Y = 250$, so $Y_1 = 1250$ — two routes, one answer.',
          'Hence the same-sized shock travels further in V2 than in world W (250 against 240 from a 50 against a 60 shock).',
        ], figures: [{ caption: 'The V2 cross: AE₀ (intercept 200) crosses at 1000, AE₁ (intercept 250) crosses at 1250 — k = 5 amplifies the 50-unit lift.', svg: macro3BSF5() }] },
      ] },
      { level: 'L4', questions: [
        { q: 'On world W’s chain, compute the running total after four rounds and the amount still to come.', answer: '164.0625 done; 75.9375 to come', solution: [
          'Split: the rounds are 60, 45, 33.75 and 25.3125 ($60 \\times 0.75^3$).',
          'Now, the running total is $60 + 45 + 33.75 + 25.3125 = 164.0625$.',
          'So, the tail is $240 - 164.0625 = 75.9375$.',
          'Hence four rounds carry 68.4 percent of the total; the endless tail carries the rest.',
        ], figures: [{ caption: 'The chain boxes: 60 → 45 → 33.75 → …, each round 0.75 of the last, summing to 240.', svg: macro3BSF3() }] },
        { q: 'Two economies face the same ΔI = 60: world W (MPC 0.75) and a world with MPC 0.8. Compare the two income changes.', answer: '240 against 300', solution: [
          'Split: the multipliers are $k_W = 1/0.25 = 4$ and $k_{0.8} = 1/0.2 = 5$.',
          'Now, the income changes are $4 \\times 60 = 240$ and $5 \\times 60 = 300$.',
          'So, the 0.8 economy gains 60 more income from the SAME injection.',
          'Hence the leakage rate, not the shock, decides the reach — a fifth leaking beats a quarter leaking, 300 to 240.',
        ], figures: [{ caption: 'The k pair at MPC 0.75 and 0.8: bars of 4 and 5 — the same 60 injection lifts income 240 versus 300.', svg: macro3BSF4() }] },
        { q: 'In V2 the ΔI = 50 chain runs 50, 40, 32. Verify the first three rounds and compute the running total after round 3.', answer: 'Sum after three rounds = 122', solution: [
          'Split: each round re-spends 0.8: $50 \\times 0.8 = 40$, then $40 \\times 0.8 = 32$.',
          'Now, the running total is $50 + 40 + 32 = 122$.',
          'So, three rounds have carried 122 of the eventual 250.',
          'Hence the remaining 128 arrives over the tail — V2’s slower decay leaves more for later rounds than world W’s 75.94 after four.',
        ] },
      ] },
      { level: 'L5', questions: [
        { q: 'Explain, without any formula, why the spending chain converges on world W but would not converge if MPC were exactly 1.', answer: 'Because 0.25 of every round leaks; at MPC 1 nothing leaks', solution: [
          'Split: convergence needs the rounds to shrink, and they shrink only if some income is NOT re-spent.',
          'Now, on world W each round keeps 0.75 and leaks 0.25, so the rounds die geometrically.',
          'So, the total is finite: 240 exactly.',
          'At MPC = 1, every rupee returns as spending, the rounds never shrink, and the sum diverges — no equilibrium exists.',
          'Hence the convergence condition $0 < b < 1$ is the psychological-law bound of lesson 3.1 doing geometric work.',
        ] },
        { q: 'An economy’s income rose by 240 after a permanent injection, and its multiplier is 4. Find the injection and the economy’s MPC and MPS.', answer: 'ΔI = 60; MPC 0.75; MPS 0.25', solution: [
          'Split: the multiplier definition runs $\\Delta Y = k \\times \\Delta I$, so $\\Delta I = \\Delta Y / k$.',
          'Now, $\\Delta I = 240/4 = 60$.',
          'So, from $k = 1/(1-b) = 4$ we get $1 - b = 0.25$, hence MPC $b = 0.75$ and MPS = 0.25.',
          'Hence the inverse read recovers the whole ledger — injection 60, slope 0.75, leakage 0.25 — from the pair (240, 4).',
        ] },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove that the round-by-round chain sums to exactly ΔI/(1 − b), and confirm the tail after six rounds on world W.', answer: 'Σ = ΔI/(1−b); tail = 42.71484375', solution: [
          'Split: write $\\Delta Y = \\Delta I(1 + b + b^2 + \\cdots)$ and also $b\\,\\Delta Y = \\Delta I(b + b^2 + \\cdots)$.',
          'Now, subtract: $\\Delta Y - b\\,\\Delta Y = \\Delta I$ — the infinite tails cancel term by term.',
          'So, $\\Delta Y = \\Delta I/(1-b)$, an exact closure, not an approximation.',
          'Check on world W: $60 \\times 0.75^6/0.25 = 60 \\times 0.1779785/0.25 = 42.71484375$, and $240 - 197.28515625 = 42.71484375$.',
          'Hence the table’s “still to come” row and the algebra agree to the last decimal — the series is closed.',
        ], figures: [{ caption: 'The series as one bar: rounds 60 through 14.24 plus the later tail of 42.71 compose exactly 240.', svg: macro3BSF6() }] },
        { q: 'Reconstruct a shift from its rounds: an economy’s chain runs 50, 40, 32, … and its baseline equilibrium was 1000. Find b, k, ΔI and the new equilibrium.', answer: 'b = 0.8; k = 5; ΔI = 50; Y₁ = 1250', solution: [
          'Split: the round ratio IS the MPC — $40/50 = 0.8$, so $b = 0.8$.',
          'Now, the first round equals the injection: $\\Delta I = 50$, and $k = 1/(1-0.8) = 5$.',
          'So, the total change is $\\Delta Y = 5 \\times 50 = 250$ and the new equilibrium is $1000 + 250 = 1250$.',
          'Check: $(200 + 50)/0.2 = 1250$ where a + I = 200 — consistent with V2’s ledger.',
          'Hence the rounds table alone re-derives the whole shift — ratio, injection, multiplier and landing.',
        ] },
      ] },
    ] },
  ],
}

export {}

export const lessonMacro303: Lesson = {
  id: 'macro-kc-thrift-paradox',
  number: '3.3',
  title: 'The Thrift Paradox',
  concepts: ['paradox of thrift', 'autonomous consumption fall', 'contraction rounds', 'the saving schedule shift', 'S = I at equilibrium', 'average propensity to save', 'the classical boundary'],
  objectives: [
    'Run the multiplier machine in reverse: trace a fall in autonomous consumption through the contraction rounds on world W',
    'Compute the collapse ΔY = −120 = k × (−30) and verify the new equilibrium Y′ = 960 from primitives',
    'Prove the paradox core: equilibrium saving is PINNED at 150 = I at both equilibria, while the S schedule shifts up 30',
    'Read the APS rise 150/1080 ≈ 0.1389 → 150/960 = 0.15625 honestly, as the average moving against the level',
    'Name the model boundary: with autonomous investment the paradox binds; the interest-elastic classical reply is named, not resolved',
  ],
  prerequisites: ['macro-kc-multiplier-geometry'],
  sources: ['ncert-macro-income-determination', 'mankiw-macro-arc'],
  blocks: [
    { kind: 'para', text: 'Lesson 3.2 built the multiplier by pushing spending UP — an investment injection propagating through the rounds. This lesson runs the same machine in reverse, and the result is the most famous paradox in macroeconomics. Suppose every household in world W decides, out of prudence, to save more: autonomous consumption falls from 120 to 90 — a thrift drive of 30 crore at every income. Each household is doing the responsible thing. Yet the economy as a whole ends up with 120 crore LESS income (1080 → 960), the same saving it had before (150 crore at equilibrium, pinned by investment), and a higher average propensity to save. The virtue misfires collectively. Keynes made this register central to his case against the classicals, and exam boards from CBSE to UGC-NET have drilled it ever since.' },
    { kind: 'para', text: 'The paradox is not a trick of arithmetic — it is the multiplier wearing a warning sign. Everything lesson 3.2 established applies unchanged: the chain, the series, k = 1/(1 − MPS) = 4. The only difference is the SIGN of the shock. A fall in autonomous spending is a NEGATIVE injection — actually a withdrawal — and the same amplification that lifted income 240 for a 60 rise now drags it down 120 for a 30 fall. The lesson’s job is to walk that collapse slowly, prove the pinning of equilibrium saving exactly, and then state honestly where the paradox stops binding — because the classical reply (interest-elastic investment) is a real boundary of the model, not a straw man.' },
    { kind: 'heading', text: 'The Virtue That Misfires' },
    { kind: 'para', text: 'Name the assumption stack before the arithmetic, because the paradox lives or dies by it. World W is a TWO-SECTOR economy: households and firms, no government and no foreign sector; investment is AUTONOMOUS — firms plan 150 crore of spending per period regardless of the interest rate, of profit prospects, of anything happening in the consumption ledger. Saving is the only leakage and investment the only injection. Under those two assumptions the demand-facing world is exactly: $AE = C + I$ with $C = 120 + 0.75Y$ and $I = 150$. The baseline equilibrium is $Y^* = (120 + 150)/0.25 = 1080$, saving at equilibrium $S^* = -120 + 0.25 \\times 1080 = 150 = I$ — the S = I condition lesson 3.4 will build its whole theory on, prefigured here in the numbers.' },
    { kind: 'para', text: 'Now the thrift drive: households decide to consume 30 crore less at EVERY income — the consumption function’s intercept falls, $a: 120 \\to 90$, while the slope b = 0.75 does not move (the marginal decision is unchanged; what changed is the autonomous floor). In the language of lesson 3.2, this is a parallel DOWNWARD shift of the consumption line — and, equivalently, a parallel UPWARD shift of the saving line, since saving is income not consumed. Figure 1 draws both C lines; Figure 2 draws both S lines. Note what did NOT change: planned investment stays 150, the price level is fixed by assumption, and nothing happens to productivity or capacity. Only the households’ spending posture moved.' },
    { kind: 'callout', tone: 'definition', title: 'The paradox of thrift', text: 'If all households simultaneously try to save more (consume less at every income) in a two-sector economy with autonomous investment, equilibrium income FALLS by $k \\times \\Delta a$ — yet equilibrium saving stays exactly where it was, pinned at $S = I$. The attempt to save more succeeds for no one in the aggregate: the new equilibrium saves the same 150 on a smaller income.' },
    { kind: 'heading', text: 'The Shift in the Consumption Function' },
    { kind: 'para', text: 'Read the shift on the schedules first, because the geometry frames every number that follows. The new consumption line is $C_1 = 90 + 0.75Y$: at income 480 it promises 450 against the old 480; at 600, 540 against 570; at 800, 690 against 720; at 1000, 840 against 870 — every row exactly 30 lower. The saving line moves the OPPOSITE way: $S_1 = -90 + 0.25Y$ against the old $S_0 = -120 + 0.25Y$ — every row exactly 30 HIGHER (30/60/110/160 at 480/600/800/1000 against 0/30/80/130). This mirror is forced by the definition $S = Y - C$: a fall of 30 in C at fixed Y is a rise of 30 in S at fixed Y. Whichever line you watch, the message is the same: at the OLD income of 1080, planned spending has fallen 30 short of output.' },
    { kind: 'table', caption: 'The two saving schedules (and the consumption mirror) at four incomes', head: ['Income Y', 'S₀ = −120 + 0.25Y', 'S₁ = −90 + 0.25Y', 'C₀ = 120 + 0.75Y', 'C₁ = 90 + 0.75Y'], rows: [
      ['480', '0', '30', '480', '450'],
      ['600', '30', '60', '570', '540'],
      ['800', '80', '110', '720', '690'],
      ['1000', '130', '160', '870', '840'],
      ['1080', '150', '180', '930', '900'],
    ] },
    { kind: 'para', text: 'The last row of the table is the pivot of the whole lesson: at the old equilibrium income 1080, the new schedule plans to SAVE 180 while firms still plan to INVEST 150 — planned saving exceeds planned investment by 30. Unplanned consequences follow instantly: households spending 30 less means firms selling 30 less than they produced, so inventories pile up by 30. Firms read the pile-up the way they read a drain in lesson 3.2 — as an order to produce LESS. Production falls, income falls, and the contraction begins. The excess-saving gap of 30 at the old income is the exact mirror image of the excess-demand wedge of lesson 3.2: same size as the autonomous change, opposite sign, opposite consequences.' },
    { kind: 'para', text: 'Walk the mirror once more from the FIRM’s side of the table, because the two schedules are two descriptions of one event. On the consumption description: households plan to spend 900 at income 1080 (down from 930), so firms face orders 30 short of the output they had planned to sell. On the saving description: households plan to divert 180 into claims (up from 150), so the financial side-channel carries 30 more than firms inject back. These are the same 30 viewed from the two ends of the same ledger — C down 30 IS S up 30 at fixed income — and the firm’s inventory pile-up and the fund-market’s surplus are the same imbalance wearing different clothes. The dual description matters for exams because questions are set from either end: a CBSE numerical may hand you the new consumption function and ask about income, while a UGC-NET question may hand you the saving shift and ask about the mechanism — the answer is the same 30, and recognizing the equivalence saves the thirty seconds a timed paper charges for rediscovering it.' },
    { kind: 'figure', caption: 'Figure 1 · The thrift shift on the consumption cross: C₀ (a = 120) and C₁ (a = 90) fall 30 apart at every income; the equilibrium collapses from E at 1080 to E″ at 960.', svg: macro3CFig1() },
    { kind: 'heading', text: 'The Collapse Arithmetic' },
    { kind: 'para', text: 'Now run the rounds. Round 1: households consume 30 less, firms sell 30 less, output is cut 30 — income FALLS by 30. Round 2: the 30 of lost income would have generated $0.75 \\times 30 = 22.5$ of consumption, now not spent — output falls another 22.5. Round 3: $0.75 \\times 22.5 = 16.875$; round 4: 12.65625; round 5: 9.4921875. Each round removes three quarters of what the last removed — the SAME geometric decay as lesson 3.2 with a minus sign. Figure 3 draws the contraction bars. Summing the chain: $\\Delta Y = \\Delta a \\times (1 + b + b^2 + \\cdots) = \\Delta a / (1 - b) = -30/0.25 = -120$, so the new equilibrium is $Y_1 = 1080 - 120 = 960$. Verify directly: $Y_1 = (a_1 + I)/(1-b) = (90 + 150)/0.25 = 240/0.25 = 960$ — the rounds, the formula and the direct solve agree.' },
    { kind: 'derivation', title: 'The collapse: ΔY = k × Δa with the sign carried honestly', statement: 'A fall in autonomous consumption of Δa = −30 shifts the AE line down in parallel; equilibrium income moves by the multiplier times the shift.', steps: [
      { label: 'Equilibrium before and after', formula: 'Y = a + bY + I \\quad\\text{and}\\quad Y + \\Delta Y = (a + \\Delta a) + b(Y + \\Delta Y) + I', explanation: 'the consumption function shifts down by Δa = −30; I stays 150.' },
      { label: 'Subtract', formula: '\\Delta Y = \\Delta a + b\\,\\Delta Y', explanation: 'only the changes survive the subtraction — the same three lines as lesson 3.2.' },
      { label: 'Collect', formula: '\\Delta Y (1 - b) = \\Delta a \\;\\Rightarrow\\; \\Delta Y = \\frac{\\Delta a}{1 - b} = \\frac{-30}{0.25} = -120', explanation: 'the multiplier k = 4 prices the fall: 4 × (−30) = −120.' },
      { label: 'Verify the new equilibrium', formula: 'Y_1 = (90 + 150)/0.25 = 960', explanation: 'and the rounds confirm: −30 − 22.5 − 16.875 − 12.65625 − 9.4921875 − … converges to −120.' },
    ], result: 'Income falls $120 = k \\times |\\Delta a|$: the thrift drive of 30 costs the economy four times its size in output.' },
    { kind: 'example', title: 'The collapse computed slowly, one ledger row at a time', steps: [
      'Split: write both equilibria from primitives — old $Y^* = (120 + 150)/0.25$, new $Y_1 = (90 + 150)/0.25$.',
      'Now, the old one: $270/0.25 = 1080$; the new one: $240/0.25 = 960$.',
      'So, the fall is $1080 - 960 = 120$, and the multiplier read gives $4 \\times 30 = 120$ — identical.',
      'Check the saving rows: old $-120 + 0.25 \\times 1080 = 150$; new $-90 + 0.25 \\times 960 = 150$ — the pinning in one line each.',
      'Check the consumption rows: old $120 + 810 = 930$; new $90 + 720 = 810$ — households consume 120 less, exactly the income lost.',
      '∴ The whole paradox is four divisions and two observations: income −120, saving 150 both ways.',
    ], answer: 'Y: 1080 → 960 (−120); saving 150 at both equilibria' },
    { kind: 'figure', caption: 'Figure 2 · The saving schedules shift UP 30 at every income, yet both cross the flat I = 150 line — old at Y = 1080, new at Y = 960 — saving 150 either way.', svg: macro3CFig2() },
    { kind: 'heading', text: 'Why Saving Does Not Rise' },
    { kind: 'para', text: 'Here is the heart of the paradox, and it deserves the slowest read in this chapter. Households tried to save 30 more at every income; the S schedule shifted up 30. But equilibrium saving did NOT rise by 30 — it did not rise at all: $S_1 = -90 + 0.25 \\times 960 = -90 + 240 = 150$, exactly the old $S^*$. The reason is mechanical: equilibrium requires $S = I$, and investment is pinned at 150 by assumption, so equilibrium saving is PINNED at 150 whatever the schedule looks like. The schedule shift does not change HOW MUCH the economy saves at equilibrium — it changes WHERE (at which income) the crossing happens. Figure 2 shows both crossings sitting at the same height 150; Figure SF4 in the exercises draws the crossing SLIDING ALONG the flat I line from Y = 1080 to Y = 960 as the schedule rises.' },
    { kind: 'para', text: 'The averages tell the honest secondary story. Saving per head of income — the APS — RISES: at the old equilibrium $APS = 150/1080 = 5/36 \\approx 0.1389$; at the new one $APS = 150/960 = 5/32 = 0.15625$. The paradox is therefore precise, not sloppy: the LEVEL of equilibrium saving is unchanged, but the RATIO of saving to income is higher — the economy saves the same total out of a smaller income, which is a genuinely worse position (less income, less consumption, same saving). Figure 4 draws the two columns. Any exam answer that says “saving rises” or “saving falls” is wrong at the level that matters; the correct statement is that DESIRED saving at the old income could not be realized — attempt, collapse, pinning.' },
    { kind: 'para', text: 'The identity APC + APS = 1 keeps the averages honest across the whole shift, and it is worth checking row by row once. At the new equilibrium: $APC = C_1(960)/960 = 810/960 = 0.84375$ and $APS = 150/960 = 0.15625$ — they sum to exactly 1, as the identity demands at every income. At the old equilibrium: $930/1080 = 0.8611$ and $150/1080 = 0.1389$ — again 1. So the thrift drive moved BOTH averages: consumption’s share fell from 0.8611 to 0.84375 while saving’s share rose from 0.1389 to 0.15625 — a clean seesaw around the pinned 150. Note the subtlety the identity enforces: since income changed, both averages moved even though NEITHER the saving level nor the consumption LEVEL at equilibrium moved in the way the schedules planned. Averages are ratios; pin one numerator (S = 150) and vary the denominator, and the ratio must move — the seesaw is arithmetic, not behaviour.' },
    { kind: 'figure', caption: 'Figure 3 · The contraction rounds: −30, −22.5, −16.875, −12.66 and −9.49 — each round removes 0.75 of what the last removed, the chain summing to −120.', svg: macro3CFig3() },
    { kind: 'callout', tone: 'warn', title: 'The three-claim discipline', text: 'The paradox makes exactly three claims, and papers test them separately: (1) income falls by the full multiplier, $\\Delta Y = k \\times \\Delta a = -120$; (2) equilibrium saving is UNCHANGED, pinned at $S = I = 150$; (3) the APS RISES, $0.1389 \\to 0.15625$. Mixing them — “saving rises so income rises”, “the APS rise contradicts the pinning” — loses the mark every time. Write the three claims in order and each exam variant is one of the three wearing a costume.' },
    { kind: 'figure', caption: 'Figure 4 · The APS pair: 150/1080 ≈ 0.1389 against 150/960 = 0.15625 — the average propensity to save rises because the same saving sits on a smaller income.', svg: macro3CFig4() },
    { kind: 'para', text: 'One more angle on the pinning, from the injection-leakage register. In the two-sector loop, the only leakage is saving and the only injection is investment. An equilibrium is precisely a state where the leakage equals the injection — where the amount households pull OUT of the spending stream equals the amount firms push back IN. The thrift drive tried to raise the leakage; but at any income ABOVE the new equilibrium, planned saving would exceed planned investment and the excess leak would strangle demand until output fell; below it, saving falls short of investment and demand runs ahead of output. The only sustainable point is where leakage = injection again — saving 150, investment 150, at the SMALLER income 960. The paradox is the leakage-injection condition asserting itself against the households’ plans.' },
    { kind: 'para', text: 'The circular-flow picture makes the pinning visible without any algebra at all. Picture the two-sector loop: households pay firms for goods, firms pay households for factor services, and the flow is worth 1080 crore per period at the baseline. Two side-channels break the loop: the S channel diverts household income into financial claims, the I channel injects firm spending back into the flow. At equilibrium the two side-channels carry the same 150 — the loop neither swells nor shrinks. The thrift drive widens the S channel by 30: more income tries to exit than firms inject back, so the loop’s flow SHRINKS period by period — that shrinking is the contraction rounds — until the flow is so small (960) that what households now willingly divert (a third of a smaller income, still 150) exactly matches the unchanged injection. The channels balance again. Income is the adjustment variable precisely because, in this model, NOTHING else adjusts.' },
    { kind: 'heading', text: 'The Honest Boundary: Where the Classical Reply Could Bite' },
    { kind: 'para', text: 'The paradox binds because investment is autonomous — the 150 does not care what interest rates, profits or saving plans are doing. Drop that assumption and the classical reply opens: in the classical mechanism, extra saving pushes funds into the loanable market, the interest rate falls, and interest-SENSITIVE investment rises to absorb the attempted thrift — saving would rise after all, and the paradox dissolves. The model this chapter builds cannot price that reply: its investment line is flat by construction. The honest statement, which UGC-NET and IES papers reward, is conditional: WITH autonomous investment (the short-run, fixed-price, excess-capacity world Keynes described), the paradox binds exactly as computed; IF investment is interest-elastic enough, the classical mechanism can offset it. Lesson 3.5 closes the chapter with the same boundary named from the policy side.' },
    { kind: 'para', text: 'Push the boundary paragraph one step deeper, because the loanable story has its own ledger worth naming. In the classical picture, the extra 30 of attempted saving flows into funds supplied, the interest rate clears the market downward, and investment RISES along its schedule until the leak is absorbed — the equilibrium then features saving genuinely higher AND income close to unchanged, because the price of funds (the interest rate) did the adjusting instead of income. The Keynesian rejoinder is empirical and short-run: interest rates move slowly and within bounds, investment plans are sticky and driven by profit expectations, and in a slump the marginal dollar of saving does not visibly bid down the rate enough to conjure matching investment. Neither side denies the other’s mechanism; they disagree about which adjusts FASTER. This chapter’s model simply takes the Keynesian side of that bet for its two-sector world — investment fixed at 150 — and everything from the collapse arithmetic to the pinning theorem is the payoff of taking that side. Chapter 4 gives investment its interest elasticity back and shows exactly how much of the paradox survives.' },
    { kind: 'para', text: 'The paradox has a longer history than its Keynesian label suggests, and the honest register is worth knowing for theessay-style questions. Mandeville’s 1714 Fable of the Bees scandalized readers with exactly the claim that private frugality could impoverish a nation; the classicals answered through the loanable-fund mechanism; and Keynes’s General Theory re-opened the question by insisting that in the short run — with interest sticky, investment autonomous, prices fixed — the income mechanism dominates. The teaching form used in this lesson (a synchronized rise in desired saving, a multiplied income fall, the S = I pinning) is the standard textbook distillation of that argument. What the history adds is humility about scope: the paradox is a claim about a MECHANISM, not about every saving act — and the same literature that formalized it also catalogued the leakages (taxes, imports, interest responses) that soften it outside the two-sector model. Our world W keeps only the saving leak by design; the boundary sentence above is where that design is declared.' },
    { kind: 'para', text: 'A word on scale, because paradoxes invite overreading. The fall computed here is the FULL multiplier arithmetic landing at once; in real data the adjustment spreads over periods and is softened by every leakage the two-sector model omits — taxes, imports, price and interest responses. The paradox is a MODEL REGISTER: it shows what the consumption ledger alone would do to a synchronized thrift attempt, and it explains why policy-makers fear synchronized saving panics. It does not say that any saving is bad — the APS ladder of lesson 3.1 was the arithmetic of a growing economy’s investible surplus. The right exam sentence: thrift is a private virtue whose AGGREGATE consequence depends on whether the loanable mechanism (classical) or the income mechanism (Keynesian) is the faster adjustor — and this chapter’s world assumes the income mechanism.' },
    { kind: 'para', text: 'The pace of the collapse mirrors lesson 3.2’s adjustment paragraph with the sign flipped. After n periods, the remaining excess saving at the current income is $|\\Delta a| \\times b^n$: the inventory pile-up that started at 30 has shrunk to $30 \\times 0.75^4 = 9.49$ after four periods, and income has covered $120 - 91.52 = 28.48$ of its 120-crore fall by then — the same numbers as the rounds table, because the adjustment IS the chain. One model-silence is named as in lesson 3.2: a “period” is one pass of the ledger, not a calendar quarter, so the geometry pins the SEQUENCE (each period closes three quarters of the remaining gap) without dating the landing. And the same honesty cuts the other way: nothing in the two-sector world says the collapse stops at 960 if the thrift deepens — a second synchronized cut would run the machine again from the new, poorer baseline, which is why recessionary spirals, once started, were the phenomenon this whole apparatus was built to explain.' },
    { kind: 'para', text: 'The policy language deserves its own paragraph because the paradox is the bridge between this chapter’s arithmetic and every recession debate you will ever read. What households experience as prudence — build buffers, cut spending, pay down debt — arrives at firms as demand destruction, and what firms experience as prudence — cut production, hold investment, preserve cash — arrives back at households as income destruction. The two-sector model strips that loop to its bare wires and shows the wires CROSS: each side’s caution feeds the other’s, with k pricing the loop gain. This is the register in which “synchronized deleveraging” and “paradox of thrift” are used interchangeably in policy discussion, and the exam-safe sentence is the conditional one: the loop gain is k only while investment stays autonomous and prices stay fixed — the two assumptions the boundary heading named. The Indian register gives the shape a concrete face, named qualitatively: household saving rates move with the cycle — rising in uncertain years, exactly as the thrift logic predicts — and the policy discussion around such moves is precisely this lesson’s mechanism in the wild. No official statistic is pinned here; the shape is the lesson’s own.' },
    { kind: 'callout', tone: 'insight', title: 'The multiplier is sign-blind', text: 'Nothing in $k = 1/(1-b)$ knows the shock was negative: the same k = 4 that lifted income 240 for ΔI = +60 now drops it 120 for Δa = −30. Amplification is symmetric. That symmetry is why the multiplier is the central number of BOTH lessons — and why the exam variant pool (rise in investment, fall in consumption, fall in exports) is one machine with different signs attached.' },
    { kind: 'heading', text: 'The Exam Corner' },
    { kind: 'para', text: 'The thrift paradox is a CBSE favourite in exactly one costume: “in an economy C = a + bY and I autonomous, if autonomous consumption falls by X, find the change in income and comment on saving.” The marking scheme wants three lines — the multiplier, the multiplied fall, and the pinning comment — and this lesson’s three-claim discipline IS that marking scheme. CUET asks the same numbers as multiple choice. UGC-NET unit 2 pairs the paradox with the Keynes-classical contrast: know the conditional sentence (autonomous investment binds it; interest-elastic investment can break it) verbatim. IES paper 1 embeds the paradox inside the effectiveness-of-thrift policy debate, where the answer is the leakage-injection register of the last heading. The drill to overlearn: shift the schedule, multiply the shift, PIN the saving — three moves in that order.' },
    { kind: 'para', text: 'Time the moves, because paradox questions are often the paper’s time trap. The ninety-second path: write the two consumption functions (one line), divide twice for the two equilibria (two lines), subtract for the fall (one line), recompute saving at the new equilibrium (one line) — five lines, and every mark on the question is covered. The common slow paths to refuse: re-deriving the multiplier from a rounds table when the function is already printed (k = 1/(1−b) is one division); recomputing the OLD equilibrium when the question already gives it; and the classic time sink — proving the pinning from the leakage-injection condition in prose when the marking scheme wants the two S-row computations. Practice the five-line path until it is reflexive, because the same five lines answer the investment-shift variant (lesson 3.2), the thrift variant (this lesson) and the gap-closure variant (lesson 3.5) with the signs swapped.' },
    { kind: 'para', text: 'The variant world V3 prices the slope one more time, in the downward direction. V3 runs $C = 140 + 0.6Y$ with $I = 100$: baseline $Y^* = 240/0.4 = 600$ and $k = 1/0.4 = 2.5$. A thrift drive of 20 (a: 140 → 120) collapses income by $2.5 \\times 20 = 50$ to $Y_1 = 550$ — verify directly: $220/0.4 = 550$. Equilibrium saving is pinned at 100 through the fall: with $C = 140 + 0.6Y$, saving is $S = Y - C = -140 + 0.4Y$ — the MPS is 0.4, the complement of 0.6 — and at the baseline $-140 + 0.4 \\times 600 = 100 = I$; after thrift $-120 + 0.4 \\times 550 = 100 = I$. The pinning holds in V3 exactly as in W; only k and the distances differ. Figure SF5 in the exercises draws V3’s collapse.' },
    { kind: 'example', title: 'V3’s collapse computed twice, then pinned', steps: [
      'Split: V3 runs $C = 140 + 0.6Y$, $I = 100$, so the leak is $1 - 0.6 = 0.4$ and $k = 2.5$.',
      'Now, the multiplier read: $\\Delta Y = 2.5 \\times (-20) = -50$, so $Y_1 = 600 - 50 = 550$.',
      'Check the direct read: $Y_1 = (120 + 100)/0.4 = 220/0.4 = 550$ — the two routes agree.',
      'So, pin the saving: baseline $-140 + 0.4 \\times 600 = 100$; after thrift $-120 + 0.4 \\times 550 = 100$ — unchanged at $I$.',
      '∴ V3 repeats W’s story in a lazier world: a 20-crore thrift drive costs 50 of income and saves nothing new.',
    ], answer: 'V3: Y 600 → 550 (−50 = 2.5 × −20); saving pinned at 100' },
    { kind: 'callout', tone: 'exam', title: 'The exam corner', text: 'Three question shapes cover the thrift register: (1) the collapse numerical — given a, b, I and Δa, produce Y′ and ΔY (two divisions and a multiplication); (2) the pinning proof — show $S = I$ at BOTH equilibria (compute both saving values from the two schedules); (3) the boundary sentence — name the assumption whose removal lets the classical reply bite. The distractor to refuse: “saving rises by Δa” (confuses the schedule shift with the equilibrium value) and “income falls by Δa” (forgets the multiplier). Every thrift mark ever printed is one of these three shapes.' },
    { kind: 'list', marker: 'roman', items: [
      'Shift the schedules: C falls Δa at every income; S rises Δa at every income — parallel shifts, slopes untouched.',
      'Multiply the shift: $\\Delta Y = \\Delta a/(1-b)$ with the SIGN carried — on world W, −120 = 4 × (−30).',
      'Pin the saving: recompute equilibrium saving from the NEW schedule at the NEW income and watch it land on the old value (150 = I).',
      'Read the averages honestly: APS rises (0.1389 → 0.15625) because the pinned saving sits on a smaller income.',
      'Name the boundary: the paradox is conditional on autonomous investment — the interest-elastic classical reply is the exit.',
    ] },
    { kind: 'formula', name: 'The thrift collapse', latex: '\\Delta Y = \\frac{\\Delta a}{1-b} = k \\cdot \\Delta a, \\qquad \\Delta a < 0', note: 'world W: ΔY = −30/0.25 = −120 = 4 × (−30); Y: 1080 → 960' },
    { kind: 'formula', name: 'The saving pinning', latex: 'S^{*} = -a + (1-b)\\,Y^{*} = I \\quad\\text{at every equilibrium}', note: 'old: −120 + 0.25 × 1080 = 150; new: −90 + 0.25 × 960 = 150 — unchanged' },
    { kind: 'formula', name: 'The APS comparison', latex: 'APS = \\frac{S}{Y}: \\quad \\frac{150}{1080} \\approx 0.1389 \\;\\longrightarrow\\; \\frac{150}{960} = 0.15625', note: 'the average rises while the level is pinned — the paradox’s second face' },
    { kind: 'para', text: 'A closing habit ties the lesson to the two before it. Every thrift question is lesson 3.2’s machine with the sign flipped and one extra step appended: IDENTIFY the shift (which schedule moved, by how much, which way), MULTIPLY ($k \\times \\Delta a$ with the sign), PIN (recompute S at the new equilibrium and watch it sit on I), and COMPARE the averages (the APS move, stated as a ratio change, not a saving change). Lesson 3.4 now builds the theory this paradox presupposed: the S = I condition as the definition of equilibrium itself, read from the saving side of the cross with the unplanned-inventory mechanism supplying the adjustment — the machinery that made “pinned” mean something.' },
    { kind: 'terms', items: [
      { term: 'Paradox of thrift', def: 'A synchronized attempt to save more that leaves equilibrium saving UNCHANGED (pinned at S = I) while income falls by the full multiplier. World W: income −120, saving still 150.' },
      { term: 'Thrift drive', def: 'The fall in autonomous consumption: a: 120 → 90 on world W (Δa = −30). A parallel downward shift of C and an equal upward shift of S at every income.' },
      { term: 'Contraction rounds', def: 'The negative chain: each round removes 0.75 of the last round’s lost spending. World W: −30, −22.5, −16.875, −12.65625, −9.4921875, … summing to −120.' },
      { term: 'Saving pinning', def: 'The mechanical result that equilibrium saving equals autonomous investment however the schedule shifts: −90 + 0.25 × 960 = 150 = I, the same as before the thrift drive.' },
      { term: 'APS rise', def: 'The secondary face of the paradox: 150/1080 ≈ 0.1389 becomes 150/960 = 0.15625 — the same saving on a smaller income is a higher average propensity to save.' },
      { term: 'Excess saving at the old income', def: 'At Y = 1080 after the shift, planned saving 180 exceeds planned investment 150 by 30 — the inventory pile-up that orders production down, the mirror of lesson 3.2’s wedge.' },
      { term: 'Interest-elastic investment (the classical reply)', def: 'The boundary mechanism: if investment responded to the interest rate, extra saving could lower it enough to raise I and absorb the thrift — named in this lesson, priced in chapter 4.' },
      { term: 'Leakage-injection register', def: 'The equilibrium condition read from the flows: saving (the leak out of the spending stream) must equal investment (the injection back in) — the condition that pins saving at equilibrium.' },
    ] },

    { kind: 'quiz', title: 'Self-check — the thrift paradox', items: [
      { q: 'After the thrift drive (a: 120 → 90, I = 150 fixed) on world W, the new equilibrium income is:', options: ['1080', '1200', '900', '1050', '960'], answer: 4, explain: 'Y′ = (90 + 150)/0.25 = 960, which is option E at index 4 as pinned. Option A is the OLD equilibrium; option B would need a + I of 300; option C forgets part of the shift (90 + 150 gives 240, and 240/0.25 is not 900); option D applies the multiplier wrongly (1080 − 30). Cross-check: 1080 − 120 = 960, the old equilibrium minus the multiplied fall.' },
      { q: 'Equilibrium saving AFTER the thrift drive on world W is:', options: ['180', '120', '90', '210', '150'], answer: 4, explain: 'S′ = −90 + 0.25 × 960 = 150, which is option E at index 4 as pinned — the paradox core. Option A (180) is the PLANNED saving at the OLD income on the new schedule, never realized; option B is the income fall; option C quotes the new intercept; option D has no schedule support. The pinning: equilibrium saving always lands on I, and I never moved.' },
      { q: 'The multiplier that prices the thrift fall on world W is:', options: ['2', '2.5', '5', '10', '4'], answer: 4, explain: 'k = 1/(1 − 0.75) = 4, which is option E at index 4 as pinned — unchanged by the thrift drive, since the slope b never moved. Option A is the MPC 0.5 multiplier; option B belongs to V3 (b = 0.6); option C is the NCERT cross-check world (b = 0.8); option D is the MPC 0.9 multiplier. Same world, same k — only the SIGN of the shock changed.' },
      { q: 'The saving schedule after the thrift drive:', options: ['shifts UP 30 at every income', 'shifts down 30 at every income', 'pivots steeper around its intercept', 'stays exactly where it is', 'becomes flatter'], answer: 0, explain: 'S = Y − C, so C falling 30 at fixed Y forces S to RISE 30 at fixed Y: the schedule shifts up 30 at every income (30/60/110/160 against 0/30/80/130), which is option A at index 0 as pinned. Option B confuses the saving line with the consumption line; option C would need an MPS change; option D is the trap — the schedule moves even though EQUILIBRIUM saving does not; option E would need a slope change.' },
      { q: 'The APS at the new equilibrium (after thrift) on world W is:', options: ['0.1389', '0.15625', '0.150', '0.125', '0.250'], answer: 1, explain: 'APS = 150/960 = 5/32 = 0.15625, which is option B at index 1 as pinned. Option A is the OLD APS (150/1080); option C is an unsourced rounding; option D would be saving 120 over 960; option E would be saving 240. The rise from 0.1389 to 0.15625 is the honest secondary face of the paradox: same saving, smaller income.' },
    ] },
    { kind: 'exercises', title: 'Exercises — the thrift paradox', sets: [
      { level: 'L1', questions: [
        { q: 'On world W, autonomous consumption falls by 30. State the new consumption function and the new saving function.', answer: 'C = 90 + 0.75Y; S = −90 + 0.25Y', solution: [
          'Split: only the intercept moved: a: 120 → 90, slope unchanged.',
          'Now, the saving line mirrors it: S = Y − C = −90 + 0.25Y.',
          'So, C sits 30 lower and S sits 30 higher at every income.',
          'Hence the shifts are parallel — the marginal propensities never moved.',
        ] },
        { q: 'Compute the multiplier of variant world V3 (C = 140 + 0.6Y).', answer: 'k = 2.5', solution: [
          'Split: the slope is 0.6, so the leak MPS = 0.4.',
          'Now, $k = 1/(1 - 0.6) = 1/0.4$.',
          'So, k = 2.5 — a lazier chain than world W’s 4.',
          'Hence V3’s thrift drives will hurt less per rupee than W’s.',
        ] },
      ] },
      { level: 'L2', questions: [
        { q: 'Derive world W’s baseline equilibrium income from C = 120 + 0.75Y and I = 150.', answer: 'Y* = 1080', solution: [
          'Split: $AE = 120 + 0.75Y + 150 = 270 + 0.75Y$.',
          'Now, $270 + 0.75Y = Y$ gives $0.25Y = 270$.',
          'So, $Y^* = 1080$.',
          'Check: $S = -120 + 0.25 \\times 1080 = 150 = I$ — the leakage-injection balance holds.',
          'Hence the economy rests at 1080 before the thrift drive.',
        ] },
        { q: 'Compute the new equilibrium income on world W after the thrift drive, directly from the shifted lines.', answer: 'Y′ = 960', solution: [
          'Split: the new line is $AE_1 = 90 + 0.75Y + 150 = 240 + 0.75Y$.',
          'Now, $240 + 0.75Y = Y$ gives $0.25Y = 240$.',
          'So, $Y_1 = 960$.',
          'Check: $960 - 1080 = -120 = 4 \\times (-30)$ — the multiplier agrees.',
          'Hence the collapse lands at 960 crore.',
        ], figures: [{ caption: 'The collapse read on the cross zoom: the crossing slides from income 1080 to 960 — a fall of 120.', svg: macro3CSF1() }] },
        { q: 'Find V3’s baseline equilibrium income (C = 140 + 0.6Y, I = 100).', answer: 'Y* = 600', solution: [
          'Split: $AE = 140 + 0.6Y + 100 = 240 + 0.6Y$.',
          'Now, $240 + 0.6Y = Y$ gives $0.4Y = 240$.',
          'So, $Y^* = 600$.',
          'Hence V3 rests at 600 crore with its k = 2.5 waiting.',
        ] },
      ] },
      { level: 'L3', questions: [
        { q: 'Show the tie: on world W the income fall equals k × Δa with the sign carried.', answer: 'ΔY = −120 = 4 × (−30)', solution: [
          'Split: the multiplier is sign-blind: $\\Delta Y = k \\times \\Delta a$.',
          'Now, $\\Delta a = -30$, so $\\Delta Y = 4 \\times (-30) = -120$.',
          'So, income travels 1080 → 960.',
          'Hence the same k that lifted 240 for +60 now drags 120 for −30 — amplification is symmetric.',
        ] },
        { q: 'Prove that equilibrium saving on world W is 150 AFTER the thrift drive, directly from the new schedule.', answer: 'S′ = 150 = I', solution: [
          'Split: the new saving function is $S_1 = -90 + 0.25Y$.',
          'Now, at the new equilibrium: $S_1(960) = -90 + 0.25 \\times 960 = -90 + 240$.',
          'So, $S_1(960) = 150$, exactly the old equilibrium saving.',
          'Hence the pinning: equilibrium saving always lands on I = 150, whatever the schedule does.',
        ], figures: [{ caption: 'The pinning read: both saving schedules cross the flat I = 150 line — at incomes 1080 and 960, saving 150 either way.', svg: macro3CSF2() }] },
        { q: 'In V3, a thrift drive of 20 lands (a: 140 → 120). Compute the new equilibrium and the income fall.', answer: 'Y′ = 550; ΔY = −50', solution: [
          'Split: $\\Delta Y = k \\times \\Delta a = 2.5 \\times (-20) = -50$.',
          'Now, the new equilibrium: $Y_1 = (120 + 100)/0.4 = 220/0.4$.',
          'So, $Y_1 = 550$ and $600 - 50 = 550$ — two routes agree.',
          'Check the pinning: $-120 + 0.4 \\times 550 = 100 = I$ — saving unchanged.',
          'Hence V3’s thrift costs 50 of income, half of what W’s 30-crore drive cost — the slope prices everything.',
        ], figures: [{ caption: 'The V3 cross: AE₀ (intercept 240) crosses at 600, AE₁ (intercept 220) crosses at 550 — k = 2.5 prices the fall.', svg: macro3CSF5() }] },
      ] },
      { level: 'L4', questions: [
        { q: 'Verify the contraction rounds on world W through round 5 and confirm the running total.', answer: '−30 − 22.5 − 16.875 − 12.65625 − 9.4921875 = −91.52 so far', solution: [
          'Split: each round is 0.75 of the last: 30, 22.5, 16.875, 12.65625, 9.4921875.',
          'Now, the running total is $-(30 + 22.5 + 16.875 + 12.65625 + 9.4921875) = -91.5234375$.',
          'So, five rounds have removed 91.52 of the eventual 120.',
          'Hence the tail of 28.4765625 arrives over the remaining rounds — $\\Delta a \\times 0.75^5/0.25 = 28.4765625$.',
        ], figures: [{ caption: 'The contraction chain: −30 → −22.5 → −16.875 → …, each round 0.75 of the last, summing to −120.', svg: macro3CSF3() }] },
        { q: 'Build the new saving schedule rows at Y = 480, 600, 800 and 1000, and compare each with the old schedule.', answer: '30/60/110/160 — each exactly 30 above the old', solution: [
          'Split: $S_1 = -90 + 0.25Y$ and $S_0 = -120 + 0.25Y$.',
          'Now, at 480: $S_1 = 30$ against $S_0 = 0$; at 600: 60 against 30.',
          'So, at 800: 110 against 80; at 1000: 160 against 130.',
          'Hence every row is exactly 30 higher — the whole schedule lifted, none of it yet realized at equilibrium.',
        ] },
        { q: 'In V3, verify that equilibrium saving stays 100 after the thrift drive.', answer: 'S′ = −120 + 0.4 × 550 = 100 = I', solution: [
          'Split: V3’s new saving function is $S_1 = -120 + 0.4Y$.',
          'Now, at the new equilibrium: $-120 + 0.4 \\times 550 = -120 + 220$.',
          'So, $S_1(550) = 100$, exactly V3’s investment.',
          'Hence the pinning is world-independent — every linear two-sector world pins S at I.',
        ] },
      ] },
      { level: 'L5', questions: [
        { q: 'Explain why the thrift drive fails to raise equilibrium saving, using the leakage-injection register (no formulas).', answer: 'Equilibrium needs leakage = injection; investment is fixed at 150, so saving is pinned', solution: [
          'Split: in the two-sector loop, saving is the only leak and investment the only injection.',
          'Now, equilibrium is exactly the income where leak = injection.',
          'So, with investment fixed at 150, ANY equilibrium must feature saving 150 — the schedule shift can only move WHERE that happens, not HOW MUCH.',
          'The attempt to leak more simply strangles demand until income falls enough to restore leak 150.',
          'Hence the paradox: the plans of households cannot overrule the balance condition — attempt, collapse, pinning.',
        ], figures: [{ caption: 'The slide: as the schedule rises, the crossing travels along the flat I = 150 line from 1080 to 960.', svg: macro3CSF4() }] },
        { q: 'Compute both APS values on world W (before and after thrift) and state the direction of the move.', answer: '0.1389 → 0.15625, rising', solution: [
          'Split: $APS = S/Y$ at each equilibrium.',
          'Now, before: $150/1080 = 5/36 = 0.1389$; after: $150/960 = 5/32 = 0.15625$.',
          'So, the APS RISES even though saving never moved.',
          'Check the fractions: $5/32 > 5/36$ because 32 < 36 — same numerator, smaller denominator.',
          'Hence the averages move against the level — the honest second face of the paradox.',
        ], figures: [{ caption: 'The APS pair: 150 over 1080 is 0.1389, 150 over 960 is 0.15625 — the ratio rises on a pinned numerator.', svg: macro3CSF6() }] },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove the pinning theorem: for ANY linear two-sector world (C = a + bY, I autonomous), equilibrium saving equals I both before and after any autonomous shift of a.', answer: 'S* = −a + (1−b)(a+I)/(1−b) = I always', solution: [
          'Split: equilibrium income is $Y^* = (a + I)/(1-b)$.',
          'Now, equilibrium saving is $S = -a + (1-b)Y^* = -a + (1-b)(a+I)/(1-b) = -a + a + I$.',
          'So, $S^* = I$ identically — the a terms cancel, whatever a is.',
          'Hence the thrift drive cannot move equilibrium saving: the algebra makes the pinning a theorem, not an accident.',
        ] },
        { q: 'Write the honest boundary sentence: under what condition could the thrift paradox fail to bind, and why does world W exclude it?', answer: 'Interest-elastic investment; world W holds I autonomous', solution: [
          'Split: the paradox binds because investment does not respond to the extra saving.',
          'Now, in the classical mechanism, extra saving lowers the interest rate and interest-ELASTIC investment rises.',
          'So, if the investment schedule were elastic enough, I would rise and absorb the attempted thrift — saving would rise after all.',
          'World W excludes exactly that: I = 150 is autonomous by assumption, the fixed-price, excess-capacity short run.',
          'Hence the honest exam sentence: the paradox is conditional — autonomous investment binds it, elasticity breaks it.',
        ] },
      ] },
    ] },
  ],
}

export {}

export const lessonMacro304: Lesson = {
  id: 'macro-kc-s-i-balance',
  number: '3.4',
  title: 'S and I Balance',
  concepts: ['saving function', 'planned investment', 'S = I equilibrium', 'unplanned inventory investment', 'ex-post versus ex-ante', 'leakage-injection balance', 'the circular flow'],
  objectives: [
    'Derive the saving function S = −120 + 0.25Y from the consumption ledger and read its slope as the MPS',
    'Re-derive equilibrium income from the saving side: solve S = I for Y* = 1080, the same economy 3.3 started from',
    'Classify every off-equilibrium income by its gap: S short of I at 1000 (inventories fall 20, output expands) versus S over I at 1200 (inventories rise 30, output contracts)',
    'Prove the ex-post identity realized S ≡ realized I always, and separate it from the ex-ante condition planned S = planned I only at equilibrium',
    'Read an investment shift from the saving side (I 150 → 190 → Y 1240, ΔY = 160 = 4 × 40) and generalize the leakage-injection census toward the open economy',
  ],
  prerequisites: ['macro-kc-thrift-paradox'],
  sources: ['ncert-macro-income-determination', 'mankiw-macro-arc'],
  blocks: [
    { kind: 'para', text: 'Lessons 3.2 and 3.3 watched the multiplier work from the spending side — injections, withdrawals, rounds. This lesson changes the viewpoint, and the change of viewpoint is itself the lesson: equilibrium can be read ENTIRELY from the saving side, without ever writing the consumption function down. The whole apparatus rests on one identity — income is either consumed or saved, so S = Y − C — and one behavioral line: firms’ planned investment, autonomous at 150. Where planned saving and planned investment agree, income rests; where they disagree, unplanned inventory changes push income toward the agreement point. That sentence is the entire theory of equilibrium, and every number this lesson computes hangs off it.' },
    { kind: 'para', text: 'The reading matters for exams for a blunt reason: a large fraction of CBSE and UGC-NET equilibrium questions are set from the saving side on purpose. The paper hands you $S = -a + (1-b)Y$ and I, asks for equilibrium income, and the expected solution is ONE linear equation — no 45° geometry, no consumption rows. Then it asks the follow-up that separates candidates: what happens at an income BELOW equilibrium, and WHY does the answer not violate accounting? The first is the gap census, the second is the ex-post/ex-ante distinction — this lesson’s two centrepieces. By the end, both should be reflexes.' },
    { kind: 'heading', text: 'The Saving Side of the Cross' },
    { kind: 'para', text: 'Derive the saving function once, slowly, from the ledger you already own. World W consumes $C = 120 + 0.75Y$; saving is income not consumed, $S = Y - C = Y - 120 - 0.75Y = -120 + 0.25Y$. Two parameters, both already familiar from lesson 3.1 wearing new clothes: the intercept $-120$ is minus the autonomous consumption (at zero income the sector dissaves its full 120), and the slope $0.25$ is the MPS — the leak per rupee that priced every multiplier in lessons 3.2 and 3.3. The saving line rises from −120, crosses zero at break-even 480, and reaches 180 at income 1200. Its slope is the multiplier’s secret identity: $k = 1/(1-b) = 1/MPS = 1/0.25 = 4$ — the leak’s reciprocal, drawn now as a line on its own axes.' },
    { kind: 'para', text: 'Figure 1 draws this line against the flat planned-investment line $I = 150$. The picture is deliberately spare: one rising schedule, one horizontal line, one crossing. The crossing solves $-120 + 0.25Y = 150$, so $0.25Y = 270$ and $Y^* = 1080$ — the SAME economy that lessons 3.1 through 3.3 computed from the consumption side. That is the first exam-grade claim of this lesson: the saving-side and spending-side equilibria are the same equilibrium, and either line produces it. Verify the agreement in the numbers: at 1080, planned saving is $-120 + 0.25 \\times 1080 = 150$, exactly planned investment — the condition lesson 3.3’s thrift paradox presupposed and now proven as a computable fact.' },
    { kind: 'figure', caption: 'Figure 1 · The saving side of the cross: S = −120 + 0.25Y rises to meet the flat I = 150 line at E = (1080, 150); the bands mark the 20-short gap at 1000 and the 30-over gap at 1200.', svg: macro3DFig1() },
    { kind: 'callout', tone: 'definition', title: 'The saving-side equilibrium condition', text: 'In a two-sector economy, equilibrium income is the UNIQUE Y at which planned saving equals planned investment: $S(Y) = I$. For world W: $-120 + 0.25Y = 150$ gives $Y^* = 1080$. The condition is equivalent to the spending-side condition $C + I = Y$ — subtract C from both sides and it IS the saving-side condition. The equivalence is worth proving once in words: income not spent on consumption is, by definition, saved; output not sold to consumers is, by definition, invested (including inventory change); so saying “output equals spending” and saying “the leak equals the injection” are the same sentence with the C books cancelled from both pages.' },
    { kind: 'heading', text: 'The Equilibrium Condition S = I' },
    { kind: 'para', text: 'Why should saving-investment agreement BE the equilibrium, rather than a coincidence at one point? Because away from the crossing, the two plans contradict each other in a way firms can observe. Take any income below 1080 — say 1000. Planned saving there is $-120 + 0.25 \\times 1000 = 130$: households plan to divert 130 from spending. Firms still plan to inject 150. The leak runs 20 SHORT of the injection — spending runs 20 AHEAD of output. Firms see it in their stocks: orders exceed production, inventories FALL by 20 (unplanned decumulation), and the drain is the order to produce more. Income expands. Now take 1200: planned saving is 180, the leak runs 30 AHEAD of the injection, spending falls 30 short of output, inventories pile up 30 (unplanned accumulation), and production is cut. Income contracts. Every point off the crossing carries a gap, and every gap pushes toward the crossing.' },
    { kind: 'table', caption: 'The two-gap census on world W (I = 150 planned throughout)', head: ['Income Y', 'Planned S', 'Planned I', 'The gap', 'Unplanned inventory change', 'Output tends'], rows: [
      ['1000', '130', '150', 'S short by 20', 'falls 20 (decumulation)', 'to expand'],
      ['1080', '150', '150', 'zero', 'none — stocks steady', 'to hold (equilibrium)'],
      ['1200', '180', '150', 'S over by 30', 'rises 30 (accumulation)', 'to contract'],
    ] },
    { kind: 'figure', caption: 'Figure 2 · The two-gap census: at Y = 1000 the leak runs 20 short (inventories fall, output expands); at Y = 1080 the plans agree; at Y = 1200 the leak runs 30 over (inventories rise, output contracts).', svg: macro3DFig2() },
    { kind: 'para', text: 'One caution about reading Figure 1 before the census: the diagram’s vertical axis now measures saving and investment directly — it is NOT the 45° cross of lessons 3.1 through 3.3, and the habit of reading equilibrium off the 45° line must be suspended for this figure. The 45° construction needs expenditure against income; the saving-side construction plots the leak itself, and the horizontal I line replaces the 45° line as the reference. The two diagrams are computationally equivalent (same Y* = 1080) but geometrically different animals, and the exam penalty for mixing their axes — plotting S against the 45° line, or reading a “gap” off the cross — is the whole question. The clean rule: wherever the question hands you C, draw the cross; wherever it hands you S, draw the schedules-and-line picture of this lesson. The figures below keep the two languages strictly apart.' },
    { kind: 'para', text: 'Read the census as a mechanism, not a table. The gap at any income equals planned-I minus planned-S (positive when saving falls short): $150 - (-120 + 0.25Y) = 270 - 0.25Y$ — a line that is +20 at income 1000, zero at 1080, and −30 at 1200. The gap line crosses zero exactly once, at the equilibrium, and its SIGN at every other income is the direction of the inventory signal. This is the saving-side mirror of lesson 3.2’s excess-demand wedge: the wedge was the spending gap at the old equilibrium; the census is the saving gap at EVERY income. Same machine, different gauge — and the gauge is the one IES paper 1 prefers, because leakage-injection arithmetic generalizes cleanly to the three- and four-sector models the paper tests.' },
    { kind: 'para', text: 'The gap line deserves its own sentence in your notebook because it converts the census into a formula. Define $g(Y) = I - S(Y)$ — injection minus leak — and on world W that is $g(Y) = 150 + 120 - 0.25Y = 270 - 0.25Y$: a line with the saving schedule’s slope and the opposite sign convention, crossing zero at exactly the equilibrium. Its values are the census’s answers before any table is built: $g(800) = 70$ (strong expansion pressure), $g(1000) = 20$, $g(1080) = 0$, $g(1200) = -30$ (contraction pressure). One substitution answers any “what happens at income X” question — compute g, read its sign, name the inventory change. The formula also makes the equilibrium’s UNIQUENESS visible: g is a straight line with negative slope, so it crosses zero exactly once — there is exactly one income where the plans agree, which is why “the equilibrium” (singular) is honest grammar.' },
    { kind: 'callout', tone: 'warn', title: 'The gap sign convention', text: 'Examiners flip the subtraction. Define the gap as I − S (injection minus leak) and at Y = 1000 it reads +20 with saving SHORT; define it as S − I and the same point reads −20. Before answering any gap question, write your convention in one line (“gap = planned I − planned S; positive means expansion pressure”) and carry it consistently — most lost marks on this topic are sign-flip marks, not concept marks.' },
    { kind: 'heading', text: 'Unplanned Investment Closes Every Gap' },
    { kind: 'para', text: 'Now the distinction that makes the census legally airtight: planned versus realized. The accounting identity of national income says realized (ex-post) saving EQUALS realized (ex-post) investment ALWAYS — not at equilibrium, always. How can that survive the census, which shows planned saving of 130 against planned investment of 150 at income 1000? Because investment has a component nobody planned: the 20 of unintended inventory change. When households divert 130 but firms inject 150, the unsold 20 sits on shelves — and inventory change counts as investment in the accounts. Realized investment is $150 - 20 = 130$, and realized saving is 130: the identity holds. At 1200 the pile-up works the other way: realized investment is $150 + 30 = 180$, realized saving 180 — the identity holds again. Unplanned inventory investment is the accounting plug that closes EVERY gap.' },
    { kind: 'derivation', title: 'The ex-post identity and the ex-ante condition', statement: 'Realized saving equals realized investment always; PLANNED saving equals PLANNED investment only at equilibrium. The unplanned inventory term is the bridge.', steps: [
      { label: 'Split realized investment', formula: 'I_{\\text{realized}} = I_{\\text{planned}} + I_{\\text{unplanned}}', explanation: 'unplanned investment is the unintended inventory change.' },
      { label: 'The accounting identity', formula: 'S_{\\text{realized}} \\equiv I_{\\text{realized}}', explanation: 'always, by definition of the national accounts — income not consumed is saved, output not consumed is invested.' },
      { label: 'Off equilibrium', formula: 'I_{\\text{unplanned}} = I_{\\text{planned}} - S_{\\text{planned}} \\neq 0', explanation: 'at Y = 1000: 150 − 130 = +20 of unplanned decumulation; at Y = 1200: 150 − 180 = −30 of accumulation.' },
      { label: 'At equilibrium', formula: 'S_{\\text{planned}} = I_{\\text{planned}} \\;\\Rightarrow\\; I_{\\text{unplanned}} = 0', explanation: 'the behavioral condition: no firm experiences an unplanned stock change, so no one has a reason to change output.' },
    ], result: 'The identity is ALWAYS true because unplanned investment absorbs every discrepancy; equilibrium is precisely the income where the plug is ZERO.' },
    { kind: 'para', text: 'The identity-versus-condition pair is the most misread distinction in the whole chapter, so drill it in one breath: realized S equals realized I ALWAYS — it is accounting, true at every income, vacuous as a theory of equilibrium; planned S equals planned I ONLY at equilibrium — it is behavior, false off 1080, and it is the actual equilibrium condition. A CBSE question that asks “is S = I always true?” wants the identity with the unplanned-inventory explanation; a question that asks “when is S = I the equilibrium condition?” wants the planned version. Candidates who blur them produce the classic wrong sentence — “S always equals I, so every income is an equilibrium” — which the census at 1000 and 1200 refutes in one line each.' },
    { kind: 'para', text: 'The stocks-versus-flows vocabulary underneath the whole discussion is worth thirty seconds of care, because it is where the unplanned term lives. Saving and investment are FLOWS — rates per period, crore per year, measured as the loop’s circulation. Inventories are STOCKS — a level at a moment, the water in the reservoir. The unplanned inventory CHANGE (a flow: −20 per period at income 1000) is what the accounts book as investment, while the inventory LEVEL is what firms watch. When the census says “inventories fall 20”, it means the stock shrinks by 20 over the period — and firms respond to the LEVEL’s deviation from the level they WANT, not to the flow directly. That is why the adjustment takes a full period per round: production decisions respond to stock outcomes with a lag, the lag that lesson 3.2’s “period” silently priced. The exam needs none of this depth — but the depth explains why the census is stated per period, and why “inventories fall” and “output expands” are consecutive sentences rather than simultaneous ones.' },
    { kind: 'figure', caption: 'Figure 3 · The injection shift: I rises 150 → 190 and the crossing slides along the saving schedule to 1240 — ΔY = 160 = 4 × 40, the multiplier read without the consumption schedule.', svg: macro3DFig3() },
    { kind: 'example', title: 'The shift read from the saving side, in four lines', steps: [
      'Split: new investment is 190; equilibrium demands $-120 + 0.25Y = 190$.',
      'Now, $0.25Y = 310$ gives $Y_1 = 1240$.',
      'So, the income change is $1240 - 1080 = 160$.',
      'Check the multiplier: $\\Delta Y = k \\times \\Delta I = 4 \\times 40 = 160$ — the saving-side read reproduces lesson 3.2 exactly.',
      '∴ One linear equation replaced the whole consumption-cross machinery, and agreed with it to the rupee.',
    ], answer: 'Y: 1080 → 1240; ΔY = 160 = 4 × 40' },
    { kind: 'example', title: 'One census, two routes: what happens at Y = 900', steps: [
      'Split: route one — the schedules. $S(900) = -120 + 0.25 \\times 900 = 105$ against planned I = 150.',
      'Now, the gap: $150 - 105 = 45$ — the leak runs 45 short.',
      'So, route two — the gap line: $g(900) = 270 - 0.25 \\times 900 = 45$ — same answer, one substitution.',
      'Check the direction: positive g means spending ahead of output, inventories fall 45, output expands toward 1080.',
      '∴ Both routes agree, and the census at 900 predicts the same expansion pressure the multiplier rounds of lesson 3.2 would trace.',
    ], answer: 'At Y = 900: S = 105, gap 45 short, inventories fall 45, output expands' },
    { kind: 'heading', text: 'A Shift Read from the Saving Side' },
    { kind: 'para', text: 'The shift experiment doubles as the multiplier re-derivation. Raise planned investment from 150 to 190: the flat line lifts 40, the crossing slides ALONG the saving schedule (which never moved — thrift is not involved) from 1080 to wherever saving equals 190: $-120 + 0.25Y = 190$ gives $Y_1 = 1240$. The income change is 160 = 4 × 40 — the multiplier, recovered without once writing $C$. The geometric picture in Figure 3 is worth a second look for what it shows about the ADJUSTMENT: as investment rises 40 above saving at the old income, inventories drain 40, output expands, income rises, and saving RISES ALONG THE SCHEDULE (0.25 per rupee of income) until it catches the new injection at 1240. The leak chases the injection up its own line — that sentence is the adjustment mechanism in saving-side language, and it is why bigger leaks (steeper S) shorten the chase: at MPS 0.4 (V4’s world), each rupee of new income plugs 0.4 of the gap and the chase ends sooner, k = 2.5.' },
    { kind: 'para', text: 'The census generalizes beyond the crossing in a way the exam boards reward. In the two-sector loop, saving is the ONLY leakage and investment the ONLY injection, so equilibrium ⟺ leakage = injection is the whole story. Add a government: taxes become a second leak, government spending a second injection, and the condition grows to $S + T = I + G$. Open the economy: imports leak, exports inject, and the condition becomes $S + T + M = I + G + X$. The full ledger is chapter 5’s territory, but the SHAPE — equilibrium where total leaks equal total injections — is this lesson’s, and the CBSE question “what happens to equilibrium income if exports rise?” is answered by exactly this census: injection up, gap opens with spending ahead of output, inventories drain, income expands until the leaks (now larger, on the higher income) re-balance the injections.' },
    { kind: 'callout', tone: 'insight', title: 'Why the S-line slope prices the adjustment', text: 'The chase ends when the leak catches the injection, and the leak grows $MPS$ per rupee of new income. An MPS of 0.25 needs 4 rupees of new income to plug a 1-rupee gap (k = 4); an MPS of 0.4 needs only 2.5 (k = 2.5); an MPS of 0.1 needs 10 (k = 10). The saving line’s slope IS the multiplier’s denominator — the same 1/MPS from three different viewpoints: the rounds’ leak, the schedule’s slope, the chase’s speed.' },
    { kind: 'figure', caption: 'Figure 4 · The two-sector circular flow: spending and incomes circulate, S leaks out into the financial circuit, I injects back — equilibrium is the flow size where leak = injection.', svg: macro3DFig4() },
    { kind: 'para', text: 'One classical question deserves its honest paragraph, because a curious reader should ask it here: if saving flows into a financial circuit, why does it not return as investment automatically — why does the census need income to adjust at all? The classical answer runs through the interest rate: the extra saving supplies loanable funds, the rate falls, and investment rises along its schedule until the leak is absorbed — the adjustment happens on the INJECTION side. The Keynesian answer, which this chapter’s model takes, is that in the short run the rate moves slowly, investment plans are governed by profit expectations, and the fast adjustor is OUTPUT: firms cannot wait for the loan market to clear when stocks are draining today. Which mechanism wins is an empirical question the two-sector model cannot settle — it simply fixes I and lets income do the work. The boundary is the same one lesson 3.3 named from the thrift side, and lesson 3.5 will name it again from the policy side; chapter 4’s IS-LM machinery is where both adjustors finally move together.' },
    { kind: 'heading', text: 'The Exam Corner' },
    { kind: 'para', text: 'A note on how the boards phrase this lesson’s questions, because the wording varies more than the arithmetic. CBSE class 12 prints the saving function and asks for “equilibrium income” — the expected method is S = I, though a candidate who converts S back to C and uses the cross earns the same marks with more ink. CUET prefers the census as multiple choice: a named income, five gap descriptions, one correct inventory direction. UGC-NET unit 2 frames the identity-versus-condition pair as an assertion-reason item — assertion “S = I at all incomes”, reason “unplanned inventory investment adjusts”, and the correct verdict (assertion false, reason true) is exactly the distinction this lesson drilled. IES paper 1 wraps the census inside an open-economy numerical where the exports term is the injection to chase. Four boards, four costumes, one machine — and every costume is rehearsed in the exercises below.' },
    { kind: 'para', text: 'The saving-side register is CBSE’s favourite way to set equilibrium questions, because it compresses the whole theory into one line: “if saving function is S = −120 + 0.25Y and investment is 150, find equilibrium income and the saving at equilibrium.” The full-mark answer is three sentences: solve S = I for Y (1080); state saving at equilibrium equals investment (150); and add the why — unplanned inventory changes push every other income toward this one. UGC-NET unit 2 adds the identity-versus-condition distinction and the leakage-injection generalization; IES paper 1 wraps the census inside the open-economy condition. CUET drills the numbers as multiple choice. The drill to overlearn: WRITE S, WRITE I, EQUATE, SOLVE — four words, one equation, and then the one-line inventory comment that converts a correct number into a complete answer.' },
    { kind: 'para', text: 'Time the moves, because S = I questions are the paper’s fastest marks when the path is clean. The sixty-second full answer: one line to write the two objects (S schedule, I level), one line to equate and solve, one line to state the equilibrium and its saving, one line for the inventory comment. The census variant adds two lines (compute S at the named income, sign the gap). The identity variant is pure prose — three sentences memorized from the derivation above. The common time traps to refuse: re-deriving the saving function from a schedule when the function is printed (read the intercept and slope off it); building a table of seven incomes when the question names ONE; and proving uniqueness when a straight line’s single crossing is assumed. Every saved minute here funds the gap-pair diagrams of lesson 3.5, which are the chapter’s heaviest drawings.' },
    { kind: 'para', text: 'The variant world V4 prices the slope in the other direction: $S = -60 + 0.2Y$ with $I = 90$ gives $Y^* = 750$ — verify: $-60 + 0.2 \\times 750 = 90$ exactly. At income 600, planned saving is 60, the leak runs 30 short of the injection, inventories fall 30, output expands toward 750. Raise investment to 110 and the crossing slides to $-60 + 0.2Y = 110$, so $Y_1 = 850$, with $\\Delta Y = 100 = k \\times \\Delta I$ and $k = 1/0.2 = 5$. V4 is a leakier world than W in multiplier terms (5 against 4 — the MPS 0.2 is SMALLER, so the chase is longer), which reverses the intuition the thrift lesson built: what matters is not the saving level but the leak RATE. Figure SF5 in the exercises draws V4’s crossing; the exercises run the full census on it.' },
    { kind: 'para', text: 'Set the two worlds side by side once, because the comparison is a favourite two-mark question. World W: S = −120 + 0.25Y, I = 150, equilibrium 1080, k = 4. Variant V4: S = −60 + 0.2Y, I = 90, equilibrium 750, k = 5. The pairs worth noticing: V4’s intercept is smaller (−60 against −120) AND its investment is smaller (90 against 150), so its equilibrium sits lower on both counts — the numerator a + I is 150 against W’s 270. But V4’s multiplier is BIGGER (5 against 4) because its MPS is SMALLER (0.2 against 0.25): the same-sized injection travels further in the leakier-in-reverse world. The lesson the pairing teaches, for the third time in this chapter: the LEVEL of the equilibrium is set by the numerator (a + I) over the leak, while the RESPONSE of the equilibrium is set by the leak alone. Any question mixing a level comparison with a response comparison is testing whether you keep those two registers apart.' },
    { kind: 'callout', tone: 'exam', title: 'The exam corner', text: 'Four question shapes cover the S = I register: (1) solve $S(Y) = I$ for equilibrium income (one linear equation); (2) the gap census at a named off-equilibrium income (compute planned S, compare with I, name the inventory change and the direction); (3) the identity-versus-condition distinction (realized always, planned at equilibrium — with the unplanned-inventory bridge); (4) the shift read (new I, new crossing, ΔY = k × ΔI from the slope). The distractor to refuse: “S = I at every income” (confuses the identity with the condition) and “inventories change at equilibrium” (they cannot — that is what equilibrium MEANS here).' },
    { kind: 'list', marker: 'roman', items: [
      'Write the two lines: the saving schedule $S = -a + (1-b)Y$ and the flat planned-investment line I.',
      'Equate and solve: $S(Y) = I$ gives the equilibrium income in one linear step.',
      'Census any other income: planned S against planned I, the gap signed, the unplanned inventory change named, the output direction stated.',
      'Separate the books: realized S ≡ realized I always (unplanned investment closes the gap); planned S = planned I only at equilibrium.',
      'Read shifts along the schedule: ΔI lifts the injection line, the crossing slides, $\\Delta Y = \\Delta I / MPS$ — the multiplier from the slope.',
    ] },
    { kind: 'formula', name: 'The saving function (from the ledger)', latex: 'S = Y - C = -a + (1-b)\\,Y', note: 'world W: S = −120 + 0.25Y — intercept −a, slope MPS' },
    { kind: 'formula', name: 'The saving-side equilibrium', latex: 'S(Y) = I \\;\\Longleftrightarrow\\; -a + (1-b)\\,Y = I \\;\\Longleftrightarrow\\; Y^{*} = \\frac{a + I}{1-b}', note: 'world W: Y* = 270/0.25 = 1080 — the spending-side answer, re-derived' },
    { kind: 'formula', name: 'The identity and the condition', latex: 'S_{\\text{realized}} \\equiv I_{\\text{realized}} \\;\\text{(always)}; \\quad S_{\\text{planned}} = I_{\\text{planned}} \\;\\text{(equilibrium only)}', note: 'the unplanned inventory term bridges them: I_unplanned = I_planned − S_planned' },
    { kind: 'para', text: 'A closing habit ties the four lessons so far into one machine. Lesson 3.1 built the ledger (C, S, the propensities); lesson 3.2 amplified injections through it; lesson 3.3 ran it backwards on thrift; and this lesson re-derived its equilibrium from the leak alone — S = I, one equation. The remaining piece is the level the whole machine floats on: what happens when equilibrium income lands BELOW the economy’s capacity, leaving workers idle even though every plan in the model is perfectly consistent. That is lesson 3.5’s question, and the answer — the deflationary and inflationary gap pair — is the most-examined diagram in the short-run macro register. The saving-side census you just learned supplies its adjustment mechanism; the multiplier supplies its arithmetic; the gap pair supplies its vocabulary.' },
    { kind: 'para', text: 'And a boundary sentence to close the lesson’s books, because the S = I condition is powerful precisely where it is silent. The condition says NOTHING about how much employment the equilibrium income supports: 1080 is where plans agree, and if the economy could produce 1200 at full employment, the 120 of shortfall is simply unemployed labour and idle machines — consistent, stable, and wasteful. Nothing in the saving-investment machinery objects. That silence is the Keynesian revolution in one sentence: the market’s balances can hold at the WRONG level, and the gap pair of lesson 3.5 gives the wrongness its two names. It is also why the identity-versus-condition distinction matters beyond exams: the condition guarantees consistency, never full employment — a sentence UGC-NET has asked in exactly that form.' },
    { kind: 'para', text: 'A last working note ties the S = I read to the multiplier rounds of lesson 3.2, because the two descriptions of the adjustment are worth seeing as one. When investment rises 40 above saving at 1080, the spending story says: 40 of new demand launches rounds of 40, 30, 22.5, … summing to 160. The saving story says: the gap g = 40 at the old income closes as income rises, because each new rupee of income raises saving 0.25 — so the gap shrinks 0.25 per rupee and income must rise 40/0.25 = 160 for the gap to reach zero. Same journey, two ledgers: the rounds are the spending side watching demand propagate; the shrinking gap is the saving side watching the leak catch up. Exam questions may ask for either ledger; the answers share every number. When the next lesson asks how far income must move to close a gap measured at full employment, the saving-side answer — gap divided by the leak rate — will be the same 1/MPS doing the dividing.' },
    { kind: 'terms', items: [
      { term: 'Saving function', def: 'Income minus consumption: $S = -a + (1-b)Y$. World W: S = −120 + 0.25Y — intercept minus autonomous consumption, slope the MPS.' },
      { term: 'Planned (ex-ante) investment', def: 'The investment firms INTEND: 150 on world W, autonomous of income and of the interest rate. The flat line the saving schedule is measured against.' },
      { term: 'Unplanned (unintended) inventory investment', def: 'The accidental stock change when plans disagree: at Y = 1000 inventories fall 20; at 1200 they rise 30. The accounting plug that makes realized S ≡ realized I always true.' },
      { term: 'Ex-post identity', def: 'Realized saving equals realized investment at EVERY income — accounting, always true, and by itself no theory of equilibrium.' },
      { term: 'Ex-ante condition', def: 'Planned saving equals planned investment ONLY at equilibrium (Y = 1080 on world W) — the behavioral condition that defines it.' },
      { term: 'Leakage-injection balance', def: 'Equilibrium as a flow condition: everything withdrawn from the spending stream (S in the two-sector loop) must be injected back (I). Generalizes to S + T + M = I + G + X once government and trade enter.' },
      { term: 'The gap (signed)', def: 'Planned I minus planned S at any income: +20 at Y = 1000 (expansion pressure), 0 at 1080, −30 at 1200 (contraction pressure). Declare the sign convention before computing.' },
      { term: 'Chase along the schedule', def: 'The adjustment picture: an injection above the leak drains inventories, income rises, and saving rises ALONG its schedule until it catches the injection — MPS per rupee is the chase speed, and 1/MPS is the multiplier.' },
    ] },


    { kind: 'quiz', title: 'Self-check — S and I balance', items: [
      { q: 'On world W (S = −120 + 0.25Y, I = 150 planned), the equilibrium income is:', options: ['900', '1080', '1200', '1240', '1500'], answer: 1, explain: 'Solve −120 + 0.25Y = 150: 0.25Y = 270, so Y* = 1080, which is option B at index 1 as pinned. Option A would need a + I of 225; option C is an off-equilibrium income where S = 180 exceeds I; option D is the I = 190 crossing from the shift section; option E has no line support. Cross-check: at 1080, S = −120 + 270 = 150 = I exactly.' },
      { q: 'At income 1200 on world W, planned saving is:', options: ['130', '150', '180', '190', '210'], answer: 2, explain: 'S(1200) = −120 + 0.25 × 1200 = −120 + 300 = 180, which is option C at index 2 as pinned. Option A is planned saving at 1000; option B is the equilibrium saving; option D quotes the shifted injection line of the next section; option E has no schedule support. The follow-up the exam wants: 180 exceeds planned I of 150 by 30, so inventories ACCUMULATE 30 and output contracts.' },
      { q: 'At income 1000 on world W, the unplanned inventory change is:', options: ['rises 20', 'falls 20', 'rises 30', 'falls 30', 'no change'], answer: 1, explain: 'Planned saving is 130 against planned investment of 150: the leak runs 20 SHORT, spending runs 20 ahead of output, so firms meet the excess from stocks — inventories FALL 20, which is option B at index 1 as pinned. Option A reverses the direction; options C and D belong to income 1200 (where saving runs 30 over and stocks RISE); option E holds only at 1080. The expansion pressure at 1000 points income up toward 1080.' },
      { q: 'When planned investment rises from 150 to 190, the new equilibrium income on world W is:', options: ['1080', '1160', '1240', '1320', '1400'], answer: 2, explain: 'Solve −120 + 0.25Y = 190: 0.25Y = 310, so Y₁ = 1240, which is option C at index 2 as pinned. Option A is the old crossing; option B is the naive old-plus-injection (1080 + 40 + 40); option D is lesson 3.2’s shifted equilibrium; option E has no line support. The multiplier read agrees: ΔY = (1/0.25) × 40 = 160, and 1080 + 160 = 1240.' },
      { q: 'Which statement about saving and investment is TRUE at every income (not just equilibrium)?', options: ['planned S exceeds planned I', 'planned S falls short of planned I', 'planned S equals planned I', 'realized S and realized I diverge by the multiplier', 'realized S equals realized I, through unplanned inventory investment'], answer: 4, explain: 'The ACCOUNTING identity holds always: realized saving ≡ realized investment, with unplanned inventory investment absorbing every planned discrepancy — option E at index 4 as pinned. Options A and B describe particular off-equilibrium incomes, not a law; option C is the equilibrium-only behavioral condition; option D inverts the bridge (the divergence between PLANNED magnitudes is closed by unplanned investment, not multiplied). The sentence to memorize: realized always, planned at equilibrium, unplanned inventory in between.' },
    ] },
    { kind: 'exercises', title: 'Exercises — S and I balance', sets: [
      { level: 'L1', questions: [
        { q: 'Derive the saving function of world W from its consumption function C = 120 + 0.75Y, and state the slope’s meaning.', answer: 'S = −120 + 0.25Y; slope = MPS', solution: [
          'Split: $S = Y - C = Y - (120 + 0.75Y)$.',
          'Now, $S = -120 + 0.25Y$.',
          'So, the intercept is minus the autonomous consumption and the slope 0.25 is the MPS.',
          'Hence the saving line is the consumption ledger flipped — same parameters, complementary roles.',
        ] },
        { q: 'Find the equilibrium income of variant world V4 (S = −60 + 0.2Y, I = 90).', answer: 'Y* = 750', solution: [
          'Split: equate $-60 + 0.2Y = 90$.',
          'Now, $0.2Y = 150$ gives $Y^* = 750$.',
          'So, the crossing sits at 750.',
          'Check: $-60 + 0.2 \\times 750 = 90 = I$ — the balance holds.',
        ] },
      ] },
      { level: 'L2', questions: [
        { q: 'Verify on world W that S = I holds at Y = 1080 and fails at Y = 1000.', answer: 'S = 150 = I at 1080; S = 130 ≠ 150 at 1000', solution: [
          'Split: compute planned saving at both incomes from $S = -120 + 0.25Y$.',
          'Now, $S(1080) = -120 + 270 = 150 = I$ — the balance holds.',
          'So, $S(1000) = -120 + 250 = 130$, which is 20 short of I.',
          'Hence 1080 is the equilibrium and 1000 carries an expansion pressure of 20.',
        ] },
        { q: 'At income 800 on world W, compute planned saving, the gap, and the inventory change.', answer: 'S = 80; gap 70 short; inventories fall 70', solution: [
          'Split: $S(800) = -120 + 0.25 \\times 800 = 80$.',
          'Now, planned I = 150, so the leak is 70 short.',
          'So, spending runs 70 ahead of output: inventories FALL 70.',
          'Hence strong expansion pressure — 800 sits far below the 1080 crossing, and the gap line $270 - 0.25Y$ confirms +70 there.',
        ] },
        { q: 'Write V4’s saving function if its consumption function is C = 60 + 0.8Y, and state its MPS and multiplier.', answer: 'S = −60 + 0.2Y; MPS 0.2; k = 5', solution: [
          'Split: $S = Y - C = Y - (60 + 0.8Y)$.',
          'Now, $S = -60 + 0.2Y$ — the slope is the MPS 0.2.',
          'So, the multiplier is $1/0.2 = 5$.',
          'Hence V4 is a leakier world than W in multiplier terms (5 against 4) because its MPS is smaller.',
        ] },
      ] },
      { level: 'L3', questions: [
        { q: 'Run the full census at Y = 1000 on world W: planned S, the gap, the unplanned inventory change, and the output direction.', answer: 'S = 130; 20 short; inventories fall 20; output expands', solution: [
          'Split: $S(1000) = -120 + 250 = 130$ against planned I = 150.',
          'Now, the gap is $150 - 130 = 20$ — the leak runs short.',
          'So, the extra 20 of spending is met from stocks: inventories fall 20 (unplanned decumulation).',
          'Hence output expands toward 1080 — the drain is the production signal.',
        ], figures: [{ caption: 'The inventory read at Y = 1000: planned saving 130 against planned investment 150 — the 20 shortfall drains stocks.', svg: macro3DSF1() }] },
        { q: 'Run the census at Y = 1200 on world W and state the direction of the adjustment.', answer: 'S = 180; 30 over; inventories rise 30; output contracts', solution: [
          'Split: $S(1200) = -120 + 300 = 180$ against planned I = 150.',
          'Now, planned saving EXCEEDS the injection by 30.',
          'So, spending falls 30 short of output: unsold stock piles up 30 (unplanned accumulation).',
          'Hence output contracts toward 1080 — the pile-up is the cut-production signal.',
        ], figures: [{ caption: 'The two-gap bars: 20 short at 1000, 30 over at 1200 — both resolve toward the 1080 crossing.', svg: macro3DSF3() }] },
        { q: 'On world W, planned investment rises to 190. Find the new equilibrium from the saving side.', answer: 'Y₁ = 1240', solution: [
          'Split: the saving side equates $-120 + 0.25Y = 190$.',
          'Now, $0.25Y = 310$ gives $Y_1 = 1240$.',
          'So, the crossing slid 160 up the schedule.',
          'Check the multiplier: $4 \\times 40 = 160$ — the saving-side read agrees with lesson 3.2.',
        ], figures: [{ caption: 'The new crossing: I = 190 meets the unmoved saving schedule at income 1240.', svg: macro3DSF2() }] },
      ] },
      { level: 'L4', questions: [
        { q: 'Recover the multiplier from the I = 190 shift on world W and state the role of the S-line slope.', answer: 'k = 160/40 = 4 = 1/MPS', solution: [
          'Split: the shift was ΔI = 40 and the income move was 1240 − 1080 = 160.',
          'Now, $k = 160/40 = 4$.',
          'So, k equals 1/MPS = 1/0.25 — the S-line slope’s reciprocal.',
          'Hence the saving side prices the chase: each rupee of new income plugs 0.25 of the gap, and four rupees close one rupee of shift.',
        ] },
        { q: 'In V4, run the census at Y = 600 (I = 90 planned).', answer: 'S = 60; 30 short; inventories fall 30; output expands', solution: [
          'Split: $S(600) = -60 + 0.2 \\times 600 = 60$.',
          'Now, the gap is $90 - 60 = 30$ — the leak runs short.',
          'So, inventories fall 30 and output expands.',
          'Check the direction: 600 sits below the 750 crossing — expansion pressure toward it.',
        ] },
        { q: 'In V4, planned investment rises from 90 to 110. Find the new equilibrium income.', answer: 'Y₁ = 850', solution: [
          'Split: equate $-60 + 0.2Y = 110$.',
          'Now, $0.2Y = 170$ gives $Y_1 = 850$.',
          'So, the income change is $850 - 750 = 100$.',
          'Check: $k = 1/0.2 = 5$ and $5 \\times 20 = 100$ — the multiplier agrees.',
          'Hence V4’s chase is longer than W’s (100 for a 20 shift against 160 for a 40 shift, in k terms 5 against 4).',
        ], figures: [{ caption: 'The V4 crossing: S = −60 + 0.2Y meets I = 110 at income 850 after the 20-unit investment rise.', svg: macro3DSF5() }] },
      ] },
      { level: 'L5', questions: [
        { q: 'Explain why unplanned inventory investment makes realized S = realized I true at EVERY income, using the Y = 1000 case as the witness.', answer: 'Unplanned investment (−20 there) closes the planned gap', solution: [
          'Split: at 1000, planned S is 130 and planned I is 150 — a 20 discrepancy.',
          'Now, the discrepancy materializes as stocks: households buy 20 more than firms produced to plan, so inventories fall 20.',
          'So, realized investment = planned 150 − 20 of unplanned decumulation = 130 = realized saving.',
          'Hence the identity holds at every income because the unplanned term absorbs exactly the planned gap — and equilibrium is where that term is zero.',
        ], figures: [{ caption: 'The circular flow chip: at equilibrium the leak and the injection both run 150 and the loop holds.', svg: macro3DSF4() }] },
        { q: 'State the leakage-injection condition for a THREE-sector economy (government adds T and G) and for an open economy (trade adds M and X), and explain what equilibrium income does when exports rise.', answer: 'S + T = I + G; S + T + M = I + G + X; income rises', solution: [
          'Split: each new sector adds one leak and one injection to the census.',
          'Now, government: taxes leak, G injects — equilibrium at $S + T = I + G$.',
          'So, open the economy: imports leak, exports inject — equilibrium at $S + T + M = I + G + X$.',
          'A rise in X opens an injection surplus: spending outruns output, inventories drain, income expands until the leaks (S, T, M all rise with income) re-balance.',
          'Hence the two-sector census is the kernel of every bigger model — the condition grows, the mechanism does not.',
        ] },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove the ex-post identity from the definitions, then exhibit all three terms at Y = 1000 and Y = 1200 on world W.', answer: 'S ≡ I always; unplanned I is −20 and +30 respectively', solution: [
          'Split: by definition, income not consumed is saved AND output not consumed (C) is invested: $Y = C + S = C + I_{realized}$.',
          'Now, subtract: $S_{realized} \\equiv I_{realized}$ at every income — accounting, not behavior.',
          'So, decompose: $I_{realized} = I_{planned} + I_{unplanned}$ where $I_{unplanned} = I_{planned} - S_{planned}$.',
          'Check at 1000: unplanned $= 150 - 130 = -20$; realized I $= 130$ = realized S. At 1200: unplanned $= 150 - 180 = +30$; realized I $= 180$ = realized S.',
          'Hence the identity survives both censuses, and planned S = planned I precisely when the unplanned term — the only free variable — is zero.',
        ], figures: [{ caption: 'The identity strip: realized saving equals realized investment at 1000, 1080 and 1200 alike — unplanned investment bridges every planned gap.', svg: macro3DSF6() }] },
        { q: 'A question bank claims: “since S = I always, every income is an equilibrium.” Refute it with the census and state the correct distinction in one sentence.', answer: 'S = I holds EX-POST always; equilibrium is the ex-ante S = I income', solution: [
          'Split: the claim conflates the accounting identity with the behavioral condition.',
          'Now, at 1000 planned saving runs 20 short — spending outruns output and income EXPANDS: not an equilibrium.',
          'So, at 1200 planned saving runs 30 over — income CONTRACTS: not an equilibrium.',
          'The identity survives both cases only because unplanned investment (−20, +30) absorbs the gaps.',
          'Hence the correct sentence: realized S ≡ realized I always (accounting), while planned S = planned I only at the unique income where unplanned inventory change is zero — 1080 on world W.',
        ] },
      ] },
    ] },
  ],
}

export {}

export const lessonMacro305: Lesson = {
  id: 'macro-kc-income-employment',
  number: '3.5',
  title: 'The Determination of Income and Employment',
  concepts: ['aggregate demand', 'full-employment output', 'deflationary gap', 'inflationary gap', 'involuntary unemployment', 'the multiplier as gap bridge', 'the fixed-price boundary'],
  objectives: [
    'Assemble the full cross: AD = C + I against the 45° line, E at 1080, and the inventory mechanism that holds it there',
    'Compute the deflationary case on world W: Y* = 1080 below Yf = 1200, AD(Yf) = 1170, gap 30, income shortfall 120 = 4 × 30',
    'Close the gap with ΔI = +30 and verify the landing at exactly 1200',
    'Run the inflationary mirror: I = 270 → Y = 1560, AD(Yf) = 1290, gap 90, overshoot 360 = 4 × 90, closure ΔI = −90',
    'Name the model boundary honestly — fixed prices and excess capacity — and read the gap pair as the policy register',
  ],
  prerequisites: ['macro-kc-s-i-balance'],
  sources: ['ncert-macro-income-determination', 'mankiw-macro-arc'],
  blocks: [
    { kind: 'para', text: 'Everything this chapter built converges here. Lesson 3.1 gave the consumption ledger; lesson 3.2 the multiplier; lesson 3.3 the reverse run; lesson 3.4 the saving-side equilibrium and its inventory mechanism. This lesson assembles the pieces into THE diagram of short-run macroeconomics — aggregate demand against the 45° line — and asks the question the classical economists believed already answered: does the equilibrium the machine finds coincide with full employment? On world W the answer is no: the machinery, working perfectly, parks the economy at 1080 crore when its capacity is 1200. Every plan in the model is consistent, every stock is steady, and 120 crore of output is simply never produced — workers who could have produced it stay home. That is the Keynesian boundary case, and the gap pair — deflationary and inflationary — is its measuring instrument.' },
    { kind: 'para', text: 'The lesson’s arithmetic is deliberately the chapter’s own: world W runs $C = 120 + 0.75Y$ with $I = 150$, equilibrium $Y^* = 1080$, multiplier $k = 4$, exactly as pinned since lesson 3.1. What is new is the ruler laid beside the machinery — full-employment output $Y_f = 1200$ — and the two gaps it defines. The exam stakes are the highest in the chapter: the deflationary-gap numerical is the single most-asked CBSE macro question, CUET drills both gaps as multiple choice, UGC-NET unit 2 expects the identity that ties the two gap measures together, and IES paper 1 wraps the pair inside policy-effectiveness questions. Everything below is built to make the pair mechanical.' },
    { kind: 'heading', text: 'The Full Determination Story' },
    { kind: 'para', text: 'Assemble the cross. Aggregate demand is $AD = C + I = 120 + 0.75Y + 150 = 270 + 0.75Y$ — the consumption ledger plus the autonomous injection. The 45° line is the set of points where spending would exactly equal income. The two lines cross once: $270 + 0.75Y = Y$ gives $Y^* = 270/0.25 = 1080$. At that income, households consume 930, firms invest 150, and demand exactly absorbs output — Figure 1 draws the whole construction, with the new ruler in place: the dashed vertical at full-employment output $Y_f = 1200$. The equilibrium sits LEFT of the ruler. That spatial fact — E at 1080, Yf at 1200 — is the entire drama of this lesson drawn in one glance.' },
    { kind: 'para', text: 'Why does the economy REST at 1080? Lesson 3.4’s inventory mechanism is the answer, and Figure 4 walks it. At any income below 1080 — say 1000 — demand (1020) exceeds output: stocks drain 20, production rises. At any income above 1080 — say 1200 — demand (1170) falls short of output: stocks pile up 30, production is cut. Only at 1080 are the plans consistent and the stocks steady. The mechanism is LOCAL and sign-directed: it pushes income TOWARD 1080 from both sides, and nothing in it consults the employment ledger. The economy’s rest point is determined by the PLANS of spenders, not by the CAPACITY of producers — that inversion of the classical story is the Keynesian revolution in one mechanism.' },
    { kind: 'figure', caption: 'Figure 1 · The full cross: AD = 270 + 0.75Y crosses the 45° line at E = (1080, 1080), 120 short of the full-employment vertical Yf = 1200, where demand 1170 leaves a 30-unit gap.', svg: macro3EFig1() },
    { kind: 'callout', tone: 'definition', title: 'Full-employment output', text: '$Y_f$ is the output the economy produces when its labour and capital are fully employed at prevailing wages and prices — on world W, 1200 crore. It is a CAPACITY number set by the supply side; the Keynesian cross is a DEMAND model. Nothing forces $Y^* = Y_f$; the gap between them is this lesson’s subject.' },
    { kind: 'para', text: 'Before measuring the gap, one more question deserves its answer because a classical student would ask it first: if the economy saves 150 at equilibrium and firms invest 150, is the system not SELF-CORRECTING toward full employment through the loan market? The cross answers with its own silent comparison. The saving the economy does at 1080 (150) exactly finances the investment firms choose (150) — the leak-injection balance of lesson 3.4 holds at the WRONG income as comfortably as it would at the right one. Nothing in the two ledgers knows Yf exists. That is the analytical point of the whole construction: consistency of plans is a DIFFERENT condition from full employment of resources, and the classical mechanism (interest-rate adjustment making investment absorb any saving) is precisely the bridge this two-sector model does not build. The gap is what remains when the bridge is absent.' },
    { kind: 'heading', text: 'Equilibrium Below Full Employment' },
    { kind: 'para', text: 'Measure the shortfall twice, because there are two rulers and the exam wants both. Ruler one — the VERTICAL (demand) gap at full employment: hold income at $Y_f = 1200$ and ask how much demand the economy generates there: $AD(1200) = 270 + 0.75 \\\times 1200 = 270 + 900 = 1170$. Capacity is 1200; demand is 1170; the deflationary (recessionary) gap is $1200 - 1170 = 30$ crore — the vertical distance Figure 1 shades at the dashed vertical. Ruler two — the HORIZONTAL (income) shortfall: $Y_f - Y^* = 1200 - 1080 = 120$ crore — how far the equilibrium sits left of capacity. The two measures describe the same misfortune at different heights, and the multiplier TIES them: $120 = 4 \\\times 30 = k \\\times \\\text{gap}$. Figure 2 draws the pair on one scale.' },
    { kind: 'derivation', title: 'The gap identity: ΔY = k × gap, proved', statement: 'The income shortfall between equilibrium and full employment equals the multiplier times the vertical demand gap measured at Yf.', steps: [
      { label: 'Write the two levels', formula: 'Y^{*} = \\\frac{a + I}{1-b} \\\quad\\\text{and}\\\quad AD(Y_f) = a + b\\,Y_f + I', explanation: 'the equilibrium from the cross; the demand the economy would generate AT Yf.' },
      { label: 'Form the vertical gap', formula: 'Y_f - AD(Y_f) = Y_f - (a + b\\,Y_f + I) = (1-b)\\,Y_f - (a + I)', explanation: 'collect terms — the gap is the capacity minus the demand it would attract.' },
      { label: 'Form the horizontal shortfall', formula: 'Y_f - Y^{*} = Y_f - \\\frac{a+I}{1-b} = \\\frac{(1-b)\\,Y_f - (a+I)}{1-b}', explanation: 'put the shortfall over the common denominator.' },
      { label: 'Compare', formula: 'Y_f - Y^{*} = \\\frac{1}{1-b}\\\left[Y_f - AD(Y_f)\\\right] = k \\\times \\\text{gap}', explanation: 'the shortfall is the gap AMPLIFIED — on world W: 120 = 4 × 30 exactly.' },
    ], result: '$Y_f - Y^{*} = k \\\times \\\left[Y_f - AD(Y_f)\\\right]$: one gap, two measures, tied forever by the multiplier.' },
    { kind: 'table', caption: 'The gap-pair census: world W and the mirror, both measures and both closures', head: ['Case', 'AD(Yf)', 'Vertical gap', 'Income measure', 'Closure'], rows: [
      ['Deflationary (I = 150)', '1170', '30 short', 'shortfall 120 = 4 × 30', 'ΔI = +30'],
      ['Inflationary (I = 270)', '1290', '90 over', 'overshoot 360 = 4 × 90', 'ΔI = −90'],
      ['V5 deflationary', '1440 (at 1500)', '60 short', 'shortfall 300 = 5 × 60', 'ΔI = +60'],
      ['V6 inflationary', '1560 (at 1500)', '60 over', 'overshoot 300 = 5 × 60', 'ΔI = −60'],
    ] },
    { kind: 'para', text: 'The identity is the exam’s favourite proof question and the policy’s favourite lever, because it says the gap pair is ONE number seen twice. The vertical gap 30 is what policy must ADD to demand AT full employment for the plans to hold there; the horizontal shortfall 120 is how far income must TRAVEL — four times as far, because each unit of new demand must first pay the saving leak 0.25 on its way through the rounds. Candidates who answer a “close the gap” question with ΔI = 30 are using ruler one; candidates who answer with 120 are reporting ruler two’s travel distance; the marking scheme wants BOTH named and the tie stated. This lesson’s exercises rehearse all three sentences in both worlds.' },
    { kind: 'figure', caption: 'Figure 2 · The gap-pair ledger: the deflationary case pairs gap 30 with shortfall 120; the inflationary case pairs gap 90 with overshoot 360 — both income measures are k = 4 times their AD gaps.', svg: macro3EFig5() },
    { kind: 'para', text: 'Trace the closure through the rounds once, because the identity’s “4 ×” deserves to be watched moving. The 30 of new investment pays wages and suppliers in round 1; those recipients spend 22.5 in round 2; 16.875 in round 3; the chain runs 30, 22.5, 16.875, 12.65625, 9.4921875 … and sums to exactly 120. Every round is REAL production — the second boundary assumption (idle capacity below Yf) is what makes each round buy newly made goods rather than price rises. The journey therefore adds 120 to income, and the crossing lands on the ruler: at 1200, demand is $300 + 900 = 1200$ exactly. The inventory signals that used to say “produce more” (stocks draining below 1080) and “produce less” (stocks piling above it) are now silent at the ruler — full employment has become an equilibrium, not just an aspiration. That is what “closing the gap” means mechanically, and it is why the same sentence works with the signs reversed at the inflationary boundary.' },
    { kind: 'para', text: 'The involuntary-unemployment register deserves its own careful paragraph because the phrase carries a precise meaning exams test. A worker is involuntarily unemployed when they are willing to work at prevailing wages — same hours, same pay, same conditions — and cannot find a buyer for their labour. On world W at 1080, producing the extra 120 would require workers at the going wage; firms do not hire them because the OUTPUT would find no demand — the inventory arithmetic of Figure 5 again. The unemployment is not voluntary leisure, not skill mismatch, not wage stubbornness in this model: it is demand-shortfall unemployment, a category the classical framework barely had room for and the gap pair measures precisely. Note the model’s honesty about its own scope: whether real-world wages would eventually flex enough to matter is the classical reply, named and set aside in the boundary section — inside the model’s short run, the unemployed stay unemployed while every market except labour is in perfect balance.' },
    { kind: 'callout', tone: 'theorem', title: 'Involuntary unemployment at equilibrium', text: 'On world W the economy can be in full macroeconomic equilibrium — every plan consistent, no inventory signal, no tendency to change — while 120 crore of capacity goes unproduced and the workers who would have produced it are involuntarily unemployed. Willingness to work at prevailing wages is not enough; DEMAND must be there to buy what the workers would make. This is the analytical core of Keynes’s disagreement with the classical position, and the gap is its measuring stick.' },
    { kind: 'heading', text: 'Closing the Gap' },
    { kind: 'para', text: 'The identity names the cure: to land income on 1200, add exactly the vertical gap to autonomous demand. $\\\Delta I = +30$ shifts the AD line up in parallel (intercept 270 → 300) and the crossing moves to $Y = 300/0.25 = 1200$ — the economy lands ON the dashed vertical, at full employment, with demand exactly absorbing capacity. Figure 3 draws the landing; the arithmetic verifies it in one line: $(120 + 180)/0.25 = 300/0.25 = 1200$. Notice what the closure did and did not do: it moved the EQUILIBRIUM to Yf — it did not merely push income temporarily — because the new plans are consistent AT 1200: consumption there is $120 + 900 = 1020$, investment 180, total 1200 exactly. The inventory signals at 1200, which used to say “cut production” (stocks rising 30), now say nothing: the pile-up is gone.' },
    { kind: 'para', text: 'The policy register reads the closure as a lever with the multiplier as its gearing. A government that wants to lift income by 120 does not spend 120 — it spends the GAP, 30, and lets the rounds carry it fourfold; a 30-crore public-works programme on world W is a full-employment programme. Equally, the identity prices the danger of UNDERSHOOTING: an injection of 15 moves the crossing only $15/0.25 = 60$ rupees, landing at 1140 with a 15-gap remaining — half-cures leave half-gaps, and the inventory mechanism then stabilizes the economy at the NEW, still-deficient equilibrium. The exam corner returns to this register; the honest caveat is the fixed-price assumption — the multiplier arithmetic presumes firms accommodate demand rather than raise prices, an assumption lesson 3.3 named and this lesson’s inflationary mirror will stress.' },
    { kind: 'figure', caption: 'Figure 3 · The closure: ΔI = +30 lifts AD in parallel and the crossing lands exactly on (1200, 1200) — full employment, with the inventory pile-up at Yf gone.', svg: macro3EFig2() },
    { kind: 'callout', tone: 'insight', title: 'The gap measures WHO must move', text: 'The vertical gap (30) is measured in SPENDING units — it is what buyers must add. The horizontal shortfall (120) is measured in INCOME units — it is what earnings must grow. The multiplier converts one into the other, 4 × 30 = 120, because spending added at the margin circulates. Exam questions hide the conversion by asking for either measure alone; the safe answer carries both.' },
    { kind: 'heading', text: 'The Inflationary Mirror' },
    { kind: 'para', text: 'Run the same machinery with the sign flipped and the pressure reverses. Let autonomous investment rise to 270: aggregate demand becomes $390 + 0.75Y$ and the crossing moves to $Y = 390/0.25 = 1560$ — far PAST the capacity vertical. At full employment the economy would generate $AD(1200) = 390 + 900 = 1290$ of demand against 1200 of producible output: the inflationary gap is $1290 - 1200 = 90$ crore — demand that CANNOT be satisfied in real goods because the factories are already full. The income overshoot the demand pressure implies is $1560 - 1200 = 360 = 4 \\\times 90$ — but here the fixed-price assumption breaks first: with no excess capacity, the attempt to spend 1290 into a 1200 economy does not multiply into real income; it bids up PRICES. The gap is measured at Yf precisely because beyond it the model’s own boundary intervenes. Figure 4 draws the mirror; Figure 2 shows the pair together — 30/120 deflationary against 90/360 inflationary, the same multiplier gearing both directions.' },
    { kind: 'example', title: 'The inflationary closure, computed twice', steps: [
      'Split: the cure for an inflationary gap is to REMOVE demand: ΔI = −90 takes the line back to $300 + 0.75Y$.',
      'Now, the landing: $(120 + 180)/0.25 = 300/0.25 = 1200$ — exactly Yf.',
      'So, the identity check: the overshoot was $360 = 4 \\\times 90$, and removing 90 of spending removes $4 \\\times 90 = 360$ of income pressure.',
      'Hence the same lever works in both directions — add the deflationary gap, subtract the inflationary gap — because the multiplier is sign-blind (lesson 3.3’s symmetry, now in policy dress).',
    ], answer: 'ΔI = −90 removes the 90-gap and the 360-overshoot; income lands on 1200' },
    { kind: 'figure', caption: 'Figure 4 · The inflationary mirror: AD = 390 + 0.75Y crosses at 1560, past Yf = 1200 where demand 1290 exceeds capacity by 90 — the gap that cannot become real income and becomes price pressure instead.', svg: macro3EFig3() },
    { kind: 'figure', caption: 'Figure 5 · The inventory arrows: at 1000 stocks fall 20 (expansion); at 1080 steady; at Yf = 1200 stocks rise 30 under the baseline AD (contraction) — the mechanism that stabilizes income at the WRONG level.', svg: macro3EFig4() },
    { kind: 'callout', tone: 'warn', title: 'The inflationary gap is not an income forecast', text: 'Beyond Yf the cross CANNOT be read as income arithmetic: 1560 is not a prediction that output will be 1560 — it cannot be, capacity is 1200. The crossing past Yf measures DEMAND pressure, realized as price rises, not real output. Exam questions exploit this: “calculate the equilibrium income” past full employment is a trap; the correct answer reports the gap at Yf and states that the excess is inflationary pressure, not product.' },
    { kind: 'para', text: 'One reading drill before the mirror, because 45° diagrams reward fluent eyes. Pick any point on the horizontal axis — say income 900 — and read the picture vertically: the AD line at 900 gives $270 + 675 = 945$ of planned spending; the 45° line gives 900 of output. The vertical distance between the two lines at that income is 45 — demand exceeds output there, the inventory drain signal. The distance SHRINKS by 0.25 per unit of income (the leak) as you slide right, reaching zero at the crossing 1080, then growing NEGATIVE beyond. The whole adjustment geometry is contained in that shrinking vertical wedge, and the gap at Yf is just the wedge’s value at one special income — the ruler’s. Practise this read until it is automatic; every exam diagram question on this chapter is that read with different numbers, and the vocabulary (wedge, gap, shortfall) is its label set.' },
    { kind: 'para', text: 'A note on where the ruler comes from, because $Y_f$ arrives in this lesson without biography. In the two-sector model it is an EXOGENOUS capacity number — the output the labour force, capital stock and technology could produce at full utilization — imported from the supply side the model does not build. Chapter-level realism gives it content: the production-possibilities register of introductory macroeconomics prices it from the economy’s factors; the employment statistics price the gap between using them and using them fully. What the demand model contributes is the claim that reaching the ruler is not automatic — that the SAME economy can sit anywhere between zero and Yf depending on demand, and that the distance is measurable and bridgeable. That division of labour — supply side sets the ruler, demand side sets the position — is the deepest structural idea in the chapter, and the gap pair is where the two sides meet, or fail to.' },
    { kind: 'para', text: 'The historical register grounds the machinery in the decade that demanded it. The Great Depression of the 1930s presented the industrial world with a fact the classical framework struggled to price: idle factories and unemployed workers coexisting for YEARS — a persistent equilibrium below capacity, exactly the deflationary case with the numbers large. Keynes’s General Theory argued that such states could be STABLE — the inventory mechanism holding income at the wrong level indefinitely — and that the cure was demand management, the gap-closing lever this lesson computes. The post-war policy consensus built on that argument made the gap pair the standard diagnostic of stabilization policy; its later inflationary troubles made the mirror case equally standard. The teaching form used here — a two-sector cross, a ruler at Yf, two named gaps tied by k — is the standard distillation of that history. Our numbers are our own; the history is the literature’s public record, and the boundary section below prices what the model leaves out.' },
    { kind: 'heading', text: 'The Honest Boundary: Fixed Prices and Excess Capacity' },
    { kind: 'para', text: 'The whole apparatus — rounds, multiplier, gaps — stands on two assumptions named now because the gap pair makes them visible. First, FIXED PRICES: firms respond to demand signals by changing OUTPUT, not price tags — the assumption that made inventory drains call forth production rather than quotations. Second, EXCESS CAPACITY: below Yf there are idle workers and machines ready to produce whatever is demanded — the assumption that made the multiplier’s rounds REAL (each round’s spending buys genuinely new goods). Inside those assumptions the model is airtight; outside them it frays exactly as the inflationary case showed — past Yf, capacity is gone and the same demand pressure arrives as prices. The deflationary case is the model’s home turf: a demand shortfall with idle capacity is precisely the situation the cross was built to explain, and the 1930s — whose unemployment was massive and prices falling — were its witness.' },
    { kind: 'para', text: 'The classical-versus-Keynesian question deserves its one-paragraph verdict, honestly stated. The classical mechanism says: wages and prices flex, so a demand shortfall at full-employment output cuts wages and prices until firms find it profitable to employ everyone — the economy self-corrects to Yf, and the deflationary gap would close itself. The Keynesian reply is that wages and prices are sticky in the short run (contracts, money illusion, menu costs of every kind), so the fast adjustor is OUTPUT — the inventory mechanism of Figure 5 — and the economy stabilizes at the WRONG level, gap and all. Which side describes a given year is an empirical question; which side a paper wants is exam-dependent: CBSE and CUET want the Keynesian machinery this chapter built; UGC-NET and IES want BOTH named with the conditions each needs. The sentence to carry: the gap pair is the demand-side diagnosis; the classical mechanism is the supply-side self-cure; the disagreement is about which adjusts faster, and the two-sector model assumes the income mechanism.' },
    { kind: 'callout', tone: 'exam', title: 'The exam corner', text: 'The gap-pair numerical is the chapter’s heaviest-weighted question shape, and it has one skeleton: (1) write AD, find Y*; (2) compare with Yf — the direction names the gap (deflationary if Y* < Yf, inflationary if the crossing passes Yf); (3) compute AD(Yf) and the vertical gap; (4) tie the measures by the multiplier (shortfall = k × gap); (5) state the closure (ΔI = ±gap). Every CBSE gap question since the syllabus chapter appeared is this skeleton with different numbers; CUET and UGC-NET add the boundary sentences. The drill to overlearn: TWO rulers, ONE tie, ONE lever — and the sign discipline that names which gap you are holding.' },
    { kind: 'para', text: 'Time the skeleton, because gap questions carry the chapter’s longest marks. The ninety-second full answer: one line for AD and the crossing, one line for the ruler comparison, one line for AD(Yf) and the vertical gap, one line for the tie, one line for the closure — five lines, and every mark on the question is covered. The traps to refuse: computing the shortfall and calling it the gap (ruler two reported as ruler one); adding the SHORTFALL as the investment cure (a 120-crore programme on world W overshoots by 360 − 120 = 240 of income pressure — the exact inflationary error); and reading the 1560 crossing of the mirror case as a real-income forecast (the boundary sentence again). Every one of these traps is a ruler or sign confusion, and the five-line skeleton with its labels defeats all three by construction.' },
    { kind: 'list', marker: 'roman', items: [
      'Assemble AD and find the crossing: $Y^* = (a + I)/(1-b)$ — on world W, 1080.',
      'Lay the ruler: compare $Y^*$ with $Y_f$ — the direction names the gap.',
      'Measure at Yf: $AD(Y_f)$ against $Y_f$ — the vertical gap (30 deflationary, 90 inflationary).',
      'Tie the measures: the income shortfall or overshoot is $k \\\times$ the vertical gap (120, 360).',
      'State the closure: $\\\Delta I = \\\mp \\\text{gap}$ lands income on $Y_f$ — and name the fixed-price boundary in the same breath.',
    ] },
    { kind: 'formula', name: 'The gap identity', latex: 'Y_f - Y^{*} = k \\\times \\\left[Y_f - AD(Y_f)\\\right]', note: 'world W deflationary: 120 = 4 × 30; the two measures are one gap amplified' },
    { kind: 'formula', name: 'The deflationary closure', latex: '\\\Delta I = Y_f - AD(Y_f) \\;\\\Rightarrow\\; Y = Y_f', note: 'ΔI = +30 → (120 + 180)/0.25 = 1200 exactly' },
    { kind: 'formula', name: 'The inflationary mirror', latex: 'AD(Y_f) - Y_f \\\text{ is the excess} \\\quad (1290 - 1200 = 90); \\\quad \\\text{overshoot} = k \\\times 90 = 360', note: 'beyond Yf the pressure is inflationary, not real income — the model boundary' },
    { kind: 'para', text: 'The variants earn their keep in the exercises, and one comparative paragraph here sets them up. V5 is world W rebuilt with a bigger leak-reverse: $C = 100 + 0.8Y$, $I = 140$ — equilibrium 1200 against a ruler of 1500, so the deflationary case repeats with a 60 gap and a 300 shortfall (its k = 5 carries the gap fivefold). V6 is V5 tilted the other way: investment 260 puts the crossing at 1800, past the 1500 ruler — a 60 inflationary gap and a 300 overshoot, the same fivefold gearing. The symmetry across the two variants is exact (the same 60 gap priced the same way in both directions, mirroring W’s own pair) and it is pedagogical: once the identity is proven, EVERY world’s gap arithmetic is the same three substitutions — find the crossing, read AD at the ruler, multiply. The exercises run all four cases; the exam versions run thousands, always with this skeleton.' },
    { kind: 'example', title: 'One gap pair end-to-end: world W’s deflationary case in five lines', steps: [
      'Split: write AD: $270 + 0.75Y$; find the crossing: $Y^* = 270/0.25 = 1080$.',
      'Now, lay the ruler: $Y^* = 1080 < Y_f = 1200$ — the deflationary case.',
      'So, measure at the ruler: $AD(1200) = 270 + 900 = 1170$; the gap is $1200 - 1170 = 30$.',
      'Check the tie: the shortfall $1200 - 1080 = 120 = 4 \\\times 30$ — the identity closes.',
      'State the lever: $\\Delta I = +30$ lands the crossing on 1200 exactly — full employment becomes an equilibrium.',
    ], answer: 'Gap 30, shortfall 120 = 4 × 30, closure ΔI = +30' },
    { kind: 'para', text: 'The mirror case teaches one more discipline before the boundary: separating the MEASURE from the FORECAST. The inflationary gap of 90 is measured at Yf — a comparison of planned demand with capacity at one income — and it is a valid, useful number even though the crossing at 1560 is not a valid income forecast. The exam version of the confusion: “calculate the equilibrium income when I = 270” — the honest answer reports the crossing 1560 as the demand-implied number AND immediately states that real income cannot exceed 1200, so the excess 90 (and its 360 implied overshoot) is price pressure, not product. Candidates who print 1560 bare lose the boundary mark; candidates who refuse the arithmetic lose the measure mark; the full-credit sentence carries both numbers with the boundary named between them. This pattern — measure honestly, forecast within the model’s warrant — is the single most transferable habit this chapter teaches.' },
    { kind: 'para', text: 'The policy register also prices the failure modes, and the failure modes are exam questions too. UNDERSHOOTING the lever — adding 15 when the gap is 30 — moves the crossing only 60, leaving the economy at 1140 with a fresh 15-gap: the inventory mechanism then GUARDS the wrong equilibrium, and half the original unemployment survives. OVERSHOOTING — adding 60 — lands the crossing at 1440, past the ruler, converting a deflationary gap into an inflationary one: the same arithmetic that diagnoses the disease can overdose the cure. And the mirror warns against timing errors: an injection launched when the economy is already at capacity adds pressure, not product. Every failure mode is the five-line skeleton run with one wrong number, which is why the skeleton is drilled to reflex — the model does not forgive arithmetic slips with jobs.' },
    { kind: 'para', text: 'A closing word places the lesson in the chapter’s arc and the book’s. The chapter promised in its opening that one ratio — the MPC — would govern everything it computed, and the gap identity is the promise kept to the end: the 30 and the 90 are multiplied into 120 and 360 by the same 1/(1 − b) that amplified a 60-crore injection in lesson 3.2. Chapter 4 now gives the model its second engine — money and the interest rate — and the IS-LM machinery will show what the two-sector cross concealed: investment is not permanently autonomous, and the gap-closing lever moves the loan market as it moves income. But the vocabulary this chapter leaves behind — propensity, multiplier, pinning, gap — is the permanent grammar of short-run macroeconomics, and every exam board in the register prints it every year.' },
    { kind: 'terms', items: [
      { term: 'Full-employment output (Yf)', def: 'The capacity level of output with labour and capital fully employed at prevailing wages — 1200 on world W. A supply-side ruler laid beside the demand-side cross.' },
      { term: 'Deflationary (recessionary) gap', def: 'The vertical shortfall of demand AT Yf: AD(1200) = 1170 against capacity 1200 — gap 30. Its income mirror is the 120 shortfall, four times the gap.' },
      { term: 'Inflationary gap', def: 'The vertical EXCESS of demand at Yf: AD(1200) = 1290 against 1200 — gap 90. Beyond Yf it becomes price pressure, not real output.' },
      { term: 'Involuntary unemployment', def: 'Workers willing to work at prevailing wages whom demand cannot absorb — the 120-crore shortfall’s face. It exists AT equilibrium, which is the Keynesian case against the classical self-cure.' },
      { term: 'Gap identity', def: 'The multiplier tie between the measures: $Y_f - Y^{*} = k \\\times [Y_f - AD(Y_f)]$ — one misfortune, two rulers, k in between.' },
      { term: 'Gap closure', def: 'The policy lever: $\\\Delta I = \\\mp$ the vertical gap lands income on Yf (plus 30 up from the deflationary side, minus 90 down from the inflationary side) — the multiplier supplies the amplification.' },
      { term: 'Fixed-price assumption', def: 'Firms accommodate demand by changing output, not prices — the model’s boundary, invisible below Yf and breached by the inflationary case, where demand pressure becomes price rises.' },
      { term: 'Excess-capacity assumption', def: 'Idle labour and machines stand ready below Yf, making the multiplier’s rounds genuinely productive — the second boundary assumption, and the reason the deflationary case is the model’s home turf.' },
    ] },


    { kind: 'quiz', title: 'Self-check — the determination of income and employment', items: [
      { q: 'On world W (C = 120 + 0.75Y, I = 150, Yf = 1200), the deflationary gap measured at Yf is:', options: ['90', '120', '30', '60', '150'], answer: 2, explain: 'AD(1200) = 270 + 0.75 × 1200 = 1170, and 1200 − 1170 = 30, which is option C at index 2 as pinned. Option A is the INFLATIONARY gap of the mirror case (1290 − 1200); option B is the income shortfall (4 × 30); option D has no line support; option E is the sum of both wrong measures. Two rulers, one tie — the vertical gap is 30.' },
      { q: 'The income shortfall on world W — how far equilibrium sits below Yf — is:', options: ['30', '90', '240', '120', '60'], answer: 3, explain: 'Yf − Y* = 1200 − 1080 = 120, which is option D at index 3 as pinned — and the identity confirms it: 120 = k × gap = 4 × 30. Option A is the vertical gap itself; option B is the inflationary mirror’s gap; option C would need a gap of 60; option E has no line support. The tie is the sentence examiners want: one gap, two measures, k in between.' },
      { q: 'The investment addition that closes world W’s deflationary gap exactly is:', options: ['+90', '+120', '+30', '−30', '+60'], answer: 2, explain: 'The closure adds the VERTICAL gap: ΔI = +30 shifts AD up in parallel and the crossing lands on 300/0.25 = 1200, which is option C at index 2 as pinned. Option A is the inflationary removal; option B would overshoot by 120 × 3 = 360; option D runs the machine backwards; option E lands at (330/0.25) = 1320 — a new gap the other way. Add the gap, not the shortfall: the multiplier does the travelling.' },
      { q: 'At full employment Yf = 1200 with investment still 150, planned aggregate demand on world W is:', options: ['1170 — 30 short of capacity', '1200 — exactly capacity', '1230 — 30 over capacity', '1080', '1290'], answer: 0, explain: 'AD(1200) = 270 + 900 = 1170, which is 30 short of the 1200 the economy could produce — option A at index 0 as pinned. Option B would hold only after the closure; option C is the inflationary case’s direction with the wrong size; option D is the equilibrium income, not the demand at Yf; option E is the mirror case’s AD(1200) with I = 270. The 30-short read at the dashed vertical IS the deflationary gap.' },
      { q: 'In the inflationary mirror (I = 270 on world W), the income overshoot implied past Yf is:', options: ['90', '240', '360', '480', '600'], answer: 2, explain: 'The crossing moves to 390/0.25 = 1560, so the implied overshoot is 1560 − 1200 = 360 = k × 90, which is option C at index 2 as pinned. Option A is the vertical gap itself; option B has no line support; option D would need a gap of 120; option E would need 150. The honest coda the question wants: past Yf the 360 is DEMAND pressure, not product — prices adjust, capacity does not.' },
    ] },
    { kind: 'exercises', title: 'Exercises — the gap pair', sets: [
      { level: 'L1', questions: [
        { q: 'Compute AD at full employment on world W (C = 120 + 0.75Y, I = 150, Yf = 1200).', answer: 'AD(Yf) = 1170', solution: [
          'Split: $AD(Y_f) = 120 + 0.75 \\\times 1200 + 150$.',
          'Now, $0.75 \\\times 1200 = 900$, so $AD = 120 + 900 + 150$.',
          'So, AD(Yf) = 1170.',
          'Hence demand falls 30 short of the 1200 capacity — the gap measured at the ruler.',
        ] },
        { q: 'Compute the multiplier of variant world V5 (C = 100 + 0.8Y, I = 140).', answer: 'k = 5', solution: [
          'Split: the slope is 0.8, so the leak is 0.2.',
          'Now, $k = 1/(1 - 0.8) = 5$.',
          'So, V5 amplifies fivefold.',
          'Hence V5’s gaps will be priced at 5 × the vertical measure.',
        ] },
      ] },
      { level: 'L2', questions: [
        { q: 'Find world W’s equilibrium income and state its relation to Yf = 1200.', answer: 'Y* = 1080; 120 below Yf', solution: [
          'Split: $270 + 0.75Y = Y$ gives $Y^* = 1080$.',
          'Now, $1080 < 1200$ — the crossing sits left of the full-employment vertical.',
          'So, the shortfall is $1200 - 1080 = 120$.',
          'Hence the economy is in equilibrium below full employment — the deflationary case.',
        ] },
        { q: 'Compute the deflationary gap on world W and tie it to the income shortfall by the multiplier.', answer: 'Gap 30; shortfall 120 = 4 × 30', solution: [
          'Split: $AD(1200) = 1170$, so the vertical gap is $1200 - 1170 = 30$.',
          'Now, the multiplier is $k = 4$.',
          'So, the identity gives $Y_f - Y^* = 4 \\\times 30 = 120$ — matching the direct read.',
          'Hence one misfortune, two measures, tied by k.',
        ], figures: [{ caption: 'The gap read at Yf: demand 1170 against capacity 1200 — the vertical 30 that the multiplier carries to a 120 shortfall.', svg: macro3ESF1() }] },
        { q: 'Find V5’s equilibrium income (C = 100 + 0.8Y, I = 140) and state its relation to Yf = 1500.', answer: 'Y* = 1200; 300 below Yf', solution: [
          'Split: $AD = 240 + 0.8Y$, so $Y^* = 240/0.2 = 1200$.',
          'Now, $1200 < 1500$ — the deflationary case again.',
          'So, the shortfall is $1500 - 1200 = 300$.',
          'Hence V5 rests 300 below its ruler with a 5-multiplier waiting to price the closure.',
        ] },
      ] },
      { level: 'L3', questions: [
        { q: 'Close world W’s deflationary gap: find the ΔI that lands income exactly on 1200 and verify.', answer: 'ΔI = +30; Y lands on 1200', solution: [
          'Split: the closure adds the vertical gap: $\\\Delta I = 1200 - 1170 = 30$.',
          'Now, the new line is $300 + 0.75Y$, and $300/0.25 = 1200$.',
          'So, income lands exactly on Yf.',
          'Check the identity: the shortfall 120 = 4 × 30 — the multiplier carried the 30 the whole distance.',
        ], figures: [{ caption: 'The closure landing: AD rises 30 in parallel and the crossing lands on (1200, 1200).', svg: macro3ESF2() }] },
        { q: 'Walk the inventory arrows on world W’s baseline AD at Y = 1000 and Y = 1200, and state what they stabilize.', answer: 'Stocks fall 20 at 1000, rise 30 at 1200 — they stabilize 1080, not Yf', solution: [
          'Split: $AD(1000) = 270 + 750 = 1020$ against output 1000 — demand ahead by 20.',
          'Now, $AD(1200) = 270 + 900 = 1170$ against output 1200 — demand short by 30.',
          'So, stocks fall 20 at 1000 (expansion) and rise 30 at 1200 (contraction).',
          'Hence the arrows converge on 1080 — the mechanism stabilizes the PLANS’ agreement, and Yf has no veto.',
        ], figures: [{ caption: 'The inventory arrows: stocks fall 20 at 1000 and rise 30 at Yf = 1200 — both point to 1080.', svg: macro3ESF4() }] },
        { q: 'In V5, compute the deflationary gap and the income shortfall.', answer: 'Gap 60; shortfall 300 = 5 × 60', solution: [
          'Split: $AD(1500) = 100 + 0.8 \\\times 1500 + 140 = 100 + 1200 + 140 = 1440$.',
          'Now, the gap is $1500 - 1440 = 60$.',
          'So, the identity gives the shortfall $5 \\\times 60 = 300$ — matching $1500 - 1200$.',
          'Hence V5 repeats W’s structure with its own k: bigger gap, bigger multiplier, same tie.',
        ], figures: [{ caption: 'The V5 cross: AD₀ crosses at 1200, the closure line at 1500 — a 60 gap carried fivefold.', svg: macro3ESF5() }] },
      ] },
      { level: 'L4', questions: [
        { q: 'On world W, investment rises to 270. Compute the new crossing, the inflationary gap at Yf, and the implied overshoot.', answer: 'Y = 1560; gap 90; overshoot 360', solution: [
          'Split: $AD = 390 + 0.75Y$, so the crossing is $390/0.25 = 1560$.',
          'Now, $AD(1200) = 390 + 900 = 1290$ — the gap at Yf is $1290 - 1200 = 90$.',
          'So, the implied overshoot is $1560 - 1200 = 360 = 4 \\\times 90$.',
          'Hence the mirror is exact — but past Yf the 360 is demand pressure, not product: prices adjust.',
        ], figures: [{ caption: 'The inflationary wedge zoom: AD(1200) = 1290 against capacity 1200 — the 90 that cannot become goods.', svg: macro3ESF3() }] },
        { q: 'Find the ΔI that removes world W’s inflationary gap exactly.', answer: 'ΔI = −90; income lands on 1200', solution: [
          'Split: remove the vertical excess: $\\\Delta I = -(1290 - 1200) = -90$.',
          'Now, the line returns to $300 + 0.75Y$ and the crossing is $300/0.25 = 1200$.',
          'So, the landing is exact — full employment with the pressure gone.',
          'Check: the overshoot 360 = 4 × 90 confirms the multiplier pricing on the way down.',
        ] },
        { q: 'In V6 (V5’s economy with I = 260), compute the crossing, the gap at Yf, and the overshoot.', answer: 'Y = 1800; gap 60; overshoot 300', solution: [
          'Split: $AD = 360 + 0.8Y$, so the crossing is $360/0.2 = 1800$.',
          'Now, $AD(1500) = 360 + 1200 = 1560$ — the gap is $1560 - 1500 = 60$.',
          'So, the implied overshoot is $1800 - 1500 = 300 = 5 \\\times 60$.',
          'Hence V6 mirrors V5 exactly as 3.5’s world-W pair does — the same economy tilted the other way by the same 120 of investment.',
        ] },
      ] },
      { level: 'L5', questions: [
        { q: 'Explain why the two gap measures are tied by the multiplier, in words and then in one line of algebra.', answer: 'One gap amplified: shortfall = k × vertical gap', solution: [
          'Split: the vertical gap is demand NOT materialized at capacity — spending that would have launched rounds.',
          'Now, each unit of that missing demand would have multiplied through the ledger at $1/(1-b)$.',
          'So, the income that fails to materialize is the gap TIMES the multiplier — the rounds never fired.',
          'Algebra: $Y_f - Y^* = [(1-b)Y_f - (a+I)]/(1-b) = k \\\times [Y_f - AD(Y_f)]$.',
          'Hence 30 of missing spending on world W is 120 of missing income — one misfortune at two heights.',
        ] },
        { q: 'State the two boundary assumptions the gap arithmetic stands on, and name where each is visible in this lesson’s numbers.', answer: 'Fixed prices; excess capacity — visible in the closure and breached past Yf', solution: [
          'Split: fixed prices means firms answer demand signals with output, not price tags.',
          'Now, it is visible in the closure: the +30 lands as 120 of REAL income because idle capacity produced the rounds.',
          'So, excess capacity is the second assumption: below Yf the rounds buy genuinely new goods.',
          'Past Yf both assumptions end: the 360 overshoot cannot be produced, so the same pressure arrives as prices.',
          'Hence the deflationary case is the model’s home turf and the inflationary case its boundary — the honest sentence the exam wants.',
        ] },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove the gap identity from primitives: $Y_f - Y^{*} = k \\\times [Y_f - AD(Y_f)]$, and verify it on world W and V5.', answer: 'Proved; 120 = 4 × 30 on W and 300 = 5 × 60 on V5', solution: [
          'Split: write $Y^* = (a + I)/(1-b)$ and $AD(Y_f) = a + bY_f + I$.',
          'Now, $Y_f - AD(Y_f) = (1-b)Y_f - (a + I)$ — collect the terms.',
          'So, dividing by (1 − b): $[Y_f - AD(Y_f)]/(1-b) = Y_f - (a+I)/(1-b) = Y_f - Y^*$.',
          'Hence $Y_f - Y^{*} = k \\\times [Y_f - AD(Y_f)]$ — the identity, world-independent.',
          'Verify: W gives $120 = 4 \\\times 30$; V5 gives $300 = 5 \\\times 60$ — both tie exactly.',
        ], figures: [{ caption: 'The gap-pair bars: 30/120 deflationary against 90/360 inflationary — both income measures are k times their AD gaps.', svg: macro3ESF6() }] },
        { q: 'Write the one-paragraph policy-mix verdict this chapter’s machinery licenses: what the cross says a government can do about each gap, and what it cannot.', answer: 'Add the deflationary gap or remove the inflationary gap via demand; the cross cannot fix supply-side capacity', solution: [
          'Split: the deflationary gap is a DEMAND shortfall with idle capacity — the cross licenses adding it: ΔI = +30, k carries it to 1200.',
          'Now, the inflationary gap is a DEMAND excess with NO capacity — the cross licenses removing it: ΔI = −90.',
          'So, in both directions the lever is demand management, geared by k — the chapter’s whole arithmetic in one lever.',
          'What it cannot do: raise Yf itself — capacity, technology and labour supply are the supply side, outside this model.',
          'Hence the honest verdict: the gap pair is the demand-side diagnosis and the demand-side cure; the supply side is a different chapter — and the boundary sentence (fixed prices, excess capacity) marks exactly where this model’s warrant ends.',
        ] },
      ] },
    ] },
  ],
}

export {}


export const chapter3: Chapter = {
  number: 3,
  slug: 'keynesian-cross',
  title: 'The Keynesian Cross',
  summary:
    'The consumption function\u2019s arithmetic — the MPC ledger and the multiplier; the aggregate-expenditure geometry solved for equilibrium; the paradox-of-thrift register told; savings-investment balance; and the Indian multiplier debates named honestly.',
  status: 'complete',
  lessons: [lessonMacro301, lessonMacro302, lessonMacro303, lessonMacro304, lessonMacro305],
}
