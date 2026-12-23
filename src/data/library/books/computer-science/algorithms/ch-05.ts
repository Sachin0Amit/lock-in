
import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Algorithms — chapter 5 "Searching: Structures as Machinery"
 * (whole-chapter 4-of-4: CS RUN 73, 2026-12-24). The pins engine ALL GREEN
 * before any prose (pin_check_alg5.py, 77/77): the symbol-table ADT census
 * with the witness tree fork/bash/kill/cron/nice/grep/tar (depths 0,1,1,2,2,
 * 2,3 — height 3, average successful depth 11/7 = 1.571429, unsuccessful
 * hunts aaa 2 / dog 3 / heap 3 / quark 4 / sed 4 / zoo 4, max = height + 1,
 * rank(grep) = 3, rank(kill) = 4, select(4) = grep, select(7) = tar,
 * floor(heap) = grep, ceiling(heap) = kill, the sorted-insert chain height 6
 * = n − 1, the decision-tree floor ceil lg(n+1) at n = 7/15/63/1000 →
 * 3/4/6/10, the random-BST frame 2 ln n = 1.3863 lg n → 13.815511 at
 * n = 1000); the red-black witness 23,41,8,36,55,3,47,61,14 — per-insert
 * recolors/rotations (1,0),(0,0),(0,0),(3,0),(0,0),(0,0),(2,0),(0,0),(0,0)
 * = 6 recolors, 0 rotations, final in-order colors 3R 8B 14R 23B 36B 41R
 * 47R 55B 61R (5 red, 4 black, bh 3, height 4 levels), the rotation
 * mini-witnesses [10,5,1] (1,0),(0,0),(1,1) and [10,1,5] (1,0),(0,0),(1,2)
 * both ending 1R 5B 10R, the guarantee 2 lg(n+1) → 6/8/20 at n = 7/15/1023
 * against perfect floors 3/4/10, 39.863137 at a million against 20; the
 * augmentation census (sizes {20:7, 8:3, 26:3, leaves 1}, select(4) = 20,
 * select(2) = 8, select(6) = 26, rank(23) = 5, rank(12) = 3, rank(31) = 7,
 * the interval set [4,9],[1,6],[16,21],[8,12],[19,24],[11,15] with overlap
 * queries [7,10] → {[4,9],[8,12]}, [13,18] → {[11,15],[16,21]},
 * [5,5] → {[1,6],[4,9]}, [22,26] → {[19,24]}, max high 24, the rotation
 * re-derivation 8 → 7, 20 → 5); the hashing census (the progression register
 * 7,15,23,31,39,47,55 all slot 7 at m = 8 vs the perfect spread at m = 7,
 * the multiplicative slots [2,2,1,1,0,0,7] at four distinct, the universal
 * family p = 17 m = 6 keys [2,5,10,14] — 272 functions, expected pairs
 * 12/17 = 0.705882 ≤ C(4,2)/m = 1, 112 zero-collision, 0 collapses; the
 * exact chaining census n = 6 m = 4 — E[unsuccessful] 2.5, E[successful]
 * 1.625, E[max chain] 2.818359375 over all 4^6 = 4096; balls-and-bins
 * E[max load] 2.408179012 at n = m = 6, the frame lg n/lg lg n → 3.004472
 * at 1000, 4.610671 at 10⁶, 6.105410 at 10⁹ against floors 10/20/30; the
 * birthday expected pairs 0.693151). The four seats: 5.1 the symbol-table
 * contract and the BST claims, 5.2 the red-black guarantees proved,
 * 5.3 augmentation (order statistics and intervals), 5.4 hashing as a
 * randomized analysis. Quiz keys [0,1,2,4,3]/[4,0,2,3,1]/[0,2,3,1,4]/
 * [1,3,4,2,0] — pairwise distinct, probed FREE vs the live 430-key bank.
 * Sources: the banked extracts clrs3e-ch11-14-ref.txt (CLRS 3e ch.11-14)
 * + sedgewick4e-ch31-34-ref.txt (Sedgewick & Wayne 4e §3.1-3.4), the Data
 * Structures sibling book as the structure-owner cross-reference, MIT OCW
 * 6.006 S20 Lecture 4 (hashing, the comparison-model frame).
 * STUDY-NEVER-REPRODUCE absolute: every roster, register, figure, quiz
 * item and exercise below is OUR OWN, engine-pinned in
 * docs/research/algo-ch05-wip/pin_check_alg5.py and assembled by
 * scripts/assemble_cs70.py.
 */

// ---------------------------------------------------------------------------
// seat 51 part part-alg51-a.ts
// ---------------------------------------------------------------------------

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

// ---------------------------------------------------------------------------
// seat 52 part part-alg52-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 73 · algorithms ch.5 · seat 5.2 ‘Red-Black Trees: the       */
/*  Guarantees Proved’ — part A: the chain disease of seat 5.1, the    */
/*  color contract (five clauses), and the witness register with its   */
/*  per-insert census. The honest spine: 5.1 named the disease (the    */
/*  sorted-insert chain, height n − 1); this seat sells the cure and   */
/*  PROVES it — five invariants, one height contract, priced on our    */
/*  own register 23, 41, 8, 36, 55, 3, 47, 61, 14: 6 recolors, 0       */
/*  rotations — pure recolor, said so honestly.                        */
/*  Figure builder: alg52ColorContractSvg (the five-clause panel).     */
/* ------------------------------------------------------------------ */

/* Body figure — the color contract: five chip rows, one clause per
   row, each stamped with its role in the height proof and a tiny
   glyph (color bits, black root over red children, sentinel squares,
   the legal red-over-black family, two walks with equal tallies).   */
function alg52ColorContractSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 440" role="img" aria-label="The five red-black clauses as a panel with badges one through five: every node carries one color bit, red or black; the root is black; every NIL sentinel leaf is black; a red node never has a red child; and every root-to-NIL walk carries the same black count, the black-height. Side glyphs show a red and a black disc, a black root over two red children, three sentinel squares, a legal red-over-black family, and two walks whose black tallies both read three. The footer assigns clauses two, four and five to the height proof, clauses one and three to its endpoints, and stamps the witness values: the singleton reads h 1 with bh 2, the nine-key witness reads h 4 with bh 3." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE COLOR CONTRACT — FIVE CLAUSES, ONE HEIGHT GUARANTEE</text>
  <text x="500" y="46" text-anchor="middle" font-size="12" fill="#64748b">every red-black tree keeps all five clauses at every instant; the height proof of part B spends clauses 2, 4 and 5</text>
  <circle cx="56" cy="92" r="16" fill="#1e293b"/>
  <text x="56" y="97" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">1</text>
  <text x="88" y="90" font-size="13.5" font-weight="700" fill="#1e293b">Every node is red or black</text>
  <text x="88" y="108" font-size="12" fill="#334155">one recorded bit per node — color is the tree's whole memory of its own promise</text>
  <circle cx="805" cy="88" r="13" fill="#dc2626"/>
  <text x="805" y="93" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">R</text>
  <circle cx="845" cy="88" r="13" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="845" y="93" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">B</text>
  <text x="805" y="116" text-anchor="middle" font-size="11" fill="#64748b">red</text>
  <text x="845" y="116" text-anchor="middle" font-size="11" fill="#64748b">black</text>
  <circle cx="56" cy="156" r="16" fill="#1e293b"/>
  <text x="56" y="161" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">2</text>
  <text x="88" y="154" font-size="13.5" font-weight="700" fill="#1e293b">The root is black</text>
  <text x="88" y="172" font-size="12" fill="#334155">the anchor at the top of every walk — clause 2 fires the one recolor on insert 23</text>
  <circle cx="825" cy="150" r="13" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="825" y="155" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">root</text>
  <line x1="813" y1="159" x2="794" y2="178" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="837" y1="159" x2="856" y2="178" stroke="#94a3b8" stroke-width="1.3"/>
  <circle cx="790" cy="184" r="10" fill="#dc2626"/>
  <circle cx="860" cy="184" r="10" fill="#dc2626"/>
  <text x="825" y="206" text-anchor="middle" font-size="11" fill="#64748b">children may be red</text>
  <circle cx="56" cy="220" r="16" fill="#1e293b"/>
  <text x="56" y="225" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">3</text>
  <text x="88" y="218" font-size="13.5" font-weight="700" fill="#1e293b">Every NIL sentinel leaf is black</text>
  <text x="88" y="236" font-size="12" fill="#334155">the anchor at the bottom — every absent child points at one shared black NIL</text>
  <rect x="785" y="212" width="15" height="15" fill="#1e293b" stroke="#64748b" stroke-width="0.8"/>
  <rect x="820" y="212" width="15" height="15" fill="#1e293b" stroke="#64748b" stroke-width="0.8"/>
  <rect x="855" y="212" width="15" height="15" fill="#1e293b" stroke="#64748b" stroke-width="0.8"/>
  <text x="828" y="246" text-anchor="middle" font-size="11" fill="#64748b">the shared sentinel, drawn thrice</text>
  <circle cx="56" cy="284" r="16" fill="#1e293b"/>
  <text x="56" y="289" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">4</text>
  <text x="88" y="282" font-size="13.5" font-weight="700" fill="#1e293b">A red node has two black children</text>
  <text x="88" y="300" font-size="12" fill="#334155">no red-red edge ever — clause 4 is the violation the fixup loop of part B hunts</text>
  <circle cx="825" cy="280" r="12" fill="#dc2626"/>
  <line x1="816" y1="289" x2="794" y2="306" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="834" y1="289" x2="856" y2="306" stroke="#94a3b8" stroke-width="1.3"/>
  <circle cx="788" cy="312" r="10" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <circle cx="862" cy="312" r="10" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="825" y="334" text-anchor="middle" font-size="11" fill="#64748b">the legal family: red over black</text>
  <circle cx="56" cy="366" r="16" fill="#1e293b"/>
  <text x="56" y="371" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">5</text>
  <text x="88" y="364" font-size="13.5" font-weight="700" fill="#1e293b">Every root-to-NIL walk carries the same black count</text>
  <text x="88" y="382" font-size="12" fill="#334155">clause 5 makes the tally one number — the black-height bh, the currency of the proof</text>
  <line x1="785" y1="356" x2="878" y2="356" stroke="#94a3b8" stroke-width="1.3"/>
  <circle cx="785" cy="356" r="8" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <circle cx="816" cy="356" r="8" fill="#dc2626"/>
  <circle cx="847" cy="356" r="8" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <rect x="872" y="350" width="12" height="12" fill="#1e293b" stroke="#64748b" stroke-width="0.8"/>
  <line x1="785" y1="376" x2="878" y2="376" stroke="#94a3b8" stroke-width="1.3"/>
  <circle cx="785" cy="376" r="8" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <circle cx="816" cy="376" r="8" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <circle cx="847" cy="376" r="8" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <rect x="872" y="370" width="12" height="12" fill="#1e293b" stroke="#64748b" stroke-width="0.8"/>
  <rect x="906" y="352" width="76" height="28" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.4"/>
  <text x="944" y="370" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">both bh 3</text>
  <rect x="120" y="396" width="252" height="26" rx="6" fill="#e2e8f0"/>
  <text x="246" y="413" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">clauses 2 + 4 + 5 → the height proof</text>
  <rect x="404" y="396" width="236" height="26" rx="6" fill="#e2e8f0"/>
  <text x="522" y="413" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">clauses 1 + 3 → the endpoints</text>
  <rect x="672" y="396" width="216" height="26" rx="6" fill="#e2e8f0"/>
  <text x="780" y="413" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">the sentinel makes 5 checkable</text>
  <text x="500" y="436" text-anchor="middle" font-size="11" fill="#64748b">witness values: the singleton 23B reads h 1 · bh 2 (root + sentinel); the finished nine-key witness reads h 4 · bh 3</text>
</svg>`
}

export const blocks52a: Block[] = [
  {
    kind: 'heading',
    text: 'The chain disease, and the contract that cures it',
  },
  {
    kind: 'para',
    text: 'Seat 5.1 closed on a warning shot. Its witness tree — seven CS-command keys inserted in the order fork, bash, kill, cron, nice, grep, tar — landed at height 3, met the decision-tree floor of $\\lceil \\lg 8 \\rceil = 3$ on the nose, and kept every unsuccessful hunt to at most 4 comparisons, height + 1. Then the same shelf showed the disease: insert the same seven keys in sorted order and the tree becomes a chain — bash → cron → fork → grep → kill → nice → tar — with height 6 = $n - 1$, where every hunt pays 7 node visits and $put()$ decays into a linear scan wearing tree clothes. The moral of that ending was never that binary search trees are bad. It is that an uncontracted BST is whatever the insertion order makes it, and some insertion orders are catastrophes.',
  },
  {
    kind: 'para',
    text: 'This seat sells and proves the cure. The idea is almost embarrassingly small: record one extra bit in every node — red or black — and force the finished tree to keep five color clauses at every instant. The clauses are chosen so that color discipline converts into height discipline: any tree that keeps them stands at most $2\\,\\lg(n+1)$ levels tall, a bound part B proves from scratch in four steps. At a million keys that ceiling reads thirty-nine edges or fewer; the chain disease paid 999,999 edges at the same size. Nothing is free, and the seat never pretends otherwise: the tree pays for the contract at insertion time, in recolors and rotations, and this seat prices that bill exactly, on a witness register of nine keys, every number engine-verified before a word of prose was written.',
  },
  {
    kind: 'para',
    text: 'One shelf note before the machinery. The Data Structures book carries its own header for this material — red-black trees live there, it says, and "there" means here — because its job is the engineering: insertion and deletion craft, and the AVL cousin with the stricter balance and the heavier update bill. This book\'s job is the claims. AVL holds its height closer to $\\lg n$ than red-black\'s $2\\,\\lg(n+1)$ does, and pays for that tightness with more rotations per update; the division of labor between the two shelves is deliberate — structure there, proof here. This seat proves red-black\'s guarantee, prices its fixup on our own register, and leaves the AVL craft where it lives.',
  },
  {
    kind: 'para',
    text: 'The contract has five clauses, and each one earns its keep. Clause 1: every node the tree stores is colored red or black — the one-bit memory the whole scheme runs on. Clause 2: the root is black, an anchor at the top of every walk. Clause 3: every leaf is black — and leaf here means the NIL sentinel that terminates each absent child pointer, an anchor at the bottom. Clause 4: a red node has two black children — no red-red edge ever, reds kept isolated along every walk. Clause 5: every root-to-NIL walk carries the same number of black nodes — all the tallies agree. The proof in part B will spend clauses 2, 4 and 5; clauses 1 and 3 exist so that the spent ones have clean endpoints to count from.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The color contract, formally',
    text: 'A red-black tree is a BST in which (1) every node carries a color, red or black; (2) the root is black; (3) every NIL sentinel leaf is black; (4) both children of a red node are black — equivalently, no walk contains two reds in a row; and (5) every root-to-NIL walk contains the same count of black nodes. All five hold at every instant, not merely at the end: the fixup loop of part B exists to restore them each time an insertion bends one.',
  },
  {
    kind: 'figure',
    caption: 'Figure 1. The color contract as a panel: five chip rows, one clause per row, each stamped with its role in the height proof and a tiny glyph; the footer splits the clauses into the three the proof spends (2, 4, 5) and the two that anchor its endpoints (1, 3).',
    svg: alg52ColorContractSvg(),
  },
  {
    kind: 'para',
    text: 'Read the panel slowly, because each row is a working tool rather than decoration. The sentinel row deserves the most care: in a real implementation every leaf\'s two absent children point at one shared NIL object, painted black once and for all, so clause 3 is true by construction and clause 5 has a uniform place to stop counting. Drawing discipline follows: whenever a figure in this seat shows a red node hanging at the bottom of a walk, the black square that ends the walk is the sentinel — present in the count even when the picture omits it. That convention matters the moment clause 5 is audited, because the tally runs from the black root down to the black sentinel, endpoints included, and the equality of all such tallies is exactly what makes the tree\'s blackness a single number rather than a per-path argument.',
  },
  {
    kind: 'para',
    text: 'That single number has a name: the black-height, $bh$ — the count of black nodes on a root-to-NIL walk, the root\'s black and the sentinel\'s black included. Clause 5 is what makes the definition honest: since every walk carries the same tally, $bh$ is well-defined, one number for the whole tree. The register will let you watch it move. The one-key tree 23B reads $h = 1$ — a single level — but $bh = 2$, because the walk to the sentinel already collects the root\'s black and the sentinel\'s own; the finished nine-key witness reads $h = 4$ levels (3 edges) with $bh = 3$. Keep both numbers in view in every table below: $h$ is the height the hunt pays for, $bh$ is the currency the proof spends, and the guarantee is the exchange rate between them — $h$ never more than twice $bh$.',
  },
  {
    kind: 'equation',
    latex: 'h \\le 2\\,bh \\le 2\\,\\lg(n+1)',
    note: 'the seat\'s theorem in one line: height at most twice the black-height, and black-height at most lg(n+1). Part B earns each inequality as a derivation step with the witness numbers stamped beside it; this block only states the destination.',
  },
  {
    kind: 'para',
    text: 'Now the witness. Nine distinct keys, inserted into an empty tree in this order: 23, 41, 8, 36, 55, 3, 47, 61, 14. For each insert the register prices two commodities — recolors and rotations — and audits two readouts, the height $h$ and the black-height $bh$, after the fixup settles. The census below is the seat\'s spine: part B walks every line of it, and the exercise ladder makes you re-walk it from memory. Two headlines before the walk. The register\'s total bill is 6 recolors and 0 rotations — a pure-recolor run, and the seat says so honestly rather than engineering a rotation into the story for drama. And the rotations the fixup law genuinely contains are priced on two dedicated mini-witnesses, $[10, 5, 1]$ and $[10, 1, 5]$, which part B walks in full.',
  },
  {
    kind: 'table',
    head: ['insert', 'ops (recolors, rotations)', 'h', 'bh', 'what the fixup did'],
    rows: [
      ['23', '(1, 0)', '1', '2', 'root turns black — the coda every first insert pays'],
      ['41', '(0, 0)', '2', '2', 'red child of a black root — legal on arrival'],
      ['8', '(0, 0)', '2', '2', 'red child of a black root — legal on arrival'],
      ['36', '(3, 0)', '3', '3', 'uncle 8 red → cascade ×2 (41→B, 8→B, 23→R), then the root re-black'],
      ['55', '(0, 0)', '3', '3', 'quiet landing under 41B'],
      ['3', '(0, 0)', '3', '3', 'quiet landing under 8B'],
      ['47', '(2, 0)', '4', '3', 'uncle 36 red → one cascade: 55→B, 36→B, 41→R; stops at black 23B'],
      ['61', '(0, 0)', '4', '3', 'quiet landing under 55B'],
      ['14', '(0, 0)', '4', '3', 'quiet landing under 36B'],
      ['TOTAL', '(6, 0)', '—', '—', 'pure recolor: six flips, zero rotations on the main witness'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the table like an invoice, line by line. Six of the nine inserts are quiet: 41 and 8 arrive as red children of a black root and violate nothing; 55, 3, 61 and 14 land under black parents and likewise need no repair at all. The insert of 23 pays the coda every first insert pays — the new root arrives red, clause 2 demands a black root, and one recolor settles it. The two expensive lines are the cascades. Insert 36 lands under a red parent 41R whose sibling — 36\'s uncle — is the red 8R, so clause 4 fires: parent and uncle flip to black, the grandparent 23 flips to red, and the root re-black coda adds the third flip. Insert 47 lands under a red parent 55R whose uncle 36R is also red, so the same cascade fires once — two flips — and stops one level higher, at the black root 23B. Six recolors in total, zero rotations: on this register the cure is pure color arithmetic.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Pure recolor, stated honestly',
    text: 'The main witness never rotates — six inserts pay zero structural work — and the seat reports that plainly instead of dramatizing a rotation that did not happen. Rotations are real and non-negotiable: clause 4 cannot survive a red parent with a black uncle on color flips alone. So the seat prices them where they actually occur, on the two mini-witnesses of part B. Honest censuses report what the register did: 6 recolors, 0 rotations, and two dedicated witnesses for the structural case.',
  },
  {
    kind: 'para',
    text: 'What did the six flips buy? After the ninth insert the audit reads: height 4 levels (3 edges), black-height 3, five red nodes, four black nodes, and the in-order color strip 3R, 8B, 14R, 23B, 36B, 41R, 47R, 55B, 61R. Against the theorem the tree sits comfortably inside its contract: at nine keys the ceiling $2\\,\\lg(n+1) = 2\\,\\lg 10$ reads $6.643856$, and the witness stands 4. Watch the $bh$ column as the run progresses: 2, 2, 2, 3, 3, 3, 3, 3, 3 — it never decreases, and its single rise, at insert 36, is the cascade lifting the entire black skeleton by one level at once. The $h$ column climbs 1, 2, 2, 3, 3, 3, 4, 4, 4: height grows when a key lands deep, but inside the contract it may only grow as fast as the black currency can afford. That exchange rate is the whole proof, and part B prices it line by line.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The census line for 36, read by hand before part B prices it',
    steps: [
      'Take the BST walk first, colors aside: 36 is larger than 23 (go right) and smaller than 41 (go left), so the new node hangs as 41R\'s left child — the walk costs two comparisons and holds no color opinion at all.',
      'So, audit the family: parent 41R is red, which violates clause 4 the moment the red child appears; the uncle — the grandparent 23B\'s other child — is 8R, also red; the grandparent itself is 23B.',
      'Now, apply the uncle-red law: flip parent 41 and uncle 8 to black (two recolors) and flip grandparent 23 to red — the red-red edge is gone because the child 36 now sits under a black parent.',
      'Check the coda: the grandparent that just turned red is the ROOT, and clause 2 demands a black root, so one more recolor re-blacks it — three recolors in all, zero rotations.',
      'Hence the census line: 36 → (3, 0), with h rising to 3 and bh rising to 3 — every root-to-NIL walk now collects exactly one more black than before, which is precisely what the cascade is for.',
    ],
    answer: '36 → (3, 0): uncle-red cascade ×2 plus the root re-black; the tree lands at h 3, bh 3 with zero rotations.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'red-black property', def: 'the five-clause contract — colored nodes, black root, black NIL sentinels, no red-red edge, equal black counts on every root-to-NIL walk — that a red-black tree keeps at every instant; the contract converts color discipline into the height bound h ≤ 2 lg(n+1).' },
      { term: 'black-height', def: 'the count of black nodes on a root-to-NIL walk, the root\'s black and the sentinel\'s black included; clause 5 makes every walk agree, so bh is one number for the whole tree — the witness reads bh 3 at h 4 levels, and the singleton 23B reads bh 2 at h 1.' },
      { term: 'NIL sentinel', def: 'the shared black leaf object that terminates every absent child pointer; it anchors clause 3 at the bottom of every walk and gives clause 5 a uniform place to stop counting.' },
      { term: 'uncle', def: 'the sibling of a new node\'s parent — the grandparent\'s other child; the fixup law of part B branches on the uncle\'s color first: red uncle → recolor cascade, black uncle → rotations.' },
      { term: 'recolor cascade', def: 'the uncle-red fixup: parent and uncle flip to black, grandparent flips to red, and the violation may climb two levels and repeat; on the witness it fires at insert 36 (with the root re-black coda: 3 recolors) and at insert 47 (2 recolors).' },
      { term: 'rotation', def: 'the O(1) structural repair that re-parents two nodes and one subtree while preserving BST order exactly; red-black insertion needs at most two per insert, and the witness register\'s pure-recolor run uses none.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The colors are not decoration',
    text: 'Drop a clause and the chain disease walks back in. Paint every node red and clause 2 fails at the root while clause 4 fails at every internal edge — the tree is the plain BST again, chain heights and all. Delete clause 5 alone and something subtler breaks: the black tally stops being one number, so the counting argument of part B has no currency to spend and the height bound becomes unprovable — which in practice means unenforced. The exam bench loves this question in both directions: name the clause a given tree violates, and name what dies when a clause is removed. Answer from the five clauses, never from vibes.',
  },
  {
    kind: 'para',
    text: 'Part B now walks the machinery in the order the census demands: the fixup loop and its branching on the uncle\'s color; the insert-36 and insert-47 cascades on the growing witness; the two rotation mini-witnesses — $[10, 5, 1]$ straight-line and $[10, 1, 5]$ zigzag — which carry the structural half of the law; and then the guarantee itself, in four derivation steps with the witness numbers stamped beside each one. Keep the census table open as you read. Every number part B derives is already printed there, and the honest pleasure of this seat is watching the prose arrive at digits the engine printed first.',
  },
]

// ---------------------------------------------------------------------------
// seat 52 part part-alg52-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 73 · algorithms ch.5 · seat 5.2 — part B: insertion fixup   */
/*  priced on the register, the two rotation mini-witnesses, and the   */
/*  guarantee proof (black-height ≥ h/2 → n ≥ 2^bh − 1 → bh ≤          */
/*  lg(n+1) → h ≤ 2 lg(n+1)) with the witness check 9 ≥ 2³ − 1 = 7.    */
/*  Figure builders: alg52RecolorCascadeSvg, alg52WitnessGrowthSvg,    */
/*  alg52SingleRotationSvg, alg52DoubleRotationSvg,                    */
/*  alg52GuaranteeChartSvg.                                            */
/* ------------------------------------------------------------------ */

/* Body figure — the insert-36 cascade alone: the three-node family
   (parent 41R, child 36R, uncle 8R, grandparent 23B) before and after
   the flip, the recolor arrow labeled, the root coda stamped.       */
function alg52RecolorCascadeSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 420" role="img" aria-label="The insert-36 recolor cascade in two frames. Before: the grandparent 23B is black, its children 8R and 41R are red, and the new node 36R hangs under 41R, so a red-red edge exists between 41R and 36R with the uncle 8R also red. After: parent 41 and uncle 8 have flipped to black and grandparent 23 has flipped to red and then been re-blacked as the root coda, while 36 stays red legally under the now-black 41. The arrow between the frames is labeled flip parent and uncle to black, flip grandparent to red, then the root re-black coda, and the bill reads 3 recolors, 0 rotations, with h 3 and bh 3: every root-to-NIL walk gains exactly one black." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE INSERT-36 CASCADE — UNCLE RED, SO ONLY COLORS MOVE</text>
  <text x="500" y="46" text-anchor="middle" font-size="12" fill="#64748b">the family: parent 41R · child 36R · uncle 8R · grandparent 23B — clause 4 fires, clause 5 never needs surgery</text>
  <text x="210" y="80" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">BEFORE — 36 arrives red under 41R</text>
  <line x1="210" y1="130" x2="120" y2="205" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="210" y1="130" x2="300" y2="205" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="300" y1="205" x2="255" y2="275" stroke="#94a3b8" stroke-width="1.4"/>
  <ellipse cx="278" cy="240" rx="62" ry="56" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="5 4"/>
  <circle cx="210" cy="130" r="17" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="210" y="135" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">23B</text>
  <circle cx="120" cy="205" r="15" fill="#dc2626"/>
  <text x="120" y="210" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">8R</text>
  <circle cx="300" cy="205" r="15" fill="#dc2626"/>
  <text x="300" y="210" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">41R</text>
  <circle cx="255" cy="275" r="15" fill="#dc2626"/>
  <text x="255" y="280" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">36R</text>
  <text x="210" y="322" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">clause 4 violated: red parent 41R over red child 36R</text>
  <text x="210" y="340" text-anchor="middle" font-size="11.5" fill="#334155">uncle 8R is red too — the uncle-red law applies</text>
  <line x1="392" y1="210" x2="556" y2="210" stroke="#2563eb" stroke-width="2.5"/>
  <polygon points="566,210 550,204 550,216" fill="#2563eb"/>
  <text x="475" y="178" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">flip parent + uncle to black</text>
  <text x="475" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">flip grandparent to red</text>
  <text x="475" y="232" text-anchor="middle" font-size="11.5" fill="#334155">then the coda: the root re-blacks itself</text>
  <text x="475" y="250" text-anchor="middle" font-size="11.5" fill="#334155">(clause 2 — one more recolor)</text>
  <text x="770" y="80" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">AFTER — clause 4 restored, clause 5 intact</text>
  <line x1="770" y1="130" x2="680" y2="205" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="770" y1="130" x2="860" y2="205" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="860" y1="205" x2="815" y2="275" stroke="#94a3b8" stroke-width="1.4"/>
  <circle cx="770" cy="130" r="17" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="770" y="135" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">23B</text>
  <circle cx="680" cy="205" r="15" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="680" y="210" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">8B</text>
  <circle cx="860" cy="205" r="15" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="860" y="210" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">41B</text>
  <circle cx="815" cy="275" r="15" fill="#dc2626"/>
  <text x="815" y="280" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">36R</text>
  <rect x="628" y="312" width="80" height="26" rx="6" fill="#e2e8f0"/>
  <text x="668" y="329" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">8: R→B</text>
  <rect x="718" y="312" width="84" height="26" rx="6" fill="#e2e8f0"/>
  <text x="760" y="329" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">41: R→B</text>
  <rect x="812" y="312" width="148" height="26" rx="6" fill="#e2e8f0"/>
  <text x="886" y="329" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">23: R→B (root coda)</text>
  <rect x="690" y="354" width="170" height="30" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.6"/>
  <text x="775" y="374" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">(3, 0) · h 3 · bh 3</text>
  <text x="500" y="408" text-anchor="middle" font-size="11.5" fill="#64748b">every root-to-NIL walk gains exactly one black — bh rises 2 → 3; BST order and clause 5 never needed a rotation</text>
</svg>`
}

/* Body figure — the witness tree's growth in three frames: after
   23+41+8, after the 36 cascade with its color flips stamped, and
   the final nine-key tree with every node's color.                 */
function alg52WitnessGrowthSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1060 430" role="img" aria-label="The witness tree's growth in three frames. Frame one, after inserts 23, 41 and 8: a black root 23B over two red children 8R and 41R, with black NIL sentinel squares drawn under every missing child, reading h 2 and bh 2. Frame two, after insert 36: the cascade has flipped 8 and 41 to black and the root coda has re-blacked 23 after its brief red turn, so the tree reads 23B with 8B and 41B, and the new red 36R hangs under 41B; the bill is 3 recolors, 0 rotations, h 3, bh 3. Frame three, the final tree after all nine keys: root 23B; left subtree 8B with red children 3R and 14R; right subtree 41R with black children 36B and 55B; and 55B with red children 47R and 61R — five red nodes, four black, h 4 levels, bh 3, with the in-order strip 3R 8B 14R 23B 36B 41R 47R 55B 61R printed beneath in each key's own color." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="530" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE WITNESS GROWS — THREE FRAMES FROM THE REGISTER</text>
  <text x="530" y="46" text-anchor="middle" font-size="12" fill="#64748b">after 23 + 41 + 8 · after the 36 cascade · the final tree, all nine keys colored</text>
  <text x="175" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">after 23, 41, 8</text>
  <line x1="175" y1="150" x2="105" y2="220" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="175" y1="150" x2="245" y2="220" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="105" y1="220" x2="82" y2="258" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="105" y1="220" x2="124" y2="258" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="245" y1="220" x2="222" y2="258" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="245" y1="220" x2="264" y2="258" stroke="#94a3b8" stroke-width="1.1"/>
  <circle cx="175" cy="150" r="16" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="175" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">23B</text>
  <circle cx="105" cy="220" r="14" fill="#dc2626"/>
  <text x="105" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">8R</text>
  <circle cx="245" cy="220" r="14" fill="#dc2626"/>
  <text x="245" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">41R</text>
  <rect x="75" y="258" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="117" y="258" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="215" y="258" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="257" y="258" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <text x="175" y="296" text-anchor="middle" font-size="11" fill="#64748b">the black squares are the NIL sentinels</text>
  <rect x="112" y="310" width="126" height="26" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="175" y="327" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">h 2 · bh 2 · (0, 0)</text>
  <text x="515" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">after 36 — cascade ×2 + root coda</text>
  <line x1="515" y1="150" x2="425" y2="220" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="515" y1="150" x2="605" y2="220" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="605" y1="220" x2="560" y2="290" stroke="#94a3b8" stroke-width="1.4"/>
  <circle cx="515" cy="150" r="16" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="515" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">23B</text>
  <circle cx="425" cy="220" r="14" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="425" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">8B</text>
  <circle cx="605" cy="220" r="14" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="605" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">41B</text>
  <circle cx="560" cy="290" r="14" fill="#dc2626"/>
  <text x="560" y="295" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">36R</text>
  <rect x="330" y="238" width="72" height="24" rx="6" fill="#e2e8f0"/>
  <text x="366" y="254" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">8: R→B</text>
  <rect x="648" y="238" width="76" height="24" rx="6" fill="#e2e8f0"/>
  <text x="686" y="254" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">41: R→B</text>
  <rect x="586" y="116" width="128" height="24" rx="6" fill="#e2e8f0"/>
  <text x="650" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">23: B→R→B (coda)</text>
  <rect x="438" y="330" width="154" height="26" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.3"/>
  <text x="515" y="347" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">(3, 0) · h 3 · bh 3</text>
  <text x="875" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">the final tree — all nine keys</text>
  <line x1="860" y1="150" x2="765" y2="220" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="860" y1="150" x2="955" y2="220" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="765" y1="220" x2="715" y2="290" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="765" y1="220" x2="810" y2="290" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="955" y1="220" x2="905" y2="290" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="955" y1="220" x2="1000" y2="290" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="1000" y1="290" x2="950" y2="355" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="1000" y1="290" x2="1040" y2="355" stroke="#94a3b8" stroke-width="1.4"/>
  <circle cx="860" cy="150" r="16" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="860" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">23B</text>
  <circle cx="765" cy="220" r="14" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="765" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">8B</text>
  <circle cx="955" cy="220" r="14" fill="#dc2626"/>
  <text x="955" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">41R</text>
  <circle cx="715" cy="290" r="13" fill="#dc2626"/>
  <text x="715" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">3R</text>
  <circle cx="810" cy="290" r="13" fill="#dc2626"/>
  <text x="810" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">14R</text>
  <circle cx="905" cy="290" r="13" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="905" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">36B</text>
  <circle cx="1000" cy="290" r="13" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="1000" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">55B</text>
  <circle cx="950" cy="355" r="13" fill="#dc2626"/>
  <text x="950" y="359" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">47R</text>
  <circle cx="1040" cy="355" r="13" fill="#dc2626"/>
  <text x="1040" y="359" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">61R</text>
  <rect x="720" y="386" width="290" height="26" rx="6" fill="#e2e8f0"/>
  <text x="865" y="403" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">(6, 0) total · h 4 levels · bh 3 · 5 red / 4 black</text>
  <text x="875" y="424" text-anchor="middle" font-size="11.5" font-weight="700"><tspan fill="#dc2626">3R</tspan><tspan fill="#64748b"> · </tspan><tspan fill="#1e293b">8B</tspan><tspan fill="#64748b"> · </tspan><tspan fill="#dc2626">14R</tspan><tspan fill="#64748b"> · </tspan><tspan fill="#1e293b">23B</tspan><tspan fill="#64748b"> · </tspan><tspan fill="#1e293b">36B</tspan><tspan fill="#64748b"> · </tspan><tspan fill="#dc2626">41R</tspan><tspan fill="#64748b"> · </tspan><tspan fill="#dc2626">47R</tspan><tspan fill="#64748b"> · </tspan><tspan fill="#1e293b">55B</tspan><tspan fill="#64748b"> · </tspan><tspan fill="#dc2626">61R</tspan></text>
</svg>`
}

/* Body figure — the [10, 5, 1] straight-line case: before (red-red
   over a black NIL uncle), the recolor pair, the single right-
   rotation arc at 10, and the after tree 5B(1R, 10R).              */
function alg52SingleRotationSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 410" role="img" aria-label="The single-rotation mini-witness on inserts 10, 5 and 1. Before: root 10B with red left child 5R and 5R's red left child 1R, so a red-red edge runs from 5R to 1R while the uncle of 1 is the black NIL sentinel; the frame marks the straight-line shape, left child over left child. The middle lane stamps the same two recolors the cascade family uses, 5 to black and 10 to red, and draws one right-rotation arc at 10, labeled as the only structural move. After: 5B is the root with red children 1R and 10R, black sentinels under each, reading bh 2 and 2 levels, with the third insert's bill of 1 recolor and 1 rotation. The footer records that BST order survives the rotation because 1, then 5, then 10 is the in-order both before and after." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">MINI-WITNESS [10, 5, 1] — STRAIGHT LINE: ONE RIGHT ROTATION AT 10</text>
  <text x="500" y="46" text-anchor="middle" font-size="12" fill="#64748b">per-insert ops (1, 0), (0, 0), (1, 1) — the third insert meets red parent 5R and a black NIL uncle</text>
  <text x="190" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">BEFORE — straight line: left over left</text>
  <line x1="190" y1="140" x2="120" y2="215" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="190" y1="140" x2="262" y2="180" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="120" y1="215" x2="88" y2="280" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="120" y1="215" x2="152" y2="255" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="88" y1="280" x2="66" y2="322" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="88" y1="280" x2="110" y2="322" stroke="#94a3b8" stroke-width="1.1"/>
  <ellipse cx="102" cy="248" rx="58" ry="58" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="5 4"/>
  <circle cx="190" cy="140" r="16" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="190" y="145" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">10B</text>
  <circle cx="120" cy="215" r="14" fill="#dc2626"/>
  <text x="120" y="220" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">5R</text>
  <circle cx="88" cy="280" r="13" fill="#dc2626"/>
  <text x="88" y="284" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">1R</text>
  <rect x="255" y="176" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="146" y="253" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="60" y="322" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="104" y="322" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <text x="190" y="352" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">clause 4 violated: red parent 5R over red child 1R</text>
  <text x="190" y="370" text-anchor="middle" font-size="11.5" fill="#334155">the uncle is the NIL sentinel — black, so colors alone cannot repair this</text>
  <path d="M 132 172 Q 185 62 258 104" fill="none" stroke="#7c3aed" stroke-width="2" stroke-dasharray="6 4"/>
  <polygon points="266,109 250,108 255,96" fill="#7c3aed"/>
  <text x="490" y="122" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed">ONE right rotation at 10</text>
  <text x="490" y="140" text-anchor="middle" font-size="11.5" fill="#64748b">the arc: 5 rises over 10 and takes the root</text>
  <rect x="392" y="164" width="196" height="26" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="490" y="181" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">recolor 5: R→B</text>
  <rect x="392" y="196" width="196" height="26" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="490" y="213" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">recolor 10: B→R</text>
  <text x="490" y="248" text-anchor="middle" font-size="11.5" fill="#334155">colors first, then the lift —</text>
  <text x="490" y="266" text-anchor="middle" font-size="11.5" fill="#334155">structure moves exactly once, the tallies never notice</text>
  <text x="800" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">AFTER — root 5B, children 1R and 10R</text>
  <line x1="800" y1="150" x2="720" y2="220" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="800" y1="150" x2="880" y2="220" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="720" y1="220" x2="698" y2="258" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="720" y1="220" x2="740" y2="258" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="880" y1="220" x2="858" y2="258" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="880" y1="220" x2="902" y2="258" stroke="#94a3b8" stroke-width="1.1"/>
  <circle cx="800" cy="150" r="16" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="800" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">5B</text>
  <circle cx="720" cy="220" r="14" fill="#dc2626"/>
  <text x="720" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">1R</text>
  <circle cx="880" cy="220" r="14" fill="#dc2626"/>
  <text x="880" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">10R</text>
  <rect x="692" y="258" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="734" y="258" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="852" y="258" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="896" y="258" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="698" y="300" width="204" height="26" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.4"/>
  <text x="800" y="317" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">in-order: 1R · 5B · 10R</text>
  <rect x="698" y="334" width="204" height="26" rx="6" fill="#e2e8f0"/>
  <text x="800" y="351" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">bh 2 · 2 levels · bill (1, 1)</text>
  <text x="500" y="392" text-anchor="middle" font-size="11.5" fill="#64748b">BST order survives the rotation: 1 &lt; 5 &lt; 10 — the in-order walk reads the same before and after</text>
</svg>`
}

