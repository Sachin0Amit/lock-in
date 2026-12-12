import type { Block } from '../../../src/data/library/types'

function ds1RBookMapSvg(): string {
  const ink = '#1e293b', mid = '#334155', sec = '#64748b', light = '#94a3b8',
    panel = '#e2e8f0', blue = '#2563eb', violet = '#7c3aed', amber = '#d97706'
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const p: string[] = []
  const stations = [
    { st: 'Ambavane', struct: 'array', ch: 'ch.2' },
    { st: 'Bhorgiri', struct: 'linked list', ch: 'ch.3' },
    { st: 'Cheladi', struct: 'stack · queue', ch: 'ch.4' },
    { st: 'Dhamane', struct: 'tree', ch: 'ch.5' },
    { st: 'Ekveera', struct: 'heap', ch: 'ch.6' },
    { st: 'Fagane', struct: 'hash table', ch: 'ch.7' },
    { st: 'Ghodegoan', struct: 'graph', ch: 'ch.8' },
    { st: 'Hadshi', struct: 'disjoint set', ch: 'ch.8' },
  ]
  p.push('<text x="30" y="26" ' + F + ' font-size="13" fill="' + ink + '" font-weight="600">The book’s map — nine structures on the valley line, chapters 2 through 8</text>')
  p.push('<text x="30" y="44" ' + F + ' font-size="11.5" fill="' + sec + '">the three spur lines point to the shelf neighbours that own what this book only borrows</text>')
  for (let t = 30; t <= 1030; t += 14) {
    p.push('<line x1="' + t + '" y1="205" x2="' + t + '" y2="215" stroke="' + light + '" stroke-width="1"/>')
  }
  p.push('<line x1="30" y1="210" x2="1030" y2="210" stroke="' + blue + '" stroke-width="2"/>')
  for (let i = 0; i < 8; i++) {
    const x = 66 + i * 126
    if (i === 0) p.push('<circle cx="' + x + '" cy="210" r="10" fill="none" stroke="' + amber + '" stroke-width="1.6"/>')
    p.push('<circle cx="' + x + '" cy="210" r="6.5" fill="' + blue + '"/>')
    p.push('<text x="' + x + '" y="172" ' + F + ' font-size="12.5" fill="' + ink + '" text-anchor="middle" font-weight="600">' + stations[i].struct + '</text>')
    p.push('<text x="' + x + '" y="191" ' + F + ' font-size="11" fill="' + sec + '" text-anchor="middle">' + stations[i].st + ' · ' + stations[i].ch + '</text>')
  }
  p.push('<text x="66" y="240" ' + F + ' font-size="11" fill="' + amber + '" text-anchor="middle" font-weight="600">the ch.2 doorstep</text>')
  p.push('<text x="66" y="256" ' + F + ' font-size="11" fill="' + amber + '" text-anchor="middle">next stop</text>')
  p.push('<line x1="66" y1="220" x2="66" y2="230" stroke="' + amber + '" stroke-width="1.2"/>')
  const spurs = [
    { x: 36, w: 300, t: 'ALGORITHMS · the shelf neighbour', l1: 'red-black trees live there; the analysis craft —', l2: 'recurrences, the master method, lower bounds' },
    { x: 380, w: 310, t: 'DATABASE MANAGEMENT SYSTEMS', l1: 'B+ trees grow there — the disk-scale structures,', l2: 'cross-referenced at ch.5, never duplicated' },
    { x: 730, w: 300, t: 'DISCRETE MATHEMATICS · the shelf next door', l1: 'graph theory and set theory live there —', l2: 'cross-referenced at ch.8, never duplicated' },
  ]
  for (const s of spurs) {
    p.push('<rect x="' + s.x + '" y="292" width="' + s.w + '" height="70" rx="7" fill="' + panel + '" stroke="' + violet + '" stroke-width="1.3"/>')
    p.push('<text x="' + (s.x + 14) + '" y="314" ' + F + ' font-size="12" fill="' + violet + '" font-weight="600">' + s.t + '</text>')
    p.push('<text x="' + (s.x + 14) + '" y="334" ' + F + ' font-size="11" fill="' + mid + '">' + s.l1 + '</text>')
    p.push('<text x="' + (s.x + 14) + '" y="351" ' + F + ' font-size="11" fill="' + mid + '">' + s.l2 + '</text>')
  }
  p.push('<line x1="444" y1="219" x2="310" y2="292" stroke="' + violet + '" stroke-width="1.2" stroke-dasharray="4 4"/>')
  p.push('<line x1="444" y1="219" x2="480" y2="292" stroke="' + violet + '" stroke-width="1.2" stroke-dasharray="4 4"/>')
  p.push('<line x1="822" y1="219" x2="810" y2="292" stroke="' + violet + '" stroke-width="1.2" stroke-dasharray="4 4"/>')
  p.push('<line x1="948" y1="219" x2="940" y2="292" stroke="' + violet + '" stroke-width="1.2" stroke-dasharray="4 4"/>')
  return '<svg viewBox="0 0 1060 372" role="img" aria-label="The book’s map: the nine structures — array, linked list, stack, queue, tree, heap, hash table, graph, disjoint set — laid on the eight-station valley line with chapter numbers 2 through 8, with three dashed spur lines to Algorithms, Database Management Systems and Discrete Mathematics">' + p.join('') + '</svg>'
}

