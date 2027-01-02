export const blocks41a: Block[] = [
  { kind: 'heading', text: 'From the Divide Census to the Sorting Census' },
  { kind: 'para', text: 'Chapter 3 built the recursive machine: divide, conquer, combine, with the master method pricing every recurrence in the frame. This chapter aims that machine at the oldest and most consequential workload in the book — sorting — and the first move is to name what a census of sorting actually counts. Sorting is the right opening for a reason the data-structures sibling book already argued: a sorted register is the precondition half the machinery of the shelf quietly assumes, from binary search\'s halved hunts to the database sibling\'s ordered indexes. But sorting is also where the theory of computation earns its keep — because sorting is the FIRST workload in this book for which we can PROVE no method of a given kind can do better, and that proof is this seat\'s deliverable.' },
  { kind: 'para', text: 'When two sorting methods are compared, nobody counts key moves or wall-clock seconds first; the currency is COMPARISONS BETWEEN KEYS, because a comparison is the only act in the comparison model that reveals order. Everything else a sort does — the swaps, the shifts, the auxiliary writes — is bookkeeping priced on top of the comparison bill.' },
  { kind: 'equation', latex: '\\text{the census counts comparisons between keys, not moves, writes or seconds}', note: 'the comparison model named: order information enters the method only through comparisons' },
  { kind: 'para', text: 'Naming the model is not pedantry — it is what makes the chapter\'s central theorem possible. A method that never compares keys (seat 4.3\'s counting, radix and bucket families) lives OUTSIDE the model, and the great lower bound we prove here simply does not apply to it. So the chapter\'s spine is a boundary: inside the comparison model, no sort can beat the floor we are about to derive; outside it, entire families wait that read keys directly. Every number in this chapter is engine-verified before prose — the register we walk is ours, and every bill was brute-forced before being written.' },
  { kind: 'terms', items: [
    { term: 'the comparison model', def: 'The computational world in which the only way to learn the order of two keys is to compare them; sorting census inside this world counts comparisons between keys.' },
    { term: 'key', def: 'The value the order is defined on — the census\'s atom. Our working register [3, 1, 4, 1, 5, 9] carries six keys, one duplicated, and the bound\'s honesty about duplicates is priced in seat B.' },
    { term: 'inversion', def: 'A pair of positions i < j with a larger key earlier and a smaller later — precisely the disorder a sort exists to repair; the pi-prefix register carries exactly three.' },
    { term: 'decision tree', def: 'The execution shape of any comparison sort: each comparison a binary branch, each leaf one ordering outcome; the whole chapter\'s lower bound lives in the tree\'s height.' },
    { term: 'the census', def: 'This book\'s name for exact, engine-verified counting — bills computed before prose, never estimated; the same discipline ch.1-3 ran on hunts and recurrences.' },
  ] },
  { kind: 'heading', text: 'The Warm-Up: Insertion Sort, Priced' },
  { kind: 'para', text: 'We open with the sort every learner already owns. Insertion sort grows a sorted prefix one key at a time: take the next key, walk it left past every larger key, drop it in place. The method is honest and slow, and that is exactly why it is the perfect warm-up — its bill can be counted by hand on small registers, and the hand count exposes the quantity that governs ALL sorting work. We price it on three lanes of six keys: the already-sorted, our pi-prefix register, and the reversed.' },
  { kind: 'example', title: 'The pi-prefix walk, comparison by comparison', steps: [
    'Take the register [3, 1, 4, 1, 5, 9]; the first key 3 needs no scan — the prefix is born with it (0 comparisons).',
    'Now, insert 1: compare with 3 — 3 > 1, shift — then the scan hits the left edge. One comparison, and 1 lands in front: [1, 3, 4, 1, 5, 9].',
    'Check the third key 4: compare with 3 — 3 ≤ 4, stop immediately. One comparison, no movement.',
    'Now, insert the second 1: compare with 4 (shift), with 3 (shift), with 1 — 1 ≤ 1, stop. Three comparisons; the duplicate stops the walk, it does not pass it.',
    'Check 5: compare with 4 — stop at once, one comparison. Check 9: compare with 5 — one comparison.',
    'Hence the bill: 0 + 1 + 1 + 3 + 1 + 1 = 7 comparisons, and the register reads [1, 1, 3, 4, 5, 9] — the engine-verified census.',
  ], answer: '7 comparisons on [3, 1, 4, 1, 5, 9] → [1, 1, 3, 4, 5, 9]' },
  { kind: 'para', text: 'The three lanes tell the whole story in one glance. The sorted register costs 5 = n − 1 comparisons: every key stops at the first neighbor it meets, and the bill is the floor any one-pass method pays just to confirm order. The reversed register costs 15 = n(n−1)/2: every pair is inverted, every key walks the full prefix, and the bill is the ceiling. Our pi-prefix register lands at 7 — three repairs\' worth of disorder plus the floor\'s scanning tax, minus one early stop. Same keys, same method, same machine; the starting order alone sets the bill.' },
  { kind: 'example', title: 'The sorted lane\'s floor, walked as a ledger', steps: [
    'Take [1, 2, 3, 4, 5, 6] and insert key 2: compare with 1 — 1 ≤ 2, stop. One comparison, no movement.',
    'Now, keys 3, 4, 5 and 6 repeat the same story: each stops at its immediate left neighbor — four more single comparisons.',
    'Check the total: 5 = n − 1, the minimum any insertion-style scan can pay on six keys, because each of the five late keys must meet at least one neighbor to learn it is already placed.',
    'Hence the floor\'s meaning: even PERFECT order costs the scan — the tax n − 1 is the price of confirming what is already true, and no comparison method can waive it.',
  ], answer: '5 = n − 1 comparisons on the sorted lane — the confirmation tax every one-pass method pays.' },
  { kind: 'para', text: 'One model honesty before the bridge: ties fold to the left. When a key meets an EQUAL key, the scan stops — the equal pair is not an inversion (equal keys are never mis-ordered), so the tie costs one stopping comparison and no movement. That convention is what keeps insertion sort STABLE — equal keys never cross — and stability will turn out to be the hinge an entire sorting family swings on in seat 4.3. The model\'s census is indifferent to which side ties fold to, but every bill we walk in this chapter carries the convention and says so.' },
  { kind: 'figure', caption: 'The comparison census: three lanes of six keys through the same insertion sort — the sorted lane pays the 5-comparison floor, our pi-prefix register pays 7, the reversed lane pays the 15-comparison ceiling.', svg: alg41ComparisonCensusSvg() },
  { kind: 'table', caption: 'The three-lane census, priced exactly.', head: ['lane', 'register', 'comparisons', 'reading'], rows: [
    ['sorted', '[1, 2, 3, 4, 5, 6]', '5', 'n − 1 — the floor: every key stops at its first neighbor'],
    ['pi-prefix', '[3, 1, 4, 1, 5, 9]', '7', '3 disorder repairs + the scan tax, one early stop refunded'],
    ['reversed', '[6, 5, 4, 3, 2, 1]', '15', 'n(n−1)/2 — the ceiling: every pair inverted, every walk full'],
  ] },
  { kind: 'heading', text: 'The Inversion Bridge' },
  { kind: 'para', text: 'Now the quantity that governs the bill. An inversion is a pair of positions i < j where the earlier key is LARGER than the later one — a pair in the wrong order, a debt the sort must pay. The sorted register carries none; the reversed register carries all 15; our pi-prefix register carries exactly three — the pairs (3, 1) in positions 0-1, (3, 1) in positions 0-3, and (4, 1) in positions 2-3. Notice the duplicate 1s: the two 3-over-1 pairs are counted by POSITION, not by value, which is why three arcs hang over the row and not two.' },
  { kind: 'figure', caption: 'The inversion bridge: the pi-prefix register with its three inverted pairs arc-ed — each arc a disorder debt, and insertion sort\'s leftward scan witnesses each debt exactly once.', svg: alg41InversionBridgeSvg() },
  { kind: 'derivation', title: 'The bridge identity, priced exactly', statement: 'Insertion sort\'s comparison bill equals the register\'s inversions plus the scanning tax, minus the early stops:', steps: [
    { label: 'Each comparison pays a debt or stops the walk', explanation: 'While walking key k left, every comparison with a larger key shifts that key — and each such pair IS an inversion of the register (larger earlier, smaller later). The comparison therefore witnesses exactly one inversion.' },
    { label: 'The walk ends once per key', explanation: 'Each of the n − 1 inserted keys ends its scan either at the left edge or at a smaller-or-equal key — one stopping comparison per key at minimum. That is the + (n − 1) tax every lane pays.' },
    { label: 'Early stops refund front placements', explanation: 'A key that walks all the way to the front stops against the EDGE, not against a key — its scan pays inversions only, no stopping comparison. Each front placement after the first refunds one unit of the tax.' },
    { label: 'Sum the ledger', explanation: 'comparisons = inversions + (n − 1) − (front placements after the first). The first key never scans and never counts as a placement.' },
  ], result: 'comparisons = inversions + (n − 1) − (front placements after the first)' },
  { kind: 'para', text: 'Test the identity on all three lanes. Sorted: 0 + 5 − 0 = 5. Pi-prefix: 3 + 5 − 1 = 7 — the second 1 is the lone front placement. Reversed: 15 + 5 − 5 = 15 — all five late keys walk to the front, refunding the whole tax. Three lanes, three exact hits. And the identity\'s backbone is the bridge itself: comparisons ≥ inversions, EXACTLY, for insertion sort — every arc must be witnessed at least once (a comparison is the only act that can discover a mis-ordered pair), and insertion\'s scan witnesses each arc precisely once on its way past.' },
  { kind: 'callout', tone: 'insight', title: 'The bridge is the chapter\'s first theorem', text: 'comparisons ≥ inversions holds for ANY comparison sort, not just insertion: each inversion is a pair some comparison must discover before it can be repaired. Insertion sort achieves the bridge with equality — it is, in the sharpest sense, optimal ON ITS INPUT: its bill is the disorder plus the unavoidable scan tax. What it cannot escape is the tax\'s ceiling behavior when disorder is total — which is exactly why the chapter next bounds every comparison sort at once, by a tree argument that never mentions any method\'s name.' },
]

