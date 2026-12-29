import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Data Structures - chapter 1 "The Organisation of Data"
 * (whole-chapter 4-of-4: CS RUN 56, 2026-12-11 — the book's opener,
 * written under the 2026-12-11 owner directive 'pause dbms and start
 * authoring data structure book and finish it completely'). The
 * bank-first swarm: pins-ds1.txt 46 witnesses ALL GREEN before any prose;
 * four seats authored against COMMON_SPEC + seat specs on the SAME
 * railway world (the Amba Valley Railway: 8 valley stations, the
 * 15-passenger 8:05 Ambavane roster, the 60-passenger Diwali Special, the
 * 1,200-passenger Mela Special). Seat 1.1 prices organisation against
 * brute force (the 9-probe name walk, the PNR-sort honesty, THE canonical
 * binary walk 8-12-10-11 found at 4, the absent walk 8-12-10-9 landing in
 * the 45905/46546 gap, the 60/30.5-vs-6 festival census, the 1,200-vs-11
 * mela, the 20x-for-5 honesty); 1.2 defines the abstract data type (the
 * operations-named representation-hidden contract, the plate stack t4
 * first, the tea-stall queue Anaya first, the List's five verbs, the
 * two-prices preview, the nine-structure census); 1.3 borrows the
 * complexity register (the probe unit, berth arithmetic, the doubling
 * ladder 6-7-8-9-10-11, the sort-once 360, the handshake 1,770, the
 * borrowed boundary named); 1.R recites the unit (the concept map, every
 * witness re-run, the craft census with the 44970 drill 8-4-6-7, the
 * ch.2 doorstep). Quiz keys pairwise distinct, banked-disjoint
 * near-permutations against the 195-tuple five-book ledger. The palette
 * is the DLD slate scheme — the library-wide standard.
 *
 * PROVENANCE: ground = cs-ds-clrs3e (Cormen, Leiserson, Rivest, Stein,
 * Introduction to Algorithms 3e — ch.1, ch.3, ch.10 opening, the banked
 * extracts) + cs-ds-skiena3e (Skiena, The Algorithm Design Manual 3e —
 * ch.2, ch.3, the banked extracts) + cs-ds-sedgewick4e (Sedgewick &
 * Wayne, Algorithms 4e — sections 1.2-1.5, the banked extracts) +
 * cs-ds-gate-s9-style GATE CSE Section 4 exam lens — absorbed, never
 * reproduced. OUR OWN Amba Valley Railway world replaces the books'
 * examples throughout.
 */
/* ------------------------------------------------------------------ */
/* The 8:05 Ambavane roster — 15 passengers, PNR-ascending (PIN A01).  */
/* Anchored on the pinned PNRs: Gauri 44603 (pos 7), Harsh 45264 (8), */
/* Indrayani 45905 (9), Jayant 46546 (10), Kiran 47187 (11), Omkar (15). */
/* ------------------------------------------------------------------ */
const ROSTER_11: { name: string; pnr: string }[] = [
  { name: 'Vaishali', pnr: '42917' },
  { name: 'Rohan', pnr: '43118' },
  { name: 'Tanmay', pnr: '43452' },
  { name: 'Snehal', pnr: '43780' },
  { name: 'Pratik', pnr: '44019' },
  { name: 'Urmila', pnr: '44296' },
  { name: 'Gauri', pnr: '44603' },
  { name: 'Harsh', pnr: '45264' },
  { name: 'Indrayani', pnr: '45905' },
  { name: 'Jayant', pnr: '46546' },
  { name: 'Kiran', pnr: '47187' },
  { name: 'Laxmi', pnr: '47731' },
  { name: 'Manisha', pnr: '48264' },
  { name: 'Nilesh', pnr: '48918' },
  { name: 'Omkar', pnr: '49357' },
]

/* ------------------------------------------------------------------ */
/* THE LINEAR LADDER — the 15 roster rows drawn as rungs; the by-name  */
/* scan lights rungs 1 through 9 on the way to Indrayani at position  */
/* 9; Omkar's rung 15 marks the worst case (PIN A02, A03).            */
/* ------------------------------------------------------------------ */
function ds11LinearLadderSvg(): string {
  const W = 760
  const rowH = 26
  const top = 58
  const H = top + 15 * rowH + 58 // bottom notes at 468 and 486; 8px+ margin below
  let rows = ''
  for (let i = 1; i <= 15; i++) {
    const y = top + (i - 1) * rowH
    const cy = y + 13
    const r = ROSTER_11[i - 1]
    const found = i === 9
    const worst = i === 15
    const lit = i <= 9
    let badge = ''
    if (i <= 9) {
      badge =
        '<circle cx="30" cy="' + cy + '" r="11" fill="#e2e8f0" stroke="' +
        (found ? '#059669' : '#2563eb') + '" stroke-width="1.5"/>' +
        '<text x="30" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" fill="#1e293b">' + i + '</text>'
    } else if (worst) {
      badge =
        '<circle cx="30" cy="' + cy + '" r="11" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>' +
        '<text x="30" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" fill="#1e293b">15</text>'
    }
    let bar = ''
    if (lit && !found) {
      bar =
        '<rect x="50" y="' + (y + 3) + '" width="640" height="20" rx="4" fill="#e2e8f0" stroke="#2563eb" stroke-width="1"/>' +
        '<text x="62" y="' + (y + 17) + '" font-size="12" fill="#1e293b">position ' + i + ' · ' + r.name + ' · PNR ' + r.pnr + '</text>' +
        '<text x="678" y="' + (y + 17) + '" text-anchor="end" font-size="12" fill="#64748b">not Indrayani — walk on</text>'
    } else if (found) {
      bar =
        '<rect x="50" y="' + (y + 3) + '" width="640" height="20" rx="4" fill="#059669" stroke="#059669" stroke-width="1"/>' +
        '<text x="62" y="' + (y + 17) + '" font-size="12" font-weight="700" fill="#ffffff">position 9 · Indrayani · PNR 45905</text>' +
        '<text x="678" y="' + (y + 17) + '" text-anchor="end" font-size="12" font-weight="700" fill="#ffffff">FOUND — the 9th probe</text>'
    } else if (worst) {
      bar =
        '<rect x="50" y="' + (y + 3) + '" width="640" height="20" rx="4" fill="#d97706" stroke="#d97706" stroke-width="1"/>' +
        '<text x="62" y="' + (y + 17) + '" font-size="12" font-weight="700" fill="#ffffff">position 15 · Omkar · PNR 49357</text>' +
        '<text x="678" y="' + (y + 17) + '" text-anchor="end" font-size="12" fill="#ffffff">worst case — the 15th probe</text>'
    } else {
      bar =
        '<rect x="50" y="' + (y + 3) + '" width="640" height="20" rx="4" fill="none" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1"/>' +
        '<text x="62" y="' + (y + 17) + '" font-size="12" fill="#64748b">position ' + i + ' · ' + r.name + ' · PNR ' + r.pnr + '</text>' +
        '<text x="678" y="' + (y + 17) + '" text-anchor="end" font-size="12" fill="#94a3b8">unlit on this walk</text>'
    }
    rows += badge + bar
  }
  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The linear ladder: the fifteen roster rows drawn as rungs; the by-name scan lights rungs one through nine on the way to Indrayani at position nine; Omkar marks the worst case at rung fifteen." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="30" y="26" font-size="14" font-weight="700" fill="#1e293b">The linear ladder — the by-name scan on the 8:05 roster</text>' +
    '<text x="30" y="45" font-size="12" fill="#64748b">One lit rung is one probe: one row read plus one compare.</text>' +
    rows +
    '<text x="30" y="468" font-size="12" fill="#334155">Names are unsorted, so no read certifies anything until the target itself is read.</text>' +
    '<text x="30" y="486" font-size="12" fill="#64748b">An absent name also exhausts all 15 rungs — absence is certified by exhaustion.</text>' +
    '</svg>'
  )
}

export const blocks11a: Block[] = [
  { kind: 'heading', text: 'A little train, a paper list, and one honest question' },

  {
    kind: 'para',
    text: 'There is a little railway in a green valley. People call it the **Amba Valley Railway** — the AVR, to everyone who works it. It is a narrow-gauge heritage line: a small, old train on a small, old track. It climbs out of the Hadshi flats and up into the Sahyadri foothills. Eight stations sit along its length. From the junction at Hadshi the line climbs through Ghodegoan, Fagane, Ekveera, Dhamane, Cheladi and Bhorgiri, and stops at Ambavane, the village at the head of the valley. The 8:05 morning service is the line’s quiet artery. It is just two coaches, a guard with a leather folder, and — on most days — a short **roster**: a list of reserved passengers booked through to the far end. Nothing about the railway is fast. That is exactly why everything about it is disciplined. On a line this small, every mistake is visible by lunchtime.',
  },

  {
    kind: 'para',
    text: 'Reserved travel on the AVR is booked against a **PNR** — a Passenger Name Record. That is the five-digit reference the reservation system prints on every ticket. Think of it as the ticket’s name tag. When the 8:05 is called, the system also prints the guard’s **manifest**: the list of that service’s reserved passengers, one row each, in print order. This lesson lives entirely inside one such manifest — the fifteen-passenger roster of the 8:05 — and inside the questions the day asks of it. One quiet engineering fact shapes everything. The system always prints the manifest **sorted by PNR, ascending** — smallest number first, climbing upward. Sorted is the entry ticket. A manifest arrives organised on that one column, or it does not arrive at all.',
  },

  {
    kind: 'para',
    text: 'Now look at the roster below. Read its two columns, one at a time. The PNR column climbs strictly, 42917 at the head of the ledger to 49357 at the tail. No repeated value. No step backwards. The name column does no such thing. Vaishali rides at position 1, while Gauri waits at position 7. Alphabetical order is nowhere in it. So one sheet of paper carries two different worlds: a column that keeps a promise, and a column that keeps none. That distinction — **organisation is a property of a chosen key, not of the data as a whole** — will steer everything this book does. This lesson is its first working proof. Can you guess which column will be easier to search?',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The claim this book will defend',
    text: 'Organisation is not decoration; it is an engineering discipline with a price and a purchase. In this lesson brute force pays one price, an organised ledger pays another, and both prices are counted in the same honest unit. In lesson 1.2 we ask what a structure *promises*; in 1.3 we fix the vocabulary in which every price is written; from chapter 2 onward, every structure that joins this book is priced on one honest cost table. The Amba Valley Railway is our worked world, but the method is the method: find the unit, count the unit, compare the counts. A child counting cookies can learn that habit.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'manifest', def: 'The printed list of a service’s reserved passengers — the sheet of paper this entire lesson studies.' },
      { term: 'PNR (Passenger Name Record)', def: 'The five-digit booking reference printed on a ticket. The reservation system sorts every manifest by this key.' },
      { term: 'roster', def: 'A service’s reserved passengers as one list, one row per passenger. The 8:05’s roster runs fifteen rows, PNR-ascending.' },
      { term: 'probe', def: 'The unit every walk in this book is priced in. One probe is one read of one row, plus one comparison of what was read against what is sought. Think of it as one step of the walk.' },
      { term: 'brute force', def: 'The method that refuses every shortcut. It examines candidates one at a time, until the answer appears. It never gives up, and it never guesses. Always correct, never clever.' },
      { term: 'organisation', def: 'An arrangement of data that keeps a promise — ascending order on a chosen key. You pay for it once, and spend it on every query.' },
    ],
  },

  {
    kind: 'table',
    caption: 'The 8:05 Ambavane service — the fifteen-passenger roster, printed PNR-ascending (the entry ticket). Read it top to bottom, like stairs.',
    head: ['Position', 'Passenger', 'PNR'],
    rows: [
      ['1', 'Vaishali', '42917'],
      ['2', 'Rohan', '43118'],
      ['3', 'Tanmay', '43452'],
      ['4', 'Snehal', '43780'],
      ['5', 'Pratik', '44019'],
      ['6', 'Urmila', '44296'],
      ['7', 'Gauri', '44603'],
      ['8', 'Harsh', '45264'],
      ['9', 'Indrayani', '45905'],
      ['10', 'Jayant', '46546'],
      ['11', 'Kiran', '47187'],
      ['12', 'Laxmi', '47731'],
      ['13', 'Manisha', '48264'],
      ['14', 'Nilesh', '48918'],
      ['15', 'Omkar', '49357'],
    ],
  },

  {
    kind: 'para',
    text: 'One word of vocabulary before the walking starts. A **key** is the column a question is asked of. PNR is the key at the refunds desk. Name is the key at the platform. A list is sorted or unsorted only *relative to a key* — sorted for one question, maybe messy for another. A search method inherits its powers from that key, and from nothing else. So the engineer’s first question on any roster is not "how big is it?" It is "what is organised, and on what?" The 8:05 is fifteen rows organised on exactly one of its two keys. The festival trains later in this lesson are sixty and twelve hundred rows, on the same terms. Size sets the stakes. Organisation sets the price.',
  },

  {
    kind: 'para',
    text: 'The day’s work arrives as **queries** — little questions asked of the paper. The 8:05’s morning brings two. Two questions, one sheet of paper. Cheladi telephones first. A connecting bus is being held for a passenger named Indrayani. Is she on the train? The Hadshi refunds desk telegraphs second. A booking under PNR 47187 has been cancelled in the system. Does that number appear on this manifest, or not? Both questions are answered from the same sheet of paper. Yet they are not the same question at all. The first is asked of the name column, which keeps no promise. The second is asked of the PNR column, which keeps a strict one. Before we may spend that promise, we must first pay the honest price of not having it.',
  },

  { kind: 'heading', text: 'Brute force first: the walk that reads every line' },

  {
    kind: 'para',
    text: 'How do we answer the Cheladi query? The unsorted column permits only one way: read the manifest name by name, from the first row to the answer. This is the **linear scan**. Older books call it sequential search. It is the honest face of brute force. No peeking, no skipping. One name at a time. The scan holds one simple idea. The next row is the target, or it is not. No other fact can be trusted along the way. The scan’s cost is counted in **probes**. One probe is one read of one row, plus one comparison of what was read against what is sought. Nothing else is charged. No arithmetic, no memory, no cleverness. On this question there is none to buy.',
  },

  {
    kind: 'para',
    text: 'One quiet assumption keeps the probe count honest. Every probe costs the same, wherever it lands. Reading position 1 is one probe. Reading position 15 is one probe too. For counting, the ledger lies flat. Imagine the folder lying flat on the counter. Every row is one easy reach away. This flat-memory ideal is called the **Random Access Machine** model, and the classical texts use it. It is borrowed, not owned. The Algorithms book on this shelf owns the full craft of machine-independent counting. This book borrows the unit, names the boundary, and moves on. What we keep is the discipline. A walk is priced by counting probes. A method is judged by comparing counts on the same roster. The count never depends on the guard’s eyesight or the paper’s quality. It depends only on the order of reads.',
  },

  {
    kind: 'para',
    text: 'Two counts matter before the walk even begins. The **worst case** is the deepest possible walk — the answer that makes the scan read the most rows. It is the promise a timetable can be built on. The guard who budgets for the worst case is never surprised. The **average case** is the arithmetic hope. Add the costs of the equally likely targets, then divide. Both counts will be pinned to real rosters in a moment. A number printed without its walk attached is an opinion, not a cost. The walk law of this book is simple. Every walk is counted aloud, probe by probe, on a roster you can point at.',
  },

  {
    kind: 'algorithm',
    title: 'LINEAR-SCAN — the by-name walk',
    lines: [
      { code: 'linearScan(manifest, targetName):', note: 'walks the unsorted column, one probe per row' },
      { code: '  for position = 1 to length(manifest):' },
      { code: '    read manifest[position].name          # one probe: one read, one compare' },
      { code: '    if manifest[position].name == targetName:' },
      { code: '      return position                      # found: the answer is the position' },
      { code: '  return "absent"                          # roster exhausted: absence certified' },
    ],
    note: 'Correct on any column, sorted or not — that is brute force’s dignity. The return after the loop is the only certificate of absence the scan can ever issue.',
  },

  {
    kind: 'para',
    text: 'Now walk it. Walk beside the guard, row by row. The Cheladi query names Indrayani. The manifest lies PNR-sorted on the counter. But the scan cannot use that fact. A sorted PNR column says nothing about where names sit. Every row read below is a probe. Watch the verdict column too. Until the target itself is read, every verdict is the same verdict. Count the probes aloud. This roster is the one the whole lesson re-uses, so the walk is worth learning cold.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Find Indrayani by name — the walk that reads nine lines',
    steps: [
      'Take the roster exactly as printed — fifteen rows, PNR 42917 at position 1 through 49357 at position 15. And take the Cheladi query: one passenger, Indrayani, bus held.',
      'Now, the scan opens at position 1 and reads aloud: Vaishali, PNR 42917 — not Indrayani, walk on. Position 2: Rohan, 43118 — walk on. Position 3: Tanmay, 43452 — walk on.',
      'So, the scan works through the middle of the sheet: Snehal at 43780, Pratik at 44019, Urmila at 44296. Three more probes. Three more verdicts of walk on.',
      'Now, positions 7 and 8 read Gauri, 44603, and Harsh, 45264. Both names come alphabetically *before* Indrayani. The scan cannot use that fact, because the name column promises nothing.',
      'Check position 9: Indrayani, PNR 45905 — found, on the ninth probe.',
    ],
    answer: 'Indrayani rides at position 9. The by-name scan pays 9 probes.',
  },

  {
    kind: 'table',
    caption: 'The probe ledger of the by-name walk — nine probes, every verdict the same until the target. Each row is one counted probe.',
    head: ['Probe', 'Position', 'Name read', 'PNR read', 'Verdict'],
    rows: [
      ['1', '1', 'Vaishali', '42917', 'not the name — walk on'],
      ['2', '2', 'Rohan', '43118', 'not the name — walk on'],
      ['3', '3', 'Tanmay', '43452', 'not the name — walk on'],
      ['4', '4', 'Snehal', '43780', 'not the name — walk on'],
      ['5', '5', 'Pratik', '44019', 'not the name — walk on'],
      ['6', '6', 'Urmila', '44296', 'not the name — walk on'],
      ['7', '7', 'Gauri', '44603', 'not the name — walk on'],
      ['8', '8', 'Harsh', '45264', 'not the name — walk on'],
      ['9', '9', 'Indrayani', '45905', 'found — the 9th probe'],
    ],
  },

  {
    kind: 'figure',
    caption: 'The linear ladder. The fifteen roster rows drawn as rungs; Indrayani’s by-name walk lights rungs 1 through 9 — each lit rung one counted probe — while rungs 10 through 14 stay dark and Omkar’s rung 15 marks the worst case at fifteen probes.',
    svg: ds11LinearLadderSvg(),
  },

  {
    kind: 'para',
    text: 'The ladder pays its worst without drama. Say the bus was held for Omkar — position 15, PNR 49357. The same scan would read the entire sheet and answer on the fifteenth probe. Say Cheladi asked for a name with no berth at all — Madhur, say, who never booked. The scan would still read all fifteen rows. On an unsorted column, the only certificate of absence is exhaustion. So the worst case of the linear scan is the roster itself. Fifteen probes on fifteen rows. On a bigger roster, one probe per row again. That flat, stubborn rate — $O(n)$ probes for a roster of $n$ rows — is the price of refusing organisation.',
  },

  {
    kind: 'para',
    text: 'Brute force has an average-case arithmetic too. The festival season supplies the roster for it. The **Diwali Special** — an evening extra train — carries 60 reserved passengers. Its name column is as unorganised as the 8:05’s. A successful by-name search for the passenger at position $k$ pays exactly $k$ probes. Average it over all sixty equally likely targets, and the cost is the pinned 30.5 probes. The derivation below runs the honest sum. But note what the average is not. It is not a promise. The guard who budgets 30.5 probes will be wrong on roughly half the queries. The guard who budgets 60 never is.',
  },

  {
    kind: 'derivation',
    title: 'The average successful walk on the Diwali sixty',
    statement: 'The Diwali Special carries 60 reserved passengers, and the by-name question must be answered on a manifest whose name column is unsorted. If the passenger being sought sits at position $k$, the scan pays exactly $k$ probes. What does a successful search cost on average?',
    steps: [
      { label: 'Take', formula: '1, 2, 3, \\ldots, 60', explanation: 'these are the sixty possible target positions. With them come the sixty possible successful walks. The scan for the passenger at position $k$ reads exactly $k$ rows before it answers.' },
      { label: 'So,', formula: '\\frac{1 + 2 + \\cdots + 60}{60}', explanation: 'the honest average divides the total paid over all sixty targets by the number of targets. Every target is one equally likely query at the counter.' },
      { label: 'Now,', formula: '1 + 2 + \\cdots + 60 = \\frac{60 \\times 61}{2} = 1830', explanation: 'pair the ends: 1 with 60, 2 with 59, and so on. Thirty pairs, each pair summing to 61.' },
      { label: 'Hence', formula: '\\frac{1830}{60} = 30.5', explanation: 'the average successful by-name walk on the festival manifest pays 30.5 probes. That is the pinned festival average, $(1 + 60)/2$.' },
    ],
    result: 'A successful by-name search on the Diwali Special averages **30.5 probes** — $(1+60)/2$ — while the worst case pays the whole manifest: **60**.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The organisation you have is the only organisation you can spend',
    text: 'The 8:05’s manifest is PNR-sorted. That sort buys nothing for the Cheladi query. Why? A sorted column certifies verdicts only about its own key. The PNR order lets us discard rows by PNR, never by name. The by-name walk paid nine probes while passing Gauri and Harsh. Both names come alphabetically before Indrayani. A sorted name column would have licensed an early stop. But no such column exists on this sheet. When a later exercise proposes the halving walk on an unsorted column, this callout is the refutation. A verdict is only as good as the promise that certified it.',
  },

  {
    kind: 'para',
    text: 'So the ledger stands. Nine probes for a passenger nine rows deep. Fifteen for the deepest. 30.5 on the average festival walk. That is the price of the question when nothing about the answer’s column is organised. Now the chapter’s question sharpens into a comparison. The same sheet carries one column that *does* keep a promise. The refunds desk has already asked its question of exactly that column. The next section walks the answer. What organisation costs, and what it buys, is about to become a countable difference — fifteen probes against four.',
  },
]

/* ------------------------------------------------------------------ */
/* THE BINARY WALK — the same fifteen-cell roster halved: the four     */
/* probes at mid positions 8, 12, 10, 11 for Kiran PNR 47187, with     */
/* the narrowing low–high windows drawn (PIN A06: found at the 4th).   */
/* ------------------------------------------------------------------ */
function ds11BinaryWalkSvg(): string {
  const W = 780
  const H = 340
  const x0 = 34
  const pitch = 47
  const cellW = 45
  const pnrAt = (i: number): string => [
    '42917', '43118', '43452', '43780', '44019', '44296', '44603',
    '45264', '45905', '46546', '47187', '47731', '48264', '48918', '49357',
  ][i - 1]
  const probed = [8, 12, 10, 11]
  let strip = ''
  for (let i = 1; i <= 15; i++) {
    const x = x0 + (i - 1) * pitch
    const isP = probed.indexOf(i) >= 0
    strip +=
      '<rect x="' + x + '" y="52" width="' + cellW + '" height="34" rx="3" fill="' +
      (isP ? '#e2e8f0' : 'none') + '" stroke="' + (isP ? '#7c3aed' : '#94a3b8') +
      '" stroke-width="' + (isP ? '2' : '1') + '"/>' +
      '<text x="' + (x + cellW / 2) + '" y="67" text-anchor="middle" font-size="12" font-weight="' +
      (isP ? '700' : '400') + '" fill="' + (isP ? '#1e293b' : '#334155') + '">' + i + '</text>' +
      '<text x="' + (x + cellW / 2) + '" y="82" text-anchor="middle" font-size="12" fill="' +
      (isP ? '#1e293b' : '#64748b') + '">' + pnrAt(i) + '</text>'
  }
  const probes = [
    { n: 1, low: 1, high: 15, mid: 8, name: 'Harsh', pnr: '45264', verdict: 'too small — keep 9 to 15', color: '#2563eb' },
    { n: 2, low: 9, high: 15, mid: 12, name: 'Laxmi', pnr: '47731', verdict: 'too large — keep 9 to 11', color: '#2563eb' },
    { n: 3, low: 9, high: 11, mid: 10, name: 'Jayant', pnr: '46546', verdict: 'too small — keep 11 alone', color: '#2563eb' },
    { n: 4, low: 11, high: 11, mid: 11, name: 'Kiran', pnr: '47187', verdict: 'found — the 4th probe', color: '#059669' },
  ]
  let blocks = ''
  for (const p of probes) {
    const top = 104 + (p.n - 1) * 54
    const xLow = x0 + (p.low - 1) * pitch
    const xHigh = x0 + (p.high - 1) * pitch + cellW
    const xMid = x0 + (p.mid - 1) * pitch
    let b =
      '<rect x="' + xLow + '" y="' + top + '" width="' + (xHigh - xLow) + '" height="18" rx="3" fill="#e2e8f0" stroke="' + p.color + '" stroke-width="1.5"/>' +
      '<rect x="' + xMid + '" y="' + top + '" width="' + cellW + '" height="18" rx="3" fill="' + p.color + '"/>' +
      '<text x="' + (xMid + cellW / 2) + '" y="' + (top + 13) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">mid ' + p.mid + '</text>'
    if (p.high - p.low >= 2) {
      b +=
        '<text x="' + (xLow + 5) + '" y="' + (top + 13) + '" font-size="12" fill="#64748b">low</text>' +
        '<text x="' + (xHigh - 5) + '" y="' + (top + 13) + '" text-anchor="end" font-size="12" fill="#64748b">high</text>'
    }
    b +=
      '<text x="34" y="' + (top + 32) + '" font-size="12" fill="#1e293b">probe ' + p.n +
      ' · low ' + p.low + ' · high ' + p.high + ' · mid ' + p.mid + ' → ' + p.name + ', PNR ' + p.pnr + ' · ' + p.verdict + '</text>'
    blocks += b
  }
  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The binary walk for Kiran PNR 47187: probes at mid positions eight, twelve, ten and eleven, with the low-to-high window halving from fifteen cells to seven to three to one; found at the fourth probe." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="34" y="24" font-size="14" font-weight="700" fill="#1e293b">The binary walk — Kiran, PNR 47187, on the fifteen-cell ledger</text>' +
    '<text x="34" y="42" font-size="12" fill="#64748b">Each probe reads the mid of the live low–high window; each verdict halves it.</text>' +
    strip + blocks +
    '<text x="34" y="322" font-size="12" font-weight="700" fill="#334155">The window halves 15 → 7 → 3 → 1 — at most ⌈log₂ 15⌉ = 4 probes on fifteen rows.</text>' +
    '</svg>'
  )
}

