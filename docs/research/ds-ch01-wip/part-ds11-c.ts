import type { Block } from '../../../src/data/library/types'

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
    text: 'The Amba Valley doubles as a festival corridor, and its two seasonal services give this lesson its bigger rosters. The **Diwali Special** — an evening extra train — carries 60 reserved passengers; the **Mela Special**, run for the valley fair, carries 1,200. Both manifests arrive from the same reservation system, on the same terms as the 8:05’s: PNR-ascending, always. Both therefore live in the two worlds of this lesson at once — an unsorted name column for the platform queries, a sorted PNR column for the desk — and the honest way to compare methods is to price the same question on both columns of both trains, worst case against worst case.',
  },

  {
    kind: 'para',
    text: 'The by-name census is brutal in its flatness. On the Diwali Special a platform query pays up to 60 probes — one per row, the whole manifest — and averages 30.5 on a successful search, exactly the arithmetic of the previous section scaled from fifteen to sixty. On the Mela Special the same query pays up to 1,200 probes, because twelve hundred rows offer no discount on brute force. The linear price is the crowd itself: $n$ rows, $n$ probes, $O(n)$ in the borrowed vocabulary. Nothing about the paper, the guard or the morning changes the count; a method that must read every row to be sure reads a crowd-sized number of rows.',
  },

  {
    kind: 'para',
    text: 'The by-PNR census, on the sorted column, is the reason this chapter exists. Sixty rows cost at most 6 probes, because thirty-two does not reach sixty and sixty-four covers it: $2^5 = 32 < 60 \\le 64 = 2^6$, so ⌈log₂ 60⌉ = 6. Twelve hundred rows cost at most 11, because $2^{10} = 1024 < 1200 \\le 2048 = 2^{11}$, so ⌈log₂ 1200⌉ = 11. Both ceilings are exact — never "about six", never "roughly eleven" — in the same way the 8:05’s four was exact: $2^3 = 8 < 15 \\le 16 = 2^4$. The floors-and-ceilings honesty is a habit this book keeps: an answer with no power sandwich behind it is a guess wearing notation.',
  },

  {
    kind: 'table',
    caption: 'The scale census — worst case by name (unsorted column) against worst case by PNR (sorted column), with the powers that pin each ceiling.',
    head: ['Manifest', 'Passengers', 'By name — linear worst', 'By PNR — binary worst', 'The power sandwich'],
    rows: [
      ['8:05 Ambavane service', '15', '15 probes', '4 probes', '2³ = 8 < 15 ≤ 16 = 2⁴'],
      ['Diwali Special', '60', '60 probes', '6 probes', '2⁵ = 32 < 60 ≤ 64 = 2⁶'],
      ['Mela Special', '1,200', '1,200 probes', '11 probes', '2¹⁰ = 1024 < 1200 ≤ 2048 = 2¹¹'],
    ],
  },

  {
    kind: 'para',
    text: 'One line of arithmetic in that table deserves to be read aloud, because it is the whole plot of this book compressed into a subtraction. The Mela carries twenty times the Diwali’s passengers — 1,200 against 60, and 1,200 ÷ 60 = 20 — yet its organised search costs five more probes, 6 against 11, not twenty times more. The linear price multiplied by twenty, exactly as crowds do; the halving price added five. The reason is the halving law itself: every doubling of the ledger adds at most one probe, and twenty-fold sits between four and five doublings, so the price climbs from six to eleven and stops. Multiplication versus addition — that is the difference organisation buys, and it widens with every passenger the valley sends.',
  },

  {
    kind: 'equation',
    latex: '\\frac{1200}{60} = 20 \\;\\text{fold the passengers}, \\qquad 11 - 6 = 5 \\;\\text{more probes}',
    note: 'Twenty times the passengers for five more probes: the linear column multiplies with the crowd, the halving column adds one probe per doubling.',
  },

  {
    kind: 'formula',
    name: 'Linear scan — worst and average',
    latex: 'n \\;\\text{probes worst}, \\quad \\frac{n+1}{2} \\;\\text{probes average success}',
    note: 'On $n$ unsorted rows: worst case $n$ probes (Omkar at 15 on the roster; 60 on the Diwali Special; 1,200 on the Mela), average successful walk $(n+1)/2$ — 30.5 on the festival sixty.',
  },

  {
    kind: 'formula',
    name: 'Binary search — worst case',
    latex: '\\lceil \\log_2 n \\rceil \\;\\text{probes worst}',
    note: 'On $n$ PNR-sorted rows: 4 on the fifteen-row roster (8 < 15 ≤ 16), 6 on the Diwali sixty (32 < 60 ≤ 64), 11 on the Mela twelve hundred (1024 < 1200 ≤ 2048).',
  },

  {
    kind: 'para',
    text: 'What did the organisation cost? The reservation system sorted each manifest once, at print time — the entry ticket, paid before the first query — and every search since has been drawing down that single payment. What the sort itself costs is a real and famous question, and it belongs to the Algorithms book: sorting has its own methods and its own price classes, cross-referenced there rather than duplicated here. This book’s share of the bargain is the one that follows the guard around: given an organised structure, what does each operation cost? The same honesty sets the shelf’s other boundaries — ledgers that outgrow a folder and live on disks grow into Database Management Systems’ B+ trees, cross-referenced at chapter 5, and the sets, relations and graph theory beneath the later chapters belong to the Mathematics shelf’s Discrete Mathematics, cross-referenced at chapter 8.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Sort once, search forever',
    text: 'The economic shape of the whole chapter: the linear scan pays $n$ on every query and needs nothing; the sorted ledger pays the sort once and then $\\lceil \\log_2 n \\rceil$ per query. Which wins depends on how many queries ride on one sort — a question this book prices honestly when sorting returns as a cross-reference, and a preview that lesson 1.3 turns into a vocabulary. On a festival timetable, where one printed manifest answers a platform-full of queries, the sort repays itself before the second tea break.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: traces and classes',
    text: 'The CSE examination’s Programming and Data Structures section names arrays, stacks, queues, linked lists, trees, binary search trees and heaps — the roster of structures this book opens, chapter by chapter. Two standing question forms live in this lesson already: the *trace* (given a roster, a target and a mid convention, list the probes — exactly this lesson’s ledgers, with mid positions 8, 12, 10, 11 asked as options) and the *complexity identification* (match a described walk to $O(n)$ or $O(\\log n)$ — lesson 1.3’s register). A student who can run the halving walk cold on a fifteen-row ledger already holds the trace form.',
  },

  { kind: 'heading', text: 'What organisation bought' },

  {
    kind: 'para',
    text: 'Collect the lesson’s counts in one breath. On the 8:05’s fifteen rows: nine probes for Indrayani by name, fifteen for Omkar or for any absent name, and four for any PNR question, present or absent — the found walk and the absent walk alike. On the Diwali’s sixty: sixty at worst and 30.5 on average by name, six by PNR. On the Mela’s twelve hundred: 1,200 against 11. Every pair is the same sentence at a different volume: organisation converts a price that multiplies with the crowd into a price that barely moves.',
  },

  {
    kind: 'para',
    text: 'The deeper purchase is the discipline, not the number. Organisation is a promise kept in the arrangement of data — ascending on a chosen key — and it is strictly per-key: the PNR sort bought the refunds desk its four probes and the Cheladi bus none of its nine. So the engineer’s standing questions take shape. What does a given arrangement promise, and to which operations? What does each promise cost per query? The first question is lesson 1.2’s — the contract idea: what a structure promises, never how it keeps the promise. The second is lesson 1.3’s — the borrowed complexity vocabulary in which every cost in this book will be written. Together they are the spine: from chapter 2 onward, every structure walks onto the table and is priced on it.',
  },

  {
    kind: 'para',
    text: 'The close of the lesson is the doorstep of the book. Brute force was measured, not mocked: it is always correct, it needs no precondition, and on a fifteen-row roster nine probes against four is a difference too small to fight about. The fight arrives with the crowds — sixty, then twelve hundred — where the honest counts separate into $O(n)$ and $O(\\log n)$ and stay separated for as long as the ledger grows. The Amba Valley Railway will carry every chapter of this book, and the manifest will keep its two worlds: questions asked of unsorted columns will walk, and questions asked of sorted ones will halve. Next lesson the ledger becomes a contract — the five verbs of the List, the disciplines of the stack and the queue — and the structures of chapters 2 through 8 begin arriving to be priced.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The 8:05’s roster is sorted by PNR. Cheladi asks for Indrayani by name; she sits at position 9. How many probes does the by-name scan pay, and why?',
        options: [
          '4 probes — the ceiling law ⌈log₂ 15⌉ = 4 covers every question on the roster.',
          '15 probes — every by-name walk pays the worst case.',
          '9 probes — the scan reads every row up to the target and cannot stop earlier.',
          '1 probe — the manifest is sorted, so the first read locates any target.',
          '30.5 probes — the average festival walk transfers to the roster.',
        ],
        answer: 2,
        explain: 'The by-name question is asked of the name column, which is not sorted, so no verdict but "walk on" is ever certified: the scan reads positions 1 through 9 and pays 9 probes. Option 0 quotes the halving walk’s price on the sorted PNR column — the organisation the name column does not have. Option 1 is the worst case, paid only when the target sits at position 15 (Omkar) or is absent; Indrayani’s walk stops at 9. Option 3 confuses sortedness on PNR with sortedness on name. Option 4 is the Diwali Special’s average on sixty rows, not this roster’s count on fifteen.',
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
        explain: 'The window opens as the whole ledger, low 1 and high 15, and the mid is $(1 + 15) \\div 2 = 8$: Harsh’s row, PNR 45264, read first. Option 1 names the second probe, reached only after the first verdict "too small" moves low to 9. Option 2 names the third probe. Option 3 names the fourth and final probe — the walk earns its way to Kiran row by row, it does not start there. Option 4 describes the linear scan, which opens at the head because the name column promises nothing.',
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
        explain: 'The fourth probe reads mid 9 — Indrayani, 45905 — with the verdict "too small": low moves to 10, overtakes high at 9, and the empty window halts the walk at 4 probes. The last live suspicion lay between Indrayani (45905, position 9) and Jayant (46546, position 10), so the insertion point falls exactly there. Option 0 is the gap a target just above 44603 but below 45264 would fall into — 46000 is far above it. Option 1 was discarded when probe 3’s "too large" verdict kept only positions 9 through 11. Option 2 confuses the last row read with a found target: 45905 is not 46000, and the verdict was too small, not equal. Option 4 misunderstands the halt: the empty window is itself the certificate of absence, delivered in exactly ⌈log₂ 15⌉ = 4 probes.',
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
        explain: 'The halving law prices the walk at the ceiling of log₂ 1200, and the power sandwich reads $2^{10} = 1024 < 1200 \\le 2048 = 2^{11}$: ten probes conquer at most 1,024 rows, so the Mela needs the eleventh. Option 0 undercounts — 1,024 rows fall short of 1,200. Option 2 pads the ceiling: this book’s ceilings are exact, never rounded up for comfort, and the walk halts at 11 because 2,048 already covers 1,200. Option 3 quotes the Diwali Special’s ceiling on sixty rows, a far smaller ledger. Option 4 is the linear price on the unsorted name column — the by-PNR question is asked of the sorted column and never reads the crowd.',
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
        explain: 'By name the scan may read every row of an unsorted column: 60 probes at worst. By PNR the sorted column halves: ⌈log₂ 60⌉ = 6, because $2^5 = 32 < 60 \\le 64 = 2^6$. Option 1 substitutes the average successful walk, 30.5 — an arithmetic hope, not the worst case the question asks for. Option 2 pairs the linear worst with the Mela Special’s binary ceiling — 11 belongs to 1,200 rows, not to 60. Option 3 reverses the classes, pricing the unsorted walk at 6 and the sorted at 60, the opposite of everything this lesson counted. Option 4 quotes both of the Mela’s numbers — the twelve-hundred crowd, not the sixty.',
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
            q: 'The bus is held at Cheladi for Omkar. Walk the by-name scan on the 8:05 roster and state the probe count; then state what the same query costs when the name asked for has no berth at all.',
            solution: [
              'Take the roster as printed — fifteen rows, PNR 42917 through 49357 — and the query: Omkar, by name, on the unsorted name column.',
              'Now, the scan reads positions 1 through 14 — Vaishali, Rohan, Tanmay, Snehal, Pratik, Urmila, Gauri, Harsh, Indrayani, Jayant, Kiran, Laxmi, Manisha, Nilesh — each read a probe, each verdict "walk on".',
              'So, at position 15 the scan reads Omkar, PNR 49357 — found, on the fifteenth probe.',
              'Check the law: no target can sit deeper than the last row, so 15 is the worst case on this roster — and an absent name cannot stop the scan any earlier.',
              'Hence a by-name search for Omkar pays 15 probes, and a by-name search for a passenger who never booked pays the same 15: absence is certified only by exhaustion.',
            ],
            answer: 'Omkar is found at position 15 on the 15th probe; an absent name also exhausts all 15 probes — the worst case either way.',
          },
          {
            q: 'On the Diwali Special’s sixty-row manifest, by-name searches are asked of the unsorted name column. Compute the average cost of a successful walk, and state the worst case.',
            solution: [
              'Take the sixty possible targets: the passenger at position $k$ is found after exactly $k$ probes, so the successful costs are $1, 2, \\ldots, 60$.',
              'So, the average is the total paid over all targets divided by sixty: $(1 + 2 + \\cdots + 60)/60$.',
              'Now, pair the ends — $1 + 60$, $2 + 59$, and so on — thirty pairs each summing to 61, for a total of $60 \\times 61 / 2 = 1830$.',
              'Check the arithmetic: $1830 / 60 = 30.5$ probes — the pinned festival average, $(1 + 60)/2$.',
              'Hence a successful by-name walk on the Diwali Special averages 30.5 probes, while the worst case pays the whole manifest: 60.',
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
              'Now, probe 1: mid 8 reads Harsh, 45264 — too small, so positions 1 to 8 are discarded and the window narrows to 9 to 15, seven rows.',
              'So, probe 2: low 9, high 15, mid 12 reads Laxmi, 47731 — too large; the window narrows to 9 to 11, three rows.',
              'Now, probe 3: low 9, high 11, mid 10 reads Jayant, 46546 — too small; the window narrows to position 11 alone.',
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
              'Check the halt: the window is empty — low has overtaken high — so 46000 books no berth, certified at 4 probes.',
              'Hence the verdict lands in the gap between Indrayani 45905 and Jayant 46546: that gap is the insertion point, where a 46000 booking would sit had it existed.',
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
              'Check the linear prices for contrast: 60 and 1,200 — the crowd itself, one probe per row.',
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
              'Take the proposal at its word: the ledger is treated as if names climbed with position, so mid verdicts would be licensed for the name column.',
              'Now, run the trace for a target the roster actually holds: Pratik, by name. Probe 1 reads mid 8 — Harsh — and "Pratik" sorts after "Harsh", so the verdict says too small: keep positions 9 to 15.',
              'So, the walk discards positions 1 to 8 unread — but Pratik sits at position 5, inside the discarded half.',
              'Check the cause: the name column keeps no promise (Vaishali rides at position 1, Gauri at 7), so no verdict but "walk on" is certified — the sort-honesty of section 2.',
              'Hence the proposal is unsound: it would certify a booked passenger absent. The honest repairs: pay for a name-sorted ledger once — a second organisation, spent on every name query — or route the query through the column that is already organised, the PNR.',
            ],
            answer: 'Unsound — searching Pratik by name discards his own position 5 at the first probe; repair by sorting once on the name key, or by querying the sorted PNR column instead.',
          },
        ],
      },
    ],
  },
]
