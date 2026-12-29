import type { Lesson } from '../../../src/data/library/types'

/**
 * part-macro5D.ts — part file for MACROECONOMICS lesson 5.4
 * "The Sacrifice Ratio" (EXAM-GAP LANE RUN 59, seat D; the fourth seat
 * of the ch.5 swarm, chained from seat C's Phillips arithmetic).
 *
 * The lesson: disinflation is not free — the adaptive ladder of 5.3
 * carries a price tag, and the price tag has a NAME. Definition:
 * SR = cumulative unemployment-gap point-years ÷ total disinflation
 * Δπ (points). Pinned world: π₀ = 8, π_T = 4, β = 2, u_N = 5 → the
 * bill is Δπ/β = 4/2 = 2 point-years and SR = 2/4 = 0.5. Cold turkey
 * (u = 7, one year, gap 2, π lands 4 at once) and gradualism (u = 6,
 * two years, gaps 1 + 1, π 8 → 6 → 4) cost EXACTLY the same — path
 * independence, the theorem SR = 1/β on a linear Phillips curve with
 * adaptive expectations. The credibility dividend: if πᵉ drops to 4
 * at once, u stays 5, gap 0, SR = 0 — the bound 0 ≤ SR ≤ 1/β. The
 * hazards: the overshoot (cold turkey at u = 9 lands π = 0, four
 * points below the ordered target) and the honesty of estimates —
 * the reverse-engineering bridge (observed gap 6, Δπ 4 → SR = 1.5)
 * and the Volcker register: US CPI inflation 13.5% (1980 annual
 * average) → 3.2% (1983), unemployment peak 10.8% (December 1982),
 * Δπ = 10.3 — RESEARCH-VERIFIED facts — with sacrifice-ratio
 * ESTIMATES near 2-3 in the literature (Blinder's 1980-84 accounting
 * prices it at 2.1, as cited in Ball 1993, NBER working paper 4306),
 * always labelled estimates, never pins.
 *
 * Pinned numbers (recomputed in v-macro5D.ts): Δπ = 4; total cost 2
 * point-years; SR = 1/β = 0.5; cold-turkey gap 2 in 1 year; gradual
 * gaps 1+1; credibility SR = 0; overshoot u = 9 → π = 0;
 * reverse-engineering 6/4 = 1.5; Volcker 13.5 → 3.2, Δπ = 10.3,
 * peak 10.8 (Dec 1982); estimate range 2-3 (Blinder 2.1).
 * Palette = macro5D (vivid warm table only); helpers prefixed macro5D
 * so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (COMMON_SPEC warm-hue table — no blue/indigo)  */
/* ------------------------------------------------------------------ */
const macro5D = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff',
} as const
const macro5DFONT = 'system-ui, sans-serif'

/* ------------------------------------------------------------------ */
/* macro5D SVG helpers (plain text only inside <text> — no $, no TeX,  */
/* no caret; negatives use the Unicode minus U+2212; strokes >= 1.2;   */
/* font sizes >= 10.5)                                                 */
/* ------------------------------------------------------------------ */
const macro5DR = (v: number): number => Math.round(v * 10) / 10