export const blocks11b: Block[] = [
  { kind: 'heading', text: 'The sorted ledger: the walk that halves' },

  {
    kind: 'para',
    text: 'Now the Hadshi desk asks its question of the column that keeps the promise. Is PNR 47187 — Kiran, the desk believes — booked on the 8:05? On a PNR-sorted ledger, one glance anywhere retires half the candidates. That single fact is worth slowing down for. It is like the game of guessing a number: every guess tells you which half to forget. Open the roster at any row. Read its PNR. Compare it with the target once. The ascending order now certifies a verdict about *every* row on one side of your finger. All of them are too small. Or all of them are too large. Sortedness is not a convenience. It is a licence to discard. And the halving walk that follows is the discipline of spending that licence one probe at a time.',
  },

  {
    kind: 'para',
    text: 'The walk needs three names for the part of the ledger still under suspicion. That part is the **candidate window** — the rows that could still hold the answer. Picture a paper frame sliding along the rows: only the rows inside it are still suspects. **low** is the window’s first position. **high** is its last. **mid** is the row the next probe reads — the computed middle of the window, checked on the spot. Before any probe, the window is the whole roster: low 1, high 15. Each probe reads mid, compares its PNR with the target once, and re-draws the window by its verdict. The walk halts in one of two ways. The mid PNR equals the target — found. Or the window empties, with low overtaking high. And emptiness, on a sorted ledger, is an answer with an address. The absent walk below will show you.',
  },

  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'PNR at mid **equals** the target — found: the position is the answer, and the walk stops.',
      'PNR at mid is **smaller** than the target — the verdict is *too small*: the target, if booked, rides above mid, so mid and every row left of it are discarded unread.',
      'PNR at mid is **larger** than the target — the verdict is *too large*: the target rides below mid, so mid and every row right of it are discarded unread.',
    ],
  },

  {
    kind: 'para',
    text: 'Read the second and third verdicts again. Notice what dares to happen: rows are thrown away unread. That is only sound because the ascending PNR order is a promise about every discarded row. Each one is provably not the target, certified by a single comparison at mid. On the name column, the identical sentence would be a guess. No promise backs it. The warn callout of the previous section is the standing refutation. This is the entire difference between the two worlds of this lesson. It compresses into one line: a verdict is only as strong as the promise that certified it.',
  },

  {
    kind: 'algorithm',
    title: 'BINARY-SEARCH — the halving walk on the sorted ledger',
    lines: [
      { code: 'binarySearch(manifest, targetPNR):', note: 'the window low..high is the live suspicion' },
      { code: '  low = 1;  high = length(manifest)' },
      { code: '  while low <= high:' },
      { code: '    mid = (low + high) / 2, rounded down    # the probe reads this row' },
      { code: '    read manifest[mid].pnr                  # one probe: one read, one compare' },
      { code: '    if manifest[mid].pnr == targetPNR:' },
      { code: '      return mid                           # found — the position' },
      { code: '    else if manifest[mid].pnr < targetPNR:' },
      { code: '      low = mid + 1                         # too small: ride higher' },
      { code: '    else:' },
      { code: '      high = mid - 1                        # too large: ride lower' },
      { code: '  return "absent"                          # window empty: absence certified' },
    ],
    note: 'Termination is structural: every probe discards mid itself, so the window shrinks by at least one row each time; on fifteen rows the walk cannot run past four probes.',
  },

  {
    kind: 'para',
    text: 'Now walk it aloud, exactly as an examination will one day ask you to. The target is 47187. The ledger is the same fifteen-row roster. Every probe below names its window, its mid, the PNR read, and the verdict that PNR earned. The refunds desk believes the booking belongs to Kiran. The walk will confirm this only when Kiran’s own row is finally read. Organisation accelerates the *search*, never the *proof*. Four probes follow, each with its window drawn. And the figure beneath the ledger draws the same walk as a picture of windows collapsing.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. Kiran, PNR 47187 — the halving walk on the sorted ledger',
    steps: [
      'Take the PNR-sorted roster, positions 1 through 15, and the target 47187. The window opens as the whole ledger: low 1, high 15.',
      'Now, probe 1: low 1, high 15, mid 8 — read Harsh, PNR 45264. Since 45264 < 47187, the verdict is *too small*. Kiran rides higher. So positions 1 to 8 are discarded, and the window narrows to 9 through 15.',
      'So, probe 2: low 9, high 15, mid 12 — read Laxmi, PNR 47731. Since 47731 > 47187, the verdict is *too large*. Keep positions 9 through 11.',
      'Now, probe 3: low 9, high 11, mid 10 — read Jayant, PNR 46546. Since 46546 < 47187, the verdict is *too small*. Keep position 11 alone.',
      'Check, probe 4: low 11, high 11, mid 11 — read Kiran, PNR 47187. Equal — found, on the fourth probe.',
    ],
    answer: 'Kiran rides at position 11. The halving walk read positions 8, 12, 10, 11 — found at the 4th probe.',
  },

  {
    kind: 'table',
    caption: 'The probe ledger of the halving walk — four probes, each naming its window, its mid, the PNR read and the verdict earned. Watch the window shrink.',
    head: ['Probe', 'low', 'high', 'mid', 'PNR read', 'Verdict'],
    rows: [
      ['1', '1', '15', '8', 'Harsh — 45264', 'too small → keep 9 to 15'],
      ['2', '9', '15', '12', 'Laxmi — 47731', 'too large → keep 9 to 11'],
      ['3', '9', '11', '10', 'Jayant — 46546', 'too small → keep 11'],
      ['4', '11', '11', '11', 'Kiran — 47187', 'found — position 11'],
    ],
  },

  {
    kind: 'figure',
    caption: 'The binary walk. The fifteen-cell ledger with the four probes at mid positions 8, 12, 10 and 11; each row beneath draws the live low–high window — fifteen cells, then seven, then three, then one — with the mid cell filled and every verdict labelled.',
    svg: ds11BinaryWalkSvg(),
  },

  {
    kind: 'para',
    text: 'Put the four probes side by side and read the windows. Fifteen cells under suspicion. Then seven. Then three. Then one. Half, and half again, until almost nothing is left. Every verdict halves the window — at best halves it. That is the ceiling of what one comparison can buy. Four probes is what fifteen rows cost under that law. Even Omkar, the by-name worst case at fifteen probes, sits inside this law. Organised by PNR, the deepest target on this roster is still found, or refuted, within four reads. The chain 15 → 7 → 3 → 1 is worth memorising as a shape. It is the shape of every halving argument this book will ever make.',
  },

  {
    kind: 'para',
    text: 'One discipline note, because the walk invites improvisation. The mid is not a suggestion. It is the computed middle of the live window, and every trace in this book reads exactly that row. A clerk who "skips ahead" to a promising row has not sped the walk up. He has left the licence behind. The halving argument prices only the computed mid. The examination form tests precisely this. A trace question hands you a roster, a target and a mid convention. Then the probes follow mechanically. Positions 8, 12, 10, 11 are not cleverness. They are arithmetic. Learn to run that arithmetic cold, and no trace question can surprise you.',
  },

  {
    kind: 'para',
    text: 'The desk’s second query looks harder. PNR 46000 — a booking cancelled in the system, refund pending — must be shown to be *absent*. And absence is exactly what brute force certifies worst. But the halving walk answers it in the same four probes. Probe 1 reads mid 8: Harsh, 45264 — too small, keep 9 to 15. Probe 2 reads mid 12: Laxmi, 47731 — too large, keep 9 to 11. Probe 3 reads mid 10: Jayant, 46546 — too large, keep 9 alone. Probe 4 reads mid 9: Indrayani, 45905 — too small. So low moves to 10 and overtakes high at 9. The window is empty. 46000 books no berth on the 8:05.',
  },

  {
    kind: 'table',
    caption: 'The absent walk for PNR 46000 — four probes, the window emptying to nothing between Indrayani and Jayant. No berth — and an address anyway.',
    head: ['Probe', 'low', 'high', 'mid', 'PNR read', 'Verdict'],
    rows: [
      ['1', '1', '15', '8', 'Harsh — 45264', 'too small → keep 9 to 15'],
      ['2', '9', '15', '12', 'Laxmi — 47731', 'too large → keep 9 to 11'],
      ['3', '9', '11', '10', 'Jayant — 46546', 'too large → keep 9'],
      ['4', '9', '9', '9', 'Indrayani — 45905', 'too small → low 10 > high 9: window empty, absent'],
    ],
  },

  {
    kind: 'para',
    text: 'Notice what the empty window is. Not a shrug — an address. The walk’s last live suspicion sat between Indrayani at 45905 and Jayant at 46546. And 46000 falls precisely in that gap. So the verdict names the **insertion point**. That is the position where a 46000 booking would sit, behind Indrayani and ahead of Jayant, had it existed. The halving walk therefore answers two questions for the price of one. Is the key present? And if not, where does it belong? The second answer is not a curiosity. Chapter 2 prices insertion into sorted structures, and the insertion point is exactly where that price is paid. At the refunds desk, the address settles the dispute the telegraph could not. The booking was cancelled before the manifest was printed. The manifest is right.',
  },

  {
    kind: 'derivation',
    title: 'The worst-case law on fifteen rows',
    statement: 'Why can no target on the fifteen-row PNR-sorted ledger — present or absent — ever cost the halving walk more than 4 probes?',
    steps: [
      { label: 'Take', explanation: 'the best any single probe can do is halve the candidate window. One read, one comparison. The half that cannot contain the target is discarded unread.' },
      { label: 'So,', formula: '15 \\to 7 \\to 3 \\to 1', explanation: 'the window shrinks at least this fast. Fifteen rows. Then the seven above the first mid. Then three. Then one. Both pinned walks traced exactly this chain.' },
      { label: 'Now,', formula: '2^3 = 8 < 15 \\le 16 = 2^4', explanation: 'a walk of $k$ probes conquers every ledger of at most $2^k$ rows. Three probes conquer only 8 rows. Four conquer 16.' },
      { label: 'Hence', formula: '\\lceil \\log_2 15 \\rceil = 4', explanation: 'the worst case is the ceiling of log₂ 15. And both walks of this section — the found walk and the absent walk — paid exactly 4.' },
    ],
    result: '**⌈log₂ 15⌉ = 4 probes** — the ceiling law, pinned by the power sandwich $2^3 = 8 < 15 \\le 16 = 2^4$; both walks paid exactly 4.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The halving law',
    text: 'On a sorted ledger of $n$ rows, the halving walk’s worst case is $\\lceil \\log_2 n \\rceil$ probes — the ceiling of the base-two logarithm. On the 8:05’s fifteen rows the law reads ⌈log₂ 15⌉ = 4. Both walks of this section paid exactly 4 — the found walk and the absent walk alike. The same law scales without sentiment. It gives 6 probes on the Diwali Special’s sixty rows, and 11 on the Mela’s twelve hundred. Those are the numbers the next section counts carefully. Every doubling of the ledger adds at most one probe to the worst case. Can you see why? Each probe can at least halve what is left.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'candidate window', def: 'The live suspicion — the run of positions, side by side, that could still hold the target. The window is named by its ends, low and high.' },
      { term: 'low / high', def: 'The first and last positions of the candidate window. When low overtakes high, the window is empty and the walk certifies absence.' },
      { term: 'mid', def: 'The position the next probe reads. It is the computed middle of the window, rounded down — never a guess.' },
      { term: 'insertion point', def: 'The gap an absent key would occupy. It is the address the empty window names, between two neighbouring rows.' },
      { term: 'ceiling ⌈ ⌉', def: 'The smallest whole number at least as large as the value beneath. ⌈log₂ 15⌉ = 4, because 15 sits strictly between 8 and 16.' },
    ],
  },

  {
    kind: 'para',
    text: 'The unit never changed. Every probe in this section was one read plus one compare, priced just like the linear scan’s probes. Only the *order* of reads differed, and the sort licensed that order. Nine probes for Indrayani by name. Four for Kiran by PNR. Same sheet, same unit. Two walks, two prices. That is the whole difference organisation made, and it is already countable. The vocabulary for the pattern — a walk whose worst case grows like $O(\\log n)$ against one that grows like $O(n)$ — is borrowed from the shelf’s Algorithms book. Lesson 1.3 opens that loan properly: what the notation promises, what it hides, and why this book returns the analysis craft and keeps the per-structure price table.',
  },

  {
    kind: 'para',
    text: 'Two honesty notes close the section, because the ledger’s power was bought, not found. Note one: someone sorted the manifest. The reservation system paid that cost once, at print time. Every query since has been drawing down that single payment. What the sort itself costs is a question the Algorithms book owns, so we cross-reference it rather than duplicate it. Note two: a ledger that outgrows paper is a different engineering world. That is the disk-scale world of Database Management Systems, where the same halving idea grows into B+ trees — cross-referenced at chapter 5 of this book’s tour. For the AVR’s fifteens and sixties, paper suffices. For the Mela’s twelve hundred, we need only count. Before the section closes, set the two ledgers side by side at their worst cases. Fifteen probes against four on the 8:05. But notice: the comparison is not complete until the bigger rosters are counted. Brute force’s price and organisation’s price drift apart precisely as the crowds grow. The counting is next.',
  },
]

/* ------------------------------------------------------------------ */
/* THE GAP PANEL (solution figure) — the absent walk 8-12-10-9 for    */
/* PNR 46000 ending in the gap between Indrayani 45905 and            */
/* Jayant 46546, with the insertion point named (PIN A07).           */
/* ------------------------------------------------------------------ */
function ds11GapPanelSvg(): string {
  const W = 640
  const H = 282
  const cells = [
    { pos: 8, name: 'Harsh', pnr: '45264', probe: 1 },
    { pos: 9, name: 'Indrayani', pnr: '45905', probe: 4 },
    { pos: 10, name: 'Jayant', pnr: '46546', probe: 3 },
    { pos: 11, name: 'Kiran', pnr: '47187', probe: 0 },
    { pos: 12, name: 'Laxmi', pnr: '47731', probe: 2 },
  ]
  let cellSvg = ''
  const xs: number[] = []
  for (let k = 0; k < cells.length; k++) {
    const x = 30 + k * 118
    xs.push(x)
    const c = cells[k]
    cellSvg +=
      '<rect x="' + x + '" y="70" width="110" height="62" rx="4" fill="#e2e8f0" stroke="' +
      (c.probe > 0 ? '#2563eb' : '#94a3b8') + '" stroke-width="' + (c.probe > 0 ? '1.5' : '1') + '"/>' +
      '<text x="' + (x + 55) + '" y="88" text-anchor="middle" font-size="12" fill="#64748b">position ' + c.pos + '</text>' +
      '<text x="' + (x + 55) + '" y="109" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + c.name + '</text>' +
      '<text x="' + (x + 55) + '" y="127" text-anchor="middle" font-size="12" fill="#1e293b">' + c.pnr + '</text>'
    if (c.probe > 0) {
      cellSvg +=
        '<circle cx="' + (x + 55) + '" cy="56" r="11" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>' +
        '<text x="' + (x + 55) + '" y="60" text-anchor="middle" font-size="12" fill="#1e293b">' + c.probe + '</text>'
    }
  }
  const gapX = xs[1] + 110 + 4
  const chip = (label: string, x: number, y: number, hot: boolean): string => {
    const w = Math.ceil(label.length * 7.5 + 16)
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="22" rx="11" fill="#e2e8f0" stroke="' +
      (hot ? '#d97706' : '#94a3b8') + '" stroke-width="1"/>' +
      '<text x="' + (x + 9) + '" y="' + (y + 15) + '" font-size="12" fill="#334155">' + label + '</text>'
    )
  }
  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The absent walk for PNR 46000: probes at mid positions eight, twelve, ten and nine empty the window; the insertion point falls between Indrayani 45905 and Jayant 46546." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="30" y="24" font-size="14" font-weight="700" fill="#1e293b">The absent walk — PNR 46000 has no berth on the 8:05</text>' +
    '<text x="30" y="42" font-size="12" fill="#64748b">Four probes empty the window; the verdict names the insertion gap.</text>' +
    cellSvg +
    '<line x1="' + gapX + '" y1="136" x2="' + gapX + '" y2="158" stroke="#d97706" stroke-width="2" stroke-dasharray="4 3"/>' +
    '<text x="' + gapX + '" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706">insertion point — between Indrayani 45905 and Jayant 46546</text>' +
    chip('probe 1 · mid 8 · Harsh 45264 · too small', 30, 184, false) +
    chip('probe 2 · mid 12 · Laxmi 47731 · too large', 30, 206, false) +
    chip('probe 3 · mid 10 · Jayant 46546 · too large', 30, 228, false) +
    chip('probe 4 · mid 9 · Indrayani 45905 · too small', 30, 250, true) +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE SCALE STRIP (solution figure) — paired bars: Diwali 60 → 60    */
/* probes vs 6; Mela 1,200 → 1,200 probes vs 11, each group drawn     */
/* to its own linear scale (PIN A04, A05, A09, A10).                  */
/* ------------------------------------------------------------------ */
function ds11ScaleStripSvg(): string {
  const W = 720
  const H = 258
  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The scale strip: the Diwali Special with sixty passengers costs sixty linear probes versus six binary probes; the Mela Special with twelve hundred passengers costs twelve hundred linear probes versus eleven binary probes." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="30" y="24" font-size="14" font-weight="700" fill="#1e293b">The scale strip — the crowd grows, the halving price barely moves</text>' +
    '<text x="140" y="50" font-size="12" font-weight="700" fill="#1e293b">Diwali Special — 60 passengers</text>' +
    '<text x="130" y="74" text-anchor="end" font-size="12" fill="#64748b">linear</text>' +
    '<rect x="140" y="60" width="520" height="20" rx="3" fill="#dc2626" stroke="#dc2626" stroke-width="1"/>' +
    '<text x="150" y="74" font-size="12" fill="#ffffff">linear worst — 60 probes</text>' +
    '<text x="130" y="100" text-anchor="end" font-size="12" fill="#64748b">binary</text>' +
    '<rect x="140" y="86" width="52" height="20" rx="3" fill="#059669" stroke="#059669" stroke-width="1"/>' +
    '<text x="166" y="100" text-anchor="middle" font-size="12" fill="#ffffff">6</text>' +
    '<text x="202" y="100" font-size="12" fill="#059669">binary worst — 6 probes (⌈log₂ 60⌉)</text>' +
    '<text x="140" y="146" font-size="12" font-weight="700" fill="#1e293b">Mela Special — 1,200 passengers</text>' +
    '<text x="130" y="170" text-anchor="end" font-size="12" fill="#64748b">linear</text>' +
    '<rect x="140" y="156" width="520" height="20" rx="3" fill="#dc2626" stroke="#dc2626" stroke-width="1"/>' +
    '<text x="150" y="170" font-size="12" fill="#ffffff">linear worst — 1,200 probes</text>' +
    '<text x="130" y="196" text-anchor="end" font-size="12" fill="#64748b">binary</text>' +
    '<rect x="140" y="182" width="5" height="20" rx="2" fill="#059669" stroke="#059669" stroke-width="1"/>' +
    '<text x="152" y="196" font-size="12" fill="#059669">binary worst — 11 probes (⌈log₂ 1200⌉)</text>' +
    '<text x="30" y="226" font-size="12" font-weight="700" fill="#1e293b">Twenty times the passengers (1,200 ÷ 60 = 20) for five more probes: 6 → 11.</text>' +
    '<text x="30" y="244" font-size="12" fill="#64748b">Bars drawn to each group’s own linear scale — the Mela’s sliver is the point, not an error.</text>' +
    '</svg>'
  )
}

