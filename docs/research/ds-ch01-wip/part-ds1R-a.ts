import type { Block } from '../../../src/data/library/types'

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
  { kind: 'para', text: 'Unit 1 asked one question in three moves, and this review is the fourth: three content seats plus this completion review make four lessons — the unit census. Seat 1.1, *Why Organisation Beats Brute Force*, asked what organisation costs and what it buys, and answered with walks on a real roster: a by-name scan that reads nine cells to reach Indrayani, a binary walk that reads four to reach Kiran. Seat 1.2, *The Abstract Data Type Idea*, asked what a structure promises rather than how it happens to keep the promise, and answered with three contracts — a List of five operations, a Stack of four, a Queue of four. Seat 1.3, *The Complexity Contract, Borrowed*, asked how those promises are priced, and answered with a five-class vocabulary borrowed from the Algorithms book and returned with the boundary named honestly. This review recites the whole of it: the world, the map, the witnesses, the exam register, and the doorstep to chapter 2.' },
  { kind: 'para', text: 'Seat 1.1’s argument deserves the first recital, because every later number in the unit leans on it. The 8:05 Ambavane service carries fifteen passengers recorded by PNR in strictly ascending order — and that sortedness is the entry ticket. Searching by NAME still walks, because the ledger is PNR-sorted, not name-sorted: reaching Indrayani costs nine probes, reaching Omkar at position 15 costs fifteen, and an absent name also exhausts fifteen. Searching by PNR on the sorted ledger halves instead: Kiran, PNR 47187, is found at positions 8, 12, 10, 11 — four probes — and an absent 46000 also pays exactly four before landing in the gap between Indrayani 45905 and Jayant 46546. Behind both walks stands the worst-case law ⌈log₂ 15⌉ = 4, because 2³ = 8 < 15 ≤ 16 = 2⁴. Then the scale honesty: the sixty-passenger Diwali Special pays sixty probes linear, 30.5 on average, but only six sorted; the twelve-hundred-passenger Mela Special pays 1,200 against eleven.' },
  { kind: 'para', text: 'Seat 1.2’s argument: a structure is first a CONTRACT. An abstract data type names its operations — the what — and deliberately hides its representation — the how is never promised. The List ADT carries five verbs, access, insert, delete, search and length, which are exactly the operations seat 1.1’s walks performed; the Stack carries push, pop, peek and isEmpty, and the buffet coach’s plate dispenser walked them: push t1, t2, t3, t4, and four pops serve t4, t3, t2, t1 — the last-in plate serves first. The Queue carries enqueue, dequeue, front and isEmpty, and the tea-stall line walked them: Anaya, Bhaskar, Chinmay and Divya enqueue, a dequeue serves Anaya — first in, first served — leaving Bhaskar at the front and length three. And the seat’s honesty: one contract, two futures. The same List priced as an array buys access in $O(1)$ and pays $O(n)$ to insert at the head; priced as a linked list the tags swap — the cost table is the honest difference.' },
  { kind: 'para', text: 'Seat 1.3’s argument: every price is a growth family, and the vocabulary is borrowed. One probe — one array read plus one comparison — is the unit every table prices. The berth arithmetic buys the constant class: berth i sits at offset base + i, the seat number computed, not searched. The sorted search is $O(\\log n)$: sixty passengers cost six probes, twelve hundred cost eleven. Reading the whole manifest is $O(n)$. Sorting it once is $O(n \\log n)$ — the sixty-cell festival manifest pays the scale 60 × 6 = 360 probe-units, paid once at the door. The festival handshake — every pair of the sixty greeting — is $O(n^2)$ at 60 × 59 / 2 = 1,770 greetings. The borrowed boundary was named and kept: the Algorithms book owns the recurrences, the master method and the lower bounds; this book owns the per-structure cost table, and returns the analysis craft with interest at chapter 9.' },
  { kind: 'para', text: 'One more census belongs to the recital: the exam lens. GATE CSE Section 4, *Programming and Data Structures*, names arrays, stacks, queues, linked lists, trees, BSTs and heaps — the register this unit opens and chapters 2 through 6 fill. Each content seat closed on that lens, and the craft census below collects it whole: probe-walking traces, complexity identification, contract identification. If the review has one exam-facing promise, it is this — by the weekend you can do all three forms cold on this roster, with the ledger in your head rather than on your screen.' },
  { kind: 'callout', tone: 'insight', title: 'The unit in one sentence', text: 'Organisation is an engineering discipline: every structure is a promise — a contract naming operations — plus a price — a growth class on an honest cost table — and the engineer’s job is to buy the right pair for the roster at hand. Unit 1 built that sentence word by word: brute force measured, organisation bought, the contract written, the price borrowed. Every later chapter of this book prices one more structure on the same table.' },
  { kind: 'para', text: 'How this review works: five moves, in the order the unit taught them. First the world is recited whole, so that every number which follows has an address rather than a footnote. Second, the concept map is walked edge by edge — four stations, four named edges, each edge a question. Third, every pinned witness is re-run, not merely named: the probe ledgers are re-drawn and the arithmetic is re-performed. Fourth, the craft census drills the three standing exam forms against the GATE Section 4 register, and lays out the week plan. Fifth, the doorstep: chapter 2, *Arrays and Strings*, where the first structure walks onto the table. Read with a pencil — a review is a re-run, or it is nothing.' },
  { kind: 'heading', text: 'The World, Recited Whole' },
  { kind: 'para', text: 'The Amba Valley Railway is a narrow-gauge heritage line in the Sahyadri foothills, and it is ours: eight stations — Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan and Hadshi. The morning service departs Ambavane at 8:05 and works the valley, and its manifest is a roster of fifteen passengers, each with a five-digit PNR, recorded in strictly ascending PNR order. That sortedness is not decoration — every binary walk in the unit stood on it, and the ledger below re-prints it as the entry ticket. The festivals scale the same problem up: the Diwali Special carries sixty passengers, and the Mela Special carries twelve hundred.' },
  { kind: 'para', text: 'Why three sizes? Because the unit’s honesty is arithmetic on scale. Fifteen names price the walks you can check by hand, end to end, in under a minute. Sixty prices the festival census — linear worst 60, average success (1 + 60) / 2 = 30.5, binary worst 6. Twelve hundred prices the Mela census — linear 1,200 against binary 11 — and the twenty-fold arithmetic closes it: twenty times the passengers cost five extra probes, six to eleven. When a later chapter claims a structure is fast, it is against this ladder of witnesses that the claim gets measured.' },
  { kind: 'para', text: 'The world is our own on purpose, and the discipline matters: every number this unit printed is a measurement on this exact world — no borrowed rosters, no imported war stories. The ledger below is the whole cast, so recite it until the platform feels familiar. Position 8 is Harsh at 45264, the first mid every binary walk reads. Position 9 is Indrayani at 45905, the by-name walk’s destination; position 11 is Kiran at 47187, the canonical found-target. The two famous gaps sit between positions 9 and 10 — where the absent 46000 lands between 45905 and 46546 — and between positions 7 and 8, where the fresh drill’s 44970 lands between Gauri 44603 and Harsh 45264.' },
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
