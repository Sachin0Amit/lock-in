
// ---------------------------------------------------------------------------
// seat 42 part part-alg42-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 71 · algorithms ch.4 · seat 4.2 ‘Mergesort and Quicksort    */
/*  Honestly’ — part A: the opening and the mergesort census. The      */
/*  honest spine is the thesis of the whole seat: mergesort sells a    */
/*  guarantee, quicksort sells a gamble, and this seat prices both     */
/*  EXACTLY — to the unit comparison, on witnesses we walk by hand.    */
/*  Figure builder: alg42MergeLedgerSvg (the [5, 2, 8, 1] split tree   */
/*  with per-node merge bills, total 5 boxed).                         */
/* ------------------------------------------------------------------ */

/* Body figure — the mergesort ledger: the split tree of the witness
   [5, 2, 8, 1] with each internal node's n − 1 merge bill shown, the
   three bills summed to 5 in a boxed total, and the ch.3 annotation
   strip at the bottom. Absolute coordinates, DLD slate palette. */
function alg42MergeLedgerSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 440" role="img" aria-label="The mergesort ledger for the witness five two eight one. The root run of size four splits into two runs of size two, each of those splits into two leaves of size one. Each internal node bills n minus 1 for its merge: the root bills 3, each size-two node bills 1, the four leaves bill 0. The total is 1 plus 1 plus 3 equals 5 comparisons, boxed, and that 5 is exactly C of 4, the engine-exact merge census at size four. The annotation strip reminds the reader that the chapter 3 split tree has become an invoice." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE MERGESORT LEDGER — [5, 2, 8, 1] PRICED AT 5 COMPARISONS</text>
  <text x="500" y="46" text-anchor="middle" font-size="12" fill="#64748b">every internal node bills n − 1 for its merge; every leaf bills 0</text>
  <line x1="500" y1="108" x2="320" y2="150" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="500" y1="108" x2="680" y2="150" stroke="#94a3b8" stroke-width="1.4"/>
  <rect x="400" y="60" width="200" height="48" rx="8" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
  <text x="500" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">run [5, 2, 8, 1] · size 4</text>
  <text x="500" y="99" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">merge bill: 4 − 1 = 3</text>
  <line x1="320" y1="198" x2="255" y2="250" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="320" y1="198" x2="385" y2="250" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="680" y1="198" x2="615" y2="250" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="680" y1="198" x2="745" y2="250" stroke="#94a3b8" stroke-width="1.4"/>
  <rect x="230" y="150" width="180" height="48" rx="8" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
  <text x="320" y="170" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">run [5, 2] · size 2</text>
  <text x="320" y="189" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">merge bill: 2 − 1 = 1</text>
  <rect x="590" y="150" width="180" height="48" rx="8" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
  <text x="680" y="170" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">run [8, 1] · size 2</text>
  <text x="680" y="189" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">merge bill: 2 − 1 = 1</text>
  <rect x="220" y="250" width="70" height="34" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="255" y="272" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">[5]</text>
  <rect x="350" y="250" width="70" height="34" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="385" y="272" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">[2]</text>
  <rect x="580" y="250" width="70" height="34" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="615" y="272" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">[8]</text>
  <rect x="710" y="250" width="70" height="34" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="745" y="272" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">[1]</text>
  <text x="255" y="300" text-anchor="middle" font-size="11" fill="#64748b">leaf · bill 0</text>
  <text x="385" y="300" text-anchor="middle" font-size="11" fill="#64748b">leaf · bill 0</text>
  <text x="615" y="300" text-anchor="middle" font-size="11" fill="#64748b">leaf · bill 0</text>
  <text x="745" y="300" text-anchor="middle" font-size="11" fill="#64748b">leaf · bill 0</text>
  <rect x="390" y="306" width="220" height="40" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.6"/>
  <text x="500" y="331" text-anchor="middle" font-size="13.5" font-weight="700" fill="#059669">1 + 1 + 3 = 5 comparisons</text>
  <text x="500" y="366" text-anchor="middle" font-size="11.5" fill="#334155">C(4) = 5 — the exact census at size four</text>
  <text x="70" y="316" font-size="12.5" font-weight="700" fill="#7c3aed">the ch.3 tree, now an invoice:</text>
  <text x="70" y="334" font-size="12" fill="#334155">the split tree you learned to draw</text>
  <text x="70" y="352" font-size="12" fill="#334155">becomes a bill you can sum to</text>
  <text x="70" y="370" font-size="12" fill="#334155">the unit comparison</text>
  <text x="500" y="388" text-anchor="middle" font-size="12" fill="#64748b">annotation strip — three facts the ledger fixes: the split is forced (2 + 2), the merge bills are forced (n − 1),</text>
  <text x="500" y="406" text-anchor="middle" font-size="12" fill="#64748b">so the total 5 is forced — no input, lucky or cruel, can move it; and at 8 keys the same ledger sums to 17,</text>
  <text x="500" y="424" text-anchor="middle" font-size="12" fill="#64748b">which is exactly n lg n − n + 1 at the power of two — the closed form the derivation below earns</text>