export const blocks11c: Block[] = [
  { kind: 'heading', text: 'The scale honesty: sixty, then twelve hundred' },

  {
    kind: 'para',
    text: 'Festival time comes to the valley too, and the two seasonal services give this lesson its bigger rosters. The **Diwali Special** — an evening extra train — carries 60 reserved passengers. The **Mela Special**, run for the valley fair, carries 1,200. Both manifests arrive from the same reservation system, on the same terms as the 8:05’s: PNR-ascending, always. So both trains live in the two worlds of this lesson at once. An unsorted name column serves the platform queries. A sorted PNR column serves the desk. The honest way to compare methods is to price the same question on both columns of both trains. Worst case against worst case.',
  },

  {
    kind: 'para',
    text: 'The by-name census is brutal in its flatness. Picture calling out every name in a crowd, one by one, until you find your friend. On the Diwali Special, a platform query pays up to 60 probes — one per row, the whole manifest. A successful search averages 30.5. That is the arithmetic of the previous section, scaled from fifteen to sixty. On the Mela Special, the same query pays up to 1,200 probes. Twelve hundred rows offer no discount on brute force. The linear price is the crowd itself: $n$ rows, $n$ probes, $O(n)$ in the borrowed vocabulary. Nothing about the paper, the guard or the morning changes the count. A method that must read every row to be sure reads a crowd-sized number of rows.',
  },

  {
    kind: 'para',
    text: 'The by-PNR census, on the sorted column, is the reason this chapter exists. Sixty rows cost at most 6 probes. Why? Thirty-two does not reach sixty, and sixty-four covers it: $2^5 = 32 < 60 \\le 64 = 2^6$. So ⌈log₂ 60⌉ = 6. Twelve hundred rows cost at most 11, because $2^{10} = 1024 < 1200 \\le 2048 = 2^{11}$. So ⌈log₂ 1200⌉ = 11. Both ceilings are exact. Never "about six", never "roughly eleven". The 8:05’s four was exact the same way: $2^3 = 8 < 15 \\le 16 = 2^4$. This book keeps a habit we call the **power sandwich**: a power of 2 sits below the count, and the next power of 2 sits above it. An answer with no power sandwich behind it is a guess wearing notation.',
  },

  {
    kind: 'table',
    caption: 'The scale census — worst case by name (unsorted column) against worst case by PNR (sorted column), with the powers that pin each ceiling. Three trains, two worlds.',
    head: ['Manifest', 'Passengers', 'By name — linear worst', 'By PNR — binary worst', 'The power sandwich'],
    rows: [
      ['8:05 Ambavane service', '15', '15 probes', '4 probes', '2³ = 8 < 15 ≤ 16 = 2⁴'],
      ['Diwali Special', '60', '60 probes', '6 probes', '2⁵ = 32 < 60 ≤ 64 = 2⁶'],
      ['Mela Special', '1,200', '1,200 probes', '11 probes', '2¹⁰ = 1024 < 1200 ≤ 2048 = 2¹¹'],
    ],
  },

  {
    kind: 'para',
    text: 'One line of arithmetic in that table deserves to be read aloud. It is the whole plot of this book, compressed into a subtraction. The Mela carries twenty times the Diwali’s passengers — 1,200 against 60, and 1,200 ÷ 60 = 20. Yet its organised search costs five more probes, 6 against 11. Not twenty times more! The linear price multiplied by twenty, exactly as crowds do. The halving price added five. The reason is the halving law itself. Every doubling of the ledger adds at most one probe. And twenty-fold sits between four and five doublings. So the price climbs from six to eleven, and stops. Multiplication versus addition — that is the difference organisation buys. And it widens with every passenger the valley sends.',
  },

  {
    kind: 'equation',
    latex: '\\frac{1200}{60} = 20 \\;\\text{fold the passengers}, \\qquad 11 - 6 = 5 \\;\\text{more probes}',
    note: 'Twenty times the passengers for five more probes. The linear column multiplies with the crowd. The halving column adds one probe per doubling.',
  },

  {
    kind: 'formula',
    name: 'Linear scan — worst and average',
    latex: 'n \\;\\text{probes worst}, \\quad \\frac{n+1}{2} \\;\\text{probes average success}',
    note: 'On $n$ unsorted rows: worst case $n$ probes (Omkar at 15 on the roster; 60 on the Diwali Special; 1,200 on the Mela). Average successful walk $(n+1)/2$ — 30.5 on the festival sixty.',
  },

  {
    kind: 'formula',
    name: 'Binary search — worst case',
    latex: '\\lceil \\log_2 n \\rceil \\;\\text{probes worst}',
    note: 'On $n$ PNR-sorted rows: 4 on the fifteen-row roster (8 < 15 ≤ 16), 6 on the Diwali sixty (32 < 60 ≤ 64), 11 on the Mela twelve hundred (1024 < 1200 ≤ 2048).',
  },

  {
    kind: 'para',
    text: 'What did the organisation cost? The reservation system sorted each manifest once, at print time. That is the entry ticket, paid before the first query. Every search since has been drawing down that single payment. What the sort itself costs is a real and famous question. It belongs to the Algorithms book: sorting has its own methods and its own price classes, cross-referenced there rather than duplicated here. This book’s share of the bargain is the question that follows the guard around. Given an organised structure, what does each operation cost? The same honesty sets the shelf’s other boundaries. Ledgers that outgrow a folder and live on disks grow into Database Management Systems’ B+ trees — cross-referenced at chapter 5. And the sets, relations and graph theory beneath the later chapters belong to the Mathematics shelf’s Discrete Mathematics — cross-referenced at chapter 8.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Sort once, search forever',
    text: 'This is the economic shape of the whole chapter. The linear scan pays $n$ on every query and needs nothing. The sorted ledger pays the sort once, then $\\lceil \\log_2 n \\rceil$ per query. It is like sharpening a pencil once, then writing all day. Which wins? It depends on how many queries ride on one sort. This book prices that honestly when sorting returns as a cross-reference. And lesson 1.3 turns the comparison into a vocabulary. On a festival timetable, one printed manifest answers a platform-full of queries. There, the sort repays itself before the second tea break.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: traces and classes',
    text: 'The CSE examination’s Programming and Data Structures section names arrays, stacks, queues, linked lists, trees, binary search trees and heaps. That is the roster of structures this book opens, chapter by chapter. Two standing question forms already live in this lesson. Form one is the *trace*. You get a roster, a target and a mid convention, and you list the probes. That is exactly this lesson’s ledgers, with mid positions 8, 12, 10, 11 asked as options. Form two is *complexity identification*. You match a described walk to $O(n)$ or $O(\\log n)$ — lesson 1.3’s register. A student who can run the halving walk cold on a fifteen-row ledger already holds the trace form.',
  },

  { kind: 'heading', text: 'What organisation bought' },

  {
    kind: 'para',
    text: 'Collect the lesson’s counts in one breath. On the 8:05’s fifteen rows: nine probes for Indrayani by name. Fifteen for Omkar, or for any absent name. Four for any PNR question, present or absent — the found walk and the absent walk alike. On the Diwali’s sixty: sixty at worst and 30.5 on average by name, six by PNR. On the Mela’s twelve hundred: 1,200 against 11. Every pair is the same sentence at a different volume. Organisation converts a price that multiplies with the crowd into a price that barely moves.',
  },

  {
    kind: 'para',
    text: 'The deeper purchase is the discipline, not the number. Organisation is a promise kept in the arrangement of data — ascending on a chosen key. And the promise is strictly per-key. The PNR sort bought the refunds desk its four probes. It bought the Cheladi bus none of its nine. So the engineer’s standing questions take shape. What does a given arrangement promise, and to which operations? What does each promise cost per query? The first question belongs to lesson 1.2 — the contract idea: what a structure promises, never how it keeps the promise. The second belongs to lesson 1.3 — the borrowed complexity vocabulary in which every cost in this book will be written. Together they are the spine. From chapter 2 onward, every structure walks onto the table and is priced on it.',
  },

  {
    kind: 'para',
    text: 'The close of the lesson is the doorstep of the book. Brute force was measured, not mocked. It is always correct. It needs no precondition. On a fifteen-row roster, nine probes against four is a difference too small to fight about. The fight arrives with the crowds — sixty, then twelve hundred. There the honest counts separate into $O(n)$ and $O(\\log n)$, and they stay separated for as long as the ledger grows. The Amba Valley Railway will carry every chapter of this book. And the manifest will keep its two worlds. Questions asked of unsorted columns will walk. Questions asked of sorted ones will halve. Next lesson the ledger becomes a contract — the five verbs of the List, the disciplines of the stack and the queue. Then the structures of chapters 2 through 8 begin arriving, ready to be priced.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The 8:05’s roster is sorted by PNR. Cheladi asks for Indrayani by name. She sits at position 9. How many probes does the by-name scan pay, and why?',
        options: [
          '4 probes — the ceiling law ⌈log₂ 15⌉ = 4 covers every question on the roster.',
          '15 probes — every by-name walk pays the worst case.',
          '9 probes — the scan reads every row up to the target and cannot stop earlier.',
          '1 probe — the manifest is sorted, so the first read locates any target.',
          '30.5 probes — the average festival walk transfers to the roster.',
        ],
        answer: 2,
        explain: 'The by-name question is asked of the name column, which is not sorted. So no verdict but "walk on" is ever certified. The scan reads positions 1 through 9 and pays 9 probes. Option 0 quotes the halving walk’s price on the sorted PNR column — the organisation the name column does not have. Option 1 is the worst case, paid only when the target sits at position 15 (Omkar) or is absent. Indrayani’s walk stops at 9. Option 3 confuses sortedness on PNR with sortedness on name. Option 4 is the Diwali Special’s average on sixty rows, not this roster’s count on fifteen.',
      },
      {
        q: 'On the fifteen-row PNR-sorted roster, the halving walk for Kiran — PNR 47187 — reads which position first?',
        options: [
          'Position 8 — the mid of low 1 and high 15.',
          'Position 12 — the upper-middle row, Laxmi’s.',
          'Position 10 — Jayant’s row, near the quarter point.',
          'Position 11 — Kiran himself, read immediately.',
          'Position 1 — the head of the ledger, like the scan.',
        ],
        answer: 0,
        explain: 'The window opens as the whole ledger, low 1 and high 15. The mid is $(1 + 15) \\div 2 = 8$: Harsh’s row, PNR 45264, read first. Option 1 names the second probe. It is reached only after the first verdict "too small" moves low to 9. Option 2 names the third probe. Option 3 names the fourth and final probe — the walk earns its way to Kiran row by row. It does not start there. Option 4 describes the linear scan, which opens at the head because the name column promises nothing.',
      },
      {
        q: 'The refunds desk asks about PNR 46000, which books no berth on the 8:05. After the walk 8, 12, 10, 9, where does the verdict land?',
        options: [
          'Between Gauri 44603 and Harsh 45264.',
          'Between Harsh 45264 and Indrayani 45905.',
          'On Indrayani’s row — found, at position 9.',
          'Between Indrayani 45905 and Jayant 46546 — the insertion point.',
          'The walk never halts — absence has no answer.',
        ],
        answer: 3,
        explain: 'The fourth probe reads mid 9 — Indrayani, 45905 — with the verdict "too small". So low moves to 10, overtakes high at 9, and the empty window halts the walk at 4 probes. The last live suspicion lay between Indrayani (45905, position 9) and Jayant (46546, position 10). So the insertion point falls exactly there. Option 0 is the gap a target just above 44603 but below 45264 would fall into — 46000 is far above it. Option 1 was discarded when probe 3’s "too large" verdict kept only positions 9 through 11. Option 2 confuses the last row read with a found target. 45905 is not 46000, and the verdict was too small, not equal. Option 4 misunderstands the halt. The empty window is itself the certificate of absence, delivered in exactly ⌈log₂ 15⌉ = 4 probes.',
      },
      {
        q: 'The Mela Special’s manifest carries 1,200 passengers, PNR-sorted. Worst-case probes for one by-PNR query?',
        options: [
          '10 — the first power past a thousand.',
          '11 — because 2¹⁰ = 1024 < 1200 ≤ 2048 = 2¹¹.',
          '12 — a margin of safety above the true ceiling.',
          '6 — the festival answer, carried across.',
          '1,200 — every row read once, as in the by-name walk.',
        ],
        answer: 1,
        explain: 'The halving law prices the walk at the ceiling of log₂ 1200. The power sandwich reads $2^{10} = 1024 < 1200 \\le 2048 = 2^{11}$. Ten probes conquer at most 1,024 rows, so the Mela needs the eleventh. Option 0 undercounts — 1,024 rows fall short of 1,200. Option 2 pads the ceiling. This book’s ceilings are exact, never rounded up for comfort, and the walk halts at 11 because 2,048 already covers 1,200. Option 3 quotes the Diwali Special’s ceiling on sixty rows — a far smaller ledger. Option 4 is the linear price on the unsorted name column. The by-PNR question is asked of the sorted column and never reads the crowd.',
      },
      {
        q: 'The Diwali Special carries 60 passengers. Worst-case probes by name (unsorted column) versus worst case by PNR (sorted column)?',
        options: [
          '60 versus 6 — the crowd against the ceiling of log₂ 60.',
          '30.5 versus 6 — the average against the worst.',
          '60 versus 11 — the festival and mela ceilings swapped.',
          '6 versus 60 — the two classes reversed.',
          '1,200 versus 11 — the Mela’s counts by mistake.',
        ],
        answer: 0,
        explain: 'By name, the scan may read every row of an unsorted column: 60 probes at worst. By PNR, the sorted column halves: ⌈log₂ 60⌉ = 6, because $2^5 = 32 < 60 \\le 64 = 2^6$. Option 1 substitutes the average successful walk, 30.5 — an arithmetic hope, not the worst case the question asks for. Option 2 pairs the linear worst with the Mela Special’s binary ceiling. 11 belongs to 1,200 rows, not to 60. Option 3 reverses the classes, pricing the unsorted walk at 6 and the sorted at 60 — the opposite of everything this lesson counted. Option 4 quotes both of the Mela’s numbers — the twelve-hundred crowd, not the sixty.',
      },
    ],
  },

  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'The bus is held at Cheladi for Omkar. Walk the by-name scan on the 8:05 roster. State the probe count. Then state what the same query costs when the name asked for has no berth at all.',
            solution: [
              'Take the roster as printed — fifteen rows, PNR 42917 through 49357. And take the query: Omkar, by name, on the unsorted name column.',
              'Now, the scan reads positions 1 through 14 — Vaishali, Rohan, Tanmay, Snehal, Pratik, Urmila, Gauri, Harsh, Indrayani, Jayant, Kiran, Laxmi, Manisha, Nilesh. Each read is a probe. Each verdict is "walk on".',
              'So, at position 15 the scan reads Omkar, PNR 49357 — found, on the fifteenth probe.',
              'Check the law. No target can sit deeper than the last row. So 15 is the worst case on this roster. And an absent name cannot stop the scan any earlier.',
              'Hence a by-name search for Omkar pays 15 probes. And a by-name search for a passenger who never booked pays the same 15. Absence is certified only by exhaustion.',
            ],
            answer: 'Omkar is found at position 15 on the 15th probe; an absent name also exhausts all 15 probes — the worst case either way.',
          },
          {
            q: 'On the Diwali Special’s sixty-row manifest, by-name searches are asked of the unsorted name column. Compute the average cost of a successful walk. Then state the worst case.',
            solution: [
              'Take the sixty possible targets. The passenger at position $k$ is found after exactly $k$ probes. So the successful costs are $1, 2, \\ldots, 60$.',
              'So, the average is the total paid over all targets divided by sixty: $(1 + 2 + \\cdots + 60)/60$.',
              'Now, pair the ends: $1 + 60$, $2 + 59$, and so on. Thirty pairs, each summing to 61, for a total of $60 \\times 61 / 2 = 1830$.',
              'Check the arithmetic: $1830 / 60 = 30.5$ probes. That is the pinned festival average, $(1 + 60)/2$.',
              'Hence a successful by-name walk on the Diwali Special averages 30.5 probes. And the worst case pays the whole manifest: 60.',
            ],
            answer: 'Average successful walk: 30.5 probes; worst case: 60 probes.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Trace the halving walk for Kiran, PNR 47187, on the fifteen-row PNR-sorted roster: name each probe’s window, mid, PNR read and verdict, and state the probe count.',
            solution: [
              'Take the sorted ledger with the window at low 1 to high 15, and the target 47187.',
              'Now, probe 1: mid 8 reads Harsh, 45264 — too small. So positions 1 to 8 are discarded, and the window narrows to 9 to 15, seven rows.',
              'So, probe 2: low 9, high 15, mid 12 reads Laxmi, 47731 — too large. The window narrows to 9 to 11, three rows.',
              'Now, probe 3: low 9, high 11, mid 10 reads Jayant, 46546 — too small. The window narrows to position 11 alone.',
              'Check, probe 4: low 11, high 11, mid 11 reads Kiran, 47187 — equal, found.',
              'Hence the walk reads positions 8, 12, 10, 11 and pays 4 probes — exactly the ceiling ⌈log₂ 15⌉ = 4, since $2^3 = 8 < 15 \\le 16 = 2^4$.',
            ],
            answer: 'Probes at 8, 12, 10, 11 — Kiran found at position 11 on the 4th probe.',
          },
          {
            q: 'The refunds desk asks whether PNR 46000 is booked on the 8:05. Trace the walk, state the probe count, and name the insertion point.',
            solution: [
              'Take the PNR-sorted roster and the target 46000, with the window at low 1 to high 15.',
              'Now, probe 1: mid 8 reads Harsh, 45264 — too small; keep 9 to 15. Probe 2: mid 12 reads Laxmi, 47731 — too large; keep 9 to 11.',
              'So, probe 3: mid 10 reads Jayant, 46546 — too large; keep 9 to 9. Probe 4: mid 9 reads Indrayani, 45905 — too small, and low moves to 10 while high sits at 9.',
              'Check the halt. The window is empty — low has overtaken high. So 46000 books no berth, certified at 4 probes.',
              'Hence the verdict lands in the gap between Indrayani 45905 and Jayant 46546. That gap is the insertion point, where a 46000 booking would sit had it existed.',
            ],
            answer: 'Absent — probes 8, 12, 10, 9 (4 probes); the insertion point lies between PNR 45905 and PNR 46546.',
            figures: [
              {
                caption: 'The gap panel. The absent walk for PNR 46000 — probes at mid 8, 12, 10 and 9 emptying the window — with the insertion point drawn between Indrayani 45905 and Jayant 46546.',
                svg: ds11GapPanelSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Compute the worst-case binary counts for the Diwali Special (60 rows) and the Mela Special (1,200 rows), pin each with its power sandwich, and state the twenty-fold arithmetic that compares them.',
            solution: [
              'Take the two sorted manifests: sixty rows for the Diwali Special, twelve hundred for the Mela.',
              'So, the halving law prices each at the ceiling of its base-two logarithm. For sixty: $2^5 = 32 < 60 \\le 64 = 2^6$, so ⌈log₂ 60⌉ = 6 probes.',
              'Now, for twelve hundred: $2^{10} = 1024 < 1200 \\le 2048 = 2^{11}$, so ⌈log₂ 1200⌉ = 11 probes.',
              'Check the linear prices for contrast: 60 and 1,200. The crowd itself — one probe per row.',
              'Hence the twenty-fold honesty: 1,200 ÷ 60 = 20 times the passengers for 11 − 6 = 5 more probes — the linear column multiplies by twenty, the halving column adds five.',
            ],
            answer: '⌈log₂ 60⌉ = 6 (32 < 60 ≤ 64); ⌈log₂ 1200⌉ = 11 (1024 < 1200 ≤ 2048); twenty times the passengers for five more probes.',
            figures: [
              {
                caption: 'The scale strip. Diwali’s paired bars — linear worst 60 against binary worst 6 — beside the Mela’s 1,200 against the 11-probe sliver, each group drawn to its own linear scale.',
                svg: ds11ScaleStripSvg(),
              },
            ],
          },
          {
            q: 'A new clerk proposes to speed up by-name queries by running the halving walk on the name column of the printed roster. Refute the proposal with a concrete trace, and name the two honest repairs.',
            solution: [
              'Take the proposal at its word. The ledger is treated as if names climbed with position. Then mid verdicts would be licensed for the name column.',
              'Now, run the trace for a target the roster actually holds: Pratik, by name. Probe 1 reads mid 8 — Harsh — and "Pratik" sorts after "Harsh", so the verdict says too small: keep positions 9 to 15.',
              'So, the walk discards positions 1 to 8 unread. But Pratik sits at position 5, inside the discarded half.',
              'Check the cause. The name column keeps no promise — Vaishali rides at position 1, Gauri at 7. So no verdict but "walk on" is certified. That is the sort-honesty of section 2.',
              'Hence the proposal is unsound. It would certify a booked passenger absent. The honest repairs: pay for a name-sorted ledger once — a second organisation, spent on every name query. Or route the query through the column that is already organised, the PNR.',
            ],
            answer: 'Unsound — searching Pratik by name discards his own position 5 at the first probe; repair by sorting once on the name key, or by querying the sorted PNR column instead.',
          },
        ],
      },
    ],
  },
]


const lesson11: Lesson = {
  id: 'ds-why-organisation-beats-brute-force',
  number: '1.1',
  title: 'Why Organisation Beats Brute Force',
  concepts: [
          'The linear scan: one probe per passenger, the line walked honestly',
          'The sort-honesty: a PNR-sorted manifest buys PNR search only',
          'The binary walk: halve the ledger, probe the mid, verdict every step',
          'The worst-case law: the 15-roster answered in 4 probes',
          'The scale honesty: twenty times the passengers for 5 extra probes',
  ],
  objectives: [
          'Walk the by-name scan on the 15-roster: 9 probes to Indrayani, 15 to Omkar',
          'Trace the canonical binary walk: Kiran 47187 through mids 8-12-10-11',
          'Trace the absent walk: 46000 through 8-12-10-9 with the gap verdict named',
          'Price the festival census: 60 linear worst, 30.5 average, 6 binary',
          'Price the mela census: 1,200 linear against 11 binary',
  ],
  prerequisites: [],
  sources: ['cs-ds-clrs3e', 'cs-ds-skiena3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks11a,
    ...blocks11b,
    ...blocks11c,
  ],
}
function ds12ContractPlateSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const chipW = (s: string): number => s.length * 6.7 + 24
  const verbs = ['access(i)', 'insert(i, x)', 'delete(i)', 'search(x)', 'length()']
  const gap = 12
  const total = verbs.reduce((a, v) => a + chipW(v), 0) + gap * (verbs.length - 1)
  let x = 380 - total / 2
  const verbChips = verbs
    .map((v) => {
      const w = chipW(v)
      const chip =
        `<rect x="${x.toFixed(1)}" y="76" width="${w.toFixed(1)}" height="30" rx="15" fill="#2563eb"/>` +
        `<text x="${(x + w / 2).toFixed(1)}" y="96" ${font} font-size="12" fill="#ffffff" text-anchor="middle">${v}</text>`
      x += w + gap
      return chip
    })
    .join('')
  const door = (dx: number, header: string): string =>
    `<rect x="${dx}" y="196" width="308" height="178" rx="12" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>` +
    `<rect x="${dx + 8}" y="204" width="292" height="26" rx="6" fill="#1e293b"/>` +
    `<text x="${dx + 154}" y="221" ${font} font-size="12" fill="#ffffff" text-anchor="middle">${header}</text>`
  const cell = (cx: number, n: number): string =>
    `<rect x="${cx}" y="248" width="26" height="26" rx="3" fill="none" stroke="#2563eb" stroke-width="1.5"/>` +
    `<text x="${cx + 13}" y="266" ${font} font-size="12" fill="#1e293b" text-anchor="middle">${n}</text>`
  const priceBar = (bx: number, by: number, fill: string, label: string): string =>
    `<rect x="${bx}" y="${by}" width="200" height="24" rx="12" fill="${fill}"/>` +
    `<text x="${bx + 100}" y="${by + 16}" ${font} font-size="12" fill="#ffffff" text-anchor="middle">${label}</text>`
  const node = (nx: number, label: string): string =>
    `<rect x="${nx}" y="248" width="44" height="26" rx="4" fill="none" stroke="#7c3aed" stroke-width="1.5"/>` +
    `<text x="${nx + 22}" y="265" ${font} font-size="12" fill="#1e293b" text-anchor="middle">${label}</text>`
  const link = (x1: number, x2: number): string =>
    `<line x1="${x1}" y1="261" x2="${x2}" y2="261" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#ds12cp-acc)"/>`
  const cells = [0, 1, 2, 3, 4, 5]
    .map((i) => cell(117 + i * 32, i + 1))
    .join('')
  const nodes = [0, 1, 2, 3]
    .map((i) => node(438 + i * 60, `page ${i + 1}`))
    .join('')
  const links = [0, 1, 2].map((i) => link(483 + i * 60, 495 + i * 60)).join('')
  return `<svg viewBox="0 0 760 402" role="img" aria-label="The List contract plate: five promised verbs above two implementation doors — the array future priced access O(1) and head insert O(n), the linked future priced access O(n) and head insert O(1).">
  <defs>
    <marker id="ds12cp-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#334155"/></marker>
    <marker id="ds12cp-acc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed"/></marker>
  </defs>
  <text x="380" y="22" ${font} font-size="14" font-weight="600" fill="#1e293b" text-anchor="middle">The List contract — one plate, two doors</text>
  <rect x="80" y="38" width="600" height="100" rx="12" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="380" y="60" ${font} font-size="12" fill="#64748b" text-anchor="middle">THE CONTRACT · the five promised verbs — the WHAT</text>
  ${verbChips}
  <text x="380" y="162" ${font} font-size="12" font-style="italic" fill="#334155" text-anchor="middle">the HOW is never promised — two futures may keep it</text>
  <line x1="170" y1="142" x2="170" y2="190" stroke="#334155" stroke-width="1.5" marker-end="url(#ds12cp-ink)"/>
  <line x1="590" y1="142" x2="590" y2="190" stroke="#334155" stroke-width="1.5" marker-end="url(#ds12cp-ink)"/>
  ${door(56, 'ARRAY FUTURE · berths side by side')}
  ${cells}
  <text x="210" y="296" ${font} font-size="12" fill="#64748b" text-anchor="middle">berth i at base + i — computed, not searched</text>
  ${priceBar(110, 310, '#059669', 'access(i) → O(1)')}
  ${priceBar(110, 340, '#d97706', 'head insert → O(n)')}
  ${door(396, 'LINKED FUTURE · pages coupled by links')}
  <text x="448" y="240" ${font} font-size="12" fill="#64748b" text-anchor="end">head</text>
  <line x1="458" y1="230" x2="458" y2="245" stroke="#64748b" stroke-width="1.5" marker-end="url(#ds12cp-ink)"/>
  ${nodes}
  ${links}
  <text x="550" y="296" ${font} font-size="12" fill="#64748b" text-anchor="middle">walk the couplings from the head</text>
  ${priceBar(450, 310, '#d97706', 'access(i) → O(n)')}
  ${priceBar(450, 340, '#059669', 'head insert → O(1)')}
  <text x="380" y="392" ${font} font-size="13" fill="#334155" text-anchor="middle">the same five verbs · two price tags — the cost table, not the slogan, decides</text>
</svg>`
}

