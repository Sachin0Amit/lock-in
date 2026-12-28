import type { Block } from '../../../src/data/library/types'

/* ================================================================== */
/* 7.4 PART B (the LIS witness, the state-space census, the family     */
/* boundaries). All numbers from SEAT 7.4 of COMMON_SPEC.md.           */
/* ================================================================== */

/* Body figure — the LIS pointer walk for [5,2,8,6,3,9]. */
function lis74bWalkSvg(): string {
  const seq = [5, 2, 8, 6, 3, 9]
  const L = [1, 1, 2, 2, 2, 3]
  const witness = [0, 2, 5]
  const cw = 108, x0 = 60
  let s = '<svg viewBox="0 0 800 260" role="img" aria-label="The longest increasing subsequence walk for the numbers 5, 2, 8, 6, 3 and 9. Each number tile shows its ladder length: 1, 1, 2, 2, 2 and 3. The witness chain jumps from 5 to 8 to 9 with arrows, and those three tiles are green. Three is the longest climb." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="788" height="248" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="44" font-size="12.5" font-weight="700" fill="#334155">L[i] — the longest climb ENDING at position i</text>'
  for (let i = 0; i < 6; i++) {
    const x = x0 + i * cw
    const hi = witness.includes(i)
    s += '<rect x="' + x + '" y="70" width="88" height="46" rx="9" fill="' + (hi ? '#059669' : '#e2e8f0') + '" stroke="#334155" stroke-width="1.5"/>'
    s += '<text x="' + (x + 44) + '" y="90" text-anchor="middle" font-size="13.5" font-weight="700" fill="' + (hi ? '#ffffff' : '#1e293b') + '">' + seq[i] + '</text>'
    s += '<text x="' + (x + 44) + '" y="108" text-anchor="middle" font-size="10.5" fill="' + (hi ? '#e2e8f0' : '#64748b') + '">L=' + L[i] + '</text>'
    if (i < 5) s += '<text x="' + (x + 98) + '" y="98" text-anchor="middle" font-size="11" fill="#94a3b8">·</text>'
  }
  s += '<path d="M 104 138 C 200 170, 380 170, 468 140" fill="none" stroke="#059669" stroke-width="2.2"/>'
  s += '<polygon points="474,138 464,134 464,146" fill="#059669"/>'
  s += '<path d="M 516 138 C 600 170, 660 170, 688 140" fill="none" stroke="#059669" stroke-width="2.2"/>'
  s += '<polygon points="694,138 684,134 684,146" fill="#059669"/>'
  s += '<text x="36" y="206" font-size="11.5" font-weight="700" fill="#059669">the witness chain 5 → 8 → 9 (length 3); honest ties: 2 → 6 → 9 and 2 → 3 → 9</text>'
  s += '<text x="36" y="232" font-size="10.5" fill="#64748b">L[i] = 1 + max L[j] over earlier j with seq[j] &lt; seq[i] — 15 comparisons total</text>'
  s += '</svg>'
  return s
}

/* Body figure — the state-space census chart. */
function census74bSvg(): string {
  const labs = ['fib n=30', 'rod n=10', 'LCS 8×6', 'MCM n=6', 'pack 5×11', 'coins A=8', 'LIS n=6']
  const cells = [31, 10, 63, 21, 72, 9, 6]
  const work = ['Θ(n)', 'Θ(n²)', 'Θ(mn)', 'Θ(n³)', 'Θ(nW)', 'Θ(A·k)', 'Θ(n²)']
  let s = '<svg viewBox="0 0 860 300" role="img" aria-label="The state space census across the whole chapter. Each bar is the number of table cells for our pinned witness. Fibonacci has 31 cells, the rod table 10, the LCS table 63, the chain triangle 21, the knapsack table 72, the coin row 9 and the LIS ladder 6. Above each bar the big-Oh work is written." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="6" y="6" width="848" height="288" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="42" font-size="12.5" font-weight="700" fill="#334155">the chapter\'s state-space census — cells per pinned witness</text>'
  const x0 = 70, base = 220, H = 130, bw = 72, pitch = 106
  const cols = ['#2563eb', '#2563eb', '#7c3aed', '#7c3aed', '#7c3aed', '#059669', '#059669']
  for (let i = 0; i < labs.length; i++) {
    const x = x0 + i * pitch
    const h = (cells[i] / 72) * H
    s += '<rect x="' + x + '" y="' + (base - h) + '" width="' + bw + '" height="' + h + '" rx="5" fill="' + cols[i] + '"/>'
    s += '<text x="' + (x + bw / 2) + '" y="' + (base - h - 8) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">' + cells[i] + '</text>'
    s += '<text x="' + (x + bw / 2) + '" y="' + (base + 20) + '" text-anchor="middle" font-size="10" fill="#64748b">' + labs[i] + '</text>'
    s += '<text x="' + (x + bw / 2) + '" y="' + (base + 38) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">' + work[i] + '</text>'
  }
  s += '<text x="36" y="280" font-size="11" font-weight="700" fill="#334155">states first, neighbours second — the census table is the recognition cheat-sheet</text>'
  s += '</svg>'
  return s
}

