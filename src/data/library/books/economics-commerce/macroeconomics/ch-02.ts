import type { Chapter, Lesson } from '../../../types'

/**
 * Macroeconomics — chapter 2 "Money and the Economy: The Macro View"
 * (CLOSED COMPLETE by the EXAM-GAP LANE RUN 13, 2026-12-12 — the
 * ALL-SUBJECTS rotation slot 4: economics-commerce, the macro book's
 * second exam-gap chapter; the whole chapter as a five-seat swarm, one
 * lesson per seat).
 *
 * The five seats: 2.1 'The Measures Census' (macro201 — 85/85, 6,340
 * words, 5 body + 6 solution figures; the M1-M4 census 760/785/1,200/1,235,
 * high-powered money 450, the refined multiplier 2.5, the two levers, key
 * [0,0,2,1,1]); 2.2 'The Money-Demand Trio' (macro202 — 96/96, 6,808 words,
 * 5 + 6 figures; the bond-price law 100/80/125/200, the speculative
 * schedule to the 4% trap floor, Baumol-Tobin n* = 5 / holdings 2,000 /
 * costs 200+200, key [1,0,4,0,4]); 2.3 'The LM Groundwork' (macro203 —
 * 78/78, 6,018 words, 5 + 8 figures, ORCHESTRATOR-WRITTEN after three
 * empty seat deaths per the amendment-5 ladder; the LM pairs
 * (2000,0)..(2600,6), slope k/h = 0.01, the +200/−400 shift arithmetic,
 * the adjustment map, key [3,0,0,0,1]); 2.4 'The Rate Ladder Previewed'
 * (macro204 — 114/114, 6,717 words, 5 + 6 figures; the 4% ±2% CPI target,
 * the six-member MPC, the 50 bp LAF corridor, the CRR/SLR arithmetic, key
 * [1,4,4,0,4]); 2.5 'Introductory Macroeconomics: Money and Banking'
 * (macro205 — 99/99, 7,035 words, 4 + 6 figures; the credit-creation
 * ladder to 10,000, the leakage multiplier 4, the five central-bank
 * functions, the chapter's review witnesses, key [1,4,3,1,3]).
 *
 * THE PIN REGISTER: docs/research/macro-ch02-wip/pin_check_macro201.py
 * (82/82 GREEN before any prose) pins every number the chapter prints and
 * the five quiz keys as pairwise distinct and library-fresh against the
 * live all-book census (zero free distinct-digit permutations remained —
 * the run-10/12 repeated-digit re-key precedent). Engine law held:
 * verify-first, all five engines green before assembly. The assembler
 * keeps each seat's prefixed helpers (macro2A..macro2E); the shipped
 * lesson objects are byte-pass-through from the parts.
 */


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


/**
 * part-macro202.ts — macroeconomics lesson 2.2 "The Money-Demand Trio"
 * (EXAM-GAP LANE RUN 13, seat 13-b, fast-tier relaunch).
 *
 * The lesson: why money is held at all when bonds pay interest. Keynes's
 * three motives named and separated — transactions (the Cambridge lump kY),
 * precautionary (the rainy-day buffer), speculative (the refuge from
 * bond-price risk) — priced through the bond-price law price = coupon/r
 * (10 a year forever: 100 at 10%, 80 at 12.5%, 125 at 8%, 200 at 5%), the
 * strictly inverse speculative schedule (12% → 100 up to 4% → 1,200, then
 * the horizontal trap floor), the Baumol-Tobin square-root inventory rule
 * (T = 20,000, b = 40, r = 10%: n* = 5, holdings 2,000, costs 200 + 200 =
 * 400, elasticity −1/2), and the liquidity trap where monetary expansion
 * buys idle balances and nothing else.
 *
 * Pinned numbers all recomputed in v-macro202.ts; palette = the spec vivid
 * warm table only; helpers prefixed macro2B so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (SPEC-CORE vivid table — warm hues only)       */
/* ------------------------------------------------------------------ */
const macro2B = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff', inkOnPaper: '#1c1917', paper: '#fffdf5',
} as const
const macro2BFONT = 'system-ui, sans-serif'

/* ------------------------------------------------------------------ */
/* macro2B SVG helpers (plain text only inside <text> — no $, no TeX;  */
/* negatives use the Unicode minus U+2212; strokes >= 1.2)             */
/* ------------------------------------------------------------------ */
const r2B = (v: number): number => Math.round(v * 10) / 10