</svg>`
}

export const blocks42a: Block[] = [
  {
    kind: 'heading',
    text: 'Two champions, one honest ledger',
  },
  {
    kind: 'para',
    text: 'Chapter 3 taught you to trust divide-and-conquer: split the problem, conquer the halves, combine — and watch the recurrence collapse the cost. Chapter 4 has been pricing that trust all along, seat by seat, and this seat closes the sorting stage with its two champions: **mergesort** and **quicksort**. They deserve a joint chapter because they are twins with opposite temperaments. Mergesort splits every input exactly in half — $\\lfloor n/2 \\rfloor$ and $\\lceil n/2 \\rceil$ — no matter what the data looks like, so its bill is predictable to the unit comparison. Quicksort lets the *data* choose its splits, through the pivot, so its bill is a wager: brilliant on most inputs, quadratic on the cruel ones. The promise and the gamble. This seat prices both, honestly, and refuses to blur the difference between them.',
  },
  {
    kind: 'para',
    text: 'What does *honestly* mean here? It means three disciplines the previous seats have drilled. First, **exact censuses**: not $\\Theta(n \\lg n)$ as a slogan but $C(n) = 17$ at eight keys, computed and counted. Second, **walk witnesses**: every formula in this lesson is dramatized on a small array you can trace by hand — $[5, 2, 8, 1]$ for mergesort, $[3, 6, 1, 7, 2]$ for quicksort — so the abstract recurrence touches ground. Third, **the honesty of the asymptotic**: where a clean statement like $1.39\\,n \\lg n$ is only true *in the limit*, we will say so in exactly those words, and we will show the finite-$n$ correction that is still being paid at $n = 500$. Every number you are about to read is engine-verified; your job is to re-derive each one by hand, because the exam bench prices the derivation, not the memory.',
  },
  {
    kind: 'para',
    text: 'The stakes of the comparison are worth naming before any arithmetic. If you only remember slogans, mergesort and quicksort look like the same algorithm wearing different hats: both divide, both conquer, both combine, both land in $\\Theta(n \\lg n)$ on average. The honest ledger says otherwise. Mergesort\'s *worst* case is its *every* case — the split is structural, so no input can hurt it. Quicksort\'s worst case is quadratic, $n(n-1)/2$ comparisons — worse than the naive sorts of seat 4.1 on that measure — and its salvation is a probabilistic argument, the pivot-rank recursion priced in the middle of this lesson. Between those two facts sits the whole engineering culture of sorting: why libraries ship hybrids, why random pivots exist, why the guarantee has a market price. Price first, culture second.',
  },
  {
    kind: 'heading',
    text: 'Mergesort: the bill you can predict',
  },
  {
    kind: 'para',
    text: 'The mechanism takes one paragraph because chapter 3 already built it. Mergesort splits an $n$-key run into a left run of $\\lfloor n/2 \\rfloor$ keys and a right run of $\\lceil n/2 \\rceil$ keys, sorts each by the same recipe, then **merges** the two sorted runs into one. The merge is the only place comparisons happen: walking both runs left to right, it repeatedly compares the two front keys and emits the smaller — and a merge of two runs with $a$ and $b$ keys total bills *at most* $a + b - 1$ comparisons, because every comparison emits one key and the last key is emitted for free. At top level that is $n - 1$; deeper levels bill their own smaller $n - 1$s. The census writes itself.',
  },
  {
    kind: 'equation',
    latex: 'C(n) = C(\\lfloor n/2 \\rfloor) + C(\\lceil n/2 \\rceil) + (n-1), \\qquad C(1) = 0',
    note: 'the exact comparison census: two recursive halves plus the top-level merge bill n − 1. No floors are fudged and no base is waved at — every term is literal.',
  },
  {
    kind: 'para',
    text: 'One recurrence, but two regimes hide inside it, and the honest analyst keeps them separate. When $n$ is a **power of two**, every split is exact — $n/2$ and $n/2$ all the way down — and the recurrence unrolls into a closed form worth memorizing: $C(n) = n \\lg n - n + 1$. When $n$ is **not** a power of two, the floors and ceilings bite and the closed form blurs by a small amount; the recurrence itself remains the exact law. The derivation below earns the power-of-two form the substitution way; the table after the figure gives the exact engine values for every size from 2 through 8, pretty splits and awkward ones alike.',
  },
  {
    kind: 'derivation',
    title: 'Derivation 1. The power-of-two census: C(n) = n lg n − n + 1',
    statement: 'For $n$ a power of two, unroll $C(n) = 2\\,C(n/2) + (n-1)$ level by level and sum the ledger.',
    steps: [
      {
        label: 'Level 0',
        formula: 'n - 1',
        explanation: 'The top merge bills n − 1 — the whole run passes through one merge, each comparison emitting one key and the final key free.',
      },
      {
        label: 'Level 1',
        formula: '2 \\cdot \\left(\\frac{n}{2} - 1\\right) = n - 2',
        explanation: 'Two merges of half-size runs, each billing n/2 − 1; the level total is n − 2. The ledger does not shrink as fast as the tree method intuition suggests.',
      },
      {
        label: 'Level j',
        formula: '2^{j}\\left(\\frac{n}{2^{j}} - 1\\right) = n - 2^{j}',
        explanation: 'The general row: 2 to the j merges of size n over 2 to the j. Every row of this ledger is n minus the number of nodes on the row — the combine spreads work, the nodes discounts it.',
      },
      {
        label: 'Sum the rows',
        formula: 'C(n) = n \\cdot \\lg n - \\left(1 + 2 + \\ldots + \\frac{n}{2}\\right)',
        explanation: 'There are lg n rows (merge sizes n down to 2); the n-parts contribute n·lg n, and the discounts are the node counts 1 + 2 + … + n/2 — a geometric sum worth exactly n − 1.',
      },
      {
        label: 'Collect',
        formula: 'C(n) = n\\lg n - (n - 1) = n\\lg n - n + 1',
        explanation: 'Check it at n = 2: 2·1 − 2 + 1 = 1, the single comparison of one merge. Check at n = 8: 24 − 8 + 1 = 17 — the flagship exact value of the ladder.',
      },
    ],
    result: '$C(n) = n \\lg n - n + 1$ for powers of two: $C(2) = 1$, $C(4) = 5$, $C(8) = 17$, $C(16) = 49$, $C(32) = 129$ — every one engine-exact.',
  },
  {
    kind: 'para',
    text: 'Read the ladder of values once, slowly, because it is the guarantee made concrete: at 2 keys mergesort bills $1$ comparison; at 4, $5$; at 8, $17$; at 16, $49$; at 32, $129$. The growth from 17 to 49 to 129 is the linearithmic voice you learned to hear in chapter 2 — each doubling of $n$ a bit more than doubles-plus the bill, the $n \\lg n$ term flexing. And notice what is *absent* from that sentence: any mention of the input\'s order. Sorted, reversed, scrambled — the splits are structural, the merges are forced, and the bill does not move. That is what a guarantee is.',
  },
  {
    kind: 'figure',
    caption: 'The mergesort ledger on the witness [5, 2, 8, 1]: the split tree of chapter 3 turned into an invoice, each internal node stamped with its n − 1 merge bill, the three bills boxed at 5.',
    svg: alg42MergeLedgerSvg(),
  },
  {
    kind: 'para',
    text: 'The figure deserves a slow read because it is the template for every census in this seat. The root run of four keys splits into two runs of two — the split is forced, no judgment involved. Each size-two run pays a merge bill of $2 - 1 = 1$; the root pays $4 - 1 = 3$; the four leaves pay nothing, being already sorted by the definition of a one-key run. Sum the invoice: $1 + 1 + 3 = 5$, which is exactly $C(4)$ from the derivation. In chapter 3 you drew this tree to *explain* a recurrence; here it *prices* one — the same picture, a harder use, and the discipline of stamping every node with its bill is what keeps exact censuses honest.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The full merge walk on [5, 2, 8, 1], merge bill by merge bill',
    steps: [
      'Take the witness [5, 2, 8, 1] and split it structurally: left run [5, 2], right run [8, 1]; then [5, 2] splits into [5] and [2], and [8, 1] splits into [8] and [1] — three internal nodes, four leaves, the picture of Figure 1.',
      'So, merge one: [5] with [2]. One front-to-front comparison — 5 versus 2 — emits 2, then 5 follows for free. Bill: 1 comparison. Left run becomes [2, 5].',
      'Now, merge two: [8] with [1]. Identical shape: 8 versus 1 emits 1, then 8 follows free. Bill: 1 comparison. Right run becomes [1, 8].',
      'Check the final merge: [2, 5] against [1, 8]. Comparison 1: 2 versus 1 — take 1. Comparison 2: 2 versus 8 — take 2. Comparison 3: 5 versus 8 — take 5. The left run is now exhausted, so 8 is appended free. Bill: 3 comparisons; output [1, 2, 5, 8].',
      'Hence the total: 1 + 1 + 3 = 5 comparisons, matching C(4) = 5 exactly — and notice the last merge paid its full a + b − 1 = 3, the worst of its two possible bills (2 or 3 for a 2-plus-2 merge); mergesort\'s guarantee covers the sum, and this witness happened to pay top price at the top merge.',
    ],
    answer: 'The witness [5, 2, 8, 1] sorts in exactly 5 comparisons: merge bills 1, 1, and 3, summed by the ledger of Figure 1.',
  },
  {
    kind: 'table',
    head: ['n', 'C(n) exact', 'split shape', 'what the row teaches'],
    rows: [
      ['2', '1', '1 + 1', 'the base merge: one comparison, the +1 in the closed form'],
      ['3', '3', '1 + 2', 'first awkward split — the ceiling run does the extra work'],
      ['4', '5', '2 + 2', 'power of two: 4·2 − 4 + 1 = 5, the closed form lands exactly'],
      ['5', '8', '2 + 3', 'an odd child appears; the recurrence absorbs it without fuss'],
      ['6', '11', '3 + 3', 'two odd halves merge cleanly — C(6) = 2·C(3) + 5 = 11'],
      ['7', '14', '3 + 4', 'the most ragged small split, yet the bill stays near n lg n'],
      ['8', '17', '4 + 4', 'power of two: 8·3 − 8 + 1 = 17 — the flagship exact value'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The odd sizes are not rounding errors',
    text: 'Resist the temptation to treat C(3) = 3, C(5) = 8, C(6) = 11, C(7) = 14 as approximations to something prettier. They are exact, and they are the honest face of the recurrence: mergesort does not get to choose its splits, so when n is odd the floor half and the ceiling half simply differ by one, and the census tracks the difference precisely. The exam bench will hand you odd sizes on purpose. Answer from the recurrence — C(6) = C(3) + C(3) + 5 = 3 + 3 + 5 = 11 — and never from a rounded closed form.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'comparison census', def: 'the exact count of key-to-key comparisons an algorithm makes on an input of size n — for mergesort the census C(n) satisfies C(n) = C(⌊n/2⌋) + C(⌈n/2⌉) + (n − 1) with C(1) = 0.' },
      { term: 'merge bill', def: 'the comparison cost of one merge: at most a + b − 1 for runs of a and b keys, because each comparison emits one key and the final key is emitted free; the top-level merge of mergesort bills exactly n − 1 comparisons of work at most, and the census charges n − 1.' },
      { term: 'structural split', def: 'a split determined by n alone, not by the data — mergesort\'s ⌊n/2⌋ / ⌈n/2⌉ split is structural, which is precisely why its bill cannot be pushed around by any input.' },
      { term: 'power-of-two closed form', def: 'for n a power of two the census collapses to C(n) = n lg n − n + 1: 1, 5, 17, 49, 129 at n = 2, 4, 8, 16, 32 — the exact spine of the linearithmic guarantee.' },
      { term: 'walk witness', def: 'a small array traced by hand so a formula touches ground — this seat\'s witnesses are [5, 2, 8, 1] for mergesort (5 comparisons) and [3, 6, 1, 7, 2] for quicksort (6 comparisons).' },
      { term: 'guarantee', def: 'a bill that no input can inflate — mergesort sells one; the rest of this seat exists to show what quicksort sells instead, and what it costs.' },
    ],
  },
  {
    kind: 'para',
    text: 'One habit to carry into the next part: the guarantee was *cheap* to prove. It cost one structural observation — the split ignores the data — plus one honest ledger. The entire drama of quicksort is that it gives up exactly that structural observation, in exchange for speed the guarantee never offered: smaller constants, in-place partitioning, cache behavior. Whether the trade is worth it is not a moral question but a priced one, and pricing it is the business of the next part. Keep Figure 1 in your head as the control: an invoice where every node\'s bill is forced before the first key is even looked at.',
  },
]

// ---------------------------------------------------------------------------
// seat 42 part part-alg42-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 71 · algorithms ch.4 · seat 4.2 — part B: quicksort,        */
/*  priced honestly. The Lomuto walk on the witness, the cane-tree     */
/*  worst case n(n−1)/2, the balanced best, and the average-case       */
/*  repair: the pivot-rank DP, its closed form 2(n+1)H_n − 4n, and     */
/*  the finite-n honesty (ratio 0.773 at n = 500).                     */
/*  Figure builders: alg42QuicksortGambleSvg (three lanes, bills       */
/*  15 / 6 / 13) and alg42HarmonicCurveSvg (A(n)/n engine points).     */
/* ------------------------------------------------------------------ */

/* Body figure — the gamble panel: three input lanes with their
   partition-tree shapes (cane / witness / balanced) and the bills
   15 / 6 / 13 beside them. Absolute coordinates, slate palette. */
function alg42QuicksortGambleSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 440" role="img" aria-label="The quicksort gamble panel: three input lanes. Lane one, six sorted keys, every partition strips one key, the partition tree is a cane, and the bill is 15 comparisons, the quadratic worst case at n equals 6. Lane two, the witness three six one seven two of five keys, whose partitions bill 4 then 1 and 1, six comparisons in all. Lane three, eight keys with pivots landing mid-run, a balanced partition tree billed at 13, the best-case bill at n equals 8. Same algorithm, three fates; the split shape sets the total." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE QUICKSORT GAMBLE — SAME ALGORITHM, THREE FATES</text>
  <text x="500" y="46" text-anchor="middle" font-size="12" fill="#64748b">the partition scan is honest (n − 1 comparisons); the split shape decides the total</text>
  <rect x="40" y="60" width="290" height="310" rx="10" fill="#e2e8f0" opacity="0.45"/>
  <text x="185" y="84" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">LANE 1 · SORTED INPUT</text>
  <text x="185" y="102" text-anchor="middle" font-size="11.5" fill="#334155">[1, 2, 3, 4, 5, 6] · six keys</text>
  <line x1="180" y1="130" x2="180" y2="238" stroke="#dc2626" stroke-width="1.4"/>
  <rect x="164" y="118" width="32" height="20" rx="4" fill="#ffffff" stroke="#dc2626" stroke-width="1.3"/>
  <rect x="164" y="148" width="32" height="20" rx="4" fill="#ffffff" stroke="#dc2626" stroke-width="1.3"/>
  <rect x="164" y="178" width="32" height="20" rx="4" fill="#ffffff" stroke="#dc2626" stroke-width="1.3"/>
  <rect x="164" y="208" width="32" height="20" rx="4" fill="#ffffff" stroke="#dc2626" stroke-width="1.3"/>
  <text x="218" y="133" font-size="11.5" fill="#334155">pivot 6: splits 5 | 0</text>
  <text x="218" y="163" font-size="11.5" fill="#334155">pivot 5: splits 4 | 0</text>
  <text x="218" y="193" font-size="11.5" fill="#334155">pivot 4: splits 3 | 0</text>
  <text x="218" y="223" font-size="11.5" fill="#334155">the cane continues…</text>
  <rect x="85" y="252" width="200" height="48" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.6"/>
  <text x="185" y="273" text-anchor="middle" font-size="14" font-weight="700" fill="#dc2626">bill 15</text>
  <text x="185" y="291" text-anchor="middle" font-size="11.5" fill="#334155">W(6) = 6·5/2 — the cane tree</text>
  <text x="185" y="318" text-anchor="middle" font-size="11.5" fill="#64748b">every pivot is the current maximum:</text>
  <text x="185" y="334" text-anchor="middle" font-size="11.5" fill="#64748b">each partition bills n − 1 and strips one key</text>
  <rect x="355" y="60" width="290" height="310" rx="10" fill="#e2e8f0" opacity="0.45"/>
  <text x="500" y="84" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">LANE 2 · THE WITNESS</text>
  <text x="500" y="102" text-anchor="middle" font-size="11.5" fill="#334155">[3, 6, 1, 7, 2] · five keys</text>
  <line x1="500" y1="140" x2="445" y2="180" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="500" y1="140" x2="555" y2="180" stroke="#94a3b8" stroke-width="1.4"/>
  <rect x="478" y="118" width="44" height="22" rx="5" fill="#ffffff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="500" y="133" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">5 keys</text>
  <rect x="423" y="180" width="44" height="22" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="445" y="195" text-anchor="middle" font-size="11.5" fill="#334155">1 key</text>
  <rect x="533" y="180" width="44" height="22" rx="5" fill="#ffffff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="555" y="195" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">3 keys</text>
  <line x1="555" y1="202" x2="528" y2="232" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="555" y1="202" x2="582" y2="232" stroke="#94a3b8" stroke-width="1.2"/>
  <rect x="506" y="232" width="44" height="22" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="528" y="247" text-anchor="middle" font-size="11.5" fill="#334155">1 key</text>
  <rect x="560" y="232" width="44" height="22" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="582" y="247" text-anchor="middle" font-size="11.5" fill="#334155">1 key</text>
  <rect x="400" y="276" width="200" height="48" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/>
  <text x="500" y="297" text-anchor="middle" font-size="14" font-weight="700" fill="#2563eb">bill 6</text>
  <text x="500" y="315" text-anchor="middle" font-size="11.5" fill="#334155">partition 4, then 1 + 1</text>
  <text x="500" y="342" text-anchor="middle" font-size="11.5" fill="#64748b">pivot 2 lands at rank two:</text>
  <text x="500" y="358" text-anchor="middle" font-size="11.5" fill="#64748b">[1, 2, 3, 6, 7] after the last partition</text>
  <rect x="670" y="60" width="290" height="310" rx="10" fill="#e2e8f0" opacity="0.45"/>
  <text x="815" y="84" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">LANE 3 · THE BALANCED DRAW</text>
  <text x="815" y="102" text-anchor="middle" font-size="11.5" fill="#334155">eight keys · pivots land mid-run</text>
  <line x1="815" y1="142" x2="760" y2="180" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="815" y1="142" x2="870" y2="180" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="760" y1="204" x2="735" y2="232" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="760" y1="204" x2="785" y2="232" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="870" y1="204" x2="845" y2="232" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="870" y1="204" x2="895" y2="232" stroke="#94a3b8" stroke-width="1.2"/>
  <rect x="793" y="122" width="44" height="22" rx="5" fill="#ffffff" stroke="#059669" stroke-width="1.4"/>
  <text x="815" y="137" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">8 keys</text>
  <rect x="738" y="180" width="44" height="22" rx="5" fill="#ffffff" stroke="#059669" stroke-width="1.3"/>
  <text x="760" y="195" text-anchor="middle" font-size="11.5" fill="#334155">3 keys</text>
  <rect x="848" y="180" width="44" height="22" rx="5" fill="#ffffff" stroke="#059669" stroke-width="1.3"/>
  <text x="870" y="195" text-anchor="middle" font-size="11.5" fill="#334155">4 keys</text>
  <rect x="713" y="232" width="44" height="22" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="735" y="247" text-anchor="middle" font-size="11.5" fill="#334155">1</text>
  <rect x="763" y="232" width="44" height="22" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="785" y="247" text-anchor="middle" font-size="11.5" fill="#334155">1</text>
  <rect x="823" y="232" width="44" height="22" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="845" y="247" text-anchor="middle" font-size="11.5" fill="#334155">1</text>
  <rect x="873" y="232" width="44" height="22" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="895" y="247" text-anchor="middle" font-size="11.5" fill="#334155">2</text>
  <rect x="715" y="276" width="200" height="48" rx="8" fill="#ffffff" stroke="#059669" stroke-width="1.6"/>
  <text x="815" y="297" text-anchor="middle" font-size="14" font-weight="700" fill="#059669">bill 13</text>
  <text x="815" y="315" text-anchor="middle" font-size="11.5" fill="#334155">B(8) = 7 + B(3) + B(4) = 13</text>
  <text x="815" y="342" text-anchor="middle" font-size="11.5" fill="#64748b">the best case — a luck dividend,</text>
  <text x="815" y="358" text-anchor="middle" font-size="11.5" fill="#64748b">not a promise</text>
  <text x="500" y="396" text-anchor="middle" font-size="12" fill="#64748b">annotation strip — mergesort bills every input like lane three and calls it a guarantee; quicksort rolls for the split on every recursive call,</text>
  <text x="500" y="414" text-anchor="middle" font-size="12" fill="#64748b">and lane one is not a rare accident: sorted or nearly-sorted files — the common case in practice — produce the cane. The honest question,</text>
  <text x="500" y="430" text-anchor="middle" font-size="12" fill="#64748b">priced in the sections below: what does the typical roll cost, and what exactly do we mean by typical?</text>
</svg>`
}

