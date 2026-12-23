import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 73 · algorithms ch.5 · seat 5.1 'Symbol Tables and the      */
/*  BST Claims' — part A: the contract named, the witness tree built,  */
/*  and the search walks priced. ORCHESTRATOR-WRITTEN (staged-seats    */
/*  law, RUN 73). DLD slate palette, absolute coordinates, the caret   */
/*  law (Unicode superscripts only), raw '<' escaped as &lt; inside    */
/*  SVG text. Import depth matches the sibling ch.4 parts (3 ups).     */
/* ------------------------------------------------------------------ */

/* Body figure — the symbol-table ADT census: the nine operations as
   chips (core three + ordered six) beside the three incumbents' bills. */
function alg51ApiCensusSvg(): string {
  const chip = (x: number, y: number, label: string, stroke: string) =>
    `<rect x="${x}" y="${y}" width="118" height="30" rx="8" fill="#ffffff" stroke="${stroke}" stroke-width="1.5"/>` +
    `<text x="${x + 59}" y="${y + 20}" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">${label}</text>`
  const lane = (y: number, name: string, sub: string, chipX: number, chipW: number, chipFill: string, chipStroke: string, bill: string, billSub?: string) => {
    let art = `<rect x="312" y="${y}" width="624" height="96" rx="10" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>`
    art += `<text x="328" y="${y + 28}" font-size="13" font-weight="800" fill="#1e293b">${name}</text>`
    art += `<text x="328" y="${y + 48}" font-size="11" fill="#64748b">${sub}</text>`
    if (billSub) art += `<text x="328" y="${y + 66}" font-size="11" fill="#64748b">${billSub}</text>`
    art += `<rect x="${chipX}" y="${y + (billSub ? 30 : 28)}" width="${chipW}" height="40" rx="9" fill="${chipFill}" stroke="${chipStroke}" stroke-width="1.5"/>`
    art += `<text x="${chipX + chipW / 2}" y="${y + (billSub ? 55 : 53)}" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e293b">${bill}</text>`
    return art
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 420" role="img" aria-label="The symbol-table contract as a census. The left panel lists the nine operations as chips: get, put and contains form the core three, and min, max, floor, ceiling, rank and select form the ordered six that read the keys' order. The right panel prices three incumbents: the unordered array whose hunts cost order n, the sorted array whose hunts cost order log n but whose puts cost order n, and the binary search tree whose every bill this lesson prices claim by claim." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="480" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE SYMBOL-TABLE CONTRACT — nine operations, three incumbents</text>
  <text x="480" y="48" text-anchor="middle" font-size="11" fill="#64748b">the census prices the whole contract, not one clause of it</text>
  <rect x="24" y="66" width="268" height="316" rx="12" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>
  <text x="158" y="92" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e293b">THE NINE OPERATIONS</text>
  ${chip(40, 104, 'get', '#2563eb')}
  ${chip(166, 104, 'put', '#2563eb')}
  ${chip(40, 142, 'contains', '#2563eb')}
  <text x="158" y="196" text-anchor="middle" font-size="11.5" font-weight="700" fill="#64748b">the ordered six — this chapter's subject</text>
  ${chip(40, 208, 'min', '#7c3aed')}
  ${chip(166, 208, 'max', '#7c3aed')}
  ${chip(40, 246, 'floor', '#7c3aed')}
  ${chip(166, 246, 'ceiling', '#7c3aed')}
  ${chip(40, 284, 'rank', '#7c3aed')}
  ${chip(166, 284, 'select', '#7c3aed')}
  <text x="158" y="346" text-anchor="middle" font-size="10.5" fill="#64748b">the core three move data;</text>
  <text x="158" y="362" text-anchor="middle" font-size="10.5" fill="#64748b">the six read ORDER</text>
  ${lane(66, 'THE UNORDERED ARRAY', 'keys kept in arrival order — a hunt scans until it finds or exhausts', 746, 180, '#e2e8f0', '#dc2626', 'hunt: O(n)', 'every miss may walk all n cells')}
  ${lane(176, 'THE SORTED ARRAY', 'order buys the halved hunt — ch.3\'s binary search rides it', 746, 180, '#e2e8f0', '#059669', 'hunt: O(lg n)', 'but every put shifts the tail')}
  ${lane(286, 'THE BINARY SEARCH TREE', 'the shape itself carries the order — every claim below is proved here', 746, 180, '#e2e8f0', '#2563eb', 'priced this seat')}
  <text x="480" y="404" text-anchor="middle" font-size="11" fill="#64748b">the same nine operations on all three incumbents — the structure, not the API, sets the bill</text>
</svg>`
}

/* Body figure — the witness tree built in the pinned insertion order:
   discs for the seven keys, comparisons on the edges, a depth rail on
   the left, and the eight nulls as hollow squares at true positions. */
function alg51InsertionTreeSvg(): string {
  const disc = (x: number, y: number, key: string) =>
    `<circle cx="${x}" cy="${y}" r="27" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>` +
    `<text x="${x}" y="${y + 5}" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">${key}</text>`
  const edge = (x1: number, y1: number, x2: number, y2: number, tag: string, tx: number, ty: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#334155" stroke-width="1.4"/>` +
    `<text x="${tx}" y="${ty}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748b">${tag}</text>`
  const nullLine = (x1: number, y1: number, x2: number, y2: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="2 3"/>`
  const nullSq = (x: number, y: number) =>
    `<rect x="${x - 7}" y="${y - 7}" width="14" height="14" fill="#ffffff" stroke="#94a3b8" stroke-width="1.4"/>`
  const badge = (y: number, label: string) =>
    `<circle cx="88" cy="${y}" r="15" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>` +
    `<text x="88" y="${y + 4.5}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${label}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 460" role="img" aria-label="The witness tree built by inserting seven keys in the order fork, bash, kill, cron, nice, grep, tar. Fork is the root at depth 0; bash and kill are its children at depth 1; cron hangs right of bash, and grep and nice hang left and right of kill at depth 2; tar hangs right of nice at depth 3, giving height 3. Every edge carries the comparison that chose it, a depth rail badges levels 0 to 3, and the eight null pointers appear as hollow squares at their true positions, the deepest sitting at depth 4." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="480" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE WITNESS TREE — seven keys, one insertion order</text>
  <text x="480" y="46" text-anchor="middle" font-size="11" fill="#64748b">inserted fork, bash, kill, cron, nice, grep, tar — the shape is the order's history, not the alphabet's</text>
  <line x1="88" y1="84" x2="88" y2="368" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4"/>
  <text x="88" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">depth</text>
  ${badge(92, '0')}${badge(182, '1')}${badge(272, '2')}${badge(362, '3')}
  ${edge(450, 92, 290, 182, 'bash &lt; fork', 352, 124)}
  ${edge(450, 92, 610, 182, 'kill > fork', 556, 124)}
  ${edge(290, 182, 380, 272, 'cron > bash', 348, 230)}
  ${edge(610, 182, 530, 272, 'grep &lt; kill', 546, 230)}
  ${edge(610, 182, 690, 272, 'nice > kill', 674, 230)}
  ${edge(690, 272, 770, 362, 'tar > nice', 754, 320)}
  ${nullLine(290, 182, 205, 272)}${nullSq(205, 272)}
  ${nullLine(380, 272, 330, 352)}${nullSq(330, 352)}
  ${nullLine(380, 272, 430, 352)}${nullSq(430, 352)}
  ${nullLine(530, 272, 480, 352)}${nullSq(480, 352)}
  ${nullLine(530, 272, 580, 352)}${nullSq(580, 352)}
  ${nullLine(690, 272, 640, 352)}${nullSq(640, 352)}
  ${nullLine(770, 362, 720, 428)}${nullSq(720, 428)}
  ${nullLine(770, 362, 830, 428)}${nullSq(830, 428)}
  ${disc(450, 92, 'fork')}${disc(290, 182, 'bash')}${disc(610, 182, 'kill')}
  ${disc(380, 272, 'cron')}${disc(530, 272, 'grep')}${disc(690, 272, 'nice')}${disc(770, 362, 'tar')}
  <rect x="708" y="96" width="228" height="46" rx="9" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="822" y="114" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">average successful depth</text>
  <text x="822" y="132" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e293b">11/7 = 1.571429</text>
  <rect x="700" y="60" width="236" height="28" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.3"/>
  <rect x="710" y="67" width="13" height="13" fill="#ffffff" stroke="#94a3b8" stroke-width="1.3"/>
  <text x="731" y="78" font-size="10.5" fill="#64748b">hollow square = a null pointer (8 of them)</text>
  <text x="480" y="452" text-anchor="middle" font-size="10.5" fill="#64748b">height 3 — the deepest key tar sits at depth 3; the deepest nulls sit at depth 4</text>
</svg>`
}

/* Body figure — the hunt ladder: the successful hunt for tar down the
   right spine, the unsuccessful hunt for heap dying at a hollow null. */
function alg51HuntLadderSvg(): string {
  const disc = (x: number, y: number, key: string, hot: boolean) =>
    `<circle cx="${x}" cy="${y}" r="24" fill="#e2e8f0" stroke="${hot ? '#059669' : '#334155'}" stroke-width="${hot ? 2.6 : 1.5}"/>` +
    `<text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14.5" font-weight="700" fill="#1e293b">${key}</text>`
  const arrow = (x1: number, x2: number, y: number) => {
    const head = x2 + 10
    return `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#64748b" stroke-width="1.4"/>` +
      `<polygon points="${head},${y} ${x2},${y - 4} ${x2},${y + 4}" fill="#64748b"/>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 340" role="img" aria-label="The hunt ladder on the witness tree, two lanes. The successful hunt for tar walks fork, kill, nice and lands on tar at depth 3 after three comparisons down the right spine, the target disc ringed green. The unsuccessful hunt for heap walks fork, kill, grep and dies at a hollow red null square after three comparisons plus the null stop. A note prices the same key on the sorted array: the linear hunt for tar pays seven comparisons where the tree pays three levels." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="480" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE HUNT LADDER — two hunts, two endings, one bill shape</text>
  <text x="480" y="46" text-anchor="middle" font-size="11" fill="#64748b">a successful walk lands on its key; an unsuccessful walk dies at a null — count the comparisons, then the stop</text>
  <text x="36" y="92" font-size="12.5" font-weight="800" fill="#1e293b">successful</text>
  <text x="36" y="110" font-size="10.5" fill="#64748b">hunt for tar</text>
  ${disc(250, 100, 'fork', false)}
  ${arrow(278, 326, 100)}
  ${disc(360, 100, 'kill', false)}
  ${arrow(388, 436, 100)}
  ${disc(470, 100, 'nice', false)}
  ${arrow(498, 566, 100)}
  ${disc(600, 100, 'tar', true)}
  <text x="600" y="140" text-anchor="middle" font-size="10.5" font-weight="700" fill="#059669">found at depth 3</text>
  <rect x="700" y="62" width="226" height="42" rx="9" fill="#e2e8f0" stroke="#059669" stroke-width="1.6"/>
  <text x="813" y="88" text-anchor="middle" font-size="14" font-weight="800" fill="#1e293b">3 comparisons</text>
  <text x="813" y="120" text-anchor="middle" font-size="10.5" fill="#64748b">one per level — the floor's own shape</text>
  <text x="36" y="202" font-size="12.5" font-weight="800" fill="#1e293b">unsuccessful</text>
  <text x="36" y="220" font-size="10.5" fill="#64748b">hunt for heap</text>
  ${disc(250, 210, 'fork', false)}
  ${arrow(278, 326, 210)}
  ${disc(360, 210, 'kill', false)}
  ${arrow(388, 436, 210)}
  ${disc(470, 210, 'grep', false)}
  ${arrow(498, 576, 210)}
  <rect x="590" y="200" width="20" height="20" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>
  <text x="600" y="244" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">the null — nothing left to compare</text>
  <rect x="700" y="172" width="226" height="42" rx="9" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/>
  <text x="813" y="198" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e293b">3 comparisons + the null</text>
  <text x="813" y="230" text-anchor="middle" font-size="10.5" fill="#64748b">the null stop is not a key comparison</text>
  <text x="480" y="306" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">the linear hunt for tar on the sorted array pays 7 comparisons — the witness tree walks 3 levels on the same key</text>
  <text x="480" y="326" text-anchor="middle" font-size="10.5" fill="#64748b">and the decision-tree floor lg(n+1) = lg 8 = 3 says no hunt structure on seven keys can do better in the worst case</text>
</svg>`
}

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