/* Body figure — the [10, 1, 5] zigzag case in three frames: the
   zigzag violation, the left pre-rotation at 1, the same two
   recolors, and the right rotation at 10 into the final tree.      */
function alg52DoubleRotationSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1060 430" role="img" aria-label="The double-rotation mini-witness on inserts 10, 1 and 5, drawn in three frames. Frame A: root 10B with red left child 1R and 1R's red right child 5R — a zigzag, with the uncle of 5 the black NIL sentinel, so clause 4 is violated and colors alone cannot repair it. The first arrow performs one left rotation at 1, lifting 5 into 1's place. Frame B: the straight-line shape, root 10B with red left child 5R and 5R's red left child 1R, where the same two recolors as the straight-line witness fire, 5 to black and 10 to red. The second arrow performs one right rotation at 10. Frame C: the final tree 5B with red children 1R and 10R, bh 2 and 2 levels, identical in-order to the single-rotation witness — the third insert's bill is 1 recolor and 2 rotations, and the footer prices the cap: no insertion ever needs more than two rotations." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="530" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">MINI-WITNESS [10, 1, 5] — ZIGZAG: LEFT AT 1, THEN RIGHT AT 10</text>
  <text x="530" y="46" text-anchor="middle" font-size="12" fill="#64748b">per-insert ops (1, 0), (0, 0), (1, 2) — the two-rotation family, plus the same two recolors</text>
  <text x="160" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">A — zigzag: 5 hangs right of 1R</text>
  <line x1="160" y1="150" x2="105" y2="225" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="160" y1="150" x2="232" y2="190" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="105" y1="225" x2="152" y2="290" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="105" y1="225" x2="78" y2="262" stroke="#94a3b8" stroke-width="1.1"/>
  <ellipse cx="128" cy="258" rx="50" ry="56" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="5 4"/>
  <circle cx="160" cy="150" r="16" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="160" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">10B</text>
  <circle cx="105" cy="225" r="14" fill="#dc2626"/>
  <text x="105" y="230" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">1R</text>
  <circle cx="152" cy="290" r="13" fill="#dc2626"/>
  <text x="152" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">5R</text>
  <rect x="226" y="186" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="72" y="260" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <text x="160" y="334" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">red parent 1R, black NIL uncle,</text>
  <text x="160" y="352" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">child on the wrong side — the zigzag</text>
  <line x1="298" y1="210" x2="398" y2="210" stroke="#2563eb" stroke-width="2.5"/>
  <polygon points="408,210 392,204 392,216" fill="#2563eb"/>
  <text x="353" y="182" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">FIRST: one LEFT</text>
  <text x="353" y="200" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">rotation at 1</text>
  <text x="535" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">B — straight now: left over left</text>
  <line x1="535" y1="150" x2="465" y2="225" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="535" y1="150" x2="607" y2="190" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="465" y1="225" x2="425" y2="290" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="465" y1="225" x2="512" y2="262" stroke="#94a3b8" stroke-width="1.1"/>
  <circle cx="535" cy="150" r="16" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="535" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">10B</text>
  <circle cx="465" cy="225" r="14" fill="#dc2626"/>
  <text x="465" y="230" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">5R</text>
  <circle cx="425" cy="290" r="13" fill="#dc2626"/>
  <text x="425" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">1R</text>
  <rect x="601" y="186" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="506" y="260" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="562" y="240" width="124" height="24" rx="6" fill="#e2e8f0"/>
  <text x="624" y="256" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">recolor 5: R→B</text>
  <rect x="562" y="270" width="124" height="24" rx="6" fill="#e2e8f0"/>
  <text x="624" y="286" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">recolor 10: B→R</text>
  <text x="535" y="334" text-anchor="middle" font-size="11.5" fill="#334155">the same two recolors as the</text>
  <text x="535" y="352" text-anchor="middle" font-size="11.5" fill="#334155">straight-line case fire here</text>
  <line x1="668" y1="210" x2="768" y2="210" stroke="#2563eb" stroke-width="2.5"/>
  <polygon points="778,210 762,204 762,216" fill="#2563eb"/>
  <text x="723" y="182" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">THEN: one RIGHT</text>
  <text x="723" y="200" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">rotation at 10</text>
  <text x="910" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">C — the final tree</text>
  <line x1="910" y1="150" x2="830" y2="225" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="910" y1="150" x2="990" y2="225" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="830" y1="225" x2="808" y2="262" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="830" y1="225" x2="850" y2="262" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="990" y1="225" x2="968" y2="262" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="990" y1="225" x2="1010" y2="262" stroke="#94a3b8" stroke-width="1.1"/>
  <circle cx="910" cy="150" r="16" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="910" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">5B</text>
  <circle cx="830" cy="225" r="14" fill="#dc2626"/>
  <text x="830" y="230" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">1R</text>
  <circle cx="990" cy="225" r="14" fill="#dc2626"/>
  <text x="990" y="230" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">10R</text>
  <rect x="802" y="262" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="844" y="262" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="962" y="262" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="1004" y="262" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="800" y="296" width="220" height="26" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.4"/>
  <text x="910" y="313" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">in-order: 1R · 5B · 10R</text>
  <rect x="800" y="330" width="220" height="26" rx="6" fill="#e2e8f0"/>
  <text x="910" y="347" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">bh 2 · 2 levels · bill (1, 2)</text>
  <text x="910" y="382" text-anchor="middle" font-size="11.5" fill="#334155">same final tree as [10, 5, 1] — the rotations converge</text>
  <text x="530" y="412" text-anchor="middle" font-size="11.5" fill="#64748b">the cap, priced: no insertion ever needs more than two rotations — one to straighten a zigzag, one to finish</text>
</svg>`
}

/* Body figure — the guarantee chart: the ceiling 2 lg(n+1) against
   the perfect floor ceil lg(n+1) at n = 7, 15, 1023, 1 000 000,
   paired bars on one honest axis.                                  */
function alg52GuaranteeChartSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 470" role="img" aria-label="The guarantee chart: paired bars comparing the red-black ceiling 2 lg of n plus 1 against the perfect-BST floor, the ceiling of lg of n plus 1, at n equals 7, 15, 1023 and 1,000,000. The blue ceiling bars read 6, 8, 20 and 39.86; the green floor bars read 3, 4, 10 and 20. At every power of two the ratio is exactly two, so the guarantee never exceeds double the perfect shape. The annotation stamps the exact million-key arithmetic: lg 1000001 = 19.931568, doubled = 39.863137, hence at most 39 edges per hunt, where the chain disease paid 999,999." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE CEILING VS THE PERFECT FLOOR — 2 lg(n+1) NEVER DOUBLES PAST IT</text>
  <text x="500" y="46" text-anchor="middle" font-size="12" fill="#64748b">blue bars: the red-black ceiling 2 lg(n+1) · green bars: the perfect-BST floor ceil lg(n+1)</text>
  <rect x="100" y="58" width="14" height="14" fill="#2563eb"/>
  <text x="122" y="70" font-size="11.5" fill="#334155">ceiling 2 lg(n+1)</text>
  <rect x="100" y="82" width="14" height="14" fill="#059669"/>
  <text x="122" y="94" font-size="11.5" fill="#334155">perfect floor ceil lg(n+1)</text>
  <line x1="90" y1="320" x2="950" y2="320" stroke="#e2e8f0" stroke-width="1"/>
  <line x1="90" y1="240" x2="950" y2="240" stroke="#e2e8f0" stroke-width="1"/>
  <line x1="90" y1="160" x2="950" y2="160" stroke="#e2e8f0" stroke-width="1"/>
  <line x1="90" y1="80" x2="950" y2="80" stroke="#e2e8f0" stroke-width="1"/>
  <text x="82" y="324" text-anchor="end" font-size="11" fill="#94a3b8">10</text>
  <text x="82" y="244" text-anchor="end" font-size="11" fill="#94a3b8">20</text>
  <text x="82" y="164" text-anchor="end" font-size="11" fill="#94a3b8">30</text>
  <text x="82" y="84" text-anchor="end" font-size="11" fill="#94a3b8">40</text>
  <rect x="182" y="352" width="46" height="48" fill="#2563eb"/>
  <rect x="232" y="376" width="46" height="24" fill="#059669"/>
  <text x="205" y="344" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">6</text>
  <text x="255" y="368" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">3</text>
  <rect x="382" y="336" width="46" height="64" fill="#2563eb"/>
  <rect x="432" y="368" width="46" height="32" fill="#059669"/>
  <text x="405" y="328" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">8</text>
  <text x="455" y="360" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">4</text>
  <rect x="582" y="240" width="46" height="160" fill="#2563eb"/>
  <rect x="632" y="320" width="46" height="80" fill="#059669"/>
  <text x="605" y="232" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">20</text>
  <text x="655" y="312" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">10</text>
  <rect x="782" y="81" width="46" height="319" fill="#2563eb"/>
  <rect x="832" y="240" width="46" height="160" fill="#059669"/>
  <text x="805" y="73" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">39.86</text>
  <text x="855" y="232" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">20</text>
  <line x1="90" y1="400" x2="950" y2="400" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="230" y="422" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">n = 7</text>
  <text x="430" y="422" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">n = 15</text>
  <text x="630" y="422" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">n = 1023</text>
  <text x="830" y="422" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">n = 1 000 000</text>
  <text x="500" y="446" text-anchor="middle" font-size="11.5" fill="#334155">at n = 1 000 000: lg 1000001 = 19.931568, 2 × = 39.863137 → 39 edges max — the chain disease paid 999 999</text>
  <text x="500" y="464" text-anchor="middle" font-size="11" fill="#64748b">the ratio ceiling / floor stays exactly 2 at every power of two — the guarantee never exceeds double the perfect shape</text>
</svg>`
}

export const blocks52b: Block[] = [
  {
    kind: 'heading',
    text: 'Fixup priced: cascades, rotations, and the proof',
  },
  {
    kind: 'para',
    text: 'Every insertion is three moves. First the ordinary BST walk finds the new node\'s parent — colors play no role in the descent. Second, the newcomer is painted red on arrival, and the reason is worth pausing on: painting it black would add a black to its own walks and to nobody else\'s, breaking clause 5\'s fresh tallies instantly, while red changes no tally at all — red is the only color that can enter the tree for free. Third comes the fixup loop, whose invariant is worth stating precisely: at every instant exactly one clause is potentially broken, clause 4, and only along the single edge between the tracked node and its parent; clauses 1, 2, 3 and 5 are untouched by construction. Each loop iteration either eliminates the violation outright or pushes it two levels up the tree, and the coda — re-black the root if the climb ever reaches it — is a hard stop. Termination is structural, not hopeful.',
  },
  {
    kind: 'para',
    text: 'The loop reads exactly one piece of the world before it acts: the color of the tracked node\'s uncle, the grandparent\'s other child. If the parent is black, nothing is broken and the loop never starts — the six quiet rows of the census. If the parent is red and the uncle is red too, the repair is pure color: parent and uncle flip to black, grandparent flips to red, and the violation — if any survives — now sits two levels higher, where the same law applies again. If the parent is red but the uncle is black, no recolor can work, and the law turns structural: the shape of the violation, straight line or zigzag, decides whether one rotation or two will finish the job. Three shapes, three bills — the complete case law of insertion:',
  },
  {
    kind: 'list',
    items: [
      'Uncle red → the recolor cascade: parent and uncle flip to black, grandparent flips to red, the violation climbs two levels and may repeat; the root re-black coda ends every climb. Witness lines: insert 36 bills (3, 0) and insert 47 bills (2, 0).',
      'Uncle black, straight line → one rotation: recolor the parent to black and the grandparent to red — the same two flips the cascade uses — then rotate the grandparent once toward the child. Witness: [10, 5, 1], whose third insert bills (1, 1).',
      'Uncle black, zigzag → two rotations: one pre-rotation at the parent straightens the zigzag into a line, the same two recolors fire, and one rotation at the grandparent finishes. Witness: [10, 1, 5], whose third insert bills (1, 2).',
    ],
  },
  {
    kind: 'para',
    text: 'Walk the expensive lines of the census now, starting with insert 36. The BST descent goes right at 23 and left at 41, hanging the newcomer 36R under 41R — two comparisons, no color opinion. The audit finds the family: parent 41R red, uncle 8R red, grandparent 23B black. The uncle-red law fires: 41 and 8 flip to black (two recolors) and 23 flips to red — the red-red edge is gone because 36 now sits under a black parent. Then the coda: the grandparent that just turned red is the root, clause 2 demands a black root, and one more recolor re-blacks it. The census line reads 36 → (3, 0): three flips, zero rotations, h rising to 3 and bh rising to 3.',
  },
  {
    kind: 'para',
    text: 'What the cascade did to clause 5 deserves its own sentence, because it is the whole point of the move. Before the insert, every root-to-NIL walk carried two blacks — the root\'s and the sentinel\'s. After it, every walk carries three: 23B → 8B → NIL, 23B → 41B → 36R → NIL, 23B → 41B → NIL, all three tallying identically. The cascade raised the entire black skeleton by one level in a single move, every walk gained the same black, clause 5 was preserved throughout, and not one pointer moved. That is what "pure recolor" means mechanically: the currency grew, the structure did not.',
  },
  {
    kind: 'figure',
    caption: 'Figure 2. The insert-36 cascade alone: the three-node family (parent 41R, child 36R, uncle 8R, grandparent 23B) before and after the flip, the arrow labeled with the two black flips and the grandparent red, the root re-black coda stamped, bill (3, 0) boxed.',
    svg: alg52RecolorCascadeSvg(),
  },
  {
    kind: 'para',
    text: 'Read Figure 2 as the cascade\'s anatomy lesson. The dashed ring in the before-frame marks the only broken clause — the red-red edge from 41R to 36R — and the uncle\'s redness is what licenses the color-only repair. The after-frame shows why the newcomer 36 stays red legally: its parent is now the black 41B, so clause 4 holds without touching the child at all. The three stamp chips name the flips in order, 8: R→B, 41: R→B, and 23: R→B as the root coda, and the bill chip totals them the way the engine counts — individually, three recolors, not "a cascade" as one opaque event. The arrow between frames carries the honest headline: only colors moved.',
  },
  {
    kind: 'para',
    text: 'Insert 47 runs the same law one level higher. The descent goes right at 23, right at 41, left at 55, hanging 47R under 55R — and the family reads parent 55R red, uncle 36R red (36 has been red since its own insert, never recolored since), grandparent 41B black. The uncle-red cascade fires once: 55 flips to black, 36 flips to black, 41 flips to red — two recolors — and the climb stops immediately, because 41\'s new parent is the black root 23B. The census line reads 47 → (2, 0), h rising to 4 while bh stays 3. Notice the contrast with insert 36: there the cascade grew the black skeleton, here it merely moved blackness around — 36 gained a black, 41 lost one, and every walk through the right subtree still tallies exactly three. Height grew inside the contract because a key landed deep; the currency did not need to.',
  },
  {
    kind: 'para',
    text: 'Assemble the whole run — the register 23, 41, 8, 36, 55, 3, 47, 61, 14, landed in that order — and the final tree is this, by parents: root 23B; left subtree 8B with children 3R (left) and 14R (right); right subtree 41R with children 36B (left) and 55B (right); and 55B\'s children 47R (left) and 61R (right). Five red nodes, four black; bh 3; height 4 levels, 3 edges; in-order 3R, 8B, 14R, 23B, 36B, 41R, 47R, 55B, 61R. Draw it once by hand from the parent list and check the tallies yourself: 23B → 8B → 3R → NIL, 23B → 41R → 36B → NIL, and 23B → 41R → 55B → 47R → NIL each collect exactly three blacks, sentinel included.',
  },
  {
    kind: 'figure',
    caption: 'Figure 3. The witness tree\'s growth in three frames: after 23, 41, 8 (black root, two red children, the NIL sentinels drawn); after 36 (the cascade\'s flips stamped R→B with the root\'s B→R→B coda); and the final nine-key tree with every node\'s color, the in-order strip 3R 8B 14R 23B 36B 41R 47R 55B 61R printed beneath in each key\'s own color.',
    svg: alg52WitnessGrowthSvg(),
  },
  {
    kind: 'para',
    text: 'Figure 3 tells the register\'s story at a glance. Frame one is the quiet after 23, 41 and 8: a black root over two red children, sentinels drawn, h 2 and bh 2 — the shape clause 4 is happiest with. Frame two catches the cascade mid-invoice: the tree after 36 with its flips stamped, 8 and 41 darkened, 23 shown as B→R→B to honor the root\'s brief red turn, and the bill (3, 0) with h 3 and bh 3. Frame three is the finished nine-key tree, every color in place, with the totals chip reading (6, 0) · h 4 levels · bh 3 · 5 red / 4 black. The in-order strip beneath frame three is the pinned final state, each key in its own color — the exercise ladder will make you reproduce both the shape and the strip from memory.',
  },
  {
    kind: 'para',
    text: 'Now the structural half of the law, and the honest reason rotations exist at all. With a black uncle, no pure recolor can work: paint the red parent black and its own walk gains a black that the walks through the black uncle\'s side never match — clause 5 breaks at the grandparent the moment clause 4 is repaired. The fix must therefore move structure, and the rotation is exactly that move: a strictly local re-parenting of two nodes and one subtree, constant time, which swings the black-uncle side so that the tallies rebalance. Two properties make rotations safe. They preserve BST order exactly — the in-order walk reads the same before and after, only the pointers change — and they restore clause 5 in one stroke, because the subtree that was too heavy by one black is slid underneath the new root where the recolored parent\'s black can cover it. Insertion never needs more than two: one to straighten a zigzag into a line, one to finish.',
  },
  {
    kind: 'para',
    text: 'The straight-line case first, on mini-witness [10, 5, 1]. Insert 10 arrives as root and pays the familiar coda: (1, 0). Insert 5 lands as the red left child of the black root: (0, 0). Insert 1 walks left at 10, left at 5, and hangs as 5R\'s left child — red parent 5R, uncle the black NIL sentinel, child aligned with its parent: the straight line. The law fires: recolor 5 to black, recolor 10 to red — the same two flips the cascade family uses — and then ONE right rotation at 10 lifts 5 into the root\'s place, dropping 10 to the red right child. The census line reads (1, 1): one recolor pair plus one rotation. The final tree is 5B with red children 1R and 10R — in-order 1R, 5B, 10R — with bh 2 and 2 levels, every walk through it tallying the root\'s black plus the sentinel\'s.',
  },
  {
    kind: 'figure',
    caption: 'Figure 4. The [10, 5, 1] straight-line case: before (red parent 5R over red child 1R, black NIL uncle, sentinels drawn), the recolor pair stamped, the single right-rotation arc at 10 drawn as the only structural move, and the after tree 5B with red children 1R and 10R — bill (1, 1).',
    svg: alg52SingleRotationSvg(),
  },
  {
    kind: 'para',
    text: 'Figure 4 rewards a slow read of its middle lane, because the order of operations is the whole craft. The recolor chips come first — 5: R→B, 10: B→R — and only then does the violet arc swing 5 over 10. The sequence matters: recoloring first puts a black where the rotation will leave it, so the rotation lands with clause 5 already balanced and clause 4 already repaired. The footer carries the property that makes the whole maneuver legal: BST order survives, because 1 is smaller than 5 is smaller than 10 and the in-order walk reads 1, 5, 10 in both frames. The rotation changed parents, not order — that is the definition of the move.',
  },
  {
    kind: 'para',
    text: 'The zigzag case second, on mini-witness [10, 1, 5]. The first two inserts are the register\'s twins again: 10 root with its (1, 0) coda, 1 red left child with (0, 0). Insert 5 walks left at 10, then right at 1 — and hangs as 1R\'s right child: red parent, black NIL uncle, child on the wrong side. The zigzag law fires in two beats. Beat one: ONE left rotation at 1 lifts 5 into 1\'s place and drops 1 to 5\'s left child — the violation is now a straight line, the same shape Figure 4 started from. Beat two: the same two recolors — 5 to black, 10 to red — and ONE right rotation at 10 finishes exactly as before. The census line reads (1, 2): one recolor pair, two rotations. The final tree is identical in-order to the straight-line witness, 1R, 5B, 10R with root 5B, bh 2, 2 levels — two different insertion stories, one converged destination.',
  },
  {
    kind: 'figure',
    caption: 'Figure 5. The [10, 1, 5] zigzag case in three frames: the zigzag violation, the one left rotation at 1 that straightens it, the same two recolors stamped on frame B, and the one right rotation at 10 into the final tree 1R · 5B · 10R — identical to the straight-line witness, bill (1, 2).',
    svg: alg52DoubleRotationSvg(),
  },
  {
    kind: 'para',
    text: 'Figure 5\'s three frames are the case law\'s two-rotation family laid end to end, and the frame captions are the law itself: A shows the zigzag with its red-red ring, the first arrow performs the left pre-rotation at 1, frame B shows the straightened line with the recolor pair stamped, the second arrow performs the right rotation at 10, and frame C shows the converged final tree. The footer states the cap the whole seat has been circling: no insertion ever needs more than two rotations. That cap is the guarantee\'s fine print and the reason engineers trust the structure — structural work per insertion is constant, forever, no matter how large the tree grows.',
  },
  {
    kind: 'para',
    text: 'Price the asymmetry honestly before the proof. Rotations: at most two per insert, constant structural work, forever. Recolors: the cascade can climb the whole tree — each uncle-red round moves the violation two levels up, so a run of red uncles pays two flips per level, O(lg n) flips in the worst case. The main witness showed the cascade mode (six flips, zero rotations across nine inserts); the mini-witnesses showed the structural mode (one rotation, or two, exactly when an uncle is black). Real libraries choose red-black largely because of this asymmetry: color flips are cheap, cache-friendly writes, while the expensive thing — restructuring — is bounded and rare. The cure is priced to be paid mostly in paint.',
  },
  {
    kind: 'para',
    text: 'Everything is now on the table for the seat\'s spine: the four-step proof of the guarantee. The cast is small and each clause has already done its work. Clause 5 makes the black tally one number, the black-height bh — the currency. Clauses 2, 3 and 4 blacken both endpoints of every walk and forbid adjacent reds — the halving. Clause 5 plus induction on the blacks gives the doubling floor — the population count. The logarithm and the chain are algebra. What follows is the derivation block exactly as the exam bench prices it, each step a full sentence with the witness numbers stamped beside it.',
  },
  {
    kind: 'derivation',
    title: 'Derivation 1. The guarantee: h ≤ 2 lg(n+1), in four priced steps',
    statement: 'Chain two inequalities — the walk-level halving (blacks at least half of every walk) and the tree-level doubling floor (n at least 2 to the bh minus 1) — and the logarithm finishes the job.',
    steps: [
      {
        label: 'Step 1 — blacks ≥ half the walk',
        formula: 'bh \\ge h/2',
        explanation: 'Walk any root-to-NIL path: clause 4 forbids two reds in a row and clauses 2–3 blacken both endpoints, so reds never outnumber blacks along the walk and the black tally bh is at least half its length — the witness reads bh 3 ≥ h/2 = 2, with the deepest walk 23B → 41R → 55B → 47R → NIL alternating black and red all the way down.',
      },
      {
        label: 'Step 2 — the doubling floor',
        formula: 'n \\ge 2^{bh} - 1',
        explanation: 'Climb from a sentinel toward the root: each black added to the tally at least doubles the internal population gathered above it, because the black node contributes itself and joins two child walks that each carry one fewer black — the induction closes at 2 to the bh minus 1 internal nodes. Read on the witness: bh 3 floors n at 2³ − 1 = 7, and the tree carries 9 ≥ 7 — the check closes honestly, two nodes of slack.',
      },
      {
        label: 'Step 3 — take the logarithm',
        formula: 'bh \\le \\lg(n+1)',
        explanation: 'Algebra on step 2: n ≥ 2 to the bh minus 1 rearranges to n + 1 ≥ 2 to the bh, and the logarithm is monotone, so bh ≤ lg(n+1) — the witness reads 3 ≤ lg 10 ≈ 3.32, the currency bounded by the population it lives in.',
      },
      {
        label: 'Step 4 — chain the two',
        formula: 'h \\le 2\\,bh \\le 2\\,\\lg(n+1)',
        explanation: 'Multiply the ends: step 1 gives h ≤ 2·bh and step 3 gives bh ≤ lg(n+1), so h ≤ 2 lg(n+1) — the guarantee, and the answer to seat 5.1\'s chain disease; the witness reads h 4 ≤ 2 × 3.32 = 6.64, inside the ceiling with two levels of headroom.',
      },
    ],
    result: 'A red-black tree of n keys never exceeds 2 lg(n+1) levels: 6 at n = 7 against a perfect floor of 3; 8 at n = 15 against 4; 20 at n = 1023 against 10; 39.863137 at n = 1,000,000 — 39 edges — against 20. The witness carries 9 nodes ≥ 2³ − 1 = 7 — honest, with slack.',
  },
  {
    kind: 'formula',
    name: 'The red-black height guarantee',
    latex: 'h \\le 2\\,\\lg(n+1)',
    note: 'the chain disease capped: any red-black tree of n keys stands at most 2 lg(n+1) levels tall — 39 edges at n = 1,000,000, against the chain\'s 999,999.',
  },
  {
    kind: 'formula',
    name: 'The doubling floor',
    latex: 'n \\ge 2^{bh} - 1',
    note: 'a tree whose walks carry bh blacks holds at least 2 to the bh minus 1 keys — the step that turns clause 5 into a population count.',
  },
  {
    kind: 'para',
    text: 'Put the ceiling next to the floor it must never double past, and the guarantee table writes itself. At n = 7 the ceiling 2 lg 8 reads 6 while the perfect-BST floor ceil lg 8 reads 3 — exactly double, and the floor is only reachable by a tree that is perfect, seven keys in three flawless levels. At n = 15 the pair is 8 against 4; at n = 1023 it is 20 against 10; at n = 1,000,000 the exact arithmetic reads lg 1000001 = 19.931568, doubled to 39.863137, so 39 edges buy any hunt in a million-key tree — where the chain disease paid 999,999 edges at the same size. At every power of two the ratio is exactly 2: the guarantee never exceeds double the perfect shape. That is the honest shape of the contract — not perfection, but perfection\'s price times two, collected in full.',
  },
  {
    kind: 'table',
    head: ['n', 'ceiling 2 lg(n+1)', 'perfect floor ceil lg(n+1)', 'what the pair teaches'],
    rows: [
      ['7', '6', '3', 'exactly double — and the floor needs a perfect tree to reach'],
      ['15', '8', '4', 'one power of two moves both numbers; the ratio never moves'],
      ['1023', '20', '10', 'ten levels of perfect shape, twenty of guaranteed red-black shape'],
      ['1 000 000', '39.86 → 39 edges', '20', 'lg 1000001 = 19.931568, 2 × = 39.863137 — the chain paid 999 999'],
    ],
  },
  {
    kind: 'figure',
    caption: 'Figure 6. The ceiling 2 lg(n+1) against the perfect floor ceil lg(n+1) at n = 7, 15, 1023 and 1,000,000: paired bars 6/3, 8/4, 20/10 and 39.86/20 — the ceiling never exceeds double the perfect shape, and the million-key row prices the exact arithmetic.',
    svg: alg52GuaranteeChartSvg(),
  },
  {
    kind: 'para',
    text: 'Figure 6 draws the contract at four scales, and the reading discipline is the same as any honest chart in this book: compare the pair, then check the ratio. The blue ceiling bars grow 6, 8, 20, 39.86 while the green floor bars grow 3, 4, 10, 20 — both double per power of two, and the gap between them is never more than the doubling the proof allows. The tallest pair carries the seat\'s emotional payload: a million keys inside thirty-nine edges, with the exact arithmetic — 19.931568 doubled to 39.863137 — stamped in the annotation strip, and the chain disease\'s 999,999 printed beside it as the counterfactual. What the chart cannot show, the derivation already did: the ceiling is a proof, not an observation.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The guarantee, boxed',
    text: 'Any red-black tree keeping all five clauses on n keys stands at most 2 lg(n+1) levels tall — h ≤ 2·bh chained with bh ≤ lg(n+1). At n = 1,000,000 that is 2 × 19.931568 = 39.863137, so 39 edges buy any hunt; the chain disease paid 999,999 at the same size. The witness sits at h 4 inside its ceiling of 6.64 at n = 9, and the guarantee never exceeds double the perfect floor at any size the table checks.',
  },
  {
    kind: 'para',
    text: 'Part C turns the seat from reading into recall. The exercise ladder drills the three skills the bench actually prices: reading a colored tree against the five clauses and counting blacks on walks; tracing the two mini-witnesses and classifying fixup cases by the uncle\'s color and the shape of the violation; and re-walking the four-step proof until each clause\'s contribution is a sentence you own rather than a line you recognize. The quiz then checks the whole seat in five questions — census, black-height, cascade, rotation cap, and the bound itself. Every number in the drills is one the register already printed; the only new work is making your hand produce them cold.',
  },
]

// ---------------------------------------------------------------------------
// seat 52 part part-alg52-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 73 · algorithms ch.5 · seat 5.2 — part C: the L1/L2/L3      */
/*  exercise ladder (4 + 4 + 4, two solution figures), the five-item   */
/*  quiz (key [4, 0, 2, 3, 1]) and the forward pointer to seat 5.3     */
/*  (augmentation teaches the guaranteed tree to carry data).          */
/*  Every number is the pinned register's: final in-order strip        */
/*  3R 8B 14R 23B 36B 41R 47R 55B 61R, bh 3, height 4 levels,          */
/*  totals 6 recolors and 0 rotations, mini-witnesses (1,0) (0,0)      */
/*  (1,1) and (1,0) (0,0) (1,2), the guarantee table 6/3, 8/4, 20/10.  */
/*  DLD slate palette; raw '<' escaped as &lt; inside SVG text;        */
/*  Unicode superscripts only; no carets anywhere.                     */
/* ------------------------------------------------------------------ */

/* Solution figure — counting blacks on three walks of the final
   witness tree: the nine-key register tree drawn with the walks
   23B → 8B → 3R → NIL, 23B → 41R → 36B → NIL and
   23B → 41R → 55B → 47R → NIL highlighted, each chipped with
   its tally of three.                                               */
function alg52SolTreeSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 530" role="img" aria-label="The solution figure for the black-count exercise: the final nine-key witness tree with three root-to-NIL walks highlighted in blue. Walk one runs 23B to 8B to 3R to the black NIL sentinel and tallies three blacks. Walk two runs 23B to 41R to 36B to the sentinel and tallies three blacks, the red 41 never entering the count. Walk three, the longest at four levels, runs 23B to 41R to 55B to 47R to the sentinel and also tallies three blacks. Three blue chips print the equal tallies, and the footer names the shared number: the black-height bh 3 — reds ride free on every walk." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">SOLUTION — COUNTING BLACKS ON THREE WALKS OF THE FINAL TREE</text>
  <text x="500" y="46" text-anchor="middle" font-size="12" fill="#64748b">the register's finished tree, all nine keys colored · three walks lit · every tally reads three</text>
  <line x1="500" y1="120" x2="320" y2="205" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="320" y1="205" x2="230" y2="290" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="230" y1="290" x2="198" y2="350" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="500" y1="120" x2="680" y2="205" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="680" y1="205" x2="590" y2="290" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="590" y1="290" x2="562" y2="350" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="680" y1="205" x2="760" y2="290" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="760" y1="290" x2="690" y2="375" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="690" y1="375" x2="662" y2="432" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="320" y1="205" x2="410" y2="290" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="230" y1="290" x2="252" y2="350" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="410" y1="290" x2="382" y2="350" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="410" y1="290" x2="434" y2="350" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="590" y1="290" x2="614" y2="350" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="760" y1="290" x2="830" y2="375" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="690" y1="375" x2="714" y2="432" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="830" y1="375" x2="802" y2="432" stroke="#94a3b8" stroke-width="1.1"/>
  <line x1="830" y1="375" x2="854" y2="432" stroke="#94a3b8" stroke-width="1.1"/>
  <circle cx="500" cy="120" r="16" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="500" y="125" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">23B</text>
  <circle cx="320" cy="205" r="14" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="320" y="210" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">8B</text>
  <circle cx="680" cy="205" r="14" fill="#dc2626"/>
  <text x="680" y="210" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">41R</text>
  <circle cx="230" cy="290" r="13" fill="#dc2626"/>
  <text x="230" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">3R</text>
  <circle cx="410" cy="290" r="13" fill="#dc2626"/>
  <text x="410" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">14R</text>
  <circle cx="590" cy="290" r="13" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="590" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">36B</text>
  <circle cx="760" cy="290" r="13" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="760" y="294" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">55B</text>
  <circle cx="690" cy="375" r="13" fill="#dc2626"/>
  <text x="690" y="379" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">47R</text>
  <circle cx="830" cy="375" r="13" fill="#dc2626"/>
  <text x="830" y="379" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">61R</text>
  <rect x="192" y="350" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="246" y="350" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="376" y="350" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="428" y="350" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="556" y="350" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="608" y="350" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="656" y="432" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="708" y="432" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="796" y="432" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <rect x="848" y="432" width="13" height="13" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <text x="225" y="384" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">walk 1 — 3 blacks</text>
  <text x="588" y="384" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">walk 2 — 3 blacks</text>
  <text x="688" y="462" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">walk 3 — 3 blacks</text>
  <rect x="40" y="468" width="300" height="28" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="190" y="486" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">walk 1 · 23B + 8B + NIL = 3 blacks</text>
  <rect x="350" y="468" width="300" height="28" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="500" y="486" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">walk 2 · 23B + 36B + NIL = 3 blacks</text>
  <rect x="660" y="468" width="300" height="28" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
  <text x="810" y="486" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">walk 3 · 23B + 55B + NIL = 3 blacks</text>
  <text x="500" y="516" text-anchor="middle" font-size="11.5" fill="#334155">the reds — 41R on walks 2 and 3, 47R on walk 3 — never enter a tally; the shared number IS the black-height: bh 3, height 4 levels</text>
</svg>`
}

/* Solution figure — the case-classification decision strip: three
   lanes read left to right. Uncle red → the recolor cascade, paint
   only; uncle black with a straight line → the single rotation;
   uncle black with a zigzag → the double rotation. The strip's right
   edge IS the rotation cap: two per insertion, never more.          */
function alg52SolCaseStripSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 445" role="img" aria-label="The solution figure for the case-classification exercise: a three-lane decision strip. Lane one, uncle red, shows grandparent 23B with red children 8R and 41R and red child 36R ringed in dashed red; the law is the recolor cascade, flipping parent and uncle to black and grandparent to red, billed three recolors and zero rotations. Lane two, uncle black with a straight line, shows 10B over 5R over 1R with the black NIL uncle squared beside 5R; the law is the two recolors and one right rotation at 10, billed one rotation. Lane three, uncle black with a zigzag, shows 10B over 1R with 5R hanging right and the NIL square beside 1R; the law is one left rotation at 1, the same recolors, then one right rotation at 10, billed two rotations. The footer states the cap: no insertion ever bills more than two rotations." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="500" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">SOLUTION — THE CASE LAW STRIP: ONE READ SENTENCES EVERY VIOLATION</text>
  <text x="500" y="44" text-anchor="middle" font-size="12" fill="#64748b">read the uncle's color first and the child's side second — three lanes, three bills, no fourth case</text>
  <rect x="28" y="66" width="300" height="310" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="178" y="96" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">UNCLE RED</text>
  <text x="178" y="114" text-anchor="middle" font-size="11.5" fill="#334155">the recolor cascade — paint only</text>
  <line x1="178" y1="158" x2="120" y2="216" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="178" y1="158" x2="236" y2="216" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="236" y1="216" x2="210" y2="268" stroke="#94a3b8" stroke-width="1.3"/>
  <ellipse cx="226" cy="244" rx="44" ry="46" fill="none" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="5 4"/>
  <circle cx="178" cy="158" r="14" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="178" y="163" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">23B</text>
  <circle cx="120" cy="216" r="13" fill="#dc2626"/>
  <text x="120" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">8R</text>
  <circle cx="236" cy="216" r="13" fill="#dc2626"/>
  <text x="236" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">41R</text>
  <circle cx="210" cy="268" r="12" fill="#dc2626"/>
  <text x="210" y="272" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">36R</text>
  <rect x="100" y="264" width="12" height="12" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <text x="178" y="306" text-anchor="middle" font-size="11" fill="#334155">flip 41 and 8 to black, 23 to red</text>
  <text x="178" y="324" text-anchor="middle" font-size="11" fill="#334155">the climb re-judges two levels up</text>
  <rect x="68" y="338" width="220" height="26" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.4"/>
  <text x="178" y="355" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">bill (3, 0) · 0 rotations</text>
  <rect x="350" y="66" width="300" height="310" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="500" y="96" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed">UNCLE BLACK · STRAIGHT LINE</text>
  <text x="500" y="114" text-anchor="middle" font-size="11.5" fill="#334155">the single rotation</text>
  <line x1="500" y1="158" x2="444" y2="216" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="444" y1="216" x2="410" y2="268" stroke="#94a3b8" stroke-width="1.3"/>
  <path d="M 468 192 Q 500 122 544 160" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="5 3"/>
  <polygon points="550,166 536,162 543,152" fill="#7c3aed"/>
  <circle cx="500" cy="158" r="14" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="500" y="163" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">10B</text>
  <circle cx="444" cy="216" r="13" fill="#dc2626"/>
  <text x="444" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">5R</text>
  <circle cx="410" cy="268" r="12" fill="#dc2626"/>
  <text x="410" y="272" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">1R</text>
  <rect x="466" y="268" width="12" height="12" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <text x="500" y="306" text-anchor="middle" font-size="11" fill="#334155">recolor 5 to black, 10 to red</text>
  <text x="500" y="324" text-anchor="middle" font-size="11" fill="#334155">then ONE right rotation at 10</text>
  <rect x="390" y="338" width="220" height="26" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.4"/>
  <text x="500" y="355" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">bill (1, 1) · 1 rotation</text>
  <rect x="672" y="66" width="300" height="310" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="822" y="96" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed">UNCLE BLACK · ZIGZAG</text>
  <text x="822" y="114" text-anchor="middle" font-size="11.5" fill="#334155">the double rotation</text>
  <line x1="822" y1="158" x2="766" y2="216" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="766" y1="216" x2="812" y2="268" stroke="#94a3b8" stroke-width="1.3"/>
  <path d="M 790 186 Q 812 140 838 168" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="5 3"/>
  <polygon points="844,174 830,170 837,160" fill="#7c3aed"/>
  <path d="M 836 178 Q 880 116 918 152" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="5 3"/>
  <polygon points="924,158 910,154 917,144" fill="#7c3aed"/>
  <circle cx="822" cy="158" r="14" fill="#1e293b" stroke="#94a3b8" stroke-width="0.8"/>
  <text x="822" y="163" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">10B</text>
  <circle cx="766" cy="216" r="13" fill="#dc2626"/>
  <text x="766" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">1R</text>
  <circle cx="812" cy="268" r="12" fill="#dc2626"/>
  <text x="812" y="272" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">5R</text>
  <rect x="736" y="268" width="12" height="12" fill="#1e293b" stroke="#64748b" stroke-width="0.7"/>
  <text x="822" y="306" text-anchor="middle" font-size="11" fill="#334155">ONE left rotation at 1 straightens</text>
  <text x="822" y="324" text-anchor="middle" font-size="11" fill="#334155">same recolors, then ONE right at 10</text>
  <rect x="712" y="338" width="220" height="26" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.4"/>
  <text x="822" y="355" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">bill (1, 2) · 2 rotations</text>
  <text x="500" y="402" text-anchor="middle" font-size="11.5" fill="#334155">the uncle's color chooses paint or structure; the child's side chooses one rotation or two</text>
  <text x="500" y="424" text-anchor="middle" font-size="11" fill="#64748b">the cap is the strip's right edge: no insertion ever bills more than TWO rotations — the guarantee's structural fine print</text>
</svg>`
}

