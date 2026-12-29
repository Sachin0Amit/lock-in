import type { Lesson } from '../../src/data/library/types'
function ds1RConceptMapSvg(): string {
  const ink = '#1e293b', mid = '#334155', sec = '#64748b', blue = '#2563eb',
    green = '#059669', violet = '#7c3aed', amber = '#d97706'
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const p: string[] = []
  const stations = [
    { tag: 'seat 1.1 · the line', name: 'Brute Force', wit: '60 worst · 30.5 average', sub: 'reads every name' },
    { tag: 'seat 1.1 · the sort', name: 'Organisation', wit: 'mids 8 · 12 · 10 · 11', sub: 'halves every step' },
    { tag: 'seat 1.2 · the what', name: 'The Contract', wit: 'List 5 · Stack 4 · Queue 4', sub: 'hides the how' },
    { tag: 'seat 1.3 · the table', name: 'The Price', wit: '60 → 6 · 1,200 → 11', sub: 'prices the verbs' },
  ]
  const edges = [['the sort,', 'paid once'], ['the what,', 'never the how'], ['the cost', 'table']]
  const xs = [36, 320, 604, 888], w = 196, y = 48, h = 104
  for (let i = 0; i < 4; i++) {
    const x = xs[i], cx = x + w / 2
    p.push('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="' + blue + '" opacity="0.08"/>')
    p.push('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="none" stroke="' + blue + '" stroke-width="1.4"/>')
    p.push('<text x="' + cx + '" y="' + (y + 24) + '" ' + F + ' font-size="11.5" fill="' + amber + '" text-anchor="middle" font-weight="600">' + stations[i].tag + '</text>')
    p.push('<text x="' + cx + '" y="' + (y + 50) + '" ' + F + ' font-size="14" fill="' + ink + '" text-anchor="middle" font-weight="600">' + stations[i].name + '</text>')
    p.push('<text x="' + cx + '" y="' + (y + 74) + '" ' + F + ' font-size="12" fill="' + green + '" text-anchor="middle" font-weight="600">' + stations[i].wit + '</text>')
    p.push('<text x="' + cx + '" y="' + (y + 92) + '" ' + F + ' font-size="11" fill="' + sec + '" text-anchor="middle">' + stations[i].sub + '</text>')
  }
  for (let i = 0; i < 3; i++) {
    const x1 = xs[i] + w + 6, x2 = xs[i + 1] - 16, ym = y + 52, c = (xs[i] + w + xs[i + 1]) / 2
    p.push('<line x1="' + x1 + '" y1="' + ym + '" x2="' + x2 + '" y2="' + ym + '" stroke="' + blue + '" stroke-width="1.6"/>')
    p.push('<polygon points="' + x2 + ',' + ym + ' ' + (x2 + 10) + ',' + (ym - 5) + ' ' + (x2 + 10) + ',' + (ym + 5) + '" fill="' + blue + '"/>')
    p.push('<text x="' + c + '" y="' + (ym - 18) + '" ' + F + ' font-size="11" fill="' + sec + '" text-anchor="middle">' + edges[i][0] + '</text>')
    p.push('<text x="' + c + '" y="' + (ym + 22) + '" ' + F + ' font-size="11" fill="' + sec + '" text-anchor="middle">' + edges[i][1] + '</text>')
  }
  p.push('<line x1="986" y1="' + (y + h + 6) + '" x2="986" y2="198" stroke="' + blue + '" stroke-width="1.6"/>')
  p.push('<polygon points="986,210 981,198 991,198" fill="' + blue + '"/>')
  p.push('<text x="968" y="176" ' + F + ' font-size="11" fill="' + sec + '" text-anchor="end">the nine</text>')
  p.push('<text x="968" y="192" ' + F + ' font-size="11" fill="' + sec + '" text-anchor="end">structures</text>')
  p.push('<rect x="36" y="210" width="1048" height="62" rx="9" fill="' + violet + '"/>')
  p.push('<text x="560" y="234" ' + F + ' font-size="12.5" fill="#ffffff" text-anchor="middle" font-weight="600">THE NINE STRUCTURES · array · linked list · stack · queue · tree · heap · hash table · graph · disjoint set</text>')
  p.push('<text x="560" y="256" ' + F + ' font-size="11.5" fill="#ffffff" text-anchor="middle">the register of chapters 2–8 — each structure walks onto the table and is priced on one honest cost table</text>')
  p.push('<text x="36" y="296" ' + F + ' font-size="11.5" fill="' + mid + '">edge 1 asks: what does the sort buy? · edge 2 asks: what survives the implementation swap?</text>')
  p.push('<text x="36" y="314" ' + F + ' font-size="11.5" fill="' + mid + '">edge 3 asks: what does the table price? · edge 4 asks: where does the book walk next? — the register ch.2–ch.8</text>')
  p.push('<text x="36" y="26" ' + F + ' font-size="13" fill="' + ink + '" font-weight="600">Unit 1 in one frame — four stations, four named edges</text>')
  return '<svg viewBox="0 0 1120 332" role="img" aria-label="Unit 1 as a concept map: four stations — brute force, organisation, the contract, the price — joined by four named edges, each station carrying its pinned witness, with the nine structures waiting at the end of the line">' + p.join('') + '</svg>'
}

