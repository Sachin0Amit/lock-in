import type { Lesson } from '../../../src/data/library/types'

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
