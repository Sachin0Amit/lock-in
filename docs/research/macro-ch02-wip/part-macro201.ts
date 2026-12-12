import type { Lesson } from '../../../src/data/library/types'

/**
 * part-macro201.ts — part file for MACROECONOMICS lesson 2.1
 * "The Measures Census" (EXAM-GAP LANE RUN 13, seat 13-a, fast tier).
 *
 * The lesson: why money needs a census — barter's double-coincidence problem
 * resolved by the four functions of money; fiat money's law-and-trust base;
 * the RBI-style measures ladder M1 → M4 with the nested definition equations
 * and the liquidity-vs-size honesty; the high-powered money stack (currency +
 * bankers' deposits + other deposits with the RBI); the simple deposit
 * multiplier 1/rr and the refined money multiplier m = (1 + cr)/(cr + rr);
 * the two levers (cr up → m down; rr up → m down) and the H → M supply
 * arithmetic; the exam corner mapping CUET / UGC-NET / IES.
 *
 * Pinned numbers (recomputed in v-macro201.ts): census 400 + 350 + 10 →
 * M1 760; + 25 → M2 785; + 440 → M3 1,200; + 35 → M4 1,235; H = 380 + 60 +
 * 10 = 450; simple multiplier 1/0.10 = 10; m = 1.5/0.6 = 2.5; M = 2,500
 * from H = 1,000; levers 1.6/0.7 ≈ 2.286 and 1.5/0.7 ≈ 2.143.
 * Palette = macro2A (vivid warm table only); helpers prefixed macro2A so
 * sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (COMMON_SPEC warm-hue table — no blue/indigo)  */
/* ------------------------------------------------------------------ */
const macro2A = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff', inkOnPaper: '#1c1917', paper: '#fffdf5',
} as const
const macro2AFONT = 'system-ui, sans-serif'

/* ------------------------------------------------------------------ */
/* macro2A SVG helpers (plain text only inside <text> — no $, no TeX;  */
/* negatives use the Unicode minus U+2212; strokes >= 1.2)             */
/* ------------------------------------------------------------------ */
const r2A = (v: number): number => Math.round(v * 10) / 10

