import type { Lesson } from '../../../src/data/library/types'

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