/* Body figure — the harmonic climb: A(n)/n at the engine points
   n = 2, 4, 8, 16, 32, 64 with the dashed asymptote direction and
   the honest finite-n annotation. */
function alg42HarmonicCurveSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 440" role="img" aria-label="The average comparisons per key, A of n over n, plotted at the engine points: n equals 2 gives 0.5000, n equals 4 gives 1.2083, n equals 8 gives 2.1152, n equals 16 gives 3.1840, n equals 32 gives 4.3706, n equals 64 gives 5.6360. The dots climb along a dashed asymptote of slope about 1.39 per doubling step, and the honest annotation states that 1.39 n log n is asymptotic only: the minus 4 minus 2 gamma times n correction term is still priced at n equals 500, where the ratio to the lead term is 0.773." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">A(n)/n — THE HARMONIC CLIMB, ENGINE POINTS ONLY</text>
  <text x="500" y="46" text-anchor="middle" font-size="12" fill="#64748b">comparisons per key at n = 2, 4, 8, 16, 32, 64; the dashed line is the asymptote the dots chase</text>
  <line x1="100" y1="310" x2="900" y2="310" stroke="#e2e8f0" stroke-width="1"/>
  <line x1="100" y1="280" x2="900" y2="280" stroke="#e2e8f0" stroke-width="1"/>
  <line x1="100" y1="250" x2="900" y2="250" stroke="#e2e8f0" stroke-width="1"/>
  <line x1="100" y1="220" x2="900" y2="220" stroke="#e2e8f0" stroke-width="1"/>
  <line x1="100" y1="190" x2="900" y2="190" stroke="#e2e8f0" stroke-width="1"/>
  <line x1="100" y1="160" x2="900" y2="160" stroke="#e2e8f0" stroke-width="1"/>
  <text x="88" y="314" text-anchor="end" font-size="11" fill="#94a3b8">1</text>
  <text x="88" y="284" text-anchor="end" font-size="11" fill="#94a3b8">2</text>
  <text x="88" y="254" text-anchor="end" font-size="11" fill="#94a3b8">3</text>
  <text x="88" y="224" text-anchor="end" font-size="11" fill="#94a3b8">4</text>
  <text x="88" y="194" text-anchor="end" font-size="11" fill="#94a3b8">5</text>
  <text x="88" y="164" text-anchor="end" font-size="11" fill="#94a3b8">6</text>
  <line x1="100" y1="60" x2="100" y2="340" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="100" y1="340" x2="900" y2="340" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="100" y1="298" x2="900" y2="91" stroke="#d97706" stroke-width="1.6" stroke-dasharray="7 5"/>
  <text x="150" y="104" font-size="12" font-weight="700" fill="#d97706">the asymptote 1.39 lg n — slope 2 ln 2</text>
  <text x="150" y="120" font-size="11" fill="#d97706">the dots ride below it: the correction is real money</text>
  <polyline points="100,325 260,304 420,277 580,245 740,209 900,171" fill="none" stroke="#2563eb" stroke-width="2"/>
  <circle cx="100" cy="325" r="5" fill="#2563eb"/>
  <circle cx="260" cy="304" r="5" fill="#2563eb"/>
  <circle cx="420" cy="277" r="5" fill="#2563eb"/>
  <circle cx="580" cy="245" r="5" fill="#2563eb"/>
  <circle cx="740" cy="209" r="5" fill="#2563eb"/>
  <circle cx="900" cy="171" r="5" fill="#2563eb"/>
  <text x="112" y="342" font-size="11.5" font-weight="700" fill="#334155">0.5000</text>
  <text x="272" y="318" font-size="11.5" font-weight="700" fill="#334155">1.2083</text>
  <text x="432" y="291" font-size="11.5" font-weight="700" fill="#334155">2.1152</text>
  <text x="592" y="259" font-size="11.5" font-weight="700" fill="#334155">3.1840</text>
  <text x="752" y="223" font-size="11.5" font-weight="700" fill="#334155">4.3706</text>
  <text x="828" y="158" font-size="11.5" font-weight="700" fill="#334155">5.6360</text>
  <text x="100" y="358" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">2</text>
  <text x="260" y="358" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">4</text>
  <text x="420" y="358" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">8</text>
  <text x="580" y="358" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">16</text>
  <text x="740" y="358" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">32</text>
  <text x="900" y="358" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">64</text>
  <text x="500" y="378" text-anchor="middle" font-size="11.5" fill="#64748b">n on doubling steps — each dot is one power of two</text>
  <text x="104" y="58" font-size="11.5" font-weight="700" fill="#334155">A(n)/n</text>
  <rect x="120" y="396" width="760" height="34" rx="7" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/>
  <text x="500" y="418" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">≈ 1.39 n lg n — asymptotic; the −(4 − 2γ)·n term still priced at n = 500 (ratio 0.773)</text>