const macro2ASvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${r2A(w)} ${r2A(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${macro2AFONT}">${body}</svg>`

const macro2ATxt = (
  x: number, y: number, s: string,
  size = 12.5, color: string = macro2A.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${r2A(x)}" y="${r2A(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro2ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = macro2A.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r2A(x1)}" y1="${r2A(y1)}" x2="${r2A(x2)}" y2="${r2A(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro2ADot = (x: number, y: number, color: string = macro2A.ink, r = 3.4): string =>
  `<circle cx="${r2A(x)}" cy="${r2A(y)}" r="${r}" fill="${color}"/>`

const macro2ARect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${r2A(x)}" y="${r2A(y)}" width="${r2A(w)}" height="${r2A(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

/* arrow: line + solid triangular head at the target */
const macro2AArrow = (x1: number, y1: number, x2: number, y2: number, color: string = macro2A.conn, w = 2.2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hl = 8
  const hx = x2 - hl * Math.cos(ang)
  const hy = y2 - hl * Math.sin(ang)
  const px = 3.6 * Math.sin(ang)
  const py = -3.6 * Math.cos(ang)
  const head = `${r2A(x2)},${r2A(y2)} ${r2A(hx + px)},${r2A(hy + py)} ${r2A(hx - px)},${r2A(hy - py)}`
  return `<line x1="${r2A(x1)}" y1="${r2A(y1)}" x2="${r2A(hx)}" y2="${r2A(hy)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${head}" fill="${color}"/>`
}

/* pill: chip label with the pill width COMPUTED from the label */
const macro2APill = (x: number, y: number, label: string, color: string = macro2A.teal, size = 10, fill: string = macro2A.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return `<rect x="${r2A(x)}" y="${r2A(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${color}" stroke-width="1.6"/>` +
    `<text x="${r2A(x + w / 2)}" y="${r2A(y + h / 2 + size * 0.36)}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600">${label}</text>`
}

/* step-number badge: dark digit on a light disc, the disc RING carries the
   color; disc diameter 18 units (>= 10.5), digit font-size 11 (>= 10.5) */
const macro2ABadge = (cx: number, cy: number, digit: string, color: string = macro2A.mid): string =>
  `<circle cx="${r2A(cx)}" cy="${r2A(cy)}" r="9" fill="#fef3c7" stroke="${color}" stroke-width="2"/>` +
  `<text x="${r2A(cx)}" y="${r2A(cy + 3.9)}" font-size="11" fill="#1c1917" text-anchor="middle" font-weight="700">${digit}</text>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the barter-to-money doorway: double coincidence → four functions */
const macro2AFig1 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(macro2ARect(8, 8, 664, 344, macro2A.paper, macro2A.structure, 1.4, 10))
  p.push(macro2ATxt(340, 34, 'from barter’s double coincidence to the money doorway', 13, macro2A.ink, 'middle', '700'))
  // left panel — barter world
  p.push(macro2ARect(30, 60, 280, 250, macro2A.tintB, macro2A.conn, 2.2, 14))
  p.push(macro2ATxt(170, 86, 'BARTER WORLD', 11.5, macro2A.conn, 'middle', '700'))
  p.push(macro2ARect(55, 108, 100, 50, macro2A.white, macro2A.structure, 2, 8))
  p.push(macro2ATxt(105, 137, 'wheat farmer', 11.5, macro2A.ink))
  p.push(macro2ARect(185, 108, 100, 50, macro2A.white, macro2A.structure, 2, 8))
  p.push(macro2ATxt(235, 137, 'potter', 11.5, macro2A.ink))
  p.push(macro2AArrow(157, 120, 183, 120, macro2A.warn, 2))
  p.push(macro2AArrow(183, 146, 157, 146, macro2A.warn, 2))
  p.push(macro2ATxt(170, 192, 'double coincidence of wants:', 11.5, macro2A.warn, 'middle', '700'))
  p.push(macro2ATxt(170, 210, 'each trader must want exactly what', 11, macro2A.ink))
  p.push(macro2ATxt(170, 226, 'the other sells, at the same moment', 11, macro2A.ink))
  p.push(macro2ATxt(170, 256, 'trade collapses into luck and search', 11, macro2A.warn))
  p.push(macro2ATxt(170, 284, 'no common measure, no store of value', 11, macro2A.tealInk))
  // right panel — the money doorway
  p.push(macro2ARect(370, 60, 280, 250, macro2A.tintA, macro2A.structure, 2.2, 14))
  p.push(macro2ATxt(510, 86, 'THE MONEY DOORWAY', 11.5, macro2A.structure, 'middle', '700'))
  p.push(macro2ARect(395, 100, 230, 54, macro2A.white, macro2A.teal, 2, 8))
  p.push(macro2ATxt(510, 122, 'one accept-everywhere token', 11.5, macro2A.ink))
  p.push(macro2ATxt(510, 140, 'every trade now passes through it', 11, macro2A.tealInk))
  p.push(macro2APill(400, 170, '1 · medium of exchange', macro2A.structure, 10.5))
  p.push(macro2APill(400, 196, '2 · measure of value', macro2A.teal, 10.5))
  p.push(macro2APill(400, 222, '3 · standard of deferred payments', macro2A.conn, 10.5))
  p.push(macro2APill(400, 248, '4 · store of value', macro2A.accent, 10.5))
  // arrow between panels
  p.push(macro2AArrow(314, 185, 366, 185, macro2A.structure, 2.6))
  // bottom caption
  p.push(macro2ATxt(340, 336, 'the invention of money closes the coincidence gap and opens the four-function doorway', 11, macro2A.ink))
  return macro2ASvg(680, 360, aria, p.join(''))
}

/* F2 — the M1→M4 nesting ladder: liquidity decays rightward, size grows */
const macro2AFig2 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(macro2ARect(8, 8, 664, 344, macro2A.paper, macro2A.structure, 1.4, 10))
  p.push(macro2ATxt(340, 34, 'the measures ladder: four nested rings around one core', 13, macro2A.ink, 'middle', '700'))
  // liquidity strip
  p.push(macro2ATxt(340, 66, 'liquidity decays to the right — M1 the most liquid, M4 the least', 11, macro2A.accent, 'middle', '700'))
  p.push(macro2AArrow(620, 76, 60, 76, macro2A.accent, 2.4))
  // nested boxes, M4 outermost
  p.push(macro2ARect(40, 92, 600, 198, macro2A.tintB, macro2A.accent, 2.2, 12))
  p.push(macro2ATxt(340, 110, 'M4 = M3 + total post-office deposits (excluding NSCs)', 11, macro2A.accent, 'middle', '700'))
  p.push(macro2ARect(70, 117, 540, 148, macro2A.tintA, macro2A.conn, 2.2, 10))
  p.push(macro2ATxt(340, 135, 'M3 = M1 + time deposits with commercial banks', 11, macro2A.conn, 'middle', '700'))
  p.push(macro2ARect(100, 142, 480, 98, macro2A.white, macro2A.mid, 2.2, 8))
  p.push(macro2ATxt(340, 160, 'M2 = M1 + post-office savings deposits', 11, macro2A.mid, 'middle', '700'))
  p.push(macro2ARect(130, 167, 420, 48, macro2A.paper, macro2A.structure, 2.4, 8))
  p.push(macro2ATxt(340, 185, 'M1 = currency with the public + demand deposits', 11, macro2A.structure, 'middle', '700'))
  p.push(macro2ATxt(340, 201, '+ other deposits with the RBI', 11, macro2A.ink))
  // size strip
  p.push(macro2ATxt(340, 306, 'size grows to the right — the same census counted on a wider ring', 11, macro2A.ink, 'middle', '700'))
  p.push(macro2AArrow(60, 314, 620, 314, macro2A.structure, 2.4))
  p.push(macro2ATxt(340, 336, 'size order: M4 1,235 > M3 1,200 > M2 785 > M1 760', 11, macro2A.tealInk, 'middle', '700'))
  return macro2ASvg(680, 360, aria, p.join(''))
}

/* F3 — the high-powered money stack: three slabs summing to 450 */
const macro2AFig3 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(macro2ARect(8, 8, 544, 324, macro2A.paper, macro2A.structure, 1.4, 10))
  p.push(macro2ATxt(280, 34, 'the high-powered money stack: three slabs, one base', 13, macro2A.ink, 'middle', '700'))
  // the three slabs
  p.push(macro2ARect(60, 70, 300, 70, macro2A.white, macro2A.structure, 2.4, 8))
  p.push(macro2ATxt(210, 96, 'currency in circulation', 12, macro2A.ink))
  p.push(macro2ATxt(210, 118, '380', 14, macro2A.accent, 'middle', '700'))
  p.push(macro2ARect(60, 150, 300, 70, macro2A.white, macro2A.teal, 2.4, 8))
  p.push(macro2ATxt(210, 176, 'bankers’ deposits with the RBI', 12, macro2A.ink))
  p.push(macro2ATxt(210, 198, '60', 14, macro2A.accent, 'middle', '700'))
  p.push(macro2ARect(60, 230, 300, 70, macro2A.white, macro2A.mid, 2.4, 8))
  p.push(macro2ATxt(210, 256, 'other deposits with the RBI', 12, macro2A.ink))
  p.push(macro2ATxt(210, 278, '10', 14, macro2A.accent, 'middle', '700'))
  // joiners outside the slabs
  p.push(macro2ATxt(374, 148, '+', 14, macro2A.conn, 'middle', '700'))
  p.push(macro2ATxt(374, 228, '+', 14, macro2A.conn, 'middle', '700'))
  p.push(macro2ATxt(382, 184, '=', 16, macro2A.ink, 'middle', '700'))
  // the base plate
  p.push(macro2ARect(400, 130, 130, 90, macro2A.tintA, macro2A.accent, 2.4, 10))
  p.push(macro2ATxt(465, 160, 'H', 13, macro2A.ink, 'middle', '700'))
  p.push(macro2ATxt(465, 184, '450', 16, macro2A.accent, 'middle', '700'))
  p.push(macro2ATxt(465, 240, 'the banking system’s base', 10.5, macro2A.ink))
  p.push(macro2ATxt(280, 316, 'H is also called reserve money or the monetary base', 11, macro2A.ink))
  return macro2ASvg(560, 340, aria, p.join(''))
}

/* F4 — the multiplier engine: H in, rr and cr gear the ratio, M out */
const macro2AFig4 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(macro2ARect(8, 8, 664, 314, macro2A.paper, macro2A.structure, 1.4, 10))
  p.push(macro2ATxt(340, 34, 'the multiplier engine: H in, two gears set, M out', 13, macro2A.ink, 'middle', '700'))
  // input box
  p.push(macro2ARect(40, 110, 130, 70, macro2A.white, macro2A.structure, 2.4, 8))
  p.push(macro2ATxt(105, 138, 'H', 13, macro2A.ink, 'middle', '700'))
  p.push(macro2ATxt(105, 160, '1,000', 14, macro2A.accent, 'middle', '700'))
  p.push(macro2ATxt(105, 202, 'high-powered money', 10.5, macro2A.ink))
  // the two gears
  p.push(`<circle cx="300" cy="145" r="34" fill="${macro2A.tintA}" stroke="${macro2A.conn}" stroke-width="2.4"/>`)
  p.push(macro2ATxt(300, 140, 'rr', 12, macro2A.ink, 'middle', '700'))
  p.push(macro2ATxt(300, 160, '0.10', 12, macro2A.conn, 'middle', '700'))
  p.push(`<circle cx="395" cy="145" r="34" fill="${macro2A.tintA}" stroke="${macro2A.conn}" stroke-width="2.4"/>`)
  p.push(macro2ATxt(395, 140, 'cr', 12, macro2A.ink, 'middle', '700'))
  p.push(macro2ATxt(395, 160, '0.5', 12, macro2A.conn, 'middle', '700'))
  p.push(macro2ATxt(347, 205, 'the two gears of the engine', 10.5, macro2A.ink))
  // output box
  p.push(macro2ARect(510, 110, 130, 70, macro2A.white, macro2A.accent, 2.4, 8))
  p.push(macro2ATxt(575, 138, 'M', 13, macro2A.ink, 'middle', '700'))
  p.push(macro2ATxt(575, 160, '2,500', 14, macro2A.accent, 'middle', '700'))
  p.push(macro2ATxt(575, 202, 'money supply', 10.5, macro2A.ink))
  // flow arrows
  p.push(macro2AArrow(172, 145, 263, 145, macro2A.teal, 2.4))
  p.push(macro2ATxt(218, 132, 'the base enters', 10.5, macro2A.tealInk))
  p.push(macro2AArrow(432, 145, 507, 145, macro2A.teal, 2.4))
  p.push(macro2ATxt(470, 132, 'money exits', 10.5, macro2A.tealInk))
  // the arithmetic chip
  p.push(macro2ATxt(340, 250, 'm = (1 + cr) / (cr + rr) = 1.5 / 0.6 = 2.5', 12, macro2A.ink, 'middle', '700'))
  p.push(macro2ATxt(340, 288, 'gears set and steady: cr and rr assumed fixed through the run', 10.5, macro2A.ink))
  return macro2ASvg(680, 330, aria, p.join(''))
}

/* F5 — the two-lever map: cr on the x-axis, rr on the y-axis, m falling both ways */
const macro2AFig5 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(macro2ARect(8, 8, 664, 344, macro2A.paper, macro2A.structure, 1.4, 10))
  p.push(macro2ATxt(360, 30, 'the two-lever map: m falls when either lever rises', 13, macro2A.ink, 'middle', '700'))
  // axes
  p.push(macro2ALine(100, 280, 620, 280, macro2A.ink, 2.2))
  p.push(macro2ALine(100, 280, 100, 60, macro2A.ink, 2.2))
  p.push(macro2ATxt(100, 48, 'rr (reserve ratio)', 11.5, macro2A.ink, 'start', '700'))
  p.push(macro2ATxt(360, 306, 'cr (currency–deposit ratio)', 11.5, macro2A.ink, 'middle', '700'))
  // ticks
  p.push(macro2ATxt(200, 300, '0.5', 10.5, macro2A.ink))
  p.push(macro2ATxt(500, 300, '0.6', 10.5, macro2A.ink))
  p.push(macro2ATxt(88, 250, '0.1', 10.5, macro2A.ink, 'end'))
  p.push(macro2ATxt(88, 130, '0.2', 10.5, macro2A.ink, 'end'))
  // pinned points and chips
  p.push(macro2ADot(200, 250, macro2A.structure, 4.5))
  p.push(macro2APill(215, 230, 'm = 2.5', macro2A.structure, 10.5))
  p.push(macro2ATxt(200, 268, 'cr 0.5, rr 0.1', 10.5, macro2A.ink))
  p.push(macro2ADot(500, 250, macro2A.conn, 4.5))
  p.push(macro2APill(515, 230, 'm ≈ 2.286', macro2A.conn, 10.5))
  p.push(macro2ATxt(500, 268, 'cr 0.6, rr 0.1', 10.5, macro2A.ink))
  p.push(macro2ADot(200, 130, macro2A.accent, 4.5))
  p.push(macro2APill(215, 106, 'm ≈ 2.143', macro2A.accent, 10.5))
  p.push(macro2ATxt(190, 134, 'cr 0.5, rr 0.2', 10.5, macro2A.ink, 'end'))
  // the two lever arrows
  p.push(macro2AArrow(275, 240, 510, 240, macro2A.warn, 2.2))
  p.push(macro2ATxt(390, 228, 'cr rises: m falls', 10.5, macro2A.warn, 'middle', '700'))
  p.push(macro2AArrow(230, 215, 230, 135, macro2A.warn, 2.2))
  p.push(macro2ATxt(240, 180, 'rr rises: m falls', 10.5, macro2A.warn, 'middle', '700'))
  // bottom honesty line
  p.push(macro2ATxt(360, 340, 'both roads lead down: whichever lever rises, the multiplier sinks (2.5 to 2.286, and 2.5 to 2.143)', 11, macro2A.ink))
  return macro2ASvg(680, 360, aria, p.join(''))
}

/* SOLUTION FIGURES (exercise-embedded, outside the Figure N sequence) */

/* S1 — the census bars: 760 / 785 / 1,200 / 1,235 */
const macro2ASol1 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(macro2ARect(8, 8, 444, 264, macro2A.paper, macro2A.structure, 1.4, 10))
  p.push(macro2ATxt(230, 32, 'the census ladder as bars: M1 to M4', 12.5, macro2A.ink, 'middle', '700'))
  p.push(macro2ARect(40, 138, 64, 92, macro2A.structure, '', 0, 4))
  p.push(macro2ARect(140, 135, 64, 95, macro2A.mid, '', 0, 4))
  p.push(macro2ARect(240, 84, 64, 146, macro2A.teal, '', 0, 4))
  p.push(macro2ARect(340, 80, 64, 150, macro2A.accent, '', 0, 4))
  p.push(macro2ALine(30, 230, 420, 230, macro2A.ink, 1.6))
  p.push(macro2ATxt(72, 128, '760', 12, macro2A.structure, 'middle', '700'))
  p.push(macro2ATxt(172, 125, '785', 12, macro2A.mid, 'middle', '700'))
  p.push(macro2ATxt(272, 74, '1,200', 12, macro2A.teal, 'middle', '700'))
  p.push(macro2ATxt(372, 70, '1,235', 12, macro2A.accent, 'middle', '700'))
  p.push(macro2ATxt(72, 250, 'M1', 11.5, macro2A.ink, 'middle', '700'))
  p.push(macro2ATxt(172, 250, 'M2', 11.5, macro2A.ink, 'middle', '700'))
  p.push(macro2ATxt(272, 250, 'M3', 11.5, macro2A.ink, 'middle', '700'))
  p.push(macro2ATxt(372, 250, 'M4', 11.5, macro2A.ink, 'middle', '700'))
  return macro2ASvg(460, 280, aria, p.join(''))
}

/* S2 — the multiplier two-gear walk: H 1,000 → m 2.5 → M 2,500 */
const macro2ASol2 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(macro2ARect(8, 8, 444, 264, macro2A.paper, macro2A.structure, 1.4, 10))
  p.push(macro2ATxt(230, 32, 'the walk from H to M: 2.5 steps per rupee', 12.5, macro2A.ink, 'middle', '700'))
  p.push(macro2ARect(30, 100, 110, 70, macro2A.white, macro2A.structure, 2.4, 8))
  p.push(macro2ATxt(85, 128, 'H', 12.5, macro2A.ink, 'middle', '700'))
  p.push(macro2ATxt(85, 150, '1,000', 13, macro2A.accent, 'middle', '700'))
  p.push(`<circle cx="215" cy="135" r="40" fill="${macro2A.tintA}" stroke="${macro2A.conn}" stroke-width="2.4"/>`)
  p.push(macro2ATxt(215, 130, 'm', 12.5, macro2A.ink, 'middle', '700'))
  p.push(macro2ATxt(215, 152, '2.5', 13, macro2A.conn, 'middle', '700'))
  p.push(macro2ARect(320, 100, 110, 70, macro2A.white, macro2A.accent, 2.4, 8))
  p.push(macro2ATxt(375, 128, 'M', 12.5, macro2A.ink, 'middle', '700'))
  p.push(macro2ATxt(375, 150, '2,500', 13, macro2A.accent, 'middle', '700'))
  p.push(macro2AArrow(143, 135, 171, 135, macro2A.teal, 2.2))
  p.push(macro2AArrow(258, 135, 317, 135, macro2A.teal, 2.2))
  p.push(macro2ATxt(85, 196, 'the base', 10.5, macro2A.ink))
  p.push(macro2ATxt(215, 196, 'the leverage', 10.5, macro2A.ink))
  p.push(macro2ATxt(375, 196, 'the supply', 10.5, macro2A.ink))
  p.push(macro2ATxt(230, 244, 'M = 2.5 × 1,000 = 2,500', 12, macro2A.ink, 'middle', '700'))
  return macro2ASvg(460, 280, aria, p.join(''))
}

/* S3 — the cr-levitation drill: cr rises 0.5 → 0.6, m sinks 2.5 → 2.286 */
const macro2ASol3 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(macro2ARect(8, 8, 444, 244, macro2A.paper, macro2A.structure, 1.4, 10))
  p.push(macro2ATxt(230, 32, 'the cr lever: m sinks as cash appetite rises', 12.5, macro2A.ink, 'middle', '700'))
  p.push(macro2ARect(100, 80, 80, 120, macro2A.structure, '', 0, 4))
  p.push(macro2ARect(280, 90, 80, 110, macro2A.conn, '', 0, 4))
  p.push(macro2ALine(60, 200, 400, 200, macro2A.ink, 1.6))
  p.push(macro2ATxt(140, 70, '2.5', 12.5, macro2A.structure, 'middle', '700'))
  p.push(macro2ATxt(320, 80, '≈ 2.286', 12.5, macro2A.conn, 'middle', '700'))
  p.push(macro2ATxt(140, 220, 'cr 0.5', 11, macro2A.ink))
  p.push(macro2ATxt(320, 220, 'cr 0.6', 11, macro2A.ink))
  p.push(macro2AArrow(195, 74, 265, 74, macro2A.warn, 2.2))
  p.push(macro2ATxt(230, 58, 'rr 0.1 fixed, cr rises', 10.5, macro2A.warn, 'middle', '700'))
  p.push(macro2ATxt(230, 236, '1.6 / 0.7 ≈ 2.286: the wallet leak shrinks the leverage', 10.5, macro2A.ink))
  return macro2ASvg(460, 260, aria, p.join(''))
}

/* S4 — the base stack mini: 380 + 60 + 10 = H 450 */
const macro2ASol4 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(macro2ARect(8, 8, 404, 244, macro2A.paper, macro2A.structure, 1.4, 10))
  p.push(macro2ATxt(210, 32, 'the base stack: three slabs make H = 450', 12, macro2A.ink, 'middle', '700'))
  p.push(macro2ARect(30, 50, 200, 50, macro2A.white, macro2A.structure, 2.4, 6))
  p.push(macro2ATxt(130, 72, 'currency in circulation', 10.5, macro2A.ink))
  p.push(macro2ATxt(130, 92, '380', 12, macro2A.accent, 'middle', '700'))
  p.push(macro2ARect(30, 110, 200, 50, macro2A.white, macro2A.teal, 2.4, 6))
  p.push(macro2ATxt(130, 132, 'bankers’ deposits with the RBI', 10.5, macro2A.ink))
  p.push(macro2ATxt(130, 152, '60', 12, macro2A.accent, 'middle', '700'))
  p.push(macro2ARect(30, 170, 200, 50, macro2A.white, macro2A.mid, 2.4, 6))
  p.push(macro2ATxt(130, 192, 'other deposits with the RBI', 10.5, macro2A.ink))
  p.push(macro2ATxt(130, 212, '10', 12, macro2A.accent, 'middle', '700'))
  p.push(macro2ATxt(242, 108, '+', 14, macro2A.conn, 'middle', '700'))
  p.push(macro2ATxt(242, 168, '+', 14, macro2A.conn, 'middle', '700'))
  p.push(macro2ATxt(250, 140, '=', 14, macro2A.ink, 'middle', '700'))
  p.push(macro2ARect(270, 100, 120, 70, macro2A.tintA, macro2A.accent, 2.4, 8))
  p.push(macro2ATxt(330, 128, 'H', 12.5, macro2A.ink, 'middle', '700'))
  p.push(macro2ATxt(330, 150, '450', 14, macro2A.accent, 'middle', '700'))
  p.push(macro2ATxt(210, 238, 'H is the base the banking system multiplies', 10.5, macro2A.ink))
  return macro2ASvg(420, 260, aria, p.join(''))
}

/* S5 — the ladder seed: rr 0.10 gives 10, rr 0.125 gives 8 */
const macro2ASol5 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(macro2ARect(8, 8, 444, 254, macro2A.paper, macro2A.structure, 1.4, 10))
  p.push(macro2ATxt(230, 32, 'the ladder seed: heavier hold-back, shorter ladder', 12.5, macro2A.ink, 'middle', '700'))
  p.push(macro2ARect(110, 90, 80, 120, macro2A.structure, '', 0, 4))
  p.push(macro2ARect(280, 114, 80, 96, macro2A.teal, '', 0, 4))
  p.push(macro2ALine(60, 210, 410, 210, macro2A.ink, 1.6))
  p.push(macro2ATxt(150, 80, '10', 12.5, macro2A.structure, 'middle', '700'))
  p.push(macro2ATxt(320, 104, '8', 12.5, macro2A.teal, 'middle', '700'))
  p.push(macro2ATxt(150, 230, 'rr 0.10', 11, macro2A.ink))
  p.push(macro2ATxt(320, 230, 'rr 0.125', 11, macro2A.ink))
  p.push(macro2AArrow(200, 86, 270, 86, macro2A.warn, 2.2))
  p.push(macro2ATxt(235, 70, 'rr rises: ladder shortens', 10.5, macro2A.warn, 'middle', '700'))
  p.push(macro2ATxt(230, 252, '1/0.125 = 8: each hold-back hike cuts the ceiling', 10.5, macro2A.ink))
  return macro2ASvg(460, 270, aria, p.join(''))
}

/* S6 — the reverse drill: m 2.5 on H 800 gives M 2,000 */
const macro2ASol6 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(macro2ARect(8, 8, 444, 264, macro2A.paper, macro2A.structure, 1.4, 10))
  p.push(macro2ATxt(230, 32, 'the reverse drill: given m, build M from any H', 12.5, macro2A.ink, 'middle', '700'))
  p.push(macro2ARect(30, 100, 110, 70, macro2A.white, macro2A.structure, 2.4, 8))
  p.push(macro2ATxt(85, 128, 'H', 12.5, macro2A.ink, 'middle', '700'))
  p.push(macro2ATxt(85, 150, '800', 13, macro2A.accent, 'middle', '700'))
  p.push(`<circle cx="215" cy="135" r="40" fill="${macro2A.tintA}" stroke="${macro2A.conn}" stroke-width="2.4"/>`)
  p.push(macro2ATxt(215, 130, 'm', 12.5, macro2A.ink, 'middle', '700'))
  p.push(macro2ATxt(215, 152, '2.5', 13, macro2A.conn, 'middle', '700'))
  p.push(macro2ARect(320, 100, 110, 70, macro2A.white, macro2A.accent, 2.4, 8))
  p.push(macro2ATxt(375, 128, 'M', 12.5, macro2A.ink, 'middle', '700'))
  p.push(macro2ATxt(375, 150, '2,000', 13, macro2A.accent, 'middle', '700'))
  p.push(macro2AArrow(143, 135, 171, 135, macro2A.teal, 2.2))
  p.push(macro2AArrow(258, 135, 317, 135, macro2A.teal, 2.2))
  p.push(macro2ATxt(85, 196, 'smaller base', 10.5, macro2A.ink))
  p.push(macro2ATxt(215, 196, 'same leverage', 10.5, macro2A.ink))
  p.push(macro2ATxt(375, 196, 'smaller supply', 10.5, macro2A.ink))
  p.push(macro2ATxt(230, 244, '2.5 × 800 = 2,000 — same leverage, smaller base', 11.5, macro2A.ink, 'middle', '700'))
  return macro2ASvg(460, 280, aria, p.join(''))
}

export const lessonMacro201: Lesson = {
  id: 'macro-mon-measures-census',
  number: '2.1',
  title: 'The Measures Census',
  concepts: [
    'measures of money supply',
    'M1 M2 M3 M4',
    'liquidity ladder',
    'high-powered money',
    'money multiplier',
    'fiat money',
    'functions of money',
  ],
  objectives: [
    'Name the four functions of money and explain why barter fails the double-coincidence test.',
    'Define M1, M2, M3 and M4 from their component equations and rank them on both the liquidity and the size ladder.',
    'Assemble high-powered money from currency in circulation and the RBI-side deposits, and explain why it is the base the banking system multiplies.',
    'Derive the refined money multiplier m = (1 + cr)/(cr + rr), compute M = m × H, and predict the fall of m when either cr or rr rises.',
    'Apply the census arithmetic to CUET, UGC-NET and IES-style items without slipping on the liquidity-versus-size trap.',
  ],
  prerequisites: ['macro-nia-three-lenses'],
  sources: ['ncert-12-macro-leec103', 'rbi-money-supply-measures', 'ugc-net-econ-syllabus'],
  blocks: [
    /* ---------------- section 1 · why money needs a census -------- */
    { kind: 'heading', text: 'Why Money Needs a Census' },
    { kind: 'para', text: 'Chapter 1 taught you to read the economy through three accounting lenses, and every entry in its national-income register was a money price. This lesson pulls the lens back and asks the question that must be settled before any of those entries can even be made: what exactly is this money that the register counts, and how much of it is out there? The honest starting point is a world without it. In a barter economy, wheat must find a potter who wants wheat exactly when the potter happens to have pots that the farmer wants — the double coincidence of wants. Trade then drowns in search costs: the farmer who grows wheat but wants shoes must first find a shoemaker who wants wheat; if that shoemaker wants cloth instead, the chain must extend again. Exchange happens only when two wants interlock at the same moment, and most of the economy’s energy leaks away as search.' },
    { kind: 'para', text: 'Money is the institution that dissolves the coincidence. Sell the wheat for money and buy the shoes with money: the want-for-want interlock disappears, because everybody accepts the token standing in the middle. Economists compress that power into exactly four functions, and the exam counts them the way it counts everything in this chapter — precisely, by name, four.' },
    { kind: 'list', marker: 'disc', items: [
      'Medium of exchange — money is accepted in exchange for every good and service, so the double coincidence of wants vanishes and specialisation can deepen without anyone hunting for a matching trader.',
      'Measure of value — every price is quoted in the same unit, so relative values become a single readable column; chapter 1’s real-versus-nominal lens stood on exactly this function.',
      'Standard of deferred payments — contracts that stretch across time (loans, wages, rents) are written in money, so debts are specified in a unit both sides understand today and tomorrow.',
      'Store of value — money carries purchasing power from this week to a later week, so selling and buying can be separated in time without the seller holding a warehouse of goods.',
    ] },
    { kind: 'callout', tone: 'definition', title: 'Money, defined by its jobs', text: 'A thing is money in the functional sense when it performs the four functions — medium of exchange, measure of value, standard of deferred payments, store of value — widely and reliably. The definition is behavioural, not material: whatever does the jobs is money; whatever fails a job badly (a perishable good, a collector’s chip) is not, however shiny it looks.' },
    { kind: 'figure', caption: 'Figure 1 · The barter-to-money doorway: two traders locked in double coincidence pass through the accept-everywhere token, and the four functions open out on the other side.', svg: macro2AFig1({ aria: 'Barter world versus the money doorway: two traders locked in double coincidence of wants, an arrow to the money doorway with its four function chips' }) },
    { kind: 'para', text: 'Nothing about the four functions requires the token to be precious. Modern money is fiat money: it has no intrinsic worth and no commodity backing, yet it commands goods because the law declares it legal tender — creditors must accept it in settlement of debts — and because trust does the rest. Each of us accepts a ₹100 note only because we believe the next person will accept it too; the central bank stands behind that belief with the supply discipline this chapter builds toward. Fiat money is a social contract printed on paper, which is why its census is a census of claims, not of metal.' },
    { kind: 'callout', tone: 'historical', title: 'From metal to decree', text: 'Commodity money (salt, cattle, metal coin) earned acceptance by being useful or scarce. Representative paper promised redemption in metal on demand. The twentieth century cut the redemption link and left pure fiat — the word is Latin for “let it be done”: the token is money because the authority says so and the public continues to believe it.' },
    { kind: 'terms', items: [
      { term: 'Money supply', def: 'The total stock of money circulating in the economy at a point of time — currency held by the public plus the deposit money the banks create against it — measured by the ladder of aggregates M1 through M4.' },
      { term: 'Fiat money', def: 'Money declared legal tender by government fiat, without commodity backing; its acceptance rests on law and on the public’s trust that others will accept it in turn.' },
      { term: 'Liquidity', def: 'The ease and certainty with which an asset converts into the medium of exchange at face value. Currency is perfectly liquid; a demand deposit converts with a cheque; a time deposit makes you wait; a post-office deposit waits longer — the ordering principle behind the whole M-ladder.' },
    ] },
    { kind: 'para', text: 'Naming the four functions settles what money does; it does not settle how much of it exists. Should the census count only currency? Should bank deposits count — all of them, or only those spendable on demand? Should post-office deposits count, and national savings certificates? Every answer draws a different circle around the word money, and each circle is a legitimate measure for a different question. That is why this chapter’s first artefact is a census: a ladder of aggregates, each one a wider ring drawn around the same core, each one honest about what it includes and what it leaves for the next ring out.' },
    /* ---------------- section 2 · the measures ladder M1 → M4 ----- */
    { kind: 'heading', text: 'The Measures Ladder: M1 → M4' },
    { kind: 'para', text: 'The central bank answers the how-much-money question with a ladder of aggregates rather than one number, and this lesson teaches the RBI-style ladder that CUET, UGC-NET and IES examine. Every rung is a widening ring drawn around the same M1 core: M2 wraps the core in post-office savings, M3 wraps the core in bank time deposits, and M4 wraps M3 in the whole post-office book. Read the definitions as equations first, then as honesty about liquidity: the narrowest ring is spend-now money, the widest ring includes claims that must be redeemed before they can be spent.' },
    { kind: 'equation', latex: '\\text{M}_1 = \\text{C} + \\text{DD} + \\text{OD}', note: 'C is currency with the public, DD is demand deposits with commercial banks, OD is other deposits with the RBI. The narrowest and most liquid ring — money you can spend this second.' },
    { kind: 'equation', latex: '\\text{M}_2 = \\text{M}_1 + \\text{post-office savings deposits}', note: 'M2 extends M1 by the post-office savings extension — a deliberately small rung, since only savings deposits enter here.' },
    { kind: 'equation', latex: '\\text{M}_3 = \\text{M}_1 + \\text{time deposits with commercial banks}', note: 'The broad-money workhorse: time deposits are added to the M1 core directly — the thin post-office savings rung does not sit inside M3. Most exam arithmetic lives on this rung: 760 + 440 = 1,200.' },
    { kind: 'equation', latex: '\\text{M}_4 = \\text{M}_3 + \\text{total post-office deposits (excluding NSCs)}', note: 'The widest ring: the entire post-office deposit book except national savings certificates, which are treated as bonds, not money.' },
    { kind: 'para', text: 'Watch the core’s anatomy. Currency with the public is the central bank’s notes and coin resting in our wallets; demand deposits are the bank money we spend by cheque or transfer — created by the banks themselves, which is why the banking system earns its multiplier later in this lesson; other deposits with the RBI are a small residue — deposits of public bodies and institutions with the central bank that behave like money. The three components also behave differently in a crisis: currency flees the banks, deposits shrink on the way out — which is exactly why examiners keep asking which piece of M1 is which.' },
    { kind: 'para', text: 'Definitions settle the algebra; a census makes it concrete. The table below walks one illustrative economy through the ladder — the numbers are this lesson’s own teaching numbers, chosen so every rung is checkable by hand, not an official RBI release.' },
    { kind: 'table', caption: 'Table 1 · The illustrative measures census (teaching numbers, not an RBI release)', head: ['Aggregate', 'Adds this ring', 'Components in the census', 'Running total'], rows: [
      ['M1', 'the core ring', 'currency 400 + demand deposits 350 + other deposits 10', '760'],
      ['M2', 'post-office savings extension', 'savings deposits 25', '785'],
      ['M3', 'time deposits with commercial banks', 'time deposits 440', '1,200'],
      ['M4', 'total post-office deposits (excluding NSCs)', 'post-office deposits 35', '1,235'],
    ] },
    { kind: 'figure', caption: 'Figure 2 · The M1→M4 ladder: four rings drawn around the same core, with liquidity decaying to the right and size growing to the right.', svg: macro2AFig2({ aria: 'The M1 to M4 ladder: four rings around one core labelled with their definition equations, a liquidity arrow decaying to the right and a size arrow growing to the right' }) },
    { kind: 'callout', tone: 'warn', title: 'The liquidity-versus-size trap', text: 'The ladder runs opposite ways on two dials, and the exam tests the crossing. On liquidity, M1 > M2 > M3 > M4: every ring out adds assets that are harder to spend. On size, the order in this census is M4 (1,235) > M3 (1,200) > M2 (785) > M1 (760): every ring out counts more claims. So the MOST liquid aggregate is the SMALLEST and the LEAST liquid is the largest. An item that offers “largest” as a synonym for “most liquid” is bait — refuse it.' },
    { kind: 'callout', tone: 'insight', title: 'Why M2’s extension is so small', text: 'In the census, M2 adds only 25 to M1’s 760 because the post-office extension counts savings deposits alone, and the post-office savings book is thin next to the banking system. The rung exists for completeness of the household-sector census, not because it moves the total — which is exactly why examiners like to ask what M2 adds: the answer “post-office savings deposits” is worth more marks than any number.' },
    { kind: 'para', text: 'One more honesty about usage. M1 is the spend-now ring and tracks transactions demand; M3 is the broad aggregate most textbooks and most exam questions mean when they say “the money supply” without qualification; M2 and M4 are the census’s thin outer skin. And the ladder is a teaching canon: the RBI has redefined its aggregates over the years, so always answer from the definitions pinned in your syllabus — the ones this lesson fixes — rather than from memory of a particular year’s release. The next lesson in this chapter holds the census still and asks the deeper question: how much of each aggregate does the public choose to hold?' },
    /* ---------------- section 3 · high-powered money -------------- */
    { kind: 'heading', text: 'High-Powered Money: the Base of the Pyramid' },
    { kind: 'para', text: 'The census counts the money the public holds; this section counts the money the system is built on. High-powered money — also called reserve money or the monetary base — is the central bank’s own liability side as the public and the banks hold it: currency in circulation with the public, the deposits commercial banks keep with the central bank (bankers’ deposits), and the small residue of other deposits with the central bank. Every rupee of the aggregates M1 through M4 is either a piece of this stack directly (currency) or a claim ultimately resting on it (bank deposits stand on their reserves). That is why the aggregate is called high-powered: it is the base the banking system multiplies.' },
    { kind: 'equation', latex: '\\text{H} = \\text{C} + \\text{bankers’ deposits with the RBI} + \\text{OD}', note: 'Currency with the public plus the banks’ own reserves parked at the central bank plus other deposits with the RBI. In the census: 380 + 60 + 10 = 450.' },
    { kind: 'figure', caption: 'Figure 3 · The high-powered money stack: currency 380, bankers’ deposits 60 and other deposits 10 assemble into the base plate H = 450.', svg: macro2AFig3({ aria: 'The high-powered money stack: three slabs of 380 currency, 60 bankers deposits and 10 other deposits joining with plus signs into the base plate H equals 450' }) },
    { kind: 'para', text: 'Why “high-powered”? Because a banking system holding H can support a volume of deposits several times larger, and because the arithmetic of that leverage — the multiplier of the next section — turns the central bank’s balance sheet into the economy’s money supply. Note the accounting subtlety examiners enjoy: other deposits with the RBI appear in both the money-supply core (inside M1) and the base (inside H). The same small slab plays both roles, which is harmless so long as you keep the two ledgers separate in your head — one counts the public’s money, the other counts the system’s base.' },
    { kind: 'para', text: 'Keep the two stacks side by side. In the illustrative economy the base stack holds 450 while the public’s M1 holds 760 — the base is smaller than the supply it supports, and that gap is the banking system’s leverage made visible. Nothing unlawful hides in the gap: deposits are claims on banks, banks hold reserves out of the base, and the multiplier of the next section is precisely the ratio that connects the two stacks. When the gap widens the system is creating money; when currency flees the banks the gap collapses — the two census stacks breathe together.' },
    { kind: 'terms', items: [
      { term: 'High-powered money (H)', def: 'The monetary base: currency in circulation plus bankers’ deposits with the central bank plus other deposits with the central bank. Also called reserve money; the stock the banking system multiplies into the money supply.' },
      { term: 'Currency-deposit ratio (cr)', def: 'The ratio of currency held by the public to their demand deposits — the public’s taste for cash in hand versus spendable bank balances. A lever of the multiplier: the higher the taste for cash, the smaller the leverage.' },
      { term: 'Reserve ratio (rr)', def: 'The fraction of deposits the banks hold back as reserves — by regulation (the cash-reserve requirement) and by prudence. The other lever of the multiplier: the higher the hold-back, the smaller the leverage.' },
    ] },
    { kind: 'callout', tone: 'insight', title: 'Read H off the central bank, M off the public', text: 'The two censuses answer different questions. H asks: what does the central bank owe to the public and to the banks? M asks: what does the public count as money? Currency belongs to both ledgers at once — it is the central bank’s liability to the public and the public’s most liquid asset. Bankers’ deposits belong to H alone; demand deposits belong to M alone. Keeping the two ledgers straight is half of this chapter’s exam discipline.' },
    /* ---------------- section 4 · the multiplier seed ------------- */
    { kind: 'heading', text: 'The Multiplier Seed: from H to M' },
    { kind: 'para', text: 'The base is powerful because banks re-lend it. Deposit a rupee and the bank holds back only the reserve fraction rr, lending the rest; the borrower pays it to someone who deposits it again, and the cycle repeats with a shrinking footprint. If the public never leaked cash and banks never sat idle, each round would be 1 − rr of the last, and a deposit of one rupee would snowball into $\\frac{1}{\\text{rr}}$ rupees of deposits. With rr = 0.10 the simple deposit multiplier is $\\frac{1}{0.10} = 10$: every rupee of new reserves carries ten rupees of deposits on its back.' },
    { kind: 'equation', latex: '\\text{simple deposit multiplier} = \\frac{1}{\\text{rr}}', note: 'The no-leakage ceiling of the credit-creation ladder: at rr = 0.10 it equals 10, the largest multiplier the system can squeeze from the base.' },
    { kind: 'para', text: 'The real public leaks cash, and the leak is the refinement the exam loves. The public holds $cr$ rupees of currency for every rupee of deposits, so each round now loses money into wallets as well as vaults, and the leverage shrinks below the ceiling. Working the two leaks into one ratio gives the refined money multiplier — the seed of this chapter’s supply side.' },
    { kind: 'derivation', title: 'Deriving the refined money multiplier', statement: 'Let cr be the public’s currency-deposit ratio and rr the banks’ reserve ratio. Money supply M = C + D; high-powered money H = C + R. Show that M is a multiple of H and read the multiple off the two ratios.', steps: [
      { label: 'Split money supply by component', formula: 'M = C + D = crD + D = (1 + cr)D', explanation: 'The public holds cr rupees of currency per rupee of deposits, so C = cr·D; money supply is currency plus deposits, hence (1 + cr) times the deposit stock.' },
      { label: 'Split the base by component', formula: 'H = C + R = crD + rrD = (cr + rr)D', explanation: 'Banks hold rr rupees of reserves per rupee of deposits, so R = rr·D; the base is currency plus reserves, hence (cr + rr) times the same deposit stock.' },
      { label: 'Divide money supply by the base', formula: '\\frac{M}{H} = \\frac{(1 + cr)D}{(cr + rr)D}', explanation: 'The deposit term D appears in numerator and denominator and cancels — the leverage depends only on the two ratios, not on the scale of the deposit book.' },
      { label: 'Read off the multiplier', formula: 'm = \\frac{1 + cr}{cr + rr}', explanation: 'Money supply is a multiple m of the base. At the pinned world cr = 0.5 and rr = 0.1, so m = 1.5/0.6 = 2.5.' },
    ], result: 'Hence $m = \\frac{1 + cr}{cr + rr}$, and the supply equation is $M = m \\times H$. At the pinned world $m = 2.5$, so $H = 1{,}000$ supports $M = 2{,}500$ — and setting $cr = 0$ collapses the formula to $\\frac{1}{rr}$, the simple deposit multiplier.' },
    { kind: 'formula', name: 'Money-supply core (M1)', latex: '\\text{M}_1 = \\text{C} + \\text{DD} + \\text{OD}', note: 'currency with the public, plus demand deposits with commercial banks, plus other deposits with the RBI — the spend-now ring of the census.' },
    { kind: 'formula', name: 'Refined money multiplier', latex: 'm = \\frac{1 + cr}{cr + rr}', note: 'leverage on the base; falls whenever cr or rr rises. Setting cr = 0 collapses it to 1/rr, the simple deposit multiplier.' },
    { kind: 'formula', name: 'Money supply from the base', latex: 'M = m \\times H', note: 'the supply arithmetic: 2.5 × 1,000 = 2,500 at the pinned world.' },
    { kind: 'figure', caption: 'Figure 4 · The multiplier engine: H = 1,000 enters, the gears rr = 0.10 and cr = 0.5 set the ratio, and M = 2,500 exits at m = 2.5.', svg: macro2AFig4({ aria: 'The multiplier engine: box H 1,000 enters through two gear circles labelled rr 0.10 and cr 0.5 and exits as box M 2,500, with the ratio arithmetic 1.5 over 0.6 equals 2.5 below' }) },
    { kind: 'para', text: 'The formula has exactly two levers, and both pull down. Raise the public’s cash appetite (cr up) and more of every round sits in wallets earning nothing, so leverage falls: at cr = 0.6 with rr = 0.1 the multiplier sinks to 1.6/0.7 ≈ 2.286. Raise the banks’ hold-back (rr up) and less of every round is re-lent, so leverage falls again: at rr = 0.2 with cr = 0.5 it sinks to 1.5/0.7 ≈ 2.143. The map below fixes the intuition: the base world sits at m = 2.5, and moving along either axis is downhill.' },
    { kind: 'figure', caption: 'Figure 5 · The two-lever map: cr on the horizontal axis, rr on the vertical, the pinned chips 2.5, 2.286 and 2.143, and a downhill arrow along each lever.', svg: macro2AFig5({ aria: 'The two lever map: axes cr and rr with three plotted points carrying chips m 2.5, m about 2.286 and m about 2.143, and downward arrows labelled cr rises and rr rises' }) },
    { kind: 'callout', tone: 'exam', title: 'Lever-direction drills are free marks', text: 'Items rarely ask you to compute 2.286 — they ask the DIRECTION: “the money multiplier falls when the currency-deposit ratio rises: true or false?” Memorise the two downhill levers (cr up → m down; rr up → m down) and the reverse chain (m down with H given → M down), and you convert every such item in seconds.' },
    { kind: 'example', title: 'The census walk, end to end', steps: [
      'Split the core ring first: currency 400 + demand deposits 350 + other deposits 10, so $\\text{M}_1 = 760$.',
      'Add M2’s post-office extension: savings deposits 25, so $\\text{M}_2 = 760 + 25 = 785$.',
      'Add M3’s banking ring: time deposits 440, so $\\text{M}_3 = 785 + 440 = 1{,}200$.',
      'Add M4’s post-office ring: total post-office deposits 35, so $\\text{M}_4 = 1{,}200 + 35 = 1{,}235$.',
      'Now the base: currency in circulation 380 + bankers’ deposits 60 + other deposits 10, so H = 450.',
      'Now the multiplier: at cr = 0.5 and rr = 0.1, $m = \\frac{1.5}{0.6} = 2.5$.',
      'Close the chain: $M = m \\times H = 2.5 \\times 1{,}000 = 2{,}500$ in the multiplier world — census, base and leverage in one walk.',
    ], answer: 'M1 = 760, M2 = 785, M3 = 1,200, M4 = 1,235; H = 450; m = 2.5; M = 2,500.' },
    { kind: 'para', text: 'One honesty before the exam corner. The multiplier is a model, not a machine: it assumes cr and rr stay fixed through the run, banks lend out every lendable rupee, and the public wants the deposits it is offered. Break an assumption — a bank hoards reserves, a wave of cash hoarding lifts cr — and the leverage sags below the formula. The formula gives the ceiling and the direction; chapter 2’s later lessons give the machinery that moves the levers.' },
    /* ---------------- section 5 · exam corner + synthesis --------- */
    { kind: 'heading', text: 'The Exam Corner and the Honest Census' },
    { kind: 'para', text: 'The census now runs end to end: four functions, four aggregates, one base stack, one multiplier, two levers. Examiners test the same artefact at three depths, and this lesson closes by mapping each depth. CUET tests the census’s names and arithmetic — which rung adds what, and which ring is most liquid. UGC-NET tests the census’s machinery — the multiplier formula, its derivation, and the direction each lever pulls. IES and RBI Grade B test the census’s policy use — given the base and the ratios, trace the supply, and explain why the levers, not the levels, are the stable part of the story. The same six revision anchors serve all three.' },
    { kind: 'list', marker: 'roman', items: [
      '(i) The functions and the door: money’s four functions dissolve barter’s double coincidence; fiat money works by law and trust, so its census counts claims, not metal.',
      '(ii) The ladder and its honesty: M1 = C + DD + OD = 760; M2 adds post-office savings to the core (785); M3 adds bank time deposits to the core (1,200); M4 adds total post-office deposits to M3 (1,235); liquidity falls M1 → M4 while size rises M1 → M4.',
      '(iii) The base: H = currency in circulation + bankers’ deposits + other deposits with the RBI = 380 + 60 + 10 = 450 — the stock the banking system multiplies.',
      '(iv) The ceiling: with no cash leakage, the deposit multiplier is 1/rr — 10 at rr = 0.10.',
      '(v) The refined seed: m = (1 + cr)/(cr + rr) = 2.5 at cr = 0.5, rr = 0.1, and M = m × H = 2,500 from H = 1,000.',
      '(vi) The two levers: cr up → m down (2.5 to 2.286); rr up → m down (2.5 to 2.143). Downhill in both directions.',
    ] },
    { kind: 'callout', tone: 'exam', title: 'The four-line arithmetic checklist', text: 'When an item gives you components and asks for an aggregate, or the base and asks for the supply, run the same four lines: (1) M1 = C + DD + OD; (2) walk the rings outward, adding each extension once; (3) H = C + bankers’ deposits + OD; (4) M = m × H with m = (1 + cr)/(cr + rr). The checklist survives any change of numbers the examiner invents — which is precisely why the exam invents new numbers every year.' },
    { kind: 'para', text: 'A final honesty about the census itself. The RBI defines and redefines its aggregates: components move between rungs as financial institutions change, series are rebased, and the post-office book is re-examined whenever savings habits shift. What the exam pins — and what this lesson pins — is the teaching canon: the four definitions, the base stack, and the multiplier mechanics. When a genuine RBI release shows different levels, the census has been re-drawn, not refuted; the nesting logic and the two levers survive every redrawing. Treat any claim that “M3 includes post-office deposits” as a definitional question first: check which canon the paper set, then answer within it.' },
    { kind: 'callout', tone: 'warn', title: 'Two census confusions to refuse', text: 'First, H is not M: high-powered money is the central bank’s base (450 in the census), not the public’s money supply (760 in M1) — they share only currency. Second, national savings certificates are not money in any rung: M4 takes total post-office deposits excluding NSCs, and the exclusion is exactly the kind of edge the exam likes to probe.' },
    { kind: 'para', text: 'Where next: this census supplies the stock; lesson 2.2 supplies the demand. The public holds the census’s money for transactions, for precaution and for speculation — the three motives of the money-demand trio — and the bond-price arithmetic of the next lesson decides how much of M1 versus how much of M3 the public wants at each interest rate. Keep the census tab open; every demand curve in this chapter is drawn against one of its rungs.' },
    /* ---------------- exercises ------------------------------------ */
    { kind: 'exercises', title: 'The Census Drills', sets: [
      { level: 'L1', questions: [
        {
          q: 'Name the four functions of money and state, for each one, which frustration of barter it removes.',
          solution: [
            'Split the barter world at its failure point: exchange needs a double coincidence of wants, and each function removes one symptom of that failure.',
            'Take the four in order: medium of exchange — everybody accepts the token, so no trader must want what the other sells.',
            'So, measure of value — one unit prices every good, so no trader must bargain a wheat-for-pots ratio.',
            'Now, standard of deferred payments — debts are written in the same unit, so contracts survive across time.',
            'Now, store of value — purchasing power carries forward, so selling and buying can be separated.',
            'Hence the four functions are medium of exchange, measure of value, standard of deferred payments and store of value, and together they dissolve the coincidence that paralyses barter.',
          ],
          answer: 'medium of exchange, measure of value, standard of deferred payments, store of value — together they dissolve barter’s double coincidence.',
        },
        {
          q: 'A wheat farmer wants shoes and a shoemaker wants cloth. Explain why, under barter, this triangle may end in no trade at all, and what money changes.',
          solution: [
            'Split the triangle into its two missing matches: the shoemaker wants cloth, not wheat, and the cloth-maker (if one exists) may want neither wheat nor shoes.',
            'Take the barter rule: each swap needs both sides to want the other’s good at the same moment.',
            'So, the farmer-shoemaker swap fails outright, and any longer chain needs every link to want exactly the right good at exactly the right time.',
            'Now, introduce money: the farmer sells wheat for money, buys shoes with money, and the shoemaker buys cloth with money — every swap needs only one coincidence, the acceptance of money.',
            'Hence barter risks collapsing the triangle into no trade, while money turns every leg of the triangle into a clean sale.',
          ],
          answer: 'barter needs each swap to be a double coincidence, so the triangle fails; money needs only one coincidence — acceptance — so every leg trades.',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'An illustrative economy reports: currency with the public 400, demand deposits 350, other deposits with the RBI 10, post-office savings deposits 25, time deposits with commercial banks 440, total post-office deposits excluding NSCs 35. Compute M1, M2, M3 and M4.',
          solution: [
            'Split the core ring: M1 = currency 400 + demand deposits 350 + other deposits 10.',
            'Take the sum: 400 + 350 + 10 = 760, so M1 = 760.',
            'Now, add M2’s extension: post-office savings 25, so M2 = 760 + 25 = 785.',
            'Now, add M3’s banking ring: time deposits 440, so M3 = 785 + 440 = 1,200.',
            'Now, add M4’s ring: total post-office deposits 35, so M4 = 1,200 + 35 = 1,235.',
            'Hence M1 = 760, M2 = 785, M3 = 1,200 and M4 = 1,235.',
          ],
          answer: 'M1 = 760, M2 = 785, M3 = 1,200, M4 = 1,235.',
          figures: [{ caption: 'The census ladder as bars: M1 760, M2 785, M3 1,200, M4 1,235 — size grows outward while liquidity decays.', svg: macro2ASol1({ aria: 'Bar chart of the census ladder: M1 760, M2 785, M3 1200, M4 1235' }) }],
        },
        {
          q: 'The same economy reports currency in circulation 380, bankers’ deposits with the RBI 60 and other deposits with the RBI 10. Compute high-powered money H and state which component belongs to both H and M1.',
          solution: [
            'Split the base into its three slabs: currency in circulation 380, bankers’ deposits 60, other deposits 10.',
            'Take the sum: 380 + 60 + 10 = 450.',
            'Check the ledgers: bankers’ deposits belong to H alone; currency belongs to both H and M1; other deposits belong to both ledgers as well.',
            'Hence high-powered money H = 450, with currency the slab H shares with the money-supply core.',
          ],
          answer: 'H = 450; currency in circulation is the slab shared by H and M1.',
          figures: [{ caption: 'The base stack: currency 380 plus bankers’ deposits 60 plus other deposits 10 equals H 450.', svg: macro2ASol4({ aria: 'The base stack: three slabs 380, 60 and 10 joining into base plate H 450' }) }],
        },
        {
          q: 'Explain why a pure barter economy has no “money supply” to census, and what replaces the census question there.',
          solution: [
            'Split the idea of a money supply into its two halves: a stock of tokens and a public that accepts them.',
            'Take the barter world: goods are priced in goods, and no single token is accepted everywhere.',
            'So, there is no unit in which a “total” could even be added up — the census question does not arise.',
            'Now, what replaces it: each trader keeps an inventory of goods, and exchange ratios are negotiated pairwise, good for good.',
            'Hence a barter economy has inventories and exchange ratios but no money supply; the census begins only once a token wins universal acceptance.',
          ],
          answer: 'in barter no token is universally accepted, so no stock of money exists to census — only goods inventories and pairwise exchange ratios.',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'In the multiplier world, cr = 0.5 and rr = 0.1. Compute the refined money multiplier m and the money supply M when H = 1,000.',
          solution: [
            'Split the two ratios from the world: cr = 0.5, rr = 0.1.',
            'Take the refined multiplier: m = (1 + cr)/(cr + rr) = 1.5/0.6.',
            'Take the division: 1.5/0.6 = 2.5.',
            'Now, apply the supply equation: M = m × H = 2.5 × 1,000 = 2,500.',
            'Check the ceiling: with no cash leakage the multiplier would be 1/0.10 = 10, and the cr = 0.5 leak drags it down to 2.5 — the refinement bites.',
            'Hence m = 2.5 and M = 2,500.',
          ],
          answer: 'm = 2.5; M = 2.5 × 1,000 = 2,500.',
          figures: [{ caption: 'The two-gear walk: H 1,000 through the m 2.5 gear exits as M 2,500.', svg: macro2ASol2({ aria: 'The walk from H 1000 through multiplier gear 2.5 to M 2500' }) }],
        },
        {
          q: 'The public’s cash appetite rises: cr moves from 0.5 to 0.6 while rr stays 0.1. Compute the new multiplier and state the direction of the change.',
          solution: [
            'Split the new world: cr = 0.6, rr = 0.1 — the cash lever has risen.',
            'Take the multiplier: m = (1 + 0.6)/(0.6 + 0.1) = 1.6/0.7.',
            'Take the division: 1.6/0.7 = 2.2857… ≈ 2.286.',
            'So, compare with the base world: 2.286 < 2.5 — the multiplier fell.',
            'Check the economics: more of every round now sits in wallets instead of returning to banks, so the re-lending chain shortens.',
            'Hence m falls to ≈ 2.286 as cr rises — the first lever pulls downhill.',
          ],
          answer: 'm = 1.6/0.7 ≈ 2.286 — it falls as cr rises.',
          figures: [{ caption: 'The cr lever at work: with rr fixed at 0.1, cash appetite 0.5 → 0.6 sinks m from 2.5 to about 2.286.', svg: macro2ASol3({ aria: 'Two bars showing the multiplier falling from 2.5 to about 2.286 as cr rises from 0.5 to 0.6 with rr fixed' }) }],
        },
        {
          q: 'The banks’ hold-back rises: rr moves from 0.1 to 0.2 while cr stays 0.5. Compute the new multiplier and state the direction of the change.',
          solution: [
            'Split the new world: cr = 0.5, rr = 0.2 — the reserve lever has risen.',
            'Take the multiplier: m = (1 + 0.5)/(0.5 + 0.2) = 1.5/0.7.',
            'Take the division: 1.5/0.7 = 2.1428… ≈ 2.143.',
            'So, compare with the base world: 2.143 < 2.5 — the multiplier fell again.',
            'Check the economics: banks re-lend a smaller slice of every deposit, so each round of credit creation is thinner.',
            'Hence m falls to ≈ 2.143 as rr rises — the second lever also pulls downhill.',
          ],
          answer: 'm = 1.5/0.7 ≈ 2.143 — it falls as rr rises.',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Given the multiplier m = 2.5 and high-powered money H = 800, compute the money supply M.',
          solution: [
            'Split the given stock: m = 2.5 and H = 800.',
            'Take the supply equation: M = m × H = 2.5 × 800.',
            'Take the product: 2.5 × 800 = 2,000.',
            'Check the chain: the same leverage on a smaller base gives a proportionally smaller supply — the base world 2.5 × 1,000 was 2,500.',
            'Hence M = 2,000.',
          ],
          answer: 'M = 2.5 × 800 = 2,000.',
          figures: [{ caption: 'The reverse drill: the same m 2.5 gear applied to the smaller base H 800 yields M 2,000.', svg: macro2ASol6({ aria: 'The reverse drill: H 800 through multiplier gear 2.5 gives M 2000' }) }],
        },
        {
          q: 'The reserve ratio is raised to 12.5 per cent. Compute the simple deposit multiplier at this ratio and compare it with the multiplier at 10 per cent.',
          solution: [
            'Split the hold-back: rr = 12.5 per cent = 0.125.',
            'Take the simple deposit multiplier: 1/rr = 1/0.125.',
            'Take the division: 1/0.125 = 8.',
            'So, compare with the 10 per cent world: 8 < 10 — the heavier hold-back shortens the credit ladder.',
            'Hence the multiplier is 8 at rr = 0.125, down from 10 at rr = 0.10.',
          ],
          answer: '1/0.125 = 8, down from 10 at rr = 0.10.',
          figures: [{ caption: 'The ladder seed: raising rr from 0.10 to 0.125 cuts the deposit multiplier from 10 to 8.', svg: macro2ASol5({ aria: 'Two bars showing the deposit multiplier falling from 10 to 8 as the reserve ratio rises from 0.10 to 0.125' }) }],
        },
        {
          q: 'Show that when the public leaks no cash (cr = 0), the refined multiplier collapses to the simple deposit multiplier, and evaluate it at rr = 0.1.',
          solution: [
            'Split the limit case: cr = 0 means the public holds no currency at all, so every round returns to the banks.',
            'Take the refined formula: m = (1 + cr)/(cr + rr) = (1 + 0)/(0 + rr) = 1/rr.',
            'Take the value at rr = 0.1: m = 1/0.1 = 10.',
            'So, the refined multiplier contains the simple one as its no-leakage special case.',
            'Hence with cr = 0, m = 1/rr = 10 at rr = 0.1 — the pure deposit-multiplier case.',
          ],
          answer: 'with cr = 0, m = 1/rr = 10 — the refined formula collapses to the simple deposit multiplier.',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Rank M1, M2, M3 and M4 on the liquidity ladder and on the size ladder for the illustrative census, and explain why the two rankings disagree.',
          solution: [
            'Split the two dials: liquidity asks how fast each claim converts into spend-now money; size asks how many claims each ring counts.',
            'Take the liquidity ranking: M1 > M2 > M3 > M4 — each ring outward adds assets that must be redeemed before they can be spent.',
            'Take the size ranking: M4 (1,235) > M3 (1,200) > M2 (785) > M1 (760) — each ring outward counts more claims.',
            'Now, reconcile: the disagreement is by construction, because every extension the census makes (savings, time, post-office deposits) adds size while subtracting liquidity.',
            'Hence the most liquid aggregate is the smallest and the least liquid is the largest — the two ladders are mirror images in this census.',
          ],
          answer: 'liquidity M1 > M2 > M3 > M4; size M4 1,235 > M3 1,200 > M2 785 > M1 760 — each ring outward buys size with liquidity.',
        },
        {
          q: 'Why does fiat money need trust as well as law? Explain with the roles of legal tender and the accept-tomorrow belief, and draw the consequence for what the money census counts.',
          solution: [
            'Split fiat’s acceptance into its two supports: the law and the public’s belief.',
            'Take the law: legal-tender status obliges creditors to accept the token in settlement of debts — acceptance is compulsory in that sphere.',
            'Take the belief: each holder accepts a note only because they expect the next holder to accept it too; no statute can force a shopper to prefer cash in every market.',
            'Now, the consequence: since the token has no intrinsic worth, the census counts claims — currency and deposits — not metal or commodities.',
            'Hence fiat money stands on law plus trust, and its census is a census of claims to purchasing power.',
          ],
          answer: 'fiat works by legal-tender law plus the belief that others will accept it tomorrow, so the census counts claims, not metal.',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'The RBI redefines its aggregates over time. Explain why such redefinitions change the levels of M2 and M4 but leave the two multiplier levers untouched, and state where NSCs sit in this story.',
          solution: [
            'Split a redefinition into what it moves: a redefinition shifts components between rungs — an instrument leaves one aggregate and joins another.',
            'Take the levers: cr describes the public’s cash-deposit choice and rr the banks’ hold-back; neither choice depends on which post-office instrument is labelled money.',
            'So, levels of the wide rungs (M2, M4) move whenever the boundary moves, while m = (1 + cr)/(cr + rr) and M = m × H keep their mechanics.',
            'Now, the NSC edge: national savings certificates are excluded even from M4 — they are treated as bonds, not money, under the teaching canon.',
            'Hence redefinitions redraw the census rings but not the levers, and NSCs sit outside every ring.',
          ],
          answer: 'redefinitions move components between rungs (levels change) but leave cr and rr — hence m — untouched; NSCs are excluded from all rungs including M4.',
        },
        {
          q: 'List the assumptions behind the refined multiplier, then predict what happens to m and M if banks begin hoarding excess reserves instead of lending them.',
          solution: [
            'Split the assumptions: the public keeps cr fixed, banks keep rr fixed at the required-plus-prudent hold-back, banks lend every lendable rupee, and the public wants the deposits created.',
            'Take the hoarding shock: reserves parked idle at the central bank behave like an extra hold-back, so the effective reserve ratio rises above rr.',
            'So, the effective multiplier falls below the formula’s value — the same downhill pull as any rise in rr.',
            'Now, the supply: with H given and m fallen, M = m × H falls proportionally.',
            'Hence hoarding reserves depresses the leverage and contracts M below 2,500-style levels — the formula gives the ceiling, behaviour decides the gap.',
          ],
          answer: 'hoarded reserves act like a higher rr, so m falls and M = m × H contracts below the ceiling.',
        },
      ] },
    ] },
    /* ---------------- quiz ----------------------------------------- */
    { kind: 'quiz', title: 'The Census Check', items: [
      {
        q: 'Using the illustrative census — currency with the public 400, demand deposits 350, other deposits with the RBI 10 — what is M1?',
        options: ['760', '785', '1,200', '450', '350'],
        answer: 0,
        explain: 'M1 = currency 400 + demand deposits 350 + other deposits 10 = 760. The 785 distractor is M2 — it adds the 25 of post-office savings; the 1,200 distractor is M3 — it further adds time deposits 440; the 450 distractor is high-powered money, a different ledger entirely (380 + 60 + 10); and 350 counts demand deposits alone, forgetting both currency and other deposits.',
      },
      {
        q: 'Which aggregate adds TOTAL post-office deposits (excluding NSCs) to M3?',
        options: ['M4', 'M2', 'M1', 'H (reserve money)', 'None of the aggregates'],
        answer: 0,
        explain: 'M4 = M3 + total post-office deposits excluding NSCs — that extension defines the widest ring. M2 fails because it adds only post-office SAVINGS deposits, and it adds them to M1, not to M3; M1 fails because it is the core ring with no extension at all; H fails because it is the central bank’s base stack, not a rung of the aggregate ladder; and “none” fails because M4 exists precisely to carry this extension.',
      },
      {
        q: 'High-powered money H is the sum of:',
        options: ['currency with the public and demand deposits', 'currency, demand deposits and time deposits', 'currency in circulation, bankers’ deposits with the RBI and other deposits with the RBI', 'demand deposits and time deposits only', 'post-office deposits of every kind'],
        answer: 2,
        explain: 'H = currency in circulation + bankers’ deposits with the RBI + other deposits with the RBI — 380 + 60 + 10 = 450 in the census. Option 1 is most of M1’s core but omits other deposits and, crucially, adds no central-bank-side deposits; option 2 lists the broad components of M3, a money-supply ledger, not the base; option 4 (demand and time deposits) is pure commercial-bank liabilities and contains no currency; option 5 mixes the post-office rings of M2 and M4 into a base they do not belong to.',
      },
      {
        q: 'With cr = 0.5 and rr = 0.1, the refined money multiplier m equals:',
        options: ['10', '2.5', '2.286', '2.143', '0.6'],
        answer: 1,
        explain: 'm = (1 + cr)/(cr + rr) = 1.5/0.6 = 2.5. The 10 distractor is the simple deposit multiplier 1/rr — the no-leakage ceiling the cr leak drags down; 2.286 is the lever world where cr rises to 0.6; 2.143 is the lever world where rr rises to 0.2; and 0.6 is the denominator cr + rr, mistakenly printed as the ratio instead of 1.5 over it.',
      },
      {
        q: 'Which of the following is the MOST liquid aggregate in the census?',
        options: ['M4', 'M1', 'M3', 'M2', 'H'],
        answer: 1,
        explain: 'Liquidity decays as the rings widen, and M1 holds only spend-now claims — currency, demand deposits and other deposits — so it is the most liquid. M4 is the LEAST liquid of the four aggregates, the mirror-image trap; M3 adds time deposits that must mature; M2 adds post-office savings that must be withdrawn; and H is not even on the aggregate ladder — it is the base ledger the banking system multiplies.',
      },
    ] },
  ],
}