export const blocks12a: Block[] = [
  { kind: 'heading', text: 'The Window and the Coach' },
  {
    kind: 'para',
    text: 'This lesson starts at a small window. Stand at the booking window of Ambavane station. Look at the board above the counter. It lists the five things you may ask for. Reserve a berth. Cancel a booking. Ask whether a PNR is on the **roster** — the official list of passengers. Change a boarding station. Claim a refund. That board is your whole relationship with the railway’s machinery. And what may you never do? You may never walk behind the window. Does the clerk keep the bookings in a paper register? A card cabinet? A terminal linked to Pune? The board does not say. The railway will not say. The window is a small published list of promises. The back office is none of your business. Hold that picture — it is the whole lesson in one scene.',
  },
  {
    kind: 'para',
    text: 'Software learned this trick long ago, and never unlearned it. In Lesson 1.1 the guard searched the manifest of the 8:05 Ambavane service. The passenger was Kiran, PNR 47187. The binary walk read positions 8, 12, 10 and 11, and found the booking on the fourth probe. Now ask a tiny question. Did that walk tell the guard HOW the fifteen passengers were stored? No. It did not. The guard asked. The manifest answered. The storage behind the answer stayed invisible. That invisibility was not an accident of the storytelling. It was a designed boundary. This lesson names it — because every structure in this book, all nine on the map at the end, is defined across exactly this boundary.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Definition — the abstract data type',
    text: 'An abstract data type (ADT) is a named set of operations, each with a precise plain-language promise, whose representation is deliberately hidden. The operations are the what — everything a client may rely on. The representation is the how — never promised, never published, and always free to be replaced. In five-year-old words: think of the booking window. The board above the counter lists what you may ask. The back office does the work behind the asking. You never see the back office. The board is the what. The hidden office is the how. A **contract** is that board, written down and kept.',
  },
  {
    kind: 'para',
    text: 'Each phrase of that definition carries weight. Named means the contract has a name you can point at — the List, the Stack, the Queue. Each name is a different promise. It is not a different filing system. A set of operations means the contract speaks only in verbs. What may you ask? That is all it says. How is the answer physically kept? Not said. And deliberately hidden is the crucial clause. The representation is not merely unknown to the client. It is withheld ON PURPOSE. Why? Because that withholding buys freedom on both sides of the window.',
  },
  {
    kind: 'para',
    text: 'The word abstract can trick you. Does it mean vague? Unfinished? Many beginners think so. That reading is exactly backwards. Here abstract means representation-free, not fuzzy. Every promise is stated exactly. But each promise speaks the contract’s own vocabulary — positions, passengers, tops, fronts. Never the implementer’s vocabulary of cells, offsets and pointers. Look at one promise: “position i is handed over, unaltered.” That is as precise as any sum in arithmetic. So what is missing from a contract? Not exactness. Machinery. And the machinery is missing on purpose.',
  },
  {
    kind: 'para',
    text: 'Two roles now get permanent names. The **client** is whoever asks the contract’s verbs — the guard with the manifest, the clerk’s terminal program, the traveller at the tea stall. The **implementation** is one concrete way of keeping the contract — one door behind the plate. The client depends only on the published verbs. So the door can change at any time, and not one line of client code changes with it. The implementer promises only the verbs. So the client may never reach past them. Software engineering usually publishes the verb list under the name API. We will use the plainer word contract — the List contract, the Stack contract, the Queue contract. Each one is a plate hung above a door.',
  },
  {
    kind: 'para',
    text: 'The railway has always lived this way. That is why its platform shows the idea so plainly. Ambavane’s paper register was replaced by a terminal linked to Pune. Did any traveller relearn how to ask for a berth? No. The board above the window did not change a word. That is what a contract buys — the verbs survive the machinery. This book re-fights one battle at a time: which machinery, at which price. But the battle always stays behind a plate the client can read.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'abstract data type (ADT)', def: 'a named set of operations with a deliberately hidden representation — the board above the counter, never the back office. The what is promised; the how is not.' },
      { term: 'operation', def: 'one verb of a contract, carrying a precise plain-language promise of its effect, such as access(i) or pop(). One ask, one promise.' },
      { term: 'representation', def: 'the machinery behind a contract — layout, bookkeeping, indices. The client never sees it and never depends on it.' },
      { term: 'client', def: 'the code, or the person, that asks only the contract’s verbs and relies on nothing behind them. The traveller at the window.' },
      { term: 'implementation', def: 'one concrete way of keeping a contract — one door behind the plate, replaceable at any time.' },
      { term: 'contract', def: 'the published list of operations and their promises (engineering texts often say API). It is the only thing a client may depend on.' },
    ],
  },
  {
    kind: 'para',
    text: 'Hiding buys freedom only when the promises are exact. So exactness is a law of the form, not a courtesy. Suppose the plate said only “things can be added”. The two doors behind it might read “things” differently. Then a swap would quietly change behaviour, and every client would break. So every verb gets a promise a client can check. access(i) hands position i over. insert(i, x) seats x at position i and keeps the rest in order. isEmpty reports true exactly when nothing remains. Every contract in this book is written to that standard. Every cost table later in the book assumes it.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The name of the wall',
    text: 'Building the wall between the what and the how hardened into a named discipline during the 1970s. Large programs first had to be split into independently written modules. The phrase that stuck is **information hiding** — the representation is hidden precisely so that the contract can stay published. Every modern mechanism you will meet, from classes to interfaces to modules, descends from that one idea. This book keeps the idea and stays agnostic about the mechanism. A contract is a plate above a door, whatever the language calls the door.',
  },
  {
    kind: 'para',
    text: 'Now read Lesson 1.1 again. Without announcing it, every walk there was already performing verbs of a contract. The binary walk’s probes at positions 8, 12, 10 and 11 were four calls of the verb access — position reads. The absent walk for PNR 46000, whose verdict landed in the gap between Indrayani’s 45905 and Jayant’s 46546, was a rehearsal of the verb insert — it named exactly where a new booking would take its position. The by-name walk that spent 9 probes on Indrayani was the verb search in action. And the headcount that made the worst case honest — 15 passengers across 8 stations — was the verb length.',
  },
  {
    kind: 'table',
    caption: 'Table 1. The five List verbs — the census Lesson 1.1 already trusted, without naming it. Each row: the verb, its plain promise, and the walk in Lesson 1.1 that used it.',
    head: ['List verb', 'The promise in plain language', 'Where Lesson 1.1 performed it'],
    rows: [
      ['access(i)', 'position i is handed over, unaltered', 'the binary walk read positions 8, 12, 10, 11 on the way to Kiran'],
      ['insert(i, x)', 'x takes position i; the rest stay in order', 'the absent walk PNR 46000 named the gap between Indrayani 45905 and Jayant 46546 as the insertion point'],
      ['delete(i)', 'position i leaves; the rest close up in order', 'not walked in 1.1 — the clerk’s cancellation, promised here'],
      ['search(x)', 'x is found and its position reported, or the verdict is absent', 'the by-name walk spent 9 probes on Indrayani; an absent name would exhaust 15'],
      ['length()', 'the count of passengers held right now', 'the roster census: 15 passengers, 8 stations'],
    ],
  },
  {
    kind: 'para',
    text: 'The manifest, in other words, already had a contract. Lesson 1.1 trusted it without naming it. Its name is the **List** — the positional contract — and its census is pinned for the whole book: five verbs, no more and no fewer. access(i), insert(i, x), delete(i), search(x) and length(). Why five? It is a design decision, not a law of nature. The census carries exactly the verbs a manifest’s clients need — and nothing at all about a layout. The same honesty will give the Stack four verbs and the Queue four verbs in the next section. Count them all together: 5 + 4 + 4 = 13 verbs. That is the platform’s complete public surface.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The two honest questions',
    text: 'A client asks exactly one question: what may I ask? An implementer answers exactly one: how shall I keep it? A third question — what does each ask cost? — belongs to neither the plate nor the door. It belongs to the cost table, and Lesson 1.3 builds its vocabulary. This book’s whole method is to keep the three questions apart. The contract promises verbs. The implementation chooses machinery. The cost table prices the pair.',
  },
  {
    kind: 'para',
    text: 'The List contract says nothing about how the fifteen travellers are kept. But an implementer must still choose, and two canonical futures stand ready. The array future keeps them as berths side by side in one long coach. A position is an address you can compute. The linked future keeps them as separate pages coupled by links. The order lives in the couplings, not in any addresses. Both futures keep every one of the five verbs. And — as the figure shows — they do not keep them at the same price.',
  },
  {
    kind: 'figure',
    caption: 'The contract plate: the List’s five promised verbs on one strip, and beneath it two implementation doors — the array future of side-by-side berths and the linked future of coupled pages, each door already carrying its price tags for access(i) and head insert. The plate itself carries no price at all. Look for the shape: one plate, two doors, and prices that differ.',
    svg: ds12ContractPlateSvg(),
  },
  {
    kind: 'para',
    text: 'Read the figure from the top down, the way a client reads a contract. The five blue chips are the whole of the what. No verb mentions berths or pages — and none may. The arrows drop from the plate to two doors, because the how is a free choice the plate never makes. On the doors the price tags already differ, and the two-prices preview is pinned for the rest of the book. The array future reads access(i) in $O(1)$ but pays $O(n)$ for a head insert, since every berth shifts. The linked future walks $O(n)$ couplings to reach position i but re-couples only two links, $O(1)$, to insert at the head. Now notice what the plate itself promises about speed: nothing, at any price.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Mistaking the door for the plate',
    text: 'The classic beginner error is to say “an array is a list”, or worse, “a list is an array”. The truth has a direction. An array is ONE door behind the List plate. A linked list is ANOTHER door. The second error follows the first — believing that the contract promises speed. It does not. The verbs promise behaviour only. Any timing claim belongs to a cost table such as Lesson 1.3’s, never to the plate. Keep the vocabulary disciplined, and the rest of the book stays honest.',
  },
  {
    kind: 'para',
    text: 'The lesson now walks the platform itself. First come the three contracts in service order — the buffet coach’s plate dispenser, the Ambavane tea-stall line, and the manifest. Each gets its census, its promises, and a fully walked illustration. Then one of them, the List, goes through its two doors. And the chapter’s map is unrolled: nine structures, each a contract waiting to be priced. Walk it slowly — every later chapter stands on this platform.',
  },
]

