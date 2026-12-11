import type { Lesson } from '../../../src/data/library/types'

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
