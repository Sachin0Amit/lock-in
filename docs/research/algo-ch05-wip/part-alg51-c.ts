import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 73 · algorithms ch.5 · seat 5.1 — part C: the L1/L2/L3      */
/*  exercise ladder (4 + 4 + 4, two solution figures), the five-item   */
/*  quiz (key [0,1,2,4,3]) and the forward pointer to seat 5.2.        */
/*  ORCHESTRATOR-WRITTEN (staged-seats law, RUN 73). DLD slate         */
/*  palette; raw '<' escaped as &lt; inside SVG text; Unicode          */
/*  superscripts only; import depth matches the ch.4 siblings.         */
/* ------------------------------------------------------------------ */

/* Solution figure — the gap walk for heap: the sorted row, the probe
   landing in the grep-kill gap, floor bracket under grep, ceiling
   bracket over kill. */
function alg51FloorCeilingGapSvg(): string {
  const keys = ['bash', 'cron', 'fork', 'grep', 'kill', 'nice', 'tar']
  let art = ''
  keys.forEach((k, i) => {
    const x = 90 + i * 112
    const stroke = k === 'grep' ? '#059669' : k === 'kill' ? '#2563eb' : '#334155'
    const w = k === 'grep' || k === 'kill' ? 2.2 : 1.4
    const fill = k === 'grep' || k === 'kill' ? '#e2e8f0' : '#ffffff'
    art += `<rect x="${x}" y="150" width="104" height="44" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`
    art += `<text x="${x + 52}" y="177" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">${k}</text>`
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 320" role="img" aria-label="The gap walk for heap on the sorted witness keys. The seven keys sit in a row; a dashed red probe line labeled probe heap lands in the gap between grep and kill. A green bracket under grep carries the chip floor of heap equals grep, and a blue bracket over kill carries the chip ceiling of heap equals kill. The walk's rule reads underneath: smaller keys passed on the hunt's path leave the floor, larger keys leave the ceiling, and the null ends the walk but not the candidates." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="480" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">THE GAP WALK — floor(heap) = grep, ceiling(heap) = kill</text>
  <text x="480" y="44" text-anchor="middle" font-size="11" fill="#64748b">the failed hunt for heap sorts its path into smaller and larger candidates — the bracket survives the null</text>
  ${art}
  <line x1="534" y1="96" x2="534" y2="214" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5 4"/>
  <rect x="452" y="58" width="164" height="30" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.5"/>
  <text x="534" y="78" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">probe heap → the gap</text>
  <path d="M 426 232 L 426 244 L 530 244 L 530 232" fill="none" stroke="#059669" stroke-width="1.8"/>
  <rect x="390" y="252" width="176" height="30" rx="8" fill="#ffffff" stroke="#059669" stroke-width="1.5"/>
  <text x="478" y="272" text-anchor="middle" font-size="11.5" font-weight="800" fill="#059669">floor(heap) = grep</text>
  <path d="M 538 138 L 538 126 L 642 126 L 642 138" fill="none" stroke="#2563eb" stroke-width="1.8"/>
  <rect x="560" y="92" width="176" height="30" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="648" y="112" text-anchor="middle" font-size="11.5" font-weight="800" fill="#2563eb">ceiling(heap) = kill</text>
  <text x="480" y="300" text-anchor="middle" font-size="11" fill="#334155">smaller keys on the hunt\'s path (fork, grep) leave the floor; larger keys (kill) leave the ceiling — the null ends the walk, not the candidates</text>
</svg>`
}

/* Solution figure — the size-carry walk for select(4): subtree-size
   badges on every disc, the carry k shrinking 4 → 1 at fork, the
   landing on grep, select(7) noted. */
function alg51SelectCarrySvg(): string {
  const disc = (x: number, y: number, key: string, lit: boolean) =>
    `<circle cx="${x}" cy="${y}" r="20" fill="${lit ? '#ffffff' : '#e2e8f0'}" stroke="${lit ? '#7c3aed' : '#94a3b8'}" stroke-width="${lit ? 2.4 : 1.3}"/>` +
    `<text x="${x}" y="${y + 5}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${key}</text>`
  const badge = (x: number, y: number, s: number) =>
    `<circle cx="${x}" cy="${y}" r="14" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>` +
    `<text x="${x}" y="${y + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">${s}</text>`
  const edge = (x1: number, y1: number, x2: number, y2: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#334155" stroke-width="1.3"/>`
  const row = (y: number, line1: string, line2: string, stroke: string, fill: string) =>
    `<rect x="620" y="${y}" width="310" height="50" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>` +
    `<text x="634" y="${y + 20}" font-size="11" font-weight="700" fill="#1e293b">${line1}</text>` +
    `<text x="634" y="${y + 38}" font-size="10.5" fill="#64748b">${line2}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 400" role="img" aria-label="The size-carry walk for select of 4 on the witness tree, one-indexed. Every disc carries a small badge giving its subtree size: fork 7, bash 2, cron 1, kill 4, grep 1, nice 2, tar 1. The walk starts at fork with carry k equals 4; since the left subtree holds 2 and 4 exceeds 2 plus 1, the carry drops to 1 and the walk goes right to kill; there the left subtree holds 1 and k equals 1, so the walk goes left to grep; there the left subtree is empty and k equals 1, so grep is returned. The ledger rows mirror the walk and the closing chip reads select 4 equals grep, select 7 equals tar." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="480" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">THE SIZE-CARRY WALK — select(4) returns grep</text>
  <text x="480" y="44" text-anchor="middle" font-size="11" fill="#64748b">disc badges give subtree sizes; the carry k shrinks only where the walk abandons a subtree</text>
  ${edge(240, 110, 140, 200)}${edge(240, 110, 400, 200)}
  ${edge(140, 200, 215, 290)}${edge(400, 200, 330, 290)}${edge(400, 200, 470, 290)}${edge(470, 290, 545, 350)}
  ${disc(240, 110, 'fork', true)}${disc(140, 200, 'bash', false)}${disc(215, 290, 'cron', false)}
  ${disc(400, 200, 'kill', true)}${disc(330, 290, 'grep', true)}${disc(470, 290, 'nice', false)}${disc(545, 350, 'tar', false)}
  ${badge(274, 82, 7)}${badge(174, 172, 2)}${badge(247, 262, 1)}${badge(434, 172, 4)}${badge(362, 262, 1)}${badge(504, 262, 2)}${badge(577, 322, 1)}
  <text x="120" y="354" font-size="10.5" fill="#64748b">badge = subtree size (keys under the disc)</text>
  ${row(84, 'the ask: select(4), 1-indexed', 'carry k = 4 at the root fork', '#64748b', '#ffffff')}
  ${row(144, 'at fork: left s = 2; 4 > 2 + 1', 'abandon 3 keys → carry k = 1, go right', '#7c3aed', '#e2e8f0')}
  ${row(204, 'at kill: left s = 1; k = 1 ≤ 1', 'go left — the ask lives under kill', '#64748b', '#ffffff')}
  ${row(264, 'at grep: left s = 0; k = 1 = 0 + 1', 'land — grep is the 4th smallest key', '#059669', '#e2e8f0')}
  <rect x="620" y="326" width="310" height="38" rx="9" fill="#e2e8f0" stroke="#059669" stroke-width="1.7"/>
  <text x="775" y="350" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">select(4) = grep · select(7) = tar</text>
  <text x="480" y="388" text-anchor="middle" font-size="10.5" fill="#64748b">select(7) runs the same walk to the right spine — the badges make select a walk, never a scan</text>
</svg>`
}

export const blocks51c: Block[] = [
  { kind: 'heading', text: 'The Exercise Ladder' },
  { kind: 'para', text: 'Twelve exercises in three rungs: four Level-1 reads that pin the vocabulary to the witness tree, four Level-2 traces that price hunts and insertions by walking them, and four Level-3 crafts that rebuild the bounds from their outcome censuses. Every numeric claim in every solution comes from the pinned register — the depths and parents, the six gap probes, the 11/7 average, the chain\'s height 6, the floor at four sizes — so each solution can be audited against the engine\'s census rather than trusted. Work the rungs in order: the ladder is sequenced, and each rung assumes the ones below it. Two solutions carry diagrams, because floor-ceiling and select are WALKS, and a walk is learned by watching its counters move.' },
  { kind: 'exercises', title: 'Exercises — the witness tree and its claims', sets: [
    { level: 'L1', questions: [
      {
        q: 'Read the witness tree: give the depth and the parent of grep and of tar, and name the tree\'s height from those two reads.',
        solution: [
          'Read grep: it hangs as kill\'s LEFT child — grep is before kill — so grep\'s parent is kill and its depth is 2, one level under the depth-1 kill.',
          'Read tar: it hangs as nice\'s RIGHT child — tar is after nice — so tar\'s parent is nice and its depth is 3, the deepest key in the tree.',
          'Take the height from the deepest read: the height is the deepest key\'s depth, so the tree\'s height is 3, which equals the decision-tree floor lg 8 = 3 at seven keys.',
          'Note the asymmetry the two reads expose: grep lives in the shallow left half of kill\'s family while tar dangles off the right spine\'s end — same tree, very different neighborhoods.',
        ],
        answer: 'grep: depth 2, parent kill; tar: depth 3, parent nice; height 3 — the deepest read sets it.',
      },
      {
        q: 'Walk the failed hunt for heap on the witness tree and read floor(heap) and ceiling(heap) off the path — then state what each operation is FOR on keys the table does not store.',
        figures: [{ caption: 'The gap walk for heap: the probe lands in the grep-kill gap; the floor bracket closes under grep, the ceiling bracket over kill.', svg: alg51FloorCeilingGapSvg() }],
        solution: [
          'Walk the hunt: fork (heap is after fork, go right), kill (heap is before kill, go left), grep (heap is after grep, go right) — and grep\'s right child is the null where the probe dies, three comparisons spent.',
          'Harvest the smaller candidates: fork and grep both compared smaller on the path, and the later one is larger — floor(heap) = grep, the largest stored key smaller than or equal to heap.',
          'Harvest the larger candidates: kill compared larger, and no later step passed a smaller large key — ceiling(heap) = kill, the smallest stored key greater than or equal to heap.',
          'State the contract: heap itself is not stored, so neither clause could be answered by get — floor and ceiling bracket the MISSING key from outside, which is exactly why a symbol table ships them.',
        ],
        answer: 'floor(heap) = grep, ceiling(heap) = kill — bracketed by the same three-comparison failed hunt.',
      },
      {
        q: 'Compute rank(nice) on the witness tree by running the carry walk — then verify the answer by listing the keys the carry claims are smaller.',
        solution: [
          'Start at fork with carry 0: nice is after fork, so the walk goes right and takes fork\'s whole left subtree (bash and cron, size 2) plus fork itself — carry 3.',
          'At kill: nice is after kill, so the walk goes right again, taking kill\'s left subtree (grep, size 1) plus kill itself — carry 5.',
          'At nice: the walk lands on the target and adds its own left subtree, which is empty — carry stays 5, so rank(nice) = 5.',
          'Verify by listing: the keys smaller than nice are bash, cron, fork, grep, kill — five keys, exactly the carry, with only tar larger.',
        ],
        answer: 'rank(nice) = 5 — bash, cron, fork, grep and kill are smaller; the walk paid two comparisons.',
      },
      {
        q: 'Run the size-carry walk for select(4) on the witness tree (1-indexed), and also read select(7) — then state what every node must remember for the walk to work at all.',
        figures: [{ caption: 'The size-carry walk for select(4): subtree-size badges on every disc, the carry k shrinking 4 → 1 at fork, landing on grep.', svg: alg51SelectCarrySvg() }],
        solution: [
          'Start at fork with k = 4: fork\'s left subtree holds bash and cron, size 2; since 4 > 2 + 1, the walk abandons those 3 keys, carries k = 1, and goes right.',
          'At kill: the left subtree holds grep, size 1; since k = 1 ≤ 1, the ask lives under kill — go left with the carry unchanged.',
          'At grep: the left subtree is empty, size 0, and k = 1 = 0 + 1 — the walk lands on grep, so select(4) = grep.',
          'Read select(7) off the same machinery: the carry drops 7 → 4 at fork, 4 → 2 at kill, 2 → 1 at nice, and the walk lands on tar — select(7) = tar, the table\'s last key.',
          'State the machinery: every node must remember its subtree size — one integer, repaired as insertions back out — or the walk cannot know how many keys each right turn abandons.',
        ],
        answer: 'select(4) = grep and select(7) = tar, carried by subtree-size badges and one subtraction per abandoned subtree.',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Trace the successful hunt for cron on the witness tree and count its comparisons; then hunt the same key on the sorted array and compare the two bills honestly.',
        solution: [
          'Trace the tree hunt: fork (cron is before fork, go left), bash (cron is after bash, go right) — the walk lands on cron at depth 2, so the bill is 2 comparisons.',
          'Trace the linear hunt on the sorted array: bash (1), cron (2) — cron is the second key, so the scan also pays 2.',
          'Contrast honestly: this key gives the scan no disadvantage, because cron sits near the alphabet\'s front — the array\'s order and the tree\'s depth agree here by luck of the key.',
          'Price the contrast\'s real shape: hunt tar on the same array and the scan pays 7 while the tree walks 3 levels — the tree\'s wins concentrate on the late keys, which is where depth beats position.',
        ],
        answer: 'the tree hunt for cron pays 2 comparisons at depth 2; the linear scan also pays 2 — the tree\'s edge belongs to the deep keys (tar: 3 levels against 7).',
      },
      {
        q: 'Trace the unsuccessful hunt for dog on the witness tree and verify its pinned cost — then name which of the six pinned gap probes pay the maximum and explain the pattern.',
        solution: [
          'Trace the probe: fork (dog is before fork, go left), bash (dog is after bash, go right), cron (dog is after cron, go right) — and cron\'s right child is the null where the walk dies.',
          'Count the bill: three keys compared — fork, then bash, then cron — and the null itself adds no comparison, matching the pinned cost of 3.',
          'Name the maximum: the pinned census reads aaa 2, dog 3, heap 3, quark 4, sed 4, zoo 4 — the maximum is 4, paid by quark, sed and zoo.',
          'Explain the pattern: those three probes die in the nulls under tar, the tree\'s depth-3 key, so their walks touch four levels — height 3 plus the null\'s stop, the height + 1 law at work.',
        ],
        answer: 'dog dies at cron\'s empty right after 3 comparisons; the maximum bill is 4 = height + 1, paid by the probes that die under tar.',
      },
      {
        q: 'Trace the whole build of the witness tree in the pinned order — fork, bash, kill, cron, nice, grep, tar — price each insertion\'s comparisons, and verify that the build\'s total bill equals the tree\'s depth sum.',
        solution: [
          'Insert fork free (the empty tree takes the root without a comparison), then bash at 1 comparison and kill at 1 — the first three landings cost 0 + 1 + 1.',
          'Insert the middle three: cron at 2 comparisons (fork, then bash), nice at 2 (fork, then kill), grep at 2 (fork, then kill) — each stops comparing when its parent slot is found.',
          'Insert tar at 3 comparisons (fork, kill, nice) — the deepest landing of the build.',
          'Sum the bill: 0 + 1 + 1 + 2 + 2 + 2 + 3 = 11 comparisons, and the pinned depth sum is the same 11 — because each key\'s insertion cost IS its final depth: the walk that places a key walks exactly the path a future hunt for it will walk.',
        ],
        answer: '11 comparisons for the whole build, equal to the depth sum — average 11/7 = 1.571429 per key.',
      },
      {
        q: 'Walk the left spine and the right spine of the witness tree to price min and max, then price both queries on the sorted-insert chain of the same seven keys.',
        solution: [
          'Walk the left spine: fork\'s left child is bash, and bash\'s left child is empty — min = bash, reached one step off the root.',
          'Walk the right spine: fork → kill → nice → tar, and tar\'s right child is empty — max = tar, three steps down the tree\'s right edge.',
          'Rebuild the chain: inserting alphabetically (bash, cron, fork, grep, kill, nice, tar) produces the height-6 vertical run, where min = bash is the ROOT and max = tar sits at depth 6.',
          'Read the lesson: min and max cost the height in the worst case — 1 and 3 levels on the witness, 0 and 6 on the chain — so even the extreme-key clauses are finally claims about shape.',
        ],
        answer: 'witness: min = bash in 1 level, max = tar in 3; chain: min = bash at the root (0 levels), max = tar at depth 6 — the shape decides.',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'Craft the decision-tree argument that no comparison-based hunt on n stored keys can beat ⌈lg(n+1)⌉ comparisons in the worst unsuccessful case, and instantiate it at n = 7.',
        solution: [
          'Name the outcomes: a failing probe must announce which gap the probe key falls into, and n sorted keys carve exactly n + 1 gaps — before the first key, in each space between neighbors, and after the last.',
          'Model the method: any comparison hunt is a binary decision tree — each comparison branches two ways, each leaf announces one outcome — so the tree must reach at least n + 1 gap leaves.',
          'Bound the height: if the deepest null sits at depth H, the full binary comparison tree carries at most 2ʰ nulls within H levels, so n + 1 ≤ 2ʰ and H ≥ lg(n+1); whole comparisons round the floor up to ⌈lg(n+1)⌉.',
          'Instantiate at n = 7: eight gaps, lg 8 = 3 exactly — no hunt structure on seven keys can beat 3 comparisons in the worst case.',
          'Check the witness against it: its height is 3, the floor\'s own number, and its deepest nulls sit at depth 4 = height + 1 — the deepest walks pay exactly the null\'s one extra comparison over the floor.',
        ],
        answer: 'worst unsuccessful hunt ≥ ⌈lg(n+1)⌉; at n = 7 the floor is 3 (lg 8 exactly), met on height by the witness and exceeded by one — the null\'s stop — on the deepest walks.',
      },
      {
        q: 'At n = 1000 the decision-tree floor is 10 comparisons but the random-BST average successful depth is 13.82. Write the short essay that makes both numbers true at once.',
        solution: [
          'Separate the claims\' subjects: the floor ⌈lg 1001⌉ = 10 (lg 1001 = 9.967226) is a statement about the BEST possible worst case — no hunt structure can promise fewer; the 13.82 comes from the random-BST frame 2 ln n = 1.3863 lg n and describes what a typical randomly built tree pays on average.',
          'State why no contradiction: a floor bounds from below, and an average may sit anywhere above it — 13.82 > 10 is the expected direction, the honest census rather than a scandal.',
          'Explain the gap\'s source: a floor-meeting shape needs near-perfect balance at every node, and insertion orders do not know the future queries — the random build pays for its indifference in depth, a third above the floor at this register.',
          'Draw the moral: 10 prices the problem, 13.82 prices the practice — and seat 5.2\'s guaranteed structures will be judged against both, the floor as the target and 2 ln n as the tax they must beat.',
        ],
        answer: 'the floor (10) bounds the best possible worst case; 2 ln n gives 13.82 as the random build\'s average — above the floor, honestly, because floors promise nothing about typical shapes.',
      },
      {
        q: 'The sorted-insert chain on the witness keys has height 6 = n − 1; the pinned insertion order has height 3. Price the trade-off — what each shape pays per operation, and what machinery the chain motivates.',
        solution: [
          'Price the chain\'s hunts: height 6 puts the deepest keys at depth 6, so a successful hunt walks up to 6 levels and an unsuccessful one pays 7 — the null below the last key — which is the linear scan\'s own bill.',
          'Price the witness\'s hunts: height 3, successful walks at most 3 levels, deepest nulls at depth 4 = height + 1 — the lg 8 = 3 floor met on height.',
          'State the cause: the chain\'s shape is set by the ARRIVAL order — each alphabetical key compares larger than everything before it — not by the key set; the same seven keys, two shapes, a factor of two in height.',
          'Name the machinery: forbidding the chain is the work of rebalancing — the rotations the Data Structures shelf engineers and the recoloring rules seat 5.2 proves — and this seat\'s claims are the baseline that machinery exists to defend.',
        ],
        answer: 'chain: hunts up to 7 comparisons (the null below the last key) against the witness\'s 3 — the insertion order alone decides, and rebalancing machinery exists to forbid the chain.',
      },
      {
        q: 'Verify the floor census at the four pinned sizes — n = 7, 15, 63 and 1000 — by bracketing each lg(n+1) between powers of two, and explain when the floor is an exact logarithm.',
        solution: [
          'Bracket the small sizes: n + 1 = 8 = 2³ gives lg 8 = 3 exactly; n + 1 = 16 = 2⁴ gives 4 exactly; n + 1 = 64 = 2⁶ gives 6 exactly.',
          'Bracket the large size: 2⁹ = 512 and 2¹⁰ = 1024, and 512 < 1001 ≤ 1024, so lg 1001 = 9.967226 and the ceiling rounds it to 10.',
          'State the pattern: when n + 1 is a power of two the floor IS the exponent — the gaps fill a full decision tree perfectly — and otherwise the ceiling rounds the fractional logarithm up to a whole-comparison bill.',
          'Read the census forward: at the exact sizes a perfectly balanced tree meets the floor outright; between them, the ceiling is the honest whole-comparison price no hunt structure can undercut.',
        ],
        answer: '3, 4, 6 and 10 at n = 7, 15, 63 and 1000 — exact where n + 1 is a power of two (8, 16, 64), ceiling-rounded at 1001 (lg 1001 = 9.967226).',
      },
    ] },
  ] },
  { kind: 'para', text: 'Two diagrams rode with the ladder — the gap walk for floor and ceiling, the size-carry walk for select — because both operations are walks, and a walk is learned by watching its counters move. Everything else in the rungs was deliberately diagram-free: the bills are small enough to audit in the margin, and the ladder\'s real cargo is the habit of asking, at every query, which LEVELS the answer lives on. That habit is the bridge to the quiz, which tests the claims at their exact seams — the height against the floor, the rank against its carry, the null\'s extra stop, the average against the floor, and the chain against the order that builds it.' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'The witness tree\'s height — the depth of its deepest key — is —',
      options: [
        '3 — tar hangs right of nice at depth 3, the deepest key of the pinned build.',
        '2 — the depth of the middle band (cron, grep, nice).',
        '4 — the depth of the deepest nulls.',
        '6 — the sorted-insert chain\'s height on the same keys.',
        '7 — one per key, as if height counted the nodes.',
      ],
      answer: 0,
      explain: 'Option A reads the tree correctly: tar hangs right of nice at depth 3 and nothing sits deeper, so the height is 3 — which equals the decision-tree floor lg 8 = 3 at seven keys. B prices the middle band instead of the deepest key; C prices the deepest NULLS (depth 4 = height + 1), the unsuccessful bill rather than the height; D imports the chain from the worst-case witness; E counts nodes instead of levels.',
    },
    {
      q: 'rank(grep) on the witness tree equals —',
      options: [
        '2 — the size of fork\'s left subtree alone.',
        '3 — bash, cron and fork are smaller: +2 for the bash-cron subtree, +1 for fork itself.',
        '4 — that is rank(kill), not rank(grep).',
        '5 — that is rank(nice), one key too many.',
        '6 — the count of keys hanging right of fork.',
      ],
      answer: 1,
      explain: 'Option B is the walk\'s ledger: at fork the carry takes fork\'s whole left subtree (bash and cron, +2) and fork itself (+1); the left turn at kill adds nothing, and grep\'s empty left adds nothing on arrival — 3, the engine-pinned value, matching the smaller keys bash, cron, fork. A forgets fork itself; C answers the neighboring query rank(kill) = 4; D answers rank(nice) = 5; E sums the right spine, which the rank walk never does.',
    },
    {
      q: 'The most expensive unsuccessful hunt on the witness tree pays —',
      options: [
        '2 comparisons — the shallowest gap\'s bill (aaa under bash).',
        '3 comparisons — the height, as if every failed hunt stopped there.',
        '4 comparisons — height + 1: three levels down the spine plus the null\'s stop.',
        '5 comparisons — one per level plus the root, a level invented.',
        '7 comparisons — the linear hunt\'s bill for tar on the sorted array.',
      ],
      answer: 2,
      explain: 'Option C is the height + 1 law: the deepest nulls hang under tar at depth 4, and the pinned probes quark, sed and zoo each pay exactly 4. A prices the cheapest probe, not the dearest; B mistakes the height for the unsuccessful bill — the null adds the extra stop; D invents a level the tree does not have; E imports the sorted array\'s linear-hunt bill from a different structure.',
    },
    {
      q: 'A binary search tree built from random-ish orders on n = 1000 keys has average successful depth about —',
      options: [
        'about 3 — the seven-key witness\'s height, imported to a thousand keys.',
        'about 10 — the decision-tree floor ⌈lg 1001⌉ at n = 1000.',
        'about 9.97 — lg 1001 itself, the floor before its ceiling.',
        'about 1000 — one comparison per key, as if every build were the chain.',
        'about 13.82 — the 2 ln n frame: 1.3863 lg n, honestly ABOVE the floor of 10.',
      ],
      answer: 4,
      explain: 'Option E is the pinned frame: 2 ln n = 1.3863 lg n gives 13.815511, about 13.82 average successful levels at n = 1000 — above the floor of 10, which is the honest direction for an average over typical shapes. A imports the seven-key witness\'s height to a register it never measured; B quotes the worst-case floor as if it were the average; C quotes the floor\'s logarithm before the whole-comparison rounding; D is the chain\'s bill, the worst case masquerading as the typical one.',
    },
    {
      q: 'Inserting the seven witness keys in SORTED alphabetical order builds —',
      options: [
        'the witness tree again — the key set fixes the shape.',
        'a tree of height 3 — the same height as the pinned build.',
        'a tree of height 4 — one level above the floor.',
        'the chain: height 6 = n − 1, every key hanging right of the last.',
        'a perfect tree — sorted keys balance themselves.',
      ],
      answer: 3,
      explain: 'Option D is the chain: alphabetical arrival makes every insertion compare larger than everything it meets, so each key hangs right of the last — one vertical run of seven discs, height 6 = n − 1, the engine-pinned worst-case witness. A forgets that the SHAPE follows the insertion order, not the key set; B is the pinned order\'s height, not the sorted order\'s; C invents a level the census does not contain; E is backwards — sorted order IS the chain, the opposite of balanced.',
    },
  ] },
  { kind: 'heading', text: 'Forward: The Chain Meets Its Match' },
  { kind: 'para', text: 'The seat\'s claims now stand priced: hunts at one comparison per level, the unsuccessful bill capped at height + 1, the height bracketed between the floor lg(n+1) and the chain\'s n − 1, the ordered six riding the counters, and the random average sitting honestly above the floor. Every number was the engine\'s before it was the prose\'s — the depths, the parents, the six gap probes, the 11/7 average, the chain\'s height 6, the floor at four sizes, the 13.82 frame — and the ladder has made each one re-derivable rather than quotable.' },
  { kind: 'para', text: 'Seat 5.2 answers the scandal. The binary search tree\'s worst case IS the chain, and no insertion discipline can forbid it from outside; the red-black tree buys the GUARANTEE — height held logarithmic by recoloring and rotating against a fixed invariant — and proves the guarantee the way this seat proved the floor, by counting outcomes rather than admiring mechanisms. Its claims will mirror this seat\'s: what the invariant forbids, what the worst case becomes under it, and what the guarantee costs per insertion. Take the chain\'s 7-comparison hunts and the witness\'s 3-level hunts into that seat as the two ends the machinery must reconcile.' },
  { kind: 'callout', tone: 'insight', title: 'The shelf and the claims, one last time', text: 'The division of labor that opened the seat closes it: the sibling shelf owns the deletion craft, the rotations and the recoloring rules; this book prices what they protect. A hunt at one comparison per level, a floor at lg(n+1), a chain at n − 1, an average at 2 ln n — those are the claims, and every structure engineered against them exists to hold the first of them against the last two. Price the claims first; the engineering then has something to defend.' },
]