function ds12StackQueueSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const plate = (y: number, label: string, fill: string): string =>
    `<rect x="140" y="${y}" width="128" height="22" rx="11" fill="${fill}"/>` +
    `<text x="204" y="${y + 15}" ${font} font-size="12" fill="#ffffff" text-anchor="middle">${label}</text>`
  const verbChip = (x: number, y: number, label: string): string => {
    const w = label.length * 6.4 + 18
    return (
      `<rect x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="28" rx="14" fill="#2563eb"/>` +
      `<text x="${(x + w / 2).toFixed(1)}" y="${y + 18}" ${font} font-size="12" fill="#ffffff" text-anchor="middle">${label}</text>`
    )
  }
  const chipsRow = (labels: string[], x0: number, y: number): string => {
    let x = x0
    return labels
      .map((l) => {
        const chip = verbChip(x, y, l)
        x += l.length * 6.4 + 18 + 10
        return chip
      })
      .join('')
  }
  const servedChip = (x: number, label: string, fill: string): string =>
    `<rect x="${x}" y="302" width="52" height="28" rx="14" fill="${fill}"/>` +
    `<text x="${x + 26}" y="320" ${font} font-size="12" fill="#ffffff" text-anchor="middle">${label}</text>`
  const personChip = (x: number, name: string, dashed: boolean): string => {
    const rect = dashed
      ? `<rect x="${x}" y="108" width="52" height="30" rx="6" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 3"/>`
      : `<rect x="${x}" y="108" width="52" height="30" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    const ink = dashed ? '#64748b' : '#1e293b'
    return (
      rect +
      `<text x="${x + 26}" y="127" ${font} font-size="12" fill="${ink}" text-anchor="middle">${name}</text>` +
      (dashed ? `<line x1="${x + 3}" y1="111" x2="${x + 49}" y2="135" stroke="#dc2626" stroke-width="1.5"/>` : '')
    )
  }
  return `<svg viewBox="0 0 760 404" role="img" aria-label="The stack and the queue side by side: the buffet plate dispenser with thali-1 through thali-4 where push lands on the top and pop serves thali-4 first, and the tea-stall line where Anaya, Bhaskar, Chinmay, Divya enqueue, Anaya is served first, and front reads Bhaskar with length 3.">
  <defs>
    <marker id="ds12sq-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#334155"/></marker>
  </defs>
  <line x1="380" y1="36" x2="380" y2="394" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>
  <text x="204" y="26" ${font} font-size="14" font-weight="600" fill="#1e293b" text-anchor="middle">THE STACK — the buffet plate dispenser</text>
  <text x="204" y="44" ${font} font-size="12" fill="#64748b" text-anchor="middle">LIFO · last-in plate serves first</text>
  <path d="M 124 88 L 124 258 L 284 258 L 284 88" fill="none" stroke="#334155" stroke-width="1.5"/>
  ${plate(228, 'thali-1', '#2563eb')}
  ${plate(202, 'thali-2', '#2563eb')}
  ${plate(176, 'thali-3', '#2563eb')}
  ${plate(150, 'thali-4', '#d97706')}
  <text x="150" y="78" ${font} font-size="12" fill="#1e293b" text-anchor="end">push(x)</text>
  <line x1="158" y1="58" x2="158" y2="144" stroke="#334155" stroke-width="1.5" marker-end="url(#ds12sq-ink)"/>
  <text x="258" y="78" ${font} font-size="12" fill="#1e293b">pop()</text>
  <line x1="250" y1="144" x2="250" y2="58" stroke="#334155" stroke-width="1.5" marker-end="url(#ds12sq-ink)"/>
  <text x="290" y="165" ${font} font-size="12" fill="#dc2626">← the top</text>
  <text x="124" y="292" ${font} font-size="12" fill="#64748b">pop four — the served order:</text>
  ${servedChip(124, 't4', '#d97706')}
  ${servedChip(184, 't3', '#334155')}
  ${servedChip(244, 't2', '#334155')}
  ${servedChip(304, 't1', '#334155')}
  <text x="44" y="352" ${font} font-size="12" fill="#64748b">the contract — 4 verbs</text>
  ${chipsRow(['push(x)', 'pop()', 'peek()', 'isEmpty()'], 44, 362)}
  <text x="556" y="26" ${font} font-size="14" font-weight="600" fill="#1e293b" text-anchor="middle">THE QUEUE — the Ambavane tea stall</text>
  <text x="556" y="44" ${font} font-size="12" fill="#64748b" text-anchor="middle">FIFO · first in, first served</text>
  <rect x="396" y="96" width="64" height="60" rx="6" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.5"/>
  <text x="428" y="120" ${font} font-size="12" fill="#1e293b" text-anchor="middle">tea</text>
  <text x="428" y="136" ${font} font-size="12" fill="#1e293b" text-anchor="middle">window</text>
  ${personChip(486, 'Anaya', true)}
  ${personChip(546, 'Bhaskar', false)}
  ${personChip(606, 'Chinmay', false)}
  ${personChip(666, 'Divya', false)}
  <line x1="484" y1="123" x2="466" y2="123" stroke="#334155" stroke-width="1.5" marker-end="url(#ds12sq-ink)"/>
  <line x1="748" y1="123" x2="724" y2="123" stroke="#334155" stroke-width="1.5" marker-end="url(#ds12sq-ink)"/>
  <text x="724" y="102" ${font} font-size="12" fill="#64748b" text-anchor="end">enqueue(x) joins the back</text>
  <text x="572" y="154" ${font} font-size="12" fill="#059669" text-anchor="middle">front reads Bhaskar</text>
  <text x="396" y="180" ${font} font-size="12" fill="#1e293b">dequeue() serves Anaya — first in, first served</text>
  <text x="396" y="204" ${font} font-size="12" fill="#334155">the line after: Bhaskar · Chinmay · Divya — length 3</text>
  <text x="400" y="352" ${font} font-size="12" fill="#64748b">the contract — 4 verbs</text>
  ${chipsRow(['enqueue(x)', 'dequeue()', 'front()', 'isEmpty()'], 400, 362)}
</svg>`
}

export const blocks12b: Block[] = [
  { kind: 'heading', text: 'Three Contracts on the Platform' },
  {
    kind: 'para',
    text: 'Contracts are easiest to read on hardware you can touch, and the Amba Valley Railway conveniently runs three of them on every service. The buffet coach keeps its thalis in a spring-loaded dispenser. The platform tea stall keeps its travellers in a line. The guard keeps the day’s passengers in a manifest. Each is a contract in the wild — a fixed list of verbs, and a representation nobody at the counter ever sees. This section walks all three, in the order a traveller meets them. The walk total is pinned: 5 verbs for the List, 4 for the Stack, 4 for the Queue — 13 verbs on the whole platform.',
  },
  { kind: 'heading', text: 'The stack — the buffet coach’s plate dispenser' },
  {
    kind: 'para',
    text: 'The buffet coach of the 8:05 service carries a steel dispenser, loaded before departure with steel thalis. Watch it work. The attendant presses a fresh thali onto the top. The spring below takes the weight. The counter flips the whole column up, so exactly one plate — the top one — is ever within reach. Passengers never see the bottom of the column, and never need to. When a passenger is served, the attendant takes the top thali, and the spring raises the next one into reach. That is the entire machine. And it is already a contract.',
  },
  {
    kind: 'para',
    text: 'The census is pinned at four verbs — push(x), pop(), peek() and isEmpty() — and each promise is worth stating in full. push(x) makes x the new top. Nothing deeper is disturbed. pop() removes the top and hands it back — the only verb that serves. peek() reads the top without removing it. It is the honest way to ask “who is next?”. And isEmpty() reports true exactly when no thali remains. Now notice what the census does NOT contain. No verb reaches the middle. No verb reads the bottom. No verb mentions a spring, a column or a shelf.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the plate dispenser',
    steps: [
      'Take the dispenser empty before the 8:05 service. isEmpty reports true, and no thali is reachable.',
      'So, the attendant pushes thali-1, then thali-2, then thali-3, then thali-4. Each push lands on the top. The column reads thali-1 at the bottom and thali-4 on the top.',
      'Now, pop four times in a row. The first pop hands thali-4. The second thali-3. The third thali-2. The last thali-1.',
      'Check the order pushed against the order served: pushed 1, 2, 3, 4 — served 4, 3, 2, 1. The served order is exactly the pushed order reversed.',
      'Hence the dispenser is last-in, first-out: the last thali in is the first thali out. After the fourth pop, isEmpty reports true again.',
    ],
    answer: 'The pop order is thali-4, thali-3, thali-2, thali-1 — the last-in plate serves first.',
  },
  {
    kind: 'para',
    text: 'The walked illustration earns the contract its name: last-in, first-out — **LIFO**. Say the two orders aloud. The order pushed was thali-1, thali-2, thali-3, thali-4. The order served was thali-4, thali-3, thali-2, thali-1. The served order is exactly the pushed order reversed. Is that a quirk of our four thalis? No — it is the contract. A stack hands back any sequence in reverse, because only the top is ever reachable. The name LIFO is a promise about behaviour, not a description of machinery. An implementer may keep the dispenser with berths, with coupled pages, or with a spring and a column of steel — chapter 4 prices those doors. But every door must serve the last-in thali first.',
  },
  {
    kind: 'para',
    text: 'Pause on how little the four verbs reveal. Nothing in push, pop, peek or isEmpty says how many thalis fit. Nothing says where they sit while stacked. Nothing says what happens inside the spring. Can a client ask for the third thali from the top? No. The contract has no such verb. Refusing to promise it is a design decision, not an omission. The hiding is doing real work here. Because the client sees only the top, the implementer is free to re-organise everything below it at any time.',
  },
  { kind: 'heading', text: 'The queue — the Ambavane tea-stall line' },
  {
    kind: 'para',
    text: 'At 8:05 the train reaches Ambavane, and four travellers walk straight to the tea-stall window at the head of the platform. A line forms by itself, the way lines do. The window serves it from the front. New arrivals join at the back. The served traveller leaves from the front. Nobody questions the arrangement, because the arrangement IS the fairness. The line, like the dispenser, is a contract everyone on the platform can state — without ever seeing a ledger.',
  },
  {
    kind: 'para',
    text: 'The census is pinned at four verbs again — enqueue(x), dequeue(), front() and isEmpty() — with promises stated in the line’s own vocabulary. enqueue(x) puts x at the back of the line. dequeue() serves the traveller at the front and removes them from the line. front() reads who stands at the front without serving anyone — the window’s “next, please”. And isEmpty() reports true exactly when nobody waits. Four verbs, four promises, and not one word about how the line is kept.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the tea-stall line',
    steps: [
      'Take the window empty when the 8:05 pulls in. isEmpty reports true, and nobody is in line.',
      'So, the travellers enqueue in arrival order: Anaya first, then Bhaskar, then Chinmay, then Divya. The line reads Anaya · Bhaskar · Chinmay · Divya, with Anaya at the front.',
      'Now, the window opens and dequeue serves the front: Anaya is served. The first traveller in is the first traveller out.',
      'Check the line that remains: Bhaskar · Chinmay · Divya. So front now reads Bhaskar, the length is 3, and isEmpty reports false.',
      'Hence the line is first-in, first-out: arrival order and service order are the same order. The pinned witness after one dequeue: front reads Bhaskar, length 3.',
    ],
    answer: 'Anaya is served first; the line then reads Bhaskar · Chinmay · Divya — front reads Bhaskar, length 3.',
  },
  {
    kind: 'table',
    caption: 'Table 2. The tea-stall ledger — every operation named, the line after each step, and what the window reports. Read it top to bottom: it is the whole walk, written down.',
    head: ['Step', 'Operation', 'The line after', 'What the window reports'],
    rows: [
      ['1', 'enqueue(Anaya)', 'Anaya', 'length 1'],
      ['2', 'enqueue(Bhaskar)', 'Anaya · Bhaskar', 'length 2'],
      ['3', 'enqueue(Chinmay)', 'Anaya · Bhaskar · Chinmay', 'length 3'],
      ['4', 'enqueue(Divya)', 'Anaya · Bhaskar · Chinmay · Divya', 'length 4 · front reads Anaya'],
      ['5', 'dequeue()', 'Bhaskar · Chinmay · Divya', 'served Anaya · front reads Bhaskar · length 3'],
      ['6', 'front()', 'Bhaskar · Chinmay · Divya', 'reads Bhaskar · serves nobody · length 3'],
    ],
  },
  {
    kind: 'para',
    text: 'The walked illustration names this contract too: first-in, first-out — **FIFO**. The four travellers enqueued in arrival order — Anaya, then Bhaskar, then Chinmay, then Divya. The first service went to Anaya, the first arrival. The line that remains reads Bhaskar · Chinmay · Divya, so front reports Bhaskar and the length stands at 3. Under FIFO, service order equals arrival order — always, for every future door that keeps the contract. That is why the line is the fair container. No later arrival can be served before an earlier one. And the longest anyone waits is bounded by the whole line ahead of them. Fairness is a behavioural promise. Nothing about it names a machine.',
  },
  {
    kind: 'para',
    text: 'As with the stack, the four verbs keep the machinery invisible. Nothing in the census says whether the line is recorded in a circle of berths that wraps around, or in a chain of coupled pages, or on paper tickets clipped together. Chapter 4 will price both doors for this contract and find the prices equal. But that is a cost-table fact, not a contract fact. The contract itself promises only the line, the front, the back and the emptiness test.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'stack', def: 'the LIFO service contract — push(x), pop(), peek(), isEmpty(). Only the top is reachable, like the thali dispenser.' },
      { term: 'LIFO', def: 'last-in, first-out — the served order is the arrival order reversed. The stack’s behavioural promise.' },
      { term: 'queue', def: 'the FIFO service contract — enqueue(x), dequeue(), front(), isEmpty(). The back joins; the front is served, like the tea-stall line.' },
      { term: 'FIFO', def: 'first-in, first-out — service order equals arrival order. The queue’s behavioural promise.' },
      { term: 'peek', def: 'the stack verb that reads the top without removing it — the honest way to ask who is next.' },
      { term: 'front', def: 'the queue verb that reads the head of the line without serving; after Anaya is served it reads Bhaskar.' },
    ],
  },
  {
    kind: 'figure',
    caption: 'The two service contracts side by side. Left: the buffet dispenser — one opening, the top, where push lands and pop serves, with the served order t4 · t3 · t2 · t1 beneath. Right: the Ambavane tea-stall line — a through-line where enqueue joins the back and dequeue serves the front; after Anaya is served, front reads Bhaskar and the length is 3. One gate reverses. Two gates preserve.',
    svg: ds12StackQueueSvg(),
  },
  {
    kind: 'para',
    text: 'Read the two panels as one lesson in shape. The dispenser has a single opening — the top. Both moving verbs, push and pop, use that same opening. That is why the order reverses. The tea-stall line is a through-route with two openings — enqueue enters at the back, dequeue leaves from the front. The two openings are why the order is preserved. The served-order chips under the dispenser (t4, t3, t2, t1) and the remaining line under the window (Bhaskar · Chinmay · Divya, length 3) are the two pinned walks, drawn where they belong. One gate reverses. Two gates preserve. That single geometric difference is the whole behavioural distance between LIFO and FIFO.',
  },
  { kind: 'heading', text: 'The list — the manifest’s five verbs' },
  {
    kind: 'para',
    text: 'The third contract on the platform is the largest, and the guard carries it: the manifest. Its census is the five verbs of Table 1 — access(i), insert(i, x), delete(i), search(x) and length(). It is the positional contract: it promises operations over ANY position, not just an end. The stack exposes one place — the top. The queue exposes two — the front and the back. The List exposes all fifteen positions of the roster equally. That generosity is exactly why it is the hardest contract to keep cheaply. And it is why the List alone gets the two-doors treatment in the next section.',
  },
  {
    kind: 'para',
    text: 'In the guard’s working day the five verbs are unglamorous and constant. access(9) is the berth read that settles a boarding dispute. length() is the headcount — 15 on the 8:05 roster — that decides whether anyone is left to find. search(x) is the Lesson 1.1 walk, linear or binary depending on the ledger’s organisation. insert(i, x) is the re-marshalling that the absent walk rehearsed, seating a new booking into the gap it found between Indrayani’s 45905 and Jayant’s 46546. delete(i) is the cancellation — the one verb Lesson 1.1 never performed in public. All five were present all along. The contract was merely unnamed.',
  },
  {
    kind: 'para',
    text: 'There is a deep pattern in the three censuses, and it deserves a moment of wonder. The Stack and the Queue are what a List becomes when the contract deliberately shrinks. Instead of five verbs over any position, four verbs over the ends only — the top for the stack, the front and the back for the queue. Does shrinking the promise make a contract poorer? No. It makes it easier to keep, and cheaper in more ways. The next callout states the law. The rest of the book keeps confirming it.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The smaller the contract, the more ways to keep it',
    text: 'A contract that promises only its top can be kept by berths, by pages, or by a spring-loaded column. Everything below the top is the implementer’s free country — chapter 4 will price those doors side by side. The List’s five verbs, promising every position, constrain the machinery far more: the two futures split the bill, and the split is the whole subject of the next section. Small promise, many doors. Big promise, few doors. That trade is the first law of structure design.',
  },
  {
    kind: 'para',
    text: 'One contract, then, remains to be opened: the List. Its plate hangs above two canonical doors. And the price tags on those doors are not the same — which is not a scandal but the entire engineering discipline of this book. The next section prices the two futures honestly. The section after that unrolls the map of nine structures that the whole book will price, one chapter at a time.',
  },
]

function ds12OpCensusSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const chip = (x: number, y: number, label: string): string => {
    const w = label.length * 6.0 + 14
    return (
      `<rect x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="28" rx="14" fill="#2563eb"/>` +
      `<text x="${(x + w / 2).toFixed(1)}" y="${y + 18}" ${font} font-size="12" fill="#ffffff" text-anchor="middle">${label}</text>`
    )
  }
  const chipRow = (labels: string[], y: number): string => {
    let x = 168
    return labels
      .map((l) => {
        const c = chip(x, y, l)
        x += l.length * 6.0 + 14 + 8
        return c
      })
      .join('')
  }
  const namePlate = (y: number, name: string, count: string): string =>
    `<rect x="36" y="${y}" width="120" height="40" rx="8" fill="#1e293b"/>` +
    `<text x="96" y="${y + 17}" ${font} font-size="13" font-weight="600" fill="#ffffff" text-anchor="middle">${name}</text>` +
    `<text x="96" y="${y + 33}" ${font} font-size="12" fill="#ffffff" text-anchor="middle">${count}</text>`
  return `<svg viewBox="0 0 720 322" role="img" aria-label="The operations census plate: the List with five verbs, the Stack with four verbs and the Queue with four verbs, each row with its chips and its one-line promise — 13 verbs in all.">
  <text x="360" y="24" ${font} font-size="14" font-weight="600" fill="#1e293b" text-anchor="middle">The operations census — three contracts, 13 verbs</text>
  ${namePlate(52, 'LIST', '5 verbs')}
  ${chipRow(['access(i)', 'insert(i, x)', 'delete(i)', 'search(x)', 'length()'], 58)}
  <text x="168" y="104" ${font} font-size="12" fill="#64748b">the promise: position i is yours — seat, remove, find, count</text>
  <line x1="36" y1="124" x2="684" y2="124" stroke="#e2e8f0" stroke-width="2"/>
  ${namePlate(140, 'STACK', '4 verbs')}
  ${chipRow(['push(x)', 'pop()', 'peek()', 'isEmpty()'], 146)}
  <text x="168" y="192" ${font} font-size="12" fill="#64748b">the promise: the last thali pushed is the first thali served</text>
  <line x1="36" y1="212" x2="684" y2="212" stroke="#e2e8f0" stroke-width="2"/>
  ${namePlate(228, 'QUEUE', '4 verbs')}
  ${chipRow(['enqueue(x)', 'dequeue()', 'front()', 'isEmpty()'], 234)}
  <text x="168" y="280" ${font} font-size="12" fill="#64748b">the promise: the first traveller in is the first traveller served</text>
  <text x="360" y="306" ${font} font-size="12" fill="#334155" text-anchor="middle">5 + 4 + 4 = 13 verbs across the three contracts — none of them names a representation</text>
</svg>`
}

function ds12SwapSurvivalSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const cell = (cx: number, n: number): string =>
    `<rect x="${cx}" y="190" width="22" height="22" rx="3" fill="none" stroke="#2563eb" stroke-width="1.5"/>` +
    `<text x="${cx + 11}" y="205" ${font} font-size="12" fill="#1e293b" text-anchor="middle">${n}</text>`
  const node = (nx: number, label: string): string =>
    `<rect x="${nx}" y="190" width="40" height="24" rx="4" fill="none" stroke="#7c3aed" stroke-width="1.5"/>` +
    `<text x="${nx + 20}" y="206" ${font} font-size="12" fill="#1e293b" text-anchor="middle">${label}</text>`
  return `<svg viewBox="0 0 720 330" role="img" aria-label="The swap-survival panel: one unchanged client call, manifest access of position 9 returning Indrayani, above two doors — the array future pricing the read O(1) by berth arithmetic, and the linked future pricing it O(n) by walking 9 couplings.">
  <defs>
    <marker id="ds12ss-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#334155"/></marker>
    <marker id="ds12ss-acc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed"/></marker>
  </defs>
  <rect x="140" y="36" width="440" height="48" rx="10" fill="#1e293b"/>
  <text x="360" y="55" ${font} font-size="13" font-weight="600" fill="#ffffff" text-anchor="middle">CLIENT CODE — the guard’s call</text>
  <text x="360" y="72" ${font} font-size="12" fill="#ffffff" text-anchor="middle">manifest.access(9) → Indrayani</text>
  <line x1="300" y1="84" x2="300" y2="126" stroke="#334155" stroke-width="1.5" marker-end="url(#ds12ss-ink)"/>
  <line x1="420" y1="84" x2="420" y2="126" stroke="#334155" stroke-width="1.5" marker-end="url(#ds12ss-ink)"/>
  <rect x="60" y="130" width="280" height="150" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
  <rect x="76" y="144" width="248" height="26" rx="6" fill="#2563eb"/>
  <text x="200" y="161" ${font} font-size="12" fill="#ffffff" text-anchor="middle">DOOR A · the array future</text>
  ${cell(137, 1)}${cell(163, 2)}${cell(189, 3)}${cell(215, 4)}${cell(241, 5)}
  <text x="200" y="234" ${font} font-size="12" fill="#64748b" text-anchor="middle">berth arithmetic — base + 9</text>
  <rect x="110" y="248" width="180" height="24" rx="12" fill="#059669"/>
  <text x="200" y="264" ${font} font-size="12" fill="#ffffff" text-anchor="middle">access(9) → O(1)</text>
  <rect x="380" y="130" width="280" height="150" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
  <rect x="396" y="144" width="248" height="26" rx="6" fill="#7c3aed"/>
  <text x="520" y="161" ${font} font-size="12" fill="#ffffff" text-anchor="middle">DOOR B · the linked future</text>
  <text x="450" y="184" ${font} font-size="12" fill="#64748b" text-anchor="middle">head</text>
  ${node(430, 'p1')}${node(500, 'p2')}${node(570, 'p3')}
  <line x1="471" y1="202" x2="497" y2="202" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#ds12ss-acc)"/>
  <line x1="541" y1="202" x2="567" y2="202" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#ds12ss-acc)"/>
  <text x="520" y="234" ${font} font-size="12" fill="#64748b" text-anchor="middle">walk 9 couplings from the head</text>
  <rect x="430" y="248" width="180" height="24" rx="12" fill="#d97706"/>
  <text x="520" y="264" ${font} font-size="12" fill="#ffffff" text-anchor="middle">access(9) → O(n)</text>
  <path d="M 344 190 C 356 174, 364 174, 376 190" fill="none" stroke="#334155" stroke-width="1.5" marker-end="url(#ds12ss-ink)"/>
  <path d="M 376 226 C 364 242, 356 242, 344 226" fill="none" stroke="#334155" stroke-width="1.5" marker-end="url(#ds12ss-ink)"/>
  <text x="360" y="300" ${font} font-size="12" fill="#334155" text-anchor="middle">overnight the railway swaps the door — the call above does not change</text>
  <text x="360" y="318" ${font} font-size="13" font-weight="600" fill="#1e293b" text-anchor="middle">same call · same answer · only the price tag moves — O(1) → O(n)</text>
</svg>`
}

export const blocks12c: Block[] = [
  { kind: 'heading', text: 'The Contract Is Not the Implementation' },
  {
    kind: 'para',
    text: 'Sooner or later the door has to open. A contract that never mentioned storage would be useless if no one ever had to choose storage. But someone always does. The implementer wakes up on the morning the manifest is first built and must pick a way to keep the five verbs. The List contract itself is silent on the choice. That silence is deliberate — the choice must stay free to be reversed later. What breaks the silence is not the contract but the price tag. This section reads both price tags honestly.',
  },
  {
    kind: 'para',
    text: 'The array future keeps the roster as one long coach with the berths side by side. Its gift is arithmetic. Berth i of a coach sits at offset base + i. So access(i) is one address sum — the position is computed, not searched. That is the $O(1)$ read of the two-prices preview. Its bill is moving day. A head insert must make berth 1 free, so every existing berth slides one slot to the right. On the 15-passenger roster that is 15 shifts for the single verb insert(1, x) — $O(n)$ work, since in the worst case every one of the n berths moves. Cheap reads, expensive front-door edits. That is the array future’s honest character.',
  },
  {
    kind: 'para',
    text: 'The linked future keeps the roster as separate pages coupled by links, with a single head pointer marking position 1. Its bill is the walk. The only way to reach position i is to follow couplings from the head, one hop per page. So access(9) — the berth that holds Indrayani — is a walk of 9 couplings, $O(n)$ in general. Its gift is surgery. A head insert builds one new head page and re-couples two links, and the 15 existing pages never move at all — $O(1)$, pinned in the preview. Expensive reads, cheap front-door edits. The exact mirror of the array future. And notice: both futures are honest keepers of all five verbs. Neither breaks the contract. They only bill it differently.',
  },
  {
    kind: 'table',
    caption: 'Table 3. The two-prices preview — the same List verbs under two futures. Neither door wins both rows. The operation mix, not the slogan, picks the door.',
    head: ['List verb', 'Array future — berths side by side', 'Linked future — pages coupled by links'],
    rows: [
      ['access(i)', '$O(1)$ — berth i computed at base + i', '$O(n)$ — walk i couplings from the head'],
      ['insert(1, x) at the head', '$O(n)$ — every berth shifts one slot', '$O(1)$ — re-couple two links, nothing moves'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the table the way an engineer reads it: row by row, with the client’s workload in hand. The same verb sits in both columns with two different price tags. Nothing in the contract arbitrates between them — the contract cannot, because it never mentions machinery. This is the pinned witness that one contract can have two implementations, and therefore two price tags. The honest cost table is the difference an engineer buys. When someone says “the List is fast”, the sentence is not even wrong. A List verb is fast or slow only once a door has been chosen.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Price one head insert on the 15-passenger roster',
    steps: [
      'Take the 15-passenger roster of the 8:05 service. The manifest holds 15 travellers in positions 1 through 15.',
      'So, under the array future a head insert must free berth 1 first. All 15 berths slide one slot. That is 15 shifts for the single verb insert(1, x).',
      'Now, under the linked future the same verb builds one new head page and re-couples two links. The 15 existing pages never move.',
      'Check the read side too. Reaching position 9, where Indrayani sits, is one address sum at base + 9 in the array future. In the linked future it is a walk of 9 couplings.',
      'Hence neither door wins both rows. The array door buys the read and pays the insert. The linked door buys the insert and pays the read. The choice belongs to the operation mix, never to the slogan.',
    ],
    answer: 'Array future: 15 shifts for the head insert, base + 9 for the read. Linked future: 2 links re-coupled for the insert, 9 couplings walked for the read.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The book’s spine — every chapter prices one honest table',
    text: 'This book’s standing promise can now be stated in full. Every later chapter takes one contract, opens its doors, and prints the cost of each verb on each door in one table. Chapter 2 for arrays. Chapter 3 for linked lists. Chapter 4 for stacks and queues. And onward through the nine structures. The pricing vocabulary itself — $O(1)$, $O(\\log n)$, $O(n)$, $O(n \\log n)$, $O(n^2)$ — is borrowed briefly from the Algorithms book, which owns the analysis craft: recurrences, the master method, lower bounds. The boundary is named and kept. Complexity is borrowed. The structures and their tables are ours.',
  },
  {
    kind: 'para',
    text: 'The doorstep deserves its own sentence, because the whole book stands on it. Chapter 2 crosses into the array future and derives the berth arithmetic from first principles. Chapter 3 crosses into the linked future and learns to re-couple links without breaking the chain. Chapter 4 returns to the platform and prices the dispenser and the tea stall on both futures. Every chapter after that opens one more row of the structure census, priced on the same honest grid.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The empty question — “which structure is better?”',
    text: 'Asked without an operation mix, the question has no answer — and examiners know it. The array future is not “better”. It wins the read and loses the head insert. The linked future does the reverse. The honest form of the question is always: which verbs, how often, and where? Then the cost table decides, not taste. Every structure choice in this book is argued exactly that way.',
  },
  { kind: 'heading', text: 'The Structure Census — the Book’s Map' },
  {
    kind: 'para',
    text: 'With the contract idea in hand, the whole book can be announced in one breath. Nine structures lie ahead. Each is best introduced the way this lesson introduced the List: by its contract, in one line, before any machinery is discussed. The array is indexing. The linked list is coupling. The stack is LIFO. The queue is FIFO. Four of the nine are already on the platform you know. The table below is the map, and each row is a chapter that prices it.',
  },
  {
    kind: 'table',
    caption: 'Table 4. The structure census — nine structures, each named by its contract in one line, each priced in its chapter. This table is the map of the whole book.',
    head: ['Structure', 'Its contract in one line', 'Priced in'],
    rows: [
      ['array', 'indexing — position i is computed, not searched', 'chapter 2'],
      ['linked list', 'coupling — order lives in the links between pages', 'chapter 3'],
      ['stack', 'LIFO — the last in is the first out', 'chapter 4'],
      ['queue', 'FIFO — the first in is the first out', 'chapter 4'],
      ['tree', 'hierarchy — one parent above, order beneath', 'chapter 5'],
      ['heap', 'priority — the most urgent key serves first', 'chapter 6'],
      ['hash table', 'keying — a key finds its record directly', 'chapter 7'],
      ['graph', 'adjacency — neighbours kept by relation', 'chapter 8'],
      ['disjoint set', 'membership — same set or different sets', 'chapter 8'],
    ],
  },
  {
    kind: 'para',
    text: 'Three honest boundaries keep the census truthful. The balanced search trees with guaranteed logarithmic prices — the red-black trees — are algorithmic machinery. They live in the Algorithms book. Chapter 5 grows the plain search trees and cross-references there, rather than duplicating them. The disk-scale cousins, the B+ trees, grow in Database Management Systems, cross-referenced where chapter 5 asks which search trees must survive a crash. Graph theory and set theory as mathematics belong to the Mathematics shelf’s Discrete Mathematics, cross-referenced at chapter 8 rather than re-taught. Each boundary is a courtesy to the neighbouring shelf, not a hole in this book. The contracts are priced here. The theory that rides them is visited by name.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE S4 lens — the roster this chapter opens',
    text: 'The GATE CSE Section 4 syllabus line “Programming and Data Structures” names its roster explicitly: arrays, stacks, queues, linked lists, trees, BSTs and heaps — seven families. Chapters 2 through 6 of this book open exactly that roster, family for family. Arrays in chapter 2. Linked lists in chapter 3. Stacks and queues in chapter 4. Trees and BSTs in chapter 5. Heaps in chapter 6. The BST is the tree’s searching door — the ordered search contract grown on hierarchy — and chapter 5 prices it with its cousins. This chapter’s census is the map of the exam’s territory. The later chapters are the territory itself.',
  },
  {
    kind: 'para',
    text: 'What does the census buy you? Orientation — and orientation is worth real marks. When a question names a structure — “a priority queue is implemented as…” — you already know the contract (priority: the most urgent key serves first) before any implementation is named. And you know which chapter priced the doors. Read the table once more before moving on. The rest of the book is those nine rows, opened one at a time.',
  },
  { kind: 'heading', text: 'Why Contracts Travel' },
  {
    kind: 'para',
    text: 'Close the lesson where the railway does: overnight. The array future is retired. The linked future is installed behind the List plate. By morning, the guard’s code — manifest.access(9) — has not changed by one character, because it names only a verb and a position. The answer has not changed either: position 9 still holds Indrayani. The roster did not change, only its storage. What moved is the price. A read that cost one address sum at base + 9 now costs a walk of 9 couplings. So $O(1)$ became $O(n)$ for that verb on that day. The contract travelled intact across the swap. Only the bill moved.',
  },
  {
    kind: 'para',
    text: 'The same discipline runs the whole platform. The tea-stall counter is never rebuilt when the coach behind it is re-coupled. The board above the window is the contract, and the travellers in line never learn the ledger’s format. Client code written against verbs survives implementation swaps. That is the entire engineering payoff of abstraction — and it is why this book can discuss implementations so aggressively without ever confusing them with contracts. The guard does not care which door holds the manifest. The railway cares, and the cost table is where the railway argues.',
  },
  {
    kind: 'para',
    text: 'The ADT is also what makes Lesson 1.1’s question askable per structure. “What does organisation cost, and what does it buy?” began as a question about one manifest. Stated in contract language it becomes the book’s method. For each of the nine contracts, for each of its verbs, on each of its doors: what is the honest price? The concept map is now four stations long. Brute force gave way to organisation. Organisation was pinned by the contract. The contract is priced by the cost table. And the nine structures are what get priced. This lesson was the third station. The fourth is Lesson 1.3.',
  },
  {
    kind: 'para',
    text: 'Lesson 1.3 builds the price vocabulary itself, and it will reuse every witness this chapter has banked. The 60-passenger Diwali Special that costs 60 probes to read linearly and 6 to search in binary. The 1,200-passenger Mela Special that costs 1,200 and 11. The full register from $O(1)$ through $O(n^2)$. The contracts you can already state — five verbs, four verbs, four verbs — are about to be priced on one borrowed but honest vocabulary. Bring the census table with you. Every later chapter assumes it.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'An abstract data type is best defined as —',
        options: [
          'a named set of operations together with the representation that backs them, published for clients to inspect',
          'a named set of operations whose representation is deliberately hidden — the what promised, the how never promised',
          'a memory layout that clients may read directly, so that they can cache results safely',
          'a promise of the exact running time of every operation on the railway’s current hardware',
          'a set of values with no operations, since operations belong to the implementation',
        ],
        answer: 1,
        explain:
          'Option 1 is the census definition. An ADT names its operations — the what — and withholds its representation on purpose. The how is never promised. Option 0 fails on its second half: publishing the representation for clients to inspect is exactly what an ADT refuses. A client who depends on the representation loses the freedom to swap it. Option 2 fails the same way from the other side. A memory layout IS a representation, and letting clients read it directly couples them to one door. Option 3 fails because timing is the cost table’s business, not the plate’s. A contract promises behaviour, and Lesson 1.3 owns the pricing vocabulary. Option 4 inverts the definition: values with no verbs is not a contract at all. The operations are precisely what makes a data type usable.',
      },
      {
        q: 'The buffet dispenser holds thali-1, thali-2, thali-3 and thali-4, pushed in that order. The attendant pops twice, then peeks. What does peek read?',
        options: ['thali-4', 'thali-1', 'thali-3', 'thali-2', 'nothing — the dispenser is empty, so peek reports an error'],
        answer: 3,
        explain:
          'Option 3 is right. The two pops hand out the top two thalis in reverse order — thali-4 first, then thali-3. That leaves thali-2 as the new top. And peek reads the top without removing it: thali-2. Option 0 mistakes the first pop: thali-4 has already been served by the time peek runs. Option 1 names the bottom thali, which is reachable only after a third pop empties everything above it. Option 2 names the second pop, thali-3, which has also already left. Option 4 miscounts the state: two pops from four thalis leave two thalis in the column. So isEmpty reports false, and peek has a perfectly good answer to give.',
      },
      {
        q: 'At the Ambavane tea-stall window, Anaya, Bhaskar, Chinmay and Divya enqueue in that order. The window then dequeues once. Who stands at the front, and how long is the line?',
        options: [
          'Bhaskar, and the line holds 3 travellers',
          'Anaya, and the line holds 4 travellers',
          'Chinmay, and the line holds 2 travellers',
          'Divya, and the line holds 3 travellers',
          'Bhaskar, and the line holds 4 travellers',
        ],
        answer: 0,
        explain:
          'Option 0 is the pinned witness. Under FIFO the first arrival is served first, so the single dequeue serves Anaya. The line then reads Bhaskar · Chinmay · Divya. Front reports Bhaskar, and the length is 3. Option 1 keeps Anaya at the front, but Anaya has just been served and left. Front never reports a traveller who is gone, and the length dropped from 4. Option 2 describes the line one dequeue later: after a SECOND dequeue Chinmay would stand at the front with length 2. But only one dequeue has run. Option 3 sends Divya to the front, but Divya is last in line and reaches the front only after three dequeues. Option 4 gets the front right but the length wrong — the served traveller is no longer counted in the line.',
      },
      {
        q: 'On the 1,200-passenger Mela Special the guard reads one manifest position for every boarding check — 1,200 accesses in all — and inserts exactly one new head passenger at Hadshi. Which future should the railway buy for that day, and why?',
        options: [
          'the linked future, because the single head insert dominates the day’s work',
          'the array future, because it is cheaper on every operation without exception',
          'the linked future, because walking couplings is faster than berth arithmetic',
          'either future, because both keep the List contract, so the day costs the same',
          'the array future, because 1,200 accesses at $O(1)$ dwarf one head insert at $O(n)$',
        ],
        answer: 4,
        explain:
          'Option 4 is right, because the operation mix decides — not the slogan. The day’s work is 1,200 accesses and one head insert. The array door pays $O(1)$ per access plus $O(n)$ once. The linked door pays $O(n)$ per access — a walk from the head at every boarding check — plus $O(1)$ once. The 1,200 cheap reads dwarf the single expensive insert, so the array door wins the day. Option 0 inverts the mix: one insert cannot dominate 1,200 accesses. Option 1 overreaches: the array door is not cheaper on every operation — its head insert costs $O(n)$, every berth shifting. Option 2 reverses the mechanics: berth arithmetic is the constant-time side, and coupling walks are the linear side. Option 3 confuses correctness with cost: both doors keep the contract and return identical answers, but the two-prices table bills the day very differently.',
      },
      {
        q: 'Which pairing of structure to its one-line contract is WRONG?',
        options: [
          'array — indexing',
          'stack — LIFO',
          'queue — FIFO',
          'heap — first in, first out',
          'hash table — keying',
        ],
        answer: 3,
        explain:
          'Option 3 is the wrong pairing — and therefore the right answer. The heap’s contract is priority: the most urgent key serves first. First-in, first-out is the QUEUE’s contract. Option 0 is correct as written: the array is indexing, position i computed at base + i. Option 1 is correct: the stack is LIFO, the last push served first. Option 2 is correct: the queue is FIFO, the first arrival served first. Option 4 is correct: the hash table is keying — a key finds its record directly. Four honest census lines and one impostor is exactly the form the exam register takes.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Write out the operations census of the three platform contracts. For each of the List, the Stack and the Queue: how many verbs does the contract promise, what are their names, and what is the contract’s one-line service promise?',
            solution: [
              'Take the three contracts in the order the platform presents them: the manifest (the List), the plate dispenser (the Stack), the tea-stall line (the Queue).',
              'So, the List promises five verbs — access(i), insert(i, x), delete(i), search(x), length(). It is the positional contract: position i is yours, and the rest stay in order.',
              'Now, the Stack promises four — push(x), pop(), peek(), isEmpty(). Its service promise is LIFO: the last thali pushed is the first thali served.',
              'Check the Queue: four verbs again — enqueue(x), dequeue(), front(), isEmpty(). Its promise is FIFO: the first traveller in line is the first traveller served.',
              'Hence the census is 5 + 4 + 4 = 13 verbs across three contracts. And not one of the thirteen names a representation.',
            ],
            answer:
              'List 5 — access(i), insert(i, x), delete(i), search(x), length(); Stack 4 — push(x), pop(), peek(), isEmpty(); Queue 4 — enqueue(x), dequeue(), front(), isEmpty().',
            figures: [
              {
                caption: 'The operations census as one plate: each contract’s verb chips with its count and its one-line promise — 13 verbs in all, none naming a representation. Count the chips: five, four, four.',
                svg: ds12OpCensusSvg(),
              },
            ],
          },
          {
            q: 'The buffet dispenser is empty when service begins. The attendant pushes thali-1, thali-2, thali-3 and thali-4 in that order, then pops twice. Which thali does the third pop hand out? What does peek read right after that third pop, and what does isEmpty report after the fourth pop?',
            solution: [
              'Take the pushes in order: thali-1 lands first and sinks to the bottom. Thali-4 lands last and sits on the top.',
              'So, the first two pops hand out the top two thalis in reverse order — thali-4 first, then thali-3.',
              'Now, the third pop hands out the new top, which is thali-2. Only thali-1 remains in the dispenser.',
              'Check with peek instead of pop: peek reads the top without removing it. Right after the third pop it reports thali-1, and the dispenser still holds it.',
              'Hence after the fourth pop the dispenser is empty and isEmpty reports true. The full served order was thali-4, thali-3, thali-2, thali-1 — the reverse of the pushed order.',
            ],
            answer: 'The third pop hands out thali-2; peek then reads thali-1; after the fourth pop isEmpty reports true.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The tea-stall window opens empty. Anaya, Bhaskar, Chinmay and Divya enqueue in that order. The window then dequeues twice. Who has been served, who now stands at the front, what does front report, and how many travellers remain in line?',
            solution: [
              'Take the line after all four enqueues: Anaya · Bhaskar · Chinmay · Divya, with Anaya at the front and length 4.',
              'So, the first dequeue serves Anaya — the first in. The line reads Bhaskar · Chinmay · Divya with length 3, front reporting Bhaskar.',
              'Now, the second dequeue serves Bhaskar — the new first. The line reads Chinmay · Divya.',
              'Check the reports: front now reads Chinmay, and the remaining length is 2.',
              'Hence FIFO makes service order equal arrival order. Anaya and Bhaskar served, Chinmay at the front, and 2 travellers remaining in line.',
            ],
            answer: 'Served: Anaya then Bhaskar. At the front: Chinmay, so front reports Chinmay. Remaining in line: 2 travellers, Chinmay and Divya.',
          },
          {
            q: 'The manifest holds the 15-passenger roster of the 8:05 Ambavane service. Price two verbs under both futures: (a) insert(1, x), where a new passenger must take position 1, and (b) access(9), the berth that holds Indrayani.',
            solution: [
              'Take the two futures from the contract plate: the array future of berths side by side, and the linked future of pages coupled by links.',
              'So, under the array future the verb insert(1, x) must free berth 1 first. Every one of the 15 berths slides one slot. The verb costs 15 shifts — $O(n)$ work on this roster.',
              'Now, under the linked future the same verb builds one new head page and re-couples two links. The 15 existing pages never move. The cost is $O(1)$.',
              'Check the verb access(9): the array future computes the berth directly at base + 9 — one address sum, $O(1)$. The linked future walks 9 couplings from the head, $O(n)$.',
              'Hence the two-prices table on this roster reads: array buys the read and pays the insert; linked buys the insert and pays the read. The operation mix chooses the door.',
            ],
            answer:
              'insert(1, x): 15 shifts, $O(n)$, under the array future; 2 links re-coupled, $O(1)$, under the linked future. access(9): base + 9, $O(1)$, array; 9 couplings walked, $O(n)$, linked.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Overnight the railway re-implements the manifest: the array future is retired, and the linked future is installed behind the same List contract. The guard’s client code still calls manifest.access(9). What changes by morning, and what does not?',
            solution: [
              'Take the call exactly as written: manifest.access(9) names one verb of the List contract and one position. Nothing about berths or pages appears in it.',
              'So, the swap replaces the door behind the plate. The machinery changes from berth arithmetic to coupled pages. The client line stays untouched.',
              'Now, run the call: position 9 still holds Indrayani. The pinned roster did not change, only its storage. So the answer returned is identical.',
              'Check what did move: the price. Under the array future the read was one address sum at base + 9. Under the linked future it is a walk of 9 couplings. $O(1)$ becomes $O(n)$ for this verb.',
              'Hence the contract travels: the call, the answer and the client all survive the swap untouched. Only the price tag moves — and that is the cost table’s business, never the plate’s.',
            ],
            answer:
              'Nothing changes for the client: the call is untouched and the answer is still Indrayani. Only the price moves — access(9) shifts from $O(1)$ under the array future to $O(n)$ under the linked future.',
            figures: [
              {
                caption:
                  'The swap-survival panel: one unchanged client call above two doors — the array future pricing access(9) at O(1) by berth arithmetic, the linked future pricing it at O(n) by walking 9 couplings. The call is the same; the bill is not.',
                svg: ds12SwapSurvivalSvg(),
              },
            ],
          },
          {
            q: 'The GATE CSE Section 4 roster names seven structure families: arrays, stacks, queues, linked lists, trees, BSTs and heaps. Map each family to the chapter of this book that prices it, and give each family’s one-line contract from the structure census.',
            solution: [
              'Take the seven families in the exam’s order and set them against the structure census table.',
              'So, arrays are priced in chapter 2 with the contract indexing — position i computed, not searched. Linked lists in chapter 3 with coupling — order lives in the links.',
              'Now, stacks and queues both live in chapter 4: the stack with LIFO, the last in served first, and the queue with FIFO, the first in served first.',
              'Check the tree family: trees are priced in chapter 5 with hierarchy — one parent above, order beneath. The BST is that chapter’s searching door, the ordered search contract grown on a tree.',
              'Hence the last family, the heap, is priced in chapter 6 with the contract priority — the most urgent key serves first. The exam roster and the book’s chapters align family for family.',
            ],
            answer:
              'arrays — indexing — chapter 2; linked lists — coupling — chapter 3; stacks — LIFO — chapter 4; queues — FIFO — chapter 4; trees — hierarchy — chapter 5; BSTs — the tree’s ordered-search door — chapter 5; heaps — priority — chapter 6.',
          },
        ],
      },
    ],
  },
]


const lesson12: Lesson = {
  id: 'ds-abstract-data-type-idea',
  number: '1.2',
  title: 'The Abstract Data Type Idea',
  concepts: [
          'The ADT contract: operations named, representation hidden',
          'The stack: push, pop, peek, isEmpty — LIFO priced on the plate dispenser',
          'The queue: enqueue, dequeue, front, isEmpty — FIFO priced on the tea stall',
          'The List: access, insert, delete, search, length — the manifest’s five verbs',
          'One contract, two prices: the array door and the linked door',
  ],
  objectives: [
          'Define the abstract data type as the honest what-not-how contract',
          'Walk the buffet plate stack: four pushed, the fourth served first',
          'Walk the tea-stall queue: Anaya out first, Bhaskar at front, length 3',
          'Census the List, Stack and Queue operations: five, four, four',
          'Price the two-prices preview: O(1) versus O(n) on access and head-insert',
  ],
  prerequisites: ['ds-why-organisation-beats-brute-force'],
  sources: ['cs-ds-sedgewick4e', 'cs-ds-skiena3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks12a,
    ...blocks12b,
    ...blocks12c,
  ],
}
/* =====================================================================
   Seat 1.3 · The Complexity Contract, Borrowed — kit A
   Sections 1–2: the price tag on every table; the probe unit; the
   constant-class witness. Body figure 1: the ladder board.
   Palette law — the DLD slate eleven, and no other hex anywhere:
   ink #1e293b · mid-ink #334155 · secondary #64748b · light #94a3b8
   panel #e2e8f0 · structure #2563eb · emerald #059669 · accent #7c3aed
   amber #d97706 · warning #dc2626 · white #ffffff (bar text + halo only)
   ===================================================================== */

/* Body figure — THE LADDER BOARD: the five classes priced as scaled
   bars on the festival world (1 / 6 / 60 / 360 / 1,770), drawn on an
   honest log scale with every count labelled exactly. */
function ds13LadderBoardSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const rows = [
    { cls: 'O(1)', witness: 'berth i computed at base + i', count: '1 probe', v: 1, color: '#059669' },
    { cls: 'O(log n)', witness: 'binary worst, sorted manifest', count: '6 probes', v: 6, color: '#2563eb' },
    { cls: 'O(n)', witness: 'the whole manifest read aloud', count: '60 probes', v: 60, color: '#7c3aed' },
    { cls: 'O(n log n)', witness: 'sort once — the borrowed price', count: '360 probe-units', v: 360, color: '#d97706' },
    { cls: 'O(n²)', witness: 'every pair of the 60 greets', count: '1,770 greetings', v: 1770, color: '#dc2626' },
  ]
  const W = 800
  const top = 88
  const rowH = 58
  const barX = 270
  const barW = 396
  const barH = 26
  const logMax = Math.log10(1770)
  const p: string[] = []
  p.push(
    `<svg viewBox="0 0 ${W} 424" role="img" aria-label="The ladder board: the five complexity classes priced on the 60-passenger festival manifest — O(1) one computed berth read, O(log n) six probes of binary worst case, O(n) sixty probes to read the manifest whole, O(n log n) three hundred sixty probe-units to sort it once, and O(n²) one thousand seven hundred seventy greetings for every pair. Bars on a logarithmic scale with exact counts labelled.">`,
  )
  p.push(
    `<text x="400" y="26" text-anchor="middle" font-family="${font}" font-size="14" font-weight="700" fill="#1e293b">the ladder board — five prices on the festival manifest</text>`,
  )
  p.push(
    `<text x="400" y="46" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">probes paid on the 60-passenger Diwali Special · bar lengths on a log scale, every count exact</text>`,
  )
  p.push(
    `<text x="24" y="74" text-anchor="start" font-family="${font}" font-size="12.5" font-weight="700" fill="#334155">the class · the festival witness</text>`,
  )
  p.push(
    `<text x="470" y="74" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="700" fill="#334155">the bill at n = 60</text>`,
  )
  for (const g of [10, 100, 1000]) {
    const gx = barX + barW * (Math.log10(g) / logMax)
    p.push(`<line x1="${gx}" y1="78" x2="${gx}" y2="364" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4"/>`)
    p.push(
      `<text x="${gx}" y="384" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">${g === 1000 ? '1,000' : String(g)}</text>`,
    )
  }
  p.push(`<line x1="${barX}" y1="78" x2="${barX}" y2="364" stroke="#64748b" stroke-width="1.5"/>`)
  p.push(`<text x="${barX}" y="384" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">1</text>`)
  rows.forEach((r, i) => {
    const rt = top + i * rowH
    const cy = rt + 22
    p.push(
      `<text x="24" y="${rt + 14}" text-anchor="start" font-family="${font}" font-size="13.5" font-weight="700" fill="${r.color}">${r.cls}</text>`,
    )
    p.push(
      `<text x="24" y="${rt + 31}" text-anchor="start" font-family="${font}" font-size="12" fill="#334155">${r.witness}</text>`,
    )
    if (r.v === 1) {
      p.push(`<circle cx="${barX}" cy="${cy}" r="8" fill="${r.color}"/>`)
      p.push(
        `<text x="${barX + 16}" y="${cy + 4.5}" text-anchor="start" font-family="${font}" font-size="12.5" font-weight="700" fill="#1e293b">1 probe</text>`,
      )
    } else {
      const w = barW * (Math.log10(r.v) / logMax)
      p.push(`<rect x="${barX}" y="${cy - 13}" width="${w}" height="${barH}" rx="4" fill="${r.color}"/>`)
      p.push(
        `<text x="${barX + w / 2}" y="${cy + 4.5}" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="700" fill="#ffffff">${r.count}</text>`,
      )
    }
  })
  p.push(
    `<text x="400" y="410" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">the bars are log-scaled (one gridline per ×10) so all five fit — every count is exact</text>`,
  )
  p.push('</svg>')
  return p.join('')
}