</svg>`
}

export const blocks42b: Block[] = [
  {
    kind: 'heading',
    text: 'Quicksort: the bill you can only bet on',
  },
  {
    kind: 'para',
    text: 'Quicksort keeps half of the divide-and-conquer skeleton and gambles away the other half. The recursion is the same shape — sort a segment by splitting it into smaller segments — but the split is no longer structural. Quicksort picks a **pivot** (here: the last element of the segment, the classic textbook choice), **partitions** the segment around it, and recurses on the two sides. The partition is beautifully honest: it compares every non-pivot key against the pivot exactly once, so an $n$-key partition always bills exactly n - 1 \\text{ comparisons}. The gamble lives entirely in *where the pivot lands*: if it lands mid-segment, the two sides are near-halves and the recursion looks like mergesort\'s; if it lands at the edge, one side is empty and nothing has been learned except that one key was in the wrong place to ask about.',
  },
  {
    kind: 'para',
    text: 'The **Lomuto partition** is the scheme we census, because its bookkeeping is airtight. Walk the segment with a scan index; every key that is $\\le$ the pivot joins a growing "small side" at the front of the segment; every key that is bigger stays put on the far side; after the scan, swap the pivot into the seam between the sides — it has just met its final sorted position, so no recursive call will ever touch it again. The total bill is exactly $n - 1$ scan comparisons plus $O(1)$ swap work. Sort the two sides recursively and the whole algorithm\'s comparison census obeys $Q(n) = (n-1) + Q(L) + Q(R)$, where $L$ and $R$ are the two side sizes with $L + R = n - 1$. Mergesort\'s recurrence had $L$ and $R$ pinned to $\\lfloor n/2 \\rfloor$ and $\\lceil n/2 \\rceil$ by the gods of arithmetic; quicksort\'s $L$ and $R$ are chosen by the data. Everything that follows is the study of that one free variable.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The Lomuto walk on the witness [3, 6, 1, 7, 2], pivot = last element',
    steps: [
      'Take the witness [3, 6, 1, 7, 2]: the pivot is 2, the last key, and the scan region is the four keys before it — the pivot is never compared against itself, so this partition bills at most 4 comparisons.',
      'So, scan key 3: 3 > 2, it stays on the big side — comparison 1. Scan key 6: 6 > 2, stays — comparison 2. Scan key 1: 1 ≤ 2, it joins the small side, swapping forward: the array breathes to [1, 6, 3, 7, 2] — comparison 3. Scan key 7: 7 > 2, stays — comparison 4.',
      'Now, place the pivot: swap 2 with the first big-side key (the 6), landing it in the seam: [1, 2, 3, 7, 6]. Pivot 2 sits at its final rank; the left side is [1], the right side is [3, 7, 6]. Bill so far: 4.',
      'Check the recursion: the left side [1] is a one-key base case — free. The right side [3, 7, 6] partitions with pivot 6: scan 3 (3 ≤ 6 — comparison 5), scan 7 (7 > 6 — comparison 6), then 6 swaps into its seam: [3, 6, 7]. Its sides [3] and [7] are base cases.',
      'Hence the total: 4 + 1 + 1 = 6 comparisons — the top partition\'s four scans plus the last partition\'s two, one per scanned key — and the array reads [1, 2, 3, 6, 7]: sorted.',
    ],
    answer: 'The witness sorts in exactly 6 comparisons (partition 4 + 1 + 1), ending at [1, 2, 3, 6, 7].',
  },
  {
    kind: 'figure',
    caption: 'The gamble panel: three inputs into the same code — six sorted keys (cane tree, bill 15), the five-key witness (bill 6), eight lucky keys (balanced tree, bill 13). The scan is honest; the split shape decides everything.',
    svg: alg42QuicksortGambleSvg(),
  },
  {
    kind: 'para',
    text: 'Hold the panel\'s three bills side by side and the personality clash becomes quantitative. Lane one: six keys, already sorted, and the deterministic last-element pivot meets them like a match to kindling — every partition strips exactly one key, the tree is a cane, the bill is $15$. Lane three: eight keys whose pivots happened to land mid-run, splitting $8$ into $3$ and $4$, and the bill is $13$ — barely more than mergesort\'s $17$-comparison *guarantee* at the same size, and note that $13 < 17$: on its good days quicksort is genuinely cheaper than the guarantee it refuses to buy. Lane two is our witness, and its six comparisons are neither the best nor the worst of anything — just an honest middle showing that real inputs land on the continuum, not at the poles.',
  },
  {
    kind: 'heading',
    text: 'The worst case, priced: n(n − 1)/2',
  },
  {
    kind: 'para',
    text: 'Now the bad news, priced with the same ledger discipline. On an already-sorted segment, the last-element pivot is the *maximum*, so every partition splits into $n - 1$ keys on one side and zero on the other: one key settled per partition, at a cost of n - 1 \\text{ comparisons} each. The recursion never branches — it slithers. Writing $W(n)$ for the worst-case bill, the census is $W(n) = (n - 1) + W(n - 1)$ with $W(1) = 0$, and the unrolling is a single staircase.',
  },
  {
    kind: 'derivation',
    title: 'Derivation 2. Unrolling the cane: W(n) = (n − 1) + W(n − 1)',
    statement: 'On sorted input the last-element pivot strips exactly one key per partition, billing $n - 1$ and recursing on $n - 1$ keys.',
    steps: [
      {
        label: 'First steps',
        formula: 'W(n) = (n-1) + (n-2) + W(n-2)',
        explanation: 'Strip two keys, pay two scans: the partition on n keys bills n − 1; the partition on the surviving n − 1 keys bills n − 2. The staircase has begun.',
      },
      {
        label: 'Full unroll',
        formula: 'W(n) = (n-1) + (n-2) + \\ldots + 2 + 1 + W(1)',
        explanation: 'The recursion slides all the way down to the one-key base case, which bills nothing — every rung of the staircase is a partition scan.',
      },
      {
        label: 'Close the sum',
        formula: 'W(n) = \\frac{n(n-1)}{2}',
        explanation: 'The staircase is the triangular number: 1 + 2 + … + (n − 1) = n(n − 1)/2. At n = 6 that is 15 — lane one of Figure 2 — and at n = 8 it is 28.',
      },
    ],
    result: '$W(n) = n(n-1)/2$: quadratic, and it arrives on *sorted input* — the most common data shape in practice, not a pathological curiosity.',
  },
  {
    kind: 'para',
    text: 'Stop and compare against the guarantee you just priced. Mergesort at $n = 8$ bills $17$ comparisons on *every* input, sorted or not. Quicksort with a last-element pivot at $n = 8$ bills $28$ on the sorted input and $13$ on a lucky one. The best case beats the guarantee; the worst case loses to it by half again — and both of quicksort\'s numbers belong to the *same deterministic algorithm on the same size*. That is what "gamble" means on a ledger: not folklore, but a spread of outcomes wide enough that the choice of algorithm is a portfolio decision. And the cruel twist deserves its own sentence: the cane is not triggered by adversarial worst cases hidden in a lab — it is triggered by data that is already in order, which is what most real data mostly is.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Nearly-sorted is still cane country',
    text: 'The exact census needs perfectly sorted input for the full n(n−1)/2, but nearly-sorted input — a few insertions into an ordered file, the classic log or ledger scenario — keeps the pivot landing near the edge, and the tree stays a short cane. The quadratic tax is not a cliff you fall off only at the exact worst case; it is a slope you start sliding down as soon as the splits go lopsided. Deterministic edge-pivot quicksort on ordered-ish data is the precise failure mode that randomized and median-of-three pivots were invented to defuse.',
  },
  {
    kind: 'heading',
    text: 'The best case: balanced pivots, billed exactly',
  },
  {
    kind: 'para',
    text: 'The good news has its own census. If every pivot lands mid-run, the recursion mirrors mergesort\'s structural split — and the census keeps the same shape, with one honest wrinkle: the pivot itself is removed from circulation after its partition, so the two sides hold $n - 1$ keys in total, not $n$. Writing $B(n)$ for the best-case bill: $B(n) = (n-1) + B(\\lfloor (n-1)/2 \\rfloor) + B(\\lceil (n-1)/2 \\rceil)$, with $B(1) = 0$. The floors and ceilings are back because $n - 1$ is odd whenever $n$ is even — the best-case splitter on eight keys must divide *seven* keys into $3$ and $4$, not two fours.',
  },
  {
    kind: 'para',
    text: 'The engine values make the ladder concrete: $B(4) = 3 + B(1) + B(2) = 3 + 0 + 1 = 4$; $B(7) = 6 + B(3) + B(3) = 6 + 2 + 2 = 10$; $B(8) = 7 + B(3) + B(4) = 7 + 2 + 4 = 13$. Growth-wise the best case rides just under $n \\lg n$ — the pivot-tax of one comparison per key, per level, with the $-n$ discount arriving because each level recursion operates on one fewer key than the level above. Two honest observations before the average case. First, $B(8) = 13 < C(8) = 17$: quicksort\'s good days are genuinely cheaper than mergesort\'s every days, which is why the gamble sells at all. Second, the best case is a *dividend, not a promise* — no deterministic pivot rule can force mid-run landings on unknown data, and the moment the data is sorted, lane one opens beneath you.',
  },
  {
    kind: 'heading',
    text: 'The average: the repair, priced by pivot rank',
  },
  {
    kind: 'para',
    text: 'So the gamble has a spread — $13$ to $28$ at eight keys — and a spread without an expectation is not a price. The repair is the classic move of this book: make the randomness *explicit*, then average over it honestly. Model the input as a random permutation, which makes the pivot\'s **rank** — its position in the sorted order — a uniformly random value from $1$ to $n$. Rank $k$ partitions the segment into sides of $k - 1$ and $n - k$ keys, bills $n - 1$ for the scan, and recurses on the two sides. Average over the $n$ equally likely ranks and the expected census $A(n)$ obeys a recurrence that is the pivot-rank recursion itself.',
  },
  {
    kind: 'equation',
    latex: 'A(n) = (n-1) + \\frac{1}{n} \\sum_{k=1}^{n} \\Bigl( A(k-1) + A(n-k) \\Bigr), \\qquad A(1) = 0',
    note: 'the pivot-rank DP: partition bill n − 1, then the average over all n ranks of the two side bills. A(0) = A(1) = 0; the sum is the expectation written out honestly.',
  },
  {
    kind: 'derivation',
    title: 'Derivation 3. The 3 × 3 pivot-case ledger that prices A(3)',
    statement: 'Three keys, three equally likely pivot ranks; for each rank, bill the partition and the two sides — a ledger of three cases by three bill columns.',
    steps: [
      {
        label: 'Rank 1 (pivot smallest)',
        formula: '2 + A(0) + A(2) = 2 + 0 + 1 = 3',
        explanation: 'The pivot is the minimum: sides of 0 and 2 keys. The two-key side bills A(2) = 1 — its own single comparison, priced two paragraphs down.',
      },
      {
        label: 'Rank 2 (pivot middle)',
        formula: '2 + A(1) + A(1) = 2 + 0 + 0 = 2',
        explanation: 'The luckiest rank at n = 3: both sides are base cases, so the bill is the bare partition scan. This is the row the best case is made of.',
      },
      {
        label: 'Rank 3 (pivot largest)',
        formula: '2 + A(2) + A(0) = 2 + 1 + 0 = 3',
        explanation: 'The mirror of rank 1: the two-key side recurses, billing 1. The cane row — this is the rank a sorted input forces every single time.',
      },
      {
        label: 'Average the cases',
        formula: 'A(3) = \\frac{3 + 2 + 3}{3} = \\frac{8}{3} \\approx 2.6667',
        explanation: 'Each rank arrives with probability 1/3 on a random permutation, so the expected bill is the plain mean of the three case bills: 8/3. The three-case ledger and the closed-form DP agree — cross-checks all the way down.',
      },
    ],
    result: '$A(3) = 8/3 \\approx 2.6667$ comparisons — between the best case $B(3) = 2$ and the worst $W(3) = 3$, exactly as an honest average should sit.',
  },
  {
    kind: 'para',
    text: 'The same arithmetic at the next sizes, engine-exact: $A(2) = 1$ (one key, one partition, no recursion — the average *is* the partition); $A(4) = 29/6 \\approx 4.8333$; and $A(8) = 16.9214$. That last number is the headline of the whole part, so let it land: the *average* quicksort bill at eight keys is $16.9214$ comparisons, sitting between the best case $13$ and the worst $28$, and — the detail that matters — just barely *under* mergesort\'s guaranteed $17$. The gamble, priced in expectation, beats the guarantee at $n = 8$ by a quarter of a comparison. Thin margins like that are exactly why the next paragraph exists: the average needs a closed form before anyone should trust it at scale.',
  },
  {
    kind: 'para',
    text: 'The closed form is one of the small miracles of the pivot-rank recursion. Unroll the DP, regroup the double sum by *prefix sums* — each sub-census $A(j)$ gets multiplied by the number of ranks that produce a side of size $j$, which grows linearly — and the whole recurrence collapses to a harmonic number:',
  },
  {
    kind: 'equation',
    latex: 'A(n) = 2(n+1)H_n - 4n, \\qquad H_n = 1 + \\frac{1}{2} + \\frac{1}{3} + \\ldots + \\frac{1}{n}',
    note: 'exact for every n — the DP and this closed form agree to the digit at n = 8 (16.9214) and at n = 500. The harmonic number H_n is the price of averaging over ranks.',
  },
  {
    kind: 'para',
    text: 'Verify the miracle once by hand, at $n = 8$, because trusting closed forms without one contact point is exactly the habit this book forbids. $H_8 = 1 + \\tfrac{1}{2} + \\tfrac{1}{3} + \\tfrac{1}{4} + \\tfrac{1}{5} + \\tfrac{1}{6} + \\tfrac{1}{7} + \\tfrac{1}{8} = 2.717857\\ldots$; then $2 \\times 9 \\times 2.717857 = 48.9214\\ldots$, minus $4 \\times 8 = 32$ leaves $16.9214\\ldots$ — the DP\'s digit pattern, exactly. The engine confirms the same exact contact at $n = 500$. A formula that matches a hand-walked DP at both a toy size and a production size, to the last digit, has earned its keep — and it has also earned the scrutiny its leading term is about to receive.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The asymptotic honesty — read the fine print before quoting 1.39',
    text: 'Here is the sentence the exam bench will hold you to: A(n) ~ 2n ln n + O(n), which in base-2 logs reads ≈ 1.39 n lg n AS n → ∞ — an asymptotic statement, true in the limit, not an identity at any finite n. The proof is in the closed form: 2(n+1)H_n − 4n = 2n ln n − (4 − 2γ)n + (lower order), and that linear correction — 4 − 2γ ≈ 2.8456 comparisons per key — is still being paid in full at n = 500, where the engine prices A(500)/(2·500·ln 500) = 0.773. More than a fifth of the lead term\'s bill is discount at five hundred keys. Saying "quicksort averages 1.39 n lg n" without the asymptotic qualifier is the exact dishonesty this seat exists to kill.',
  },
  {
    kind: 'figure',
    caption: 'The harmonic climb: A(n)/n at the six engine points, chasing the dashed asymptote of slope 1.39 lg n — with the honest annotation that the −(4 − 2γ)·n term is still priced at n = 500 (ratio 0.773).',
    svg: alg42HarmonicCurveSvg(),
  },
  {
    kind: 'para',
    text: 'Read Figure 3 the way the seat teaches you to read censuses: dots first, story second. The dots are engine values only — $0.5000$, $1.2083$, $2.1152$, $3.1840$, $4.3706$, $5.6360$ comparisons per key at $n = 2, 4, 8, 16, 32, 64$ — and the climb from each dot to the next is a bit more than one comparison per key per doubling, which is the linearithmic voice again, now in per-key units. The dashed line above the dots is $1.39 \\lg n$, the lead term alone, and the visible gap between line and dots *is* the $-(4 - 2\\gamma)n$ correction drawn to scale: it shrinks relatively as $n$ grows, but at $n = 500$ — well past the right edge of this plot — the ratio is still $0.773$. The curve never touches its asymptote on any $n$ you will ever sort; it merely, honestly, approaches.',
  },
  {
    kind: 'para',
    text: 'One closing synthesis before the heapsort detour. The average-case DP did something subtle that deserves naming: it converted a *spread* (lane one to lane three of Figure 2) into a *price* ($16.9214$ at eight keys). That conversion is the whole content of "expected $\\Theta(n \\lg n)$" — a claim that is meaningless as a slogan and exact as a census. And the price has a fine-print clause the callout forced us to keep: the expected bill beats mergesort\'s guarantee at $n = 8$, but the guarantee is a floor while the expectation is a mean, and a mean can be dragged by its tail. The tail is quadratic, the tail is reachable by ordinary sorted data, and the next part asks the natural question: is there a sort that buys linearithmic behavior *without* the gamble?',
  },
]

// ---------------------------------------------------------------------------
// seat 42 part part-alg42-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 71 · algorithms ch.4 · seat 4.2 — part C: the heapsort      */
/*  cross-reference (structure belongs to the data-structures book;    */
/*  the sift census is OURS), the guarantee-vs-gamble close, the       */
/*  5-item quiz (key [2, 0, 4, 2, 3]) and the 12-exercise ladder       */
/*  with two solution-strip figures.                                   */
/*  Figure builders: alg42HeapSiftSvg (build-heap census, 14 boxed),   */
/*  alg42MergeStripSvg + alg42LomutoStripSvg (solution strips).        */
/* ------------------------------------------------------------------ */

/* Body figure — the build-heap sift census on the ten-key witness
   [4, 1, 3, 2, 16, 9, 10, 14, 8, 7]: the array drawn as a tree, the
   five sift bills stamped beside the sifted nodes, total 14 boxed. */
function alg42HeapSiftSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 440" role="img" aria-label="The build-heap sift census on the ten-key witness four one three two sixteen nine ten fourteen eight seven. The array is drawn as a tree: node a1 holds 4, a2 holds 1, a3 holds 3, a4 holds 2, a5 holds 16, a6 holds 9, a7 holds 10, a8 holds 14, a9 holds 8, a10 holds 7. Sifting from node a5 down to a1 bills 1, 2, 2, 3 and 6 comparisons respectively, and the total 14 is boxed. The general ceiling is 2 n comparisons, twenty here. The bill is ours, engine-computed on this witness." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE BUILD-HEAP SIFT CENSUS — TEN KEYS, FOURTEEN COMPARISONS</text>
  <text x="500" y="46" text-anchor="middle" font-size="12" fill="#64748b">witness [4, 1, 3, 2, 16, 9, 10, 14, 8, 7] · sift from the last parent a5 down to the root a1</text>
  <line x1="500" y1="122" x2="350" y2="170" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="500" y1="122" x2="650" y2="170" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="350" y1="192" x2="270" y2="240" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="350" y1="192" x2="430" y2="240" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="650" y1="192" x2="570" y2="240" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="650" y1="192" x2="730" y2="240" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="270" y1="262" x2="210" y2="310" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="270" y1="262" x2="330" y2="310" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="430" y1="262" x2="470" y2="310" stroke="#94a3b8" stroke-width="1.2"/>
  <circle cx="500" cy="100" r="22" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="500" y="105" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">4</text>
  <text x="472" y="96" text-anchor="end" font-size="11" fill="#64748b">a1</text>
  <rect x="528" y="90" width="52" height="20" rx="5" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.2"/>
  <text x="554" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">s5 · 6</text>
  <circle cx="350" cy="170" r="22" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="350" y="175" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">1</text>
  <text x="322" y="166" text-anchor="end" font-size="11" fill="#64748b">a2</text>
  <rect x="378" y="160" width="52" height="20" rx="5" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.2"/>
  <text x="404" y="174" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">s4 · 3</text>
  <circle cx="650" cy="170" r="22" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="650" y="175" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">3</text>
  <text x="622" y="166" text-anchor="end" font-size="11" fill="#64748b">a3</text>
  <rect x="678" y="160" width="52" height="20" rx="5" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.2"/>
  <text x="704" y="174" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">s3 · 2</text>
  <circle cx="270" cy="240" r="22" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="270" y="245" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">2</text>
  <text x="242" y="236" text-anchor="end" font-size="11" fill="#64748b">a4</text>
  <rect x="298" y="230" width="52" height="20" rx="5" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.2"/>
  <text x="324" y="244" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">s2 · 2</text>
  <circle cx="430" cy="240" r="22" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="430" y="245" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">16</text>
  <text x="402" y="236" text-anchor="end" font-size="11" fill="#64748b">a5</text>
  <rect x="458" y="230" width="52" height="20" rx="5" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.2"/>
  <text x="484" y="244" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">s1 · 1</text>
  <circle cx="570" cy="240" r="22" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="570" y="245" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">9</text>
  <text x="542" y="236" text-anchor="end" font-size="11" fill="#64748b">a6</text>
  <circle cx="730" cy="240" r="22" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="730" y="245" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">10</text>
  <text x="702" y="236" text-anchor="end" font-size="11" fill="#64748b">a7</text>
  <circle cx="210" cy="310" r="22" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="210" y="315" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">14</text>
  <text x="182" y="306" text-anchor="end" font-size="11" fill="#64748b">a8</text>
  <circle cx="330" cy="310" r="22" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="330" y="315" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">8</text>
  <text x="302" y="306" text-anchor="end" font-size="11" fill="#64748b">a9</text>
  <circle cx="470" cy="310" r="22" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="470" y="315" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">7</text>
  <text x="442" y="306" text-anchor="end" font-size="11" fill="#64748b">a10</text>
  <text x="660" y="66" text-anchor="middle" font-size="11" fill="#64748b">a sift of one level bills 1–2:</text>
  <text x="660" y="80" text-anchor="middle" font-size="11" fill="#64748b">pick the larger child, compare, sink</text>
  <rect x="800" y="86" width="176" height="150" rx="8" fill="#ffffff" stroke="#1e293b" stroke-width="1.3"/>
  <text x="812" y="106" font-size="11.5" font-weight="700" fill="#334155">s1 · sift at a5 (16): 1</text>
  <text x="812" y="128" font-size="11.5" font-weight="700" fill="#334155">s2 · sift at a4 (2): 2</text>
  <text x="812" y="150" font-size="11.5" font-weight="700" fill="#334155">s3 · sift at a3 (3): 2</text>
  <text x="812" y="172" font-size="11.5" font-weight="700" fill="#334155">s4 · sift at a2 (1): 3</text>
  <text x="812" y="194" font-size="11.5" font-weight="700" fill="#334155">s5 · sift at a1 (4): 6</text>
  <text x="812" y="220" font-size="10.8" fill="#64748b">parents a6…a10 are the only</text>
  <text x="812" y="232" font-size="10.8" fill="#64748b">nodes that own children</text>
  <rect x="800" y="252" width="176" height="46" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.6"/>
  <text x="888" y="272" text-anchor="middle" font-size="13.5" font-weight="700" fill="#059669">1 + 2 + 2 + 3 + 6 = 14</text>
  <text x="888" y="290" text-anchor="middle" font-size="11.5" fill="#334155">the build bill, boxed</text>
  <text x="60" y="368" font-size="12.5" font-weight="700" fill="#7c3aed">what each sift pays for:</text>
  <text x="60" y="386" font-size="12" fill="#334155">every level of descent costs a larger-child pick</text>
  <text x="60" y="404" font-size="12" fill="#334155">(1 comparison for two children, 1 for one)</text>
  <text x="60" y="422" font-size="12" fill="#334155">plus one node-versus-child comparison</text>
  <text x="620" y="384" text-anchor="middle" font-size="12" fill="#64748b">the sifted heap reads [16, 14, 10, 8, 7, 9, 3, 2, 4, 1] —</text>
  <text x="620" y="402" text-anchor="middle" font-size="12" fill="#64748b">every parent now dominates its children; 14 sits well under</text>
  <text x="620" y="420" text-anchor="middle" font-size="12" fill="#64748b">the ceiling 2n = 20 — the bill is OURS, engine-computed, never borrowed</text>
</svg>`
}

