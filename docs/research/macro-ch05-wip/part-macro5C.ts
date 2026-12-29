import type { Lesson } from '../../../src/data/library/types'

/**
 * part-macro5C.ts — part file for MACROECONOMICS lesson 5.3
 * "The Phillips Arithmetic" (LockIn Library, chapter 5 "Aggregate Demand
 * and Supply", RUN 59 relaunch, seat C).
 *
 * The lesson: lesson 5.2 left a 250-unit recessionary gap; gaps have two
 * prices — idle hands and surprised stickers — and ONE curve connects
 * them. The expectations-augmented Phillips curve π = πᵉ − β(u − u_N) is
 * assembled from the pinned register (β = 2, u_N = 5, πᵉ = 6) into
 * SRPC₀: π = 16 − 2u, tabulated at u = 2..7 → π = 12/10/8/6/4/2; the
 * NAIRU anchor (5, 6) where π = πᵉ; the expectations reprint πᵉ 6 → 10
 * building SRPC₁ = 20 − 2u (+4 at every u, slope kept); the supply shock
 * ν = +2 building 18 − 2u with the stagflation marker (6, 6); the
 * adaptive ladder at u = 6 descending π 6 → 4 → 2 → 0 (three years,
 * 2 points per year, cumulative gap 3 point-years, ratio 3/6 = 0.5 and
 * the two-year teaser 2/4 = 0.5); and the LRPC vertical at u = 5.
 *
 * Historical honesty (research-verified): Phillips 1958 (Economica
 * Vol. 25 (100), pp. 283-299) plotted WAGE inflation; Samuelson-Solow
 * 1960 (AER Vol. 50 (2), pp. 177-194) carried the curve to US prices;
 * Friedman 1968 (AER Vol. 58 (1), pp. 1-17) supplied the natural-rate
 * critique — no long-run menu.
 *
 * Pinned numbers re-solved from primitives in v-macro5C.ts. Palette =
 * the SPEC-CORE vivid table (no blue/indigo); helpers prefixed macro5C
 * so sibling seats cannot collide. Quiz key [4, 2, 0, 3, 1]. 15
 * exercises L1..L6 = 2/3/3/3/2/2, answers per the SPEC-CORE census.
 * 4 body figures + 3 solution figures (ladder steps, sacrifice teaser,
 * surprise arithmetic — carried on 2 questions per §10.1 discipline).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (SPEC-CORE pinned table — no blue/indigo)      */
/* ------------------------------------------------------------------ */
const macro5C = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff',
} as const
const macro5CFONT = 'system-ui, sans-serif'

/* ------------------------------------------------------------------ */
/* macro5C SVG helpers (plain text only inside <text> — no $, no TeX,  */
/* no caret; negatives use the Unicode minus U+2212; strokes >= 1.2)   */
/* ------------------------------------------------------------------ */
const r5C = (v: number): number => Math.round(v * 10) / 10

