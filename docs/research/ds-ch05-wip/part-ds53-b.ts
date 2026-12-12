import type { Block } from '../../../src/data/library/types'

/* Seat 5.3 — “BST: Search Organised as Structure”. Part B: the search-path
   builder ds53SearchPathSvg() (the balanced roster tree with both walks
   drawn: Kiran 47187 found at the fourth probe along 45264 → 47828 →
   46546 → 47187, and the absent PNR 46000 sharing the first three hops,
   turning left at 46546 to 45905, and ending at her null right link — the
   gap verdict) + the MIDDLE third — the balanced witness (C02: median-first
   build, height 3, the minimum), THE SEARCH PATH (C04: four probes,
   verdict by verdict), the absent walk (C05), the search algorithm and the
   O(h) census, then the inorder law (C03) and the insert discipline named. */

/* ------------------------------------------------------------------ */
/* THE TWO WALKS — the balanced roster tree with both searches drawn:   */
/* the Kiran path 45264 → 47828 → 46546 → 47187 in blue with four probe  */
/* badges and the green found node; the absent walk of 46000 sharing the */
/* first three hops, parting left at 46546 down to 45905 (amber), then   */
/* out along her dashed null right link — not found. The verdict ledger  */
/* at the foot restates every probe’s comparison and verdict.            */
/* ------------------------------------------------------------------ */
function ds53SearchPathSvg(): string {
  const W = 1000
  const H = 566

  const nw = 56
  const nh = 26
  const node = (cx: number, cy: number, label: string, fill: string, stroke: string, hot: boolean, weight: string): string =>
    '<rect x="' + (cx - nw / 2) + '" y="' + (cy - nh / 2) + '" width="' + nw + '" height="' + nh + '" rx="5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.4"/>' +
    '<text x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="12" font-weight="' + (hot ? '700' : '400') + '" fill="' + (weight) + '">' + label + '</text>'
  const edge = (x1: number, y1: number, x2: number, y2: number, color: string, wdt: number): string =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + wdt + '"/>'
  const ph = (cx: number, cy: number): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="9.5" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>' +
    '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" fill="#94a3b8">…</text>'
  const badge = (cx: number, cy: number, n: number, color: string): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="10.5" fill="' + color + '"/>' +
    '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + n + '</text>'

  let base =
    edge(500, 109, 310, 173, '#94a3b8', 1.2) +
    edge(500, 109, 690, 173, '#94a3b8', 1.2) +
    edge(310, 199, 216, 263, '#94a3b8', 1.2) +
    edge(310, 199, 404, 263, '#94a3b8', 1.2) +
    edge(690, 199, 596, 263, '#94a3b8', 1.2) +
    edge(690, 199, 872, 263, '#94a3b8', 1.2) +
    edge(216, 289, 168, 353, '#94a3b8', 1.2) +
    edge(216, 289, 264, 357, '#94a3b8', 1.2) +
    edge(404, 289, 356, 357, '#94a3b8', 1.2) +
    edge(404, 289, 448, 357, '#94a3b8', 1.2) +
    edge(596, 289, 548, 353, '#94a3b8', 1.2) +
    edge(596, 289, 644, 353, '#94a3b8', 1.2) +
    edge(872, 289, 812, 357, '#94a3b8', 1.2) +
    edge(872, 289, 932, 357, '#94a3b8', 1.2) +
    node(500, 96, '45264', '#e2e8f0', '#64748b', false, '#1e293b') +
    node(310, 186, '42640', '#e2e8f0', '#64748b', false, '#1e293b') +
    node(690, 186, '47828', '#e2e8f0', '#64748b', false, '#1e293b') +
    node(216, 276, '41538', '#e2e8f0', '#64748b', false, '#1e293b') +
    node(404, 276, '43952', '#e2e8f0', '#64748b', false, '#1e293b') +
    node(596, 276, '46546', '#e2e8f0', '#64748b', false, '#1e293b') +
    node(872, 276, '49110', '#e2e8f0', '#64748b', false, '#1e293b') +
    node(168, 366, '41207', '#e2e8f0', '#64748b', false, '#1e293b') +
    ph(264, 366) + ph(356, 366) + ph(448, 366) +
    node(548, 366, '45905', '#e2e8f0', '#d97706', false, '#1e293b') +
    node(644, 366, '47187', '#059669', '#059669', true, '#ffffff') +
    ph(812, 366) + ph(932, 366)

  /* the two walks: shared trunk drawn blue, the divergent hops coloured */
  let walks =
    edge(500, 109, 690, 173, '#2563eb', 2.4) +
    edge(690, 199, 596, 263, '#2563eb', 2.4) +
    edge(596, 289, 644, 353, '#2563eb', 2.4) +
    edge(596, 289, 548, 353, '#d97706', 2.4)
  walks += badge(450, 70, 1, '#2563eb') + badge(742, 168, 2, '#2563eb') + badge(548, 256, 3, '#2563eb') + badge(696, 340, 4, '#2563eb')
  walks += badge(550, 70, 1, '#d97706') + badge(626, 174, 2, '#d97706') + badge(556, 306, 3, '#d97706') + badge(508, 344, 4, '#d97706')

  /* the null stub off 45905’s right link */
  const nullStub =
    '<path d="M 576 366 L 600 392" fill="none" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4 3"/>' +
    '<circle cx="604" cy="396" r="7" fill="none" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4 3"/>' +
    '<text x="616" y="400" font-size="12" font-weight="700" fill="#d97706">null — not found</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The balanced roster tree with two search paths: Kiran’s PNR 47187 walks 45264, 47828, 46546, 47187 and is found at the fourth probe, while the absent PNR 46000 walks the same first three hops, turns left at 46546 down to 45905, and ends at her null right link — not found after four probes. A ledger below restates every probe’s comparison and verdict." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The two walks on the balanced tree — the found booking and the gap</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Kiran 47187 found at the fourth probe (blue) · PNR 46000 not found at four probes (amber) — the walks share three hops, then part at 46546</text>' +
    base +
    walks +
    nullStub +
    '<rect x="618" y="386" width="54" height="17" rx="8" fill="#059669"/>' +
    '<text x="645" y="398.5" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">found</text>' +
    '<text x="512" y="228" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">the walks part at 46546</text>' +
    '<text x="512" y="244" text-anchor="middle" font-size="12" fill="#334155">Kiran goes right · 46000 goes left</text>' +
    '<rect x="40" y="428" width="920" height="122" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="56" y="450" font-size="13" font-weight="700" fill="#1e293b">THE VERDICT LEDGER — both walks, probe by probe</text>' +
    '<text x="56" y="472" font-size="12" fill="#1e293b">Kiran 47187, the blue path — 45264: too small → right · 47828: too large → left · 46546: too small → right · 47187: found — four probes.</text>' +
    '<text x="56" y="494" font-size="12" fill="#1e293b">PNR 46000, the amber path — 45264: too small → right · 47828: too large → left · 46546: too large → left · 45905: too small → right.</text>' +
    '<text x="56" y="516" font-size="12" fill="#334155">the absent walk ends at 45905’s null right link — four probes, not found: the gap verdict, chapter 1’s report.</text>' +
    '</svg>'
  )
}