export const blocks52c: Block[] = [
  {
    kind: 'heading',
    text: 'The Exercise Ladder: Reading the Contract Cold',
  },
  {
    kind: 'para',
    text: 'Seat 5.1 ended on the disease: the sorted-insert chain, height $n - 1$, a structure whose worst hunt was the linear scan it was built to beat. Seat 5.2 built and proved the cure — the five-clause color contract, insertion fixup priced on our own register, and the guarantee $h \\le 2\\,\\lg(n+1)$ chained through black-height — and this ladder makes you reproduce that work cold. Twelve exercises run in three rungs: four Level-1 reads that audit a colored tree clause by clause and count blacks on its walks; four Level-2 traces that run the two mini-witnesses insert by insert and sentence violations by the uncle\'s color; and four Level-3 crafts that re-walk the four-step proof, weigh the AVL cousin\'s trade-off, census the all-black extreme, and verify the guarantee table at its pinned sizes. Every number in every solution is the register\'s own — 6 recolors, 0 rotations, bh 3, height 4 levels — so each answer can be audited against the engine\'s census rather than trusted.',
  },
  {
    kind: 'exercises',
    title: 'Exercises — reading the tree, pricing the fixup, re-walking the proof',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Audit the final witness tree against all five clauses of the color contract. The tree by parents: root 23B; left subtree 8B with children 3R (left) and 14R (right); right subtree 41R with children 36B (left) and 55B (right); and 55B with children 47R (left) and 61R (right). Give the color census too.',
            solution: [
              'Clause 1: every node carries exactly one color — nine nodes, five red (3, 14, 41, 47, 61) and four black (8, 23, 36, 55), a 5-red over 4-black census.',
              'Clause 2: the root 23 is black; clause 3: all ten NIL sentinels — hanging under the five leaf positions 3R, 14R, 36B, 47R and 61R — are black by construction.',
              'Clause 4: no red node has a red child — check the five reds one by one: 3, 14, 47 and 61 have only sentinel children, and 41\'s two children are the black 36B and 55B.',
              'Clause 5: every root-to-NIL walk carries the same black count — three, sentinel included, as the next exercise walks in full.',
              'Verdict: legal on all five clauses — the register\'s finished state, in-order 3R, 8B, 14R, 23B, 36B, 41R, 47R, 55B, 61R, bh 3, height 4 levels.',
            ],
            answer: 'legal on all five clauses; census 5 red / 4 black, bh 3, height 4 levels (3 edges).',
          },
          {
            q: 'Count the black nodes on three root-to-NIL walks of the final witness tree — 23B → 8B → 3R → NIL, 23B → 41R → 36B → NIL, and 23B → 41R → 55B → 47R → NIL — then state what the equal tallies prove and why the reds on a walk never enter the count.',
            figures: [
              {
                caption: 'The final witness tree with the three walks highlighted in blue and each tally chipped: 3, 3 and 3 — the shared tally is the black-height, bh 3, and the reds 41R and 47R ride their walks without entering any count.',
                svg: alg52SolTreeSvg(),
              },
            ],
            solution: [
              'Walk one, down the left edge: 23B (black), 8B (black), 3R (red — no tally), the NIL sentinel (black) — three blacks, even though this walk ends a level shallower than the tree\'s deepest.',
              'Walk two, through the red child: 23B, then 41R (red, skipped), then 36B (black), then the sentinel — again three blacks; the red parent 41R rode the whole walk for free.',
              'Walk three, the longest: 23B, 41R (red), 55B, 47R (red), sentinel — four levels deep yet still three blacks, because the two reds on the walk lengthen it without touching the tally.',
              'The equal tallies prove clause 5 holds and name the currency: the shared count IS the black-height, bh 3 — and since reds never enter it, a walk may stretch to twice the tally before the chain h ≤ 2·bh ≤ 2 lg(n+1) is spent.',
            ],
            answer: '3, 3 and 3 — clause 5 holds, the shared tally is the black-height bh 3, and the reds (41R, 47R) lengthen walks without entering any count.',
          },
          {
            q: 'A classmate proposes recoloring the witness tree\'s root 23 from black to red and leaving every other node\'s color in place. Rule on the proposal clause by clause, and name the repair if one exists.',
            solution: [
              'Clause 2 fails first: the root must be black, and 23R is a red root — the proposal breaks the contract at the top before any walk is even checked.',
              'Clause 4 fails too: the root\'s right child is 41R, so red parent 23R over red child 41R is exactly the adjacent-red edge the clause forbids.',
              'Clause 5 survives only in a weakened form: every walk passes through the root, so every tally drops from three blacks to two — still equal to each other, but the currency has deflated and bh falls to 2, weakening the doubling floor to n ≥ 2² − 1 = 3.',
              'The verdict is illegal on two clauses at once — and the repair is the familiar root coda from insert 23: paint the root back black, one recolor, restoring clauses 2 and 4 and the tally of three.',
            ],
            answer: 'illegal — clause 2 (red root) and clause 4 (red root over red child 41R) both break; clause 5 merely deflates to 2 on every walk; the root coda repairs it.',
          },
          {
            q: 'Now the opposite proposal: recolor 41 from red to black and leave every other node alone. Audit it against the clauses, name exactly which law breaks and where, and explain what this says about how the cascade flips its pairs.',
            solution: [
              'Clauses 1, 2 and 4 all pass: every node still carries one color, the root 23B stays black, and 41B\'s children 36B and 55B are already black, so no red-red edge exists anywhere in the tree.',
              'Clause 5 breaks, and the break is measurable: walks through the right subtree now tally 23B, 41B, 36B (or 55B), sentinel — four blacks — while walks through the left subtree tally 23B, 8B, sentinel — three.',
              'The tallies no longer agree, so the tree has no single black-height and the audit fails on the tally law alone — a color flip that satisfies every structural clause can still destroy the currency.',
              'The lesson is the cascade\'s design: the uncle-red law flips parent AND uncle to black together and the grandparent to red, moving blackness in matched pairs so every walk through the family gains or loses the same amount — insert 47\'s (2, 0) line worked for exactly this reason, 36 gaining a black while 41 lost one, every walk through the right subtree still tallying three.',
            ],
            answer: 'illegal on clause 5 alone — right walks tally 4 blacks, left walks 3; the cascade flips its pairs precisely so tallies move together.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Trace the single-rotation mini-witness: insert 10, then 5, then 1 into an empty red-black tree. Give each insert\'s bill as (recolors, rotations), name the case the third insert lands in, and draw the final tree in words.',
            solution: [
              'Insert 10 arrives as the root, painted red on arrival and re-blacked by the root coda — bill (1, 0), a one-node black tree of h 1.',
              'Insert 5 walks left at 10B and lands as its red left child — a red child under a black parent breaks nothing, so the bill is (0, 0).',
              'Insert 1 walks left at 10, left at 5, and hangs as 5R\'s left child: red parent 5R, uncle the black NIL sentinel, child aligned with its parent — the straight-line case. The law fires: recolor 5 to black, recolor 10 to red, then ONE right rotation at 10 lifts 5 into the root\'s place — bill (1, 1).',
              'The final tree reads root 5B with red children 1R and 10R — in-order 1R, 5B, 10R — bh 2, height 2 levels, every walk through it tallying the root\'s black plus the sentinel\'s.',
            ],
            answer: '(1, 0), (0, 0), (1, 1); the third insert lands in the straight-line case; final in-order 1R · 5B · 10R with root 5B, bh 2, 2 levels.',
          },
          {
            q: 'Trace the double-rotation mini-witness: insert 10, then 1, then 5 into an empty red-black tree. Give each insert\'s bill, name the case and its two beats, and state where the final tree lands relative to the single-rotation witness.',
            solution: [
              'Insert 10 pays the root coda (1, 0); insert 1 lands as the red left child of the black root and pays (0, 0) — the same opening as the other witness.',
              'Insert 5 walks left at 10, then RIGHT at 1, and hangs as 1R\'s right child: red parent, black NIL uncle, child on the wrong side — the zigzag case.',
              'Beat one: ONE left rotation at 1 lifts 5 into 1\'s place and drops 1 to 5\'s left child, straightening the violation into the line the other witness started from; beat two: the same two recolors — 5 to black, 10 to red — and ONE right rotation at 10 finish exactly as before. The census line reads (1, 2).',
              'The final tree is identical in-order to the single-rotation witness — root 5B with red children 1R and 10R, in-order 1R, 5B, 10R, bh 2, 2 levels — two different insertion stories converging on one destination, at the price of one extra rotation.',
            ],
            answer: '(1, 0), (0, 0), (1, 2); zigzag — one left rotation at 1, then the recolor pair and one right rotation at 10; the same final tree 1R · 5B · 10R, one rotation dearer.',
          },
          {
            q: 'Three violations arrive for sentencing. (a) Parent 41R and uncle 8R, both red, under grandparent 23B. (b) Parent 5R, uncle the black NIL sentinel, the new child aligned left-of-left under root 10B. (c) Parent 1R, uncle black, the new child hanging right of a left child under root 10B. Classify each by the case law and give each bill.',
            figures: [
              {
                caption: 'The decision strip: the uncle\'s color chooses between paint and structure — red means the recolor cascade at zero rotations; black with a straight line means one rotation; black with a zigzag means two, the strip\'s right edge being the per-insertion cap.',
                svg: alg52SolCaseStripSvg(),
              },
            ],
            solution: [
              '(a) Uncle red: the recolor cascade — parent and uncle flip to black, grandparent flips to red, and the violation, if any survives, climbs two levels to be re-judged; colors only, zero rotations. This is the insert-36 family, billed (3, 0) on the register once the root coda re-blacks 23.',
              '(b) Uncle black, straight line: no pure recolor can rebalance, so the law turns structural — recolor the parent to black and the grandparent to red, the same two flips the cascade uses, then ONE rotation at the grandparent. This is the [10, 5, 1] family, billed (1, 1).',
              '(c) Uncle black, zigzag: ONE pre-rotation at the parent straightens the line, the same two recolors fire, and ONE rotation at the grandparent finishes — the [10, 1, 5] family, billed (1, 2).',
              'Read the strip as the bench prices it: the uncle\'s color chooses between paint and structure, the child\'s side chooses one rotation or two, and no case law exists beyond the strip\'s three lanes — the two-rotation cap is just the strip\'s right edge.',
            ],
            answer: '(a) cascade, recolors only; (b) straight line, one rotation; (c) zigzag, two rotations — uncle color picks the family, shape picks the count.',
          },
          {
            q: 'Price the main witness build — insert order 23, 41, 8, 36, 55, 3, 47, 61, 14 — line by line as (recolors, rotations), total the run, and explain why the rotation total is zero and where rotations had to come from instead.',
            solution: [
              'The quiet lines: 23 → (1, 0) for the root coda; 41, 8, 55, 3, 61 and 14 each → (0, 0), every one a red child landing under a black parent with no violation to repair.',
              'The expensive lines: 36 → (3, 0), meeting red uncle 8R and paying the cascade twice over plus the root re-black; 47 → (2, 0), meeting red uncle 36R one level deeper and stopping at the black root 23B.',
              'The totals: six recolors, zero rotations across nine inserts — h ends at 4 levels, bh at 3, and the finished in-order strip reads 3R, 8B, 14R, 23B, 36B, 41R, 47R, 55B, 61R.',
              'The zero is honest and local: both violations met RED uncles, and the uncle-red law is pure paint — rotations only enter when an uncle is BLACK, which never happened in these nine landings, so the structural mode had to be demonstrated on the mini-witnesses, where it billed one rotation and then two.',
            ],
            answer: '(1,0), (0,0), (0,0), (3,0), (0,0), (0,0), (2,0), (0,0), (0,0) — totals 6 recolors, 0 rotations; every violation met a red uncle, so the run stayed pure recolor.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Re-walk the four-step guarantee proof from the clauses to h ≤ 2 lg(n+1): for each step name the clause it consumes, state the inequality it earns, and stamp the witness\'s numbers on it.',
            solution: [
              'Step 1 consumes clauses 4, 2 and 3 — no two reds in a row, black root, black sentinels — to earn bh ≥ h/2: reds never outnumber blacks on any root-to-NIL walk, and the witness reads bh 3 ≥ h/2 = 2 on its alternating deepest walk 23B → 41R → 55B → 47R → NIL.',
              'Step 2 consumes clause 5 — one black tally shared by every walk — and doubles the population by induction: each black added to the tally at least doubles the internal nodes gathered above it, earning n ≥ 2ᵇʰ − 1, and the witness reads 9 ≥ 2³ − 1 = 7, honest with two nodes of slack.',
              'Step 3 is algebra: n + 1 ≥ 2ᵇʰ with the logarithm monotone earns bh ≤ lg(n+1), and the witness reads 3 ≤ lg 10 ≈ 3.32.',
              'Step 4 chains the pair: h ≤ 2·bh from step 1 with bh ≤ lg(n+1) from step 3 earns the guarantee h ≤ 2 lg(n+1), and the witness reads h 4 ≤ 2 × 3.32 = 6.64.',
              'The discipline to carry forward: no step admires the mechanism — each consumes exactly one clause and emits exactly one inequality, which is why the proof is re-walkable cold and why the L1 drills above, by breaking one clause at a time, showed what each step was silently spending.',
            ],
            answer: 'bh ≥ h/2 (clauses 4 + 2 + 3), n ≥ 2ᵇʰ − 1 (clause 5), bh ≤ lg(n+1) (algebra), h ≤ 2 lg(n+1) — witness-stamped 3 ≥ 2, 9 ≥ 7, 3 ≤ 3.32, 4 ≤ 6.64.',
          },
          {
            q: 'The AVL tree — the red-black tree\'s stricter-balance cousin, whose engineering lives on the Data Structures shelf — holds its height near lg n (about 1.44 lg(n+1) in the worst case) but may rotate at every level of an update. Write the trade-off essay: what each structure buys, who should buy which, and what our register adds to the price list.',
            solution: [
              'AVL\'s side of the ledger: stricter balance buys shallower walks — height about 1.44 lg(n+1) against red-black\'s 2 lg(n+1) ceiling — so hunts run a constant factor faster at the same size, a real win when reads dominate and writes are rare.',
              'Red-black\'s side: the structural bill is capped — at most two rotations per insertion, forever, no matter how the tree grows — while AVL rebalancing can cascade rotations up the whole update path; updates are cheaper and, more importantly, predictable.',
              'The workload split follows: read-heavy, rarely-written tables lean AVL; write-heavy tables lean red-black, which is why the structure shows up inside schedulers and kernel maps where insertions and deletions are constant traffic.',
              'Our register\'s addendum: across nine inserts the witness billed six recolors and ZERO rotations — the cure is priced mostly in paint — and even the recolor cascade\'s O(lg n) worst case is cheap, cache-friendly color-bit writes, not pointer surgery.',
              'The division of labor closes the essay: the sibling shelf owns AVL\'s and red-black\'s engineering alike, and this book prices what both structures defend — the guarantee h ≤ 2 lg(n+1), proved in the exercise above, never more than double the perfect floor at any size the table checks.',
            ],
            answer: 'AVL buys shallower walks (about 1.44 lg(n+1)) with uncapped rotation cascades; red-black buys a hard two-rotation update cap with a 2 lg(n+1) ceiling — reads lean AVL, writes lean red-black, and our register shows the cap paid mostly in paint.',
          },
          {
            q: 'The all-black census: suppose a red-black tree contains no red nodes at all. What shape does clause 5 force, what are the height and black-height relations, where does the shape sit against the guarantee 2 lg(n+1), and where does our nine-key witness sit by the same measure?',
            solution: [
              'Clause 5 with all blacks says every root-to-NIL walk carries the same black count — but with no reds, a walk\'s black count IS its length, so every root-to-NIL walk has the same length.',
              'Equal lengths everywhere force the perfect binary tree: every internal node has two children and every leaf sits at the same depth, with n = 2ʰ − 1 nodes over h internal levels and bh = h + 1 once the sentinel joins every tally.',
              'Against the guarantee: the perfect tree has n + 1 = 2ʰ, so lg(n+1) = h exactly — the all-black shape MEETS the perfect floor ceil lg(n+1) and runs at exactly HALF the red-black ceiling 2 lg(n+1); every red in a real tree is a purchase of shape flexibility paid on top of this best case.',
              'The witness by the same measure: at n = 9 the perfect floor is ceil lg 10 = 4, and the register\'s tree stands h 4 with five reds — it happens to sit ON the floor at this size, while its ceiling 2 lg 10 ≈ 6.64 shows the room the contract allows; the honest summary is that the reds buy slack for future inserts, not extra height here.',
            ],
            answer: 'clause 5 forces the perfect tree — every walk the same length, n = 2ʰ − 1 and bh = h + 1; the all-black shape meets the floor lg(n+1), half the ceiling; the witness at n = 9 sits on the floor (h 4 = ceil lg 10) with five reds of slack.',
          },
          {
            q: 'Verify the guarantee table at the pinned sizes: compute the ceiling 2 lg(n+1) and the perfect floor ceil lg(n+1) at n = 7, 15 and 1023, state the ratio\'s law, then price n = 1,000,000 with the exact arithmetic and the chain\'s counterfactual.',
            solution: [
              'n = 7: n + 1 = 8 = 2³, so the ceiling 2 lg 8 reads 6 and the perfect floor lg 8 reads 3 — exactly double, and the floor is reachable only by the perfect seven-key tree.',
              'n = 15: n + 1 = 16 = 2⁴, so the pair is 8 against 4 — one power of two moves both numbers, the ratio never moves.',
              'n = 1023: n + 1 = 1024 = 2¹⁰, so 20 against 10 — ten levels of perfect shape, twenty of guaranteed red-black shape, the same ratio a third time.',
              'The law: at every power of two the ceiling is exactly twice the floor — the guarantee never exceeds double the perfect shape, which is what makes it a contract worth buying rather than an aspiration.',
              'n = 1,000,000: lg 1000001 = 19.931568, doubled to 39.863137 — 39 edges buy any hunt in a million-key red-black tree, against the perfect floor of 20 and the chain disease\'s 999,999 edges at the same size, the counterfactual that priced the whole seat.',
            ],
            answer: '6/3, 8/4, 20/10 — ratio exactly 2 at every power of two; at n = 1,000,000 the ceiling is 39.863137 → 39 edges against a floor of 20, where the chain paid 999,999.',
          },
        ],
      },
    ],
  },
  {
    kind: 'para',
    text: 'Two diagrams rode with the ladder, each attached where a picture does work prose cannot: the final tree with its three walks lit up for the black-count exercise, and the decision strip that sentences a violation in one read — uncle red, straight line, or zigzag. Everything else was deliberately diagram-free, because the ladder\'s real cargo is arithmetic you can run in the margin: tallies of three, bills of (3, 0) and (1, 2), a proof whose four steps each consume one clause. The quiz now checks the seat at its five seams — the contract\'s tally law, the witness\'s black-height, the insert-36 cascade\'s three-flip bill, the two-rotation cap, and the guarantee itself — and every wrong option below is a confusion this chapter actually breeds, not noise.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'One clause of the color contract turns the many root-to-NIL walks into a single number — the black-height — and thereby feeds the guarantee\'s doubling floor. Which clause?',
        options: [
          'Clause 1: every node carries exactly one color bit, red or black — the bookkeeping clause that makes tallies possible.',
          'Clause 2: the root is black — the anchor that starts every walk\'s tally at a black.',
          'Clause 3: every NIL sentinel is black — the clause that blackens the walk\'s far endpoint.',
          'Clause 4: a red node never has a red child — the halving clause, but it only bounds reds, it does not unify the tallies.',
          'Clause 5: every root-to-NIL walk carries the SAME black count — the tally law that makes black-height well-defined and floors n at 2ᵇʰ − 1.',
        ],
        answer: 4,
        explain: 'Option E is clause 5, the equal-tally law: with every walk carrying the same black count, the black-height is one number and the doubling floor n ≥ 2ᵇʰ − 1 has something to count. A, B and C are all real clauses but bookkeeping and endpoints — one bit per node, a black root, black sentinels — and none of them equates the walks to each other. D is the halving clause: it bounds how many reds a walk may carry, but it never says two walks agree. The contract needs all five clauses, yet the currency lives on the tally law alone.',
      },
      {
        q: 'The finished witness tree — in-order 3R 8B 14R 23B 36B 41R 47R 55B 61R — has black-height',
        options: [
          '3 — every root-to-NIL walk tallies three blacks: the root 23B, one interior black (8B, 36B or 55B) and the black NIL sentinel.',
          '2 — the count of interior blacks only, forgetting that the sentinel is black and belongs to every tally.',
          '4 — that is the height in LEVELS; the tally counts only blacks, and the reds (41R, 47R) ride free.',
          '5 — the census of red nodes, imported into a count that reds never enter.',
          '9 — one per key, as if black-height counted nodes instead of blacks on a walk.',
        ],
        answer: 0,
        explain: 'Option A walks the tree correctly: down 23B → 8B → 3R → NIL the blacks are 23, 8 and the sentinel — three — and every other walk (through 36B or 55B) tallies the same, which is the pinned bh 3. B forgets the sentinel, which clause 3 makes black and every walk visits; C quotes the height, 4 levels — the reds on the deepest walk make height exceed the tally, not equal it; D counts the five red nodes, which no tally ever admits; E counts keys, a population number, not a walk currency.',
      },
      {
        q: 'Insert 36 lands under parent 41R with uncle 8R red and grandparent 23B black. The census line it bills is',
        options: [
          '(0, 0) — no violation was possible, since the grandparent was already black.',
          '(1, 0) — a single recolor of the parent, as if the cascade stopped after its first flip.',
          '(3, 0) — parent 41 and uncle 8 flip to black, grandparent 23 flips to red, then the root coda re-blacks it: three recolors, zero rotations.',
          '(3, 1) — the same three flips plus one rotation to fix the shape the colors left behind.',
          '(2, 0) — parent and uncle only, forgetting the grandparent\'s red turn and the root\'s re-black.',
        ],
        answer: 2,
        explain: 'Option C reads the register: an uncle red means the repair is pure paint — 41: R→B, 8: R→B, then 23: B→R with the root coda making it B→R→B, three recolors and no pointer moves, h rising to 3 and bh rising with it. A is wrong on its face — a red-red edge 41R–36R existed and clause 4 demands repair; B stops the cascade one flip early; D invents a rotation, which only the uncle-BLACK cases ever bill; E omits the grandpair flip, whose red turn and re-black are the second and third recolors of the pinned (3, 0).',
      },
      {
        q: 'The structural bill of red-black insertion — rotations per insertion, worst case, at any tree size — is',
        options: [
          'unbounded — a cascade of red uncles can rotate at every level it climbs.',
          'O(lg n) — the cascade\'s climb is structural work, one rotation per level.',
          'at most 1 — even a zigzag needs only the final rotation.',
          'at most 2 — one rotation to straighten a zigzag into a line, one to finish; constant structural work forever.',
          'always 0 — the main register billed 6 recolors and 0 rotations, so rotations never happen.',
        ],
        answer: 3,
        explain: 'Option D is the cap the mini-witnesses proved: the straight-line case bills exactly one rotation and the zigzag bills exactly two — a left pre-rotation to straighten, then the same single finishing rotation — and no fourth case exists. A and B confuse rotations with RECOLORS: the cascade climbs in paint, two flips per level, but never rotates. C forgets the zigzag\'s pre-rotation, which the [10, 1, 5] witness bills as (1, 2). E generalizes one honest register past its evidence — the main witness never met a black uncle, so it never rotated; the mini-witnesses did meet one, and paid.',
      },
      {
        q: 'The guarantee this seat proved about a red-black tree holding all five clauses on n keys is',
        options: [
          'h ≤ lg(n+1) — red-black trees are always perfectly balanced.',
          'h ≤ 2 lg(n+1) — at n = 1,000,000 that is 39.863137, so 39 edges buy any hunt where the chain paid 999,999.',
          'h ≤ n − 1 — the sorted-insert chain\'s own height, still legal under the contract.',
          'h ≤ 2 ln n — the random-build average the previous seat priced.',
          'h ≤ bh — the height never exceeds the black-height, since reds cannot lengthen a walk.',
        ],
        answer: 1,
        explain: 'Option B is the proved chain: bh ≥ h/2 halves every walk, n ≥ 2ᵇʰ − 1 doubles the population, the monotone logarithm bounds bh ≤ lg(n+1), and chaining the two gives h ≤ 2 lg(n+1) — 39.863137 at a million keys, 39 edges, against the chain\'s 999,999. A quotes the perfect floor, which only an all-black perfect tree ever meets; C is the chain disease the contract exists to FORBID, not a bound it keeps; D is seat 5.1\'s average-depth frame, a different register entirely; E is backwards — the halving law reads bh ≥ h/2, so height may run up to twice the tally precisely because reds DO lengthen walks.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'Forward: The Guaranteed Tree Learns to Carry Data',
  },
  {
    kind: 'para',
    text: 'The seat\'s claims now stand priced and re-derivable. The five-clause contract turns color discipline into height discipline; insertion fixup paid its register — six recolors and zero rotations on the main witness, one rotation or two on the mini-witnesses, the cap of two per insertion proved by the case law\'s shortness; and the guarantee h ≤ 2 lg(n+1) closed the chain disease of seat 5.1 — 39 edges at a million keys against 999,999, never more than double the perfect floor at any size the table checks. The witness sits at h 4 inside its ceiling of 6.64, its walks all tallying three blacks, its census 5 red over 4 black — and the ladder has made every one of those numbers something your hand produces rather than something you recognize.',
  },
  {
    kind: 'para',
    text: 'One capability is still missing, and seat 5.3 supplies it. The tree now carries a GUARANTEE — height logarithmic, updates capped — but it can only answer whether a key is present; ask it rank, how many keys come before a given one, or select, which key occupies the i-th position, and the honest fallback is a full in-order traversal, $\\Theta(n)$ regardless of the guarantee. Augmentation teaches the guaranteed tree to carry data: one subtree-summary field per node, maintained by exactly the rotations and recolors this seat already priced, turns whole-subtree questions into single-path walks. The order-statistic tree is the canonical build, and its maintenance rides the (recolors, rotations) census you can now recite — the guarantee\'s machinery becomes the data\'s bookkeeping.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The seat, one last time',
    text: 'Seat 5.1 named the disease and priced the unprotected tree; seat 5.2 sold and proved the cure. The chain paid n − 1 levels; the contract pays at most 2 lg(n+1), collects at most two rotations per insertion, and charges the rest in paint. What remains is to spend the guarantee on something — and augmentation, the next seat\'s subject, is exactly that spending: the same walks, the same fixup bills, and one extra integer per node that turns how fast into what else it can tell you. Price the claim first, buy the structure second, teach it to carry data third — the chapter\'s arc in one sentence.',
  },
]

// ---------------------------------------------------------------------------
// seat 53 part part-alg53-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 73 · algorithms ch.5 · seat 5.3 'Augmenting Structures:     */
/*  Order Statistics and Intervals' — part A: the augmentation         */
/*  principle named and priced (the subtree-local field, insertion     */
/*  bumps, the O(1) rotation law previewed), then the order-statistic  */
/*  tree built on the pinned witness 20, 8, 26, 3, 12, 23, 31 with     */
/*  the full size map {20: 7, 8: 3, 26: 3, leaves 1}. DLD slate        */
/*  palette, absolute coordinates, raw '<' escaped as &lt; in SVG.     */
/* ------------------------------------------------------------------ */

/* Body figure 1 — the augmentation principle as a before/after strip:
   a plain BST node (key + two pointers) beside an augmented node (key
   + size field + two pointers), with the one-line maintenance tag. */
function alg53AugmentIdeaSvg(): string {
  let art = ''
  // the plain node — three cells: left pointer, key, right pointer
  art += `<rect x="150" y="96" width="56" height="64" rx="8" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>`
  art += `<rect x="206" y="96" width="76" height="64" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>`
  art += `<rect x="282" y="96" width="56" height="64" rx="8" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>`
  art += `<text x="178" y="133" text-anchor="middle" font-size="13" font-weight="600" fill="#64748b">left</text>`
  art += `<text x="244" y="134" text-anchor="middle" font-size="17" font-weight="700" fill="#1e293b">20</text>`
  art += `<text x="310" y="133" text-anchor="middle" font-size="13" font-weight="600" fill="#64748b">right</text>`
  art += `<text x="244" y="184" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">a plain node: key + two child pointers</text>`
  art += `<text x="244" y="202" text-anchor="middle" font-size="11.5" fill="#64748b">it answers one question: is the key here?</text>`
  // the arrow between the two nodes
  art += `<line x1="368" y1="128" x2="556" y2="128" stroke="#7c3aed" stroke-width="1.8"/>`
  art += `<path d="M 551 122 L 562 128 L 551 134 Z" fill="#7c3aed"/>`
  art += `<text x="462" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">add one subtree summary</text>`
  // the augmented node — four cells: left, key, SIZE (blue), right
  art += `<rect x="580" y="96" width="56" height="64" rx="8" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>`
  art += `<rect x="636" y="96" width="76" height="64" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>`
  art += `<rect x="712" y="96" width="92" height="64" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>`
  art += `<rect x="804" y="96" width="56" height="64" rx="8" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>`
  art += `<text x="608" y="133" text-anchor="middle" font-size="13" font-weight="600" fill="#64748b">left</text>`
  art += `<text x="674" y="134" text-anchor="middle" font-size="17" font-weight="700" fill="#1e293b">20</text>`
  art += `<text x="758" y="130" text-anchor="middle" font-size="14" font-weight="700" fill="#2563eb">size 7</text>`
  art += `<text x="758" y="148" text-anchor="middle" font-size="10.5" fill="#64748b">subtree count</text>`
  art += `<text x="832" y="133" text-anchor="middle" font-size="13" font-weight="600" fill="#64748b">right</text>`
  art += `<text x="718" y="184" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">the augmented node: the size rides beside the key</text>`
  art += `<text x="718" y="202" text-anchor="middle" font-size="11.5" fill="#64748b">it also knows how many nodes live at or below it</text>`
  // the recurrence and the maintenance tag
  art += `<text x="520" y="248" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">size(x) = size(left) + size(right) + 1,  with size(empty) = 0</text>`
  art += `<text x="520" y="286" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed">one extra integer, maintained in O(1) under rotation — only the two moved nodes re-derive</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 320" role="img" aria-label="The augmentation principle as a before and after strip. On the left a plain search-tree node holds key 20 with two child pointers and answers only membership. An arrow labelled add one subtree summary leads to the augmented node on the right, which keeps key 20 and gains a blue size field reading 7, the count of nodes in its subtree. The recurrence size of x equals the size of the left subtree plus the size of the right subtree plus 1 appears below, and the violet tag states the maintenance law: one extra integer, maintained in constant time under rotation, with only the two moved nodes re-deriving." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE AUGMENTATION PRINCIPLE — one extra integer per node, re-derived where it moved</text>
  ${art}
</svg>`
}

/* Body figure 2 — the OS witness tree in its exact pinned shape with
   every node's size chip drawn: 20:7 at the root, 8:3 and 26:3 at the
   depth-1 subtrees, and 3, 12, 23, 31 each carrying 1. */
function alg53SizeTreeSvg(): string {
  const nodes: { k: number; x: number; y: number; s: number }[] = [
    { k: 20, x: 520, y: 96, s: 7 },
    { k: 8, x: 340, y: 222, s: 3 },
    { k: 26, x: 700, y: 222, s: 3 },
    { k: 3, x: 250, y: 348, s: 1 },
    { k: 12, x: 430, y: 348, s: 1 },
    { k: 23, x: 610, y: 348, s: 1 },
    { k: 31, x: 790, y: 348, s: 1 },
  ]
  const edges: [number, number][] = [[20, 8], [20, 26], [8, 3], [8, 12], [26, 23], [26, 31]]
  let art = ''
  for (const [p, c] of edges) {
    const P = nodes.find(n => n.k === p)!
    const C = nodes.find(n => n.k === c)!
    art += `<line x1="${P.x}" y1="${P.y}" x2="${C.x}" y2="${C.y}" stroke="#94a3b8" stroke-width="1.6"/>`
  }
  for (const n of nodes) {
    art += `<circle cx="${n.x}" cy="${n.y}" r="27" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>`
    art += `<text x="${n.x}" y="${n.y + 6}" text-anchor="middle" font-size="16" font-weight="700" fill="#1e293b">${n.k}</text>`
    art += `<rect x="${n.x - 32}" y="${n.y + 34}" width="64" height="24" rx="12" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/>`
    art += `<text x="${n.x}" y="${n.y + 50}" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">s = ${n.s}</text>`
  }
  art += `<text x="520" y="56" text-anchor="middle" font-size="11.5" fill="#334155">root size = 1 + 3 (left subtree) + 3 (right subtree) = 7 — the whole tree, counted at the root</text>`
  art += `<text x="520" y="412" text-anchor="middle" font-size="11.5" fill="#334155">every leaf carries 1 — a subtree of itself alone; 8 and 26 each root three nodes (themselves plus two leaves)</text>`
  art += `<text x="520" y="440" text-anchor="middle" font-size="11.5" fill="#64748b">shape: root 20; 8 with children 3 and 12; 26 with children 23 and 31 — the plain BST on insert order 20, 8, 26, 3, 12, 23, 31</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 470" role="img" aria-label="The order-statistic witness tree in its pinned shape. The root is 20 with a size chip of 7, its left child is 8 with size 3 and its right child is 26 with size 3, and the four leaves 3, 12, 23 and 31 each carry a size chip of 1. The annotation above the root reads the root size as 1 plus 3 plus 3 equals 7, and the legend fixes the shape as the plain binary search tree on the insert order 20, 8, 26, 3, 12, 23, 31." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE OS WITNESS — SEVEN KEYS, EVERY NODE CARRYING ITS SUBTREE SIZE</text>
  ${art}
</svg>`
}

