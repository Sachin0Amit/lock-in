import type { Block } from '../../../src/data/library/types'

/* ================================================================== */
/* 7.3 PART C (the census table, exam callout, quiz keyed [0,2,1,4,3], */
/* exercises 12 = 4/4/4 with 2 solution figures). Pinned numbers from  */
/* SEAT 7.3 of COMMON_SPEC.md.                                         */
/* ================================================================== */

/* Solution figure — the matched-letters strip for station × saint. */
function lcs73cStripSvg(): string {
  const X = ['s', 't', 'a', 't', 'i', 'o', 'n']
  const Y = ['s', 'a', 'i', 'n', 't']
  const matchedX = [true, false, true, false, true, false, true]
  const matchedY = [true, true, true, true, false]
  let s = '<svg viewBox="0 0 800 220" role="img" aria-label="Solution figure: the two words station and saint drawn as letter tiles. In station the letters s, a, i and n wear green. In saint the letters s, a, i and n wear green and the t at the end stays grey. Four green letters match in order: the common spine is sain, length 4." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="208" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="44" font-size="12.5" font-weight="700" fill="#334155">LCS(station, saint) — the match walk</text>'
  for (let i = 0; i < 7; i++) {
    s += '<rect x="' + (60 + i * 62) + '" y="64" width="50" height="40" rx="8" fill="' + (matchedX[i] ? '#059669' : '#e2e8f0') + '" stroke="#334155" stroke-width="1.4"/>'
    s += '<text x="' + (85 + i * 62) + '" y="90" text-anchor="middle" font-size="14" font-weight="700" fill="' + (matchedX[i] ? '#ffffff' : '#1e293b') + '">' + X[i] + '</text>'
  }
  s += '<text x="40" y="90" font-size="11" font-weight="700" fill="#334155">X</text>'
  for (let j = 0; j < 5; j++) {
    s += '<rect x="' + (60 + j * 62) + '" y="126" width="50" height="40" rx="8" fill="' + (matchedY[j] ? '#059669' : '#e2e8f0') + '" stroke="#334155" stroke-width="1.4"/>'
    s += '<text x="' + (85 + j * 62) + '" y="152" text-anchor="middle" font-size="14" font-weight="700" fill="' + (matchedY[j] ? '#ffffff' : '#1e293b') + '">' + Y[j] + '</text>'
  }
  s += '<text x="40" y="152" font-size="11" font-weight="700" fill="#334155">Y</text>'
  s += '<text x="380" y="196" font-size="11.5" font-weight="700" fill="#059669">the green spine reads s-a-i-n in both words — length 4</text>'
  s += '</svg>'
  return s
}

/* Solution figure — the knapsack capacity-11 ladder as items arrive. */
function knap73cLadderSvg(): string {
  const vals = [0, 7, 18, 34, 35, 38]
  const labs = ['start', '+A', '+B', '+C', '+D', '+E']
  const cols = ['#94a3b8', '#2563eb', '#2563eb', '#2563eb', '#2563eb', '#059669']
  let s = '<svg viewBox="0 0 800 260" role="img" aria-label="Solution figure: the best value at capacity 11 as each item arrives. The ladder reads 0, then 7 after item A, 18 after item B, 34 after item C, 35 after item D and finally 38 after item E. The last step is the smallest lift, worth 3." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="248" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="44" font-size="12.5" font-weight="700" fill="#334155">K[i][11] — the capacity-11 best value after each item arrives</text>'
  const x0 = 70, base = 200, H = 120, bw = 70, pitch = 118
  for (let i = 0; i < 6; i++) {
    const x = x0 + i * pitch
    const h = (vals[i] / 38) * H
    s += '<rect x="' + x + '" y="' + (base - h) + '" width="' + bw + '" height="' + h + '" rx="5" fill="' + cols[i] + '"/>'
    s += '<text x="' + (x + bw / 2) + '" y="' + (base - h - 8) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">' + vals[i] + '</text>'
    s += '<text x="' + (x + bw / 2) + '" y="' + (base + 20) + '" text-anchor="middle" font-size="11" fill="#64748b">' + labs[i] + '</text>'
  }
  s += '<text x="470" y="236" font-size="11" font-weight="700" fill="#059669">the last lift is E\'s: 35 → 38 (+3) — the +3 the table pinned</text>'
  s += '</svg>'
  return s
}

