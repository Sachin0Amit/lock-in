import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 68 · algorithms ch.3 · seat 3.4 'The Census: Subarray,      */
/*  Strassen, Closest Pair' — part C: the last third (the closest-pair */
/*  census on OUR 8 points with the δ-strip panel, the chapter close,  */
/*  the quiz [3,2,4,1,3] per V-ALG34, and the exercise ladder).        */
/* ------------------------------------------------------------------ */

/* Solution figure — the δ-strip panel: the 8 points, the dividing
   line, the strip, and the y-window read. ABSOLUTE coordinates. */
function alg34DeltaStripSvg(): string {
  const pts: Array<[number, number]> = [
    [0, 12], [2, 3], [3, 4], [6, 11], [8, 0], [11, 10], [13, 13], [16, 4],
  ]
  let art = ''
  // axes frame: x 0..16 -> 60..700 (40 px per unit), y 0..14 -> 210..40 (≈12.1 px per unit)
  const X = (x: number) => 60 + x * 40
  const Y = (y: number) => 210 - y * 12.1
  art += `<line x1="60" y1="210" x2="700" y2="210" stroke="#334155" stroke-width="1.2"/>`
  art += `<line x1="60" y1="210" x2="60" y2="40" stroke="#334155" stroke-width="1.2"/>`
  art += `<text x="716" y="214" text-anchor="start" font-size="10.5" fill="#64748b">x</text>`
  art += `<text x="52" y="34" text-anchor="end" font-size="10.5" fill="#64748b">y</text>`
  // the strip: |x - 7| < delta = 1.4142  ->  x in (5.586, 8.414) -> 283.4..396.6
  art += `<rect x="283" y="40" width="114" height="170" rx="7" fill="#d97706" fill-opacity="0.12" stroke="#d97706" stroke-width="1.3"/>`
  art += `<text x="340" y="32" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706">the δ/2-strip: |x − 7| &lt; δ = 1.414</text>`
  // the dividing line x = 7
  art += `<line x1="340" y1="40" x2="340" y2="210" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 3"/>`
  art += `<text x="250" y="228" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706">the split line x = 7</text>`
  // the 8 points; closest pair joined
  for (const [px, py] of pts) {
    const inStrip = Math.abs(px - 7) < 1.4142
    art += `<circle cx="${X(px)}" cy="${Y(py)}" r="5" fill="${inStrip ? '#d97706' : '#2563eb'}" fill-opacity="0.9" stroke="#1e293b" stroke-width="1"/>`
    if (px === 6) {
      art += `<text x="308" y="95" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">(${px}, ${py})</text>`
    } else if (px === 8) {
      art += `<text x="368" y="192" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">(${px}, ${py})</text>`
    } else {
      art += `<text x="${X(px)}" y="${Y(py) - 9}" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">(${px}, ${py})</text>`
    }
  }
  art += `<line x1="${X(2)}" y1="${Y(3)}" x2="${X(3)}" y2="${Y(4)}" stroke="#059669" stroke-width="2.2"/>`
  art += `<text x="66" y="128" text-anchor="start" font-size="11" font-weight="700" fill="#059669">closest pair: distance √2 = 1.4142</text>`
  art += `<text x="24" y="252" text-anchor="start" font-size="11" fill="#64748b">strip points (amber): (6, 11) and (8, 0) — their y-gap 11 ≥ δ, so the window rule compares them with NO pair at all</text>`
  art += `<text x="24" y="272" text-anchor="start" font-size="11" fill="#64748b">the best crossing pair (6, 11)–(11, 10) costs √26 = 5.099 — safely above δ, the halves' census stands</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 300" role="img" aria-label="The delta-strip panel for the closest-pair divide census: our eight points plotted with the split line at x equals 7, the strip of half-width delta 1.414 around it holding the two amber points 6,11 and 8,0, the closest pair 2,3 and 3,4 joined in green at distance square root of 2 equals 1.4142, and the best crossing pair 6,11 to 11,10 at 5.099 safely above delta." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">THE δ-STRIP CENSUS — our 8 points, the split, the strip, the honest window</text>
  ${art}
</svg>`
}