export const blocks53a: Block[] = [
  {
    kind: 'heading',
    text: 'The contract holds: now teach the machinery to carry data',
  },
  {
    kind: 'para',
    text: 'Seats 5.1 and 5.2 built the search machinery and bought its guarantee, and this seat starts by spending what they earned. Seat 5.1 proved the binary-search-tree claims on a real register — hunt, insert, floor, ceiling — and named two questions it deferred: rank, how many keys come before a given key, and select, which key occupies a given position in the sorted order. Seat 5.2 diagnosed the disease that made those questions expensive (the sorted-insert chain, height $n - 1$) and delivered the cure proved: the red-black color contract holds every tree\'s height at most $2\\lg(n+1)$, with the witness running the proof at six recolors and zero rotations. The logarithm is CONTRACTED — every root-to-leaf walk is priced at a small constant times the perfect floor, on every update, forever. A tree that only answers "is this key present?" is a machine that can walk but cannot report; this seat teaches the same machinery to CARRY DATA.',
  },
  {
    kind: 'para',
    text: 'The idea is called augmentation, and it is one sentence with a strict reading: attach to every node one extra field that summarizes the subtree rooted at that node, and keep the field true under every structural change the tree undergoes. The strictness lives in two places. The field must summarize only the node\'s own subtree — nothing from the rest of the tree, nothing from the path above it — because that locality is what makes the field cheap to repair when the tree moves. And the field must be chosen to match a question you actually want answered, because a summary nobody queries is pure overhead. The next sections work the principle twice: a size field that turns the tree into an order-statistic machine, and a max-high field that turns it into an interval-overlap machine. Same principle, same maintenance law, two different powers.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The augmentation principle',
    text: 'A node field is an augmentation when its value at $x$ is a fixed function of $x$\'s own key and the same fields at $x$\'s two children — subtree size, max-high, subtree sums, subtree minima all qualify. A field that looks outside the subtree (a node\'s depth, which depends on everything above it; a global count stored at every node) does not, and no amount of cleverness makes it cheap under rotation. The pricing follows from the locality: an insertion or deletion changes the field only along one root-to-leaf path — $O(\\lg n)$ bumps under seat 5.2\'s height contract — and a rotation changes the field only at the two nodes whose subtrees actually moved — $O(1)$, always, by a three-pointer argument this seat walks in full. Choose the field to match the question; the maintenance law is the same for every subtree-local choice.',
  },
  {
    kind: 'para',
    text: 'It is worth seeing why locality fails for the near-miss field, because the failure mode teaches the design law better than the successes do. Store each node\'s depth and watch a rotation: promoting one child over one parent shifts the depth of every node in the rotated subtree, so a single rotation at the root costs $O(n)$ depth corrections and the whole augmentation idea dies. Store each node\'s subtree size and watch the same rotation: the node sets below everyone except the two moved nodes are unchanged, so two repairs suffice. The difference is the direction of dependence — depth depends on the ancestors, size depends on the descendants, and rotations disturb ancestry broadly while disturbing descent narrowly. Every field this seat installs depends downward, and that is not an accident but the whole trick.',
  },
  {
    kind: 'equation',
    latex: '\\text{size}(x) \\;=\\; \\text{size}(\\text{left}(x)) \\,+\\, \\text{size}(\\text{right}(x)) \\,+\\, 1 \\qquad \\text{with} \\qquad \\text{size}(\\text{empty}) \\;=\\; 0',
    note: 'The size recurrence: a node\'s size is one more than the sum of its children\'s sizes, and the empty subtree contributes 0. The field at x depends only on the fields at x\'s children — the subtree-locality the maintenance law stands on.',
  },
  {
    kind: 'figure',
    caption: 'The augmentation principle as a before/after strip: the plain node (key + two pointers) gains one blue size field holding the node count of its subtree. The recurrence size(x) = size(left) + size(right) + 1 shows the locality; the violet tag carries the maintenance law — one extra integer, O(1) under rotation, only the two moved nodes re-derive.',
    svg: alg53AugmentIdeaSvg(),
  },
  {
    kind: 'para',
    text: 'Maintenance under insertion comes first because it is the easier half. A new key enters by walking from the root to a leaf, and every node on that search path gains exactly one descendant: the new node. So the honest implementation bumps the size field of every node it passes on the way down — our witness walk does precisely that, adding one at 20, one at 8, one at 12 as the key 3 or the key 23 threads in — or, in a recursive version, re-derives each path node\'s size from its children on the way back up. Either way the bill is one unit of field work per path node: $O(h)$ per insertion, which seat 5.2\'s height contract turns into $O(\\lg n)$. The field never needs a separate pass, never needs a rebuild — it is paid for inside the walk the insert was making anyway.',
  },
  {
    kind: 'para',
    text: 'Maintenance under rotation is the half that makes or breaks the idea, because seat 5.2\'s guarantee is delivered BY rotations and an augmentation that broke under them would be useless in exactly the trees the contract protects. The claim, proved in full in the second half of this lesson: a rotation changes three child pointers, promotes one node over one another, and therefore changes subtree membership for exactly two nodes — the promoted child and the demoted parent. Two re-derivations, each a constant amount of arithmetic from the new children\'s fields, and every other size in the tree stays true untouched. The rotation that keeps the tree shallow also keeps the field honest, at a price of $O(1)$; insertion with the field installed therefore keeps its whole $O(\\lg n)$ bill, bumps plus rotations together.',
  },
  {
    kind: 'heading',
    text: 'The order-statistic tree: a red-black tree that knows its own sizes',
  },
  {
    kind: 'para',
    text: 'Install size as the field and the tree earns its name. An order-statistic tree is a balanced search tree — seat 5.2\'s red-black machinery underneath, unchanged — with a subtree size at every node, and it answers two questions a plain tree cannot. OS-SELECT($i$) returns the $i$-th smallest key in the tree, 1-indexed; OS-RANK($k$) returns the number of keys less than or equal to $k$, which for a stored key is exactly its 1-indexed position in the sorted order. On a plain BST both questions cost an in-order traversal — $\\Theta(n)$, every node touched, the sorted list walked until the position appears. With sizes installed, both questions become a single root-to-leaf path with a small constant of arithmetic at each step: the sizes are precisely the evidence the walk needs to decide, at every node, which side the answer lives on and how many keys to charge for the side it abandons.',
  },
  {
    kind: 'para',
    text: 'The witness register for the whole seat is seven keys inserted in the order 20, 8, 26, 3, 12, 23, 31. The plain BST on that order lands a remarkably clean shape: 20 takes the root, 8 falls left and 26 falls right, then 3 and 12 fill 8\'s two child slots and 23 and 31 fill 26\'s. The tree has height 2 — every leaf at the same depth — and the order is lucky enough that no rebalancing is needed to show it. That luck is honest and worth naming: real registers will not land this flat, which is exactly why seat 5.2\'s contract exists, and nothing in this seat\'s walks depends on the tree being perfect. What the walks depend on is the size field being true, and the field is maintained under rebalancing by the rotation law — so the witness shows the walks at their clearest while the guarantee covers the general case.',
  },
  {
    kind: 'figure',
    caption: 'The OS witness in its pinned shape with every size chip drawn: root 20 carries 7 (1 + 3 + 3), the two depth-1 nodes 8 and 26 carry 3 each, and the four leaves 3, 12, 23, 31 carry 1 each. The full size map is {20: 7, 8: 3, 26: 3, 3: 1, 12: 1, 23: 1, 31: 1}.',
    svg: alg53SizeTreeSvg(),
  },
  {
    kind: 'para',
    text: 'Read the map node by node and verify it from the recurrence, because every later walk trusts these seven integers. The root 20 counts itself plus its left subtree (3 nodes) plus its right subtree (3 nodes): $1 + 3 + 3 = 7$. Node 8 counts itself plus its two leaf children: $1 + 1 + 1 = 3$; node 26 does the same arithmetic over 23 and 31 and also carries 3. Each leaf — 3, 12, 23, 31 — counts only itself and carries 1. One reading of the map deserves underlining before the walks begin: a node\'s size tells you how much of the order lives at or below it, and the split between size(left) and size(right) tells you which side of the node each rank falls on. That split is the entire engine of select, and it is sitting in the fields already.',
  },
  {
    kind: 'table',
    caption: 'The witness size map, verified from the recurrence: every size re-derives from the two children\'s chips plus one for the node itself. The leaves anchor the arithmetic at 1, the depth-1 nodes sum to 3, and the root sums to 7 — the whole register.',
    head: ['node', 'left child (size)', 'right child (size)', 'the arithmetic', 'the size'],
    rows: [
      ['20 (root)', '8 (3)', '26 (3)', '1 + 3 + 3', '7'],
      ['8', '3 (1)', '12 (1)', '1 + 1 + 1', '3'],
      ['26', '23 (1)', '31 (1)', '1 + 1 + 1', '3'],
      ['3 (leaf)', '— (0)', '— (0)', '1 + 0 + 0', '1'],
      ['12 (leaf)', '— (0)', '— (0)', '1 + 0 + 0', '1'],
      ['23 (leaf)', '— (0)', '— (0)', '1 + 0 + 0', '1'],
      ['31 (leaf)', '— (0)', '— (0)', '1 + 0 + 0', '1'],
    ],
  },
  {
    kind: 'derivation',
    title: 'Why size(left) + 1 is a node\'s own position in its subtree',
    statement: 'In a binary search tree, the in-order walk of the subtree rooted at x emits x\'s left subtree first, then x itself, then x\'s right subtree — so the position of x inside its own subtree should be readable straight off the size field.',
    steps: [
      { label: 'Left first', explanation: 'Every node in x\'s left subtree carries a key smaller than x\'s key, so the in-order walk emits all of them before it can touch x — that is exactly size(left) keys emitted first.' },
      { label: 'Then x', explanation: 'The walk emits x next, and x\'s position inside its own subtree is therefore the count of what came before it plus one: size(left) + 1, counted 1-indexed.' },
      { label: 'Then the right', explanation: 'Every node in x\'s right subtree carries a key larger than x\'s, so they all follow x and none of them disturbs its position — the right subtree\'s size changes nothing about x\'s own rank.' },
      { label: 'Lift to the whole tree', explanation: 'For the root, the subtree IS the whole tree, so size(left) + 1 read at the root is the root\'s global rank; deeper nodes inherit the same local reading plus whatever the walk accumulates above them.' },
    ],
    result: 'A node\'s 1-indexed in-order position inside its own subtree is exactly size(left) + 1 — the single comparison OS-SELECT makes at every node it visits.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Installing the size field on the witness, insert by insert',
    steps: [
      'Insert 20 into the empty tree: the node is born with size 1, and the map reads 20 → 1.',
      'Insert 8: the search path is just the root, so 20 bumps to 2 and 8 is born with 1 — the map reads 20 → 2, 8 → 1.',
      'Insert 26: again the path is the root alone; 20 bumps to 3 and 26 is born with 1 — 20 → 3, 8 → 1, 26 → 1.',
      'Insert 3: the path is 20 then 8, so 20 bumps to 4, 8 bumps to 2, and 3 is born with 1 — the left spine now knows it holds two nodes below the root.',
      'Insert 12: the path is 20 then 8 again; 20 bumps to 5, 8 bumps to 3, 12 is born with 1 — node 8 now carries its final size 3 over children 3 and 12.',
      'Insert 23: the path is 20 then 26; 20 bumps to 6, 26 bumps to 2, 23 is born with 1 — the right subtree starts to fill.',
      'Insert 31: the path is 20 then 26; 20 bumps to 7, 26 bumps to 3, 31 is born with 1 — and the map reaches its final reading 20 → 7, 8 → 3, 26 → 3, 3 → 1, 12 → 1, 23 → 1, 31 → 1.',
      'Check the work: every insert bumped exactly the nodes on its search path — never anything else — so the field cost is one bump per path node, the $O(h)$ bill the cost law promises.',
    ],
    answer: 'The finished map reads 20 → 7, 8 → 3, 26 → 3, and 3, 12, 23, 31 → 1 — every node holds the exact node count of the subtree rooted at it.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Sizes are not heights and not depths',
    text: 'The three vertical readings of a tree are different animals, and confusing them breaks every rank argument downstream. On the witness, the leaf 3 carries size 1 (one node at or below it), height 0 (no edges below it), and depth 2 (two edges above it, from the root). The root 20 carries the LARGEST size in the tree (7 — everything is at or below it) and the SMALLEST depth (0). Size counts the subtree downward, height measures edges downward, depth counts edges upward, and only the downward-counting size is an augmentation in this seat\'s sense — depth depends on the ancestors and dies under rotation, as the near-miss paragraph showed. When the exercises ask for "size reads", the chip under the node is the whole answer: no path walk, no recursion — a field read.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'augmentation', def: 'A node field whose value at x is a fixed function of x\'s own key and the same fields at x\'s two children — subtree size and max-high are this seat\'s two instances. Locality is the point: subtree-local fields re-derive in O(1) under rotation and along one O(lg n) path per update, so they ride seat 5.2\'s rebalancing for free.' },
      { term: 'order-statistic tree', def: 'A balanced search tree (red-black underneath, unchanged) with a subtree size at every node. It answers OS-SELECT(i) — the i-th smallest key — and OS-RANK(k) — how many keys are at most k — each by a single root-to-leaf path, in O(lg n) under the height contract, where a plain tree pays Θ(n) for an in-order walk.' },
      { term: 'subtree size', def: 'The number of nodes at or below a node, maintained by size(x) = size(left) + size(right) + 1 with the empty subtree contributing 0. A leaf carries 1, the root carries n; size is neither height nor depth, and its downward dependence is what makes it rotation-proof.' },
    ],
  },
  {
    kind: 'para',
    text: 'The field is installed and the map is pinned: 20 carries 7, 8 and 26 carry 3, and the four leaves carry 1. What remains is to spend it. The next part walks OS-SELECT and OS-RANK step by step on this witness — the three-case comparison at every node, the size carries subtracted on right turns, the accumulator that rank drags along its path — then audits the rotation law on the witness itself, and finally installs the second augmentation, max-high, to turn the same machinery on intervals and their overlap queries. Every walk that follows is one path long, and the guarantee that prices those paths was contracted in seat 5.2.',
  },
]

// ---------------------------------------------------------------------------
// seat 53 part part-alg53-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 73 · algorithms ch.5 · seat 5.3 'Augmenting Structures:     */
/*  Order Statistics and Intervals' — part B: the select and rank      */
/*  walks on the OS witness (size carries as pinned), the rotation     */
/*  audit (two sizes re-derive, five untouched), and the interval      */
/*  tree (max-high augmentation, the four brute-forced overlap         */
/*  queries). DLD slate palette; raw '<' escaped as &lt; in SVG text.  */
/* ------------------------------------------------------------------ */

/* Body figure 3 — the select walks: the tree with the select(4) stop
   lit green at the root and the select(2) path dashed violet down to
   8, beside a chip panel carrying the two size-compare verdicts. */
function alg53SelectWalkSvg(): string {
  const nodes: { k: number; x: number; y: number; s: number }[] = [
    { k: 20, x: 270, y: 120, s: 7 },
    { k: 8, x: 150, y: 240, s: 3 },
    { k: 26, x: 400, y: 240, s: 3 },
    { k: 3, x: 80, y: 356, s: 1 },
    { k: 12, x: 225, y: 356, s: 1 },
    { k: 23, x: 330, y: 356, s: 1 },
    { k: 31, x: 470, y: 356, s: 1 },
  ]
  const edges: [number, number][] = [[20, 8], [20, 26], [8, 3], [8, 12], [26, 23], [26, 31]]
  let art = ''
  for (const [p, c] of edges) {
    const P = nodes.find(n => n.k === p)!
    const C = nodes.find(n => n.k === c)!
    art += `<line x1="${P.x}" y1="${P.y}" x2="${C.x}" y2="${C.y}" stroke="#94a3b8" stroke-width="1.5"/>`
  }
  // the select(2) path: root down-left to 8, dashed violet
  art += `<line x1="270" y1="120" x2="150" y2="240" stroke="#7c3aed" stroke-width="2.6" stroke-dasharray="6 4"/>`
  for (const n of nodes) {
    art += `<circle cx="${n.x}" cy="${n.y}" r="24" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    art += `<text x="${n.x}" y="${n.y + 5.5}" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">${n.k}</text>`
    art += `<rect x="${n.x - 26}" y="${n.y + 30}" width="52" height="22" rx="11" fill="#ffffff" stroke="#2563eb" stroke-width="1.3"/>`
    art += `<text x="${n.x}" y="${n.y + 45}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">s = ${n.s}</text>`
  }
  // select(4) stop: green double ring on the root
  art += `<circle cx="270" cy="120" r="30" fill="none" stroke="#059669" stroke-width="2.6"/>`
  // select(2) stop: violet ring on 8
  art += `<circle cx="150" cy="240" r="30" fill="none" stroke="#7c3aed" stroke-width="2.2"/>`
  // the verdict chip panel on the right
  art += `<rect x="560" y="66" width="440" height="128" rx="10" fill="#ffffff" stroke="#059669" stroke-width="1.6"/>`
  art += `<text x="580" y="94" font-size="13" font-weight="700" fill="#059669">select(4) — the walk stops at the root</text>`
  art += `<text x="580" y="120" font-size="12" fill="#334155">at 20: the left subtree carries size 3, so ranks 1-3 live left</text>`
  art += `<text x="580" y="142" font-size="12" fill="#334155">and rank 4 is the node itself: i = 4 = 3 + 1 → stop at 20</text>`
  art += `<text x="580" y="172" font-size="12.5" font-weight="700" fill="#1e293b">one node visited, one comparison made — select(4) = 20</text>`
  art += `<rect x="560" y="216" width="440" height="150" rx="10" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/>`
  art += `<text x="580" y="244" font-size="13" font-weight="700" fill="#7c3aed">select(2) — the verdict chip</text>`
  art += `<text x="580" y="270" font-size="12" fill="#334155">at 20: i = 2 is at most the left size 3 → descend left</text>`
  art += `<text x="580" y="292" font-size="12" fill="#334155">at 8: the left subtree carries 1 (node 3), and i = 2 = 1 + 1</text>`
  art += `<text x="580" y="314" font-size="12" fill="#334155">lands exactly on the stop case → the answer is 8 itself</text>`
  art += `<text x="580" y="346" font-size="12.5" font-weight="700" fill="#1e293b">two nodes visited, no subtraction needed — select(2) = 8</text>`
  art += `<text x="520" y="418" text-anchor="middle" font-size="11.5" fill="#64748b">green ring: the select(4) stop at the root · violet dashed: the select(2) path ending at 8 · blue chips: the size carries read at each stop</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 450" role="img" aria-label="The select walks on the OS witness tree. The select(4) walk stops immediately at the root 20, ringed in green, because the left subtree carries size 3 and the rank 4 equals 3 plus 1. The select(2) walk is drawn as a violet dashed path from the root to node 8, ringed in violet: at the root the rank 2 fits inside the left size 3, and at 8 the left subtree carries 1 so the rank 2 equals 1 plus 1, the stop case. The chip panels state both verdicts: select(4) equals 20 with one node visited, select(2) equals 8 with two nodes visited." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE SELECT WALKS — THE SIZE COMPARE DECIDES AT EVERY NODE</text>
  ${art}
</svg>`
}

/* Body figure 4 — the rank(23) walk: the accumulator chips drawn
   along the path (0 + 3 + 1 at the root going right; + 0 + 1 at 23). */
function alg53RankWalkSvg(): string {
  const nodes: { k: number; x: number; y: number; s: number }[] = [
    { k: 20, x: 270, y: 120, s: 7 },
    { k: 8, x: 150, y: 240, s: 3 },
    { k: 26, x: 400, y: 240, s: 3 },
    { k: 3, x: 80, y: 356, s: 1 },
    { k: 12, x: 225, y: 356, s: 1 },
    { k: 23, x: 330, y: 356, s: 1 },
    { k: 31, x: 470, y: 356, s: 1 },
  ]
  const edges: [number, number][] = [[20, 8], [20, 26], [8, 3], [8, 12], [26, 23], [26, 31]]
  let art = ''
  for (const [p, c] of edges) {
    const P = nodes.find(n => n.k === p)!
    const C = nodes.find(n => n.k === c)!
    art += `<line x1="${P.x}" y1="${P.y}" x2="${C.x}" y2="${C.y}" stroke="#94a3b8" stroke-width="1.5"/>`
  }
  // the rank(23) path: 20 -> 26 (right), 26 -> 23 (left)
  art += `<line x1="270" y1="120" x2="400" y2="240" stroke="#7c3aed" stroke-width="2.6"/>`
  art += `<line x1="400" y1="240" x2="330" y2="356" stroke="#7c3aed" stroke-width="2.6"/>`
  for (const n of nodes) {
    art += `<circle cx="${n.x}" cy="${n.y}" r="24" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    art += `<text x="${n.x}" y="${n.y + 5.5}" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">${n.k}</text>`
    art += `<rect x="${n.x - 26}" y="${n.y + 30}" width="52" height="22" rx="11" fill="#ffffff" stroke="#2563eb" stroke-width="1.3"/>`
    art += `<text x="${n.x}" y="${n.y + 45}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">s = ${n.s}</text>`
  }
  // accumulator chip at the root (step right)
  art += `<rect x="310" y="76" width="212" height="44" rx="9" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/>`
  art += `<text x="416" y="94" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed">at 20: 23 exceeds 20 → go right</text>`
  art += `<text x="416" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">acc = 0 + 3 + 1 = 4</text>`
  // chip at 26 (step left, add nothing)
  art += `<rect x="446" y="196" width="204" height="44" rx="9" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/>`
  art += `<text x="548" y="214" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">at 26: 23 sits left of 26</text>`
  art += `<text x="548" y="232" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">add nothing → acc stays 4</text>`
  // chip at 23 (the stop)
  art += `<circle cx="330" cy="356" r="30" fill="none" stroke="#059669" stroke-width="2.6"/>`
  art += `<rect x="376" y="316" width="212" height="44" rx="9" fill="#ffffff" stroke="#059669" stroke-width="1.6"/>`
  art += `<text x="482" y="334" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">at 23: the keys match → stop</text>`
  art += `<text x="482" y="352" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">acc = 4 + 0 + 1 = 5</text>`
  // verdict panel
  art += `<rect x="700" y="66" width="320" height="112" rx="10" fill="#ffffff" stroke="#059669" stroke-width="1.6"/>`
  art += `<text x="720" y="94" font-size="13" font-weight="700" fill="#059669">rank(23) = 5</text>`
  art += `<text x="720" y="118" font-size="12" fill="#334155">five keys are at most 23: 3, 8, 12, 20, 23 —</text>`
  art += `<text x="720" y="138" font-size="12" fill="#334155">the four the walk charged (3 + 1 at the root,</text>`
  art += `<text x="720" y="158" font-size="12" fill="#334155">then 1 at 23) plus nothing for the left turn at 26</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 450" role="img" aria-label="The rank(23) walk on the OS witness tree with the accumulator drawn as chips along the violet path. At the root 20 the key 23 exceeds 20, so the walk adds the left subtree size 3 plus 1 for the root itself and the accumulator reads 4 while going right. At 26 the key 23 sits left, so nothing is added and the accumulator stays 4 while the path turns left. At 23 the keys match, the walk adds the empty left subtree plus 1, and the accumulator lands on 5, ringed green: rank(23) equals 5, the five keys 3, 8, 12, 20 and 23." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE RANK WALK — THE ACCUMULATOR CHARGES ONLY RIGHT TURNS</text>
  ${art}
</svg>`
}

/* Body figure 5 — the interval tree on low keys with the max-high
   augmentation stamped at every node, and the six witness intervals
   drawn as horizontal bars in a true-to-scale lane above. */
function alg53IntervalTreeSvg(): string {
  const ivs: { lo: number; hi: number; y: number; label: string }[] = [
    { lo: 1, hi: 6, y: 60, label: '[1, 6]' },
    { lo: 4, hi: 9, y: 88, label: '[4, 9]' },
    { lo: 8, hi: 12, y: 116, label: '[8, 12]' },
    { lo: 11, hi: 15, y: 144, label: '[11, 15]' },
    { lo: 16, hi: 21, y: 172, label: '[16, 21]' },
    { lo: 19, hi: 24, y: 200, label: '[19, 24]' },
  ]
  const X = (v: number) => 150 + v * 30
  const nodes: { k: number; x: number; y: number; m: number }[] = [
    { k: 8, x: 470, y: 330, m: 24 },
    { k: 4, x: 300, y: 442, m: 9 },
    { k: 1, x: 205, y: 534, m: 6 },
    { k: 16, x: 660, y: 442, m: 24 },
    { k: 11, x: 570, y: 534, m: 15 },
    { k: 19, x: 750, y: 534, m: 24 },
  ]
  const edges: [number, number][] = [[8, 4], [8, 16], [4, 1], [16, 11], [16, 19]]
  let art = ''
  // the bar lane, true to scale (lows 1..19, highs 6..24, axis 0..26)
  for (const iv of ivs) {
    const x = X(iv.lo), w = 30 * (iv.hi - iv.lo)
    art += `<rect x="${x}" y="${iv.y}" width="${w}" height="20" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`
    art += `<text x="${x + w + 10}" y="${iv.y + 15}" font-size="11.5" font-weight="700" fill="#334155">${iv.label}</text>`
    art += `<text x="${X(iv.lo) - 8}" y="${iv.y + 15}" text-anchor="end" font-size="10.5" fill="#64748b">lo ${iv.lo}</text>`
  }
  for (const t of [0, 5, 10, 15, 20, 25]) {
    art += `<line x1="${X(t)}" y1="228" x2="${X(t)}" y2="236" stroke="#94a3b8" stroke-width="1.3"/>`
    art += `<text x="${X(t)}" y="252" text-anchor="middle" font-size="10.5" fill="#64748b">${t}</text>`
  }
  art += `<line x1="${X(0)}" y1="228" x2="${X(26)}" y2="228" stroke="#94a3b8" stroke-width="1.3"/>`
  art += `<text x="${X(0)}" y="40" font-size="11.5" fill="#334155">the six witness intervals, drawn true to scale — lows 1 to 19, highs 6 to 24, max high over all = 24</text>`
  // the tree on lows with max-high chips
  for (const [p, c] of edges) {
    const P = nodes.find(n => n.k === p)!
    const C = nodes.find(n => n.k === c)!
    art += `<line x1="${P.x}" y1="${P.y}" x2="${C.x}" y2="${C.y}" stroke="#94a3b8" stroke-width="1.5"/>`
  }
  for (const n of nodes) {
    art += `<circle cx="${n.x}" cy="${n.y}" r="24" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    art += `<text x="${n.x}" y="${n.y + 5.5}" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">${n.k}</text>`
    art += `<rect x="${n.x + 28}" y="${n.y - 12}" width="86" height="24" rx="12" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/>`
    art += `<text x="${n.x + 71}" y="${n.y + 4}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">max ${n.m}</text>`
  }
  art += `<text x="470" y="290" text-anchor="middle" font-size="11.5" fill="#334155">the tree is keyed on the low endpoint; the blue chip stamps the max-high of the whole subtree</text>`
  art += `<text x="470" y="586" text-anchor="middle" font-size="11.5" fill="#64748b">low-key in-order: 1, 4, 8, 11, 16, 19 · the root's stamp 24 is the global max-high, and 16 re-derives max(21, 15, 24) = 24 over children 11 and 19</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 610" role="img" aria-label="The interval witness in two aligned views. Above, the six intervals 1 to 6, 4 to 9, 8 to 12, 11 to 15, 16 to 21 and 19 to 24 are drawn as horizontal bars true to scale on an axis from 0 to 26, with lows from 1 to 19 and highs from 6 to 24 and the maximum high over all equal to 24. Below, the interval tree is keyed on the low endpoints in a balanced arrangement rooted at 8 with children 4 and 16, node 4 holding left child 1, and node 16 holding children 11 and 19. Every node carries a blue max-high chip: node 1 stamps 6, node 4 stamps 9, node 11 stamps 15, node 19 stamps 24, node 16 re-derives max of 21, 15 and 24 to stamp 24, and the root 8 stamps 24, the global maximum." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE INTERVAL WITNESS — KEYED ON LOWS, STAMPED WITH SUBTREE MAX-HIGH</text>
  ${art}
</svg>`
}

/* Body figure 6 — the [13, 18] overlap query as a shaded band over the
   six true-to-scale bars, with the two hits [11, 15] and [16, 21]
   highlighted and the misses greyed. */
function alg53OverlapQuerySvg(): string {
  const ivs: { lo: number; hi: number; y: number; label: string; hit: boolean }[] = [
    { lo: 1, hi: 6, y: 78, label: '[1, 6]', hit: false },
    { lo: 4, hi: 9, y: 106, label: '[4, 9]', hit: false },
    { lo: 8, hi: 12, y: 134, label: '[8, 12]', hit: false },
    { lo: 11, hi: 15, y: 162, label: '[11, 15]', hit: true },
    { lo: 16, hi: 21, y: 190, label: '[16, 21]', hit: true },
    { lo: 19, hi: 24, y: 218, label: '[19, 24]', hit: false },
  ]
  const X = (v: number) => 150 + v * 30
  let art = ''
  // the query band [13, 18]
  art += `<rect x="${X(13)}" y="58" width="${X(18) - X(13)}" height="196" fill="#7c3aed" fill-opacity="0.14"/>`
  art += `<line x1="${X(13)}" y1="52" x2="${X(13)}" y2="260" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="5 4"/>`
  art += `<line x1="${X(18)}" y1="52" x2="${X(18)}" y2="260" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="5 4"/>`
  art += `<text x="${(X(13) + X(18)) / 2}" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">query [13, 18]</text>`
  // the bars, hits lit green, misses greyed
  for (const iv of ivs) {
    const x = X(iv.lo), w = 30 * (iv.hi - iv.lo)
    const stroke = iv.hit ? '#059669' : '#94a3b8'
    const label = iv.hit ? '#059669' : '#64748b'
    art += `<rect x="${x}" y="${iv.y}" width="${w}" height="20" rx="4" fill="${iv.hit ? '#ffffff' : '#e2e8f0'}" stroke="${stroke}" stroke-width="${iv.hit ? 2.4 : 1.3}"/>`
    art += `<text x="${x + w + 10}" y="${iv.y + 15}" font-size="11.5" font-weight="700" fill="${label}">${iv.label}${iv.hit ? '  — hit' : ''}</text>`
  }
  // the axis
  art += `<line x1="${X(0)}" y1="246" x2="${X(26)}" y2="246" stroke="#94a3b8" stroke-width="1.3"/>`
  for (const t of [0, 5, 10, 13, 18, 20, 25]) {
    art += `<line x1="${X(t)}" y1="246" x2="${X(t)}" y2="254" stroke="#94a3b8" stroke-width="1.3"/>`
    art += `<text x="${X(t)}" y="270" text-anchor="middle" font-size="10.5" fill="#64748b">${t}</text>`
  }
  art += `<text x="520" y="304" text-anchor="middle" font-size="11.5" fill="#334155">[11, 15] and [16, 21] pierce the window — the walk reports both · [4, 9] and [8, 12] stop short of 13 · [19, 24] starts at 19 · [1, 6] ends at 6</text>`
  art += `<text x="520" y="332" text-anchor="middle" font-size="11.5" fill="#64748b">the walk touched 8, 16, 11 and 19 — the subtree rooted at 4 was pruned whole by its max-high stamp 9, which never reaches the query low 13</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 360" role="img" aria-label="The overlap query [13, 18] drawn as a shaded violet band with dashed edges at 13 and 18 over the six witness bars, true to scale. The bars 11 to 15 and 16 to 21 pierce the window and are outlined green and marked as hits. The bars 4 to 9 and 8 to 12 stop short of 13, the bar 19 to 24 starts after the window closes at 18, and the bar 1 to 6 ends at 6, so all four are greyed as misses. The walk touched nodes 8, 16, 11 and 19 and pruned the subtree rooted at 4 whole, because its max-high stamp 9 never reaches the query low 13." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE [13, 18] QUERY AS A BAND — TWO HITS, FOUR MISSES</text>
  ${art}
</svg>`
}