export const blocks1Ra: Block[] = [
  { kind: 'heading', text: 'The Unit Recited' },
  { kind: 'para', text: 'Unit 1 asked one question in three moves, and this review is the fourth: three content seats plus this completion review make four lessons — the unit census. Seat 1.1, *Why Organisation Beats Brute Force*, asked what organisation costs and what it buys, and answered with walks on a real roster: a by-name scan that reads nine cells to reach Indrayani, and a binary walk that reads four to reach Kiran. Seat 1.2, *The Abstract Data Type Idea*, asked what a structure promises — rather than how it keeps the promise — and answered with three contracts: a List of five operations, a Stack of four, a Queue of four. Seat 1.3, *The Complexity Contract, Borrowed*, asked how those promises are priced, and answered with a five-class vocabulary borrowed from the Algorithms book and returned with the boundary named honestly. This review recites the whole of it: the world, the map, the witnesses, the exam register, and the doorstep to chapter 2.' },
  { kind: 'para', text: 'Seat 1.1’s argument deserves the first recital, because every later number in the unit leans on it. The 8:05 Ambavane service carries fifteen passengers recorded by PNR in strictly ascending order — and that sortedness is the entry ticket. Search by NAME and you still walk, because the ledger is PNR-sorted, not name-sorted. Reaching Indrayani costs nine probes. Reaching Omkar at position 15 costs fifteen. An absent name also exhausts fifteen. Search by PNR on the sorted ledger and you halve instead. Kiran, PNR 47187, is found at positions 8, 12, 10, 11 — four probes. An absent 46000 also pays exactly four, landing in the gap between Indrayani 45905 and Jayant 46546. Behind both walks stands the worst-case law ⌈log₂ 15⌉ = 4, because 2³ = 8 < 15 ≤ 16 = 2⁴. Then the scale honesty: the sixty-passenger Diwali Special pays sixty probes linear, 30.5 on average, but only six sorted. The twelve-hundred-passenger Mela Special pays 1,200 against eleven.' },
  { kind: 'para', text: 'Seat 1.2’s argument: a structure is first a CONTRACT. An abstract data type names its operations — the what — and deliberately hides its representation — the how is never promised. The List ADT carries five verbs: access, insert, delete, search and length. They are exactly the operations seat 1.1’s walks performed. The Stack carries push, pop, peek and isEmpty, and the buffet coach’s plate dispenser walked them: push t1, t2, t3, t4, and four pops serve t4, t3, t2, t1 — the last-in plate serves first. The Queue carries enqueue, dequeue, front and isEmpty, and the tea-stall line walked them: Anaya, Bhaskar, Chinmay and Divya enqueue; a dequeue serves Anaya — first in, first served — leaving Bhaskar at the front and length three. And the seat’s honesty: one contract, two futures. The same List priced as an array buys access in $O(1)$ and pays $O(n)$ to insert at the head. Priced as a linked list, the tags swap. The cost table is the honest difference.' },
  { kind: 'para', text: 'Seat 1.3’s argument: every price is a growth family, and the vocabulary is borrowed. One probe — one array read plus one comparison — is the unit every table prices. The berth arithmetic buys the constant class: berth i sits at offset base + i, the seat number computed, not searched. The sorted search is $O(\\log n)$: sixty passengers cost six probes, twelve hundred cost eleven. Reading the whole manifest is $O(n)$. Sorting it once is $O(n \\log n)$ — the sixty-cell festival manifest pays the scale 60 × 6 = 360 probe-units, paid once at the door. The festival handshake — every pair of the sixty greeting — is $O(n^2)$ at 60 × 59 / 2 = 1,770 greetings. And the borrowed boundary was named and kept: the Algorithms book owns the recurrences, the master method and the lower bounds. This book owns the per-structure cost table, and returns the analysis craft with interest at chapter 9.' },
  { kind: 'para', text: 'One more census belongs to the recital: the exam lens. GATE CSE Section 4, *Programming and Data Structures*, names arrays, stacks, queues, linked lists, trees, BSTs and heaps — the register this unit opens and chapters 2 through 6 fill. Each content seat closed on that lens, and the craft census below collects it whole: probe-walking traces, complexity identification, contract identification. If the review has one exam-facing promise, it is this. By the weekend you can do all three forms cold on this roster, with the ledger in your head rather than on your screen.' },
  { kind: 'callout', tone: 'insight', title: 'The unit in one sentence', text: 'Organisation is an engineering discipline: every structure is a promise — a contract naming operations — plus a price — a growth class on an honest cost table — and the engineer’s job is to buy the right pair for the roster at hand. Unit 1 built that sentence word by word: brute force measured, organisation bought, the contract written, the price borrowed. Every later chapter of this book prices one more structure on the same table. Say the sentence aloud once — it is the whole unit, folded small.' },
  { kind: 'para', text: 'How this review works: five moves, in the order the unit taught them. First the world is recited whole, so that every number which follows has an address rather than a footnote. Second, the concept map is walked edge by edge — four stations, four named edges, each edge a question. Third, every pinned witness is re-run, not merely named: the probe ledgers are re-drawn and the arithmetic is re-performed. Fourth, the craft census drills the three standing exam forms against the GATE Section 4 register, and lays out the week plan. Fifth, the doorstep: chapter 2, *Arrays and Strings*, where the first structure walks onto the table. Read with a pencil. A review is a re-run, or it is nothing.' },
  { kind: 'heading', text: 'The World, Recited Whole' },
  { kind: 'para', text: 'The Amba Valley Railway is a narrow-gauge heritage line in the Sahyadri foothills, and it is ours: eight stations — Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan and Hadshi. The morning service departs Ambavane at 8:05 and works the valley, and its manifest is a roster of fifteen passengers, each with a five-digit PNR, recorded in strictly ascending PNR order. That sortedness is not decoration — every binary walk in the unit stood on it, and the ledger below re-prints it as the entry ticket. The festivals scale the same problem up: the Diwali Special carries sixty passengers, and the Mela Special carries twelve hundred.' },
  { kind: 'para', text: 'Why three sizes? Because the unit’s honesty is arithmetic on scale. Fifteen names price the walks you can check by hand, end to end, in under a minute. Sixty prices the festival census — linear worst 60, average success (1 + 60) / 2 = 30.5, binary worst 6. Twelve hundred prices the Mela census — linear 1,200 against binary 11 — and the twenty-fold arithmetic closes it: twenty times the passengers cost five extra probes, six to eleven. When a later chapter claims a structure is fast, it is against this ladder of witnesses that the claim gets measured. Keep the ladder in your pocket; it answers most exam traps before they finish being asked.' },
  { kind: 'para', text: 'The world is our own on purpose, and the discipline matters: every number this unit printed is a measurement on this exact world — no borrowed rosters, no imported war stories. The ledger below is the whole cast, so recite it until the platform feels familiar. Position 8 is Harsh at 45264, the first mid every binary walk reads. Position 9 is Indrayani at 45905, the by-name walk’s destination. Position 11 is Kiran at 47187, the canonical found-target. The two famous gaps sit between positions 9 and 10 — where the absent 46000 lands between 45905 and 46546 — and between positions 7 and 8, where the fresh drill’s 44970 lands between Gauri 44603 and Harsh 45264.' },
  { kind: 'table', caption: 'The 15-passenger ledger of the 8:05 Ambavane service — PNRs strictly ascending, the entry ticket every binary walk of the unit stood on.', head: ['position', 'PNR', 'passenger'], rows: [
    ['1', '41207', 'Anaya'],
    ['2', '41538', 'Bhaskar'],
    ['3', '42189', 'Chinmay'],
    ['4', '42640', 'Divya'],
    ['5', '43311', 'Esha'],
    ['6', '43952', 'Farid'],
    ['7', '44603', 'Gauri'],
    ['8', '45264', 'Harsh'],
    ['9', '45905', 'Indrayani'],
    ['10', '46546', 'Jayant'],
    ['11', '47187', 'Kiran'],
    ['12', '47828', 'Lalita'],
    ['13', '48469', 'Mandar'],
    ['14', '49110', 'Niraja'],
    ['15', '49751', 'Omkar'],
  ] },
  { kind: 'example',
    title: 'Illustration 1. Re-walk the roster whole',
    steps: [
      'Take the ledger above and read the PNR column top to bottom: 41207, 41538, 42189, 42640, 43311, 43952, 44603, 45264, 45905, 46546, 47187, 47828, 48469, 49110, 49751.',
      'So, the sort law holds at every one of the fourteen steps: each PNR is strictly larger than the one above it — no repeats, no dips — which is the ascending ticket the binary walk demands.',
      'Now, mark the addresses the unit kept returning to: position 8 holds Harsh 45264, the first mid; position 11 holds Kiran 47187, the found target; position 9 holds Indrayani 45905, the by-name walk’s destination.',
      'Check the two gaps: between Indrayani 45905 and Jayant 46546 the absent 46000 lands; between Gauri 44603 and Harsh 45264 the fresh drill’s 44970 lands — both verdicts name an insertion point, never a shrug.',
      'Hence the census is reflex-fast: fifteen passengers, eight stations, one sorted spine — every probe count in this review is a measurement on this exact ledger.',
    ],
    answer: 'The ledger re-reads strictly ascending — fifteen passengers on eight stations; positions 8, 9 and 11 and the two gaps are the addresses the unit reused.' },
  { kind: 'para', text: 'The unit is one argument, and the map below is that argument in a single frame — four stations joined by four named edges, with each station’s witness number pinned to it. The stations are brute force, organisation, the contract and the price. The edges are the sort paid once, the what-never-how, the cost table, and the register that leads on to the nine structures. Keep the frame within reach while you audit yourself: every section of this review, and in a sense every chapter of this book, is a longer walk around this map.' },
  { kind: 'figure', caption: 'Unit 1 as a concept map: four stations — brute force, organisation, the contract, the price — joined by four named edges, each station carrying its pinned witness (60/30.5; the mids 8 · 12 · 10 · 11; the op censuses List 5 · Stack 4 · Queue 4; the ladder 60 → 6 and 1,200 → 11), with the nine structures waiting at the end of the line.', svg: ds1RConceptMapSvg() },
  { kind: 'para', text: 'Read the frame left to right and the unit’s questions hang off its edges. What does the sort buy? — the line becomes the logarithm. What survives the implementation swap? — the operations, never the representation. What does the table price? — the growth class of each verb, per implementation. Where does the book walk next? — down the register to the first structure, with nine of them queued along the valley line. The next section walks each edge slowly; the one after re-runs every witness; the craft census then drills the exam forms; and the doorstep section hands you chapter 2.' },
]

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
  { kind: 'para', text: 'A concept map earns its keep only if its edges carry questions — otherwise it is furniture. The unit’s map has four stations and four named edges, and each edge is a question you should be able to answer standing up, without notes, before you call the unit finished. The table recites the four. The paragraphs after walk them one at a time. Say each edge’s question aloud before reading its answer — that is the audit.' },
  { kind: 'table', caption: 'The four edges of the unit’s concept map, each with its question and the pinned witness that answers it.', head: ['edge', 'the question it asks', 'the pinned witness that answers'], rows: [
    ['1 · brute force → organisation', 'what does the sort buy?', 'the line becomes the logarithm: 9 and 15 by name, 4 by PNR'],
    ['2 · organisation → the contract', 'what survives the implementation swap?', 'the operations only: List 5, Stack 4, Queue 4 — the what, never the how'],
    ['3 · the contract → the price', 'what does the table price?', 'one contract, two futures: array access $O(1)$ against linked access $O(n)$'],
    ['4 · the price → the nine structures', 'where does the book walk next?', 'the register of chapters 2–8, from array to disjoint set'],
  ] },
  { kind: 'para', text: 'Edge one — the sort, paid once. Before organisation, search reads. Indrayani by name costs nine probes, because the ledger is PNR-sorted and names did not inherit that order. Omkar at position fifteen costs the whole roster, and an absent name also exhausts fifteen — only the roster’s end can say no. After the sort, search halves. Kiran’s PNR 47187 is found at 8, 12, 10, 11 — four probes — and the absent 46000 pays the same four before its verdict lands in the gap between 45905 and 46546. So what does the sort buy? The exchange of the line for the logarithm at every future search. And what does it cost? It is paid once — seat 1.3 priced the sixty-cell sort at 360 probe-units, the borrowed $O(n \\log n)$ scale. The sort-honesty rides along: the organisation buys PNR search only, so a name search still walks.' },
  { kind: 'para', text: 'Edge two — the what, never the how. Organisation is infrastructure someone must own, and ownership needs a promise that outlives any particular machine or vendor. The abstract data type is that promise: a named set of operations, with the representation deliberately hidden. The List’s five verbs — access, insert, delete, search, length — are exactly what seat 1.1’s walks performed. The Stack’s four — push, pop, peek, isEmpty — served the buffet plates last-in-first, t4 before t1. The Queue’s four — enqueue, dequeue, front, isEmpty — served the tea stall first-in-first: Anaya out, Bhaskar at front, length three. What survives an implementation swap? Precisely this: the verbs and their meanings. The client that calls enqueue never rebuilds when the coach behind the counter is re-coupled.' },
  { kind: 'para', text: 'Edge three — the cost table. A contract that promises without pricing invites the brute-force mistake in a new uniform. So seat 1.3 priced each verb by growth class. The prices attach not to the contract alone but to the contract-and-implementation pair, and that is the edge’s whole lesson: one List, two futures, two price tags. The array future computes access in $O(1)$ — the berth arithmetic, base + i — and pays $O(n)$ to insert at the head, shifting every berth one cell. The linked future walks access in $O(n)$, counting couplings from the head, and re-couples two links for a head-insert in $O(1)$. The engineer does not really buy a structure. The engineer buys a price tag that happens to carry a structure with it.' },
  { kind: 'para', text: 'Edge four — the register. Prices are only interesting because nine structures are waiting to be priced: array, linked list, stack, queue, tree, heap, hash table, graph and disjoint set. Chapter 2 opens with arrays, chapter 3 links lists, chapter 4 stacks and queues together, chapter 5 climbs trees, chapter 6 heaps, chapter 7 hashes, chapter 8 walks graphs and disjoint sets. The spurs off the valley line point at the neighbours that own what this book only borrows. Red-black trees live in the Algorithms book, along with the analysis craft itself. B+ trees grow in Database Management Systems, cross-referenced at chapter 5. And the mathematics of graphs and sets lives in the Mathematics shelf’s Discrete Mathematics. The figure at the end of the witnesses draws the whole register on the valley line.' },
  { kind: 'heading', text: 'The Witnesses Re-Run' },
  { kind: 'para', text: 'A witness re-run is not a summary — it is the number performed again, on the ledger, aloud. The unit’s witnesses come in three tranches: the walks of seat 1.1, the contracts of seat 1.2, the prices of seat 1.3. Take them in order, pencil in hand. Treat any witness you cannot re-derive as a debt: the week plan in the craft census is where such debts get paid.' },
  { kind: 'para', text: 'The linear witnesses first. By name: the roster is PNR-sorted, not name-sorted, so a name scan reads from position 1. Indrayani sits at position 9, and the walk pays nine probes. Omkar sits at position 15, and the walk pays fifteen. An absent name also exhausts fifteen, because only the roster’s end can say no. The festival census scales it: sixty Diwali passengers cost sixty probes worst-case and (1 + 60) / 2 = 30.5 on average success. The sorted answer to the same census: the same manifest, halved instead of read, pays ⌈log₂ 60⌉ = 6 — exact, because 2⁵ = 32 < 60 ≤ 64 = 2⁶.' },
  { kind: 'para', text: 'The canonical found-walk: Kiran, PNR 47187. The live interval opens at the whole ledger, low 1 to high 15. Every probe reads the middle berth, compares once, and throws away half the interval on a verdict. The ledger below re-runs all four probes with the PNR read and the verdict at each — found at the fourth, exactly as pinned. Follow it with your pencil; every row is one probe.' },
  { kind: 'table', caption: 'The found-walk re-run: Kiran, PNR 47187 — probes at 8, 12, 10, 11, found at the fourth.', head: ['probe', 'low', 'high', 'mid', 'reads', 'verdict'], rows: [
    ['1', '1', '15', '8', 'Harsh · 45264', 'too small — low moves to 9'],
    ['2', '9', '15', '12', 'Lalita · 47828', 'too large — high moves to 11'],
    ['3', '9', '11', '10', 'Jayant · 46546', 'too small — low moves to 11'],
    ['4', '11', '11', '11', 'Kiran · 47187', 'found — the target itself'],
  ] },
  { kind: 'para', text: 'The canonical absent-walk: PNR 46000, a booking that was never issued. The first three probes shadow the Kiran walk until Jayant at position 10 comes back too large. The interval then collapses to position 9 alone. Indrayani’s 45905 comes back too small, low crosses high, and the walk is exhausted at four — with a verdict rather than a shrug. 46000 lands in the gap between Indrayani 45905 and Jayant 46546, and that gap is the insertion point: where a sort would seat the new booking.' },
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

