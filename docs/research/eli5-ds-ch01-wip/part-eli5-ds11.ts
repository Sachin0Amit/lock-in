import type { Lesson } from '../../src/data/library/types'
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


export const lesson11: Lesson = {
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