/* Solution figure — the merge walk strip: two sorted runs, one pass,
   tick marks at each comparison, the free ride for the survivor. */
function alg42MergeStripSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 260" role="img" aria-label="Solution strip: merging the sorted runs two five and one eight in one pass. Tick one compares two with one and emits one. Tick two compares two with eight and emits two. Tick three compares five with eight and emits five. The remaining eight rides free. Output one two five eight, three comparisons total." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">SOLUTION STRIP — MERGING [2, 5] AND [1, 8] IN ONE PASS</text>
  <text x="500" y="44" text-anchor="middle" font-size="11.5" fill="#64748b">tick by tick: three comparisons, then the survivor rides free</text>
  <line x1="165" y1="154" x2="165" y2="190" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="165" y1="98" x2="225" y2="190" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="225" y1="98" x2="285" y2="190" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="225" y1="154" x2="345" y2="190" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="100" y="86" text-anchor="end" font-size="11.5" font-weight="700" fill="#334155">run L</text>
  <rect x="140" y="64" width="50" height="34" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="165" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">2</text>
  <rect x="200" y="64" width="50" height="34" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="225" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">5</text>
  <text x="100" y="142" text-anchor="end" font-size="11.5" font-weight="700" fill="#334155">run R</text>
  <rect x="140" y="120" width="50" height="34" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="165" y="142" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">1</text>
  <rect x="200" y="120" width="50" height="34" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="225" y="142" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">8</text>
  <text x="100" y="212" text-anchor="end" font-size="11.5" font-weight="700" fill="#059669">merged</text>
  <rect x="140" y="190" width="50" height="34" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="165" y="212" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">1</text>
  <rect x="200" y="190" width="50" height="34" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="225" y="212" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">2</text>
  <rect x="260" y="190" width="50" height="34" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="285" y="212" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">5</text>
  <rect x="320" y="190" width="50" height="34" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3"/>
  <text x="345" y="212" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">8</text>
  <line x1="195" y1="228" x2="195" y2="240" stroke="#2563eb" stroke-width="1.6"/>
  <text x="195" y="252" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">tick 1</text>
  <line x1="255" y1="228" x2="255" y2="240" stroke="#2563eb" stroke-width="1.6"/>
  <text x="255" y="252" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">tick 2</text>
  <line x1="315" y1="228" x2="315" y2="240" stroke="#2563eb" stroke-width="1.6"/>
  <text x="315" y="252" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">tick 3</text>
  <rect x="560" y="64" width="400" height="130" rx="8" fill="#ffffff" stroke="#1e293b" stroke-width="1.3"/>
  <text x="576" y="90" font-size="11.5" font-weight="700" fill="#2563eb">tick 1 · compare 2 vs 1 → emit 1</text>
  <text x="576" y="118" font-size="11.5" font-weight="700" fill="#2563eb">tick 2 · compare 2 vs 8 → emit 2</text>
  <text x="576" y="146" font-size="11.5" font-weight="700" fill="#2563eb">tick 3 · compare 5 vs 8 → emit 5</text>
  <text x="576" y="176" font-size="11.5" font-weight="700" fill="#64748b">run L empty → 8 appended free</text>
  <rect x="560" y="206" width="400" height="40" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="760" y="231" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">3 comparisons — the 2 + 2 merge at its ceiling, as on the witness</text>