export const blocks53b: Block[] = [
  {
    kind: 'heading',
    text: 'select: the i-th smallest, read off the sizes',
  },
  {
    kind: 'para',
    text: 'OS-SELECT($i$) asks for the $i$-th smallest key in the tree, counted from 1, and the size field answers it without ever building the sorted order. Stand at a node $x$ and read its left subtree\'s size $s$: the subtree under $x$ splits cleanly into $s$ keys smaller than $x$, the key $x$ itself, and everything larger. So the rank $i$ has exactly three possible relationships to what $x$ can see. If $i = s + 1$, the walk is finished — $x$ is itself the $i$-th smallest of its own subtree, and at the root that is the global answer. If $i \\le s$, the answer hides somewhere in the left subtree, and the walk descends left with $i$ unchanged, because ranks inside the left subtree are counted from its own left edge. Only if $i$ exceeds $s + 1$ does the walk go right, and going right means shedding evidence: the $s$ keys of the left subtree and the node $x$ itself are all smaller than everything on the right, so the walk subtracts $s + 1$ from $i$ and asks the right subtree for rank $i - (s + 1)$ of itself.',
  },
  {
    kind: 'derivation',
    title: 'OS-SELECT: the three cases at every visited node',
    statement: 'At a node x whose left subtree carries size s, an OS-SELECT walk carrying rank i compares i with s + 1 and takes exactly one of three actions.',
    steps: [
      { label: 'Case i = s + 1 — stop', explanation: 'The left subtree holds exactly the s keys smaller than x, so x is the (s + 1)-th smallest of its subtree; at the root of the walk this is the global i-th smallest, and the walk returns x.' },
      { label: 'Case i at most s — descend left', explanation: 'The target rank lies among the s smaller keys, so the walk recurses into the left subtree with i unchanged — the left subtree counts its ranks from its own smallest key, so no subtraction is due.' },
      { label: 'Case i beyond s + 1 — descend right, subtract', explanation: 'The first s + 1 ranks of x\'s subtree are spent on the left subtree and x itself, so the walk enters the right subtree carrying i − (s + 1): the target rank counted from the right subtree\'s own left edge.' },
    ],
    result: 'Every step consumes O(1) work, and the walk touches one root-to-leaf path — so OS-SELECT costs O(h), which seat 5.2\'s height contract turns into O(lg n).',
  },
  {
    kind: 'para',
    text: 'Run the walk on the witness for select(4) and watch how little it does. At the root 20 the left subtree carries size 3, so ranks 1 through 3 are committed to the left of the tree and the walk compares $i = 4$ with $s + 1 = 4$: equal — the stop case fires on the first node visited, and select(4) = 20, the root itself. No descent, no subtraction, no second comparison: the root\'s chip alone decided that the 4th smallest of seven keys is the key sitting on top of them. That is the pinned verdict of the witness, and it shows the field\'s payoff in its purest form — one size read answered a question that a plain tree would have charged a full $\\Theta(n)$ in-order walk to settle.',
  },
  {
    kind: 'figure',
    caption: 'The select walks on the witness: select(4) stops at the root in one comparison (left size 3, i = 4 = 3 + 1 — the green ring), and select(2) follows the violet dashed path to 8, where left size 1 makes i = 2 = 1 + 1 the stop case. The chip panels carry both pinned verdicts.',
    svg: alg53SelectWalkSvg(),
  },
  {
    kind: 'para',
    text: 'select(2) exercises the other two cases in one breath, and it carries a trap worth naming out loud. At the root the left subtree carries size 3 and $i = 2$ fits inside it, so the walk descends left with $i$ unchanged — no subtraction, because the left subtree counts ranks from its own edge. At 8 the left subtree carries size 1 (the leaf 3), and now $i = 2 = 1 + 1$: the stop case fires again, and the answer is 8 itself — the 2nd smallest of the subtree 8 roots is the node 8, because exactly one key (the leaf 3) sits smaller beneath it. The trap is the reflex to subtract on every step: the carry $i - (s + 1)$ is charged ONLY on right turns, where the walk discards whole keys it will never see again; a left turn discards nothing, because the abandoned right subtree held only keys too large to matter. A walk that subtracts on left turns drifts off the ranks and lands on garbage — the stop case $i = s + 1$ and the left case $i \\le s$ are the two guards that keep the arithmetic honest.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Two select walks with the size carries, step by step',
    steps: [
      'select(4), step 1: enter at the root 20, whose left subtree carries size 3; compare $i = 4$ with $3 + 1 = 4$ — equal, so the stop case returns the root, and select(4) = 20 with a single node visited.',
      'select(2), step 1: enter at the root with $i = 2$; the left size is 3 and $2 \\le 3$, so the walk descends left with $i$ unchanged — nothing is subtracted on a left turn.',
      'select(2), step 2: at node 8 the left subtree carries size 1 (the leaf 3); $i = 2 = 1 + 1$ hits the stop case exactly, so the walk returns 8 — select(2) = 8, two nodes visited.',
      'Cross-check both against the in-order list 3, 8, 12, 20, 23, 26, 31: the 4th entry is 20 and the 2nd is 8 — the size carries agree with the brute reading.',
      'Count the work: one and two nodes visited respectively, each with one size comparison — against the $\\Theta(n)$ in-order walk a plain tree charges, and the gap only widens as $n$ grows.',
    ],
    answer: 'select(4) = 20 — the root, decided by one comparison; select(2) = 8 — one left turn and the i = size(left) + 1 stop at 8.',
  },
  {
    kind: 'para',
    text: 'The cost reading deserves its own sentence. Both walks touched a single path — the root for select(4), the root and 8 for select(2) — and every path node did a constant amount of work: one chip read, one comparison, at most one subtraction. The deepest possible path in a red-black tree is bounded by seat 5.2\'s contract, $2\\lg(n+1)$ levels, so the worst case is priced at a small constant times $\\lg n$. Without the field, the honest alternative is the in-order traversal: emit the sorted order until position $i$ appears — $\\Theta(n)$ always, even when $i = 1$, because the plain tree simply does not know how many keys lurk in a subtree until it visits them all. The augmentation\'s entire value is that one integer per node converts a walk that must see everything into a walk that sees one path.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The order-statistic cost law',
    text: 'OS-SELECT($i$) and OS-RANK($k$) each touch one root-to-leaf path and do O(1) work per node, so both cost O(h) — and by seat 5.2\'s red-black contract, $h \\le 2\\lg(n+1)$, so both are $O(\\lg n)$ on the trees the guarantee protects. The contrast is the point: on a plain BST the same questions cost Θ(n) via an in-order walk. This is also the sentence that closes the loop the seat opened with: the augmentation is worth installing precisely BECAUSE the logarithm was contracted first — a size field on an unbalanced chain would still answer, but the walks would cost O(n), and the field would have bought nothing.',
  },
  {
    kind: 'heading',
    text: 'rank: count the keys that come before',
  },
  {
    kind: 'para',
    text: 'OS-RANK($k$) is select\'s inverse question: how many keys are less than or equal to $k$ — which, for a key the tree stores, is exactly its 1-indexed position in the sorted order. The walk again descends one path, but now it drags an accumulator, and the accumulator\'s law mirrors select\'s three cases. At a node $x$: if $k$ is larger than $x$\'s key, the whole left subtree and the node itself rank before $k$, so the walk adds $\\text{size}(\\text{left}) + 1$ to the accumulator and descends right — a right turn is charged. If $k$ is smaller, the walk descends left and adds nothing, because everything abandoned on the left turn is larger than $k$ and belongs after it. If $k$ equals $x$\'s key, the walk adds $\\text{size}(\\text{left}) + 1$ — the node\'s own local rank inside its subtree — and stops: the accumulator now counts every key at most $k$, exactly the rank.',
  },
  {
    kind: 'figure',
    caption: 'The rank(23) walk with the accumulator drawn as chips along the violet path: at the root a right turn charges 3 + 1 (acc = 4), at 26 a left turn charges nothing, at 23 the match adds 0 + 1 and the walk stops — rank(23) = 5, the keys 3, 8, 12, 20, 23.',
    svg: alg53RankWalkSvg(),
  },
  {
    kind: 'para',
    text: 'Walk rank(23) on the witness and watch the accumulator breathe. Enter at the root with the accumulator at 0: 23 exceeds 20, so the walk charges the root\'s left subtree plus the root itself — $3 + 1 = 4$ — and descends right. At 26, 23 is smaller, so the walk turns left and adds nothing — the keys abandoned on that left turn (31 and everything right of 26) are all larger than 23 and must not be counted. At 23 the keys match, so the walk adds 23\'s own left contribution, $0 + 1$, and stops. The accumulator reads $0 + 4 + 1 = 5$: rank(23) = 5, and the honest check is the set — exactly the five keys 3, 8, 12, 20, 23 are at most 23. The walk touched three nodes and made two charges; rank(12), which the exercise ladder traces in full, turns left at the root for free, charges $2$ at 8 and $1$ at 12, and lands on 3.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Two rank walks with the accumulator, step by step',
    steps: [
      'rank(23), step 1: at the root 20 with acc = 0, the key 23 exceeds 20 — add size(8) + 1 = 3 + 1 = 4 and descend right; the four keys 3, 8, 12, 20 are now correctly charged.',
      'rank(23), step 2: at 26 the key 23 is smaller — descend left and add nothing, because everything in 26\'s right subtree exceeds 23.',
      'rank(23), step 3: at 23 the keys match — add size(left) + 1 = 0 + 1 and stop; the accumulator reads 5, and rank(23) = 5.',
      'rank(31), step 1: at the root, 31 exceeds 20 — add 3 + 1 = 4 and go right; at 26, 31 exceeds 26 — add size(23) + 1 = 1 + 1 = 2 (acc = 6) and go right.',
      'rank(31), step 2: at 31 the keys match — add 0 + 1 and stop; the accumulator reads 7, and rank(31) = 7, the largest rank in the tree, as the rightmost key must carry.',
      'Check both against the in-order list 3, 8, 12, 20, 23, 26, 31: positions 5 and 7 are exactly 23 and 31 — the accumulators never double-count a left turn.',
    ],
    answer: 'rank(23) = 5 (charges 4 at the root, 1 at 23) and rank(31) = 7 (charges 4 at the root, 2 at 26, 1 at 31) — one path each, right turns charged, left turns free.',
  },
  {
    kind: 'para',
    text: 'Select and rank are inverses, and the witness says so numerically: select(5) = 23 and rank(23) = 5; select(7) = 31 and rank(31) = 7. Feed rank\'s answer to select and you return to the key you started with — $\\text{select}(\\text{rank}(k)) = k$ for every stored key — because both walks read the same size chips and measure the same in-order order from two directions. This is also where seat 5.1\'s deferred claims are finally delivered: seat 5.1 named rank and select as things a symbol table ought to answer and priced them honestly on a sorted array, but the BST of that seat could not answer them without an in-order walk. The size field is the missing piece — the same machinery, one integer deeper, and both claims land at $O(\\lg n)$ under the contract.',
  },
  {
    kind: 'heading',
    text: 'The rotation audit: two sizes re-derive, five are untouched',
  },
  {
    kind: 'para',
    text: 'Every walk so far trusted the chips absolutely, and the audit asks the question a skeptical reader must ask: what keeps them true while seat 5.2\'s insertion fixup is rotating the tree underneath them? A stale size is not a cosmetic error — it is a lie the walks will believe, and the exercise ladder constructs the failure explicitly: skip the bumps on ONE insert and select returns a wrong key with no crash, no warning, nothing but a quietly false rank. So the field\'s maintenance law is not bookkeeping hygiene; it is the correctness argument for everything the walks do. The law has two halves — the path bumps already walked in part A\'s illustration, and the rotation re-derivation, which is the half worth proving because rotations are exactly where intuition expects the field to break.',
  },
  {
    kind: 'para',
    text: 'Take a right rotation at $x$, the move that lifts $x$\'s left child $y$ over it, and count what actually moves. Three child pointers change: $x$\'s left slot takes $y$\'s old right subtree, $y$\'s right slot takes $x$, and $x$\'s parent\'s link switches from $x$ to $y$. Everything else — every node outside the pair, every subtree that was not $y$\'s old right child — keeps exactly the same node set it had before. So the size consequences are exactly two. The promoted $y$ now roots the subtree $x$ used to root: its size re-derives as the OLD $\\text{size}(x)$, a single field copy. The demoted $x$ re-derives from its new children: its left is $y$\'s old right subtree, its right is unchanged, so $\\text{size}(x) = \\text{size}(\\text{new left}) + \\text{size}(\\text{right}) + 1$. A left rotation is the mirror image with the same bill. Two re-derivations, each O(1), and no other size in the tree is even touched.',
  },
  {
    kind: 'derivation',
    title: 'The O(1) rotation re-derivation',
    statement: 'A rotation promotes one child over one parent and changes exactly three child pointers; no node outside the pair changes subtree membership — so only two size fields can become false, and both re-derive locally.',
    steps: [
      { label: 'Count the pointer changes', explanation: 'A right rotation at x lifts y = x.left: x\'s left slot takes y\'s old right subtree, y\'s right slot takes x, and x\'s parent\'s link switches to y — three writes, all within the pair\'s immediate links.' },
      { label: 'The promoted child inherits wholesale', explanation: 'y\'s new subtree is precisely x\'s old subtree — the same node set with a new root — so y\'s size re-derives as the old size(x); no arithmetic beyond the copy.' },
      { label: 'The demoted parent re-derives from children', explanation: 'x\'s new subtree is itself, plus the borrowed y-right subtree on its left, plus its old right subtree: size(x) = size(new left) + size(right) + 1 — one recurrence application, O(1).' },
      { label: 'Everyone else is untouched', explanation: 'Any node outside {x, y} keeps exactly its old children\'s subtrees, so its stored size was true before and is true after — the audit never needs to look at it.' },
    ],
    result: 'Every rotation re-derives exactly two size fields — the promoted child and the demoted parent — in O(1); insertion fixup with the field installed keeps its full O(lg n) bill, bumps and rotations together.',
  },
  {
    kind: 'para',
    text: 'Instantiate the audit on the witness and the O(1) claim becomes visible arithmetic. Rotate the root 20 right: 8 is promoted and takes the root, 20 becomes 8\'s right child, and 8\'s old right subtree — the leaf 12 — slides under 20 as its new left child. Two chips re-derive. Node 8 inherits the entire tree: its size becomes 7, the old root\'s chip, copied. Node 20 re-derives from its new children: itself, plus 12 (size 1), plus its untouched right subtree 26 (size 3) — $1 + 1 + 3 = 5$. And five chips stay exactly as they were: 3 carries 1, 12 carries 1, 23 carries 1, 26 carries 3, 31 carries 1. Seven sizes in the tree, two re-derived, five untouched — that ratio is the O(1) law stated as a witness, and the in-order sequence 3, 8, 12, 20, 23, 26, 31 is identical before and after, which is the rotation\'s own contract from seat 5.2.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The design law, stated twice',
    text: 'A field survives rebalancing for free exactly when it re-derives from the two children — the audit\'s two-node bill is the general price for ANY field with that locality, not a special favor to sizes. Subtree sums ride rotations at the same O(1); minima and maxima ride at the same O(1); the seat\'s second augmentation, max-high, is the same law wearing different clothes. The negative space matters as much: a field that depends on ancestors (depth) or on global structure (the tree\'s total count stored per node as a path-independent copy) fails the audit, and no cleverness rescues it. When you design an augmentation, write the recurrence FIRST and check that it reads only x\'s own key and the two children\'s fields — everything else about maintenance then follows from this audit.',
  },
  {
    kind: 'heading',
    text: 'The second augmentation: interval trees',
  },
  {
    kind: 'para',
    text: 'Now change what the tree stores. Let each key be an interval $[a, b]$ — a span with a low endpoint $a$ and a high endpoint $b$ — and change the question with it: given a query interval $[q_l, q_h]$, which stored intervals overlap it, meaning which share at least one point with it? Calendars, booking systems, genome spans, version ranges — wherever data comes as spans rather than points, this is the question, and none of the machinery so far can even pose it: a BST orders POINTS, and an interval is not a point. The interval tree\'s answer is a two-part trick that reuses everything this seat owns. Key the tree on the LOW endpoint, so the BST ordering is restored — the lows 1, 4, 8, 11, 16, 19 order the witness. Then augment with the field the overlap question actually needs: the max-high of each subtree, the largest $b$ anywhere at or below the node.',
  },
  {
    kind: 'formula',
    name: 'the overlap predicate',
    latex: '[a,\\, b] \\text{ and } [c,\\, d] \\text{ overlap} \\;\\Longleftrightarrow\\; a \\le d \\;\\text{ and }\\; c \\le b',
    note: 'Two intervals overlap exactly when neither begins after the other ends. Applied to a query [ql, qh], a stored interval [a, b] overlaps it when a ≤ qh and ql ≤ b — the two comparisons every visited node makes.',
  },
  {
    kind: 'para',
    text: 'The max-high field has the same locality that made sizes honest: at node $x$ it is the maximum of $x$\'s own high and the two children\'s max-highs, with the empty subtree contributing nothing. That is a recurrence over children, so the rotation audit applies unchanged — two re-derivations per rotation, five untouched on the witness-style trees, O(1). Insertion maintenance is the same one-path bump pattern re-derived bottom-up along the search path. Nothing about the red-black machinery from seat 5.2 changes; the augmentation principle\'s whole promise is that the SAME structural maintenance carries ANY subtree-local field, and max-high is the demonstration that the promise was not special to sizes.',
  },
  {
    kind: 'equation',
    latex: '\\text{maxhigh}(x) \\;=\\; \\max\\big(\\text{high}(x),\\; \\text{maxhigh}(\\text{left}(x)),\\; \\text{maxhigh}(\\text{right}(x))\\big) \\qquad \\text{with} \\qquad \\text{maxhigh}(\\text{empty}) \\;=\\; 0',
    note: 'The max-high recurrence: a subtree\'s stamp is the largest high anywhere inside it. Re-derivable from the two children\'s stamps plus the node\'s own high — the locality the rotation audit prices at two O(1) re-derivations.',
  },
  {
    kind: 'para',
    text: 'The interval witness is six intervals of our own: $[4, 9]$, $[1, 6]$, $[16, 21]$, $[8, 12]$, $[19, 24]$, $[11, 15]$. Ordered by low key they read 1, 4, 8, 11, 16, 19, and the tree is drawn balanced over those lows: root 8, left child 4 (holding left child 1), right child 16 (holding children 11 and 19) — height 2, the shape seat 5.2\'s contract aims every tree at, and any balanced arrangement over the same lows carries the same stamps\' logic and answers every query the same way. The stamps re-derive upward from the leaves: node 1 carries 6 (its own high alone), node 4 carries $\\max(9, 6) = 9$, leaf 11 carries 15, leaf 19 carries 24, node 16 re-derives $\\max(21, 15, 24) = 24$ — its own high 21 loses to the 24 stamped by its right child — and the root 8 re-derives $\\max(12, 9, 24) = 24$. The root\'s stamp equals 24, which is also the largest high in the whole set, as it must be: the root\'s subtree is everything.',
  },
  {
    kind: 'figure',
    caption: 'The interval witness in two aligned views: the six bars true to scale on an axis 0..26 (lows 1..19, highs 6..24, max high 24), and the tree keyed on lows — root 8 with children 4 and 16, 4 holding 1, 16 holding 11 and 19 — with every node\'s max-high chip stamped: 1 → 6, 4 → 9, 11 → 15, 19 → 24, 16 → 24, 8 → 24.',
    svg: alg53IntervalTreeSvg(),
  },
  {
    kind: 'para',
    text: 'The walk law is the augmentation\'s payoff, and it is one sentence with a proof inside it: at a node, if the left subtree\'s max-high is at least the query low, descend left FIRST — an overlap may hide there; otherwise the left subtree is provably clean and the walk goes right. The proof is the stamp\'s meaning: max-high is the largest $b$ in the subtree, so if even the largest high fails to reach the query\'s low, every interval inside begins before it could touch the window and none can overlap — the whole subtree is dismissed without entering. Descending left first is the safe order precisely because a left subtree\'s lows are all smaller: its intervals START earlier, so they are the ones that could straddle the query\'s left edge. After the left returns, the node itself is tested with the overlap predicate and reported on a hit, and the walk enters the right subtree — which the same stamp argument can also dismiss outright when its max-high falls below the query low.',
  },
  {
    kind: 'para',
    text: 'Walk the pinned query $[13, 18]$ on the witness and count what the stamps save. At the root 8: the node\'s interval $[8, 12]$ does not overlap (12 falls short of 13), and the left subtree stamps 9 — below the query low 13 — so the walk skips the whole subtree rooted at 4 without entering it: both $[4, 9]$ and $[1, 6]$ are dismissed by one integer. Right to 16: $[16, 21]$ overlaps ($16 \\le 18$ and $13 \\le 21$) — report it; the left child stamps 15, which reaches 13, so the walk descends left first as the law demands. At 11: $[11, 15]$ overlaps ($15 \\ge 13$ and $11 \\le 18$) — report it; no children, climb back. Last, right to 19: $[19, 24]$ begins after the window closes ($19$ exceeds $18$) — no overlap, no children, walk ends. Reported: $\\{[11, 15], [16, 21]\\}$ — the brute-forced answer exactly — from a walk that touched 8, 16, 11, 19 and never looked inside the pruned pair.',
  },
  {
    kind: 'figure',
    caption: 'The [13, 18] query as a band over the six true-to-scale bars: [11, 15] and [16, 21] pierce the window (green hits); [4, 9] and [8, 12] stop short of 13, [19, 24] starts at 19, [1, 6] ends at 6 — four misses. The walk pruned the subtree rooted at 4 by its stamp 9 without entering it.',
    svg: alg53OverlapQuerySvg(),
  },
  {
    kind: 'para',
    text: 'Reading the same query off the bar lane makes the algebra visible: the band spans 13 to 18, and a bar overlaps it exactly when the bar starts at or before 18 AND ends at or after 13 — the overlap predicate drawn as geometry. The two green bars pierce the band\'s interior; the four grey ones fail one side or the other. The remaining three pinned queries read off the same lane: $[7, 10]$ catches $[4, 9]$ and $[8, 12]$ (two bars crossing the early window, with $[1, 6]$ ending a unit short and the late bars starting past 10); the point query $[5, 5]$ catches $[1, 6]$ and $[4, 9]$; and $[22, 26]$ catches $[19, 24]$ alone. Every answer below was brute-forced against the six bars — the walk\'s job is to find them without reading all six.',
  },
  {
    kind: 'table',
    caption: 'The four pinned overlap queries on the six-interval witness, with the walk\'s visit census: how many nodes the pruned walk touched and which subtree the max-high stamps dismissed whole. The reported sets match the brute-force reads exactly.',
    head: ['query', 'reported overlaps', 'nodes visited', 'pruned without entering'],
    rows: [
      ['[7, 10]', '{[4, 9], [8, 12]}', '5 of 6 (8, 4, 16, 11, 19)', 'node 1 (stamp 6 falls short of 7)'],
      ['[13, 18]', '{[11, 15], [16, 21]}', '4 of 6 (8, 16, 11, 19)', 'subtree {4, 1} (stamp 9 falls short of 13)'],
      ['[5, 5] — a point', '{[1, 6], [4, 9]}', '6 of 6 — nothing prunable', '— every stamp reaches 5'],
      ['[22, 26]', '{[19, 24]}', '3 of 6 (8, 16, 19)', 'subtree {4, 1} (stamp 9) and node 11 (stamp 15)'],
    ],
  },
  {
    kind: 'para',
    text: 'The point query $[5, 5]$ deserves its own paragraph because degenerate intervals are where implementations quietly break. A point is an interval of width zero, and the overlap predicate handles it without special-casing: $[a, b]$ contains the point 5 exactly when $a \\le 5$ and $5 \\le b$, which is the general predicate with $q_l = q_h$. On the witness, $[1, 6]$ and $[4, 9]$ both contain 5 — the pinned answer — while $[8, 12]$ fails because 8 exceeds 5, and everything later fails harder. Notice the walk census for this query: all six nodes visited, nothing pruned, because every subtree\'s max-high reaches 5 (the root\'s stamp alone is 24). Pruning is not free magic — it pays exactly when the stamps are small relative to the query, and a low point-query threaded through high intervals is the honest worst case for the walk.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'What max-high buys, and what it does not',
    text: 'The stamp buys DISMISSALS: any subtree whose max-high falls below the query low is skipped whole, which is how the [13, 18] walk dismissed {4, 1} and the [22, 26] walk dismissed both {4, 1} and node 11. Finding ONE overlap is the clean bill — a single pruned path, O(lg n) under the height contract. Enumerating ALL k overlaps visits more — the witness walks touch between three and six of six nodes — because reporting k hits genuinely costs k nodes, and the honest statement is that the augmentation saves the subtrees, not the reports. And the ground truth discipline stands: every answer on this six-interval witness was brute-forced by reading all six bars, which is exactly the scale at which a witness should be checkable by eye — the walk\'s results were verified against the brute read before the prose was written.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'interval tree', def: 'A balanced BST keyed on the low endpoints of stored intervals, augmented at every node with the max-high of its subtree. It answers "which stored intervals overlap the query [ql, qh]?" by a stamp-pruned walk that dismisses whole subtrees whose max-high never reaches the query low.' },
      { term: 'max-high augmentation', def: 'The field maxhigh(x) = max(high(x), maxhigh(left), maxhigh(right)) with the empty subtree contributing 0 — the largest high anywhere at or below x. Subtree-local like the size field, so the rotation audit prices it at two O(1) re-derivations, and the root\'s stamp is always the global maximum.' },
      { term: 'overlap', def: 'Intervals [a, b] and [c, d] overlap when a ≤ d and c ≤ b — neither begins after the other ends. For a query [ql, qh] the predicate reads a ≤ qh and ql ≤ b; a point query [p, p] collapses it to containment, a ≤ p and p ≤ b.' },
    ],
  },
  {
    kind: 'para',
    text: 'Two augmentations, one principle, one audit. The size field made the tree an order-statistic machine; the max-high field made it an interval machine; both re-derive from children, both ride seat 5.2\'s rotations at two O(1) repairs, and both turn questions that cost a full traversal into walks of one pruned path. The exercise ladder now runs the ladder itself: reads first — chips and stamps recited without walking — then full walk traces with the carries and charges shown, then the design arguments, including the one that breaks: a field allowed to go stale, and the wrong answer it returns in silence.',
  },
]

// ---------------------------------------------------------------------------
// seat 53 part part-alg53-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 73 · algorithms ch.5 · seat 5.3 'Augmenting Structures:     */
/*  Order Statistics and Intervals' — part C: the twelve-question      */
/*  exercise ladder (4 L1 reads, 4 L2 walk traces, 4 L3 design         */
/*  arguments, every solution 3-5 full-sentence steps, two solution    */
/*  SVGs) and the five-item quiz keyed [0, 2, 3, 1, 4], closing on the */
/*  forward pointer to seat 5.4. DLD slate palette only.               */
/* ------------------------------------------------------------------ */

/* Solution figure for the L2 select(6) trace — the size-carry walk
   with compare chips: right at the root shedding 4, stop case at 26. */
function alg53SelectSolSvg(): string {
  const nodes: { k: number; x: number; y: number; s: number }[] = [
    { k: 20, x: 270, y: 120, s: 7 },
    { k: 8, x: 150, y: 240, s: 3 },
    { k: 26, x: 400, y: 240, s: 3 },
    { k: 3, x: 80, y: 356, s: 1 },
    { k: 12, x: 225, y: 356, s: 1 },
    { k: 23, x: 330, y: 356, s: 1 },
    { k: 31, x: 470, y: 356, s: 1 },
  ]
  const edges: [number, number][] = [[20, 8], [20, 26], [8, 3], [8, 12], [26, 23], [26, 31]]
  let art = ''
  for (const [p, c] of edges) {
    const P = nodes.find(n => n.k === p)!
    const C = nodes.find(n => n.k === c)!
    art += `<line x1="${P.x}" y1="${P.y}" x2="${C.x}" y2="${C.y}" stroke="#94a3b8" stroke-width="1.5"/>`
  }
  art += `<line x1="270" y1="120" x2="400" y2="240" stroke="#7c3aed" stroke-width="2.6"/>`
  for (const n of nodes) {
    art += `<circle cx="${n.x}" cy="${n.y}" r="24" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    art += `<text x="${n.x}" y="${n.y + 5.5}" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">${n.k}</text>`
    art += `<rect x="${n.x - 26}" y="${n.y + 30}" width="52" height="22" rx="11" fill="#ffffff" stroke="#2563eb" stroke-width="1.3"/>`
    art += `<text x="${n.x}" y="${n.y + 45}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">s = ${n.s}</text>`
  }
  art += `<circle cx="400" cy="240" r="30" fill="none" stroke="#059669" stroke-width="2.6"/>`
  art += `<rect x="520" y="66" width="480" height="140" rx="10" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/>`
  art += `<text x="540" y="94" font-size="13" font-weight="700" fill="#7c3aed">step 1 — at 20: the compare sheds four keys</text>`
  art += `<text x="540" y="120" font-size="12" fill="#334155">the left subtree carries size 3, and i = 6 exceeds 3 + 1,</text>`
  art += `<text x="540" y="142" font-size="12" fill="#334155">so the walk goes right and subtracts the carry:</text>`
  art += `<text x="540" y="170" font-size="13" font-weight="700" fill="#1e293b">i = 6 − (3 + 1) = 2 — ranks 1 through 4 abandoned</text>`
  art += `<rect x="520" y="228" width="480" height="140" rx="10" fill="#ffffff" stroke="#059669" stroke-width="1.6"/>`
  art += `<text x="540" y="256" font-size="13" font-weight="700" fill="#059669">step 2 — at 26: the compare hits the stop case</text>`
  art += `<text x="540" y="282" font-size="12" fill="#334155">the left subtree carries size 1 (node 23), and the</text>`
  art += `<text x="540" y="304" font-size="12" fill="#334155">carried rank equals the node's local rank: i = 2 = 1 + 1</text>`
  art += `<text x="540" y="332" font-size="13" font-weight="700" fill="#1e293b">stop — select(6) = 26, two nodes visited</text>`
  art += `<text x="520" y="404" text-anchor="middle" font-size="11.5" fill="#64748b">violet: the walk's single right turn · green ring: the stop node · blue chips: the size carries consulted</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 430" role="img" aria-label="The select(6) walk as a solution diagram. At the root 20 the left subtree carries size 3 and the rank 6 exceeds 3 plus 1, so the violet path takes the single right turn and the carry subtracts four: the rank becomes 2. At 26 the left subtree carries size 1 and the carried rank 2 equals 1 plus 1, the stop case, so the walk stops with node 26 ringed green. The verdict reads select(6) equals 26 with two nodes visited, matching the sixth entry of the in-order list 3, 8, 12, 20, 23, 26, 31." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">SOLUTION — select(6): ONE RIGHT TURN, ONE STOP CASE</text>
  ${art}
</svg>`
}

/* Solution figure for the L2 [7, 10] overlap trace — the query band
   over the six true-to-scale bars with the two hits lit green. */
function alg53IntervalSolSvg(): string {
  const ivs: { lo: number; hi: number; y: number; label: string; hit: boolean }[] = [
    { lo: 1, hi: 6, y: 78, label: '[1, 6]', hit: false },
    { lo: 4, hi: 9, y: 106, label: '[4, 9]', hit: true },
    { lo: 8, hi: 12, y: 134, label: '[8, 12]', hit: true },
    { lo: 11, hi: 15, y: 162, label: '[11, 15]', hit: false },
    { lo: 16, hi: 21, y: 190, label: '[16, 21]', hit: false },
    { lo: 19, hi: 24, y: 218, label: '[19, 24]', hit: false },
  ]
  const X = (v: number) => 150 + v * 30
  let art = ''
  art += `<rect x="${X(7)}" y="58" width="${X(10) - X(7)}" height="196" fill="#7c3aed" fill-opacity="0.14"/>`
  art += `<line x1="${X(7)}" y1="52" x2="${X(7)}" y2="260" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="5 4"/>`
  art += `<line x1="${X(10)}" y1="52" x2="${X(10)}" y2="260" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="5 4"/>`
  art += `<text x="${(X(7) + X(10)) / 2}" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">query [7, 10]</text>`
  for (const iv of ivs) {
    const x = X(iv.lo), w = 30 * (iv.hi - iv.lo)
    const stroke = iv.hit ? '#059669' : '#94a3b8'
    art += `<rect x="${x}" y="${iv.y}" width="${w}" height="20" rx="4" fill="${iv.hit ? '#ffffff' : '#e2e8f0'}" stroke="${stroke}" stroke-width="${iv.hit ? 2.4 : 1.3}"/>`
    art += `<text x="${x + w + 10}" y="${iv.y + 15}" font-size="11.5" font-weight="700" fill="${iv.hit ? '#059669' : '#64748b'}">${iv.label}${iv.hit ? '  — hit' : ''}</text>`
  }
  art += `<line x1="${X(0)}" y1="246" x2="${X(26)}" y2="246" stroke="#94a3b8" stroke-width="1.3"/>`
  for (const t of [0, 5, 7, 10, 15, 20, 25]) {
    art += `<line x1="${X(t)}" y1="246" x2="${X(t)}" y2="254" stroke="#94a3b8" stroke-width="1.3"/>`
    art += `<text x="${X(t)}" y="270" text-anchor="middle" font-size="10.5" fill="#64748b">${t}</text>`
  }
  art += `<text x="520" y="304" text-anchor="middle" font-size="11.5" fill="#334155">[4, 9] and [8, 12] pierce the band — the walk reports both · [1, 6] ends at 6, one unit short of the query low 7</text>`
  art += `<text x="520" y="332" text-anchor="middle" font-size="11.5" fill="#64748b">[11, 15], [16, 21] and [19, 24] all begin past 10 — the walk checked them and reported nothing there</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 360" role="img" aria-label="The overlap query [7, 10] drawn as a shaded violet band with dashed edges at 7 and 10 over the six witness bars, true to scale. The bars 4 to 9 and 8 to 12 pierce the band and are outlined green as hits. The bar 1 to 6 ends at 6, one unit short of the query low, and the bars 11 to 15, 16 to 21 and 19 to 24 all begin after the window closes at 10, so all four are greyed as misses. The brute-force read of the six bars confirms exactly the two green hits, matching the walk's reported set." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">SOLUTION — THE [7, 10] BAND: TWO HITS, FOUR MISSES</text>
  ${art}
</svg>`
}