function ds1RRosterPanelSvg(): string {
  const ink = '#1e293b', mid = '#334155', sec = '#64748b', light = '#94a3b8',
    panel = '#e2e8f0', green = '#059669', amber = '#d97706'
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const p: string[] = []
  const roster = [
    ['41207', 'Anaya'], ['41538', 'Bhaskar'], ['42189', 'Chinmay'], ['42640', 'Divya'],
    ['43311', 'Esha'], ['43952', 'Farid'], ['44603', 'Gauri'], ['45264', 'Harsh'],
    ['45905', 'Indrayani'], ['46546', 'Jayant'], ['47187', 'Kiran'], ['47828', 'Lalita'],
    ['48469', 'Mandar'], ['49110', 'Niraja'], ['49751', 'Omkar'],
  ]
  const mids: [number, number][] = [[8, 1], [12, 2], [10, 3], [11, 4]]
  p.push('<text x="14" y="24" ' + F + ' font-size="13" fill="' + ink + '" font-weight="600">The 15-name ledger with the binary mids marked — the Kiran walk, PNR 47187</text>')
  for (let i = 0; i < 15; i++) {
    const x = 14 + i * 64, cx = x + 30
    const isFound = i === 10
    p.push('<rect x="' + x + '" y="96" width="60" height="66" rx="6" fill="' + (isFound ? green : panel) + '" opacity="' + (isFound ? '0.16' : '1') + '"/>')
    p.push('<rect x="' + x + '" y="96" width="60" height="66" rx="6" fill="none" stroke="' + (isFound ? green : light) + '" stroke-width="' + (isFound ? '1.8' : '1') + '"/>')
    p.push('<text x="' + cx + '" y="112" ' + F + ' font-size="10.5" fill="' + sec + '" text-anchor="middle">' + (i + 1) + '</text>')
    p.push('<text x="' + cx + '" y="133" ' + F + ' font-size="12.5" fill="' + ink + '" text-anchor="middle" font-weight="600">' + roster[i][0] + '</text>')
    p.push('<text x="' + cx + '" y="153" ' + F + ' font-size="10" fill="' + mid + '" text-anchor="middle">' + roster[i][1] + '</text>')
  }
  for (const [pos, probe] of mids) {
    const cx = 14 + (pos - 1) * 64 + 30
    const last = probe === 4
    const col = last ? green : amber
    p.push('<line x1="' + cx + '" y1="82" x2="' + cx + '" y2="96" stroke="' + col + '" stroke-width="1.2"/>')
    p.push('<circle cx="' + cx + '" cy="70" r="11" fill="' + panel + '" stroke="' + col + '" stroke-width="1.6"/>')
    p.push('<text x="' + cx + '" y="74.5" ' + F + ' font-size="11" fill="' + col + '" text-anchor="middle" font-weight="600">' + probe + '</text>')
  }
  p.push('<text x="14" y="186" ' + F + ' font-size="11.5" fill="' + mid + '">probe 1 → mid 8 reads Harsh 45264, too small (low 9) · probe 2 → mid 12 reads Lalita 47828, too large (high 11)</text>')
  p.push('<text x="14" y="204" ' + F + ' font-size="11.5" fill="' + mid + '">probe 3 → mid 10 reads Jayant 46546, too small (low 11) · probe 4 → mid 11 reads Kiran 47187 — found</text>')
  p.push('<text x="14" y="226" ' + F + ' font-size="12" fill="' + green + '" font-weight="600">the worst-case law: ⌈log₂ 15⌉ = 4 — the walk pays exactly 4 probes, found or absent</text>')
  return '<svg viewBox="0 0 1000 240" role="img" aria-label="The 15-passenger ledger redrawn as a panel with the binary mids badged: probes 1 to 4 read positions 8, 12, 10 and 11, and Kiran 47187 is found at the fourth probe">' + p.join('') + '</svg>'
}

