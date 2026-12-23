import type { Lesson } from '../../../src/data/library/types'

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