export const blocks53c: Block[] = [
  {
    kind: 'heading',
    text: 'The exercise ladder: reads, traces, and design arguments',
  },
  {
    kind: 'para',
    text: 'The ladder climbs the way the lesson built: the four Level 1 questions are pure field reads — no walk, just the chips and stamps recited with their arithmetic checked; the four Level 2 questions are full walk traces on the witness, with every size carry and every accumulator charge shown line by line; the four Level 3 questions are the design arguments — the rotation audit made general, a new question answered by an old field, the cost census with and without the augmentation, and the failure mode that proves the maintenance law is the correctness argument. Every solution walks the pinned numbers: the size map 20 → 7, 8 → 3, 26 → 3, leaves → 1; the select and rank walks; the interval set [4, 9], [1, 6], [16, 21], [8, 12], [19, 24], [11, 15]; and the four brute-forced overlap answers. Work each question before opening its solution — the witness is small enough to check every claim by hand, which is exactly why it was chosen.',
  },
  {
    kind: 'exercises',
    title: 'Twelve questions in three rungs',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Read the size map straight off the witness tree: state size(20), size(8), size(26) and every leaf\'s size, and verify each from the children\'s chips alone — no walking.',
            solution: [
              'Start at the root: 20\'s left child 8 carries chip 3 and its right child 26 carries chip 3, so the recurrence gives size(20) = 1 + 3 + 3 = 7 — the whole register, counted at the root.',
              'Check the depth-1 nodes: 8 roots itself plus the two leaves 3 and 12, so size(8) = 1 + 1 + 1 = 3; the identical arithmetic over children 23 and 31 gives size(26) = 3.',
              'Every leaf counts only itself: 3, 12, 23 and 31 each carry size 1, because the empty subtrees below them contribute 0.',
              'Cross-check the map for internal consistency: the full map reads 20 → 7, 8 → 3, 26 → 3, 3 → 1, 12 → 1, 23 → 1, 31 → 1, and 3 + 3 + 1 = 7 confirms the root\'s split accounts for every node exactly once.',
            ],
            answer: 'size(20) = 7, size(8) = size(26) = 3, and 3, 12, 23, 31 all carry 1 — every chip re-derives as one plus its two children\'s chips.',
          },
          {
            q: 'Without any in-order walk, run the size carries for select(1) and select(7) on the witness, and cross-check both against the sorted list 3, 8, 12, 20, 23, 26, 31.',
            solution: [
              'select(1) enters at the root with i = 1: the left subtree carries size 3 and 1 ≤ 3, so the walk descends left with i unchanged — left turns subtract nothing.',
              'At 8 the left subtree carries size 1 and 1 ≤ 1, so the walk descends left again; at 3 the left subtree is empty and i = 1 = 0 + 1 fires the stop case — select(1) = 3, the leftmost key.',
              'select(7) enters at the root with i = 7: the left size is 3 and 7 exceeds 3 + 1, so the walk goes right shedding four keys, i = 7 − 4 = 3; at 26 the left size is 1 and 3 exceeds 1 + 1, so it goes right again with i = 3 − 2 = 1; at 31, i = 1 = 0 + 1 stops the walk — select(7) = 31, the rightmost key.',
              'Both answers match the sorted list\'s first and last entries, and both walks ran one root-to-leaf path each — the extremes of the order cost the same logarithmic price as any middle rank.',
            ],
            answer: 'select(1) = 3 and select(7) = 31, each landed by a single path — the carries subtracted 4 then 2 on the right-hand walk and nothing on the left-hand walk.',
          },
          {
            q: 'Read the max-high stamp at every node of the interval tree — root 8 with children 4 and 16, 4 holding 1, 16 holding 11 and 19 — and explain why the root and node 16 both stamp 24 while node 4 stamps only 9.',
            solution: [
              'Start from the leaves: node 1 holds only [1, 6] and stamps 6; node 11 holds only [11, 15] and stamps 15; node 19 holds only [19, 24] and stamps 24 — a leaf\'s stamp is its own high.',
              'Node 4 re-derives from itself and its left child: max(9, 6) = 9 — its own interval [4, 9] supplies the stamp because [1, 6] reaches only 6.',
              'Node 16 re-derives from itself and both children: max(21, 15, 24) = 24 — its own high 21 loses to the 24 stamped by its right child 19, which is exactly why the root and 16 agree on 24 while 4 does not.',
              'The root 8 re-derives max(12, 9, 24) = 24 over its left stamp 9 and right stamp 24 — and the root\'s stamp must always equal the global maximum, because the root\'s subtree is the whole set.',
            ],
            answer: 'stamps: 1 → 6, 4 → 9, 11 → 15, 19 → 24, 16 → 24, 8 → 24; 16 inherits its 24 from the [19, 24] leaf beneath it, and the root\'s 24 is the global max-high.',
          },
          {
            q: 'A node\'s local rank inside its own subtree is size(left) + 1. Read the local rank of node 8 and of node 23 off the witness, and connect each to that node\'s global rank.',
            solution: [
              'Node 8\'s left subtree is the single leaf 3 with size 1, so 8\'s local rank is 1 + 1 = 2: inside the subtree 8 roots, the in-order walk emits 3, then 8 — 8 is the 2nd smallest of the three nodes it governs.',
              'Globally, rank(8) counts every key at most 8 — exactly {3, 8} — so rank(8) = 2: the local rank survives unchanged because nothing outside 8\'s subtree sits smaller than 8.',
              'Node 23 is a leaf, so its local rank is 0 + 1 = 1 — it is the smallest node of its own subtree — yet globally rank(23) = 5, because the four keys 3, 8, 12 and 20 all precede it in the whole order.',
              'The pair teaches the scope split: size(left) + 1 is the node\'s position among its own descendants, and the global rank is that position plus whatever a rank walk charges on the right turns above it — select and rank read the same order at two different scopes.',
            ],
            answer: 'local ranks: node 8 → 2, node 23 → 1; global ranks: rank(8) = 2 and rank(23) = 5 — local position plus the charges accumulated above.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Trace select(6) on the witness with every size carry shown: which nodes does the walk visit, what does each compare read, and which key does it return?',
            solution: [
              'Enter at the root 20 with i = 6: the left subtree carries size 3, and 6 exceeds 3 + 1, so the walk goes right and pays the carry — i = 6 − (3 + 1) = 2, having discarded exactly the four keys 3, 8, 12 and 20.',
              'At 26 the left subtree carries size 1 (the leaf 23), and the carried rank i = 2 equals 1 + 1: the stop case fires, because within 26\'s own subtree the 2nd smallest is the node 26 itself.',
              'select(6) = 26 — the walk visited two nodes, made one subtraction, and never touched the left subtree of the root.',
              'Cross-check against the in-order list 3, 8, 12, 20, 23, 26, 31: the 6th entry is 26 — the carries agree with the brute reading, and the cost was one path against a plain tree\'s Θ(n) traversal.',
            ],
            answer: 'select(6) = 26 — right at the root with i = 6 − 4 = 2, then the stop case i = size(left) + 1 at 26.',
            figures: [
              {
                caption: 'The select(6) solution walk: at 20 the compare chip sheds four keys (i = 6 − 4 = 2 on the violet right turn); at 26 the compare chip reads i = 2 = 1 + 1 and stops (green ring) — two nodes visited, one carry subtracted.',
                svg: alg53SelectSolSvg(),
              },
            ],
          },
          {
            q: 'Trace rank(12) on the witness with the accumulator shown at every step: which turns are charged, which are free, and what does the walk return?',
            solution: [
              'Enter at the root 20 with the accumulator at 0: 12 is smaller than 20, so the walk descends left and charges nothing — every key in 20\'s right subtree exceeds 12 and belongs after it in the order.',
              'At 8: 12 exceeds 8, so the walk charges the whole left subtree of 8 plus 8 itself — size(3) + 1 = 1 + 1 = 2, accumulator 2 — and descends right.',
              'At 12 the keys match: the walk adds 12\'s own left contribution, size(empty) + 1 = 1, and stops — the accumulator reads 3.',
              'rank(12) = 3, and the honest check is the set {3, 8, 12}: exactly three keys sit at most 12, the walk charged only right turns (one at 8) plus the final match, and the free left turn at the root is what kept the count from double-charging.',
            ],
            answer: 'rank(12) = 3 — a free left turn at 20, a charge of 2 at 8, a charge of 1 at 12.',
          },
          {
            q: 'Trace the interval-tree walk for the query [7, 10] on the witness: which nodes does it visit, which subtree does a stamp dismiss, and which intervals does it report?',
            solution: [
              'Enter at the root 8: the node\'s own interval [8, 12] overlaps [7, 10] (8 ≤ 10 and 7 ≤ 12) — report it immediately; the left subtree stamps 9, which reaches the query low 7, so the walk must descend left first because an overlap may hide there.',
              'At 4: [4, 9] overlaps [7, 10] (4 ≤ 10 and 7 ≤ 9) — report it; node 4\'s left child stamps 6, which falls short of 7, so the subtree rooted at 1 is dismissed whole without entering.',
              'Back at the root, the walk enters the right subtree (stamp 24 reaches 7): at 16, [16, 21] begins past the window (16 exceeds 10) — no overlap; its left child 11 stamps 15 and holds [11, 15], which also begins past 10, and its right child 19 fails the same way.',
              'The reported set is {[4, 9], [8, 12]} — five nodes visited (8, 4, 16, 11, 19), one subtree pruned by a single stamp — and the brute-force read of the six bars confirms exactly those two hits.',
            ],
            answer: '[7, 10] overlaps [4, 9] and [8, 12]; the walk reports both, dismisses the subtree rooted at 1 by its stamp 6, and checks the three late bars without a hit.',
            figures: [
              {
                caption: 'The [7, 10] solution band over the six true-to-scale bars: [4, 9] and [8, 12] pierce the window (green hits); [1, 6] ends at 6, one unit short, and [11, 15], [16, 21], [19, 24] all begin past 10 (greyed misses).',
                svg: alg53IntervalSolSvg(),
              },
            ],
          },
          {
            q: 'Trace the interval-tree walk for the query [13, 18] and justify every decision with a stamp or a predicate comparison: which subtrees are skipped, and what set does the walk report?',
            solution: [
              'Enter at the root 8: [8, 12] does not overlap [13, 18] because 12 falls short of 13, and the left subtree stamps 9 — below the query low — so the entire subtree rooted at 4 is skipped without a single node entered; the walk goes right.',
              'At 16: [16, 21] overlaps (16 ≤ 18 and 13 ≤ 21) — report it; the left child stamps 15, which reaches 13, so the walk descends left first as the law demands.',
              'At 11: [11, 15] overlaps (15 ≥ 13 and 11 ≤ 18) — report it; node 11 has no children and the walk climbs back to 16.',
              'Right to 19: [19, 24] begins after the window closes (19 exceeds 18) — no overlap, no children, and the walk ends.',
              'The reported set is {[11, 15], [16, 21]} from four nodes visited — the two hits match the brute-forced answer exactly, and the pruning dismissed both [4, 9] and [1, 6] on the strength of one integer, the stamp 9.',
            ],
            answer: '[13, 18] overlaps [11, 15] and [16, 21]; the walk visits 8 → 16 → 11 → 19 and skips the {4, 1} subtree whole by its stamp 9.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Prove the rotation-preservation argument in general — a rotation re-derives exactly two size fields in O(1) — and then instantiate it on the witness: rotate the root 20 right, list every node\'s size after the rotation, and say which two re-derived and which five were untouched.',
            solution: [
              'Count the structural damage first: a right rotation at x lifting y = x.left changes exactly three child pointers — x\'s left slot takes y\'s old right subtree, y\'s right slot takes x, and x\'s parent\'s link switches to y — so no node outside the pair {x, y} changes subtree membership.',
              'The promoted y now roots precisely x\'s old subtree — the same node set under a new root — so y\'s size re-derives as the old size(x), a single field copy with no arithmetic.',
              'The demoted x re-derives from its new children: size(x) = size(new left) + size(right) + 1, where the new left is y\'s borrowed old right subtree and the right is untouched — one recurrence application, O(1).',
              'Instantiate on the witness — rotate the root 20 right: 8 takes the root and re-derives to 7 (it inherited the entire tree, the old root\'s chip copied); 20 re-derives from its new children as 1 + 1 + 3 = 5 (itself, the leaf 12 that slid beneath it, and its untouched right subtree 26 of size 3).',
              'The other five chips are untouched and stay true: 3 → 1, 12 → 1, 23 → 1, 26 → 3, 31 → 1 — seven sizes, two re-derivations, five survivors, and the in-order sequence 3, 8, 12, 20, 23, 26, 31 identical before and after, which is the rotation\'s own contract.',
            ],
            answer: 'A rotation re-derives exactly the promoted child and the demoted parent in O(1); on the witness, 8 → 7 and 20 → 5, with 3, 12, 23, 26, 31 untouched — so insertion keeps its O(lg n) bill with the field installed.',
          },
          {
            q: 'Design essay: the tree already carries sizes — what single computation answers "how many keys lie in the range [a, b]?", what is its cost, and why would a dedicated per-range field be the wrong design? Verify your answer on the witness for [8, 23] and [12, 26].',
            solution: [
              'No new field is needed: rank(k) counts the keys at most k, so the keys inside [a, b] number rank(b) − rank(a) + 1 whenever a and b are themselves stored keys — the two endpoint ranks bracket the range, and the + 1 restores the lower endpoint that the subtraction discards.',
              'Each rank is one accumulator walk, one root-to-leaf path — so the range count costs two walks, O(lg n) under seat 5.2\'s height contract, with zero additional field work.',
              'Verify on the witness for [8, 23]: rank(23) = 5 (charges 4 at the root, 1 at 23) and rank(8) = 2 (the match at 8 adds 1 + 1), so the count is 5 − 2 + 1 = 4 — and the key set {8, 12, 20, 23} confirms exactly four.',
              'Verify for [12, 26]: rank(26) = 6 and rank(12) = 3 give 6 − 3 + 1 = 4, matching {12, 20, 23, 26} — two different ranges, both counted correctly by the same two-walk computation.',
              'The design verdict: a dedicated field storing per-range answers would have to anticipate every possible [a, b] — an exponential family of questions — while the sizes already installed answer the whole family with two logarithmic walks; the augmentation lesson is to store the SUMMARY, not the answers.',
            ],
            answer: 'Keys in [a, b] = rank(b) − rank(a) + 1 — two O(lg n) walks on the existing field; on the witness, [8, 23] → 4 and [12, 26] → 4, both verified against the key sets.',
          },
          {
            q: 'Cost census: compare the interval-tree walk against the same tree with the max-high field stripped out. What can a stamp-less walk still do, what does it lose, and what does the witness census measure for each of the four pinned queries with the field installed?',
            solution: [
              'Strip the stamps and the walk loses its only evidence about subtrees: a node knows its own interval but nothing about what its children hide, so the left-first rule has no way to dismiss anything and the search degenerates toward reading every node — O(n) in the worst case, the in-order census all over again.',
              'With the field installed, the pruning is measurable on the witness: the [22, 26] walk visits only 8, 16 and 19 — three of six nodes — because the root\'s left subtree stamps 9, short of 22, and node 16\'s left child stamps 15, also short of 22, so both are dismissed without entering.',
              'The full census with stamps: [13, 18] visits 4 of 6 (the {4, 1} subtree pruned), [22, 26] visits 3 of 6 (two dismissals), [7, 10] visits 5 of 6 (node 1 pruned by its stamp 6), and the point query [5, 5] visits all 6 — nothing prunable, because every stamp reaches 5.',
              'The honest asymmetry: finding ONE overlap is the clean bill — a single pruned path, O(lg n) under the height contract — while enumerating all k overlaps genuinely pays for the k reports on top of the pruned path; the stamps save subtrees, not reports.',
              'The census\'s discipline stands behind all of it: every reported set was brute-forced against the six bars before the walk claimed it — at witness scale the ground truth is checkable by eye, and that is what makes the pruning numbers trustworthy rather than anecdotal.',
            ],
            answer: 'Stamp-less, the walk cannot prune (O(n) worst case); with stamps, the witness queries visit 3, 4, 5 and 6 of 6 nodes — one-overlap search is O(lg n), enumeration pays for its k reports, and every set was brute-verified.',
          },
          {
            q: 'The stale-field failure: run the witness insert order 20, 8, 26, 3, 12, 23, 31 but skip the path bumps on the insert of 12 alone. State the stored (stale) map, trace select(4) on the lying tree, and explain why the O(1) rotation law and the path bumps are the correctness argument rather than bookkeeping hygiene.',
            solution: [
              'The skipped bumps hit exactly the search path of 12: the stored map now reads 20 → 6 and 8 → 2 — each one short of the truth — while 3 → 1, 12 → 1, 23 → 1, 26 → 3, 31 → 1 remain correct.',
              'Ask the lying tree for select(4): at the root it reads the STALE left size 2, so i = 4 exceeds 2 + 1 and the walk goes right, subtracting the false carry — i = 4 − 3 = 1; the walk has just been told that only two keys sit left of 20, which is a lie.',
              'At 26 the left child 23 carries a true size 1, and i = 1 ≤ 1 descends left; at 23, i = 1 = 0 + 1 fires the stop case — the lying tree answers select(4) = 23, while the true 4th smallest is 20.',
              'The failure is silent: no crash, no negative size, no signal at all — just a wrong key returned with total confidence, because a walk is only as honest as the fields it reads on the way down.',
              'That is the closing argument of the augmentation principle: the O(1) rotation re-derivation and the one-bump-per-path-node maintenance are what KEEP the field true, and keeping it true is what makes select and rank correct — the maintenance bill is tiny, and skipping any part of it voids every answer built on the field.',
            ],
            answer: 'Stale map 20 → 6, 8 → 2; select(4) walks to 23 instead of the true 20 — a silent wrong answer, which is why the cheap O(1) + O(lg n) maintenance is the correctness argument itself.',
          },
        ],
      },
    ],
  },
  {
    kind: 'quiz',
    title: 'Five checks on the augmentation principle',
    items: [
      {
        q: 'In an order-statistic tree, what exactly does the size field at a node count?',
        options: [
          'The number of nodes in the subtree rooted at that node, itself included',
          'The number of edges on the longest path from the node down to a leaf',
          'The number of keys stored strictly to the left of the node in the whole tree',
          'The number of red nodes in the subtree rooted at that node',
          'The number of rotations the node has survived since it was inserted',
        ],
        answer: 0,
        explain: 'A is the definition: size(x) = size(left) + size(right) + 1 counts every node at or below x — the witness root 20 carries 7, the whole tree, and every leaf carries 1. B describes height, a different reading entirely (the witness has height 2 at every leaf); C describes a prefix count, which is what rank computes by walking, not what the field stores; D confuses the size field with the red-black coloring, which knows nothing about counts; E is fiction — rotations repair two fields, they are never counted into one. The recurrence is the tell: only A makes size(left) + size(right) + 1 mean anything.',
      },
      {
        q: 'An OS-SELECT walk arrives at a node whose left subtree carries size s. When does it stop and return that node?',
        options: [
          'Whenever i is less than s — the answer must be somewhere in the left subtree',
          'Whenever i exceeds s — the answer must be somewhere in the right subtree',
          'Exactly when i = s + 1 — the node itself is the i-th smallest of its own subtree',
          'Whenever the node is a leaf — the walk has run out of tree to descend',
          'Exactly when i = s — the left subtree already holds i keys in total',
        ],
        answer: 2,
        explain: 'C is the stop case: the s keys smaller than x all sit in its left subtree, so x is the (s + 1)-th smallest where it stands — the witness\'s select(4) fires this at the root, left size 3 and i = 4 = 3 + 1. A mixes up the left case (i ≤ s descends left, it does not stop) and misstates the boundary; B describes the right case, which subtracts s + 1 and descends; D is a non-rule — select(4) stopped at a root with two subtrees, and a leaf stop only coincides with i = 1; E is off by one: i = s means the answer is the largest key of the LEFT subtree, not the node itself. The three cases partition on i versus s + 1, and only C is the stop.',
      },
      {
        q: 'On the witness tree — sizes 20 → 7, 8 → 3, 26 → 3, leaves 1 — what does select(4) return, and why?',
        options: [
          '12, because the three smallest keys 3, 8, 12 sit left of the root',
          '8, because i = 4 exceeds the left size 3 by exactly one and left turns subtract',
          '26, because i = 4 forces the walk into the right subtree carrying ranks 5 through 7',
          '20 — the root itself: the left subtree carries size 3, so i = 4 = 3 + 1 is the stop case on the first node',
          '23, because rank(23) = 5 and one less than a rank points at the key of that rank',
        ],
        answer: 3,
        explain: 'D is the pinned walk: at 20 the left size is 3, so ranks 1 through 3 live left and the 4th is the node itself — i = 4 = 3 + 1, stop, one node visited. A names the 3rd smallest, not the 4th, and confuses "the keys left of the root" with the rank arithmetic; B gets the case backwards — i = 4 does not exceed 3 + 1, it equals it, and left turns subtract nothing anyway; C misreads the right subtree\'s ranks, which begin at 5, not at 4; E welds two unrelated facts together — rank(23) = 5 is true, but select(5) = 23 and select(4) = 20, and "one less than a rank" is not a rule of the walk. The in-order list settles it: 3, 8, 12, 20 — position 4 is the root.',
      },
      {
        q: 'On the same witness, rank(23) = 5. Which walk produces that accumulator honestly?',
        options: [
          'Add one at every node on the path — 20, 26, 23 — for a total of 3, then add 2 for the subtree sizes',
          'At 20: 23 exceeds 20, add size(8) + 1 = 4 and go right; at 26 go left, adding nothing; at 23 add 0 + 1 — the accumulator reads 5',
          'Read size(23) directly — the field already stores the rank, so no walk is needed',
          'Count the keys in the root\'s left subtree (3), then add every key on the path (3) — a total of 6',
          'Descend left from the root counting smaller keys as you go, then add the key 23 itself at the end',
        ],
        answer: 1,
        explain: 'B is the pinned walk: the right turn at the root charges the whole left subtree plus the root (3 + 1 = 4), the left turn at 26 is free because everything abandoned there exceeds 23, and the match at 23 adds its own local rank (0 + 1) — 0 + 4 + 1 = 5, the keys {3, 8, 12, 20, 23}. A invents a rule ("one per node") that the walk does not have and then patches the total to fit; C confuses the size field with the rank — size(23) = 1, which is not 5, and no chip stores a global rank; D double-counts: the path keys 26 and 23 are not both smaller than 23, and 3 + 3 = 6 is not 5; E describes a plain-tree in-order crawl, not the augmented walk — descending left from 20 cannot reach 23 at all. Only B charges right turns and nothing else.',
      },
      {
        q: 'An interval-tree walk stands at a node. When must it descend left FIRST, before anything else?',
        options: [
          'Whenever the node itself overlaps the query — the left side may hold more hits',
          'Whenever the left child\'s low key is smaller than the query\'s low endpoint',
          'Whenever the left subtree contains more intervals than the right subtree',
          'Whenever the query\'s high endpoint exceeds the node\'s own high endpoint',
          'Whenever the left subtree\'s max-high reaches the query low — an overlap may hide there',
        ],
        answer: 4,
        explain: 'E is the pinned law: max-high is the largest high in the subtree, so if it reaches the query low, some interval inside may straddle the window\'s left edge and the walk owes the subtree a visit first — the [13, 18] walk descended left at 16 on exactly this test (stamp 15 reaches 13) and found [11, 15]. A has the trigger backwards — the node\'s own overlap is reported when tested, it is not the reason to go left; B is always true of a BST\'s left child and therefore filters nothing; C has no basis — population size carries no information about overlap; D compares the wrong endpoints — the query\'s high against the node\'s high says nothing about whether the LEFT subtree reaches the query\'s low, which is the risk the law guards against. The stamp is the only evidence that licenses or skips the left descent.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'The seat closes where it opened, with the contract paying out. Seats 5.1 and 5.2 built the machinery and contracted its logarithm; this seat taught the machinery to carry data — one integer per node, subtree-local by design, maintained at two O(1) re-derivations under the very rotations the guarantee depends on — and the same principle bought two different powers: sizes turned the tree into an order-statistic machine, max-highs turned it into an interval machine, and both turned full-traversal questions into single pruned paths. What every walk here still shares with every walk before it is the comparison: each node visited is a key examined, each decision is an ordering question, and the O(lg n) bill is paid in comparisons. Seat 5.4 attacks the currency itself — trees buy logarithmic comparisons, and hashing asks whether the comparison can be skipped entirely, trading the ordering the trees maintain for arithmetic that lands a key directly in a slot. The augmentation principle carries forward as method — find the field that summarizes the subtree, keep it true, and the machinery reports what you ask — while the next seat changes what a single unit of search work buys.',
  },
]

// ---------------------------------------------------------------------------
// seat 54 part part-alg54-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 73 · algorithms ch.5 · seat 5.4 'Hashing as a Randomized     */
/*  Analysis' — part A: the comparison floor recapped, the attack on    */
/*  the comparison itself, the addressing spectrum, direct addressing   */
/*  and its space census, and the division method's progression         */
/*  failure (all seven keys into slot 7 at m = 8) cured by the prime    */
/*  modulus m = 7. Lesson id alg-hashing-randomized-analysis.           */
/*  Body figures: alg54AddressSpectrumSvg, alg54DivisionFailureSvg.     */
/*  Palette DLD slate, ABSOLUTE COORDINATES, no <g transform>, no       */
/*  raw '<' in SVG text, no caret superscripts, LINEAR axes only.       */
/* ------------------------------------------------------------------ */

/* Body figure — the addressing spectrum: three lanes (direct
   addressing, comparison search, hashing), each with its cost tag. */
function alg54AddressSpectrumSvg(): string {
  let art = ''
  const lane = (y: number, stroke: string): string =>
    `<rect x="40" y="${y}" width="900" height="96" rx="10" fill="#ffffff" stroke="${stroke}" stroke-width="1.6"/>`
  art += lane(54, '#334155')
  art += lane(162, '#334155')
  art += lane(270, '#334155')
  const tag = (y: number, stroke: string, l1: string, l2: string): string =>
    `<rect x="646" y="${y}" width="280" height="60" rx="8" fill="#e2e8f0" stroke="${stroke}" stroke-width="2"/>` +
    `<text x="786" y="${y + 25}" text-anchor="middle" font-size="13" font-weight="700" fill="${stroke}">${l1}</text>` +
    `<text x="786" y="${y + 45}" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">${l2}</text>`
  art += tag(72, '#2563eb', 'Θ(1) time · Θ(|U|) space', 'the key space IS the table')
  art += tag(180, '#7c3aed', '⌈lg(n+1)⌉ — GUARANTEED', '10 comparisons at n = 1000')
  art += tag(288, '#059669', 'O(1 + α) — EXPECTED', 'computed from the value, not compared')
  art += `<text x="64" y="76" font-size="12.5" font-weight="700" fill="#1e293b">DIRECT ADDRESSING — the table spans the whole key space</text>`
  const cells = ['7', '15', '23', '31', '39', '47', '55', '…']
  for (let i = 0; i < 8; i++) {
    const cx = 70 + i * 56
    art += `<rect x="${cx}" y="88" width="46" height="32" rx="4" fill="${i === 7 ? '#e2e8f0' : '#ffffff'}" stroke="#64748b" stroke-width="1.2"/>`
    art += `<text x="${cx + 23}" y="108" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">${cells[i]}</text>`
  }
  art += `<text x="70" y="140" font-size="10.5" fill="#64748b">cell index = key value · a universe of millions leaves millions of empty cells</text>`
  art += `<text x="64" y="184" font-size="12.5" font-weight="700" fill="#1e293b">COMPARISON SEARCH — the decision tree buys the whole order</text>`
  art += `<circle cx="130" cy="214" r="15" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>`
  art += `<text x="130" y="218.5" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">k : j</text>`
  art += `<line x1="122" y1="224" x2="96" y2="242" stroke="#94a3b8" stroke-width="1.4"/>`
  art += `<line x1="138" y1="224" x2="164" y2="242" stroke="#94a3b8" stroke-width="1.4"/>`
  art += `<rect x="62" y="242" width="72" height="24" rx="5" fill="#ffffff" stroke="#64748b" stroke-width="1.2"/>`
  art += `<text x="98" y="258" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">go left</text>`
  art += `<rect x="164" y="242" width="72" height="24" rx="5" fill="#ffffff" stroke="#64748b" stroke-width="1.2"/>`
  art += `<text x="200" y="258" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">go right</text>`
  art += `<text x="262" y="216" font-size="10.5" fill="#64748b">every question is an ordering question</text>`
  art += `<text x="262" y="234" font-size="10.5" fill="#64748b">the tree depth is the bill — seats 5.1 to 5.3 paid it</text>`
  art += `<text x="64" y="292" font-size="12.5" font-weight="700" fill="#1e293b">HASHING — the address is computed from the key's value</text>`
  art += `<rect x="70" y="304" width="96" height="30" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`
  art += `<text x="118" y="324" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">k = 55</text>`
  art += `<line x1="170" y1="319" x2="206" y2="319" stroke="#059669" stroke-width="2"/>`
  art += `<polygon points="206,314 216,319 206,324" fill="#059669"/>`
  art += `<rect x="220" y="304" width="150" height="30" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`
  art += `<text x="295" y="324" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">h(k) = k mod 7</text>`
  art += `<line x1="374" y1="319" x2="410" y2="319" stroke="#059669" stroke-width="2"/>`
  art += `<polygon points="410,314 420,319 410,324" fill="#059669"/>`
  art += `<rect x="424" y="304" width="90" height="30" rx="6" fill="#ffffff" stroke="#059669" stroke-width="2"/>`
  art += `<text x="469" y="324" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">slot 6</text>`
  art += `<text x="424" y="352" font-size="10.5" fill="#64748b">no comparisons spent on the way in — the randomization is the price</text>`
  art += `<text x="480" y="390" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">three ways to name where a key lives — one buys order, one guarantees depth, one computes the address and prices it in expectation</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 980 400" role="img" aria-label="The addressing spectrum as three lanes with their cost tags. Direct addressing keeps a cell for every possible key, so lookup is constant time but the space is the whole key universe, here shown holding the register keys 7 through 55 in cells labeled by the keys themselves. Comparison search descends a decision tree whose every question is an ordering question, and its depth floor of ceiling lg of n plus 1 comparisons is guaranteed, about 10 comparisons at n equals 1000. Hashing computes the address directly from the key's value, illustrated by 55 entering the function k mod 7 and landing in slot 6 with no comparisons spent, at an expected cost of 1 plus the load factor alpha." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="980" height="400" fill="#ffffff"/>
  <text x="490" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE ADDRESSING SPECTRUM — THREE LANES, THREE PRICES</text>
  ${art}
</svg>`
}

/* Body figure — the division method on the progression register:
   m = 8 rains all seven keys into slot 7; m = 7 (prime) spreads them
   one per slot. The prime-table law boxed below. */
function alg54DivisionFailureSvg(): string {
  let art = ''
  art += `<rect x="44" y="48" width="436" height="300" rx="10" fill="#ffffff" stroke="#dc2626" stroke-width="1.8"/>`
  art += `<text x="262" y="70" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">m = 8 — THE FAILURE: EVERY KEY INTO SLOT 7</text>`
  const regKeys = ['7', '15', '23', '31', '39', '47', '55']
  for (let i = 0; i < 7; i++) {
    const rx = 66 + i * 58
    art += `<rect x="${rx}" y="78" width="48" height="22" rx="4" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.2"/>`
    art += `<text x="${rx + 24}" y="93" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">${regKeys[i]}</text>`
    art += `<line x1="${rx + 24}" y1="100" x2="448" y2="122" stroke="#dc2626" stroke-width="1.1"/>`
  }
  const colX = (i: number): number => 60 + i * 52
  for (let i = 0; i < 8; i++) {
    const x = colX(i)
    art += `<text x="${x + 24}" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">slot ${i}</text>`
    if (i === 7) {
      art += `<rect x="${x}" y="142" width="48" height="146" rx="5" fill="#dc2626" fill-opacity="0.08" stroke="#dc2626" stroke-width="2"/>`
    } else {
      art += `<rect x="${x}" y="142" width="48" height="146" rx="5" fill="#ffffff" stroke="#94a3b8" stroke-width="1" stroke-dasharray="5 4"/>`
    }
  }
  for (let j = 0; j < 7; j++) {
    const cy = 146 + j * 20
    art += `<rect x="428" y="${cy}" width="36" height="18" rx="3" fill="#dc2626"/>`
    art += `<text x="446" y="${cy + 13.5}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">${regKeys[j]}</text>`
  }
  art += `<text x="240" y="230" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">six empty slots</text>`
  art += `<text x="240" y="248" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">one seven-way pile-up</text>`
  art += `<rect x="510" y="48" width="426" height="300" rx="10" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>`
  art += `<text x="723" y="70" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">m = 7 (PRIME) — THE CURE: PERFECT SPREAD</text>`
  for (let i = 0; i < 7; i++) {
    const x = 530 + i * 56
    art += `<text x="${x + 24}" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">slot ${i}</text>`
    art += `<rect x="${x}" y="142" width="48" height="146" rx="5" fill="#ffffff" stroke="#059669" stroke-width="1.6"/>`
    art += `<rect x="${x + 6}" y="148" width="36" height="18" rx="3" fill="#ffffff" stroke="#059669" stroke-width="1.6"/>`
    art += `<text x="${x + 24}" y="161.5" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">${regKeys[i]}</text>`
    if (i > 0) {
      art += `<text x="${x + 24}" y="230" text-anchor="middle" font-size="10.5" fill="#64748b">+1</text>`
    }
  }
  art += `<rect x="44" y="368" width="892" height="64" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="2"/>`
  art += `<text x="490" y="392" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">THE PRIME-TABLE LAW — at m = 7 the register's step obeys 8 ≡ 1 (mod 7), so each key advances exactly one slot</text>`
  art += `<text x="490" y="416" text-anchor="middle" font-size="11.5" font-weight="600" fill="#334155">7 → slot 0, 15 → slot 1, 23 → slot 2, … , 55 → slot 6 — a prime modulus shares no factor with the data's structure</text>`
  art += `<text x="490" y="458" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">same seven keys, same division method — only the modulus changed, and the census flipped from seven-way collision to a perfect spread</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 980 480" role="img" aria-label="The division method applied to the progression register 7, 15, 23, 31, 39, 47, 55, shown as two tables side by side. At modulus 8 the register strip rains all seven keys down into slot 7, drawn as seven stacked red chips, while slots 0 through 6 sit empty and dashed — a seven-way collision. At the prime modulus 7 the same keys fill slots 0 through 6 exactly one per slot, each advancing one position because the step 8 is congruent to 1 modulo 7. The prime-table law box explains that a prime modulus shares no factor with the data's structure, so the progression cannot pile up." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="980" height="480" fill="#ffffff"/>
  <text x="490" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE DIVISION METHOD ON THE PROGRESSION REGISTER — m = 8 FAILS, m = 7 CURES</text>
  ${art}
</svg>`
}

export const blocks54a: Block[] = [
  {
    kind: 'heading',
    text: 'The comparison floor, and the attack on the comparison itself',
  },
  {
    kind: 'para',
    text: 'Three seats have built this chapter\'s search machinery, and every one of them paid the same tax. Seat 5.1 named the symbol-table problem and priced the binary search tree: a perfect tree locates any key in $\\lceil \\lg(n+1) \\rceil$ comparisons, and at $n = 1000$ keys that floor reads $\\lg(1001) = 9.967226$ — about 10 comparisons, guaranteed. Seat 5.2 made the guarantee honest under insertion and deletion, with red-black rotations holding the height to $2\\lg(n+1)$ no matter what order the keys arrive in. Seat 5.3 augmented the tree until it could answer questions about rank and overlap without losing the guarantee. But look at what all three machines do at the leaves of their work: they COMPARE. Every decision is an ordering question — is the target smaller or larger — and the decision tree\'s depth is the price. This seat attacks the decision itself.',
  },
  {
    kind: 'para',
    text: 'The attack is simple to state and radical in consequence: compute the address from the key\'s VALUE. Instead of asking "where does this key sit relative to others," ask "what does this key equal," and let a function turn the answer into a slot number. No comparisons are spent on the way in; the key walks straight to its cell. The payoff, when it works, is a search that costs one probe plus a little — better than 10 comparisons at a thousand keys, better than 20 at a million. But the claim must be priced honestly before any machine is built, because computed addresses are bought with an assumption. Hashing\'s $O(1)$ is EXPECTED under a randomization; the comparison floor $\\lceil \\lg(n+1) \\rceil = 10$ at $n = 1000$ is GUARANTEED. This seat\'s whole spine is that sentence, and the seat ends by paying the difference in full.',
  },
  {
    kind: 'para',
    text: 'One boundary must be drawn at the outset. The Data Structures sibling book owns the load-factor ARITHMETIC and the engineering — when to chain, when to probe, how to resize. THIS seat owns the PROBABILISTIC claims: expectations under the simple uniform hashing assumption, universal families that make the assumption lawful, and the exact occupancy census that prices the worst slot. The two books meet at the load factor $\\alpha = n/m$, which this seat treats as an expectation to be derived and the sibling treats as a number to be maintained. The figure below places all three addressing regimes in one frame, each with its cost tag, so the trade this seat is about to negotiate — space, guarantees, and expectation — is visible before the first formula appears.',
  },
  {
    kind: 'figure',
    caption: 'The addressing spectrum: direct addressing buys Θ(1) time with Θ(|U|) space; comparison search pays the guaranteed decision-tree floor ⌈lg(n+1)⌉ (about 10 at n = 1000); hashing computes the address and prices it at O(1 + α) expected.',
    svg: alg54AddressSpectrumSvg(),
  },
  {
    kind: 'terms',
    items: [
      { term: 'hash function', def: 'A function h from the key universe U into the slot range 0 through m − 1. The hash table stores each key k at address h(k), so the address is computed from the value rather than discovered by comparisons.' },
      { term: 'direct addressing', def: 'The regime that keeps one cell for every key in the universe: search, insert and delete are Θ(1) time, but the space is Θ(|U|) no matter how few keys are stored. Honest when the universe is small; impossible when it is large.' },
      { term: 'load factor alpha', def: 'The ratio α = n/m of stored keys n to table slots m. It is the average chain length under chaining, and every expectation this seat derives — 1 + α for unsuccessful probes, 1 + (n−1)/(2m) for successful ones — is written in it.' },
      { term: 'collision', def: 'The event h(x) = h(y) for two distinct keys x and y. Collisions are unavoidable when the universe is larger than the table, and a census of them — how many pairs, how long the longest chain — is the seat\'s core accounting.' },
      { term: 'simple uniform hashing', def: 'The modeling assumption that each key lands in each of the m slots with probability 1/m, independently of where the other keys landed. It is the ideal this seat derives from first, and universal hashing is the machinery that makes it lawful in practice.' },
      { term: 'universal family', def: 'A set H of hash functions such that for every pair of distinct keys x and y, at most |H|/m members of H send them to the same slot. Drawing h at random from H caps the collision probability of ANY fixed pair at 1/m.' },
      { term: 'chaining', def: 'The collision discipline that keeps a linked list per slot: all keys hashed to slot j live in slot j\'s chain. Probe counts become chain walks, and the censuses of this seat — 2.5 unsuccessful, 1.625 successful at n = 6, m = 4 — price those walks exactly.' },
      { term: 'occupancy', def: 'The study of how n balls thrown into m bins distribute: the max load, the expected longest chain, the empty slots. The frame E[max load] = Θ(lg n / lg lg n) is this seat\'s occupancy headline, verified exactly at n = m = 6.' },
    ],
  },
  {
    kind: 'equation',
    latex: '\\text{direct addressing: } \\Theta(1) \\text{ time},\\; \\Theta(|U|) \\text{ space} \\qquad \\text{versus} \\qquad \\text{hashing: } O(1 + \\alpha) \\text{ expected time},\\; \\Theta(n) \\text{ space}',
    note: 'The trade this seat negotiates: direct addressing pays the whole key universe for guaranteed constant time; hashing pays only n cells and settles for an expectation. Everything between the two is collision management.',
  },
  {
    kind: 'heading',
    text: 'Direct addressing: when the table is the key space',
  },
  {
    kind: 'para',
    text: 'Start from the regime with no collisions at all, so that the thing hashing gives up is visible. Direct addressing keeps an array T with one cell for EVERY key in the universe U: cell T[k] holds key k if it is present and holds NIL if it is not. Search is T[k] — one read, Θ(1) guaranteed. Insert and delete are writes to a named cell — Θ(1) guaranteed. There is nothing to analyze; the machine is an addressing scheme, not an algorithm, and no input can make it slow. This is the regime the comparison machines of seats 5.1 through 5.3 were trying to approximate: a perfect direct-address table is what "the answer in one step" actually means.',
  },
  {
    kind: 'para',
    text: 'The bill is space, and the bill is exact: the table needs Θ(|U|) cells whether the dictionary holds 7 keys or 7 million. Our own register makes the point with small numbers. Take the universe to be the six-bit keys 0 through 2⁶ − 1 — that is, 0 through 63 — and the dictionary to hold the seven-key progression register [7, 15, 23, 31, 39, 47, 55], a register of our own construction with step 8, chosen because progressions are exactly the structure real data arrives in: sequential ids, fixed-interval timestamps, block-aligned addresses. The direct-address table needs all 64 cells; the register fills 7 of them; the load is 7/64 and the other 57 cells are idle inventory. The register is ours — study never reproduces — but the lesson is general: a sparse dictionary in a large universe wastes the table.',
  },
  {
    kind: 'example',
    title: 'The space census of a direct-address table on our register',
    steps: [
      'Take the universe U = {0, 1, …, 63}, the six-bit keys, and the register [7, 15, 23, 31, 39, 47, 55] — seven keys, spaced 8 apart, ours to walk.',
      'Now, build the table: cell T[k] exists for every k in U, so the array runs 64 cells deep, and the seven register keys occupy exactly cells 7, 15, 23, 31, 39, 47 and 55 — one cell per key, keyed by value.',
      'So, the census: 64 cells total, 7 occupied, 57 empty — the load against the universe is 7/64 ≈ 0.109, and every empty cell is space paid for the guarantee that key k lives at address k.',
      'Check the price from both sides: search, insert and delete are each one memory access, with no comparisons and no variance — but a 64-bit key universe would demand 2⁶⁴ cells, about 18 quintillion, which no memory on earth holds.',
      'Hence the regime is honest exactly when the universe is small relative to memory, and impossible exactly when keys are wide — the case hashing exists for.',
    ],
    answer: '64 cells for 7 keys — Θ(1) guaranteed operations bought with Θ(|U|) space; at 64-bit keys the table itself is unbuildable, and computed addresses must take over.',
  },
  {
    kind: 'para',
    text: 'So the task is precise: keep the one-step addressing, stop paying for the whole universe. A hash function does it by folding U down to m slots, with m near n instead of near |U| — our register\'s table can hold 7 slots instead of 64. The fold is not free. When a universe of 2⁶⁴ keys lands in m = 7 slots, keys share slots by the pigeonhole principle, and two keys in one slot is a COLLISION. Everything this seat does from here — the division method and its failure, the multiplicative method and its honest census, universal families and the chaining expectations, the occupancy frame — is the accounting for what the fold costs and how to make the cost predictable. The load factor α = n/m is the folding\'s density: at α near 1 the table is full but chains are short, and every expectation below is a function of that one number.',
  },
  {
    kind: 'formula',
    name: 'The load factor',
    latex: '\\alpha = \\frac{n}{m}',
    note: 'Stored keys n over table slots m. The average chain length under chaining, the quantity in every expectation this seat derives, and the number the sibling data-structures book maintains by resizing.',
  },
  {
    kind: 'heading',
    text: 'The division method on our progression register',
  },
  {
    kind: 'para',
    text: 'The simplest fold is the division method: h(k) = k mod m — divide by the table size, keep the remainder, discard the quotient. It is one machine instruction on most processors, it maps any universe into 0 through m − 1, and it is the first hash function every engineer writes. It is also the easiest hash function to defeat, and our register shows it without mercy. Divide 55 by 8: 55 = 6 × 8 + 7, quotient 6 discarded, remainder 7 — slot 7. Divide 47 by 8: 47 = 5 × 8 + 7 — slot 7 again. Every key of the register has the form k = 7 + 8j for j = 0, 1, …, 6, and subtracting the 7 leaves 8j, a multiple of the modulus: k mod 8 = (7 + 8j) mod 8 = 7 for all seven keys. One slot receives the entire dictionary.',
  },
  {
    kind: 'figure',
    caption: 'The division method on the register [7, 15, 23, 31, 39, 47, 55]: at m = 8 all seven keys rain into slot 7 (a seven-way collision, six slots empty); at the prime modulus m = 7 the same keys spread perfectly, one per slot, because the step 8 ≡ 1 (mod 7).',
    svg: alg54DivisionFailureSvg(),
  },
  {
    kind: 'example',
    title: 'The failure walk: one modulus, one remainder, seven keys',
    steps: [
      'Take the division method at m = 8 and walk the register from the top: 55 = 6 × 8 + 7, so h(55) = 7; 47 = 5 × 8 + 7, so h(47) = 7; 39 = 4 × 8 + 7, so h(39) = 7.',
      'Now, see the pattern rather than the arithmetic: each register key is 7 plus a multiple of 8, and 8j mod 8 = 0 for every j, so the remainder is pinned at 7 — the quotient varies, the remainder never does.',
      'So, the census lands: h(7) = h(15) = h(23) = h(31) = h(39) = h(47) = h(55) = 7 — a seven-way collision, with slots 0 through 6 empty and the table\'s usable width reduced to one chain.',
      'Hence the consequence under chaining: every search — successful or not — walks toward a chain of length 7, about 8 probes at a load the table believes is α = 7/8, and the one-step promise of hashing is forfeited entirely on this input.',
    ],
    answer: 'All seven keys reduce to remainder 7 modulo 8 — the register defeats h(k) = k mod 8 completely, not through bad luck but through shared structure with the modulus.',
  },
  {
    kind: 'table',
    caption: 'The two censuses side by side: the same seven keys divided by 8 and by 7.',
    head: ['key k', 'k = q·8 + r → slot at m = 8', 'k = q·7 + r → slot at m = 7'],
    rows: [
      ['7', '0·8 + 7 → slot 7', '1·7 + 0 → slot 0'],
      ['15', '1·8 + 7 → slot 7', '2·7 + 1 → slot 1'],
      ['23', '2·8 + 7 → slot 7', '3·7 + 2 → slot 2'],
      ['31', '3·8 + 7 → slot 7', '4·7 + 3 → slot 3'],
      ['39', '4·8 + 7 → slot 7', '5·7 + 4 → slot 4'],
      ['47', '5·8 + 7 → slot 7', '6·7 + 5 → slot 5'],
      ['55', '6·8 + 7 → slot 7', '7·7 + 6 → slot 6'],
    ],
  },
  {
    kind: 'para',
    text: 'Now read the cure out of the same table, because the right-hand column is not a luckier draw — it is a law. At m = 7 the register\'s step becomes friendly: 8 mod 7 = 1, so each successive key, 8 apart, advances exactly one slot around the table. The walk 7, 15, 23, 31, 39, 47, 55 visits slots 0, 1, 2, 3, 4, 5, 6 in order and fills the table perfectly — seven keys, seven slots, zero collisions. This is the prime-table law, priced on our own register: a prime modulus shares no factor with an arithmetic progression\'s step, so a step d with gcd(d, m) = 1 cycles through ALL m residues before repeating. Composite moduli with small factors do the opposite — m = 8 has factor 8 itself in common with the step, and the progression collapses to a single residue. The engine pins both censuses: all seven keys to slot 7 at m = 8; slots 0 through 6, one key each, at m = 7.',
  },
  {
    kind: 'para',
    text: 'Why primes, in one more sentence of mechanism: any common factor between the data\'s stride and the modulus strands part of the table, and primes are precisely the numbers with no factors to share. That is why the standing advice is to choose m prime and NOT close to a power of 2 — near a power of two, the low-order bits of the key decide the slot, and real keys (aligned addresses, even timestamps) distribute badly in low-order bits. The division method is worth keeping because it is cheap and, with a well-chosen prime, usually fine; what this seat will not do is pretend "usually" is a guarantee. The register just proved the failure is structural, and structure is exactly what an adversary supplies.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'One fixed function can always be defeated',
    text: 'Hold the deepest lesson of the m = 8 census before moving on: the failure needed no extraordinary input. An ordinary arithmetic progression — the most common shape in real data — reduced the table to one usable slot. And an adversary who knows your fixed function h can do far worse on purpose: given h, a worst-case register can be CONSTRUCTED that piles any chosen slot. No fixed hash function escapes this, no matter how clever its arithmetic — the multiplicative method below earns its own honest census for exactly this reason. The randomized cure is universal hashing: stop committing to one function, draw h at random from a family engineered so that ANY fixed register faces an expected collision bill of at most one pair per pair of keys. Part B builds that family and the engine verifies it over all 272 of its members.',
  },
  {
    kind: 'formula',
    name: 'The division method',
    latex: 'h(k) = k \\bmod m',
    note: 'One remainder, one slot. Choose m prime and away from powers of 2 so the modulus shares no structure with the data; our register shows the law at m = 8 versus m = 7.',
  },
  {
    kind: 'para',
    text: 'A forward pointer before part B, so the chapter\'s map stays honest. The seats that follow this one — tries and substring search — are also search machinery, but a trie\'s comparisons are on CHARACTERS of keys rather than on whole keys, which is a different budget with a different analysis, and the KMP machine itself rides chapter 8\'s amortized block where it belongs. This seat stays with computed addresses: part B prices the multiplicative method\'s census on the same register, builds the universal family and enumerates all 272 of its functions, and derives the chaining expectations 1 + α and 1 + (n−1)/(2m) that the exact census at n = 6, m = 4 confirms as 2.5 and 1.625.',
  },
  {
    kind: 'para',
    text: 'And one sentence of framing to carry into part B, since it is the seat\'s thesis stated once more. The comparison floor at n = 1000 is 10 comparisons because SOME input forces it — the floor is a guarantee over all inputs. The hashing prices this seat derives — 2.5 probes unsuccessful, 1.625 successful, a max chain of 2.818359375 — are EXPECTATIONS over a randomization: real bills on average, but no promise about any single table. The honest question, which part C finally assembles into a ledger, is what the gap between "about 3 probes expected" and "10 comparisons guaranteed" is worth, and what must be paid — a family of functions, a random draw, a residual risk — to bank the difference.',
  },
]

// ---------------------------------------------------------------------------
// seat 54 part part-alg54-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 73 · algorithms ch.5 · seat 5.4 'Hashing as a Randomized     */
/*  Analysis' — part B: the multiplicative witness ([2,2,1,1,0,0,7],    */
/*  four distinct slots — no cure from the golden constant), universal  */
/*  hashing (the 272-function family census, 12/17 = 0.705882, 112      */
/*  collision-free), chaining's exact census at n = 6, m = 4 (2.5,      */
/*  1.625, 2.818359375 over all 4⁶ = 4096), and the balls-and-bins      */
/*  occupancy frame (2.408179012 at n = m = 6; 3.004472 / 4.610671 /    */
/*  6.105410 at 1000 / 10⁶ / 10⁹ vs floors 10 / 20 / 30).               */
/*  Body figures: alg54MultiplicativeSvg, alg54UniversalFamilySvg,      */
/*  alg54ChainingCensusSvg, alg54MaxLoadChartSvg.                       */
/* ------------------------------------------------------------------ */

/* Body figure — the multiplicative table on the progression register:
   slots [2,2,1,1,0,0,7], pairs at slots 2, 1, 0, the A-constant note,
   and the honest census box. */
function alg54MultiplicativeSvg(): string {
  let art = ''
  const slots: string[][] = [['39', '47'], ['23', '31'], ['7', '15'], [], [], [], [], ['55']]
  const x0 = 150
  const cw = 80
  const gap = 10
  for (let i = 0; i < 8; i++) {
    const x = x0 + i * (cw + gap)
    art += `<text x="${x + cw / 2}" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">slot ${i}</text>`
    art += `<rect x="${x}" y="80" width="${cw}" height="130" rx="6" fill="#ffffff" stroke="${slots[i].length > 1 ? '#7c3aed' : '#64748b'}" stroke-width="${slots[i].length > 1 ? 1.8 : 1.2}"/>`
    for (let j = 0; j < slots[i].length; j++) {
      const cy = 88 + j * 32
      art += `<rect x="${x + 10}" y="${cy}" width="${cw - 20}" height="26" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="1.1"/>`
      art += `<text x="${x + cw / 2}" y="${cy + 18}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${slots[i][j]}</text>`
    }
    if (slots[i].length === 2) {
      art += `<text x="${x + cw / 2}" y="226" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7c3aed">pair</text>`
    }
    if (i === 7) {
      art += `<text x="${x + cw / 2}" y="226" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">alone</text>`
    }
  }
  art += `<text x="80" y="150" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">h(k) =</text>`
  art += `<text x="80" y="166" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">⌊8 · frac(A·k)⌋</text>`
  art += `<rect x="150" y="246" width="710" height="54" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>`
  art += `<text x="505" y="269" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">A = (√5 − 1)/2 = 0.6180339887498949 — the golden-ratio conjugate, one multiply and one truncate</text>`
  art += `<text x="505" y="290" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">no division, no primality requirement — and no magic: each key advances frac by frac(8A) = 0.944272, a slow glide</text>`
  art += `<rect x="150" y="318" width="710" height="66" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/>`
  art += `<text x="505" y="343" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">THE HONEST CENSUS — slots [2, 2, 1, 1, 0, 0, 7]: FOUR distinct slots, pairs at slots 2, 1, 0, and 55 alone at slot 7</text>`
  art += `<text x="505" y="368" text-anchor="middle" font-size="11.5" font-weight="600" fill="#7c3aed">the golden-ratio constant did not cure this register — the cure was the prime modulus m = 7 of part A</text>`
  art += `<text x="490" y="412" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">seven keys sample seven points of a gentle glide — adjacent progression keys stay adjacent until the wrap, and the pairs are the receipt</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 430" role="img" aria-label="The multiplicative method applied to the register 7, 15, 23, 31, 39, 47, 55 with m equals 8 and the golden-ratio constant A equals 0.6180339887498949, using h of k equals floor of 8 times the fractional part of A times k. The table shows slot 0 holding the pair 39 and 47, slot 1 holding the pair 23 and 31, slot 2 holding the pair 7 and 15, slots 3 through 6 empty, and slot 7 holding 55 alone — the pinned census 2, 2, 1, 1, 0, 0, 7 with four distinct slots. The note box gives the constant and the honest conclusion: the golden-ratio constant did not cure this register; the cure was the prime modulus m equals 7." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="1000" height="430" fill="#ffffff"/>
  <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE MULTIPLICATIVE METHOD ON THE REGISTER — A = (√5 − 1)/2, m = 8</text>
  ${art}
</svg>`
}

/* Body figure — the universal-family census: all 272 functions as a
   histogram over collision pairs (112 / 128 / 32), the expected-pairs
   marker at 0.705882 and the C(4,2)/m = 1 bound. LINEAR axes. */
function alg54UniversalFamilySvg(): string {
  let art = ''
  const base = 360
  const top = 80
  const scale = (base - top) / 140
  for (const t of [0, 35, 70, 105, 140]) {
    const y = base - t * scale
    art += `<line x1="120" y1="${y}" x2="930" y2="${y}" stroke="#e2e8f0" stroke-width="1"/>`
    art += `<text x="112" y="${y + 4}" text-anchor="end" font-size="10.5" fill="#64748b">${t}</text>`
  }
  art += `<line x1="120" y1="${base}" x2="930" y2="${base}" stroke="#334155" stroke-width="1.6"/>`
  const bar = (cx: number, count: number, fill: string, stroke: string): string => {
    const h = count * scale
    return `<rect x="${cx - 80}" y="${base - h}" width="160" height="${h}" fill="${fill}" fill-opacity="0.75" stroke="${stroke}" stroke-width="1.8"/>` +
      `<text x="${cx}" y="${base - h + 24}" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">${count}</text>`
  }
  art += bar(180, 112, '#059669', '#059669')
  art += bar(460, 128, '#2563eb', '#2563eb')
  art += bar(740, 32, '#64748b', '#334155')
  const ex = 180 + 0.705882 * 280
  art += `<line x1="${ex}" y1="${top}" x2="${ex}" y2="${base}" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="7 4"/>`
  art += `<text x="${ex - 8}" y="100" text-anchor="end" font-size="11" font-weight="700" fill="#2563eb">E[pairs] = 12/17 = 0.705882</text>`
  const bx = 180 + 280
  art += `<line x1="${bx}" y1="${top}" x2="${bx}" y2="${base}" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="3 4"/>`
  art += `<text x="${bx + 8}" y="118" text-anchor="start" font-size="11" font-weight="700" fill="#7c3aed">the universal bound: C(4,2)/m = 1</text>`
  art += `<text x="180" y="380" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">0 pairs</text>`
  art += `<text x="460" y="380" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">1 pair</text>`
  art += `<text x="740" y="380" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">2 pairs</text>`
  art += `<text x="60" y="66" font-size="11" font-weight="700" fill="#334155">functions (count)</text>`
  art += `<text x="525" y="404" text-anchor="middle" font-size="11" font-weight="600" fill="#64748b">collision pairs per function — linear scale</text>`
  art += `<rect x="120" y="420" width="810" height="36" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`
  art += `<text x="525" y="443" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">112 collision-free · 128 one-pair · 32 two-pair · 0 collapses — 192 total pairs = 272 × 12/17, every pair colliding in exactly 32 functions</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 980 470" role="img" aria-label="The universal-family census as a histogram over all 272 functions of the family h a b equals ((a k plus b) mod 17) mod 6 on the witness keys 2, 5, 10 and 14. On a linear count axis, 112 functions produce zero collision pairs, 128 produce exactly one pair, and 32 produce two pairs; a dashed blue marker sits at the expected pairs per function, 12 over 17 equals 0.705882, and a dashed purple marker marks the universal bound C of 4 choose 2 over m equals 1, which the expectation stays under. The strip below totals 192 colliding pairs and records that every one of the six witness pairs collides in exactly 32 functions and that zero functions collapse all four keys." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="980" height="470" fill="#ffffff"/>
  <text x="490" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE UNIVERSAL-FAMILY CENSUS — ALL 272 FUNCTIONS, p = 17, m = 6, KEYS [2, 5, 10, 14]</text>
  ${art}
</svg>`
}

/* Body figure — the exact chaining census at n = 6, m = 4: a
   representative chain configuration plus the three tagged engine
   numbers (2.5, 1.625, 2.818359375). */
function alg54ChainingCensusSvg(): string {
  let art = ''
  const rows: Array<{ slot: string; keys: string[]; empty: boolean }> = [
    { slot: 'slot 0', keys: ['39', '47'], empty: false },
    { slot: 'slot 1', keys: ['23', '31'], empty: false },
    { slot: 'slot 2', keys: ['7', '15'], empty: false },
    { slot: 'slot 3', keys: [], empty: true },
  ]
  rows.forEach((r, i) => {
    const y = 84 + i * 62
    art += `<rect x="70" y="${y}" width="70" height="40" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`
    art += `<text x="105" y="${y + 25}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">${r.slot}</text>`
    r.keys.forEach((k, j) => {
      const x = 180 + j * 120
      art += `<rect x="${x}" y="${y}" width="90" height="40" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/>`
      art += `<text x="${x + 45}" y="${y + 25}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${k}</text>`
      art += `<line x1="${x + 90}" y1="${y + 20}" x2="${x + 108}" y2="${y + 20}" stroke="#334155" stroke-width="1.6"/>`
      art += `<polygon points="${x + 108},${y + 15} ${x + 118},${y + 20} ${x + 108},${y + 25}" fill="#334155"/>`
    })
    if (r.empty) {
      art += `<rect x="180" y="${y}" width="90" height="40" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 4"/>`
      art += `<text x="225" y="${y + 25}" text-anchor="middle" font-size="11" font-weight="600" fill="#94a3b8">empty</text>`
      art += `<text x="300" y="${y + 25}" text-anchor="middle" font-size="11" font-weight="600" fill="#64748b">an unsuccessful hit here costs 1 probe — the null check</text>`
    }
  })
  art += `<text x="300" y="352" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">one representative configuration — the multiplicative witness's own placement of six keys (chains 2, 2, 2, 0) — NOT the census average</text>`
  art += `<text x="300" y="372" text-anchor="middle" font-size="10.5" fill="#64748b">its slot-averaged unsuccessful cost (3 + 3 + 3 + 1)/4 = 2.5 is an identity, (n + m)/m, for every configuration</text>`
  const chip = (y: number, stroke: string, big: string, l1: string, l2: string): string =>
    `<rect x="640" y="${y}" width="290" height="74" rx="10" fill="#ffffff" stroke="${stroke}" stroke-width="2"/>` +
    `<text x="785" y="${y + 30}" text-anchor="middle" font-size="17" font-weight="700" fill="${stroke}">${big}</text>` +
    `<text x="785" y="${y + 50}" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">${l1}</text>` +
    `<text x="785" y="${y + 66}" text-anchor="middle" font-size="10.5" fill="#64748b">${l2}</text>`
  art += chip(84, '#2563eb', '2.5', 'E[unsuccessful probes] = 1 + n/m', 'exact over all 4⁶ = 4096 assignments')
  art += chip(172, '#059669', '1.625', 'E[successful probes] = 1 + (n−1)/(2m)', 'half the chain lies behind the key, on average')
  art += chip(260, '#7c3aed', '2.818359375', 'E[max chain length] — the fragile statistic', 'averaged over all 4096; no single table owns it')
  art += `<text x="490" y="406" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">α = n/m = 6/4 = 1.5 — six keys, four slots, simple uniform hashing, all 4096 assignments enumerated</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 980 430" role="img" aria-label="The exact chaining census at n equals 6 keys in m equals 4 slots under simple uniform hashing. On the left, one representative configuration with slot 0 holding the chain 39 then 47, slot 1 holding 23 then 31, slot 2 holding 7 then 15, and slot 3 empty — the multiplicative witness's own placement, chains 2, 2, 2, 0, which is not the census average; its slot-averaged unsuccessful cost of 3 plus 3 plus 3 plus 1 over 4 equals 2.5 is an identity for every configuration. On the right, three tagged engine numbers: expected unsuccessful probes 2.5 equals 1 plus n over m, expected successful probes 1.625 equals 1 plus n minus 1 over 2m, and expected maximum chain length 2.818359375, each exact over all 4096 assignments." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="980" height="430" fill="#ffffff"/>
  <text x="490" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">CHAINING AT n = 6, m = 4 — THE EXACT CENSUS OVER ALL 4⁶ = 4096 ASSIGNMENTS</text>
  ${art}
</svg>`
}

/* Body figure — the balls-and-bins census: the exact E[max load] point
   at n = m = 6 (2.408179012) and the asymptotic frame sampled at
   n = 1000, 10⁶, 10⁹ (3.004472, 4.610671, 6.105410) against the
   comparison floor (10, 20, 30). LINEAR axes. */
function alg54MaxLoadChartSvg(): string {
  let art = ''
  const base = 400
  const topY = 60
  const yOf = (v: number): number => base - (v / 32) * (base - topY)
  for (let t = 0; t <= 30; t += 5) {
    const y = yOf(t)
    art += `<line x1="130" y1="${y}" x2="940" y2="${y}" stroke="#e2e8f0" stroke-width="1"/>`
    art += `<text x="122" y="${y + 4}" text-anchor="end" font-size="10.5" fill="#64748b">${t}</text>`
  }
  art += `<line x1="130" y1="${base}" x2="940" y2="${base}" stroke="#334155" stroke-width="1.6"/>`
  const xs = [260, 480, 700, 920]
  const frame = [2.408179012, 3.004472, 4.610671, 6.105410]
  for (let i = 0; i < 3; i++) {
    art += `<line x1="${xs[i]}" y1="${yOf(frame[i])}" x2="${xs[i + 1]}" y2="${yOf(frame[i + 1])}" stroke="#059669" stroke-width="2.4"/>`
  }
  const dot = (x: number, v: number, stroke: string, fill: string): string =>
    `<circle cx="${x}" cy="${yOf(v)}" r="6" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
  for (let i = 0; i < 4; i++) art += dot(xs[i], frame[i], '#059669', '#ffffff')
  art += `<circle cx="${xs[0]}" cy="${yOf(frame[0])}" r="9" fill="none" stroke="#7c3aed" stroke-width="2"/>`
  const floors: Array<[number, number, string]> = [[xs[1], 10, '10'], [xs[2], 20, '20'], [xs[3], 30, '30']]
  for (let i = 0; i < 2; i++) {
    art += `<line x1="${floors[i][0]}" y1="${yOf(floors[i][1])}" x2="${floors[i + 1][0]}" y2="${yOf(floors[i + 1][1])}" stroke="#2563eb" stroke-width="2.4"/>`
  }
  for (const f of floors) art += dot(f[0], f[1], '#2563eb', '#ffffff')
  const lab = (x: number, v: number, text: string, fill: string, dy: number, anchor: string): string =>
    `<text x="${x}" y="${yOf(v) + dy}" text-anchor="${anchor}" font-size="11.5" font-weight="700" fill="${fill}">${text}</text>`
  art += lab(xs[0], frame[0], 'exact census 2.408179012', '#7c3aed', 22, 'middle')
  art += lab(xs[1], frame[1], '3.004472', '#059669', 24, 'middle')
  art += lab(xs[2], frame[2], '4.610671', '#059669', 24, 'middle')
  art += lab(xs[3], frame[3], '6.105410', '#059669', 24, 'end')
  art += lab(xs[1], 10, '10 — lg(1001) = 9.967226', '#2563eb', -12, 'middle')
  art += lab(xs[2], 20, '20', '#2563eb', -12, 'middle')
  art += lab(xs[3], 30, '30', '#2563eb', -12, 'end')
  const xt: Array<[number, string]> = [[xs[0], 'n = 6 (exact)'], [xs[1], 'n = 1000'], [xs[2], 'n = 10⁶'], [xs[3], 'n = 10⁹']]
  for (const t of xt) art += `<text x="${t[0]}" y="424" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">${t[1]}</text>`
  art += `<text x="60" y="46" font-size="11" font-weight="700" fill="#334155">probes / comparisons</text>`
  art += `<text x="535" y="448" text-anchor="middle" font-size="11" font-weight="600" fill="#64748b">four sampled sizes, linear scale — the frame is plotted at its sampled points, not a continuous curve</text>`
  art += `<rect x="520" y="66" width="330" height="76" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`
  art += `<line x1="536" y1="88" x2="576" y2="88" stroke="#059669" stroke-width="2.4"/>`
  art += `<text x="584" y="92" font-size="11" font-weight="700" fill="#1e293b">E[max load] — frame lg n / lg lg n (expected)</text>`
  art += `<line x1="536" y1="116" x2="576" y2="116" stroke="#2563eb" stroke-width="2.4"/>`
  art += `<text x="584" y="120" font-size="11" font-weight="700" fill="#1e293b">comparison floor lg(n+1) (guaranteed)</text>`
  art += `<text x="535" y="474" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">the frame adds about 1.5 probes per 1000× of n; the floor adds 10 comparisons — and the frame is an EXPECTATION, not a guarantee</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 490" role="img" aria-label="The max-load census and the asymptotic frame on linear axes. The green line is the expected maximum load, the frame lg n over lg lg n, sampled at four sizes: the exact balls-and-bins census point 2.408179012 at n equals m equals 6, circled in purple, then 3.004472 at n equals 1000, 4.610671 at n equals 10 to the sixth, and 6.105410 at n equals 10 to the ninth. The blue line is the guaranteed comparison floor lg of n plus 1, at about 10, 20 and 30 for the same three large sizes, with lg 1001 equals 9.967226 labeled at n equals 1000. The gap widens with size: the frame adds roughly 1.5 probes per thousandfold increase in n while the floor adds 10 comparisons, and the frame prices an expectation, not a guarantee." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="1000" height="490" fill="#ffffff"/>
  <text x="500" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE MAX-LOAD CENSUS AND THE GLACIAL FRAME — E[max load] vs THE COMPARISON FLOOR</text>
  ${art}
</svg>`
}

export const blocks54b: Block[] = [
  {
    kind: 'heading',
    text: 'The multiplicative method: the golden-ratio constant, honestly priced',
  },
  {
    kind: 'para',
    text: 'Part A left the division method with a warning: a fixed modulus can share structure with the data, and our progression register shared all of it. The multiplicative method changes the arithmetic in a bid for independence from the keys\' shape. It works in two steps: multiply the key by a fixed constant A between 0 and 1, keep only the FRACTIONAL part of the product, then scale by the table size and floor: $h(k) = \\lfloor m \\cdot \\text{frac}(A \\cdot k) \\rfloor$. No division is performed, so the method is cheap on hardware; no primality is demanded of m, so it pairs naturally with power-of-two tables, where the scale-and-floor becomes a shift; and nothing about the key\'s low-order bits decides alone. The constant does all the work, and forty years of practice have converged on one classic choice.',
  },
  {
    kind: 'para',
    text: 'The classic choice is A = (√5 − 1)/2 = 0.6180339887498949, the conjugate of the golden ratio — Knuth\'s suggestion, drawn from the theory of irrational rotations. The intuition is worth one sentence: for an irrational A, the sequence of fractional parts frac(A·k) can never land exactly on an integer, and the golden-ratio conjugate is the irrational that stays FARTHEST from integers longest — the constant that spreads successive fractional parts around the interval [0, 1) as evenly as the mathematics of rotation allows. That is a real, provable spreading property, and it is why this constant survives in textbooks. But notice what the property is: a statement about the average behavior of many multiples, not a promise about seven particular keys. Our register will price the difference.',
  },
  {
    kind: 'table',
    caption: 'The multiplicative walk, key by key: A = 0.6180339887498949, m = 8, h(k) = ⌊8 · frac(A·k)⌋.',
    head: ['key k', 'A·k', 'frac(A·k)', '8 · frac(A·k)', 'slot h(k)'],
    rows: [
      ['7', '4.326238', '0.326238', '2.609903', '2'],
      ['15', '9.270510', '0.270510', '2.164079', '2'],
      ['23', '14.214782', '0.214782', '1.718254', '1'],
      ['31', '19.159054', '0.159054', '1.272429', '1'],
      ['39', '24.103326', '0.103326', '0.826604', '0'],
      ['47', '29.047597', '0.047597', '0.380780', '0'],
      ['55', '33.991869', '0.991869', '7.934955', '7'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The multiplicative table on the register: slots [2, 2, 1, 1, 0, 0, 7] — four distinct slots, pairs at slots 2, 1, 0, and 55 alone at slot 7. The golden-ratio constant does not cure this register; the cure was the prime modulus.',
    svg: alg54MultiplicativeSvg(),
  },
  {
    kind: 'para',
    text: 'Read the census off the table and the figure: the seven slots are [2, 2, 1, 1, 0, 0, 7] — FOUR distinct slots, with the pairs (7, 15) at slot 2, (23, 31) at slot 1, (39, 47) at slot 0, and 55 alone at slot 7. Against part A\'s division census this is progress — four usable slots instead of one — and against the golden constant\'s reputation it is a rebuke. The mechanism is visible in the fractional-part column: since A·(7 + 8j) = 7A + 8Aj, each step of the progression advances the fractional part by frac(8·A) = 0.944272 — equivalently, backwards by 0.055728 — so the seven fracs glide 0.326238, 0.270510, 0.214782, 0.159054, 0.103326, 0.047597, and then wrap to 0.991869. Adjacent keys of the progression sample adjacent points of a gentle glide, and the golden constant\'s even spreading, which needs MANY sample points to manifest, has only seven to work with. The result is three tidy clumps and a loner.',
  },
  {
    kind: 'para',
    text: 'The lesson is the one this seat keeps buying tickets to. The golden-ratio constant is a good DEFAULT — its spreading property is real and it pays off on large, unstructured registers — but it is still ONE FIXED FUNCTION, and part A\'s warning applies to it verbatim: any fixed function can be defeated by input constructed to its arithmetic. Our register was not even adversarial; it was an ordinary progression, the most common shape in real data, and it still produced three collisions where the prime modulus of part A produced none. Honest bookkeeping says: multiplicative hashing costs one multiply instead of one divide, tolerates any m, and delivers no cure for structure. The cure has to come from somewhere else — from randomizing the function itself.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'No magic constant',
    text: 'It is tempting to read the multiplicative method as folklore does — "the golden constant fixes hashing" — and the honest census is the antidote. Slots [2, 2, 1, 1, 0, 0, 7] is a fine bill for a one-multiply method, but it is not a cure: four distinct slots, three collision pairs, on seven keys that the division method handled perfectly at m = 7. Constants spread; they do not guarantee. The only machinery in this seat that bounds collisions for ANY register is the universal family below, and its bound holds because the function is drawn at random — not because a constant is golden.',
  },
  {
    kind: 'heading',
    text: 'Universal hashing: making the randomness lawful',
  },
  {
    kind: 'para',
    text: 'Here is the disease, named precisely. A fixed hash function partitions the universe once and forever, and an input that knows the partition can pile any slot it likes — our progression register did it by accident, and an adversary does it on purpose. The cure is to move the randomness from the DATA to the FUNCTION: fix a family H of hash functions, and at setup time draw one h from H uniformly at random, committing to it only for the life of the table. The keys may be chosen by an adversary who knows H perfectly — the adversary cannot know which member was drawn. The analysis question becomes: what does a random member of H do to any FIXED set of keys? A family is called UNIVERSAL when it answers well: for every pair of distinct keys x and y, at most |H|/m members of H send them to the same slot. Equivalently, drawing h at random makes the collision probability of any fixed pair at most 1/m — no assumption about the keys\' distribution is needed, because the randomness is ours.',
  },
  {
    kind: 'equation',
    latex: 'h_{a,b}(k) = ((a \\cdot k + b) \\bmod p) \\bmod m, \\quad a \\in \\{1, \\dots, p-1\\}, \\; b \\in \\{0, \\dots, p-1\\}',
    note: 'The mod-mod family: p a prime at least as large as the universe, m the table size. It has (p−1)·p members, and it is universal — the engine verifies the bound exactly on our witness below.',
  },
  {
    kind: 'para',
    text: 'Our witness family is the smallest clean instance of that construction. Take p = 17 (prime), m = 6, and the four-key register X = [2, 5, 10, 14]. The family holds (p − 1)·p = 16 × 17 = 272 functions — one for every choice of a from 1 through 16 and b from 0 through 16 — and the engine enumerated ALL 272, every function evaluated on all four keys. No sampling, no Monte Carlo: the census below is exact, the way this chapter\'s censuses always are. The witness keys are deliberately small so the arithmetic can be checked by hand — the L2 exercises walk two members of the family digit by digit, one from each side of the census.',
  },
  {
    kind: 'example',
    title: 'Evaluating one member of the family: a = 3, b = 4 on the witness',
    steps: [
      'Take the member h with a = 3, b = 4 from the p = 17, m = 6 family, so h(k) = ((3k + 4) mod 17) mod 6, and evaluate the witness key k = 2: 3·2 + 4 = 10, then 10 mod 17 = 10, then 10 mod 6 = 4 — slot 4.',
      'Now, k = 5: 3·5 + 4 = 19, and 19 mod 17 = 2, and 2 mod 6 = 2 — slot 2; k = 10: 3·10 + 4 = 34, and 34 mod 17 = 0, and 0 mod 6 = 0 — slot 0.',
      'Now, k = 14: 3·14 + 4 = 46, and 46 mod 17 = 46 − 34 = 12, and 12 mod 6 = 0 — slot 0, the same slot as k = 10: this member collides exactly the pair (10, 14).',
      'So, the member\'s census is [4, 2, 0, 0] — one colliding pair out of the six possible pairs, which places it among the 128 one-pair functions of the family\'s histogram, safely away from the 32 two-pair functions and far from any collapse.',
    ],
    answer: 'h with a = 3, b = 4 sends the witness to slots [4, 2, 0, 0] — one colliding pair, (10, 14); a typical member of a lawful family, not a defective one.',
  },
  {
    kind: 'para',
    text: 'Now the family\'s whole bill, exactly. Across all 272 functions on the four-key witness there are 192 colliding pairs in total, so the expected number of collision pairs per function is 192/272 = 12/17 = 0.705882. The universal property demands that this expectation be at most C(4, 2)/m = 6/6 = 1, and it is — with room to spare, because the mod-mod construction undershoots its allowance: each individual pair collides in exactly 32 of the 272 functions, a probability of 32/272 = 2/17 ≈ 0.117647, comfortably under the 1/m = 1/6 ≈ 0.166667 that universality promises. The distribution has three tiers: 112 of the 272 functions produce ZERO collisions on the witness, 128 produce exactly one pair, and 32 produce two pairs. And no member of the family collapses all four keys into one slot — zero functions out of 272 manage the failure mode that m = 8 inflicted on part A\'s register without any adversary\'s help.',
  },
  {
    kind: 'figure',
    caption: 'The census of all 272 functions by collision-pair count: 112 collision-free, 128 one-pair, 32 two-pair; the expected pairs per function is 12/17 = 0.705882, under the universal bound C(4,2)/m = 1; every pair collides in exactly 32 functions.',
    svg: alg54UniversalFamilySvg(),
  },
  {
    kind: 'derivation',
    title: 'The universal property: expected pairs bounded by C(|X|, 2)/m',
    statement: 'Price the expected number of colliding pairs for a fixed key set X under a function drawn uniformly from a universal family, and verify the bound on the 272-function census.',
    steps: [
      { label: 'the pairwise probability', formula: '\\Pr[h(x) = h(y)] \\le \\frac{1}{m} \\quad \\text{for all fixed } x \\ne y', explanation: 'The definition of a universal family says at most |H|/m of its members collide a given distinct pair, so a uniform draw collides it with probability at most 1/m. On our witness the bound is tight in structure and loose in value: each of the six pairs collides in exactly 32 of 272 functions, and 32/272 = 2/17 ≈ 0.117647 sits under 1/6 ≈ 0.166667.' },
      { label: 'linearity over the pairs', formula: '\\mathbb{E}[\\text{pairs}] = \\sum_{\\{x, y\\} \\subseteq X} \\Pr[h(x) = h(y)] \\le \\binom{|X|}{2} \\Big/ m', explanation: 'The expected number of colliding pairs is the sum, over all pairs, of their collision probabilities — linearity of expectation needs no independence, which is exactly why the argument survives an adversarial choice of X. The witness has C(4, 2) = 6 pairs, each capped at 1/6.' },
      { label: 'the census verification', formula: '\\frac{12}{17} = 0.705882 \\le \\binom{4}{2}/6 = 1', explanation: 'The engine\'s exact census totals 192 colliding pairs over 272 functions, giving 192/272 = 12/17 ≈ 0.705882 — the bound holds with margin, and the margin is the construction undershooting its allowance pair by pair (2/17 against 1/6).' },
      { label: 'what it does not promise', formula: '\\text{pairs are capped; chains are not}', explanation: 'The property prices PAIRS in expectation over the family draw — it says nothing directly about the longest chain, and a specific drawn member can still collide the witness: 128 members carry one pair and 32 carry two. Occupation of the worst slot is a different census, taken in the balls-and-bins section below.' },
      { label: 'the zero-collapse fact', formula: '\\text{functions collapsing all four keys} = 0', explanation: 'Among all 272 members, none sends all four witness keys to one slot — a census fact of this family on this witness, reported exactly as enumerated. It is the family\'s most visible break with the m = 8 failure, where one fixed function achieved a seven-way pile-up without any randomization at all.' },
    ],
    result: 'For any fixed keys X, a universal family delivers E[collision pairs] ≤ C(|X|, 2)/m — verified exactly at 12/17 = 0.705882 ≤ 1 over all 272 functions, with 112 collision-free members and zero collapses.',
  },
  {
    kind: 'heading',
    text: 'Chaining: the exact census at n = 6, m = 4',
  },
  {
    kind: 'para',
    text: 'Universal hashing lawfully randomizes WHERE keys go; chaining is the discipline that lives with wherever they went. Each slot keeps a linked list — every key that hashes to slot j joins slot j\'s chain — so search cost is a walk: unsuccessful searches walk the whole chain plus the null check, successful searches stop partway. The single number governing the walks is the load factor α = n/m, which at n = 6 keys and m = 4 slots reads α = 1.5. The model is simple uniform hashing: each key lands in each slot with probability 1/4, independently of the others. And because the model is fully specified, the engine can do what this chapter always does — enumerate the ENTIRE probability space. Each of the 6 keys independently chooses one of 4 slots, so there are 4⁶ = 4096 assignments, and the census averages every statistic over all of them, exactly.',
  },
  {
    kind: 'figure',
    caption: 'The chaining census at n = 6, m = 4: a representative configuration (chains 2, 2, 2, 0 — the multiplicative witness\'s placement, not the average) beside the three exact engine numbers — 2.5 unsuccessful, 1.625 successful, 2.818359375 expected max chain.',
    svg: alg54ChainingCensusSvg(),
  },
  {
    kind: 'derivation',
    title: 'Chaining, unsuccessful: E[probes] = 1 + alpha',
    statement: 'Derive the expected probe count of an unsuccessful search under simple uniform hashing, and verify the exact census value 2.5 at n = 6, m = 4.',
    steps: [
      { label: 'what a failed walk pays', formula: '\\text{probes} = 1 + \\text{(keys in the queried chain)}', explanation: 'An unsuccessful search walks every stored key in its chain, comparing against each, and then performs the null check that ends the list — one probe per chain occupant plus one. The bill depends only on the length of the chain the query lands in.' },
      { label: 'average over the slots — an identity', formula: '\\frac{1}{m}\\sum_{j} (c_j + 1) = \\frac{n + m}{m} = 1 + \\frac{n}{m}', explanation: 'The chain lengths c_j of ANY fixed table sum to n, so the average unsuccessful cost over the m slots is (n + m)/m = 1 + α — an identity that holds for every configuration, fair or terrible. The model\'s randomness is needed only for one thing: that the QUERY lands uniformly, as it does when the query key is unknown to the table.' },
      { label: 'the uniform model supplies the mean', formula: '\\mathbb{E}[c_j] = \\frac{n}{m} = \\alpha = 1.5', explanation: 'Under simple uniform hashing each of the n keys contributes 1/m to slot j, so the expected chain length is α; at n = 6, m = 4 the load is 1.5, and the formula prices an unsuccessful search at 1 + 1.5 = 2.5 probes.' },
      { label: 'the exact census', formula: '\\text{all } 4096 \\text{ assignments} \\;\\Rightarrow\\; 2.5 \\text{ exactly}', explanation: 'The engine enumerated all 4096 assignments and averaged the probe count of an unsuccessful lookup into slot 0 over every one of them — the result is 2.5 exactly, the formula\'s value to the digit, because the identity in the second step makes the model average and the slot average coincide.' },
      { label: 'expectation, not configuration', formula: '\\mathbb{E} = 2.5 \\;\\ne\\; \\text{every table}', explanation: 'Individual assignments stray far from 2.5 — the all-in-one-slot assignment makes an unsuccessful probe cost 7 — but the census averages over the model, and the model\'s average is exactly 1 + α. That is the shape of every honest hashing claim this seat makes.' },
    ],
    result: 'E[unsuccessful probes] = 1 + α = 2.5 exactly at n = 6, m = 4 — an identity in the chain lengths, confirmed by enumerating all 4⁶ = 4096 assignments.',
  },
  {
    kind: 'derivation',
    title: 'Chaining, successful: E[probes] = 1 + (n−1)/(2m)',
    statement: 'Derive the expected probe count of a successful search under simple uniform hashing, and verify the exact census value 1.625 at n = 6, m = 4.',
    steps: [
      { label: 'what a found key pays', formula: '\\text{probes} = 1 + \\text{(chain mates stored after it)}', explanation: 'A successful search for key x walks x\'s chain from the head, comparing against the keys stored AHEAD of x — under head insertion, those are exactly the mates that were inserted after x. The bill is one plus the number of chain mates that arrived later.' },
      { label: 'the pairwise count', formula: '\\text{each of } n - 1 \\text{ others contributes } \\frac{1}{2} \\cdot \\frac{1}{m}', explanation: 'Take any other key y: it lands in x\'s slot with probability 1/m, and IF it does, the order of arrival makes it land after x half the time — so y adds 1/(2m) to x\'s expected tail. Summing over the n − 1 other keys gives (n − 1)/(2m); no independence between the keys is required, only the uniform model per key.' },
      { label: 'the exact value', formula: '1 + \\frac{5}{8} = 1.625 \\text{ exactly}', explanation: 'At n = 6, m = 4 the tail is (6 − 1)/(2·4) = 5/8 = 0.625, so the formula prices a successful search at 1.625 probes. The engine\'s census scores every key of every one of the 4096 assignments and averages — 1.625 exactly, the formula to the digit.' },
      { label: 'successful versus unsuccessful', formula: '2.5 - 1.625 = 0.875', explanation: 'The successful walk is cheaper because it stops mid-chain — on average HALF of the key\'s own chain lies behind it, so its expectation is roughly 1 + α/2 rather than 1 + α. The gap 0.875 at α = 1.5 is the honest geometry of chains, not an artifact of the witness.' },
      { label: 'what the model integrates over', formula: '\\text{assignments and arrival orders}', explanation: 'The census holds the register\'s insertion order fixed and lets the model randomize slots; the 1/(2m) half-factor does the work of averaging over arrival orders analytically. The exact number 1.625 is therefore the model\'s full bill, not one table\'s — the representative configuration in the figure, whose per-key cost is 1.5, sits below it honestly.' },
    ],
    result: 'E[successful probes] = 1 + (n − 1)/(2m) = 1.625 exactly at n = 6, m = 4 — half the chain behind the key on average, verified over all 4⁶ = 4096 assignments.',
  },
  {
    kind: 'para',
    text: 'The third number in the census is the one to respect. E[max chain length] = 2.818359375 averages the LONGEST chain over all 4096 assignments — and it is the fragile statistic, the one whose behavior is governed by the tail rather than the mean. The representative configuration drawn in the figure has max chain 2, below the expectation, while other assignments reach 4, 5, even 7; the average lands at 2.818359375. Notice also what the figure\'s note says about the identity: for THAT configuration the slot-averaged unsuccessful cost is (3 + 3 + 3 + 1)/4 = 2.5 — the identity (n + m)/m at work — which equals the model\'s expectation even though the configuration itself is not average. The unsuccessful number is robust because it is an identity in the loads; the max-chain number is delicate because it is a tail. That fragility is the subject of the last section.',
  },
  {
    kind: 'heading',
    text: 'Balls into bins: the max load and the glacial frame',
  },
  {
    kind: 'para',
    text: 'Strip chaining down to its skeleton and the classical occupancy problem appears: throw n balls into m bins uniformly at random and ask how crowded the WORST bin gets. The balls are keys, the bins are slots, and the max load is the longest chain — the number that determines the worst probe count a real table will suffer. The balanced look of α = 1 is deceiving, because the max load is not the average load. Our exact witness: n = m = 6, all 6⁶ = 46,656 assignments enumerated by the engine, E[max load] = 2.408179012. Six balls, six bins, perfectly balanced load — and the fullest bin still averages more than 2 occupants. Occupancy is the price the worst slot pays for everyone else\'s comfort, and it is charged even at the fairest load.',
  },
  {
    kind: 'derivation',
    title: 'The occupancy frame: E[max load] = Θ(lg n / lg lg n)',
    statement: 'Sketch why the expected maximum load grows like lg n over lg lg n, verify the exact witness 2.408179012 at n = m = 6, and sample the frame at the three pinned sizes against the comparison floor.',
    steps: [
      { label: 'the tail of one bin', formula: '\\Pr[\\text{one bin holds at least } t] \\le \\binom{n}{t} \\Big/ \\underbrace{m \\cdot m \\cdots m}_{t \\text{ factors}}', explanation: 'A fixed set of t balls lands together in one bin with probability (1/m) raised to t, and there are C(n, t) such sets — the union bound prices one bin\'s tail. At balanced load the tail thins rapidly in t, because each extra occupant divides the probability by another factor of m over roughly t.' },
      { label: 'the union bound and the saddle', formula: 't_{\\text{saddle}} \\approx \\frac{\\lg n}{\\lg \\lg n}', explanation: 'Requiring the union bound to die across all m bins solves to the saddle point t with m·(en/m) raised to t below 1 — the classical balls-and-bins analysis, which locates the fullest bin near lg n divided by lg lg n. The double logarithm in the denominator is the tail\'s signature: the max load grows far slower than lg n itself.' },
      { label: 'the exact witness', formula: 'n = m = 6, \\; \\text{all } 46656 \\text{ assignments} \\;\\Rightarrow\\; \\mathbb{E}[\\max] = 2.408179012', explanation: 'The engine enumerated all 46,656 assignments of six balls to six bins and averaged the maximum load — 2.408179012, the frame\'s small-scale anchor. Even at α = 1 the expected longest chain exceeds 2, which is why the census matters: intuition anchored on the mean load would have guessed 1.' },
      { label: 'the sampled frame', formula: '\\text{sampled: } 3.004472, \\; 4.610671, \\; 6.105410', explanation: 'The frame lg n / lg lg n reads 3.004472 at n = 1000, 4.610671 at n = 10⁶, and 6.105410 at n = 10⁹ — each thousandfold increase in n buys only about 1.5 more probes in the worst slot, against a comparison floor that climbs 10, 20, 30. Glacial is the honest adjective: the expected max load would still be single-digit when the table holds a billion keys.' },
      { label: 'what the frame is not', formula: '\\text{an expectation over the model}', explanation: 'The frame prices the AVERAGE longest chain under uniform hashing — not a guarantee for any fixed table, and not a defense against a fixed function defeated by structure: part A\'s register at m = 8 had a max load of 7 on seven keys. Guarantee-shaped thinking belongs to the balanced trees of seats 5.1 through 5.3; hashing pays in expectation and says so.' },
    ],
    result: 'E[max load] = Θ(lg n / lg lg n) — exact witness 2.408179012 at n = m = 6; sampled frame 3.004472 at n = 1000, 4.610671 at 10⁶, 6.105410 at 10⁹, against guaranteed floors of 10, 20, 30.',
  },
  {
    kind: 'figure',
    caption: 'The max-load census: the exact point 2.408179012 at n = m = 6, then the frame lg n / lg lg n sampled at 3.004472 (n = 1000), 4.610671 (10⁶), 6.105410 (10⁹) — against the guaranteed comparison floors 10, 20, 30 (lg(1001) = 9.967226 at n = 1000).',
    svg: alg54MaxLoadChartSvg(),
  },
  {
    kind: 'para',
    text: 'Read the chart as two laws diverging. The blue line is the comparison floor — the decision-tree price that seats 5.1 through 5.3 paid and that NO comparison machine can duck: about 10 comparisons at a thousand keys (lg(1001) = 9.967226), about 20 at a million, about 30 at a billion, tripling as n grows a billionfold. The green line is the occupancy frame: 3.004472 at a thousand keys, 4.610671 at a million, 6.105410 at a billion — each thousandfold increase in n buys roughly 1.5 probes, because lg lg n barely moves. The gap between the lines is the randomized advantage, and it widens without bound; at a billion keys the worst slot expects about 6 probes while a perfect comparison machine needs 30. But the chart\'s caption says what the green line is: an EXPECTATION over the model, earned by a hash family and a random draw, not a promise any fixed table can bank.',
  },
  {
    kind: 'para',
    text: 'One last census ties the seat to a birthday party. Throw 23 keys at 365 slots — the birthday setting — and the expected number of COLLIDING PAIRS is 23 × 22/(2 × 365) = 0.693151, already past half a pair before the keys are a twentieth of the slots. That expected-pairs number is what the engine pins, and it is the right currency for the same reason the universal family\'s census was: pairs, not per-key failure rates, are what collisions cost a table. (The classic probability that at least two of the 23 share a birthday is a different statistic, about a coin flip; our discipline quotes only engine-verified numbers, and that probability is not in this seat\'s engine.) The lesson stands on its own: at m = 365 and n = 23 the load is 0.063, nearly empty by the α = n/m arithmetic — and still the expected pair count clears one half. Collisions arrive early; the machinery of this seat is what makes their arrival predictable.',
  },
  {
    kind: 'formula',
    name: 'Chaining, unsuccessful search',
    latex: '\\mathbb{E}[\\text{probes}] = 1 + \\alpha',
    note: 'One probe per chain occupant plus the null check. An identity in the loads — (n + m)/m averaged over slots — verified exactly at 2.5 for n = 6, m = 4 over all 4⁶ = 4096 assignments.',
  },
  {
    kind: 'formula',
    name: 'Chaining, successful search',
    latex: '\\mathbb{E}[\\text{probes}] = 1 + \\frac{n - 1}{2m}',
    note: 'Each other key adds 1/(2m) to the expected tail; exactly 1.625 at n = 6, m = 4. Half of the key\'s own chain lies behind it, on average.',
  },
  {
    kind: 'formula',
    name: 'The occupancy frame',
    latex: '\\mathbb{E}[\\max \\text{ load}] = \\Theta\\!\\left( \\frac{\\lg n}{\\lg \\lg n} \\right)',
    note: 'The worst slot\'s expected burden. Exact witness 2.408179012 at n = m = 6; sampled 3.004472 at 1000, 4.610671 at 10⁶, 6.105410 at 10⁹ — glacial growth, expectation not guarantee.',
  },
  {
    kind: 'para',
    text: 'Part B is done, and the probabilistic spine is complete: a fixed function priced and found defeatable, a universal family enumerated and found lawful, chaining\'s two walk expectations derived and confirmed to the digit, and the occupancy frame anchored at an exact witness. What remains is to assemble the ledger. Part C puts the EXPECTED numbers and the GUARANTEED numbers side by side at the same table sizes, draws the honest conclusion about what hashing buys and what it cannot, and then walks the full exercise ladder — twelve of them, from mod reads to the universal-bound essay — before the chapter closes.',
  },
]

// ---------------------------------------------------------------------------
// seat 54 part part-alg54-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 73 · algorithms ch.5 · seat 5.4 'Hashing as a Randomized     */
/*  Analysis' — part C: the honest model census (expected vs            */
/*  guaranteed, the adversarial price), the check-yourself quiz (key    */
/*  [1,3,4,2,0]), the twelve-exercise ladder (4 L1 + 4 L2 + 4 L3) with  */
/*  two solution figures (the m = 7 division walk strip and the h(3,0)  */
/*  universal evaluation strip), and the chapter close.                 */
/* ------------------------------------------------------------------ */

/* Solution figure — the division walk at m = 7 across the register:
   each key as q·7 + r, one slot per key, the perfect spread. */
function alg54DivisionWalkSvg(): string {
  let art = ''
  const rows: Array<[string, string, string]> = [
    ['7', '7 = 1·7 + 0', 'slot 0'],
    ['15', '15 = 2·7 + 1', 'slot 1'],
    ['23', '23 = 3·7 + 2', 'slot 2'],
    ['31', '31 = 4·7 + 3', 'slot 3'],
    ['39', '39 = 5·7 + 4', 'slot 4'],
    ['47', '47 = 6·7 + 5', 'slot 5'],
    ['55', '55 = 7·7 + 6', 'slot 6'],
  ]
  rows.forEach((r, i) => {
    const y = 56 + i * 38
    art += `<rect x="50" y="${y}" width="60" height="28" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="1.3"/>`
    art += `<text x="80" y="${y + 19}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${r[0]}</text>`
    art += `<text x="128" y="${y + 19}" font-size="12.5" font-weight="600" fill="#334155">${r[1]}</text>`
    art += `<line x1="300" y1="${y + 14}" x2="352" y2="${y + 14}" stroke="#059669" stroke-width="1.8"/>`
    art += `<polygon points="352,${y + 9} 362,${y + 14} 352,${y + 19}" fill="#059669"/>`
    art += `<rect x="372" y="${y}" width="92" height="28" rx="5" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>`
    art += `<text x="418" y="${y + 19}" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">${r[2]}</text>`
  })
  art += `<rect x="560" y="56" width="280" height="164" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="2"/>`
  art += `<text x="700" y="84" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">THE CENSUS</text>`
  art += `<text x="700" y="112" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">7 keys → 7 slots</text>`
  art += `<text x="700" y="138" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">0 collisions</text>`
  art += `<text x="700" y="168" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">remainders 0, 1, 2, 3, 4, 5, 6 —</text>`
  art += `<text x="700" y="188" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">the prime-table law, priced</text>`
  art += `<rect x="50" y="336" width="790" height="46" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`
  art += `<text x="445" y="356" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">the step obeys 8 ≡ 1 (mod 7) — each successive key advances exactly one slot</text>`
  art += `<text x="445" y="374" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">7, 15, 23, 31, 39, 47, 55 walk slots 0 through 6 in order: the same keys that piled at m = 8 fill cleanly here</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 400" role="img" aria-label="The division walk at the prime modulus m equals 7 across the register 7, 15, 23, 31, 39, 47, 55. Each row writes one key as quotient times 7 plus remainder: 7 equals 1 times 7 plus 0 into slot 0, 15 equals 2 times 7 plus 1 into slot 1, 23 equals 3 times 7 plus 2 into slot 2, 31 equals 4 times 7 plus 3 into slot 3, 39 equals 5 times 7 plus 4 into slot 4, 47 equals 6 times 7 plus 5 into slot 5, and 55 equals 7 times 7 plus 6 into slot 6. The census box records 7 keys into 7 slots with zero collisions, and the bottom strip explains that the step 8 is congruent to 1 modulo 7, so each successive key advances exactly one slot." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="880" height="400" fill="#ffffff"/>
  <text x="440" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE DIVISION WALK AT m = 7 — SEVEN KEYS, SEVEN SLOTS</text>
  ${art}
</svg>`
}

/* Solution figure — the h(3,0) evaluation strip on the witness keys
   [2, 5, 10, 14]: the mod-mod machine step by step, zero collisions. */
function alg54UniversalEvalSvg(): string {
  let art = ''
  const cols: Array<[string, string, string, string, string]> = [
    ['k = 2', '3k + b = 6', 'mod 17 → 6', 'mod 6 → 0', 'slot 0'],
    ['k = 5', '3k + b = 15', 'mod 17 → 15', 'mod 6 → 3', 'slot 3'],
    ['k = 10', '3k + b = 30', 'mod 17 → 13', 'mod 6 → 1', 'slot 1'],
    ['k = 14', '3k + b = 42', 'mod 17 → 8', 'mod 6 → 2', 'slot 2'],
  ]
  cols.forEach((c, i) => {
    const x = 60 + i * 200
    art += `<rect x="${x}" y="52" width="180" height="212" rx="10" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>`
    art += `<rect x="${x + 30}" y="66" width="120" height="30" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.3"/>`
    art += `<text x="${x + 90}" y="86" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${c[0]}</text>`
    art += `<text x="${x + 90}" y="126" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">${c[1]}</text>`
    art += `<text x="${x + 90}" y="156" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">${c[2]}</text>`
    art += `<text x="${x + 90}" y="186" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">${c[3]}</text>`
    art += `<rect x="${x + 40}" y="204" width="100" height="30" rx="6" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>`
    art += `<text x="${x + 90}" y="224" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">${c[4]}</text>`
  })
  art += `<rect x="60" y="286" width="760" height="44" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.8"/>`
  art += `<text x="440" y="305" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">slots [0, 3, 1, 2] — all four distinct: ZERO collisions on the witness</text>`
  art += `<text x="440" y="322" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">one of the 112 collision-free members of the 272-function family (p = 17, m = 6)</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 350" role="img" aria-label="The universal evaluation strip for the family member with a equals 3 and b equals 0, on the witness keys 2, 5, 10 and 14 with p equals 17 and m equals 6. Column one: k equals 2 gives 3k plus b equals 6, then 6 modulo 17 equals 6, then 6 modulo 6 equals 0, into slot 0. Column two: k equals 5 gives 15, then 15 modulo 17 equals 15, then 15 modulo 6 equals 3, into slot 3. Column three: k equals 10 gives 30, then 30 modulo 17 equals 13, then 13 modulo 6 equals 1, into slot 1. Column four: k equals 14 gives 42, then 42 modulo 17 equals 8, then 8 modulo 6 equals 2, into slot 2. The strip below totals slots 0, 3, 1, 2, all four distinct — zero collisions, one of the 112 collision-free members of the 272-function family." font-family="ui-sans-serif, system-ui, sans-serif">
  <rect x="0" y="0" width="880" height="350" fill="#ffffff"/>
  <text x="440" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">EVALUATING h(3, 0) ON THE WITNESS — a = 3, b = 0, p = 17, m = 6</text>
  ${art}
</svg>`
}

export const blocks54c: Block[] = [
  {
    kind: 'heading',
    text: 'The honest model census: expectation versus guarantee',
  },
  {
    kind: 'para',
    text: 'Everything the seat has priced now goes into one ledger, because the seat\'s final claim is a COMPARISON of models. On the expectation side sit the numbers this seat derived and the engine verified: chaining\'s 2.5 unsuccessful and 1.625 successful probes at n = 6, m = 4; the universal family\'s 12/17 = 0.705882 expected collision pairs, lawful for any register; the occupancy witness 2.408179012 at n = m = 6 and the frame it anchors. On the guarantee side sits one number family: the comparison floor $\\lceil \\lg(n+1) \\rceil$ — 10 at n = 1000 (lg(1001) = 9.967226), about 20 at 10⁶, about 30 at 10⁹ — the price seats 5.1 through 5.3 paid on every query, adversarial or friendly, no assumptions required. The table puts the two models at the same three sizes so the gap can be read without adjectives.',
  },
  {
    kind: 'table',
    caption: 'The ledger at three sizes: the sampled occupancy frame (an expectation) against the comparison floor (a guarantee).',
    head: ['n', 'E[max load] — sampled frame (expected)', 'comparison floor ⌈lg(n+1)⌉ (guaranteed)'],
    rows: [
      ['1000', '3.004472', '10 — lg(1001) = 9.967226'],
      ['10⁶', '4.610671', '20'],
      ['10⁹', '6.105410', '30'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the ledger as a price list, not a winner announcement. The expected column is cheaper at every size — about 3 probes against 10 comparisons at a thousand keys, about 6 against 30 at a billion — and the gap widens as n grows, because the frame\'s growth is glacial while the floor grows with lg n. But the two columns are not the same KIND of number. The frame is an average over a randomization: it is true of the model, and no particular table is promised anything. The floor is a certificate: some input forces it, and every input pays at most it. Hashing\'s O(1) is EXPECTED under the randomization; the comparison floor is GUARANTEED. That sentence, priced in six numbers, is the seat\'s whole contribution to the chapter.',
  },
  {
    kind: 'para',
    text: 'And the expectation has a price tag of its own, which is the honest way to say what hashing costs. The randomization must be LAWFUL — a hash family and a random draw, not a fixed function, because a fixed function can be defeated by a worst-case input constructed to its arithmetic (part A\'s register did it to m = 8 by accident; an adversary does it on purpose). Universal hashing is the randomized cure: drawing a and b at random from the p = 17, m = 6 family defeats ANY fixed register, with an expected collision bill of at most one pair per pair of keys — C(4, 2)/m = 1 on the four-key witness, realized as 12/17 = 0.705882 in the engine\'s census. The engineer\'s choice is therefore between two priced contracts: a guarantee that never varies, and an expectation that is cheaper on average but must be defended by keeping the randomization honest — fresh draws, a real family, and a load factor the table actually maintains.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'What the O(1) does not promise',
    text: 'An expected 2.5 probes is not a promise of 2.5 probes. A single unlucky draw of the family can hand the witness a two-pair member (32 of the 272 do); a single unlucky assignment can stack the max chain to 7; and a fixed function is defeatable outright by structure. If the application cannot tolerate a tail — hard latency deadlines, adversarial clients, audit trails — the balanced trees of seats 5.1 through 5.3 remain the right machinery, precisely because their lg(n+1)-shaped bills are certificates. Hashing buys the expected column because the application can afford to average. That is the whole trade, and now it is priced.',
  },
  {
    kind: 'para',
    text: 'The check yourself below probes the seat\'s pinned numbers; the exercises then walk every census on our own registers — the division walks at m = 8 and m = 7, the multiplicative evaluation, two members of the universal family evaluated digit by digit, the chaining expectations reconciled against the 4096-assignment census, the birthday pairs, and the three essays that assemble the universal bound, the adversarial argument, and the expected-versus-guaranteed ledger. Two of the exercises carry solution figures — the division walk strip and the universal evaluation strip — because these two walks are the ones the seat most wants you to be able to run by hand. Answer from the machines, not from memory: every number here is reachable by a walk you have already done once.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The division method h(k) = k mod 8 on the progression register [7, 15, 23, 31, 39, 47, 55] sends the seven keys where?',
        options: [
          'they spread evenly across slots 0 through 6',
          'every key lands in slot 7 — each key is 7 plus a multiple of 8, so all share the remainder 7',
          'they collapse into slot 0, since 8 divides every step of the progression',
          'four distinct slots with three pairs, exactly as the multiplicative method does',
          'each key lands in the slot numbered by its quotient',
        ],
        answer: 1,
        explain: 'Each register key has the form k = 7 + 8j, and 8j mod 8 = 0, so k mod 8 = 7 for all seven keys — the engine\'s seven-way collision, six slots left empty. Option 2 misreads the remainder (8 divides the STEP, not the key, and 7 survives the mod); option 4 keeps the quotient, which the method discards; the spread across 0 through 6 is the m = 7 cure, and the four-distinct-slot census belongs to the multiplicative method.',
      },
      {
        q: 'The multiplicative method with A = (√5 − 1)/2 = 0.6180339887498949 and m = 8 on the same register produces which census?',
        options: [
          'a perfect spread — one key per slot, like the prime modulus m = 7',
          'a seven-way collapse into one slot, inheriting the division method\'s failure',
          'six distinct slots with a single pair',
          'four distinct slots — [2, 2, 1, 1, 0, 0, 7], with pairs at slots 2, 1 and 0 and 55 alone at slot 7',
          'seven distinct slots — the golden-ratio constant never collides',
        ],
        answer: 3,
        explain: 'The engine\'s walk gives slots [2, 2, 1, 1, 0, 0, 7]: four distinct slots, three pairs, 55 alone at slot 7 — the honest census of part B. Option 0 awards the m = 7 cure to the wrong method; option 1 overstates the damage; option 4 is the folklore the census exists to correct — the golden constant spreads well on average and cures no fixed register.',
      },
      {
        q: 'Over ALL 272 functions of the universal family (p = 17, m = 6) on the witness keys [2, 5, 10, 14], what does the engine census record?',
        options: [
          'every function collides exactly one pair, making the expectation exactly 1',
          'no function collides — all 272 members are collision-free',
          'the expected pairs per function is 272/6 ≈ 45.33',
          'the family is universal only if every member is collision-free',
          'expected pairs per function = 12/17 = 0.705882, under the bound C(4,2)/m = 1; 112 of the 272 functions are collision-free and none collapses all four keys',
        ],
        answer: 4,
        explain: 'The census is exact, not sampled: 192 colliding pairs across 272 functions give 12/17 = 0.705882, the universal property verified with margin; the tiers are 112 collision-free, 128 one-pair, 32 two-pair, and zero collapses. Option 0 mistakes the BOUND 1 for the expectation; option 1 overcounts the collision-free tier; option 2 divides the family size by m for no probabilistic reason; option 3 invents a definition — universality caps the average, it does not demand perfection of every member.',
      },
      {
        q: 'Under simple uniform hashing with load factor α = n/m, the expected probe count for an UNSUCCESSFUL search under chaining is:',
        options: [
          'α alone — the null check costs nothing',
          '1 + α/2 — the same bill as a successful search',
          '1 + α — one probe per chain occupant plus the null check, with expected chain length α',
          'lg α — long chains are searched by halving',
          '2α − 1 — twice the load less the initial probe',
        ],
        answer: 2,
        explain: 'An unsuccessful walk pays one probe per stored key in its chain plus the final null check, and the expected chain length is α — so 1 + α, exactly 2.5 at n = 6, m = 4 across all 4⁶ = 4096 assignments. Option 1 quotes the SUCCESSFUL formula 1 + (n − 1)/(2m) ≈ 1 + α/2, which is cheaper because a found key stops mid-chain; unsuccessful searches cannot stop early, and chains are walked link by link, not halved.',
      },
      {
        q: 'At n = 10⁹ keys in m = 10⁹ slots, the occupancy frame prices the expected max load at 6.105410 while the comparison floor stands near 30 comparisons. What is the honest reading?',
        options: [
          'hashing expects about 6 probes in its worst slot against a guaranteed floor of about 30 — a real advantage, priced as an expectation over the model rather than a guarantee',
          'hashing beats comparisons in the worst case for every table',
          'the max load is exactly 6 in every balanced table',
          'the comparison floor falls to about 6 once the table is large enough',
          'the two numbers measure the same statistic, so the advantage is rounding error',
        ],
        answer: 0,
        explain: 'The frame E[max load] = Θ(lg n / lg lg n) is an expectation under simple uniform hashing — the sampled 6.105410 at 10⁹ averages over assignments — while the floor lg(n+1) ≈ 30 is a certificate no comparison machine can duck. Option 1 promotes the expectation to a worst-case win, which the tail forbids; option 3 demotes the floor, which no input can lower; option 2 confuses an expected maximum with a per-table constant; option 4 ignores that the two lines belong to different models entirely.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises: walk the censuses, price the expectations',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Read the division-method slots at m = 8 for the first three register keys: compute k mod 8 for k = 7, 15 and 23, and state the census the three remainders reveal.',
            solution: [
              'Take the three keys one at a time: 7 mod 8 = 7, because 7 = 0 × 8 + 7; 15 mod 8 = 7, because 15 = 1 × 8 + 7; 23 mod 8 = 7, because 23 = 2 × 8 + 7.',
              'Now, name the pattern: each key is 7 plus a multiple of the modulus, and 8j mod 8 = 0 for every j, so the remainder is pinned at 7 no matter how the quotient climbs.',
              'Hence the census: three divisions, three remainders of 7 — slot 7 holds all three, and the remaining register keys 31, 39, 47 and 55 continue the same pattern to the engine\'s full seven-way collision.',
            ],
            answer: '7, 7 and 7 — all three land in slot 7; the progression shares its remainder with the modulus.',
          },
          {
            q: 'Compute the load factor and the expected unsuccessful probe count for chaining at n = 7 keys in m = 7 slots, and again at n = 6 in m = 4.',
            solution: [
              'Take the definition α = n/m and read the first table: at n = 7, m = 7 the load is α = 7/7 = 1, the perfectly balanced table.',
              'Now, price the failed walk at 1 + α = 1 + 1 = 2 probes — one probe per expected chain occupant plus the final null check.',
              'Now, the second table: at n = 6, m = 4 the load is α = 6/4 = 1.5, so the expectation reads 1 + 1.5 = 2.5 — the engine\'s exact census over all 4⁶ = 4096 assignments, to the digit.',
              'Hence the pair of loads teaches one lesson from both sides: even the balanced α = 1 table averages 2 probes per failed lookup, and the crowded α = 1.5 table pays 2.5.',
            ],
            answer: 'α = 1 and 2 expected probes; α = 1.5 and 2.5 expected probes — the census value 2.5 confirmed exactly.',
          },
          {
            q: 'Verify the multiplicative slot for the register\'s last key by hand: with A = 0.6180339887498949 and m = 8, compute h(55) step by step.',
            solution: [
              'Take the product first: A × 55 = 0.6180339887498949 × 55 = 33.991869381244220, whose integer part 33 is discarded without ceremony.',
              'Now, keep the fractional part: frac(A·55) = 0.991869381244220 — a value that hugs 1 without ever reaching it, the golden-ratio constant\'s signature on this key.',
              'So, scale by the table size: 8 × 0.991869381244220 = 7.934955049953760, and floor it: h(55) = 7.',
              'Hence the engine\'s census closes its last entry: 55 alone occupies slot 7 while its six progression mates fill slots 2, 2, 1, 1, 0 and 0 — the honest four-distinct-slot bill [2, 2, 1, 1, 0, 0, 7].',
            ],
            answer: 'h(55) = ⌊8 × 0.991869381244220⌋ = ⌊7.934955049953760⌋ = 7.',
          },
          {
            q: 'State the size of the universal family built on p = 17 and m = 6, and read what universality promises about any ONE fixed pair of distinct keys.',
            solution: [
              'Take the family\'s construction: a member is indexed by a from 1 through p − 1 and b from 0 through p − 1, so the count is (p − 1) × p = 16 × 17 = 272 functions.',
              'Now, read the universal promise: for every fixed pair of distinct keys x and y, at most |H|/m members collide them — a collision probability of at most 1/6 under a uniform draw, whatever the keys happen to be.',
              'Hence the census measure: on the witness [2, 5, 10, 14] each of the six pairs collides in exactly 32 of the 272 functions — a probability of 32/272 = 2/17 ≈ 0.117647, under the promised 1/6 ≈ 0.166667 with room to spare.',
            ],
            answer: '272 functions; any fixed pair collides with probability at most 1/6 — the census reads 2/17 ≈ 0.117647 per pair.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Walk the division method at the prime modulus m = 7 across the whole register [7, 15, 23, 31, 39, 47, 55], writing each key as q·7 + r, and confirm the cure. The solution figure is the division walk strip.',
            solution: [
              'Take the keys in order and divide by 7: 7 = 1·7 + 0, 15 = 2·7 + 1, 23 = 3·7 + 2 — the quotients climb and the remainders advance by exactly one each time.',
              'Now, continue the walk: 31 = 4·7 + 3, 39 = 5·7 + 4, 47 = 6·7 + 5, and 55 = 7·7 + 6 — seven keys, seven distinct remainders 0 through 6.',
              'So, the census is a perfect spread: every slot receives exactly one key and zero collisions occur, because the register\'s step obeys 8 ≡ 1 (mod 7) and each successive key advances exactly one slot around the table.',
              'Hence the prime-table law, priced on our own register: the same keys that piled seven-deep at m = 8 fill the table cleanly at the prime m = 7 — the cure was never the constant, it was the modulus.',
            ],
            answer: 'slots 0, 1, 2, 3, 4, 5, 6 — one key each, zero collisions at m = 7.',
            figures: [
              {
                caption: 'The division walk strip at m = 7: each register key as q·7 + r, the remainders 0 through 6, and the census 7 keys into 7 slots with zero collisions.',
                svg: alg54DivisionWalkSvg(),
              },
            ],
          },
          {
            q: 'Evaluate the family member h with a = 3, b = 0 on the witness keys [2, 5, 10, 14] — h(k) = ((3k + 0) mod 17) mod 6 — and classify the member within the 272-function census. The solution figure is the evaluation strip.',
            solution: [
              'Take the four keys through the mod-mod machine: k = 2 gives 3·2 = 6, then 6 mod 17 = 6, then 6 mod 6 = 0 — slot 0.',
              'Now, k = 5: 3·5 = 15, then 15 mod 17 = 15, then 15 mod 6 = 3 — slot 3; k = 10: 3·10 = 30, then 30 mod 17 = 13, then 13 mod 6 = 1 — slot 1.',
              'Now, k = 14: 3·14 = 42, then 42 mod 17 = 42 − 34 = 8, then 8 mod 6 = 2 — slot 2, completing the slot list [0, 3, 1, 2].',
              'So, all four slots are distinct — this member produces ZERO collisions on the witness, placing it among the 112 collision-free functions of the census, in contrast to the one-pair member with a = 3, b = 4 walked in part B.',
              'Hence the classification lesson: both members are lawful — the family bounds the AVERAGE at 12/17 = 0.705882 pairs per function, while individual members range over the 112 collision-free, the 128 one-pair and the 32 two-pair, and none collapses the witness.',
            ],
            answer: 'slots [0, 3, 1, 2] — zero collisions; one of the 112 collision-free members of the 272.',
            figures: [
              {
                caption: 'The evaluation strip for h(3, 0): the mod-mod machine on [2, 5, 10, 14], slots [0, 3, 1, 2], all distinct — a collision-free member.',
                svg: alg54UniversalEvalSvg(),
              },
            ],
          },
          {
            q: 'From the two chaining formulas, compute E[unsuccessful] and E[successful] at n = 6, m = 4, and reconcile both with the exact census over the 4⁶ = 4096 assignments.',
            solution: [
              'Take the unsuccessful formula first: 1 + α with α = 6/4 = 1.5 gives 2.5 probes, and the slot-average identity (n + m)/m = 10/4 confirms the same number from the loads themselves.',
              'Now, the successful formula: 1 + (n − 1)/(2m) = 1 + 5/8 = 1.625, each of the five other keys contributing 1/(2m) to the searched key\'s expected tail.',
              'So, reconcile with the engine: the census over all 4096 assignments averages every failed walk and every found key\'s walk and returns 2.5 and 1.625 — the two formulas to the digit.',
              'Hence the reading: the unsuccessful number is an identity in the loads and holds for every table; the successful number rests on the half-factor that models arrival order — and both are model averages, not promises about any single configuration.',
            ],
            answer: '2.5 unsuccessful and 1.625 successful — both matched exactly by the 4096-assignment census.',
          },
          {
            q: 'Compute the expected number of colliding pairs when 23 keys are hashed against 365 slots, and state precisely what quantity the engine pins.',
            solution: [
              'Take the pairs currency: 23 keys form C(23, 2) = 23 × 22/2 = 253 pairs, and under uniform hashing each fixed pair collides with probability 1/365.',
              'Now, multiply: the expected colliding pairs are 253 × (1/365) = 23 × 22/(2 × 365) = 0.693151 — the engine\'s pinned value, computed by linearity of expectation alone.',
              'So, read the magnitude honestly: at a load α = 23/365 ≈ 0.063 the table is nearly empty by the load-factor arithmetic, yet the expected pair count already clears one half — pairs multiply quadratically in n while slots grow linearly, so collisions arrive early.',
              'Hence the discipline: what the engine pins is the EXPECTED-PAIRS quantity 0.693151; the classic probability that some pair shares a birthday is a different statistic outside this seat\'s engine, and the census quotes only what the engine verifies.',
            ],
            answer: '0.693151 expected colliding pairs — the expected-pairs quantity is the pinned, quotable census.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Prove the universal bound E[collision pairs for a fixed key set X] ≤ C(|X|, 2)/m, and verify it on the 272-function census of the p = 17, m = 6 family.',
            solution: [
              'Take the definition of universality as the single hypothesis: for every fixed pair of distinct keys x and y, at most |H|/m members of the family send them to the same slot, so a uniformly drawn h collides that pair with probability at most 1/m.',
              'Now, sum over the pairs: the number of colliding pairs is a sum of indicator variables, one per unordered pair in X, and linearity of expectation — which requires no independence whatever — prices the total at most C(|X|, 2) × (1/m).',
              'Now, verify on the census: X = [2, 5, 10, 14] has C(4, 2) = 6 pairs, so the bound reads E[pairs] ≤ 6/6 = 1, and the engine\'s exact enumeration returns 192/272 = 12/17 = 0.705882 — under the bound, the margin coming from the per-pair probability 2/17 sitting below its 1/6 allowance.',
              'Hence the essay\'s point: the argument consumes only the pairwise definition — no independence between keys, no assumption about the key distribution, no structure in X — which is precisely why an adversarial register inherits the same bound while a fixed function inherits none.',
            ],
            answer: 'E[pairs] ≤ C(|X|, 2)/m by definition plus linearity; the census verifies 12/17 = 0.705882 ≤ 1 on all 272 functions.',
          },
          {
            q: 'Argue why any ONE fixed hash function must eventually be defeated, and how drawing (a, b) at random from the universal family cures the defeat for ANY fixed register.',
            solution: [
              'Take the fixed function as a public partition: once h is committed, the universe U is carved into m fixed classes, and a worst-case register can be CONSTRUCTED that piles any chosen slot — our progression register achieved a seven-way pile-up at m = 8 without even trying, because its step shared the modulus.',
              'Now, the adversary\'s power is the point: knowing h, the adversary performs the same arithmetic we did and supplies exactly the keys that share a slot; no cleverness in the constant or the modulus removes this, it only relocates the weakness.',
              'Now, the cure\'s mechanism: drawing a from 1 through 16 and b from 0 through 16 uniformly at random makes the FUNCTION the random variable, and the universal property caps the collision probability of any fixed pair at 1/6 — the adversary may know the family perfectly and still cannot know the draw.',
              'So, the defeat is priced, not eliminated: against any fixed register the expected collision bill is at most one pair per pair of keys — C(4, 2)/m = 1 on the four-key witness, realized as 12/17 = 0.705882 in the engine\'s census — and a fresh draw re-randomizes the table whenever the input distribution shifts.',
              'Hence the honest summary: fixed functions are defeated by structure, universal families tax the structure at a bounded expected rate, and the tax — expected pairs under 1 per pair of keys — is the price of lawful randomness.',
            ],
            answer: 'A fixed h can be adversarially piled; a random (a, b) draw caps ANY fixed register at expected pairs ≤ C(|X|, 2)/m — 12/17 = 0.705882 on the witness.',
          },
          {
            q: 'Assemble the honest model census at n = 1000, n = 10⁶ and n = 10⁹: the sampled occupancy frame against the comparison floor, and state exactly what each number warrants.',
            solution: [
              'Take the frame\'s sampled values first: E[max load] = lg n / lg lg n reads 3.004472 at n = 1000, 4.610671 at n = 10⁶, and 6.105410 at n = 10⁹ — the expected worst-slot burden under simple uniform hashing, anchored by the exact witness 2.408179012 at n = m = 6.',
              'Now, the floor\'s values at the same sizes: the comparison machines of seats 5.1 through 5.3 pay ⌈lg(n+1)⌉ — 10 at n = 1000 with lg(1001) = 9.967226, about 20 at 10⁶, about 30 at 10⁹ — and that floor is GUARANTEED, which is its whole virtue and its whole price.',
              'So, price the gap: each thousandfold growth in n adds about 1.5 probes to the frame while adding 10 comparisons to the floor — the randomized advantage widens without bound, from roughly 7 comparisons at a thousand keys to roughly 24 at a billion.',
              'Hence the warrants: the frame warrants an EXPECTATION — a correct average over the model that no single table is promised; the floor warrants a GUARANTEE — paid on every query, adversarial or friendly. The honest engineer chooses the model of risk the application can afford, and the ledger makes the choice a priced one.',
            ],
            answer: 'frame 3.004472 / 4.610671 / 6.105410 expected against floors 10 / 20 / 30 guaranteed — expectation versus guarantee, priced at three sizes.',
          },
          {
            q: 'From the exact witness E[max load] = 2.408179012 at n = m = 6, explain the occupancy frame Θ(lg n / lg lg n): why the max load outruns the mean, why its growth is glacial, and what the frame is not.',
            solution: [
              'Take the witness as the anchor: six balls in six bins, over all 6⁶ = 46,656 assignments, average a maximum load of 2.408179012 — more than twice the mean load of 1 — because the maximum is a tail statistic: some slot must be last, and the last slot is usually crowded.',
              'Now, the tail mechanism: a bin collects t specified balls with probability (1/m) per ball, C(n, t) candidate sets bid for the event, and the union bound thins the tail rapidly in t — the classical balls-and-bins analysis locates the fullest bin near the saddle t ≈ lg n / lg lg n.',
              'So, sample the frame across the pinned sizes: 3.004472 at n = 1000, 4.610671 at 10⁶, 6.105410 at 10⁹ — each thousandfold increase buys about 1.5 probes, because lg lg n crawls, and the frame would still be single-digit at a billion keys.',
              'Now, say what it is not: not a guarantee for any fixed table (a fixed function can be piled, as m = 8 showed), not a claim about the mean load (α = 1 everywhere in the witness), and not independence-free magic — it is the expectation under simple uniform hashing, lawful because universal families make the assumption stand.',
              'Hence the frame\'s honest role: it converts the fragile third census number — 2.818359375 at n = 6, m = 4 — from a curiosity into a law with an exact anchor and a sampled trajectory.',
            ],
            answer: 'E[max load] = Θ(lg n / lg lg n): exact 2.408179012 at n = m = 6, sampled 3.004472 / 4.610671 / 6.105410 — an expectation, not a guarantee.',
          },
        ],
      },
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Chapter 5 closes: the floor, the balance, the augmentation, the hash',
    text: 'The four seats told one story, and now it is whole. Seat 5.1 named the machinery: the symbol table, the binary search tree, and the decision-tree floor ⌈lg(n+1)⌉ that every comparison search pays. Seat 5.2 made the guarantee survive reality: red-black recolorings and rotations holding the height to 2lg(n+1) under any insertion order. Seat 5.3 taught the structures to carry extra facts — subtree sizes for order statistics, max-ends for intervals — without surrendering the balance. And seat 5.4 attacked the comparison itself: computed addresses, the division method\'s failure and its prime cure, the multiplicative census [2, 2, 1, 1, 0, 0, 7], the universal family\'s lawful 272-function bill of 12/17 pairs, chaining\'s exact 2.5 and 1.625, and the occupancy frame that prices the worst slot at 2.408179012 and glides from there. The honest model census is the chapter\'s last lesson: hashing\'s O(1) is an expectation defended by randomization; the comparison floor is a guarantee paid unconditionally. The four seats are the search machinery, and chapter 6 — graphs — rides these structures as scaffolding: adjacency sets live in chained tables, shortest-path frontiers live in keyed structures, and every graph algorithm is this machinery moving in formation.',
  },
]

// ---------------------------------------------------------------------------
// Lesson 5.1 export (swarm-authored; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson51: Lesson = {
  id: 'alg-symbol-tables-bst-claims',
  number: '5.1',
  title: 'Symbol Tables and the BST Claims',
  concepts: [
    'The symbol-table contract: nine operations the ADT owes (get, put, contains, min, max, floor, ceiling, rank, select) — ch.3 priced the hunt, this seat prices the whole contract',
    'The witness tree built in insert order fork, bash, kill, cron, nice, grep, tar — depths 0,1,1,2,2,2,3, height 3, average successful depth 11/7 = 1.571429',
    'The unsuccessful hunt census: aaa 2, dog 3, heap 3, quark 4, sed 4, zoo 4 — max = height + 1, one honest step over the lg(n+1) = 3 floor',
    'The ordered operations priced on the size-free tree: rank(grep) = 3, rank(kill) = 4, select(4) = grep, select(7) = tar, floor(heap) = grep, ceiling(heap) = kill',
    'The disease named: the sorted-insert chain reaches height 6 = n − 1 — the worst case the next seat buys down',
    'The decision-tree floor: ceil lg(n+1) at n = 7/15/63/1000 → 3/4/6/10; the random-BST frame 2 ln n = 1.3863 lg n → 13.815511 at n = 1000, the average above the floor',
  ],
  objectives: [
    'state the nine-operation contract and name which operations need ORDER, not just membership',
    'rebuild the witness tree from the pinned insert order and read every depth off it',
    'walk successful and unsuccessful hunts and price both in comparisons',
    'execute rank and select as size-free walks and read floor/ceiling off the gap',
    'derive the ceil lg(n+1) decision-tree floor and place the witness tree against it',
    'state why the sorted-insert chain is the worst case and what a guarantee would have to buy',
  ],
  prerequisites: [
  ],
  sources: [
    'cs-alg-clrs3e-ch11-14',
    'cs-alg-sedgewick4e-ch3',
  ],
  blocks: [...blocks51a, ...blocks51b, ...blocks51c],
}

// ---------------------------------------------------------------------------
// Lesson 5.2 export (swarm-authored; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson52: Lesson = {
  id: 'alg-red-black-guarantees',
  number: '5.2',
  title: 'Red-Black Trees: the Guarantees Proved',
  concepts: [
    'The cure proved: five color clauses as a height CONTRACT — every node red or black, the root black, NIL black, red nodes have black children, every root-to-NIL path carries the same black count',
    'The witness register 23, 41, 8, 36, 55, 3, 47, 61, 14 runs PURE RECOLOR: per-insert ops (1,0),(0,0),(0,0),(3,0),(0,0),(0,0),(2,0),(0,0),(0,0) — 6 recolors, 0 rotations',
    'The final tree: in-order colors 3R 8B 14R 23B 36B 41R 47R 55B 61R — 5 red, 4 black, black-height 3, height 4 levels (3 edges)',
    'The rotation mini-witnesses: [10,5,1] straight-line costs (1,0),(0,0),(1,1); [10,1,5] zigzag costs (1,0),(0,0),(1,2) — both end in-order 1R 5B 10R, at most 2 rotations per insert',
    'The guarantee proved in four steps: bh >= h/2, so n ≥ 2ᵇʰ − 1, so bh <= lg(n+1), so h <= 2 lg(n+1) — 2 lg(n+1) = 6/8/20 at n = 7/15/1023 against perfect floors 3/4/10',
    'At n = 1,000,000 the ceiling reads 39.863137 edges against the perfect floor 20 — the price of the guarantee never exceeds double the perfect shape',
  ],
  objectives: [
    'check any colored tree against the five clauses and compute its black-height',
    'trace the witness register insert by insert and price every recolor and rotation',
    'classify a violation by the uncle\'s color and the shape (straight line vs zigzag) and name the fix',
    'carry the four-step proof through with the witness numbers stamped at each clause',
    'read the guarantee table against the perfect-BST floor and state the price of the promise',
    'bound the per-insert cost: at most 2 rotations and O(lg n) recolors, every insertion',
  ],
  prerequisites: [
    'alg-symbol-tables-bst-claims',
  ],
  sources: [
    'cs-alg-clrs3e-ch11-14',
    'cs-alg-sedgewick4e-ch3',
  ],
  blocks: [...blocks52a, ...blocks52b, ...blocks52c],
}

