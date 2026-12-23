import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 73 · algorithms ch.5 · seat 5.1 — part B: the ordered-ops   */
/*  census (rank / select / floor / ceiling by the size-carry walks),  */
/*  the decision-tree lower bound, the chain worst case, and the       */
/*  worked examples. ORCHESTRATOR-WRITTEN (staged-seats law, RUN 73).  */
/*  DLD slate palette; raw '<' escaped as &lt; inside SVG text;        */
/*  Unicode superscripts only; import depth matches the ch.4 siblings. */
/* ------------------------------------------------------------------ */

/* Body figure — the rank walk for grep: the witness tree with the
   three path discs lit and the left-subtree sizes chip-labeled, the
   carry ledger accumulating 0 → 3 on the right. */
function alg51RankWalkSvg(): string {
  const disc = (x: number, y: number, key: string, lit: boolean) =>
    `<circle cx="${x}" cy="${y}" r="22" fill="${lit ? '#ffffff' : '#e2e8f0'}" stroke="${lit ? '#7c3aed' : '#94a3b8'}" stroke-width="${lit ? 2.4 : 1.3}"/>` +
    `<text x="${x}" y="${y + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">${key}</text>`
  const edge = (x1: number, y1: number, x2: number, y2: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#334155" stroke-width="1.3"/>`
  const chip = (x: number, y: number, w: number, line1: string, line2: string, stroke: string, fill: string) =>
    `<rect x="${x}" y="${y}" width="${w}" height="50" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>` +
    `<text x="${x + 14}" y="${y + 20}" font-size="11" font-weight="700" fill="#1e293b">${line1}</text>` +
    `<text x="${x + 14}" y="${y + 38}" font-size="10.5" fill="#64748b">${line2}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 430" role="img" aria-label="The rank walk for grep on the witness tree. The three path discs fork, kill and grep are lit violet; beside fork a chip reads left subtree size 2 holding bash and cron, beside kill a chip reads left subtree size 1 holding grep, and at grep a chip reads left subtree size 0. The carry ledger on the right accumulates: start at carry 0; at fork, grep is greater so the walk goes right and adds 2 for the left subtree plus 1 for fork, carry 3; at kill, grep is smaller so the walk goes left and adds nothing; at grep the walk arrives, adds nothing, and rank of grep equals 3." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="480" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE RANK WALK — counting the keys smaller than grep</text>
  <text x="480" y="46" text-anchor="middle" font-size="11" fill="#64748b">the carry grows only where the walk goes RIGHT: a right turn buys the whole left subtree plus the node itself</text>
  ${edge(240, 110, 140, 200)}${edge(240, 110, 400, 200)}
  ${edge(140, 200, 215, 290)}${edge(400, 200, 330, 290)}${edge(400, 200, 470, 290)}${edge(470, 290, 540, 378)}
  ${disc(240, 110, 'fork', true)}${disc(140, 200, 'bash', false)}${disc(215, 290, 'cron', false)}
  ${disc(400, 200, 'kill', true)}${disc(330, 290, 'grep', true)}${disc(470, 290, 'nice', false)}${disc(540, 378, 'tar', false)}
  <text x="150" y="240" font-size="10.5" font-weight="700" fill="#7c3aed">fork.left s = 2 (bash · cron)</text>
  <text x="410" y="178" font-size="10.5" font-weight="700" fill="#7c3aed">kill.left s = 1 (grep)</text>
  <text x="330" y="326" font-size="10.5" font-weight="700" fill="#7c3aed">grep.left s = 0</text>
  <text x="620" y="70" font-size="12.5" font-weight="800" fill="#1e293b">THE CARRY LEDGER</text>
  ${chip(560, 84, 370, 'at the root fork — carry 0', 'the walk begins; nothing counted yet', '#64748b', '#ffffff')}
  ${chip(560, 144, 370, 'at fork: grep > fork, go right', '+2 (left subtree bash · cron) +1 (fork) → carry 3', '#7c3aed', '#e2e8f0')}
  ${chip(560, 204, 370, 'at kill: grep &lt; kill, go left', '+0 — kill and its right side are all larger → carry 3', '#64748b', '#ffffff')}
  ${chip(560, 264, 370, 'at grep: arrived, left empty', '+0 — nothing smaller remains → rank(grep) = 3', '#059669', '#e2e8f0')}
  <rect x="560" y="330" width="370" height="40" rx="9" fill="#e2e8f0" stroke="#059669" stroke-width="1.8"/>
  <text x="745" y="356" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e293b">rank(grep) = 0 + 2 + 1 + 0 = 3</text>
  <text x="480" y="412" text-anchor="middle" font-size="11" fill="#334155">rank(kill) = 4 the same way: the carry jumps to 3 at fork, then kill's own left subtree (grep) adds 1 on arrival</text>
</svg>`
}

/* Body figure — the chain against the witness silhouette: seven discs
   in one vertical run (height 6 stamped) beside the depth-3 tree. */
function alg51ChainWorstSvg(): string {
  const chainKeys = ['bash', 'cron', 'fork', 'grep', 'kill', 'nice', 'tar']
  let art = `<line x1="250" y1="70" x2="250" y2="382" stroke="#dc2626" stroke-width="1.6"/>`
  chainKeys.forEach((k, i) => {
    const y = 70 + i * 52
    art += `<circle cx="250" cy="${y}" r="20" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.8"/>`
    art += `<text x="250" y="${y + 5}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${k}</text>`
  })
  const mini = (x1: number, y1: number, x2: number, y2: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#94a3b8" stroke-width="1.2"/>`
  const mdisc = (x: number, y: number, key: string) =>
    `<circle cx="${x}" cy="${y}" r="17" fill="#e2e8f0" stroke="#64748b" stroke-width="1.4"/>` +
    `<text x="${x}" y="${y + 4}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">${key}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 430" role="img" aria-label="The chain against the witness tree, the same seven keys under two insertion orders. On the left, inserting in alphabetical order bash through tar sends every key down the right side, one vertical red-edged run of seven discs whose height badge reads 6, which is n minus 1, with a bill chip reading worst hunt 7 comparisons. On the right, the witness order's tree drawn small and dim: fork over bash and kill over cron, grep, nice, and tar, height 3, the successful hunt for tar needing three levels. The insertion order alone sets the height." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="480" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE CHAIN AND THE WITNESS — same keys, two insertion orders</text>
  <text x="480" y="46" text-anchor="middle" font-size="11" fill="#64748b">sorted inserts push every key right forever; the witness order spreads them over three levels</text>
  ${art}
  <rect x="330" y="205" width="212" height="54" rx="9" fill="#ffffff" stroke="#dc2626" stroke-width="1.8"/>
  <text x="436" y="228" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e293b">height 6 = n − 1</text>
  <text x="436" y="248" text-anchor="middle" font-size="10.5" fill="#dc2626">every insert went right — the worst case</text>
  <rect x="330" y="283" width="212" height="40" rx="9" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>
  <text x="436" y="308" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e293b">worst hunt: 7 comparisons</text>
  ${mini(700, 90, 620, 150)}${mini(700, 90, 780, 150)}
  ${mini(620, 150, 665, 210)}${mini(780, 150, 735, 210)}${mini(780, 150, 815, 210)}
  ${mini(815, 210, 855, 270)}
  ${mdisc(700, 90, 'fork')}${mdisc(620, 150, 'bash')}${mdisc(780, 150, 'kill')}
  ${mdisc(665, 210, 'cron')}${mdisc(735, 210, 'grep')}${mdisc(815, 210, 'nice')}${mdisc(855, 270, 'tar')}
  <rect x="596" y="316" width="240" height="54" rx="9" fill="#ffffff" stroke="#059669" stroke-width="1.6"/>
  <text x="716" y="339" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e293b">height 3 — the witness order</text>
  <text x="716" y="359" text-anchor="middle" font-size="10.5" fill="#059669">hunt for tar: 3 levels down the right spine</text>
  <text x="250" y="418" text-anchor="middle" font-size="10.5" fill="#64748b">seven discs, one vertical run</text>
  <text x="480" y="418" text-anchor="middle" font-size="11" fill="#334155">the insertion order alone sets the height — 6 versus 3 on the same seven keys; the chain IS the linear hunt</text>
</svg>`
}

/* Body figure — the decision-tree floor at four sizes with the
   random-BST average line overlaid at n = 1000 (13.82). */
function alg51LowerBoundChartSvg(): string {
  const bars: [number, number, number, string, string][] = [
    [170, 3, 51, 'n = 7', 'lg 8 = 3'],
    [350, 4, 68, 'n = 15', 'lg 16 = 4'],
    [530, 6, 102, 'n = 63', 'lg 64 = 6'],
    [710, 10, 170, 'n = 1000', 'lg 1001 = 9.967226 → 10'],
  ]
  let art = ''
  for (const [x, v, h, nlab, sub] of bars) {
    art += `<rect x="${x}" y="${330 - h}" width="110" height="${h}" fill="#2563eb" stroke="#1e293b" stroke-width="1.2"/>`
    art += `<text x="${x + 55}" y="${330 - h - 8}" text-anchor="middle" font-size="15" font-weight="800" fill="#1e293b">${v}</text>`
    art += `<text x="${x + 55}" y="350" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${nlab}</text>`
    art += `<text x="${x + 55}" y="366" text-anchor="middle" font-size="10.5" fill="#64748b">${sub}</text>`
  }
  let ticks = ''
  for (const v of [0, 3, 6, 9, 12, 15]) {
    const y = 330 - v * 17
    ticks += `<line x1="94" y1="${y}" x2="106" y2="${y}" stroke="#334155" stroke-width="1.3"/>`
    ticks += `<text x="88" y="${y + 4}" text-anchor="end" font-size="11" fill="#64748b">${v}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 420" role="img" aria-label="The decision-tree floor chart. Blue bars give the whole-comparison floor, the ceiling of log base two of n plus one, at four sizes: 3 comparisons at n equals 7, 4 at n equals 15, 6 at n equals 63 and 10 at n equals 1000, where log of 1001 is 9.967226. A violet dashed line at 13.82 marks the random-BST average successful depth at n equals 1000, from the frame 2 ln n equals 1.3863 lg n, sitting visibly above the floor of 10 — the honest census that averages live above floors." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="480" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE DECISION-TREE FLOOR — the whole-comparison bill at four sizes</text>
  <text x="480" y="46" text-anchor="middle" font-size="11" fill="#64748b">bars: the worst-case floor; the dashed line: the random-BST average at n = 1000</text>
  <line x1="100" y1="70" x2="100" y2="330" stroke="#334155" stroke-width="1.5"/>
  <line x1="100" y1="330" x2="900" y2="330" stroke="#334155" stroke-width="1.5"/>
  <text x="34" y="200" transform="rotate(-90 34 200)" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">comparisons</text>
  ${ticks}
  ${art}
  <line x1="120" y1="95" x2="900" y2="95" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="8 5"/>
  <rect x="560" y="46" width="330" height="44" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="725" y="66" text-anchor="middle" font-size="11.5" font-weight="800" fill="#7c3aed">random-BST average depth at n = 1000: 13.82</text>
  <text x="725" y="84" text-anchor="middle" font-size="10.5" fill="#7c3aed">2 ln n = 1.3863 lg n — the average sits ABOVE the floor</text>
  <text x="480" y="400" text-anchor="middle" font-size="11" fill="#64748b">the floor bounds the worst case from below; averages live above floors — the honest census, carried to seat 5.2</text>
</svg>`
}

export const blocks51b: Block[] = [
  { kind: 'heading', text: 'The Ordered-Operations Census' },
  { kind: 'para', text: 'The ordered six ask questions the hunts cannot answer alone, and the witness tree answers them with one extra field: each node carries the SIZE of its subtree — the count of keys living under it. On the witness tree the sizes read fork 7, kill 4, bash 2, nice 2, and 1 for each of cron, grep and tar. One integer per node, repaired as every insertion walk backs out, buys the entire ordered API as walks: rank and select descend with a carry, floor and ceiling descend with a memory of candidates, min and max ride the left and right spines. Seat 5.3 prices the augmentation craft properly — maintaining the sizes through rotations and deletions — so here the counters are treated as load-bearing props and put straight to work.' },
  { kind: 'para', text: 'rank(k) is the number of stored keys smaller than k — the key\'s position in the sorted order, counted from zero. The engine pins rank(grep) = 3: the keys smaller than grep are exactly bash, cron and fork. And rank(kill) = 4, with bash, cron, fork and grep smaller. The walk computes both without ever listing keys: descend from the root, and every time the walk goes RIGHT past a node, that node\'s entire left subtree plus the node itself are smaller than the target — add them to the carry. Every time it goes LEFT, everything passed is larger — add nothing. On arrival at the target, add the target\'s own left-subtree size, the last block of smaller keys.' },
  { kind: 'derivation', title: 'The rank walk, derived from the counters', statement: 'rank(grep) on the witness tree, accumulated level by level:', steps: [
    { label: 'Start at the root, carry 0', explanation: 'The carry counts keys already known to be smaller than grep. At fork, grep is AFTER fork — the walk goes right, and everything in fork\'s left subtree (bash and cron, size 2) plus fork itself is smaller than the target.' },
    { label: 'A right turn buys a subtree', explanation: 'Add 2 for the subtree and 1 for fork: the carry moves 0 → 3. One comparison did the work of three keys, because the counters remember what a scan would have recounted.' },
    { label: 'A left turn buys nothing', explanation: 'At kill, grep is BEFORE kill, so kill and everything right of it are larger — the walk descends to kill\'s left with the carry still 3, and the counters there are never read.' },
    { label: 'Arrival adds the target\'s left', explanation: 'At grep the walk lands on the target itself; grep\'s left subtree is empty, size 0, so nothing more is added. rank(grep) = 0 + 2 + 1 + 0 = 3 — bash, cron and fork, engine-pinned.' },
  ], result: 'rank(grep) = 0 + 2 + 1 + 0 = 3 — and the walk paid one comparison per level, never a scan' },
  { kind: 'figure', caption: 'The rank walk for grep: the carry accumulates 0 → 3 at fork (+2 for the bash-cron subtree, +1 for fork), stays 3 through the left turn at kill, and lands as rank(grep) = 3 — one comparison per level, the counters doing all the counting.', svg: alg51RankWalkSvg() },
  { kind: 'example', title: 'rank(kill) = 4, the arrival clause at work', steps: [
    'Walk to kill: at fork, kill is after fork, so the carry takes fork\'s whole left subtree (bash and cron, size 2) plus fork itself — carry 3, one comparison spent.',
    'The next disc IS the target: kill at depth 1, so the walk arrives after one comparison and invokes the arrival clause.',
    'Add the target\'s own left subtree: kill\'s left holds grep, size 1 — carry 3 + 1 = 4.',
    'Verify against the definition: the keys smaller than kill are bash, cron, fork, grep — four keys, exactly the carry, engine-pinned as rank(kill) = 4.',
  ], answer: 'rank(kill) = 4 — carry 3 from the right turn at fork, plus kill\'s left subtree (grep) on arrival.' },
  { kind: 'para', text: 'select is rank\'s inverse, and this seat uses the 1-INDEXED convention: select(i) returns the i-th smallest stored key, so select(1) = bash and select(7) = tar, the whole table. The engine pins select(4) = grep — the fourth smallest — and select(7) = tar. The size-carry walk descends with a counter k: at each node, its left subtree holds s keys, so those s keys are smaller, the node itself is the (s+1)-th, and everything else lives right; therefore k ≤ s sends the walk left, k = s + 1 lands on the node, and k > s + 1 subtracts s + 1 and goes right. The counter shrinks exactly when the walk abandons a subtree, so the ask stays honest all the way down.' },
  { kind: 'example', title: 'The size-carry walk for select(4), carried level by level', steps: [
    'Start at fork with k = 4: fork\'s left subtree holds bash and cron, size 2; since 4 > 2 + 1, subtract 3 and carry k = 1 into the right subtree.',
    'At kill: the left subtree holds grep, size 1; since k = 1 ≤ 1, go left with the carry unchanged.',
    'At grep: the left subtree is empty, size 0, and k = 1 = 0 + 1 — the walk lands on grep, and select(4) = grep.',
    'Read select(7) off the same walk: the carry drops 7 → 4 at fork, 4 → 2 at kill, 2 → 1 at nice, and the walk lands on tar — select(7) = tar, the last key, reached at the right spine\'s end.',
  ], answer: 'select(4) = grep, select(7) = tar — carried by one subtraction per right turn.' },
  { kind: 'para', text: 'floor(k) and ceiling(k) bracket k with stored keys: floor returns the largest key smaller than or equal to k, ceiling the smallest greater than or equal to k — and both earn their keep precisely on keys the table does NOT contain. The engine pins floor(heap) = grep and ceiling(heap) = kill. The walk is the unsuccessful hunt with a memory: every time the probe goes RIGHT past a node, that node is smaller — remember it as the floor candidate (fork, then grep); every time it goes LEFT, the node is larger — remember it as the ceiling candidate (kill). When the hunt dies at the null, the last small candidate and the last large candidate ARE the bracket: the failed hunt for heap costs the same three comparisons the unsuccessful census already priced, and the candidates it passed on the way are the answer.' },
  { kind: 'table', caption: 'The ordered-operations census on the witness tree — every value engine-pinned.', head: ['query', 'walk', 'levels', 'answer'], rows: [
    ['rank(grep)', 'fork → kill → grep', '2', '3 — bash, cron, fork smaller'],
    ['rank(kill)', 'fork → kill', '1', '4 — bash, cron, fork, grep smaller'],
    ['select(4) / select(7)', 'the size-carry walks', '2 / 3', 'grep / tar (1-indexed)'],
    ['floor(heap) / ceiling(heap)', 'fork → kill → grep → null', '3 + the null', 'grep / kill'],
    ['min / max', 'the left spine / the right spine', '1 / 3', 'bash / tar'],
    ['average successful depth', 'all seven keys', '11/7 = 1.571429', 'under 1.6 levels per hunt'],
  ] },
  { kind: 'heading', text: 'The Lower Bound: No Hunt Beats lg(n+1)' },
  { kind: 'para', text: 'Chapter 4 aimed the decision tree at sorting and proved lg(n!); the same instrument, pointed at searching, prices every search structure at once. The question is the UNsuccessful hunt: a probe for a key the table does not hold must still announce WHERE it fell — before bash, between bash and cron, between cron and fork, and so on to after tar. Seven stored keys carve exactly EIGHT such gaps, and a comparison hunt can distinguish gaps only by walking comparisons, one binary branch each. So any hunt\'s execution is a binary decision tree whose gap-leaves must number at least n + 1 — and the height such a tree is forced to carry is the floor no structure escapes.' },
  { kind: 'derivation', title: 'The decision-tree floor for hunts', statement: 'Any comparison-based hunt on n stored keys pays at least the ceiling of lg(n+1) comparisons in the worst unsuccessful case:', steps: [
    { label: 'The outcomes are the gaps', explanation: 'n sorted keys carve n + 1 gaps — before the first key, in each of the n − 1 spaces between neighbors, and after the last. A failing probe must announce its gap, so the hunt\'s decision tree needs at least n + 1 gap leaves.' },
    { label: 'Depth bounds the leaf census', explanation: 'If the deepest null sits at depth H — H edges from the root — then every null lives within the first H levels, and a full binary comparison tree carries at most 2ʰ nulls there. So n + 1 ≤ 2ʰ.' },
    { label: 'Take the logarithm', explanation: 'H ≥ lg(n+1), and comparisons come in whole units: the worst unsuccessful hunt pays at least the ceiling, ⌈lg(n+1)⌉. At n = 7 the floor reads lg 8 = 3 exactly — no structure on seven keys can announce eight gaps more cheaply.' },
    { label: 'Meet the floor honestly', explanation: 'The witness tree\'s height is 3 — the floor\'s own number — and its deepest nulls sit at depth 4 = height + 1, so the deepest unsuccessful walks pay exactly the null\'s one extra comparison over the floor. The shape meets lg 8; the missing key\'s stop is the difference.' },
  ], result: 'worst unsuccessful hunt ≥ ⌈lg(n+1)⌉; the witness tree: height 3 = lg 8, deepest nulls at depth 4 = height + 1' },
  { kind: 'para', text: 'The floor\'s texture deserves one slow reading. It is a statement about OUTCOMES, not about keys: eight gaps force the height, not seven keys directly, and that is why the bound speaks of n + 1 where sorting\'s bound spoke of n!. It is also a statement about the WORST case: some gap must be deep, but shallow gaps may stay cheap — the witness\'s aaa probe pays 2 against the deepest walks\' 4. And it binds every comparison structure equally: the sorted array\'s binary search and the tree\'s walk are both hostage to the same gap census, which is why the chapter\'s contrast between them lives in the PUT clause, not the hunt.' },
  { kind: 'table', caption: 'The comparison lower-bound census at four sizes — engine values.', head: ['n', 'n + 1 gaps', 'lg(n+1)', 'floor ⌈lg(n+1)⌉'], rows: [
    ['7', '8', '3.000000 — exact', '3'],
    ['15', '16', '4.000000 — exact', '4'],
    ['63', '64', '6.000000 — exact', '6'],
    ['1000', '1001', '9.967226', '10'],
  ] },
  { kind: 'figure', caption: 'The decision-tree floor at n = 7, 15, 63 and 1000 (blue bars: 3, 4, 6, 10 comparisons), with the random-BST average-depth line overlaid at n = 1000 — 2 ln n = 1.3863 lg n gives 13.82, visibly ABOVE the floor of 10.', svg: alg51LowerBoundChartSvg() },
  { kind: 'para', text: 'The chart\'s violet line is the seat\'s honesty exhibit. Floors bound the WORST case from below; they promise nothing about the bill a real structure pays. The random-BST frame — the average successful depth of a tree built from random-ish insertion orders — reads 2 ln n = 1.3863 lg n, and at n = 1000 that is 13.815511: an average successful depth of 13.82 levels against the worst-case floor of 10. The average sits ABOVE the floor, by more than a third, and that is not a scandal — it is what floors are for. A near-perfect tree of 1000 keys would hunt at depth 9 or 10, but insertion orders do not know the future, and the random build pays 13.82 on average: the honest census between the floor\'s promise and the shape\'s tax.' },
  { kind: 'formula', name: 'Random-BST average depth', latex: '\\bar{d}_{\\text{rand}} \\;=\\; 2\\ln n \\;=\\; 1.3863\\,\\lg n', note: 'at n = 1000: 13.815511 ≈ 13.82 successful levels on average — above the worst-case floor of 10' },
  { kind: 'callout', tone: 'insight', title: 'What the floor does not say', text: 'Three misreads to refuse. The floor is not a bill every tree pays — it is the minimum the hunt problem forces on SOME outcome, and ragged trees pay more, as the witness\'s depth-4 nulls do. It is not a guarantee that a typical build achieves it — the random average 13.82 at n = 1000 floats a third above the floor 10, honestly. And it is not a claim about the average at all — averaging is a different census with a different tool, the 2 ln n frame this seat quotes and seat 5.2\'s guaranteed structures will price against. Floor, average, worst case: three instruments, three questions, and this seat keeps all three separated.' },
  { kind: 'heading', text: 'The Chain: The Worst Case Is a Straight Line' },
  { kind: 'para', text: 'Insert the same seven keys in ALPHABETICAL order — bash, cron, fork, grep, kill, nice, tar — and every arrival compares larger than everything it meets: each new key becomes the previous one\'s right child, and the tree is a single vertical run of height 6 = n − 1, the engine-pinned worst-case witness. Every hunt now walks the run: the successful hunt for tar descends six levels, and the unsuccessful hunt for zoo pays 7 comparisons — the null sits below the last key, at depth 7 — which is the linear scan\'s own bill for the same probe. The chain has degenerated into the ordered array\'s weakness wearing pointers: the structure remembers the comparisons it made, and that memory buys exactly one comparison over a raw scan and nothing more.' },
  { kind: 'figure', caption: 'The chain against the witness: the same seven keys inserted in sorted order form one vertical run of height 6 = n − 1 with worst hunts at 7 comparisons, while the pinned insertion order gives height 3 and a three-level hunt for tar — the insertion order alone sets the height.', svg: alg51ChainWorstSvg() },
  { kind: 'para', text: 'The two shapes bracket every binary search tree that can exist on these keys. The floor says no structure\'s worst hunt beats lg(n+1); the chain says no structure is worse than n − 1 levels of height, with unsuccessful hunts topping out at n; and between those ends the insertion order alone decides. That bracket is the chapter\'s honest summary of the tree as a MACHINE: its claims are excellent on good shapes and scandalous on bad ones, and nothing in the structure itself forbids the bad ones. What forbids them is machinery — the rotations the Data Structures shelf engineers, and the recoloring rules seat 5.2 proves — and this seat\'s claims are exactly what that machinery protects. Price the unprotected tree first, and the protected one has a baseline to answer for.' },
  { kind: 'heading', text: 'Worked Examples: The Bills, Walked Cold' },
  { kind: 'para', text: 'Three bills walked cold, each from the pinned register alone — no new engine runs, only arithmetic on numbers already verified. Work each with a pencil before reading the steps: every one is small enough to check by hand, and that is the point. A census the reader can re-derive is a census the reader owns; a census taken on faith is a rumor with good typography.' },
  { kind: 'example', title: 'The unsuccessful ledger, summed', steps: [
    'Take the six pinned gap probes: aaa 2, dog 3, heap 3, quark 4, sed 4, zoo 4 comparisons.',
    'Sum the ledger: 2 + 3 + 3 + 4 + 4 + 4 = 20 comparisons across the six walks.',
    'Average the bill: 20/6 ≈ 3.33 comparisons per unsuccessful probe — under the maximum of 4 and far under the chain\'s 7.',
    'Note what the average hides: the witness\'s nulls sit at depths 2 through 4 — aaa\'s gap under bash is shallow, the three probes that die under tar are deep — so the shape, not the probe count, sets the spread.',
  ], answer: '20 comparisons over six probes; average 20/6 ≈ 3.33; maximum 4 = height + 1.' },
  { kind: 'example', title: 'The average successful depth, re-derived against the chain', steps: [
    'List the pinned depths of the witness tree: fork 0; bash 1, kill 1; cron 2, nice 2, grep 2; tar 3.',
    'Sum them: 0 + 1 + 1 + 2 + 2 + 2 + 3 = 11 levels across the seven keys, so the average successful depth is 11/7 = 1.571429.',
    'Derive the chain\'s same census: its depths run 0, 1, 2, 3, 4, 5, 6, summing 0 + 1 + 2 + 3 + 4 + 5 + 6 = 21, an average of 21/7 = 3.',
    'Read the contrast: the chain\'s average successful depth is 3, nearly twice the witness\'s 1.57 — and the chain\'s total depth sum 21 is (n − 1) · n / 2 in general, the arithmetic progression the chain\'s straightness forces.',
  ], answer: 'witness 11/7 = 1.571429 against chain 21/7 = 3 — same keys, twice the average depth.' },
  { kind: 'example', title: 'The ceiling at n = 1000, worked from powers of two', steps: [
    'The floor reads ⌈lg(n+1)⌉; at n = 1000 that is ⌈lg 1001⌉.',
    'Bracket the logarithm between powers of two: 2⁹ = 512 and 2¹⁰ = 1024, and 512 < 1001 ≤ 1024.',
    'So lg 1001 lies between 9 and 10 — engine-exact at 9.967226 — and the ceiling rounds it up to 10.',
    'Read the meaning: no comparison hunt on 1000 keys can announce all 1001 gaps in under 10 comparisons in the worst case, and the random-BST frame\'s 13.82 average successful depth lives honestly above that floor.',
  ], answer: '⌈lg 1001⌉ = 10, because 2⁹ = 512 < 1001 ≤ 1024 = 2¹⁰ and lg 1001 = 9.967226.' },
  { kind: 'formula', name: 'The chain height', latex: 'h_{\\text{chain}} \\;=\\; n - 1', note: 'sorted insertions; the unsuccessful hunts top out at n — the linear scan\'s bill with pointers attached' },
  { kind: 'callout', tone: 'insight', title: 'The bracket is the chapter\'s stage', text: 'Everything this seat has priced fits one line: the worst unsuccessful hunt is at least ⌈lg(n+1)⌉ by the gap census and at most n on the chain, the average random build pays 2 ln n, and the witness tree shows what a lucky order buys. Every structure the rest of this chapter meets — seat 5.2\'s red-black tree, seat 5.3\'s augmented trees, seat 5.4\'s hash tables — is a different bet about where inside that bracket a real workload will live. The bracket is why the claims had to come first: a guarantee is only meaningful against a priced floor and a priced scandal.' },
  { kind: 'para', text: 'The census is now complete at both ends: the hunts priced per level, the ordered six priced by the counters, the floor proved from the gap census, the chain priced as the scandal, and the random average placed honestly above the floor. What remains is drill — the exercise ladder that turns every pinned number into something re-derivable cold, and the five-question checkpoint that tests the claims at their exact seams. Part C carries both, and closes with the forward pointer to seat 5.2, where the chain meets its match.' },
]