export const blocks34c: Block[] = [
  {
    kind: 'heading',
    text: 'The closest pair: the frame on a distance',
  },
  {
    kind: 'para',
    text: 'The third census row is the frame\'s finest hour, because here the combine step must invent a GEOMETRIC argument to stay cheap. The problem: given $n$ points in the plane, find the two with the smallest separation. The brute force prices all $\\binom{8}{2} = 28$ pairs of this chapter\'s point set — $\\Theta(n^2)$ work, and the engine\'s brute census lands the closest pair $[(2, 3), (3, 4)]$ at distance $\\sqrt{2} = 1.414214$ (rounded $1.41$), with the second-closest $[(11, 10), (13, 13)]$ at $\\sqrt{13} = 3.6056$ — a wide gap, and the divide method exploits exactly such gaps. The divide census (CLRS §33.4\'s construction, run on OUR points): sort the points by $x$; split at the median; recurse on both halves; let $\\delta$ be the smaller half-winner — here the left half\'s $\\sqrt{2}$ beats the right half\'s $\\sqrt{13}$, so $\\delta = 1.414214$. Now the honest question the halves cannot answer: could a pair STRADDLING the split line beat $\\delta$?',
  },
  {
    kind: 'para',
    text: 'The δ-strip is the answer. Any straddling pair closer than $\\delta$ must have BOTH members within $\\delta$ of the split line — a strip of width $2\\delta$ — here $|x - 7| < 1.414$, which catches exactly two of our eight points: $(6, 11)$ on the left and $(8, 0)$ on the right (the panel below). And the strip\'s points can be thinned further: sort them by $y$ and compare each point only against the next seven BELOW it — the packing argument says an $8\\delta \\times \\delta$ window cannot hold eight pairwise-δ-separated points, so the seventh neighbor onward is provably redundant. On our strip the window does even better than the ceiling: $(6, 11)$ and $(8, 0)$ differ in $y$ by $11 \\ge \\delta$, so the window rule compares them with NO pair at all — and the best genuine crossing pair $[(6, 11), (11, 10)]$ costs $\\sqrt{26} = 5.099$, safely above $\\delta$. The halves\' census stands: the closest pair is $\\sqrt{2}$, found with $\\Theta(n)$ combine work — $T(n) = 2T(n/2) + \\Theta(n) = \\Theta(n \\lg n)$, with the presort\'s $O(n \\lg n)$ riding along: quadratic brute force against linearithmic divide, the delta register\'s census row repeated on geometry.',
  },
  {
    kind: 'figure',
    caption: 'The δ-strip census on our 8 points: the split line x = 7, the strip |x − 7| < δ = 1.414 holding (6, 11) and (8, 0), the closest pair (2, 3)–(3, 4) joined at √2, and the best crossing pair at √26 — the strip\'s y-window rule empties the candidate list, so the halves\' verdict stands.',
    svg: alg34DeltaStripSvg(),
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'What the strip teaches about the frame',
    text: 'The δ-strip is the seat\'s third combine step, and each is a different KIND of idea: mergesort\'s merge is bookkeeping (two-finger linear time), binary search\'s discard is an index write (constant time), the subarray\'s crossing census is a small scan theorem (two linear sweeps), Strassen\'s recombination is an ALGEBRAIC identity (eight adds rebuild four entries), and the closest pair\'s strip is a GEOMETRIC packing argument (seven neighbors are enough, the eighth is provably redundant). The frame is indifferent to WHICH idea makes the combine cheap — the master method only asks that $f(n)$ carry a price. That is the seat\'s quiet lesson: the divide step is nearly free (a midpoint, a split), the recursion is self-similar, and the whole craft lives in the combine — the place where every one of these landmark algorithms earned its exponent.',
  },
  {
    kind: 'heading',
    text: 'The distance census, ranked',
  },
  {
    kind: 'para',
    text: 'The brute force prices all $\\binom{8}{2} = 28$ pairs in one pass; ranking its results turns the pass into a census worth keeping, because the TOP of the ranking is exactly what the divide method must re-derive, and the SHAPE of the ranking is what the δ-strip must respect. The table carries the eight closest pairs from the engine\'s 28-pair ranking — every distance a squared-integer square root, no rounding hiding a tie — and the reading below it is the seat\'s honesty check on the strip.',
  },
  {
    kind: 'table',
    caption: 'The engine\'s ranked distance census on the eight points (28 pairs priced, the eight closest shown). Rank 1 is √2 on (2,3)-(3,4); rank 2, √13, sits on the right half; rank 3, √26, is the best CROSSING pair — safely above the δ the halves hand up.',
    head: ['rank', 'pair', 'distance', 'where it lives'],
    rows: [
      ['1', '(2,3)–(3,4)', '√2 ≈ 1.4142', 'the left half — δ comes from here'],
      ['2', '(11,10)–(13,13)', '√13 ≈ 3.6056', 'the right half'],
      ['3', '(6,11)–(11,10)', '√26 ≈ 5.0990', 'CROSSING the split — checked in the strip step'],
      ['4', '(0,12)–(6,11)', '√37 ≈ 6.0828', 'the left half'],
      ['5', '(3,4)–(8,0)', '√41 ≈ 6.4031', 'crossing — outside the strip\'s reach'],
      ['6', '(2,3)–(8,0)', '√45 ≈ 6.7082', 'crossing'],
      ['7', '(6,11)–(13,13)', '√53 ≈ 7.2801', 'crossing'],
      ['8', '(3,4)–(6,11)', '√58 ≈ 7.6158', 'the left half'],
    ],
  },
  {
    kind: 'para',
    text: 'Three facts in the ranking are the strip step\'s whole story told in advance. First, **the winner and the runner-up live on opposite sides**: rank 1 is a left-half pair, rank 2 a right-half pair, so the recursion that returns $\\delta = \\min(\\sqrt{2}, \\sqrt{13}) = \\sqrt{2}$ from the halves is working — the global best never needs the crossing work at all. Second, **the best crossing pair is rank 3, not rank 1**: $\\sqrt{26} \\approx 5.099$ towers above $\\delta = 1.414$, and the strip step\'s job is to CONFIRM that tower, not to climb it — a strip that checks every candidate pair and finds none below $\\delta$ is a successful strip, exactly as a clean medical test is a success. Third, the ranks between 4 and 8 are all $\\ge \\sqrt{37}$: once the halves are solved, nothing in the census can undercut $\\delta$ except a crossing pair, and the packing argument bounds how many such pairs even get compared. The ranking is the proof the method\'s answer is right, priced once in 28 comparisons so the recursion\'s version can be trusted in $\\Theta(n \\lg n)$.',
  },
  {
    kind: 'heading',
    text: 'The strip walk and the packing ceiling, priced',
  },
  {
    kind: 'para',
    text: 'Now the strip on our own witness, walked cell by cell. The points sorted by $x$ are already in order — $(0,12), (2,3), (3,4), (6,11)$ left, $(8,0), (11,10), (13,13), (16,4)$ right — and the split at $x = 7$ is clean: no point sits ON the line, so every point has a side. The halves return their bests: the left\'s $\\sqrt{2}$ on $(2,3)$–$(3,4)$, the right\'s $\\sqrt{13}$ on $(11,10)$–$(13,13)$; $\\delta = \\sqrt{2}$. The strip is the set of points within $\\delta$ of the line: $|x - 7| < 1.414$ admits exactly $(6,11)$ (distance 1 from the line) and $(8,0)$ (distance 1) — two points, one candidate pair. The pair\'s $\\Delta y = 11$ already exceeds $\\delta$ on the $y$-window rule alone — the window empties before any distance is squared — and the pair\'s true distance $\\sqrt{125} \\approx 11.1803$ confirms it: the crossing candidate is nowhere near $\\delta$. The method hands up $\\sqrt{2}$, and the 28-pair census above certifies the hand-up.',
  },
  {
    kind: 'para',
    text: 'Why is checking ONE pair enough in general — why does the strip step not re-run the quadratic bill? The packing argument closes it, and it is worth pricing on the generic strip. Sort the strip\'s points by $y$; any candidate pair with $\\Delta y \\ge \\delta$ is skipped without a distance computation, so only points within $\\delta$ vertically are compared. In a $\\delta \\times \\delta$ square of the strip, two points would sit within $\\delta$ of each other while BOTH lie within $\\delta$ of the line on the SAME side — but each half\'s recursion just certified its own side\'s pairs at distance $\\ge \\delta$, so a $\\delta$-square can hold at most four points per side, eight per full strip square, and a fixed point\'s window reaches at most seven companions beyond itself. That is the **seven-neighbor ceiling**: each strip point is compared with at most seven successors in the $y$-order, the strip work is $\\Theta(n)$ with a constant seven, and the master method\'s case 2 prices the whole method $\\Theta(n \\lg n)$ — the sort\'s own class, with the divide census riding it for free. On our witness the ceiling never even warms: the strip holds two points, their $\\Delta y$ empties the window, and the seven-neighbor bound is money the census never had to spend.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The presort rider, priced honestly',
    text: 'One loose end deserves its own entry: the closest-pair census opens with "sort the points by $x$" — a $\\Theta(n \\lg n)$ bill — so where does the sort charge, and does it break the linearithmic verdict? The honest answer is that the sort never runs per level: the method maintains BOTH orders recursively, splitting the $x$-sorted list into two $x$-sorted halves and returning each half\'s $y$-sorted version alongside its $\\delta$, so the combine MERGES the two $y$-orders in $\\Theta(n)$ exactly as mergesort\'s merge does — both orders arrive maintained, the $y$-order the strip needs is built inside the same linear combine, and no separate sort bill is ever paid at depth. The top-level $\\Theta(n \\lg n)$ presort pays for the first split only, and the recurrence $T(n) = 2T(n/2) + \\Theta(n)$ swallows the rest — the same shape the subarray and the merge ride, case 2 pricing the lot at $\\Theta(n \\lg n)$. The exam trap is the opposite of the usual one: students who forget the presort undercount the base case\'s work, and students who charge the sort at every level OVERCOUNT — the merge-inside-the-combine trick is what keeps the honest bill linearithmic, and stating it is worth the marks.',
  },
  {
    kind: 'para',
    text: 'The census closes where the chapter began. Three flagships, one frame: a sum priced $\\Theta(n \\lg n)$ against quadratic greed-defeating brute force; a product priced $\\Theta(n^{\\lg 7}) = \\Theta(n^{2.807})$ against the "obvious" cubic; a distance priced $\\Theta(n \\lg n)$ against quadratic pair-counting — every one by the SAME master-method bill over the SAME recurrence shape, and every combine step a different kind of idea (a merge, an index write, a scan theorem, an algebraic identity, a packing argument). The chapter\'s three-step checklist — split, recurse, combine — now has its trophy case, and the master method has priced all three shelves of it. What remains for the shelf ahead is the data structures that make such frames cheap in practice, and the graph algorithms where the divide idea returns as decomposition.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The maximum-subarray divide census splits the register at the mid. Any best window is then priced by —',
        options: [
          'the crossing window alone — halves never win.',
          'the best wholly-left window and the best wholly-right window, and their sum is always the global best.',
          'dropping all negative days from each half and summing what survives.',
          'THREE candidates: the best wholly-left, the best wholly-right, and the best CROSSING window — the crossing arm pair found by two linear scans outward from the mid.',
          're-running the brute force on each half, then adding the two results.',
        ],
        answer: 3,
        explain: 'The census is $\\max(\\text{left}, \\text{right}, \\text{crossing})$ — on our register the arms priced 4 (left) and 6 (right) but the CROSSING window\'s 10 won, precisely because the arms\' bests do not compose (4 + 6 would be non-contiguous). The crossing arms are a best suffix of the left half and a best prefix of the right half, each found in one linear scan — Θ(n) combine, the master\'s case 2 at Θ(n lg n). Greedy dropping of negatives defeats the frame: the window\'s three negatives are load-bearing.',
      },
      {
        q: 'Strassen\'s recurrence on our matrices is T(n) = 7T(n/2) + Θ(n²). The master method prices it —',
        options: [
          'Θ(n²) — the quadratic combine dominates seven halves.',
          'Θ(n lg n) — seven subproblems ride the watershed.',
          'Θ($n^{\\lg 7}$) ≈ Θ($n^{2.807}$) — case 1: $f(n) = \\Theta(n^2)$ sits strictly below the watershed $n^{\\lg 7}$, so the leaf bank dominates.',
          'Θ(n³) — seven-eighths changes nothing.',
          'Θ(n² lg n) — the combine repeats at every level.',
        ],
        answer: 2,
        explain: 'The watershed is $n^{\\lg 7} = n^{2.807355}$; $f(n) = \\Theta(n^2)$ is POLYNOMIALLY SMALLER (2 < 2.807), so master case 1 hands the bill to the leaves: $\\Theta(n^{\\lg 7})$. Case 2 needs f riding exactly ON the watershed (the subarray\'s f = Θ(n) on $n^{\\lg 2} = n$). The classical 8-product split is $T(n) = 8T(n/2) + \\Theta(n^2) \\to \\Theta(n^{\\lg 8}) = \\Theta(n^3)$: the whole win is 8 → 7 subproblems, lg 7 = 2.807 against 3, a factor of $8^{10}/7^{10} = 3.801$ already at $n = 2^{10}$.',
      },
      {
        q: 'At the 2×2 base on A = [[3,1],[2,4]], B = [[5,2],[1,6]], Strassen\'s bill against the classical is —',
        options: [
          '7 multiplications and 4 additions vs 8 and 18 — Strassen wins on both counts.',
          '7 additions and 8 multiplications — the products are free.',
          '8 multiplications and 8 additions — the seven-product claim miscounts.',
          '6 multiplications — M6 is redundant on these matrices.',
          '7 multiplications and 18 additions vs 8 and 4 — Strassen WINS the exponent but LOSES the addition count at this size.',
        ],
        answer: 4,
        explain: 'The engine\'s ledger: M1..M7 = 77, 30, −12, −16, 24, −7, −21 (seven products, each TWO additions around ONE multiplication — ten input adds) recombined with eight more adds into C = [[16,12],[14,28]] exactly: 7 mults + 18 adds against the classical 8 + 4. The 2×2 base LOSES on additions — practical implementations cut over at a tuned threshold — and wins on the asymptotic multiplication exponent. No product is redundant: dropping any one breaks a recombination line.',
      },
      {
        q: 'In the closest-pair divide census, after both halves return δ (here √2 from the left), the combine checks —',
        options: [
          'every pair straddling the split line, all n² of them.',
          'only points within δ of the split line (the 2δ-wide strip), each against its next 7 y-neighbors — the packing bound — and here the strip\'s two points are never even compared (y-gap 11 ≥ δ).',
          'nothing — the halves\' minimum is always the global answer.',
          'the single closest point-pair across the line, found by one scan.',
          'all pairs whose x-coordinates differ by less than n/2.',
        ],
        answer: 1,
        explain: 'A straddling pair closer than δ must BOTH sit within δ of the line (otherwise their x-gap alone exceeds δ), so the candidate set is the 2δ-strip — |x − 7| < 1.414 catches (6, 11) and (8, 0) on our points. Sorting the strip by y and comparing each point to its next SEVEN neighbors is safe because an 8δ × δ window cannot hold eight pairwise-δ-separated points (the packing argument). On our strip the y-window rule (Δy ≥ δ skips) empties the candidate list, and the honest crossing witness (6, 11)–(11, 10) costs √26 = 5.099 > δ — the halves\' √2 stands. Combine Θ(n), so T(n) = 2T(n/2) + Θ(n) = Θ(n lg n).',
      },
      {
        q: 'All three flagships of this seat share —',
        options: [
          'the same combine step: a two-finger merge.',
          'the same answer: Θ(n lg n), no exceptions.',
          'the same base case: n = 1 returns the problem solved by brute force over all pairs.',
          'the same recurrence shape T(n) = 2T(n/2) + (a cheap combine) and the same pricing instrument: the master method over the watershed $n^{\\lg a}$.',
          'the same watershed: n² in every row of the census.',
        ],
        answer: 3,
        explain: 'The census rows differ in the COMBINE (merge bookkeeping, two index writes, a crossing scan, an algebraic recombination, a packing argument) but share the frame: split at the middle, recurse on halves, and price T(n) = 2T(n/2) + f(n) with the master method — f against the watershed $n^{\\lg a}$. The verdicts differ (Θ(n lg n), $\\Theta(n^{2.807})$, Θ(n lg n)) exactly because the watersheds do; Strassen\'s row is the exception to the Θ(n lg n) chorus, priced by case 1 instead of case 2. The base cases are n ≤ 2 or n ≤ 3, not exhaustive brute force.',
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
            q: 'Price the classical block split T(n) = 8T(n/2) + Θ(n²) with the master method, and name the watershed it sits on.',
            solution: [
              'Split: the frame reads a = 8, b = 2, f(n) = Θ(n²).',
              'Now, the watershed: $n^{\\lg a} = n^{\\lg 8} = n^3$.',
              'So, $f$ is polynomially SMALLER than the watershed ($2 < 3$) — master case 1, the leaves carry the bill: $\\Theta(n^{\\lg 8}) = \\Theta(n^3)$ — the classical exponent, no gain from splitting alone.',
              'Hence the row: 8 products reproduce the cubic exactly; the entire Strassen revolution is that ONE product drops (8 → 7), moving the watershed itself to $n^{2.807}$.',
            ],
            answer: 'T(n) = 8T(n/2) + Θ(n²) → master case 1 on the watershed n³ (lg 8 = 3): the leaves carry Θ(n³)',
          },
          {
            q: 'The engine\'s 16-day register: verify the wholly-left, wholly-right and crossing windows of Illustration 1, and confirm max(4, 6, 10) = 10 is the global best.',
            solution: [
              'Split: the left half is days 1–8, the right half days 9–16; the census prices three candidates.',
              'Now, the arms: wholly-left best days 5–8 = $6 - 1 + 2 - 3 = 4$; wholly-right best days 9–13 = $5 - 4 + 3 - 6 + 8 = 6$; crossing = left arm 4 (ending day 8) + right arm 6 (starting day 9) = 10.',
              'So, max(4, 6, 10) = 10 — and the brute force over all $\\binom{16}{2} + 16 = 136$ windows agrees: no other contiguous window beats it (the engine priced 136 of them).',
              'Hence the arms\' bests do NOT compose (4 + 6 would stitch two non-contiguous windows), and the crossing census is what stitches them lawfully — 10 over days 5–13, both methods in agreement.',
            ],
            answer: 'wholly-left 4, wholly-right 6, crossing 10; max = 10 = the brute force\'s best over all 136 windows',
          },
          {
            q: 'Compute the classical 2×2 product of the engine\'s matrices directly, and match each entry against Strassen\'s recombination line.',
            solution: [
              'Split: the classical bill prices four dot-products — 8 multiplications, 4 additions.',
              'Now, the entries: $C_{11} = 3 \\cdot 5 + 1 \\cdot 1 = 16$; $C_{12} = 3 \\cdot 2 + 1 \\cdot 6 = 12$; $C_{21} = 2 \\cdot 5 + 4 \\cdot 1 = 14$; $C_{22} = 2 \\cdot 2 + 4 \\cdot 6 = 28$.',
              'So, the Strassen ledger: $C_{11} = M_1 + M_4 - M_5 + M_7 = 77 - 16 - 24 - 21 = 16$ ✓; $C_{12} = M_3 + M_5 = -12 + 24 = 12$ ✓; $C_{21} = M_2 + M_4 = 30 - 16 = 14$ ✓; $C_{22} = M_1 - M_2 + M_3 + M_6 = 77 - 30 - 12 - 7 = 28$ ✓.',
              'Hence every entry matches under both bills — the seven products carry the same information as the eight, and the recombination is the identity that proves it.',
            ],
            answer: 'classical C = [[16,12],[14,28]] = Strassen\'s recombination of M1..M7, entry by entry',
          },
          {
            q: 'The brute force on the engine\'s 8 points prices all pairs. How many pairs is that — and what does the count become at n = 1,000 points?',
            solution: [
              'Split: the brute force prices every unordered pair — $\\binom{8}{2} = 8 \\cdot 7 / 2 = 28$ distances on the seat\'s point set.',
              'Now, the scale law: $\\binom{n}{2} = n(n-1)/2$ — at $n = 1{,}000$ points that is $1{,}000 \\cdot 999 / 2 = 499{,}500$ pair-distances, half a million.',
              'So, the quadratic shape is already felt at a thousand points — and the divide census replaces the whole count with $T(n) = 2T(n/2) + \\Theta(n) = \\Theta(n \\lg n)$: about $1{,}000 \\cdot 10 = 10{,}000$ strip-window steps, a factor of $n/\\lg n = 100$ cheaper.',
              'Hence the row: 28 pairs is a toy bill, 499,500 is a real one — and the frame\'s price does not depend on the pairs at all, only on the split and the strip.',
            ],
            answer: 'C(8,2) = 28 pairs on the seat\'s points; C(1000,2) = 499,500 at n = 1,000 — the divide census prices Θ(n lg n) instead',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The exponent margin: compute 7¹⁰ and 8¹⁰ exactly, state the factor at n = 2¹⁰, and say what happens to the factor as n doubles.',
            solution: [
              'Split: $7^{10} = 282{,}475{,}249$ and $8^{10} = 1{,}073{,}741{,}824$ — both exact powers, engine-verified.',
              'Now, the factor: $8^{10} / 7^{10} = (8/7)^{10} = 3.801$ (rounded) — the per-level ratio 8/7 compounding ten halvings deep.',
              'So, at $n = 2^{20}$ the ratio is $(8/7)^{20} = 14.45$ — every doubling of $n$ MULTIPLIES the gap by 8/7 again, and the factor grows without limit.',
              'Hence the honest reading: $\\lg 7 = 2.807355$ against $3$ is not a small constant — it is an exponent, and exponents compound; no single instance looks like a revolution, and the ratio never stops climbing.',
            ],
            answer: '7¹⁰ = 282,475,249; 8¹⁰ = 1,073,741,824; factor (8/7)¹⁰ = 3.801 at n = 2¹⁰, compounding ×8/7 per doubling',
          },
          {
            q: 'Run the closest-pair divide census on the engine\'s 8 points up to the strip: report the half-winners, δ, the strip\'s membership, and the strip verdict.',
            solution: [
              'Split: sorted by $x$ — $(0,12), (2,3), (3,4), (6,11)$ | $(8,0), (11,10), (13,13), (16,4)$; the split line sits at $x = 7$.',
              'Now, the half-winners: the left brute prices $\\sqrt{2} = 1.414214$ on $[(2,3), (3,4)]$; the right brute prices $\\sqrt{13} = 3.6056$ on $[(11,10), (13,13)]$ — so $\\delta = \\sqrt{2}$.',
              'So, the strip $|x - 7| < \\delta$: exactly $(6, 11)$ (left) and $(8, 0)$ (right) — two candidates, both amber in the panel.',
              'Take the window: y-sorted, their $y$-gap is $11 \\ge \\delta$, so the 7-neighbor window compares them with NO pair — and the best genuine crossing pair $[(6,11), (11,10)]$ costs $\\sqrt{26} = 5.099 > \\delta$: the strip confirms the halves\' verdict.',
              'Hence the closest pair is $[(2,3), (3,4)]$ at $\\sqrt{2} = 1.414214$ — the brute force\'s 28-pair answer reproduced by the divide census at $\\Theta(n \\lg n)$.',
            ],
            answer: 'left √2 on (2,3)-(3,4); right √13 on (11,10)-(13,13); δ = √2; strip = {(6,11), (8,0)}; window empties; verdict √2 stands',
          },
          {
            q: 'Why does the δ-strip window compare each strip point with at most SEVEN others? State the packing argument.',
            solution: [
              'Split: the strip is sorted by $y$, and each point is compared only with neighbors whose $y$-gap is $< \\delta$ (the window rule).',
              'Now, the packing claim: consider the square of side $\\delta$ sitting on the point and extending $\\delta$ below the line on ONE side — all its points are pairwise $\\ge \\delta$ apart (each side\'s internal minimum already returned $\\ge \\delta$).',
              'So, the square holds at most $4$ such points (one per $\\delta/2 \\times \\delta/2$ quadrant — two in a quadrant would sit $< \\delta$ apart), and the window spanning both sides holds at most $8$ — so past the SEVENTH neighbor, the $y$-gap alone reaches $\\delta$ and the window rule stops the scan.',
              'Hence the ceiling: seven comparisons per strip point — the combine stays linear, $T(n) = 2T(n/2) + \\Theta(n)$, and the master\'s case 2 prices the census at $\\Theta(n \\lg n)$ (with the presort riding $O(n \\lg n)$).',
            ],
            answer: 'a δ×δ half-window holds ≤ 4 pairwise-δ-separated points (one per δ/2 quadrant); the two-sided window holds ≤ 8, so 7 neighbors suffice — the packing bound',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The three flagships priced: assemble the chapter\'s census table — each problem, its recurrence, its watershed, its verdict, and the KIND of idea its combine step carries.',
            solution: [
              'Split: the frame is one — split at the middle, recurse on halves, price $T(n) = a \\cdot T(n/b) + f(n)$ by the master method; the rows differ in $a$ and in what the combine must invent.',
              'Now, the sum row: maximum subarray, $T(n) = 2T(n/2) + \\Theta(n)$, watershed $n$ ($\\lg 2 = 1$), $f$ rides exactly on it — case 2, verdict $\\Theta(n \\lg n)$; the combine is a scan theorem (best suffix + best prefix, two linear sweeps).',
              'So, the product row: Strassen, $T(n) = 7T(n/2) + \\Theta(n^2)$, watershed $n^{\\lg 7} = n^{2.807355}$, $f$ below it — case 1, verdict $\\Theta(n^{2.807})$; the combine is an algebraic identity (eight adds rebuild four entries from seven shared products).',
              'Take the distance row: closest pair, $T(n) = 2T(n/2) + \\Theta(n)$, watershed $n$, $f$ on it — case 2, verdict $\\Theta(n \\lg n)$; the combine is a geometric packing argument (the δ-strip\'s seven-neighbor window).',
              'Hence the census: three problems, one frame, one instrument — and the entire craft of the chapter lives in the combine step, where each algorithm earned its exponent with a different KIND of idea.',
            ],
            answer: 'subarray 2T(n/2)+Θ(n) → Θ(n lg n) case 2 (scan theorem); Strassen 7T(n/2)+Θ(n²) → case 1, leaf bank at exponent lg 7 = 2.807 (algebraic identity); closest pair 2T(n/2)+Θ(n) → Θ(n lg n) case 2 (packing argument)',
          },
          {
            q: 'The greed trap: show on the engine\'s register that the scan-and-drop greedy (take positives, abandon on a big negative) misses the global best, and explain why contiguity is the cause.',
            solution: [
              'Split: the greedy scans day by day, keeping a running window and resetting whenever the running sum turns hostile.',
              'Now, the walk: days 1–3 give $4 - 2 + 3 = 5$; day 4\'s $-7$ drives the sum to $-2$, so the greedy RESETS — abandoning the region that contains the true best\'s left arm.',
              'So, the greedy\'s best onward is at most days 9–13 ($5 - 4 + 3 - 6 + 8 = 6$) plus its own local luck — and it can never stitch days 5–8 (worth 4) to days 9–13 (worth 6) across day 8|9, because stitching REQUIRES contiguity: the window must be one unbroken span.',
              'Take the honest law: the global best $[6, -1, 2, -3, 5, -4, 3, -6, 8] = 10$ contains THREE negatives — each load-bearing, each buying bigger positives on both sides — and any rule that drops negatives or resets on them shatters the span. Contiguity is why the crossing census (which prices the span as two arms around the mid) is lawful and greed is not.',
              'Hence the census\'s moral: the frame wins not by avoiding hard windows but by pricing the crossing case as a small theorem — the exact step greed refuses to take.',
            ],
            answer: 'the greedy resets on day 4\'s −7 and never stitches the arms; contiguity makes 4 + 6 unlawful while the crossing census\'s 10 is lawful — three negatives, all load-bearing',
          },
          {
            q: 'A second witness pair: run Strassen\'s seven products on A = [[2,0],[1,3]] and B = [[4,1],[2,5]], list M1 through M7, and verify the recombination reproduces the classical product.',
            solution: [
              'Split: the classical bill first — $C_{11} = 2 \\cdot 4 + 0 \\cdot 2 = 8$; $C_{12} = 2 \\cdot 1 + 0 \\cdot 5 = 2$; $C_{21} = 1 \\cdot 4 + 3 \\cdot 2 = 10$; $C_{22} = 1 \\cdot 1 + 3 \\cdot 5 = 16$ — eight multiplications, four additions, $C = [[8, 2], [10, 16]]$.',
              'Now, the seven products: $M_1 = (2+3)(4+5) = 5 \\cdot 9 = 45$; $M_2 = (1+3) \\cdot 4 = 16$; $M_3 = 2 \\cdot (1-5) = -8$; $M_4 = 3 \\cdot (2-4) = -6$; $M_5 = (2+0) \\cdot 5 = 10$; $M_6 = (1-2)(4+1) = -5$; $M_7 = (0-3)(2+5) = -21$ — engine-verified.',
              'So, the recombination: $C_{11} = 45 - 6 - 10 - 21 = 8$ ✓; $C_{12} = -8 + 10 = 2$ ✓; $C_{21} = 16 - 6 = 10$ ✓; $C_{22} = 45 - 16 - 8 - 5 = 16$ ✓ — every entry matches the classical product exactly.',
              'Hence the law generalizes: the seven-product identity is not a trick tuned to one pair of matrices — ANY 2×2 witnesses recombine identically, because the identity is algebraic, and the exponent win rides on the algebra, not on lucky numbers.',
            ],
            answer: 'M1..M7 = 45, 16, −8, −6, 10, −5, −21 recombine to C = [[8,2],[10,16]] — exactly the classical product',
          },
          {
            q: 'Design exercise: a register arrives with 2²⁰ = 1,048,576 daily deltas. Price the brute force and the divide census in master-method terms, and state the honest cutover advice for a small prefix.',
            solution: [
              'Split: the brute force prices all windows — $\\Theta(n^2)$ sum-work (each of the $\\binom{n}{2} + n$ windows summed, or prefix-summed at $\\Theta(n^2)$ reads); the divide census prices $T(n) = 2T(n/2) + \\Theta(n) = \\Theta(n \\lg n)$, master case 2.',
              'Now, the bills at $n = 2^{20}$: brute force $\\approx n^2 = 2^{40} \\approx 1.1 \\times 10^{12}$ window-reads; the census $\\approx n \\lg n = 2^{20} \\times 20 = 20{,}971{,}520$ scan-steps — the factor $n/\\lg n = 52{,}429$ at this register.',
              'So, the divide census wins by five orders of magnitude at full size — and the honest cutover advice runs the OTHER way for tiny prefixes: below a tuned threshold (say $n \\le 32$), the brute force\'s constant factors beat the recursion\'s overhead, and real implementations cut over exactly as Strassen implementations do.',
              'Hence the design law the chapter has priced three times: the frame wins the exponent, the base case wins the constants, and production code lets the master method choose where to stop recursing.',
            ],
            answer: 'brute Θ(n²) ≈ 2⁴⁰ reads vs census Θ(n lg n) ≈ 2²⁵ steps at n = 2²⁰ (factor n/lg n = 52,429); cutover to brute force below a tuned small-n threshold',
          },
          {
            q: 'The presort rider: why does the closest-pair census need the points sorted by x AND by y, and where does the sorting bill land in the master-method accounting?',
            solution: [
              'Split: the divide step needs the x-order to SPLIT at the median in constant time (the middle point of the x-sorted list) — without it, finding the median costs a selection pass and the split stops being free.',
              'Now, the combine needs the y-order too: the δ-strip\'s window rule (compare each strip point with its next seven y-neighbors) reads the strip points in y-sorted order — sorting the strip from scratch at every level would cost Θ(n lg n) per node and break the linear combine.',
              'So, the honest machinery: carry BOTH orders down the recursion — each merge step maintains the y-sorted list alongside (a two-finger merge on y, the mergesort\'s own combine, Θ(n) per level).',
              'Take the bill: the recurrence becomes $T(n) = 2T(n/2) + \\Theta(n)$ with the merges riding INSIDE the Θ(n) combine — the master\'s case 2 prices the whole census at Θ(n lg n), and no separate presort is charged on top.',
              'Hence the accounting: the sort is not an extra cost at all — it is the combine, the same two-finger merge that pays for mergesort, now maintaining the geometric order the strip\'s window needs.',
            ],
            answer: 'x-order splits at the median; y-order feeds the strip window; both maintained by the merge inside the Θ(n) combine — case 2 prices the census Θ(n lg n) with no separate sort bill',
          },
        ],
      },
    ],
  },
]