// ---------------------------------------------------------------------------
// Lesson 5.3 export (swarm-authored; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson53: Lesson = {
  id: 'alg-augmenting-os-intervals',
  number: '5.3',
  title: 'Augmenting Structures: Order Statistics and Intervals',
  concepts: [
    'The augmentation principle: one extra field, subtree-local, maintained in O(1) under rotation — the guaranteed tree from 5.2 taught to carry data',
    'The size-augmented witness (20, 8, 26, 3, 12, 23, 31): sizes {20:7, 8:3, 26:3, leaves 1} — order-statistic trees answer select and rank at O(lg n)',
    'The select walks: select(4) = 20 (the root, left size 3), select(2) = 8 (i = 2 = 1 + 1), select(6) = 26 — three cases priced',
    'The rank walks: rank(23) = 5, rank(12) = 3, rank(31) = 7 — the accumulator adds left-subtree sizes plus one per right turn',
    'The rotation audit: after the root rotation the sizes re-derive ONLY at the two touched nodes (8 → 7, 20 → 5) — five chips untouched, the O(1) claim honest',
    'Interval trees: max-high augmentation on the six intervals [4,9],[1,6],[16,21],[8,12],[19,24],[11,15] — overlap queries [7,10] → {[4,9],[8,12]}, [13,18] → {[11,15],[16,21]}, [5,5] → {[1,6],[4,9]}, [22,26] → {[19,24]}',
  ],
  objectives: [
    'state the augmentation principle and name the two designs it powers',
    'rebuild the size map on the witness and walk select(4), select(2) and select(6) case by case',
    'execute rank walks with the accumulator and reconcile them with brute-force order',
    'verify the rotation-preservation law: only the two touched nodes re-derive',
    'build the max-high augmentation and run the overlap walk on the pinned queries',
    'design an augmentation for a new query (the range-count essay)',
  ],
  prerequisites: [
    'alg-red-black-guarantees',
  ],
  sources: [
    'cs-alg-clrs3e-ch11-14',
    'cs-alg-sedgewick4e-ch3',
  ],
  blocks: [...blocks53a, ...blocks53b, ...blocks53c],
}

