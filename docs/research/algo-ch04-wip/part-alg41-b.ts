import type { Block } from '../../../src/data/library/types'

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