const macro2BSvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${r2B(w)} ${r2B(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${macro2BFONT}">${body}</svg>`

const macro2BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color: string = macro2B.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${r2B(x)}" y="${r2B(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro2BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = macro2B.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r2B(x1)}" y1="${r2B(y1)}" x2="${r2B(x2)}" y2="${r2B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro2BDot = (x: number, y: number, color: string = macro2B.ink, r = 3.4): string =>
  `<circle cx="${r2B(x)}" cy="${r2B(y)}" r="${r}" fill="${color}"/>`

const macro2BRect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${r2B(x)}" y="${r2B(y)}" width="${r2B(w)}" height="${r2B(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

/* arrow: line + solid triangular head at the target */
const macro2BArrow = (x1: number, y1: number, x2: number, y2: number, color: string = macro2B.conn, w = 2.2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hl = 8
  const hx = x2 - hl * Math.cos(ang)
  const hy = y2 - hl * Math.sin(ang)
  const px = 3.6 * Math.sin(ang)
  const py = -3.6 * Math.cos(ang)
  const head = `${r2B(x2)},${r2B(y2)} ${r2B(hx + px)},${r2B(hy + py)} ${r2B(hx - px)},${r2B(hy - py)}`
  return `<line x1="${r2B(x1)}" y1="${r2B(y1)}" x2="${r2B(hx)}" y2="${r2B(hy)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${head}" fill="${color}"/>`
}

/* pill: chip label with the pill width COMPUTED from the label */
const macro2BPill = (x: number, y: number, label: string, color: string = macro2B.teal, size = 10, fill: string = macro2B.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return `<rect x="${r2B(x)}" y="${r2B(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${color}" stroke-width="1.6"/>` +
    `<text x="${r2B(x + w / 2)}" y="${r2B(y + h / 2 + size * 0.36)}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600">${label}</text>`
}

/* step-number badge: dark digit on a light disc, the disc RING carries the
   color; disc diameter 18 units (>= 10.5), digit font-size 11 (>= 10.5) */
const macro2BBadge = (cx: number, cy: number, digit: string, color: string = macro2B.mid): string =>
  `<circle cx="${r2B(cx)}" cy="${r2B(cy)}" r="9" fill="#fef3c7" stroke="${color}" stroke-width="2"/>` +
  `<text x="${r2B(cx)}" y="${r2B(cy + 3.9)}" font-size="11" fill="#1c1917" text-anchor="middle" font-weight="700">${digit}</text>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES (added section by section below)                       */
/* ------------------------------------------------------------------ */

/* F1 — the three-motive map: one wallet, three doors out of it */
const macro2BFig1 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(macro2BRect(10, 10, 660, 340, macro2B.paper, macro2B.structure, 1.4, 10))
  parts.push(macro2BTxt(340, 40, 'one wallet, three doors: the trio of money motives', 13, macro2B.ink, 'middle', '700'))
  // the wallet
  parts.push(macro2BRect(48, 140, 176, 92, macro2B.tintA, macro2B.structure, 2.6, 12))
  parts.push(macro2BTxt(136, 172, 'THE WALLET', 12, macro2B.tealInk, 'middle', '700'))
  parts.push(macro2BTxt(136, 192, 'money held today', 11, macro2B.ink, 'middle'))
  parts.push(macro2BTxt(136, 212, 'earns (almost) no interest', 10.5, macro2B.tealInk, 'middle'))
  // three doors
  const door = (y: number, badge: string, l1: string, l2: string, l3: string, stroke: string, badgeColor: string): void => {
    parts.push(macro2BRect(320, y, 300, 76, macro2B.paper, stroke, 2.2, 10))
    parts.push(macro2BBadge(342, y + 18, badge, badgeColor))
    parts.push(macro2BTxt(358, y + 22, l1, 12.5, macro2B.ink, 'start', '700'))
    parts.push(macro2BTxt(358, y + 40, l2, 11, macro2B.ink, 'start'))
    parts.push(macro2BTxt(358, y + 58, l3, 10.5, macro2B.tealInk, 'start'))
  }
  door(62, '1', 'transactions demand', 'sized by income: the k-fraction kY', 'cash between paycheque and purchase', macro2B.structure, macro2B.mid)
  door(152, '2', 'precautionary demand', 'the rainy-day buffer, income-linked', 'held for emergencies, not for yield', macro2B.conn, macro2B.conn)
  door(242, '3', 'speculative demand', 'refuge from bond-price risk', 'swings inversely with the rate r', macro2B.warn, macro2B.warn)
  // arrows out of the wallet
  parts.push(macro2BArrow(224, 186, 316, 100, macro2B.mid, 2.4))
  parts.push(macro2BArrow(224, 186, 316, 190, macro2B.conn, 2.4))
  parts.push(macro2BArrow(224, 186, 316, 280, macro2B.warn, 2.4))
  // footer law
  parts.push(macro2BLine(60, 330, 620, 330, macro2B.sep, 1.6, '6 5'))
  parts.push(macro2BTxt(340, 344, 'total money demand = transactions + precautionary + speculative', 11.5, macro2B.accent, 'middle', '700'))
  return macro2BSvg(680, 360, aria, parts.join(''))
}

/* F2 — the bond-price seesaw: coupon 10 on a rail, the 100/80/125/200 chips,
   and the 20% capital-loss walk along the bottom */
const macro2BFig2 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(macro2BRect(10, 10, 660, 340, macro2B.paper, macro2B.structure, 1.4, 10))
  parts.push(macro2BTxt(340, 40, 'the bond-price seesaw: price = coupon/r', 13, macro2B.ink, 'middle', '700'))
  parts.push(macro2BPill(248, 52, 'coupon 10 a year, priced forever', macro2B.conn, 10.5))
  parts.push(macro2BTxt(340, 86, 'rate up, price down', 11, macro2B.accent, 'middle', '700'))
  // the rail + four stations
  parts.push(macro2BLine(60, 95, 620, 95, macro2B.structure, 2.4))
  const station = (x: number, price: string, rate: string, color: string): void => {
    parts.push(macro2BLine(x, 95, x, 106, color, 1.8))
    parts.push(`<circle cx="${r2B(x)}" cy="130" r="24" fill="${macro2B.paper}" stroke="${color}" stroke-width="2.2"/>`)
    parts.push(macro2BTxt(x, 135, price, 13.5, macro2B.ink, 'middle', '700'))
    parts.push(macro2BTxt(x, 172, rate, 12, color, 'middle', '700'))
  }
  station(130, '80', 'r 12.5%', macro2B.warn)
  station(280, '100', 'r 10%', macro2B.teal)
  station(430, '125', 'r 8%', macro2B.mid)
  station(580, '200', 'r 5%', macro2B.conn)
  // the capital-loss walk
  parts.push(macro2BRect(40, 250, 180, 52, macro2B.paper, macro2B.mid, 1.8, 8))
  parts.push(macro2BTxt(130, 272, 'bought at 100', 12, macro2B.ink, 'middle', '700'))
  parts.push(macro2BTxt(130, 290, '(r = 10%)', 10.5, macro2B.tealInk, 'middle'))
  parts.push(macro2BArrow(220, 276, 258, 276, macro2B.conn, 2.2))
  parts.push(macro2BRect(258, 250, 200, 52, macro2B.paper, macro2B.conn, 1.8, 8))
  parts.push(macro2BTxt(358, 272, 'rate rises to 12.5%', 12, macro2B.ink, 'middle', '700'))
  parts.push(macro2BTxt(358, 290, 'price falls to 80', 10.5, macro2B.tealInk, 'middle'))
  parts.push(macro2BArrow(458, 276, 496, 276, macro2B.warn, 2.2))
  parts.push(macro2BRect(496, 250, 144, 52, macro2B.tintB, macro2B.warn, 2, 8))
  parts.push(macro2BTxt(568, 272, 'capital loss 20', 12, macro2B.warn, 'middle', '700'))
  parts.push(macro2BTxt(568, 290, '(20% of 100)', 10.5, macro2B.warn, 'middle'))
  // footer
  parts.push(macro2BLine(60, 322, 620, 322, macro2B.sep, 1.6, '6 5'))
  parts.push(macro2BTxt(340, 338, 'the fear of this walk is the speculative motive', 11.5, macro2B.accent, 'middle', '700'))
  return macro2BSvg(680, 360, aria, parts.join(''))
}

/* F3 — the speculative schedule curve through the six pinned pairs,
   trap floor shaded at 4% */
const macro2BFig3 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  const px = (m: number): number => 90 + (m * 530) / 1300
  const py = (r: number): number => 60 + ((13 - r) * 240) / 10
  const pairs: Array<[number, number]> = [[100, 12], [200, 10], [350, 8], [550, 6], [800, 5], [1200, 4]]
  parts.push(macro2BRect(10, 10, 660, 340, macro2B.paper, macro2B.structure, 1.4, 10))
  parts.push(macro2BTxt(340, 40, 'the speculative schedule: the rate falls, money demanded rises', 13, macro2B.ink, 'middle', '700'))
  // trap floor band (behind everything else)
  parts.push(macro2BRect(90, 270, 550, 12, macro2B.tintB, '', 0, 0, 0.55))
  // axes
  parts.push(macro2BLine(90, 55, 90, 310, macro2B.ink, 2))
  parts.push(macro2BLine(90, 310, 640, 310, macro2B.ink, 2))
  parts.push(macro2BTxt(80, 68, 'rate (%)', 11, macro2B.ink, 'end', '700'))
  parts.push(macro2BTxt(365, 346, 'speculative demand for money', 11.5, macro2B.ink, 'middle', '700'))
  // ticks
  const rateTicks = [12, 10, 8, 6, 5, 4]
  for (const r of rateTicks) {
    parts.push(macro2BLine(84, py(r), 90, py(r), macro2B.ink, 1.4))
    parts.push(macro2BTxt(80, py(r) + 4, String(r), 10.5, macro2B.mid, 'end'))
  }
  for (const m of [[0, '0'], [400, '400'], [800, '800'], [1200, '1,200']] as Array<[number, string]>) {
    parts.push(macro2BLine(px(m[0]), 310, px(m[0]), 316, macro2B.ink, 1.4))
    parts.push(macro2BTxt(px(m[0]), 328, m[1], 10.5, macro2B.mid))
  }
  // the schedule curve + dots + pair labels
  const pts = pairs.map(([m, r]) => `${r2B(px(m))},${r2B(py(r))}`).join(' ')
  parts.push(`<polyline points="${pts}" fill="none" stroke="${macro2B.accent}" stroke-width="2.6"/>`)
  for (const [m, r] of pairs) {
    parts.push(macro2BDot(px(m), py(r), macro2B.accent, 4))
    // the last pair's label rides higher: clear of the trap-floor band's top edge
    parts.push(macro2BTxt(px(m) + 14, m === 1200 ? py(r) - 16 : py(r) - 6, `(${m}, ${r}%)`, 10.5, macro2B.tealInk, 'start'))
  }
  // the horizontal trap floor beyond the last pair
  parts.push(macro2BLine(px(1200), py(4), 640, py(4), macro2B.warn, 2.4, '6 4'))
  parts.push(macro2BTxt(520, 298, 'trap floor at 4%: horizontal', 11, macro2B.warn, 'middle', '700'))
  return macro2BSvg(680, 360, aria, parts.join(''))
}

/* F4 — the Baumol-Tobin sawtooth: 5 refills, average 2,000, cost bars */
const macro2BFig4 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(macro2BRect(10, 10, 660, 340, macro2B.paper, macro2B.structure, 1.4, 10))
  parts.push(macro2BTxt(340, 40, 'the Baumol-Tobin sawtooth: 5 withdrawals, average 2,000', 13, macro2B.ink, 'middle', '700'))
  // sawtooth panel: y 0 at 300, 4,000 at 90; five 56-wide teeth from x 50
  parts.push(macro2BLine(46, 80, 46, 300, macro2B.ink, 1.8))
  parts.push(macro2BTxt(46, 74, 'holdings', 11, macro2B.ink, 'middle', '700'))
  const tops = 90
  const base = 300
  for (let i = 0; i < 5; i++) {
    const x0 = 50 + i * 56
    parts.push(macro2BLine(x0, tops, x0 + 56, base, macro2B.accent, 2.6))
    if (i < 4) parts.push(macro2BLine(x0 + 56, base, x0 + 56, tops, macro2B.conn, 1.8, '5 4'))
  }
  parts.push(macro2BLine(50, 195, 330, 195, macro2B.teal, 2, '7 5'))
  parts.push(macro2BTxt(336, 199, 'average 2,000', 11, macro2B.teal, 'start', '700'))
  parts.push(macro2BTxt(190, 64, 'each withdrawal 4,000', 11, macro2B.conn, 'middle', '700'))
  parts.push(macro2BArrow(130, 70, 108, 84, macro2B.conn, 1.6))
  // axes under the teeth
  parts.push(macro2BLine(46, 300, 340, 300, macro2B.ink, 2))
  parts.push(macro2BTxt(50, 316, '0', 10.5, macro2B.mid))
  parts.push(macro2BTxt(330, 316, '20,000', 10.5, macro2B.mid))
  parts.push(macro2BTxt(190, 338, 'the year: T = 20,000 spent evenly', 11, macro2B.ink, 'middle', '700'))
  // cost panel: two equal bars, 200 each
  parts.push(macro2BTxt(540, 64, 'the two costs at the optimum', 11.5, macro2B.ink, 'middle', '700'))
  parts.push(macro2BTxt(540, 90, 'average holdings T/(2n*) = 2,000', 11.5, macro2B.tealInk, 'middle', '600'))
  parts.push(macro2BTxt(540, 108, 'trip cost + interest foregone', 10.5, macro2B.mid, 'middle'))
  parts.push(macro2BRect(470, 200, 60, 100, macro2B.structure, '', 0, 4))
  parts.push(macro2BTxt(500, 255, '200', 12.5, macro2B.white, 'middle', '700'))
  parts.push(macro2BRect(570, 200, 60, 100, macro2B.conn, '', 0, 4))
  parts.push(macro2BTxt(600, 255, '200', 12.5, macro2B.white, 'middle', '700'))
  parts.push(macro2BLine(460, 300, 650, 300, macro2B.ink, 2))
  parts.push(macro2BTxt(500, 318, 'withdrawals', 10.5, macro2B.tealInk, 'middle', '600'))
  parts.push(macro2BTxt(500, 332, '5 × 40 = 200', 10.5, macro2B.tealInk))
  parts.push(macro2BTxt(600, 318, 'interest', 10.5, macro2B.accent, 'middle', '600'))
  parts.push(macro2BTxt(600, 332, '2,000 × 10% = 200', 10.5, macro2B.accent))
  return macro2BSvg(680, 360, aria, parts.join(''))
}

/* F5 — the total money-demand assembly: stacked bars + rate-sensitivity ladder */
const macro2BFig5 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(macro2BRect(10, 10, 660, 340, macro2B.paper, macro2B.structure, 1.4, 10))
  parts.push(macro2BTxt(340, 40, 'the total money-demand assembly: transactions + speculative', 13, macro2B.ink, 'middle', '700'))
  // left panel: stacked bars at three rates
  parts.push(macro2BLine(60, 60, 60, 290, macro2B.ink, 1.8))
  parts.push(macro2BLine(60, 290, 430, 290, macro2B.ink, 1.8))
  const bar = (x: number, totalTop: number, specLabel: string, specLabelX: number, specLabelAnchor: string, specLabelY: number, rateLabel: string): void => {
    parts.push(macro2BRect(x, 165, 70, 125, macro2B.structure, '', 0, 3))
    parts.push(macro2BTxt(x + 35, 232, '2,000', 12.5, macro2B.white, 'middle', '700'))
    parts.push(macro2BRect(x, totalTop, 70, 165 - totalTop, macro2B.tintA, macro2B.conn, 1.6, 3))
    if (specLabelX >= x) parts.push(macro2BTxt(x + 35, specLabelY, specLabel, 11, macro2B.ink, 'middle', '700'))
    else parts.push(macro2BTxt(specLabelX, specLabelY, specLabel, 11, macro2B.ink, specLabelAnchor as 'start' | 'end' | 'middle', '700'))
    parts.push(macro2BTxt(x + 35, 306, rateLabel, 11.5, macro2B.ink, 'middle', '700'))
    parts.push(macro2BTxt(x + 35, totalTop - 8, 'total ' + ['2,100', '2,200', '3,200'][[90, 210, 330].indexOf(x)], 11, macro2B.accent, 'middle', '700'))
  }
  bar(90, 158.75, '100', 84, 'end', 163, 'r 12%')
  bar(210, 152.5, '200', 204, 'end', 157, 'r 10%')
  bar(330, 90, '1,200', 365, 'middle', 133, 'r 4% (floor)')
  // legend
  parts.push(macro2BRect(90, 322, 12, 12, macro2B.structure, '', 0, 2))
  parts.push(macro2BTxt(108, 332, 'transactions 2,000 at every r (k = 0.25)', 10.5, macro2B.ink, 'start'))
  parts.push(macro2BRect(400, 322, 12, 12, macro2B.tintA, macro2B.conn, 1.4, 2))
  parts.push(macro2BTxt(418, 332, 'speculative: 100 / 200 / 1,200', 10.5, macro2B.ink, 'start'))
  // right panel: rate sensitivities
  parts.push(macro2BTxt(550, 64, 'rate sensitivities', 11.5, macro2B.ink, 'middle', '700'))
  const chip = (y: number, l1: string, l2: string, color: string): void => {
    parts.push(macro2BRect(460, y, 180, 44, macro2B.paper, color, 2, 8))
    parts.push(macro2BTxt(472, y + 18, l1, 11.5, macro2B.ink, 'start', '700'))
    parts.push(macro2BTxt(472, y + 35, l2, 10.5, macro2B.tealInk, 'start'))
  }
  chip(80, 'transactions', 'insensitive (first pass)', macro2B.structure)
  chip(140, 'precautionary', 'insensitive', macro2B.conn)
  chip(200, 'speculative', 'strictly inverse', macro2B.warn)
  return macro2BSvg(680, 360, aria, parts.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (for the exercise drills)                          */
/* ------------------------------------------------------------------ */

/* S-bond — the four price chips of one coupon-10 bond */
const macro2BSolBond = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(macro2BRect(8, 8, 424, 154, macro2B.paper, macro2B.structure, 1.4, 8))
  parts.push(macro2BTxt(220, 30, 'four prices of one coupon 10 bond', 12, macro2B.ink, 'middle', '700'))
  const st = (x: number, price: string, rate: string, color: string): void => {
    parts.push(`<circle cx="${r2B(x)}" cy="85" r="26" fill="${macro2B.paper}" stroke="${color}" stroke-width="2.2"/>`)
    parts.push(macro2BTxt(x, 90, price, 13.5, macro2B.ink, 'middle', '700'))
    parts.push(macro2BTxt(x, 132, rate, 11, color, 'middle', '700'))
  }
  st(80, '80', '12.5%', macro2B.warn)
  st(180, '100', '10%', macro2B.teal)
  st(280, '125', '8%', macro2B.mid)
  st(380, '200', '5%', macro2B.conn)
  parts.push(macro2BTxt(220, 152, 'price = 10/r', 11, macro2B.accent, 'middle', '700'))
  return macro2BSvg(440, 170, aria, parts.join(''))
}

/* S-loss — the capital-loss walk: 100 to 80, loss 20 (20%) */
const macro2BSolLoss = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(macro2BRect(8, 8, 424, 154, macro2B.paper, macro2B.structure, 1.4, 8))
  parts.push(macro2BTxt(220, 30, 'the capital-loss walk', 12, macro2B.ink, 'middle', '700'))
  parts.push(macro2BRect(30, 60, 120, 64, macro2B.paper, macro2B.mid, 1.8, 8))
  parts.push(macro2BTxt(90, 84, 'bought at 100', 11.5, macro2B.ink, 'middle', '700'))
  parts.push(macro2BTxt(90, 104, 'r = 10%', 10.5, macro2B.tealInk, 'middle'))
  parts.push(macro2BArrow(150, 92, 185, 92, macro2B.conn, 2.2))
  parts.push(macro2BRect(185, 60, 140, 64, macro2B.paper, macro2B.conn, 1.8, 8))
  parts.push(macro2BTxt(255, 84, 'price falls to 80', 11.5, macro2B.ink, 'middle', '700'))
  parts.push(macro2BTxt(255, 104, 'r = 12.5%', 10.5, macro2B.tealInk, 'middle'))
  parts.push(macro2BArrow(325, 92, 350, 92, macro2B.warn, 2.2))
  parts.push(macro2BRect(350, 60, 80, 64, macro2B.tintB, macro2B.warn, 2, 8))
  parts.push(macro2BTxt(390, 84, 'loss 20', 11.5, macro2B.warn, 'middle', '700'))
  parts.push(macro2BTxt(390, 104, '(20%)', 10.5, macro2B.warn, 'middle'))
  parts.push(macro2BTxt(220, 146, '100 \u2212 80 = 20 = 20% of 100', 11, macro2B.warn, 'middle', '600'))
  return macro2BSvg(440, 170, aria, parts.join(''))
}

/* S-sched — the six pinned pairs, mini plot with the trap floor */
const macro2BSolSched = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  const px = (m: number): number => 50 + (m * 330) / 1300
  const py = (r: number): number => 40 + ((13 - r) * 180) / 10
  const pairs: Array<[number, number]> = [[100, 12], [200, 10], [350, 8], [550, 6], [800, 5], [1200, 4]]
  parts.push(macro2BRect(8, 8, 424, 254, macro2B.paper, macro2B.structure, 1.4, 8))
  parts.push(macro2BTxt(215, 24, 'the six pinned pairs', 12, macro2B.ink, 'middle', '700'))
  parts.push(macro2BTxt(60, 28, 'rate (%)', 10.5, macro2B.ink, 'middle', '700'))
  parts.push(macro2BLine(50, 32, 50, 225, macro2B.ink, 1.8))
  parts.push(macro2BLine(50, 225, 395, 225, macro2B.ink, 1.8))
  for (const r of [12, 10, 8, 6, 5, 4]) {
    parts.push(macro2BLine(45, py(r), 50, py(r), macro2B.ink, 1.2))
    parts.push(macro2BTxt(42, py(r) + 4, String(r), 10.5, macro2B.mid, 'end'))
  }
  for (const m of [[0, '0'], [400, '400'], [800, '800'], [1200, '1,200']] as Array<[number, string]>) {
    parts.push(macro2BLine(px(m[0]), 225, px(m[0]), 230, macro2B.ink, 1.2))
    parts.push(macro2BTxt(px(m[0]), 241, m[1], 10.5, macro2B.mid))
  }
  parts.push(macro2BTxt(222, 258, 'speculative demand', 11, macro2B.ink, 'middle', '700'))
  const pts = pairs.map(([m, r]) => `${r2B(px(m))},${r2B(py(r))}`).join(' ')
  parts.push(`<polyline points="${pts}" fill="none" stroke="${macro2B.accent}" stroke-width="2.4"/>`)
  const labels: Array<[string, number, number, string]> = [
    ['(12%, 100)', 87, 51, 'start'], ['(10%, 200)', 113, 87, 'start'], ['(8%, 350)', 151, 123, 'start'],
    ['(6%, 550)', 202, 159, 'start'], ['(5%, 800)', 265, 177, 'start'], ['(4%, 1,200)', 354, 216, 'middle'],
  ]
  for (const [m, r] of pairs) parts.push(macro2BDot(px(m), py(r), macro2B.accent, 3.5))
  for (const [s, x, y, a] of labels) parts.push(macro2BTxt(x, y, s, 10.5, macro2B.tealInk, a as 'start' | 'middle'))
  parts.push(macro2BLine(px(1200), py(4), 395, py(4), macro2B.warn, 2, '5 4'))
  return macro2BSvg(440, 270, aria, parts.join(''))
}

/* S-camb — Cambridge k bars: 2,000 and 2,500 */
const macro2BSolCamb = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(macro2BRect(8, 8, 424, 204, macro2B.paper, macro2B.structure, 1.4, 8))
  parts.push(macro2BTxt(220, 28, 'Cambridge k = 0.25: income to money held', 12, macro2B.ink, 'middle', '700'))
  parts.push(macro2BLine(60, 40, 60, 160, macro2B.ink, 1.8))
  parts.push(macro2BLine(60, 160, 400, 160, macro2B.ink, 1.8))
  parts.push(macro2BRect(100, 80, 80, 80, macro2B.structure, '', 0, 3))
  parts.push(macro2BTxt(140, 124, '2,000', 12.5, macro2B.white, 'middle', '700'))
  parts.push(macro2BRect(280, 60, 80, 100, macro2B.structure, '', 0, 3))
  parts.push(macro2BTxt(320, 114, '2,500', 12.5, macro2B.white, 'middle', '700'))
  parts.push(macro2BTxt(140, 68, '0.25 × 8,000', 10.5, macro2B.tealInk, 'middle', '600'))
  parts.push(macro2BTxt(320, 48, '0.25 × 10,000', 10.5, macro2B.tealInk, 'middle', '600'))
  parts.push(macro2BTxt(140, 178, 'Y = 8,000', 11, macro2B.ink, 'middle', '700'))
  parts.push(macro2BTxt(320, 178, 'Y = 10,000', 11, macro2B.ink, 'middle', '700'))
  parts.push(macro2BTxt(220, 198, 'demand = 0.25 × income at P = 1', 10.5, macro2B.accent, 'middle', '600'))
  return macro2BSvg(440, 220, aria, parts.join(''))
}

/* S-bt — the sawtooth census with the two cost bars */
const macro2BSolBT = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(macro2BRect(8, 8, 424, 254, macro2B.paper, macro2B.structure, 1.4, 8))
  parts.push(macro2BTxt(219, 24, 'the sawtooth and its two costs', 12, macro2B.ink, 'middle', '700'))
  parts.push(macro2BLine(44, 50, 44, 225, macro2B.ink, 1.6))
  parts.push(macro2BTxt(44, 44, 'holdings', 10.5, macro2B.ink, 'middle', '700'))
  for (let i = 0; i < 5; i++) {
    const x0 = 48 + i * 34
    parts.push(macro2BLine(x0, 60, x0 + 34, 225, macro2B.accent, 2.2))
    if (i < 4) parts.push(macro2BLine(x0 + 34, 225, x0 + 34, 60, macro2B.conn, 1.4, '4 3'))
  }
  parts.push(macro2BLine(48, 142.5, 218, 142.5, macro2B.teal, 1.8, '6 4'))
  parts.push(macro2BTxt(224, 146, 'avg 2,000', 11, macro2B.teal, 'start', '700'))
  parts.push(macro2BTxt(133, 52, 'each withdrawal 4,000', 10.5, macro2B.conn, 'middle', '700'))
  parts.push(macro2BArrow(100, 56, 84, 70, macro2B.conn, 1.4))
  parts.push(macro2BLine(44, 225, 230, 225, macro2B.ink, 1.8))
  parts.push(macro2BTxt(48, 241, '0', 10.5, macro2B.mid))
  parts.push(macro2BTxt(218, 241, '20,000', 10.5, macro2B.mid))
  parts.push(macro2BTxt(133, 258, 'the year', 10.5, macro2B.ink, 'middle', '600'))
  parts.push(macro2BRect(300, 125, 50, 100, macro2B.structure, '', 0, 3))
  parts.push(macro2BTxt(325, 180, '200', 12, macro2B.white, 'middle', '700'))
  parts.push(macro2BRect(370, 125, 50, 100, macro2B.conn, '', 0, 3))
  parts.push(macro2BTxt(395, 180, '200', 12, macro2B.white, 'middle', '700'))
  parts.push(macro2BLine(295, 225, 425, 225, macro2B.ink, 1.6))
  parts.push(macro2BTxt(325, 241, 'withdrawals', 10.5, macro2B.tealInk, 'middle', '600'))
  parts.push(macro2BTxt(325, 254, '5 × 40', 10.5, macro2B.tealInk))
  parts.push(macro2BTxt(395, 241, 'interest', 10.5, macro2B.accent, 'middle', '600'))
  parts.push(macro2BTxt(395, 254, '2,000 × 0.10', 10.5, macro2B.accent))
  return macro2BSvg(440, 270, aria, parts.join(''))
}

/* S-trap — the trap drill: doubled supply, unmoved rate */
const macro2BSolTrap = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(macro2BRect(8, 8, 424, 204, macro2B.paper, macro2B.structure, 1.4, 8))
  parts.push(macro2BTxt(220, 28, 'the trap drill: doubled supply, unmoved rate', 12, macro2B.ink, 'middle', '700'))
  parts.push(macro2BLine(60, 44, 60, 180, macro2B.ink, 1.8))
  parts.push(macro2BLine(60, 180, 400, 180, macro2B.ink, 1.8))
  parts.push(macro2BLine(60, 120, 400, 120, macro2B.teal, 2.6))
  parts.push(macro2BTxt(230, 112, 'demand at the 4% floor: horizontal', 10.5, macro2B.tealInk, 'middle', '700'))
  parts.push(macro2BTxt(54, 124, '4%', 10.5, macro2B.mid, 'end'))
  parts.push(macro2BArrow(150, 120, 150, 80, macro2B.mid, 2.2))
  parts.push(macro2BTxt(150, 72, 'M1', 11, macro2B.mid, 'middle', '700'))
  parts.push(macro2BArrow(260, 120, 260, 60, macro2B.conn, 2.2))
  parts.push(macro2BTxt(260, 52, '2M1', 11, macro2B.conn, 'middle', '700'))
  parts.push(macro2BTxt(380, 196, 'money', 10.5, macro2B.ink, 'middle', '600'))
  parts.push(macro2BTxt(200, 200, 'added money sits idle: the rate stays at 4%', 10.5, macro2B.warn, 'middle', '700'))
  return macro2BSvg(440, 220, aria, parts.join(''))
}

/* ------------------------------------------------------------------ */
/* THE LESSON                                                          */
/* ------------------------------------------------------------------ */


/**
 * part-macro203.ts — part file for MACROECONOMICS lesson 2.3
 * "The LM Groundwork" (EXAM-GAP LANE RUN 13, seat 13-c — authored by the
 * ORCHESTRATOR under the amendment-5 ladder after three empty seat deaths,
 * the run-5 macro-ch.1 precedent).
 *
 * The lesson: the money market's two sides, the LM schedule derived from
 * M/P = L(Y, r) = kY − hr at the pinned world (M/P = 500, k = 0.25,
 * h = 25 → r = 0.01·Y − 20, slope k/h = 0.01, the four pinned pairs), the
 * slope's two regimes, the +200 and −400 shift arithmetic, and the
 * adjustment map that hands the IS-LM machinery to chapter 4.
 *
 * Pinned numbers all recomputed in v-macro203.ts; palette = the vivid warm
 * table only; helpers prefixed macro2C so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (COMMON_SPEC vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const macro2C = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff', inkOnPaper: '#1c1917', paper: '#fffdf5',
} as const
const macro2CFONT = 'system-ui, sans-serif'

const r2C = (v: number): number => Math.round(v * 10) / 10

const macro2CSvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${r2C(w)} ${r2C(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${macro2CFONT}">${body}</svg>`

const macro2CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color: string = macro2C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${r2C(x)}" y="${r2C(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro2CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = macro2C.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r2C(x1)}" y1="${r2C(y1)}" x2="${r2C(x2)}" y2="${r2C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro2CDot = (x: number, y: number, color: string = macro2C.ink, r = 3.4): string =>
  `<circle cx="${r2C(x)}" cy="${r2C(y)}" r="${r}" fill="${color}"/>`

const macro2CRect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${r2C(x)}" y="${r2C(y)}" width="${r2C(w)}" height="${r2C(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

const macro2CArrow = (x1: number, y1: number, x2: number, y2: number, color: string = macro2C.conn, w = 2.2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hl = 8
  const hx = x2 - hl * Math.cos(ang)
  const hy = y2 - hl * Math.sin(ang)
  const px = 3.6 * Math.sin(ang)
  const py = -3.6 * Math.cos(ang)
  const head = `${r2C(x2)},${r2C(y2)} ${r2C(hx + px)},${r2C(hy + py)} ${r2C(hx - px)},${r2C(hy - py)}`
  return `<line x1="${r2C(x1)}" y1="${r2C(y1)}" x2="${r2C(hx)}" y2="${r2C(hy)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${head}" fill="${color}"/>`
}

const macro2CPill = (x: number, y: number, label: string, color: string = macro2C.teal, size = 10.5, fill: string = macro2C.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return `<rect x="${r2C(x)}" y="${r2C(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${color}" stroke-width="1.6"/>` +
    `<text x="${r2C(x + w / 2)}" y="${r2C(y + h / 2 + size * 0.36)}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600">${label}</text>`
}

const macro2CBadge = (cx: number, cy: number, digit: string, color: string = macro2C.mid): string =>
  `<circle cx="${r2C(cx)}" cy="${r2C(cy)}" r="9" fill="#fef3c7" stroke="${color}" stroke-width="2"/>` +
  `<text x="${r2C(cx)}" y="${r2C(cy + 3.9)}" font-size="11" fill="#1c1917" text-anchor="middle" font-weight="700">${digit}</text>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the money market cross: vertical MS, two L schedules, two equilibria */
const macro2CFig1 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(macro2CRect(10, 10, 660, 320, macro2C.paper, macro2C.structure, 1.4, 10))
  p.push(macro2CTxt(340, 40, 'the money market at two income levels', 13, macro2C.ink, 'middle', '700'))
  // axes: M/P demanded on x, r on y
  p.push(macro2CLine(80, 60, 80, 280, macro2C.ink, 1.6))
  p.push(macro2CLine(80, 280, 620, 280, macro2C.ink, 1.6))
  p.push(macro2CTxt(60, 52, 'r', 12, macro2C.ink, 'middle', '700'))
  p.push(macro2CTxt(630, 296, 'M/P demanded', 11.5, macro2C.ink, 'end', '700'))
  // supply: vertical at M/P = 500
  p.push(macro2CLine(400, 60, 400, 280, macro2C.structure, 3.2))
  p.push(macro2CTxt(400, 296, 'MS at M/P = 500', 11.5, macro2C.tealInk, 'middle', '700'))
  // L(Y=2200): from (550, r=0) to (425, r=5): screen x 400->287.5, y 280->60
  p.push(macro2CLine(537.5, 280, 287.5, 60, macro2C.conn, 2.2))
  p.push(macro2CTxt(575, 240, 'L at Y = 2,200', 11, macro2C.conn, 'start', '600'))
  // L(Y=2400): from (600, r=0) to (475, r=5)
  p.push(macro2CLine(587.5, 280, 337.5, 60, macro2C.accent, 2.2))
  p.push(macro2CTxt(575, 100, 'L at Y = 2,400', 11, macro2C.accent, 'start', '600'))
  // equilibria on the supply line: (500, r=2) -> screen (400, 205.7); (500, r=4) -> (400, 131.4)
  p.push(macro2CDot(400, 205.7, macro2C.conn, 6))
  p.push(macro2CDot(400, 131.4, macro2C.accent, 6))
  p.push(macro2CTxt(455, 209, 'r = 2', 11, macro2C.conn, 'start', '700'))
  p.push(macro2CTxt(455, 135, 'r = 4', 11, macro2C.accent, 'start', '700'))
  // r axis ticks away from geometry
  p.push(macro2CTxt(72, 210, '2', 11, macro2C.ink, 'end'))
  p.push(macro2CTxt(72, 136, '4', 11, macro2C.ink, 'end'))
  // footer law
  p.push(macro2CLine(50, 306, 630, 306, macro2C.sep, 1.6, '6 5'))
  p.push(macro2CTxt(340, 322, 'supply is fixed at a point in time: the central bank sets M, prices are sticky short-run', 11, macro2C.tealInk, 'middle', '600'))
  return macro2CSvg(680, 340, aria, p.join(''))
}

/* F2 — the LM schedule through the four pinned pairs */
const macro2CFig2 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(macro2CRect(10, 10, 660, 320, macro2C.paper, macro2C.structure, 1.4, 10))
  p.push(macro2CTxt(340, 40, 'the LM schedule: every pair that clears the money market', 13, macro2C.ink, 'middle', '700'))
  // axes: Y 1900..2700 -> x 120..620; r 0..7 -> y 280..60
  p.push(macro2CLine(100, 60, 100, 280, macro2C.ink, 1.6))
  p.push(macro2CLine(100, 280, 630, 280, macro2C.ink, 1.6))
  p.push(macro2CTxt(88, 52, 'r', 12, macro2C.ink, 'middle', '700'))
  p.push(macro2CTxt(630, 296, 'Y (income)', 11.5, macro2C.ink, 'end', '700'))
  // the LM line through the pairs: (2000,0)->(170,280) .. (2600,6)->(470,108.6); extend to r=7 -> (520,85.7)
  p.push(macro2CLine(170, 280, 520, 85.7, macro2C.accent, 2.8))
  const pts: Array<[number, number, string, number, number]> = [
    [2000, 0, '(2,000, 0)', 184, 296],
    [2200, 2, '(2,200, 2)', 284, 233.1],
    [2400, 4, '(2,400, 4)', 384, 181.7],
    [2600, 6, '(2,600, 6)', 484, 130.3],
  ]
  for (const [y0, r0, label, lx, ly] of pts) {
    const x = 170 + (y0 - 2000) * 0.5
    const yy = 280 - r0 * 31.43
    p.push(macro2CDot(x, yy, macro2C.accent, 6))
    p.push(macro2CTxt(lx, ly, label, 10.5, macro2C.ink, 'start', '600'))
  }
  // slope chip, clear of the line (below-right of its lower reach)
  p.push(macro2CPill(120, 96, 'slope k/h = 0.25/25 = 0.01', macro2C.tealInk))
  p.push(macro2CPill(120, 130, 'r = 0.01\u00b7Y \u2212 20', macro2C.accent))
  // footer
  p.push(macro2CLine(50, 306, 630, 306, macro2C.sep, 1.6, '6 5'))
  p.push(macro2CTxt(340, 322, 'each pair solves 500 = 0.25\u00b7Y \u2212 25\u00b7r exactly: the schedule is the solved locus', 11, macro2C.tealInk, 'middle', '600'))
  return macro2CSvg(680, 340, aria, p.join(''))
}

/* F3 — the rightward shift: M/P 500 -> 550 moves LM +200 */
const macro2CFig3 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(macro2CRect(10, 10, 660, 320, macro2C.paper, macro2C.structure, 1.4, 10))
  p.push(macro2CTxt(340, 40, 'a supply rise slides the whole schedule right', 13, macro2C.ink, 'middle', '700'))
  p.push(macro2CLine(100, 60, 100, 280, macro2C.ink, 1.6))
  p.push(macro2CLine(100, 280, 630, 280, macro2C.ink, 1.6))
  p.push(macro2CTxt(88, 52, 'r', 12, macro2C.ink, 'middle', '700'))
  p.push(macro2CTxt(630, 296, 'Y (income)', 11.5, macro2C.ink, 'end', '700'))
  // LM1: r = 0.01Y - 20 through (170,280) .. (520,85.7); LM2 shifted +100px
  p.push(macro2CLine(170, 280, 440, 128.6, macro2C.mid, 2.8))
  p.push(macro2CLine(270, 280, 540, 128.6, macro2C.accent, 2.8, '7 5'))
  p.push(macro2CTxt(150, 300, 'LM (500)', 11, macro2C.mid, 'start', '700'))
  p.push(macro2CTxt(545, 122, 'LM\u2032 (550)', 11, macro2C.accent, 'start', '700'))
  // the +200 arrow at r=2 (y=217.1): from x=270 to x=370
  p.push(macro2CArrow(278, 217, 362, 217, macro2C.conn, 2.4))
  p.push(macro2CTxt(320, 207, '+200', 11.5, macro2C.conn, 'middle', '700'))
  p.push(macro2CDot(270, 217, macro2C.mid, 6))
  p.push(macro2CDot(370, 217, macro2C.accent, 6))
  p.push(macro2CTxt(382, 236, 'at r = 2: 2,200 \u2192 2,400', 10.5, macro2C.ink, 'start', '600'))
  // the arithmetic pill, clear of both lines
  p.push(macro2CPill(120, 96, 'shift = \u0394(M/P)/k = 50/0.25 = 200', macro2C.tealInk))
  p.push(macro2CLine(50, 306, 630, 306, macro2C.sep, 1.6, '6 5'))
  p.push(macro2CTxt(340, 322, 'same price level, more nominal money: every r now pairs with a larger Y', 11, macro2C.tealInk, 'middle', '600'))
  return macro2CSvg(680, 340, aria, p.join(''))
}

/* F4 — the leftward shift: P 1 -> 1.25 cuts real balances, LM moves −400 */
const macro2CFig4 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(macro2CRect(10, 10, 660, 320, macro2C.paper, macro2C.structure, 1.4, 10))
  p.push(macro2CTxt(340, 40, 'a price rise shrinks real balances: the schedule slides left', 13, macro2C.ink, 'middle', '700'))
  p.push(macro2CLine(100, 60, 100, 280, macro2C.ink, 1.6))
  p.push(macro2CLine(100, 280, 630, 280, macro2C.ink, 1.6))
  p.push(macro2CTxt(88, 52, 'r', 12, macro2C.ink, 'middle', '700'))
  p.push(macro2CTxt(630, 296, 'Y (income)', 11.5, macro2C.ink, 'end', '700'))
  // LM1 solid (M/P=500), LM'' dashed shifted LEFT 400 units = 200px
  p.push(macro2CLine(370, 280, 640, 128.6, macro2C.mid, 2.8))
  p.push(macro2CLine(170, 280, 440, 128.6, macro2C.accent, 2.8, '7 5'))
  p.push(macro2CTxt(385, 300, 'LM (500)', 11, macro2C.mid, 'start', '700'))
  p.push(macro2CTxt(150, 262, 'LM\u2033 (400)', 11, macro2C.accent, 'start', '700'))
  // the −400 arrow at r=4 (y=154.3): from x=495 back to x=295
  p.push(macro2CArrow(503, 154, 303, 154, macro2C.warn, 2.4))
  p.push(macro2CTxt(400, 144, '\u2212400', 11.5, macro2C.warn, 'middle', '700'))
  p.push(macro2CDot(495, 154, macro2C.mid, 6))
  p.push(macro2CDot(295, 154, macro2C.accent, 6))
  p.push(macro2CTxt(170, 180, 'at r = 4: 2,400 \u2192 2,000', 10.5, macro2C.ink, 'start', '600'))
  p.push(macro2CPill(120, 96, 'real balances 500 \u2192 400 (M = 500, P = 1.25)', macro2C.tealInk))
  p.push(macro2CLine(50, 306, 630, 306, macro2C.sep, 1.6, '6 5'))
  p.push(macro2CTxt(340, 322, 'nominal M unchanged, prices up: the same arithmetic as a tighter money supply', 11, macro2C.tealInk, 'middle', '600'))
  return macro2CSvg(680, 340, aria, p.join(''))
}

/* F5 — the adjustment map: two probes off the LM line */
const macro2CFig5 = ({ aria }: { aria: string }): string => {
  const p: string[] = []
  p.push(macro2CRect(10, 10, 660, 320, macro2C.paper, macro2C.structure, 1.4, 10))
  p.push(macro2CTxt(340, 40, 'the adjustment map: two probes off the schedule', 13, macro2C.ink, 'middle', '700'))
  p.push(macro2CLine(100, 60, 100, 280, macro2C.ink, 1.6))
  p.push(macro2CLine(100, 280, 630, 280, macro2C.ink, 1.6))
  p.push(macro2CTxt(88, 52, 'r', 12, macro2C.ink, 'middle', '700'))
  p.push(macro2CTxt(630, 296, 'Y (income)', 11.5, macro2C.ink, 'end', '700'))
  // the LM line as on F2
  p.push(macro2CLine(170, 280, 520, 85.7, macro2C.accent, 2.8))
  p.push(macro2CTxt(232, 234, 'LM', 12, macro2C.accent, 'end', '700'))
  // probe A (2400, 2): BELOW the line - excess demand, r rises (arrow up)
  p.push(macro2CDot(370, 230, macro2C.warn, 6))
  p.push(macro2CArrow(370, 222, 370, 180, macro2C.warn, 2))
  p.push(macro2CTxt(356, 226, '(2,400, 2)', 10.5, macro2C.warn, 'end', '700'))
  p.push(macro2CTxt(382, 248, 'L = 550 > 500', 10.5, macro2C.warn, 'start', '700'))
  p.push(macro2CTxt(382, 264, 'excess demand \u2192 r rises', 10.5, macro2C.warn, 'start'))
  // probe B (2000, 2): ABOVE the line - excess supply, r falls (arrow down)
  p.push(macro2CDot(460, 100, macro2C.conn, 6))
  p.push(macro2CArrow(460, 106, 460, 120, macro2C.conn, 2))
  p.push(macro2CTxt(472, 60, '(2,000, 2): L = 450 < 500', 10.5, macro2C.conn, 'start', '700'))
  p.push(macro2CTxt(472, 76, 'excess supply \u2192 r falls', 10.5, macro2C.conn, 'start'))
  // the on-curve anchor chip, clear of both probes
  p.push(macro2CPill(380, 286, 'on LM: L = M/P exactly', macro2C.tealInk))
  p.push(macro2CLine(50, 306, 630, 306, macro2C.sep, 1.6, '6 5'))
  p.push(macro2CTxt(340, 322, 'below the schedule the market bids r up; above it, r sags back to the line', 11, macro2C.tealInk, 'middle', '600'))
  return macro2CSvg(680, 340, aria, p.join(''))
}

/* ------------------------------------------------------------------ */
/* LESSON                                                              */
/* ------------------------------------------------------------------ */


/**
 * part-macro204.ts — part file for MACROECONOMICS lesson 2.4
 * "The Rate Ladder Previewed" (EXAM-GAP LANE RUN 13, seat 13-d, third-wave
 * relaunch — two prior seats died empty; this seat is the sanctioned retry).
 *
 * The lesson: the central bank's side of the money market — the mandate
 * written into law (flexible inflation targeting: the 4% CPI target, the
 * ±2% band 2–6%, the RBI Act section 45ZA frame, the failure clause of
 * three consecutive quarters outside the band → a report to the
 * Government); the MPC census (six members — the Governor as chair, a
 * Deputy Governor in charge of monetary policy, one RBI officer, three
 * external members — majority decision, the Governor's casting vote, at
 * least one meeting every two months, every decision published with the
 * resolution and the minutes); the instrument rack (repo, SDF, MSF, bank
 * rate, CRR, SLR, OMO — seven named), the 50 bp LAF corridor (SDF = repo
 * − 25 bp floor, MSF = repo + 25 bp ceiling) and the lesson's OWN
 * illustrative reserve arithmetic (NDTL 10,000 → CRR 4% = 400, SLR 18% =
 * 1,800, lendable 7,800); the five-rung transmission ladder (policy rate →
 * overnight market → deposit and lending rates → credit demand → aggregate
 * demand) with the honest-lags paragraph; and the no-duplication doorway
 * to the monetary-economics book.
 *
 * Pinned numbers (recomputed in v-macro204.ts): target 4% band ±2%
 * (2–6%); failure = three consecutive quarters; MPC 6 (3 external);
 * meetings at least once every two months (at least 6 a year); corridor 50 bp
 * (SDF = repo − 25, MSF = repo + 25); repo 6.00% → 5.75%/6.25%; repo
 * 6.50% → 6.25%/6.75%; NDTL 10,000 (illustrative) → 400 + 1,800 →
 * lendable 7,800; ladder 5 rungs; instrument census 7.
 * Palette = macro2D (vivid warm table only); helpers prefixed macro2D so
 * sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (COMMON_SPEC warm-hue table — no blue/indigo)  */
/* ------------------------------------------------------------------ */
const macro2D = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff', inkOnPaper: '#1c1917', paper: '#fffdf5',
} as const
const macro2DFONT = 'system-ui, sans-serif'

/* ------------------------------------------------------------------ */
/* macro2D SVG helpers (plain text only inside <text> — no $, no TeX;  */
/* negatives use the Unicode minus U+2212; strokes >= 1.2)             */
/* ------------------------------------------------------------------ */
const r2D = (v: number): number => Math.round(v * 10) / 10

const macro2DSvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${r2D(w)} ${r2D(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${macro2DFONT}">${body}</svg>`

const macro2DTxt = (
  x: number, y: number, s: string,
  size = 12.5, color: string = macro2D.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${r2D(x)}" y="${r2D(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro2DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = macro2D.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r2D(x1)}" y1="${r2D(y1)}" x2="${r2D(x2)}" y2="${r2D(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro2DDot = (x: number, y: number, color: string = macro2D.ink, r = 3.4): string =>
  `<circle cx="${r2D(x)}" cy="${r2D(y)}" r="${r}" fill="${color}"/>`

const macro2DRect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${r2D(x)}" y="${r2D(y)}" width="${r2D(w)}" height="${r2D(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

/* arrow: line + solid triangular head at the target */
const macro2DArrow = (x1: number, y1: number, x2: number, y2: number, color: string = macro2D.conn, w = 2.2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hl = 8
  const hx = x2 - hl * Math.cos(ang)
  const hy = y2 - hl * Math.sin(ang)
  const px = 3.6 * Math.sin(ang)
  const py = -3.6 * Math.cos(ang)
  const head = `${r2D(x2)},${r2D(y2)} ${r2D(hx + px)},${r2D(hy + py)} ${r2D(hx - px)},${r2D(hy - py)}`
  return `<line x1="${r2D(x1)}" y1="${r2D(y1)}" x2="${r2D(hx)}" y2="${r2D(hy)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${head}" fill="${color}"/>`
}

/* pill: chip label with the pill width COMPUTED from the label */
const macro2DPill = (x: number, y: number, label: string, color: string = macro2D.teal, size = 10.5, fill: string = macro2D.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return `<rect x="${r2D(x)}" y="${r2D(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${color}" stroke-width="1.6"/>` +
    `<text x="${r2D(x + w / 2)}" y="${r2D(y + h / 2 + size * 0.36)}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600">${label}</text>`
}

/* step-number badge: dark digit on a light disc, the disc RING carries the
   color; disc diameter 18 units (>= 10.5), digit font-size 11 (>= 10.5) */
const macro2DBadge = (cx: number, cy: number, digit: string, color: string = macro2D.mid): string =>
  `<circle cx="${r2D(cx)}" cy="${r2D(cy)}" r="9" fill="#fef3c7" stroke="${color}" stroke-width="2"/>` +
  `<text x="${r2D(cx)}" y="${r2D(cy + 3.9)}" font-size="11" fill="#1c1917" text-anchor="middle" font-weight="700">${digit}</text>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the mandate dial: the 4% target inside the 2–6% band + failure chip */
const macro2DFig1 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(macro2DRect(10, 10, 660, 290, macro2D.paper, macro2D.structure, 1.4, 10))
  parts.push(macro2DTxt(340, 38, 'the mandate dial \u00b7 the 4% target inside the 2\u20136% band', 13, macro2D.ink, 'middle', '700'))
  parts.push(macro2DTxt(340, 56, 'CPI inflation on the horizontal \u2014 percent a year', 11, macro2D.mid))
  // the tolerance band 2–6 (x: 1%→7% maps to 60→620)
  parts.push(macro2DRect(153.3, 142, 373.4, 28, macro2D.tintA, macro2D.sep, 1.8, 4))
  parts.push(macro2DTxt(160, 132, 'the tolerance band \u00b7 \u00b12%', 12, macro2D.conn, 'start', '700'))
  // the number line + ticks
  parts.push(macro2DLine(60, 170, 620, 170, macro2D.ink, 2))
  const tick = (v: number): number => 60 + (v - 1) * 93.333
  for (const v of [1, 2, 3, 4, 5, 6, 7]) {
    parts.push(macro2DLine(tick(v), 164, tick(v), 176, macro2D.ink, 1.6))
    parts.push(macro2DTxt(tick(v), 196, `${v}%`, 11.5, macro2D.mid))
  }
  // the 4% target
  parts.push(macro2DLine(340, 100, 340, 180, macro2D.accent, 2.4, '4 4'))
  parts.push(macro2DDot(340, 170, macro2D.accent, 5))
  parts.push(macro2DPill(296, 76, 'target 4% CPI', macro2D.accent))
  // an illustrative print at 6.4% — outside, above 6
  parts.push(macro2DTxt(564, 106, 'a 6.4% print', 11.5, macro2D.warn, 'middle', '700'))
  parts.push(macro2DLine(564, 112, 564, 162, macro2D.warn, 1.6, '3 3'))
  parts.push(macro2DDot(564, 170, macro2D.warn, 5))
  parts.push(macro2DTxt(564, 218, 'outside \u2014 above 6', 11, macro2D.warn, 'middle', '600'))
  // the failure-clause footnote chip
  parts.push(macro2DRect(60, 236, 560, 40, macro2D.tintB, macro2D.accent, 1.8, 8))
  parts.push(macro2DTxt(340, 253, 'failure clause \u00b7 three consecutive quarters outside the 2\u20136% band', 12, macro2D.inkOnPaper, 'middle', '600'))
  parts.push(macro2DTxt(340, 269, '\u2192 a written report to the Government', 11.5, macro2D.accent, 'middle', '600'))
  return macro2DSvg(680, 310, aria, parts.join(''))
}

/* F2 — the MPC table-map: six seats around the resolution table */
const macro2DFig2 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(macro2DRect(10, 10, 660, 360, macro2D.paper, macro2D.structure, 1.4, 10))
  parts.push(macro2DTxt(340, 40, 'the MPC table-map \u00b7 six seats, one casting vote', 13, macro2D.ink, 'middle', '700'))
  parts.push(macro2DPill(226, 52, 'at least one meeting every two months', macro2D.teal))
  // the resolution table
  parts.push(macro2DRect(270, 150, 140, 110, macro2D.tintA, macro2D.structure, 2.4, 10))
  parts.push(macro2DTxt(340, 196, 'the resolution', 11.5, macro2D.tealInk, 'middle', '700'))
  parts.push(macro2DTxt(340, 214, 'table', 11.5, macro2D.tealInk, 'middle', '700'))
  // six seat cards (left column: the RBI three; right column: the external three)
  const card = (x: number, y: number, title: string, sub: string, stroke: string): void => {
    parts.push(macro2DRect(x, y, 200, 76, macro2D.paper, stroke, 2, 8))
    parts.push(macro2DTxt(x + 16, y + 26, title, 12.5, macro2D.ink, 'start', '700'))
    parts.push(macro2DTxt(x + 16, y + 46, sub, 10.5, macro2D.mid, 'start', '600'))
  }
  card(40, 78, 'the Governor', 'chair of the committee', macro2D.structure)
  parts.push(macro2DPill(62, 128, 'casting vote on a 3\u20133 tie', macro2D.accent))
  card(40, 162, 'a Deputy Governor', 'in charge of monetary policy', macro2D.structure)
  card(40, 246, 'one RBI officer', 'the bank\u2019s own officer', macro2D.structure)
  card(440, 78, 'external member one', 'appointed by the Government', macro2D.conn)
  card(440, 162, 'external member two', 'appointed by the Government', macro2D.conn)
  card(440, 246, 'external member three', 'appointed by the Government', macro2D.conn)
  // footer rule bar
  parts.push(macro2DRect(40, 326, 600, 30, macro2D.tintB, macro2D.sep, 1.8, 8))
  parts.push(macro2DTxt(340, 345, 'decision by majority \u00b7 casting vote to the Governor on a tie \u00b7 minutes published', 11.5, macro2D.tealInk, 'middle', '600'))
  return macro2DSvg(680, 380, aria, parts.join(''))
}

/* F3 — the LAF corridor: repo mid-rail, SDF floor, MSF ceiling, call rate bouncing */
const macro2DFig3 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(macro2DRect(10, 10, 660, 310, macro2D.paper, macro2D.structure, 1.4, 10))
  parts.push(macro2DTxt(340, 38, 'the LAF corridor at a repo of 6.00%', 13, macro2D.ink, 'middle', '700'))
  parts.push(macro2DTxt(340, 60, 'the overnight call rate bounces in the corridor', 11, macro2D.mid))
  // three rails
  parts.push(macro2DLine(170, 80, 500, 80, macro2D.accent, 2.8))
  parts.push(macro2DLine(170, 170, 500, 170, macro2D.structure, 2.8))
  parts.push(macro2DLine(170, 260, 500, 260, macro2D.teal, 2.8))
  // left labels (anchored outside the rails)
  parts.push(macro2DTxt(160, 76, 'MSF 6.25%', 12, macro2D.accent, 'end', '700'))
  parts.push(macro2DTxt(160, 92, 'ceiling \u00b7 repo + 25 bp', 10.5, macro2D.mid, 'end', '600'))
  parts.push(macro2DTxt(160, 166, 'repo 6.00%', 12, macro2D.ink, 'end', '700'))
  parts.push(macro2DTxt(160, 182, 'the overnight anchor', 10.5, macro2D.mid, 'end', '600'))
  parts.push(macro2DTxt(160, 256, 'SDF 5.75%', 12, macro2D.tealInk, 'end', '700'))
  parts.push(macro2DTxt(160, 272, 'floor \u00b7 repo \u2212 25 bp', 10.5, macro2D.mid, 'end', '600'))
  // the call rate bouncing between the rails
  const bounce: Array<[number, number]> = [[200, 140], [250, 210], [300, 100], [350, 190], [400, 120], [450, 230], [480, 155]]
  for (let i = 0; i < bounce.length - 1; i++) {
    parts.push(macro2DLine(bounce[i][0], bounce[i][1], bounce[i + 1][0], bounce[i + 1][1], macro2D.grid, 2, '5 4'))
  }
  for (const [bx, by] of bounce) parts.push(macro2DDot(bx, by, macro2D.conn, 3.4))
  // the 50 bp width bracket
  parts.push(macro2DLine(530, 80, 530, 260, macro2D.ink, 1.8))
  parts.push(macro2DLine(530, 80, 540, 80, macro2D.ink, 1.8))
  parts.push(macro2DLine(530, 260, 540, 260, macro2D.ink, 1.8))
  parts.push(macro2DArrow(530, 170, 530, 88, macro2D.conn, 1.8))
  parts.push(macro2DArrow(530, 170, 530, 252, macro2D.conn, 1.8))
  parts.push(macro2DPill(544, 160, 'width 50 bp', macro2D.ink))
  // footnote pill
  parts.push(macro2DPill(187, 296, 'the corridor is 50 bp wide \u2014 half a percentage point', macro2D.teal))
  return macro2DSvg(680, 330, aria, parts.join(''))
}

/* F4 — the reserve arithmetic stack: NDTL 10,000 → 400 + 1,800 + 7,800 */
const macro2DFig4 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(macro2DRect(10, 10, 660, 420, macro2D.paper, macro2D.structure, 1.4, 10))
  parts.push(macro2DTxt(340, 38, 'the reserve arithmetic stack (NDTL 10,000)', 13, macro2D.ink, 'middle', '700'))
  // baseline
  parts.push(macro2DLine(60, 380, 620, 380, macro2D.ink, 2))
  // column 1 — the whole NDTL
  parts.push(macro2DRect(80, 30, 90, 350, macro2D.tintB, macro2D.sep, 2, 6))
  parts.push(macro2DTxt(125, 150, 'NDTL', 13, macro2D.ink, 'middle', '700'))
  parts.push(macro2DTxt(125, 170, '10,000', 12.5, macro2D.ink, 'middle', '700'))
  parts.push(macro2DTxt(125, 192, 'the teaching world', 10.5, macro2D.mid, 'middle', '600'))
  parts.push(macro2DTxt(125, 210, '(illustrative)', 10.5, macro2D.mid, 'middle', '600'))
  // column 2 — CRR 400
  parts.push(macro2DRect(210, 366, 90, 14, macro2D.teal, macro2D.tealInk, 1.4, 3))
  parts.push(macro2DTxt(255, 356, '400', 12.5, macro2D.tealInk, 'middle', '700'))
  // column 3 — SLR 1,800
  parts.push(macro2DRect(340, 317, 90, 63, macro2D.conn, macro2D.accent, 1.4, 3))
  parts.push(macro2DTxt(385, 309, '1,800', 12.5, macro2D.conn, 'middle', '700'))
  // column 4 — lendable 7,800
  parts.push(macro2DRect(470, 107, 90, 273, macro2D.structure, macro2D.mid, 1.4, 3))
  parts.push(macro2DTxt(515, 99, '7,800', 12.5, macro2D.ink, 'middle', '700'))
  parts.push(macro2DTxt(515, 240, 'lendable base', 10.5, macro2D.white, 'middle', '700'))
  // role labels under the baseline
  parts.push(macro2DTxt(125, 398, 'the deposit book', 10.5, macro2D.mid, 'middle', '600'))
  parts.push(macro2DTxt(255, 398, 'cash with the RBI', 10.5, macro2D.tealInk, 'middle', '600'))
  parts.push(macro2DTxt(385, 398, 'own liquid assets', 10.5, macro2D.conn, 'middle', '600'))
  parts.push(macro2DTxt(515, 398, 'lendable for credit', 10.5, macro2D.structure, 'middle', '600'))
  parts.push(macro2DTxt(125, 414, 'the teaching world', 10.5, macro2D.mid, 'middle', '600'))
  parts.push(macro2DTxt(255, 414, 'no interest is paid', 10.5, macro2D.tealInk, 'middle', '600'))
  parts.push(macro2DTxt(385, 414, 'the bank\u2019s own stock', 10.5, macro2D.conn, 'middle', '600'))
  parts.push(macro2DTxt(515, 414, 'can fund new loans', 10.5, macro2D.structure, 'middle', '600'))
  return macro2DSvg(680, 440, aria, parts.join(''))
}

/* F5 — the five-rung transmission ladder + the lag honesty chip */
const macro2DFig5 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(macro2DRect(10, 10, 660, 390, macro2D.paper, macro2D.structure, 1.4, 10))
  parts.push(macro2DTxt(340, 38, 'the transmission ladder \u00b7 five rungs from the policy rate down', 13, macro2D.ink, 'middle', '700'))
  const rungs: Array<[string, string, string]> = [
    ['the policy rate', 'repo \u2014 the LAF\u2019s overnight anchor', macro2D.structure],
    ['the overnight market', 'the call rate bounces in the corridor', macro2D.teal],
    ['deposit and lending rates', 'the banks reset their rate cards', macro2D.conn],
    ['credit demand', 'loans dearer or cheaper move borrowing', macro2D.accent],
    ['aggregate demand', 'output, employment and prices feel it', macro2D.warn],
  ]
  rungs.forEach(([title, sub, color], i) => {
    const y = 56 + i * 68
    parts.push(macro2DRect(70, y, 300, 46, i % 2 === 0 ? macro2D.tintA : macro2D.tintB, color, 2.2, 8))
    parts.push(macro2DBadge(90, y + 23, String(i + 1), color))
    parts.push(macro2DTxt(108, y + 20, title, 12.5, macro2D.ink, 'start', '700'))
    parts.push(macro2DTxt(108, y + 37, sub, 10.5, macro2D.mid, 'start', '600'))
    if (i < 4) parts.push(macro2DArrow(220, y + 48, 220, y + 66, color, 2.2))
  })
  // the lag honesty panel
  parts.push(macro2DRect(410, 56, 220, 318, macro2D.paper, macro2D.sep, 1.8, 10))
  parts.push(macro2DTxt(520, 84, 'the honesty chip', 12.5, macro2D.accent, 'middle', '700'))
  parts.push(macro2DTxt(520, 106, 'each rung takes time \u2014', 10.5, macro2D.inkOnPaper, 'middle', '600'))
  parts.push(macro2DTxt(520, 124, 'deposits reprice as they', 10.5, macro2D.inkOnPaper, 'middle', '600'))
  parts.push(macro2DTxt(520, 142, 'mature, loans at reset', 10.5, macro2D.inkOnPaper, 'middle', '600'))
  parts.push(macro2DTxt(520, 160, 'dates, and credit plans', 10.5, macro2D.inkOnPaper, 'middle', '600'))
  parts.push(macro2DTxt(520, 178, 'wait for confidence.', 10.5, macro2D.inkOnPaper, 'middle', '600'))
  parts.push(macro2DTxt(520, 204, 'monetary policy works', 12, macro2D.accent, 'middle', '700'))
  parts.push(macro2DTxt(520, 222, 'with lags, not levers.', 12, macro2D.accent, 'middle', '700'))
  parts.push(macro2DLine(430, 240, 610, 240, macro2D.sep, 1.4))
  parts.push(macro2DTxt(520, 262, 'the exam framing:', 10.5, macro2D.mid, 'middle', '600'))
  parts.push(macro2DTxt(520, 280, 'state the lags, don\u2019t', 10.5, macro2D.inkOnPaper, 'middle', '600'))
  parts.push(macro2DTxt(520, 298, 'date them \u2014 say \u201cworks', 10.5, macro2D.inkOnPaper, 'middle', '600'))
  parts.push(macro2DTxt(520, 316, 'with a lag of several', 10.5, macro2D.inkOnPaper, 'middle', '600'))
  parts.push(macro2DTxt(520, 334, 'quarters\u201d.', 10.5, macro2D.inkOnPaper, 'middle', '600'))
  return macro2DSvg(680, 410, aria, parts.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (compact, outside the Figure-N numbering)          */
/* ------------------------------------------------------------------ */

/* Sol1 — the five-rung walk (L1) */
const macro2DSol1 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  const names: Array<[string, string]> = [
    ['policy rate', macro2D.structure],
    ['overnight market', macro2D.teal],
    ['deposit + lending rates', macro2D.conn],
    ['credit demand', macro2D.accent],
    ['aggregate demand', macro2D.warn],
  ]
  names.forEach(([name, color], i) => {
    const y = 16 + i * 54
    parts.push(macro2DRect(50, y, 200, 34, macro2D.paper, color, 2, 7))
    parts.push(macro2DBadge(64, y + 17, String(i + 1), color))
    parts.push(macro2DTxt(150, y + 21, name, 11, macro2D.ink, 'middle', '700'))
    if (i < 4) parts.push(macro2DArrow(150, y + 36, 150, y + 52, color, 2))
  })
  return macro2DSvg(320, 280, aria, parts.join(''))
}

/* Sol2 — the CRR/SLR/lendable column mini-chart (L2) */
const macro2DSol2 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(macro2DLine(30, 240, 290, 240, macro2D.ink, 1.8))
  parts.push(macro2DRect(50, 229, 56, 11, macro2D.teal, macro2D.tealInk, 1.2, 2))
  parts.push(macro2DRect(130, 190, 56, 50, macro2D.conn, macro2D.accent, 1.2, 2))
  parts.push(macro2DRect(210, 22, 56, 218, macro2D.structure, macro2D.mid, 1.2, 2))
  parts.push(macro2DTxt(78, 222, '400', 11.5, macro2D.tealInk, 'middle', '700'))
  parts.push(macro2DTxt(158, 184, '1,800', 11.5, macro2D.conn, 'middle', '700'))
  parts.push(macro2DTxt(238, 16, '7,800', 11.5, macro2D.ink, 'middle', '700'))
  parts.push(macro2DTxt(78, 256, 'CRR 4%', 10.5, macro2D.tealInk, 'middle', '600'))
  parts.push(macro2DTxt(158, 256, 'SLR 18%', 10.5, macro2D.conn, 'middle', '600'))
  parts.push(macro2DTxt(238, 256, 'lendable', 10.5, macro2D.structure, 'middle', '600'))
  parts.push(macro2DTxt(78, 270, 'cash at RBI', 10.5, macro2D.mid, 'middle', '600'))
  parts.push(macro2DTxt(158, 270, 'own assets', 10.5, macro2D.mid, 'middle', '600'))
  parts.push(macro2DTxt(238, 270, 'for loans', 10.5, macro2D.mid, 'middle', '600'))
  return macro2DSvg(320, 290, aria, parts.join(''))
}

/* Sol3 — the corridor mini-rails (L3) */
const macro2DSol3 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(macro2DLine(110, 50, 260, 50, macro2D.accent, 2.4))
  parts.push(macro2DLine(110, 120, 260, 120, macro2D.structure, 2.4))
  parts.push(macro2DLine(110, 190, 260, 190, macro2D.teal, 2.4))
  parts.push(macro2DDot(150, 85, macro2D.conn, 3))
  parts.push(macro2DDot(200, 150, macro2D.conn, 3))
  parts.push(macro2DDot(240, 100, macro2D.conn, 3))
  parts.push(macro2DLine(150, 85, 200, 150, macro2D.grid, 1.6, '4 3'))
  parts.push(macro2DLine(200, 150, 240, 100, macro2D.grid, 1.6, '4 3'))
  parts.push(macro2DTxt(100, 54, 'MSF 6.25', 11, macro2D.accent, 'end', '700'))
  parts.push(macro2DTxt(100, 124, 'repo 6.00', 11, macro2D.ink, 'end', '700'))
  parts.push(macro2DTxt(100, 194, 'SDF 5.75', 11, macro2D.tealInk, 'end', '700'))
  parts.push(macro2DLine(272, 50, 272, 190, macro2D.ink, 1.8))
  parts.push(macro2DLine(272, 50, 282, 50, macro2D.ink, 1.8))
  parts.push(macro2DLine(272, 190, 282, 190, macro2D.ink, 1.8))
  parts.push(macro2DPill(278, 110, '50 bp', macro2D.ink))
  parts.push(macro2DTxt(160, 222, 'SDF = repo \u2212 25 \u00b7 MSF = repo + 25', 10.5, macro2D.mid, 'middle', '600'))
  return macro2DSvg(340, 240, aria, parts.join(''))
}

/* Sol4 — the corridor shift: repo 6.00 → 6.50 (L4) */
const macro2DSol4 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  // before: 5.75 / 6.00 / 6.25
  parts.push(macro2DLine(30, 60, 120, 60, macro2D.accent, 2.4))
  parts.push(macro2DLine(30, 120, 120, 120, macro2D.structure, 2.4))
  parts.push(macro2DLine(30, 180, 120, 180, macro2D.teal, 2.4))
  parts.push(macro2DTxt(124, 64, '6.25', 10.5, macro2D.accent, 'start', '600'))
  parts.push(macro2DTxt(124, 124, '6.00', 10.5, macro2D.ink, 'start', '600'))
  parts.push(macro2DTxt(124, 184, '5.75', 10.5, macro2D.tealInk, 'start', '600'))
  // the hike arrow
  parts.push(macro2DArrow(150, 120, 225, 120, macro2D.conn, 2.4))
  parts.push(macro2DTxt(187, 100, 'repo + 25 bp', 11, macro2D.conn, 'middle', '700'))
  // after: 6.25 / 6.50 / 6.75
  parts.push(macro2DLine(240, 60, 330, 60, macro2D.accent, 2.4))
  parts.push(macro2DLine(240, 120, 330, 120, macro2D.structure, 2.4))
  parts.push(macro2DLine(240, 180, 330, 180, macro2D.teal, 2.4))
  parts.push(macro2DTxt(236, 64, '6.75', 10.5, macro2D.accent, 'end', '600'))
  parts.push(macro2DTxt(236, 124, '6.50', 10.5, macro2D.ink, 'end', '600'))
  parts.push(macro2DTxt(236, 184, '6.25', 10.5, macro2D.tealInk, 'end', '600'))
  parts.push(macro2DTxt(75, 220, 'before: repo 6.00', 10.5, macro2D.mid, 'middle', '600'))
  parts.push(macro2DTxt(285, 220, 'after: repo 6.50', 10.5, macro2D.mid, 'middle', '600'))
  return macro2DSvg(360, 240, aria, parts.join(''))
}

/* Sol5 — the band drill: a 6.4% print against the 2–6% band (L4) */
const macro2DSol5 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(macro2DLine(30, 90, 310, 90, macro2D.ink, 1.8))
  parts.push(macro2DRect(76.7, 74, 186.6, 32, macro2D.tintA, macro2D.sep, 1.6, 4))
  parts.push(macro2DTxt(170, 68, 'band 2\u20136%', 10.5, macro2D.conn, 'middle', '700'))
  parts.push(macro2DTxt(76.7, 110, '2%', 10.5, macro2D.mid, 'middle', '600'))
  parts.push(macro2DTxt(170, 110, '4%', 10.5, macro2D.mid, 'middle', '600'))
  parts.push(macro2DTxt(263.3, 110, '6%', 10.5, macro2D.mid, 'middle', '600'))
  parts.push(macro2DTxt(282, 40, 'a 6.4% print', 11, macro2D.warn, 'middle', '700'))
  parts.push(macro2DLine(282, 46, 282, 80, macro2D.warn, 1.6, '3 3'))
  parts.push(macro2DDot(282, 90, macro2D.warn, 5))
  parts.push(macro2DPill(222, 120, 'outside \u2014 above 6', macro2D.warn))
  return macro2DSvg(340, 170, aria, parts.join(''))
}

/* Sol6 — the meeting census: six dots across one year (L3) */
const macro2DSol6 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(macro2DTxt(170, 40, 'the meeting cycle across one year', 12, macro2D.ink, 'middle', '700'))
  parts.push(macro2DLine(30, 80, 310, 80, macro2D.ink, 1.8))
  const xs = [40, 92, 144, 196, 248, 300]
  xs.forEach((x, i) => {
    parts.push(macro2DDot(x, 80, macro2D.structure, 5))
    parts.push(macro2DTxt(x, 100, String(i + 1), 11, macro2D.ink, 'middle', '600'))
  })
  parts.push(macro2DTxt(170, 130, 'one meeting at least every two months', 11, macro2D.tealInk, 'middle', '600'))
  parts.push(macro2DPill(89, 142, 'at least 6 meetings a year', macro2D.teal))
  return macro2DSvg(340, 170, aria, parts.join(''))
}


/**
 * part-macro205.ts — part file for MACROECONOMICS lesson 2.5
 * "Introductory Macroeconomics: Money and Banking" (EXAM-GAP LANE RUN 13, seat 13-e).
 *
 * The chapter's capstone synthesis: from barter's double coincidence to money's
 * four functions; commercial banks as the credit-creation engine (the pinned
 * ladder 1,000 / 900 / 810 / 729 / 656.1 / 590.49 summing to 10,000, loans
 * 9,000, reserves 1,000, multiplier 1/0.10 = 10); the leakage honesty
 * (cr = 0.2, rr = 0.1 → refined multiplier 4, M = 4,000 from H = 1,000); the
 * central bank's five functions; and the chapter re-run — the four witnesses
 * (M-census 760/785/1,200/1,235, bond prices 100/80/125/200, LM pairs
 * (2000,0)…(2600,6) at slope 0.01, the repo ± 25 bp corridor) — then fresh
 * drills and the doorway to ch.3.
 *
 * Pinned numbers all recomputed in v-macro205.ts; palette = the spec vivid
 * warm table only; helpers prefixed macro2E so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (SPEC-CORE vivid table — warm hues only)       */
/* ------------------------------------------------------------------ */
const macro2E = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff', inkOnPaper: '#1c1917', paper: '#fffdf5',
} as const
const macro2EFONT = 'system-ui, sans-serif'

/* ------------------------------------------------------------------ */
/* macro2E SVG helpers (plain text only inside <text> — no $, no TeX;  */
/* negatives use the Unicode minus U+2212; strokes >= 1.2)             */
/* ------------------------------------------------------------------ */
const r2E = (v: number): number => Math.round(v * 10) / 10

const macro2ESvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${r2E(w)} ${r2E(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${macro2EFONT}">${body}</svg>`

const macro2ETxt = (
  x: number, y: number, s: string,
  size = 12.5, color: string = macro2E.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${r2E(x)}" y="${r2E(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const macro2ELine = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = macro2E.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r2E(x1)}" y1="${r2E(y1)}" x2="${r2E(x2)}" y2="${r2E(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const macro2EDot = (x: number, y: number, color: string = macro2E.ink, r = 3.4): string =>
  `<circle cx="${r2E(x)}" cy="${r2E(y)}" r="${r}" fill="${color}"/>`

const macro2ERect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${r2E(x)}" y="${r2E(y)}" width="${r2E(w)}" height="${r2E(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

/* arrow: line + solid triangular head at the target */
const macro2EArrow = (x1: number, y1: number, x2: number, y2: number, color: string = macro2E.conn, w = 2.2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hl = 8
  const hx = x2 - hl * Math.cos(ang)
  const hy = y2 - hl * Math.sin(ang)
  const px = 3.6 * Math.sin(ang)
  const py = -3.6 * Math.cos(ang)
  const head = `${r2E(x2)},${r2E(y2)} ${r2E(hx + px)},${r2E(hy + py)} ${r2E(hx - px)},${r2E(hy - py)}`
  return `<line x1="${r2E(x1)}" y1="${r2E(y1)}" x2="${r2E(hx)}" y2="${r2E(hy)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${head}" fill="${color}"/>`
}

/* pill: chip label with the pill width COMPUTED from the label */
const macro2EPill = (x: number, y: number, label: string, color: string = macro2E.teal, size = 10, fill: string = macro2E.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return `<rect x="${r2E(x)}" y="${r2E(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${color}" stroke-width="1.6"/>` +
    `<text x="${r2E(x + w / 2)}" y="${r2E(y + h / 2 + size * 0.36)}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600">${label}</text>`
}

/* step-number badge: dark digit on a light disc, the disc RING carries the
   color; disc diameter 18 units (>= 10.5), digit font-size 11 (>= 10.5) */
const macro2EBadge = (cx: number, cy: number, digit: string, color: string = macro2E.mid): string =>
  `<circle cx="${r2E(cx)}" cy="${r2E(cy)}" r="9" fill="#fef3c7" stroke="${color}" stroke-width="2"/>` +
  `<text x="${r2E(cx)}" y="${r2E(cy + 3.9)}" font-size="11" fill="#1c1917" text-anchor="middle" font-weight="700">${digit}</text>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — barter's maze: three traders, two failed swaps, the money doorway */
const macro2EFig1 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(macro2ERect(10, 10, 660, 380, macro2E.paper, macro2E.structure, 1.4, 10))
  parts.push(macro2ETxt(340, 40, 'barter\u2019s maze: three traders, one money doorway', 13, macro2E.ink, 'middle', '700'))
  // three traders, each with what they HAVE and what they WANT
  const trader = (y: number, name: string, sub: string): void => {
    parts.push(macro2ERect(36, y, 208, 56, macro2E.paper, macro2E.mid, 1.8, 8))
    parts.push(macro2ETxt(52, y + 22, name, 12, macro2E.ink, 'start', '700'))
    parts.push(macro2ETxt(52, y + 40, sub, 10.5, macro2E.tealInk, 'start'))
  }
  trader(76, 'wheat farmer', 'has wheat \u00b7 wants shoes')
  trader(186, 'shoemaker', 'has shoes \u00b7 wants a cow')
  trader(296, 'cowherd', 'has the cow \u00b7 wants wheat')
  // the two failed swaps: dashed arrows with no-match chips
  parts.push(macro2ELine(220, 132, 220, 186, macro2E.conn, 2, '5 4'))
  parts.push(macro2ELine(220, 242, 220, 296, macro2E.conn, 2, '5 4'))
  parts.push(macro2EPill(232, 148, 'no match', macro2E.conn, 10.5))
  parts.push(macro2EPill(232, 258, 'no match', macro2E.conn, 10.5))
  // the money doorway: every trader reaches it directly
  parts.push(macro2ERect(470, 160, 170, 88, macro2E.tintA, macro2E.structure, 2.4, 12))
  parts.push(macro2ETxt(555, 196, 'MONEY', 15, macro2E.ink, 'middle', '700'))
  parts.push(macro2ETxt(555, 220, 'the doorway', 10.5, macro2E.tealInk, 'middle', '600'))
  parts.push(macro2EArrow(244, 104, 462, 180, macro2E.structure, 2.2))
  parts.push(macro2EArrow(244, 214, 462, 204, macro2E.structure, 2.2))
  parts.push(macro2EArrow(244, 324, 462, 228, macro2E.structure, 2.2))
  // footer law
  parts.push(macro2ELine(60, 366, 620, 366, macro2E.sep, 1.6, '6 5'))
  parts.push(macro2ETxt(340, 386, 'money removes the double coincidence: sell for money, buy with money', 11.5, macro2E.accent, 'middle', '700'))
  return macro2ESvg(680, 400, aria, parts.join(''))
}

/* F2 — the credit-creation ladder: rounds 1 to 5, reserve slice carved off */
const macro2EFig2 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(macro2ERect(10, 10, 660, 380, macro2E.paper, macro2E.structure, 1.4, 10))
  parts.push(macro2ETxt(340, 40, 'the credit-creation ladder: 1,000 in, 10% held back', 13, macro2E.ink, 'middle', '700'))
  const rounds: Array<{ d: number; loans: string; res: string }> = [
    { d: 1000, loans: 'loans 900', res: 'reserve 100' },
    { d: 900, loans: 'loans 810', res: 'reserve 90' },
    { d: 810, loans: 'loans 729', res: 'reserve 81' },
    { d: 729, loans: 'loans 656.1', res: 'reserve 72.9' },
    { d: 656.1, loans: 'loans 590.49', res: 'reserve 65.61' },
  ]
  const scale = 0.34
  const labels = ['round 1 \u00b7 1,000', 'round 2 \u00b7 900', 'round 3 \u00b7 810', 'round 4 \u00b7 729', 'round 5 \u00b7 656.1']
  rounds.forEach((r, i) => {
    const yTop = 78 + 50 * i
    const total = r.d * scale
    const loansW = 0.9 * total
    parts.push(macro2ETxt(24, yTop + 22, labels[i], 11, macro2E.ink, 'start', '600'))
    parts.push(macro2ERect(130, yTop, loansW, 36, macro2E.tintA, macro2E.mid, 1.6, 4))
    parts.push(macro2ERect(130 + loansW, yTop, 0.1 * total, 36, macro2E.tintB, macro2E.conn, 1.6, 4))
    parts.push(macro2ETxt(130 + loansW / 2, yTop + 22, r.loans, 11, macro2E.ink, 'middle', '600'))
    parts.push(macro2ETxt(130 + total + 10, yTop + 22, r.res, 10.5, macro2E.conn, 'start', '600'))
    if (i < 4) parts.push(macro2EArrow(130, yTop + 37, 130, yTop + 49, macro2E.conn, 2))
  })
  parts.push(macro2EPill(440, 330, 'total deposits 10,000', macro2E.accent, 11))
  parts.push(macro2ELine(60, 366, 620, 366, macro2E.sep, 1.6, '6 5'))
  parts.push(macro2ETxt(340, 386, 'each round re-lends 0.9 of the last deposit: the sum is geometric', 11, macro2E.mid, 'middle', '600'))
  return macro2ESvg(680, 400, aria, parts.join(''))
}

/* F3 — the central bank's five-function map: hub and five named spokes */
const macro2EFig3 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(macro2ERect(10, 10, 660, 366, macro2E.paper, macro2E.structure, 1.4, 10))
  parts.push(macro2ETxt(340, 40, 'the central bank: five functions, one map', 13, macro2E.ink, 'middle', '700'))
  // spokes first (under the hub), then hub, then nodes
  parts.push(macro2ELine(290.6, 178.6, 138, 124, macro2E.structure, 2.2))
  parts.push(macro2ELine(389.4, 178.6, 542, 124, macro2E.structure, 2.2))
  parts.push(macro2ELine(396, 205, 450, 205, macro2E.structure, 2.2))
  parts.push(macro2ELine(290.9, 232.1, 144, 286, macro2E.structure, 2.2))
  parts.push(macro2ELine(389.1, 232.1, 542, 286, macro2E.structure, 2.2))
  parts.push(`<circle cx="340" cy="205" r="56" fill="${macro2E.tintA}" stroke="${macro2E.structure}" stroke-width="2.4"/>`)
  parts.push(macro2ETxt(340, 200, 'central', 13, macro2E.ink, 'middle', '700'))
  parts.push(macro2ETxt(340, 218, 'bank', 13, macro2E.ink, 'middle', '700'))
  const node = (x: number, y: number, w: number, t1: string, t2: string, subColor: string = macro2E.tealInk): void => {
    parts.push(macro2ERect(x, y, w, 54, macro2E.paper, macro2E.teal, 1.8, 8))
    parts.push(macro2ETxt(x + 14, y + 22, t1, 11.5, macro2E.ink, 'start', '700'))
    parts.push(macro2ETxt(x + 14, y + 40, t2, 10.5, subColor, 'start', '600'))
  }
  node(36, 70, 204, 'monopoly of note issue', 'the only legal issuer')
  node(440, 70, 204, 'banker to the government', 'keeps the state\u2019s accounts')
  node(450, 178, 204, 'bankers\u2019 bank', 'lender of last resort', macro2E.accent)
  node(36, 286, 216, 'custodian of forex reserves', 'guards the foreign reserves')
  node(440, 286, 204, 'controller of credit', 'CRR \u00b7 SLR \u00b7 OMO')
  parts.push(macro2ELine(60, 348, 620, 348, macro2E.sep, 1.6, '6 5'))
  parts.push(macro2ETxt(340, 364, 'five functions the exams name, one map to hold them', 11, macro2E.accent, 'middle', '700'))
  return macro2ESvg(680, 380, aria, parts.join(''))
}

/* F4 — the chapter's one-page review rail: four witness chips, one sweep */
const macro2EFig4 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(macro2ERect(10, 10, 660, 360, macro2E.paper, macro2E.structure, 1.4, 10))
  parts.push(macro2ETxt(340, 40, 'the chapter on one rail: four witnesses, one sweep', 13, macro2E.ink, 'middle', '700'))
  const centers = [100, 260, 420, 580]
  // witness boxes
  const box = (cx: number, title: string): void => {
    parts.push(macro2ERect(cx - 74, 110, 148, 100, macro2E.paper, macro2E.mid, 1.8, 8))
    parts.push(macro2ETxt(cx, 132, title, 11.5, macro2E.ink, 'middle', '700'))
  }
  box(100, 'the M-census')
  box(260, 'the bond-price law')
  box(420, 'the LM pairs')
  box(580, 'the corridor')
  const line = (cx: number, y: number, s: string): void => {
    parts.push(macro2ETxt(cx, y, s, 10.5, macro2E.ink, 'middle', '600'))
  }
  line(100, 156, 'M\u2081 760 \u00b7 M\u2082 785')
  line(100, 172, 'M\u2083 1,200 \u00b7 M\u2084 1,235')
  line(260, 156, 'coupon 10 priced at')
  line(260, 172, '100 \u00b7 80 \u00b7 125 \u00b7 200')
  line(420, 156, '(2000, 0) (2200, 2)')
  line(420, 172, '(2400, 4) (2600, 6)')
  line(420, 188, 'slope 0.01')
  line(580, 156, 'SDF = repo \u2212 25 bp')
  line(580, 172, 'MSF = repo + 25 bp')
  // rail, connectors, badges
  parts.push(macro2ELine(50, 250, 630, 250, macro2E.structure, 3))
  centers.forEach((cx) => parts.push(macro2ELine(cx, 210, cx, 241, macro2E.structure, 2)))
  centers.forEach((cx, i) => parts.push(macro2EBadge(cx, 250, String(i + 1), macro2E.accent)))
  // exam-hook captions under the rail
  parts.push(macro2ETxt(100, 286, 'measures in one line', 11, macro2E.mid, 'middle', '600'))
  parts.push(macro2ETxt(260, 286, 'price vs rate: inverse', 11, macro2E.mid, 'middle', '600'))
  parts.push(macro2ETxt(420, 286, 'LM pairs: slope 0.01', 11, macro2E.mid, 'middle', '600'))
  parts.push(macro2ETxt(580, 286, 'SDF and MSF bracket repo', 11, macro2E.mid, 'middle', '600'))
  parts.push(macro2ELine(50, 320, 630, 320, macro2E.sep, 1.6, '6 5'))
  parts.push(macro2ETxt(340, 342, 'from the above discussion: the four witnesses, priced once more', 11.5, macro2E.accent, 'middle', '700'))
  return macro2ESvg(680, 380, aria, parts.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES (compact Cengage-chain diagrams)                   */
/* ------------------------------------------------------------------ */

/* SF1 — the ladder's sum: five decaying deposit bars, the 10,000 chip */
const macro2ESF1 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(macro2ERect(10, 10, 450, 194, macro2E.paper, macro2E.structure, 1.4, 10))
  parts.push(macro2ETxt(235, 40, 'geometric decay, geometric sum', 12, macro2E.ink, 'middle', '700'))
  const deposits = [1000, 900, 810, 729, 656.1]
  const valueLabels = ['1,000', '900', '810', '729', '656.1']
  deposits.forEach((d, i) => {
    const x = 40 + 76 * i
    const h = d * 0.09
    const yTop = 150 - h
    parts.push(macro2ERect(x, yTop, 56, h, macro2E.tintA, macro2E.mid, 1.6, 3))
    parts.push(macro2ETxt(x + 28, yTop + 16, valueLabels[i], 10.5, macro2E.ink, 'middle', '600'))
    parts.push(macro2ETxt(x + 28, 164, String(i + 1), 10.5, macro2E.mid, 'middle', '600'))
  })
  parts.push(macro2EPill(192, 176, 'sum = 10,000', macro2E.accent, 10.5))
  return macro2ESvg(470, 212, aria, parts.join(''))
}

/* SF2 — the leakage comparison: multiplier 10 without the drain, 4 with */
const macro2ESF2 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(macro2ERect(10, 10, 450, 160, macro2E.paper, macro2E.structure, 1.4, 10))
  parts.push(macro2ETxt(235, 36, 'the cash drain halves the multiplier', 12, macro2E.ink, 'middle', '700'))
  parts.push(macro2ETxt(24, 76, 'no cash drain', 10.5, macro2E.ink, 'start', '600'))
  parts.push(macro2ERect(110, 58, 300, 28, macro2E.tintA, macro2E.mid, 1.6, 4))
  parts.push(macro2ETxt(260, 76, 'multiplier 10 \u2192 M 10,000', 11, macro2E.ink, 'middle', '600'))
  parts.push(macro2ETxt(24, 128, 'cr = 0.2 drain', 10.5, macro2E.conn, 'start', '600'))
  parts.push(macro2ERect(110, 110, 120, 28, macro2E.tintB, macro2E.conn, 1.6, 4))
  parts.push(macro2ETxt(170, 128, 'm = 4', 11, macro2E.conn, 'middle', '700'))
  parts.push(macro2ETxt(240, 128, 'multiplier 4 \u2192 M 4,000', 10.5, macro2E.conn, 'start', '600'))
  parts.push(macro2ETxt(235, 158, 'H = 1,000: deposits 10,000 without the drain, 4,000 with it', 10.5, macro2E.mid, 'middle', '600'))
  return macro2ESvg(470, 180, aria, parts.join(''))
}

/* SF3 — ladder rounds 3 and 4: each deposit splits 90/10 */
const macro2ESF3 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(macro2ERect(10, 10, 450, 132, macro2E.paper, macro2E.structure, 1.4, 10))
  parts.push(macro2ETxt(230, 32, 'rounds 3 and 4: each deposit splits 90/10', 12, macro2E.ink, 'middle', '700'))
  parts.push(macro2ETxt(24, 64, 'r3 \u00b7 810', 10.5, macro2E.ink, 'start', '600'))
  parts.push(macro2ERect(80, 46, 262.4, 28, macro2E.tintA, macro2E.mid, 1.6, 4))
  parts.push(macro2ERect(342.4, 46, 29.2, 28, macro2E.tintB, macro2E.conn, 1.6, 4))
  parts.push(macro2ETxt(211, 64, 'loans 729', 11, macro2E.ink, 'middle', '600'))
  parts.push(macro2ETxt(381.6, 64, 'reserve 81', 10.5, macro2E.conn, 'start', '600'))
  parts.push(macro2ETxt(24, 106, 'r4 \u00b7 729', 10.5, macro2E.ink, 'start', '600'))
  parts.push(macro2ERect(80, 88, 236.2, 28, macro2E.tintA, macro2E.mid, 1.6, 4))
  parts.push(macro2ERect(316.2, 88, 26.2, 28, macro2E.tintB, macro2E.conn, 1.6, 4))
  parts.push(macro2ETxt(198, 106, 'loans 656.1', 11, macro2E.ink, 'middle', '600'))
  parts.push(macro2ETxt(352.4, 106, 'reserve 72.9', 10.5, macro2E.conn, 'start', '600'))
  parts.push(macro2ETxt(230, 134, 'take 10% off, lend the rest on: 810 \u2192 729 + 81; 729 \u2192 656.1 + 72.9', 10.5, macro2E.mid, 'middle', '600'))
  return macro2ESvg(470, 152, aria, parts.join(''))
}

/* SF4 — the multiplier runs both ways: rr 12.5% gives 8, rr 20% gives 5 */
const macro2ESF4 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(macro2ERect(10, 10, 450, 150, macro2E.paper, macro2E.structure, 1.4, 10))
  parts.push(macro2ETxt(235, 34, 'the multiplier runs both ways', 12, macro2E.ink, 'middle', '700'))
  parts.push(macro2EPill(124, 56, 'rr = 12.5% \u2192 m = 8 \u2192 deposits 8,000', macro2E.accent, 10.5))
  parts.push(macro2EPill(130, 96, 'rr = 20% \u2192 m = 5 \u2192 deposits 5,000', macro2E.accent, 10.5))
  parts.push(macro2ETxt(235, 140, 'deposits = 1,000 \u00d7 1/rr, from any reserve ratio', 11, macro2E.mid, 'middle', '600'))
  return macro2ESvg(470, 160, aria, parts.join(''))
}

/* SF5 — the M-census re-run: M3 = M1 + 440, the adds stacked on the base */
const macro2ESF5 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(macro2ERect(10, 10, 450, 220, macro2E.paper, macro2E.structure, 1.4, 10))
  parts.push(macro2ETxt(235, 34, 'the census re-run: M\u2083 = M\u2081 + 440', 12, macro2E.ink, 'middle', '700'))
  // M1 and M2 (M2 wears the tiny 25 post-office sliver)
  parts.push(macro2ERect(40, 96.4, 56, 83.6, macro2E.tintA, macro2E.mid, 1.6, 3))
  parts.push(macro2ERect(116, 93.65, 56, 86.35, macro2E.tintA, macro2E.mid, 1.6, 3))
  parts.push(macro2ERect(116, 93.65, 56, 2.75, macro2E.tintB, macro2E.conn, 1.2, 1))
  // M3: the 760 base carries a stacked 440 add
  parts.push(macro2ERect(192, 96.4, 56, 83.6, macro2E.tintA, macro2E.mid, 1.6, 3))
  parts.push(macro2ERect(192, 48, 56, 48.4, macro2E.tintB, macro2E.conn, 1.6, 3))
  parts.push(macro2ETxt(220, 76, '440', 10.5, macro2E.conn, 'middle', '700'))
  // M4: the 1,200 base carries the 35 post-office sliver
  parts.push(macro2ERect(268, 48, 56, 132, macro2E.tintA, macro2E.mid, 1.6, 3))
  parts.push(macro2ERect(268, 44.15, 56, 3.85, macro2E.tintB, macro2E.conn, 1.2, 1))
  parts.push(macro2ETxt(68, 196, 'M\u2081 = 760', 10.5, macro2E.ink, 'middle', '600'))
  parts.push(macro2ETxt(144, 196, 'M\u2082 = 785', 10.5, macro2E.ink, 'middle', '600'))
  parts.push(macro2ETxt(220, 196, 'M\u2083 = 1,200', 10.5, macro2E.ink, 'middle', '600'))
  parts.push(macro2ETxt(296, 196, 'M\u2084 = 1,235', 10.5, macro2E.ink, 'middle', '600'))
  parts.push(macro2ETxt(395, 90, 'M\u2083 = M\u2081 + 440', 11, macro2E.conn, 'middle', '700'))
  parts.push(macro2ETxt(395, 108, '1,200 in all', 10.5, macro2E.mid, 'middle', '600'))
  parts.push(macro2ETxt(235, 222, 'the base 760 runs under all four; only the adds differ', 10.5, macro2E.mid, 'middle', '600'))
  return macro2ESvg(470, 240, aria, parts.join(''))
}

/* SF6 — the pinned LM: four pairs on one line, the Y = 2,400 point ringed */
const macro2ESF6 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(macro2ERect(10, 10, 460, 200, macro2E.paper, macro2E.structure, 1.4, 10))
  parts.push(macro2ETxt(240, 32, 'the pinned LM: at Y = 2,400, r = 4', 12, macro2E.ink, 'middle', '700'))
  // axes
  parts.push(macro2ELine(48, 160, 432, 160, macro2E.structure, 2))
  parts.push(macro2ELine(60, 24, 60, 168, macro2E.structure, 2))
  parts.push(macro2ETxt(46, 22, 'r', 10.5, macro2E.ink, 'start', '700'))
  parts.push(macro2ETxt(440, 164, 'Y', 10.5, macro2E.ink, 'start', '700'))
  // ticks under the four pinned Y values
  ;[204, 276, 348].forEach((x) => parts.push(macro2ELine(x, 160, x, 166, macro2E.structure, 1.4)))
  // the LM line through the four pairs
  parts.push(macro2ELine(132, 160, 366, 54.4, macro2E.accent, 2.6))
  const pts: Array<[number, number, string, number, number]> = [
    [132, 160, '(2000, 0)', 144, 180],
    [204, 127.5, '(2200, 2)', 216, 147.5],
    [276, 95, '(2400, 4)', 292, 120],
    [348, 62.5, '(2600, 6)', 360, 82.5],
  ]
  for (const [px, py] of pts) parts.push(macro2EDot(px, py, macro2E.accent, 4.5))
  for (const [, , label, lx, ly] of pts) parts.push(macro2ETxt(lx, ly, label, 10.5, macro2E.ink, 'start', '600'))
  parts.push(`<circle cx="276" cy="95" r="9" fill="none" stroke="${macro2E.accent}" stroke-width="2"/>`)
  parts.push(macro2EPill(300, 176, 'Y = 2,400 \u2192 r = 4', macro2E.accent, 10.5))
  return macro2ESvg(480, 220, aria, parts.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson (blocks added section by section)                        */
/* ------------------------------------------------------------------ */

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

export const lessonMacro202: Lesson = {
  id: 'macro-mon-demand-trio',
  number: '2.2',
  title: 'The Money-Demand Trio',
  concepts: [
    'transactions demand for money',
    'precautionary demand for money',
    'speculative demand for money',
    'liquidity preference',
    'bond price arithmetic',
    'the liquidity trap',
    'Baumol-Tobin inventory rule',
  ],
  objectives: [
    'Name and separate Keynes\u2019s three motives for holding money and say which of them answers to the rate of interest.',
    'Price a perpetual bond from its coupon with the law price = coupon/r, and trace the 20% capital loss when the rate rises from 10% to 12.5%.',
    'Read the speculative schedule off its table, confirm it is strictly inverse, and locate the horizontal trap floor at 4%.',
    'Derive and apply the Baumol-Tobin square-root rule: n* = 5 withdrawals, average holdings 2,000, total cost 400, interest elasticity \u22121/2.',
    'Explain why monetary policy goes limp in the liquidity trap and what that does to the quantity equation\u2019s transmission.',
  ],
  prerequisites: ['macro-mon-measures-census'],
  sources: ['ncert-12-macro-leec103', 'keynes-general-theory-ch13-15', 'ugc-net-econ-syllabus'],
  blocks: [
    { kind: 'heading', text: 'Why hold money at all: the trio and the Cambridge backbone' },
    { kind: 'para', text: 'Lesson 2.1 counted money’s measures — what counts as M and why the census is drawn the way it is. This lesson turns from what money is to why people want to hold it at all, and the question is sharper than it looks: bonds and deposits pay interest, cash in the wallet pays almost none, so every rupee held as money is a rupee choosing not to earn. Keynes’s answer, the theory of liquidity preference, is that money is demanded for three distinct reasons — the transactions motive, the precautionary motive and the speculative motive — and that the three motives run on three different engines. Two run on income; the third runs on the rate of interest and on expectations about where that rate will go next. The lesson prices each motive in turn, assembles the total demand for money, and then watches the whole schedule go horizontal at the floor we call the liquidity trap.' },
    { kind: 'callout', tone: 'definition', title: 'Liquidity preference — money demanded, not money used', text: 'Liquidity preference is Keynes’s name for the demand to hold wealth in money form — the most liquid asset, spendable instantly at full value — rather than in interest-bearing bonds. The theory does not ask why money exists; it asks how much of it wealth-holders choose to keep idle at each rate of interest. The answer splits into three motives — transactions, precautionary and speculative — and the chapter’s job is to keep the three separated, because each answers to a different variable.' },
    { kind: 'terms', items: [
      { term: 'transactions demand', def: 'Money held to bridge the gap between receiving income and spending it — the Cambridge fraction k of nominal income, kY, held as cash and current deposits.' },
      { term: 'precautionary demand', def: 'Money held as a buffer against payments arriving early, bills landing late or emergencies calling — sized by income and by the uncertainty around it.' },
      { term: 'speculative demand', def: 'Money held deliberately out of bonds because a feared rise in the rate would cut bond prices; the one motive that makes money demand inversely related to r.' },
      { term: 'liquidity preference', def: 'Keynes’s umbrella term for all three motives together: the whole schedule of money demand read against the rate of interest.' },
      { term: 'idle balances', def: 'Money held without earning — the balance that does no transactions work and collects no bond yield, waiting for a better day.' },
    ] },
    { kind: 'para', text: 'Start where the quantity equation starts. The Cambridge school wrote money demand as M = kPY: of every rupee of nominal income PY, a fraction k is held as money, because that is what the spacing of receipts and payments requires. Lesson 2.1 met the equation as the quantity theory; here, read it as a demand curve. Fix the price level at P = 1 and k at 0.25, and the transactions demand for money is a quarter of income: at Y = 8,000 people hold 2,000; at Y = 10,000 they hold 2,500. A 25% rise in income lifts money demand by the same 25% — proportional, point for point. And notice what the equation does not contain: no rate of interest. The Cambridge rule is the transactions backbone of the trio, and in this first pass it is deliberately rate-insensitive; the refinement waits for Baumol and Tobin.' },
    { kind: 'equation', latex: 'M = kPY', note: 'the Cambridge form of the quantity equation, read as a demand curve: with P = 1 and k = 0.25, money held is kY — 2,000 at Y = 8,000 and 2,500 at Y = 10,000.' },
    { kind: 'formula', name: 'The Cambridge transactions rule', latex: 'M = kY \\quad (k = 0.25,\\; P = 1)', note: 'transactions demand is income-proportional: 0.25 × 8,000 = 2,000 and 0.25 × 10,000 = 2,500. The rate of interest appears nowhere in this first pass.' },
    { kind: 'figure', caption: 'Figure 1 · One wallet, three doors: the transactions door opens on income (the Cambridge fraction kY), the precautionary door on the rainy-day buffer, and the speculative door swings inversely with the rate of interest — together they make total money demand.', svg: macro2BFig1({ aria: 'One wallet labelled money held today with three arrows leading to three doors: transactions demand sized by income the k-fraction kY, precautionary demand the rainy-day buffer, and speculative demand as refuge from bond-price risk swinging inversely with the rate r; the footer reads total money demand equals transactions plus precautionary plus speculative.' }) },
    { kind: 'para', text: 'Read Figure 1 as the lesson’s map. Door 1 is arithmetic: income arrives in lumps, spending flows evenly, and the gap between the two is filled with money — the kY of the Cambridge rule. Door 2 is insurance: the same income engine, plus uncertainty, keeps a reserve for the bill that lands early or the emergency that calls. Doors 1 and 2 therefore move with income and barely notice the rate of interest. Door 3 is a wager about the future: money held instead of bonds because bond prices might fall. It is the only door that swings with r; it will demand its own law of bond prices and its own schedule, and in the end it is the door that swings the whole economy into the liquidity trap.' },
    { kind: 'heading', text: 'The transactions and precautionary motives' },
    { kind: 'para', text: 'The transactions motive is bookkeeping made real. Income arrives on the first of the month; spending leaks out over the weeks that follow; between the two sits a declining cash balance that buys nothing and does nothing but wait. The average size of that waiting balance depends on the scale of the flows, not on clever timing: double income and, with the same payment habits, you double the cash that must wait — that is the whole content of M = kY. The precautionary motive adds the margin for error. Illness, delayed receipts, a repair that cannot wait: each demands money now, and money held for such calls is held for safety, not for yield. Because emergencies scale with the size of one’s affairs, the buffer also rides income — richer households and larger firms keep thicker cushions.' },
    { kind: 'para', text: 'Run the Cambridge arithmetic once more as a feel for the numbers. With k = 0.25 and P = 1, an economy with income 8,000 holds 2,000 of transactions-and-buffer cash; an economy at 10,000 holds 2,500. Nothing in that story mentions the rate of interest: whether the bond pays 4% or 12%, the first-pass Cambridge holder keeps the same quarter of income liquid. That insensitivity is a modelling choice, not a claim about human nature, and the exam states it plainly: transactions and precautionary demand are income-elastic and, to a first approximation, interest-inelastic. The entire inverse relation between money demand and r is delegated to the third motive — the speculative one — to which we now turn.' },
    { kind: 'example', title: 'A month on the Cambridge rule', steps: [
      'Split the rule: money held = k × Y, with k = 0.25 and P = 1.',
      'Take the month’s income Y = 8,000: money held = 0.25 × 8,000 = 2,000.',
      'Now income rises to Y = 10,000: money held = 0.25 × 10,000 = 2,500.',
      'Check the gap: the extra demand is 0.25 × 2,000 = 500 — the k-fraction of the income rise, exactly.',
      'So the demand for transactions cash slides along income, not along the rate of interest.',
    ], answer: 'Money demand rises from 2,000 to 2,500 — the 0.25 fraction of the 2,000 income rise.' },
    { kind: 'callout', tone: 'insight', title: 'Why "mostly" rate-insensitive', text: 'The first pass treats transactions and precautionary cash as one income-driven lump kY — that is the world the quantity equation lives in. The lump is not truly rate-dead: Baumol and Tobin will show that the transactions leg itself shrinks as r rises, with elasticity \u22121/2. But the exam’s first pass, and the LM groundwork of the next lesson, prices the lump as fixed: the entire slope of the money-demand curve is delegated to the speculative motive. Hold both truths at once — the backbone is income-proportional, and the refinement adds a half-elastic twitch.' },
    { kind: 'heading', text: 'The speculative motive and the bond-price law' },
    { kind: 'para', text: 'To price the speculative motive, price the alternative to money first. Take the purest long bond — a perpetual, paying its coupon forever with no repayment date, the exam\u2019s "consol". A perpetual that pays 10 a year is worth exactly what 10 a year of interest requires: at a market rate of 10%, that is 100; the arithmetic is price = coupon/r. Push the rate to 12.5% and the same coupon 10 prices at 80; drop the rate to 8% and it prices at 125; drop it to 5% and it prices at 200. One line, four prices, no exceptions: price moves inversely to the rate, because the bond must compete with lending at the going rate. This inverse law is the engine under the whole speculative motive — hold it as a reflex.' },
    { kind: 'formula', name: 'The bond-price law', latex: 'P_B = \\frac{c}{r} = \\frac{10}{r}', note: 'a perpetual bond paying coupon c = 10 a year forever prices at coupon divided by r: 100 at 10%, 80 at 12.5%, 125 at 8%, 200 at 5% — price moves inversely to the rate.' },
    { kind: 'figure', caption: 'Figure 2 · The bond-price seesaw: coupon 10 a year priced forever gives 80 at r 12.5%, 100 at r 10%, 125 at r 8% and 200 at r 5% — rate up, price down — with the capital-loss walk along the bottom: bought at 100, rate to 12.5%, price to 80, loss 20 (20%).', svg: macro2BFig2({ aria: 'A rail labelled coupon 10 a year priced forever carries four price chips: 80 at r 12.5%, 100 at r 10%, 125 at r 8% and 200 at r 5%; below, a walk from bought at 100 r 10% through rate rises to 12.5% price falls to 80 ending in capital loss 20, 20% of 100.' }) },
    { kind: 'para', text: 'Now walk the loss the speculator fears. Buy the coupon-10 bond at 100 when the rate is 10%. The rate rises to 12.5%: the bond re-prices to 80, and you are sitting on a loss of 20 — exactly 20% of what you paid. Nothing about the bond itself changed; the coupon still arrives on schedule. What changed is the competition: new buyers can lend at 12.5%, so they will not pay 100 for a stream yielding 10. That is a capital loss, and it is the whole reason money exists as an asset in Keynes\u2019s system. Money\u2019s price cannot fall this way — a rupee is a rupee — so when bond prices threaten to fall, wealth flees into money. The motive is not greed for yield; it is fear of loss.' },
    { kind: 'callout', tone: 'warn', title: 'The seesaw trap: "high rates mean safe bonds"', text: 'Two directions get confused. A HIGH CURRENT rate means the price is already LOW (80 at 12.5%), so the next surprise is more likely a fall in r — a capital gain in waiting. A LOW CURRENT rate means the price is already HIGH (200 at 5%), so the next surprise is more likely a rise in r — a capital loss in waiting. The exam question asks what a RISE in r does to the bond you already hold: it cuts its price, 100 \u2192 80, a 20% loss. Never answer that high rates make bonds attractive to someone already holding them — that is the trap the seesaw sets.' },
    { kind: 'para', text: 'Keynes\u2019s leap is to put expectations into this arithmetic. Each wealth-holder carries a view of a normal rate — the rate that, in their judgment, the market will return to. When the current rate sits ABOVE that normal rate, holders expect it to fall and prices to rise: bonds look safe, money stays invested, speculative balances are small. When the current rate sits BELOW it — after a long decline — holders expect the rate to rise and prices to fall: the 20% walk of Figure 2 looms, bonds are sold, and money is hoarded. Notice the compounding: the further the rate has fallen, the more certain the expected rise feels, and the more money is demanded. That is why the speculative schedule steepens as r falls — few idle balances at 12%, enormous balances near the floor.' },
    { kind: 'heading', text: 'The speculative schedule: our own table' },
    { kind: 'para', text: 'Table 1 writes the schedule in our own numbers (they are this lesson\u2019s illustration, not Keynes\u2019s figures). At 12% the speculative demand for money is 100; at 10% it is 200; at 8% it is 350; at 6% it is 550; at 5% it is 800; and at 4% it swells to 1,200 — where it flattens out. Every step down in r buys more idle balances. The ordering is strictly inverse — each demand sits above the last as the rate falls — and the steps widen as r drops: 100, then 150, then 200, then 250, then 400. The curve is not just downward; it is downward and steepening, which is exactly what the expectation story predicts.' },
    { kind: 'table', caption: 'Table 1 · The speculative schedule: demand for idle balances against the rate of interest', head: ['Rate of interest r', 'Speculative demand for money', 'The story behind the number'], rows: [
      ['12%', '100', 'rates high, prices low: little fear of loss, little idle money'],
      ['10%', '200', 'the benchmark: the bond priced at 100, holders calm'],
      ['8%', '350', 'prices above benchmark: the first worries of a fall'],
      ['6%', '550', 'an expected rate rise gathers a crowd; hoarding grows'],
      ['5%', '800', 'near the normal rate: almost everyone fears a rise'],
      ['4%', '1,200', 'the floor: everyone expects a rise — the trap opens'],
    ] },
    { kind: 'figure', caption: 'Figure 3 · The speculative schedule through the six pinned pairs — 12% \u2192 100, 10% \u2192 200, 8% \u2192 350, 6% \u2192 550, 5% \u2192 800, 4% \u2192 1,200 — strictly inverse and steepening, with the trap floor shaded where the curve runs horizontal.', svg: macro2BFig3({ aria: 'The speculative schedule curve through six labelled pairs from 12% with 100 to 4% with 1,200, strictly inverse and steepening, axes labelled rate percent and speculative demand for money, and a dashed horizontal trap floor at 4% over a shaded band.' }) },
    { kind: 'para', text: 'Figure 3 plots the table and shows the two facts the exam keeps asking. First, the schedule is strictly inverse: read down the rate column and the demand column only climbs — 100 < 200 < 350 < 550 < 800 < 1,200. Second, it flattens: between 5% and 4% the curve\u2019s slope collapses, and at the floor itself the schedule runs horizontal — infinitely elastic, in the language the next section prices. Beyond 1,200 the curve promises no price signal at all: any extra money supplied is soaked up as idle balances without the rate moving. That horizontal tail has a name — the liquidity trap — and it earns its own heading below. One caution first: the floor is an expectation, not a constant of nature, so a shift in beliefs can move it.' },
    { kind: 'callout', tone: 'historical', title: 'Keynes, 1936: the normal rate of interest', text: 'The General Theory (chapters 13 and 15) builds the speculative function around each investor\u2019s "safe" rate: a conventional judgment, formed by experience, of where the market rate ought to settle. Speculative demand is therefore a curve of expectations — psychological, capable of sudden shifts, and steepest exactly where the rate is low enough that everyone fears the same rise. The NCERT text retells the same story through the bond-price law price = coupon/r; the UGC-NET syllabus keeps it as liquidity preference theory. Our schedule is an illustration of that single examinable idea: expected rate rises hoard money.' },
    { kind: 'heading', text: 'The Baumol-Tobin refinement: money as an inventory' },
    { kind: 'para', text: 'Even the transactions lump, the Cambridge kY, is really a managed inventory — the insight William Baumol and James Tobin added in the 1950s. Picture the year\u2019s spending T = 20,000, drained evenly from the wallet, and the household deciding how many times n to refill it. Every trip to the bank (or the broker, or the ATM) costs b = 40 — time, fees, shoe leather. Hold too little: you refill often and the trips bleed you. Hold too much: your average balance T/(2n) sits idle, and at the rate r = 10% every idle rupee forfeits 10 paise a year. The two costs pull against each other, so an optimum exists: n* withdrawals, chosen where the marginal trip cost exactly meets the marginal interest saved. The inventory approach turns the demand for money into a cost-minimization problem — and cost problems have square roots in them.' },
    { kind: 'derivation', title: 'The square-root law, derived', statement: 'Choose n, the number of equal withdrawals financing the year\u2019s spending T, to minimize total cost: n trips at b each, plus the interest foregone on the average balance T/(2n).', steps: [
      { label: 'Write the total cost', formula: 'C(n) = nb + \\frac{rT}{2n}', explanation: 'The first term prices the trips: n withdrawals at b = 40 each. The second prices patience: the average balance T/(2n) held all year forfeits rT/(2n) in interest.' },
      { label: 'Differentiate', formula: '\\frac{dC}{dn} = b - \\frac{rT}{2n^2}', explanation: 'One more withdrawal adds b to trip costs but shrinks the average balance, saving interest at the marginal rate rT/(2n²).' },
      { label: 'Balance the margins', formula: 'b = \\frac{rT}{2n^2}', explanation: 'The optimum stops where the marginal trip cost exactly equals the marginal interest saving — the same logic that sizes any warehouse inventory.' },
      { label: 'Solve for n*', formula: 'n^* = \\sqrt{\\frac{rT}{2b}}', explanation: 'The square-root rule: optimal withdrawals rise with the square root of rT and fall with the square root of 2b — five withdrawals in the pinned world, since 0.10 × 20,000/80 = 25.' },
      { label: 'Average holdings', formula: '\\frac{T}{2n^*} = \\sqrt{\\frac{bT}{2r}}', explanation: 'Substituting n* gives average money holdings 20,000/10 = 2,000 — also a square-root law, in b, T and r together.' },
      { label: 'Check the curvature', formula: '\\frac{d^2C}{dn^2} = \\frac{rT}{n^3} > 0', explanation: 'The cost function bends upward at n*, so the stationary point is a true minimum, not a maximum.' },
    ], result: '$n^* = \\sqrt{rT/(2b)}$ with average holdings $T/(2n^*) = \\sqrt{bT/(2r)}$ — the Baumol-Tobin square-root law; at the optimum the two cost components stand equal, and the interest elasticity of holdings is $-1/2$.' },
    { kind: 'formula', name: 'The Baumol-Tobin square-root rule', latex: 'n^* = \\sqrt{\\dfrac{rT}{2b}} \\qquad \\text{average holdings} = \\frac{T}{2n^*}', note: 'T = 20,000, b = 40, r = 10% give n* = 5 withdrawals of 4,000 each, average holdings 2,000, and total cost 200 (trips) + 200 (interest) = 400.' },
    { kind: 'figure', caption: 'Figure 4 · The Baumol-Tobin sawtooth: the wallet refilled n* = 5 times, each withdrawal 4,000 of the year\u2019s 20,000; average holdings 2,000 on the dashed line; and the two equal cost bars — 5 × 40 = 200 in trip costs, 2,000 × 10% = 200 in interest foregone.', svg: macro2BFig4({ aria: 'A sawtooth of five declines from 4,000 to zero across the year labelled T = 20,000 spent evenly, with dashed refills marked each withdrawal 4,000, a dashed average line labelled average 2,000, and a panel of two equal bars for the costs, 200 in withdrawals at 5 times 40 and 200 in interest at 2,000 times 10%.' }) },
    { kind: 'example', title: 'The pinned Baumol-Tobin world, end to end', steps: [
      'Split the inputs: T = 20,000 spent evenly, b = 40 per withdrawal, r = 10%.',
      'Take the rule: n* = sqrt(rT/2b) = sqrt(0.10 × 20,000/80) = sqrt(25) = 5.',
      'So the year is financed in 5 withdrawals of 20,000/5 = 4,000 each, spent evenly to zero between trips.',
      'Average holdings: the balance runs 4,000 down to 0 five times, so it averages 4,000/2 = 2,000 — the same as T/(2n*).',
      'Trip costs: n*b = 5 × 40 = 200. Interest foregone: 2,000 × 0.10 = 200.',
      'Check the neighbours: n = 4 costs 160 + 250 = 410 and n = 6 costs 240 + 166.67 = 406.67 — both above 400, so 5 is the minimum.',
      'Hence 5 withdrawals is the cost-minimizing schedule: the square-root law in action.',
    ], answer: 'n* = 5 withdrawals, average holdings 2,000, total cost 200 + 200 = 400.' },
    { kind: 'para', text: 'The rule\u2019s sharpest prediction is how money demand answers the rate. Average holdings are the square root of bT over 2r, so a doubling of r does not halve holdings — it divides them by the square root of 2. Run the pinned world again at r = 20%: n* = sqrt(0.20 × 20,000/80) = sqrt(50), about 7.07 withdrawals, and average holdings 20,000/(2 × 7.07), about 1,414 — which is 2,000 divided by the square root of 2, as promised. The interest elasticity of average holdings is therefore \u22121/2 exactly: a 1% rise in the rate cuts money demand by half a percent. The Cambridge lump finally has a rate reflex — gentle, but real, and priced in every exam as the square-root law\u2019s signature. Notice, too, the economies of scale: holdings rise with the square root of income, so money demand per rupee of income falls as an economy grows.' },
    { kind: 'callout', tone: 'exam', title: 'How CUET, UGC-NET and IES frame Baumol-Tobin', text: 'The inventory model appears in four costumes. (1) Compute: given T, b and r, find n* by n* = sqrt(rT/2b), then the average balance T/(2n*), then total cost n*b + rT/(2n*). (2) State the law: money demand rises with the square root of income, not in proportion — economies of scale in cash management. (3) Quote the elasticity: \u22121/2 with respect to r. (4) Reason directions: a rise in b (costlier trips) RAISES holdings; a rise in r LOWERS them. The exercises below drill all four costumes in the pinned numbers — recompute them, never recall them.' },
    { kind: 'heading', text: 'The total money-demand assembly' },
    { kind: 'para', text: 'Assemble the trio and the total demand for money appears. Fix income at Y = 8,000 with k = 0.25 and P = 1, so the transactions-plus-precautionary base is a steady 2,000 at every rate. Then read the speculative schedule for the tail. At r = 12% the total is 2,000 + 100 = 2,100; at 10% it is 2,000 + 200 = 2,200; at the 4% floor it is 2,000 + 1,200 = 3,200. Figure 5 stacks the two layers for those three rates, and the geometry is the economics: a vertical base that ignores the rate, crowned by a tail that does all the responding. The next lesson\u2019s LM curve is exactly this assembly set against a money supply and solved for the rate that clears the market.' },
    { kind: 'figure', caption: 'Figure 5 · The total money-demand assembly: a 2,000-wide transactions base (k = 0.25 at Y = 8,000) under the speculative tail — 100 at 12%, 200 at 10%, 1,200 at the 4% floor — giving totals 2,100, 2,200 and 3,200; on the right, the trio ranked by rate sensitivity.', svg: macro2BFig5({ aria: 'Three stacked bars at r 12%, r 10% and the 4% floor, each with a green transactions base of 2,000 and an amber speculative segment of 100, 200 and 1,200, totals 2,100, 2,200 and 3,200, plus a side ladder ranking transactions and precautionary as insensitive and speculative as strictly inverse.' }) },
    { kind: 'para', text: 'The assembly explains why money-demand curves are drawn as they are: steep and nearly vertical at high rates, where only the tail moves, and flattening into a horizontal floor at the bottom, where the tail has swollen to half the total. It also fixes the orders of magnitude. In normal ranges the transactions base dominates, which is why the quantity equation works as a first approximation; near the floor the speculative tail dominates, which is why the quantity equation\u2019s transmission fails exactly there. Keep Table 2 — the trio\u2019s sensitivities — within reach: ranking the motives by rate response is the exam\u2019s favourite question on this section.' },
    { kind: 'table', caption: 'Table 2 · The trio at a glance: what sizes each motive and how it answers the rate', head: ['Motive', 'Sized by', 'Answer to the rate'], rows: [
      ['transactions', 'income Y — the k-fraction kY (Cambridge)', 'first pass: none; Baumol-Tobin refines to elasticity \u22121/2'],
      ['precautionary', 'income plus the uncertainty around it', 'none: a safety reserve, not a yield decision'],
      ['speculative', 'expected moves in the rate (the normal rate)', 'strictly inverse; horizontal at the trap floor'],
    ] },
    { kind: 'list', marker: 'roman', items: [
      'Speculative demand first: strictly inverse by construction — 100 at 12% climbing to 1,200 at the 4% floor, then horizontal.',
      'Transactions second: first-pass insensitive, but the Baumol-Tobin inventory gives it an elasticity of \u22121/2.',
      'Precautionary last: rides income and uncertainty; no rate sensitivity at any pass this chapter makes.',
    ] },
    { kind: 'heading', text: 'The liquidity trap' },
    { kind: 'para', text: 'Now the floor, in full. At some low rate — 4% in our schedule — the speculative demand for money becomes infinitely elastic: the schedule runs horizontal, and the reason is expectations. After rates have fallen low enough, virtually every wealth-holder agrees the next move is up; bond prices are expected to fall; nobody wants to be the last one holding bonds. Money and bonds become, at the floor, perfect substitutes — wealth will hold any quantity of money at the going rate. Demand for money is no longer a schedule to be crossed by a supply; it is an ocean into which any supply drains without raising a level. Keynes named the situation the liquidity trap; the schedule\u2019s horizontal tail is its portrait.' },
    { kind: 'callout', tone: 'definition', title: 'The liquidity trap, formally', text: 'At the floor rate the speculative schedule is horizontal — infinitely elastic. Monetary expansion adds idle balances, not spending: the money supply can double, the demand for money absorbs it entirely at the unchanged floor rate, and no force moves r. In our numbers: at the 4% floor the schedule absorbs any supply beyond the 1,200 already demanded, so a doubled money supply leaves the rate at 4% and leaves the monetary channel of spending closed.' },
    { kind: 'para', text: 'Policy goes limp here for a mechanical reason. The central bank raises the money supply by buying bonds — paying with new money. Off the floor, that bid lifts bond prices and pushes r down the schedule toward cheaper borrowing and more spending: the quantity equation\u2019s transmission runs M up, V steady, PY up. At the floor, the same purchase meets holders only too willing to sell bonds and hold money: prices do not rise, r does not fall, and the new money sits as idle balances. Velocity itself falls as M rises, so MV refuses to move. This is why the trap corner of every exam pairs \"monetary policy ineffective\" with \"fiscal policy effective\" — the leak must be plugged by spending, not by liquidity. Keynes\u2019s phrase for the situation survives: pushing on a string.' },
    { kind: 'callout', tone: 'exam', title: 'The exam corner: trap framings', text: 'Four framings cover the standard items. (1) Shape: the trap is the horizontal, infinitely elastic stretch of the money-demand (and later the LM) curve. (2) The drill: money supply doubles at the floor — the rate does not fall; demand absorbs it all. (3) The pairing: monetary policy impotent, fiscal policy potent — CUET and UGC-NET test the pairing, IES tests the mechanism. (4) The reversal: leaving the trap needs anything that lifts expected income or expected prices, shifting the whole schedule — never just more money. Our schedule\u2019s numbers, 12% \u2192 100 down to 4% \u2192 1,200 and then flat, are the concrete backing for every abstract phrasing of these items.' },
    { kind: 'heading', text: 'The trio in one breath' },
    { kind: 'para', text: 'Hold money for three reasons: to transact (kY), to be safe (the buffer), to dodge bond-price risk (the schedule). Price the alternative with price = coupon/r and the feared 20% walk from 100 to 80 becomes rational hoarding. Manage the transactions cash like an inventory and even it acquires a rate reflex — the square-root law, elasticity \u22121/2, economies of scale in every wallet. Read the total demand as a vertical income base wearing a speculative tail, and find the trap where the tail goes horizontal: money supply doubled, rate unmoved, policy pushing on a string. The vocabulary — liquidity preference, speculative demand, liquidity trap, square-root law — now belongs to you; the next lesson bolts it to the money market, and the LM curve begins.' },
    { kind: 'terms', items: [
      { term: 'perpetual bond (consol)', def: 'A bond paying a fixed coupon forever with no repayment date; priced by price = coupon/r — the bond whose risk creates the speculative motive.' },
      { term: 'capital loss', def: 'A fall in an asset\u2019s price below its purchase cost: the rate\u2019s rise from 10% to 12.5% turns a 100 bond into an 80 bond — a loss of 20, or 20%.' },
      { term: 'liquidity trap', def: 'The floor of the speculative schedule where money demand is infinitely elastic (horizontal); added money is absorbed as idle balances and the rate cannot fall.' },
      { term: 'speculative demand', def: 'Money held against feared bond-price falls; strictly inverse in r and explosive near the floor, where everyone expects a rise.' },
      { term: 'square-root law', def: 'The Baumol-Tobin result that optimal withdrawals n* = sqrt(rT/2b) and average holdings sqrt(bT/2r) grow with square roots — hence elasticity \u22121/2 and economies of scale.' },
    ] },
    { kind: 'quiz', title: 'The trio, examined', items: [
      { q: 'Which of the three motives makes the demand for money INVERSELY related to the rate of interest?', options: [
        'the transactions motive, because cash is spent as income arrives',
        'the speculative motive, because a higher rate means lower bond prices and a feared capital loss',
        'the precautionary motive, because emergencies arrive unannounced',
        'the Cambridge motive, because k is a fixed fraction of income',
        'none of them: money demand rises with the rate of interest',
      ], answer: 1, explain: 'Option A describes the transactions motive, which rides income kY and not the rate. Option C is the precautionary buffer, sized by income and uncertainty — first-pass rate-insensitive. Option D invents a motive: the Cambridge rule kPY prices the transactions backbone and contains no inverse rate term. Option E is backwards — the pinned schedule is strictly inverse, 100 at 12% climbing to 1,200 at 4%. Option B is exact: a higher r means a lower bond price (coupon divided by r), the feared capital loss that makes money the safer asset.' },
      { q: 'A perpetual bond pays a coupon of 10 a year forever. At a market rate of 8%, its price is:', options: ['125', '80', '100', '200', '108'], answer: 0, explain: 'Option B (80) is the price at 12.5%, not at 8%. Option C (100) belongs to the 10% benchmark. Option D (200) is the price only when the rate falls to 5%. Option E adds the coupon to the benchmark price, but the law is price = coupon/r, not 100 plus a coupon. Option A is exact: 10/0.08 = 125 — below the 10% benchmark rate, the bond prices above 100.' },
      { q: 'In the Baumol-Tobin world T = 20,000, b = 40 and r = 10%, the optimal number of withdrawals n* is:', options: ['2.5', '4', '6', '7.07', '5'], answer: 4, explain: 'Option D (7.07) is the answer after the rate doubles to 20% — the square root of 50, not of 25. Option B (4) over-trips: it costs 160 + 250 = 410, above the optimum. Option C (6) costs 240 + 166.67 = 406.67, still above. Option A (2.5) is not even a whole number of trips. Option E is exact: n* = sqrt(rT/2b) = sqrt(0.10 × 20,000/80) = sqrt(25) = 5, with total cost 200 + 200 = 400, the minimum.' },
      { q: 'At the floor of the speculative schedule, the liquidity trap makes the demand for money:', options: [
        'horizontal: infinitely elastic, so added money is absorbed as idle balances',
        'vertical: perfectly inelastic, so demand ignores the rate entirely',
        'upward-sloping: higher rates finally pull money back into bonds',
        'unit-elastic: demand moves one-for-one with the rate',
        'U-shaped: demand first falls, then rises with the rate',
      ], answer: 0, explain: 'Option B describes the vertical stretch of the curve — the opposite corner from the trap. Option C is backwards: at the floor no expected capital gain tempts holders back into bonds until the rate rises off the floor. Option D is the elasticity of neither leg — the inverse leg is steeply elastic and the floor is infinitely so. Option E invents a shape the schedule never takes. Option A is the trap: at 4% the schedule is horizontal, so a doubled money supply leaves the rate unchanged.' },
      { q: 'In the Baumol-Tobin model, the interest elasticity of average money holdings is:', options: [
        '+1/2: holdings rise half as fast as the rate rises',
        '0: holdings do not respond to the rate at all',
        '\u22121: a 1% rise in the rate cuts holdings by 1%',
        '\u22121/4: the two square roots halve the response twice',
        '\u22121/2: doubling the rate multiplies holdings by 1/sqrt(2)',
      ], answer: 4, explain: 'Option A has the sign backwards — holdings fall when the rate rises. Option B is the first-pass Cambridge view, exactly what Baumol-Tobin corrects. Option C overstates: the response is half, not unit, elastic. Option D invents a fraction: the square appears once, so the exponent is one half, not one quarter. Option E is exact: holdings = sqrt(bT/2r) gives elasticity \u22121/2 — doubling r to 20% takes holdings from 2,000 to about 1,414, the 2,000 divided by the square root of 2.' },
    ] },
    { kind: 'exercises', title: 'Drills on the trio', sets: [
      { level: 'L1', questions: [
        { q: 'Money earns little or no interest, yet everyone holds some. Name Keynes\u2019s three motives for holding money and say, in one line each, what sizes each motive.', solution: [
          'Split the wallet into three doors before arguing about yield.',
          'The transactions motive holds cash between paycheque and purchase — sized by income, the k-fraction kY of the Cambridge rule.',
          'The precautionary motive holds a buffer for emergencies — sized by income and the uncertainty around it.',
          'The speculative motive holds money as a refuge from bond-price risk — sized by expected rate moves, hence inversely by the rate itself.',
          'Hence the trio: transactions kY, precautionary buffer, speculative inverse to r — together the liquidity-preference schedule.',
        ], answer: 'The trio: transactions demand (kY), precautionary demand (the buffer) and speculative demand (inverse to r).' },
        { q: 'Why does the precautionary buffer rise with income rather than fall? Give the link and one everyday example.', solution: [
          'Split the claim: the buffer is demand FOR money, so it must scale with the money flows it protects.',
          'A larger income means larger obligatory payments — rent, fees, instalments — and a larger cost when any one of them lands early.',
          'So the rainy-day reserve rides income upward, in the same direction as kY.',
          'Check the direction against the exam phrase: precautionary demand is income-elastic and, in the first pass, rate-insensitive.',
          'Hence the buffer rises with income: it insures the payments a bigger income schedules — the firm with crores of payables keeps crores of ready cash.',
        ], answer: 'The buffer insures larger scheduled payments, so it rises with income — income-elastic, first-pass rate-insensitive.' },
      ] },
      { level: 'L2', questions: [
        { q: 'A perpetual bond pays a coupon of 10 a year forever. Find its price when the market rate is 12.5%, and again when the rate is 10%.', solution: [
          'Split the law from the story: a perpetual bond is priced by price = coupon/r.',
          'Take r = 12.5%: price = 10/0.125 = 80.',
          'Now r = 10%: price = 10/0.10 = 100.',
          'Check the seesaw: the higher rate carried the lower price, 80 < 100, as the law demands.',
          'Hence the bond prices at 80 when r = 12.5% and at 100 when r = 10%.',
        ], answer: 'price = 80 at 12.5% and 100 at 10%.', figures: [{ caption: 'The bond-price chips: coupon 10 priced at 80, 100, 125 and 200 as the rate walks down 12.5%, 10%, 8% and 5%.', svg: macro2BSolBond({ aria: 'Four price chips for a coupon-10 bond: 80 at 12.5%, 100 at 10%, 125 at 8% and 200 at 5%, above the note price equals 10 over r.' }) }] },
        { q: 'The same coupon-10 bond: find its price at r = 8% and at r = 5%.', solution: [
          'Take the law again: price = coupon/r = 10/r.',
          'At r = 8%: price = 10/0.08 = 125.',
          'At r = 5%: price = 10/0.05 = 200.',
          'Check the doubling: from the 10% benchmark at 100, halving the rate to 5% doubles the price to 200 — the inverse law at full strength.',
          'Hence 125 at 8% and 200 at 5%.',
        ], answer: '125 at 8%; 200 at 5%.' },
        { q: 'A consol pays 10 a year and the rate is 10%. Without naming the law, show why its price must be 100.', solution: [
          'Split the claim: the price 100 must yield the same 10 a year forever as the bond promises.',
          'Take 100 lent at the market rate: the interest alone is 0.10 × 100 = 10 a year, forever, with the principal intact.',
          'So the bond at 100 replicates lending 100 at 10% — no buyer would pay more, and no seller would take less.',
          'Hence price = coupon/r = 10/0.10 = 100: the coupon capitalized at the market rate.',
        ], answer: 'The bond prices at 100 — the coupon 10 capitalized at 10%.' },
      ] },
      { level: 'L3', questions: [
        { q: 'You buy the coupon-10 bond at 100 when r = 10%. The rate then rises to 12.5%. Compute your capital loss in rupees and in percent.', solution: [
          'Split the old price from the new price.',
          'New price = 10/0.125 = 80.',
          'Take the difference: 100 \u2212 80 = 20.',
          'As a fraction of the 100 you paid: 20/100 = 20%.',
          'Hence the rise from 10% to 12.5% costs you 20 — a 20% capital loss — exactly the fear that fuels the speculative motive.',
        ], answer: 'Loss 20 on 100 — a 20% capital loss.', figures: [{ caption: 'The capital-loss walk: bought at 100 (r 10%), rate rises to 12.5%, price falls to 80 — loss 20, or 20%.', svg: macro2BSolLoss({ aria: 'A three-chip walk: bought at 100 at r 10%, price falls to 80 at r 12.5%, ending in loss 20, 20%, with the arithmetic 100 minus 80 equals 20, 20% of 100.' }) }] },
        { q: 'Read our speculative schedule: how much money is demanded for speculative holding at r = 6%, and at r = 12%? Is the schedule strictly inverse?', solution: [
          'Split the two reads.',
          'At r = 12% the schedule gives 100.',
          'At r = 6% it gives 550.',
          'Check the order across the table: 100 < 200 < 350 < 550 < 800 < 1,200 as r falls from 12% to 4% — every rate cut raises demand, strictly inverse.',
          'Hence 550 at 6% and 100 at 12%, and the schedule is strictly inverse.',
        ], answer: '550 at 6%, 100 at 12%; strictly inverse.', figures: [{ caption: 'The six pinned pairs plotted: each cut in the rate lifts speculative demand, from (12%, 100) to (4%, 1,200).', svg: macro2BSolSched({ aria: 'A mini plot of the six pinned pairs from 12% with 100 to 4% with 1,200, strictly inverse and steepening, with a dashed trap floor at 4%.' }) }] },
        { q: 'With the Cambridge k = 0.25 and P = 1, find transactions money demand at Y = 8,000 and at Y = 10,000.', solution: [
          'Take the rule: money held = k × Y with k = 0.25 and P = 1.',
          'At Y = 8,000: 0.25 × 8,000 = 2,000.',
          'At Y = 10,000: 0.25 × 10,000 = 2,500.',
          'Check the proportion: the 25% income rise, 8,000 to 10,000, lifts demand by the same 25%, 2,000 to 2,500.',
          'Hence 2,000 at Y = 8,000 and 2,500 at Y = 10,000.',
        ], answer: '2,000 at Y = 8,000; 2,500 at Y = 10,000.', figures: [{ caption: 'Cambridge bars: k = 0.25 turns income 8,000 into 2,000 held and income 10,000 into 2,500 held.', svg: macro2BSolCamb({ aria: 'Two green bars for Cambridge money demand: 2,000 at Y 8,000 labelled 0.25 times 8,000, and 2,500 at Y 10,000 labelled 0.25 times 10,000, over the note demand equals 0.25 times income at P 1.' }) }] },
      ] },
      { level: 'L4', questions: [
        { q: 'In the pinned Baumol-Tobin world (T = 20,000, b = 40, r = 10%), find n*, average money holdings, withdrawal costs, interest foregone and total cost.', solution: [
          'Take the rule: n* = sqrt(rT/2b).',
          'Compute: n* = sqrt(0.10 × 20,000/80) = sqrt(2,000/80) = sqrt(25) = 5.',
          'Average holdings = T/(2n*) = 20,000/10 = 2,000.',
          'Withdrawal costs = n*b = 5 × 40 = 200; interest foregone = 2,000 × 0.10 = 200.',
          'Total cost = 200 + 200 = 400 — and neighbours do worse: n = 4 costs 410, n = 6 costs 406.67.',
          'Hence n* = 5, holdings 2,000, costs 200 + 200 = 400 — the cost function is at its minimum.',
        ], answer: 'n* = 5; average holdings 2,000; total cost 400.', figures: [{ caption: 'The sawtooth census: five withdrawals of 4,000, average balance 2,000, and the equal cost bars 200 + 200.', svg: macro2BSolBT({ aria: 'A sawtooth of five declines from 4,000 to zero over the year with dashed refills labelled each withdrawal 4,000 and a dashed average line at 2,000, beside two equal cost bars of 200 for withdrawals at 5 times 40 and interest at 2,000 times 0.10.' }) }] },
        { q: 'In the same world, the rate doubles to r = 20%. Find the new n* and average holdings, and confirm the elasticity of holdings with respect to r is \u22121/2.', solution: [
          'Take the rule with r = 20%: n* = sqrt(0.20 × 20,000/80) = sqrt(4,000/80) = sqrt(50) = 7.07 to two decimals.',
          'Now the holdings: T/(2n*) = 20,000/(2 × 7.07) = 1,414.21 to two decimals.',
          'Check the shortcut: 2,000 divided by the square root of 2 = 2,000/1.41421 = 1,414.21 — the same number.',
          'So doubling r multiplied holdings by 0.7071, not by one half: a 1% rise in r cuts holdings by 0.5%.',
          'Hence n* = 7.07, holdings 1,414.21, elasticity \u22121/2 — as the square-root law demands.',
        ], answer: 'n* = 7.07; holdings 1,414.21; elasticity \u22121/2.' },
        { q: 'At the trap floor the money supply doubles. Using the pinned schedule, show that the rate does not fall.', solution: [
          'Split the story: at the floor (4%) the speculative schedule is horizontal — infinitely elastic.',
          'Any added money is demanded as idle balances: demand absorbs the entire doubling at the unchanged floor rate.',
          'Check the contrast off the floor: extra money there would push r down the schedule, say from 6% toward 5% — but the floor leg has no slope to push down.',
          'So the doubled supply piles up beyond the 1,200 already demanded, and the rate stays at 4%.',
          'Hence the rate does not fall: the trap soaks up the doubling as idle money — the pinned trap answer.',
        ], answer: 'Demand absorbs the doubled supply at the floor; the rate does not fall.', figures: [{ caption: 'The trap drill: at the 4% floor the schedule is flat, so a doubled money supply adds idle balances at an unchanged rate.', svg: macro2BSolTrap({ aria: 'A horizontal demand line at the 4% floor with two vertical supply arrows, M1 and doubled 2M1, rising to the same flat line, captioned added money sits idle and the rate stays at 4%.' }) }] },
      ] },
      { level: 'L5', questions: [
        { q: 'Examination framing: "Rates are expected to rise, so sensible investors are selling bonds and holding money." Explain the chain in three steps and name the motive.', solution: [
          'Split the chain into law, fear and action.',
          'Law: price = coupon/r, so a rise in r cuts bond prices — 10% to 12.5% alone takes the coupon-10 bond from 100 to 80.',
          'Fear: expecting r to rise means expecting a capital loss of up to 20% on bonds bought at 100.',
          'Action: sell bonds now and hold the money idle until prices have fallen — the speculative motive at work.',
          'Hence expectation-driven hoarding: the larger the expected rise, the larger the speculative demand at today\u2019s rate.',
        ], answer: 'Law, feared capital loss, action: sell bonds and hold money — the speculative motive.' },
        { q: 'Rank the trio by interest-rate sensitivity, most responsive first, with one justification line each.', solution: [
          'Take the speculative motive first: strictly inverse by construction — 100 at 12% up to 1,200 at 4%, then horizontal.',
          'Now the transactions motive: first-pass insensitive, but Baumol-Tobin refines it to an elasticity of \u22121/2.',
          'Precautionary last: sized by income and uncertainty, essentially rate-insensitive at every pass this chapter makes.',
          'Check the ranking against the assembly: the speculative leg supplies all the slope of the total demand curve.',
          'Hence the order: speculative (strictly inverse), transactions (\u22121/2 via Baumol-Tobin), precautionary (insensitive).',
        ], answer: 'Speculative first, transactions second (\u22121/2), precautionary last.' },
      ] },
      { level: 'L6', questions: [
        { q: 'From the Baumol-Tobin average-holdings formula T/(2n*) with n* = sqrt(rT/2b), derive the interest elasticity of money demand and interpret it.', solution: [
          'Split holdings into its square-root form: T/(2n*) = sqrt(bT/2r).',
          'Take logs: ln(holdings) = (1/2)ln(bT) \u2212 (1/2)ln(r).',
          'Differentiate with respect to ln(r): the elasticity d ln(holdings)/d ln(r) = \u22121/2.',
          'Interpret: doubling r multiplies holdings by $2^{-1/2} = 0.7071$ — from 2,000 to about 1,414.21 in the pinned world.',
          'Hence the square-root law carries an elasticity of exactly \u22121/2: half as responsive as a unit-elastic reading would guess.',
        ], answer: 'The elasticity is \u22121/2: doubling the rate multiplies holdings by 1/sqrt(2).' },
        { q: 'In the pinned world, transactions T doubles to 40,000 while b = 40 and r = 10% stay put. Compute the new n* and average holdings, and show the economies of scale.', solution: [
          'Take the rule: n* = sqrt(0.10 × 40,000/80) = sqrt(50) = 7.07 to two decimals.',
          'Average holdings: T/(2n*) = 40,000/(2 × 7.07) = 2,828.43 to two decimals.',
          'Check the scale: T doubled, a factor of 2, but holdings rose by a factor of 1.414 = sqrt(2) only — 2,000 to 2,828.43.',
          'So holdings per rupee of transactions fell from 2,000/20,000 = 0.10 to 2,828.43/40,000 = 0.0707 — inventory economies of scale.',
          'Hence n* = 7.07 and holdings 2,828.43: money demand rises less than proportionally with T, the square-root signature.',
        ], answer: 'n* = 7.07; holdings 2,828.43 — the economies-of-scale result.' },
      ] },
    ] },
  ],
}

export const lessonMacro203: Lesson = {
  id: 'macro-mon-lm-groundwork',
  number: '2.3',
  title: 'The LM Groundwork',
  concepts: [
    'money-market equilibrium',
    'real balances M/P',
    'the LM schedule',
    'slope k/h',
    'LM shifts from M and P',
    'excess money demand and supply',
    'classical and Keynesian segments',
  ],
  objectives: [
    'Assemble the money market\u2019s two sides — the fixed real money supply and the demand schedule L(Y, r) = kY − hr assembled from the trio of motives',
    'Derive the LM schedule as the solved locus of money-market equilibrium and walk its pinned pairs',
    'Read the slope as k/h and explain the classical vertical and Keynesian horizontal regimes',
    'Compute the schedule\u2019s shift from a change in nominal money and from a change in the price level, and verify both arithmetically',
    'Classify any point off the schedule as excess money demand or supply and state the rate adjustment that follows',
  ],
  prerequisites: ['macro-mon-demand-trio'],
  sources: ['ncert-12-macro-leec103', 'ugc-net-econ-syllabus', 'blanchard-macro-lm'],
  blocks: [
    { kind: 'heading', text: 'The market this schedule solves' },
    {
      kind: 'para',
      text: 'Chapter 1 taught how income is measured; lesson 2.1 counted the money that circulates against it and lesson 2.2 assembled the trio of motives for holding it. This lesson joins the two into the first great workhorse of intermediate macroeconomics: the money market\u2019s equilibrium schedule. The question it answers is precise. At every level of income, what rate of interest makes the quantity of money people WANT to hold exactly equal the quantity the central bank has created? Collect the answers across all income levels and you have drawn a curve — the LM schedule — on which every point is a money market in balance. The curve\u2019s letters come from liquidity preference against the money stock, and its geometry is this lesson\u2019s whole deliverable: one schedule, derived once, reused for the rest of the book.',
    },
    {
      kind: 'para',
      text: 'The name is a bookkeeping fossil: L for liquidity preference (Keynes\u2019s word for money demand) and M for the money stock. Nothing more. But the schedule it names is the hinge of the IS-LM machinery that chapter 4 will assemble: without the LM groundwork, fiscal policy\u2019s crowding-out and monetary policy\u2019s reach have no stage to act on. Every pair on the schedule is also a potential exam answer: CUET, UGC-NET and the IES all ask the derivation, the slope and the shifts in exactly the form this lesson drills them.',
    },
    {
      kind: 'para',
      text: 'Keep one warning in view before any algebra: the schedule is NOT a theory of what the rate SHOULD be. It is an accounting of where the money market balances, given income. It takes income as given at each point and reports the rate that clears the stock — which is why chapter 4\u2019s junction matters, because income itself is decided only when the goods market speaks too. Hold that division of labour in mind and nothing in this lesson will be overclaimed: the LM groundwork answers one market\u2019s question, completely, and leaves the other market\u2019s question to its own chapter.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The money market\u2019s equilibrium condition',
      text: 'The money market is said to be in equilibrium when real money demand equals real money supply: $\\frac{M}{P} = L(Y, r) = kY - hr$. Here $M$ is the nominal money stock, $P$ the price level, so $\\frac{M}{P}$ is REAL balances — what the stock buys in goods. Demand splits into the income-linked part $kY$ (the transactions and precautionary motives of 2.2) and the rate-sensitive part $hr$ (the speculative motive, falling as $r$ rises).',
    },
    {
      kind: 'para',
      text: 'Two parameters carry the whole schedule. The constant $k$ measures how much real money balances the economy holds per unit of income — the Cambridge k of lesson 2.2 wearing its algebra. The coefficient $h$ measures how strongly money demand responds to the rate of interest: the larger the $h$, the flatter the speculative demand of 2.2, the more willing holders are to shuffle between money and bonds as rates move. Keep the two straight — $k$ works through income, $h$ through the rate — and every result of this lesson follows mechanically.',
    },
    { kind: 'heading', text: 'The two sides, drawn honestly' },
    {
      kind: 'para',
      text: 'Figure 1 draws the market at two income levels. The supply side is a vertical line: at a point in time the central bank has already created the stock — lesson 2.1\u2019s census of 760 in M1 terms, say — and prices are sticky in the short run, so real balances are fixed at $\\frac{M}{P} = 500$ in our teaching world. Vertical supply is the drawing\u2019s first lesson: no rate of interest conjures money into or out of existence within the period. The demand side slopes DOWNWARD in $r$ for each income level — at higher rates, the speculative motive releases balances into bonds (the bond-price seesaw of 2.2). Where a demand line crosses the vertical supply, that income level and that rate clear the market together.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 · The money market at two income levels. Supply stands vertical at M/P = 500 (the stock is given); the demand lines for Y = 2,200 and Y = 2,400 slope down in r. The lower income clears at r = 2, the higher at r = 4 — the two dots the LM schedule will connect.',
      svg: macro2CFig1({ aria: 'A money-market cross: a vertical supply line labelled MS at M/P = 500, two downward demand lines labelled L at Y = 2,200 and L at Y = 2,400, equilibrium dots marked r = 2 and r = 4, and a footer noting that supply is fixed at a point in time.' }),
    },
    {
      kind: 'para',
      text: 'Read the two equilibria off the figure with the pinned parameters. Real balances are 500, $k = 0.25$, $h = 25$. At $Y = 2{,}200$: demand $= 0.25 \\times 2{,}200 - 25r = 550 - 25r$, which equals 500 exactly when $25r = 50$, that is $r = 2$. At $Y = 2{,}400$: demand $= 600 - 25r$, equal to 500 when $r = 4$. The higher income needs a HIGHER rate to release the extra transactions balances from the market — that upward tilt, next formalized, is the whole content of the LM schedule.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'LM schedule', def: 'the locus of (Y, r) pairs at which the money market clears: every point solves real money demand kY − hr = real balances M/P. Named for liquidity preference (L) against the money stock (M).' },
        { term: 'Real balances (M/P)', def: 'the nominal money stock deflated by the price level — what the stock actually buys. The supply side of the money market, fixed at a point in time by the central bank and the sticky price level.' },
        { term: 'The k coefficient', def: 'real money demand per unit of income: the income-driven share of money demand carrying the transactions and precautionary motives.' },
        { term: 'The h coefficient', def: 'the interest-responsiveness of money demand: how many balances the speculative motive releases per unit rise in the rate.' },
      { term: 'Excess money demand', def: 'the shortfall below the schedule at a given (Y, r): money demand kY − hr exceeds real balances; the market\u2019s cure is a rising rate.' },
      { term: 'Excess money supply', def: 'the surplus above the schedule at a given (Y, r): demand falls short of real balances; the rate sags back toward the line.' },
      { term: 'Comparative statics', def: 'the drill of moving one parameter (M, P, k or h), recomputing the schedule, and reading the new crossing — the exam\u2019s standard mode of questioning.' },
      ],
    },
    { kind: 'heading', text: 'Deriving the schedule' },
    {
      kind: 'para',
      text: 'The derivation is one line of algebra, said formally: the LM schedule is the set of pairs satisfying $kY - hr = \\frac{M}{P}$; solving for the rate gives the schedule\u2019s equation, and solving for the slope gives its tilt. Work it once slowly and the rest of the lesson is bookkeeping.',
    },
    {
      kind: 'para',
      text: 'Before the algebra, pause on what each side of the condition is DOING. The left side, $kY - hr$, is the trio of 2.2 wearing algebra: the income-linked part $kY$ gathers the transactions and precautionary motives — cash for the weekly market, cash against the doctor\u2019s bill — and grows one-for-one (times $k$) with the year\u2019s income. The rate-sensitive part $hr$ subtracts the speculative holdings the bond market has lured away: at a higher rate, cheaper bonds pull balances out of wallets, so the demand for money falls. The right side is the stock the banking census counted — the 500 real units the central bank and the sticky price level have already put in circulation. The schedule is where these two forces agree.',
    },
    {
      kind: 'derivation',
      title: 'The LM equation and its slope',
      statement: 'From the equilibrium condition $kY - hr = \\frac{M}{P}$ at the pinned world ($\\frac{M}{P} = 500$, $k = 0.25$, $h = 25$), derive r as a function of Y.',
      steps: [
        { label: 'Start', formula: 'kY - hr = \\frac{M}{P}', explanation: 'the equilibrium condition itself, with demand on the left and supply on the right.' },
        { label: 'Isolate the rate term', formula: 'hr = kY - \\frac{M}{P}', explanation: 'move the supply term across: the rate must be high enough that the income-driven demand, net of real balances, is absorbed at 25 per unit of r.' },
        { label: 'Substitute the pinned world', formula: '25r = 0.25Y - 500', explanation: 'k = 0.25, h = 25, M/P = 500 — the teaching world every later number rides on.' },
        { label: 'Solve for r', formula: 'r = 0.01Y - 20', explanation: 'divide through by 25: the slope 0.25/25 = 0.01 and the intercept −500/25 = −20. The schedule is a straight line in (Y, r) space.' },
        { label: 'Verify the pairs', formula: '(2000, 0),\\ (2200, 2),\\ (2400, 4),\\ (2600, 6)', explanation: 'each pair: 0.25 × 2,200 = 550 and 550 − 50 = 500 ✓; 0.25 × 2,400 = 600 and 600 − 100 = 500 ✓. The locus is exact.' },
      ],
      result: 'The LM schedule is $r = 0.01Y - 20$: a straight line of slope $k/h = 0.01$ through the four pinned pairs.',
    },
    {
      kind: 'para',
      text: 'Two properties of the result deserve a slow read. First, the schedule is a STRAIGHT LINE — a gift of the linear demand form, and the reason every pair can be read off one equation rather than traced curve by curve. The economics is not the straightness; the economics is what the line\u2019s two halves mean. Second, the intercept $-20$ is not a prediction that the rate goes negative at some income: it marks where the line would touch $r = 0$ ($Y = 2{,}000$), the income level at which the transactions demand exactly exhausts real balances and the speculative motive holds nothing back. Below that income, the market clears at $r = 0$ — the schedule\u2019s floor, where the trap segment of 2.2 waits. The teaching world keeps the working range above the floor, but the floor is real, and the exam sometimes asks for it by name.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Reading the schedule\u2019s two ends',
      text: 'At the bottom end ($Y = 2{,}000$) the pinned schedule touches $r = 0$: transactions demand alone absorbs all 500 units, and the speculative motive is out of work — the doorway to 2.2\u2019s trap. At the working range\u2019s top, every extra 100 units of income prices itself 1 more point of rate: the schedule is the money market\u2019s exchange rate between goods and bonds, quoted income-for-rate.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 · The LM schedule through the four pinned pairs — (2,000, 0), (2,200, 2), (2,400, 4), (2,600, 6) — with the slope chip k/h = 0.25/25 = 0.01 and the equation chip r = 0.01·Y − 20. Each dot solves 500 = 0.25·Y − 25·r exactly.',
      svg: macro2CFig2({ aria: 'The LM schedule rising through four labelled pairs from (2000, 0) to (2600, 6), with slope chip k/h = 0.01 and equation chip r = 0.01 times Y minus 20, and a footer noting each pair solves the equilibrium condition exactly.' }),
    },
    {
      kind: 'example',
      title: 'Walking one pair: why (2,200, 2) is on the schedule',
      steps: [
        'Take the pair and test it against the equilibrium condition, one move per line.',
        'Income-driven demand: $0.25 \\times 2{,}200 = 550$.',
        'Rate-driven release: $25 \\times 2 = 50$.',
        'Net demand: $550 - 50 = 500$.',
        'Compare with supply: real balances are exactly 500.',
        'Hence the market clears at (2,200, 2) — the pair belongs on the schedule.',
      ],
      answer: '(2,200, 2) lies on the LM schedule.',
      figures: [{
        caption: 'The pair-walk: the demand line at Y = 2,200 crossing the supply vertical exactly at r = 2.',
        svg: (() => {
          const p: string[] = []
          p.push(macro2CRect(10, 10, 320, 220, macro2C.paper, macro2C.structure, 1.4, 8))
          p.push(macro2CLine(50, 40, 50, 180, macro2C.ink, 1.4))
          p.push(macro2CLine(50, 180, 300, 180, macro2C.ink, 1.4))
          p.push(macro2CLine(190, 40, 190, 180, macro2C.structure, 2.6))
          p.push(macro2CLine(238, 180, 108, 40, macro2C.conn, 2))
          p.push(macro2CDot(190, 128.6, macro2C.accent, 5))
          p.push(macro2CTxt(196, 124, 'r = 2', 10.5, macro2C.accent, 'start', '700'))
          p.push(macro2CTxt(196, 56, 'MS', 10.5, macro2C.tealInk, 'start', '700'))
          p.push(macro2CTxt(116, 34, 'L at Y = 2,200', 10.5, macro2C.conn, 'start', '600'))
          p.push(macro2CTxt(52, 196, 'M/P', 10, macro2C.ink, 'middle'))
          return macro2CSvg(340, 240, 'A compact money-market cross: the demand line for Y = 2,200 crossing the vertical supply at the marked rate r = 2.', p.join(''))
        })(),
      }],
    },
    {
      kind: 'table',
      caption: 'The LM pairs table: every row clears the pinned money market (M/P = 500, k = 0.25, h = 25).',
      head: ['Y (income)', 'k·Y', '25·r', 'k·Y − 25·r', 'clears?'],
      rows: [
        ['2,000', '500', '0', '500', 'yes — r = 0'],
        ['2,200', '550', '50', '500', 'yes — r = 2'],
        ['2,400', '600', '100', '500', 'yes — r = 4'],
        ['2,600', '650', '150', '500', 'yes — r = 6'],
      ],
    },
    { kind: 'heading', text: 'The slope and its two regimes' },
    {
      kind: 'para',
      text: 'The slope is $k/h = 0.25/25 = 0.01$: one extra unit of income raises the clearing rate by one-hundredth of a point. That fraction is the schedule\u2019s personality. When $h$ is SMALL — holders barely respond to rates — the denominator shrinks and the schedule steepens toward VERTICAL: the classical regime, where money demand is almost purely income-driven and the rate does the entire adjusting. When $h$ is LARGE — the speculative motive saturated — the schedule flattens toward HORIZONTAL: the Keynesian trap segment of 2.2, where rates cannot fall further and the schedule runs flat. Our teaching world sits honestly in the middle at 0.01, but the exam expects you to name both extremes and the parameter that drives each.',
    },
    {
      kind: 'para',
      text: 'The two regimes deserve their policy translations now, because chapter 4 will rely on them. In the classical regime the vertical schedule says the rate is pinned by the money market alone: fiscal expansion can raise income only by bidding the rate up against an immovable money stock — and the higher rate chokes the very investment the expansion hoped to spark. In the trap regime the horizontal schedule says the rate is stuck at its floor: monetary expansion cannot push it lower, so the central bank\u2019s lever goes limp while fiscal policy moves income one-for-one. Between the regimes lies our honest middle, where BOTH policies have traction and each works partly through the other — the world every real economy inhabits, and the world the IS-LM junction of chapter 4 prices.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The classical segment and the Keynesian segment',
      text: 'The classical segment is the LM schedule\u2019s steep (approaching-vertical) reach, met when $h$ is small: money demand barely responds to the rate. The Keynesian segment is the flat reach, met when $h$ is large: the liquidity trap\u2019s own territory, where the rate is frozen at its floor. One schedule, two names — the segment you are on decides which policy lever bites.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One drill, both regimes',
      text: 'Double the responsiveness: $h = 50$ with the same $k = 0.25$ gives slope $0.25/50 = 0.005$ — the schedule halves its tilt. Halve it: $h = 12.5$ gives $0.02$ — twice the steepness. The slope is nothing but $k$ over $h$; every exam question about a steeper or flatter LM is asking you to move those two letters.',
    },
    {
      kind: 'formula',
      name: 'The LM equation (pinned world)',
      latex: 'r = \\frac{kY - \\frac{M}{P}}{h} = 0.01\\,Y - 20',
      note: 'from M/P = 500, k = 0.25, h = 25: slope 0.01, intercept −20.',
    },
    {
      kind: 'formula',
      name: 'The LM slope in general',
      latex: '\\text{slope} = \\frac{k}{h}',
      note: 'steeper as h shrinks (classical), flatter as h grows (the trap segment).',
    },
    { kind: 'heading', text: 'Shifts: the central bank and the price level' },
    {
      kind: 'para',
      text: 'Anything that changes REAL balances slides the whole schedule. Two levers move it, and they work the same arithmetic. First, the central bank: raise nominal M from 500 to 550 with prices fixed, and real balances rise to 550; the schedule\u2019s intercept falls from $-20$ to $-22$ and the line slides RIGHT. How far? At any given rate, the income that clears the market must rise enough to absorb the extra balances: the shift is $\\Delta(M/P)/k = 50/0.25 = 200$. At $r = 2$ the clearing income moves from 2,200 to 2,400 — Figure 3\u2019s arrow.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 · The rightward shift. Real balances rise from 500 to 550 (nominal M up, prices sticky): the schedule slides right by Δ(M/P)/k = 50/0.25 = 200. At r = 2 the clearing income rises from 2,200 to 2,400 — the pinned arrow.',
      svg: macro2CFig3({ aria: 'Two parallel rising LM lines, the second dashed and shifted right by 200 income units with an arrow labelled plus 200 at r = 2 moving the clearing income from 2,200 to 2,400, and a chip showing the shift arithmetic 50 over 0.25 equals 200.' }),
    },
    {
      kind: 'para',
      text: 'Second, the price level: keep M at 500 and let P rise from 1 to 1.25, and real balances FALL to $500/1.25 = 400$. The schedule slides LEFT by $\\Delta(M/P)/k = 100/0.25 = 400$: at $r = 4$ the clearing income drops from 2,400 to 2,000 (Figure 4). Notice the symmetry the exam loves: a price rise does to the schedule exactly what a tighter money stock would — the money market knows only REAL balances, never the nominal split between M and P. This is lesson 1.2\u2019s deflator honesty wearing monetary clothes.',
    },
    {
      kind: 'para',
      text: 'The symmetry between the two levers runs deeper than one exam observation — it is the money market\u2019s entire epistemology. The market never observes M and P separately; holders see only what their balances BUY. A monetary expansion that prices fully absorb changes nothing, and a disinflation that leaves real balances untouched moves no schedule. This is why the two levers are graded side by side in every paper: the student who can convert a price story into the same arithmetic as a money story has understood the schedule; the one who cannot has merely memorized two arrows.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 · The leftward shift. Prices rise from 1 to 1.25 with M fixed at 500: real balances fall to 400 and the schedule slides left by 100/0.25 = 400. At r = 4 the clearing income falls from 2,400 to 2,000 — the pinned arrow.',
      svg: macro2CFig4({ aria: 'Two parallel rising LM lines, the second dashed and shifted left by 400 income units with an arrow labelled minus 400 at r = 4 moving the clearing income from 2,400 to 2,000, and a chip noting real balances fell from 500 to 400.' }),
    },
    {
      kind: 'example',
      title: 'Both levers, one exercise each',
      steps: [
        'Rightward: supply rises to 550; intercept $-500/25 = -20$ becomes $-550/25 = -22$.',
        'At $r = 2$: solve $0.01Y - 22 = 2$, so $Y = 2{,}400$ — the +200 shift, verified.',
        'Leftward: prices rise to 1.25; real balances $500/1.25 = 400$; intercept $-400/25 = -16$.',
        'At $r = 4$: solve $0.01Y - 16 = 4$, so $Y = 2{,}000$ — the −400 shift, verified.',
        'Hence both shifts are the same arithmetic on real balances, in opposite directions.',
      ],
      answer: 'M up 50 slides LM right 200; P up 25% slides LM left 400.',
      figures: [{
        caption: 'The two shifts as bars: +200 rightward against −400 leftward, sized by the pinned arithmetic.',
        svg: (() => {
          const p: string[] = []
          p.push(macro2CRect(10, 10, 320, 220, macro2C.paper, macro2C.structure, 1.4, 8))
          p.push(macro2CLine(60, 60, 60, 180, macro2C.ink, 1.4))
          p.push(macro2CRect(60, 70, 160, 30, macro2C.tintA, macro2C.accent, 1.8, 4))
          p.push(macro2CTxt(140, 90, '+200 (M: 500 to 550)', 10.5, macro2C.accent, 'middle', '700'))
          p.push(macro2CRect(220, 130, 100, 30, macro2C.tintB, macro2C.warn, 1.8, 4))
          p.push(macro2CTxt(270, 150, '−400 (P up 25%)', 10.5, macro2C.warn, 'middle', '700'))
          p.push(macro2CTxt(52, 50, 'shift', 10, macro2C.ink, 'middle'))
          p.push(macro2CTxt(160, 208, 'bar length = shift size', 10, macro2C.tealInk, 'middle'))
          return macro2CSvg(340, 240, 'Two shift bars: the rightward M shift of plus 200 against the leftward price shift of minus 400.', p.join(''))
        })(),
      }],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The trap in the shift arithmetic',
      text: 'The shift size is $\\Delta(M/P)/k$, NOT $\\Delta(M/P)$ — dividing by $k$ is the step exams withhold. A 50-unit rise in real balances does NOT shift the schedule 50 units of income; it shifts it $50/0.25 = 200$ units, because each unit of income only absorbs $k = 0.25$ units of balances. Write the division, or the whole shift question collapses.',
    },
    { kind: 'heading', text: 'Off the schedule: the adjustment map' },
    {
      kind: 'para',
      text: 'The schedule names the balanced pairs; everything OFF it is disequilibrium with a predictable direction. Take the probe $(2{,}400, 2)$, BELOW the schedule (the LM line at that income sits at $r = 4$). Demand there is $600 - 50 = 550$ against supply 500: an EXCESS DEMAND for money of 50. The market\u2019s cure is the rate: as holders bid for scarce balances, $r$ rises toward the schedule — the arrow in Figure 5. Now the probe $(2{,}000, 2)$, ABOVE the line (LM there sits at $r = 0$): demand $500 - 50 = 450$ against supply 500 — an excess SUPPLY of 50, and the rate sags back down toward the line. One probe on each side, and the map is complete.',
    },
    {
      kind: 'para',
      text: 'Why is the rate the adjusting variable and not income? Because this lesson\u2019s stage holds income FIXED at each probe: the money market is fast — holders reshuffle between deposits and bonds within days — while income moves only as production and spending respond over months. The financial press\u2019s daily rates are exactly this fast lane: money demand\u2019s surpluses and shortfalls clearing into rate wiggles long before any income statistic moves. The slow lane belongs to chapter 4\u2019s goods market; here the rate does all the legwork.',
    },
    {
      kind: 'para',
      text: 'The map also explains the LM schedule\u2019s stability as a POLICY anchor. A central bank that fixes the stock knows the schedule exactly; observing the market rate then reveals which side of the schedule the economy sits on and how hard the market is bidding. Rate spikes above the line are the map\u2019s excess-demand region — too much income chasing too little money — and they are precisely the moments easing operations target. The adjustment arrows of Figure 5 are not classroom decoration; they are the daily mechanics of every money desk in every central bank.',
    },
    {
      kind: 'para',
      text: 'Expectations sharpen the map\u2019s arrows. When holders EXPECT the rate to fall — bond prices to rise — the speculative motive stockpiles balances now, pushing money demand out and the probe\u2019s excess deeper; the schedule itself does not move, but the adjustment toward it slows at the floor and accelerates above it. Conversely, when the rate is expected to keep climbing, balances flee to bonds and the excess demand softens. Lesson 2.2\u2019s expectations-driven hoarding is here not a curiosity but the very texture of the adjustment arrows — and the reason central banks manage TALK as carefully as they manage the stock.',
    },
    {
      kind: 'figure',
      caption: 'Figure 5 · The adjustment map. The probe (2,400, 2) lies below the schedule: L = 550 > 500, excess money demand, r rises. The probe (2,000, 2) lies above: L = 450 < 500, excess money supply, r falls. Both arrows point back to the LM line.',
      svg: macro2CFig5({ aria: 'The rising LM line with two probe dots: one below labelled L = 550 greater than 500 with an upward arrow, one above labelled L = 450 less than 500 with a downward arrow, and a chip marking the on-schedule balance.' }),
    },
    {
      kind: 'example',
      title: 'The trap arithmetic on the schedule\u2019s floor',
      steps: [
        'Ask where the pinned schedule reaches $r = 0$: set $0.01Y - 20 = 0$.',
        'Solve: $Y = 2{,}000$ — the schedule\u2019s floor.',
        'Below that income, demand $kY$ alone is less than 500 even at $r = 0$: the market cannot clear on the line.',
        'In the trap world the schedule runs FLAT at $r = 0$ from $Y = 0$ to $Y = 2{,}000$: any rate below zero is unavailable, so holders absorb any stock at the floor.',
        'Hence the floor income 2,000 divides the flat trap segment from the rising segment — the schedule\u2019s full shape in one reading.',
      ],
      answer: 'The pinned schedule runs flat at r = 0 up to Y = 2,000, then rises at slope 0.01.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: how this is asked',
      text: 'Three framings cover nearly every question ever set on this material. (i) Derive the schedule: state the equilibrium condition, substitute the parameters, give $r = 0.01Y - 20$ and the slope $k/h$. (ii) Shift it: name the lever (M or P), compute $\\Delta(M/P)/k$, state the direction. (iii) Adjust from it: classify a probe as excess demand or supply and the rate movement that follows. UGC-NET asks all three as one question chain; CUET asks the slope; the IES asks the two regimes by name.',
    },
    {
      kind: 'para',
      text: 'From the above discussion, it follows that the money market is now a solved object: a schedule, a slope with two regimes, two shift levers with one division between them, and an adjustment map with two arrows. That is the LM groundwork complete. Chapter 4 will bolt the goods market\u2019s IS schedule onto this one and read fiscal and monetary policy off the junction — the crowding-out arithmetic, the policy reach, the two regimes\u2019 policy meanings. What this lesson built is the stage; nothing in the next act plays without it.',
    },
    {
      kind: 'para',
      text: 'And one habit worth carrying out of the chapter: every LM answer deserves its HONESTY CHECK. Verify the pair you quote solves the condition; verify the shift you claim divides by k; verify the regime you name follows from the coefficient you moved. The exercises that follow are built so that every answer can be checked by one more line of arithmetic — the same discipline the chapter\u2019s engines ran before a word of prose was written, and the same discipline the exam hall rewards.',
    },
    { kind: 'heading', text: 'Why real balances, not rupees' },
    {
      kind: 'para',
      text: 'One honesty deserves its own paragraph because every shifted schedule in every exam paper hides inside it: the money market clears in REAL balances, never in nominal rupees. If the stock doubles AND prices double, the vertical line does not move an inch — $\\frac{2M}{2P} = \\frac{M}{P}$ — and neither does the schedule. This is why the supply side of Figure 1 is drawn against $\\frac{M}{P}$ and not against $M$: the drawing refuses to let a nominal change masquerade as a real one. The lesson generalizes 1.2\u2019s deflator craft: the same rupee stock is a DIFFERENT monetary stance at different price levels, and only the split between M and P decides where the schedule sits.',
    },
    {
      kind: 'para',
      text: 'The same honesty explains why the schedule is an instrument of comparative statics rather than a description of any single day. Hold the parameters and the schedule is fixed; move M, move P, move the holders\u2019 habits through k or their rate-sensitivity through h, and the schedule — or its slope — moves in exactly computable ways. That is what makes the LM groundwork powerful for exams and for policy commentary alike: every "the central bank eased" or "prices ran hotter" sentence in the financial press is a claim about which way this schedule slid, and by how much, and this lesson has already priced both.',
    },
    {
      kind: 'para',
      text: 'The comparative-statics habit also disciplines HOW to answer. An exam question never asks "what happens?" in the abstract; it names the lever and asks for the schedule\u2019s verdict. The drill is always the same three moves: name what changed in $\\frac{M}{P}$ (or in $k$, or in $h$); recompute the intercept or the slope; read the new crossing at the rate or income the question names. Every worked line in this lesson\u2019s exercises follows that skeleton — and so should every exam answer, from CUET\u2019s one-liners to the IES\u2019s essay chains.',
    },
    {
      kind: 'para',
      text: 'A last orienting remark before the drills: everything in this lesson is REVERSIBLE. The same arithmetic that derives the schedule from parameters can invert it — read an income off a rate, read a stock off a pair, back out an h from an observed slope. That reversibility is what makes the groundwork a workhorse rather than a museum piece: central-bank economists run it daily in both directions, from observed rates to inferred liquidity conditions. The exercises below mix the two directions deliberately, because exams do too.',
    },
    {
      kind: 'example',
      title: 'Reading a fresh economy: k = 0.5, h = 25, M/P = 500',
      steps: [
        'Set up the new world: the same supply, a heavier income-side demand.',
        'Equilibrium: $0.5Y - 25r = 500$.',
        'Solve for the rate: $r = 0.02Y - 20$ — the slope doubles to $0.5/25 = 0.02$.',
        'At $r = 2$: $0.02Y = 22$, so $Y = 1{,}100$.',
        'Compare with the pinned world\u2019s 2,200 at the same rate: the k-heavy economy carries half the income on the same money.',
        'Hence a larger k makes the schedule steeper AND the same stock support less income — the economy needs more cash per transaction.',
      ],
      answer: 'k = 0.5 gives r = 0.02Y − 20 with Y = 1,100 at r = 2 — twice the slope, half the income reach.',
    },
    {
      kind: 'example',
      title: 'Inverting the schedule: reading the stock off an observed pair',
      steps: [
        'Reverse the direction: an economy is observed clearing at (2,300, 3) with k = 0.25 and h = 25.',
        'Take the equilibrium condition: $0.25 \\times 2{,}300 - 25 \\times 3 = \\frac{M}{P}$.',
        'Compute: $575 - 75 = 500$ — the stock is 500 real units.',
        'The observation sits exactly on the pinned schedule: nothing new to learn about the stock, everything to trust about the theory.',
        'Had the pair been (2,300, 2), the stock would read $575 - 50 = 525$ — a different schedule, an eased stance.',
        'Hence the same algebra reads BOTH ways: parameters to schedule, schedule to parameters.',
      ],
      answer: 'The pair (2,300, 3) reads a stock of exactly 500 real units — the pinned schedule itself.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Where the letters came from',
      text: 'The schedule\u2019s name was fixed in 1937, when John Hicks recast Keynes\u2019s General Theory year-old apparatus into a two-curve diagram — "Mr. Keynes and the Classics" — with the liquidity-preference schedule (L) set against the money stock (M). The LM label has ridden the diagram ever since, through every intermediate macro course in the world. The teaching canon here — the linear $kY - hr$ demand, the vertical supply, the two regimes — is the modern classroom\u2019s taming of that original construction.',
    },
    {
      kind: 'example',
      title: 'A fresh parameter world: M/P = 600',
      steps: [
        'Re-run the derivation with the same k = 0.25 and h = 25 but real balances 600.',
        'The intercept: $-600/25 = -24$, so the schedule is $r = 0.01Y - 24$.',
        'At $r = 2$: $0.01Y = 26$, so $Y = 2{,}600$ — the schedule sits 400 units right of the pinned world.',
        'Check: $0.25 \\times 2{,}600 - 25 \\times 2 = 650 - 50 = 600$ — clears exactly.',
        'Hence a 100-unit rise in real balances shifts the schedule 400 units of income, the division by k doing its work.',
      ],
      answer: 'M/P = 600 gives r = 0.01Y − 24 with Y = 2,600 at r = 2.',
    },
    {
      kind: 'exercises',
      title: 'The LM Groundwork — graded exercises',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'In one sentence, what is the LM schedule a locus of?',
              answer: 'The locus of (Y, r) pairs at which money demand equals money supply.',
              solution: [
                'State the equilibrium condition first: money demand equals money supply.',
                'Money demand is the trio\u2019s algebra, $kY - hr$; supply is real balances $\\frac{M}{P}$.',
                'Collecting every pair that solves it traces one schedule in (Y, r) space.',
                'Hence the LM schedule is the money market\u2019s solved locus — every point a market in balance.',
              ],
            },
            {
              q: 'Why is the money supply side drawn as a vertical line?',
              answer: 'Because the stock is fixed at a point in time and prices are sticky, so no rate of interest changes real balances.',
              solution: [
                'Ask what could move real balances $\\frac{M}{P}$ within the period.',
                'Nominal M is the central bank\u2019s decision, already made; P is sticky in the short run.',
                'No interest rate enters either quantity, so no rate moves the supply line.',
                'Hence vertical supply: the rate adjusts on the demand side alone.',
              ],
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Verify that the pair (2,600, 6) lies on the pinned schedule (M/P = 500, k = 0.25, h = 25).',
              answer: 'Yes — 650 − 150 = 500, exactly real balances.',
              solution: [
                'Compute the income-driven demand: $0.25 \\times 2{,}600 = 650$.',
                'Compute the rate-driven release: $25 \\times 6 = 150$.',
                'Net demand: $650 - 150 = 500$.',
                'Compare with supply: real balances are exactly 500.',
                'Hence the pair clears the market and belongs on the schedule.',
              ],
              figures: [{
                caption: 'The (2,600, 6) pair on the pinned schedule: the last of the four pinned dots.',
                svg: (() => {
                  const p: string[] = []
                  p.push(macro2CRect(10, 10, 320, 220, macro2C.paper, macro2C.structure, 1.4, 8))
                  p.push(macro2CLine(50, 40, 50, 180, macro2C.ink, 1.4))
                  p.push(macro2CLine(50, 180, 300, 180, macro2C.ink, 1.4))
                  p.push(macro2CLine(105, 180, 285, 78, macro2C.accent, 2.2))
                  p.push(macro2CDot(255, 100, macro2C.accent, 5))
                  p.push(macro2CTxt(200, 88, '(2,600, 6)', 10.5, macro2C.accent, 'start', '700'))
                  p.push(macro2CTxt(52, 34, 'r', 10.5, macro2C.ink, 'middle', '700'))
                  p.push(macro2CTxt(292, 196, 'Y', 10.5, macro2C.ink, 'end', '700'))
                  p.push(macro2CTxt(120, 210, 'slope 0.01', 10, macro2C.tealInk, 'middle'))
                  return macro2CSvg(340, 240, 'The pinned LM line with the pair (2600, 6) marked on it.', p.join(''))
                })(),
              }],
            },
            {
              q: 'Using the pinned schedule r = 0.01·Y − 20, read the clearing rate at Y = 2,600.',
              answer: 'r = 6.',
              solution: [
                'Substitute: $r = 0.01 \\times 2{,}600 - 20$.',
                'Compute the product: $0.01 \\times 2{,}600 = 26$.',
                'Subtract the intercept: $26 - 20 = 6$.',
                'Hence the clearing rate at income 2,600 is r = 6 — the top pinned pair.',
              ],
            },
            {
              q: 'Explain, with the two coefficients named, why the LM schedule slopes upward.',
              answer: 'Higher income raises k·Y money demand, so a higher r is needed to release balances until demand equals the fixed supply.',
              solution: [
                'Name the income side: the coefficient $k$ carries the transactions and precautionary motives.',
                'Name the rate side: the coefficient $h$ carries the speculative motive, releasing balances as r rises.',
                'At fixed real balances, more income means more demand that only a higher r can absorb.',
                'The release is proportional: each extra point of r frees exactly h = 25 units of balances.',
                'Hence the upward tilt: r must rise with Y to keep $kY - hr$ pinned at supply — slope k/h.',
              ],
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Nominal money rises from 500 to 550 with P = 1. By how much does the schedule shift, and where does it cross r = 2?',
              answer: 'Right by 200; it crosses r = 2 at Y = 2,400.',
              solution: [
                'Real balances rise: $\\frac{M}{P} = 550$.',
                'Shift size: $\\frac{\\Delta(M/P)}{k} = \\frac{50}{0.25} = 200$.',
                'New intercept: $-550/25 = -22$, so the schedule is $r = 0.01Y - 22$.',
                'At $r = 2$: $0.01Y = 24$, so $Y = 2{,}400$ — from 2,200, the +200 verified.',
                'Hence the schedule slides right 200 units and crosses r = 2 at 2,400.',
              ],
              figures: [{
                caption: 'The +200 rightward shift: two parallel LM lines and the arrow at r = 2.',
                svg: (() => {
                  const p: string[] = []
                  p.push(macro2CRect(10, 10, 320, 220, macro2C.paper, macro2C.structure, 1.4, 8))
                  p.push(macro2CLine(50, 40, 50, 180, macro2C.ink, 1.4))
                  p.push(macro2CLine(50, 180, 300, 180, macro2C.ink, 1.4))
                  p.push(macro2CLine(80, 180, 230, 94, macro2C.mid, 2.2))
                  p.push(macro2CLine(140, 180, 290, 94, macro2C.accent, 2.2, '6 4'))
                  p.push(macro2CArrow(150, 130, 210, 130, macro2C.conn, 2))
                  p.push(macro2CTxt(180, 122, '+200', 10.5, macro2C.conn, 'middle', '700'))
                  p.push(macro2CTxt(58, 34, 'LM', 10.5, macro2C.mid, 'start', '700'))
                  p.push(macro2CTxt(240, 86, 'LM\u2032', 10.5, macro2C.accent, 'start', '700'))
                  return macro2CSvg(340, 240, 'Two parallel LM lines with the rightward shift arrow labelled plus 200.', p.join(''))
                })(),
              }],
            },
            {
              q: 'Classify the probe (2,200, 4) at the pinned world and state the adjustment.',
              answer: 'Excess money supply (L = 450 < 500); the rate falls.',
              solution: [
                'Compute demand: $0.25 \\times 2{,}200 - 25 \\times 4 = 550 - 100 = 450$.',
                'Compare with supply: $450 < 500$ — an excess supply of 50.',
                'Recall the pinned schedule at Y = 2,200 sits at r = 2; the probe is ABOVE the line.',
                'Hence excess money supply: holders release balances, and r falls back toward 2.',
              ],
              figures: [{
                caption: 'The probe map: the (2,200, 4) probe above the schedule with its downward arrow.',
                svg: (() => {
                  const p: string[] = []
                  p.push(macro2CRect(10, 10, 320, 220, macro2C.paper, macro2C.structure, 1.4, 8))
                  p.push(macro2CLine(50, 40, 50, 180, macro2C.ink, 1.4))
                  p.push(macro2CLine(50, 180, 300, 180, macro2C.ink, 1.4))
                  p.push(macro2CLine(90, 180, 240, 94, macro2C.accent, 2.2))
                  p.push(macro2CDot(140, 118, macro2C.conn, 5))
                  p.push(macro2CArrow(140, 112, 140, 150, macro2C.conn, 1.8))
                  p.push(macro2CTxt(152, 112, 'probe above: r falls', 10.5, macro2C.conn, 'start', '700'))
                  p.push(macro2CTxt(245, 88, 'LM', 10.5, macro2C.accent, 'start', '700'))
                  return macro2CSvg(340, 240, 'A probe dot above the LM line with a downward adjustment arrow.', p.join(''))
                })(),
              }],
            },
            {
              q: 'With k = 0.25 unchanged, h rises to 50. Compute the new slope and say what regime the schedule leans toward.',
              answer: 'Slope 0.005 — flatter, leaning toward the Keynesian trap segment.',
              solution: [
                'Slope formula: $k/h$.',
                'Substitute: $0.25/50 = 0.005$.',
                'Compare with the pinned 0.01: the tilt halves.',
                'Hence flatter — larger h is the saturated speculative motive, the trap segment\u2019s direction.',
              ],
              figures: [{
                caption: 'Flatter by doubling h: the pinned line against the h = 50 line.',
                svg: (() => {
                  const p: string[] = []
                  p.push(macro2CRect(10, 10, 320, 220, macro2C.paper, macro2C.structure, 1.4, 8))
                  p.push(macro2CLine(50, 40, 50, 180, macro2C.ink, 1.4))
                  p.push(macro2CLine(50, 180, 300, 180, macro2C.ink, 1.4))
                  p.push(macro2CLine(90, 180, 200, 116, macro2C.accent, 2.2))
                  p.push(macro2CLine(90, 180, 260, 148, macro2C.mid, 2.2, '6 4'))
                  p.push(macro2CTxt(206, 110, 'h = 25', 10.5, macro2C.accent, 'start', '700'))
                  p.push(macro2CTxt(265, 142, 'h = 50', 10.5, macro2C.mid, 'start', '700'))
                  p.push(macro2CTxt(52, 34, 'r', 10.5, macro2C.ink, 'middle', '700'))
                  return macro2CSvg(340, 240, 'Two LM lines: the pinned slope against the flatter h equals 50 line.', p.join(''))
                })(),
              }],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Prices rise from P = 1 to P = 1.25 with M = 500. Give the new schedule and its crossing at r = 4.',
              answer: 'r = 0.01·Y − 16; it crosses r = 4 at Y = 2,000 (a 400-unit leftward shift).',
              solution: [
                'Real balances: $\\frac{500}{1.25} = 400$.',
                'New intercept: $-400/25 = -16$, so $r = 0.01Y - 16$.',
                'Shift size: $\\frac{100}{0.25} = 400$ leftward.',
                'At $r = 4$: $0.01Y = 20$, so $Y = 2{,}000$ — from 2,400, the −400 verified.',
                'Hence the price rise behaves exactly like a tighter money stock.',
              ],
              figures: [{
                caption: 'The −400 leftward shift: the price rise moves the schedule onto the P = 1.25 line.',
                svg: (() => {
                  const p: string[] = []
                  p.push(macro2CRect(10, 10, 320, 220, macro2C.paper, macro2C.structure, 1.4, 8))
                  p.push(macro2CLine(50, 40, 50, 180, macro2C.ink, 1.4))
                  p.push(macro2CLine(50, 180, 300, 180, macro2C.ink, 1.4))
                  p.push(macro2CLine(150, 180, 300, 94, macro2C.mid, 2.2))
                  p.push(macro2CLine(60, 180, 210, 94, macro2C.accent, 2.2, '6 4'))
                  p.push(macro2CArrow(240, 130, 130, 130, macro2C.warn, 2))
                  p.push(macro2CTxt(185, 122, '−400', 10.5, macro2C.warn, 'middle', '700'))
                  p.push(macro2CTxt(155, 34, 'LM\u2033 (400)', 10.5, macro2C.accent, 'start', '700'))
                  return macro2CSvg(340, 240, 'Two parallel LM lines with the leftward shift arrow labelled minus 400.', p.join(''))
                })(),
              }],
            },
            {
              q: 'Real balances fall to 450. Give the schedule\u2019s intercept and its crossing at r = 2.',
              answer: 'Intercept −18; it crosses r = 2 at Y = 2,000 (a 200-unit leftward shift).',
              solution: [
                'Intercept: $-450/25 = -18$, so the schedule is $r = 0.01Y - 18$.',
                'Shift size: $\\frac{500 - 450}{0.25} = \\frac{50}{0.25} = 200$ leftward.',
                'At $r = 2$: $0.01Y = 20$, so $Y = 2{,}000$ — from 2,200, the −200 verified.',
                'Hence a 50-unit fall in real balances costs 200 units of income at any rate.',
              ],
            },
            {
              q: 'Describe the schedule\u2019s segment when h grows without bound, and name the lesson-2.2 phenomenon it matches.',
              answer: 'The schedule turns horizontal (slope k/h → 0): the liquidity-trap segment.',
              solution: [
                'Take the limit: as $h \\to \\infty$, the slope $k/h \\to 0$.',
                'A zero-slope schedule runs flat: income changes move no rate at all.',
                'This is exactly 2.2\u2019s liquidity trap — the speculative motive saturated at the floor rate.',
                'Hence horizontal segment: monetary expansion adds idle balances, not rate relief.',
              ],
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Derive the LM schedule for real balances 600 with the same k = 0.25 and h = 25, and give its crossing at r = 2.',
              answer: 'r = 0.01·Y − 24; it crosses r = 2 at Y = 2,600.',
              solution: [
                'Intercept: $-600/25 = -24$, so $r = 0.01Y - 24$.',
                'Shift from the pinned world: $\\frac{600 - 500}{0.25} = 400$ rightward.',
                'At $r = 2$: $0.01Y = 26$, so $Y = 2{,}600$.',
                'Verify the pair: $0.25 \\times 2{,}600 - 25 \\times 2 = 650 - 50 = 600$ — clears exactly.',
                'Hence the fresh world\u2019s schedule sits 400 units right of the pinned one.',
              ],
            },
            {
              q: 'Two economies share every parameter except k: A has k = 0.25, B has k = 0.5, both with h = 25. Compare their LM slopes and say which schedule is steeper.',
              answer: 'A: 0.01; B: 0.02 — B is twice as steep.',
              solution: [
                'Slope A: $\\frac{0.25}{25} = 0.01$.',
                'Slope B: $\\frac{0.5}{25} = 0.02$.',
                'The k-heavy economy holds more balances per unit of income, so each extra unit of income needs twice the rate relief.',
                'Hence B\u2019s schedule is twice as steep: steeper LM, larger k.',
              ],
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'In the classical regime (h → 0), what does the vertical LM schedule imply for the relation between income and the interest rate, and why did the classical economists embrace it?',
              answer: 'The schedule turns vertical: the rate is determined entirely by money demand against a fixed stock, with income entering only through k·Y — the classics read the vertical line as money neutrality in the rate\u2019s long-run determination.',
              solution: [
                'Take the limit: $h \\to 0$ makes the slope $k/h \\to \\infty$ — vertical.',
                'On a vertical schedule, income changes cannot move the rate; only supply-and-demand shifts in money can.',
                'The classics read this as the neutrality doctrine: money fixes prices, the rate prices waiting, and the two do not mix.',
                'Hence the vertical LM is the classical regime\u2019s whole monetary story in one line.',
              ],
            },
            {
              q: 'Synthesis: chapter 4 will read fiscal policy off the IS-LM junction. Using the pinned schedule, state what happens to r and Y along LM if a fiscal expansion raises income from 2,200 to 2,400, and name the constraint this places on the policy\u2019s power.',
              answer: 'Along LM the clearing rate rises from 2 to 4; the money market\u2019s fixed balances cap the expansion — the constraint chapter 4 names crowding-out.',
              solution: [
                'Along the schedule, income and rate must move together: from (2,200, 2) the next pinned pair is (2,400, 4).',
                'The rate rises 2 points because the extra income demands $0.25 \\times 200 = 50$ more balances.',
                'Those balances are only freed by a higher rate — the fixed stock does not grow.',
                'Hence the fiscal expansion pays a rate toll; chapter 4 prices that toll as crowding-out.',
              ],
              figures: [{
                caption: 'The fiscal walk along the pinned schedule: the (2,200, 2) dot handing over to (2,400, 4).',
                svg: (() => {
                  const p: string[] = []
                  p.push(macro2CRect(10, 10, 320, 220, macro2C.paper, macro2C.structure, 1.4, 8))
                  p.push(macro2CLine(50, 40, 50, 180, macro2C.ink, 1.4))
                  p.push(macro2CLine(50, 180, 300, 180, macro2C.ink, 1.4))
                  p.push(macro2CLine(90, 180, 240, 94, macro2C.accent, 2.2))
                  p.push(macro2CDot(135, 137.1, macro2C.accent, 5))
                  p.push(macro2CDot(195, 105.7, macro2C.conn, 5))
                  p.push(macro2CArrow(140, 132, 190, 108, macro2C.mid, 1.8))
                  p.push(macro2CTxt(90, 130, '(2,200, 2)', 10.5, macro2C.accent, 'end', '700'))
                  p.push(macro2CTxt(202, 98, '(2,400, 4)', 10.5, macro2C.conn, 'start', '700'))
                  p.push(macro2CTxt(150, 210, 'the fiscal walk pays a rate toll', 10, macro2C.tealInk, 'middle'))
                  return macro2CSvg(340, 240, 'Two pinned LM dots joined by an arrow: the fiscal walk from (2200, 2) to (2400, 4).', p.join(''))
                })(),
              }],
            },
          ],
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'The LM Groundwork — five questions',
      items: [
        {
          q: 'At the pinned world (M/P = 500, k = 0.25, h = 25), the LM schedule\u2019s equation is',
          options: [
            'r = 0.02·Y − 10',
            'r = 0.01·Y − 10',
            'r = 0.25·Y − 20',
            'r = 0.01·Y − 20',
            'r = 0.01·Y − 24',
          ],
          answer: 3,
          explain: 'Divide 25r = 0.25·Y − 500 through by 25: slope 0.25/25 = 0.01 and intercept −500/25 = −20. Option (0) double the slope; (1) a wrong intercept; (2) forgot to divide by h; (4) is the M/P = 600 world\u2019s intercept.',
        },
        {
          q: 'The LM schedule\u2019s slope in general equals',
          options: [
            'k/h — steeper as h shrinks, flatter as h grows',
            'h/k',
            'k·h',
            '1/k',
            'M/P over k',
          ],
          answer: 0,
          explain: 'Solving kY − hr = M/P for r puts k/h on Y. Option (1) inverts the ratio; (2) multiplies what should divide; (3) is the simple multiplier\u2019s seed, not this slope; (4) confuses a shift size with a slope.',
        },
        {
          q: 'Real balances rise from 500 to 550 with prices sticky. The schedule shifts',
          options: [
            'right by 200 — the shift is Δ(M/P)/k = 50/0.25',
            'right by 50 — the shift equals the balance rise',
            'left by 200 — more money tightens the market',
            'not at all — real balances do not move the schedule',
            'right by 2 — the intercept change',
          ],
          answer: 0,
          explain: 'Each unit of income absorbs k = 0.25 balances, so the income shift is 50/0.25 = 200. Option (1) forgets the division — the classic trap; (2) reads the direction backwards; (4) confuses the intercept\u2019s −2 with the income shift.',
        },
        {
          q: 'At the probe (2,400, 2), off the pinned schedule, the money market shows',
          options: [
            'excess money demand (L = 550 > 500): the rate rises toward the schedule',
            'excess money supply (L = 550 < 500): the rate falls',
            'equilibrium — every pair clears somewhere',
            'excess money demand: the rate falls toward the schedule',
            'excess goods demand, not a money-market object',
          ],
          answer: 0,
          explain: 'Demand at the probe: 600 − 50 = 550 against supply 500 — excess demand of 50, cured by a RISING rate. Option (1) miscomputes the direction; (2) the probe is off the schedule, not on it; (3) reverses the cure; (4) is the goods market\u2019s object, not this one.',
        },
        {
          q: 'As h grows without bound, the LM schedule',
          options: [
            'turns vertical — the classical regime',
            'turns horizontal — the liquidity-trap segment of lesson 2.2',
            'keeps slope 0.01 — h does not enter the slope',
            'shifts right by the rise in h',
            'becomes upward-sloping more steeply',
          ],
          answer: 1,
          explain: 'Slope k/h → 0 as h → ∞: flat, matching the saturated speculative motive at the trap floor. Option (0) is the h → 0 limit, the opposite regime; (2) h is the slope\u2019s denominator; (3) confuses a slope regime with a shift; (4) moves the wrong way.',
        },
      ],
    },
  ],
}

export const lessonMacro204: Lesson = {
  id: 'macro-mon-rate-ladder',
  number: '2.4',
  title: 'The Rate Ladder Previewed',
  concepts: [
    'monetary policy committee',
    'inflation targeting 4 ± 2',
    'repo rate',
    'CRR and SLR',
    'open-market operations',
    'LAF corridor',
    'policy transmission',
  ],
  objectives: [
    'state the flexible inflation-targeting mandate — the 4% CPI target, the ±2% band (2–6%), and the three-consecutive-quarter failure clause of the RBI Act section 45ZA frame',
    'reconstruct the MPC census: six members, the majority rule, the Governor’s casting vote, and the at-least-one-meeting-every-two-months cycle',
    'operate the LAF corridor — compute the SDF floor and the MSF ceiling from the repo rate at a 25 bp half-width and explain the 50 bp corridor',
    'carry out the CRR/SLR arithmetic on an illustrative NDTL of 10,000 and derive the lendable base of 7,800',
    'walk the five-rung transmission ladder and explain why monetary policy works with lags',
  ],
  prerequisites: ['macro-mon-lm-groundwork'],
  sources: ['rbi-mpc-framework', 'rbi-act-45za', 'ugc-net-econ-syllabus'],
  blocks: [
    { kind: 'heading', text: 'From the money market to the mandate' },
    { kind: 'para', text: 'Lesson 2.3 built the money market\u2019s two sides into one picture: demand for real balances falling in the interest rate, supply fixed at a point in time, and the LM curve tracing out every rest between them. But one actor stayed off-stage. On the supply side the model simply wrote a number, M/P, as if it chose itself. In the world the number is chosen \u2014 by the central bank \u2014 and how it is chosen is the subject of this lesson. We climb the rate ladder: the mandate the central bank serves, the committee that decides, the rack of instruments it moves, and the transmission rungs by which a decision about one overnight rate walks all the way into aggregate demand.' },
    { kind: 'para', text: 'The chapter has already taught the demand side of money twice over \u2014 the trio of motives in 2.2, the LM groundwork in 2.3 \u2014 so the machinery on the demand side is familiar. What remains is the control room. This lesson is deliberately a preview: the deep side of the subject \u2014 the money multiplier worked in detail, the banking book, the term structure of interest rates \u2014 belongs to the monetary-economics book, and the closing section marks that doorway without walking through it. Everything between here and there is exam ground: CUET asks for the target and the band, UGC-NET asks for the committee\u2019s census, and RBI Grade B asks for the corridor and the transmission chain end to end.' },
    { kind: 'callout', tone: 'insight', title: 'Why a rate ladder?', text: 'A central bank does not set the price level, or output, or credit, directly. It sets one very short interest rate and lets the economy carry the change up a ladder of markets. The ladder\u2019s five rungs \u2014 the policy rate, the overnight market, deposit and lending rates, credit demand, aggregate demand \u2014 make up this lesson\u2019s closing diagram and the exam\u2019s favourite chain-of-causation question. Every instrument below earns its place by where it sits on that ladder.' },
    { kind: 'heading', text: 'The mandate, written into law' },
    { kind: 'para', text: 'The starting point is not an instrument but a legal obligation. India\u2019s monetary policy framework is flexible inflation targeting: the target for the Consumer Price Index is 4%, with a tolerance band of \u00b12% \u2014 that is, anything between 2% and 6% counts as on target. The frame is written into the RBI Act by the section 45ZA provisions: the Government notifies the inflation target, in consultation with the Reserve Bank, once every five years, and the Act obliges the bank to aim at it. The number 4 is not a wish \u2014 it is the law\u2019s centre of the dial, and the band 2\u20136% is the law\u2019s tolerance around that centre.' },
    { kind: 'para', text: 'Read the band symmetrically. A print anywhere inside 2\u20136% is the duty discharged \u2014 inflation at 2.8% is as on-target as inflation at 5.4%. A print outside either edge invites scrutiny, and the law attaches a specific consequence to persistence: if average inflation runs outside the band for three consecutive quarters, the bank must send a written report to the Government. The report states the reasons for the failure, the remedial measures the bank proposes, and the time it expects to need to return inflation to the band. Persistence, not a single bad print, is what the clause penalises \u2014 and the word written matters: the accountability is a document to the Government, not a fine and not a resignation.' },
    { kind: 'figure', caption: 'Figure 1 · The mandate dial: the 4% CPI target sits mid-dial inside the \u00b12% band (2\u20136%); an illustrative 6.4% print lands outside the upper edge, and the footnote chip carries the three-quarter failure clause.', svg: macro2DFig1({ aria: 'The mandate dial: a number line from 1 to 7 percent with the tolerance band from 2 to 6 percent shaded, the 4 percent CPI target marked mid-dial, an illustrative 6.4 percent print outside the band, and the failure clause chip below' }) },
    { kind: 'callout', tone: 'definition', title: 'Flexible inflation targeting', text: 'The framework under which the central bank aims the CPI at the notified target of 4% with a symmetric tolerance band of \u00b12% (2\u20136%), may weigh growth alongside inflation within that band, and owes the Government a written report \u2014 reasons, remedies, horizon \u2014 if average inflation stays outside the band for three consecutive quarters.' },
    { kind: 'para', text: 'Two details round out the frame. First, the measure is headline CPI \u2014 the combined index the Government notifies \u2014 not some core variant that strips food and fuel, which is exactly why the band must be flexible: the headline number moves with the harvest and with oil. Second, the frame is renewed on a five-year clock: once every five years the Government, in consultation with the Reserve Bank, notifies the target and the band afresh. So the numbers you memorise \u2014 4%, \u00b12%, 2\u20136% \u2014 are law for the current notification period, and an exam answer that quotes them without naming the frame is only half an answer.' },
    { kind: 'para', text: 'Why flexible rather than strict? Because an inflation number responds to shocks no committee controls. A bad monsoon moves food prices; a global oil move feeds fuel; neither waits politely for monetary policy. A strict point target would force the bank to slam instruments around for every supply gust, at a violent cost to output and employment. The \u00b12% band buys room to look through temporary gusts, while the three-quarter clause keeps the accountability that flexibility might otherwise blur: tolerate a surprise, yes; tolerate a permanent drift, no. That pairing \u2014 room inside the band, a report outside it \u2014 is the whole design, and it is worth one line of your own words in any answer: the target is flexible in its width and strict in its accountability.' },
    { kind: 'callout', tone: 'exam', title: 'The failure clause is the examiner\u2019s trap', text: 'Candidates who know \u201c4% \u00b1 2%\u201d still lose the mark by making the breach rule too twitchy. One quarter outside the band is not failure; three consecutive quarters outside the band is what forces the written report to the Government. And remember both edges: 1.9% fails the band exactly as 6.1% does. The band is symmetric \u2014 too little inflation is as off-target as too much.' },
    { kind: 'heading', text: 'The MPC census: six seats, one casting vote' },
    { kind: 'para', text: 'A target does not decide anything by itself; a committee decides. India\u2019s Monetary Policy Committee \u2014 the MPC \u2014 has exactly six members, and the census of the six seats is examinable down to each chair. Three seats belong to the Reserve Bank: the Governor, who chairs the committee; a Deputy Governor, the one in charge of monetary policy; and one officer of the Reserve Bank. Three seats belong outside the bank: the external members, appointed by the Government, drawn for their standing in economics, banking or finance. Three inside, three outside \u2014 a deliberately balanced six, so that the committee carries both the bank\u2019s institutional memory and the outside expert\u2019s independent judgement.' },
    { kind: 'para', text: 'The decision rule is majority rule. Each member carries one vote, the committee decides by majority of the members present and voting, and the quorum is four \u2014 with the Governor or, in the Governor\u2019s absence, the Deputy Governor chairing. One exception is pinned to the chair: if the votes split evenly, the Governor holds the casting vote. That is not a second vote for everyday business; it is a tie-breaker, and only a tie-breaker. On any ordinary day the Governor\u2019s preference carries exactly the same weight as everybody else\u2019s \u2014 which is precisely why published dissents happen, and why examiners like to test whether you know the casting vote is conditional.' },
    { kind: 'para', text: 'The calendar is fixed by law as well: the committee must meet at least once every two months. Six meetings a year is therefore the floor, not the ceiling \u2014 the committee can meet more often if conditions demand. Each meeting ends with a resolution: the policy rate decision, carried or lost, with the votes of each member recorded. The minutes follow within a fortnight, and they publish each member\u2019s reasoning, including every dissent. Monetary policy in this frame is not a rumour or a leak; it is a documented, dated, signed collective decision \u2014 and the paper trail is itself an examinable fact.' },
    { kind: 'figure', caption: 'Figure 2 · The MPC table-map: three Reserve Bank seats on the left (Governor as chair with the casting-vote chip, Deputy Governor for monetary policy, one RBI officer) and three Government-appointed external members on the right; the footer bar carries the decision rule.', svg: macro2DFig2({ aria: 'The MPC table-map: six seat cards around a central resolution table, the Governor card carrying the casting-vote chip, and a footer bar stating majority rule and published minutes' }) },
    { kind: 'table', caption: 'Table 1 · The MPC census \u2014 six seats, their occupants, and the rule each seat votes under', head: ['Seat', 'Who sits there', 'Appointed by', 'Vote'], rows: [
      ['1', 'the Governor \u2014 chair of the committee', 'the Reserve Bank', 'one vote, plus the casting vote on a tie'],
      ['2', 'a Deputy Governor \u2014 in charge of monetary policy', 'the Reserve Bank', 'one vote'],
      ['3', 'one officer of the Reserve Bank', 'nominated by the bank', 'one vote'],
      ['4\u20136', 'three external members', 'the Government', 'one vote each'],
    ] },
    { kind: 'callout', tone: 'warn', title: 'Two MPC misconceptions that cost marks', text: 'First, \u201cthe Governor decides\u201d is false in this framework: the committee decides by majority, and the Governor\u2019s extra voice exists only when the house splits three-three. Second, the external members are not Reserve Bank staff \u2014 they are appointed by the Government, they hold office for a fixed term, and their independence is exactly that term-bound independence: they answer to no boss at the bank, but they do not sit forever either.' },
    { kind: 'para', text: 'Why give three seats to outsiders at all? Because a committee of insiders can drift into a house view. Term-bound external members bring in academic, market and banking judgement that does not report to the bank, and their published dissents force every argument into the open. The design converts disagreement from a weakness into a public record: when the minutes show a three-two split, markets and commentators can read the reasoning of each side. For the exam, compress all of this into one sentence: six members \u2014 three from the Reserve Bank, three external \u2014 majority decision, casting vote to the Governor on a tie, at least one meeting every two months, resolution and minutes published.' },
    { kind: 'heading', text: 'The instrument rack: seven dials on the wall' },
    { kind: 'para', text: 'The committee votes on one number, but the bank works a rack of instruments, and the rack holds seven dials: the repo rate, the SDF, the MSF, the bank rate, the CRR, the SLR, and open-market operations. The hub of the rack is the repo rate \u2014 the rate at which the Reserve Bank lends overnight to banks under the Liquidity Adjustment Facility (LAF) against government-securities collateral. The mechanics are a repurchase: the bank sells securities to the Reserve Bank with an agreement to buy them back the next day, borrowing overnight in between. Every committee decision is, in the first instance, a decision to move this one rail \u2014 which is why the repo rate is called the policy rate, and why the overnight interbank (call) market\u2019s rate orbits wherever the committee pins it.' },
    { kind: 'terms', items: [
      { term: 'repo rate', def: 'the rate at which the Reserve Bank lends overnight to banks under the LAF against government-securities collateral \u2014 the policy rate the MPC moves.' },
      { term: 'SDF (Standing Deposit Facility)', def: 'the standing window on which a bank with surplus cash parks that cash overnight with the Reserve Bank, uncollateralised, and earns the floor rate of the corridor.' },
      { term: 'MSF (Marginal Standing Facility)', def: 'the standing window from which a bank borrows overnight from the Reserve Bank at the ceiling rate above repo \u2014 the emergency lane that lets a bank dip into its SLR stock of securities.' },
      { term: 'bank rate', def: 'the Reserve Bank\u2019s long-standby rate with a penal flavour, quoted without the overnight collateral window; in present practice it is kept in line with the MSF.' },
    ] },
    { kind: 'para', text: 'Learn the unit before the geometry: a basis point (bp) is one hundredth of a percentage point, so 25 bp = 0.25% and 50 bp = 0.50%. The exam writes corridors in bp and prints rates in per cent, and the conversion between the two is where careless candidates leak marks \u2014 a \u201c25 basis point\u201d move is never 25 per cent. Read every corridor number twice: SDF = repo \u2212 25 bp means the floor sits a quarter of a percentage point below the policy rail, and the same quarter-point spans are what make the whole corridor exactly 50 bp wide.' },
    { kind: 'para', text: 'Around the repo rail the bank builds a corridor, and the corridor\u2019s geometry is pinned at twenty-five basis points on each side. The floor is the SDF: a bank with spare cash can always park it overnight with the Reserve Bank and earn SDF, uncollateralised \u2014 so no bank lends overnight in the market for less than it can risklessly earn at the SDF. The floor therefore sits 25 bp below repo: SDF = repo \u2212 25 bp. The ceiling is the MSF: a bank caught short, having exhausted its market borrowing and its spare collateral, can still borrow overnight from the Reserve Bank at MSF, dipping into its SLR stock of securities if needed \u2014 so no bank borrows at more than MSF. The ceiling sits 25 bp above repo: MSF = repo + 25 bp. Between the two rails the overnight call rate bounces freely, and the corridor\u2019s total width is 50 bp.' },
    { kind: 'derivation', title: 'The corridor arithmetic', statement: 'From the committee\u2019s policy repo rate, the standing corridor is built with one number \u2014 the half-width of 25 basis points \u2014 applied once downward and once upward.', steps: [
      { label: 'Fix the anchor', formula: 'r = 6.00\\%', explanation: 'the committee\u2019s repo decision is the mid-rail of the whole corridor; take the teaching world\u2019s 6.00%.' },
      { label: 'Drop to the floor', formula: '\\text{SDF} = r - 25\\ \\text{bp}', explanation: 'a bank with surplus cash parks it overnight at the SDF; the floor sits 25 bp below repo, so the market never pays less than this for idle cash.' },
      { label: 'Evaluate the floor', formula: '6.00\\% - 0.25\\% = 5.75\\%', explanation: '25 basis points is 0.25 percentage points, so the SDF rail prints 5.75%.' },
      { label: 'Rise to the ceiling', formula: '\\text{MSF} = r + 25\\ \\text{bp} = 6.00\\% + 0.25\\% = 6.25\\%', explanation: 'a bank short of cash borrows overnight at the MSF, which sits 25 bp above repo to keep the corridor symmetric.' },
      { label: 'Check the width', formula: '\\text{MSF} - \\text{SDF} = 6.25\\% - 5.75\\% = 0.50\\%', explanation: 'the corridor is 0.50 percentage points \u2014 50 bp wide, 25 bp on each side of the repo rail.' },
    ], result: 'at a repo of 6.00% the corridor runs SDF 5.75% \u2014 repo 6.00% \u2014 MSF 6.25%, exactly 50 bp wide.' },
    { kind: 'equation', latex: '\\text{SDF} = \\text{repo} - 25\\ \\text{bp} \\qquad \\text{MSF} = \\text{repo} + 25\\ \\text{bp} \\qquad \\text{width} = \\text{MSF} - \\text{SDF} = 50\\ \\text{bp}', note: 'The corridor system: the repo rate anchors both edges, and the width is fixed at 50 bp regardless of where the committee pins the repo rail.' },
    { kind: 'figure', caption: 'Figure 3 · The LAF corridor at a repo of 6.00%: the MSF ceiling rail at 6.25%, the repo mid-rail, the SDF floor rail at 5.75%, the overnight call rate bouncing between the rails, and the 50 bp width bracket on the right.', svg: macro2DFig3({ aria: 'The LAF corridor at a repo of 6.00 percent: MSF ceiling at 6.25 percent, repo mid-rail, SDF floor at 5.75 percent, the overnight call rate bouncing between the rails, and a width bracket marking 50 bp' }) },
    { kind: 'formula', name: 'The LAF corridor', latex: '\\text{SDF} = r - 25\\ \\text{bp}, \\qquad \\text{MSF} = r + 25\\ \\text{bp}', note: 'with r the policy repo rate; the corridor width is 50 bp, and the same arithmetic re-prints the rails wherever the committee moves r.' },
    { kind: 'para', text: 'The rack\u2019s two quantity dials work on the banks\u2019 deposit base rather than on any interest rate. The cash reserve ratio (CRR) obliges every bank to keep a stated fraction of its net demand and time liabilities as cash balances with the Reserve Bank itself \u2014 money sitting on the central bank\u2019s books, earning nothing. The statutory liquidity ratio (SLR) obliges the bank to hold a stated fraction of the same base in liquid assets in its own keeping: government securities, gold, or excess CRR balances. Both fractions shrink the pool a bank can actually lend from; neither is a rate the committee votes on. They are the wall behind the rate ladder \u2014 and their arithmetic is worth doing by hand once, which the next example does.' },
    { kind: 'example', title: 'One bank\u2019s reserve arithmetic (illustrative teaching numbers)', steps: [
      'Take the teaching world: NDTL = 10,000 \u2014 this lesson\u2019s own illustrative book, chosen for clean arithmetic, not an RBI release.',
      'Apply the CRR: 4% of 10,000 = 400 \u2014 cash held with the Reserve Bank, earning no interest at all.',
      'Apply the SLR: 18% of 10,000 = 1,800 \u2014 liquid assets in the bank\u2019s own custody: government securities, gold, or excess CRR balances.',
      'Subtract both hold-backs: 10,000 \u2212 400 \u2212 1,800 = 7,800 \u2014 the lendable base the bank can genuinely put to work.',
      'So the law holds back 2,200 of the 10,000 book in reserve, and the banking side of the story lives on the 7,800.',
    ], answer: 'CRR 400 + SLR 1,800 held back; the lendable base is 7,800.' },
    { kind: 'figure', caption: 'Figure 4 · The reserve arithmetic stack: an illustrative NDTL of 10,000 splits into CRR cash of 400 with the RBI, SLR liquid assets of 1,800 in the bank\u2019s own custody, and a lendable base of 7,800.', svg: macro2DFig4({ aria: 'The reserve arithmetic stack: four columns showing the illustrative NDTL of 10,000 splitting into CRR cash of 400, SLR liquid assets of 1,800 and a lendable base of 7,800, with role labels under each column' }) },
    { kind: 'derivation', title: 'The lendable-base decomposition', statement: 'Whatever the bank collects as deposits, the law fences off a cash slice and a securities slice before any lending begins; the remainder is the lendable base.', steps: [
      { label: 'Start from the book', formula: '\\text{NDTL} = 10{,}000', explanation: 'the teaching NDTL \u2014 demand plus time liabilities net of interbank adjustments \u2014 is the base both ratios bite into.' },
      { label: 'Peel the cash hold-back', formula: '\\text{CRR} = 10{,}000 \\times 0.04 = 400', explanation: 'a teaching CRR of 4% parks 400 as cash on the Reserve Bank\u2019s books, earning the bank nothing.' },
      { label: 'Peel the securities hold-back', formula: '\\text{SLR} = 10{,}000 \\times 0.18 = 1{,}800', explanation: 'a teaching SLR of 18% keeps 1,800 in the bank\u2019s own liquid assets \u2014 securities that do earn their yield but cannot be lent away.' },
      { label: 'Subtract both fences', formula: '\\text{Lendable} = 10{,}000 - 400 - 1{,}800 = 7{,}800', explanation: 'what survives both fences is the base from which new loans and fresh investments can credibly flow.' },
    ], result: 'lendable base = NDTL \u2212 CRR \u2212 SLR = 10,000 \u2212 400 \u2212 1,800 = 7,800 on the illustrative book.' },
    { kind: 'formula', name: 'The lendable base', latex: '\\text{Lendable} = \\text{NDTL} \\times (1 - c - s)', note: 'with c the CRR fraction and s the SLR fraction; on the teaching book, 10,000 \u00d7 (1 \u2212 0.04 \u2212 0.18) = 10,000 \u00d7 0.78 = 7,800.' },
    { kind: 'callout', tone: 'definition', title: 'CRR and SLR \u2014 same fraction, different custody', text: 'The cash reserve ratio is a fraction of NDTL held as cash on the Reserve Bank\u2019s own books \u2014 outside the bank, earning no interest. The statutory liquidity ratio is a fraction of NDTL held as liquid assets in the bank\u2019s own custody \u2014 inside the bank, earning whatever its securities yield. Custody and interest are the two hinges on which every CRR-versus-SLR exam question turns.' },
    { kind: 'callout', tone: 'warn', title: 'CRR is not a rate, and SLR is not cash at the RBI', text: 'Two classic slips. First, candidates read CRR 4% as \u201cthe bank pays 4% interest\u201d \u2014 no: it is 4% of the deposit book held as cash, and the cash earns nothing. Second, candidates answer that SLR deposits sit with the Reserve Bank \u2014 no: that is the CRR\u2019s address. SLR assets live in the bank\u2019s own vaults and portfolios. Keep the two custody addresses straight and the whole topic collapses to one clean table.' },
    { kind: 'para', text: 'The seventh dial works on liquidity with a longer horizon than overnight. Open-market operations (OMO) are the Reserve Bank\u2019s outright sales and purchases of government securities: a sale hands securities to banks and drains rupees durably; a purchase injects rupees durably. Where the LAF tender is tomorrow\u2019s news \u2014 cash borrowed and returned within a day \u2014 an OMO is furniture: the liquidity it creates or destroys stays in the system until the operation itself is reversed. Committees use OMOs to align the system\u2019s durable cash position so that the overnight market can actually clear near the repo rail day after day; the corridor steers the day, the OMOs set the water level.' },
    { kind: 'terms', items: [
      { term: 'CRR (cash reserve ratio)', def: 'the fraction of a bank\u2019s NDTL it must hold as cash balances with the Reserve Bank, earning no interest \u2014 a direct quantity lever on lendable funds.' },
      { term: 'SLR (statutory liquidity ratio)', def: 'the fraction of NDTL a bank must hold in liquid assets of its own \u2014 excess CRR, government securities, gold \u2014 as a buffer backing its deposits.' },
      { term: 'OMO (open-market operation)', def: 'an outright sale or purchase of government securities by the Reserve Bank that drains or injects durable liquidity, as distinct from the LAF\u2019s overnight adjustments.' },
      { term: 'NDTL (net demand and time liabilities)', def: 'the deposit base \u2014 demand plus time liabilities, netted for interbank items \u2014 to which both the CRR and the SLR fractions apply.' },
    ] },
    { kind: 'table', caption: 'Table 2 · The instrument rack \u2014 all seven named instruments, what each moves, and its working horizon', head: ['Instrument', 'What it moves', 'Horizon'], rows: [
      ['repo rate', 'the policy anchor \u2014 the price of overnight central-bank credit', 'overnight; the committee\u2019s decision rail'],
      ['SDF', 'the corridor floor \u2014 the risk-free return on idle cash', 'overnight'],
      ['MSF', 'the corridor ceiling \u2014 the emergency borrowing price', 'overnight'],
      ['bank rate', 'the long-standby, penal-flavoured reference rate', 'long standby'],
      ['CRR', 'the quantity of lendable funds \u2014 cash fenced off with the RBI', 'structural'],
      ['SLR', 'the bank\u2019s own liquid-asset buffer behind its deposits', 'structural'],
      ['OMO', 'durable liquidity \u2014 outright securities sales drain, purchases inject', 'days to months'],
    ] },
    { kind: 'callout', tone: 'exam', title: 'The seven-instrument census', text: 'The census question arrives as a \u201cwhich of the following is NOT an instrument\u201d list. Recite the seven until the recitation is boring: repo, SDF, MSF, bank rate, CRR, SLR, OMO. Then sort them by the ladder: three are rates (repo, SDF, MSF \u2014 with the bank rate as the long-standby fourth), two are quantity fences (CRR, SLR), and one is a balance-sheet operation (OMO). Sorting by ladder answers the \u201cwhich is which\u201d question even when the options are shuffled.' },
    { kind: 'heading', text: 'The transmission ladder: five rungs down' },
    { kind: 'para', text: 'Everything before this point arms the weapon; the ladder is how it fires. A change in the policy rate does not jump to the price level \u2014 it is passed down a chain of five rungs, each one a market of its own, each one handing the change to the next. The chain is the lesson\u2019s spine, and it is worth memorising as a sentence: policy rate → overnight market → deposit and lending rates → credit demand → aggregate demand. Five rungs, in that order, no skips.' },
    { kind: 'list', marker: 'roman', items: [
      'the policy rate \u2014 the committee\u2019s repo decision, the anchor at the top of the whole structure.',
      'the overnight market \u2014 the call rate, bounced daily between the corridor\u2019s SDF floor and MSF ceiling.',
      'deposit and lending rates \u2014 the banks\u2019 rate cards reset as their funding and lending margins shift.',
      'credit demand \u2014 borrowers feel costlier or cheaper EMIs and returns; expansion plans advance or wait.',
      'aggregate demand \u2014 consumption, investment and net demand together swell or ease, and with them the pressure on prices.',
    ] },
    { kind: 'para', text: 'Watch rung two work, because it is the ladder\u2019s shock absorber. The overnight call market is where banks with spare cash lend to banks caught short until tomorrow; its rate clears wherever the day\u2019s liquidity leaves it. Too much spare cash and the call rate sinks toward the SDF floor \u2014 why park the surplus anywhere else? Too little and it climbs toward the MSF ceiling \u2014 why pay more than the central bank itself charges? The corridor does not fix the call rate; it fences where the call rate can wander, and the committee moves the fence when it moves the repo. Rung two is therefore the first place the committee\u2019s decision becomes a fact the market can quote.' },
    { kind: 'figure', caption: 'Figure 5 · The five-rung transmission ladder: from the policy rate at the top down to aggregate demand at the bottom, with the lag honesty chip alongside \u2014 each rung takes time, so policy works with lags.', svg: macro2DFig5({ aria: 'The five-rung transmission ladder: policy rate, overnight market, deposit and lending rates, credit demand, aggregate demand, connected by downward arrows, with the lag honesty panel alongside' }) },
    { kind: 'example', title: 'A 50 bp hike walks the ladder (illustrative)', steps: [
      'Take the hike: the committee lifts the repo from 6.00% to 6.50% \u2014 a 50 bp move at one stroke.',
      'Now, the corridor re-prints itself: SDF = 6.50 \u2212 0.25 = 6.25 and MSF = 6.50 + 0.25 = 6.75, so the whole 50 bp corridor shifts up with the repo rail.',
      'So, the overnight call rate bounces in the higher corridor \u2014 market rates rise with no new instruction needed.',
      'Now, the banks reset their rate cards: deposit rates and lending rates follow the dearer overnight funds as they reprice.',
      'Hence credit demand cools \u2014 EMIs rise and new borrowing waits \u2014 and aggregate demand eases, taking pressure off the inflation that had drifted outside the 2\u20136% band.',
    ], answer: 'repo 6.50% re-prints the corridor at 6.25\u20136.75%, and the hike walks all five rungs down to aggregate demand.' },
    { kind: 'para', text: 'The ladder\u2019s honesty lives in its timing. Rung three cannot snap instantly: a term deposit reprices only when it matures, a floating-rate loan only at its reset date, and a bank will fight to defend lending margins before passing a hike through. Rung four waits on psychology as much as arithmetic \u2014 a firm does not cancel a factory line because the call rate moved twenty-five basis points this morning. So the whole walk from the repo decision to aggregate demand takes quarters, not days. This is the exam\u2019s honest framing of monetary policy: it works with lags. Say that, explain why through the rungs, and stop before inventing a precise calendar \u2014 the lag is real, but its length varies with the credit cycle.' },
    { kind: 'callout', tone: 'exam', title: 'State the lag, do not date it', text: 'Essay framers (IES, RBI Grade B) and short-answer setters both test the lags, and the safe answer has a shape: name the five rungs, note that deposits reprice at maturity and loans at reset dates, and conclude that policy operates with a lag of several quarters. Do not quote a fixed number of months as law. What earns the mark is the mechanism, not a fabricated calendar.' },
    { kind: 'heading', text: 'The doorway: previewed, never duplicated' },
    { kind: 'para', text: 'One boundary closes the lesson. Three deep territories sit just beyond it: the money multiplier worked in full detail, the banking book \u2014 how deposits are created and managed balance-sheet by balance-sheet \u2014 and the term structure of interest rates. They are the monetary-economics book\u2019s ground. This chapter previews them, never duplicates them: 2.1 already introduced the multiplier\u2019s skeleton, and the banking chapters ahead of you will build the rest. What this lesson owes you is enough machinery to read a policy statement intelligently \u2014 the mandate, the committee, the corridor, the ladder \u2014 and it stops exactly there, by the book\u2019s no-duplication contract.' },
    { kind: 'list', marker: 'disc', items: [
      'beyond the doorway: the money multiplier in detail \u2014 cr, rr, and the credit-creation chain run to full depth in the monetary-economics book.',
      'beyond the doorway: the banking book \u2014 deposit creation, asset-liability management, and how the lendable base becomes loans.',
      'beyond the doorway: the term structure \u2014 why yields differ by maturity and how the corridor\u2019s overnight anchor feeds every tenor.',
    ] },
    { kind: 'para', text: 'The no-duplication contract cuts both ways: this lesson may preview the deep side but must not teach it, and the monetary-economics book may build on it but must not re-teach the mandate and the corridor. The chapter you are reading is the entry hall, not the whole house \u2014 remember its furniture exactly, because the deeper book assumes you never misplaced it. A doorway, not a wall, is the right picture of where this lesson stops.' },
    { kind: 'para', text: 'Map the setters before revising. CUET asks the recall pairs: 4% target, \u00b12% band, six members, 50 bp corridor. UGC-NET asks the arithmetic: SDF and MSF from any repo print, CRR and SLR fences on an NDTL, the meeting census. IES asks the essay: the transmission ladder with the lags argument. RBI Grade B asks for all of it at once \u2014 and, from this lesson\u2019s doorway, expects you to know what you have not yet been taught. Revise this lesson as one connected machine, not five disconnected facts.' },
    { kind: 'para', text: 'Next stop, and the chapter\u2019s last: lesson 2.5 takes the NCERT money-and-banking synthesis \u2014 functions of money, measures, the creation of credit, and the central bank\u2019s role \u2014 and folds it into one revision-grade summary. Bring this lesson\u2019s ladder with you: the synthesis reads very differently once you have seen the control room that moves it.' },
    { kind: 'quiz', items: [
      {
        q: 'The flexible inflation-targeting frame fixes the CPI target at which number?',
        options: ['2%', '4%', '6%', '8%', '10%'],
        answer: 1,
        explain: 'The target is 4% CPI inflation. The 2% and 6% options are the band\u2019s two edges \u2014 where the tolerance begins and ends, not the target itself; the 8% and 10% options play no role anywhere in the section 45ZA frame. Remember the triple as one sentence: target 4%, band \u00b12%, so the tolerated range is 2\u20136%.',
      },
      {
        q: 'How many members sit on the Monetary Policy Committee?',
        options: ['3', '4', '5', '7', '6'],
        answer: 4,
        explain: 'The MPC has exactly 6 members: 3 Reserve Bank seats (the Governor as chair, the Deputy Governor in charge of monetary policy, one RBI officer) and 3 external members appointed by the Government. The 3 option counts only the external half, the 4 option is the quorum, and the 5 and 7 options match no number in the framework at all.',
      },
      {
        q: 'With SDF = repo \u2212 25 bp and MSF = repo + 25 bp, how wide is the LAF corridor?',
        options: ['25 bp', '75 bp', '100 bp', '150 bp', '50 bp'],
        answer: 4,
        explain: 'The corridor spans from the SDF floor to the MSF ceiling: 25 bp below repo plus 25 bp above repo gives a total width of 50 bp. The 25 bp option is the half-width on each side, not the width; the 75 bp, 100 bp and 150 bp options are wrong multiples that no arithmetic in this frame produces.',
      },
      {
        q: 'The CRR is best described as which of the following?',
        options: [
          'cash reserves with the RBI bearing no interest',
          'own-custody liquid assets earning a yield',
          'rate charged on overnight RBI credit',
          'floor rate earned on surplus cash parked',
          'share of deposits lent out as loans',
        ],
        answer: 0,
        explain: 'The CRR is \u201ccash reserves with the RBI bearing no interest\u201d \u2014 a fraction of NDTL parked on the Reserve Bank\u2019s own books. The \u201cown-custody liquid assets earning a yield\u201d option is the SLR; the \u201crate charged on overnight RBI credit\u201d option is the repo rate; the \u201cfloor rate earned on surplus cash parked\u201d option is the SDF; and the \u201cshare of deposits lent out as loans\u201d option invents a ratio the law does not define. Custody and interest are the two hinges every CRR-versus-SLR question turns on.',
      },
      {
        q: 'Under the failure clause, what happens if average inflation breaches the tolerance band persistently?',
        options: [
          'the target is reset downward automatically',
          'the Governor must resign from office',
          'the Reserve Bank pays a statutory fine',
          'the MPC is dissolved and reappointed',
          'a written report goes to the Government after three consecutive quarters outside 2\u20136%',
        ],
        answer: 4,
        explain: 'The clause fires only on persistence \u2014 three consecutive quarters outside the band \u2014 and its consequence is the last option: \u201ca written report goes to the Government after three consecutive quarters outside 2\u20136%\u201d, stating reasons, remedies and a horizon. The other options invent consequences the Act does not contain: \u201cthe target is reset downward automatically\u201d is false (the target moves only on the five-year notification), \u201cthe Governor must resign from office\u201d is false, \u201cthe Reserve Bank pays a statutory fine\u201d is false, and \u201cthe MPC is dissolved and reappointed\u201d is false \u2014 and a single quarter outside triggers nothing by itself.',
      },
    ] },
    { kind: 'exercises', title: 'Worked exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'State the inflation target the RBI Act frame fixes, with its tolerance band, and give the two edges of the band.',
          solution: [
            'Split the frame into its three numbers: the target, the tolerance, and the edges they imply.',
            'Take the target: 4% CPI inflation \u2014 the law\u2019s centre of the dial.',
            'Take the tolerance: \u00b12% around that centre, so the band runs from 2% up to 6%.',
            'Check the symmetry: a print at 2.8% and a print at 5.4% are both equally on target.',
            'Hence the target is 4% CPI with a \u00b12% band \u2014 edges 2% and 6%.',
          ],
          answer: 'target 4% CPI; band \u00b12%, so the edges are 2% and 6%.',
        },
        {
          q: 'Name the five rungs of the transmission ladder in their correct order.',
          solution: [
            'Split the chain into its markets, working from the committee\u2019s table downward.',
            'Take rung one: the policy rate \u2014 the repo decision that anchors everything below.',
            'Take rung two: the overnight market; then rung three: deposit and lending rates.',
            'Now, rung four: credit demand; and rung five: aggregate demand.',
            'Hence policy rate → overnight market → deposit and lending rates → credit demand → aggregate demand.',
          ],
          answer: 'policy rate → overnight market → deposit and lending rates → credit demand → aggregate demand.',
          figures: [{ caption: 'The five-rung walk in order: policy rate at the top, aggregate demand at the bottom.', svg: macro2DSol1({ aria: 'Five stacked boxes joined by downward arrows: policy rate, overnight market, deposit and lending rates, credit demand, aggregate demand' }) }],
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'A bank\u2019s NDTL is 10,000 (the lesson\u2019s own illustrative teaching number) and the teaching CRR is 4%. Compute the cash the bank must hold with the Reserve Bank, and state what the balance earns.',
          solution: [
            'Split the given world: NDTL = 10,000 and the CRR fraction is 0.04.',
            'Take the fence: CRR = 10,000 \u00d7 4% = 10,000 \u00d7 0.04.',
            'Take the product: 0.04 \u00d7 10,000 = 400.',
            'Check the address: the 400 sits as cash on the Reserve Bank\u2019s books, and cash with the RBI earns no interest.',
            'Hence the bank holds 400 with the Reserve Bank as its CRR \u2014 earning nothing.',
          ],
          answer: 'CRR = 10,000 \u00d7 0.04 = 400 \u2014 cash with the Reserve Bank, earning no interest.',
          figures: [{ caption: 'The teaching book 10,000 splits into CRR 400, SLR 1,800 and a lendable 7,800.', svg: macro2DSol2({ aria: 'Three columns showing the CRR cash of 400, the SLR liquid assets of 1,800 and the lendable base of 7,800 on the teaching NDTL of 10,000' }) }],
        },
        {
          q: 'On the same teaching book \u2014 NDTL of 10,000 \u2014 the SLR is 18%. Compute the liquid assets the bank keeps in its own custody, and name one instrument that qualifies.',
          solution: [
            'Split the given world: NDTL = 10,000 and the SLR fraction is 0.18.',
            'Take the fence: SLR = 10,000 \u00d7 18% = 10,000 \u00d7 0.18.',
            'Take the product: 0.18 \u00d7 10,000 = 1,800.',
            'Check the custody: these assets stay in the bank\u2019s own keeping \u2014 government securities, gold, or excess CRR balances all qualify.',
            'Hence the bank keeps 1,800 in its own liquid assets under the SLR.',
          ],
          answer: 'SLR = 10,000 \u00d7 0.18 = 1,800 \u2014 held in the bank\u2019s own custody (government securities, gold, or excess CRR).',
        },
        {
          q: 'Reconstruct the MPC\u2019s six seats: who occupies each, and who appoints whom?',
          solution: [
            'Split the six seats by employer: three belong to the Reserve Bank, three belong outside it.',
            'Take the bank\u2019s three: the Governor as chair, the Deputy Governor in charge of monetary policy, and one officer of the Reserve Bank.',
            'Take the outsiders: three external members, appointed by the Government for their standing in economics, banking or finance.',
            'So the committee balances the bank\u2019s institutional memory against independent outside judgement.',
            'Hence six members \u2014 the Governor, a Deputy Governor, one RBI officer, and three Government-appointed external members.',
          ],
          answer: 'six members: the Governor (chair), a Deputy Governor for monetary policy, one RBI officer, and three external members appointed by the Government.',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'On the teaching book \u2014 NDTL 10,000 with a CRR of 4% and an SLR of 18% \u2014 compute the lendable base.',
          solution: [
            'Split the fences: the earlier arithmetic gives CRR = 400 and SLR = 1,800 on NDTL 10,000.',
            'Take the subtraction: lendable = 10,000 \u2212 400 \u2212 1,800.',
            'Take the result: 10,000 \u2212 2,200 = 7,800.',
            'Check the sense: 22% of the book is fenced off in reserve, and 78% \u2014 the 7,800 \u2014 can genuinely work.',
            'Hence the lendable base is 7,800.',
          ],
          answer: 'lendable base = 10,000 \u2212 400 \u2212 1,800 = 7,800.',
        },
        {
          q: 'The committee pins the repo at 6.00%. Compute the SDF floor, the MSF ceiling, and the corridor\u2019s width.',
          solution: [
            'Split the corridor into its half-width: 25 bp on each side of the repo rail.',
            'Take the floor: SDF = 6.00 \u2212 0.25 = 5.75.',
            'Take the ceiling: MSF = 6.00 + 0.25 = 6.25.',
            'Now, check the width: 6.25 \u2212 5.75 = 0.50 \u2014 fifty basis points.',
            'Hence SDF 5.75%, repo 6.00%, MSF 6.25% \u2014 a 50 bp corridor.',
          ],
          answer: 'SDF 5.75%, MSF 6.25%, width 50 bp.',
          figures: [{ caption: 'The corridor rails around a repo of 6.00: SDF 5.75 below, MSF 6.25 above, width 50 bp.', svg: macro2DSol3({ aria: 'Three corridor rails: MSF at 6.25, repo at 6.00 and SDF at 5.75, with the call rate dots between the rails and a bracket marking the 50 bp width' }) }],
        },
        {
          q: 'The MPC must meet at least once every two months. What is the minimum number of meetings in a year?',
          solution: [
            'Split the year: twelve months on the calendar.',
            'Take the rule: at least one meeting in every span of two months.',
            'Take the division: 12 \u00f7 2 = 6 \u2014 a floor, not a ceiling.',
            'So, the committee may meet more often when conditions demand, but never less often than this.',
            'Hence at least 6 meetings a year.',
          ],
          answer: 'at least 6 meetings a year (12 \u00f7 2).',
          figures: [{ caption: 'The meeting cycle: one meeting at least every two months gives six dots in the year.', svg: macro2DSol6({ aria: 'A one-year line with six meeting dots evenly spaced, labelled one meeting at least every two months and at least 6 meetings a year' }) }],
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'The committee hikes the repo from 6.00% to 6.50%. Re-print the whole corridor around the new rail.',
          solution: [
            'Split the move: the repo rail rises 50 bp, from 6.00 to 6.50.',
            'Take the floor: SDF = 6.50 \u2212 0.25 = 6.25.',
            'Take the ceiling: MSF = 6.50 + 0.25 = 6.75.',
            'So, check the width: 6.75 \u2212 6.25 = 0.50 \u2014 the corridor shifts up whole; it does not stretch.',
            'Hence the new corridor runs 6.25\u20136.75% around the repo of 6.50%.',
          ],
          answer: 'SDF 6.25%, MSF 6.75% \u2014 a 50 bp corridor around the new repo of 6.50%.',
          figures: [{ caption: 'The corridor shift: the 5.75\u20136.25 rails re-print as 6.25\u20136.75 when the repo moves to 6.50.', svg: macro2DSol4({ aria: 'Two corridor rail sets side by side: the before rails at 5.75, 6.00 and 6.25, an arrow marked repo plus 25 bp, and the after rails at 6.25, 6.50 and 6.75' }) }],
        },
        {
          q: 'A quarterly CPI print lands at 6.4%. Is it inside the tolerance band? Justify.',
          solution: [
            'Split the band: \u00b12% around 4% gives the edges 2% and 6%.',
            'Take the print: 6.4% against the upper edge of 6%.',
            'Check the edge: 6.4 is above 6 \u2014 the print sits outside the band on the high side.',
            'So, note the clause: one print outside invites scrutiny, but only three consecutive quarters outside trigger the written report.',
            'Hence no \u2014 6.4% is outside the band, above the 6% edge.',
          ],
          answer: 'no \u2014 6.4% lies above the upper edge; the band is 2\u20136%.',
          figures: [{ caption: 'The band drill: a 6.4% print lands to the right of the 6% edge of the 2\u20136% band.', svg: macro2DSol5({ aria: 'A number line with the tolerance band from 2 to 6 percent shaded, a 6.4 percent print marked outside above the upper edge, and a chip reading outside above 6' }) }],
        },
        {
          q: 'Distinguish the CRR from the SLR on the two hinges: custody and interest.',
          solution: [
            'Split the two ratios by where the money actually sits.',
            'Take custody: CRR cash sits on the Reserve Bank\u2019s own books; SLR assets sit in the bank\u2019s own custody.',
            'Take interest: CRR earns nothing at all; SLR assets earn whatever their securities yield.',
            'So, one is a dead-weight fence held at the central bank, the other an earning buffer kept at home.',
            'Hence CRR \u2014 cash with the RBI, no interest; SLR \u2014 own liquid assets, yield-bearing.',
          ],
          answer: 'CRR: cash with the Reserve Bank, earning no interest; SLR: liquid assets in the bank\u2019s own custody, earning their securities\u2019 yield.',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Distinguish the durable-liquidity role of open-market operations from the overnight role of the LAF.',
          solution: [
            'Split the two operations by their horizon.',
            'Take the LAF: overnight borrowing or parking against collateral \u2014 cash borrowed today and returned tomorrow, steering the day.',
            'Take the OMO: an outright sale or purchase of government securities \u2014 the liquidity change persists until the operation itself is reversed.',
            'So, OMOs set the water level of durable cash in the system, and the corridor steers the daily waves on top of it.',
            'Hence the LAF manages the day; OMOs manage the position.',
          ],
          answer: 'the LAF adjusts liquidity overnight; OMOs drain or inject durable liquidity that persists until reversed.',
        },
        {
          q: 'Why does monetary policy work with lags? Give the mechanism through the ladder\u2019s rungs.',
          solution: [
            'Split the ladder at its two slow rungs.',
            'Take rung three: deposits reprice only as they mature and loans only at their reset dates, so the banks\u2019 rate cards move gradually.',
            'Take rung four: credit plans respond to confidence and project arithmetic, not to one morning\u2019s move in the call rate.',
            'So, the walk from the policy decision to aggregate demand takes quarters, not days.',
            'Hence policy works with lags \u2014 and the honest answer states the mechanism, never a fixed calendar.',
          ],
          answer: 'because deposits and loans reprice on their own schedules and credit plans need confidence \u2014 transmission takes quarters (policy works with lags).',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Explain the external members\u2019 term-bound independence, and the casting vote\u2019s exact role.',
          solution: [
            'Split the design: three of the six seats belong outside the bank.',
            'Take the appointment: external members are appointed by the Government for a fixed term \u2014 independent of the bank\u2019s hierarchy while seated, but not permanent.',
            'Take the vote: each member carries one vote, and the committee decides by majority.',
            'Now, the casting vote: only when the house splits three-three does the Governor\u2019s extra voice decide \u2014 never in ordinary business.',
            'Hence term-bound independence on the outside, one vote each, and a casting vote that exists only for ties.',
          ],
          answer: 'three Government-appointed externals on fixed terms; majority rule, with the Governor\u2019s casting vote used only on a tie.',
        },
        {
          q: 'Name the three territories this lesson previews but must not duplicate, and state where their ground properly lies.',
          solution: [
            'Split the deep side into its three territories beyond the doorway.',
            'Take the first: the money multiplier in detail \u2014 met as a skeleton in 2.1, developed fully in the monetary-economics book.',
            'Take the second: the banking book \u2014 deposit creation and asset-liability management, balance-sheet by balance-sheet.',
            'Take the third: the term structure of interest rates \u2014 why yields differ by maturity.',
            'Hence multiplier, banking book, term structure \u2014 the monetary-economics book\u2019s ground: previewed here, never duplicated.',
          ],
          answer: 'the money multiplier in detail, the banking book, and the term structure \u2014 the monetary-economics book\u2019s ground.',
        },
      ] },
    ] },
  ],
}

export const lessonMacro205: Lesson = {
  id: 'macro-mon-ncert-money-banking',
  number: '2.5',
  title: 'Introductory Macroeconomics: Money and Banking',
  concepts: [
    'barter and the double coincidence of wants',
    'credit creation',
    'the deposit multiplier ladder',
    "the central bank's five functions",
    'lender of last resort',
    'the unit review census',
  ],
  objectives: [
    'Retell barter\u2019s double-coincidence failure and money\u2019s four functions from lesson 2.1, and explain why fiat money runs on trust',
    'Walk the credit-creation ladder round by round at a 10% reserve ratio and total it as the geometric sum of 10,000',
    'Derive the deposit multiplier 1/rr and its refined form (1 + cr)/(cr + rr), and show the cash drain cutting 10 to 4',
    'Name the central bank\u2019s five functions and match each to a real operation, from the note monopoly to the lender of last resort',
    'Re-walk the chapter\u2019s four witnesses \u2014 the M-census, the bond-price law, the LM pairs, the corridor \u2014 and map each to its exam register',
  ],
  prerequisites: ['macro-mon-rate-ladder'],
  sources: ['ncert-12-macro-leec103', 'rbi-money-supply-measures', 'ugc-net-econ-syllabus'],
  blocks: [
    /* — section 1: from barter to money — */
    { kind: 'heading', text: 'From barter to money: the doorway reopened' },
    { kind: 'para', text: 'This is the chapter\u2019s capstone, and a capstone has two jobs: to finish the building and to walk back through it. The finishing job is the NCERT synthesis this lesson is named for — money and banking, from barter\u2019s failure to the central bank\u2019s guard duty. The walking-back job is the review: four witnesses that carry the whole chapter — the measure census of the M\u2019s, the bond-price law, the LM pairs, the rate corridor of lesson 2.4 — re-walked in one sweep so the unit can be revised from a single page. The order is deliberate. Money\u2019s origin in barter explains what money is for; commercial banks\u2019 credit creation explains where most of the money supply comes from; the central bank\u2019s five functions explain who watches the machine; and the review sweep holds the finished chapter in one hand before the drills send you into the exam hall. Lesson 2.1 gave money its four functions; here the story gains its origin and its engine.' },
    { kind: 'callout', tone: 'definition', title: 'Double coincidence of wants \u2014 barter\u2019s defining failure', text: 'Barter is goods for goods: a swap closes only when each trader wants exactly what the other offers. That two-sided want is the double coincidence of wants, and it is rare — most of the time one side is holding something the other does not want at all. Money dissolves the requirement: sell what you have for money, buy what you want with money, and every trade needs only a single coincidence — that someone, anyone, will accept the money.' },
    { kind: 'para', text: 'Watch the failure happen to three traders at once. A wheat farmer has wheat and wants shoes; a shoemaker has shoes and wants a cow; a cowherd has the cow and wants wheat. Farmer against shoemaker: no match — the shoemaker does not want wheat, and shoes are no use to a farmer standing in a wheat field. Shoemaker against cowherd: no match again — the cowherd wants wheat, not shoes. The one pair that does coincide strands the farmer holding a cow he never wanted, with his wheat gone and his shoes still unbought. This is barter\u2019s maze: every swap demands that two wants line up at the same moment, in the same place, in opposite directions. Figure 1 draws the maze and its one exit — the money doorway. Step through it and each trade splits into two halves, a sale and a purchase, and each half needs only one coincidence: everyone accepts money.' },
    { kind: 'figure', caption: 'Figure 1 \u00b7 Barter\u2019s maze: the wheat farmer, the shoemaker and the cowherd each hold what another wants, yet two of the three pairwise swaps find no match \u2014 the money doorway lets each trader sell for money and buy with money instead.', svg: macro2EFig1({ aria: 'Barter\u2019s maze: three trader boxes, wheat farmer with wheat wanting shoes, shoemaker with shoes wanting a cow, cowherd with the cow wanting wheat, two dashed no match arrows between them, and solid arrows from all three traders into a money box labelled the doorway, with the caption that money removes the double coincidence.' }) },
    { kind: 'para', text: 'With the doorway open, recall from 2.1 the four functions it was built to serve \u2014 recap only, no re-derivation needed. Money is the medium of exchange: the accepted middle of every trade, the exit from the maze above. It is the unit of account: one measuring rod in which every price, wage, debt and balance sheet is quoted, so the shoemaker\u2019s shoes, the cowherd\u2019s cow and the farmer\u2019s wheat become comparable numbers instead of haggled bundles. It is a store of value: purchasing power carried from harvest to planting, from pay-day to rent-day, without spoiling the way wheat or shoes would. And it is the standard of deferred payment: the unit in which future obligations \u2014 loans, salaries, rents \u2014 are written and settled. One object, four jobs, and the exam asks them by name in every register.' },
    { kind: 'para', text: 'The money that does these jobs today is fiat money, and its honesty is worth one paragraph. A rupee note is paper; its ink costs a fraction of what it buys. It holds value for none of the reasons a cow or a coin of gold would \u2014 not usefulness, not metal \u2014 but because the state declares it legal tender for all debts and because every holder trusts every other holder to accept it tomorrow. That trust is the whole base. It is why the central bank\u2019s guard duty later in this lesson is not ceremonial: the institution that controls issue and stands behind the banks is also the institution the trust leans on. Fiat money is a promise kept by a system, and this chapter is the anatomy of that system.' },
    { kind: 'callout', tone: 'insight', title: 'Money as a social ledger', text: 'Fiat money works because it is a claim on the community rather than a thing of value in itself \u2014 a social ledger in which everyone\u2019s sales and purchases are entries. The wheat farmer\u2019s sale of wheat writes a credit the farmer later spends on shoes; the shoemaker\u2019s purchase of the cow spends a credit earned on shoes. Nobody has to want wheat, shoes or cows at the same moment; the ledger does the matching. Credit creation, next section, is simply the discovery that the ledger itself can be extended in advance.' },
    /* — section 2: commercial banks, the credit-creation engine — */
    { kind: 'heading', text: 'Commercial banks: the credit-creation engine' },
    { kind: 'para', text: 'The doorway mints nothing; it only circulates. The minting of most of the modern money supply happens on commercial banks\u2019 balance sheets, and the balance-sheet idea is the first honesty of this section. A deposit is the bank\u2019s liability \u2014 a debt the bank owes its depositor on demand \u2014 while the loans it makes are its assets \u2014 claims that earn the interest from which banking lives. A bank that receives 1,000 of deposits does not put 1,000 in a vault and wait. Decades of teller-window experience teach it that depositors do not all withdraw at once: while some draw down, others are paying in. So the bank keeps only a fraction of the deposit ready \u2014 the reserve ratio rr, say 10% \u2014 and lends the rest out at interest. That \u201clend the rest\u201d is not carelessness. It is the seed of credit creation, because a loan, once made, is spent: the borrower pays a supplier, a wage, a rent, and the recipient deposits the proceeds in some bank \u2014 where it is again a deposit, again mostly lendable, again the seed of a new loan.' },
    { kind: 'para', text: 'Now walk the ladder in the pinned world of this lesson: an initial deposit of 1,000 lands in the system, and every bank holds exactly 10% of whatever it holds. Round 1: the first bank keeps 100 in reserve and lends 900; the 900 is spent and re-deposited. Round 2: that deposit of 900 is split \u2014 90 reserved, 810 lent \u2014 and the 810 comes back as a deposit. Round 3: 810 splits into 81 reserved and 729 lent. Round 4: 729 splits into 72.9 and 656.1. Round 5: 656.1 splits into 65.61 and 590.49. Read the deposit column downward: 1,000, 900, 810, 729, 656.1 \u2014 each round\u2019s deposit is 0.9 of the one before, a geometric sequence, shrinking but never reaching zero. The ladder continues in ever-fainter rungs, and Figure 2 draws its first five. The exam\u2019s favourite question is the end of the staircase: what does the whole ladder add to?' },
    { kind: 'figure', caption: 'Figure 2 \u00b7 The credit-creation ladder: each round\u2019s deposit splits into a reserve slice (10%) carved off and loans (90%) that become the next round\u2019s deposit \u2014 1,000, 900, 810, 729, 656.1 \u2014 with the total-deposits chip at 10,000 fixed by the geometric sum the derivation prices.', svg: macro2EFig2({ aria: 'The credit-creation ladder: five horizontal bars for rounds one to five, each labelled round and deposit 1,000 down to 656.1, each bar showing loans 900, 810, 729, 656.1 and 590.49 with a reserve slice of 100, 90, 81, 72.9 and 65.61 carved off at the right, small arrows feeding each bar into the next, and a chip reading total deposits 10,000.' }) },
    { kind: 'table', caption: 'The credit-creation ladder round by round \u2014 the pinned world: initial deposit 1,000, reserve ratio 10%', head: ['Round', 'Deposit', 'Reserve (10%)', 'Loans (90%)'], rows: [
      ['1', '1,000', '100', '900'],
      ['2', '900', '90', '810'],
      ['3', '810', '81', '729'],
      ['4', '729', '72.9', '656.1'],
      ['5', '656.1', '65.61', '590.49'],
      ['all rounds', '10,000', '1,000', '9,000'],
    ] },
    { kind: 'example', title: 'Walking the ladder, round by round', steps: [
      'Setup: an initial deposit of 1,000 lands in a system bound to hold 10% of every deposit \u2014 the pinned world.',
      'Round 1: the first bank keeps 100 and lends 900; the loan is spent, and the 900 returns to the system as a new deposit.',
      'Round 2: that 900 splits \u2014 90 reserved, 810 lent \u2014 and round 3 repeats the move: 81 reserved, 729 lent.',
      'Rounds 4 and 5: 729 splits into 72.9 and 656.1; 656.1 splits into 65.61 and 590.49 \u2014 every deposit 0.9 of the last.',
      'Check, the shape: 1,000, 900, 810, 729, 656.1 is geometric with ratio 0.9, so an infinite number of rungs can still have a finite sum.',
      'Hence: the ladder runs on toward total deposits 10,000, loans 9,000 and reserves 1,000 \u2014 the derivation below prices the sum exactly.',
    ], answer: 'rounds 1 to 5: 1,000/900, 900/810, 810/729, 729/656.1, 656.1/590.49 \u2014 deposits shrink by 0.9 each round toward 10,000' },
    { kind: 'derivation', title: 'The geometric sum: why the ladder totals exactly 10,000', statement: 'Sum the deposits of the pinned ladder \u2014 1,000 first, every later deposit 0.9 of the one before \u2014 and the infinite tail must still add to a finite number. The derivation finds that number and, in the same move, the multiplier the exams quote.', steps: [
      { label: 'Write the series', formula: 'D = 1000(1 + 0.9 + 0.81 + 0.729 + \\cdots)', explanation: 'Each round\u2019s deposit is the previous one times 0.9, so the deposits form a geometric series with first term 1,000 and ratio 0.9.' },
      { label: 'Shift by one round', formula: '0.9D = 1000(0.9 + 0.81 + 0.729 + \\cdots)', explanation: 'Multiplying the whole sum by the ratio slides every term down one rung, lining the shifted series up term-by-term under the original.' },
      { label: 'Subtract', formula: 'D - 0.9D = 1000 \\implies 0.1D = 1000', explanation: 'Subtracting the shifted series from the original cancels every term except the first 1,000 \u2014 the infinite tail collapses into one linear equation.' },
      { label: 'Solve for the total', formula: 'D = \\frac{1000}{0.1} = 10{,}000', explanation: 'Dividing by 0.1 multiplies by 10: total deposits reach exactly 10,000 however many faint rungs the tail contains.' },
      { label: 'Split the total', formula: '\\text{reserves} = 1{,}000, \\qquad \\text{loans} = 9{,}000', explanation: 'Banks hold 10% of the 10,000 as reserves \u2014 1,000 \u2014 so the credit created as loans comes to 9,000 and the balance sheet closes.' },
    ], result: 'Total deposits $= 1{,}000 \\times \\frac{1}{1-0.9} = 10{,}000$, of which reserves are $1{,}000$ and loans $9{,}000$; the multiplier is $\\frac{1}{0.10} = 10$.' },
    { kind: 'formula', name: 'The deposit multiplier', latex: 'm = \\frac{1}{rr}', note: 'With rr = 0.10, m = 1/0.10 = 10 \u2014 each rupee of reserves supports ten rupees of total deposits. Read the pinned reverse drills the same way: rr = 12.5% gives m = 8; rr = 20% gives m = 5.' },
    { kind: 'formula', name: 'Total deposits from an initial deposit', latex: 'D = \\text{initial deposit} \\times \\frac{1}{rr}', note: 'The pinned case: 1,000 \u00d7 10 = 10,000 in total deposits, 9,000 of it loans and 1,000 held back as reserves.' },
    { kind: 'para', text: 'Ten is the ceiling, not the law of the land, and lesson 2.1 already taught the refinement that honesty demands. Borrowers do not return every borrowed rupee to a deposit account: some is held as cash, and cash held is cash drained \u2014 it exits the re-deposit loop and never becomes a new rung. Write the cash-drain ratio as cr and the refined multiplier becomes (1 + cr)/(cr + rr), the formula 2.1 derived and this lesson only re-walks. Pin it: at cr = 0.2 and rr = 0.1, the multiplier is 1.2/0.3 = 4, not 10. From high-powered money H = 1,000, the money supply is M = 4,000, not 10,000. The drain bites hard \u2014 a fifth of the money leaking to cash more than halves the multiplier \u2014 and the exam sets exactly this comparison to catch students who memorised the ceiling and missed the leakage.' },
    { kind: 'formula', name: 'The refined multiplier (cash drain included)', latex: 'm = \\frac{1 + cr}{cr + rr}', note: 'The pinned honesty case: cr = 0.2, rr = 0.1 \u2192 (1.2)/(0.3) = 4; with H = 1,000, M = 4,000 \u2014 against 10 and 10,000 for the no-drain ceiling.' },
    { kind: 'callout', tone: 'warn', title: 'Three ways the ladder stalls', text: 'The multiplier arithmetic assumes the machine runs clean, and three frictions stall it in practice. First, a loan must be found: if round 2\u2019s bank cannot place its 810 at interest, the ladder stops there \u2014 credit creation needs willing borrowers, not just willing banks. Second, a loan must return: cash held by borrowers (the cr drain) or reserves kept idle above the ratio are leakages that shrink the multiplier below 1/rr. Third, the arithmetic belongs to the system as a whole: one bank cannot multiply a 1,000 deposit into 10,000 of its own deposits, because its loans leak to other banks\u2019 depositors \u2014 the ladder is walked by the banking system, round by round, bank by bank.' },
    /* — section 3: the central bank's five functions — */
    { kind: 'heading', text: 'The central bank: the five functions' },
    { kind: 'para', text: 'Who watches the machine? Every modern economy answers with one institution, and the syllabus names its five functions in a fixed list: the monopoly of note issue, banker to the government, bankers\u2019 bank with the lender of last resort inside it, custodian of the foreign-exchange reserves, and controller of credit. The first function is the fiat system\u2019s foundation. The central bank alone issues currency notes \u2014 the monopoly of note issue \u2014 which is why the rupee carries the signature of the issue authority and not of a commercial bank. Monopoly does two jobs at once: it keeps the note uniform and universally acceptable (the trust base of the fiat paragraph above), and it hands the system\u2019s steering wheel to one pair of hands, since whoever issues the currency controls its quantity. Everything else the central bank does, from setting rates to buying bonds, leans on that sole right of issue.' },
    { kind: 'para', text: 'The second and third functions make the central bank the system\u2019s accountant and its rescuer. As banker to the government, it keeps the state\u2019s own accounts, accepts receipts and makes payments for the treasury, manages the public debt, and \u2014 when needed \u2014 lends the government short-term money; the state banks with its central bank the way a household banks with its branch. As bankers\u2019 bank, it stands in the same relationship to commercial banks that they stand in to the public: banks keep reserves with it, clear inter-bank payments through it, and \u2014 the part every exam and every crisis remembers \u2014 borrow from it when no one else will lend. That emergency role has its own name, the lender of last resort: when a solvent bank faces a run and the inter-bank market closes, the central bank lends against good collateral without limit of face, because the failure of one bank can drag the trust base of all of them down with it. The corridor of lesson 2.4 \u2014 the standing lending and deposit facilities that bracket the repo rate \u2014 is this function in its everyday clothes.' },
    { kind: 'para', text: 'The fourth and fifth functions complete the guard duty. As custodian of the foreign-exchange reserves, the central bank holds and manages the nation\u2019s stock of foreign currency, gold and special drawing rights \u2014 the war-chest that backs the rupee in external markets and funds the balance of payments when receipts fall short of payments. And as controller of credit, it regulates the volume and direction of the credit creation this lesson\u2019s ladder just walked: reserve requirements such as the CRR and the SLR change how much of each deposit banks must hold back, open-market operations \u2014 the OMO purchases and sales of government securities \u2014 inject or withdraw reserves directly, and the policy rate with its corridor prices the marginal rupee of borrowing. Lesson 2.4 walked that rate ladder rung by rung; here it takes its place as one function among five, the operational arm of the whole map.' },
    { kind: 'figure', caption: 'Figure 3 \u00b7 The central bank\u2019s five-function map: the monopoly of note issue, banker to the government, bankers\u2019 bank with the lender of last resort, custodian of forex reserves, and controller of credit (CRR, SLR, OMO) \u2014 five spokes around one institution.', svg: macro2EFig3({ aria: 'The central bank as a hub with five function boxes around it: monopoly of note issue as the only legal issuer, banker to the government keeping the state\u2019s accounts, bankers\u2019 bank with lender of last resort highlighted, custodian of forex reserves guarding the foreign reserves, and controller of credit using CRR, SLR and OMO, each box connected to the central hub by a spoke.' }) },
    { kind: 'terms', items: [
      { term: 'credit creation', def: 'The process by which commercial banks turn an initial deposit into a multiple of total deposits: keep a fraction as reserves, lend the rest, and let the loan return as a new deposit \u2014 round after round, to the geometric sum.' },
      { term: 'reserve ratio (rr)', def: 'The fraction of deposits a bank must keep ready rather than lend \u2014 10% in the pinned ladder. It is the ladder\u2019s brake: the multiplier 1/rr rises as rr falls, and the CRR/SLR requirements of lesson 2.4 set it in practice.' },
      { term: 'cash-drain ratio (cr)', def: 'The fraction of money the public holds as currency rather than deposits, draining each round\u2019s re-deposit loop. It enters the refined multiplier (1 + cr)/(cr + rr) and pulls the multiplier below its 1/rr ceiling.' },
      { term: 'lender of last resort', def: 'The central bank\u2019s duty to lend to solvent banks in distress when no other lender will \u2014 the function that stops one bank\u2019s run from becoming a system-wide collapse of trust. The standing corridor facilities are its everyday form.' },
      { term: 'banker to the government', def: 'The central bank keeps the state\u2019s accounts, services the public debt, and lends the treasury short-term \u2014 the government\u2019s own bank, separate from the government\u2019s spending departments.' },
      { term: 'open-market operation (OMO)', def: 'The central bank\u2019s outright purchase or sale of government securities to inject or withdraw reserves \u2014 the controller-of-credit function\u2019s most direct lever on the ladder\u2019s raw material.' },
    ] },
    { kind: 'callout', tone: 'exam', title: 'The five-function register', text: 'CUET, UGC-NET and RBI Grade B papers all test the five functions in three shapes: a direct list (name the functions of a central bank), a matching item (custodian of foreign-exchange reserves, or lender of last resort \u2014 which institution and why), and a distractor hunt that offers commercial-bank functions (accepting deposits, lending to the public, discounting bills) inside a central-bank list. Hold the five named functions as a fixed census \u2014 note issue, government\u2019s banker, bankers\u2019 bank with lender of last resort, forex custodian, credit controller \u2014 and the distractors fall away on sight.' },
    /* — section 4: the chapter re-run, four witnesses — */
    { kind: 'heading', text: 'The chapter re-run: four witnesses, one sweep' },
    { kind: 'para', text: 'From the above discussion, the chapter\u2019s examiner can be met anywhere \u2014 so meet it everywhere at once. The first witness is the M-census, the measure ladder the chapter\u2019s opening built from its definitions: M\u2081, the narrowest measure, holds currency with the public, demand deposits with banks and other deposits with the central bank, and the census pinned it at 760; M\u2082 adds the savings deposits held with the post office, 25 more, and stands at 785; M\u2083 adds the net time deposits with commercial banks, 440 more, and stands at 1,200; M\u2084 adds the remaining post-office deposits for a total of 1,235. Read the four numbers as one family: a common base of 760, and each wider measure an add on top of the last \u2014 the structure Figure 4\u2019s first chip displays and the census re-run drill prices as 760 + 440 = 1,200.' },
    { kind: 'para', text: 'The other three witnesses ride the chapter\u2019s demand side. The bond-price law priced a coupon of 10 at four interest rates: at 10% the perpetuity sells for 100, at 12.5% for 80, at 8% for 125, at 5% for 200 \u2014 price and rate moving inversely, price times rate always returning the coupon. The LM pairs walked the money market\u2019s equilibrium across four income levels: at income 2,000 the interest rate is 0, at 2,200 it is 2, at 2,400 it is 4, at 2,600 it is 6 \u2014 a slope of 0.01, so every 200 of income lifts the rate by 2, and at Y = 2,400 the pair (2,400, 4) is the drill\u2019s answer. And the corridor \u2014 lesson 2.4\u2019s rate ladder \u2014 brackets the repo rate with the SDF 25 basis points below and the MSF 25 basis points above, a 50 bp band that lets the everyday lender of last resort cap the money-market rate\u2019s wanderings. Four witnesses, one chapter, one page: Figure 4 lays them on a single rail.' },
    { kind: 'figure', caption: 'Figure 4 \u00b7 The chapter on one rail: the M-census (760, 785, 1,200, 1,235), the bond-price law (100, 80, 125, 200 for a coupon of 10), the LM pairs ((2000, 0) through (2600, 6) at slope 0.01) and the corridor (SDF and MSF bracketing repo \u00b1 25 bp) \u2014 the four witnesses of the unit review.', svg: macro2EFig4({ aria: 'The chapter\u2019s review rail: four witness boxes along a horizontal line, the M-census chip reading M1 760, M2 785, M3 1,200 and M4 1,235, the bond-price law chip reading coupon 10 priced at 100, 80, 125 and 200, the LM pairs chip reading (2000, 0), (2200, 2), (2400, 4), (2600, 6) with slope 0.01, and the corridor chip reading SDF at repo minus 25 basis points and MSF at repo plus 25 basis points, each box connected by a badge to the rail with an exam-hook caption below.' }) },
    { kind: 'table', caption: 'The unit review table \u2014 the four witnesses with their pinned numbers and exam hooks', head: ['Witness', 'The pinned numbers', 'The exam hook'], rows: [
      ['the M-census', 'M\u2081 760 \u00b7 M\u2082 785 \u00b7 M\u2083 1,200 \u00b7 M\u2084 1,235', 'measures in one line: base 760, adds 25 / 440 / 35'],
      ['the bond-price law', 'coupon 10 at 100 \u00b7 80 \u00b7 125 \u00b7 200', 'price vs rate: inverse \u2014 price \u00d7 rate returns the coupon'],
      ['the LM pairs', '(2000, 0) \u00b7 (2200, 2) \u00b7 (2400, 4) \u00b7 (2600, 6)', 'slope 0.01 pinned: every 200 of income lifts r by 2'],
      ['the corridor', 'SDF = repo \u2212 25 bp \u00b7 MSF = repo + 25 bp', 'a 50 bp band; the floor and ceiling bracket the repo rate'],
    ] },
    { kind: 'example', title: 'The review sweep in one sitting', steps: [
      'Setup: four witnesses, one pass \u2014 recite the census, the bond law, the LM pairs and the corridor without opening the earlier lessons.',
      'The census: M\u2081 760 is the base; M\u2082 785 adds 25 of post-office savings; M\u2083 1,200 adds 440 of time deposits; M\u2084 1,235 adds the rest of the post-office total.',
      'The bond law: a coupon of 10 priced at 100, 80, 125 and 200 for rates 10%, 12.5%, 8% and 5% \u2014 inverse movement, product constant.',
      'The LM pairs: (2000, 0), (2200, 2), (2400, 4), (2600, 6) \u2014 slope 0.01, so at income 2,400 the model answers r = 4.',
      'The corridor: SDF at repo \u2212 25 bp, MSF at repo + 25 bp \u2014 a 50 bp band that caps and floors the money-market rate.',
      'Hence: the whole unit revises from four numbers-sets and their structures \u2014 base-plus-adds, inverse product, one slope, one band.',
    ], answer: 'census 760 / 785 / 1,200 / 1,235; bond 100 / 80 / 125 / 200; LM pairs to slope 0.01; corridor repo \u00b1 25 bp \u2014 the chapter on one page' },
    { kind: 'list', marker: 'roman', items: [
      'The census maps to \u201cdefine and distinguish the measures of money\u201d \u2014 answer with the base-plus-adds structure, not four memorised numbers.',
      'The bond law maps to \u201cwhat happens to bond prices when the interest rate rises\u201d \u2014 answer with the inverse movement and the constant product of price and rate.',
      'The LM pairs map to \u201cderive the money-market equilibrium at a given income\u201d \u2014 answer with the pinned slope 0.01 and the (2,400, 4) pair.',
      'The corridor maps to \u201chow does the central bank keep the call rate inside a band\u201d \u2014 answer with the SDF floor and MSF ceiling 25 bp each side of repo.',
    ] },
    /* — section 5: fresh drills and the doorway — */
    { kind: 'heading', text: 'Fresh drills and the doorway' },
    { kind: 'para', text: 'The chapter ends where a synthesis should: with the machinery running and the door open. The drills below re-walk the new material \u2014 ladder rounds, ladder sums, reverse multipliers, the leakage case \u2014 and re-run the four witnesses in fresh numbers, so the review of the last section becomes practice rather than reading. And the door: this chapter built money\u2019s supply side. It gave money its functions and its measures, walked the demand for money and the bond-price law, laid the LM groundwork, climbed the central bank\u2019s rate ladder, and here minted the supply \u2014 credit creation\u2019s 10,000 from 1,000, under the central bank\u2019s five-function guard. What the machinery has not yet met is the demand side of the goods market: how planned spending sets national income, the Keynesian cross of the next chapter, whose spending multiplier will rhyme with this lesson\u2019s deposit multiplier. The interest rate this chapter pinned \u2014 through the LM pairs and the corridor \u2014 is the price that will steer investment there. Money and banking closes; the cross opens.' },
    { kind: 'quiz', title: 'Check yourself \u2014 5 items', items: [
      { q: 'In a pure barter economy, the defining failure that money removes is:',
        options: ['the absence of any goods worth exchanging', 'the double coincidence of wants each swap demands', 'the charging of interest on deferred payments', 'the government\u2019s monopoly over note issue', 'the lack of a foreign-exchange custodian'],
        answer: 1,
        explain: 'Barter\u2019s failure is the double coincidence of wants \u2014 a swap closes only when each side wants exactly what the other offers \u2014 so option B is correct. Option A is wrong on the facts: goods exist and are exchangeable; the trouble is matching wants, not their scarcity. Option C names a job money takes over later \u2014 the standard of deferred payment \u2014 but barter can defer payment in goods. Option D is a central-bank function and an anachronism in a moneyless economy. Option E belongs to the external sector, not to barter\u2019s internal trouble.' },
      { q: 'With an initial deposit of 1,000 and a reserve ratio of 10%, total deposits after credit creation runs its full course are:',
        options: ['1,000, because deposits cannot exceed the first deposit', '5,000, because each round keeps half', '9,000, the amount the banks lend out in total', '100,000, the ceiling for any initial deposit', '10,000, the geometric sum 1,000 \u00d7 1/0.10'],
        answer: 4,
        explain: 'The ladder multiplies the initial deposit by 1/rr = 1/0.10 = 10, so total deposits reach 10,000 \u2014 option E. Option A forgets the re-deposit loop that gives credit creation its name. Option B invents a 20% reserve ratio, whose multiplier is 5. Option C quotes the loans total \u2014 9,000, deposits minus the 1,000 of reserves \u2014 not the deposits total. Option D inflates the arithmetic tenfold: the multiplier here is 10, not 100.' },
      { q: 'With a cash-drain ratio cr = 0.2 and a reserve ratio rr = 0.1, the refined money multiplier equals:',
        options: ['10, the no-drain ceiling', '5, half the ceiling', '2, the deposit-to-reserve ratio', '4, since (1 + 0.2)/(0.2 + 0.1) = 1.2/0.3', '20, since the drain doubles the base'],
        answer: 3,
        explain: 'The refined multiplier is (1 + cr)/(cr + rr) = 1.2/0.3 = 4 \u2014 option D. Option A is the no-drain ceiling 1/rr, which the cash drain pulls down. Option B confuses the multiplier with a simple halving. Option C misreads the reserve ratio itself. Option E has the direction backwards: a drain shrinks the multiplier, never enlarges it \u2014 with H = 1,000 the money supply is 4,000, not 20,000.' },
      { q: 'The function called the lender of last resort belongs to:',
        options: ['any commercial bank with surplus reserves to spare', 'the central bank, standing behind the banking system', 'the finance ministry that frames the budget', 'the stock exchange where securities are traded', 'the post-office savings bank that holds M\u2082\u2019s add'],
        answer: 1,
        explain: 'The lender of last resort is the central bank\u2019s function: as bankers\u2019 bank it lends to solvent banks in distress when no other lender will \u2014 option B. Option A is the everyday inter-bank market, which is exactly what closes when the last-resort lender is needed. Option C describes fiscal authority, not the rescue function. Option D is a market, not a bank of issue. Option E belongs to the census adds of M\u2082 and M\u2084, not to emergency lending.' },
      { q: 'In the pinned ladder (initial deposit 1,000, reserve ratio 10%), the total loans created across all rounds sum to:',
        options: ['1,000, the initial deposit itself', '10,000, the total deposits', '590.49, the fifth round\u2019s loan', '9,000, deposits minus the reserves held back', '810, the third round\u2019s loan'],
        answer: 3,
        explain: 'Total deposits reach 10,000 and the banks hold 10% of every deposit \u2014 1,000 \u2014 as reserves, so loans total 10,000 \u2212 1,000 = 9,000 \u2014 option D. Option A repeats the seed, not the harvest. Option B is the deposits total, not the loans. Option C is one round\u2019s loan, the ladder\u2019s fifth rung. Option E is round 3\u2019s loan from the walk. The pinned three-way ledger \u2014 10,000 deposits, 9,000 loans, 1,000 reserves \u2014 answers all such items at once.' },
    ] },
    { kind: 'exercises', title: 'Drills \u2014 the capstone exam, graded', sets: [
      { level: 'L1', questions: [
        { q: 'Define barter, and state in one sentence the double-coincidence problem that money removes.',
          solution: [
            'Setup: barter is trade by direct swap \u2014 goods for goods, no money in the middle.',
            'Now, a swap closes only when each trader wants exactly what the other offers: the double coincidence of wants.',
            'So, the coincidence is rare \u2014 the wheat farmer\u2019s swap fails because the shoemaker wants a cow, not wheat.',
            'Next, money splits every trade into a sale for money and a purchase with money, each needing only one coincidence.',
            'Hence: barter\u2019s defining failure is the double coincidence of wants, and money\u2019s medium-of-exchange function removes it.',
          ],
          answer: 'barter = goods-for-goods swap; its failure is the double coincidence of wants, removed by money\u2019s medium-of-exchange role' },
        { q: 'Why does a commercial bank lend out most of the deposits it receives rather than all of them or none of them?',
          solution: [
            'Setup: the bank\u2019s book has two sides \u2014 deposits are liabilities owed on demand, loans are assets earning interest.',
            'Now, lending none earns nothing: a vault full of deposits pays no interest and cannot carry the bank\u2019s costs.',
            'So, lending all is impossible in practice: depositors withdraw daily, so a fraction must stay ready as reserves.',
            'Next, experience sizes that fraction \u2014 the reserve ratio rr \u2014 and the rest is lent; the loan returns as someone else\u2019s deposit, seeding credit creation.',
            'Check, the pinned world: 1,000 in, 10% kept, 900 lent \u2014 and rounds 2, 3, 4 follow from that one move.',
            'Hence: banks lend most but not all because rr covers withdrawals while the lent remainder earns interest and feeds the ladder.',
          ],
          answer: 'deposits are liabilities owed on demand, so rr (10% pinned) stays as reserves; the rest earns interest, is re-deposited, and seeds credit creation' },
      ] },
      { level: 'L2', questions: [
        { q: 'In the pinned ladder (initial deposit 1,000, reserve ratio 10%), compute round 3\u2019s deposit and round 4\u2019s loans.',
          solution: [
            'Split, the rule: every round\u2019s deposit is 0.9 of the last, and each deposit splits 10% reserve / 90% loans.',
            'Take, the opening: round 1\u2019s 1,000 lends 900, so round 2\u2019s deposit is 900 and it lends 810.',
            'Now, round 3\u2019s deposit is the 810 lent in round 2; it keeps 81 and lends 729.',
            'Next, round 4\u2019s deposit is 729; it keeps 72.9 and lends 656.1.',
            'Check, the chain: 1,000 \u2192 900 \u2192 810 \u2192 729 \u2192 656.1 \u2014 each step times 0.9, matching the ladder table.',
            'Hence: round 3\u2019s deposit is 810 and round 4\u2019s loans are 656.1.',
          ],
          answer: 'round 3 deposit = 810; round 4 loans = 656.1',
          figures: [{ caption: 'Rounds 3 and 4 of the ladder: 810 splits into loans 729 and reserve 81; 729 splits into loans 656.1 and reserve 72.9.', svg: macro2ESF3({ aria: 'Two stacked bars for ladder rounds three and four: round three\u2019s deposit 810 splitting into loans 729 plus reserve 81, and round four\u2019s deposit 729 splitting into loans 656.1 plus reserve 72.9, each reserve slice at the right end of its bar.' }) }] },
        { q: 'A system holds a reserve ratio of 20% and receives an initial deposit of 1,000. Find the deposit multiplier and the total deposits the ladder creates.',
          solution: [
            'Split, the formula: the multiplier is 1/rr, and total deposits are the initial deposit times the multiplier.',
            'Take, rr = 0.20: m = 1/0.20 = 5.',
            'Now, total deposits = 1,000 \u00d7 5 = 5,000.',
            'Next, the ledger split: reserves are 20% of 5,000 = 1,000, so loans total 4,000 \u2014 the seed returns as the reserve total.',
            'Check, the direction: a higher rr means a smaller multiplier \u2014 5 here against 10 at rr = 0.10 \u2014 because more of each deposit is held back.',
            'Hence: m = 5 and total deposits = 5,000 (reserves 1,000, loans 4,000).',
          ],
          answer: 'multiplier = 1/0.20 = 5; total deposits = 5,000 (reserves 1,000, loans 4,000)' },
        { q: 'The census reads M\u2081 = 760. Net time deposits with commercial banks add 440. Re-run the census to state M\u2083, and say what M\u2082\u2019s add of 25 does to the base.',
          solution: [
            'Split, the definitions: M\u2082 adds post-office savings to M\u2081; M\u2083 adds net time deposits with banks to M\u2081.',
            'Take, the base: M\u2081 = 760 \u2014 currency with the public, demand deposits, other deposits with the central bank.',
            'Now, M\u2083 = M\u2081 + 440 = 760 + 440 = 1,200.',
            'Next, M\u2082\u2019s add of 25 lifts the base to 785 \u2014 post-office savings only \u2014 and M\u2084\u2019s remaining post-office add of 35 lands on M\u2083 for 1,235.',
            'Check, the family: one base of 760; adds 25, 440, 35 \u2014 each measure sits on the last, never on a different base.',
            'Hence: M\u2083 = 1,200, with M\u2082 = 785 showing the 25 add on the same 760 base.',
          ],
          answer: 'M\u2083 = 760 + 440 = 1,200; M\u2082 = 785 = base 760 + post-office savings 25',
          figures: [{ caption: 'The census re-run: the base 760 under all four measures, with M\u2083 wearing the 440 add and M\u2082, M\u2084 the thin post-office adds.', svg: macro2ESF5({ aria: 'Four bars for the money measures: M1 at 760 and M2 at 785 with a thin post-office sliver, M3 at 1,200 drawn as the 760 base plus a stacked 440 add, and M4 at 1,235 as the 1,200 base plus a thin 35 sliver, with the annotation M3 equals M1 plus 440.' }) }] },
      ] },
      { level: 'L3', questions: [
        { q: 'Sum the pinned ladder (initial deposit 1,000, rr = 10%) in full: total deposits, total loans, total reserves. Justify the sum as a geometric series.',
          solution: [
            'Split, the series: deposits run 1,000, 900, 810, 729, 656.1, \u2026 \u2014 first term 1,000, ratio 0.9.',
            'Take, the sum rule: for ratio 0.9 the total is 1,000 \u00d7 1/(1 \u2212 0.9).',
            'Now, 1/(1 \u2212 0.9) = 1/0.1 = 10, so total deposits = 1,000 \u00d7 10 = 10,000.',
            'Next, split the total: reserves are 10% of every deposit, so 10% of 10,000 = 1,000; loans are the rest: 10,000 \u2212 1,000 = 9,000.',
            'Check, the ledger: 9,000 + 1,000 = 10,000 \u2014 loans plus reserves close the deposits exactly.',
            'Hence: total deposits 10,000, total loans 9,000, total reserves 1,000 \u2014 the geometric sum with multiplier 1/0.10 = 10.',
          ],
          answer: 'total deposits 10,000; loans 9,000; reserves 1,000 \u2014 the multiplier 1/0.10 = 10 prices the geometric sum',
          figures: [{ caption: 'The ladder\u2019s sum: five deposit bars in geometric decay \u2014 1,000, 900, 810, 729, 656.1 \u2014 with the total chip at 10,000.', svg: macro2ESF1({ aria: 'Five vertical bars in geometric decay labelled 1,000, 900, 810, 729 and 656.1 for rounds one to five, each bar shorter than the last, with a chip reading sum = 10,000.' }) }] },
        { q: 'A system with an initial deposit of 1,000 holds a reserve ratio of 12.5%. Find the deposit multiplier and the total deposits at the ladder\u2019s end.',
          solution: [
            'Split, the formula: m = 1/rr with rr = 0.125.',
            'Take, the reciprocal: 1/0.125 = 8 \u2014 twelve and a half percent is one-eighth.',
            'Now, total deposits = 1,000 \u00d7 8 = 8,000.',
            'Next, the ledger split: reserves are 12.5% of 8,000 = 1,000; loans total 7,000.',
            'Check, the family of drills: rr 10% \u2192 10 and 10,000; rr 12.5% \u2192 8 and 8,000; rr 20% \u2192 5 and 5,000 \u2014 the multiplier rises as rr falls.',
            'Hence: m = 8 and total deposits = 8,000 (reserves 1,000, loans 7,000).',
          ],
          answer: 'm = 1/0.125 = 8; total deposits = 8,000 (reserves 1,000, loans 7,000)',
          figures: [{ caption: 'The multiplier runs both ways: rr 12.5% gives 8 and 8,000; rr 20% gives 5 and 5,000.', svg: macro2ESF4({ aria: 'Two chips showing the reverse multiplier drills: reserve ratio 12.5 percent giving multiplier 8 and deposits 8,000, and reserve ratio 20 percent giving multiplier 5 and deposits 5,000, with the rule deposits equal 1,000 times 1 over rr.' }) }] },
        { q: 'A government perpetuity pays a coupon of 10 forever. Price it at interest rates of 10% and 12.5%, and state the law the two prices display.',
          solution: [
            'Split, the pricing rule: a perpetuity\u2019s price is the coupon divided by the rate.',
            'Take, r = 10%: price = 10/0.10 = 100.',
            'Now, r = 12.5%: price = 10/0.125 = 80.',
            'Next, read the law: the rate rose from 10 to 12.5 and the price fell from 100 to 80 \u2014 price and rate move inversely.',
            'Check, the product: 100 \u00d7 0.10 = 10 and 80 \u00d7 0.125 = 10 \u2014 price times rate always returns the coupon.',
            'Hence: prices 100 and 80 \u2014 the bond-price law, inverse movement with the product pinned at the coupon.',
          ],
          answer: '10/0.10 = 100 at 10%; 10/0.125 = 80 at 12.5% \u2014 price and rate move inversely, price \u00d7 rate = coupon' },
      ] },
      { level: 'L4', questions: [
        { q: 'With cash-drain ratio cr = 0.2 and reserve ratio rr = 0.1, compute the refined multiplier and the money supply from high-powered money H = 1,000, and compare with the no-drain ceiling.',
          solution: [
            'Split, the formula: the refined multiplier is (1 + cr)/(cr + rr) \u2014 lesson 2.1\u2019s refinement, re-walked here.',
            'Take, the numerator: 1 + cr = 1.2; the denominator: cr + rr = 0.3.',
            'Now, m = 1.2/0.3 = 4.',
            'Next, the money supply: M = m \u00d7 H = 4 \u00d7 1,000 = 4,000.',
            'Check, against the ceiling: without the drain, m = 1/0.1 = 10 and M = 10,000 \u2014 the drain cuts the multiplier from 10 to 4 and M from 10,000 to 4,000.',
            'Hence: refined multiplier 4; M = 4,000 from H = 1,000 \u2014 the drain bites.',
          ],
          answer: 'm = 1.2/0.3 = 4; M = 4 \u00d7 1,000 = 4,000 (against the no-drain 10 and 10,000)',
          figures: [{ caption: 'The leakage comparison: multiplier 10 and M 10,000 without the drain; multiplier 4 and M 4,000 with cr = 0.2.', svg: macro2ESF2({ aria: 'Two horizontal comparison bars on one scale: the no cash drain bar reaching multiplier 10 and money supply 10,000, and the shorter cr 0.2 drain bar reaching multiplier 4 and money supply 4,000, showing the cash drain halving the multiplier.' }) }] },
        { q: 'The pinned LM pairs are (2000, 0), (2200, 2), (2400, 4) and (2600, 6). State the slope and read the interest rate at income Y = 2,400.',
          solution: [
            'Split, the pairs: each 200 of income adds 2 to the interest rate.',
            'Take, the slope: 2/200 = 0.01 \u2014 the LM\u2019s pinned slope.',
            'Now, walk the rungs: from (2000, 0), two rungs of 200 land on income 2,400.',
            'Next, the pair itself: (2400, 4) \u2014 the model reads r = 4 at Y = 2,400.',
            'Check, the family: (2200, 2) and (2600, 6) sit one rung either side \u2014 one line of slope 0.01 through all four pairs.',
            'Hence: slope 0.01; at Y = 2,400 the pinned LM gives r = 4.',
          ],
          answer: 'slope = 2/200 = 0.01; at Y = 2,400, r = 4',
          figures: [{ caption: 'The pinned LM line: four pairs from (2000, 0) to (2600, 6) at slope 0.01, with the drill\u2019s point (2400, 4) ringed.', svg: macro2ESF6({ aria: 'A small graph of the LM line rising left to right through four marked pairs (2000, 0), (2200, 2), (2400, 4) and (2600, 6), with the point (2400, 4) circled and a chip reading Y = 2,400 gives r = 4.' }) }] },
        { q: 'A corridor sets the SDF at repo \u2212 25 bp and the MSF at repo + 25 bp. State the corridor\u2019s width and the role of its two edges.',
          solution: [
            'Split, the edges: the SDF is the deposit facility 25 bp below repo; the MSF is the marginal standing facility 25 bp above repo.',
            'Take, the width: (repo + 25) \u2212 (repo \u2212 25) = 50 bp.',
            'Now, the floor: a bank with a temporary surplus will not lend below the SDF rate \u2014 depositing with the central bank pays more \u2014 so repo \u2212 25 bp floors the call rate.',
            'Next, the ceiling: a bank in temporary need will not borrow above the MSF rate, so repo + 25 bp caps it.',
            'Check, the function: this is the lender of last resort in everyday clothes \u2014 the standing facilities of the five-function map.',
            'Hence: the corridor is 50 bp wide, with the SDF flooring and the MSF capping the money-market rate around repo.',
          ],
          answer: 'width = 50 bp; SDF (repo \u2212 25 bp) floors the call rate, MSF (repo + 25 bp) caps it' },
      ] },
      { level: 'L5', questions: [
        { q: 'Explain why the credit-creation ladder\u2019s sum is geometric rather than arithmetic, and what property of the ratio 0.9 makes the infinite ladder sum finite.',
          solution: [
            'Setup: the question is about the ladder\u2019s shape, not its total.',
            'Now, each round\u2019s deposit is not the last deposit plus a fixed rung \u2014 it is the last deposit times 0.9, because the reserve ratio takes a constant fraction of the whole.',
            'So, multiplicative repetition makes the series geometric: 1,000, 900, 810, 729, 656.1, each term 0.9 of the one before.',
            'Next, finiteness: a geometric series with ratio 0.9 sums to first term over (1 \u2212 0.9) precisely because 0.9 < 1 \u2014 the rungs shrink fast enough for the infinite tail to add to a finite sum.',
            'Check, the contrast: an arithmetic ladder that added a constant 900 each round would run to infinity \u2014 no brake, no total.',
            'Hence: constant fractional retention makes the ladder geometric, and ratio 0.9 < 1 makes its infinite sum finite at 1,000/(1 \u2212 0.9) = 10,000.',
          ],
          answer: 'each round multiplies by 0.9 (constant fractional retention), so the series is geometric; ratio 0.9 < 1 gives the finite sum 1,000/(1 \u2212 0.9) = 10,000' },
        { q: 'Match each of the central bank\u2019s five functions to a real operation: note issue; banker to the government; bankers\u2019 bank with lender of last resort; custodian of forex reserves; controller of credit.',
          solution: [
            'Setup: five functions, five operations \u2014 match each to where it actually happens.',
            'Now, note issue: the printing and minting of currency \u2014 only the central bank\u2019s signature legalises a note.',
            'So, banker to the government: the treasury\u2019s accounts, receipts and payments run through the central bank, which also services the public debt.',
            'Next, bankers\u2019 bank with lender of last resort: banks keep reserves and clear payments through it daily, and in a crisis it lends against collateral when the market will not.',
            'Check, the remaining pair: custodian of forex reserves \u2014 holding and managing the foreign currency and gold war-chest; controller of credit \u2014 the CRR and SLR requirements, OMO purchases and sales, and the policy-rate corridor of lesson 2.4.',
            'Hence: printing, treasury accounts, reserves-and-rescue, the forex war-chest and the credit levers \u2014 five functions, five operations.',
          ],
          answer: 'note issue \u2014 currency printing; government\u2019s banker \u2014 treasury accounts and debt service; bankers\u2019 bank and lender of last resort \u2014 reserves, clearing, crisis lending; forex custodian \u2014 the reserves war-chest; controller of credit \u2014 CRR, SLR, OMO, the corridor' },
      ] },
      { level: 'L6', questions: [
        { q: 'For each of the four review witnesses \u2014 the M-census, the bond-price law, the LM pairs, the corridor \u2014 name the exam question it answers and the structure to answer with.',
          solution: [
            'Setup: the witnesses are structures, not stray numbers \u2014 each maps to one recurring exam question.',
            'Now, the census: \u201cdistinguish the measures of money\u201d \u2014 answer with the base-plus-adds structure: base 760, adds 25, 440 and 35, standing at 785, 1,200 and 1,235.',
            'So, the bond law: \u201cwhat happens to bond prices when the rate rises?\u201d \u2014 answer with the inverse movement and the constant product: prices 100, 80, 125, 200 for a coupon of 10.',
            'Next, the LM pairs: \u201cfind the money-market equilibrium at a given income\u201d \u2014 answer with the slope 0.01 and the pairs through (2400, 4).',
            'Check, the corridor: \u201chow is the call rate kept inside a band?\u201d \u2014 answer with the SDF floor and the MSF ceiling, 25 bp each side of repo.',
            'Hence: census to the measures question, bond law to inverse pricing, LM pairs to equilibrium, corridor to the band \u2014 four structures, one page.',
          ],
          answer: 'census \u2192 the measures question (base-plus-adds 760/25/440/35); bond law \u2192 inverse pricing (price \u00d7 rate = coupon); LM pairs \u2192 equilibrium at slope 0.01; corridor \u2192 the 50 bp band around repo' },
        { q: 'The chapter closes with money\u2019s supply side built. State what the next chapter\u2019s examination of demand \u2014 the Keynesian cross \u2014 will add, and why the money machinery you now hold is the other half of its central question.',
          solution: [
            'Setup: this chapter built money\u2019s plumbing \u2014 functions, measures, money demand, the rate ladder, credit creation, the central bank.',
            'Now, the Keynesian cross examines the demand side: how planned spending determines national income, with the spending multiplier doing to income what the deposit multiplier did to deposits.',
            'So, the two halves meet in one market: the LM side \u2014 this chapter\u2019s money market, priced by the census, the bond law and the pairs \u2014 needs the goods side to close the general equilibrium.',
            'Next, the credit machinery matters there too: the interest rate the corridor and the LM line pin is the price that steers investment, one of the cross\u2019s demand components.',
            'Check, the doorway: without money\u2019s supply side there is no rate to steer by; without the demand side there is no income for the LM pairs to price against.',
            'Hence: the cross adds demand to this chapter\u2019s supply of money \u2014 the doorway this synthesis leaves open.',
          ],
          answer: 'the Keynesian cross adds the demand side \u2014 planned spending determining income \u2014 and meets this chapter\u2019s money machinery at the interest rate that steers investment and the LM side of equilibrium' },
      ] },
    ] },
  ],
}


export const chapter2: Chapter = {
  number: 2,
  slug: 'money-and-the-economy-first',
  title: 'Money and the Economy: The Macro View',
  summary:
    'Money\u2019s measures M1-M3 with the multiplier seed; the money-demand register — the transactions-precautionary-speculative trio; the IS-LM book\u2019s groundwork told; and the central bank\u2019s rate ladder previewed for the monetary-economics book\u2019s deep side.',
  status: 'complete',
  lessons: [lessonMacro201, lessonMacro202, lessonMacro203, lessonMacro204, lessonMacro205],
}