// ---------------------------------------------------------------------------
// Lesson 5.4 export (swarm-authored; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson54: Lesson = {
  id: 'alg-hashing-randomized-analysis',
  number: '5.4',
  title: 'Hashing as a Randomized Analysis',
  concepts: [
    'The comparison floor attacked: hashing computes the slot from the key\'s value — the decision-tree law ceil lg(n+1) no longer applies',
    'The progression register 7, 15, 23, 31, 39, 47, 55: division m = 8 rains all seven keys into slot 7; m = 7 (prime) spreads them perfectly — the prime-table law priced',
    'The multiplicative method at A = (sqrt(5)-1)/2, m = 8: slots [2,2,1,1,0,0,7] — four distinct; the golden constant does not cure this register',
    'The universal family h_{a,b}(k) = ((a·k + b) mod 17) mod 6 on keys [2,5,10,14]: 272 functions, expected collision pairs 12/17 = 0.705882 <= C(4,2)/m = 1, 112 zero-collision functions, 0 collapses',
    'The exact chaining census (n = 6, m = 4, all 4⁶ = 4096 assignments): E[unsuccessful probes] = 2.5, E[successful probes per key] = 1.625, E[max chain] = 2.818359375',
    'The occupancy census: E[max load] = 2.408179012 at n = m = 6 exact; the frame lg n/lg lg n reads 3.004472 at 1000, 4.610671 at 10⁶, 6.105410 at 10⁹ against comparison floors 10/20/30 — expectation, never guarantee',
  ],
  objectives: [
    'read the addressing spectrum: direct addressing, comparison search, hashing — and name what each pays',
    'price the division method on the progression register and state why the prime modulus cures it',
    'evaluate a universal family on a witness key set and verify the collision-pair bound',
    'derive E[unsuccessful] = 1 + alpha and E[successful] = 1 + (n−1)/(2m) and check them on the exact census',
    'reconcile the expected-max-load frame with the comparison floor at the same scale',
    'state the honest model census: hashing buys EXPECTED O(1), comparisons buy GUARANTEED O(lg n) — and what universal hashing does to the adversarial register',
  ],
  prerequisites: [
    'alg-augmenting-os-intervals',
  ],
  sources: [
    'cs-alg-clrs3e-ch11-14',
    'cs-alg-sedgewick4e-ch3',
    'cs-alg-mit-6.006-l4',
  ],
  blocks: [...blocks54a, ...blocks54b, ...blocks54c],
}

// ---------------------------------------------------------------------------
// Chapter 5 export
// ---------------------------------------------------------------------------

export const chapter5: Chapter = {
  number: 5,
  slug: 'searching-structures-as-machinery',
  title: 'Searching: Structures as Machinery',
  summary: 'Symbol tables as the search abstraction — the nine-operation contract priced on a seven-key witness tree (height 3, average depth 11/7, the unsuccessful census, rank, select, floor and ceiling) against the decision-tree floor ceil lg(n+1); red-black trees as the cure PROVED — five color clauses, a pure-recolor witness (6 recolors, 0 rotations), the two rotation mini-witnesses, and the four-step guarantee h <= 2 lg(n+1) with the price table 6/8/20 against perfect floors 3/4/10; augmentation — size fields answering select and rank at O(lg n) (sizes {20:7, 8:3, 26:3}, the walks select(4) = 20, rank(23) = 5, the O(1) rotation re-derivation) and max-high fields answering interval overlaps on the six-bar witness; hashing as a randomized analysis — the progression register\'s division failure and prime cure, the multiplicative honesty, a 272-function universal family enumerated to its expected-pairs bound 12/17, the exact chaining census (2.5 / 1.625 / 2.818359375), and the occupancy frame 3.004472 at the thousand scale against the comparison floor 10.',
  status: 'complete',
  lessons: [
  lesson51,
  lesson52,
  lesson53,
  lesson54,
  ],
  plannedLessons: [],
}