const macro5DSvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${macro5DR(w)} ${macro5DR(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${macro5DFONT}">${body}</svg>`

const macro5DTxt = (
  x: number, y: number, s: string,
  size = 12.5, color: string = macro5D.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${macro5DR(x)}" y="${macro5DR(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro5DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = macro5D.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${macro5DR(x1)}" y1="${macro5DR(y1)}" x2="${macro5DR(x2)}" y2="${macro5DR(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro5DDot = (
  x: number, y: number, color: string = macro5D.ink, r = 4.2, hollow = false,
): string =>
  `<circle cx="${macro5DR(x)}" cy="${macro5DR(y)}" r="${r}" fill="${hollow ? macro5D.white : color}" stroke="${color}" stroke-width="2"/>`

const macro5DRect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${macro5DR(x)}" y="${macro5DR(y)}" width="${macro5DR(w)}" height="${macro5DR(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

const macro5DArrow = (x1: number, y1: number, x2: number, y2: number, color: string = macro5D.conn, w = 2.2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hl = 8
  const hx = x2 - hl * Math.cos(ang)
  const hy = y2 - hl * Math.sin(ang)
  const px = 3.6 * Math.sin(ang)
  const py = -3.6 * Math.cos(ang)
  const head = `${macro5DR(x2)},${macro5DR(y2)} ${macro5DR(hx + px)},${macro5DR(hy + py)} ${macro5DR(hx - px)},${macro5DR(hy - py)}`
  return `<line x1="${macro5DR(x1)}" y1="${macro5DR(y1)}" x2="${macro5DR(hx)}" y2="${macro5DR(hy)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${head}" fill="${color}"/>`
}

const macro5DPill = (x: number, y: number, label: string, color: string = macro5D.teal, size = 10.5): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return `<rect x="${macro5DR(x)}" y="${macro5DR(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${macro5D.white}" stroke="${color}" stroke-width="1.6"/>` +
    `<text x="${macro5DR(x + w / 2)}" y="${macro5DR(y + h / 2 + size * 0.36)}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600">${label}</text>`
}

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the definition register: gap bar over Δπ bar                   */
const macro5DFig1 = (): string => {
  const p: string[] = []
  p.push(macro5DRect(8, 8, 664, 404, macro5D.white, macro5D.structure, 1.4, 10))
  p.push(macro5DTxt(340, 30, 'the definition register — gap point-years ÷ Δπ points', 13, macro5D.ink, 'middle', '700'))
  // top bar: cumulative gap 2 point-years (scale 1 unit = 100 px)
  p.push(macro5DTxt(80, 92, 'cumulative unemployment gap (u − u_N, point-years)', 11, macro5D.tealInk, 'start', '700'))
  p.push(macro5DRect(80, 104, 200, 56, macro5D.teal, '', 0, 6))
  p.push(macro5DTxt(180, 140, '2 point-years', 13, macro5D.white, 'middle', '700'))
  // vinculum (the division rule between the two bars)
  p.push(macro5DLine(70, 186, 490, 186, macro5D.ink, 1.6))
  // bottom bar: total disinflation 4 points
  p.push(macro5DTxt(80, 202, 'total disinflation Δπ (points)', 11, macro5D.accent, 'start', '700'))
  p.push(macro5DRect(80, 212, 400, 56, macro5D.accent, '', 0, 6))
  p.push(macro5DTxt(280, 248, '4 points', 13, macro5D.white, 'middle', '700'))
  // the ratio, read off
  p.push(macro5DPill(516, 150, 'SR = 0.5', macro5D.structure, 13))
  p.push(macro5DTxt(556, 196, 'half a point-year', 10.5, macro5D.tealInk, 'middle', '600'))
  p.push(macro5DTxt(556, 214, 'per point of π', 10.5, macro5D.tealInk, 'middle', '600'))
  p.push(macro5DArrow(290, 132, 508, 132, macro5D.tealInk, 1.6))
  // honesty notes
  p.push(macro5DTxt(340, 320, 'units honesty: point-years ÷ points — a ratio, not a total', 11.5, macro5D.ink, 'middle', '700'))
  p.push(macro5DTxt(340, 346, 'the pinned world: π₀ = 8 → π_T = 4 (Δπ = 4), β = 2, u_N = 5', 11, macro5D.tealInk, 'middle', '600'))
  p.push(macro5DTxt(340, 370, 'the bill is fixed first (Δπ/β = 2), the ratio is read second (2/4 = 0.5)', 11, macro5D.tealInk, 'middle', '600'))
  return macro5DSvg(680, 420, 'The sacrifice-ratio definition register: a bar of 2 cumulative unemployment-gap point-years set over a bar of 4 points of total disinflation, equal to a sacrifice ratio of 0.5, half a point-year per point of inflation.', p.join(''))
}

/* F2 — cold turkey vs gradual timing profiles (same total)            */
const macro5DFig2 = (): string => {
  const p: string[] = []
  p.push(macro5DRect(8, 8, 664, 404, macro5D.white, macro5D.structure, 1.4, 10))
  p.push(macro5DTxt(340, 30, 'cold turkey versus gradualism — same total 2, different timing', 13, macro5D.ink, 'middle', '700'))
  p.push(macro5DLine(340, 44, 340, 386, macro5D.sep, 1.6, '4 5'))
  // LEFT: cold turkey — one hard year, gap 2
  p.push(macro5DTxt(180, 56, 'cold turkey — one hard year', 12, macro5D.teal, 'middle', '700'))
  p.push(macro5DLine(60, 320, 320, 320, macro5D.ink, 1.8))
  p.push(macro5DLine(60, 120, 60, 320, macro5D.ink, 1.8))
  p.push(macro5DTxt(66, 112, 'gap (point-years per year)', 10.5, macro5D.ink, 'start', '700'))
  p.push(macro5DRect(140, 200, 90, 120, macro5D.teal, '', 0, 6))
  p.push(macro5DTxt(185, 268, '2', 14, macro5D.white, 'middle', '700'))
  p.push(macro5DTxt(185, 190, 'u = 7 (gap 2)', 11, macro5D.ink, 'middle', '700'))
  p.push(macro5DTxt(185, 338, 'year 1', 10.5, macro5D.tealInk, 'middle', '600'))
  p.push(macro5DTxt(190, 372, 'π: 8 → 4 in one year', 11.5, macro5D.accent, 'middle', '700'))
  // RIGHT: gradualism — two small years, gaps 1 + 1
  p.push(macro5DTxt(515, 56, 'gradualism — two small years', 12, macro5D.tealInk, 'middle', '700'))
  p.push(macro5DLine(380, 320, 650, 320, macro5D.ink, 1.8))
  p.push(macro5DLine(380, 120, 380, 320, macro5D.ink, 1.8))
  p.push(macro5DRect(430, 260, 80, 60, macro5D.mid, '', 0, 6))
  p.push(macro5DTxt(470, 296, '1', 13, macro5D.white, 'middle', '700'))
  p.push(macro5DTxt(470, 250, 'u = 6 (gap 1)', 10.5, macro5D.ink, 'middle', '700'))
  p.push(macro5DTxt(470, 338, 'year 1', 10.5, macro5D.tealInk, 'middle', '600'))
  p.push(macro5DRect(530, 260, 80, 60, macro5D.mid, '', 0, 6))
  p.push(macro5DTxt(570, 296, '1', 13, macro5D.white, 'middle', '700'))
  p.push(macro5DTxt(570, 250, 'u = 6 (gap 1)', 10.5, macro5D.ink, 'middle', '700'))
  p.push(macro5DTxt(570, 338, 'year 2', 10.5, macro5D.tealInk, 'middle', '600'))
  p.push(macro5DLine(400, 200, 640, 200, macro5D.warn, 1.3, '3 4'))
  p.push(macro5DTxt(520, 192, '1 + 1 = 2 total', 11, macro5D.warn, 'middle', '700'))
  p.push(macro5DTxt(515, 372, 'π: 8 → 6 → 4 over two years', 11.5, macro5D.accent, 'middle', '700'))
  // shared bottom note — dropped 10px clear of the panel divider (now ends y 386)
  p.push(macro5DTxt(340, 408, 'path independence: both bills read 2 point-years — SR = 2/4 = 0.5', 11.5, macro5D.tealInk, 'middle', '700'))
  return macro5DSvg(680, 420, 'Two timing profiles of the same disinflation: cold turkey holds unemployment at 7 for one year with a gap of 2, gradualism holds it at 6 for two years with gaps of 1 plus 1; both cost exactly 2 point-years and land inflation at 4.', p.join(''))
}

/* F3 — the credibility dividend bars (0 vs 0.5)                       */
const macro5DFig3 = (): string => {
  const p: string[] = []
  p.push(macro5DRect(8, 8, 664, 404, macro5D.white, macro5D.structure, 1.4, 10))
  p.push(macro5DTxt(340, 30, 'the credibility dividend — belief deletes the bill', 13, macro5D.ink, 'middle', '700'))
  // baseline + bound line (scale: SR 0.5 → 160 px)
  p.push(macro5DLine(80, 330, 620, 330, macro5D.ink, 2))
  p.push(macro5DLine(100, 170, 600, 170, macro5D.warn, 1.3, '3 4'))
  p.push(macro5DTxt(350, 160, 'the bound 1/β = 0.5', 11.5, macro5D.warn, 'middle', '700'))
  // LEFT case: SR = 0 — a zero marker on the baseline
  p.push(macro5DDot(230, 330, macro5D.accent, 5, true))
  p.push(macro5DTxt(230, 308, 'SR = 0', 14, macro5D.accent, 'middle', '700'))
  p.push(macro5DTxt(230, 354, 'announced and believed', 11.5, macro5D.ink, 'middle', '700'))
  p.push(macro5DTxt(230, 374, 'πᵉ drops at once — gap 0, u stays 5', 10.5, macro5D.tealInk, 'middle', '600'))
  // RIGHT case: SR = 0.5 — the adaptive bar
  p.push(macro5DRect(410, 170, 100, 160, macro5D.teal, '', 0, 6))
  p.push(macro5DTxt(460, 258, 'SR = 0.5', 14, macro5D.white, 'middle', '700'))
  p.push(macro5DTxt(460, 354, 'announced, expectations adapt', 11.5, macro5D.ink, 'middle', '700'))
  p.push(macro5DTxt(460, 374, 'the gaps get paid: 2 point-years', 10.5, macro5D.tealInk, 'middle', '600'))
  // closing note
  p.push(macro5DTxt(350, 400, '0 ≤ SR ≤ 1/β — belief at the floor, adaptation at the bound', 11, macro5D.tealInk, 'middle', '600'))
  return macro5DSvg(680, 420, 'The credibility dividend as two sacrifice-ratio marks: a zero marker on the baseline for the believed announcement where unemployment never leaves the NAIRU, and a full bar at 0.5 for adaptive expectations, sitting on a dashed bound line at 1 over beta.', p.join(''))
}

/* F4 — the Volcker register (facts + honest estimate label)           */
const macro5DFig4 = (): string => {
  const p: string[] = []
  p.push(macro5DRect(8, 8, 664, 404, macro5D.white, macro5D.structure, 1.4, 10))
  p.push(macro5DTxt(340, 30, 'the Volcker register — facts research-verified, estimates labelled', 13, macro5D.ink, 'middle', '700'))
  // LEFT chart: the π bars (scale: 1 point of π = 17 px)
  p.push(macro5DLine(70, 330, 350, 330, macro5D.ink, 2))
  p.push(macro5DRect(110, 100, 90, 230, macro5D.accent, '', 0, 6))
  p.push(macro5DTxt(155, 126, '13.5', 14, macro5D.white, 'middle', '700'))
  p.push(macro5DTxt(155, 352, 'CPI 1980', 11, macro5D.ink, 'middle', '700'))
  p.push(macro5DRect(240, 276, 90, 54, macro5D.teal, '', 0, 6))
  p.push(macro5DTxt(285, 302, '3.2', 12, macro5D.white, 'middle', '700'))
  p.push(macro5DTxt(285, 352, 'CPI 1983', 11, macro5D.ink, 'middle', '700'))
  p.push(macro5DArrow(155, 88, 285, 88, macro5D.conn, 2))
  p.push(macro5DTxt(220, 78, 'Δπ = 10.3 points', 12, macro5D.conn, 'middle', '700'))
  // RIGHT block: the peak pill + the estimate box
  // peak pill re-drawn as rect+text so the label sits fully inside its box
  p.push(macro5DRect(366, 62, 260, 20, macro5D.white, macro5D.teal, 1.6, 10))
  p.push(macro5DTxt(496, 76, 'unemployment peak 10.8% (Dec 1982)', 11, macro5D.teal, 'middle', '600'))
  p.push(macro5DRect(380, 110, 272, 130, macro5D.tintA, macro5D.accent, 1.4, 8))
  p.push(macro5DTxt(516, 138, 'sacrifice-ratio ESTIMATES', 12, macro5D.accent, 'middle', '700'))
  p.push(macro5DTxt(516, 162, 'near 2-3 in the literature', 11.5, macro5D.ink, 'middle', '600'))
  p.push(macro5DTxt(516, 184, 'one accounting: Blinder 2.1 (1980-84)', 11, macro5D.ink, 'middle', '600'))
  p.push(macro5DTxt(516, 206, 'as cited in Ball 1993, NBER WP 4306', 10.5, macro5D.tealInk, 'middle', '600'))
  p.push(macro5DTxt(516, 228, 'an estimate is NOT a pin', 11, macro5D.warn, 'middle', '700'))
  p.push(macro5DTxt(516, 264, 'the model world, for contrast: SR = 0.5 at β = 2', 10.5, macro5D.tealInk, 'middle', '600'))
  p.push(macro5DTxt(516, 288, 'two registers, never mixed', 10.5, macro5D.tealInk, 'middle', '600'))
  // honesty footnote
  p.push(macro5DTxt(340, 398, 'facts: US CPI annual averages, research-verified — the estimate box carries labels, not pins', 11, macro5D.tealInk, 'middle', '600'))
  return macro5DSvg(680, 420, 'The Volcker disinflation register: CPI inflation bars fall from 13.5 percent in 1980 to 3.2 percent in 1983, a drop of 10.3 points, with a pill for the unemployment peak of 10.8 percent in December 1982 and an estimate box reading sacrifice-ratio estimates near 2 to 3, honestly labelled as estimates rather than pins.', p.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES                                                    */
/* ------------------------------------------------------------------ */

/* SF1 — the ladder arithmetic: π 8 → 6 → 4 at u = 6                   */
const macro5DSF1 = (): string => {
  const p: string[] = []
  p.push(macro5DRect(8, 8, 464, 224, macro5D.white, macro5D.tealInk, 1.4, 10))
  p.push(macro5DTxt(240, 28, 'the gradual ladder — π 8 → 6 → 4 (gaps 1 + 1)', 12, macro5D.ink, 'middle', '700'))
  // axes (π scale: 1 point = 16 px, π = 0 at y = 200)
  p.push(macro5DLine(70, 56, 70, 200, macro5D.ink, 1.8))
  p.push(macro5DLine(70, 200, 410, 200, macro5D.ink, 1.8))
  p.push(macro5DTxt(58, 64, 'π', 11, macro5D.tealInk, 'end', '700'))
  // the staircase: platforms at 8 / 6 / 4, drops of 2
  p.push(macro5DLine(70, 72, 150, 72, macro5D.teal, 2.4))
  p.push(macro5DLine(150, 72, 150, 104, macro5D.teal, 2.4))
  p.push(macro5DLine(150, 104, 230, 104, macro5D.teal, 2.4))
  p.push(macro5DLine(230, 104, 230, 136, macro5D.teal, 2.4))
  p.push(macro5DLine(230, 136, 310, 136, macro5D.accent, 2.4))
  p.push(macro5DDot(110, 72, macro5D.ink, 4))
  p.push(macro5DTxt(98, 66, '8', 12, macro5D.ink, 'end', '700'))
  p.push(macro5DDot(190, 104, macro5D.ink, 4))
  p.push(macro5DTxt(178, 98, '6', 12, macro5D.ink, 'end', '700'))
  p.push(macro5DDot(270, 136, macro5D.accent, 4.6))
  p.push(macro5DTxt(258, 130, '4', 12, macro5D.accent, 'end', '700'))
  // the rungs priced
  p.push(macro5DTxt(202, 92, '−2 (gap 1 × β 2)', 10.5, macro5D.warn, 'start', '600'))
  p.push(macro5DTxt(282, 124, '−2', 10.5, macro5D.warn, 'start', '600'))
  // years
  p.push(macro5DTxt(110, 216, 'year 0', 10.5, macro5D.tealInk, 'middle', '600'))
  p.push(macro5DTxt(190, 216, 'year 1', 10.5, macro5D.tealInk, 'middle', '600'))
  p.push(macro5DTxt(270, 216, 'year 2', 10.5, macro5D.tealInk, 'middle', '600'))
  // the totals bracket
  p.push(macro5DLine(330, 72, 330, 136, macro5D.warn, 1.3, '3 4'))
  p.push(macro5DTxt(352, 108, 'Δπ = 4', 12, macro5D.conn, 'start', '700'))
  p.push(macro5DTxt(352, 130, 'bill: 1 + 1 = 2', 10.5, macro5D.tealInk, 'start', '600'))
  return macro5DSvg(480, 240, 'Solution figure: the gradualist ladder walking inflation from 8 to 6 to 4 with one point of unemployment gap each year, two points of disinflation per rung, four points in total against a bill of 2 point-years.', p.join(''))
}

/* SF2 — the overshoot hazard: u = 9 lands π = 0                       */
const macro5DSF2 = (): string => {
  const p: string[] = []
  p.push(macro5DRect(8, 8, 464, 224, macro5D.white, macro5D.tealInk, 1.4, 10))
  p.push(macro5DTxt(240, 28, 'the overshoot — u = 9 lands π at 0, four below the target', 12, macro5D.ink, 'middle', '700'))
  // LEFT: the gap bar (scale: 1 point-year = 30 px)
  p.push(macro5DLine(60, 200, 200, 200, macro5D.ink, 1.8))
  p.push(macro5DRect(100, 80, 70, 120, macro5D.warn, '', 0, 6))
  p.push(macro5DTxt(135, 146, '4', 13, macro5D.white, 'middle', '700'))
  p.push(macro5DTxt(135, 70, 'gap 4 point-years', 11, macro5D.ink, 'middle', '700'))
  p.push(macro5DTxt(135, 214, 'u = 9 (u_N = 5)', 10.5, macro5D.tealInk, 'middle', '600'))
  p.push(macro5DArrow(210, 140, 246, 140, macro5D.conn, 2))
  // RIGHT: the π ladder (scale: 1 point of π = 14 px, π = 0 at y = 200)
  p.push(macro5DLine(300, 60, 300, 200, macro5D.ink, 1.8))
  p.push(macro5DLine(300, 200, 430, 200, macro5D.ink, 1.8))
  p.push(macro5DTxt(288, 68, 'π', 11, macro5D.tealInk, 'end', '700'))
  p.push(macro5DDot(340, 88, macro5D.ink, 4))
  p.push(macro5DTxt(366, 92, 'π = 8', 11, macro5D.ink, 'start', '700'))
  p.push(macro5DLine(300, 144, 430, 144, macro5D.teal, 1.6, '3 4'))
  p.push(macro5DTxt(426, 138, 'target 4', 11, macro5D.tealInk, 'end', '700'))
  p.push(macro5DArrow(340, 88, 340, 198, macro5D.warn, 2.2))
  p.push(macro5DDot(340, 200, macro5D.warn, 5))
  p.push(macro5DTxt(366, 204, 'π = 0', 11, macro5D.warn, 'start', '700'))
  p.push(macro5DTxt(398, 178, '4 below', 10.5, macro5D.accent, 'middle', '700'))
  p.push(macro5DTxt(398, 192, 'target', 10.5, macro5D.accent, 'middle', '700'))
  // closing note
  p.push(macro5DTxt(240, 228, 'the extra 4 points were never ordered', 10.5, macro5D.warn, 'middle', '600'))
  return macro5DSvg(480, 240, 'Solution figure: the overshoot hazard — a gap of 4 point-years from unemployment held at 9 drives inflation from 8 all the way to 0, four points below the ordered target of 4.', p.join(''))
}

/* SF3 — the reverse-engineering bridge: SR = 6/4 = 1.5                */
const macro5DSF3 = (): string => {
  const p: string[] = []
  p.push(macro5DRect(8, 8, 464, 224, macro5D.white, macro5D.tealInk, 1.4, 10))
  p.push(macro5DTxt(240, 28, 'the reverse-engineering bridge — gap 6 ÷ Δπ 4', 12, macro5D.ink, 'middle', '700'))
  // top bar: observed gap 6 point-years (scale 1 unit = 50 px)
  p.push(macro5DTxt(70, 66, 'observed cumulative gap', 10.5, macro5D.tealInk, 'start', '700'))
  p.push(macro5DRect(70, 76, 300, 44, macro5D.teal, '', 0, 6))
  p.push(macro5DTxt(220, 104, 'gap 6 point-years', 12, macro5D.white, 'middle', '700'))
  // vinculum
  p.push(macro5DLine(60, 128, 380, 128, macro5D.ink, 1.6))
  // bottom bar: observed disinflation 4 points
  p.push(macro5DRect(70, 136, 200, 44, macro5D.accent, '', 0, 6))
  p.push(macro5DTxt(170, 164, 'Δπ 4 points', 12, macro5D.white, 'middle', '700'))
  p.push(macro5DTxt(70, 198, 'observed disinflation', 10.5, macro5D.accent, 'start', '700'))
  // the recovered ratio — re-seated down-left so pill, value and units
  // all sit inside the 480×240 viewBox and the border rect
  p.push(macro5DTxt(404, 132, '=', 16, macro5D.ink, 'middle', '700'))
  p.push(macro5DPill(387, 144, 'SR = 1.5', macro5D.structure, 13))
  p.push(macro5DTxt(424, 182, 'one and a half', 10.5, macro5D.tealInk, 'middle', '600'))
  p.push(macro5DTxt(424, 197, 'point-years', 10.5, macro5D.tealInk, 'middle', '600'))
  p.push(macro5DTxt(424, 213, 'per point of π', 10.5, macro5D.tealInk, 'middle', '600'))
  // honesty note — shifted left clear of the units lines
  p.push(macro5DTxt(190, 216, 'read backward from the data — an estimate trail, not a pin', 10.5, macro5D.tealInk, 'middle', '600'))
  return macro5DSvg(480, 240, 'Solution figure: the reverse-engineering bridge — an observed cumulative gap of 6 point-years set over an observed disinflation of 4 points recovers a sacrifice ratio of 1.5, read backward from the data.', p.join(''))
}

/* ------------------------------------------------------------------ */
/* THE LESSON                                                          */
/* ------------------------------------------------------------------ */

export const lessonMacro5D: Lesson = {
  id: 'macro-sacrifice-ratio',
  number: '5.4',
  title: 'The Sacrifice Ratio',
  concepts: ['the sacrifice ratio', 'the adaptive ladder’s price tag', 'cold turkey versus gradualism', 'path independence', 'the credibility dividend', 'the overshoot hazard'],
  objectives: [
    'State the sacrifice-ratio definition and compute SR for a given register (gap point-years ÷ Δπ).',
    'Compute the total point-year cost of any disinflation as Δπ/β and the ratio as SR = 1/β.',
    'Run both timing paths — cold turkey and gradual — and verify they cost exactly the same (path independence).',
    'Explain the credibility dividend (SR = 0) and place honest paths inside the bound 0 ≤ SR ≤ 1/β.',
    'Diagnose the overshoot hazard and reverse-engineer an SR from an observed register (6/4 = 1.5).',
    'Report the Volcker register with honest labels: research-verified facts, literature estimates near 2-3.',
  ],
  prerequisites: ['macro-phillips-arithmetic'],
  sources: ['friedman-1968-aea', 'ncert-macro-income-determination'],
  blocks: [
    { kind: 'heading', text: 'The Price of Lower Inflation' },
    { kind: 'para', text: 'Here is a small scene about saving. You get pocket money each week. You want a big toy. So you make a plan: skip some treats, bank the difference. One plan skips one big treat each month. Another plan skips many tiny ones. Funny thing — both plans can buy the same toy. The treat money you gave up is the sacrifice. This lesson is about that kind of sacrifice, at national scale, with inflation playing the role of the treat.' },
    { kind: 'para', text: 'Lesson 5.3 built the Phillips ladder for you. Its one-line law: $\\pi = \\pi^e - \\beta\\,(u - u_N)$. Inflation π falls when unemployment u sits above the NAIRU $u_N$ — that is the non-accelerating-inflation rate of unemployment, the floor at 5 where π neither rises nor falls. The slope β = 2 prices the trade: each point-year of gap shaves 2 points off inflation. Hold u at 6 for a year and π drops 2. That arithmetic looked like magic in 5.3. It is not magic. It is a PURCHASE — every point of disinflation is bought with point-years of unemployment. Every purchase has a price tag. This lesson names the price tag.' },
    { kind: 'para', text: 'The plan of the lesson is short. First, a NAME for the cost: the sacrifice ratio. Second, the pinned bill: our world pays 2 point-years for 4 points of disinflation — a ratio of 0.5. Third, the surprise: pay fast or pay slow, the total comes out the SAME — a small theorem with a big exam shadow. Fourth, the dream: what if belief alone could delete the bill? Fifth, the hazards: overshoots, and the honesty of estimates. Last, the history: the Volcker register, with every fact research-verified and every estimate labelled as an estimate.' },
    { kind: 'terms', items: [
      { term: 'Point-year', def: 'one year of a one-point unemployment gap — the unit the bill is written in. Unemployment at 7 for one year against a NAIRU of 5 is 2 point-years.' },
      { term: 'The sacrifice ratio (SR)', def: 'the cumulative unemployment-gap point-years ÷ the total disinflation Δπ in points: the output pain per point of price relief.' },
      { term: 'Cold turkey', def: 'disinflation in one hard push: hold unemployment high for a short time and take all of Δπ at once.' },
      { term: 'Gradualism', def: 'disinflation in small steps: hold unemployment mildly high for longer and take Δπ a slice at a time.' },
    ] },
    { kind: 'heading', text: 'Naming the Price Tag' },
    { kind: 'para', text: 'Meet the unit first. A point-year is one year of a one-point unemployment gap. Unemployment at 7 against a NAIRU of 5, held for one year: that is 2 point-years. Two years at 6: that is 1 + 1 = 2 point-years. The gap (u − u_N) is the depth. The year is the duration. Multiply depth by duration, then add up the years. That is the whole unit — labor idled below full strength, counted year by year, in one number.' },
    { kind: 'para', text: 'Now the ratio. A disinflation has two sizes. The BILL: how many point-years the gap stayed open. The PURCHASE: how many points of π came down. The sacrifice ratio divides the two. It answers one question: for each point of disinflation, how many point-years did we pay? A ratio of 0.5 says: half a point-year per point. A ratio of 2 says: two point-years per point — four times dearer. Keep the two sizes apart and the definition takes care of itself.' },
    { kind: 'callout', tone: 'definition', title: 'The sacrifice ratio, formalized', text: 'The sacrifice ratio is said to be the ratio of the cumulative unemployment-gap point-years to the total disinflation achieved, measured in points: $\\text{SR} = \\sum_t (u_t - u_N) \\div (\\pi_0 - \\pi_T)$. The numerator is the bill — every point of gap, every year it stayed open. The denominator Δπ is the purchase — the inflation points removed. In five-year-old words: count all the years the economy worked below full strength, add them up, then divide by how many points of price-rise you got rid of. That one number is the price tag of lower inflation.' },
    { kind: 'formula', name: 'The sacrifice ratio (definition)', latex: '\\text{SR} = \\frac{\\sum_t (u_t - u_N)}{\\pi_0 - \\pi_T}', note: 'cumulative unemployment-gap point-years over total disinflation in points. Gap 2 over Δπ 4 gives SR = 2/4 = 0.5 in the pinned world.' },
    { kind: 'figure', caption: 'Figure 1 · The definition register: the bill (2 cumulative gap point-years) set over the purchase (Δπ = 4 points) — the ratio reads SR = 0.5, half a point-year per point of disinflation.', svg: macro5DFig1() },
    { kind: 'para', text: 'Figure 1 draws the register as a fraction. Top bar: the bill — 2 point-years of gap. Bottom bar: the purchase — 4 points of π. The ratio 2/4 = 0.5 is the exchange rate between them. Two reading rules keep you honest. One: the units are point-years over points — a RATE, not a total, so always quote it per point. Two: the denominator is the whole disinflation ACHIEVED, not the years it took. Quiz options love to swap those two, and the swap always scores zero.' },
    { kind: 'heading', text: 'The Pinned World — the Bill Computed' },
    { kind: 'para', text: 'Set the pinned stage, carried from lesson 5.3. The curve: $\\pi = \\pi^e - \\beta\\,(u - u_N)$ with β = 2 and $u_N$ = 5. The task: take inflation from π₀ = 8 down to π_T = 4 — a Δπ of 4 points. Expectations adapt each year: πᵉ this year is π last year. That is the ladder’s engine. Nothing else is assumed. The question: what does the 4-point purchase cost in point-years?' },
    { kind: 'derivation', title: 'The bill, straight from the curve', statement: 'From the Phillips curve to the point-year bill: why the cost is Δπ/β = 2 before any path is chosen.', steps: [
      { label: 'Start at the curve', formula: '\\pi_t = \\pi^e_t - \\beta\\,(u_t - u_N)', explanation: 'the expectations-graded Phillips curve of lesson 5.3, with β = 2 and u_N = 5 here.' },
      { label: 'Adapt expectations one year at a time', formula: '\\pi^e_t = \\pi_{t-1}', explanation: 'adaptive expectations: this year’s expected inflation is last year’s actual inflation — the ladder’s rung.' },
      { label: 'Price one year of gap', formula: '\\pi_{t-1} - \\pi_t = \\beta\\,(u_t - u_N)', explanation: 'each year’s disinflation equals β times that year’s gap: one point-year buys 2 points of π here.' },
      { label: 'Sum over the whole episode', formula: '\\sum_t (\\pi_{t-1} - \\pi_t) = \\pi_0 - \\pi_T = \\beta \\sum_t (u_t - u_N)', explanation: 'the telescoping sum: total disinflation equals β times the total gap point-years — the path’s shape never entered.' },
      { label: 'Solve for the bill', formula: '\\sum_t (u_t - u_N) = \\frac{\\pi_0 - \\pi_T}{\\beta} = \\frac{8 - 4}{2} = 2', explanation: 'the bill in point-years: Δπ ÷ β — fixed before any timing is chosen.' },
    ], result: '\\text{total cost} = \\frac{\\Delta\\pi}{\\beta} = \\frac{4}{2} = 2 \\text{ point-years}, \\quad \\text{SR} = \\frac{2}{4} = 0.5' },
    { kind: 'para', text: 'Read the bill aloud. Two point-years. That is one year of unemployment at 7, or two years at 6 — the ledger does not yet care which. Each point-year buys 2 points of π, because β = 2, so 2 point-years buy exactly the 4 points ordered. No waste, no slack — the pinned path is honest. The ratio then reads off the register: SR = 2/4 = 0.5. Half a point-year per point of disinflation. Say that sentence twice; most of this lesson is that sentence wearing different clothes.' },
    { kind: 'callout', tone: 'insight', title: 'The ratio is an exchange rate', text: 'Treat SR like a currency quote. It converts pain into price relief: 0.5 point-years per point. Change the currency — a flatter curve, β = 1 — and the quote doubles to 1: the same disinflation costs twice the idling. Change nothing but the schedule — fast or slow — and the quote does NOT move; that is the theorem waiting two sections ahead. So keep two numbers apart in your head: the BILL (Δπ/β = 2 point-years) and the QUOTE (bill ÷ purchase = 0.5). Exams ask for both, and conflating them is the classic mark-loser.' },
    { kind: 'heading', text: 'Cold Turkey versus Gradualism' },
    { kind: 'para', text: 'Two diets, same weight loss. The crash diet: skip everything, suffer hard, finish fast. The steady diet: skip a little, suffer mildly, finish slow. Economists have kitchen names for the two timing plans. Cold turkey: take the whole disinflation in one hard push. Gradualism: take it a slice at a time. Both start at π₀ = 8 and must land at π_T = 4. The pinned world now prices both menus, line by line.' },
    { kind: 'para', text: 'Cold turkey first. Jump unemployment to u = 7 and hold it one year. The gap is 7 − 5 = 2 point-years, all in one year. The pricing: π = πᵉ − β·gap = 8 − 2 × 2 = 4. The target lands AT ONCE. One nasty year, then done: the bill reads 2 point-years, the ratio 2/4 = 0.5.' },
    { kind: 'para', text: 'Gradualism next. Hold unemployment at u = 6 for two years. Year 1: expectations are πᵉ = 8, the gap is 1, so π = 8 − 2 × 1 = 6. Year 2: expectations adapt down to 6, the gap is again 1, so π = 6 − 2 = 4. Two gentle years instead of one hard one. The bill: 1 + 1 = 2 point-years. The ratio: 2/4 = 0.5 — the SAME number.' },
    { kind: 'table', caption: 'The two-paths census of the pinned world (β = 2, u_N = 5) — every cell re-solvable from the curve π = πᵉ − β(u − u_N)', head: ['Path', 'u held at', 'Gap per year', 'π path', 'Years', 'Total gap', 'SR'], rows: [
      ['Cold turkey', '7', '2', '8 → 4', '1', '2 point-years', '0.5'],
      ['Gradualism', '6', '1', '8 → 6 → 4', '2', '1 + 1 = 2 point-years', '0.5'],
      ['Believed announcement', '5', '0', '8 → 4 (instant)', '0', '0 point-years', '0'],
      ['Overshoot (u = 9)', '9', '4', '8 → 0', '1', '4 point-years', '0.5 by the formula — but 4 points past the target'],
    ] },
    { kind: 'figure', caption: 'Figure 2 · The two timing profiles: cold turkey pays gap 2 in one year (u = 7); gradualism pays gaps 1 + 1 across two years (u = 6). Both bills read exactly 2 point-years — path independence, drawn.', svg: macro5DFig2() },
    { kind: 'para', text: 'Figure 2 is the lesson’s punchline in pictures. The left bar is tall and single: 2 point-years, one year, over fast. The right bars are short and doubled: 1 + 1, two years, over slow. Trace the dashed line at the 2 level — both menus reach it. The π paths differ (8 → 4 versus 8 → 6 → 4). The totals do not. That is what the census table above shows cell by cell, and what the theorem now states once and for all.' },
    { kind: 'callout', tone: 'theorem', title: 'Path independence — the same bill either way', text: 'Theorem (linear Phillips curve, adaptive expectations): every honest disinflation path from π₀ = 8 to π_T = 4 pays exactly Δπ/β = 2 point-years, so SR = 1/β = 0.5 REGARDLESS of timing. The intermediate terms cancel when you sum the curve year by year — the path’s shape never enters the bill. In five-year-old words: however you slice the treat-skipping, the skipped treats add to the same heap. Only the SCHEDULE differs: front-loaded pain or spread pain.' },
    { kind: 'para', text: 'So what DOES the policymaker choose, if the total is fixed? Timing. Cold turkey concentrates the pain: one very hard year, and the sooner the credibility conversation can begin. Gradualism spreads it: two milder years, gentler on jobs each year, longer in total. The bill cannot rank them — 2 versus 2. Ranking them takes values the model does not carry: how much unemployment hurts, how politics bears a hard year, how expectations might respond to resolve. What the model CAN say — and this is the exam point — is that no honest timing beats Δπ/β. The schedule debate is real, but it is a debate about the calendar, not about the total.' },
    { kind: 'derivation', title: 'The theorem SR = 1/β', statement: 'Why every honest path pays Δπ/β — and the ratio collapses to 1/β.', steps: [
      { label: 'Take any honest path', formula: '\\sum_t (u_t - u_N) = \\sum_t \\frac{\\pi_{t-1} - \\pi_t}{\\beta}', explanation: 'rearrange the one-year pricing: each year’s gap is that year’s disinflation divided by β.' },
      { label: 'Telescope the sum', formula: '\\sum_t (\\pi_{t-1} - \\pi_t) = \\pi_0 - \\pi_T = \\Delta\\pi', explanation: 'every intermediate inflation level cancels — only the endpoints survive, so the path’s shape never enters.' },
      { label: 'Read the bill', formula: '\\sum_t (u_t - u_N) = \\frac{\\Delta\\pi}{\\beta}', explanation: 'the point-year cost is Δπ/β for ANY path — cold turkey and gradualism are just two costumes on this one line.' },
      { label: 'Divide by the purchase', formula: '\\text{SR} = \\frac{1}{\\Delta\\pi} \\cdot \\frac{\\Delta\\pi}{\\beta} = \\frac{1}{\\beta}', explanation: 'the ratio collapses to 1/β: 1/2 = 0.5 here, whatever the timing.' },
      { label: 'Locate the ends', formula: '0 \\le \\text{SR} \\le \\frac{1}{\\beta}', explanation: 'full credibility removes the gap (SR = 0, next section); full adaptation with no overshoot caps the ratio at 1/β.' },
    ], result: '\\text{SR} = \\frac{1}{\\beta} = \\frac{1}{2} = 0.5 \\quad \\text{(path-independent)}' },
    { kind: 'heading', text: 'The Credibility Dividend' },
    { kind: 'para', text: 'Now the dream scenario. Remember WHY the gap must open at all: inflation keeps going because people EXPECT it. Workers demand raises to match πᵉ. Firms raise prices to match πᵉ. Expectations are the engine that makes disinflation cost jobs. So ask a child’s question: what if everyone simply BELIEVED the announcement? The central bank says: inflation will be 4 from now on. And everyone believes it — at once.' },
    { kind: 'para', text: 'Watch the ladder collapse. With belief, πᵉ drops to 4 immediately — no waiting for adaptation. The curve becomes π = 4 − 2(u − 5). Put unemployment at 5, the NAIRU floor: the gap term vanishes and π = 4. The target lands with ZERO gap. The bill: 0 point-years. The ratio: SR = 0/4 = 0. Disinflation, free. That is the credibility dividend: the announcement, if believed, deletes the bill.' },
    { kind: 'formula', name: 'The total cost of disinflation', latex: '\\sum_t (u_t - u_N) = \\frac{\\Delta\\pi}{\\beta}', note: 'the point-year bill: 4/2 = 2 point-years for the pinned 8 → 4 world — the same total for cold turkey and gradualism alike.' },
    { kind: 'callout', tone: 'insight', title: 'The credibility dividend — an argument, not a promise', text: 'The dividend is REAL inside the model: believed announcements move πᵉ before the gap opens, and SR = 0 sits at the bottom of the bound 0 ≤ SR ≤ 1/β. It is also the hardest number to collect in practice: expectations in our pinned world ADAPT — πᵉ falls only after π falls — so the dividend needs belief the announcement has not yet earned. That is why central banks court credibility, publish targets, and guard their word: belief is the one input that lowers the bill without raising unemployment. Named honestly: this is the argument for credibility, not a promise that it always pays.' },
    { kind: 'figure', caption: 'Figure 3 · The credibility dividend: the believed announcement sits at SR = 0 on the baseline; the adaptive world pays the full 0.5 and rests on the bound — the interval 0 ≤ SR ≤ 1/β between them.', svg: macro5DFig3() },
    { kind: 'para', text: 'Figure 3 shows the two outcomes on one ruler. Left: a zero marker — the believed announcement, the bill deleted, unemployment never leaving 5. Right: the full bar at 0.5 — the adaptive world, the gaps paid. The dashed line above marks the bound 1/β = 0.5: the most an honest adaptive path can charge. Real episodes live BETWEEN the markers — some belief, some adaptation, some gap. The bound is the exam skeleton: 0 at the floor, 1/β at the ceiling, the pinned world sitting exactly on the ceiling.' },
    { kind: 'formula', name: 'The credibility bound', latex: '0 \\le \\text{SR} \\le \\frac{1}{\\beta}', note: '0 when the announcement is believed (πᵉ jumps to the target, gap 0); 1/β = 0.5 when expectations adapt every year and the path never overshoots.' },
    { kind: 'heading', text: 'The Hazards — Overshoots, Backwards Reads and Honest Estimates' },
    { kind: 'para', text: 'Two ways a clean bill goes wrong. First, squeeze TOO hard. Cold turkey at u = 7 was exactly right: gap 2, π lands 4, target hit. Now imagine the eager version: unemployment shoved to u = 9. The gap is 9 − 5 = 4 point-years. The pricing: π = 8 − 2 × 4 = 0. Zero inflation. The target was 4 — you landed FOUR POINTS BELOW it. Four point-years were spent on disinflation nobody ordered. Overkill has a price tag too, and the ledger charges it in full.' },
    { kind: 'callout', tone: 'warn', title: 'The overshoot hazard — and how the ratio flatters it', text: 'Cold turkey at u = 9 lands π at 0, four points below the ordered target of 4 — pure overkill. Worse, the ratio barely notices: the register reads gap 4 over Δπ 8 = 0.5, the SAME ratio as the honest path, because the formula divides by whatever disinflation you HAPPENED to achieve, including the 4 points nobody wanted. The moral: a good-looking SR does not certify a good policy. Always check the LANDING against the target before reading the ratio — a target met is a register closed; a target overshot is point-years burned. Never let the eager version of a policy charge itself to the patient.' },
    { kind: 'para', text: 'Second hazard: reading the ratio BACKWARD. So far we priced plans before acting. History runs the other way — you observe an episode, and want its price tag. The definition runs both directions. Suppose the record shows a cumulative gap of 6 point-years and a disinflation of Δπ = 4. Then SR = 6/4 = 1.5. One and a half point-years per point of disinflation — three times dearer than our β = 2 textbook world, where the same 4 points cost 2 point-years. That gap between observed and promised ratios is where real macroeconomics lives: expectations that adapted slower, curves that shifted, policies that overshot. The number 1.5 is a measure of how the world departed from the clean ladder.' },
    { kind: 'para', text: 'Now the register that made this lesson famous. The United States, 1980-1983: the Volcker disinflation. Research-verified facts first, exactly as measured: US CPI inflation ran 13.5% in 1980 (annual average) and 3.2% by 1983 — a Δπ of 10.3 points. Unemployment peaked at 10.8% in December 1982. Those are the measured facts. What is the sacrifice ratio for that episode? That is an ESTIMATE, and honest textbooks label it as one: the literature’s estimates for this episode cluster near 2-3, and one careful accounting — Blinder’s 1980-84 arithmetic, as cited in Ball (1993, NBER working paper 4306) — prices it at 2.1. Compare the registers: our pinned model world says 0.5 at β = 2; the US episode’s estimates say 2-3. Different worlds, different bills — and the difference is REAL information about how much dearer disinflation is when expectations adapt stubbornly.' },
    { kind: 'figure', caption: 'Figure 4 · The Volcker register: CPI inflation 13.5% (1980) → 3.2% (1983), Δπ = 10.3 points; unemployment peak 10.8% (December 1982); sacrifice-ratio ESTIMATES near 2-3 (Blinder’s accounting 2.1), labelled as estimates — never presented as pins.', svg: macro5DFig4() },
    { kind: 'callout', tone: 'warn', title: 'Estimates are not pins', text: 'Two registers live in this lesson and they must never be mixed. The MODEL register: SR = 1/β = 0.5 — pinned, exact, derivable, true by construction inside the Phillips world. The HISTORY register: the Volcker episode’s SR near 2-3 — an ESTIMATE, sensitive to the gap window, the price index, the start and end dates the analyst chooses. Writing “the sacrifice ratio is 0.5” about the US 1980s would be false; writing “the model says 2-3” would be equally false. Keep the labels welded on: facts are research-verified, estimates are estimates, and the model’s 0.5 is a statement about the pinned world, not about 1983.' },
    { kind: 'callout', tone: 'historical', title: 'Friedman’s warning, and the price that proved it', text: 'The cost you just priced has a birthday argument. Milton Friedman’s 1968 AEA presidential address argued there is no long-run menu on the Phillips curve: try to hold unemployment below the NAIRU and expectations adjust, erasing the trade — the LRPC of lesson 5.3 is his legacy. The same logic cut the other way: expectations ADAPT, so disinflation cannot be costless either — the bill Δπ/β must actually be paid. The Volcker episode (CPI 13.5% in 1980 → 3.2% in 1983, unemployment peaking at 10.8% in December 1982, research-verified) is the register in which economists have read that bill ever since, with estimates near 2-3. The lesson’s sources — Friedman (1968) and the NCERT income-determination chapters — carry exactly this arc: expectations rule the trade, and the trade has a price.' },
    { kind: 'heading', text: 'The Exam Corner and the Chapter Close' },
    { kind: 'callout', tone: 'exam', title: 'The exam corner', text: 'The muscle numbers, exam-style (CUET economics, UGC-NET Economics unit 2, IES, A-Level/IB economics): the definition SR = gap point-years ÷ Δπ; the bill Δπ/β = 2 for the pinned world; the ratio SR = 1/β = 0.5; cold turkey (u = 7, gap 2, π lands 4 in one year); gradualism (u = 6, gaps 1 + 1, π 8 → 6 → 4); the credibility receipt SR = 0; the overshoot receipt (u = 9 → π = 0, four below target); the reverse-engineering 6/4 = 1.5; the Volcker register 13.5 → 3.2 with Δπ = 10.3 and peak 10.8 (Dec 1982), estimates near 2-3 labelled as estimates. One-line proofs earn full marks: state the curve, telescope the sum, divide by Δπ. If an answer quotes SR without naming the numerator’s units (point-years), the marker will find you.' },
    { kind: 'formula', name: 'The reverse-engineering bridge', latex: '\\text{SR} = \\frac{\\text{observed gap point-years}}{\\text{observed } \\Delta\\pi}', note: 'the definition read backward: an observed gap of 6 over an observed Δπ of 4 recovers SR = 1.5 — a measurement of how far the episode sat from the β = 2 promise of 0.5.' },
    { kind: 'terms', items: [
      { term: 'The sacrifice ratio', def: 'SR: cumulative unemployment-gap point-years ÷ total disinflation Δπ in points — the output pain per point of price relief. Pinned world: 2/4 = 0.5.' },
      { term: 'Point-year', def: 'one year of a one-point gap: u at 7 against u_N = 5 for one year is 2 point-years. The bill’s unit.' },
      { term: 'NAIRU (u_N)', def: 'the non-accelerating-inflation rate of unemployment — 5 here. Below it π rises; above it π falls; at it π holds steady (carried from 5.3).' },
      { term: 'Cold turkey', def: 'the whole disinflation in one push: u = 7 for one year, gap 2, π lands 4 at once. Pain front-loaded.' },
      { term: 'Gradualism', def: 'the disinflation in slices: u = 6 for two years, gaps 1 + 1, π 8 → 6 → 4. Pain spread.' },
      { term: 'Path independence', def: 'the theorem that every honest path pays Δπ/β point-years: timing changes the schedule, never the bill. SR = 1/β = 0.5 either way.' },
      { term: 'The credibility dividend', def: 'the SR = 0 case: believed announcements drop πᵉ to the target at once, the gap never opens. An argument central banks court, not a promise they extract.' },
      { term: 'The overshoot hazard', def: 'squeezing past the target: u = 9 lands π at 0, four points below the ordered 4 — point-years spent on disinflation nobody bought, with the ratio none the wiser.' },
    ] },
    { kind: 'example', title: 'Worked example — the reverse-engineering bridge', steps: [
      'State the observation: an episode shows a cumulative gap of 6 point-years and a disinflation of Δπ = 4.',
      'Split: the definition runs both ways — SR = gap ÷ Δπ.',
      'Take: SR = 6/4 = 1.5 point-years per point of disinflation.',
      'Now: compare with the theorem world — β = 2 prices this purchase at SR = 0.5, so the observed path was three times dearer: 6 point-years for what the clean ladder would have done with 2.',
      'Check: multiply back — 1.5 × 4 = 6 point-years; the register closes exactly.',
      'Hence SR = 1.5: the observed trade carried an honest label of “dearer than the model” — expectations adapted slower or the curve shifted; the ratio measured the departure.',
    ], answer: 'SR = 6/4 = 1.5', figures: [{ caption: 'The reverse-engineering bridge: the observed gap 6 set over the observed Δπ 4 recovers SR = 1.5 — read backward from the data.', svg: macro5DSF3() }] },
    { kind: 'para', text: 'One closing look back at the chapter, because this lesson closes it. Chapter 5 assembled the whole demand-and-supply register of the macroeconomy, blade by blade. Lesson 5.1 built the AD curve itself — IS and LM chained across price levels into Y = 1800 + 1000/P. Lesson 5.2 graded the supply side — SRAS, the Keynesian floor, the classical vertical at Y_FE = 3050, the gap 250. Lesson 5.3 priced inflation — the Phillips arithmetic, β = 2, the ladder, the vertical long run. And this lesson priced disinflation — the bill Δπ/β, the ratio 1/β, the dividend of belief, the hazard of overshooting, the honesty of estimates. Demand assembled, supply graded, inflation priced, disinflation costed. The register is complete: you can now trace a policy from the money market to the price level to the unemployment it costs, and put a number on every promise it makes.' },
    { kind: 'para', text: 'And a closing word about the number you will most want to quote. The sacrifice ratio travels well — policy speeches use it, exam boards love it, the Volcker register made it famous. Use it the way this lesson taught you: with its units (point-years per point), its register (model 0.5 versus estimated 2-3), and its limits (path independence holds only while the curve stays linear and expectations adapt; credibility can beat the bound; overshooting can fake it). A number quoted without its borders is a slogan. A number quoted with its borders is economics. You now own the borders.' },
    { kind: 'quiz', title: 'Self-check — the disinflation bill, read aloud', items: [
      {
        q: 'The sacrifice ratio measures',
        options: ['the number of years the disinflation took, counted in calendar time', 'the cumulative unemployment-gap point-years divided by the total disinflation Δπ in points', 'the total disinflation Δπ divided by the number of years taken', 'the change in the unemployment RATE from the start to the finish', 'the money cost of the central bank’s disinflation program'],
        answer: 1,
        explain: 'The definition: add up every point-year the gap (u − u_N) stayed open, then divide by the points of disinflation achieved — 2/4 = 0.5 in the pinned world. Option one counts calendar time, not gap depth; option three inverts the ratio (it answers points per year, not years per point); option four is a level change, never a cumulative bill; option five walks off the model entirely — this ratio is written in point-years, not money.',
      },
      {
        q: 'In a Phillips world with slope β = 2 and adaptive expectations, the path-independent sacrifice ratio is',
        options: ['0.5', '2', '1', '4', '0.25'],
        answer: 0,
        explain: 'The theorem: SR = 1/β = 1/2 = 0.5, and no honest timing can move it. Option two is β itself — the slope, not its reciprocal; option one would be the answer at β = 1; option four is the Δπ of the pinned world wearing the wrong hat; option five would need β = 4. The ratio is fixed by the slope — the path only fixes the schedule.',
      },
      {
        q: 'Cold turkey from π = 8 pins unemployment at u = 7 for one year (u_N = 5, β = 2). That year’s contribution to the sacrifice bill is',
        options: ['0 point-years — disinflation is free', '0.5 point-years', '1 point-year', '2 point-years — gap 2 held for 1 year', '4 point-years'],
        answer: 3,
        explain: 'The gap is u − u_N = 7 − 5 = 2, held for one year: 2 point-years, and it buys π = 8 − 2 × 2 = 4 — the whole job at once. Option one is the credibility dream, not the adaptive world; 0.5 is the RATIO, not the bill; 1 is the gradualist year’s gap; 4 is the overshooter’s gap at u = 9 — a different, costlier story.',
      },
      {
        q: 'The disinflation announcement is fully believed, so πᵉ drops to the target at once. The sacrifice ratio is',
        options: ['0.5 — the theorem still binds', '1', '2', '0.25', '0 — u never leaves 5, the gap never opens'],
        answer: 4,
        explain: 'Belief moves expectations before the gap can open: the curve becomes π = 4 − 2(u − 5), and at u = 5 inflation lands on 4 with zero gap — SR = 0. Option one is the adaptive world’s answer, the bound the dividend escapes; options two and four misprice the slope; option three is β, not a ratio. Honest label: this is the argument central banks court, not a promise they extract.',
      },
      {
        q: 'An observed episode shows a cumulative gap of 6 point-years and a disinflation of Δπ = 4. The sacrifice ratio is',
        options: ['0.5', '10', '1.5', '2', '24'],
        answer: 2,
        explain: 'Read backward: SR = gap ÷ Δπ = 6/4 = 1.5 point-years per point. Option one is the β = 2 textbook world — the observed episode is three times dearer, which is exactly the information the ratio carries; 10 is the Volcker Δπ wearing the wrong hat; 2 inverts the division (Δπ ÷ gap); 24 multiplies the register instead of dividing it.',
      },
    ] },
    { kind: 'exercises', title: 'Exercises — price the disinflation before you promise it', sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'State the sacrifice-ratio definition in words and in symbols, then apply it to the pinned register: cumulative gap 2 point-years over Δπ = 4.',
            solution: [
              'Split: the definition — SR is the cumulative unemployment-gap point-years ÷ the total disinflation Δπ in points.',
              'Take: the register — gap 2 point-years over Δπ 4 points.',
              'Now: divide — SR = 2/4 = 0.5 point-years per point.',
              'Hence SR = gap ÷ Δπ: the pinned world prices disinflation at 0.5 point-years per point.',
            ],
            answer: 'SR = cumulative gap point-years ÷ Δπ = 2/4 = 0.5',
          },
          {
            q: 'State the path-independence theorem SR = 1/β and evaluate it at β = 2. Then confirm it against the definition using the pinned register (gap 2, Δπ 4).',
            solution: [
              'Split: the theorem — with a linear Phillips curve and adaptive expectations, SR = 1/β.',
              'Take: β = 2, so SR = 1/2 = 0.5.',
              'Now: the definition agrees — the bill is Δπ/β = 4/2 = 2 point-years, and 2/4 = 0.5. Both routes land on the same number.',
              'Hence SR = 1/β = 0.5: the adaptive-expectations answer, whichever path is taken.',
            ],
            answer: 'SR = 1/β = 1/2 = 0.5',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Compute the total cost of the pinned disinflation (π₀ = 8 to π_T = 4, β = 2) in point-years, before any timing is chosen.',
            solution: [
              'Split: the bill formula — total gap point-years = Δπ/β.',
              'Take: Δπ = 8 − 4 = 4 and β = 2, so the bill is 4/2 = 2 point-years.',
              'Now: sanity — each point-year buys β = 2 points of disinflation, so 2 point-years buy exactly the 4 points ordered.',
              'Hence the total cost is 2 point-years, fixed before any path is picked.',
            ],
            answer: 'total cost = Δπ/β = 4/2 = 2 point-years',
          },
          {
            q: 'Cold turkey: the economy jumps to u = 7 and stays one year (u_N = 5, β = 2, inflation starts at 8). Verify the gap, the inflation landing, and the ratio.',
            solution: [
              'Split: the gap — u − u_N = 7 − 5 = 2 point-years, all in the single year.',
              'Take: the landing — π = πᵉ − β × gap = 8 − 2 × 2 = 4: the target reached at once.',
              'Now: the ratio — SR = 2/4 = 0.5.',
              'Hence cold turkey pays gap 2 in 1 year and lands π at 4, ratio 0.5.',
            ],
            answer: 'gap 2 in 1 year (u = 7); π lands 4 at once',
          },
          {
            q: 'Gradualism: hold u = 6 for two years (β = 2, inflation starts at 8). Verify each year’s inflation, the gaps, and the landing.',
            solution: [
              'Split: year 1 — expectations πᵉ = 8, gap 6 − 5 = 1, so π = 8 − 2 × 1 = 6.',
              'Take: year 2 — expectations adapt down to 6, gap 1 again, so π = 6 − 2 = 4: the target reached.',
              'Now: the bill — gaps 1 + 1 = 2 point-years across the two years.',
              'Hence gradualism pays 1 + 1 = 2 point-years and walks π 8 → 6 → 4.',
            ],
            answer: 'gaps 1 + 1 = 2 over 2 years; π 8 → 6 → 4',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Path independence: show that cold turkey (gap 2, one year) and gradualism (gaps 1 + 1, two years) cost exactly the same total, and state the ratio both ways.',
            solution: [
              'Split: the cold-turkey bill — one year of gap 2 = 2 point-years.',
              'Take: the gradualist bill — two years of gap 1: 1 + 1 = 2 point-years.',
              'Now: the totals match, and both divide by the same Δπ = 4 — SR = 2/4 = 0.5 either way.',
              'Check: the theorem said so in advance — SR = 1/β = 0.5 for every honest path.',
              'Hence both paths cost exactly 2 point-years: the timing changes, the bill does not.',
            ],
            answer: 'both paths cost exactly 2 — SR = 0.5 either way (path independence)',
          },
          {
            q: 'Credibility: the announcement is believed, so πᵉ drops to 4 at once. Show that u stays at 5, the gap is 0, and SR = 0.',
            solution: [
              'Split: the curve with the new expectation — π = 4 − 2(u − 5).',
              'Take: at u = 5 the gap term vanishes and π = 4 — the target with zero unemployment cost.',
              'Now: the register — gap 0 point-years over Δπ 4 gives SR = 0/4 = 0.',
              'Hence full credibility delivers SR = 0: belief deleted the bill.',
            ],
            answer: 'SR = 0 (u stays 5, gap 0, π lands 4 with belief)',
          },
          {
            q: 'Ladder arithmetic: walk the gradualist path year by year from π = 8 with u held at 6, and verify π reaches 4 in two years.',
            solution: [
              'Split: year 1 — expectations πᵉ = 8, gap 1, so π = 8 − 2 × 1 = 6.',
              'Take: year 2 — expectations adapt to 6, gap 1, so π = 6 − 2 × 1 = 4.',
              'Now: the steps read 8 → 6 → 4 — two points per year from one point of gap each year.',
              'Check: the bill 1 + 1 = 2 point-years matches Δπ/β = 4/2.',
              'Hence the ladder runs 8 → 6 → 4: the target in two years, gaps 1 + 1, total 2.',
            ],
            answer: 'π: 8 → 6 → 4; gaps 1 + 1; total 2 point-years',
            figures: [{ caption: 'The gradualist ladder: inflation steps down 8 → 6 → 4 at two points per rung, each rung priced at gap 1 × β 2.', svg: macro5DSF1() }],
          },
        ],
      },
      {
        level: 'L4',
        questions: [
          {
            q: 'The Volcker register (research-verified): US CPI inflation ran 13.5% in 1980 and 3.2% in 1983. Compute Δπ and state the unemployment peak with its date.',
            solution: [
              'Split: the disinflation — Δπ = 13.5 − 3.2 = 10.3 points.',
              'Take: the peak — unemployment reached 10.8% in December 1982 (a research-verified fact).',
              'Now: label discipline — these are measured facts; the sacrifice ratio OF this episode is an estimate, never a pin.',
              'Hence Δπ = 10.3 points with the unemployment peak 10.8% (Dec 1982): the register, honestly labelled.',
            ],
            answer: 'Δπ = 13.5 − 3.2 = 10.3 points (Volcker register)',
          },
          {
            q: 'Estimate honesty: what sacrifice-ratio values does the literature report for the Volcker episode, and why must they carry the estimate label rather than pin status?',
            solution: [
              'Split: the literature — estimates for this episode cluster near 2-3.',
              'Take: one accounting — Blinder’s 1980-84 arithmetic prices it at 2.1, as cited in Ball (1993, NBER working paper 4306).',
              'Now: the label — different analysts measure different gaps over different windows, so the number is an estimate; our pinned 0.5 lives in the model world, not in the US data.',
              'Hence estimates near 2-3 (Blinder’s accounting 2.1): reported as estimates, never as pins.',
            ],
            answer: 'estimates 2-3 — a research estimate, not a pin (Blinder 2.1 via Ball 1993)',
          },
          {
            q: 'Reverse-engineering: an observed episode shows a cumulative gap of 6 point-years and a disinflation of Δπ = 4. Recover SR and read what it says about the trade.',
            solution: [
              'Split: the definition run backward — SR = gap ÷ Δπ = 6/4.',
              'Take: SR = 1.5 — one and a half point-years per point of disinflation.',
              'Now: the reading — the β = 2 theorem world would charge 0.5, so this path bought 4 points with 6 point-years: three times dearer than the clean ladder.',
              'Hence SR = 6/4 = 1.5: the observed trade was far dearer than the β = 2 promise.',
            ],
            answer: 'SR = 6/4 = 1.5',
          },
        ],
      },
      {
        level: 'L5',
        questions: [
          {
            q: 'The overshoot: cold turkey jumps to u = 9 instead of 7 (β = 2, inflation starts at 8). Where does π land, and what was wasted?',
            solution: [
              'Split: the gap — u − u_N = 9 − 5 = 4 point-years in the single year.',
              'Take: the landing — π = 8 − 2 × 4 = 0: four points BELOW the ordered target of 4.',
              'Now: the waste — the extra 4 points of disinflation were never ordered; their point-years were spent for nothing, and the ratio (4/8 = 0.5) cannot see it.',
              'Hence u = 9 lands π at 0: overshoot — overkill four points below the 4 target.',
            ],
            answer: 'u = 9: π = 8 − 2 × 4 = 0 — below the 4 target (overshoot)',
            figures: [{ caption: 'The overshoot hazard: the gap-4 bar drives inflation from 8 to 0, four points below the dashed target of 4.', svg: macro5DSF2() }],
          },
          {
            q: 'Design trade-off: a policymaker must take inflation from 8 to 4. Compare the two honest timings and say what the choice between them is really about.',
            solution: [
              'Split: cold turkey — u = 7 for one year, gap 2, π lands 4 at once; pain front-loaded.',
              'Take: gradualism — u = 6 for two years, gaps 1 + 1, π 8 → 6 → 4; pain spread.',
              'Now: the theorem — both cost exactly 2 point-years (SR = 0.5), so the choice is about TIMING: how fast the pain arrives and how soon credibility can build, never about the total.',
              'Hence same total 2, different timing: the design trade-off is a schedule question, not a bill question.',
            ],
            answer: 'same total 2; different timing — 1 year of gap 2 vs 2 years of gap 1',
          },
        ],
      },
      {
        level: 'L6',
        questions: [
          {
            q: 'Prove SR = 1/β: start from π_t = πᵉ_t − β(u_t − u_N) with adaptive expectations πᵉ_t = π_(t−1), telescope the sum, and divide.',
            solution: [
              'Split: one year of gap — π_(t−1) − π_t = β(u_t − u_N), so each gap-year buys β points.',
              'Take: sum over the episode — the π terms telescope: π₀ − π_T = Δπ = β × Σ(u_t − u_N).',
              'Now: solve for the bill — Σ(u_t − u_N) = Δπ/β, whatever the path; divide by Δπ and the ratio is SR = (Δπ/β)/Δπ = 1/β.',
              'Check: at β = 2 this gives SR = 0.5, matching the pinned world’s 2/4.',
              'Hence SR = 1/β: the ratio is fixed by the slope, not by the path.',
            ],
            answer: 'SR = (Δπ/β)/Δπ = 1/β — path-independent by the linear PC + adaptive expectations',
          },
          {
            q: 'The bound: explain why 0 ≤ SR ≤ 1/β, locating each end of the interval, and place the pinned world and the credibility case inside it.',
            solution: [
              'Split: the upper end — with adaptive expectations every gap-year buys exactly β points, so no honest path beats Δπ/β: SR ≤ 1/β = 0.5.',
              'Take: the lower end — if the announcement is believed, πᵉ jumps to the target, the gap stays 0 and SR = 0.',
              'Now: place the cases — the pinned world sits on the ceiling (SR = 0.5, full adaptation); the believed announcement sits on the floor (SR = 0); observed episodes live between.',
              'Hence 0 ≤ SR ≤ 1/β: 0 at full credibility, 1/β at full adaptation.',
            ],
            answer: '0 ≤ SR ≤ 1/β — 0 at full credibility, 1/β at full adaptation',
          },
        ],
      },
    ] },
  ],
}
