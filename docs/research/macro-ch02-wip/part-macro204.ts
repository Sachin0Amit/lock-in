import type { Lesson } from '../../../src/data/library/types'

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