export const blocks74b: Block[] = [
  { kind: 'heading', text: 'Witness Two: the Rising Ladder' },
  { kind: 'para', text: 'Hide a ladder inside a messy row of numbers. Our row: 5, 2, 8, 6, 3, 9. The longest strictly rising subsequence has length 3 — several exist. The craft question is *how would a machine find that without luck?* The answer names a sharper state than the LCS one.' },
  { kind: 'para', text: 'Define L[i] = *the longest rising climb that ENDS at position i*. The word "ends" is the whole trick: now every climb has one owner, so the state cannot double-count. A climb ending at i must sit on some earlier climb ending at j with seq[j] below seq[i]. Try them all.' },
  { kind: 'figure', caption: 'The LIS census for [5,2,8,6,3,9]: L = 1, 1, 2, 2, 2, 3; the witness chain 5→8→9 with its honest ties named.', svg: lis74bWalkSvg() },
  { kind: 'derivation', title: 'The ladder fill, walked', steps: [
    { label: 'The seeds', explanation: '$L[0] = 1$ (a lone 5) and $L[1] = 1$ — nothing before 2 is smaller.' },
    { label: 'Now,', explanation: '$L[2]$: the 8 looks back at 5 and 2 — both smaller, best is $1 + 1 = 2$. Likewise $L[3] = 2$ (over 2 or 5) and $L[4] = 2$ (over 2).' },
    { label: 'So,', explanation: '$L[5]$: the 9 looks back at everything — the best smaller neighbour is $8$ with $L[2] = 2$, so $L[5] = 3$.' },
    { label: 'Hence', explanation: '$L = [1, 1, 2, 2, 2, 3]$, the answer is $3$, and the pointer walk spells $5 \\to 8 \\to 9$ — with the ties $2 \\to 6 \\to 9$ and $2 \\to 3 \\to 9$ named honestly. Cost: $n(n-1)/2 = 15$ comparisons.' },
  ] },
  { kind: 'callout', tone: 'key', title: 'State design is the recognition prize', text: 'LIS shows the third state shape in two lessons: fib\'s state is a single index, LCS\'s is a prefix pair, knapsack\'s is (items, room), and LIS\'s is (position, "climb ends here"). Recognising a DP problem is really recognising WHICH sentence completes: "the small question is ___".' },
  { kind: 'heading', text: 'The Family Census' },
  { kind: 'para', text: 'Put the whole chapter on one card. Each member: its state, its cell count on our pinned witness, and the work the neighbours charge. Read it before any exam; read it before any design meeting.' },
  { kind: 'table', head: ['family member', 'the state (small question)', 'cells (witness)', 'total work'], rows: [
    ['fibonacci', 'the i-th number', '31 (n = 30)', 'Θ(n)'],
    ['rod cutting', 'best revenue of an i-inch rod', '10 (n = 10)', 'Θ(n²) — 55 inner loops at n = 10'],
    ['LCS', 'spine of prefix i × prefix j', '63 (8 × 6)', 'Θ(mn) — 48 comparisons'],
    ['matrix-chain', 'cheapest order of chain i..j', '21 (n = 6)', 'Θ(n³) — 35 split trials'],
    ['knapsack 0/1', 'first i items, room w', '72 (5 × 11)', 'Θ(nW)'],
    ['coin change', 'fewest coins for amount a', '9 (A = 8)', 'Θ(A · k) for k coins'],
    ['LIS', 'climb ending at position i', '6 (n = 6)', 'Θ(n²) — 15 comparisons'],
  ] },
  { kind: 'figure', caption: 'The chapter\'s census, drawn: seven witnesses, seven cell counts, seven work bills — one craft.', svg: census74bSvg() },
  { kind: 'heading', text: 'The Boundaries' },
  { kind: 'para', text: 'Recognition also means knowing the neighbours\' territory. Three boundary questions settle almost every "which technique?" exam item and design argument.' },
  { kind: 'list', marker: 'roman', items: [
    '**DP vs divide-and-conquer.** D&C subproblems are strangers — merge sort\'s halves never re-meet. DP subproblems overlap — fib(2) is reached 34 times inside fib(10). Same recursive skeleton; the overlap is the border.',
    '**DP vs greedy.** Greedy commits once, never revisits; DP considers every last move via the table. Greedy needs a proof (the exchange argument); DP needs only the two green lights. The coin purse\'s T[6] = 2 against greedy\'s 3 is the permanent warning.',
    '**DP vs plain recursion.** Plain recursion without a memo re-walks the unfolded tree — correct but exponential (2,692,537 calls at n = 30). Memoization folds it to the honest map (59 calls). Nothing about the maths changed; the bookkeeping did.',
  ] },
  { kind: 'formula', name: 'Coin-change recurrence', latex: 'T[a] = \\min_{c \\in \\text{coins}} \\{1 + T[a-c]\\},\\quad T[0] = 0', note: 'Fewest coins for amount a: the pinned row 0, 1, 2, 1, 1, 2, 2, 2, 2 for coins {1, 3, 4}.' },
  { kind: 'formula', name: 'LIS recurrence', latex: 'L[i] = 1 + \\max\\{L[j] : j < i,\\; seq[j] < seq[i]\\}', note: 'Longest climb ending at i: the pinned ladder 1, 1, 2, 2, 2, 3 with witness 5→8→9.' },
  { kind: 'formula', name: 'The two green lights', latex: '\\text{DP applies} \\iff \\text{optimal substructure} \\wedge \\text{overlapping subproblems}', note: 'Both conditions or nothing: no overlap means divide-and-conquer; no substructure means no table can be trusted.' },
  { kind: 'heading', text: 'Why the Ladder State Works' },
  { kind: 'para', text: 'The LIS state deserves its own slow walk, because choosing a state is the most creative act in the craft. A lazier first guess would be "the best climb inside the first i positions" — but that state cannot decide whether position i+1 may extend it, because it forgot where the climb ended.' },
  { kind: 'para', text: 'The fix is to sharpen the question: not "the best climb so far" but "the best climb that ENDS here". Now every state carries its own last tile, and the extension test is one comparison. Same problem, same maths — one sharper sentence, and the table became possible.' },
  { kind: 'para', text: 'The census cost follows immediately. Six states, each looking back at up to five earlier positions: 5 + 4 + 3 + 2 + 1 = 15 comparisons. Doubling the length roughly quadruples the work — the Θ(n²) bill of the census table, honest and small at these sizes.' },
  { kind: 'para', text: 'And the pointer walk is the reconstructable story. Fill L, remember one parent per cell, then start at the tallest L and hop parents backwards: from the 9 to its parent 8, from the 8 to its parent 5. The table answers how long; the pointers spell which tiles. Every DP census ends with that double bookkeeping.' },
  { kind: 'para', text: 'The boundary list earns one more pass, because each border has a famous exam shape.' },
  { kind: 'para', text: 'At the D&C border, ask: could two different calls ever ask the SAME question? Merge sort\'s left half and right half are disjoint index ranges — no call ever repeats. Quicksort\'s partitions likewise. But fib\'s and LIS\'s and the coin row\'s calls collide constantly. One question, one answer, settles the lane.' },
  { kind: 'para', text: 'At the greedy border, ask: can a PROOF carry the local choice? The coin purse shows the failure mode; lesson 8\'s exchange argument will show the licence. Between them sits the honest rule: plausible greedy is a conjecture, proved greedy is a theorem, and the table is the referee that needs neither.' },
  { kind: 'para', text: 'At the plain-recursion border, ask only: do I write answers down? The maths never changes between naive and memoized — the recurrence is identical. What changes is that the second visit to a state becomes free. Correctness comes from the recurrence; speed comes from the notebook.' },
  { kind: 'para', text: 'Each census row also carries a one-line memory hook, and collecting them is cheaper than re-deriving under exam pressure.' },
  { kind: 'table', head: ['family member', 'the hook to carry'], rows: [
    ['fibonacci', 'the tree explodes by 1.62× per step; the map grows by one box'],
    ['rod cutting', 'the naive calls double every inch (2ⁿ); the table is a row and 55 loops'],
    ['LCS', 'two prefixes, one diagonal walk — m × n comparisons'],
    ['matrix-chain', 'the triangle, band by band — splits remembered in s'],
    ['knapsack 0/1', 'every row is skip straight or take shifted — capacity spent'],
    ['coin change', 'the smallest state in the chapter: one row, try every coin'],
    ['LIS', 'the climb ENDS here — one owner per state, look back'],
  ] },
  { kind: 'para', text: 'The state-design toolbox behind those hooks has three favourite shapes, and meeting them once each is enough to recognise them forever. The INDEX shape (fib, coin, LIS-flavoured questions) names a position or amount. The PAIR shape (LCS, knapsack) names two things at once — a prefix and a prefix, items and room. The INTERVAL shape (matrix-chain) names a span with two ends. Almost every classroom DP problem is one of the three wearing a story.' },
  { kind: 'para', text: 'Choosing among them is a two-minute exercise. If progress depends on one counter, take the index shape. If it depends on two independent budgets, take the pair. If the cost of merging two neighbours matters (orders, spans, splits), take the interval. Write the state sentence first; the recurrence is usually one sentence behind it.' },
  { kind: 'para', text: 'The state-space census also hides a design warning in its last row. Look at the knapsack line: 72 cells for a tiny witness, but the shape is (n+1)(W+1) — the product of items and capacity. Let the capacity grow to 10,000 and the table grows to 50,000 cells for the same five items; let both grow and the product outruns any budget. The census is not just a description, it is a FORECAST: read its growth columns before you promise anything.' },
  { kind: 'para', text: 'The MCM row hides the opposite warning. Its cell count 21 looks SMALLER than the LCS table\'s 63 — yet its work bill is worse at scale, because each cell reads up to n − 1 split neighbours. Cells lie; cells × neighbours tell the truth. That is why the census\'s third column exists, and why the honest exam answer for MCM is Θ(n³) and not "21 cells, so it is small".' },
  { kind: 'para', text: 'One more pattern sits quietly across all seven rows, and naming it is the last recognition skill: the SEEDS. Every table in the chapter starts from trivial cells — the empty word shares nothing, a zero-inch rod earns nothing, zero amount needs zero coins, a lone element is a climb of one. Fill the seeds first, and every other cell becomes a one-sentence promise. When a DP fill goes wrong in practice, the bug is in the seeds nine times out of ten.' },
  { kind: 'para', text: 'The census chart also rewards a backward read: the SMALLEST bars mark the family\'s cheapest members, and those are the ones exams reuse because a reader can verify them by hand. Nine coin cells, six LIS cells, ten rod cells — each verifiable in a minute with a pencil. The giants (63-cell LCS, 72-cell pack) are the same craft at sketching scale. Learn the small ones exactly; carry the big ones as shapes.' },
  { kind: 'para', text: 'The LIS witness closes one more curiosity that sharpens recognition instincts: the same sequence admits DIFFERENT DP states for different questions. Ask for the longest climb and the state is (position, ends here). Ask instead for the NUMBER of distinct climbs of that best length and the state grows a second meaning — counting, not maxing, at each cell. Same tiles, same dependencies, different cell promise. The state sentence you write is the problem you actually solve, so write it with care.' },
  { kind: 'para', text: 'It also pays to notice what the census table does NOT contain. No row for shortest paths — that lives in chapter 6 as Dijkstra, where the graph shape made settle-minimum the right discipline and the overlap lived in shared vertices. No row for sorting — no optimal substructure over a total order in the DP sense. The census is the DP family\'s guest list, and knowing who is NOT on it sharpens who is.' },
]