// ---------------------------------------------------------------------------
// seat 41 part part-alg41-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 71 · algorithms ch.4 · seat 4.1 — part B: the decision-     */
/*  tree lower bound (lg(n!)) and Stirling's census at scale.          */
/*  ORCHESTRATOR-WRITTEN (the three-deaths ladder law, RUN 71).        */
/* ------------------------------------------------------------------ */

/* Body figure — the 4-key optimal decision tree drawn to depth 3,
   with the leaf-census panel beside it (never 24 literal leaves). */
function alg41DecisionTree4Svg(): string {
  const node = (x: number, y: number, label: string, color: string, w = 118) =>
    `<rect x="${x - w / 2}" y="${y - 16}" width="${w}" height="32" rx="8" fill="#e2e8f0" stroke="${color}" stroke-width="1.5"/>` +
    `<text x="${x}" y="${y + 5}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${label}</text>`
  const edge = (x1: number, y1: number, x2: number, y2: number, tag: string, color: string, tx: number, ty: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>` +
    `<text x="${tx}" y="${ty}" font-size="10.5" font-weight="700" fill="${color}">${tag}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 980 470" role="img" aria-label="The four-key optimal decision tree drawn to depth 3: the root compares a and b; each branch compares a second pair; each third-level node compares a third pair or settles an order directly. The leaf census panel beside it reads: 24 outcomes, so depth is at least lg 24 = 4.585, hence at least 5 comparisons — and the optimal tree achieves exactly 5." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE FOUR-KEY DECISION TREE — drawn to depth 3, counted to 24 leaves</text>
  ${node(400, 64, 'a : b', '#2563eb')}
  ${edge(400, 80, 262, 128, 'a&lt;b', '#059669', 316, 108)}
  ${edge(400, 80, 538, 128, 'a>b', '#dc2626', 548, 108)}
  ${node(262, 144, 'c : d', '#2563eb', 96)}
  ${node(538, 144, 'b : c', '#2563eb', 96)}
  ${edge(262, 160, 190, 210, 'c&lt;d', '#059669', 200, 190)}
  ${edge(262, 160, 336, 210, 'c>d', '#dc2626', 330, 190)}
  ${edge(538, 160, 466, 210, 'b&lt;c', '#059669', 474, 190)}
  ${edge(538, 160, 612, 210, 'b>c', '#dc2626', 606, 190)}
  ${node(190, 226, 'a : c', '#7c3aed', 84)}
  ${node(336, 226, 'a : c', '#7c3aed', 84)}
  ${node(466, 226, 'a : d', '#7c3aed', 84)}
  ${node(612, 226, 'b : d', '#7c3aed', 84)}
  <rect x="716" y="86" width="240" height="240" rx="12" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>
  <text x="836" y="116" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">THE LEAF CENSUS</text>
  <text x="726" y="146" font-size="12" fill="#334155">4 distinct keys → 4! = 24 outcomes</text>
  <text x="726" y="172" font-size="12" fill="#334155">a binary tree reaching 24 leaves</text>
  <text x="726" y="192" font-size="12" fill="#334155">needs depth ≥ lg 24 = 4.5850</text>
  <text x="726" y="226" font-size="12.5" font-weight="800" fill="#1e293b">hence ≥ ⌈4.5850⌉ = 5 comparisons</text>
  <text x="726" y="254" font-size="11.5" fill="#059669">the optimal tree achieves exactly 5 —</text>
  <text x="726" y="272" font-size="11.5" fill="#059669">every root-to-leaf path 5 edges long</text>
  <text x="726" y="296" font-size="10.5" fill="#64748b">the drawing compresses depth 3+;</text>
  <text x="726" y="312" font-size="10.5" fill="#64748b">the census counts all 24 leaves</text>
  <text x="400" y="300" text-anchor="middle" font-size="11.5" fill="#64748b">⋮  the third level settles each branch's remaining pair — the full tree fans to 24 leaves  ⋮</text>
  <rect x="150" y="368" width="680" height="66" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="490" y="394" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">24 outcomes → depth ≥ lg 24 = 4.585 → 5 comparisons — the bound, and the optimal tree meets it</text>
  <text x="490" y="418" text-anchor="middle" font-size="11" fill="#64748b">every comparison sort of 4 distinct keys walks some root-to-leaf path; the longest path IS its worst-case bill</text>
</svg>`
}

/* Body figure — Stirling's census: bar pairs at n = 4, 5, 10, 100,
   1000 (log-banded x), the exact/approx gap labeled per pair. */
function alg41StirlingGapSvg(): string {
  const data: [string, number, number, string][] = [
    ['4', 4.5850, 4.5550, '+0.0300'],
    ['5', 6.9069, 6.8829, '+0.0240'],
    ['10', 21.7911, 21.7790, '+0.0120'],
    ['100', 524.7650, 524.7638, '+0.0012'],
    ['1000', 8529.3980, 8529.3979, '+0.0001'],
  ]
  const bandX = [90, 250, 420, 590, 780]
  const hOf = (v: number): number => Math.log2(v) * 20
  let art = ''
  data.forEach(([n, exact, stir, gap], i) => {
    const x = bandX[i]
    const he = hOf(exact)
    const hs = hOf(stir)
    art += `<rect x="${x - 46}" y="${352 - he}" width="34" height="${he}" fill="#2563eb"/>`
    art += `<rect x="${x + 8}" y="${352 - hs}" width="34" height="${hs}" fill="#94a3b8"/>`
    art += `<text x="${x - 29}" y="${348 - he}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563eb">${exact.toFixed(2)}</text>`
    art += `<text x="${x + 25}" y="${348 - hs}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748b">${stir.toFixed(2)}</text>`
    art += `<text x="${x}" y="${368}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">n = ${n}</text>`
    art += `<text x="${x}" y="384" text-anchor="middle" font-size="10.5" fill="#059669">gap ${gap}</text>`
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 980 430" role="img" aria-label="Stirling's census: at n = 4, 5, 10, 100 and 1000 the exact lg of n factorial sits beside the Stirling approximation n lg n minus n lg e plus half lg of 2 pi n, on log-scaled bars. The gaps shrink from plus 0.0300 bits at n = 4 to plus 0.0001 bits at n = 1000 — under one bit everywhere, engine-checked." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="490" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">STIRLING'S CENSUS — exact lg(n!) beside the approximation</text>
  <text x="490" y="50" text-anchor="middle" font-size="11.5" fill="#64748b">lg n! ≈ n lg n − n lg e + ½ lg(2πn) — bar heights log-scaled; blue exact, grey Stirling</text>
  <rect x="70" y="352" width="840" height="2" fill="#334155"/>
  ${art}
  <rect x="70" y="398" width="300" height="26" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.4"/>
  <text x="220" y="415" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">the gap < 1 bit at every n tested</text>
</svg>`
}

export const blocks41b: Block[] = [
  { kind: 'heading', text: 'The Decision Tree: Every Sort, One Bound' },
  { kind: 'para', text: 'The inversion bridge priced ONE method. Now the argument that prices them all. Run any comparison sort on any input: its execution is a chain of comparisons, and each comparison has two outcomes — smaller or larger (equal folds into one side; the census below prices the distinct-key world first). So the method\'s entire behavior is a BINARY TREE: each internal node one comparison, each branch one outcome, each leaf one final ordering. Fix the input family to n DISTINCT keys: every one of the n! orderings must be reachable, so the tree needs at least n! leaves — one per outcome the method must be able to announce.' },
  { kind: 'equation', latex: 'n! \\; \\text{outcomes} \\;\\Rightarrow\\; \\text{height} \\ge \\lg(n!)', note: 'a binary tree of height h carries at most 2ʰ leaves; n! ≤ 2ʰ gives the bound' },
  { kind: 'derivation', title: 'The height bound from the leaf census', statement: 'Every comparison sort of n distinct keys suffers a worst case of at least ⌈lg(n!)⌉ comparisons:', steps: [
    { label: 'Outcomes are leaves', explanation: 'The method must distinguish all n! orderings — two different orderings demand different comparison chains, or the method would announce the same answer for two different worlds. So the tree carries ≥ n! leaves.' },
    { label: 'Depth bounds the leaves', explanation: 'A binary tree of height h carries at most 2ʰ leaves — each comparison doubles the branch count. So n! ≤ 2ʰ.' },
    { label: 'Take the logarithm', explanation: 'h ≥ lg(n!) — and the worst case of the method is the DEEPEST leaf, the longest root-to-leaf chain: the method\'s worst-case comparison bill is at least the tree\'s height.' },
    { label: 'Round the ceiling honestly', explanation: 'Comparisons come in whole units, so the bill is at least ⌈lg(n!)⌉: at n = 4, lg(24) = 4.5850 rounds to 5 — and the optimal four-key sort costs exactly 5, meeting the floor.' },
  ], result: 'worst-case comparisons ≥ ⌈lg(n!)⌉ for every comparison sort of n distinct keys' },
  { kind: 'example', title: 'The bound at the twelve-key register, priced', steps: [
    'Take the outcome census first: 12 distinct keys carry 12! = 479,001,600 orderings — nearly half a billion leaves the tree must reach.',
    'So, the logarithm: lg(12!) = 28.8355, and the ceiling is 29 — the whole-comparison floor for ANY comparison sort of twelve keys.',
    'Check the shape against naive guesses: 29 sits far below the pairwise ceiling 12 · 11 / 2 = 66 — knowing every pair\'s relation is wildly more than knowing the ORDER — and far above the linear scan\'s 11, which could distinguish at most 2¹¹ = 2,048 outcomes.',
    'Hence the bound\'s texture at real registers: the floor is logarithmic in the OUTCOME count, not the key count — and that is exactly why it reads n lg n once Stirling is applied.',
  ], answer: 'lg(12!) = 28.8355 → 29 comparisons minimum for twelve distinct keys.' },
  { kind: 'figure', caption: 'The four-key decision tree, drawn to depth 3 with the leaf census beside it: 24 outcomes force depth ≥ lg 24 = 4.585 → 5 comparisons — and the optimal tree meets the floor with every path exactly 5 edges long.', svg: alg41DecisionTree4Svg() },
  { kind: 'para', text: 'The tree diagram compresses honestly: it draws the first three comparison levels of the four-key optimal sort and lets the census panel carry the count to all 24 leaves. Reading one path concretely: the root compares a : b; on a < b the second comparison is c : d (the two untouched keys must meet each other before they can meet the ranked pair); the third level then places one more key against the growing order. The full optimal tree is deliberately regular — every root-to-leaf path exactly 5 edges — because a tree shorter anywhere would drop below the leaf census, which is impossible.' },
  { kind: 'example', title: 'The three-key optimal sort, walked in prose', steps: [
    'The bound first: 3 distinct keys give 3! = 6 outcomes, lg 6 ≈ 2.5850 → the ceiling 3. Two comparisons cannot do it — 2² = 4 leaves short of 6 — so three is the floor and the target.',
    'Take, the first comparison a : b. Say a < b wins (the other side mirrors it exactly).',
    'Now, the loser b meets the untouched c: compare b : c. If b < c, the chain a < b < c is already total — the sort finishes in TWO comparisons on this path, one under the worst case.',
    'Check the other side: if b > c, both a and c sit below b but their mutual order is unknown — the two survivors a and c must meet: compare a : c, and the ordering settles whichever way it falls.',
    'Hence the census: two paths finish at depth 2, four paths at depth 3 — six leaves, worst case exactly 3, the bound met with the tournament-walk the exercises draw.',
  ], answer: 'the 3-key optimal sort: worst case 3 comparisons, the ⌈lg 3!⌉ floor met' },
  { kind: 'table', caption: 'The lg(n!) census at the small registers, engine-exact.', head: ['n', 'lg(n!) exact', '⌈lg(n!)⌉', 'reading'], rows: [
    ['3', '2.5850', '3', 'the 3-key optimal sort meets it'],
    ['4', '4.5850', '5', 'the optimal tree above walks it'],
    ['5', '6.9069', '7', 'the exercises re-derive it'],
    ['12', '28.8355', '29', 'the bound already far above the naive n² guesses'],
  ] },
  { kind: 'heading', text: 'Stirling: the Bound at Scale' },
  { kind: 'para', text: 'The bound\'s SHAPE is what the chapter carries forward, and the shape needs a tool. lg(n!) grows like n lg n — that is Stirling\'s census: lg n! ≈ n lg n − n lg e + ½ lg(2πn). The leading term n lg n is the linearithmic heartbeat; the − n lg e ≈ −1.4427 n term is the discount the level-sum analysis of ch.2 would predict; the final half-log is a rounding whisper. Every value below was computed exactly by the pins engine before this prose was written — the gaps are facts, not folklore.' },
  { kind: 'para', text: 'And the approximation is startlingly good: the gap is +0.0120 bits at n = 10, +0.0012 at n = 100, +0.0001 at n = 1000 — under one bit at every scale tested, exactly as the engine checks. At n = 1000 the exact census reads lg(1000!) = 8529.4 bits, and Stirling lands within a thousandth of a bit of it. The practical consequence: the bound and its n lg n shape are the SAME statement at every register a real workload touches, so from here on the chapter reads the lower bound as ~ n lg n without apology.' },
  { kind: 'derivation', title: 'Why the discount term is −1.44n: Stirling read against ch.2\'s level sums', statement: 'The bound\'s shape lg(n!) ≈ n lg n − (lg e)·n + ½ lg(2πn) carries a linear discount — and ch.2\'s logarithm census already priced it:', steps: [
    { label: 'Write lg(n!) as a sum of row censuses', explanation: 'lg(n!) = lg 1 + lg 2 + ⋯ + lg n — the sum of each key\'s logarithm, one row per key. The top rows contribute near lg n each, the bottom rows near zero — exactly the decreasing-stair shape ch.2\'s level-sum tables drew.' },
    { label: 'Read the area honestly', explanation: 'The sum of the stairs ≈ the area under y = lg x to n: ∫lg x dx = (n lg n − n lg e)/ln 2, i.e. n lg n − (lg e)·n — the leading term plus the LINEAR DISCOUNT (lg e ≈ 1.4427).' },
    { label: 'The rounding whisper', explanation: 'The ½ lg(2πn) term is the correction for the stairs\' jagged edge against the smooth curve — half a log of the register size, small at every n the chapter walks (0.0300 bits at n = 4, already 0.0001 at n = 1000).' },
  ], result: 'lg(n!) ≈ n lg n − 1.4427·n + ½ lg(2πn) — the floor\'s shape, read as ch.2\'s census of logarithms' },
  { kind: 'figure', caption: 'Stirling\'s census at five scales: exact lg(n!) (blue) beside the approximation (grey), log-scaled — the gaps shrink +0.0300 → +0.0001 bits as n grows, under one bit everywhere.', svg: alg41StirlingGapSvg() },
  { kind: 'table', caption: 'Exact versus Stirling, the five-scale census (engine values).', head: ['n', 'exact lg(n!)', 'Stirling approx', 'gap (bits)'], rows: [
    ['4', '4.5850', '4.5550', '+0.0300'],
    ['5', '6.9069', '6.8829', '+0.0240'],
    ['10', '21.7911', '21.7790', '+0.0120'],
    ['100', '524.7650', '524.7638', '+0.0012'],
    ['1000', '8529.3980', '8529.3979', '+0.0001'],
  ] },
  { kind: 'para', text: 'The bound now prices the chapter\'s own family. Mergesort at n = 8 costs 17 comparisons (seat 4.2 derives C(8) = 17 exactly); the bound reads lg(8!) = lg(40320) ≈ 15.2993 → the ceiling 16. So mergesort sits ONE comparison above the best any comparison sort could ever do at eight keys — an honest, nearly-tight bill, and seat 4.2 prices exactly where that one-unit gap comes from: the merge\'s willingness to compare even when one run has emptied its rival region. Quicksort\'s average lands inside the same corridor. The floor is what turns "n lg n is fast" into "n lg n is as fast as COMPARISONS allow".' },
  { kind: 'para', text: 'The optimal tree\'s REGULARITY is worth one more reading, because it explains a design fact the exercises will meet. A tree meeting the bound exactly must be nearly FULL: its 24 leaves (at n = 4) spread as evenly as a binary tree allows, every root-to-leaf path 5 edges — no early exits, no short paths. Any short path would leave surplus leaf capacity somewhere, which the outcome census forbids. That regularity is why the optimal four-key sort looks mechanical rather than clever: the bound LEAVES NO ROOM for cleverness, only for the disciplined spread of comparisons. Methods that beat the naive bills (mergesort\'s 17 against insertion\'s 28 at n = 8) are climbing TOWARD this regularity; no comparison method climbs past it.' },
  { kind: 'callout', tone: 'warn', title: 'The honesty census: the bound binds a model, not the world', text: 'lg(10⁶!) ≈ 18,488,885 comparisons is the minimum a comparison sort must pay to order a million DISTINCT keys — over eighteen million. Yet seat 4.3\'s counting sort touches about a million keys and finishes. No contradiction: the counting sort never compares keys — it reads their VALUES directly as addresses, an act the comparison model cannot even express. The bound is a theorem about a world, and the escape is a lawful change of world. Keep the two censuses side by side this whole chapter: 18.5M against 1M is the price of the model shift, and it is the intellectual spine of seat 4.3.' },
]

// ---------------------------------------------------------------------------
// seat 41 part part-alg41-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 71 · algorithms ch.4 · seat 4.1 — part C: the close, the    */
/*  quiz (key [0,4,4,1,3]) and the L1/L2/L3 exercise ladder with two   */
/*  solution figures. ORCHESTRATOR-WRITTEN (the ladder law).           */
/* ------------------------------------------------------------------ */

/* Solution figure — the 3-key optimal sort tree: 6 leaves, the two
   depth-2 fast paths marked. */
function alg41ThreeKeyTreeSolSvg(): string {
  const node = (x: number, y: number, label: string, color: string, w = 92) =>
    `<rect x="${x - w / 2}" y="${y - 15}" width="${w}" height="30" rx="8" fill="#e2e8f0" stroke="${color}" stroke-width="1.4"/>` +
    `<text x="${x}" y="${y + 5}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${label}</text>`
  const leaf = (x: number, y: number, label: string, color: string) =>
    `<rect x="${x - 52}" y="${y - 13}" width="104" height="26" rx="7" fill="#ffffff" stroke="${color}" stroke-width="1.3"/>` +
    `<text x="${x}" y="${y + 5}" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">${label}</text>`
  const edge = (x1: number, y1: number, x2: number, y2: number, color: string) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.3"/>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 420" role="img" aria-label="The three-key optimal decision tree: the root compares a and b; each side compares the loser against c; two paths settle at depth two and four paths take a third comparison between the survivors. Six leaves carry the six orderings; the worst case is exactly three comparisons, meeting the ceiling of lg six." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="460" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">THE THREE-KEY OPTIMAL TREE — 6 leaves, worst case 3</text>
  ${node(460, 64, 'a : b', '#2563eb')}
  ${edge(460, 79, 260, 130, '#059669')}
  ${edge(460, 79, 660, 130, '#dc2626')}
  <text x="330" y="112" font-size="10.5" font-weight="700" fill="#059669">a&lt;b</text>
  <text x="580" y="112" font-size="10.5" font-weight="700" fill="#dc2626">a&gt;b</text>
  ${node(260, 146, 'b : c', '#2563eb')}
  ${node(660, 146, 'b : c', '#2563eb')}
  ${edge(260, 161, 130, 214, '#059669')}
  ${edge(260, 161, 390, 214, '#dc2626')}
  ${edge(660, 161, 530, 214, '#059669')}
  ${edge(660, 161, 790, 214, '#dc2626')}
  <text x="150" y="196" font-size="10.5" fill="#059669">b&lt;c</text>
  <text x="390" y="196" font-size="10.5" fill="#dc2626">b&gt;c</text>
  <text x="540" y="196" font-size="10.5" fill="#059669">b&lt;c</text>
  <text x="780" y="196" font-size="10.5" fill="#dc2626">b&gt;c</text>
  ${leaf(130, 240, 'a &lt; b &lt; c', '#059669')}
  ${node(390, 230, 'a : c', '#7c3aed', 76)}
  ${leaf(530, 240, 'c &lt; a &lt; b', '#059669')}
  ${node(790, 230, 'a : c', '#7c3aed', 76)}
  ${edge(390, 245, 320, 296, '#7c3aed')}
  ${edge(390, 245, 460, 296, '#7c3aed')}
  ${edge(790, 245, 720, 296, '#7c3aed')}
  ${edge(790, 245, 860, 296, '#7c3aed')}
  ${leaf(320, 318, 'a &lt; c &lt; b', '#7c3aed')}
  ${leaf(460, 318, 'c &lt; a &lt; b', '#7c3aed')}
  ${leaf(720, 318, 'b &lt; c &lt; a', '#7c3aed')}
  ${leaf(860, 318, 'c &lt; b &lt; a', '#7c3aed')}
  <text x="320" y="356" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748b">depth 2 — the fast paths finish early</text>
  <text x="790" y="356" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748b">depth 3 — the survivors meet</text>
  <rect x="200" y="376" width="520" height="30" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="460" y="396" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">6 leaves = 3!; two paths of 2, four paths of 3 — worst case 3 = ⌈lg 6⌉</text>
</svg>`
}

/* Solution figure — the inversions strip: compact cells with the
   three arcs and the identity ledger beneath. */
function alg41InversionStripSolSvg(): string {
  const cells = [3, 1, 4, 1, 5, 9]
  let art = ''
  for (let i = 0; i < cells.length; i++) {
    const x = 190 + i * 90
    art += `<rect x="${x}" y="150" width="72" height="42" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>`
    art += `<text x="${x + 36}" y="178" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">${cells[i]}</text>`
  }
  const arc = (i: number, j: number, label: string, color: string, yTop: number) => {
    const x1 = 190 + i * 90 + 36
    const x2 = 190 + j * 90 + 36
    return `<path d="M ${x1} 146 C ${x1} ${yTop}, ${x2} ${yTop}, ${x2} 146" fill="none" stroke="${color}" stroke-width="1.6" stroke-dasharray="5 4"/>` +
      `<text x="${(x1 + x2) / 2}" y="${yTop - 7}" text-anchor="middle" font-size="11" font-weight="700" fill="${color}">${label}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 400" role="img" aria-label="The inversion strip for the pi-prefix register: three dashed arcs over the cells 3 1 4 1 5 9 mark the inverted pairs (3,1), (3,1) and (4,1), and the ledger beneath reads 3 inversions plus 5 minus 1 early stop equals 7 comparisons, matching the walked bill." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="460" y="28" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">THE INVERSIONS STRIP — the bridge, audited</text>
  ${arc(0, 1, '(3, 1)', '#2563eb', 100)}
  ${arc(0, 3, '(3, 1)', '#7c3aed', 72)}
  ${arc(2, 3, '(4, 1)', '#059669', 100)}
  ${art}
  <rect x="120" y="230" width="680" height="58" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.3"/>
  <text x="460" y="254" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">comparisons = inversions + (n − 1) − early stops = 3 + 5 − 1 = 7</text>
  <text x="460" y="276" text-anchor="middle" font-size="11" fill="#64748b">the second 1 walks to the front — the lone early stop, the lone refund</text>
  <text x="460" y="330" text-anchor="middle" font-size="11.5" fill="#334155">sorted: 0 + 5 − 0 = 5 ✓  ·  pi-prefix: 3 + 5 − 1 = 7 ✓  ·  reversed: 15 + 5 − 5 = 15 ✓</text>
</svg>`
}

export const blocks41c: Block[] = [
  { kind: 'heading', text: 'What the Census Buys' },
  { kind: 'para', text: 'Stand back and read the seat\'s ledger. The comparison model was named so the census would have a subject; insertion sort was priced so the bill would have a shape; the inversion bridge tied the bill to the input\'s disorder; and the decision tree turned the whole question around — instead of asking how fast any method is, it asked how slow every method must be. The answer, ⌈lg(n!)⌉ ≈ n lg n − 1.44n comparisons, is now the floor of the chapter: mergesort at n = 8 costs 17 against a bound ceiling of 16, one comparison over the best possible — and seat 4.2 locates that single unit honestly.' },
  { kind: 'para', text: 'The bound also gives the chapter its honesty instrument. When seat 4.2 reports quicksort\'s worst case as n(n−1)/2, the decision tree is why that number is a scandal rather than a quirk: the floor is n lg n, the ceiling is quadratic, and the gamble between them is the whole story of the pivot. When seat 4.4 selects an order statistic in linear time, the tree explains the trick\'s boundary too — selection needs only ONE leaf of the sorting tree, the outcome family for a single rank, and the smaller outcome census is exactly what its DP exploits. The tree\'s height is a budget, and every seat after this one spends or escapes it.' },
  { kind: 'callout', tone: 'insight', title: 'Duplicates: where the tree relaxes', text: 'The n! leaf census assumed distinct keys — with duplicates, orderings that differ only in the equal keys\' positions are indistinguishable, the outcome census shrinks, and ⌈lg(n!)⌉ overstates the floor. Our pi-prefix register is the honest witness: its two 1s collapse outcomes, which is part of why insertion\'s bill of 7 sits where it does. The bridge survives untouched — comparisons ≥ inversions never needed distinctness — and that is the operative bound wherever duplicates roam. Seat 4.3\'s counting sort will meet the same relaxation from the other side: equal keys are free to it.' },
  { kind: 'example', title: 'The bridge identity on a fresh five-key register, priced cold', steps: [
    'Take [4, 2, 5, 2, 1] — five keys, one duplicate pair, never walked before in this book.',
    'Count the inversions by position: (4, 2) at 0-1, (4, 2) at 0-3, (4, 1) at 0-4, (2, 1) at 1-4, (5, 2) at 2-3, (5, 1) at 2-4, (2, 1) at 3-4 — seven arcs.',
    'Now, the identity\'s ledger: 7 + (5 − 1) − (front placements after the first). Key 2 (position 1) walks past 4 to the EDGE — front placement. Key 5 stops at 4. The second 2 stops at the first 2. Key 1 walks past 2, 2, 5, 4 to the EDGE — front placement.',
    'So, the prediction: 7 + 4 − 2 = 9 comparisons.',
    'Check by walking: 1 (insert 2 past 4, edge) + 1 (insert 5, stop at 4) + 3 (insert the second 2 past 5 and 4, stop at the first 2) + 4 (insert 1 past 2, 2, 5, 4, edge) = 9. The bridge holds on a register it has never priced — because it is a theorem, not a table.',
  ], answer: '7 inversions + 4 − 2 refunds = 9 comparisons, confirmed by the cold walk.' },
  { kind: 'para', text: 'One more reading before the drill. The census counts COMPARISONS, and comparisons are the model\'s whole economy — but a comparison is also the only act that can be wrong-footed by ignorance about the input. Every method this chapter prices pays its bill with the same coin, which is why their bills are comparable at all. Keep asking, for each register you meet: how many orderings must be distinguished, and how many comparisons does distinguishing them cost? That pair of questions is the chapter\'s census discipline.' },
  { kind: 'para', text: 'The floor also lands in the library\'s wider map. The data-structures sibling book sorts once and searches forever; this chapter prices the ONCE. The database sibling\'s ordered indexes inherit every cost this seat bounds — an index rebuild on a million distinct rows cannot beat 18,488,885 comparisons inside the model, which is exactly why engines lean on order-preserving structures that amortize the bill across writes instead of re-paying it per query. And the algorithms book\'s own later chapters keep the floor as a benchmark: seat 4.2\'s champions are measured against it, seat 4.3\'s escape is defined by leaving its world, and seat 4.4\'s selection is the art of needing only ONE leaf of the sorting tree. A bound, once proven, is the cheapest instrument in the chapter — it prices every method at once, forever.' },
  { kind: 'callout', tone: 'historical', title: 'Where the tree argument comes from', text: 'The decision-tree bound is folklore-shaped but its formal life is young: the outcome-counting argument hardened through the sorting-theory literature of the 1950s-70s (Ford and Johnson\'s tournament analysis, then the information-theoretic framing of the 70s), and Stirling\'s approximation predates it by two centuries (James Stirling, 1730, via the same asymptotic program de Moivre ran). The chapter keeps the citation honest by keeping the arithmetic honest: every gap in the Stirling table above was computed exactly by this run\'s pins engine before the prose was written.' },
  { kind: 'para', text: 'The exam registers read this seat the same way the library does. The GATE CSE sorting block asks the bound as a numerical-answer item — "the minimum comparisons to sort 4 elements" is exactly ⌈lg 4!⌉ = 5 — and asks its shape as an MCQ, where the wrong options are always the two impostors we have priced: n² (insertion\'s ceiling) and n lg n minus the discount (a form the bound never takes at finite n). The UGC-NET and Cambridge 9618 lines ask the bridge identity\'s consequence instead: given a register\'s inversions, the minimum insertion bill. Every one of those items is now derivable from this seat\'s census without a textbook open — which is the whole point of pricing a theorem instead of memorizing one.' },
  { kind: 'para', text: 'A last discipline note. Every number this seat shipped was computed twice: once by the pins engine before prose (the register\'s 7 comparisons, its 3 inversions, the Stirling gaps, the 18,488,885 honesty census) and once again by the chapter verifier after assembly, which re-reads the shipped text and demands the engine\'s values be present verbatim. That double bookkeeping is the library\'s standing law — a number that appears in prose but not in the engine is a rumor, and rumors do not ship. Carry the habit into seats 4.2 through 4.4 as you read them: every bill you are about to see was paid in arithmetic first.' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'The comparison model\'s census counts —',
      options: [
        'comparisons between keys — the only act in the model that reveals order.',
        'key moves — the shifting and swapping the method performs.',
        'wall-clock seconds of the method\'s execution.',
        'array writes — every cell the method overwrites.',
        'bytes of memory the method touches in total.',
      ],
      answer: 0,
      explain: 'Option A is the model\'s definition: order information enters only through comparisons, so the census counts them. B, D and E price the bookkeeping on top of the bill — real costs, but model-dependent and method-dependent, not the currency of the lower bound. C is the machine\'s clock, which varies with hardware and tells you nothing about the algorithm\'s structure.',
    },
    {
      q: 'Insertion sort on the reversed register [6, 5, 4, 3, 2, 1] costs —',
      options: ['5 comparisons — the n − 1 floor.', '7 comparisons — the pi-prefix\'s bill.', '6 comparisons — one per key.', '10 comparisons — half the pairs.', '15 comparisons — n(n−1)/2, every pair inverted.'],
      answer: 4,
      explain: 'Option E is the ceiling: every pair of the reversed register is inverted, so every key walks the full sorted prefix — 15 comparisons, and the bridge identity confirms it (15 + 5 − 5 = 15, all five late keys taking the front-placement refund). A is the sorted lane\'s floor, B is our pi-prefix register\'s bill, C confuses keys with comparisons, D has no census behind it.',
    },
    {
      q: 'The register [3, 1, 4, 1, 5, 9] carries how many inversions?',
      options: ['1 — the first pair only.', '2 — one per duplicated 1.', '4 — one per small key.', '5 — one per position.', '3 — the pairs (3,1), (3,1), (4,1), counted by position.'],
      answer: 4,
      explain: 'Option E is the engine-checked census: the 3 at position 0 stands before both 1s (positions 1 and 3), and the 4 at position 2 stands before the 1 at position 3 — three inverted pairs, counted by POSITION, which is why the duplicated 1 yields two distinct arcs. A, B and C each miss pairs; D confuses positions with pairs.',
    },
    {
      q: 'The decision-tree bound for four distinct keys reads lg(4!) = 4.5850. The worst-case bill of any comparison sort of four keys is at least —',
      options: ['4 — the floor of the log\'s integer part.', '5 — the ceiling ⌈4.5850⌉, and the optimal tree meets it.', '6 — the next even number up.', '4.5850 comparisons as a fractional bill.', '24 — the leaf count itself.'],
      answer: 1,
      explain: 'Option B: comparisons come in whole units, so the bill is at least the ceiling of the bound — 5 — and the optimal four-key tree achieves exactly 5 on every path. A truncates the bound and forgets the ceiling; C invents a parity rule; D is the honest real number but a real sort cannot pay 0.585 of a comparison; E confuses the leaf census with the height.',
    },
    {
      q: 'The decision-tree lower bound for sorting n DISTINCT keys states that every comparison sort\'s worst case is at least —',
      options: ['n lg n exactly, achieved by every method.', 'n², because all pairs must meet.', 'n!/2 comparisons, half the outcome census.', 'lg(n!) — the ceiling ⌈lg(n!)⌉ in whole comparisons.', '(n−1)², the shifted pair census.'],
      answer: 3,
      explain: 'Option D is the theorem: n! outcomes force tree height ≥ lg(n!), rounded up to a whole bill. A states the SHAPE (Stirling) as an identity no method meets exactly; B is insertion\'s ceiling, not the floor; E invents a formula the census does not support; C halves the outcome census for no reason — the tree needs all n! leaves.',
    },
  ] },
  { kind: 'exercises', title: 'Exercises — the sorting census', sets: [
    { level: 'L1', questions: [
      {
        q: 'Price insertion sort on the two-key register [2, 1] — the smallest inverted register there is — and verify the bridge identity on it.',
        solution: [
          'Take the walk: key 2 is born with the prefix (0 comparisons); insert 1 — compare with 2, shift, hit the left edge. One comparison.',
          'So, the bill is 1, and the register reads [1, 2].',
          'Check the identity: inversions of [2, 1] = 1; the tax n − 1 = 1; front placements after the first = 1 (the 1 walks all the way). So 1 + 1 − 1 = 1 — exact.',
          'Hence the smallest ledger in the chapter already carries the whole bridge: one arc, one refund, one comparison.',
        ],
        answer: '1 comparison; the identity 1 + 1 − 1 = 1 holds exactly.',
      },
      {
        q: 'Compute lg(5!) exactly to four decimals and give the whole-comparison ceiling. Why is 6 not a legal worst case for a five-key comparison sort?',
        solution: [
          'Take the product: 5! = 120, and lg 120 ≈ 6.9069 (engine value).',
          'So, the ceiling is ⌈6.9069⌉ = 7 — the bound any five-key comparison sort must meet.',
          'Check why 6 fails: a tree of height 6 carries at most 2⁶ = 64 leaves, but 5! = 120 orderings demand 120 leaves — 64 short.',
          'Hence six comparisons cannot distinguish five keys\' orderings; 7 is the floor, and the census is the reason.',
        ],
        answer: 'lg(5!) ≈ 6.9069, ceiling 7 — height 6 carries only 64 leaves against 120 outcomes.',
      },
      {
        q: 'Count the inversions of [2, 1, 4, 3] by listing the inverted pairs, and predict insertion sort\'s bill on it before walking it.',
        solution: [
          'Take the pairs: positions 0-1 carry (2, 1) — inverted; positions 0-2 carry (2, 4) — ordered; positions 0-3 carry (2, 3) — ordered; positions 1-2 carry (1, 4) — ordered; positions 1-3 carry (1, 3) — ordered; positions 2-3 carry (4, 3) — inverted.',
          'So, the census: two inversions, (2, 1) and (4, 3).',
          'Check the prediction: 2 + (4 − 1) − 0 early stops = 5 comparisons — no key walks to the front, so no refund.',
          'Hence the walk confirms: 1 (insert 1 past 2) + 1 (insert 4) + 3 (insert 3 past 4 and 2, stopping at 1) = 5, as the bridge said.',
        ],
        answer: '2 inversions; the bill 5, predicted by 2 + 3 − 0 and confirmed by the walk.',
      },
      {
        q: 'A colleague proposes measuring sorting methods in wall-clock seconds "because that is what users feel". Give the two census objections.',
        solution: [
          'Take the first objection: seconds are machine facts, not algorithm facts — the same method bills differently on different hardware, clocks, caches and compilers, so the number measures the LAB, not the method.',
          'Now, the second: the lower bound we just proved is a theorem about COMPARISONS — lg(n!) — and no theorem about seconds can exist, because seconds inherit every machine\'s noise.',
          'So, the census discipline: count comparisons for the theory, then price moves, writes and cache behavior as engineering riders on top.',
          'Hence the model is not a limitation but the only ground where "no method can be faster" can be PROVEN.',
        ],
        answer: 'Seconds measure the machine; comparisons carry the theorem — the bound lives only in the model\'s currency.',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Walk insertion sort on [3, 1, 4, 1, 5, 9] key by key, produce the comparison ledger, and audit it against the inversion bridge identity.',
        solution: [
          'Take the register and walk: key 3 scans nothing (0); insert 1 — one comparison, walk to the front; insert 4 — one comparison, stop at 3; insert the second 1 — three comparisons (past 4, past 3, stop at the first 1); insert 5 — one comparison; insert 9 — one comparison.',
          'So, the ledger reads 0 + 1 + 1 + 3 + 1 + 1 = 7, and the register ends [1, 1, 3, 4, 5, 9].',
          'Check the audit: inversions = 3 (the arcs (3,1) at 0-1, (3,1) at 0-3, (4,1) at 2-3); the tax n − 1 = 5; early stops = 1 (the second 1 hits the edge). 3 + 5 − 1 = 7 — the bridge and the walk agree.',
          'Hence the bill is verified twice: once by the scan, once by the identity — the chapter\'s preferred proof shape.',
        ],
        answer: '7 comparisons; the identity 3 + 5 − 1 = 7 audits it exactly.',
        figures: [
          {
            caption: 'The inversion strip for the audit: the three arcs of [3, 1, 4, 1, 5, 9] and the identity ledger 3 + 5 − 1 = 7 beneath.',
            svg: alg41InversionStripSolSvg(),
          },
        ],
      },
      {
        q: 'Sort {a, b, c} = {5, 2, 8} with the three-key optimal walk — a : b, loser : c, survivors — and confirm the bill sits between the bound\'s floor and its worst case.',
        solution: [
          'Take the first comparison: a : b = 5 : 2 → a > b, the loser is b.',
          'Now, the loser meets c: b : c = 2 : 8 → b < c. Survivors: a and c.',
          'Check the survivors: a : c = 5 : 8 → a < c. The chain assembles: b (2) < a (5) < c (8).',
          'Hence the bill: three comparisons, the worst-case path of the optimal tree — the floor ⌈lg 6⌉ = 3 met, and the depth-2 fast paths (drawn in the tree panel) are the reward registers that finish early.',
        ],
        answer: '3 comparisons → [2, 5, 8]; the ⌈lg 3!⌉ = 3 floor met on the worst path.',
        figures: [
          {
            caption: 'The three-key optimal tree: six leaves, two depth-2 fast paths, four depth-3 paths — the walk above traveled the b:c then a:c side.',
            svg: alg41ThreeKeyTreeSolSvg(),
          },
        ],
      },
      {
        q: 'Verify the bridge identity on the reversed lane [6, 5, 4, 3, 2, 1]: count its inversions by formula, apply the identity, and reconcile the refund.',
        solution: [
          'Take the inversion census by formula: the reversed register of 6 keys carries every pair inverted — n(n−1)/2 = 15.',
          'So, the identity: comparisons = 15 + (6 − 1) − (front placements after the first) = 15 + 5 − 5.',
          'Check the refund: every late key (5, 4, 3, 2, 1) walks the entire prefix and stops at the EDGE — five front placements, five refunds — and the scan bill lands at exactly 15.',
          'Hence the identity\'s power: on the maximally disordered lane the tax cancels itself, and the bill collapses to the pure inversion count — the sort pays for the arcs and nothing else.',
        ],
        answer: '15 inversions; 15 + 5 − 5 = 15 — the tax fully refunded by the five front placements.',
      },
      {
        q: 'The four-key optimal tree: how many outcomes must its leaves carry, what height does the census force, and why does a 4-comparison worst case fail?',
        solution: [
          'Take the leaf census: 4 distinct keys → 4! = 24 orderings, all of which must be reachable as leaves.',
          'So, the height bound: a binary tree of height 4 carries at most 2⁴ = 16 leaves — sixteen is short of twenty-four, so height 4 is impossible.',
          'Check the next rung: height 5 carries up to 32 leaves ≥ 24 — legal, and lg(4!) = 4.5850 confirms the ceiling 5.',
          'Hence the optimal four-key sort pays exactly 5 on every path (the chapter\'s drawn tree), and the census explains both the failure at 4 and the success at 5.',
        ],
        answer: '24 leaves; height ≥ 5 (16 < 24 at height 4); the optimal tree walks 5 everywhere.',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'Prove the height bound: every comparison sort of n distinct keys has worst case ≥ ⌈lg(n!)⌉. Structure the proof as outcome census → leaf census → logarithm, and state where DISTINCTNESS is used.',
        solution: [
          'Take the outcome census: n distinct keys admit n! orderings, and a sorting method must announce the right one for each — so its execution tree needs ≥ n! leaves (two orderings sharing a leaf would make the method lie in one of them).',
          'Now, the leaf census: each internal node is one comparison with two outcomes, so a tree of height h carries ≤ 2ʰ leaves.',
          'So, chain the two: n! ≤ 2ʰ gives h ≥ lg(n!) — and since the worst case is the deepest root-to-leaf path, the worst-case bill ≥ ⌈lg(n!)⌉ in whole comparisons.',
          'Check where distinctness enters: it builds the n! outcome count. With duplicated keys, orderings differing only in equal keys\' positions are indistinguishable, the outcome census shrinks below n!, and the bound relaxes — exactly the pi-prefix honesty the body priced.',
          'Hence the theorem, with its hypothesis honored: the floor is a floor FOR DISTINCT KEYS, and the bridge (comparisons ≥ inversions) is the distinctness-free bound that keeps working when duplicates arrive.',
        ],
        answer: 'n! outcomes ≤ 2ʰ leaves ⟹ h ≥ lg(n!); distinctness builds the n! census.',
      },
      {
        q: 'The duplicate-key honesty: for the register [1, 1, 2] compute how many DISTINCT output arrangements a sort must distinguish (orderings that differ only in swapping the equal 1s count once), and explain why ⌈lg 3!⌉ = 3 overstates the floor here.',
        solution: [
          'Take the outcome census: three keys give 3! = 6 raw orderings, but the two 1s are identical — swapping their positions changes nothing observable.',
          'So, the distinct outcomes: the 2 can sit after position 1\'s pair, between the 1s, or before both — three distinguishable arrangements, not six.',
          'Check the bound: lg 3 = 1.585 → the ceiling 2 — TWO comparisons suffice to distinguish the three outcomes, against the distinct-key floor of ⌈lg 6⌉ = 3.',
          'Hence the honesty: duplicates merge leaves, the tree relaxes, and the relaxation is lawful — while the inversion bridge (unaffected by duplicates) still prices any actual disorder the register carries.',
        ],
        answer: '3 distinguishable outcomes; the true floor is ⌈lg 3⌉ = 2 — ⌈lg 6⌉ = 3 overstates it.',
      },
      {
        q: 'Design a 5-comparison sort of four keys: state the first three comparisons of the optimal tree, justify each by the keys it leaves untouched, and show one root-to-leaf path in full.',
        solution: [
          'Take the opening: compare a : b — the ranked pair and the two untouched keys c, d.',
          'Now, the design\'s hinge: the second comparison is c : d — rank the OTHER pair, because it shares no information with a : b (comparing either of c or d against a or b first would leave a half-ranked tree and waste a comparison).',
          'So, after two comparisons the tree holds two ranked pairs {a<b or b<a} and {c<d or d<c}; the third comparison joins them — on the a<b, c<d branch, compare a : c, the two pair-minimums.',
          'Check the path a<b, c<d, a<c fully: a and c ranked (a < c); then d meets the order (d vs c, then d vs b or a as needed — the tree\'s depth-3 nodes above), and b closes the chain; five comparisons total, every path the same length.',
          'Hence the design law the bound explains: the optimal tree is REGULAR because 24 outcomes demand a nearly full binary tree — every path 5 edges, no early depth anywhere.',
        ],
        answer: 'a:b, then c:d, then the join a:c — a regular 5-deep tree meeting lg(4!) = 4.585 → 5.',
      },
      {
        q: 'The model-shift essay: price lg(10⁶!) ≈ 18,488,885 comparisons against a counting sort\'s ~10⁶ key touches, and argue why the escape is lawful rather than a violation of the bound.',
        solution: [
          'Take the comparison world: the decision-tree theorem forces ≥ lg(10⁶!) ≈ 18,488,885 comparisons to order a million DISTINCT keys — the tree must carry 10⁶! leaves and its height is the law.',
          'Now, the counting sort: it never asks "is key x smaller than key y" — it reads each key\'s VALUE and uses it as an array address, incrementing a census cell.',
          'Check the lawfulness: the theorem\'s hypothesis is the comparison model — order information flows only through comparisons. The counting sort obtains order information from the keys\' VALUES directly, an operation the model does not contain, so the theorem\'s conclusion simply does not reach it.',
          'So, the price of the escape: counting pays k census cells (the value range) and Θ(n + k) touches — the range must be small and the keys must BE array-addressable integers; the escape trades the comparison floor for a range assumption.',
          'Hence the essay\'s verdict: 18.5M against 1M is not a paradox but a boundary — the bound rules its world absolutely, and seat 4.3\'s families live lawfully outside it.',
        ],
        answer: '18,488,885 comparisons vs ~10⁶ touches — lawful because value-reading lies outside the comparison model.',
      },
    ] },
  ] },
]