export const blocks1Rb: Block[] = [
  { kind: 'heading', text: 'The Concept Map, Edge by Edge' },
  { kind: 'para', text: 'A concept map earns its keep only if its edges carry questions — otherwise it is furniture. The unit’s map has four stations and four named edges, and each edge is a question you should be able to answer standing up, without notes, before you call the unit finished. The table recites the four; the paragraphs after walk them one at a time.' },
  { kind: 'table', caption: 'The four edges of the unit’s concept map, each with its question and the pinned witness that answers it.', head: ['edge', 'the question it asks', 'the pinned witness that answers'], rows: [
    ['1 · brute force → organisation', 'what does the sort buy?', 'the line becomes the logarithm: 9 and 15 by name, 4 by PNR'],
    ['2 · organisation → the contract', 'what survives the implementation swap?', 'the operations only: List 5, Stack 4, Queue 4 — the what, never the how'],
    ['3 · the contract → the price', 'what does the table price?', 'one contract, two futures: array access $O(1)$ against linked access $O(n)$'],
    ['4 · the price → the nine structures', 'where does the book walk next?', 'the register of chapters 2–8, from array to disjoint set'],
  ] },
  { kind: 'para', text: 'Edge one — the sort, paid once. Before organisation, search reads: Indrayani by name costs nine probes, because the ledger is PNR-sorted and names did not inherit that order; Omkar at position fifteen costs the whole roster, and an absent name also exhausts fifteen, because only the roster’s end can say no. After the sort, search halves: Kiran’s PNR 47187 is found at 8, 12, 10, 11 — four probes — and the absent 46000 pays the same four before its verdict lands in the gap between 45905 and 46546. What the sort buys, then, is the exchange of the line for the logarithm at every future search; what it costs is paid once — seat 1.3 priced the sixty-cell sort at 360 probe-units, the borrowed $O(n \\log n)$ scale. And the sort-honesty rides along: the organisation buys PNR search only, so a name search still walks.' },
  { kind: 'para', text: 'Edge two — the what, never the how. Organisation is infrastructure someone must own, and ownership needs a promise that outlives any particular machine or vendor. The abstract data type is that promise: a named set of operations, with the representation deliberately hidden. The List’s five verbs — access, insert, delete, search, length — are exactly what seat 1.1’s walks performed; the Stack’s four — push, pop, peek, isEmpty — served the buffet plates last-in-first, t4 before t1; the Queue’s four — enqueue, dequeue, front, isEmpty — served the tea stall first-in-first, Anaya out, Bhaskar at front, length three. What survives an implementation swap is precisely this: the verbs and their meanings. The client that calls enqueue never rebuilds when the coach behind the counter is re-coupled.' },
  { kind: 'para', text: 'Edge three — the cost table. A contract that promises without pricing invites the brute-force mistake in a new uniform, so seat 1.3 priced each verb by growth class. The prices attach not to the contract alone but to the contract-and-implementation pair, and that is the edge’s whole lesson: one List, two futures, two price tags. The array future computes access in $O(1)$ — the berth arithmetic, base + i — and pays $O(n)$ to insert at the head, shifting every berth one cell; the linked future walks access in $O(n)$, counting couplings from the head, and re-couples two links for a head-insert in $O(1)$. The engineer does not really buy a structure; the engineer buys a price tag that happens to carry a structure with it.' },
  { kind: 'para', text: 'Edge four — the register. Prices are only interesting because nine structures are waiting to be priced: array, linked list, stack, queue, tree, heap, hash table, graph and disjoint set. Chapter 2 opens with arrays, chapter 3 links lists, chapter 4 stacks and queues together, chapter 5 climbs trees, chapter 6 heaps, chapter 7 hashes, chapter 8 walks graphs and disjoint sets — and the spurs off the valley line point at the neighbours that own what this book only borrows. Red-black trees live in the Algorithms book, along with the analysis craft itself; B+ trees grow in Database Management Systems, cross-referenced at chapter 5; and the mathematics of graphs and sets lives in the Mathematics shelf’s Discrete Mathematics. The figure at the end of the witnesses draws the whole register on the valley line.' },
  { kind: 'heading', text: 'The Witnesses Re-Run' },
  { kind: 'para', text: 'A witness re-run is not a summary — it is the number performed again, on the ledger, aloud. The unit’s witnesses come in three tranches: the walks of seat 1.1, the contracts of seat 1.2, the prices of seat 1.3. Take them in order, pencil in hand, and treat any witness you cannot re-derive as a debt: the week plan in the craft census is where such debts get paid.' },
  { kind: 'para', text: 'The linear witnesses first. By name: the roster is PNR-sorted, not name-sorted, so a name scan reads from position 1 — Indrayani sits at position 9, and the walk pays nine probes. Omkar sits at position 15, and the walk pays fifteen; an absent name also exhausts fifteen, because only the roster’s end can say no. The festival census scales it: sixty Diwali passengers cost sixty probes worst-case and (1 + 60) / 2 = 30.5 on average success. The sorted answer to the same census: the same manifest, halved instead of read, pays ⌈log₂ 60⌉ = 6 — exact, because 2⁵ = 32 < 60 ≤ 64 = 2⁶.' },
  { kind: 'para', text: 'The canonical found-walk: Kiran, PNR 47187. The live interval opens at the whole ledger, low 1 to high 15; every probe reads the middle berth, compares once, and throws away half the interval on a verdict. The ledger below re-runs all four probes with the PNR read and the verdict at each — found at the fourth, exactly as pinned.' },
  { kind: 'table', caption: 'The found-walk re-run: Kiran, PNR 47187 — probes at 8, 12, 10, 11, found at the fourth.', head: ['probe', 'low', 'high', 'mid', 'reads', 'verdict'], rows: [
    ['1', '1', '15', '8', 'Harsh · 45264', 'too small — low moves to 9'],
    ['2', '9', '15', '12', 'Lalita · 47828', 'too large — high moves to 11'],
    ['3', '9', '11', '10', 'Jayant · 46546', 'too small — low moves to 11'],
    ['4', '11', '11', '11', 'Kiran · 47187', 'found — the target itself'],
  ] },
  { kind: 'para', text: 'The canonical absent-walk: PNR 46000, a booking that was never issued. The first three probes shadow the Kiran walk until Jayant at position 10 comes back too large; the interval then collapses to position 9 alone, Indrayani’s 45905 comes back too small, low crosses high, and the walk is exhausted at four — with a verdict rather than a shrug. 46000 lands in the gap between Indrayani 45905 and Jayant 46546, and that gap is the insertion point: where a sort would seat the new booking.' },
  { kind: 'table', caption: 'The absent-walk re-run: PNR 46000 — probes at 8, 12, 10, 9, exhausted at four; the verdict lands in the gap between 45905 and 46546.', head: ['probe', 'low', 'high', 'mid', 'reads', 'verdict'], rows: [
    ['1', '1', '15', '8', 'Harsh · 45264', 'too small — low moves to 9'],
    ['2', '9', '15', '12', 'Lalita · 47828', 'too large — high moves to 11'],
    ['3', '9', '11', '10', 'Jayant · 46546', 'too large — high moves to 9'],
    ['4', '9', '9', '9', 'Indrayani · 45905', 'too small — low 10 crosses high 9: absent'],
  ] },
  { kind: 'callout', tone: 'theorem', title: 'The worst-case law, recited', text: 'On fifteen sorted cells, binary search reads at most ⌈log₂ 15⌉ = 4 probes — because 2³ = 8 < 15 ≤ 16 = 2⁴, four halvings exhaust any interval of fifteen. The found-walk paid exactly four; the absent-walk paid exactly four; the fresh drill of the craft census will pay exactly four again. A worst case is a promise about the hardest input, and this is the unit’s exactness trading under that promise — never “about 4”, always 4.' },
  { kind: 'para', text: 'The walk’s shape in pseudocode, recited once more — every line of it is a promise the two ledgers above kept:' },
  { kind: 'algorithm', title: 'The binary walk, recited', lines: [
    { code: 'low ← 1;  high ← 15', note: 'the live interval opens as the whole ledger' },
    { code: 'while low ≤ high do', note: 'an empty interval means the PNR is absent' },
    { code: '    mid ← ⌊(low + high) / 2⌋', note: 'the middle berth of the live interval' },
    { code: '    read roster[mid]', note: 'one probe: one array read plus one comparison' },
    { code: '    if PNR[mid] < target then low ← mid + 1', note: 'too small: mid and everything left of it are ruled out' },
    { code: '    else if PNR[mid] > target then high ← mid − 1', note: 'too large: mid and everything right of it are ruled out' },
    { code: '    else report FOUND at mid', note: 'the only exit that finds' },
    { code: 'report ABSENT', note: 'the verdict names the insertion gap the interval collapsed into' },
  ], note: 'On 15 sorted cells the loop body runs at most ⌈log₂ 15⌉ = 4 times — the worst-case law both ledgers paid.' },
  { kind: 'para', text: 'The scale witnesses: the Mela census reads 1,200 linear probes against ⌈log₂ 1200⌉ = 11 — exact, because 2¹⁰ = 1024 < 1200 ≤ 2048 = 2¹¹. The twenty-fold honesty: the Mela carries twenty times the Diwali’s passengers and pays five extra probes, six to eleven. The doubling ladder generalises the law: every doubling of the manifest adds exactly one probe — 60 → 6, 120 → 7, 240 → 8, 480 → 9, 960 → 10, 1,920 → 11 — and the Mela’s 1,200 sits between the last two rungs, which is why its answer is eleven.' },
  { kind: 'para', text: 'The contract witnesses: the operation censuses — List 5, Stack 4, Queue 4 — with every verb named in the table below; the plate walk — push t1, t2, t3, t4 and four pops serve t4, t3, t2, t1, the last-in plate serving first; the tea-stall walk — Anaya, Bhaskar, Chinmay and Divya enqueue, a dequeue serves Anaya, front reads Bhaskar, length three. And the two-prices witness: the same List contract priced under its array future and its linked future — access $O(1)$ against $O(n)$, head-insert $O(n)$ against $O(1)$ — one contract, two implementations, two honest price tags.' },
  { kind: 'callout', tone: 'definition', title: 'The abstract data type, recited', text: 'An abstract data type names its operations — the what — and hides its representation — the how is never promised. The client may ask for exactly the verbs on the plate; how the coach behind the counter is coupled is not the client’s business. Everything in seat 1.2, and every structure chapter of this book, is that one sentence made specific.' },
  { kind: 'table', caption: 'The three contracts’ operation censuses, re-counted: List 5, Stack 4, Queue 4.', head: ['contract', 'operations', 'census'], rows: [
    ['List', 'access(i) · insert(i, x) · delete(i) · search(x) · length()', '5'],
    ['Stack', 'push · pop · peek · isEmpty', '4'],
    ['Queue', 'enqueue · dequeue · front · isEmpty', '4'],
  ] },
  { kind: 'table', caption: 'The two-prices witness: one List contract, two futures, two price tags — the ch.2/ch.3 doorstep.', head: ['List operation', 'array future', 'linked future'], rows: [
    ['access(i)', '$O(1)$ — berth i computed at base + i', '$O(n)$ — walk the couplings from the head'],
    ['insert at the head', '$O(n)$ — every berth shifts one cell', '$O(1)$ — re-couple two links'],
  ] },
  { kind: 'para', text: 'The price witnesses close the re-run. The probe unit: one array read plus one comparison — every table in this book prices those, and nothing else. The constant class: berth i sits at offset base + i, the seat number computed, not searched — the address arithmetic chapter 2 makes mechanical. The logarithmic class: 6 and 11, recited above with the Mela. The linear class: 60 to read the festival manifest whole, 1,200 the mela. The linearithmic class: sorting the sixty-cell manifest once costs the scale 60 × 6 = 360 probe-units — the price paid once at edge one. The quadratic class: the festival handshake, every pair of the sixty greeting — 60 × 59 / 2 = 1,770 greetings on the platform. Five classes, five witnesses, one festival world.' },
  { kind: 'table', caption: 'The complexity register, recited: the five classes priced on the festival world of sixty.', head: ['class', 'the festival witness', 'the count'], rows: [
    ['$O(1)$', 'berth i computed at base + i', '1'],
    ['$O(\\log n)$', 'the sorted search, ⌈log₂ 60⌉', '6'],
    ['$O(n)$', 'read the manifest whole', '60'],
    ['$O(n \\log n)$', 'sort once, 60 × 6', '360'],
    ['$O(n^2)$', 'the handshake, 60 × 59 / 2', '1,770'],
  ] },
  { kind: 'table', caption: 'The doubling ladder: every doubling of the manifest adds exactly one probe.', head: ['manifest n', 'binary worst ⌈log₂ n⌉'], rows: [
    ['60', '6'],
    ['120', '7'],
    ['240', '8'],
    ['480', '9'],
    ['960', '10'],
    ['1,920', '11'],
  ] },
  { kind: 'para', text: 'The census witness: nine structures named on the book’s map — array, linked list, stack, queue, tree, heap, hash table, graph, disjoint set — each with its contract in one line: indexing, coupling, LIFO, FIFO, hierarchy, priority, keying, adjacency, membership. The map below lays them on the valley line as stations, carries their chapter numbers 2 through 8, and draws the three spurs to the shelf neighbours. The GATE register runs through the middle of it: arrays, stacks, queues, linked lists, trees, BSTs and heaps — the roster of chapters 2 through 6 — so every station on this map is also an exam station.' },
  { kind: 'figure', caption: 'The book’s map: the nine structures laid on the eight-station valley line — array at ch.2 through disjoint set at ch.8, with stacks and queues sharing ch.4 and graphs and disjoint sets sharing ch.8 — and the three spur lines to Algorithms, Database Management Systems and Discrete Mathematics.', svg: ds1RBookMapSvg() },
  { kind: 'terms', items: [
    { term: 'probe', def: 'One array read plus one comparison — the honest unit every cost table in this book prices.' },
    { term: 'linear scan', def: 'Read positions 1, 2, 3, … until the target or the end of the roster; $O(n)$, and the worst case is n whether the target is last or absent.' },
    { term: 'binary search', def: 'On a sorted ledger, read the middle of the live interval and throw half away on every verdict; $O(\\log n)$, worst case ⌈log₂ n⌉ probes.' },
    { term: 'sorted ledger', def: 'Entries strictly ascending on the key — the entry ticket binary search demands before it will halve.' },
    { term: 'abstract data type', def: 'A named set of operations (the what) with the representation deliberately hidden (the how never promised).' },
    { term: 'LIFO', def: 'Last in, first out — the stack’s service order; the plate walk served t4 before t1.' },
    { term: 'FIFO', def: 'First in, first out — the queue’s service order; the tea stall served Anaya first.' },
    { term: 'complexity class', def: 'The growth family a price belongs to: $O(1)$, $O(\\log n)$, $O(n)$, $O(n \\log n)$, $O(n^2)$.' },
    { term: 'cost table', def: 'Operations × implementations priced in probe units — the honest difference between two futures of one contract.' },
    { term: 'insertion point', def: 'The gap an absent target’s exhausted interval collapses into — a named verdict, never a shrug.' },
  ] },
  { kind: 'para', text: 'That is the whole re-run: three tranches, every pinned number performed again. If any witness above still feels like a fact to memorise rather than a walk you can repeat, that witness is your study debt — and the week plan in the next section is the schedule for paying it. Nothing in the unit is beyond re-derivation from the fifteen-name ledger, which was the point of keeping the world small and our own.' },
]