</svg>`
}

/* Solution figure — the Lomuto partition walk strip: five keys, one
   pivot, four scan ticks, the seam swap, the bill 4. */
function alg42LomutoStripSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 260" role="img" aria-label="Solution strip: Lomuto partition of three six one seven two with pivot two. Tick one scans three, bigger, stays. Tick two scans six, bigger, stays. Tick three scans one, at most the pivot, joins the small side with a swap. Tick four scans seven, bigger, stays. The pivot swaps into the seam and lands at rank two: one two three seven six. Four comparisons, the bill n minus one." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">SOLUTION STRIP — LOMUTO PARTITION OF [3, 6, 1, 7, 2], PIVOT 2</text>
  <text x="500" y="44" text-anchor="middle" font-size="11.5" fill="#64748b">one scan pass, four ticks, one seam swap — the partition bills n − 1 = 4</text>
  <text x="88" y="86" text-anchor="end" font-size="11.5" font-weight="700" fill="#334155">before</text>
  <rect x="120" y="64" width="58" height="34" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="149" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">3</text>
  <rect x="188" y="64" width="58" height="34" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="217" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">6</text>
  <rect x="256" y="64" width="58" height="34" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="285" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">1</text>
  <rect x="324" y="64" width="58" height="34" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <text x="353" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">7</text>
  <rect x="392" y="64" width="58" height="34" rx="6" fill="#ffffff" stroke="#d97706" stroke-width="1.8"/>
  <text x="421" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#d97706">2</text>
  <text x="120" y="115" font-size="11" fill="#d97706">the orange 2 is the pivot — the last key, never self-compared</text>
  <rect x="560" y="58" width="410" height="120" rx="8" fill="#ffffff" stroke="#1e293b" stroke-width="1.3"/>
  <text x="576" y="82" font-size="11.5" font-weight="700" fill="#2563eb">tick 1 · scan 3: 3 > 2 → stays put</text>
  <text x="576" y="106" font-size="11.5" font-weight="700" fill="#2563eb">tick 2 · scan 6: 6 > 2 → stays put</text>
  <text x="576" y="130" font-size="11.5" font-weight="700" fill="#2563eb">tick 3 · scan 1: 1 ≤ 2 → joins the small side (swap)</text>
  <text x="576" y="154" font-size="11.5" font-weight="700" fill="#2563eb">tick 4 · scan 7: 7 > 2 → stays put</text>
  <text x="88" y="182" text-anchor="end" font-size="11.5" font-weight="700" fill="#2563eb">after</text>
  <rect x="120" y="160" width="58" height="34" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>
  <text x="149" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">1</text>
  <rect x="188" y="160" width="58" height="34" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>
  <text x="217" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">2</text>
  <rect x="256" y="160" width="58" height="34" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>
  <text x="285" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">3</text>
  <rect x="324" y="160" width="58" height="34" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>
  <text x="353" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">7</text>
  <rect x="392" y="160" width="58" height="34" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>
  <text x="421" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">6</text>
  <text x="470" y="196" font-size="11" fill="#2563eb">← pivot landed at rank two, in the seam</text>
  <rect x="120" y="206" width="330" height="46" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="285" y="234" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">bill: 4 comparisons — the top partition of the witness</text>
  <text x="620" y="234" font-size="11.5" fill="#64748b">then [1] is free and [3, 7, 6] bills 1 + 1: the witness totals 6</text>
</svg>`
}

