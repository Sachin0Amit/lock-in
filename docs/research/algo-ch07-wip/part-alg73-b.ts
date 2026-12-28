import type { Block } from '../../../src/data/library/types'

/* ================================================================== */
/* 7.3 PART B (matrix-chain on the pinned m/s tables + the knapsack    */
/* row-table). All numbers from SEAT 7.3 of COMMON_SPEC.md.            */
/* ================================================================== */

/* Body figure — the MCM m-table upper triangle. */
function mcm73bTriangleSvg(): string {
  const vals: Record<string, string> = {
    '1,2': '12000', '1,3': '9000', '1,4': '14000', '1,5': '7750', '1,6': '10750',
    '2,3': '6000', '2,4': '9750', '2,5': '6250', '2,6': '8500',
    '3,4': '10000', '3,5': '3250', '3,6': '9250',
    '4,5': '1250', '4,6': '2750',
    '5,6': '3750',
  }
  const cw = 108, ch = 36, x0 = 96, y0 = 76
  let s = '<svg viewBox="0 0 800 400" role="img" aria-label="The cost triangle for the matrix chain. Only cells above the diagonal hold numbers because a chain needs at least two matrices. The cheapest full chain cost is 10750, sitting at the top right corner. The triangle fills band by band, short chains first." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="388" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="42" font-size="12.5" font-weight="700" fill="#334155">the m-table of the chain A1…A6 — upper triangle only (15 subproblem cells)</text>'
  for (let j = 1; j <= 6; j++) {
    s += '<text x="' + (x0 + j * cw + cw / 2) + '" y="' + (y0 - 12) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">' + j + '</text>'
  }
  for (let i = 1; i <= 6; i++) {
    const y = y0 + (i - 1) * ch
    s += '<text x="' + (x0 - 14) + '" y="' + (y + 24) + '" text-anchor="end" font-size="11.5" font-weight="700" fill="#334155">' + i + '</text>'
    for (let j = 1; j <= 6; j++) {
      if (j < i) continue
      const v = vals[i + ',' + j] || ''
      const hi = v === '10750'
      s += '<rect x="' + (x0 + j * cw) + '" y="' + y + '" width="' + (cw - 6) + '" height="' + (ch - 6) + '" rx="5" fill="' + (hi ? '#059669' : j === i ? '#e2e8f0' : i === j ? '#e2e8f0' : '#e2e8f0') + '"/>'
      s += '<text x="' + (x0 + j * cw + (cw - 6) / 2) + '" y="' + (y + 23) + '" text-anchor="middle" font-size="' + (v.length >= 5 ? 10.5 : 12) + '" font-weight="700" fill="' + (hi ? '#ffffff' : '#1e293b') + '">' + (j === i ? '0' : v) + '</text>'
    }
  }
  s += '<text x="36" y="378" font-size="11" font-weight="700" fill="#059669">m[1,6] = 10750 scalars — the green cell is the answer to the whole chain</text>'
  s += '</svg>'
  return s
}

/* Body figure — the optimal split tree of the parenthesization. */
function mcm73bTreeSvg(): string {
  let s = '<svg viewBox="0 0 800 280" role="img" aria-label="The optimal split tree. The full chain 1 to 6 splits after matrix 5. The left part 1 to 5 splits after 1. Its right part 2 to 5 splits after 3. That right part 3 to 5 splits after 4. Reading the leaves left to right gives the order A1, then A2 A3 together, then A4 A5 together, then A6." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="268" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="42" font-size="12.5" font-weight="700" fill="#334155">the s-table split walk for (1,6): split after 5, then after 1, then 3, then 4</text>'
  const boxes: Array<[string, number, number, string]> = [
    ['(1,6) split k=5', 400, 84, '#2563eb'],
    ['(1,5) split k=1', 210, 148, '#2563eb'],
    ['(6,6) = A6', 590, 148, '#059669'],
    ['(1,1) = A1', 90, 212, '#059669'],
    ['(2,5) split k=3', 300, 212, '#2563eb'],
    ['(2,3) = (A2A3)', 210, 250, '#059669'],
    ['(4,5) = (A4A5)', 400, 250, '#059669'],
  ]
  for (const [lab, x, y, col] of boxes) {
    s += '<rect x="' + (x - 74) + '" y="' + (y - 16) + '" width="148" height="30" rx="8" fill="' + (col === '#059669' ? '#e2e8f0' : '#e2e8f0') + '" stroke="' + col + '" stroke-width="1.8"/>'
    s += '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">' + lab + '</text>'
  }
  for (const e of [[0, 1], [0, 2], [1, 3], [1, 4], [4, 5], [4, 6]]) {
    const a = boxes[e[0]], b = boxes[e[1]]
    s += '<line x1="' + a[1] + '" y1="' + (a[2] + 14) + '" x2="' + b[1] + '" y2="' + (b[2] - 16) + '" stroke="#94a3b8" stroke-width="1.8"/>'
  }
  s += '<text x="36" y="256" font-size="11" font-weight="700" fill="#059669">leaves read left-to-right: ((A1(A2(A3(A4A5))))A6) — the pinned optimal order</text>'
  s += '</svg>'
  return s
}