function ds1RProbeDrillSvg(): string {
  const ink = '#1e293b', mid = '#334155', sec = '#64748b', light = '#94a3b8',
    panel = '#e2e8f0', amber = '#d97706'
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const p: string[] = []
  const rows = [
    { pr: 1, lo: 1, hi: 15, mid: 8, read: 'Harsh 45264', verdict: 'too large — high becomes 7' },
    { pr: 2, lo: 1, hi: 7, mid: 4, read: 'Divya 42640', verdict: 'too small — low becomes 5' },
    { pr: 3, lo: 5, hi: 7, mid: 6, read: 'Farid 43952', verdict: 'too small — low becomes 7' },
    { pr: 4, lo: 7, hi: 7, mid: 7, read: 'Gauri 44603', verdict: 'too small — low 8 crosses high 7: exhausted' },
  ]
  const xpos = (pos: number) => 70 + (pos - 1) * 54
  p.push('<text x="16" y="24" ' + F + ' font-size="13" fill="' + ink + '" font-weight="600">The fresh drill — PNR 44970 on the 15-name ledger: probes 8, 4, 6, 7, then exhaustion</text>')
  for (let r = 0; r < 4; r++) {
    const yT = 52 + r * 72, row = rows[r]
    p.push('<text x="16" y="' + yT + '" ' + F + ' font-size="11.5" fill="' + mid + '">probe ' + row.pr + ' — low ' + row.lo + ' · high ' + row.hi + ' · mid ' + row.mid + ': reads ' + row.read + ', ' + row.verdict + '</text>')
    p.push('<rect x="' + (xpos(row.lo) - 27) + '" y="' + (yT + 21) + '" width="' + (xpos(row.hi) - xpos(row.lo) + 54) + '" height="12" rx="6" fill="' + panel + '"/>')
    for (let pos = 1; pos <= 15; pos++) {
      p.push('<line x1="' + xpos(pos) + '" y1="' + (yT + 17) + '" x2="' + xpos(pos) + '" y2="' + (yT + 37) + '" stroke="' + light + '" stroke-width="1"/>')
      p.push('<text x="' + xpos(pos) + '" y="' + (yT + 52) + '" ' + F + ' font-size="10.5" fill="' + sec + '" text-anchor="middle">' + pos + '</text>')
    }
    p.push('<circle cx="' + xpos(row.mid) + '" cy="' + (yT + 27) + '" r="7" fill="' + amber + '"/>')
  }
  p.push('<text x="16" y="344" ' + F + ' font-size="12" fill="' + ink + '" font-weight="600">exhausted after 4 probes — 44970 is absent: it lands in the gap between Gauri 44603 and Harsh 45264</text>')
  p.push('<rect x="16" y="356" width="180" height="30" rx="5" fill="' + panel + '" stroke="' + light + '"/>')
  p.push('<text x="106" y="375" ' + F + ' font-size="11.5" fill="' + mid + '" text-anchor="middle">Gauri · 44603 · pos 7</text>')
  p.push('<rect x="204" y="356" width="170" height="30" rx="5" fill="none" stroke="' + amber + '" stroke-width="1.4" stroke-dasharray="5 4"/>')
  p.push('<text x="289" y="375" ' + F + ' font-size="11.5" fill="' + amber + '" text-anchor="middle" font-weight="600">the gap — 44970 lands here</text>')
  p.push('<rect x="382" y="356" width="180" height="30" rx="5" fill="' + panel + '" stroke="' + light + '"/>')
  p.push('<text x="472" y="375" ' + F + ' font-size="11.5" fill="' + mid + '" text-anchor="middle">Harsh · 45264 · pos 8</text>')
  p.push('<text x="578" y="375" ' + F + ' font-size="11" fill="' + sec + '">the insertion point — where a sort would seat it</text>')
  return '<svg viewBox="0 0 900 400" role="img" aria-label="The probe-drill board: target PNR 44970 walked probe by probe — positions 8, 4, 6 and 7 — with the live interval narrowing each time until the walk is exhausted and the verdict lands in the gap between Gauri 44603 and Harsh 45264">' + p.join('') + '</svg>'
}

