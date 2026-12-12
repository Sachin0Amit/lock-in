import type { Lesson } from '../../../src/data/library/types'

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
