export const blocks51a: Block[] = [
  { kind: 'heading', text: 'From the Hunt to the Contract' },
  { kind: 'para', text: 'Chapter 3 priced the HUNT. Binary search rode divide-and-conquer as the method\'s minimal case — one comparison, one half of the register discarded, the recurrence collapsing to $\\lg n$ comparisons on a sorted array — and that price was the cleanest exhibit of the whole divide census. But finding one key is a single clause of the contract a working dictionary must honor. Real code does not only ask whether a key is present; it asks where a key would sit, what the smallest and largest stored keys are, which key occupies a rank, what stands just below or just above a key that was never stored. Those questions belong to the SYMBOL TABLE — an abstract machine that stores keys with their values and answers the lookup plus the ordered questions. This chapter opens by pricing the whole machine, with the hunt folded back in as one line of a much larger bill.' },
  { kind: 'para', text: 'A boundary statement before anything is built, because this library runs a strict no-duplication contract between its two structures-bearing books. The Data Structures shelf owns the engineering of the structures themselves — the deletion craft, the AVL rotations, the hash table\'s load-factor arithmetic — and it teaches those as things to BUILD. This book proves the algorithmic CLAIMS: what each operation costs on a structure, why that cost follows from the structure\'s shape, and what no method of a given kind can beat. The division of labor is exact — the Data Structures shelf owns the deletion craft; here the claims are proved. So this seat never re-teaches a rotation; it prices what rotations are FOR, by showing what the unrotated tree pays, at its best and at its scandalous worst.' },
  { kind: 'para', text: 'Every bill this seat ships is engine-verified before prose. The run\'s pins engine built the witness structure, walked every hunt, summed every depth and brute-checked every bound before a word of this lesson existed. The witness is a set of seven CS-command keys — bash, cron, fork, grep, kill, nice, tar in alphabetical order — and the insertion order that sculpts the tree is fork, bash, kill, cron, nice, grep, tar. The keys are chosen so their alphabetical dance is easy to hold in the head, and the drama is loaded into the first move: fork is NOT alphabetically first — bash and cron come before it — so the first-inserted key becomes the root and the alphabet must reorganize itself around it. That gap between alphabetical order and arrival order is the entire subject of this seat.' },
  { kind: 'terms', items: [
    { term: 'symbol table', def: 'The key–value dictionary as an abstract machine: put files a pair, get retrieves by key, contains tests membership — and the ordered six exploit the keys\' order, not just their presence.' },
    { term: 'the ordered six', def: 'min and max, floor and ceiling, rank and select — the operations that make a table a symbol table rather than a bag of pairs; each is priced on the witness tree in part B.' },
    { term: 'the witness tree', def: 'This seat\'s engine-built binary search tree: seven command keys inserted in the order fork, bash, kill, cron, nice, grep, tar; every depth, parent and hunt cost quoted here was computed from it before the prose was written.' },
    { term: 'the search walk', def: 'The tree\'s one hunting motion: compare the target with the current key, go left or right accordingly, and stop at the key or at a null. Successful and unsuccessful hunts, rank, select, floor and ceiling all ride this same walk.' },
    { term: 'the no-duplication contract', def: 'The library\'s split between sibling books: the Data Structures shelf engineers the structures (rotations, deletion, hashing arithmetic); the algorithms book proves what those structures cost and what no method can beat.' },
  ] },
  { kind: 'heading', text: 'The Contract, Priced as an ADT' },
  { kind: 'para', text: 'The contract has nine clauses, and the census names all nine before pricing any. Three are the core every dictionary must honor: put files a key with its value, get fetches by key, contains tests membership. Six more exploit ORDER, and they are what separate a symbol table from a bag of pairs: min and max read the extremes; floor(k) returns the largest stored key smaller than or equal to k, ceiling(k) the smallest stored key greater than or equal to k — and both are asked for keys the table may not even contain; rank(k) counts the stored keys smaller than k; select(i) returns the i-th smallest stored key. The three incumbent structures price these clauses very differently, and the census panel draws all three side by side before the tree earns its place among them.' },
  { kind: 'equation', latex: '\\text{the contract} \\;=\\; \\text{get, put, contains} \\;+\\; \\text{min, max, floor, ceiling, rank, select}', note: 'the ADT named: the hunt is one clause of a nine-operation contract, and the ordered six are this chapter\'s subject' },
  { kind: 'figure', caption: 'The symbol-table ADT census: the nine operations as chips — the core three and the ordered six — beside the three incumbents\' bills: the unordered array\'s O(n) hunts, the sorted array\'s O(lg n) hunts against its O(n) puts, and the binary search tree whose claims this seat prices.', svg: alg51ApiCensusSvg() },
  { kind: 'table', caption: 'The three incumbents, one clause at a time. The tree\'s column is this seat\'s program.', head: ['clause', 'unordered array', 'sorted array', 'binary search tree'], rows: [
    ['get / contains', 'O(n) — scan until found or exhausted', 'O(lg n) — the ch.3 hunt rides the order', 'the search walk, priced below'],
    ['put', 'append — cheap, until the scans pay for it', 'O(n) — every later key shifts one cell', 'the insertion walk, priced below'],
    ['min / max', 'O(n) — a full scan each', 'O(1) — the two ends', 'the left and right spines'],
    ['rank / select', 'O(n) per query', 'rank O(lg n); select O(1) — the index is the rank', 'the size-carry walk (part B)'],
    ['floor / ceiling', 'O(n) per query', 'O(lg n) — bracketed from the hunt', 'the gap walk (part B)'],
  ] },
  { kind: 'para', text: 'Read the panel\'s economics coldly and the tree\'s pitch writes itself. The unordered array is honest but slow: every clause is a scan, and the ordered clauses are scans that must first discover the order they are asked about. The sorted array buys the hunt down to O(lg n) — ch.3\'s binary search, already priced — and buys select outright, since the array index IS the rank; but it charges O(n) for every put, because inserting one key into the middle shifts half the tail. The structure that hunts fast is exactly the structure that files slowly, and a real workload mixes the two clauses constantly. The binary search tree promises BOTH: halved-ish hunts and puts that touch only a single path. Whether the promise holds is a question about the tree\'s SHAPE — and shape is this seat\'s entire subject.' },
  { kind: 'callout', tone: 'insight', title: 'The claims this seat proves', text: 'Named before they are proved, so the proofs have targets: a successful hunt for a key at depth d costs one comparison per level of that depth; an unsuccessful hunt costs at most height + 1 — the null\'s stop included; the height of any binary search tree on n keys sits between the decision-tree floor lg(n+1) and the chain\'s n − 1; a tree built from random-ish orders averages a successful depth near 2 ln n = 1.3863 lg n; and the ordered six ride the same walks, paying levels, not scans. Every number behind these claims was brute-forced by the pins engine on the witness tree before this prose existed — the claims are priced, not asserted.' },
  { kind: 'heading', text: 'The Witness Tree: Seven Keys, One Insertion Order' },
  { kind: 'para', text: 'Insert fork first: the tree is empty, so fork becomes the root, and the alphabet is now its problem to organize. bash arrives second, compares smaller than fork, and hangs left of the root at depth 1. kill arrives third, compares larger, and hangs right at depth 1. cron compares smaller than fork and descends left to bash — but compares LARGER than bash, so it becomes bash\'s right child at depth 2, leaving bash\'s left slot empty. nice descends right to kill and becomes kill\'s right child; grep also descends to kill but compares smaller, so it takes kill\'s left slot; tar descends fork, kill, nice and hangs right of nice at depth 3. Seven insertions, seven landings, one tree: bash and kill under fork; cron under bash; grep and nice under kill; tar under nice — the parents the engine pinned.' },
  { kind: 'example', title: 'The build, landing by landing', steps: [
    'Insert fork — the tree is empty, so fork becomes the root at depth 0, and the first key costs zero comparisons.',
    'Insert bash: one comparison against fork — bash is alphabetically before fork — so bash becomes fork\'s left child at depth 1.',
    'Insert kill: one comparison against fork — kill is after fork — so kill becomes fork\'s right child at depth 1.',
    'Insert cron: compare with fork (go left), then with bash — cron is after bash — so cron becomes bash\'s RIGHT child at depth 2, and bash\'s left slot stays empty.',
    'Insert nice: compare with fork (go right), then with kill — nice is after kill — so nice becomes kill\'s right child at depth 2.',
    'Insert grep: compare with fork (go right), then with kill — grep is before kill — so grep becomes kill\'s left child at depth 2.',
    'Insert tar: compare with fork, then kill, then nice — three comparisons, all go-right — so tar becomes nice\'s right child at depth 3, and the build\'s bill reads 0 + 1 + 1 + 2 + 2 + 2 + 3 = 11 comparisons.',
  ], answer: 'the witness tree, height 3 — and the insertion bill (11) equals the sum of the final depths.' },
  { kind: 'figure', caption: 'The witness tree built in the pinned order: seven discs, every edge labeled with the comparison that chose it, a depth rail from 0 to 3 on the left, and the eight null pointers drawn as hollow squares at their true positions — the deepest of them sitting at depth 4.', svg: alg51InsertionTreeSvg() },
  { kind: 'para', text: 'Read the shape against the alphabet and the lesson lands. fork sits at the root though bash and cron are alphabetically before it; bash\'s LEFT child is empty because the only key that ever descended through bash compared larger and went right; tar, the alphabet\'s last key, sits at depth 3 as nice\'s right child, while nice — alphabetically second-to-last — sits at depth 2 under kill. The tree carries seven nodes and therefore EIGHT null pointers, because any binary tree of n nodes carries n + 1 nulls; the figure draws all eight as hollow squares: bash\'s left, cron\'s two, grep\'s two, nice\'s left, and tar\'s two. Those nulls are where every unsuccessful hunt must die, and their depths set the unsuccessful bill that the next section prices.' },
  { kind: 'formula', name: 'Average successful depth, witness tree', latex: '\\bar{d} \\;=\\; \\frac{0+1+1+2+2+2+3}{7} \\;=\\; \\frac{11}{7} \\;=\\; 1.571429', note: 'depths: fork 0; bash 1, kill 1; cron 2, nice 2, grep 2; tar 3 — the average successful hunt walks under 1.6 levels' },
  { kind: 'callout', tone: 'warn', title: 'Shape follows comparisons, not the alphabet', text: 'The classic misread is to draw the tree as if the alphabet placed the nodes. It never does — the INSERTION ORDER does. Insert the same seven keys alphabetically, bash first and tar last, and the witness tree collapses into a right-going chain of height 6; insert them in the pinned order and the height is 3. Nothing about the key SET fixes the shape: two structures with identical contents can differ by a factor of two in height. That is why every claim in this seat is stated about the SHAPE — heights, depths, paths — and only measured on this one witness.' },
  { kind: 'heading', text: 'The Search Walk, Priced' },
  { kind: 'para', text: 'A successful hunt repeats the insertion walk with a target. To hunt tar: compare against fork (tar is after fork, go right), against kill (after, go right), against nice (after, go right) — and the walk arrives at tar, the disc at depth 3. Three comparisons, one per level, down the tree\'s right spine; the path fork, kill, nice, tar is the deepest walk the tree offers. The same key on the sorted array costs 7 comparisons — the linear hunt touches all seven keys in order, and no alphabetical luck can shorten a scan. So the contrast the chapter carries: 7 levels of array against 3 levels of tree for one and the same key, with the decision-tree floor lg(n+1) = lg 8 = 3 certifying that no hunt structure on seven keys can guarantee better in the worst case. The full proof of that floor is part B\'s deliverable; here it is named, and the witness meets its number on height.' },
  { kind: 'figure', caption: 'The hunt ladder: the successful hunt for tar lands at depth 3 after three comparisons down the right spine (fork, kill, nice, tar); the unsuccessful hunt for heap walks fork, kill, grep and dies at the hollow null — three comparisons plus the null stop that no comparison paid.', svg: alg51HuntLadderSvg() },
  { kind: 'para', text: 'The unsuccessful hunts are where the nulls start billing. A probe that matches nothing still walks a root-to-null path, and the engine pinned the costs of six gap probes. aaa dies after 2 comparisons — fork, bash, then bash\'s empty left. dog dies after 3 — fork, bash, cron, then cron\'s empty right. heap dies after 3 — fork, kill, grep, then grep\'s empty right. quark, sed and zoo each die after 4 — the full walk fork, kill, nice, tar, dying in tar\'s nulls. The MAXIMUM is 4 = height + 1: every null hangs one level below some node, so the deepest nulls charge exactly one comparison more than the tree\'s height, and that extra charge is the null\'s stop, not another key compared.' },
  { kind: 'table', caption: 'The unsuccessful census: six gap probes on the witness tree, engine values.', head: ['probe', 'walk', 'dies at', 'comparisons'], rows: [
    ['aaa', 'fork → bash', 'bash\'s empty left', '2'],
    ['dog', 'fork → bash → cron', 'cron\'s empty right', '3'],
    ['heap', 'fork → kill → grep', 'grep\'s empty right', '3'],
    ['quark', 'fork → kill → nice → tar', 'tar\'s empty left', '4'],
    ['sed', 'fork → kill → nice → tar', 'tar\'s empty left', '4'],
    ['zoo', 'fork → kill → nice → tar', 'tar\'s empty right', '4'],
  ] },
  { kind: 'example', title: 'Two unsuccessful walks, priced stepwise', steps: [
    'Hunt heap: compare with fork — heap is after fork, go right (1). Compare with kill — heap is before kill, go left (2). Compare with grep — heap is after grep, go right (3). Grep\'s right child is the null, and the hunt dies having paid three comparisons.',
    'Watch what the path sorted along the way: fork and grep are smaller than heap, kill is larger — and that split is exactly the floor-and-ceiling harvest part B walks, where floor(heap) = grep and ceiling(heap) = kill.',
    'Hunt quark: fork, kill, nice, tar — four comparisons — and the probe dies at tar\'s empty left, because quark sits between nice and tar alphabetically.',
    'Hence the census\'s texture: probes in shallow gaps pay little — aaa pays 2 — while probes near the deep right spine pay the full height + 1, as quark, sed and zoo do at 4.',
  ], answer: 'heap pays 3, quark pays 4 — and the maximum unsuccessful bill is 4 = height + 1.' },
  { kind: 'equation', latex: '\\text{unsuccessful hunt cost} \\;\\le\\; h + 1', note: 'h is the tree\'s height: the walk cannot outlive the tree, and the null adds its single extra stop' },
  { kind: 'callout', tone: 'insight', title: 'The floor is met on height; the null pays the extra', text: 'Two facts sit side by side and both matter. The witness tree\'s height is 3, which equals the decision-tree floor\'s value at seven keys — lg 8 = 3 — so the structure is as shallow as the hunt problem\'s own bound. Yet the deepest unsuccessful walks pay 4, because their nulls hang at depth 4 and the null is an extra stop the bound does not charge for. Read the pair honestly: the floor certifies the SHAPE; the null\'s stop is the tax of MISSING keys. Both numbers — the floor\'s 3 and the walk\'s 4 — are engine values, and part B proves why the 3 can never be beaten.' },
  { kind: 'para', text: 'The hunts are the contract\'s cheap clauses, and the witness tree prices them well: one comparison per level on the way down, one extra stop at a null. The expensive questions are the ordered six — rank, select, floor, ceiling — and they need one more piece of machinery: counters that remember how many keys each subtree owns. Part B carries those counters on the same witness, prices the ordered-operations census, and then turns to the claim that makes the whole structure honest — the lower bound no binary search tree can escape, and the chain it cannot always avoid.' },
]

// ---------------------------------------------------------------------------
// seat 51 part part-alg51-b.ts
// ---------------------------------------------------------------------------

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
  <rect x="318" y="205" width="236" height="54" rx="9" fill="#ffffff" stroke="#dc2626" stroke-width="1.8"/>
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

// ---------------------------------------------------------------------------
// seat 51 part part-alg51-c.ts
// ---------------------------------------------------------------------------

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
