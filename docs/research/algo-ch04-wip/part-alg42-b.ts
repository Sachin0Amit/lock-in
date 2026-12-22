import type { Block } from '../../../src/data/library/types'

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
  <text x="640" y="112" font-size="12" font-weight="700" fill="#d97706">the asymptote 1.39 lg n — slope 2 ln 2</text>
  <text x="640" y="128" font-size="11" fill="#d97706">the dots ride below it: the correction is real money</text>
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
    text: 'Quicksort keeps half of the divide-and-conquer skeleton and gambles away the other half. The recursion is the same shape — sort a segment by splitting it into smaller segments — but the split is no longer structural. Quicksort picks a **pivot** (here: the last element of the segment, the classic textbook choice), **partitions** the segment around it, and recurses on the two sides. The partition is beautifully honest: it compares every non-pivot key against the pivot exactly once, so an $n$-key partition always bills exactly $n - 1$ comparisons. The gamble lives entirely in *where the pivot lands*: if it lands mid-segment, the two sides are near-halves and the recursion looks like mergesort\'s; if it lands at the edge, one side is empty and nothing has been learned except that one key was in the wrong place to ask about.',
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
    caption: 'Figure 2. The gamble panel: three inputs into the same code — six sorted keys (cane tree, bill 15), the five-key witness (bill 6), eight lucky keys (balanced tree, bill 13). The scan is honest; the split shape decides everything.',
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
    text: 'Now the bad news, priced with the same ledger discipline. On an already-sorted segment, the last-element pivot is the *maximum*, so every partition splits into $n - 1$ keys on one side and zero on the other: one key settled per partition, at a cost of $n - 1$ comparisons each. The recursion never branches — it slithers. Writing $W(n)$ for the worst-case bill, the census is $W(n) = (n - 1) + W(n - 1)$ with $W(1) = 0$, and the unrolling is a single staircase.',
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
    caption: 'Figure 3. The harmonic climb: A(n)/n at the six engine points, chasing the dashed asymptote of slope 1.39 lg n — with the honest annotation that the −(4 − 2γ)·n term is still priced at n = 500 (ratio 0.773).',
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
