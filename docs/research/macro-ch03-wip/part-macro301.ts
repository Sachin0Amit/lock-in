import type { Lesson } from '../../../src/data/library/types'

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