export const blocks73c: Block[] = [
  { kind: 'heading', text: 'One Craft, Three Costumes' },
  { kind: 'para', text: 'Stand back and compare the three puzzles. Every one asked a *prefix-shaped* small question. Every one filled a table where each cell read only a handful of already-finished neighbours. Every one priced its total as cells × neighbours.' },
  { kind: 'table', head: ['census member', 'state (the small question)', 'cells', 'cost'], rows: [
    ['LCS', 'best spine of prefix i × prefix j', '(m+1)(n+1) = 63', 'Θ(mn) — 48 comparisons here'],
    ['matrix-chain', 'cheapest order of sub-chain i..j', 'n(n+1)/2 = 15', 'Θ(n³) — 35 split trials here'],
    ['knapsack 0/1', 'best value, first i items, capacity w', '(n+1)(W+1) = 72', 'Θ(nW)'],
  ] },
  { kind: 'para', text: 'That table is the real census: **state first, cells second, neighbours third**. Change the state and everything else follows. LCS\'s state is a pair of prefixes. Matrix-chain\'s is an interval. Knapsack\'s is items-so-far plus room left. Same craft, three shapes of "small".' },
  { kind: 'para', text: 'Read the census column of cells once more and notice how differently each grows. LCS adds a whole new row per letter: doubling both words quadruples the table. The chain triangle grows by a thin new band: doubling the chain roughly quadruples the cells but the per-cell trials also grow, hence the cubic bill. The knapsack table adds a full row per item AND a full column per unit of capacity. Three growth personalities, all worth knowing before you promise a runtime.' },
  { kind: 'para', text: 'The neighbours column is the quiet hero. A cell that reads two neighbours is cheap per cell; a chain cell that reads up to five splits (for our n = 6 witness) is dearer. The total work is always cells × average neighbours — the census\'s second column times its third. When you meet a NEW table-shaped problem, this is the arithmetic to run before writing a line of code.' },
  { kind: 'para', text: 'One more craft sentence ties the three members to lesson 7.1\'s disease. Every table here is the *memo cache* of a naive recursion, folded flat and filled in a safe order. LCS naive without a memo re-solves prefix pairs exponentially; the chain version re-enumerates orders; the knapsack version re-walks subsets — 2 to the n of them. The tables did not change the maths. They changed the bookkeeping. That is the whole chapter, said three ways.' },
  { kind: 'callout', tone: 'key', title: 'The assembly sentence', text: 'When the fill ends, the answer cell holds the number — but a real solution needs the reconstructable story too. LCS walks the diagonal arrows; the chain walks the s-table; the knapsack walks the take-or-skip bookkeeping. Every DP census ends with two tables: one that answers "how much", one that remembers "which way".' },
  { kind: 'callout', tone: 'honesty', title: 'What the tables do not promise', text: 'The knapsack table is honest about its appetite: Θ(nW) looks polynomial, but W is a *number*, not a size — its digits grow logarithmically, so the algorithm is called pseudo-polynomial and the general problem stays hard at heart. The chain table\'s Θ(n³) is honest too: 35 split trials for n = 6 grows cubically, not linearly.' },
  { kind: 'callout', tone: 'exam', title: 'How the exams ask it', text: 'GATE CSE and university papers ask all three as numericals: fill an LCS row or read a final cell (state the recurrence first), count the split trials of a matrix chain, or complete the last row of a knapsack table and name the chosen set. Our witnesses — riverbed × driver → 5, the (20,15,40,10,25,5,30) chain → 10,750, the W = 11 pack → 38 at {D,E} — are engine-verified; re-derive them by hand, then check.' },
  { kind: 'quiz', items: [
    { q: 'In the riverbed × driver table, what does the bottom-right cell hold?', options: ['4', '5', '48', '6', '63'], answer: 1, explain: 'The pinned fill walks r-i-v-e-r to c[8][6] = 5, the LCS length. 4 is the station×saint answer, 48 is the comparison count, 63 is the cell count, and 6 is the column count — three different registers from the same witness.' },
    { q: 'The pinned matrix chain\'s optimal order costs…', options: ['30,500 scalars', '79,750 scalars', '10,750 scalars', '12,000 scalars', '3,000 scalars'], answer: 2, explain: 'm[1,6] = 10,750 via the split ((A1(A2(A3(A4A5))))A6). 30,500 is plain left-to-right, 79,750 is the worst of the 41 distinct orders, 12,000 is only m[1,2] (the first pair), and 3,000 is just the final join 20·5·30.' },
    { q: 'How many subproblem cells does the n = 6 chain triangle hold?', options: ['36', '21', '15', '63', '12'], answer: 2, explain: 'A chain of 6 has n(n−1)/2 = 15 cells above the diagonal — pairs, triples and up. 21 counts the diagonal too (the engine\'s state-space census uses 21 with diagonal), 36 is the full 6×6 square, 63 belongs to the LCS witness.' },
    { q: 'The pinned knapsack optimum is which pack?', options: ['{B,D} worth 35', '{C,E} worth 30', '{A,B,C} worth 34', '{D,E} worth 38', 'everything, worth 72'], answer: 3, explain: 'D and E weigh 7 + 4 = 11 — exactly full — and pay 24 + 14 = 38. {B,D} is the best pack without E (35), {A,B,C} reaches 34 at weight 10, {C,E} only 30, and "everything" weighs 21 — twice over capacity.' },
    { q: 'Why is the knapsack census called pseudo-polynomial?', options: ['it runs in Θ(n log W)', 'W is a number, so Θ(nW) is exponential in W\'s digit count', 'it is polynomial only when items split', 'the table has more cells than work', 'it is exponential in n'], answer: 1, explain: 'Θ(nW) counts steps proportional to the value W, but the input only stores log₂W digits of it — so doubling the digits squares the table. The honesty note pins this: polynomial in the numeric value, not in the input length.' },
  ] },
  { kind: 'exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Why does the c-table\'s first row and first column hold only zeros?', solution: ['A row 0 means an empty prefix of X.', 'An empty word shares no letters with anything.', 'So, every cell against an empty prefix promises zero.', 'Hence the edges are 0 and the fill can start honestly.'], answer: 'empty prefixes share nothing' },
      { q: 'What is the cost of multiplying a 20×15 matrix by a 15×40 matrix?', solution: ['The rule prices one join as a × b × c scalars.', 'Here a = 20, b = 15, c = 40.', 'So, the cost is 20 · 15 · 40 = 12,000.', 'Hence m[1][2] = 12,000, the pinned first cell of the triangle.'], answer: '12,000 scalar multiplications' },
      { q: 'How much capacity does the pack {D,E} use, and what does it pay?', solution: ['D weighs 7 and pays 24; E weighs 4 and pays 14.', 'Together the pack weighs 7 + 4 = 11.', 'So, it fills the capacity exactly.', 'Hence it pays 24 + 14 = 38, the pinned optimum.'], answer: 'weight 11, value 38' },
      { q: 'In one sentence: what does each knapsack cell K[i][w] promise?', solution: ['The promise is about items, not order.', 'K[i][w] holds the best value using only the first i items.', 'The leftover room is w.', 'Hence every cell is a complete answer to a small pack question.'], answer: 'the best value from the first i items within capacity w' },
    ] },
    { level: 'L2', questions: [
      { q: 'Walk the LCS fill for row 2 (the letter i) and state where it grows.', solution: ['Row 1 ended with 1 at column 2 (the r match).', 'The letter i matches driver\'s i at column 3.', 'So, c[2][3] = c[1][2] + 1 = 1 + 1 = 2 — a diagonal grow.', 'Elsewhere the row inherits the better of above and left, holding 2 to the right of column 3.', 'Hence row 2 reads 0, 0, 1, 2, 2, 2, 2 — the pinned row.'], answer: 'grows at column 3 to 2' },
      { q: 'Show that plain left-to-right costs 30,500 on the pinned chain.', solution: ['Left-to-right means (((((A1A2)A3)A4)A5)A6).', 'A1A2 costs 12,000 and yields 20×40; times A3: 20·40·10 = 8,000 — running total 20,000.', 'Now, that 20×10 times A4: 20·10·25 = 5,000; total 25,000; times A5: 20·25·5 = 2,500; total 27,500; times A6: 20·5·30 = 3,000; total 30,500.', 'Hence the default order pays 30,500 — nearly three times the 10,750 optimum.'], answer: '30,500 scalars' },
      { q: 'Why does the knapsack row for item E lift capacity 10 by nothing but capacity 11 by three?', solution: ['Taking E needs 4 units of room, leaving w − 4.', 'At w = 10 the take branch reads 14 + K[4][6] = 14 + 18 = 32, while skip holds K[4][10] = 35.', 'So, max(35, 32) = 35 — no lift at capacity 10.', 'At w = 11 the take branch reads 14 + K[4][7] = 14 + 24 = 38 against 35 — hence the +3 lift is exactly the room E needed to sit beside D.'], answer: 'E only fits usefully beside D at w = 11' },
      { q: 'How many split trials does the chain table perform in total for n = 6, and where do they live?', solution: ['Cell (i, j) with length L tries L − 1 split points.', 'Summing over the triangle: 1×5 + 2×4 + 3×3 + 4×2 + 5×1 = 5 + 8 + 9 + 8 + 5 = 35.', 'So, 35 split trials fill all 15 cells.', 'Hence the pinned register\'s 35 matches the cubic-in-n craft of the census.'], answer: '35 split trials' },
    ] },
    { level: 'L3', questions: [
      { q: 'Compute the LCS length of station and saint, and name the shared spine.', solution: ['Align the words: station has 7 letters, saint has 5.', 'The fill finds s, a, i, n matched in order in both — the t\'s sit differently (station\'s are at 2 and 4; saint\'s only survives unpaired).', 'So, the diagonal walk records 4 matches: s-a-i-n.', 'Hence LCS(station, saint) = 4 — our second pinned witness.', 'The match strip below shows the green spine.'], answer: '4 — the spine s-a-i-n', figures: [{ caption: 'The station × saint match walk: the green letters s-a-i-n match in order in both words.', svg: lcs73cStripSvg() }] },
      { q: 'Trace K[5][11] = 38 back to the chosen set using the take-or-skip bookkeeping.', solution: ['Start at the bottom-right cell: 38 came from take-E, since 14 + K[4][7] = 38 beats 35.', 'Now, step up to K[4][7] = 24: that cell is the {D} pack — it beat skip\'s 18 and take-branch 11 + K[3][0] = 11.', 'So, the chosen set is {D, E}: weights 7 + 4 = 11, values 24 + 14 = 38.', 'Hence the walk visits exactly two take-branches — the table remembers every decision, so the set falls out cell by cell.'], answer: '{D, E} — 24 + 14 = 38', figures: [{ caption: 'The capacity-11 ladder: 0, 7, 18, 34, 35, 38 — E\'s arrival adds the final +3.', svg: knap73cLadderSvg() }] },
      { q: 'Two chains share dimensions; one is multiplied in the pinned optimal order (10,750), the other in the worst order (79,750). What is the ratio, and what craft prevents paying it?', solution: ['The ratio is 79,750 ÷ 10,750 ≈ 7.4.', 'The engine\'s census found 41 distinct costs between those poles — order matters enormously.', 'So, never multiply a long chain in an accidental order.', 'Hence fill the m-table once (15 cells, 35 trials) and read the order from the s-table — the craft costs Θ(n³) and saves the 7.4× accident.'], answer: 'about 7.4× — prevented by the m/s tables' },
      { q: 'A friend proposes a greedy knapsack: always take the best value-per-kilo item that still fits. Show on the pinned witness why the table must arbitrate instead.', solution: ['Rank by value per kilo: B ≈ 3.67, E = A = 3.5, D ≈ 3.43, C = 3.2.', 'A greedy pack starting with B then E weighs 7 and pays 25, then A fits (weight 9, pays 32), then nothing heavier fits — 32.', 'Now, the table\'s {D,E} pack pays 38 at exactly weight 11.', 'So, greedy\'s early grabs (B\'s small weight, A\'s small weight) spend capacity on cheap wins and strand it.', 'Hence the take-or-skip table must arbitrate: local best-per-kilo choices are not globally safe — that is why 0/1 knapsack is DP\'s poster child.'], answer: 'greedy reaches 32, the table finds 38' },
    ] },
  ] },
  { kind: 'example', title: 'Pricing the second-best pack honestly', steps: ['Sol. The runner-up question: what is the best pack that SKIPS E entirely?', 'Now, read K[4][11] straight from the pinned table: 35.', 'So, unroll its own story: 35 = 11 + 24, the {B, D} pack at weight 3 + 7 = 10, one unit of room left unspent.', 'Hence the table ranks the whole market in one fill: 38 at {D, E}, then 35 at {B, D}, then 34 at {A, B, C} — no re-run needed, the shelves already hold every answer.'], answer: 'runner-up 35 = {B, D}' },
  { kind: 'para', text: 'That runner-up read is worth savouring, because it shows what a filled table really is: not one answer but a whole PRICE LIST. Cell (i, w) prices every (items-so-far, room) world. Need the best pack under capacity 9 instead of 11? Read K[5][9] = 32 off the same shelf. Need the world without item A? That is a different fill, but the craft is identical. One fill, many questions — the table\'s quiet superpower.' },
  { kind: 'para', text: 'The three members also differ in what their ANSWER cell looks like, and seeing the difference prevents a classic exam slip. The LCS answer is a single number in the bottom-right cell — the length. The chain answer is likewise one number — m[1,6] = 10,750 — but its STORY lives in a different table (the splits). The knapsack answer is a number (38) whose story is a SET of items, recovered by the take-mark walk. Same craft, three answer shapes: a length, a cost, a set.' },
  { kind: 'para', text: 'What if the problem changes slightly? The census framework tells you exactly what breaks. Allow CUTTING items (the fractional knapsack) and greedy becomes provable — different chapter, different tool. Add item CLASSES or dependencies and the state must grow a new index — the table grows a dimension, and the census must be re-run. Swap min for max in the coin row and the same table counts ways instead of coins. The recurrence is the problem\'s DNA: change one clause and every census line must be re-derived, not assumed.' },
  { kind: 'para', text: 'A last framing sentence before the quiz. The canonical census is called canonical because these three ARE the teaching set: nearly every DP idea — prefix states, interval states, capacity states, take-or-skip choices, split tables, reconstruction walks — appears in at least one of them. Master the three tables on our pinned witnesses and the rest of the family is pattern-matching, not new mathematics.' },
  { kind: 'para', text: 'One practical reading habit finishes the craft: when you meet a new DP table, read its CORNERS first. The top-left corner tells you the seed world (empty prefixes, zero capacity). The bottom-right corner tells you the promised answer (5, or 10,750, or 38). The edge rows tell you which trivial worlds were honest enough to hold zeros. Our three pinned tables all pass this corner read — and a table whose corners contradict its story is a table to distrust.' },
  { kind: 'para', text: 'And with that, the census closes honestly: three witnesses, every cell engine-pinned, every story reconstructable, every boundary named. The quiz below asks for the pinned numbers by name — the 5 of the spine, the 10,750 of the triangle, the 38 of the pack — because exams test exactly the register this lesson made you own.' },
]