export const blocks53b: Block[] = [
  { kind: 'heading', text: 'The balanced witness — median first, the minimum height' },

  {
    kind: 'para',
    text: 'The median-first discipline is one sentence: whenever you control the order, insert the middle of what remains. The desk can do this with a printed manifest because the manifest is already sorted — the middle line is directly readable, and so is the middle of every half after that. Watch the first three inserts buy the tree’s whole upper frame. The roster’s middle, 45264, roots the tree. The left half’s middle, 42640, walks one probe — too small at the root, go left — and grafts as the root’s left child. The right half’s middle, 47828, walks one probe the other way — too small at the root, go right — and grafts as the root’s right child. Three inserts, three probes in total, and both level-1 slots are already filled by the middles of their sides.',
  },

  {
    kind: 'table',
    caption: 'The median-first build, insert by insert — every walk is short because every insert lands mid-gap. Seven inserts build the perfect seven; the remaining eight roster numbers then fill the third level at three probes each.',
    head: ['Insert', 'PNR', 'The walk — verdict at each probe', 'The graft', 'Probes'],
    rows: [
      ['1', '45264', 'the tree is empty', 'the root', '0'],
      ['2', '42640', '45264: too small → left', 'the root’s left child', '1'],
      ['3', '47828', '45264: too small → right', 'the root’s right child', '1'],
      ['4', '41538', '45264: too small → left · 42640: too small → left', '42640’s left child', '2'],
      ['5', '43952', '45264: too small → left · 42640: too large → right', '42640’s right child', '2'],
      ['6', '46546', '45264: too small → right · 47828: too large → left', '47828’s left child', '2'],
      ['7', '49110', '45264: too small → right · 47828: too small → right', '47828’s right child', '2'],
    ],
  },

  {
    kind: 'para',
    text: 'After those seven inserts the tree is the perfect seven: one root, two children, four grandchildren, every level full, height 2. The remaining eight roster numbers — Abhay’s 41207, Indrayani’s 45905, Kiran’s 47187 and the five unpinned — each walk exactly three probes and graft into one of the eight open third-level slots: 41207 becomes 41538’s left child, 45905 becomes 46546’s left child, 47187 becomes 46546’s right child, and the five unpinned fill the rest. The finished census: levels holding 1, 2, 4 and 8 nodes — 1 + 2 + 4 + 8 = 15 — height 3, every leaf standing on the same level. The build ends exactly at the floor the key count permits, and the reason is visible in the trace: each insert lands in the middle of an open gap, so no gap ever grows lopsided.',
  },

  {
    kind: 'para',
    text: 'The level census from lesson 5.2 explains why median-first is the right order, and it is worth reading as a price list. Level i of a binary tree holds at most 2ⁱ nodes — 1, 2, 4, 8 — and fifteen keys need the first four levels exactly. The median-first order fills those levels in the order the tree offers them: the first insert takes level 0, the next two fill level 1, the next four fill level 2, the last eight fill level 3. Each insert’s walk ends at the topmost open slot on its side, so each insert walks exactly the level it lands on — zero probes for the root, one apiece for level 1, two apiece for level 2, three apiece for level 3. The whole build costs 0 + 2·1 + 4·2 + 8·3 = 34 probes, against the sorted build’s 0 + 1 + 2 + … + 14 = 105 — the same fifteen keys, the same discipline, a third of the work and a third of the height.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. The median-first build, level by level',
    steps: [
      'Take the roster printed sorted — the very manifest the naive clerk used — and read its middle line: 45264, the eighth of the fifteen. Insert: the root, at zero probes.',
      'So, the middles of the halves: 42640 grafts left of the root after one probe, and 47828 grafts right after one probe — the level-1 frame is filled with two single-probe inserts.',
      'Now, the middles of the quarters: 41538 and 43952 walk two probes each under 42640, and 46546 and 49110 walk two probes each under 47828 — level 2 is filled with four two-probe inserts, and the tree stands as the perfect seven of height 2.',
      'Check the last eight: each walks three probes into the third level — 41207 to 41538’s left, 45905 to 46546’s left, 47187 to 46546’s right, and the five unpinned roster numbers to the remaining slots — so no insert in the entire build ever walks more than three probes.',
      'Hence the finished census: fifteen nodes, height 3, every leaf at level 3 — the perfect tree, the minimum height lesson 5.2’s counting proved fifteen keys must occupy.',
    ],
    answer: 'The median-first build ends at the perfect tree — levels of 1, 2, 4 and 8 nodes, fifteen in all, height 3 — with every insert costing at most three probes.',
  },

  {
    kind: 'formula',
    name: 'The minimum-height law',
    latex: 'h \\ge \\lceil \\log_2(n + 1) \\rceil - 1',
    note: 'A binary tree with n nodes cannot be shallower than this. For the roster’s n = 15 the law reads ⌈log₂ 16⌉ − 1 = 4 − 1 = 3: the median-first build ends exactly at the floor, while the sorted build’s spine stands at 14 — eleven levels above the minimum the same fifteen keys permit.',
  },

  {
    kind: 'para',
    text: 'THE SEARCH PATH. Kiran’s booking, PNR 47187, is in the desk’s tree — the question every walk answers is where, and at what price. The search begins at the root, and each probe both narrows the world and names the next node. The walk that follows is the whole point of the structure — chapter 1’s probe walk, upright — so it deserves to be traced verdict by verdict, in a table the register would accept as a complete answer, and then drawn on the tree itself.',
  },

  {
    kind: 'table',
    caption: 'The search for Kiran 47187 on the median-first tree — four probes, each verdict discarding a subtree the walk never revisits. The candidate count falls 15 → 7 → 3 → 1.',
    head: ['Probe', 'Node', 'Comparison', 'Verdict — what is discarded', 'Next step'],
    rows: [
      ['1', '45264', '47187 > 45264', 'too small — the left subtree’s seven bookings are discarded', 'go right'],
      ['2', '47828', '47187 < 47828', 'too large — 47828’s right subtree (three bookings) is discarded', 'go left'],
      ['3', '46546', '47187 > 46546', 'too small — 45905’s booking is discarded', 'go right'],
      ['4', '47187', '47187 = 47187', 'found — Kiran’s booking', 'stop'],
    ],
  },

  {
    kind: 'equation',
    latex: '15 \\to 7 \\to 3 \\to 1',
    note: 'The halving census of the balanced walk: fifteen candidates, then the right subtree’s seven, then three, then one. Four probes — against the spine’s eleven — because every verdict on a balanced tree discards the larger share of what remains, exactly as the sorted array’s mid-comparison did in chapter 1.',
  },

  {
    kind: 'figure',
    caption: 'The two walks on the balanced tree: Kiran 47187 found at the fourth probe along the blue path 45264 → 47828 → 46546 → 47187 (badges 1–4, the found node green); and the absent PNR 46000 walking the same first three hops — too small at 45264, too large at 47828 — then too large at 46546, turning left to 45905 and ending at her null right link (amber badges, the dashed null stub): four probes, not found — the gap verdict.',
    svg: ds53SearchPathSvg(),
  },

  {
    kind: 'para',
    text: 'Read the figure’s two walks together, because they share their first three probes — right at the root, left at 47828, arrival at 46546 — and then part company exactly where the keys part: Kiran’s 47187 is larger than 46546 and turns right into his own slot; the absent 46000 is smaller and turns left toward Indrayani. Both walks cost four probes. That equality is not a coincidence, and it is worth staring at: the found walk and the failed walk pay the same price, because the search pays for the levels it descends, not for its success. A search is a question with a route, and the route’s length is governed by the tree’s height — which is why the height, and not the key count, is the number this whole lesson keeps pricing.',
  },

  {
    kind: 'example',
    title: 'Illustration 4. The absent walk — PNR 46000',
    steps: [
      'Take the PNR 46000 — a booking the roster does not hold; the desk’s ledger calls it a cancelled booking, and the question is what the tree says when it is asked for a key it does not store.',
      'So, the walk starts identically to Kiran’s: probe 1 at the root 45264 — 46000 > 45264, too small, go right; probe 2 at 47828 — 46000 < 47828, too large, go left; both walks arrive together at 46546.',
      'Now, the parting: 46000 < 46546 — too large, the verdict says — so this walk turns left to 45905, where Kiran’s turned right. Probe 4 at Indrayani’s 45905: 46000 > 45905 — too small, go right.',
      'Check the right link of 45905: it is null — the walk has run out of tree. Four probes, and the verdict is not found.',
      'Hence the gap verdict, chapter 1’s name for the same report: the tree does not merely say no, it says where — 46000 belongs between 45905 and 46546, in the one gap the walk landed in. The failed search has, for free, computed the exact insertion point.',
    ],
    answer: 'Not found in four probes, the walk ending at 45905’s null right link — the gap between Indrayani’s 45905 and 46546, which is exactly where an insert of 46000 would graft.',
  },

  {
    kind: 'algorithm',
    title: 'The search — one verdict per hop',
    lines: [
      { code: 'SEARCH(T, k)', note: 'the desk’s one question: where is the booking k?' },
      { code: '  node ← T.root', note: 'every walk starts at the root' },
      { code: '  while node ≠ NIL and k ≠ node.key', note: 'NIL is the null link — the walk’s floor' },
      { code: '    if k < node.key then node ← node.left', note: 'too large — the right subtree is discarded' },
      { code: '    else node ← node.right', note: 'too small — the left subtree is discarded' },
      { code: '  return node', note: 'the found node, or NIL — the gap verdict' },
    ],
    note: 'The loop body is one comparison and one pointer step: the search’s cost is the height it descends — O(h), four probes on the balanced fifteen, eleven on the spine.',
  },

  {
    kind: 'para',
    text: 'The census of the verbs can now be stated, and the statement is one line repeated: every verb costs the height. Search walks from the root to its answer — O(h). Insert, as the next section shows, walks a failed search and then adds one link write — O(h). Delete walks a search and then a successor hunt, both descents — O(h). The entire BST contract is priced by one number, and that number is the one thing the contract does not promise: the height belongs to the arrival order. The best case is the perfect tree, where the height sits at the logarithm’s floor and every verb costs O(log n); the worst case is the spine of height n − 1, where every verb costs O(n); and the two witnesses built the same fifteen keys into both. Between the poles, an arbitrary arrival order usually lands somewhere moderate — and lesson 5.4 will refuse to trust usually, which is the whole reason the AVL exists.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Chapter 1, standing upright',
    text: 'Set the two bodies of the same algorithm side by side and the correspondence is exact. The sorted array’s mid-element and the tree’s root play the same role: the one comparison whose verdict discards half the world. The array’s discarded half and the subtree never entered are the same discard. The array’s report that a missing key falls in the gap between cells j and j + 1, and the tree’s null link, are the same gap verdict. What changed is the machinery underneath: the array computes where to go next — the address arithmetic of chapter 2 — while the tree remembers where to go next, in a pointer. One algorithm, two bodies; and the tree’s body is the one that lets the desk add a booking without moving anybody else.',
  },

  { kind: 'heading', text: 'The inorder law and the insert discipline' },

  {
    kind: 'para',
    text: 'The order law has a second reading, and it is the reading the examinations love. Lesson 5.2 defined the inorder walk — left subtree, then the node, then the right subtree, recursively — and on a BST that walk performs the sort. The proof is the law itself, read once per node: everything the walk prints before a node comes from that node’s left subtree, and all of it is smaller; everything it prints after comes from the right subtree, and all of it is larger; so the printed sequence ascends through the node — and the same argument, unrolled recursively, is the whole induction, from the root down to the leaves.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The inorder law',
    text: 'A binary tree is a BST if and only if its inorder walk lists the keys in ascending order. The forward direction is the order law unrolled; the reverse is the working test — walk the tree inorder, and the first descent in the printed sequence convicts the tree of breaking the order law somewhere. Both witnesses of this lesson obey it: the spine’s inorder walks straight down the chain, since every left link in a spine is null, and the balanced tree’s inorder threads its shape — and both print the identical sorted fifteen.',
  },

  {
    kind: 'table',
    caption: 'The inorder law witnessed — both trees, one sorted roster. The five unpinned roster numbers stand in their sorted places between the pinned ten; the two rows are identical, character for character, because they are both the roster.',
    head: ['Tree', 'The inorder walk — fifteen keys, ascending'],
    rows: [
      ['The degenerate spine · height 14', '41207 · 41538 · … · 42640 · … · 43952 · … · 45264 · … · 45905 · 46546 · 47187 · 47828 · … · 49110 · …'],
      ['The median-first tree · height 3', '41207 · 41538 · … · 42640 · … · 43952 · … · 45264 · … · 45905 · 46546 · 47187 · 47828 · … · 49110 · …'],
    ],
  },

  {
    kind: 'para',
    text: 'The reverse direction of the law is the examiner’s working tool, so it deserves its own sentence of method. Handed a drawn tree and asked whether it is a BST, do not test edges one by one — walk it. Print the inorder sequence in your head, left to right; if the sequence never descends, the tree is lawful, and the first descent names the outlaw node together with the ancestor it betrayed. The test costs one traversal, O(n), and it is complete where the edge test is not: the outlaw placement of 41207 under 46546 from earlier in this lesson passes every edge test on its own edge and is caught instantly by the inorder descent. The sorted-walk test, in other words, is the order law read as a single sentence instead of fifteen comparisons — which is exactly why the register likes it.',
  },

  {
    kind: 'para',
    text: 'The insert discipline is now almost a corollary, and it is the discipline both builds of this lesson have been obeying all along. A new booking walks the tree exactly as a search for its own PNR would — the same probes, the same verdicts, the same path down — and where the search ends at a null link, the insert writes one pointer: the fresh node becomes that null link’s child. The insert is a failed search plus a single link write. Nothing moves: no key shifts and no node is re-seated — compare chapter 2’s sorted array, where the same arrival rippled sixty-seven berths down the coach. The walk costs what a search costs, O(h), and the desk’s two verbs, find and add, turn out to be one verb walked twice — the next section watches the re-registered booking 46000 walk the very path Illustration 4 traced, and graft.',
  },
]
