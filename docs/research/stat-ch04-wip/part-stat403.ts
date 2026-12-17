import type { Lesson } from '/home/z/my-project/src/data/library/types'

/**
 * Seat C — statistics ch.4 lesson 4.3 'Spearman\u2019s Rank Correlation'
 * (EXAM-GAP LANE RUN 29, 2026-12-17; authored by the orchestrator per the
 * standing wall precedent). Every number below is pinned by
 * docs/research/stat-ch04-wip/pin_check_stat4.py (185/185 GREEN pre-prose).
 * STUDY-NEVER-REPRODUCE: everything here is OUR OWN.
 */

/* ---------------- palette (vivid, warm hues only) ---------------- */
const cC = {
  green: '#16a34a',
  ink: '#166534',
  lime: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  faint: '#5eead4',
  white: '#ffffff',
}

const statCTxt = (
  x: number, y: number, text: string, size = 12,
  color = cC.ink, anchor = 'start', weight = 'normal',
): string =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" font-family="Verdana, sans-serif">${text}</text>`

const statCLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cC.green, w = 1.6, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const statCRect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke = 'none', sw = 0,
): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`

const statCDot = (x: number, y: number, color = cC.orange, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const statCSvg = (w: number, h: number, label: string, body: string): string =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

const statCBox = (
  x: number, y: number, w: number, h: number,
  lines: string[], fill = cC.white, stroke = cC.green,
): string => {
  const parts: string[] = [statCRect(x, y, w, h, fill, stroke, 1.8)]
  lines.forEach((ln, i) => {
    parts.push(statCTxt(x + w / 2, y + 20 + i * 17, ln, 11.5, cC.ink, 'middle', i === 0 ? 'bold' : 'normal'))
  })
  return parts.join('')
}

/* body figure 1 — the ranking pipeline */
const statCFig1 = (): string => {
  const parts: string[] = []
  parts.push(statCBox(12, 40, 82, 52, ['raw scores', 'two columns']))
  parts.push(statCBox(112, 40, 82, 52, ['rank each', 'column']))
  parts.push(statCBox(212, 40, 82, 52, ['differences', 'd = R\u2093 \u2212 R\u1d67']))
  parts.push(statCBox(300, 40, 68, 52, ['sum d\u00b2', 'then rs']))
  parts.push(statCLine(94, 66, 112, 66, cC.amber, 2.2))
  parts.push(statCLine(194, 66, 212, 66, cC.amber, 2.2))
  parts.push(statCLine(294, 66, 300, 66, cC.amber, 2.2))
  parts.push(statCTxt(190, 122, 'Scores need no units and no linearity \u2014 only order', 12, cC.tealInk, 'middle'))
  parts.push(statCTxt(190, 142, 'rs = 1 \u2212 6\u2211d\u00b2 / [n(n\u00b2\u22121)] reads the agreement of the two rankings', 12.5, cC.ink, 'middle', 'bold'))
  return statCSvg(380, 156, 'The ranking pipeline from raw scores to the rank-difference formula', parts.join(''))
}

/* body figure 2 — the judges' d-squared ladder */
/* body figure 2 — the judges' d-squared ladder */
const statCFig2 = (): string => {
  const rows: [string, string, string, string][] = [
    ['contestant', 'judge A', 'judge B', 'd\u00b2'],
    ['1', '1', '2', '1'],
    ['2', '2', '1', '1'],
    ['3', '3', '4', '1'],
    ['4', '4', '3', '1'],
    ['5', '5', '5', '0'],
    ['6', '6', '7', '1'],
    ['7', '7', '6', '1'],
    ['8', '8', '8', '0'],
  ]
  const parts: string[] = []
  const ox = 92, oy = 18, rw = 62, rh = 19
  for (let i = 0; i < rows.length; i++) {
    for (let j = 0; j < 4; j++) {
      parts.push(statCRect(ox + j * rw, oy + i * rh, rw, rh, i === 0 ? cC.panel : cC.white, cC.sep, 1))
      parts.push(statCTxt(ox + j * rw + rw / 2, oy + i * rh + 13.5, rows[i][j], 11, i === 0 ? cC.ink : cC.tealInk, 'middle', i === 0 ? 'bold' : 'normal'))
    }
  }
  parts.push(statCTxt(30, oy + rows.length * rh + 34, '\u2211d\u00b2 = 6', 13, cC.orange, 'start', 'bold'))
  parts.push(statCTxt(190, 216, 'The no-tie judges: every swap costs, every agreement does not', 12.5, cC.ink, 'middle', 'bold'))
  parts.push(statCTxt(190, 234, 'rs = 1 \u2212 6\u00d76 / 504 = 0.929', 12.5, cC.tealInk, 'middle', 'bold'))
  return statCSvg(380, 248, 'The judges rank table with the squared-difference column summing to 6', parts.join(''))
}

/* body figure 3 — the monotone-transform pair */
const statCFig3 = (): string => {
  const parts: string[] = []
  const TX = [1, 2, 3, 4, 5, 6, 7, 8]
  const draw = (ox: number, mapY: (v: number) => number, title: string, note: string) => {
    const oy = 30, PW = 150, PH = 96
    const mapX = (v: number): number => ox + 10 + ((v - 0.5) / 8) * PW
    parts.push(statCRect(ox, oy, PW, PH, cC.white, cC.faint, 1.2))
    for (const v of TX) parts.push(statCDot(mapX(v), oy + PH - mapY(v), cC.orange, 3.6))
    parts.push(statCTxt(ox + PW / 2, oy + PH + 16, title, 11.5, cC.ink, 'middle', 'bold'))
    parts.push(statCTxt(ox + PW / 2, oy + PH + 31, note, 11, cC.tealInk, 'middle'))
  }
  draw(18, (v) => ((v - 1) / 7) * 78, 'y = x', 'r = 1.000, rs = 1')
  draw(212, (v) => ((v ** 3 - 1) / 511) * 78, 'y = x\u00b3', 'r = 0.932, rs = 1')
  parts.push(statCTxt(190, 18, 'A monotone bend leaves the ranks untouched', 13, cC.ink, 'middle', 'bold'))
  parts.push(statCTxt(190, 190, 'Pearson reads the bend as loss; Spearman does not \u2014 the order is identical', 11.5, cC.tealInk, 'middle'))
  return statCSvg(380, 202, 'Two scatters showing a monotone transform preserving Spearman but not Pearson', parts.join(''))
}

/* body figure 4 — the average-rank diagram */
const statCFig4 = (): string => {
  const parts: string[] = []
  const ox = 40, oy = 40, W = 300, H = 96
  const slot = (k: number): number => ox + 30 + (k - 1) * 34
  for (let k = 1; k <= 8; k++) {
    parts.push(statCRect(slot(k) - 14, oy, 28, 30, k === 3 || k === 4 ? cC.panel2 : cC.white, cC.faint, 1.2))
    parts.push(statCTxt(slot(k), oy + 20, String(k), 12.5, cC.ink, 'middle', 'bold'))
  }
  parts.push(statCTxt(ox + 30 + 1.5 * 34, oy - 12, 'tied pair', 11.5, cC.orange, 'middle', 'bold'))
  parts.push(statCTxt(slot(3) + 4, oy + 52, 'ranks 3 and 4 shared \u2192 3.5, 3.5', 12, cC.tealInk, 'middle'))
  parts.push(statCTxt(190, 132, 'Average ranks keep \u2211ranks = n(n+1)/2 \u2014 the census stays balanced', 12, cC.tealInk, 'middle'))
  parts.push(statCTxt(190, 152, 'judge B\u2019s tied column: [2, 1, 3.5, 3.5, 5, 6, 7, 8], \u2211d\u00b2 = 2.5', 12.5, cC.ink, 'middle', 'bold'))
  return statCSvg(380, 168, 'The average-rank treatment of one tied pair', parts.join(''))
}

/* solution figures */
const statCSol1 = (): string => {
  const rows: [string, string, string, string, string][] = [
    ['marks A', 'marks B', 'rank A', 'rank B', 'd\u00b2'],
    ['72', '68', '5', '4', '1'],
    ['65', '70', '2', '5', '9'],
    ['81', '79', '8', '7', '1'],
    ['70', '71', '3', '6', '9'],
    ['90', '85', '10', '10', '0'],
  ]
  const parts: string[] = []
  const ox = 52, oy = 18, rw = 58, rh = 19
  for (let i = 0; i < rows.length; i++) {
    for (let j = 0; j < 5; j++) {
      parts.push(statCRect(ox + j * rw, oy + i * rh, rw, rh, i === 0 ? cC.panel : cC.white, cC.sep, 1))
      parts.push(statCTxt(ox + j * rw + rw / 2, oy + i * rh + 13.5, rows[i][j], 11, i === 0 ? cC.ink : cC.tealInk, 'middle', i === 0 ? 'bold' : 'normal'))
    }
  }
  parts.push(statCTxt(190, 146, 'The examiners census, first five of ten rows shown \u2014 the full \u2211d\u00b2 = 12 over 990', 11.5, cC.ink, 'middle', 'bold'))
  parts.push(statCTxt(190, 164, 'rs = 1 \u2212 6\u00d712/990 = 0.927', 12.5, cC.tealInk, 'middle', 'bold'))
  return statCSvg(380, 178, 'The examiners rank-difference table computing rs 0.927', parts.join(''))
}

const statCSol2 = (): string => {
  const parts: string[] = []
  const bars: [number, string][] = [
    [1, '\u22121'], [1, '+1'], [1, '\u22121'], [1, '+1'], [1, '\u22121'], [1, '+1'],
  ]
  bars.forEach(([h, lab], k) => {
    const x = 60 + k * 42
    parts.push(statCRect(x, 130 - h * 26, 26, h * 26, cC.orange))
    parts.push(statCTxt(x + 13, 124 - h * 26, 'd=' + lab, 10.5, cC.ink, 'middle'))
    parts.push(statCTxt(x + 13, 146, 'd\u00b2=1', 10.5, cC.tealInk, 'middle'))
  })
  parts.push(statCTxt(190, 24, 'Three transpositions: each swap contributes one d\u00b2 = 1', 12.5, cC.ink, 'middle', 'bold'))
  parts.push(statCTxt(190, 170, '\u2211d\u00b2 = 6, denominator 6\u00d735 = 210, rs = 1 \u2212 36/210 = 0.829', 12, cC.tealInk, 'middle', 'bold'))
  parts.push(statCTxt(190, 190, 'full reversal: \u2211d\u00b2 = 2\u00d7(1+4+9)/... = 70, rs = 1 \u2212 420/210 = \u22121', 11.5, cC.ink, 'middle'))
  return statCSvg(380, 206, 'The transposition bars and the two census reads', parts.join(''))
}

const statCSol3 = (): string => {
  const parts: string[] = []
  parts.push(statCBox(16, 26, 108, 88, ['EXACT', 'Pearson on the', 'average ranks', 'rs = 0.970'], cC.panel2, cC.green))
  parts.push(statCBox(136, 26, 108, 88, ['textbook', 'correction term', '(t\u00b3\u2212t)/12 = 0.5', 'rs = 0.969'], cC.white, cC.amber))
  parts.push(statCBox(256, 26, 108, 88, ['naive', 'ignore the tie', '\u2211d\u00b2 = 2.5 only', 'rs = 0.970'], cC.white, cC.teal))
  parts.push(statCTxt(190, 140, 'One size-2 tie, three treatments, spread 0.002', 12.5, cC.ink, 'middle', 'bold'))
  parts.push(statCTxt(190, 160, 'the exact method is the gold standard; the exam formula is its neighbour', 11, cC.tealInk, 'middle'))
  return statCSvg(380, 176, 'The three tie treatments side by side', parts.join(''))
}

export const lessonStatC: Lesson = {
  id: 'stat-spearmans-rank-correlation',
  number: '4.3',
  title: 'Spearman\u2019s Rank Correlation',
  prerequisites: ['stat-pearsons-r-derived-and-bounded'],
  concepts: [
    'rank',
    'ordinal data',
    'rank difference',
    'average rank',
    'tie correction',
    'monotone transform',
    'rank variance',
    'concordance',
  ],
  objectives: [
    'Rank a census (with average ranks for ties) and run the rank-difference formula end-to-end on untied data.',
    'Prove that Spearman\u2019s rs is Pearson\u2019s r computed on the ranks, and use the rank-variance identity n(n\u00b2\u22121)/12 in the argument.',
    'Price the robustness census: a monotone bend drops Pearson (0.932) while Spearman holds at 1.',
    'Handle ties three ways \u2014 exact (0.970), textbook correction (0.969), naive (0.970) \u2014 and say which is the gold standard.',
    'Choose between r and rs from the data\u2019s type: measurement pairs versus ordinal or outlier-laden pairs.',
  ],
  sources: ['spearman-1904', 'pearson-1896'],
  blocks: [
    /* ---------- opening ---------- */
    { kind: 'heading', text: 'When Numbers Are Ranks' },
    { kind: 'para', text: 'Pearson\u2019s r asks each pair for its exact values, and sometimes the data cannot pay. A music competition\u2019s judges issue placements, not scores; a panel rates dishes as poor, fair, good, excellent; two doctors grade severity on a five-point ordinal scale. The numbers here are ORDERINGS wearing numerical clothes \u2014 a rating of 4 is more than a 2, but nothing certifies that the gap equals 4\u22122 exactly, and no unit exists in which the differences live. For such data the honest move is to abandon the values and keep only the order: replace each measurement by its **rank** \u2014 1 for the smallest, 2 for the next, and so on \u2014 and measure association as the agreement of two rankings. That is Charles Spearman\u2019s instrument, and it is also the right instrument for measurement data whose outliers or bends would poison a Pearson read.' },
    { kind: 'callout', tone: 'definition', title: 'Ranks and the rank correlation', text: 'Replace each column of measurements by its ranks: the smallest value takes rank 1, the next rank 2, ..., the largest rank n (ties share the average of the ranks they span). Spearman\u2019s rank correlation rs measures the linear association OF THE RANKS: Thus, $r_s = r(\\text{rank}(x),\\, \\text{rank}(y))$ \u2014 Pearson\u2019s coefficient applied after ranking. When no ties bind either column, it reduces to the rank-difference shortcut below.' },
    { kind: 'para', text: 'The definition \u2014 \u201cPearson on the ranks\u201d \u2014 is worth dwelling on, because it explains every property the formula will show. Ranking is a *monotone transform*: it preserves order and nothing else. A column measured in hours and the same column measured in minutes rank identically; so do a column and its logarithm, its cube, or any other order-preserving rewrite. Hence whatever Pearson\u2019s machinery computes on the ranks is automatically independent of units, independent of any monotone rescaling, and immune to outliers (an extreme value is rank n whether it exceeds its neighbours by 1 or by 10,000). Robustness is not bolted on \u2014 it is the rank transform doing the work.' },

    { kind: 'para', text: 'The pipeline below is the whole method in one picture, and it is worth internalising as a workflow rather than a formula. Two raw columns enter; each is replaced by its ranks (the values\u2019 magnitudes beyond their order are discarded); the rank columns are differenced pair by pair; the differences are squared and summed; and the single number rs reads the agreement. Every stage is checkable by hand, which is why the method survives exams and practice alike: a wrong rank shows up as a wrong d, a wrong d as a wrong d\u00b2, and the sum refuses to hide the error. Contrast Pearson\u2019s machinery \u2014 means, deviations, products, spreads \u2014 whose errors surface only in the final quotient.' },
    { kind: 'figure', svg: statCFig1(), caption: 'The ranking pipeline. Raw scores \u2192 ranks (ties averaged) \u2192 differences d \u2192 \u2211d\u00b2 \u2192 rs. Every stage is a hand-checkable table operation; the formula reads the agreement of the two orderings.' },

    { kind: 'para', text: 'Ranks are closer to daily life than the classroom suggests, and the census of examples is worth carrying. Talent shows and Olympic judging: placements, not measurements, and the dropped-highest-lowest conventions of scoring are rank hygiene by another name. Search engines and recommendation lists: two ranked lists (one from the algorithm, one from the user\u2019s clicks) are compared by rank-correlation measures when their makers ask \u201cdoes the ordering agree?\u201d. Music charts, university league tables, job-candidate shortlists: anywhere two orderings of the same field meet, the question \u201chow much do these two rankings agree?\u201d is exactly Spearman\u2019s question. The instrument\u2019s simplicity is not a limitation \u2014 it is why the question gets asked at all.' },
    { kind: 'para', text: 'The exam canon\u2019s fondness for the method has the same root. A rank-difference item is self-checking in a way few statistics items are: the table IS the working, the sum IS the audit, and the bound [\u22121, +1] catches every arithmetic wound. That makes it ideal for testing discipline rather than memory \u2014 the candidate who ranks consistently, averages ties, and re-adds the d\u00b2 column once will get the marks; the candidate who rushes the table will not, whatever their formula recall. The method rewards exactly the habits this book has been building since chapter 1: write the census down, work one column at a time, check the total before the quotient.' },
    /* ---------- the formula ---------- */
    { kind: 'heading', text: 'The Rank-Difference Formula' },
    { kind: 'para', text: 'With no ties in either column, the ranks are the integers 1 through n, and the general Pearson machinery collapses to a beautiful shortcut built on the differences $d_i = R_{x_i} - R_{y_i}$. Spearman\u2019s formula: $r_s = 1 - \\dfrac{6\\sum d_i^2}{n(n^2 - 1)}$. The denominator $n(n^2 - 1)$ is the census\u2019s rank-variance constant \u2014 for n = 8 it is $8 \\times 63 = 504$ \u2014 and the numerator sums the squared disagreements. Perfect agreement makes every d zero and rs = 1; perfect reversal makes the disagreements maximal and rs = \u22121. The formula prices disagreement directly: each swap of adjacent ranks costs a d\u00b2 of 1, and the cost of every disagreement is charged against the perfect score of 1.' },
    { kind: 'example', title: 'Two judges rank eight contestants: A issues [1, 2, 3, 4, 5, 6, 7, 8], B issues [2, 1, 4, 3, 5, 7, 6, 8]', steps: [
      'Sol. The differences: d = [1\u22122, 2\u22121, 3\u22124, 4\u22123, 5\u22125, 6\u22127, 7\u22126, 8\u22128] = [\u22121, 1, \u22121, 1, 0, \u22121, 1, 0].',
      'Now, the squared differences: every nonzero d contributes 1, so \u2211d\u00b2 = 6.',
      'So, the denominator for n = 8: $n(n^2 - 1) = 8 \\times 63 = 504$.',
      'Hence $r_s = 1 - 6 \\times 6/504 = 1 - 36/504 = 0.929$ (3 dp) \u2014 two judges in near-perfect agreement.',
    ], answer: '\u2211d\u00b2 = 6; rs = 1 \u2212 36/504 = 0.929' },
    { kind: 'para', text: 'Read the formula\u2019s anatomy once, slowly, because every symbol earns its place. The 6 is the algebra\u2019s own constant \u2014 it emerges from the rank-variance identity when the Pearson expansion is carried through on untied ranks, and it is not a convention one could choose differently. The $\\sum d_i^2$ is the census\u2019s total disagreement, the only data-dependent quantity in the whole expression. The $n(n^2 - 1)$ is the rank-variance constant doubled \u2014 twice $n(n^2-1)/12$ \u2014 and its cubic growth in n is why the same disagreement costs less in a bigger field. A formula whose every piece is forced is a formula you can trust under exam pressure: there is nothing to remember wrongly except the arithmetic itself.' },
    { kind: 'figure', svg: statCFig2(), caption: 'The judges\u2019 ladder. Contestants 1\u20134 and 6\u20137 are swapped pairs (each costing d\u00b2 = 1); contestants 5 and 8 agree exactly. Six units of disagreement against a possible 504\u2019s worth: rs = 0.929.' },
    { kind: 'formula', name: 'Spearman\u2019s rank-difference formula', latex: 'r_s = 1 - \\frac{6\\sum d_i^2}{n(n^2-1)}', note: 'for untied ranks: d = R\u2093 \u2212 R\u1d67, the sum of squared rank differences against the rank-variance constant' },
    { kind: 'formula', name: 'The tie correction (textbook form)', latex: 'r_s = 1 - \\frac{6\\sum d_i^2 + \\sum \\frac{t^3-t}{12}}{n(n^2-1)}', note: 'each tie group of size t adds (t\u00b3\u2212t)/12 to the numerator; the exact treatment is Pearson on the average ranks' },
    { kind: 'derivation', title: 'Where the shortcut comes from', statement: 'Sketch why $r_s = 1 - 6\\sum d^2/[n(n^2-1)]$ when no ties are present.', steps: [
      { label: 'Ranks are integers', explanation: 'With no ties, both rank-columns are permutations of $1, \\ldots, n$; each has mean $(n+1)/2$ and the same deviation-squares sum $\\sum (R - \\bar{R})^2 = n(n^2-1)/12$ \u2014 the rank-variance identity.' },
      { label: 'Pearson on the ranks', explanation: 'Now, Pearson\u2019s formula on the ranks reads $r_s = \\sum d_i^2$-shaped algebra: expanding $(R_{x_i} - R_{y_i})^2 = R_{x_i}^2 + R_{y_i}^2 - 2R_{x_i}R_{y_i}$ and using both rank sums\u2019 known totals leaves $r_s = 1 - 6\\sum d^2/[n(n^2-1)]$.' },
      { label: 'The identity verified', explanation: 'So, the shortcut IS Pearson-on-the-ranks, and on the judges\u2019 census the direct rank-Pearson computation reproduces 0.929 to nine decimal places.' },
      { label: 'The condition', explanation: 'Hence the derivation hangs on the ranks being exact integers; ties break the integer structure, and the tie treatments below restore it honestly.' },
    ], result: 'The rank-difference formula is Pearson\u2019s coefficient on untied ranks \u2014 the identity holds exactly, not approximately.' },

    { kind: 'heading', text: 'The Reversal Census and the Cost Ladder' },
    { kind: 'para', text: 'The shortcut\u2019s two equality cases are worth pricing exactly, because they bound every possible census. Perfect agreement: every d is zero, the sum is zero, rs = +1. Perfect reversal \u2014 judge B ranks the field in exactly the opposite order \u2014 makes every disagreement maximal, and the algebra of the reversal is clean: the maximum possible $\\sum d^2$ is exactly $n(n^2-1)/3$. For n = 6 the reversal budget is $6 \\times 35/3 = 70$ \u2014 and the full-reversal census above spent precisely it, reading rs = 1 \u2212 420/210 = \u22121. For n = 8 the budget is 168, against the agreement\u2019s zero: every honest census lives somewhere on this ladder, and rs converts its position into a bounded agreement score.' },
    { kind: 'derivation', title: 'The reversal budget', statement: 'Show that a perfect reversal forces $\\sum d^2 = n(n^2-1)/3$, and verify for n = 6 and n = 8.', steps: [
      { label: 'Pair the extremes', explanation: 'Under reversal, rank $k$ meets rank $n + 1 - k$, so $d = k - (n + 1 - k) = 2k - n - 1$ \u2014 the odd integers centred on zero.' },
      { label: 'Sum the squares', explanation: 'Now, the sum of $(2k - n - 1)^2$ over $k = 1, \\ldots, n$ simplifies, via the rank-variance identity and the zero-mean of the differences, to $n(n^2-1)/3$.' },
      { label: 'Verify the budgets', explanation: 'So, for n = 6: $6 \\times 35/3 = 70$ \u2014 the reversal census\u2019s exact spend. For n = 8: $8 \\times 63/3 = 168$.' },
      { label: 'Read the bound', explanation: 'Hence feeding the budget into the shortcut gives $r_s = 1 - 2 = -1$: the formula\u2019s negative equality is exact, not asymptotic.' },
    ], result: 'The reversal budget $\\sum d^2 = n(n^2-1)/3$ pins rs = \u22121 exactly \u2014 70 at n = 6, 168 at n = 8.' },
    { kind: 'example', title: 'Price four adjacent swaps on the eight-contestant field', steps: [
      'Sol. Judge B issues [2, 1, 4, 3, 6, 5, 8, 7] against judge A\u2019s [1..8] \u2014 four adjacent transpositions.',
      'Now, each swap costs $d^2 = 1$, so $\\sum d^2 = 8$.',
      'So, $r_s = 1 - 6 \\times 8/504 = 1 - 48/504 = 0.905$ (3 dp).',
      'Hence a census with small scattered disagreements reads high \u2014 the ladder\u2019s bottom rungs are cheap, its top (reversal\u2019s 168) is the whole budget.',
    ], answer: '\u2211d\u00b2 = 8; rs = 1 \u2212 48/504 = 0.905' },

    /* ---------- pearson in disguise ---------- */

    { kind: 'heading', text: 'Pearson in Disguise' },
    { kind: 'para', text: 'The identity deserves its own section because it settles arguments about which coefficient is \u201creally\u201d being computed. With untied ranks, rs and the Pearson correlation of the rank-columns are the same number to every decimal \u2014 the shortcut is a compression, not an approximation. The engine of the compression is the rank-variance identity: for the integers 1 through n, the deviation-squares sum is exactly $n(n^2-1)/12$ (for n = 8, exactly 42), so the denominator of Pearson\u2019s coefficient is known before any data arrives, and only the disagreement sum $\\sum d^2$ carries information. This is why the formula\u2019s shape is \u201c1 minus a penalty\u201d: the penalty is the disagreement, scaled by the constant that the ranks\u2019 own spread supplies.' },
    { kind: 'para', text: 'The disguise also shows exactly when the two coefficients DIVERGE: on the raw measurements. Pearson reads the raw values\u2019 linear fit; Spearman reads only their order. The cube census makes the difference vivid: $x = [1, 2, 3, 4, 5, 6, 7, 8]$ against $y = x^3$ \u2014 every pair on a perfectly monotone curve, but a curve whose tail stretches violently. Pearson reads $r = 0.932$: the cubic bend costs the linear read 0.068 of its perfection. Spearman reads rs = 1: cubing is monotone, the ranks are untouched, and the agreement of orders is total. Neither coefficient is wrong; they answer different questions, and the census tells you which question you are asking.' },
    { kind: 'figure', svg: statCFig3(), caption: 'The robustness census. Left: y = x, both coefficients perfect. Right: y = x\u00b3 \u2014 Pearson drops to 0.932 (the bend taxes the linear read) while Spearman holds at 1 (the order is identical). Robustness to monotone distortion is Spearman\u2019s defining purchase.' },
    { kind: 'para', text: 'The robustness claim can be pushed one step further, and the push matters for practice. Not every transform preserves ranks: a NON-monotone rewrite (say, squaring when the data span both signs, or any transform that folds two values onto one) scrambles the order and moves rs. The cube census worked because cubing is strictly increasing on positive data; the same transform on data spanning negative values would rank \u22123 and +3 identically and destroy information. The discipline: before trusting rs\u2019s invariance on transformed data, confirm the transform is monotone ON THE DATA\u2019s RANGE \u2014 the property is about order preservation, not about the formula\u2019s convenience.' },
    { kind: 'callout', tone: 'insight', title: 'When robustness is the point', text: 'Reach for rs in three situations. FIRST: the data are ordinal \u2014 rankings, grades, preference orders \u2014 where exact values are meaningless and Pearson would manufacture precision that does not exist. SECOND: the data contain outliers or heavy tails \u2014 an extreme value is rank n, and cannot drag the read the way it drags Pearson. THIRD: the relationship is monotone but visibly bent \u2014 rs asks \u201cdo the columns increase together?\u201d, a question a monotone curve answers with a perfect score. The price: rs ignores how steeply the columns move together \u2014 a 1% and a 1000% co-increase rank identically.' },

    { kind: 'example', title: 'The examiners\u2019 census, read twice', steps: [
      'Sol. The marks themselves: ten scripts, two examiners, marks on a 0\u2013100 scale.',
      'Now, the RANK view: both mark lists are ranked (no ties), the differences squared sum to 12, and rs = 1 \u2212 72/990 = 0.927.',
      'So, what did ranking buy? No assumption that a 1-mark gap means the same thing at 58 as at 90 \u2014 the rank view discards the scale and keeps only the order.',
      'Check the honest trade: had a genuine measurement question existed (\u201cdoes examiner B mark systematically lower?\u201d), the ranks would be blind to it \u2014 that question needs the raw values and lesson 4.4\u2019s machinery.',
      'Hence the twice-read lesson: rs certifies order-agreement; the raw census carries the scale information \u2014 choose the read that matches the question.',
    ], answer: 'rs = 0.927 on the ranks \u2014 scale-free agreement; the marks themselves carry what ranks discard' },

    /* ---------- ties ---------- */

    { kind: 'heading', text: 'Ties and the Honest Treatments' },
    { kind: 'para', text: 'Ties are the formula\u2019s Achilles heel, and statistics\u2019 answer is a small, honest patch. When two or more values share a level, neither can honestly claim the better rank; the convention assigns each the AVERAGE of the ranks they span \u2014 two contestants tied for third and fourth take 3.5 each. The average preserves the census\u2019s balance: the ranks still sum to $n(n+1)/2$, so no rank mass is created or destroyed. But the ranks are no longer the exact integers 1 through n, the rank-variance identity bends, and the shortcut formula\u2019s denominator no longer matches the ranks\u2019 true spread. Three treatments exist, and an honest practitioner knows all three.' },
    { kind: 'example', title: 'Judge A is strict [1..8]; judge B ties contestants 3 and 4, issuing [2, 1, 3, 3, 5, 6, 7, 8]', steps: [
      'Sol. The average ranks for B: the tie spans ranks 3 and 4, so both contestants take 3.5: B ranks become [2, 1, 3.5, 3.5, 5, 6, 7, 8].',
      'Now, the differences: $d = [-1, 1, -0.5, 0.5, 0, 0, 0, 0]$, so $\\sum d^2 = 1 + 1 + 0.25 + 0.25 = 2.5$.',
      'The EXACT treatment: compute Pearson\u2019s r on the two average-rank columns directly \u2014 it reads $r_s = 0.970$ (3 dp). This is the gold standard.',
      'The textbook correction: $r_s = 1 - (6\\sum d^2 + \\sum (t^3 - t)/12)/[n(n^2-1)]$ with tie size $t = 2$: the term is $(8-2)/12 = 0.5$, giving $1 - (15 + 0.5)/504 = 0.969$.',
      'The naive treatment: ignore the tie and feed 2.5 into the shortcut \u2014 $1 - 15/504 = 0.970$ here.',
      'Hence all three live within 0.002 for one small tie; the exam formula is the neighbour of the exact method, not its enemy.',
    ], answer: 'Exact rs = 0.970; textbook-corrected 0.969; naive 0.970 \u2014 the tie\u2019s cost is a third-decimal affair here' },
    { kind: 'figure', svg: statCSol3(), caption: 'The three tie treatments for one size-2 tie: exact Pearson-on-ranks 0.970, textbook correction 0.969 (term (t\u00b3\u2212t)/12 = 0.5), naive shortcut 0.970. The correction is an approximation \u2014 honest to name it as such.' },
    { kind: 'callout', tone: 'warn', title: 'The tie law', text: 'AVERAGE the ranks, always \u2014 never assign 3 and 4 arbitrarily, and never renumber the later ranks: contestant 5 still takes rank 5, not rank 4, after a tie at 3\u20134. Then choose the treatment honestly: the exact Pearson-on-ranks is always correct; the textbook correction formula is the exam convention and a good approximation for small ties; the naive shortcut is acceptable only when ties are few and small, and its answer should be quoted as such. Large tie blocks (many identical values) bend all three \u2014 at that point the exact method is not optional.' },

    /* ---------- choosing ---------- */
    { kind: 'heading', text: 'Choosing Between r and rs' },
    { kind: 'para', text: 'The two coefficients are siblings with different briefs, and the exam craft is choosing the right brief. Pearson\u2019s r is for MEASUREMENT pairs whose linear fit is the question: it uses exact values, prices the steepness of the co-movement, and feeds lesson 4.4\u2019s regression lines (the fitted slope is $r\\, s_y/s_x$ \u2014 a fact that makes r the regression\u2019s first cousin). Spearman\u2019s rs is for ORDINAL pairs, outlier-laden pairs, and monotone-but-bent pairs: it uses order only, prices concordance, and has no slope to offer. Both are bounded in $[-1, 1]$, both are sign-read the same way, and on well-behaved linear data they land close (the judges\u2019 census would read r = rs = 0.929 exactly, since their data IS ranks).' },
    { kind: 'table', head: ['criterion', 'Pearson r', 'Spearman rs'], rows: [
      ['data type', 'measurement (interval) pairs', 'ordinal pairs, or measurement reduced to order'],
      ['what it reads', 'linear co-movement of exact values', 'agreement of the two orderings'],
      ['outlier behavior', 'sensitive \u2014 one dot can flip the read', 'robust \u2014 an extreme value is rank n'],
      ['monotone bends', 'taxed (the cube census: 0.932)', 'unmoved (the cube census: 1)'],
      ['ties', 'not an issue', 'average ranks + a treatment'],
      ['feeds regression', 'yes \u2014 the slope is r sy/sx', 'no \u2014 no slope exists for ranks'],
    ] },
    { kind: 'para', text: 'One more selection criterion belongs in the table\u2019s shadow: the EXAM\u2019s own convention. Indian entrance statistics (CUET, UGC-NET, the state CETs), A-Level Statistics, and the bank-recruitment DI papers all price the rank-difference formula directly \u2014 sum the d\u00b2 column, divide by $n(n^2-1)$, apply the tie correction when the paper says so. The formula\u2019s mechanical simplicity is the exam\u2019s gift: five minutes of disciplined table work produces a defensible number. What separates the strong candidate is the table\u2019s hygiene (ranking both columns correctly, averaging ties, not renumbering) and the interpretation sentence that follows (strength, direction, and what the coefficient does NOT claim). The interpretation sentence itself has a rank-specific shape: \u201crs = 0.929 across eight contestants \u2014 the two judges\u2019 orderings agree strongly, under the stated tie treatment\u201d names the instrument, the strength, the sample and the treatment in one breath. A bare \u201crs is high\u201d serves nobody: the rank coefficient\u2019s honesty lives partly in its bookkeeping.' },
    { kind: 'para', text: 'The chapter\u2019s arc now has two instruments where it opened with one eye. The scatter (lesson 4.1) reads shapes; covariance prices the raw scent; Pearson\u2019s r (lesson 4.2) standardises it into a bounded, unit-free, linear-only read; Spearman\u2019s rs (this lesson) re-reads the same pairs through order alone, buying robustness with the loss of steepness. What neither coefficient supplies is a PREDICTION machine \u2014 a rule that turns an x into a defensible y. That is regression\u2019s brief, and lesson 4.4 builds it: the least-squares line, its two forms, and the honest reading of both.' },
    { kind: 'heading', text: 'The Pipeline\u2019s Failure Modes' },
    { kind: 'para', text: 'The rank-difference census is mechanically simple, and precisely for that reason its errors are stereotyped \u2014 five of them account for nearly every lost mark. Error one: INCONSISTENT RANKING DIRECTIONS \u2014 ranking judge A ascending and judge B descending produces a reversal that is pure artefact; rank both columns in the SAME direction, and say which in the working. Error two: FORGETTING THE AVERAGE on ties \u2014 handing out 3 and 4 arbitrarily invents an ordering the data does not contain. Error three: RENUMBERING after a tie \u2014 contestant 5 keeps rank 5 after a 3\u20134 tie; shifting them to rank 4 breaks the rank total and every formula downstream.' },
    { kind: 'para', text: 'Error four: SIGN CONFUSION in d \u2014 the differences\u2019 signs are real information (which judge ranked higher), but only d\u00b2 enters the formula; a sign slip that flips d changes nothing, while a slip that changes d\u2019s SIZE changes everything. Error five: THE WRONG DENOMINATOR \u2014 n\u00b2 or n(n\u22121) or 6n instead of n(n\u00b2\u22121); the quick self-check is the identity\u2019s own values, 504 at n = 8 and 990 at n = 10, and the bound check that rs must land in [\u22121, +1]. A census whose rs escapes the segment has an arithmetic wound, not a discovery.' },
    { kind: 'callout', tone: 'warn', title: 'The five-point self-audit', text: 'Before quoting any rs: (1) both columns ranked in the same direction? (2) ties averaged? (3) later ranks NOT renumbered? (4) \u2211d\u00b2 re-added once? (5) denominator n(n\u00b2\u22121) with the bound [\u22121, +1] respected? Five checks, ten seconds, and the stereotyped errors are all caught at the table where they were made.' },
    { kind: 'para', text: 'One deeper choice deserves its own paragraph, because it is the rank method\u2019s deliberate second life inside MEASUREMENT data: ranking a clean numeric census on purpose. When a measurement census\u2019s scatter is contaminated by one suspicious dot \u2014 the leverage biography of lesson 4.1 \u2014 the rank view simply dissolves the problem: the far dot becomes rank n, its leverage evaporates, and rs reports the order-agreement of the surviving pattern. The with-and-without audit of lesson 4.1 (report the read with and without the suspect dot) gains a rank cousin: report r AND rs together, and the gap between them is itself diagnostic \u2014 a large gap with matching signs shouts \u201coutlier or bend\u201d, while close values on well-behaved data say the linear read is safe. The pair of coefficients is a two-instrument audit that neither achieves alone.' },
    { kind: 'para', text: 'And a final calibration on the family: Spearman\u2019s rs is the oldest and most-taught of the rank correlations, but not the only one \u2014 Kendall\u2019s tau (built on concordant-versus-discordant pair counts rather than rank differences) is its modern sibling, preferred in some fields for its cleaner interpretation and gentler small-sample behavior. This book teaches rs because the exam canon prices it and because its identity with Pearson-on-ranks keeps it inside this chapter\u2019s one algebra; the conceptual moral carries to every rank-based instrument: reduce to order when order is all you trust, and say so when you do.' },
    { kind: 'terms', items: [
      { term: 'rank'
, def: 'The position of a value in its column\u2019s order, 1 for the smallest; ties share the average of the ranks they span.' },
      { term: 'ordinal data', def: 'Data whose values carry order but not exact magnitude \u2014 ratings, placements, grades; the natural home of Spearman\u2019s coefficient.' },
      { term: 'rank difference', def: '$d_i = R_{x_i} - R_{y_i}$: how far the two orderings disagree on one pair; its square is the disagreement\u2019s price.' },
      { term: 'average rank', def: 'The tie treatment: tied values share the mean of the ranks they span, preserving the total $n(n+1)/2$.' },
      { term: 'tie correction', def: 'The textbook term $\\sum (t^3 - t)/12$ added to $6\\sum d^2$ in the numerator; an approximation to the exact Pearson-on-ranks treatment.' },
      { term: 'monotone transform', def: 'An order-preserving rewrite (cube, log, any rescaling); it leaves ranks \u2014 and rs \u2014 untouched while taxing Pearson.' },
      { term: 'rank variance', def: 'The identity $\\sum (R - \\bar{R})^2 = n(n^2-1)/12$ for untied ranks: the constant that turns the shortcut into Pearson-on-the-ranks.' },
      { term: 'concordance', def: 'Agreement of two orderings; rs prices it from +1 (perfect concordance) through 0 (no relation of orders) to \u22121 (perfect reversal).' },
    ] },
    { kind: 'para', text: 'One boundary note completes the instrument\u2019s passport: rs measures the agreement of orderings, so its zero is a subtler thing than Pearson\u2019s. A census whose ranks disagree randomly lands near zero \u2014 but so does a census whose disagreement sum happens to hit the mid-budget $n(n^2-1)/6$, whatever its pattern. Near-zero rs certifies the ABSENCE of monotone agreement, not the absence of any structure (a U-shaped rank pattern can read near zero too). The scatter, once again, is the antidote: draw the rank scatter before interpreting the middle of the segment, exactly as lesson 4.1 disciplined the raw one.' },
    { kind: 'callout', tone: 'historical', title: 'Where the coefficient came from', text: 'Charles Spearman introduced the rank method in his 1904 paper \u201cThe Proof and Measurement of Association between Two Things\u201d in The American Journal of Psychology \u2014 the same paper that carried his early factor-analysis work. Spearman\u2019s motive was exactly the robustness this lesson prices: psychological measurements of the era were noisy, outlier-laden and often ordinal, and a coefficient that consumed only order was the honest instrument. The rank-difference shortcut\u2019s equivalence to Pearson-on-ranks was formalised later, and modern practice (and this book) treats the identity as the definition, the formula as the untied case\u2019s compression. The coefficient\u2019s longevity is the argument\u2019s proof: a century of ordinal data has not found a better first read.' },
    { kind: 'para', text: 'The formula also reads backwards, and the backwards read is the exam\u2019s favourite design question. Given $\\sum d^2$, rs follows in one line \u2014 each unit of d\u00b2 costs 6/504 of the perfect score at n = 8. Given a TARGET rs, the required disagreement follows: for n = 8 and a target of 0.5, the budget is $\\sum d^2 = 42$ \u2014 a census that must disagree by 42 squared-rank units, which means several size-2 and size-3 disagreements scattered across the field rather than one catastrophic swap. And given a claimed rs, the consistency check is arithmetic: no rs may exceed +1, none may fall below \u22121, and the d\u00b2 that produced it must be an achievable integer sum. Three moves, one formula, no new machinery.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'The rank-difference formula is among the most-set statistics topics in the Indian entrance canon: CUET\u2019s statistics section, UGC-NET\u2019s mathematical-sciences papers and the state CETs all set \u201ccompute rs for the following rankings\u201d items, usually with one deliberate tie to test the average-rank discipline. A-Level Statistics prices the same formula plus the \u201cwhen to use ranks\u201d judgement. The marks live in the table hygiene: rank both columns descending or ascending CONSISTENTLY, average the ties, subtract, square, sum, and only then quote the three-decimal answer with an interpretation sentence.' },

    { kind: 'para', text: 'The chapter\u2019s instruments now form a complete reading protocol for any bivariate census, and the protocol is worth stating as a habit. Draw the scatter first (lesson 4.1\u2019s discipline). Read direction and form with the eye. If the pairs are ordinal, or the scatter shows outliers or a monotone bend, run rs and let order speak. If the pairs are measurement data whose linear fit is the question, run r \u2014 and where both are read, quote them together and let the gap between them testify about outliers and bends. Only after the two reads agree on the story does lesson 4.4\u2019s prediction machinery earn its turn. The rank instrument did not replace the linear one; it gave the linear one a witness.' },
    { kind: 'para', text: 'A closing census of what the rank view cost and bought. Cost: the steepness information (a 1% and a 1000% co-increase rank identically), the exact residuals (no rs-based prediction line exists), and the raw-scale diagnostics (a systematic offset between examiners is invisible in ranks). Bought: invariance under units and monotone rewrites, immunity to outliers and leverage, validity on ordinal data where Pearson has no honest purchase, and a formula simple enough to check by hand in an exam hall. Every applied statistician carries both instruments and the judgement of when each speaks \u2014 which is, in the end, this chapter\u2019s real syllabus.' },
    /* ---------- exercises ---------- */
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Rank the marks [65, 81, 72, 90] in increasing order and state each value\u2019s rank.',
          solution: [
            'Sol. Increasing order: 65, 72, 81, 90.',
            'Now, the ranks: 65 takes 1, 72 takes 2, 81 takes 3, 90 takes 4.',
            'So, in the original list order: [65\u21921, 81\u21923, 72\u21922, 90\u21924].',
            'Hence ranking needs only the order \u2014 the marks\u2019 magnitudes beyond their order are discarded.',
          ],
          answer: '65\u21921, 72\u21922, 81\u21923, 90\u21924' },
        { q: 'Give two reasons to prefer rs over r on a dataset.',
          solution: [
            'Sol. Reason one: the data are ordinal \u2014 rankings or ratings where exact gaps are meaningless.',
            'Now, reason two: the data carry outliers or a visible monotone bend that would tax a Pearson read.',
            'So, in both cases rs consumes only the order, which the distortion cannot touch.',
            'Hence the choice is about the DATA\u2019s type and shape, not about taste.',
          ],
          answer: 'Ordinal data; outliers or monotone bends \u2014 order-only reads survive both' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute rs for judge A [1, 2, 3, 4, 5, 6, 7, 8] against judge B [2, 1, 4, 3, 5, 7, 6, 8].',
          solution: [
            'Sol. The differences: $d = [-1, 1, -1, 1, 0, -1, 1, 0]$.',
            'Now, $\\sum d^2 = 6$ and the denominator is $8 \\times 63 = 504$.',
            'So, $r_s = 1 - 36/504 = 0.929$ (3 dp).',
            'Hence near-perfect concordance \u2014 four swapped pairs against six agreements.',
            'Check the audit: the same census read by Pearson on the RAW ranks would be identical \u2014 the data ARE ranks.',
          ],
          answer: 'rs = 0.929',
          figures: [{ svg: statCSol2(), caption: 'The transposition bars: three adjacent swaps each cost one d\u00b2 = 1. The reversal census\u2019s cost rises to \u2211d\u00b2 = 70, driving rs to \u22121.' }] },
        { q: 'Judge A ranks six finalists [1..6]; judge B reverses them exactly: [6, 5, 4, 3, 2, 1]. Compute rs.',
          solution: [
            'Sol. The differences: $d = [-5, -3, -1, 1, 3, 5]$.',
            'Now, $\\sum d^2 = 25 + 9 + 1 + 1 + 9 + 25 = 70$; the denominator is $6 \\times 35 = 210$.',
            'So, $r_s = 1 - 420/210 = 1 - 2 = -1$.',
            'Hence perfect reversal \u2014 the bound\u2019s negative equality, reached by ranks as lesson 4.2 reached it by lines.',
          ],
          answer: 'rs = \u22121 (perfect reversal; \u2211d\u00b2 = 70 of a possible 70)' },
        { q: 'Judge A ranks six entries [1..6]; judge B issues [2, 1, 4, 3, 6, 5]. Compute rs.',
          solution: [
            'Sol. The differences: $d = [-1, 1, -1, 1, -1, 1]$ \u2014 three adjacent transpositions.',
            'Now, $\\sum d^2 = 6$; the denominator is 210.',
            'So, $r_s = 1 - 36/210 = 0.829$ (3 dp).',
            'Hence three small disagreements already cost 0.171 of the perfect score \u2014 the penalty scales as d\u00b2.',
          ],
          answer: 'rs = 0.829' },
      ] },
      { level: 'L3', questions: [
        { q: 'Two examiners mark ten scripts: A = [72, 65, 81, 70, 90, 58, 77, 84, 69, 75], B = [68, 70, 79, 71, 85, 62, 80, 81, 66, 73]. Compute rs.',
          solution: [
            'Sol. Rank both columns (no ties in either): A\u2019s ranks are [5, 2, 8, 3, 10, 1, 6, 9, 4, 7]; B\u2019s are [4, 5, 7, 6, 10, 1, 8, 9, 2, 3].',
            'Now, the differences and their squares sum to $\\sum d^2 = 12$.',
            'So, the denominator for n = 10 is $10 \\times 99 = 990$, and $r_s = 1 - 72/990 = 0.927$ (3 dp).',
            'Hence the examiners agree strongly \u2014 and the rank view needed no assumption about the marks\u2019 scale.',
            'Now, the tie check: neither list contains repeated marks, so no average ranks and no correction \u2014 the shortcut is exact here.',
          ],
          answer: '\u2211d\u00b2 = 12; rs = 1 \u2212 72/990 = 0.927',
          figures: [{ svg: statCSol1(), caption: 'The examiners\u2019 rank table (first five rows drawn): rank both mark lists, subtract, square, sum. The full census\u2019s \u2211d\u00b2 = 12 against the denominator 990.' }] },
        { q: 'The cube census: x = [1..8], y = x\u00b3. Compute both coefficients and explain the gap.',
          solution: [
            'Sol. Pearson on the raw values reads $r = 0.932$: the cubic tail\u2019s bend taxes the linear read.',
            'Now, Spearman on the ranks: cubing is monotone, so y\u2019s ranks are exactly [1..8] and $\\sum d^2 = 0$, giving $r_s = 1$.',
            'So, the 0.068 gap is entirely the BEND \u2014 there are no outliers, only curvature.',
            'Hence the pair of numbers answers two questions: the columns do not fit a line perfectly (r), but their orders agree perfectly (rs).',
          ],
          answer: 'r = 0.932, rs = 1 \u2014 the gap is the monotone bend, priced' },
        { q: 'Prove that $\\sum d^2 = 0$ if and only if the two rankings agree perfectly.',
          solution: [
            'Sol. Each $d_i^2 \\ge 0$, so the sum is zero exactly when every $d_i = 0$.',
            'Now, $d_i = 0$ for all i means $R_{x_i} = R_{y_i}$ for every pair \u2014 identical orderings.',
            'So, $\\sum d^2 = 0 \\Rightarrow r_s = 1 - 0 = +1$, the concordance bound.',
            'Hence the formula\u2019s +1 is earned only by unanimous agreement \u2014 no partial credit exists at the top.',
          ],
          answer: 'Zero sum of squares \u21d4 every d = 0 \u21d4 identical rankings \u21d4 rs = +1' },
      ] },
      { level: 'L4', questions: [
        { q: 'Judge A [1..8]; judge B ties contestants 3 and 4: [2, 1, 3, 3, 5, 6, 7, 8]. Treat the tie EXACTLY.',
          solution: [
            'Sol. Average ranks for B: the tie spans ranks 3\u20134, so both take 3.5 \u2014 B ranks [2, 1, 3.5, 3.5, 5, 6, 7, 8].',
            'Now, $\\sum d^2 = 1 + 1 + 0.25 + 0.25 = 2.5$.',
            'So, the EXACT read: Pearson\u2019s r on the two average-rank columns \u2014 $r_s = 0.970$ (3 dp).',
            'Hence the gold-standard answer for this census is 0.970, computed with no shortcut.',
          ],
          answer: 'Exact rs = 0.970 (Pearson on the average ranks; \u2211d\u00b2 = 2.5)' },
        { q: 'Apply the textbook correction formula to the same tied census and reconcile it with the exact read.',
          solution: [
            'Sol. The tie size $t = 2$ contributes $(t^3 - t)/12 = 6/12 = 0.5$.',
            'Now, the corrected numerator: $6 \\times 2.5 + 0.5 = 15.5$; the denominator stays 504.',
            'So, $r_s = 1 - 15.5/504 = 0.969$ (3 dp) against the exact 0.970.',
            'Hence the correction is a good approximation here \u2014 one small tie bends the third decimal only \u2014 and the honest report names which treatment produced the quoted number.',
          ],
          answer: 'Corrected rs = 0.969 vs exact 0.970 \u2014 neighbours at the third decimal',
          figures: [{ svg: statCSol3(), caption: 'The three treatments for the size-2 tie: exact 0.970, textbook 0.969, naive 0.970. The spread of 0.002 is the tie\u2019s whole cost at this size.' }] },
        { q: 'Justify the average-rank convention by showing it preserves $\\sum \\text{ranks} = n(n+1)/2$.',
          solution: [
            'Sol. Without ties the ranks are $1 + 2 + \\cdots + n = n(n+1)/2$.',
            'Now, a tie spanning ranks k and k + 1 hands out $(k + k + 1)/2$ twice \u2014 the SAME total the two integers would have contributed.',
            'So, every tie re-distributes rank mass without creating or destroying it: the census total is invariant.',
            'Hence average ranks keep the rank system\u2019s books balanced \u2014 the property every later formula quietly relies on.',
          ],
          answer: 'A size-2 tie pays 3.5 + 3.5 = 7 = 3 + 4: rank mass is conserved' },
      ] },
      { level: 'L5', questions: [
        { q: 'Prove the rank-variance identity $\\sum (R - \\bar{R})^2 = n(n^2 - 1)/12$ for untied ranks, and evaluate it for n = 8.',
          solution: [
            'Sol. The ranks are $1, \\ldots, n$ with mean $(n+1)/2$.',
            'Now, $\\sum R^2 = n(n+1)(2n+1)/6$ (the sum of the first n squares) and $n\\bar{R}^2 = n(n+1)^2/4$.',
            'So, the deviation-squares sum is $\\frac{n(n+1)(2n+1)}{6} - \\frac{n(n+1)^2}{4} = \\frac{n(n+1)(8n+4-3n-3)}{12} = \\frac{n(n+1)(n-1)(2 \\cdot 2)}{12}$ after the common factor \u2014 equivalently $\\frac{n(n^2-1)}{12}$ by direct simplification.',
            'Check n = 8: $8 \\times 63/12 = 42$ \u2014 and indeed $1^2 + \\cdots + 8^2 = 204$ against $8 \\times 20.25 = 162$, difference 42.',
            'Hence the identity: the ranks\u2019 spread is a census constant, which is why the shortcut\u2019s denominator needs no data.',
          ],
          answer: '$\\sum (R - \\bar{R})^2 = n(n^2-1)/12$; for n = 8 it is 42' },
        { q: 'Argue the monotone-transform invariance of rs, and verify on the cube census.',
          solution: [
            'Sol. A monotone transform preserves order, so the transformed column\u2019s ranks are the original\u2019s ranks.',
            'Now, rs consumes ONLY the ranks \u2014 so rs(transform(x), y) = rs(x, y) exactly, for any strictly monotone transform.',
            'So, on the cube census: y = x\u00b3 reorders nothing, both rank-columns are [1..8], $\\sum d^2 = 0$, rs = 1.',
            'Hence the invariance is structural, not empirical \u2014 and it is precisely the robustness Pearson lacks (0.932 there).',
          ],
          answer: 'rs is invariant under any monotone transform; the cube census certifies it at rs = 1' },
      ] },
      { level: 'L6', questions: [
        { q: 'For n = 8 and a target rs = 0.5, find the required $\\sum d^2$, and comment on what such a census would look like.',
          solution: [
            'Sol. The formula read backwards: $0.5 = 1 - 6\\sum d^2/504$, so $6\\sum d^2 = 252$.',
            'Now, $\\sum d^2 = 42$ \u2014 the census must disagree by 42 squared-rank units.',
            'So, that is substantial: two full adjacent-swap costs are 2; 42 needs scattered disagreements of size 2\u20133 (each costing 4\u20139) across most contestants.',
            'Hence the backwards read converts a target agreement into a concrete disagreement budget \u2014 the exam\u2019s favourite design question.',
          ],
          answer: '$\\sum d^2 = 42$ \u2014 a census with several size-2/3 disagreements scattered across the field' },
        { q: 'The examiners read rs = 0.927 (n = 10, denominator 990); the judges read rs = 0.929 (n = 8, denominator 504). Explain why the denominators differ and what that does to interpretation.',
          solution: [
            'Sol. The denominator $n(n^2-1)$ grows fast: 504 at n = 8, 990 at n = 10 \u2014 the ranks\u2019 own spread $n(n^2-1)/12$ (42 vs 82.5) drives it.',
            'Now, a fixed disagreement sum costs LESS against a bigger denominator: the same $\\sum d^2 = 12$ would read rs = 0.857 at n = 8.',
            'So, the two coefficients are not directly comparable across different n without remembering the scale each was measured on.',
            'Check the honest comparison: both censuses agree strongly; the 0.002 difference is smaller than the treatment choice\u2019s own effect (the tie census moved 0.002).',
            'Hence interpretation reports rs WITH n \u2014 the coefficient is a ratio whose scale lives in the denominator.',
          ],
          answer: 'Denominators 504 vs 990 reflect the ranks\u2019 growth as n\u00b3; report rs with n and never cross-n compare naively' },
      ] },
    ] },

    /* ---------- quiz ---------- */
    { kind: 'quiz', title: 'Spearman\u2019s Rank Correlation', items: [
      { q: 'Spearman\u2019s rs with no ties equals 1 \u2212 6\u2211d\u00b2/[n(n\u00b2\u22121)]. The denominator for n = 8 is:',
        options: ['56', '64', '4032', '504'],
        answer: 3,
        explain: 'n(n\u00b2\u22121) = 8 \u00d7 63 = 504. The 4032 option is 8\u00d7504 \u2014 a double-counting slip; the 56 option confuses the rank-variance identity\u2019s 42 with a near value.' },
      { q: 'Two judges rank six entries in exactly opposite orders. rs equals:',
        options: ['0', '+1', '\u22120.5', '\u22121'],
        answer: 3,
        explain: 'Perfect reversal maximises \u2211d\u00b2 (70 for n = 6), driving rs to \u22121 \u2014 the negative equality case. Zero is the no-relation read, +1 the perfect agreement.' },
      { q: 'Two values tie for ranks 3 and 4. The honest ranks assigned are:',
        options: ['3 and 4 arbitrarily', '3.5 and 3.5, later ranks unchanged', '3 and 3, later ranks shift up', '4 and 4'],
        answer: 1,
        explain: 'Average ranks preserve the total n(n+1)/2 \u2014 3.5 + 3.5 = 3 + 4 \u2014 and contestant 5 still takes rank 5. Arbitrary assignment invents an order that does not exist; renumbering destroys rank mass.' },
      { q: 'A census follows y = x\u00b3 exactly for x = 1..8. Pearson reads 0.932; Spearman reads:',
        options: ['exactly 1', '0.932', 'between 0.93 and 1', 'undefined'],
        answer: 0,
        explain: 'Cubing is monotone, so the ranks are untouched: \u2211d\u00b2 = 0 and rs = 1 exactly. The gap between the coefficients is the bend \u2014 visible to Pearson, invisible to order.' },
      { q: 'As n grows, the shortcut\u2019s denominator n(n\u00b2\u22121) grows like:',
        options: ['n', 'n\u00b2', 'it stays constant', 'n\u2074', 'n\u00b3'],
        answer: 4,
        explain: 'n(n\u00b2\u22121) \u2248 n\u00b3 \u2014 504 at n = 8, 990 at n = 10. The cubic growth means the same disagreement sum costs less against a bigger census, which is why rs is always reported WITH n.' },
    ] },
  ],
}