export const blocks13a: Block[] = [
  { kind: 'heading', text: 'The Price Tag on Every Table' },

  { kind: 'para', text: 'Lesson 1.2 closed on a debt. One contract — the List ADT — had been priced twice, and the two bills refused to match. The array-backed list reached position i in one computed stride. The linked list walked i couplings to arrive at the same seat. The linked list coupled a fresh head in one move, while the array shoved every later entry one slot sideways. The lesson named it the two-prices preview and left the money question standing. Why? Because a price is meaningless without a currency. This lesson mints the currency. It is the five-class growth register quoted everywhere in computing — $O(1)$, $O(\\log n)$, $O(n)$, $O(n \\log n)$, $O(n^2)$ — and this lesson teaches it the way an engineer learns a tolerance: a promise about growth, stripped of everything accidental, exact about everything that matters.' },

  { kind: 'para', text: 'One confession before the first definition, because this book does its borrowing in the open. The deep theory of the register — what it formally means, how growth claims are proved, where the floors and the walls of the notation lie — is the property of the shelf’s *Algorithms* book, a planned sibling on this same shelf. The recurrences, the master method, the lower-bound proofs: all of it lives there, taught in full, and nothing in this book will pretend otherwise. What a structures book needs is smaller and more urgent: enough of the register to price a structure’s operations honestly, table after table, chapter after chapter. So this book borrows the five classes. It uses them under a discipline spelled out below. It cites the lender by name whenever a proof is asked for. And it returns the loan with interest at chapter 9 — by which point every structure stands priced, and the algorithms that ride them can be chosen on evidence instead of folklore. The borrowing is not a gap in this book. It is a boundary, drawn on purpose, and this lesson’s fourth section draws it in full.' },

  { kind: 'para', text: 'Start with what the notation is NOT, because most misuse begins there. Big-Oh is not an incantation to recite over code. It is not a stopwatch reading. It is a **contract about growth** — and like every good contract it names exactly what is promised and exactly what is surrendered. When this book writes that an operation costs $O(n)$, it promises: there exist a constant $c$ and a threshold $n_0$ such that for every input at or beyond $n_0$, the operation’s cost never exceeds $c \\cdot n$. Two things are surrendered on purpose. Constant factors go first — whether the roll call reads a name in one microsecond or two is a fact about a machine, not about the method. Lower-order terms go second — the fixed three probes of bookkeeping added to a 60-probe walk vanish into the curve as the manifest grows. What survives both surrenders? The growth habit: what happens to the bill when the problem doubles. That habit is the entire content of the contract. And it is the only thing the cost tables of chapters 2 through 8 will quote.' },

  { kind: 'callout', tone: 'definition', title: 'Definition — the complexity contract, borrowed', text: 'To write $f(n) = O(g(n))$ is to promise: there exist constants $c > 0$ and $n_0$ such that $0 \\le f(n) \\le c \\cdot g(n)$ for every $n \\ge n_0$. Growth is bounded by a constant multiple of $g(n)$ beyond a threshold. The constant factor and the lower-order terms are surrendered on purpose; the growth habit — the bill’s response to a doubling of $n$ — is what is bought. The symbol itself is borrowed: the *Algorithms* book owns the full notation family — $\\Theta$ for tight bounds, $\\Omega$ for lower bounds, little-$o$ for strict domination — and this book borrows only the upper-bound symbol $O$, saying *tight* in plain words on the rare occasions when it means tight. In five-year-old words: $O(g(n))$ is a promise that your bill grows no faster than $g(n)$ does — maybe a fixed little bit more, never a different shape.' },

  { kind: 'equation', latex: 'f(n) = O(g(n)) \\;\\Longleftrightarrow\\; \\exists\\, c > 0,\\; \\exists\\, n_0 \\;\\text{such that}\\; 0 \\le f(n) \\le c \\cdot g(n) \\;\\text{for all}\\; n \\ge n_0', note: 'The contract in symbols. The two existential constants are the two knobs every surrender turns: $c$ absorbs the constant factor, and $n_0$ forgives the small inputs where the discarded lower-order terms still matter. Proving that the knobs can always be set — and proving what can never be promised — is the lender’s craft, used here read-only.' },

  { kind: 'para', text: 'Why count rather than clock? A stopwatch measures one program, on one machine, on one Tuesday. The same walk pays the same reads on a faster machine — merely quicker. So a timing tells you about the machine, and only vaguely about the method. The analysis literature’s own answer is the scientific method — run, measure, hypothesise, predict, validate — and it earns its keep when a program is too tangled to count. But the railway world of this chapter is small enough to count exactly. This book’s discipline: count first, and clock only when it must. Every price in this lesson is a count of a named unit, defined within a page. Whenever a later table says an operation costs $O(\\log n)$, you are entitled to ask *counted in what?* — and the table will have an answer ready. Demanding the unit is what keeps big-Oh honest. Quoting it without one is how it becomes an incantation.' },

  { kind: 'terms', items: [
    { term: 'probe', def: 'This book’s unit of search work: one array read plus one comparison. Defined and defended in this lesson; every cost table in the book prices in probes unless it names another unit at its head. One read, one verdict — that is all a probe is.' },
    { term: 'complexity contract', def: 'The promise behind $f(n) = O(g(n))$: growth bounded by a constant multiple of $g(n)$ beyond a threshold $n_0$. Constant factors and lower-order terms are surrendered; the growth habit is kept.' },
    { term: 'worst case', def: 'The input of size $n$ that charges the largest bill. This book prices worst cases by default and says so explicitly whenever it quotes an average instead.' },
    { term: 'growth register', def: 'The five classes this book prices in — $O(1)$, $O(\\log n)$, $O(n)$, $O(n \\log n)$, $O(n^2)$ — named constant, logarithmic, linear, linearithmic and quadratic in the wider literature.' },
    { term: 'doubling habit', def: 'What the bill does when $n$ doubles: unchanged for $O(1)$; exactly one probe more for $O(\\log n)$; doubled for $O(n)$; slightly more than doubled for $O(n \\log n)$; nearly quadrupled for $O(n^2)$. Grow the problem, watch the bill, name the rung.' },
    { term: 'borrowed boundary', def: 'The named division of labour between this book and the shelf’s *Algorithms* book: the analysis craft is the lender’s, the per-structure cost table is this book’s own.' },
  ] },

  { kind: 'table', caption: 'The five-class register priced on the festival world — the 60-passenger Diwali Special at every rung, each row a witness this lesson walks in full.', head: ['the class', 'the festival witness', 'the bill at n = 60', 'when n doubles'], rows: [
    ['$O(1)$', 'berth i read at base + i — computed, not searched', '1 probe — one read, no verdict', 'unchanged'],
    ['$O(\\log n)$', 'binary worst case on the sorted manifest', '6 probes — $\\lceil \\log_2 60 \\rceil$', 'exactly +1 probe'],
    ['$O(n)$', 'the roll call — every name read once', '60 probes', 'exactly ×2'],
    ['$O(n \\log n)$', 'sorting the manifest once — the borrowed price', '360 probe-units', '×2, and a little more'],
    ['$O(n^2)$', 'every pair of the 60 greets on the platform', '1,770 greetings', 'nearly ×4'],
  ] },

  { kind: 'figure', caption: 'The ladder board: the five classes priced on the festival manifest — one computed berth read, 6 probes of binary worst case, 60 probes of roll call, 360 probe-units to sort once, and 1,770 greetings for all pairs. Bar lengths are drawn on a logarithmic scale (one gridline per ×10) so that all five fit on one board; the counts printed along the bars are exact.', svg: ds13LadderBoardSvg() },

  { kind: 'para', text: 'Read the board twice — once for its honesty, once for its shock. The honesty first. The bars are drawn on a logarithmic scale, because no honest linear page could hold both 1 and 1,770: a board on which you could see the first bar would have to be 1,770 units wide to show the last. The scale is labelled and admitted, and the counts printed along the bars are the payload — exact, never rounded, each one certified in the pin ledger of this chapter. Now the shock, in a single line. From the computed berth to the festival handshake, the bill grew one thousand seven hundred and seventy-fold — on the same sixty passengers, in the same coaches, at the same festival. The same $n$, five different worlds. That is the case for this entire chapter in one figure: the class of an operation matters more than any constant, because $n$ is the one thing the world keeps changing on you.' },

  { kind: 'heading', text: 'The Honest Unit, and the Constant Class' },

  { kind: 'para', text: 'Every honest currency names its unit, and this book’s unit is the **probe**. One probe is one array read plus one comparison: fetch one entry from the manifest, hold it against the name you are hunting. The definition is deliberately two-part. The read is real work — a name cannot be compared before it is fetched. And the comparison is real work too — a fetch without a verdict decides nothing. Lesson 1.1 counted all its walks in this currency without yet naming it. The name search for Indrayani read nine entries aloud and paid 9 probes. The worst case on the fifteen-name roster paid 15. The binary walk that found PNR 47187 read positions 8, 12, 10 and 11 — four probes, each a read and a verdict: too small, too large, too small, found.' },

  { kind: 'para', text: 'The unit earns its honesty by what it refuses to be. It is not a millisecond: time depends on the machine, the language and the compiler, while a probe count is the same number on every machine ever built — that machine-freedom is exactly what the complexity contract buys. It is not a loop iteration: a loop body is a box that may hide one read, three reads or none, and a currency with variable contents is not a currency. It is not a comparison alone: the fetch is half the work of every search, and a unit that ignores it underprices every walk ever taken. Where a later chapter needs a different unit — a tree’s height in chapter 5, a hash table’s load factor in chapter 7, the vertex and edge counts in chapter 8 — the cost table will name the unit at its head and keep it fixed for the whole table. No table in this book prices in an unnamed unit. That is a law of the house, enforced from the next page onward.' },

  { kind: 'callout', tone: 'definition', title: 'Definition — the probe, this book’s unit', text: 'ONE probe = one array read plus one comparison. The unit every cost table in this book prices in. It is machine-free (the same walk pays the same count everywhere), two-part (read and verdict, neither hidden), and exact (a walk of six probes pays six — never “about six”). Where a table prices in another unit — heights, load factors, vertex and edge counts — it names the unit at its head.' },

  { kind: 'para', text: 'Now the first rung of the ladder — the only one that never climbs. The Diwali Special stands at the platform, sixty passengers aboard. The reservation chart is pinned by the coach door: every berth of the coach is numbered, and the numbering runs from a base — the coach’s first berth — onwards in one unbroken sequence. Berth $i$ sits at offset $\\text{base} + i$. Say that again slowly, because it is the quietest superpower in this whole book. The address of berth $i$ is COMPUTED, not searched. Nobody walks positions 1, 2, 3 looking for it. Nobody halves a range. There is no verdict to return, because there is no question to answer. One piece of arithmetic names the berth. One read fetches it. And the coach could hold sixty berths or twelve hundred — the mela’s rake — and the price would not move. That immovability is the constant class, $O(1)$. The board above prices it at one probe: the read happens, the comparison never does, and the register does not care about the difference.' },

  { kind: 'algorithm', title: 'The berth read — the O(1) witness', lines: [
    { code: 'read berth i of the coach:', note: 'the request: one berth, by number' },
    { code: '  address ← base + i', note: 'arithmetic, not search — the offset is computed' },
    { code: '  return coach[address]', note: 'one read; no comparison, because nothing is searched' },
  ], note: 'No loop, no halving, no verdict: the price is one computed read. Chapter 2 will write this same three-liner as the array’s access operation and price it exactly this way — the address-arithmetic contract, the first row of chapter 2’s cost table, banked here in advance.' },

  { kind: 'para', text: 'Two honest caveats before the class is banked, because the constant class collects more misunderstandings than the rest of the register together. First: $O(1)$ does not mean instant, free or negligible. It means BOUNDED. The berth read pays one read. A three-read operation is just as constant. The contract deliberately refuses to tell them apart, because a factor of three is a machine’s business, not a structure’s. Even the berth size hides in the arithmetic: honest addressing computes base plus $i$ times the berth size, and the multiply is by a constant — the register rounds it away without a qualm. That is the surrender of constant factors doing quiet, useful work. Second: the comparison never happens in the berth read. A probe is a read plus a verdict. The computed access pays its read and has no verdict to pay — which is why the board prices it at one probe and the prose says *one read*. One, half of one, three — all constant, all $O(1)$. The register’s deliberate blindness to the difference is not a flaw. It is the point.' },

  { kind: 'callout', tone: 'insight', title: 'The chapter 2 preview, priced early', text: 'The berth arithmetic is array access, wearing a railway uniform. When chapter 2 opens arrays and strings — the first structure on the table — its cost table’s first row is already written by this witness: access priced $O(1)$, because the address of element $i$ is base plus $i$ times the element size, computed in fixed work. Strings ride the same contract: the fourth character of a name is a berth read. Lesson 1.2 promised two prices for one List ADT. This rung is the first of them. And chapter 3’s linked list, with its walking access and its one-move head insert, will be its counterpart.' },

  { kind: 'example', title: 'Illustration 1. Price the five classes on the festival world.', steps: [
    'Take the constant class: berth $i$ is read at $\\text{base} + i$ — arithmetic, not search — so the festival witness pays one computed read: $O(1)$ at 1.',
    'So, the logarithmic rung: the manifest of 60, sorted by PNR, answers a binary search in at most $\\lceil \\log_2 60 \\rceil = 6$ probes, because $2^5 = 32 < 60 \\le 64 = 2^6$: $O(\\log n)$ at 6.',
    'Now, the linear rung: the roll call reads every one of the 60 names once — 60 probes, one per name: $O(n)$ at 60.',
    'Now, the linearithmic rung: sorting the 60-manifest once costs the borrowed scale $60 \\times 6 = 360$ probe-units: $O(n \\log n)$ at 360.',
    'Check the quadratic rung: every pair of the 60 greets — $\\frac{60 \\times 59}{2} = 1{,}770$ greetings: $O(n^2)$ at 1,770 on the platform.',
    'Hence the festival ladder, recited cold: 1 · 6 · 60 · 360 · 1,770 — five witnesses, five worlds, one 60-passenger train.',
  ], answer: 'The festival ladder: $O(1)$ at 1 read, $O(\\log n)$ at 6 probes, $O(n)$ at 60 probes, $O(n \\log n)$ at 360 probe-units, $O(n^2)$ at 1,770 greetings.' },
]

/* =====================================================================
   Seat 1.3 · The Complexity Contract, Borrowed — kit B
   Section 3: the ladder walked rung by rung — O(log n), O(n),
   O(n log n), O(n²). Body figure 2: the doubling stair.
   Palette law — the DLD slate eleven, and no other hex anywhere:
   ink #1e293b · mid-ink #334155 · secondary #64748b · light #94a3b8
   panel #e2e8f0 · structure #2563eb · emerald #059669 · accent #7c3aed
   amber #d97706 · warning #dc2626 · white #ffffff (bar text + halo only)
   ===================================================================== */

/* Body figure — THE DOUBLING STAIR: n doubling 60 → 1,920 along a
   log-spaced horizontal, the binary worst case 6 → 11 rising exactly
   one step per doubling, with the mela (1,200) marked on the top rung. */
function ds13DoublingStairSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const rungs = [
    { n: '60', p: 6 },
    { n: '120', p: 7 },
    { n: '240', p: 8 },
    { n: '480', p: 9 },
    { n: '960', p: 10 },
    { n: '1,920', p: 11 },
  ]
  const xAt = (i: number) => 140 + i * 100
  const yAt = (p: number) => 300 - (p - 6) * 38
  const p: string[] = []
  p.push(
    `<svg viewBox="0 0 800 392" role="img" aria-label="The doubling stair: the binary worst case grows by exactly one probe per doubling of the manifest — 60 needs 6 probes, 120 needs 7, 240 needs 8, 480 needs 9, 960 needs 10, and 1,920 needs 11. The 1,200-passenger Mela Special is marked between the last two rungs, priced at 11 probes, the same height as 1,920.">`,
  )
  p.push(
    `<text x="400" y="26" text-anchor="middle" font-family="${font}" font-size="14" font-weight="700" fill="#1e293b">the doubling stair — each doubling of the manifest adds exactly one probe</text>`,
  )
  p.push(
    `<text x="400" y="46" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">binary worst case ⌈log₂ n⌉ on six manifests, 60 through 1,920 · the horizontal axis is log-spaced in n</text>`,
  )
  // the probes axis
  p.push(`<line x1="96" y1="96" x2="96" y2="322" stroke="#64748b" stroke-width="1.5"/>`)
  p.push(`<text x="96" y="84" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">probes</text>`)
  for (let q = 6; q <= 11; q++) {
    p.push(`<line x1="90" y1="${yAt(q)}" x2="96" y2="${yAt(q)}" stroke="#64748b" stroke-width="1.5"/>`)
    p.push(
      `<text x="82" y="${yAt(q) + 4.5}" text-anchor="end" font-family="${font}" font-size="12.5" fill="#64748b">${q}</text>`,
    )
  }
  // the staircase: tread at each rung's level, one riser per doubling
  let d = `M ${xAt(0)} ${yAt(6)}`
  for (let i = 1; i < rungs.length; i++) {
    d += ` L ${xAt(i)} ${yAt(rungs[i - 1].p)} L ${xAt(i)} ${yAt(rungs[i].p)}`
  }
  d += ` L 700 ${yAt(11)}`
  p.push(`<path d="${d}" fill="none" stroke="#2563eb" stroke-width="2" stroke-linejoin="round"/>`)
  // the rung markers and their n → probes pairs, above each tread midpoint
  rungs.forEach((r, i) => {
    const xMid = i < rungs.length - 1 ? (xAt(i) + xAt(i + 1)) / 2 : 670
    p.push(`<circle cx="${xAt(i)}" cy="${yAt(r.p)}" r="6.5" fill="#2563eb"/>`)
    p.push(
      `<text x="${xMid}" y="${yAt(r.p) - 11}" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="700" fill="#1e293b">${r.n} → ${r.p}</text>`,
    )
  })
  // the mela: 1,200 sits log-spaced between 960 and 1,920, priced 11
  const melaX = xAt(4) + 100 * (Math.log2(1200 / 960))
  p.push(`<rect x="${melaX - 6}" y="${yAt(11) - 6}" width="12" height="12" transform="rotate(45 ${melaX} ${yAt(11)})" fill="#d97706"/>`)
  p.push(
    `<text x="${melaX - 16}" y="${yAt(11) - 26}" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="700" fill="#d97706">the mela: 1,200 → 11</text>`,
  )
  // the n axis: ticks at the rungs, ×2 between them
  p.push(`<line x1="96" y1="322" x2="700" y2="322" stroke="#64748b" stroke-width="1.5"/>`)
  rungs.forEach((r, i) => {
    p.push(`<line x1="${xAt(i)}" y1="322" x2="${xAt(i)}" y2="328" stroke="#64748b" stroke-width="1.5"/>`)
    p.push(
      `<text x="${xAt(i)}" y="344" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="700" fill="#334155">${r.n}</text>`,
    )
    if (i < rungs.length - 1) {
      p.push(
        `<text x="${(xAt(i) + xAt(i + 1)) / 2}" y="344" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">×2</text>`,
      )
    }
  })
  p.push(
    `<text x="400" y="370" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">manifest size n — one equal step per doubling (a log-spaced axis), and the worst case climbs one probe per step</text>`,
  )
  p.push('</svg>')
  return p.join('')
}