export const blocks1Rc: Block[] = [
  { kind: 'heading', text: 'The Craft Census' },
  { kind: 'para', text: 'The unit’s craft is examinable, and the exam has three standing forms — all of them drills on witnesses you have already re-run above. Probe-walking MCQs hand you a target and a sorted ledger and ask for the trace: the honest answer names low, high, mid, the PNR read and the verdict at every probe. Complexity-identification MCQs hand you an operation and ask for its growth class. Contract-identification MCQs hand you five lines and ask which one is the ADT and which the implementation. The GATE CSE Section 4 register — arrays, stacks, queues, linked lists, trees, BSTs, heaps — is the roster these forms draw from, and it is exactly the register of chapters 2 through 6 of this book.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE S4 register, recited whole', text: 'Section 4, Programming and Data Structures, names arrays, stacks, queues, linked lists, trees, BSTs and heaps. Unit 1 opened that roster: the walks lived on an array’s promise, the ADT idea is what a stack or a queue promise, and the complexity contract is how every one of them is priced. Chapters 2 through 6 fill the register structure by structure, and the three MCQ forms are how it is examined. The exam-style items in this book’s quizzes and exercises are labelled as such — no real past-paper questions are reproduced.' },
  { kind: 'para', text: 'Here is the probe-walking form demonstrated once, end to end, on a target no seat of this unit has searched — a fresh drill. Watch the discipline rather than the answer: every probe names its live interval, its mid, its PNR read and its verdict, and nothing is skipped. That discipline, not cleverness, is what the exam pays for — and what a reviewer should be able to perform cold.' },
  { kind: 'example',
    title: 'Illustration 2. Walk a fresh probe drill: PNR 44970',
    steps: [
      'Take the fresh target PNR 44970 and the 15-name ledger, strictly ascending — the entry ticket is in place, low 1 to high 15.',
      'So, probe 1 reads mid 8: Harsh 45264, which is too large — high falls to 7. Probe 2 reads mid 4: Divya 42640, too small — low rises to 5.',
      'Now, probe 3 reads mid 6: Farid 43952, too small — low rises to 7. Probe 4 reads mid 7: Gauri 44603, too small — low rises to 8 and crosses high 7: the interval is empty and the walk is exhausted.',
      'Check the verdict against the ledger: 44603 < 44970 < 45264, so the target is absent and lands in the gap between Gauri 44603 (position 7) and Harsh 45264 (position 8) — an insertion point, in exactly the 46000 walk’s manner of failing.',
      'Hence the trace is 8, 4, 6, 7 — four probes, the worst-case law ⌈log₂ 15⌉ = 4 holding for an absent target too; the exercises below re-run this drill on the board, figure and all.',
    ],
    answer: 'Probes 8, 4, 6, 7 — exhausted at four; 44970 is absent, landing between Gauri 44603 and Harsh 45264.' },
  { kind: 'para', text: 'The complexity-identification form is the register recited as multiple choice: given the operation, name the class. The five answers never change. A berth read is $O(1)$ — the address arithmetic computes it; a sorted search is $O(\\log n)$ — six probes on sixty, eleven on twelve hundred; a full read is $O(n)$ — sixty or 1,200; a sort is $O(n \\log n)$ — the 360 probe-units paid once; an all-pairs greeting is $O(n^2)$ — 1,770 handshakes on the festival platform. The unit’s exactness rule is the defence against this form’s traps: ⌈log₂ 60⌉ = 6 exactly, never “about 6”, and the average-success count 30.5 is a number, not a vibe. When a distractor offers 30 instead of 30.5, or six probes where the ledger demands sixty, the ledger in your head should reject it before the clock does.' },
  { kind: 'para', text: 'The contract-identification form hands you five lines and asks which one belongs in the ADT. The test is the what-never-how question. A contract line names an operation and its observable meaning; an implementation line names a mechanism — cells, couplings, walks or resizes. “insert(i, x) places x at position i, so a later access(i) returns x” is contract. “Shift every berth one cell to the right to open position i” is implementation — the array future. “Re-couple the head link so the new node precedes the old first” is implementation — the linked future. “Walk from the first node, counting i steps” is implementation, and “double the backing array when the last cell fills” is implementation — a policy the contract is free to break. Five lines, one what, four hows.' },
  { kind: 'para', text: 'The craft census closes with the study discipline, because a unit review is a plan or it is a decoration. The unit is small enough to re-read honestly inside one week, and the plan below is the pacing the seats were built for. It front-loads the walks and the contracts, gives the borrowed vocabulary a day of its own, and leaves the exercises the room they need. Follow it lightly but daily — five short touches beat one long stare.' },
  { kind: 'list', marker: 'decimal', items: [
    'Days 1–2 — re-read seats 1.1 and 1.2 together: first the walks (9 by name, 15 worst, the mids 8, 12, 10, 11, the absent 8, 12, 10, 9), then the three contracts (List 5, Stack 4, Queue 4) and the two platform walks (the plates t4-first, the tea stall Anaya-first).',
    'Day 3 — re-read seat 1.3: the probe unit, the five classes priced 1, 6, 60, 360 and 1,770 on the festival world, and the doubling ladder 6, 7, 8, 9, 10, 11.',
    'Days 4–5 — work the exercises below end to end, pencil in hand; every solution re-runs a pinned witness, and the two solution boards — the roster panel and the probe drill — are drawn exactly where they aid the chain.',
    'The weekend — re-read this review: recite the concept map’s four edges with their questions, take the quiz cold, and stand on the chapter 2 doorstep.',
  ] },
  { kind: 'para', text: 'Why this pacing works is not sentiment. Spaced re-reading plus re-running beats a single long re-read, and the unit’s numbers are few enough that every one of them can be re-derived from the 15-name ledger in under a minute. By the weekend, the ledger, the probe ledgers and the five-class register should all be recall rather than lookup — which is the only state in which the exam forms feel short.' },
  { kind: 'heading', text: 'The Doorstep: Arrays and Strings' },
  { kind: 'para', text: 'Chapter 2 is called *Arrays and Strings*, and it is where the first structure walks onto the table. The array’s contract you already know from the two-prices preview: access(i) in $O(1)$, insert at the head in $O(n)$. What chapter 2 opens is the HOW behind that first price — the contiguous contract. The coach’s berths sit side by side at a fixed spacing, so berth i sits at offset base + i: the seat number is computed by address arithmetic, one multiply-free step, never searched. That single fact is the $O(1)$ witness of seat 1.3 made mechanical, and it is why the array future bought access at a constant price while paying in shifts at the head.' },
  { kind: 'para', text: 'The chapter then walks the contract through its paces. One-dimensional arrays are the roster you have been probing all unit — fifteen cells, one spine, the entry ticket. Two-dimensional arrays are the coach-grid of berths, and the row-major and column-major census decides how that grid is laid onto the one-dimensional memory — a decision with a price, priced on the same table. Strings arrive as structures in their own right: a contiguous run of characters with a length to report and a search of their own to walk. The GATE register begins in earnest here — “arrays” is the first name on the Section 4 list — and every later structure is either built on the array’s contiguity or defined against it.' },
  { kind: 'callout', tone: 'insight', title: 'Why contiguity pays', text: 'Contiguity is a promise about addresses: if cell i sits at base + i × spacing, then any cell’s address is one multiply and one add away — the same work for the first berth or the fifteenth, for a roster of 15 or a Mela of 1,200. That is the whole of $O(1)$: not speed, but work that does not grow. Chapter 2’s arithmetic makes the promise literal; every figure you re-ran in this unit quietly assumed it.' },
  { kind: 'para', text: 'So the unit closes where it opened, with a question about cost. Seat 1.1 measured brute force and bought organisation; seat 1.2 wrote the promise as a contract; seat 1.3 priced the promise in borrowed classes; and this review recited the lot. The concept map is on the table, the week plan is set, and the register’s first structure — the array, with strings beside it — is standing at the door. The valley line runs on: array at ch.2, linked list at ch.3, stack and queue at ch.4, tree at ch.5, heap at ch.6, hash table at ch.7, graph and disjoint set at ch.8. Knock.' },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'On the PNR-sorted roster of the 8:05 Ambavane service, searching for Indrayani BY NAME costs 9 probes. Why?', options: ['The ledger is sorted by PNR, not by name, so a name search cannot halve — it reads positions 1 through 9, where Indrayani sits', 'The ledger is also name-sorted, so the scan is really binary and needs 9 halvings', 'Because ⌈log₂ 15⌉ = 9 — the logarithm law sets the name-walk’s worst case', 'Because names hash to positions, and Indrayani hashes to position 9', 'Because Indrayani’s PNR 45905 is the median PNR, and the scan starts at the median'], answer: 0, explain: 'The ledger is sorted by PNR, and names do not inherit that order — Indrayani is the ninth PNR, not the ninth name — so a name scan cannot halve and must read positions 1 through 9: option (a) is right. (b) inverts the sort-honesty: the roster is name-unsorted, and that is the whole point of the 9-probe witness. (c) misstates the logarithm law — ⌈log₂ 15⌉ = 4, and 4 is the PNR-walk’s price, not the name-walk’s. (d) imports hashing, which no seat of this unit used. (e) is doubly wrong: position 9 is not the median (position 8 is), and a linear scan starts at 1, never at a median.' },
    { q: 'Sorting the 60-passenger Diwali manifest once costs the borrowed scale 60 × 6 = 360 probe-units. Which complexity class does that one-time price belong to?', options: ['$O(1)$ — a constant, because 360 is just a number', '$O(n)$ — linear, because 60 cells are read', '$O(n \\log n)$ — the sort’s honest scale, n read-passes each paying a logarithmic price', '$O(n^2)$ — quadratic, like the 1,770-greeting handshake', '$O(\\log n)$ — logarithmic, because 6 probes find any passenger'], answer: 2, explain: 'The 360 is 60 × 6 — n cells each paid at a logarithmic price — which is exactly the $O(n \\log n)$ scale seat 1.3 borrowed for the sort, so (c) is right. (a) mistakes a large constant for the constant class: 360 is a number, but the growth is what the class names. (b) is the full-read price $O(n)$ — the manifest read once, not sorted. (d) is the handshake’s class: the all-pairs 1,770 greeting is a different witness on the same platform. (e) is the sorted-search price — the 6 alone, forgetting that a sort must touch every cell.' },
    { q: 'Which ONE of these five lines belongs in the List ADT’s contract — the what — rather than an implementation — the how?', options: ['Shift every berth one cell to the right to open position i for the newcomer', 'Re-couple the head link so the new node precedes the old first node', 'Walk from the first node, counting i steps before stopping', 'Double the backing array when the last cell fills', 'insert(i, x) places x at position i, so a later access(i) returns x — nothing is said about cells or couplings'], answer: 4, explain: 'Only (e) states an observable meaning — insert, then a later access returns x — and names no mechanism; that is the contract. (a) is the array future’s mechanism (shifting); (b) is the linked future’s (re-coupling); (c) is the linked walk used to reach a cell; (d) is a resize policy — a genuine implementation choice, but one the contract is free to break. All four name a how; the ADT is the what, and the what is all the client may rely on.' },
    { q: 'A fresh PNR 44970 is searched on the 15-name ledger. Which trace is the honest one?', options: ['8, 12, 10, 9 — exhausted at 4, absent between 45905 and 46546', '8, 4, 6, 7 — exhausted at 4, absent between 44603 and 45264', '8, 4, 6, 5 — found at the 4th probe', '8, 12, 10, 11 — found at the 4th probe', '8, 4, 2, 1 — found at the 4th probe'], answer: 1, explain: 'The honest trace is (b): mid 8 reads Harsh 45264, too large, high 7; mid 4 reads Divya 42640, too small, low 5; mid 6 reads Farid 43952, too small, low 7; mid 7 reads Gauri 44603, too small, low 8 crosses high 7 — absent between Gauri 44603 and Harsh 45264. (a) is the 46000 walk, the unit’s other absent target — its gap is 45905/46546, one station further up the ledger. (c) is Esha’s found-walk: 43311 sits at position 5, so the fourth probe lands mid 5 and finds. (d) is Kiran’s canonical walk, found at position 11. (e) is Anaya’s walk — 41207 at position 1, four “too large” verdicts in a row.' },
    { q: 'The 60-passenger Diwali Special is searched by linear scan. What are the worst-case and the average-success probe counts?', options: ['worst 60, average 30', 'worst 60, average 6', 'worst 60, average 30.5', 'worst 30.5, average 6', 'worst 1,200, average 600.5'], answer: 2, explain: 'The linear worst on sixty cells is the full read, 60; the average successful search prices the average position, (1 + 60) / 2 = 30.5 — so (c) is right. (a) truncates the average — the honest number is 30.5, and the unit’s exactness rule rejects the quiet rounding. (b) hands the binary worst (6) to the linear average — a class mix-up the register should catch. (d) scrambles worst and average and swaps in the binary number for both. (e) reads the Mela census — 1,200 cells and its own average (1 + 1,200) / 2 = 600.5 — the right arithmetic on the wrong train.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Re-run the by-name scan on the 15-name ledger: how many probes does finding Omkar by name cost, and how many does an absent name cost? State the law behind the shared answer.', solution: [
        'Take the ledger and search by NAME, not PNR: the roster is PNR-sorted, not name-sorted, so the scan must read from position 1 with no halving available.',
        'So, Omkar sits at position 15 — the scan reads positions 1 through 15 and pays the 15th probe at the end.',
        'Now, an absent name cannot be ruled out by any cell it passes: only the roster’s end can say no, so the scan also exhausts 15 probes.',
        'Check the law: the linear worst case is the roster length n, whether the target is last or absent — 15 here.',
        'Hence both answers are 15 probes — the pinned linear worst of seat 1.1.',
      ], answer: 'Omkar by name: 15 probes; an absent name: 15 probes — the linear worst case is n.' },
      { q: 'Re-run the canonical binary walk: find Kiran, PNR 47187, on the 15-name ledger. Name every probe’s low, high, mid, PNR read and verdict, and close with the worst-case law.', solution: [
        'Take the sorted ledger and the target 47187; the live interval opens at low 1, high 15.',
        'So, probe 1 reads mid 8 — Harsh 45264, too small; low rises to 9. Probe 2 reads mid 12 — Lalita 47828, too large; high falls to 11.',
        'Now, probe 3 reads mid 10 — Jayant 46546, too small; low rises to 11. Probe 4 reads mid 11 — Kiran 47187, found.',
        'Check the count against the law: four probes, and ⌈log₂ 15⌉ = 4 because 2³ = 8 < 15 ≤ 16 = 2⁴ — no walk on this ledger could be asked to pay more.',
        'Hence the trace is 8, 12, 10, 11 — found at the fourth probe, exactly as pinned.',
      ], answer: 'Probes 8, 12, 10, 11 — found at the fourth; the law ⌈log₂ 15⌉ = 4.', figures: [
        { caption: 'The roster panel: the 15-name ledger with the binary mids 8, 12, 10 and 11 badged — Kiran found at the fourth probe.', svg: ds1RRosterPanelSvg() },
      ] },
      { q: 'Recite the three contracts’ operation censuses: name every verb of the List, the Stack and the Queue, and say what the plate walk and the tea-stall walk each demonstrated.', solution: [
        'Take the List first: access(i), insert(i, x), delete(i), search(x) and length() — five operations, the census pinned at 5.',
        'So, the Stack: push, pop, peek and isEmpty — four operations; the buffet plate dispenser walked them, push t1, t2, t3, t4 and four pops serving t4, t3, t2, t1 — the last-in plate serves first.',
        'Now, the Queue: enqueue, dequeue, front and isEmpty — four operations; the tea-stall line walked them, serving Anaya first and leaving Bhaskar at the front with length 3.',
        'Check the shared question: both the Stack and the Queue ask isEmpty — the emptiness check the List asks instead as length().',
        'Hence the censuses are List 5, Stack 4, Queue 4 — and the two platform walks are the LIFO and FIFO witnesses.',
      ], answer: 'List 5 (access, insert, delete, search, length); Stack 4 (push, pop, peek, isEmpty); Queue 4 (enqueue, dequeue, front, isEmpty).' },
      { q: 'Walk both platform services of seat 1.2. (a) The buffet plate dispenser is pushed t1, t2, t3, t4 — what do four pops serve, and in what order? (b) The tea-stall line enqueues Anaya, Bhaskar, Chinmay and Divya — after one dequeue, who was served, who stands at front, and what is the length?', solution: [
        'Take the plate stack after push t1, t2, t3, t4: the top of the stack is t4, the last plate pushed.',
        'So, four pops serve from the top down: t4, t3, t2, t1 — the last-in plate serves first, which is LIFO.',
        'Now, the tea-stall queue: enqueue Anaya, Bhaskar, Chinmay, Divya lines them up in arrival order; a dequeue serves Anaya — first in, first served, which is FIFO.',
        'Check the residue at the stall: Bhaskar now stands at the front, with Chinmay and Divya behind him — the length is 3.',
        'Hence the stack reverses arrival order while the queue preserves it — the two walks pinned in seat 1.2.',
      ], answer: '(a) t4, t3, t2, t1; (b) Anaya served, Bhaskar at front, length 3.' },
    ] },
    { level: 'L2', questions: [
      { q: 'Re-run the absent walk: PNR 46000 on the 15-name ledger. Give every probe’s mid, PNR read and verdict, and land the insertion gap.', solution: [
        'Take the target 46000 and the sorted ledger; open at low 1, high 15.',
        'So, probe 1: mid 8 reads Harsh 45264 — too small; low 9. Probe 2: mid 12 reads Lalita 47828 — too large; high 11.',
        'Now, probe 3: mid 10 reads Jayant 46546 — too large; high 9. Probe 4: mid 9 reads Indrayani 45905 — too small; low 10 crosses high 9, and the walk is exhausted at four.',
        'Check the landing against the ledger: 45905 < 46000 < 46546, so the verdict is the gap between Indrayani 45905 (position 9) and Jayant 46546 (position 10).',
        'Hence the trace is 8, 12, 10, 9 — four probes, absent, with a named insertion point.',
      ], answer: 'Probes 8, 12, 10, 9 — exhausted at four; 46000 lands between 45905 and 46546.' },
      { q: 'Price the two festival witnesses of seat 1.3: derive the handshake count 1,770 from first principles, and recite the doubling rungs on either side of the Mela’s binary worst.', solution: [
        'Take the sixty-passenger Diwali Special: the handshake greets every unordered pair exactly once.',
        'So, an ordered count would give 60 × 59 greetings — every pair counted twice — and halving repairs it: 60 × 59 / 2 = 1,770, the pinned count.',
        'Now, the class: the count grows with the square of n — the $O(n^2)$ witness — against the sort-once scale 60 × 6 = 360, the $O(n \\log n)$ witness.',
        'Check the ladder around the Mela’s 11: the rungs read 60 → 6, 120 → 7, 240 → 8, 480 → 9, 960 → 10, 1,920 → 11, and 1,200 sits between the 960 and 1,920 rungs — which is why its binary worst is 11.',
        'Hence 1,770 greetings and 11 probes are the two prices the festival world pays for pairing and for sorting-then-searching.',
      ], answer: '60 × 59 / 2 = 1,770 (the $O(n^2)$ handshake); the Mela’s 11 sits on the ladder between the 960 → 10 and 1,920 → 11 rungs.' },
      { q: 'A client program calls insert(0, x) and then access(4) on a List. The vendor swaps the implementation from array to linked overnight — nothing else changes. What survives, what changes, and why is that the ADT idea’s whole point?', solution: [
        'Take the two calls as written: insert(0, x) places x at the head position, and access(4) returns the element at position 4 — both are contract verbs, so both still compile and both still mean the same thing.',
        'So, what survives is the client code — the calls and their meanings, the what; the vendor changed only the how.',
        'Now, what changes is the price: under the array future, access(4) was computed in $O(1)$ and the head-insert shifted every berth in $O(n)$; under the linked future, access(4) walks the couplings in $O(n)$ and the head-insert re-couples two links in $O(1)$.',
        'Check the honesty: neither price tag is attached to the contract alone — the tags belong to the contract-plus-implementation pair, which is why one List shows two futures.',
        'Hence the swap is survivable precisely because the contract never promised a mechanism — the ADT idea demonstrated in one move.',
      ], answer: 'The calls survive; the prices swap — array: access $O(1)$, head-insert $O(n)$; linked: access $O(n)$, head-insert $O(1)$.' },
      { q: 'Express both binary worst cases as exact ceilings with their powers named — ⌈log₂ 60⌉ and ⌈log₂ 1200⌉ — and then state the twenty-fold arithmetic they license.', solution: [
        'Take the Diwali manifest of 60: the powers of two around it are 2⁵ = 32 and 2⁶ = 64, and 32 < 60 ≤ 64 — so ⌈log₂ 60⌉ = 6, exact.',
        'So, the Mela manifest of 1,200: the powers around it are 2¹⁰ = 1024 and 2¹¹ = 2048, and 1024 < 1200 ≤ 2048 — so ⌈log₂ 1200⌉ = 11, exact.',
        'Now, the linear contrasts: the same manifests cost 60 and 1,200 probes to read whole — the $O(n)$ census against the $O(\\log n)$ census.',
        'Check the twenty-fold arithmetic: 1,200 / 60 = 20 — twenty times the passengers — for 11 − 6 = 5 extra probes.',
        'Hence 6 and 11 are the pinned binary worsts, and the exchange rate is the logarithm’s whole sales pitch.',
      ], answer: '⌈log₂ 60⌉ = 6 (32 < 60 ≤ 64); ⌈log₂ 1200⌉ = 11 (1024 < 1200 ≤ 2048); 20× the passengers for 5 extra probes.' },
    ] },
    { level: 'L3', questions: [
      { q: 'The fresh drill, re-run on the board: PNR 44970 arrives at the 8:05 counter. Walk the binary search, land the verdict, and state both probe counts — binary and linear — that the roster charges for the absent target.', solution: [
        'Take the target 44970 and the sorted 15-name ledger: low 1, high 15.',
        'So, probe 1: mid 8 reads Harsh 45264 — too large; high 7. Probe 2: mid 4 reads Divya 42640 — too small; low 5.',
        'Now, probe 3: mid 6 reads Farid 43952 — too small; low 7. Probe 4: mid 7 reads Gauri 44603 — too small; low 8 crosses high 7: exhausted at four, absent.',
        'Check the landing: 44603 < 44970 < 45264 — the gap between Gauri 44603 (position 7) and Harsh 45264 (position 8), the insertion point.',
        'Check the linear contrast: an absent name on this roster exhausts 15 probes — the binary walk paid 4, the worst-case law ⌈log₂ 15⌉ = 4 holding for found and absent alike.',
        'Hence the trace is 8, 4, 6, 7 — four probes, absent, between 44603 and 45264.',
      ], answer: 'Probes 8, 4, 6, 7 — exhausted at four, absent between Gauri 44603 and Harsh 45264; the linear scan would pay 15.', figures: [
        { caption: 'The probe-drill board: target 44970 walked probe by probe — 8, 4, 6, 7 — the live interval narrowing each time until the gap verdict between Gauri 44603 and Harsh 45264.', svg: ds1RProbeDrillSvg() },
      ] },
      { q: 'Fill the two-prices table for the List contract and defend both entries: why does the array future buy access(i) at $O(1)$ and pay $O(n)$ for a head-insert, and why does the linked future pay exactly the reverse?', solution: [
        'Take the array future’s contiguity: berth i sits at offset base + i, so access(i) is one address computation — $O(1)$, work that does not grow with i or with n.',
        'So, the same contiguity prices the head-insert: opening position 0 means every one of the n berths shifts one cell right — $O(n)$.',
        'Now, the linked future: the cells are coupled, not contiguous, so access(i) must walk i couplings from the head — $O(n)$ — while a head-insert only re-couples two links — $O(1)$.',
        'Check the symmetry: each future’s gift is the other’s bill — the array buys computation and pays in shifting; the list buys insertion and pays in walking.',
        'Hence the two-prices table is one contract, two futures, two honest tags — and the choice between them is priced, not guessed.',
      ], answer: 'Array: access $O(1)$, head-insert $O(n)$; linked: access $O(n)$, head-insert $O(1)$ — contiguity versus coupling.' },
      { q: 'A 240-passenger special is announced for the valley. Using the doubling ladder, price its binary worst case and its linear worst case, name the class of each, and place 240 between its ladder rungs.', solution: [
        'Take the doubling ladder pinned in seat 1.3: 60 → 6, 120 → 7, 240 → 8, 480 → 9, 960 → 10, 1,920 → 11 — every doubling adds exactly one probe.',
        'So, the 240 manifest sits on the third rung: its binary worst is ⌈log₂ 240⌉ = 8 — the pinned rung.',
        'Now, the linear worst is the manifest read whole: 240 probes — the $O(n)$ class, against the binary walk’s $O(\\log n)$.',
        'Check the neighbours: 240 sits between the 120 → 7 rung below it and the 480 → 9 rung above it — one doubling on either side, one probe apart.',
        'Hence a 240-passenger special pays 8 probes sorted against 240 linear — the ladder’s law doing the pricing.',
      ], answer: 'Binary worst 8 (the 240 rung, between 120 → 7 and 480 → 9); linear worst 240 — $O(\\log n)$ against $O(n)$.' },
    ] },
  ] },
]


export const lesson1R: Lesson = {
  id: 'ds-unit-1-completion-review',
  number: '1.R',
  title: 'Unit 1 Completion Review',
  concepts: [
          'The unit recited: three seats plus the review on one valley line',
          'The concept map: brute force, organisation, contract, price',
          'The witnesses re-run: every pinned number walked again',
          'The craft census: the GATE S4 register drilled',
          'The ch.2 doorstep: the contiguous contract of arrays',
  ],
  objectives: [
          'Recite the 15-name roster and its PNR ledger whole',
          'Re-walk the canonical and absent binary traces with every verdict named',
          'Re-run the arithmetic: 60/30.5/6, 1,200/11, the sort-once, the handshake, the ladder',
          'Answer the exam-lens plates: probe walks, complexity classes, ADT contracts',
          'Name the doorstep: arrays and strings, the address arithmetic made real',
  ],
  prerequisites: ['ds-why-organisation-beats-brute-force', 'ds-abstract-data-type-idea', 'ds-complexity-contract-borrowed'],
  sources: ['cs-ds-clrs3e', 'cs-ds-skiena3e', 'cs-ds-sedgewick4e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks1Ra,
    ...blocks1Rb,
    ...blocks1Rc,
  ],
}