export const blocks42c: Block[] = [
  {
    kind: 'heading',
    text: 'Heapsort, billed in passing',
  },
  {
    kind: 'para',
    text: 'The guarantee-versus-gamble story has a third character, and it enters this seat only as a cross-reference: **heapsort**. The heap *structure* — the array read as a binary tree, every parent dominating its children — belongs to the data-structures book, and that is where you should go for sift-up, sift-down, and the extraction loop. What belongs *here* is the census habit: heapsort\'s build phase makes no comparisons between data and algorithm luck — no pivot, no structural split — so its bill is a pure sift ledger, and we can price one on our own witness. Take $[4, 1, 3, 2, 16, 9, 10, 14, 8, 7]$: ten keys, five of them parents (positions $a_1$ through $a_5$; leaves $a_6$ through $a_{10}$ own no children). Build-heap sifts from the last parent, $a_5$, down to the root, $a_1$, and every comparison it ever spends is spent picking larger children and sinking keys.',
  },
  {
    kind: 'para',
    text: 'The per-sift bills, each one checkable against Figure 4: at $a_5$, the key $16$ faces a single child ($7$) — one comparison, no sink. At $a_4$, the key $2$ faces two children ($14$ and $8$): one to pick $14$, one to compare and sink — two. At $a_3$, the key $3$ mirrors that shape against $9$ and $10$ — two. At $a_2$, the key $1$ sinks twice, past $16$ and then past $7$ — three. At $a_1$, the key $4$ takes the long slide, past $16$, past $14$, past $8$ — six, the deepest sift the witness allows. Sum the ledger: $1 + 2 + 2 + 3 + 6 = 14$ comparisons, and the heap stands as $[16, 14, 10, 8, 7, 9, 3, 2, 4, 1]$, every parent dominating its children.',
  },
  {
    kind: 'figure',
    caption: 'The build-heap sift census on [4, 1, 3, 2, 16, 9, 10, 14, 8, 7]: the array as a tree, the five sift bills stamped at their nodes, 14 boxed — our bill, engine-computed, never a borrowed figure.',
    svg: alg42HeapSiftSvg(),
  },
  {
    kind: 'para',
    text: 'Two honesty flags before the close. First, the general law: a sift of one level costs at most two comparisons — pick the larger child, compare — so a build over $n$ keys never exceeds $2n$ comparisons in total, and our witness\'s $14$ sits comfortably under its ceiling of $20$. That $\\le 2n$ bound is why build-heap is called *linear* without apology, and it is a genuinely guarantee-flavored number: no input can inflate it. Second, provenance: the $14$ is **our** sift bill, computed by this seat\'s engine on this seat\'s witness — it must never be quoted as somebody else\'s textbook figure. Structure by citation, arithmetic by derivation: that division of labor is the whole study-never-reproduce discipline, and this figure is its cleanest demonstration.',
  },
  {
    kind: 'heading',
    text: 'The close: guarantee versus gamble, priced',
  },
  {
    kind: 'para',
    text: 'Assemble the lesson\'s three bills into one frame. Mergesort sells the **guarantee**: a structural split pins the census, $C(n) = n \\lg n - n + 1$ at powers of two — $17$ at eight keys, $129$ at thirty-two — and no input can move the number. Quicksort sells the **gamble**: the pivot\'s rank is the free variable, the deterministic version\'s worst case is the cane at $n(n-1)/2$ — $15$ at six keys on sorted input, a tax on the most common data shape there is — and its salvation is the average, priced by the pivot-rank DP at $A(8) = 16.9214$ comparisons, with the closed form $2(n+1)H_n - 4n$ matching to the digit. Heapsort sells **certainty without gambling**: no input can push build-heap past $2n$, and the extraction loop keeps the whole sort linearithmic — in exchange for constants and cache behavior the other two do not suffer.',
  },
  {
    kind: 'para',
    text: 'Now the honest decision rule, stated as a price comparison rather than a loyalty oath. If your data might already be ordered and your worst case must be bounded, the guarantee is the purchase: mergesort, or heapsort if memory is the binding constraint. If you may randomize — and randomizing the pivot is one line — the gamble collapses into the average, and the average is a genuinely better price: $1.39\\,n \\lg n$ as $n$ grows, against mergesort\'s $1\\,n \\lg n$ bill with heavier constants per comparison. What the seat forbids is the middle vice: quoting the average as if it were a promise, or the worst case as if it were typical. Each champion\'s bill is honest exactly as stated — a guarantee, a gamble, or a sift ledger — and dishonest the moment it is dressed as one of the others.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The thesis, one breath long',
    text: 'Mergesort\'s guarantee and quicksort\'s gamble are the same divide-and-conquer skeleton priced under different split regimes — one pinned by structure, one by luck — and the entire craft of sorting in practice is choosing, or randomizing away, the split regime your data deserves.',
  },
  {
    kind: 'list',
    items: [
      'Structural split, forced bills: mergesort — C(n) = C(⌊n/2⌋) + C(⌈n/2⌉) + (n − 1), exactly n lg n − n + 1 at powers of two, identical on every input.',
      'Data-chosen split, gambled bills: quicksort — partition honest at n − 1, sides chosen by the pivot rank; worst n(n−1)/2 on sorted input, best-case ladder 4 / 10 / 13 at n = 4 / 7 / 8.',
      'Random ranks, priced bills: the DP A(n) = (n − 1) + (1/n)·Σ, closed form 2(n+1)H_n − 4n, exact at n = 8 and n = 500; the asymptotic lead 1.39 n lg n with the −(4 − 2γ)n correction still priced at 0.773.',
      'No split at all, sifted bills: heapsort — build-heap ≤ 2n comparisons, our ten-key witness billing exactly 14, the extraction loop carrying the sort linearithmic.',
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The mergesort census at $n = 8$ bills exactly how many comparisons — and on which inputs?',
        options: [
          '14 — the ceiling run of the merge at half size',
          '16 — two merges of 7 plus one of 2',
          '17 — and on every input, since the split is structural',
          '24 — n lg n itself, with no discount',
          'it varies — 13 on lucky inputs, 28 on sorted ones',
        ],
        answer: 2,
        explain: 'C(8) = 8·3 − 8 + 1 = 17 exactly, and the census is input-independent: the floor/ceiling split is structural, so no arrangement of eight keys can move the bill.',
      },
      {
        q: 'The witness $[5, 2, 8, 1]$ sorts in exactly 5 comparisons. Which per-merge ledger matches that bill?',
        options: [
          '1 + 1 + 3 — the two size-2 merges, then the root merge at its ceiling',
          '2 + 3 — the split itself is billed one per child',
          '4 + 1 — one partition pass plus one final merge',
          '3 + 3 — six minus the free final key, counted twice',
          '5 + 0 — the merges are free and the split pays everything',
        ],
        answer: 0,
        explain: 'Merging [5] with [2] bills 1, [8] with [1] bills 1, and the root merge of [2, 5] with [1, 8] bills 3 — one per compared pair, the survivor appended free.',
      },
      {
        q: 'Deterministic quicksort with a last-element pivot meets an already-sorted run of 8 keys. What is the bill, and why is that answer scary in practice?',
        options: [
          '13 — the balanced best case still applies',
          '17 — mergesort\'s census, since both are linearithmic',
          '15 — the six-key cane, scaled by one rung',
          '56 — double-counted partition scans',
          '28 — the cane: every partition strips one key, 7 + 6 + … + 1',
        ],
        answer: 4,
        explain: 'Sorted input makes the last key the maximum every time, so W(n) = (n−1) + W(n−1) unrolls to n(n−1)/2 = 28 at n = 8 — and sorted data is the common case, not a pathology.',
      },
      {
        q: 'The average quicksort bill at eight keys, $A(8)$, is engine-priced at what value — and which closed form lands on it exactly?',
        options: [
          '13 — the best-case bill, since averages track best cases',
          '17 — mergesort\'s census imported as a placeholder',
          '16.9214 — matched to the digit by 2(n+1)H_n − 4n',
          '28 — the worst case, since averages must cover it',
          '2.1152 — the per-key figure misread as a total',
        ],
        answer: 2,
        explain: 'The pivot-rank DP gives A(8) = 16.9214, and 2·9·H_8 − 4·8 = 48.9214 − 32 reproduces it exactly; 2.1152 is A(8)/8, the per-key dot on Figure 3.',
      },
      {
        q: 'The honest asymptotic statement for quicksort\'s average is ≈ 1.39 n lg n. What does the engine ratio $A(500)/(2 \\cdot 500 \\ln 500) = 0.773$ tell you about quoting it?',
        options: [
          '1.0 — the asymptote is reached by n = 500',
          '0.5 — half the bill is still unaccounted for',
          '0.8456 — the γ constant misquoted as a ratio',
          '0.773 — the −(4 − 2γ)·n term is still priced in full',
          '1.39 — the lead term overcharges, so double it',
        ],
        answer: 3,
        explain: 'At five hundred keys the true average sits at 77.3% of the lead term 2n ln n: the linear correction 4 − 2γ ≈ 2.8456 per key is real money, so 1.39 n lg n must be quoted as asymptotic, never as an identity.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'State the mergesort census recurrence with its base case, then evaluate $C(16)$ and $C(32)$ from it — first by recurrence, then by the power-of-two closed form.',
            solution: [
              'Take the census C(n) = C(⌊n/2⌋) + C(⌈n/2⌉) + (n − 1) with C(1) = 0: two recursive halves, plus the top-level merge billed at n − 1, the number of comparisons that emit n − 1 keys before the last rides free.',
              'So, by recurrence: C(2) = 1, C(4) = 1 + 1 + 3 = 5, C(8) = 5 + 5 + 7 = 17, C(16) = 17 + 17 + 15 = 49, and C(32) = 49 + 49 + 31 = 129 — each rung adds the next merge bill to two copies of the rung below.',
              'Now, by closed form at the powers of two: C(n) = n lg n − n + 1 gives C(16) = 16·4 − 16 + 1 = 49 and C(32) = 32·5 − 32 + 1 = 129 — identical digits, the derivation and the recurrence in exact contact.',
              'Hence C(16) = 49 and C(32) = 129, and the agreement of two independent routes is the receipt that the census is exact, not asymptotic.',
            ],
            answer: 'C(16) = 49; C(32) = 129',
          },
          {
            q: 'Write the worst-case census recurrence for deterministic quicksort on sorted input with a last-element pivot, and evaluate $W(10)$ both by unrolling and by the closed form.',
            solution: [
              'Take W(n) = (n − 1) + W(n − 1) with W(1) = 0: on sorted input the last key is the maximum, so each partition bills its full n − 1 scan and strips exactly one key, leaving a single recursive side.',
              'So, unroll: W(10) = 9 + 8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 — one staircase rung per stripped key, nine rungs in all, no branching anywhere.',
              'Check the sum by the triangular-number closed form: W(10) = 10·9/2 = 45, and adding the nine rungs by hand gives the same 45 — the staircase and the formula agree.',
              'Hence W(10) = 45 comparisons, and the honest caption is that this bill is reached on already-sorted data — the cane tree of Figure 2, one size larger.',
            ],
            answer: 'W(10) = 45',
          },
          {
            q: 'State the best-case recurrence for quicksort and evaluate $B(16)$ from the engine ladder $B(4) = 4$, $B(7) = 10$, $B(8) = 13$.',
            solution: [
              'Take B(n) = (n − 1) + B(⌊(n − 1)/2⌋) + B(⌈(n − 1)/2⌉) with B(1) = 0: the pivot bills its scan and retires, leaving n − 1 keys to split as evenly as the floor and ceiling allow.',
              'So, at n = 16 the pivot bills 15 and the fifteen survivors split into 7 and 8: B(16) = 15 + B(7) + B(8) — note the asymmetry is forced, because fifteen is odd.',
              'Now, substitute the engine rungs: B(7) = 10 and B(8) = 13, so B(16) = 15 + 10 + 13 = 38 — every ingredient engine-verified before the sum.',
              'Hence B(16) = 38, comfortably under mergesort\'s C(16) = 49 at the same size — the luck dividend priced at sixteen keys.',
            ],
            answer: 'B(16) = 38',
          },
          {
            q: 'The closed form for the average is $A(n) = 2(n+1)H_n - 4n$. Evaluate it at $n = 2$ and confirm it lands on the DP value $A(2) = 1$.',
            solution: [
              'Take the harmonic number first: H_2 = 1 + 1/2 = 3/2 — the only input the closed form needs beyond n itself.',
              'So, 2(n + 1)H_n at n = 2 reads 2 · 3 · 3/2 = 9, and the subtraction term 4n = 8 now has something honest to subtract from.',
              'Check against the DP by hand: A(2) = 1 + (1/2)(A(0) + A(1) + A(1) + A(0)) = 1 + 0 = 1 — the partition bills its single comparison and both sides are base cases.',
              'Hence 9 − 8 = 1 = A(2): the closed form and the DP in exact contact at the smallest nontrivial size, the habit this seat demands before any formula is quoted.',
            ],
            answer: 'A(2) = 1 — closed form and DP agree',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Walk the merge of $[2, 5]$ with $[1, 8]$ tick by tick, bill it, and confirm it reproduces the root-merge bill of the witness $[5, 2, 8, 1]$.',
            solution: [
              'Take the two runs in their front-to-front posture: run L shows 2 then 5, run R shows 1 then 8, and the merge can only compare the two fronts on each tick.',
              'So, tick 1 compares 2 with 1: the 1 wins and is emitted. Tick 2 compares 2 with 8: the 2 wins and is emitted. Tick 3 compares 5 with 8: the 5 wins and is emitted.',
              'Now, the left run is empty, so the surviving 8 is appended with no comparison at all — the free final key that every merge bill discounts for.',
              'Check the arithmetic against the census: three ticks is a + b − 1 = 2 + 2 − 1 = 3, the ceiling bill of a 2-plus-2 merge, and the solution strip below draws the ticks.',
              'Hence the bill is 3, which is exactly the root-merge line of Figure 1 — the third and largest entry in the witness ledger 1 + 1 + 3 = 5.',
            ],
            answer: '3 comparisons; output [1, 2, 5, 8] — the root-merge bill of Figure 1',
            figures: [
              {
                caption: 'Solution strip — the merge of [2, 5] and [1, 8] as a one-pass walk with tick marks at each comparison and the free ride for the final survivor.',
                svg: alg42MergeStripSvg(),
              },
            ],
          },
          {
            q: 'Walk the Lomuto partition of $[3, 6, 1, 7, 2]$ with last-element pivot, tick by tick, and state the array after the pivot lands.',
            solution: [
              'Take the pivot as the last key, 2, and remember the scan covers only the four keys before it — the pivot is never compared against itself, so the bill tops out at n − 1 = 4.',
              'So, tick 1 scans 3: bigger, stays. Tick 2 scans 6: bigger, stays. Tick 3 scans 1: at most the pivot, so it swaps forward into the small side, the array breathing to [1, 6, 3, 7, 2]. Tick 4 scans 7: bigger, stays.',
              'Now, the seam swap: the pivot 2 trades places with the first big-side key, the 6, landing at rank two — the array reads [1, 2, 3, 7, 6] with [1] and [3, 7, 6] awaiting recursion.',
              'Check the bill: four ticks for four scanned keys, the seam swap costing comparisons — zero — which is why the partition census counts scans and never swaps.',
              'Hence the partition bills exactly 4, the top line of the witness total 4 + 1 + 1 = 6, and the solution strip below draws all four ticks and the landing.',
            ],
            answer: '4 comparisons; the array reads [1, 2, 3, 7, 6] with pivot 2 at rank two',
            figures: [
              {
                caption: 'Solution strip — the Lomuto partition of [3, 6, 1, 7, 2]: four scan ticks, the seam swap, pivot 2 landing at rank two, bill 4.',
                svg: alg42LomutoStripSvg(),
              },
            ],
          },
          {
            q: 'Merge $[1, 2]$ with $[3, 4]$ and bill it. Why is the answer *smaller* than the 3 billed by merging $[2, 5]$ with $[1, 8]$, at the same sizes?',
            solution: [
              'Take the fronts: run L shows 1 then 2, run R shows 3 then 4, and every element of L is smaller than every element of R — the runs are already ordered with respect to each other.',
              'So, tick 1 compares 1 with 3: the 1 wins and is emitted. Tick 2 compares 2 with 3: the 2 wins and is emitted.',
              'Now, run L is exhausted, so the whole of run R — both the 3 and the 4 — is appended free, with no further comparisons.',
              'Check the census: two ticks, not the ceiling a + b − 1 = 3 — this merge hit its floor, because early exhaustion skipped a comparison the interleaved witness was forced to spend.',
              'Hence merging [1, 2] with [3, 4] bills 2, and the size-pair 2 + 2 can bill 2 or 3 depending on interleaving — which is precisely why the seat\'s mergesort census charges the ceiling n − 1 and says so.',
            ],
            answer: '2 comparisons — the floor of the 2 + 2 merge, met because one run exhausts early',
          },
          {
            q: 'Sort $[2, 1, 4, 3]$ by quicksort with last-element pivots, billing every partition. Confirm the total equals the best-case census $B(4) = 4$.',
            solution: [
              'Take the top partition: pivot 3 (the last key), scan region 2, 1, 4. Tick on 2: at most the pivot, stays. Tick on 1: at most, stays. Tick on 4: bigger, stays. Bill: 3.',
              'So, the seam swap puts 3 at rank three — the array reads [2, 1, 3, 4] — with left side [2, 1] and right side [4], a one-key base case.',
              'Now, the left side partitions with pivot 1: the scan of 2 bills one comparison, 2 > 1, and the seam swap lands 1 at rank one: [1, 2]. Bill: 1.',
              'Check the ladder against the census: 3 + 1 = 4 = B(4) = 3 + B(1) + B(2), and the splits were 3-and-0 then 1-and-1 — as balanced as four keys allow.',
              'Hence the total is 4 comparisons, and this small witness shows the best case is not an abstraction: it is a specific pivot luck that an input can actually earn.',
            ],
            answer: '4 comparisons — B(4) realized on [2, 1, 4, 3]',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The flagship craft item: compute $A(4)$ by walking the four-term DP sum term by term, using $A(0) = A(1) = 0$, $A(2) = 1$, $A(3) = 8/3$.',
            solution: [
              'Take the DP at n = 4: A(4) = 3 + (1/4)·[A(0) + A(3) + A(1) + A(2) + A(2) + A(1) + A(3) + A(0)] — the partition bills 3, and the four terms are the four pivot ranks, each naming its two side sizes.',
              'So, term one and term four, the edge ranks: A(0) + A(3) = 0 + 8/3 = 8/3 apiece — the pivot at either end leaves a three-key run that recurses at the full average.',
              'Now, terms two and three, the middle ranks: A(1) + A(2) = 0 + 1 = 1 apiece — the pivot splits off a lone base-case key and a pair that bills its single comparison.',
              'Check the sum: 8/3 + 1 + 1 + 8/3 = 16/3 + 2 = 22/3, and one quarter of that is 22/12 = 11/6 — the average side-bill the four ranks contribute.',
              'Hence A(4) = 3 + 11/6 = 18/6 + 11/6 = 29/6 ≈ 4.8333, engine-exact — and the same term-by-term walk at larger n is exactly what the harmonic closed form automates.',
            ],
            answer: 'A(4) = 29/6 ≈ 4.8333',
          },
          {
            q: 'Re-derive $A(3) = 8/3$ from the three pivot-case bills, then state where each case sits on the best-to-worst spectrum.',
            solution: [
              'Take the three ranks with their side sizes and bills: rank 1 (pivot smallest) bills 2 + A(0) + A(2) = 3; rank 2 (pivot middle) bills 2 + A(1) + A(1) = 2; rank 3 (pivot largest) bills 2 + A(2) + A(0) = 3.',
              'So, the ledger is 3, 2, 3 over three equally likely ranks — two cane-shaped rows bracketing one lucky middle row, the whole spectrum of a three-key sort in three numbers.',
              'Now, average honestly: each rank arrives with probability 1/3 on a random permutation, so A(3) = (3 + 2 + 3)/3 = 8/3 ≈ 2.6667.',
              'Check the placement: B(3) = 2 and W(3) = 3 bracket the average from both sides, as an expectation must — and 8/3 sits nearer the worst, a first hint of the cane\'s pull.',
              'Hence A(3) = 8/3, the derivation of part B reproduced from raw ingredients — the exam bench\'s favorite size precisely because every bill fits on one line.',
            ],
            answer: 'A(3) = 8/3 ≈ 2.6667, between B(3) = 2 and W(3) = 3',
          },
          {
            q: 'Form the per-key point $A(8)/8$ from the engine value $A(8) = 16.9214$, and place it on Figure 3\'s ladder of dots.',
            solution: [
              'Take the engine total and divide by the key count: 16.9214 / 8 = 2.115175, which the engine rounds and prints as 2.1152 — the third dot from the left on the harmonic climb.',
              'So, the per-key bill at eight keys is a bit over two comparisons per key, sitting between the four-key dot 1.2083 and the sixteen-key dot 3.1840.',
              'Now, compare with the asymptote drawn on the figure: 1.39 lg 8 = 1.39 · 3 ≈ 4.17, more than double the actual dot — the gap is the −(4 − 2γ)n correction and the small-n wiggle, drawn to scale.',
              'Check the trend: each doubling adds roughly 1.0 to 1.2 comparisons per key, the visible pace at which the dots chase the dashed line without reaching it.',
              'Hence A(8)/8 = 2.1152, engine-exact, and the honest caption is that per-key averages, not slogans, are what the figure plots.',
            ],
            answer: 'A(8)/8 = 2.1152 — the third dot of Figure 3',
          },
          {
            q: 'Asymptotic honesty, final drill: interpret the engine ratio $A(500)/(2 \\cdot 500 \\ln 500) = 0.773$, and state what may and may not be claimed about $1.39\\,n \\lg n$ at $n = 500$.',
            solution: [
              'Take the ratio apart: the denominator 2 · 500 · ln 500 is the lead term of the asymptotic expansion alone, the 1.39 n lg n slogan in its natural-log dress, with no corrections.',
              'So, a ratio of 0.773 says the true average at five hundred keys is 77.3% of that lead term — the closed form 2(n + 1)H_n − 4n is still discounting it by the −(4 − 2γ)n term, about 2.85 comparisons per key.',
              'Now, what may be claimed: A(n) ~ 2n ln n + O(n), true as n → ∞, with the harmonic closed form exact at every n the engine checks, n = 8 and n = 500 included.',
              'Check what may not: "quicksort averages 1.39 n lg n at n = 500" — false at that size by 23%, and false in spirit at every finite size, because the asymptote is a direction, not a destination.',
              'Hence the honest sentence: the average is linearithmic, its lead coefficient is 1.39 in base-2 logs, and the correction term is priced in full at n = 500 with ratio 0.773 — quoted exactly that way or not at all.',
            ],
            answer: '0.773 — the −(4 − 2γ)·n correction is still priced; 1.39 n lg n is asymptotic only',
          },
        ],
      },
    ],
  },
]