export const blocks13b: Block[] = [
  { kind: 'heading', text: 'The Ladder, Walked Rung by Rung' },

  { kind: 'para', text: 'The constant class sits alone at the bottom of the register, paying nothing as the world grows. The four rungs above it each answer growth with a different habit. And the festival world — sixty passengers at the small end, twelve hundred at the mela — prices them all without a single made-up number. This section walks the ladder one rung at a time: the class, its railway witness, its exact count, and the habit its bill shows when the platform crowd doubles. Keep lesson 1.1’s binary walk in your fingers as you climb. Positions 8, 12, 10 and 11 were four probes on fifteen names, every probe a read and a verdict. And every rung below is that same walk, scaled.' },

  { kind: 'para', text: 'The logarithmic rung first, because it is the rung the sorted manifest bought. Lesson 1.1 established the bargain: a sorted roster answers a binary search in at most $\\lceil \\log_2 n \\rceil$ probes, because each probe halves the live range and hands back a verdict — too small, too large, found. On the festival’s 60-passenger manifest the worst case is 6 probes, exactly: $2^5 = 32 < 60 \\le 64 = 2^6$, so $\\lceil \\log_2 60 \\rceil = 6$. On the mela’s 1,200-passenger manifest it is 11, exactly: $2^{10} = 1{,}024 < 1{,}200 \\le 2{,}048 = 2^{11}$. Hold the two side by side, and the rung’s famous kindness to large $n$ appears. Twenty times the passengers — $1{,}200 / 60 = 20$ — cost five extra probes, $11 - 6$. A crowd twenty times larger pays a bill under twice as tall. No other rung of the ladder forgives growth so completely. And no rung is quoted more often in the chapters ahead.' },

  { kind: 'para', text: 'The rung’s habit, stated as a law: every doubling of the manifest adds exactly one probe. Doubling from 60 to 120 pushes the worst case from 6 to 7. Doubling again to 240 gives 8. Then 480 gives 9, 960 gives 10, and 1,920 gives 11. Six rungs of the ladder, one probe per doubling — never a half, never a skip — and the pin ledger certifies every rung. The figure below draws the law as a staircase, and the mela is marked where it actually stands: 1,200 sits between 960 and 1,920, so it shares the top rung’s price — 11 probes — with a manifest more than half again its size. That is the whole character of the logarithm in one drawing. The stair’s tread stretches on forever. The risers never grow.' },

  { kind: 'derivation', title: 'Why Six, Exactly: the Halving Chain', statement: 'The binary worst case on $n$ sorted names is $\\lceil \\log_2 n \\rceil$ probes. For the festival manifest, $n = 60$ — and the count can be watched happening.', steps: [
    { label: 'open the range', formula: '60', explanation: 'The whole sorted manifest is live: any of the 60 names could still be the quarry.' },
    { label: 'probe 1 halves', formula: '60 \\to 30', explanation: 'The middle name is read and compared; the verdict kills half the live range.' },
    { label: 'probe 2 halves', formula: '30 \\to 15', explanation: 'Another read, another verdict; fifteen names remain live.' },
    { label: 'probe 3 halves', formula: '15 \\to 8', explanation: 'The ceiling takes 7.5 up to 8 — a live range cannot hold half a name.' },
    { label: 'probes 4 to 6', formula: '8 \\to 4 \\to 2 \\to 1', explanation: 'Three more halvings take the live range down to a single name; the sixth verdict is the last any walk could possibly need.' },
  ], result: 'Six halvings take 60 names to one: $\\lceil \\log_2 60 \\rceil = 6$ — exact, never “about”. The same chain takes 1,200 to 1 in eleven halvings — 600, 300, 150, 75, 38, 19, 10, 5, 3, 2, 1 — which is why the mela pays 11.' },

  { kind: 'figure', caption: 'The doubling stair: the binary worst case rises by exactly one probe per doubling of the manifest — 60 → 6, 120 → 7, 240 → 8, 480 → 9, 960 → 10, 1,920 → 11. The horizontal axis is log-spaced (one equal step per doubling); the 1,200-passenger Mela Special is marked between the last two rungs, priced at the top rung’s 11 probes.', svg: ds13DoublingStairSvg() },

  { kind: 'example', title: 'Illustration 2. Walk the doubling ladder from festival to mela.', steps: [
    'Take the festival rung: 60 passengers, binary worst case $\\lceil \\log_2 60 \\rceil = 6$ — the sandwich $2^5 = 32 < 60 \\le 64 = 2^6$ certifies it.',
    'So, double once: 120 passengers sit between $2^6 = 64$ and $2^7 = 128$, so $\\lceil \\log_2 120 \\rceil = 7$ — one probe added, exactly.',
    'Now, keep climbing: 240 sits between 128 and 256, so 8 probes; 480 between 256 and 512, so 9; 960 between 512 and 1,024, so 10; 1,920 between 1,024 and 2,048, so 11.',
    'Check the mela against the ladder: 1,200 also sits between 1,024 and 2,048, so it pays the top rung’s price — 11 probes — side by side with 1,920, though it is barely over half that size.',
    'Hence the twenty-fold honesty, recited: $1{,}200 / 60 = 20$ times the passengers for $11 - 6 = 5$ extra probes — the logarithm’s gift, and the reason the sorted manifest was worth buying in lesson 1.1.',
  ], answer: 'The ladder: 60 → 6, 120 → 7, 240 → 8, 480 → 9, 960 → 10, 1,920 → 11 — every doubling adds exactly one probe, and the mela’s 1,200 pays the top rung’s 11.' },

  { kind: 'para', text: 'One rung up, the logarithm’s generosity ends and linearity begins its honest arithmetic. The roll call needs every name. The conductor walks the manifest front to back, reads each berth’s passenger aloud, and ticks the chart — sixty names, sixty probes, nothing skipped and nothing read twice. The linear class $O(n)$ is exactly this shape: a constant amount of work per element, paid on every element, because the question itself — is everyone aboard? — cannot be answered without touching everyone. The mela’s roll call pays 1,200. And when a question genuinely needs all the data, linear is not a failure of imagination. It is the floor. Lesson 1.1 measured the same shape from the other side: the average successful name search on the festival’s 60 paid 30.5 probes — $(1 + 60)/2$ — which is also linear, merely with a smaller constant in front. The register prices both at $O(n)$ and does not apologise: average and worst case are different promises, and a table that quotes one while implying the other is lying twice.' },

  { kind: 'algorithm', title: 'The roll call — the O(n) witness', lines: [
    { code: 'roll call over the manifest of n passengers:', note: 'the request: every name, once' },
    { code: '  for i from 1 to n:', note: 'one pass — no skipping, no revisiting' },
    { code: '    read manifest[i]', note: 'one probe: one read, one comparison against the chart' },
    { code: '    tick the name aloud', note: 'the work the read buys' },
  ], note: 'Every name is read exactly once: the price is n probes — 60 for the festival, 1,200 for the mela. The loop shape is the class: one pass, constant work per step, and no shortcut, because the question needs every answer.' },

  { kind: 'para', text: 'The fourth rung is the first borrowed one, and the honesty here is the point of the whole lesson. Sorting the festival’s 60-name manifest once — a good comparison sort — costs the scale $60 \\times 6 = 360$ probe-units: roughly one binary-worst-case round of comparisons per name. Why that shape, and not something cheaper? The honest answer: the proof does not live in this book. The recurrences that describe divide-and-conquer sorting — equations of the shape $T(n) = 2T(n/2) + n$ — are the *Algorithms* book’s material. So is the master method that solves them. So is the classical lower bound saying that comparison sorting itself cannot beat the $n \\log n$ scale in the worst case. This book takes the price the way an engineer takes a supplier’s quote: cited, trusted for this chapter’s arithmetic, and verified in the lender’s own chapters. The register reads $O(n \\log n)$. The festival pays 360. The mela pays $1{,}200 \\times 11 = 13{,}200$. And the pin ledger banks every figure.' },

  { kind: 'para', text: 'Price the sort against what it buys, because 360 is not a cost — it is an investment. Unsorted, every name search on the festival manifest pays the linear price, 60 probes worst case. Sorted, every search pays 6. Compare the two programs over $k$ searches. Sort-then-search pays $360 + 6k$. Search-the-unsorted-manifest pays $60k$. At $k = 6$ the unsorted program still leads, 360 to 396. At $k = 7$ the sorted program takes the lead for good, 402 to 420, and every search after that widens the gap by 54 probes. Seven searches — one week of the festival’s booking office — and the sort has paid for itself. This little piece of arithmetic is the entire business case for every sorted structure in this book. And you did not need a single theorem to check it.' },

  { kind: 'para', text: 'The top rung of this book’s register is the quadratic, and its festival witness is the most physical of the five: the greeting. The Diwali Special has arrived. Sixty passengers step onto the platform. Festival manners demand that every pair greet — every two passengers, once each. The count is a piece of arithmetic every engineer should be able to do cold, and it is worth doing slowly. Why? Because the shape of the count — the number of pairs among $n$ things — returns in every chapter of this book, most loudly in chapter 8, where graphs will count their edges exactly this way.' },

  { kind: 'derivation', title: 'The Handshake Counted Honestly', statement: 'Sixty passengers stand on the platform. Every pair greets, each pair exactly once. Count the greetings.', steps: [
    { label: 'count ordered greetings', formula: '60 \\times 59 = 3{,}540', explanation: 'Each of the 60 passengers greets the other 59 — but this counts every pair twice: once when A greets B, once when B greets A.' },
    { label: 'halve the double count', formula: '3{,}540 \\div 2 = 1{,}770', explanation: 'A greeting between two passengers is one greeting, not two; the ordered count double-counts every pair, so the honest count halves it.' },
    { label: 'state the general law', formula: '\\frac{n(n-1)}{2}', explanation: 'n passengers greet in n(n − 1)/2 pairs — the quadratic class wearing its exact festival form.' },
  ], result: 'The festival handshake: $\\frac{60 \\times 59}{2} = 1{,}770$ greetings — the quadratic witness $O(n^2)$ priced on the platform, pair by pair.' },

  { kind: 'algorithm', title: 'The festival handshake — the O(n²) witness', lines: [
    { code: 'every pair greets:', note: 'the request: all pairs, each exactly once' },
    { code: '  for i from 1 to 59:', note: 'passenger i greets everyone after them' },
    { code: '    for j from i+1 to 60:', note: 'the inner loop starts one later — no self-greetings, no double greetings' },
    { code: '      greet(passenger[i], passenger[j])', note: 'one greeting per pair: 60 × 59 / 2 = 1,770 in all' },
  ], note: 'Two nested loops, the inner one starting one step later each time, and the pair count falls out — the quadratic class in its purest code shape. The mela’s platform would pay 1,200 × 1,199 / 2 = 719,400 greetings, and chapter 8 will meet this same pair structure again when graphs count their edges.' },

  { kind: 'para', text: 'These five are not an arbitrary handful. They are the census of common growth that real structures actually charge, and the wider literature gives the rungs one-word names: constant, logarithmic, linear, linearithmic, quadratic. (The census runs on past this book’s needs — cubic, exponential — but no structure in chapters 2 through 8 charges those rates for its core operations, and this book’s tables stop where its structures stop.) What makes the census usable is that each rung answers the doubling question differently — and the doubling question is the fastest sanity check an engineer owns. Grow the problem twice as large. Watch the bill. Name the rung. Constant work does not move. Logarithmic work gains a single probe. Linear work doubles. Linearithmic work slightly more than doubles — the $n$ doubles while the $\\log n$ gains one. Quadratic work almost quadruples. The table below prices both ends of the festival world on all five rungs. Read its last column aloud until the habits feel like reflexes.' },

  { kind: 'table', caption: 'The register priced at both ends of the festival world — the 60-passenger Diwali Special and the 1,200-passenger Mela Special — with each rung’s doubling habit named.', head: ['the class', 'the festival, n = 60', 'the mela, n = 1,200', 'when n doubles'], rows: [
    ['$O(1)$', '1 read — computed', '1 read — computed', 'unchanged'],
    ['$O(\\log n)$', '6 probes', '11 probes', 'exactly +1 probe'],
    ['$O(n)$', '60 probes', '1,200 probes', 'exactly ×2'],
    ['$O(n \\log n)$', '360 probe-units', '$1{,}200 \\times 11 = 13{,}200$ probe-units', '×2, and a little more'],
    ['$O(n^2)$', '1,770 greetings', '$\\frac{1{,}200 \\times 1{,}199}{2} = 719{,}400$ greetings', 'nearly ×4'],
  ] },

  { kind: 'para', text: 'Now read the mela column downward and feel the rungs separate. The computed berth read pays the same single stride at both ends — the constant class’s indifference. The binary search pays 11 for twenty times the names — the logarithm’s near-indifference. The roll call pays a flat twenty times more — linearity’s honesty. The sort pays 13,200 against 360, about thirty-seven times — a little ahead of the twentyfold roster, because each of the mela’s rounds is itself dearer: 11 probes where the festival’s cost 6. And the handshake pays 719,400 greetings against 1,770 — just over four hundredfold. Why? 20 is the factor on $n$, and $20^2 = 400$ is the factor on $n^2$ — with the exact bill running a shade above four hundred, since the $-n$ correction inside $\\frac{n(n-1)}{2}$ matters relatively less as the crowd grows. This is the whole point of the register, drawn in a single column. The class of the operation decides how the bill responds to the world’s growth. And no amount of clever constant-factor tuning moves an operation between rungs.' },

  { kind: 'formula', name: 'the binary worst case on n sorted names', latex: '\\left\\lceil \\log_2 n \\right\\rceil', note: 'The halving law in symbols: each probe halves the live range, so the walk ends within ⌈log₂ n⌉ probes. The festival: ⌈log₂ 60⌉ = 6. The mela: ⌈log₂ 1,200⌉ = 11.' },

  { kind: 'formula', name: 'the handshake count', latex: '\\frac{n(n-1)}{2}', note: 'Every pair among n, each pair once: n(n − 1)/2. The festival platform: 60 × 59 / 2 = 1,770 greetings — the exact face of the quadratic class.' },
]

/* =====================================================================
   Seat 1.3 · The Complexity Contract, Borrowed — kit C
   Sections 4–5: the borrowed boundary; the cost-table spine; the close.
   Ends with the quiz (pinned key [4, 1, 3, 0, 4]) and the exercises.
   Solution builders: ds13CostTableSvg() (the promise board) and
   ds13BoundaryMapSvg() (the contract-line map).
   Palette law — the DLD slate eleven, and no other hex anywhere:
   ink #1e293b · mid-ink #334155 · secondary #64748b · light #94a3b8
   panel #e2e8f0 · structure #2563eb · emerald #059669 · accent #7c3aed
   amber #d97706 · warning #dc2626 · white #ffffff (bar text + halo only)
   ===================================================================== */

/* Solution figure — THE COST-TABLE PROMISE BOARD: the register of
   chapters 2 to 8, each row naming its structure, the operations its
   chapter will price, and the unit that prices them. */
function ds13CostTableSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const rows = [
    { ch: 'ch.2 — arrays and strings', ops: 'access · insert · delete · search', unit: 'probes — access priced O(1) here' },
    { ch: 'ch.3 — linked lists', ops: 'access · insert · delete · search', unit: 'probes — the two-prices preview' },
    { ch: 'ch.4 — stacks and queues', ops: 'push · pop · peek · enqueue · dequeue', unit: 'probes — plate and tea-stall rows' },
    { ch: 'ch.5 — trees', ops: 'search · insert · delete · traverse', unit: 'the tree height h — level by level' },
    { ch: 'ch.6 — heaps', ops: 'insert · extract · peek', unit: 'the heap height — level by level' },
    { ch: 'ch.7 — hash tables', ops: 'insert · lookup · delete', unit: 'the load factor — the crowding' },
    { ch: 'ch.8 — graphs', ops: 'add edge · list neighbours · traverse', unit: 'the pair V · E — vertices and edges' },
  ]
  const W = 800
  const top = 88
  const rowH = 44
  const p: string[] = []
  p.push(
    `<svg viewBox="0 0 ${W} 448" role="img" aria-label="The cost-table promise board: the register of chapters 2 to 8 — arrays and strings, linked lists, stacks and queues, trees, heaps, hash tables and graphs — each row naming the operations its chapter will price and the unit that prices them. Chapter 2 access is already priced O(1) by this lesson; the remaining prices are the chapters’ own to publish.">`,
  )
  p.push(
    `<text x="400" y="26" text-anchor="middle" font-family="${font}" font-size="14" font-weight="700" fill="#1e293b">the cost-table promise board — the register of chapters 2 to 8</text>`,
  )
  p.push(
    `<text x="400" y="46" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">the book’s spine: every chapter prices operations × structures on one honest table</text>`,
  )
  p.push(`<rect x="24" y="60" width="752" height="28" rx="6" fill="#2563eb"/>`)
  p.push(`<text x="36" y="78" text-anchor="start" font-family="${font}" font-size="12.5" font-weight="700" fill="#ffffff">chapter · structure</text>`)
  p.push(`<text x="258" y="78" text-anchor="start" font-family="${font}" font-size="12.5" font-weight="700" fill="#ffffff">the operations it will price</text>`)
  p.push(`<text x="548" y="78" text-anchor="start" font-family="${font}" font-size="12.5" font-weight="700" fill="#ffffff">the unit that prices them</text>`)
  rows.forEach((r, i) => {
    const rt = top + i * rowH
    const cy = rt + rowH / 2
    if (i % 2 === 1) {
      p.push(`<rect x="24" y="${rt}" width="752" height="${rowH}" fill="#e2e8f0"/>`)
    }
    p.push(`<text x="36" y="${cy + 4.5}" text-anchor="start" font-family="${font}" font-size="12.5" font-weight="700" fill="#1e293b">${r.ch}</text>`)
    p.push(`<text x="258" y="${cy + 4.5}" text-anchor="start" font-family="${font}" font-size="12" fill="#334155">${r.ops}</text>`)
    p.push(`<text x="548" y="${cy + 4.5}" text-anchor="start" font-family="${font}" font-size="12" fill="#64748b">${r.unit}</text>`)
  })
  p.push(`<line x1="24" y1="${top + rows.length * rowH}" x2="776" y2="${top + rows.length * rowH}" stroke="#94a3b8" stroke-width="1.2"/>`)
  p.push(
    `<text x="400" y="424" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">every chapter signs the same contract — one honest table, worst case, unit named</text>`,
  )
  p.push('</svg>')
  return p.join('')
}

/* Solution figure — THE BORROWED BOUNDARY MAP: the Algorithms book’s
   property above the contract line, this book’s property below it, the
   O register borrowed down across the line and returned with interest. */
function ds13BoundaryMapSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const topItems = [
    ['the recurrences — T(n) = 2T(n/2) + n', 'the tight-bound family — Θ, Ω and little-o'],
    ['the master method — the cookbook that solves them', 'the algorithm families — red-black trees live there'],
    ['the lower bounds — no comparison sort beats n log n', 'the growth craft itself — limits, bounds, proofs'],
  ]
  const botItems = [
    ['the probe unit — one array read plus one comparison', 'the exactness discipline — ⌈log₂ 60⌉ = 6'],
    ['the per-structure cost table — one table per chapter', 'the five-class register — borrowed, used honestly'],
    ['the nine structures — arrays through graphs, ch.2 to 8', 'the spine — one honest table, every chapter'],
  ]
  const p: string[] = []
  p.push(
    `<svg viewBox="0 0 800 476" role="img" aria-label="The borrowed boundary map: above the contract line, the Algorithms book owns the recurrences, the master method, the lower bounds, the tight-bound family, the algorithm families and the growth craft; below the line, this book owns the probe unit, the exactness discipline, the per-structure cost table, the five-class register, the nine structures and the spine. The O register is borrowed down across the line and returned with interest at chapter 9.">`,
  )
  p.push(
    `<text x="400" y="26" text-anchor="middle" font-family="${font}" font-size="14" font-weight="700" fill="#1e293b">the borrowed boundary — two books, one contract line</text>`,
  )
  // the lender's territory
  p.push(`<rect x="24" y="54" width="752" height="170" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>`)
  p.push(`<text x="400" y="78" text-anchor="middle" font-family="${font}" font-size="13" font-weight="700" fill="#7c3aed">the Algorithms book owns — the analysis craft</text>`)
  topItems.forEach(([left, right], i) => {
    const y = 104 + i * 24
    p.push(`<circle cx="52" cy="${y - 4}" r="3" fill="#7c3aed"/>`)
    p.push(`<text x="62" y="${y}" text-anchor="start" font-family="${font}" font-size="12" fill="#334155">${left}</text>`)
    p.push(`<circle cx="416" cy="${y - 4}" r="3" fill="#7c3aed"/>`)
    p.push(`<text x="426" y="${y}" text-anchor="start" font-family="${font}" font-size="12" fill="#334155">${right}</text>`)
  })
  // the contract line and its two crossings
  p.push(`<line x1="24" y1="258" x2="776" y2="258" stroke="#94a3b8" stroke-width="2" stroke-dasharray="7 5"/>`)
  p.push(`<text x="400" y="282" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="700" fill="#64748b">the contract line</text>`)
  p.push(`<line x1="230" y1="224" x2="230" y2="292" stroke="#7c3aed" stroke-width="2"/>`)
  p.push(`<polygon points="230,298 224,288 236,288" fill="#7c3aed"/>`)
  p.push(`<text x="140" y="246" text-anchor="middle" font-family="${font}" font-size="12" font-weight="700" fill="#7c3aed">the O register — borrowed</text>`)
  p.push(`<line x1="570" y1="298" x2="570" y2="230" stroke="#059669" stroke-width="2"/>`)
  p.push(`<polygon points="570,224 564,234 576,234" fill="#059669"/>`)
  p.push(`<text x="666" y="246" text-anchor="middle" font-family="${font}" font-size="12" font-weight="700" fill="#059669">returned with interest — ch.9</text>`)
  // this book's territory
  p.push(`<rect x="24" y="298" width="752" height="150" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.8"/>`)
  p.push(`<text x="400" y="322" text-anchor="middle" font-family="${font}" font-size="13" font-weight="700" fill="#059669">this book owns — the structures and their prices</text>`)
  botItems.forEach(([left, right], i) => {
    const y = 344 + i * 22
    p.push(`<circle cx="52" cy="${y - 4}" r="3" fill="#059669"/>`)
    p.push(`<text x="62" y="${y}" text-anchor="start" font-family="${font}" font-size="12" fill="#334155">${left}</text>`)
    p.push(`<circle cx="416" cy="${y - 4}" r="3" fill="#059669"/>`)
    p.push(`<text x="426" y="${y}" text-anchor="start" font-family="${font}" font-size="12" fill="#334155">${right}</text>`)
  })
  p.push(
    `<text x="400" y="464" text-anchor="middle" font-family="${font}" font-size="12" font-weight="700" fill="#d97706">borrow briefly · price honestly · return with interest — the whole contract in one line</text>`,
  )
  p.push('</svg>')
  return p.join('')
}

