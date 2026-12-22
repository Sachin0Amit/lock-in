import type { Block } from '../../../src/data/library/types'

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
  <rect x="390" y="308" width="220" height="46" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.6"/>
  <text x="500" y="328" text-anchor="middle" font-size="13.5" font-weight="700" fill="#059669">1 + 1 + 3 = 5 comparisons</text>
  <text x="500" y="346" text-anchor="middle" font-size="11.5" fill="#334155">C(4) = 5 — the exact census at size four</text>
  <text x="70" y="330" font-size="12.5" font-weight="700" fill="#7c3aed">the ch.3 tree, now an invoice:</text>
  <text x="70" y="348" font-size="12" fill="#334155">the split tree you learned to draw</text>
  <text x="70" y="366" font-size="12" fill="#334155">becomes a bill you can sum to</text>
  <text x="70" y="384" font-size="12" fill="#334155">the unit comparison</text>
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
    caption: 'Figure 1. The mergesort ledger on the witness [5, 2, 8, 1]: the split tree of chapter 3 turned into an invoice, each internal node stamped with its n − 1 merge bill, the three bills boxed at 5.',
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
