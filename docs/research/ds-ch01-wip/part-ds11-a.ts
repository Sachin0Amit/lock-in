import type { Block } from '../../../src/data/library/types'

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
  { kind: 'heading', text: 'A valley line, a paper manifest and one honest question' },

  {
    kind: 'para',
    text: 'The Amba Valley Railway — the AVR, to everyone who works it — is a narrow-gauge heritage line that climbs out of the Hadshi flats into the Sahyadri foothills. Eight stations dot its length. From the junction at Hadshi the line climbs through Ghodegoan, Fagane, Ekveera, Dhamane, Cheladi and Bhorgiri before it terminates at Ambavane, the village at the head of the valley. The 8:05 morning service is the line’s quiet artery: two coaches, a guard with a leather folder, and — on most days — a short roster of reserved passengers booked through to the far end. Nothing about the railway is fast, and that is exactly why everything about it is disciplined: on a line this small, every mistake is visible by lunchtime.',
  },

  {
    kind: 'para',
    text: 'Reserved travel on the AVR is booked against a **PNR** — a Passenger Name Record — the five-digit reference the reservation system prints on every ticket. When the 8:05 is called, the system also prints the guard’s **manifest**: the list of that service’s reserved passengers, one row each, in print order. This lesson lives entirely inside one such manifest — the fifteen-passenger roster of the 8:05 — and inside the questions the day asks of it. The engineering fact that shapes everything is quiet but decisive: the system always prints the manifest **sorted by PNR, ascending**. Sorted is the entry ticket. A manifest arrives organised on that one column, or it does not arrive at all.',
  },

  {
    kind: 'para',
    text: 'Look at the roster below and read its two columns with an engineer’s eye. The PNR column climbs strictly, 42917 at the head of the ledger to 49357 at the tail — no repeated value, no step backwards. The name column does no such thing: Vaishali rides at position 1 while Gauri waits at position 7, and alphabetical order is nowhere in it. One sheet of paper therefore carries two different worlds: a column that keeps a promise and a column that keeps none. That distinction — **organisation is a property of a chosen key, not of the data as a whole** — will steer everything this book does, and this lesson is its first working proof.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The claim this book will defend',
    text: 'Organisation is not decoration; it is an engineering discipline with a price and a purchase. In this lesson brute force pays one price, an organised ledger pays another, and both prices are counted in the same honest unit. In lesson 1.2 we ask what a structure *promises*; in 1.3 we fix the vocabulary in which every price is written; from chapter 2 onward, every structure that joins this book is priced on one honest cost table. The Amba Valley Railway is our worked world, but the method is the method: find the unit, count the unit, compare the counts.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'manifest', def: 'The printed list of a service’s reserved passengers — the data under examination for this entire lesson.' },
      { term: 'PNR (Passenger Name Record)', def: 'The five-digit booking reference printed on a ticket; the reservation system sorts every manifest by this key.' },
      { term: 'roster', def: 'A service’s reserved passengers as one sequence; the 8:05’s roster runs fifteen rows, PNR-ascending.' },
      { term: 'probe', def: 'The unit every walk in this book is priced in: one read of one row plus one comparison of what was read against what is sought.' },
      { term: 'brute force', def: 'The method that refuses every shortcut: examine candidates one at a time until the answer appears. Always correct, never clever.' },
      { term: 'organisation', def: 'An arrangement of data that keeps a promise — ascending order on a chosen key — paid for once and spent on every query.' },
    ],
  },

  {
    kind: 'table',
    caption: 'The 8:05 Ambavane service — the fifteen-passenger roster, printed PNR-ascending (the entry ticket).',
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
    text: 'A word of vocabulary before the walking starts. A **key** is the column a question is asked of — PNR for the refunds desk, name for the platform. A sequence is sorted or unsorted only *relative to a key*, and a search method inherits its powers from that key and from nothing else. This is why the engineer’s first question on any roster is not "how big is it?" but "what is organised, and on what?" The 8:05 is fifteen rows organised on exactly one of its two keys; the festival trains later in this lesson are sixty and twelve hundred rows on the same terms. Size sets the stakes; organisation sets the price.',
  },

  {
    kind: 'para',
    text: 'The day’s work arrives as queries, and the 8:05’s morning brings two. Cheladi telephones first: a connecting bus is being held for a passenger named Indrayani — is she on the service? The Hadshi refunds desk telegraphs second: a booking under PNR 47187 has been cancelled in the system — does the number appear on this manifest or not? Both questions are answered from the same sheet of paper, yet they are not the same question at all. The first is asked of the name column, which keeps no promise; the second of the PNR column, which keeps a strict one. Before we may spend that promise, we must first pay the honest price of not having it.',
  },

  { kind: 'heading', text: 'Brute force first: the walk that reads every line' },

  {
    kind: 'para',
    text: 'Answer the Cheladi query the only way an unsorted column permits: read the manifest name by name, from the first row to the answer. This is the **linear scan** — sequential search, in the older books — and it is the honest face of brute force. The scan holds a single idea: the target either is the next row or is not, and no other fact can be certified along the way. Its cost is counted in **probes**, the unit this book will never abandon: one probe is one read of one row plus one comparison of what was read against what is sought. Nothing else is charged — no arithmetic, no memory, no cleverness — because on this question there is none to buy.',
  },

  {
    kind: 'para',
    text: 'One quiet assumption keeps the probe count honest: every probe costs the same, wherever it lands. Reading position 1 is one probe; reading position 15 is one probe; for the purposes of counting, the ledger lies flat. This is the analysis world’s flat-memory ideal — the Random Access Machine model of the classical texts — and it is borrowed, not owned: the Algorithms book on this shelf owns the full craft of machine-independent counting, and this book borrows the unit, names the boundary, and moves on. What we keep is the discipline: a walk is priced by counting probes, and a method is judged by comparing counts on the same roster. The count never depends on the guard’s eyesight or the paper’s quality — only on the order of reads.',
  },

  {
    kind: 'para',
    text: 'Two counts matter before the walk even begins. The **worst case** is the deepest possible walk — the answer that makes the scan read the most rows — and it is the promise a timetable can be built on: the guard who budgets for the worst case is never surprised. The **average case** is the arithmetic hope: add the costs of the equally likely targets and divide. Both counts will be pinned to real rosters in a moment, because a number printed without its walk attached is an opinion, not a cost. The walk law of this book is simple: every walk is counted aloud, probe by probe, on a roster you can point at.',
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
    text: 'Now walk it. The Cheladi query names Indrayani; the manifest lies PNR-sorted on the counter; and the scan cannot use that fact, because a sorted PNR column says nothing about where names sit. Every row read below is a probe, and the verdict column of the ledger is deliberately uniform: until the target itself is read, every verdict is the same verdict. Count the probes aloud — this roster is the one the whole lesson re-uses, so the walk is worth learning cold.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Find Indrayani by name — the walk that reads nine lines',
    steps: [
      'Take the roster exactly as printed — fifteen rows, PNR 42917 at position 1 through 49357 at position 15 — and the Cheladi query: one passenger, Indrayani, bus held.',
      'Now, the scan opens at position 1 and reads aloud: Vaishali, PNR 42917 — not Indrayani, walk on. Position 2: Rohan, 43118 — walk on. Position 3: Tanmay, 43452 — walk on.',
      'So, the scan works through the middle of the sheet: Snehal at 43780, Pratik at 44019, Urmila at 44296 — three more probes, three more verdicts of walk on.',
      'Now, positions 7 and 8 read Gauri, 44603, and Harsh, 45264 — names that alphabetically *precede* Indrayani — and the scan cannot use that fact, because the name column promises nothing.',
      'Check position 9: Indrayani, PNR 45905 — found, on the ninth probe.',
    ],
    answer: 'Indrayani rides at position 9; the by-name scan pays 9 probes.',
  },

  {
    kind: 'table',
    caption: 'The probe ledger of the by-name walk — nine probes, every verdict the same until the target.',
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
    text: 'The ladder pays its worst without drama. Had the bus been held for Omkar — position 15, PNR 49357 — the same scan would have read the entire sheet and answered on the fifteenth probe. Had Cheladi asked for a name with no berth at all — Madhur, say, who never booked — the scan would still have read all fifteen rows, because on an unsorted column the only certificate of absence is exhaustion. The worst case of the linear scan is the roster itself: fifteen probes on fifteen rows, and on a bigger roster, one probe per row again. That flat, stubborn rate — $O(n)$ probes for a roster of $n$ rows — is the price of refusing organisation.',
  },

  {
    kind: 'para',
    text: 'Brute force has an average-case arithmetic too, and the festival season supplies the roster for it. The **Diwali Special** — an evening extra train — carries 60 reserved passengers, and its name column is as unorganised as the 8:05’s. A successful by-name search for the passenger at position $k$ pays exactly $k$ probes; averaged over all sixty equally likely targets, the cost is the pinned 30.5 probes. The derivation below runs the honest sum. Note what the average is not: it is not a promise. The guard who budgets 30.5 probes will be wrong on roughly half the queries; the guard who budgets 60 never is.',
  },

  {
    kind: 'derivation',
    title: 'The average successful walk on the Diwali sixty',
    statement: 'The Diwali Special carries 60 reserved passengers, and the by-name question must be answered on a manifest whose name column is unsorted. If the passenger being sought sits at position $k$, the scan pays exactly $k$ probes. What does a successful search cost on average?',
    steps: [
      { label: 'Take', formula: '1, 2, 3, \\ldots, 60', explanation: 'the sixty possible target positions, and with them the sixty possible successful walks: the scan for the passenger at position $k$ reads exactly $k$ rows before it answers.' },
      { label: 'So,', formula: '\\frac{1 + 2 + \\cdots + 60}{60}', explanation: 'the honest average divides the total paid over all sixty targets by the number of targets — every target is one equally likely query at the counter.' },
      { label: 'Now,', formula: '1 + 2 + \\cdots + 60 = \\frac{60 \\times 61}{2} = 1830', explanation: 'pair the ends — 1 with 60, 2 with 59, and so on — thirty pairs, each pair summing to 61.' },
      { label: 'Hence', formula: '\\frac{1830}{60} = 30.5', explanation: 'the average successful by-name walk on the festival manifest pays 30.5 probes — the pinned festival average, $(1 + 60)/2$.' },
    ],
    result: 'A successful by-name search on the Diwali Special averages **30.5 probes** — $(1+60)/2$ — while the worst case pays the whole manifest: **60**.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The organisation you have is the only organisation you can spend',
    text: 'The 8:05’s manifest is PNR-sorted — and that sort buys nothing for the Cheladi query. A sorted column certifies verdicts only about its own key: the PNR order lets us discard rows by PNR, never by name. The by-name walk paid nine probes while passing Gauri and Harsh, two names that alphabetically precede Indrayani — a sorted name column would have licensed an early stop, but no such column exists on this sheet. When a later exercise proposes the halving walk on an unsorted column, this callout is the refutation: a verdict is only as good as the promise that certified it.',
  },

  {
    kind: 'para',
    text: 'So the ledger stands: nine probes for a passenger nine rows deep, fifteen for the deepest, 30.5 on the average festival walk — the price of the question when nothing about the answer’s column is organised. The chapter’s question now sharpens into a comparison. The same sheet carries one column that *does* keep a promise, the refunds desk has already asked its question of exactly that column, and the next section walks the answer. What organisation costs, and what it buys, is about to become a countable difference — fifteen probes against four.',
  },
]