export const blocks13c: Block[] = [
  { kind: 'heading', text: 'The Borrowed Boundary, Drawn Honestly' },

  { kind: 'para', text: 'Time to pay the debt of honesty in full, because a borrowed vocabulary used without acknowledgement is how textbooks teach incantations. The analysis craft — the machinery that proves growth claims — belongs to the shelf’s *Algorithms* book, and the division of property is sharp. The lender owns the recurrences: the equations, of the shape $T(n) = 2T(n/2) + n$, that describe the cost of divide-and-conquer methods. The lender owns the master method: the cookbook that solves those recurrences without re-deriving the mathematics each time. The lender owns the lower bounds: the proofs that wall the prices in — among them the classical result that comparison sorting cannot beat the $n \\log n$ scale in the worst case, which is why the sort-once price of 360 is the register’s honest scale and not merely one supplier’s quotation. And the lender owns the full notation family — $\\Theta$, $\\Omega$, little-$o$ — with all its proof obligations. None of that machinery appears in this book except as a citation. And the citation names its chapter.' },

  { kind: 'para', text: 'This book’s property is smaller, sharper, and entirely its own: the per-structure cost table. One honest table per chapter, listing each structure’s operations and the class each one charges, priced in a named unit, worst case unless stated otherwise. The probe unit is this book’s coin. The exactness discipline — $\\lceil \\log_2 60 \\rceil = 6$, never “about 6” — is this book’s law, inherited from lesson 1.1’s ledgers, where the nine-probe name search and the four-probe binary walk were counted to the digit. The structures themselves — the nine of the map, from arrays to graphs — are this book’s territory through chapters 2 to 8. When a later chapter prices one of its operations, the price is ours and the proof of it — a recurrence, solved — is the lender’s. The chapter will say so at its table’s foot, every time. A cost table that hides where its proofs live is not honest.' },

  { kind: 'para', text: 'One more piece of the exactness discipline, because the borrowing must not blur what this book counts exactly. The register’s exponents live among the real numbers, but probes are whole: a walk that mathematically wants 5.91 comparisons pays 6. The notation for that rounding-up is the ceiling, written ⌈x⌉ — the smallest integer not smaller than x. This is why the binary worst case on the festival manifest is $\\lceil \\log_2 60 \\rceil = 6$, exact, certified by the sandwich $2^5 = 32 < 60 \\le 64 = 2^6$ — and not “about 6”. A count is a count. The same discipline ran all through lesson 1.1’s ledgers — the 9 probes that found Indrayani, the 15 that exhausted the unsorted roster, the 4 of the mids walk 8, 12, 10, 11 — and it will run through every table from chapter 2 onward. The floor, ⌊x⌋ — the largest integer not larger than x — will earn its keep in chapter 5, where tree levels round the other way. A book that rounds carelessly at the small end is teaching you to guess at the large end. This book refuses.' },

  { kind: 'callout', tone: 'theorem', title: 'The floors-and-ceilings law', text: '$\\lceil \\log_2 60 \\rceil = 6$ EXACT — never “about 6”. The certification is the power-of-two sandwich: $2^5 = 32 < 60 \\le 64 = 2^6$. The same law prices the mela — $2^{10} = 1{,}024 < 1{,}200 \\le 2{,}048 = 2^{11}$, so $\\lceil \\log_2 1{,}200 \\rceil = 11$ — and the ladder’s rungs 120, 240, 480, 960 and 1,920 at 7, 8, 9, 10 and 11 the same way. Where this book prints a count, the count is exact; where the register prints a class, the class is honest about being a class.' },

  { kind: 'table', caption: 'The borrowed boundary as a census — who owns what, and where it lives. The exercises draw the same division as a map.', head: ['the item', 'who owns it', 'where it lives'], rows: [
    ['the five-class register, as used', 'borrowed', 'this chapter, then every cost table'],
    ['the recurrences', 'Algorithms', 'the sibling book’s divide-and-conquer chapters'],
    ['the master method', 'Algorithms', 'the sibling book’s cookbook'],
    ['the lower bounds (sorting cannot beat the $n \\log n$ scale)', 'Algorithms', 'the sibling book’s proofs'],
    ['the probe unit', 'this book', 'this lesson; every table, every chapter'],
    ['the per-structure cost table', 'this book', 'the spine: chapters 2 through 8'],
    ['the floors-and-ceilings exactness', 'this book', 'every count, from 1.1’s walks onward'],
    ['the red-black tree', 'Algorithms', 'named here, grown there'],
    ['the B+ tree', 'Database Management Systems', 'cross-referenced at chapter 5, grown there'],
  ] },

  { kind: 'para', text: 'What does returning the loan with interest actually mean? Walk it forward. Chapters 2 through 8 publish their tables: arrays, lists, stacks, queues, trees, heaps, hash tables, graphs — each structure priced, each price honest, each proof either given in a line or cited to the lender. By chapter 9 the book owns a complete price list, and that is the interest. The borrowed register arrives as five abstract symbols and returns as five classes with a named structure standing under each one. At that point an algorithm’s fit to a structure can be argued from prices — this search needs a sorted array, that insertion pattern needs a linked head, this priority queue needs a heap — and the engineer holding the argument needs no recurrence solved on the spot to make it. The *Algorithms* book then takes its vocabulary back into richer territory: lower-bound proofs, algorithm design families, the red-black trees this book names but never grows. Two books, one boundary. And the reader who works through both holds the whole craft.' },

  { kind: 'heading', text: 'The Spine of the Book: One Honest Table per Structure' },

  { kind: 'para', text: 'Here is the discipline this lesson exists to install, pinned once and honoured everywhere after: every later chapter prices operations against structures on one honest table. The columns never change — the operations a structure offers, the class each one charges, the unit the prices are counted in, worst case unless a stated average is quoted. The rows are the chapters, and the register below names them all. Read it as a promise, not a table of contents. By the time the book ends you will be able to reproduce every row from memory, priced — because pricing them is what the chapters are for. The GATE lens matters here too, and it is drawn below the list.' },

  { kind: 'list', marker: 'decimal', items: [
    'Chapter 2 — arrays and strings: access, insert, delete, search — the address-arithmetic contract; access already priced $O(1)$ by this lesson’s berth witness.',
    'Chapter 3 — linked lists: the same four operations — the two-prices preview becomes a full table: computed strides against walked couplings.',
    'Chapter 4 — stacks and queues: push, pop, peek, enqueue, dequeue, front — the plate and tea-stall censuses of lesson 1.2 repriced in probes.',
    'Chapter 5 — trees: search, insert, delete, traverse — priced on the height, where the floor notation returns.',
    'Chapter 6 — heaps: insert, extract, peek — the priority queue’s contract, priced on the heap’s height.',
    'Chapter 7 — hash tables: insert, lookup, delete — priced on the load factor, the table’s own crowding measure.',
    'Chapter 8 — graphs: add edge, list neighbours, traverse — priced on the vertex and edge counts together, with the Mathematics shelf’s *Discrete Mathematics* owning the graph theory as mathematics.',
  ] },

  { kind: 'callout', tone: 'exam', title: 'THE GATE LENS', text: 'GATE CSE Section 4 — “Programming and Data Structures” — names the roster this register opens: arrays, stacks, queues, linked lists, trees, BSTs, heaps. Chapters 2 through 6 of this book walk exactly that roster. And the examination’s standing question form is time-complexity identification: a fragment or an operation is described, and the class must be named. The drill this lesson arms you for is three moves. Count the honest unit (how many probes, in terms of n?). Find the doubling habit (what happens at 2n?). Name the rung. The register plus the doubling habits is the complete toolkit. And the wrong options the paper offers are usually a neighbouring rung — linearithmic quoted for quadratic, logarithmic quoted for linear.' },

  { kind: 'para', text: 'The contract closes where it opened, at a price tag. You now hold the register and can read it: five classes, five habits, five railway witnesses — the computed berth, the halved manifest, the roll call, the borrowed sort, the platform handshake. You can write it: $O(1)$, $O(\\log n)$, $O(n)$, $O(n \\log n)$, $O(n^2)$ — each meaning growth up to a constant, each honestly borrow-marked. And you can demand it: no cost table in the rest of this book gets to price in an unnamed unit, quote an average while implying a worst case, or round a count that could have been exact. One station remains on this chapter’s line — the unit review, which re-runs the three lessons’ witnesses and hands you the map of the road ahead. Beyond it, chapter 2 opens the first structure on the table: arrays and strings, the contiguous contract, address arithmetic. And its most important row, you now know, was priced a lesson early — by a conductor who never once searched for a berth.' },

  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'This book prices every cost table in one honest unit. What, exactly, is one probe?',
      options: [
        'One millisecond of search time on the reference machine — the unit a stopwatch reads.',
        'One array read, with comparisons thrown in free — the verdict costs nothing.',
        'One pass of the enclosing loop, whatever that pass does — the unit a profiler counts.',
        'One comparison between two names — the read that fetched the names is overhead, not price.',
        'One array read plus one comparison — two named parts, and no hiding place for extra work.',
      ],
      answer: 4,
      explain: 'The pinned unit: one probe = one array read plus one comparison. Every walk in lesson 1.1 was counted in exactly this currency — the 9 that found Indrayani, the 15 that exhausted the roster, the 4 of the mids walk. Option 0 prices time, which is machine-dependent: the same walk pays the same count on every machine ever built, and only the clock differs. Option 1 forgets that the verdict is real work — a search without comparisons is not a search. Option 2 counts iterations, but a loop pass is not a fixed currency: one pass may hide one read, three reads or none. Option 3 inverts the honesty — the read is half the work of every search, and a unit that ignores it underprices every walk ever taken.',
    },
    {
      q: 'The reservation chart is pinned to the coach door. Why is berth $i$ priced $O(1)$?',
      options: [
        'Because the coach is small — 60 berths scan quickly enough to count as constant work.',
        'Because berth $i$ sits at offset base + $i$ — the address is computed by arithmetic, never searched for.',
        'Because berths are numbered in ascending order, so a binary walk finds berth $i$ in $\\lceil \\log_2 60 \\rceil$ probes.',
        'Because the conductor memorised the chart this morning — the lookup is cached in a human head.',
        'Because every berth read is followed by exactly one comparison, and one comparison is constant work.',
      ],
      answer: 1,
      explain: 'The pinned witness: berth $i$ of a coach sits at offset base + $i$ — the seat number is COMPUTED, not searched. No positions are walked and no range is halved. Arithmetic names the address in one stride, and the price does not move whether the coach holds the festival’s 60 berths or the mela’s 1,200. Option 0 confuses smallness with constancy — “small enough” expires the moment $n$ grows, while the class $O(1)$ never does. Option 2 invents a search where none exists: the berth’s place is not looked for at all, so the logarithm never enters. Option 3 leans on a human cache, and no price tag in this book may depend on somebody’s memory. Option 4 describes the probe unit rather than the witness — the berth read pays its read and skips the comparison entirely, because nothing is searched.',
    },
    {
      q: 'Sorting the 60-passenger festival manifest once — what does the borrowed $O(n \\log n)$ register price it at, in probe-units?',
      options: [
        '60 probe-units — the manifest is only read once.',
        '66 probe-units — the 60 reads plus the 6-probe binary search that follows.',
        '354 probe-units — the 360 scale minus the 6-probe search that comes free with the sort.',
        '360 probe-units — the scale $60 \\times 6$, one binary-worst round per name.',
        '1,770 probe-units — the same as the festival handshake, since both touch all the passengers.',
      ],
      answer: 3,
      explain: 'The pinned price: sorting the 60-manifest once costs the scale $60 \\times 6 = 360$ probe-units — the linear pass (60) priced against the logarithmic rounds ($\\lceil \\log_2 60 \\rceil = 6$), taken on loan from the lender’s chapters. Option 0 quotes the roll call: 60 is the price of READING the manifest, not of sorting it. Option 1 adds where the register multiplies — $60 + 6 = 66$ is one pass plus one search, not the sort’s structure. Option 2 subtracts a discount nobody granted — the scale is 360 exact, and nothing about the sort comes free. Option 4 quotes the handshake — 1,770 is the all-pairs greeting count, the quadratic witness, a different job entirely.',
    },
    {
      q: 'The boundary is drawn honestly. In the division this lesson pins, what does THIS book own?',
      options: [
        'The per-structure cost table — the prices the structures charge, one honest table per chapter.',
        'The recurrences — the $T(n) = 2T(n/2) + n$ equations that describe divide-and-conquer costs.',
        'The master method — the cookbook that solves those recurrences without re-deriving them.',
        'The lower bounds — the proofs that no comparison sort beats the $n \\log n$ scale.',
        'The asymptotic craft itself — growth up to a constant, in all its forms and notations.',
      ],
      answer: 0,
      explain: 'The pinned division: the *Algorithms* book owns the analysis craft — the recurrences, the master method, the lower bounds — and this book owns the per-structure cost table, the prices the structures charge. Options 1, 2 and 3 name the lender’s property item by item: the recurrence equations, the cookbook that solves them, and the proofs that wall the sort prices in — each lives in the sibling book, cross-referenced, never duplicated. Option 4 overreaches the farthest: the craft as a whole — the notation family, the proof techniques, the lower-bound machinery — is exactly what is NOT borrowed. Only the five-class register is, used honestly and returned with interest at chapter 9.',
    },
    {
      q: 'The manifest doubles from 960 to 1,920 passengers. What happens to the binary worst case, exactly?',
      options: [
        'It doubles too — 10 probes becomes 20.',
        'It holds at 10 — the ladder has run out of room at 960.',
        'It falls to 5 — the larger manifest spreads its probes over more names.',
        'It rises to 12 — one rung more than the mela’s 11, since 1,920 is larger than 1,200.',
        'It rises by exactly one probe, to 11 — $\\lceil \\log_2 1{,}920 \\rceil = 11$, since $2^{10} = 1{,}024 < 1{,}920 \\le 2{,}048 = 2^{11}$.',
      ],
      answer: 4,
      explain: 'The pinned ladder: every doubling adds exactly one probe — 960 pays 10, so 1,920 pays 11, certified by the sandwich $2^{10} = 1{,}024 < 1{,}920 \\le 2{,}048 = 2^{11}$. Option 0 applies the linear reflex to the logarithmic class — doubling the bill is what $O(n)$ does, not what $O(\\log n)$ does. Option 1 freezes a moving class: the ladder never runs out of room, and 1,920 buys its eleventh probe. Option 2 inverts the law — a larger problem never gets cheaper. Option 3 prices by size-competition instead of by the sandwich: 1,920 and 1,200 both sit between 1,024 and 2,048, so both pay 11 — being larger does not buy a rung of its own.',
    },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'The festival ladder, recited cold. Price all five classes on the 60-passenger Diwali Special — naming each witness and its exact count — and give each class’s doubling habit in one phrase.',
          solution: [
            'Take the constant class first: berth $i$ is read at base + $i$ — computed, not searched — so the witness pays one read, priced $O(1)$; when $n$ doubles, the bill does not move.',
            'So, the logarithmic rung: the PNR-sorted 60-manifest answers a binary search in at most $\\lceil \\log_2 60 \\rceil = 6$ probes, certified by $2^5 = 32 < 60 \\le 64 = 2^6$; each doubling of $n$ adds exactly one probe.',
            'Now, the linear rung: the roll call reads every name once — 60 probes, one per passenger, priced $O(n)$; a doubling reads twice as many.',
            'Now, the linearithmic rung: sorting the manifest once costs the borrowed scale $60 \\times 6 = 360$ probe-units, priced $O(n \\log n)$; a doubling costs slightly more than twice.',
            'Check the quadratic rung: every pair of the 60 greets — $\\frac{60 \\times 59}{2} = 1{,}770$ greetings, priced $O(n^2)$; a doubling nearly quadruples the bill.',
            'Hence the ladder, recited: 1 read · 6 probes · 60 probes · 360 probe-units · 1,770 greetings — five witnesses, five habits, one festival.',
          ],
          answer: '$O(1)$ at 1 read (unchanged on doubling); $O(\\log n)$ at 6 probes (+1 per doubling); $O(n)$ at 60 probes (×2); $O(n \\log n)$ at 360 probe-units (a little more than ×2); $O(n^2)$ at 1,770 greetings (nearly ×4).',
        },
        {
          q: 'The probe unit, defended. Define the probe in one sentence. Then explain why a millisecond, a loop iteration and a bare comparison each fail as the unit. Finally price: reading berth $i$ for any $i$; the binary worst case on the sorted 60-manifest; and the whole-manifest roll call — and say why lesson 1.1’s nine-probe walk was the same currency at a different job.',
          solution: [
            'Take the definition as pinned: one probe = one array read plus one comparison — the honest, two-part unit every table prices.',
            'So, the millisecond fails on machine-dependence: the same walk pays the same probe count on any machine ever built; only the clock changes.',
            'Now, the loop iteration fails on hidden work: one pass of a loop may read once, three times or never, so iteration counts are not a fixed currency.',
            'Now, the bare comparison fails by underpricing: the read that fetches the entry is half the work of every search, and a unit that ignores it is dishonest by a factor.',
            'Check the three prices: berth $i$ costs one computed read at base + $i$, $O(1)$; the binary worst case on the sorted 60 costs $\\lceil \\log_2 60 \\rceil = 6$ probes; the roll call costs 60 probes, $O(n)$.',
            'Hence the nine-probe walk of lesson 1.1 — the name search that found Indrayani at position 9 — is the same currency at a different job: nine reads, nine comparisons, one linear scan by name on a roster sorted only by PNR.',
          ],
          answer: 'One probe = one array read plus one comparison; berth $i$: one computed read, $O(1)$; binary worst on 60: 6 probes; roll call: 60 probes; the nine-probe name walk is the same unit doing linear work.',
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: 'The mela on the stair. The Mela Special carries 1,200 passengers against the festival’s 60. Place 1,200 on the doubling ladder, prove its binary worst case with the power-of-two sandwich, confirm it with the halving chain, and recite the twenty-fold honesty.',
          solution: [
            'Take the ladder’s neighbouring rungs first: the pins price 960 at 10 probes and 1,920 at 11, and 1,200 sits between the two sizes.',
            'So, the sandwich: $2^{10} = 1{,}024 < 1{,}200 \\le 2{,}048 = 2^{11}$, so $\\lceil \\log_2 1{,}200 \\rceil = 11$ — the mela pays the top rung’s price, the same as 1,920.',
            'Now, the halving chain confirms it: 1,200 → 600 → 300 → 150 → 75 → 38 → 19 → 10 → 5 → 3 → 2 → 1 — one probe per arrow, taking the live range to a single name.',
            'Check the arrow count: ten arrows halve 1,200 down to 2, and the eleventh takes 2 to 1 — eleven probes, exactly, with the ceiling rounding every half-name up.',
            'Hence the twenty-fold honesty: $1{,}200 / 60 = 20$ times the passengers for $11 - 6 = 5$ extra probes — the logarithm’s gift, recited exactly.',
          ],
          answer: '1,200 sits between 960 and 1,920 and pays their rung’s price: $\\lceil \\log_2 1{,}200 \\rceil = 11$ probes — twenty times the roster, five extra probes.',
        },
        {
          q: 'The spine, produced. Name the register of tables to come — chapters 2 through 8, the structure each prices, and the operations each chapter will price — and state the discipline every one of those tables signs. Where a price is already pinned, say it.',
          solution: [
            'Take the discipline first, as pinned: every chapter prices operations against structures on one honest table — worst case by default, unit named at the head, counts exact wherever counting is possible.',
            'So, chapter 2, arrays and strings: access, insert, delete, search — and access is already priced $O(1)$ by this lesson’s berth witness, base + $i$ computed, never searched.',
            'Now, chapter 3, linked lists: the same four operations — and the two-prices preview already pins the pair: array access $O(1)$ against linked walking $O(n)$; array head-insert $O(n)$ shifting against linked re-coupling $O(1)$.',
            'Now, chapters 4 through 8: stacks and queues (push, pop, peek, enqueue, dequeue, front — the plate and tea-stall censuses repriced); trees (search, insert, delete, traverse — priced on the height); heaps (insert, extract, peek — priced on the heap’s height); hash tables (insert, lookup, delete — priced on the load factor); graphs (add edge, list neighbours, traverse — priced on the vertex and edge counts).',
            'Check the roster against the GATE line: chapters 2 through 6 open exactly the Section 4 names — arrays, stacks, queues, linked lists, trees, BSTs and heaps — with chapter 7’s hash tables and chapter 8’s graphs completing the nine structures of the map.',
            'Hence the spine: seven tables, one contract each, prices to come — the register the solution figure draws.',
          ],
          answer: 'ch.2 arrays and strings (access already $O(1)$); ch.3 linked lists (the two-prices preview pinned); ch.4 stacks and queues; ch.5 trees; ch.6 heaps; ch.7 hash tables; ch.8 graphs — one honest table per chapter, worst case, unit named.',
          figures: [
            {
              caption: 'The cost-table promise board: the register of chapters 2 to 8 — each row naming the structure its chapter prices, the operations it will price, and the unit that prices them. Chapter 2’s access row is already written by this lesson’s berth witness; the remaining prices are the chapters’ own to publish.',
              svg: ds13CostTableSvg(),
            },
          ],
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: 'The mela priced two ways. Price the mela’s sort-once on the borrowed register and the mela’s handshake exactly; compare each with the festival’s 360 and 1,770; and say what the twenty-fold roster did to each bill.',
          solution: [
            'Take the sort first: the borrowed $O(n \\log n)$ scale prices the 1,200-manifest at $1{,}200 \\times 11 = 13{,}200$ probe-units — the mela’s binary worst case is 11.',
            'So, the handshake: each of the 1,200 greets the other 1,199 — $1{,}200 \\times 1{,}199 = 1{,}438{,}800$ ordered greetings — and halving the double count gives 719,400 greetings.',
            'Now, compare the sorts: 360 against 13,200 — about thirty-seven times the bill for twenty times the roster, because each round also costs 11 probes where the festival’s cost 6 ($13{,}200 / 360 \\approx 36.7$).',
            'Check the handshakes: 1,770 against 719,400 — just over four hundredfold ($719{,}400 / 1{,}770 \\approx 406$), against the pure quadratic law’s $20^2 = 400$, the excess coming from the $-n$ correction inside $\\frac{n(n-1)}{2}$ shrinking in relative terms.',
            'Hence the moral, priced: the logarithmic search barely moved (6 → 11), the linear work moved exactly twentyfold (60 → 1,200), the sort moved about thirty-sevenfold (360 → 13,200) — and the handshake moved four hundredfold (1,770 → 719,400). Class is destiny.',
          ],
          answer: 'Mela sort: 13,200 probe-units, about 36.7 times the festival’s 360; mela handshake: 719,400 greetings, about 406 times the festival’s 1,770 against the quadratic law’s 400 — while the binary search moved only 6 → 11.',
        },
        {
          q: 'The boundary, drawn. Divide the census: for each item, say whether the Algorithms book owns it or this book does — the recurrences; the master method; the lower bounds; the five-class register as used; the probe unit; the per-structure cost table; the floors-and-ceilings exactness; the red-black tree; the B+ tree. Then state what returning the loan with interest at chapter 9 means.',
          solution: [
            'Take the lender’s column first: the recurrences (the $T(n) = 2T(n/2) + n$ equations that describe divide-and-conquer costs), the master method that solves them, the lower bounds that wall the prices in — and the red-black tree, named in this book but grown in the Algorithms book.',
            'So, the borrowed item: the five-class register itself — $O(1)$ through $O(n^2)$ — borrowed for this chapter, used honestly in every later table, with the notation’s own theory left with the lender.',
            'Now, this book’s column: the probe unit (one array read plus one comparison), the per-structure cost table — one honest table per chapter, the spine — and the floors-and-ceilings exactness ($\\lceil \\log_2 60 \\rceil = 6$, never “about 6”).',
            'Now, the third book: the B+ tree belongs to Database Management Systems — the disk-scale structures are that book’s territory, cross-referenced at chapter 5, grown there.',
            'Check what the return means: at chapter 9 every structure stands priced, so an algorithm’s fit to a structure can be argued from prices — the register comes back worth more than it left, because every class now has a named structure standing under it.',
            'Hence the contract line, drawn: borrow briefly, price honestly, return with interest — the solution figure draws the same map.',
          ],
          answer: 'Algorithms owns the recurrences, the master method, the lower bounds and the red-black tree; the five-class register is the borrowed item; this book owns the probe unit, the cost table and the exactness; the B+ tree is the DBMS book’s, cross-referenced at ch.5; the return means every class backed by a priced structure by chapter 9.',
          figures: [
            {
              caption: 'The borrowed boundary map: the Algorithms book’s property above the contract line — the recurrences, the master method, the lower bounds, the tight-bound family, the algorithm families and the growth craft; this book’s property below it — the probe unit, the exactness discipline, the cost table, the five-class register, the nine structures and the spine. The O register crosses the line down as a loan and returns with interest at chapter 9.',
              svg: ds13BoundaryMapSvg(),
            },
          ],
        },
      ],
    },
  ] },
]


const lesson13: Lesson = {
  id: 'ds-complexity-contract-borrowed',
  number: '1.3',
  title: 'The Complexity Contract, Borrowed',
  concepts: [
          'The probe unit: one array read plus one comparison',
          'The constant class: berth i at base + i, computed not searched',
          'The doubling ladder: every doubling adds exactly one probe',
          'The borrowed boundary: Algorithms owns the craft, this book owns the tables',
          'The cost-table discipline: operations priced on one honest table',
  ],
  objectives: [
          'Define the probe and price the five register classes on the festival world',
          'Walk the doubling ladder 60-120-240-480-960-1920 through 6-11',
          'Price the sort-once investment: 60 probes deep against the linear 60',
          'Price the handshake: 60 passengers, 1,770 greetings on the platform',
          'Name the borrowed boundary: what this book prices and what Algorithms owns',
  ],
  prerequisites: ['ds-abstract-data-type-idea'],
  sources: ['cs-ds-clrs3e', 'cs-ds-sedgewick4e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks13a,
    ...blocks13b,
    ...blocks13c,
  ],
}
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


const lesson1R: Lesson = {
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

export const chapter1: Chapter = {
  number: 1,
  slug: 'the-organisation-of-data',
  title: 'The Organisation of Data',
  summary: 'Organisation beats brute force, and the price is a search\u2019s cost. The abstract data type is the honest contract: a structure promises what it does, never how it is kept. And the complexity vocabulary — borrowed briefly from Algorithms — prices every promise. It is the book\u2019s own spine for every later claim.',
  status: 'complete',
  lessons: [
  lesson11,
  lesson12,
  lesson13,
  lesson1R
  ],
  plannedLessons: [],
}