/* Body figure — the knapsack row-table for the pinned witness. */
function knap73bTableSvg(): string {
  const rows = [
    ['—', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0'],
    ['A(2,7)', '0', '0', '7', '7', '7', '7', '7', '7', '7', '7', '7', '7'],
    ['B(3,11)', '0', '0', '7', '11', '11', '18', '18', '18', '18', '18', '18', '18'],
    ['C(5,16)', '0', '0', '7', '11', '11', '18', '18', '23', '27', '27', '34', '34'],
    ['D(7,24)', '0', '0', '7', '11', '11', '18', '18', '24', '27', '31', '35', '35'],
    ['E(4,14)', '0', '0', '7', '11', '14', '18', '21', '25', '27', '32', '35', '38'],
  ]
  const cw = 56, ch = 32, x0 = 118, y0 = 78
  let s = '<svg viewBox="0 0 800 320" role="img" aria-label="The knapsack value table. Six rows, one per item letter, twelve columns for capacities 0 to 11. Each cell holds the best value so far. The last row last column reads 38, the best pack with all five items and capacity 11. The row above it ends at 35." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="308" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="42" font-size="12.5" font-weight="700" fill="#334155">K[i][w] — the best value using the first i items under capacity w</text>'
  for (let w2 = 0; w2 <= 11; w2++) {
    s += '<text x="' + (x0 + w2 * cw + cw / 2) + '" y="' + (y0 - 12) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">' + w2 + '</text>'
  }
  for (let i = 0; i < 6; i++) {
    const y = y0 + i * ch
    s += '<text x="' + (x0 - 12) + '" y="' + (y + 21) + '" text-anchor="end" font-size="10.5" font-weight="700" fill="#334155">' + rows[i][0] + '</text>'
    for (let w2 = 0; w2 <= 11; w2++) {
      const v = rows[i][w2 + 1]
      const hi = i === 5 && w2 === 11
      s += '<rect x="' + (x0 + w2 * cw) + '" y="' + y + '" width="' + (cw - 4) + '" height="' + (ch - 4) + '" rx="4" fill="' + (hi ? '#059669' : '#e2e8f0') + '"/>'
      s += '<text x="' + (x0 + w2 * cw + (cw - 4) / 2) + '" y="' + (y + 21) + '" text-anchor="middle" font-size="11" font-weight="700" fill="' + (hi ? '#ffffff' : '#1e293b') + '">' + v + '</text>'
    }
  }
  s += '<text x="36" y="300" font-size="11" font-weight="700" fill="#059669">bottom-right = 38 — the best value {D,E} at weight 7 + 4 = 11</text>'
  s += '</svg>'
  return s
}

export const blocks73b: Block[] = [
  { kind: 'heading', text: 'Census Number Two: Matrix-Chain' },
  { kind: 'para', text: 'Multiply a chain of matrices and the *order* of the multiplications changes the bill — wildly. Matrices do not commute, but the product is the same whatever order you choose. The only thing that changes is how many number-multiplications you pay.' },
  { kind: 'para', text: 'The price of one multiplication is easy. Multiplying an a-by-b matrix by a b-by-c matrix costs a × b × c scalar multiplications. Our pinned chain has six matrices: A1 is 20×15, A2 is 15×40, A3 is 40×10, A4 is 10×25, A5 is 25×5, A6 is 5×30.' },
  { kind: 'para', text: 'How many orders exist? For six matrices, every place you might put parentheses is a choice — and orders disagree fiercely. Our engine priced **every** order honestly: the spread runs from 10,750 scalars at the best to **79,750** at the worst, with **41 distinct** total costs across all orders. The worst order costs 7.4 times the best. Nobody wants to pay that by accident.' },
  { kind: 'para', text: 'The DP move: ask a smaller question. *What does the cheapest way to multiply the sub-chain from i to j cost?* That is m[i][j]. A sub-chain of one matrix costs nothing. For longer chains, try every split point k, add the two halves and the glue cost, keep the cheapest.' },
  { kind: 'derivation', title: 'The split rule, and the pinned answer', steps: [
    { label: 'The rule', explanation: '$m[i][j] = \\min_{i \\le k < j} \\{ m[i][k] + m[k+1][j] + p_{i-1} p_k p_j \\}$ — two solved halves plus the join price.' },
    { label: 'Now,', explanation: 'fill band by band: pairs first ($m[1][2] = 20 \\cdot 15 \\cdot 40 = 12{,}000$, $m[2][3] = 15 \\cdot 40 \\cdot 10 = 6{,}000$), then triples, up the triangle.' },
    { label: 'So,', explanation: 'the final cell assembles from the best split: $m[1][6] = m[1][5] + m[6][6] + 20 \\cdot 5 \\cdot 30 = 7{,}750 + 0 + 3{,}000 = 10{,}750$.' },
    { label: 'Hence', explanation: 'the cheapest order costs $10{,}750$ scalars, against $30{,}500$ for plain left-to-right — the table saved $19{,}750$ multiplications on six small matrices alone.' },
  ] },
  { kind: 'figure', caption: 'The pinned m-table: 15 subproblem cells above the diagonal, filled band by band; m[1,6] = 10,750 is the chain\'s true bill.', svg: mcm73bTriangleSvg() },
  { kind: 'para', text: 'The table answers *how much*, not *in what order*. A second table, s, remembers which split won each cell. Walk it: (1,6) splits after 5; (1,5) splits after 1; (2,5) splits after 3; (3,5) splits after 4. Read the leaves and the order falls out.' },
  { kind: 'figure', caption: 'The s-table split walk: ((A1(A2(A3(A4A5))))A6) — each blue box is a remembered winning split.', svg: mcm73bTreeSvg() },
  { kind: 'table', head: ['order', 'scalar cost', 'the pinned verdict'], rows: [
    ['optimal ((A1(A2(A3(A4A5))))A6)', '10,750', 'the table\'s answer — the cheapest of all 41 distinct costs'],
    ['plain left-to-right', '30,500', '2.8× the optimum — the default order overpays'],
    ['worst order', '79,750', '7.4× the optimum — the accident you must never ship'],
  ] },
  { kind: 'callout', tone: 'honesty', title: 'Why brute force loses here', text: 'The number of parenthesizations grows like the Catalan numbers — for n matrices it is exponential in n. Our engine enumerated all orders for n = 6 and found 41 distinct costs; at n = 20 the enumeration is already billions of orders. The DP table prices every sub-chain once: 15 cells for n = 6, and n(n−1)/2 cells in general.' },
  { kind: 'heading', text: 'Census Number Three: the 0/1 Knapsack' },
  { kind: 'para', text: 'A knapsack holds weight 11. Five treasures wait, each whole or not at all — no splitting: A weighs 2 and pays 7, B weighs 3 and pays 11, C weighs 5 and pays 16, D weighs 7 and pays 24, E weighs 4 and pays 14. Which pack pays most?' },
  { kind: 'para', text: 'Greedy instinct says grab the best value-per-kilo first. Check it: D is the best per kilo (24/7 ≈ 3.4), then B (3.7? no — 11/3 ≈ 3.67 beats it), then E (3.5), A (3.5), C (3.2). Whatever order you try, some greedy pack misses the best — the honest optimum is found by the table, not the instinct.' },
  { kind: 'para', text: 'The small question: *the best value using only the first i items under leftover capacity w*. Call it K[i][w]. Each item gives the row two choices: skip it (copy the row above) or take it (its value plus the row above, shifted left by its weight). Keep whichever pays more.' },
  { kind: 'figure', caption: 'The pinned knapsack table: 6 rows × 12 capacities = 72 cells; the bottom-right cell reads 38.', svg: knap73bTableSvg() },
  { kind: 'para', text: 'Watch the last row do its work. Before E arrives, the best pack at capacity 11 pays 35 (that is K[4][11], the {B,C} pack at 3+5=8 weight? no — the {B,D} pack: 11+24=35 at weight 10). Then E weighs 4 and pays 14: taking it means K[4][7] = 24 (the {D} pack at weight 7) plus 14 = **38**. The +3 lift at capacity 11 is exactly E\'s arrival.' },
  { kind: 'derivation', title: 'The take-or-skip rule at the decisive cell', steps: [
    { label: 'The skip branch', explanation: '$K[4][11] = 35$ — the best pack of {A,B,C,D} under weight 11 (the {B,D} pack, 3 + 7 = 10 weight).' },
    { label: 'The take branch', explanation: '$14 + K[4][11-4] = 14 + K[4][7] = 14 + 24 = 38$ — E joins the best pack that leaves room for it (the {D} pack).' },
    { label: 'So,', explanation: '$\\max(35, 38) = 38$ lands in the bottom-right cell.' },
    { label: 'Hence', explanation: 'the optimal pack is $\\{D, E\\}$: weights $7 + 4 = 11$ exactly full, value $24 + 14 = 38$ — and no other combination reaches it.' },
  ] },
  { kind: 'callout', tone: 'key', title: 'The knapsack census in one line', text: 'States: (n+1)(W+1) = 72 cells. Work: Θ(nW) — every cell from at most two neighbours. The pinned optimum: 38, the pack {D,E}, capacity exactly full at 7 + 4 = 11, three better than the best pack that skips E.' },
  { kind: 'para', text: 'One habit of reading makes the three tables feel like one craft. In every table, ask: *what does this cell promise, and which already-kept promises does it read?* The LCS cell reads diagonal, above, left. The chain cell reads a whole left arc and a whole right arc. The knapsack cell reads the row above, once straight and once shifted. Three different geometries, one promise-keeping discipline.' },
  { kind: 'para', text: 'The join price deserves one slow look of its own. When the chain splits at k, the two halves are multiplied together last, and THAT final multiplication is the glue: p[i−1] × p[k] × p[j]. For the winning split of the whole chain, k = 5, so the glue is 20 × 5 × 30 = 3,000 scalars. Every split carries its own glue price, and the min keeps the cheapest pair of halves plus glue.' },
  { kind: 'para', text: 'Why does the triangle only fill above the diagonal? Because a chain of one matrix is already "multiplied" — it costs nothing and owns no order. The diagonal cells are those trivial answers; everything above them is a genuine question. Below the diagonal is no question at all — a chain cannot run from j back to i.' },
  { kind: 'callout', tone: 'note', title: 'The Catalan shadow', text: 'The number of ways to parenthesize n matrices grows like the Catalan sequence — 1, 2, 5, 14, 42, 132 for n = 2..7 — which is why the engine\'s honest enumeration of all orders was only practical at n = 6 (41 distinct costs) and why the table\'s 15 cells feel like a miracle at n = 20.' },
  { kind: 'example', title: 'One row of the knapsack table, filled by hand', steps: ['Sol. Row E answers: with everything available, what is the best pack at each capacity?', 'Now, at capacity 5: skip-E says K[4][5] = 18; take-E says 14 + K[4][1] = 14 + 0 = 14. The row keeps 18.', 'So, at capacity 8: skip-E says K[4][8] = 27; take-E says 14 + K[4][4] = 14 + 11 = 25. The row keeps 27 — E still cannot beat the shelves.', 'Hence at capacity 11: skip-E says 35, take-E says 14 + K[4][7] = 14 + 24 = 38 — E finally wins, and the pinned row reads ... 32, 35, 38 with the green cell at the end.'], answer: 'row E: 18 at w=5, 27 at w=8, 38 at w=11' },
  { kind: 'para', text: 'Notice what the hand fill teaches that the finished figure cannot. The take branch reads a SHIFTED row: K[4][w − 4], the world four units poorer. That shift is the knapsack\'s whole geometry — taking an item spends capacity, and the table must price the poorer world honestly. Skip reads the same row, same column: nothing spent.' },
  { kind: 'para', text: 'The dimension vector p of the chain problem deserves its own naming paragraph. Six matrices need SEVEN numbers: p = (20, 15, 40, 10, 25, 5, 30). Neighbouring pairs share their meeting dimension — A1\'s 15 is A2\'s 15 — so the vector lists each interior dimension once. The glue price p[i−1] p[k] p[j] reads three positions straight out of that vector, which is why the recurrence never needs the matrices themselves, only the tape of dimensions.' },
  { kind: 'para', text: 'The chain table\'s fill order is its own small lesson, because the triangle has a geometry the LCS grid lacks. Cells are filled band by band: all length-2 chains first, then all length-3, and so on. Why? A cell of band L reads only cells of SHORTER bands — its two halves are strictly shorter chains. Band order is therefore a dependency-safe order, and the diagonal seeds it perfectly.' },
  { kind: 'para', text: 'The s-table deserves one more sentence of respect. It is tiny — 15 entries for our chain — yet it holds the entire ORDER story that the m-table\'s numbers cannot. The m-table tells you the best bill; the s-table tells you the best ROUTE through the multiplications. Every DP census in this chapter ends with such a companion table: LCS\'s arrows, the chain\'s splits, the knapsack\'s take marks. How-much and which-way, always in pairs.' },
  { kind: 'para', text: 'A quick honesty check on the spread numbers, because they carry the lesson\'s warning. Left-to-right pays 30,500 — 2.8 times the optimum. The worst order pays 79,750 — 7.4 times. And the engine found 41 DISTINCT bills among all orders, meaning many orders tie, cluster and scatter across the whole range. Order is not a detail of matrix multiplication; it is a 7-fold cost lever. The table closes that lever for 15 cells of work.' },
  { kind: 'para', text: 'The knapsack\'s row-by-row fill has one more quiet virtue worth naming: it is naturally ROLLABLE. Row E only ever reads row D, so a careful implementation can keep two rows alive and discard the rest — the 72-cell table shrinks to 24 cells of live memory with zero change to the answers. The census\'s cell count stays the honest work bill, but the storage bill can be one row deep. Save that trick for the day the table outgrows the machine.' },
]