const macro5CSvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${r5C(w)} ${r5C(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${macro5CFONT}">${body}</svg>`

const macro5CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color: string = macro5C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${r5C(x)}" y="${r5C(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro5CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = macro5C.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r5C(x1)}" y1="${r5C(y1)}" x2="${r5C(x2)}" y2="${r5C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro5CDot = (
  x: number, y: number, color: string = macro5C.ink, r = 4.2, hollow = false,
): string =>
  `<circle cx="${r5C(x)}" cy="${r5C(y)}" r="${r}" fill="${hollow ? macro5C.white : color}" stroke="${color}" stroke-width="2"/>`

const macro5CRect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${r5C(x)}" y="${r5C(y)}" width="${r5C(w)}" height="${r5C(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

const macro5CArrow = (x1: number, y1: number, x2: number, y2: number, color: string = macro5C.conn, w = 2.2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hl = 8
  const hx = x2 - hl * Math.cos(ang)
  const hy = y2 - hl * Math.sin(ang)
  const px = 3.6 * Math.sin(ang)
  const py = -3.6 * Math.cos(ang)
  const head = `${r5C(x2)},${r5C(y2)} ${r5C(hx + px)},${r5C(hy + py)} ${r5C(hx - px)},${r5C(hy - py)}`
  return `<line x1="${r5C(x1)}" y1="${r5C(y1)}" x2="${r5C(hx)}" y2="${r5C(hy)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${head}" fill="${color}"/>`
}

const macro5CPill = (x: number, y: number, label: string, color: string = macro5C.teal, size = 10.5): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return `<rect x="${r5C(x)}" y="${r5C(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${macro5C.white}" stroke="${color}" stroke-width="1.6"/>` +
    `<text x="${r5C(x + w / 2)}" y="${r5C(y + h / 2 + size * 0.36)}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600">${label}</text>`
}

/* macro5C shared body-figure frame: 680 × 420, axes at x = 70, y = 380 */
/* u (unemployment) maps 0..8 → x 70..630; π maps 0..14 → y 380..44     */
const macro5CFrame = (title: string, yLabel: string, xLabel: string): string => {
  const p: string[] = []
  p.push(macro5CRect(8, 8, 664, 404, macro5C.white, macro5C.structure, 1.4, 10))
  p.push(macro5CTxt(340, 30, title, 13, macro5C.ink, 'middle', '700'))
  p.push(macro5CLine(70, 36, 70, 380, macro5C.ink, 2))
  p.push(macro5CLine(70, 380, 630, 380, macro5C.ink, 2))
  p.push(macro5CTxt(84, 52, yLabel, 11.5, macro5C.ink, 'start', '700'))
  p.push(macro5CTxt(78, 372, xLabel, 11.5, macro5C.ink, 'start', '700'))
  for (const u of [1, 2, 3, 4, 5, 6, 7]) {
    const x = macro5CXu(u)
    p.push(macro5CLine(x, 380, x, 386, macro5C.ink, 1.6))
    p.push(macro5CTxt(x, 398, String(u), 10.5, macro5C.tealInk, 'middle', '600'))
  }
  for (const pi of [2, 4, 6, 8, 10, 12]) {
    const y = macro5CYpi(pi)
    p.push(macro5CLine(64, y, 70, y, macro5C.ink, 1.6))
    p.push(macro5CTxt(58, y + 4, String(pi), 10.5, macro5C.tealInk, 'end', '600'))
  }
  return p.join('')
}
const macro5CXu = (u: number): number => 70 + 70 * u
const macro5CYpi = (pi: number): number => 380 - 24 * pi

/* ------------------------------------------------------------------ */
/* BODY FIGURES (shells — filled with real SVG in the final stage)     */
/* ------------------------------------------------------------------ */

/* F1 — SRPC₀ with the six pinned table points and the NAIRU anchor    */
const macro5CFig1 = (): string => {
  const p: string[] = []
  p.push(macro5CFrame('SRPC₀ — the short-run trade π = 16 − 2u, with the pinned table points', 'inflation π (percent)', 'unemployment u'))
  // dotted guides to the NAIRU anchor (5, 6)
  p.push(macro5CLine(macro5CXu(5), 380, macro5CXu(5), macro5CYpi(6), macro5C.tealInk, 1.3, '3 4'))
  p.push(macro5CLine(70, macro5CYpi(6), macro5CXu(5), macro5CYpi(6), macro5C.tealInk, 1.3, '3 4'))
  // the SRPC₀ line from u = 1.75 to u = 7.4
  p.push(macro5CLine(macro5CXu(1.75), macro5CYpi(12.5), macro5CXu(7.4), macro5CYpi(1.2), macro5C.accent, 2.8))
  p.push(macro5CTxt(96, 66, 'SRPC₀: π = 16 − 2u', 11.5, macro5C.accent, 'start', '700'))
  p.push(macro5CLine(250, 72, 280, 134, macro5C.accent, 1.2))
  // the six pinned table points (anchor ringed separately)
  const rows: Array<[number, number]> = [[2, 12], [3, 10], [4, 8], [5, 6], [6, 4], [7, 2]]
  for (const [u, pi] of rows) {
    if (u === 5) continue
    p.push(macro5CDot(macro5CXu(u), macro5CYpi(pi), macro5C.accent, 4.4))
    p.push(macro5CTxt(macro5CXu(u) + 12, macro5CYpi(pi) - 8, `(${u}, ${pi})`, 10.5, macro5C.ink, 'start', '600'))
  }
  // the NAIRU anchor, ringed and pill-labeled
  p.push(macro5CDot(macro5CXu(5), macro5CYpi(6), macro5C.warn, 5.4))
  p.push(`<circle cx="${r5C(macro5CXu(5))}" cy="${r5C(macro5CYpi(6))}" r="10" fill="none" stroke="${macro5C.warn}" stroke-width="1.4"/>`)
  p.push(macro5CPill(438, 208, 'NAIRU (5, 6) — π = πᵉ', macro5C.warn))
  p.push(macro5CTxt(622, 52, 'trade: −2 π per +1 u', 10.5, macro5C.tealInk, 'end', '700'))
  return macro5CSvg(680, 420, 'Short-run Phillips curve: inflation 16 minus 2u plotted against unemployment, six table points from unemployment 2 inflation 12 down to unemployment 7 inflation 2, with the N A I R U anchor ringed at unemployment 5 inflation 6 where printed inflation equals promised inflation', p.join(''))
}

/* F2 — the expectations shift: πᵉ 6 → 10 lifts SRPC₀ to SRPC₁         */
const macro5CFig2 = (): string => {
  const p: string[] = []
  p.push(macro5CFrame('the menu reprints — πᵉ 6 → 10 lifts SRPC₀ to SRPC₁', 'inflation π (percent)', 'unemployment u'))
  // legend — re-seated right so it clears the y-axis label (bbox 84..215 × 41..55)
  p.push(macro5CLine(222, 46, 252, 46, macro5C.ink, 2.2, '5 4'))
  p.push(macro5CTxt(258, 50, 'before the reprint', 10.5, macro5C.tealInk, 'start', '600'))
  p.push(macro5CLine(376, 46, 406, 46, macro5C.ink, 2.6))
  p.push(macro5CTxt(412, 50, 'after the reprint', 10.5, macro5C.tealInk, 'start', '600'))
  // old menu dashed, new menu solid
  p.push(macro5CLine(macro5CXu(2), macro5CYpi(12), macro5CXu(7.25), macro5CYpi(1.5), macro5C.accent, 2.2, '6 5'))
  p.push(macro5CLine(macro5CXu(3.75), macro5CYpi(12.5), macro5CXu(7.5), macro5CYpi(5), macro5C.teal, 2.8))
  p.push(macro5CTxt(98, 78, 'SRPC₀: πᵉ = 6 (old menu)', 11.5, macro5C.accent, 'start', '700'))
  p.push(macro5CLine(268, 84, 285, 126, macro5C.accent, 1.2))
  p.push(macro5CTxt(430, 70, 'SRPC₁: πᵉ = 10', 11.5, macro5C.teal, 'start', '700'))
  p.push(macro5CLine(505, 78, 522, 196, macro5C.teal, 1.2))
  // the anchor climbs (5, 6) → (5, 10)
  p.push(macro5CDot(macro5CXu(5), macro5CYpi(6), macro5C.accent, 4.6, true))
  p.push(macro5CDot(macro5CXu(5), macro5CYpi(10), macro5C.teal, 5))
  p.push(macro5CArrow(macro5CXu(5), macro5CYpi(6) - 8, macro5CXu(5), macro5CYpi(10) + 8, macro5C.conn, 2.4))
  p.push(macro5CTxt(430, 190, '+4 at every u', 10.5, macro5C.conn, 'start', '700'))
  p.push(macro5CPill(110, 296, 'same tilt −2 — only the level moved', macro5C.mid))
  p.push(macro5CTxt(350, 409, 'receipt: Δπᵉ = +4 → intercept 16 → 20; slope −2 kept', 10.5, macro5C.conn, 'middle', '600'))
  return macro5CSvg(680, 420, 'Expectations reprint: dashed old menu from inflation 12 at unemployment 2 and solid new menu lifted 4 points higher everywhere, with the anchor point climbing from inflation 6 to inflation 10 at unemployment 5 while the downward tilt stays the same', p.join(''))
}

/* F3 — the shock curve ν = +2 and the stagflation marker (6, 6)       */
const macro5CFig3 = (): string => {
  const p: string[] = []
  p.push(macro5CFrame('the shock menu — ν = +2 builds π = 18 − 2u; the marker (6, 6)', 'inflation π (percent)', 'unemployment u'))
  // baseline dashed + shocked solid
  p.push(macro5CLine(macro5CXu(2), macro5CYpi(12), macro5CXu(7.25), macro5CYpi(1.5), macro5C.mid, 2.2, '6 5'))
  p.push(macro5CLine(macro5CXu(2.75), macro5CYpi(12.5), macro5CXu(7.5), macro5CYpi(3), macro5C.warn, 2.8))
  p.push(macro5CTxt(98, 66, 'SRPC₀: 16 − 2u (baseline)', 11.5, macro5C.mid, 'start', '700'))
  p.push(macro5CLine(280, 70, 280, 112, macro5C.mid, 1.2))
  p.push(macro5CTxt(280, 60, 'shocked: πᵉ 6 + ν 2 = 18 − 2u', 11.5, macro5C.warn, 'start', '700'))
  p.push(macro5CLine(330, 66, 312, 108, macro5C.warn, 1.2))
  // the NAIRU surprise: (5, 6) hollow → (5, 8) filled on the shocked curve
  p.push(macro5CDot(macro5CXu(5), macro5CYpi(6), macro5C.mid, 4.6, true))
  p.push(macro5CDot(macro5CXu(5), macro5CYpi(8), macro5C.warn, 5))
  p.push(macro5CArrow(macro5CXu(5), macro5CYpi(6) - 8, macro5CXu(5), macro5CYpi(8) + 8, macro5C.conn, 2.4))
  p.push(macro5CTxt(428, 170, 'ν = +2 prints at the NAIRU', 10.5, macro5C.conn, 'start', '700'))
  // the stagflation marker (6, 6), ringed, with guides
  p.push(macro5CLine(70, macro5CYpi(6), macro5CXu(6), macro5CYpi(6), macro5C.tealInk, 1.3, '3 4'))
  p.push(macro5CLine(macro5CXu(6), 380, macro5CXu(6), macro5CYpi(6), macro5C.tealInk, 1.3, '3 4'))
  p.push(macro5CDot(macro5CXu(6), macro5CYpi(6), macro5C.warn, 5.4))
  p.push(`<circle cx="${r5C(macro5CXu(6))}" cy="${r5C(macro5CYpi(6))}" r="10" fill="none" stroke="${macro5C.warn}" stroke-width="1.4"/>`)
  p.push(macro5CTxt(502, 230, 'stagflation marker (6, 6)', 11, macro5C.warn, 'start', '700'))
  p.push(macro5CTxt(350, 409, 'at u = 6: baseline prints 4, shocked prints 6 — +2 nobody ordered', 10.5, macro5C.conn, 'middle', '600'))
  return macro5CSvg(680, 420, 'Shock menu: dashed baseline curve and solid shocked curve lifted by the supply shock, a hollow dot at unemployment 5 inflation 6 climbing to a filled dot at inflation 8, and the ringed stagflation marker at unemployment 6 inflation 6 where both dials read badly together', p.join(''))
}

/* F4 — the adaptive ladder against the LRPC vertical at u = 5         */
const macro5CFig4 = (): string => {
  const p: string[] = []
  p.push(macro5CFrame('the adaptive ladder descends the reprint family; rest only on the vertical', 'inflation π (percent)', 'unemployment u'))
  // the LRPC vertical at u = 5
  p.push(macro5CLine(macro5CXu(5), 60, macro5CXu(5), 380, macro5C.ink, 3.2))
  p.push(macro5CTxt(430, 66, 'LRPC: vertical at u = 5', 11.5, macro5C.ink, 'start', '700'))
  // the three reprinted menus: πᵉ = 6 / 4 / 2
  p.push(macro5CLine(macro5CXu(2), macro5CYpi(12), macro5CXu(7.25), macro5CYpi(1.5), macro5C.teal, 2.6))
  p.push(macro5CLine(macro5CXu(2), macro5CYpi(10), macro5CXu(6.5), macro5CYpi(1), macro5C.mid, 2.2))
  p.push(macro5CLine(macro5CXu(3), macro5CYpi(6), macro5CXu(6), 380, macro5C.tealInk, 2.2))
  p.push(macro5CTxt(205, 92, 'πᵉ = 6: 16 − 2u', 10.5, macro5C.teal, 'end', '700'))
  p.push(macro5CTxt(205, 140, 'πᵉ = 4: 14 − 2u', 10.5, macro5C.mid, 'end', '700'))
  p.push(macro5CTxt(275, 240, 'πᵉ = 2: 12 − 2u', 10.5, macro5C.tealInk, 'end', '700'))
  // the ladder dots at u = 6 and the per-year shave arrows
  p.push(macro5CLine(macro5CXu(6), 276, macro5CXu(6), 380, macro5C.tealInk, 1.3, '3 4'))
  p.push(macro5CDot(macro5CXu(6), macro5CYpi(4), macro5C.accent, 4.6))
  p.push(macro5CDot(macro5CXu(6), macro5CYpi(2), macro5C.accent, 4.6))
  p.push(macro5CDot(macro5CXu(6), 380, macro5C.accent, 4.6))
  p.push(macro5CArrow(macro5CXu(6), macro5CYpi(4) + 8, macro5CXu(6), macro5CYpi(2) - 8, macro5C.conn, 2.2))
  p.push(macro5CArrow(macro5CXu(6), macro5CYpi(2) + 8, macro5CXu(6), 372, macro5C.conn, 2.2))
  p.push(macro5CTxt(500, 272, 'u = 6 held', 10.5, macro5C.tealInk, 'start', '700'))
  p.push(macro5CTxt(482, 312, '−2', 11, macro5C.conn, 'end', '700'))
  p.push(macro5CTxt(482, 360, '−2', 11, macro5C.conn, 'end', '700'))
  // the resting points on the vertical: each curve crosses it at π = πᵉ
  p.push(macro5CDot(macro5CXu(5), macro5CYpi(6), macro5C.ink, 4.6, true))
  p.push(macro5CDot(macro5CXu(5), macro5CYpi(4), macro5C.ink, 4.6, true))
  p.push(macro5CDot(macro5CXu(5), macro5CYpi(2), macro5C.ink, 4.6, true))
  p.push(macro5CTxt(350, 409, 'ladder: 6 → 4 → 2 → 0 · cumulative gap 3 point-years · ratio 3 ÷ 6 = 0.5', 10.5, macro5C.conn, 'middle', '600'))
  return macro5CSvg(680, 420, 'Ladder against the vertical: three parallel short-run curves for expectations 6, 4 and 2, filled dots descending at unemployment 6 from inflation 4 to 2 to 0 with minus 2 arrows, and a thick vertical long-run line at unemployment 5 with hollow resting points where each curve crosses it', p.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (shells — filled with real SVG in the final stage) */
/* ------------------------------------------------------------------ */

/* SF1 — the adaptive ladder steps: 6 → 4 → 2 → 0, 2 per year          */
const macro5CSF1 = (): string => {
  const p: string[] = []
  p.push(macro5CRect(6, 6, 348, 300, macro5C.white, macro5C.structure, 1.4, 8))
  p.push(macro5CTxt(180, 26, 'the adaptive ladder at u = 6', 12.5, macro5C.ink, 'middle', '700'))
  // axes: year t → x 36 + 90t;  π → y 250 − 26π
  p.push(macro5CLine(36, 250, 330, 250, macro5C.ink, 2))
  p.push(macro5CLine(36, 250, 36, 50, macro5C.ink, 2))
  p.push(macro5CTxt(326, 264, 'years →', 10.5, macro5C.ink, 'end', '700'))
  p.push(macro5CTxt(44, 60, 'π', 11, macro5C.ink, 'start', '700'))
  // plateaus: start 6, then 4, 2, 0
  p.push(macro5CLine(36, 94, 126, 94, macro5C.teal, 2.6))
  p.push(macro5CLine(126, 146, 216, 146, macro5C.teal, 2.6))
  p.push(macro5CLine(216, 198, 306, 198, macro5C.teal, 2.6))
  p.push(macro5CLine(306, 250, 322, 250, macro5C.teal, 2.6))
  // the per-year shave arrows
  p.push(macro5CArrow(126, 96, 126, 142, macro5C.conn, 2.2))
  p.push(macro5CArrow(216, 148, 216, 194, macro5C.conn, 2.2))
  p.push(macro5CArrow(306, 200, 306, 246, macro5C.conn, 2.2))
  p.push(macro5CTxt(134, 122, '−2', 11, macro5C.conn, 'start', '700'))
  p.push(macro5CTxt(224, 174, '−2', 11, macro5C.conn, 'start', '700'))
  p.push(macro5CTxt(312, 226, '−2', 11, macro5C.conn, 'start', '700'))
  // dots and level labels
  p.push(macro5CDot(36, 94, macro5C.ink, 4.2, true))
  p.push(macro5CTxt(28, 98, '6', 11, macro5C.ink, 'end', '700'))
  p.push(macro5CDot(126, 146, macro5C.accent, 4.2))
  p.push(macro5CTxt(134, 150, '4', 11, macro5C.ink, 'start', '700'))
  p.push(macro5CDot(216, 198, macro5C.accent, 4.2))
  p.push(macro5CTxt(224, 202, '2', 11, macro5C.ink, 'start', '700'))
  p.push(macro5CDot(306, 250, macro5C.accent, 4.2))
  // year labels
  p.push(macro5CTxt(36, 276, 'start', 10.5, macro5C.tealInk, 'middle', '600'))
  p.push(macro5CTxt(126, 276, 'year 1', 10.5, macro5C.tealInk, 'middle', '600'))
  p.push(macro5CTxt(216, 276, 'year 2', 10.5, macro5C.tealInk, 'middle', '600'))
  p.push(macro5CTxt(306, 276, 'year 3', 10.5, macro5C.tealInk, 'middle', '600'))
  p.push(macro5CTxt(180, 292, 'each year shaves exactly 2 — the tilt β on repeat', 10.5, macro5C.ink, 'middle', '600'))
  return macro5CSvg(360, 306, 'Staircase diagram: inflation starts at 6, then prints 4, 2 and 0 at the ends of years one, two and three, each step down exactly 2 points while unemployment is held at 6', p.join(''))
}

/* SF2 — the sacrifice teaser inside the ladder: 2 ÷ 4 = 0.5           */
const macro5CSF2 = (): string => {
  const p: string[] = []
  p.push(macro5CRect(6, 6, 348, 236, macro5C.white, macro5C.structure, 1.4, 8))
  p.push(macro5CTxt(180, 26, 'the sacrifice teaser inside the ladder', 12.5, macro5C.ink, 'middle', '700'))
  // bar 1: cumulative gap 2 point-years (scale 35 px per unit)
  p.push(macro5CTxt(18, 50, 'cumulative gap — 2 years at u = 6', 10.5, macro5C.ink, 'start', '600'))
  p.push(macro5CRect(150, 40, 70, 20, macro5C.teal, '', 0, 4))
  p.push(macro5CTxt(185, 54, '2', 11, macro5C.white, 'middle', '700'))
  p.push(macro5CTxt(228, 54, 'point-years', 10.5, macro5C.ink, 'start', '600'))
  // bar 2: disinflation 4 points (6 → 2)
  p.push(macro5CTxt(18, 84, 'disinflation 6 → 2 after year 2', 10.5, macro5C.ink, 'start', '600'))
  p.push(macro5CRect(150, 74, 140, 20, macro5C.accent, '', 0, 4))
  p.push(macro5CTxt(220, 88, '4', 11, macro5C.white, 'middle', '700'))
  p.push(macro5CTxt(298, 88, 'points', 10.5, macro5C.ink, 'start', '600'))
  // the ratio
  p.push(macro5CLine(20, 106, 340, 106, macro5C.sep, 1.4, '4 4'))
  p.push(macro5CTxt(180, 132, 'ratio = 2 ÷ 4 = 0.5 point-years per point', 12.5, macro5C.ink, 'middle', '700'))
  p.push(macro5CTxt(180, 156, 'full ladder: 3 ÷ 6 = 0.5 — the same price throughout', 10.5, macro5C.tealInk, 'middle', '600'))
  p.push(macro5CTxt(180, 186, 'every year trades at β = 2 — the purchase price never moves', 10.5, macro5C.ink, 'middle', '600'))
  p.push(macro5CTxt(180, 210, 'lesson 5.4 names this ratio the sacrifice ratio, SR = 1/β', 10.5, macro5C.tealInk, 'middle', '600'))
  return macro5CSvg(360, 242, 'Two bars: a cumulative unemployment gap of 2 point-years and a disinflation of 4 points, giving ratio 2 divided by 4 equals 0.5, the same as the full ladder ratio 3 divided by 6', p.join(''))
}

/* SF3 — the surprise anatomy at u = 3: πᵉ 6 + surprise 4 = π 10       */
const macro5CSF3 = (): string => {
  const p: string[] = []
  p.push(macro5CRect(6, 6, 348, 300, macro5C.white, macro5C.structure, 1.4, 8))
  p.push(macro5CTxt(180, 26, 'the surprise anatomy at u = 3', 12.5, macro5C.ink, 'middle', '700'))
  // axes (scale 18 px per point of π)
  p.push(macro5CLine(50, 250, 320, 250, macro5C.ink, 2))
  p.push(macro5CLine(50, 250, 50, 60, macro5C.ink, 2))
  p.push(macro5CTxt(44, 74, '10', 10.5, macro5C.tealInk, 'end', '600'))
  p.push(macro5CTxt(44, 146, '6', 10.5, macro5C.tealInk, 'end', '600'))
  p.push(macro5CTxt(44, 254, '0', 10.5, macro5C.tealInk, 'end', '600'))
  // guides at π = 10 and πᵉ = 6
  p.push(macro5CLine(50, 70, 150, 70, macro5C.tealInk, 1.3, '3 4'))
  p.push(macro5CLine(50, 142, 150, 142, macro5C.tealInk, 1.3, '3 4'))
  // stacked bar: expected 6 below, surprise +4 on top
  p.push(macro5CRect(150, 142, 60, 108, macro5C.teal, '', 0, 3))
  p.push(macro5CRect(150, 70, 60, 72, macro5C.conn, '', 0, 3))
  p.push(macro5CTxt(180, 110, '+4', 11, macro5C.white, 'middle', '700'))
  p.push(macro5CTxt(180, 200, 'πᵉ = 6', 11, macro5C.white, 'middle', '700'))
  p.push(macro5CTxt(180, 58, 'π(3) = 10 prints', 12, macro5C.ink, 'middle', '700'))
  // side annotations
  p.push(macro5CTxt(218, 104, 'surprise = 2 × 2 = +4', 10.5, macro5C.conn, 'start', '700'))
  p.push(macro5CTxt(218, 120, 'β prices the hot seat', 10.5, macro5C.conn, 'start', '600'))
  p.push(macro5CTxt(218, 200, 'πᵉ = 6 — the promise', 10.5, macro5C.teal, 'start', '700'))
  p.push(macro5CTxt(218, 216, 'the surprise rides on top', 10.5, macro5C.teal, 'start', '600'))
  p.push(macro5CTxt(185, 268, 'u = 3 — two points below u_N', 10.5, macro5C.tealInk, 'middle', '600'))
  p.push(macro5CTxt(185, 292, 'printed 10 = promise 6 + surprise 4', 10.5, macro5C.ink, 'middle', '600'))
  return macro5CSvg(360, 306, 'Stacked bar at unemployment 3: a bottom teal segment for expected inflation 6 and a top amber segment for the surprise of 4, together printing inflation 10', p.join(''))
}

/* ------------------------------------------------------------------ */
/* THE LESSON                                                          */
/* ------------------------------------------------------------------ */
export const lessonMacro5C: Lesson = {
  id: 'macro-phillips-arithmetic',
  number: '5.3',
  title: 'The Phillips Arithmetic',
  concepts: ['the Phillips curve', 'the expectations-augmented register', 'the NAIRU', 'the supply shock', 'the adaptive ladder', 'the long-run vertical'],
  objectives: [
    'Assemble the expectations-augmented Phillips curve $\\pi = \\pi^e - \\beta\\,(u - u_N)$ from the pinned register ($\\beta = 2$, $u_N = 5$, $\\pi^e = 6$) into SRPC₀: $\\pi = 16 - 2u$, and evaluate it on every row $u = 2..7$',
    'Read the trade honestly: slope −2 means each point of unemployment trades away two points of inflation; the surprise column $\\pi - \\pi^e$ flips sign at the NAIRU $u = 5$, where $\\pi = \\pi^e = 6$ exactly',
    'Shift the menu two ways: expectations $\\pi^e$ 6 → 10 lift SRPC₀ to SRPC₁ $= 20 - 2u$ (+4 at every u, slope kept), and the supply shock $\\nu = +2$ builds $\\pi = 18 - 2u$ with the stagflation marker (6, 6)',
    'Run the adaptive ladder at u = 6: π descends 6 → 4 → 2 → 0 in three years at 2 points per year, and price it — cumulative gap 3 point-years, ratio 3/6 = 0.5 (teaser 2/4 = 0.5)',
    'Prove the long-run Phillips curve is vertical at $u = u_N = 5$, and label the history exactly: Phillips 1958 wages (Economica), Samuelson-Solow 1960 US prices (AER), Friedman 1968 natural-rate critique (AER)',
  ],
  prerequisites: ['macro-as-register'],
  sources: ['phillips-1958-economica', 'friedman-1968-aea', 'ncert-macro-income-determination'],
  blocks: [
    { kind: 'para', text: 'Lesson 5.2 ended with a gap. The economy could bake 3050 units of output. It baked 2800. So 250 units went unbaked — idle machines, quiet assembly lines, workers without work. Gaps like that have a price. Two prices, actually. One price shows up in jobs. The other shows up in stickers. This lesson draws the line that connects the two prices. It is one of the most famous lines in all of economics. It is called the Phillips curve, named for the man who first plotted it. And the lesson carries a twist worth learning early: the line itself drifts. Catch the drift, and you understand half of modern inflation policy. Miss it, and the 1970s look like a mystery. Keep the gap in mind. Everything below is its second act.' },
    { kind: 'para', text: 'Picture a playground seesaw. On one seat sit the prices. On the other seat sits joblessness. Push prices up — joblessness goes down. Let prices sag — joblessness rides up. For a while the game feels simple: pick the seat you prefer. Economists of the 1960s thought it WAS that simple. They called the picture a menu. Choose your unemployment, pay the listed inflation, enjoy. Then the seats began to drift. What people EXPECT prices to do — the little word πᵉ you will meet properly below — turned out to move the whole seesaw, not one seat. A menu that reprints itself while you order from it. That is the real story, and it is a better story. Keep the seesaw in your head all lesson. It earns its keep five times.' },
    { kind: 'para', text: 'The world stays world W — the small economy from lessons 5.1 and 5.2, with demand $Y = 1800 + 1000/P$, full employment $Y_{FE} = 3050$, and that 250-unit gap. One new register arrives today. It trades the unemployment rate $u$ against the inflation rate $\\pi$. The trade is written $\\pi = \\pi^e - \\beta\\,(u - u_N)$. Three numbers are pinned, and every symbol below gets its turn: $\\beta = 2$ (the tilt), $u_N = 5$ (the natural rate), $\\pi^e = 6$ (expected inflation, to start). From these three, every curve, every shift and every ladder rung in this lesson follows by plain subtraction. Nothing else is assumed. That is the promise packed into the phrase Phillips arithmetic — the title is a promise, not a decoration.' },
    { kind: 'heading', text: 'The Original Seesaw' },
    { kind: 'para', text: 'Open the history honestly, because the details carry marks. In 1958 the economist A. W. Phillips published a paper in the journal Economica. Its full title is worth quoting whole: "The Relation Between Unemployment and the Rate of Change of Money Wage Rates in the United Kingdom, 1861–1957". Read it slowly. Phillips plotted WAGE inflation — the growth rate of money wages — against unemployment. Not price inflation. Nearly a century of UK data went into the picture. The pattern was striking: when unemployment ran low, money wages grew fast; when unemployment ran high, wages barely moved at all. The scatter traced a smooth, bendable curve. The seesaw was not a theory. It was data. Two years later the curve crossed the Atlantic with a changed cargo — and that second voyage matters for every exam answer you will ever write.' },
    { kind: 'callout', tone: 'historical', title: 'Three papers, honestly labeled', text: 'Paper one: A. W. Phillips, "The Relation Between Unemployment and the Rate of Change of Money Wage Rates in the United Kingdom, 1861–1957", Economica Vol. 25 (100), pp. 283-299 (1958). The original. Its axis was money-WAGE inflation against UK unemployment — not prices. Paper two: P. A. Samuelson and R. M. Solow, "Analytical Aspects of Anti-Inflation Policy", American Economic Review Vol. 50 (2), pp. 177-194 (1960). They carried the curve to the United States and to PRICE inflation — that relay is why textbooks (this one included) draw the curve with π for prices. Paper three: Milton Friedman, "The Role of Monetary Policy", American Economic Review Vol. 58 (1), pp. 1-17 (1968). The critique. Expectations adjust, Friedman argued, so the seesaw holds only in the short run — the long run offers no menu at all. Label each claim with its paper. The numbers computed in this lesson are the linear textbook world built on top of these three papers — never quotes from the data.' },
    { kind: 'para', text: 'Now give the seesaw its working name. A **Phillips curve** is a schedule pairing the unemployment rate with the inflation rate the economy prints at that unemployment — a menu of short-run trades. The modern, expectations-augmented version carries three riders, and each deserves a plain gloss now. First, $\\pi^e$ — **expected inflation**, the rate wage contracts and price plans already assume. Second, $u_N$ — the **natural rate of unemployment**, the joblessness rate the economy settles at when promises are kept (in world W: 5). Third, $\\beta$ — the **seesaw tilt**, how many points of inflation each point of unemployment trades away (in world W: 2). With the riders named, the equation reads like a sentence: inflation equals what everyone expected, minus a penalty for joblessness above the fair seat.' },
    { kind: 'callout', tone: 'definition', title: 'The Phillips curve, formally', text: 'An economy is said to be on its **expectations-augmented Phillips curve** when the inflation rate $\\pi$ satisfies $\\pi = \\pi^e - \\beta\\,(u - u_N)$, where $\\pi^e$ is the expected inflation rate built into existing wage contracts, $u$ is the unemployment rate, $u_N$ is the natural rate of unemployment, and $\\beta > 0$ is the short-run tilt — each point of unemployment above the natural rate shaves $\\beta$ points off inflation. World W pins $\\beta = 2$, $u_N = 5$, $\\pi^e = 6$, so the short-run curve reads SRPC₀: $\\pi = 16 - 2u$. In five-year-old words: inflation is the promise, minus a penalty. The promise is what everyone already expects — six. The penalty is two points of inflation for every one point of joblessness above the fair seat at five. Sit at five, and the promise is kept exactly.' },
    { kind: 'para', text: 'Where does the line $16 - 2u$ come from? Not from memory — from the three pinned numbers. The assembly is four short moves. Doing it once means every later line in the lesson — the shifted menu, the shocked menu, the ladder rungs — is the same four moves wearing new numbers. Watch the intercept appear: it is expectations PLUS a bonus the natural rate pays. Watch the slope appear: it is simply $-\\beta$. Nothing hides.' },
    {
      kind: 'derivation',
      title: 'Assembling SRPC₀ from the pinned register',
      statement: 'Given $\\pi = \\pi^e - \\beta\\,(u - u_N)$ with $\\beta = 2$, $u_N = 5$, $\\pi^e = 6$, derive the line SRPC₀ and its six-row table.',
      steps: [
        { label: 'Substitute the tilt β', formula: '\\pi = 6 - 2\\,(u - 5)', explanation: 'β = 2 is the seesaw tilt: two points of inflation per point of unemployment. In (u, π) space the slope of the curve is −β = −2 — more joblessness, less inflation.' },
        { label: 'Expand the bracket', formula: '\\pi = 6 - 2u + 10 = 16 - 2u', explanation: 'Two times the natural rate 5 is the bonus 10. The intercept 16 is expectations 6 plus bonus 10 — in general the intercept is πᵉ + β·u_N. Expectations set the floor of the whole menu.' },
        { label: 'Read the anchor', formula: '\\pi(5) = 16 - 10 = 6 = \\pi^e', explanation: 'At u = u_N the bracket vanishes and actual inflation equals expected inflation. Promises kept. This one point — (5, 6) — is the anchor every later section swings from.' },
        { label: 'Tabulate the line', formula: '\\pi(2) = 12,\\ \\pi(3) = 10,\\ \\pi(4) = 8,\\ \\pi(5) = 6,\\ \\pi(6) = 4,\\ \\pi(7) = 2', explanation: 'Six rows, each one the same subtraction 16 − 2u. The table IS the curve: each extra point of unemployment costs two points of inflation, all the way down.' },
      ],
      result: 'SRPC₀ is the line π = 16 − 2u — intercept 16 (expectations 6 plus the bonus 10), slope −2, anchor (5, 6) where π = πᵉ exactly.',
    },
    { kind: 'formula', name: 'The expectations-augmented Phillips curve', latex: '\\pi = \\pi^{e} - \\beta\\,(u - u_{N}) \\quad\\Longrightarrow\\quad \\text{SRPC}_0:\\ \\pi = 16 - 2u', note: 'The master trade of the lesson: expected inflation, minus two points for every point of unemployment above the natural rate 5. At u = 5 the bracket is zero and π = πᵉ — the promise kept.' },
    { kind: 'figure', caption: 'Figure 1 · SRPC₀ — the short-run trade π = 16 − 2u drawn from the pinned table: six points from (2, 12) down to (7, 2), the NAIRU anchor (5, 6) where π = πᵉ, and the constant tilt −2.', svg: macro5CFig1() },
    { kind: 'para', text: 'Figure 1 shows the whole short-run story in one frame. Walk the line left to right. At the left end, unemployment 2 buys inflation 12 — a hot economy racing. At the right end, unemployment 7 buys inflation 2 — a cold economy nearly freezing. The anchor sits in the middle: at u = 5 the curve passes exactly through (5, 6), where printed inflation equals promised inflation. Notice the tilt never changes along the line. Every one-step move right shaves 2 points off inflation. That constancy is what linear means, and β = 2 is its price tag. One habit to build now: before evaluating any point, ask which side of u = 5 it sits on. Left of five, inflation beats the promise. Right of five, it disappoints. That habit is the surprise column, up next.' },
    { kind: 'heading', text: 'Reading SRPC₀ — the Trade, Row by Row' },
    { kind: 'para', text: 'A line you can chant is a line you own. The table below turns SRPC₀ into six rows, and it adds one column that the whole lesson pivots on: the SURPRISE. The surprise is simply what printed minus what was promised — $\\pi - \\pi^e$, with the promise $\\pi^e = 6$. Watch it flip sign exactly once, at the anchor. That flip is the fingerprint of the natural rate, and everything in sections 3 to 5 grows from it.' },
    { kind: 'table', caption: 'SRPC₀ table: π = 16 − 2u, every row one subtraction (surprise column = π − πᵉ with πᵉ = 6)', head: ['Unemployment u', 'Inflation π = 16 − 2u', 'The check', 'Surprise π − πᵉ'], rows: [
      ['2', '12', '16 − 2×2 = 16 − 4 = 12 ✓', '+6'],
      ['3', '10', '16 − 2×3 = 16 − 6 = 10 ✓', '+4'],
      ['4', '8', '16 − 2×4 = 16 − 8 = 8 ✓', '+2'],
      ['5', '6', '16 − 2×5 = 16 − 10 = 6 ✓ — the NAIRU row: π = πᵉ', '0'],
      ['6', '4', '16 − 2×6 = 16 − 12 = 4 ✓', '−2'],
      ['7', '2', '16 − 2×7 = 16 − 14 = 2 ✓', '−4'],
    ] },
    { kind: 'para', text: 'Read the table with your hands. Each row trades one point of unemployment for two points of inflation. Six points of joblessness buys inflation 4. Five buys 6. Four buys 8. The trade never renegotiates — not in the short run, while expectations stand still. Now run your finger down the surprise column. Above five, inflation beats expectations: plus 6, plus 4, plus 2. Below five, inflation disappoints: minus 2, minus 4. AT five, the promise is kept to the decimal — surprise zero. One row where nothing surprises anyone. That row has the longest name in the chapter, and it deserves it.' },
    { kind: 'callout', tone: 'definition', title: 'The NAIRU, formally', text: 'An unemployment rate is said to be a **NAIRU** — the Non-Accelerating-Inflation Rate of Unemployment — when inflation at that rate equals expected inflation, so inflation neither speeds up nor slows down while the economy sits there. World W pins $u_N = 5$: at u = 5, SRPC₀ gives $\\pi = 6 = \\pi^e$, the surprise is zero, and expectations are validated. In five-year-old words: five is the fair seat on the seesaw. Sit there and prices do exactly what everyone expected — no better, no worse. Sit anywhere else and somebody gets surprised: the seat above five surprises workers pleasantly, the seats below it surprise them painfully. The fair seat is the only one where nothing new needs printing.' },
    { kind: 'para', text: 'The long name deserves a slow read, word by word. Non-accelerating. At u = 5, inflation holds steady not by luck but by bookkeeping. Firms expected wage costs to grow at 6 percent. They grow at 6 percent. Nothing tempts anyone to reprice faster, and nothing forces anyone to reprice slower. Move off 5, though, and the surprises start to COMPOUND — next period\u2019s expectations re-anchor on what just happened, and the whole menu reprints. That compounding is section 5\u2019s staircase. For now, plant the flag: u_N = 5 is the anchor row, the one place the surprise column reads zero. Every exam question about "accelerating" inflation is secretly a question about leaving this row.' },
    { kind: 'terms', items: [
      { term: 'Phillips curve', def: 'The schedule pairing unemployment u with the inflation π the economy prints at that unemployment — the short-run trade drawn from UK wage data in 1958 and carried to prices in 1960.' },
      { term: 'expected inflation (πᵉ)', def: 'The inflation rate already written into wage contracts and price plans — the promise the short-run curve starts from. World W starts it at 6.' },
      { term: 'natural rate of unemployment (u_N)', def: 'The joblessness rate at which promises are kept — where π = πᵉ. World W pins u_N = 5; it is the NAIRU of this world.' },
      { term: 'NAIRU', def: 'Non-Accelerating-Inflation Rate of Unemployment: the rate where inflation holds steady because surprises are zero. The formal name for the fair seat at u = 5.' },
      { term: 'the tilt (β)', def: 'How many points of inflation each point of unemployment trades away: β = 2 in world W, so the curve\u2019s slope is −2. The seesaw\u2019s price tag.' },
      { term: 'the surprise (π − πᵉ)', def: 'What printed minus what was promised. Positive left of the NAIRU (economy hot), negative right of it (economy cold), zero exactly at u_N.' },
      { term: 'supply shock (ν)', def: 'An outside cost jolt — energy, food, imported inputs — that lifts inflation at EVERY unemployment rate. World W prices the shock at ν = +2.' },
      { term: 'stagflation', def: 'Stagnation plus inflation: joblessness above the natural rate AND elevated inflation together. The shocked curve\u2019s marker (6, 6) is the textbook fingerprint.' },
      { term: 'adaptive expectations', def: 'The simplest honest model of learning: expect next year what you saw last year, πᵉ = last year\u2019s π. It turns any policy stance into a staircase.' },
      { term: 'long-run Phillips curve (LRPC)', def: 'The vertical line at u = u_N: after expectations fully adjust, ANY inflation rate is consistent with the same unemployment. No long-run menu exists.' },
    ] },
    { kind: 'formula', name: 'The surprise read', latex: '\\pi - \\pi^{e} = -\\beta\\,(u - u_{N})', note: 'Above the natural rate, inflation disappoints (negative surprise); below it, inflation beats expectations (positive surprise). At u_N the surprise is zero — the promise kept, always.' },
    { kind: 'heading', text: 'The Menu Moves: Expectations' },
    { kind: 'para', text: 'Think of SRPC₀ as a café menu. The waiter promises: choose any unemployment on the card, receive the listed inflation. Governments in the 1960s read the menu and got greedy. Order a little extra joblessness off the plate — run u below 5 — and enjoy inflation a little above 6. It worked. For a while. Then the customers caught on. Workers noticed prices rising faster than the menu had promised. The next round of contracts asked for more. Then the round after that. And the whole card — not one row, the WHOLE card — was reprinted higher. A menu that reprints itself is a different kind of object entirely. This section does the reprinting, exactly, one number at a time.' },
    { kind: 'para', text: 'Here is the reprint, in arithmetic. Expectations rise from $\\pi^e = 6$ to $\\pi^e = 10$ — contracts renew after a year of higher prices, and the new deals assume the new normal. Substitute into the master equation: $\\pi = 10 - 2(u - 5) = 20 - 2u$. Call the new line SRPC₁. Its intercept climbed from 16 to 20 — a parallel shift UP of 4 at every u, because the change in expectations $\\Delta\\pi^e = +4$ rides the intercept one-for-one. The slope stays exactly −2. Nothing about the seesaw\u2019s tilt changed. The whole seesaw now sits on a taller box.' },
    { kind: 'callout', tone: 'insight', title: 'Why expectations move the WHOLE curve', text: 'A change in πᵉ is not one row of the table changing. It is every row changing by the SAME amount — because πᵉ enters the equation once, as a pure intercept term: intercept = πᵉ + β·u_N. When πᵉ rises by 4, the intercept rises by 4, and every point of the curve lifts 4; the slope −β never moves, because β is a different parameter entirely. That is why the Friedman-Phelps critique lands so hard. If expectations adapt to experience, then any attempt to hold u below u_N reprints the menu over and over, and the trade you were promised keeps getting worse. The only row that never reprints is u = u_N — where π = πᵉ whatever πᵉ happens to be. Expectations shift LEVELS; only the tilt β shifts SLOPES. That one sentence sorts most multiple-choice questions in this chapter.' },
    { kind: 'formula', name: 'The expectations shift', latex: '\\text{SRPC}_{1}:\\ \\pi = 20 - 2u \\qquad (\\pi^{e}:\\ 6 \\to 10,\\ \\text{lift} = +4\\ \\text{at every}\\ u)', note: 'Δπᵉ = +4 lifts the intercept 16 → 20. Slope −2 unchanged. At the NAIRU u = 5 the new curve reads π = 10 — inflation now expected at 10, promised and delivered.' },
    { kind: 'figure', caption: 'Figure 2 · The expectations reprint: πᵉ 6 → 10 lifts SRPC₀ (16 − 2u) to SRPC₁ (20 − 2u) — a parallel +4 at every u, slope −2 kept; at the NAIRU the anchor point climbs (5, 6) → (5, 10).', svg: macro5CFig2() },
    { kind: 'para', text: 'Figure 2 shows the reprint. The dashed line is the old menu, the solid line the new one, and the gap between them is the same 4 points at every u — measure it at any seat you like. Focus on the anchor column at u = 5. The hollow dot at (5, 6) was the whole story of section 2: promises kept, surprise zero. The filled dot at (5, 10) is the same promise kept on the NEW menu — expectations of 10, inflation of 10, surprise still zero. That is the deep point. Expectations never break the rule π = πᵉ at the natural rate. They just move BOTH numbers. The rule survives; the level travels.' },
    { kind: 'para', text: 'Friedman\u2019s 1968 paper — "The Role of Monetary Policy", American Economic Review Vol. 58 (1), pp. 1-17 — drew the conclusion that the menu picture had hidden. There is no permanent trade. Try to pin unemployment below the natural rate, and expectations chase you: the curve shifts up, again and again, until inflation runs away at the SAME unemployment you started with. The only lasting menu is the vertical line at u = u_N. Phelps\u2019s parallel work on the expectations-augmented curve gave the same verdict from a different route — exam boards usually name the pair together, Friedman and Phelps, as the natural-rate hypothesis. That vertical line is section 5\u2019s destination, and the ladder is how it gets built.' },
    { kind: 'heading', text: 'The Shock Menu: ν and the Stagflation Marker' },
    { kind: 'para', text: 'Menus can be reprinted for a second reason — one nobody ordered. Suppose costs jump for reasons that have nothing to do with unemployment: energy prices, food shortfalls, imported inputs. The equation gains a term: $\\pi = \\pi^e - \\beta\\,(u - u_N) + \\nu$. The symbol $\\nu$ (Greek nu) is the **supply shock** — name-and-gloss: an outside cost jolt that shifts inflation at EVERY unemployment rate, lifting the whole curve the way a delivery surcharge lifts every item on a café card. World W prices the shock at $\\nu = +2$. Substitute: $\\pi = 6 + 2 - 2(u - 5) = 18 - 2u$. The shocked menu reads 18 on the intercept, −2 on the tilt, exactly as before.' },
    { kind: 'para', text: 'Now read the shocked menu, and feel the trouble. At the NAIRU u = 5: π = 18 − 10 = 8. Expectations were 6. So at the SAME fair seat — joblessness unchanged, promises unchanged — inflation prints 8. Two points nobody ordered, delivered anyway. And the trouble goes further. Walk one seat right: at u = 6, π = 18 − 12 = 6. The point (6, 6) sits on the shocked curve — six percent joblessness AND six percent inflation, at once. Both dials read badly together. That double-bad combination has a famous name: **stagflation** — stagnation (weak jobs) plus inflation, in one package. Figure 3 draws the marker, and the marker is the fingerprint examiners hunt for.' },
    { kind: 'figure', caption: 'Figure 3 · The shock menu: ν = +2 lifts SRPC₀ (16 − 2u) to the shocked curve (18 − 2u); at the NAIRU inflation prints 8 against expectations of 6, and the stagflation marker (6, 6) — high joblessness AND high inflation together — sits where SRPC₀ could never put it.', svg: macro5CFig3() },
    { kind: 'para', text: 'Read the fingerprint in Figure 3. The dashed baseline would put u = 6 at inflation 4 — bad jobs, cheap money, the ordinary trade. The shocked solid curve puts u = 6 at inflation 6. Same seat, higher price, and the marker (6, 6) glows on the page. The 1970s earned this diagram its permanent place in every textbook: industrial economies met rising prices and rising joblessness together, and the simple 1960s menu could not explain the pair. Friedman\u2019s expectations critique had predicted the machinery — a menu that drifts — and the decade supplied the evidence that it drifts from more directions than one. The lesson takes one honest phrase from that history and no invented numbers: the 1970s broke the simple menu.' },
    { kind: 'callout', tone: 'warn', title: 'Two classic slips on the Phillips arithmetic', text: 'Slip one: treating SRPC₀ as a policy menu FOREVER. The curve is a short-run trade that assumes πᵉ standing still. Hold u below 5 for long and expectations re-anchor on experience — the menu reprints higher, and the "purchase" of low unemployment evaporates at the same joblessness it started with. Never quote a point on SRPC₀ as a permanent option; the honest label is short-run. Slip two: forgetting the shock term ν. When inflation rises while unemployment ALSO rises, do not reach for the demand story alone — a demand boom moves you ALONG SRPC₀, u falling as π rises, so it can never produce (6, 6). Only a shock term (or an expectations reprint) builds the double-bad marker. On exams, (6, 6) is the fingerprint of cost-push: read the seat before you name the fire. And a sub-slip worth dodging: ν shifts the LEVEL like expectations do, but for a different reason — costs, not promises. Both lift the intercept; the diagnosis differs.' },
    { kind: 'para', text: 'Now a classification drill you will meet again in the exercises. Both stories can print inflation 8. Demand-pull: the economy runs hot at u = 4 — ON SRPC₀, π = 16 − 8 = 8. The inflation is PULLED by spending: joblessness below the natural rate is the engine, the economy climbing its own curve. Cost-push: the economy sits at the NAIRU u = 5 ON the shocked curve, π = 18 − 10 = 8. Same inflation number, opposite diagnosis. The tell is WHERE the point sits: below u_N on the unshocked curve, or at u_N on a shifted curve. Read the seat first, then the shock term, and only then name the fire. Examiners set this pair side by side precisely because the printed 8 looks identical — the diagnosis lives in the seat, not in the number.' },
    { kind: 'heading', text: 'The Adaptive Ladder and the Long-Run Vertical' },
    { kind: 'para', text: 'How do expectations actually move? The simplest honest model is **adaptive expectations** — name-and-gloss: expect next year what you saw last year, $\\pi^e = $ last year\u2019s π. No clever forecasting. No perfect foresight. Just a running echo of the past, one year delayed. It is the model Friedman used to break the menu, and it has a lovely consequence: it turns every policy stance into a staircase. Each year\u2019s surprise becomes next year\u2019s starting promise. You can trace the whole future of the economy with nothing but subtraction.' },
    { kind: 'para', text: 'Run the experiment. Policy holds unemployment at u = 6 — one point above the natural rate — hoping to wring inflation out of the system. Year 1: expectations enter at πᵉ = 6, so SRPC₀ applies, and π = 16 − 12 = 4. Inflation fell short of the promise — a DISAPPOINTMENT of 2, the surprise −2. Year 2: adapt. πᵉ = 4 now, so the curve reprints to 14 − 2u (intercept 4 + bonus 10). At u = 6: π = 14 − 12 = 2. Year 3: adapt again. πᵉ = 2, curve 12 − 2u, π = 0. The ladder so far: 6 → 4 → 2 → 0. Each rung shaves exactly 2 points of inflation per year — the tilt β, working on repeat while the seat stays put.' },
    { kind: 'table', caption: 'The adaptive ladder at u = 6: π 6 → 4 → 2 → 0 — πᵉ = last year\u2019s π, each year shaves 2 points', head: ['Year', 'πᵉ entering', 'SRPC line (intercept πᵉ + 10)', 'π printed at u = 6', 'Surprise π − πᵉ'], rows: [
      ['start (u = 5)', '6', 'SRPC₀: 16 − 2u', '6', '0'],
      ['year 1 (u = 6)', '6', '16 − 2u', '4', '−2'],
      ['year 2 (u = 6)', '4', '14 − 2u', '2', '−2'],
      ['year 3 (u = 6)', '2', '12 − 2u', '0', '−2'],
    ] },
    { kind: 'para', text: 'Now price the ladder, because the price is the punchline. Unemployment sat 1 point above the natural rate for 3 years. The cumulative gap: 3 point-years. That unit — one point of unemployment held for one year — is the coin the next lesson counts, so weigh it now. The disinflation delivered: 6 points, from 6 down to 0. The ratio: 3 ÷ 6 = 0.5 point-years per point of inflation. And the ratio shows its constancy early: two years in, the gap is 2 point-years and the disinflation is 4 points (6 down to 2), so 2 ÷ 4 = 0.5 — the same price at the halfway mark. Hold that ratio in your pocket. It is the sacrifice ratio in disguise, and lesson 5.4 turns it into a full register with cold-turkey paths, gradual paths and a credibility dividend.' },
    {
      kind: 'derivation',
      title: 'Proof that the LRPC is vertical at u = u_N',
      statement: 'Given $\\pi = \\pi^e - \\beta\\,(u - u_N)$ and adaptive expectations $\\pi^e = $ last year\u2019s π, show that the long-run Phillips curve is the vertical line at $u = u_N = 5$.',
      steps: [
        { label: 'Ask where surprises vanish', formula: '\\pi - \\pi^{e} = -\\beta\\,(u - u_{N}) = 0 \\iff u = u_{N}', explanation: 'A long-run resting point must generate no surprise — otherwise adaptation moves expectations next year and the economy moves with them. The surprise vanishes only at u = u_N.' },
        { label: 'Read inflation there', formula: 'u = u_{N} \\ \\Rightarrow\\ \\pi = \\pi^{e} \\quad \\text{for ANY } \\pi^{e}', explanation: 'At the natural rate, actual inflation equals expected inflation — whatever the expected rate happens to be. 6, 10, 0: all consistent with u = 5, because the bracket contributes nothing.' },
        { label: 'Collect the resting points', formula: '\\{(u_{N},\\ \\pi)\\ \\text{for all } \\pi\\} \\ \\Rightarrow\\ \\text{LRPC vertical at } u = 5', explanation: 'Plot every resting point: same unemployment, any inflation. That set is a vertical line — the long-run Phillips curve. No trade exists at any horizon long enough for expectations to catch up.' },
        { label: 'Watch the ladder refuse to rest', formula: 'u = 6 \\ \\text{held forever} \\Rightarrow \\pi_{t} = \\pi_{t-1} - 2 \\Rightarrow 6,\\ 4,\\ 2,\\ 0,\\ -2,\\ -4,\\ \\ldots', explanation: 'Hold u = 6 and the ladder keeps descending 2 per year without end — deflation deepening forever, unemployment never returning to 5. The short-run trade self-destructs; only the vertical survives as a resting place.' },
      ],
      result: 'The long-run Phillips curve is vertical at u = u_N = 5: any constant inflation rate is sustainable at the natural rate, and NO rate of unemployment below 5 is — Friedman (1968), in arithmetic.',
    },
    { kind: 'formula', name: 'The adaptive ladder', latex: '\\pi^{e}_{t} = \\pi_{t-1}, \\qquad u = 6 \\ \\Rightarrow\\ \\pi_{t} = \\pi^{e}_{t} - 2 = \\pi_{t-1} - 2', note: 'One point of excess unemployment shaves β = 2 points of inflation per year. The pinned run: 6 → 4 → 2 → 0 over three years — cumulative gap 3 point-years, ratio 3/6 = 0.5, teaser 2/4 = 0.5.' },
    { kind: 'figure', caption: 'Figure 4 · The ladder against the vertical: holding u = 6, the economy walks down a family of reprinted SRPCs (πᵉ = 6, 4, 2 → lines 16 − 2u, 14 − 2u, 12 − 2u) — π prints 4, 2, 0 — while the only resting points line up on the LRPC vertical at u = 5.', svg: macro5CFig4() },
    { kind: 'para', text: 'Figure 4 shows both halves of the endgame. Follow the filled dots down the right side: they sit at u = 6 on successive reprints of the menu — inflation 4, then 2, then 0, each step the same −2. The economy never rests there; the menu simply keeps reprinting under it. Now look at the left side, the thick vertical line at u = 5. The hollow dots on it — (5, 6), (5, 4), (5, 2) — are the only points where surprises vanish and the economy can actually sit still. Every horizontal path eventually ends on that line or never ends at all. The ladder descends; the vertical waits. That contrast IS the natural-rate hypothesis, drawn rather than argued.' },
    { kind: 'callout', tone: 'theorem', title: 'The natural-rate proposition, pinned', text: 'An economy is said to exhibit the **natural-rate hypothesis** when the long-run Phillips curve is vertical at $u_N$: unemployment returns to its natural rate regardless of the inflation rate, once expectations have fully adjusted. World W\u2019s exact receipt: at u = 5, π = πᵉ for πᵉ = 6, 10, or any other standing expectation — the resting points (5, 6) and (5, 10) share one vertical, and the u = 6 ladder shows every off-vertical path drifting without rest. Friedman (1968) argued it; the adaptive ladder shows the machinery. In five-year-old words: you may choose WHERE on the vertical the economy lives — any inflation speed you can keep steady — but you cannot choose the seats below five. Those seats only rent short-term, and the rent compounds.' },
    { kind: 'example', title: 'One surprise, dissected', steps: [
      'Split: at u = 3 on SRPC₀, what inflation prints, and how big is the surprise?',
      'Take: $\\pi = 16 - 2u = 16 - 6 = 10$.',
      'Now, expectations were $\\pi^e = 6$, so the surprise is $\\pi - \\pi^e = 10 - 6 = +4$.',
      'So, inflation beats expectations by 4 points — the economy runs 2 points of unemployment BELOW the natural rate, and the tilt β = 2 prices that at 2 × 2 = +4.',
      'Check the anatomy both ways: directly, $\\pi^e + \\beta\\,(u_N - u) = 6 + 2 \\times (5 - 3) = 6 + 4 = 10$; and through the line, $16 - 2 \\times 3 = 10$. Two decompositions, one answer — the machinery is consistent.',
      'Hence π(3) = 10 with a surprise of +4: a hot seat prints inflation above the promise, at the pinned two-for-one tilt.',
    ], answer: 'π(3) = 10; surprise +4 = β × (u_N − u) = 2 × 2.' },
    { kind: 'list', marker: 'roman', items: [
      'The trade: $\\pi = \\pi^e - \\beta\\,(u - u_N)$; SRPC₀ is $16 - 2u$ from β = 2, u_N = 5, πᵉ = 6.',
      'The anchor: at u = 5, π = πᵉ = 6 — the NAIRU row, surprise zero, promises kept.',
      'The reprint: πᵉ 6 → 10 shifts the menu to $20 - 2u$ — +4 at every seat, slope kept.',
      'The shock: ν = +2 builds $18 - 2u$ and the stagflation marker (6, 6).',
      'The ladder: hold u = 6 with adaptive πᵉ and π descends 6 → 4 → 2 → 0 — the long run is the vertical at 5.',
    ] },
    { kind: 'callout', tone: 'exam', title: 'The exam corner', text: 'UGC-NET Economics unit 2 drills the expectations-augmented curve by NAME: state π = πᵉ − β(u − u_N), identify β as the short-run trade, and explain why the long-run Phillips curve is vertical at u_N — Friedman\u2019s natural-rate critique, often paired with Phelps. CUET and CBSE-class-12-adjacent items favor table readings: evaluate π at a given u from 16 − 2u, then read the surprise against πᵉ. IES paper 2 likes the dynamics: given adaptive expectations and a held unemployment rate, trace two years of the ladder — here 6 → 4 → 2 — and compute the cumulative point-years. A-Level and IB economics ask the classifications: demand-pull (moving ALONG the curve below u_N) versus cost-push (the shock lifting the curve at u_N), with stagflation as the combined marker; quote the 1970s as the episode, not a statistic. The drill to overlearn: assemble the line, read the anchor, shift for expectations, shock for costs, ladder for time, vertical for the long run — six marks in six sentences.' },
    { kind: 'para', text: 'One number is left dangling, on purpose. The ladder cost 3 point-years to buy 6 points of disinflation — a ratio of 0.5. Is that cheap? Expensive? And does the PATH matter — one cold year at u = 7, or two mild years at u = 6, buying the same total? Lesson 5.4 turns the ratio into a formal register: the sacrifice ratio, with its theorem SR = 1/β, its credibility dividend when promises are believed in advance, and the honest estimates around a famous disinflation. You now own every piece of machinery that register prices.' },
    { kind: 'quiz', title: 'Self-check — the Phillips arithmetic', items: [
      { q: 'On SRPC₀ (π = 16 − 2u), what inflation prints at the NAIRU u = 5 — and why?', options: ['π = 16 — the intercept prints at every unemployment rate', 'π = 12 — the curve\u2019s value at u = 2', 'π = 8 — the u = 4 row', 'π = 4 — the u = 6 row', 'π = 6 — the bracket (u − u_N) vanishes, so π = πᵉ = 6 exactly'], answer: 4, explain: 'Substitute: $\\pi = 16 - 2 \\times 5 = 16 - 10 = 6$ — option E at index 4 as pinned. The deeper reason: at $u_N$ the surprise term $-\\beta(u - u_N)$ is zero, so actual inflation equals expected inflation and promises are kept. Option A misreads the intercept as the level — the intercept 16 is where the line meets the π-axis (πᵉ + β·u_N), not the value at u = 5; option B is the u = 2 row; option C the u = 4 row; option D the u = 6 row, one seat into disappointment territory. Guard: the NAIRU row is where π = πᵉ — validate the promise before you compute anything.' },
      { q: 'The slope of SRPC₀, dπ/du, equals:', options: ['−16', '−1/2', '−2 — two points of inflation traded per point of unemployment', '+2', '−6'], answer: 2, explain: 'The line is $\\pi = 16 - 2u$, so $d\\pi/du = -2$ — option C at index 2 as pinned. The tilt is the pinned β: each point of unemployment above (below) the natural rate shaves (adds) 2 points of inflation. Option A quotes the intercept 16 — a level, not a tilt; option B halves the trade, a world with β = 0.5 where unemployment would barely bargain; option D flips the sign — the trade runs OPPOSITE: more unemployment, LESS inflation; option E is the value π(5), a point on the curve, not its slope. Guard: the slope lives on β; the intercept 16 is expectations 6 plus the bonus β·u_N = 10.' },
      { q: 'Expectations rise from πᵉ = 6 to πᵉ = 10. What happens to the Phillips menu?', options: ['A parallel shift UP by 4: SRPC₀ 16 − 2u → SRPC₁ 20 − 2u, slope kept at −2', 'A parallel shift UP by 6: the whole curve reprints at πᵉ + 16', 'A parallel shift DOWN by 4: higher expectations cool actual inflation', 'No shift: expectations change the intercept but not the curve\u2019s position', 'The slope steepens from −2 to −4: expectations raise the tilt too'], answer: 0, explain: 'πᵉ enters the equation once, as pure intercept: intercept = πᵉ + β·u_N = 10 + 10 = 20, so SRPC₁ is $\\pi = 20 - 2u$ — up 4 at EVERY u, slope untouched: option A at index 0 as pinned. Option B confuses the new intercept 20 with the shift size — the shift is Δπᵉ = 4, one-for-one; option C gets the direction backwards — higher expected costs RE-print menus higher, never lower; option D is self-contradictory: changing the intercept IS moving the curve; option E is the classic slip of reading the intercept jump 16 → 20 as a slope change — β never moved. Guard: expectations shift LEVELS; only β tilts.' },
      { q: 'The supply shock ν = +2 lands (πᵉ still 6). Which point is the stagflation marker, and what does it show?', options: ['(5, 6) — the NAIRU row of SRPC₀, all calm', '(5, 8) — the shocked curve at the NAIRU, no unemployment cost at all', '(4, 8) — demand-pull: a hot economy printing 8 on SRPC₀', '(6, 6) — on the shocked curve: inflation 6 AND unemployment 6, both elevated together', '(7, 2) — the SRPC₀ row where inflation has almost bled out'], answer: 3, explain: 'On the shocked curve $\\pi = 18 - 2u$: at u = 6, $\\pi = 18 - 12 = 6$ — option D at index 3 as pinned. The marker pairs ABOVE-natural joblessness with substantial inflation at once — the double-bad combination the 1970s made famous, which no demand move along SRPC₀ can produce. Option A is the calm baseline anchor; option B is real on the shocked curve (π(5) = 8) but shows only the inflation surprise AT the natural rate — no stagflation, since unemployment sits at u_N; option C is demand-pull, the u = 4 row of SRPC₀, where LOW unemployment drives the 8; option E is the SRPC₀ row at u = 7, a cold economy with LOW inflation — the opposite of stagflation. Guard: stagflation needs BOTH dials bad at once — (6, 6), not (5, 8).' },
      { q: 'Policy holds u = 6 while expectations adapt (πᵉ = last year\u2019s π). How fast does inflation descend?', options: ['4 points per year: the ladder 6 → 2 → −2 → −6', '2 points per year: π 6 → 4 → 2 → 0 over three years — the shave is β = 2', '6 points in year one, then nothing: expectations freeze after one reprint', '0.5 points per year: the ratio 3/6 divides the annual pace', '1 point per year: one point of excess unemployment shaves one point of inflation'], answer: 1, explain: 'Each year at u = 6 the surprise is $-\\beta(u - u_N) = -2$, and adaptation passes it on: πᵉ falls 2, so π falls 2 — the pinned run 6 → 4 → 2 → 0, option B at index 1 as pinned. Option A doubles the tilt — that would be β = 4, not the pinned 2; option C denies the compounding — year 2 starts from πᵉ = 4 and prints 2, not a frozen 4; option D divides the cumulative COST into the pace — 0.5 is point-years per point of inflation, a price tag, not a speed; option E assumes β = 1 — the pinned seesaw trades at two-for-one. Guard: the ladder\u2019s pace per year is exactly the surprise β(u − u_N), so it equals β while u stays put.' },
    ] },
    { kind: 'exercises', title: 'Exercises — the Phillips arithmetic', sets: [
      { level: 'L1', questions: [
        { q: 'Evaluate SRPC₀ at the natural rate: π(5).', answer: 'π = 6 — expectations validated at the NAIRU', solution: [
          'Split: SRPC₀ is $\\pi = 16 - 2u$, assembled from πᵉ = 6, β = 2, u_N = 5.',
          'Now, substitute: $\\pi(5) = 16 - 2 \\times 5 = 16 - 10 = 6$.',
          'So, the printed inflation is 6 — exactly the expected rate πᵉ = 6.',
          'Check the anatomy: the surprise term is $-\\beta(u - u_N) = -2 \\times (5 - 5) = 0$, so π = πᵉ with nothing added — the promise kept.',
          'Hence π(5) = 6: at the NAIRU the economy prints what everyone expected — the anchor row of the whole register.',
        ] },
        { q: 'Evaluate SRPC₀ at $u = 4$.', answer: 'π = 8 — two points of inflation over the promise', solution: [
          'Split: $\\pi = 16 - 2u$ at $u = 4$.',
          'Now, $\\pi(4) = 16 - 8 = 8$.',
          'So, inflation prints 8 against expectations of 6 — a surprise of $+2$.',
          'Check the two-for-one law: u sits 1 point below u_N ($4 - 5 = -1$), and β = 2 turns that into $\\pi - \\pi^e = -2 \\times (-1) = +2$. Matches.',
          'Hence π(4) = 8: running the seat one notch hot adds exactly two points of inflation over the promise.',
        ] },
      ] },
      { level: 'L2', questions: [
        { q: 'Find the slope of SRPC₀ from the table rows u = 2 (π = 12) and u = 3 (π = 10), and name the parameter the slope carries.', answer: 'slope = −2 — the seesaw tilt β', solution: [
          'Split: the slope is rise over run between two rows of the table.',
          'Now, $\\Delta\\pi/\\Delta u = (10 - 12)/(3 - 2) = -2/1 = -2$.',
          'So, each extra point of unemployment shaves 2 points of inflation.',
          'Check against the equation: $\\pi = 16 - 2u$ has $d\\pi/du = -2$, and −2 is the pinned β — the slope IS the structural tilt.',
          'Hence the slope is −2, carrying β = 2: the trade rate of the short-run seesaw.',
        ] },
        { q: 'Evaluate SRPC₀ at $u = 6$ and read the surprise.', answer: 'π = 4 — a disappointment of −2 against πᵉ = 6', solution: [
          'Split: $\\pi = 16 - 2u$ at $u = 6$.',
          'Now, $\\pi(6) = 16 - 12 = 4$.',
          'So, inflation prints 4 against expectations of 6: surprise $= \\pi - \\pi^e = 4 - 6 = -2$.',
          'Check the sign discipline: u sits ABOVE the natural rate, so inflation must DISAPPOINT — negative surprise, exactly as $-\\beta(u - u_N) = -2 \\times 1 = -2$ demands.',
          'Hence π(6) = 4 with surprise −2: one point of extra joblessness buys a two-point letdown.',
        ] },
        { q: 'Evaluate SRPC₀ at $u = 7$.', answer: 'π = 2 — four points of disappointment against πᵉ = 6', solution: [
          'Split: $\\pi = 16 - 2u$ at $u = 7$.',
          'Now, $\\pi(7) = 16 - 14 = 2$.',
          'So, inflation prints 2 — the surprise is $2 - 6 = -4$.',
          'Check the rhythm: $u - u_N = 2$, and β = 2 prices it at −4 — double the u = 6 disappointment, as a straight line must.',
          'Hence π(7) = 2: the coldest row of the pinned table, where inflation has nearly bled out.',
        ] },
      ] },
      { level: 'L3', questions: [
        { q: 'Expectations reset from πᵉ = 6 to πᵉ = 10. Give SRPC₁ and its value at the NAIRU.', answer: 'SRPC₁: π = 20 − 2u; at u = 5, π = 10', solution: [
          'Split: rebuild the line from $\\pi = \\pi^e - \\beta(u - u_N)$ with the new πᵉ = 10.',
          'Now, $\\pi = 10 - 2(u - 5) = 10 - 2u + 10 = 20 - 2u$.',
          'So, the intercept climbs 16 → 20 — a parallel lift of +4 at every u, slope −2 kept.',
          'Check the NAIRU row: $\\pi_1(5) = 20 - 10 = 10 = \\pi^e$ — expectations validated on the NEW line, always.',
          'Hence SRPC₁ is π = 20 − 2u and reads 10 at the natural rate: the whole menu reprinted 4 points higher.',
        ] },
        { q: 'The supply shock ν = +2 lands (πᵉ still 6). Give the shocked curve and its value at $u = 5$.', answer: 'π = 18 − 2u; at u = 5, π = 8', solution: [
          'Split: the shock adds ν to every reading: $\\pi = \\pi^e + \\nu - \\beta(u - u_N)$.',
          'Now, $\\pi = 6 + 2 - 2(u - 5) = 8 - 2u + 10 = 18 - 2u$.',
          'So, at the NAIRU: $\\pi(5) = 18 - 10 = 8$ — two points of inflation nobody expected.',
          'Check the anatomy: the surprise at u = 5 is exactly ν = +2, since the bracket vanishes there — the shock prints its full size at the anchor.',
          'Hence the shocked curve is π = 18 − 2u with π(5) = 8: the fair seat now costs 8, and no one ordered the raise.',
        ] },
        { q: 'Locate the stagflation marker on the shocked curve at $u = 6$, and explain why SRPC₀ cannot produce it.', answer: '(6, 6) — SRPC₀ at u = 6 prints only 4, so the marker needs the shock', solution: [
          'Split: read the shocked curve $\\pi = 18 - 2u$ at $u = 6$.',
          'Now, $\\pi(6) = 18 - 12 = 6$ — so the point (6, 6) sits on the shocked curve.',
          'So, both dials read badly at once: joblessness a point above the natural rate AND inflation at 6, double the baseline\u2019s 4.',
          'Check the demand story: on SRPC₀ the only seat printing π = 6 is u = 5 — a demand boom moves ALONG the curve, u falling as π rises; it can never pair 6 with 6. Only the shock term (or an expectations reprint) builds the marker.',
          'Hence the stagflation marker is (6, 6) — the fingerprint of cost-push, and the reason the 1970s broke the simple menu.',
        ] },
      ] },
      { level: 'L4', questions: [
        { q: 'Holding u = 6 with adaptive expectations (πᵉ = last year\u2019s π), trace the inflation path from πᵉ = 6, and price the cumulative gap.', answer: 'π: 6 → 4 → 2 → 0 over three years; cumulative gap 3 point-years; ratio 3/6 = 0.5', solution: [
          'Split: each year at u = 6 prints $\\pi = \\pi^e - 2$, and adaptation then sets πᵉ to that print.',
          'Now, year 1: πᵉ = 6 gives π = 4; year 2: πᵉ = 4 gives π = 2; year 3: πᵉ = 2 gives π = 0.',
          'So, the ladder descends 6 → 4 → 2 → 0 — three years, 2 points shaved per year.',
          'Check the ledger: the gap is $u - u_N = 1$ point per year for 3 years = 3 point-years; the disinflation is $6 - 0 = 6$ points; ratio $3/6 = 0.5$.',
          'Hence the ladder runs 6 → 4 → 2 → 0 and costs 3 point-years for 6 points of disinflation — ratio 0.5, the teaser lesson 5.4 formalizes.',
        ], figures: [{ caption: 'The adaptive ladder steps: holding u = 6, inflation prints 4, 2, 0 in three successive years — each rung the same −2, the surprise −β(u − u_N) passed into next year\u2019s πᵉ.', svg: macro5CSF1() }, { caption: 'The sacrifice teaser inside the ladder: at the two-year mark the cumulative gap is 2 point-years and the disinflation is 4 points (6 → 2) — ratio 2 ÷ 4 = 0.5, the same price the full ladder charges.', svg: macro5CSF2() }] },
        { q: 'Show from the equation that the long-run Phillips curve is vertical at $u = 5$.', answer: 'LRPC: u = u_N = 5 for any π — vertical', solution: [
          'Split: a long-run resting point must generate no surprise, or adaptation moves the economy next year.',
          'Now, the surprise is $\\pi - \\pi^e = -\\beta(u - u_N)$, which is zero only at $u = u_N = 5$.',
          'So, every resting point has u = 5 — while π there equals πᵉ, whatever πᵉ is: (5, 6), (5, 10), (5, 0) all qualify.',
          'Check the ladder\u2019s agreement: the u = 6 experiment never rests — inflation keeps shaving 2 per year, without end; only u = 5 is a resting seat at any inflation speed.',
          'Hence the LRPC is the vertical u = 5: any constant inflation rate is sustainable, but no unemployment rate below 5 is — Friedman\u2019s natural-rate verdict, in arithmetic.',
        ] },
        { q: 'Two years into the u = 6 ladder, compute the teaser ratio of cumulative gap to disinflation.', answer: 'gap 2 point-years ÷ Δπ 4 = 0.5 — the same ratio as the full 3/6', solution: [
          'Split: after two years the ladder has printed 4 then 2, so inflation sits at 2 against a start of 6.',
          'Now, the cumulative gap: 1 point of excess unemployment in each of 2 years = 2 point-years.',
          'So, the disinflation delivered: $6 - 2 = 4$ points.',
          'Check the ratio: $2 \\div 4 = 0.5$ — matching the full-ladder ratio $3 \\div 6 = 0.5$, because every year trades at the same β = 2 rate.',
          'Hence the teaser ratio is 2/4 = 0.5 point-years per point of inflation — a constant-price purchase, the pattern that makes SR = 1/β a theorem.',
        ] },
      ] },
      { level: 'L5', questions: [
        { q: 'Evaluate SRPC₀ at $u = 3$, and dissect the surprise into its anatomy.', answer: 'π(3) = 10; surprise +4 = β × (u_N − u) = 2 × 2', solution: [
          'Split: $\\pi = 16 - 2u$ at $u = 3$.',
          'Now, $\\pi(3) = 16 - 6 = 10$.',
          'So, inflation prints 10 against expectations of 6 — surprise $= 10 - 6 = +4$.',
          'Check the anatomy: the economy sits 2 points BELOW the natural rate ($u_N - u = 5 - 3 = 2$), and β = 2 prices each point at +2, so the surprise is $2 \\times 2 = 4$ — expectations plus the hot seat.',
          'Hence π(3) = 10 with a surprise of +4: a hot seat beats the inflation promise at the pinned two-for-one tilt.',
        ], figures: [{ caption: 'The surprise anatomy at u = 3: the printed π = 10 splits into the expected 6 (validated promises) plus the +4 surprise the hot seat pays at β = 2 — 2 points of unemployment below u_N, priced at two-for-one.', svg: macro5CSF3() }] },
        { q: 'History check: what did Phillips\u2019s 1958 curve actually plot — and who carried it to prices?', answer: 'UK money-WAGE inflation vs unemployment, 1861–1957 (Economica Vol. 25); Samuelson-Solow 1960 carried it to US price inflation', solution: [
          'Split: quote the paper, not the folklore.',
          'Now, the 1958 paper is "The Relation Between Unemployment and the Rate of Change of Money Wage Rates in the United Kingdom, 1861–1957", Economica Vol. 25 (100), pp. 283-299.',
          'So, the original axis was WAGE inflation — the growth of money wages — against UK unemployment over nearly a century.',
          'Check the relay: Samuelson and Solow, "Analytical Aspects of Anti-Inflation Policy", American Economic Review Vol. 50 (2), pp. 177-194 (1960), carried the curve to US PRICE inflation — which is why this lesson\u2019s π wears prices; and Friedman, "The Role of Monetary Policy", American Economic Review Vol. 58 (1), pp. 1-17 (1968), supplied the expectations critique.',
          'Hence Phillips 1958 plotted wage inflation, not prices — the price version is Samuelson-Solow\u2019s 1960 relay, and the honesty is worth marks.',
        ] },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove that NO point with $u < 5$ can be a long-run resting point, using adaptive expectations.', answer: 'Below u_N inflation beats expectations every year — πᵉ and the whole curve rise forever, no rest', solution: [
          'Split: suppose the economy parks at $u = 4 < u_N = 5$ forever.',
          'Now, each year the surprise is $-\\beta(u - u_N) = -2 \\times (4 - 5) = +2$: inflation beats expectations by 2, every single year.',
          'So, adaptation sets πᵉ to last year\u2019s π — 2 points higher each year — and the whole menu reprints 2 points higher, every year, without end.',
          'Check the consequence: π and πᵉ climb 2 per year indefinitely while u stays 4 — accelerating inflation (the NA in NAIRU), never a resting point.',
          'Hence no u < 5 can rest in the long run: below the natural rate, surprises compound upward forever, which is the whole content of the vertical LRPC.',
        ] },
        { q: 'Two worlds print inflation 8. World A: u = 4 on SRPC₀. World B: u = 5 on the shocked curve (ν = 2). Classify each, and name the tell.', answer: 'A = demand-pull (hot seat below u_N); B = cost-push (shock at the NAIRU); the tell is the seat, not the number', solution: [
          'Split: same inflation, opposite seats — classify by WHERE each point sits.',
          'Now, world A: on SRPC₀, $\\pi(4) = 16 - 8 = 8$, with u = 4 BELOW the natural rate — spending runs hot and PULLS inflation up.',
          'So, world B: on the shocked curve, $\\pi(5) = 18 - 10 = 8$, with u exactly AT the natural rate — nothing hot about the seat; the ν = +2 term PUSHED the whole curve up.',
          'Check the swap test: remove the shock and world B collapses to (5, 6), calm; cool world A back to u = 5 and it collapses to (5, 6) too — the diagnosis lives in which term did the work, not in the printed 8.',
          'Hence A is demand-pull and B is cost-push: same 8, different engine — read the seat (and the shock term) before naming the fire.',
        ] },
      ] },
    ] },
  ],
}

export {}
