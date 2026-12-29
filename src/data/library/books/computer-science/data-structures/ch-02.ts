import type { Block, Chapter, Lesson } from '../../../types'

/** Data Structures - chapter 2 "Arrays and Strings"
 * (whole-chapter 4-of-4: CS RUN 57, 2026-12-11 — the first structure on
 * the table, under the owner directive 'pause dbms and start authoring
 * data structure book and finish it completely'). The bank-first swarm:
 * pins-ds2.txt 43 witnesses ALL GREEN before any prose; four seats
 * authored against COMMON_SPEC + seat specs on the SAME railway world
 * (the 72-berth coaches C1-C8, the 8x72 reservation grid, the
 * station-name board). Seat 2.1 prices the contiguous contract (berth 37
 * at base + 144, the 23/36 adjacency, THE INSERT TRAP: 67 shifts with
 * the 73rd refused, berth 72 at base + 284, the cost table's first
 * rows); 2.2 walks the address arithmetic (Indrayani at base + 32, the
 * 576-cell / 2,304-byte grid, the grid dialect map: berth (3,25) at 168
 * elements = 672 bytes row-major against 194 = 776 column-major, the
 * 104-byte disagreement, the 0-based/1-based same-berth, the w-trap
 * 4,608, the 1,728-cell bay stack with the 744 offset); 2.3 boards the
 * strings (the name census 9/9/8/8/8/7/10/7 bytes, the O(n) sentinel
 * walk against the O(1) prefix, the Amba truncation to 4, Fagane +
 * Hadshi 13 bytes, the 16-slot overflow at 20); 2.R recites the unit
 * (the concept map, every witness re-run, the fresh drill (5,40) at
 * 327/1,308 against 316/1,264, the ch.3 doorstep). The KaTeX
 * single-backslash class (115 escapes) caught by scan_cs57 and doubled
 * at the part source before assembly. Quiz keys pairwise distinct,
 * banked-disjoint near-permutations against the 199-tuple ledger. The
 * palette is the DLD slate scheme — the library-wide standard.
 *
 * PROVENANCE: ground = cs-ds-skiena3e + cs-ds-csapp3e (Bryant &
 * O'Hallaron, CS:APP 3e, section 3.8, the banked extract) + cs-ds-webref
 * (the row/column-major formula census and the null-terminated-vs-
 * length-prefixed trade-off, the internet register with URLs, cited) +
 * cs-ds-clrs3e + cs-ds-gate-s4 — absorbed, never reproduced. OUR OWN
 * Amba Valley Railway world replaces the books' examples throughout.
 */
/* Seat 2.1 — “Arrays: the Contiguous Contract”. Part A: the berth-strip builder
   (coach C2 as one contiguous slab) + the opening third — the first structure
   walks onto the cost table and the three-clause contract is named (contiguous ·
   fixed capacity · constant-time access). World: the Amba Valley Railway, coach
   C2 of the rake C1..C8 — 72 berths, one 4-byte PNR record per berth; the 8:05
   roster of chapter 1 rides berths 1..15 (pins A01, A02, A07, B01, R01). */

/* ------------------------------------------------------------------ */
/* THE BERTH STRIP — the 72-berth coach as one contiguous cell strip:  */
/* berth 37 marked at base + 144, the forward walk 37 → 60 (23 berths */
/* = 92 bytes) and the back walk 37 → 1 (36 berths = 144 bytes),      */
/* berths 1 and 72 (base + 0 / base + 284) both one computed read.     */
/* ------------------------------------------------------------------ */
function ds21BerthStripSvg(): string {
  const W = 940
  const H = 296
  const stripX = 70
  const cellW = 11
  const cellH = 34
  const stripY = 84
  const stripBottom = stripY + cellH
  const center = (i: number) => stripX + (i - 1) * cellW + cellW / 2

  let cells = ''
  for (let i = 1; i <= 72; i++) {
    const x = stripX + (i - 1) * cellW
    let fill = '#e2e8f0'
    let stroke = '#94a3b8'
    if (i === 37) {
      fill = '#2563eb'
      stroke = '#2563eb'
    } else if (i === 1 || i === 72) {
      fill = '#059669'
      stroke = '#059669'
    } else if (i === 60) {
      fill = '#d97706'
      stroke = '#d97706'
    }
    cells +=
      '<rect x="' + x + '" y="' + stripY + '" width="' + cellW + '" height="' + cellH +
      '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1"/>'
  }

  const pill = (label: string, cx: number, anchor: 'left' | 'right' | 'center'): string => {
    const w = Math.round(label.length * 6.6) + 26
    const x = anchor === 'left' ? 8 : anchor === 'right' ? W - 8 - w : Math.round(cx - w / 2)
    const lx = Math.max(x + 6, Math.min(x + w - 6, cx))
    return (
      '<rect x="' + x + '" y="54" width="' + w + '" height="18" rx="9" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="' + (x + w / 2) + '" y="67" text-anchor="middle" font-size="12" fill="#1e293b">' + label + '</text>' +
      '<line x1="' + lx + '" y1="72" x2="' + lx + '" y2="' + stripY + '" stroke="#94a3b8" stroke-width="1"/>'
    )
  }

  let ticks = ''
  const ticked: { i: number; color: string }[] = [
    { i: 1, color: '#059669' },
    { i: 10, color: '#64748b' },
    { i: 20, color: '#64748b' },
    { i: 30, color: '#64748b' },
    { i: 37, color: '#2563eb' },
    { i: 40, color: '#64748b' },
    { i: 50, color: '#64748b' },
    { i: 60, color: '#d97706' },
    { i: 70, color: '#64748b' },
    { i: 72, color: '#059669' },
  ]
  for (const t of ticked) {
    const cx = center(t.i)
    ticks +=
      '<line x1="' + cx + '" y1="' + stripBottom + '" x2="' + cx + '" y2="' + (stripBottom + 8) +
      '" stroke="' + t.color + '" stroke-width="1"/>' +
      '<text x="' + cx + '" y="' + (stripBottom + 22) + '" text-anchor="middle" font-size="12" fill="' + t.color + '">' + t.i + '</text>'
  }

  const c37 = center(37)
  const c60 = center(60)
  const c1 = center(1)
  const vertical = (x: number, y2: number) =>
    '<line x1="' + x + '" y1="' + (stripBottom + 28) + '" x2="' + x + '" y2="' + y2 +
    '" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The berth strip: coach C2 drawn as seventy-two contiguous cells, one four-byte roster record each, berths numbered one to seventy-two. Berth thirty-seven is marked at base plus one hundred forty-four; the forward walk to berth sixty is twenty-three berths or ninety-two bytes; the back walk to berth one is thirty-six berths or one hundred forty-four bytes; berths one and seventy-two both cost one computed read." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="40" y="26" font-size="14" font-weight="700" fill="#1e293b">Coach C2 — seventy-two berths poured as one slab</text>' +
    '<text x="40" y="46" font-size="12" fill="#64748b">One 4-byte roster record per berth; berth i rides at base + 4·(i−1). Berth 37 is marked at base + 144.</text>' +
    pill('berth 1 · base + 0', c1, 'left') +
    pill('berth 37 · base + 144', c37, 'center') +
    pill('berth 72 · base + 284', center(72), 'right') +
    cells +
    ticks +
    vertical(c37, 162) +
    vertical(c60, 162) +
    vertical(c1, 204) +
    '<line x1="' + c37 + '" y1="162" x2="' + c60 + '" y2="162" stroke="#2563eb" stroke-width="1.8"/>' +
    '<polygon points="' + c60 + ',162 ' + (c60 - 12) + ',156.5 ' + (c60 - 12) + ',167.5" fill="#2563eb"/>' +
    '<text x="' + (c37 + c60) / 2 + '" y="183" text-anchor="middle" font-size="12" fill="#2563eb">forward: berth 60 − berth 37 = 23 berths · 92 bytes</text>' +
    '<line x1="' + c37 + '" y1="204" x2="' + c1 + '" y2="204" stroke="#7c3aed" stroke-width="1.8"/>' +
    '<polygon points="' + c1 + ',204 ' + (c1 + 12) + ',198.5 ' + (c1 + 12) + ',209.5" fill="#7c3aed"/>' +
    '<text x="' + (c37 + c1) / 2 + '" y="225" text-anchor="middle" font-size="12" fill="#7c3aed">back: berth 37 − berth 1 = 36 berths · 144 bytes</text>' +
    '<text x="40" y="254" font-size="12" fill="#1e293b">Both walks are one subtraction — the berth numbers already know the distance; memory only multiplies by the 4-byte width.</text>' +
    '<text x="40" y="276" font-size="12" fill="#64748b">One unbroken slab: 72 × 4 = 288 bytes. Berth 37 rides 144 bytes in, berth 72 rides 284 bytes in — both cost one computed read.</text>' +
    '</svg>'
  )
}

export const blocks21a: Block[] = [
  { kind: 'heading', text: 'The first structure walks onto the cost table' },

  {
    kind: 'para',
    text: 'Chapter 1 closed with a promise. It also left behind a price tag. The promise was a cost table — one honest grid. On it, every structure in this book will be priced, row by row, in the probe unit — chapter 1’s counting stick for work — and its complexity classes. The price tag hung on a door. Lesson 1.2 drew two futures for one List contract, and the array future already carried its two prices: $O(1)$ for a computed read and $O(n)$ for a head insert, printed as a preview and deliberately unearned. This chapter pays the first instalment. The first structure walks onto the table now. And it arrives the only way this book allows anything to arrive — on the Amba Valley Railway, wearing a coach number. You met this future on paper in lesson 1.2. Now you get to live inside it.',
  },

  {
    kind: 'para',
    text: 'Meet coach C2. It is one of the rake’s eight coaches, C1 through C8. Like every AVR coach, it is built to a single disciplined plan: seventy-two berths, numbered 1 to 72 in one unbroken sequence, one berth per passenger. For this chapter the railway does something quietly radical with that plan. It lets us look at the coach the way the reservation system does, not the way a passenger does. To a passenger, a berth is a bed and a window. To the system, a berth is a numbered slot — and what rides in the slot is not a mattress at all. It is a **record**: one roster entry, four bytes of memory holding a single integer, the PNR — the Passenger Name Record reference — of the passenger assigned to that berth. Seventy-two slots. Four bytes each. One number per slot.',
  },

  {
    kind: 'para',
    text: 'In memory, coach C2 is not a picture of a coach at all. It is a slab — one solid strip, like a chocolate bar poured in a single mould. The system reserves one unbroken block of $72 \\times 4 = 288$ bytes and lays the seventy-two records into it side by side: record 1 at the front, record 72 at the back, no gap, no marker and no spare room between them. That arrangement is the oldest and most consequential idea in this book, and it has a name. An **array** is a fixed number of identical records held in one **contiguous** block of memory, each record reached by its position rather than by searching. Say that sentence slowly; it carries the whole lesson. Everything in this lesson follows from that one sentence: the arithmetic that makes access free, the **ripple** — the wave of shifting records — that makes insertion dear, and the refusal that caps the roster.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'array', def: 'A fixed number of identical records held in one contiguous block of memory, in which each record is reached by its position, never by searching.' },
      { term: 'element (record)', def: 'What rides in one slot — for coach C2, one 4-byte integer holding a passenger’s PNR. The slot is the berth; this is what the berth carries.' },
      { term: 'index', def: 'The position number that names a slot — the berth number, 1 through 72 on our railway. Say the index, and the address follows.' },
      { term: 'base address', def: 'The memory address where the slab’s first byte sits — berth 1’s first byte. It is the anchor every offset in this lesson is measured from.' },
      { term: 'capacity', def: 'The number of slots the array was declared with — 72 for coach C2 — fixed at build time and never extended mid-journey.' },
      { term: 'contiguous', def: 'Occupying one unbroken block — berth $i + 1$ begins exactly where berth $i$ ends, four bytes down the slab.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The contract of the array — three clauses',
    text: 'An array is a fixed number of identical records in one contiguous block, and the contract has exactly three clauses. In five-year-old words: picture a long egg tray poured in one single piece — seventy-two identical pockets, side by side, with a number painted on every pocket. CONTIGUOUS: berth $i + 1$ begins exactly where berth $i$ ends — one slab, no gaps, no links between records. FIXED CAPACITY: the slab is declared with 72 slots at build time and is never grown mid-journey. CONSTANT-TIME ACCESS: the address of berth $i$ is computed from $i$ by one line of arithmetic, never found by searching. Every price in this lesson is one of these three clauses wearing a rupee sign — and a structure that quietly drops a clause is not a clever array but a different structure with different prices.',
  },

  {
    kind: 'para',
    text: 'Read the contract clause by clause. Each clause is a promise the machine keeps without being asked. The first clause is CONTIGUITY: berth $i + 1$ begins exactly where berth $i$ ends, four bytes further along the slab. No padding sits between records. No pointer leads from one record to the next. No empty berth is held back for growth. The records touch — and that touching is a quiet superpower. Contiguity is what turns a berth number into an address. It also makes every record’s position a matter of public arithmetic rather than private knowledge: anyone who knows where the slab starts can compute where any berth sits, without consulting a single berth on the way.',
  },

  {
    kind: 'para',
    text: 'The second clause is FIXED CAPACITY. The slab is poured at seventy-two slots, declared once at build time, and it is never stretched. Can you guess what happens when a seventy-third booking wants a berth on coach C2? The answer is not to extend the slab — the memory on either side of it is already spoken for. The answer is to refuse the booking, or to pour a new and bigger slab elsewhere and carry the records over. This clause is an honesty rather than an inconvenience, and this lesson will price it exactly. The day the 73rd passenger is refused at the door of a full coach is the day the fixed-capacity clause becomes visible. Chapter 3 exists, in large part, because of this clause.',
  },

  {
    kind: 'para',
    text: 'The third clause is CONSTANT-TIME ACCESS. The address of berth $i$ is computed from $i$ by arithmetic. It is never found by searching. Chapter 1 met this promise in its simplest uniform — lesson 1.3’s berth read, priced $O(1)$ because the berth’s address was the base plus its number, and the register — chapter 1’s honest price book — rounded the details away. The honest form of the promise carries the record width: berth $i$ rides at $\\mathrm{base} + 4 \\cdot (i - 1)$. The next section walks that arithmetic slowly — slowly enough to see every step of it. No probe is spent walking. No range is halved. No verdict is returned. One multiplication, one addition, one read.',
  },

  {
    kind: 'para',
    text: 'Where does this structure sit in the frame chapter 1 built? An abstract data type, chapter 1’s verb-first idea, names its verbs and hides its machinery. An array is machinery, not a contract — it is one honest answer to the List contract of lesson 1.2, the first of the two futures on that lesson’s plate. The List promised five verbs: access, length, search, insert, delete. The slab answers all five, and this lesson prices each answer on the 72-berth coach. Two verbs ride the arithmetic for free. One pays the ripple. One walks the records. One keeps a count. That is the honest way to meet any structure — never as a bundle of syntax, always as a priced answer to a published contract — and the array is the first answer this book can price completely.',
  },

  {
    kind: 'para',
    text: 'The morning service gives the slab its passengers. The 8:05 Ambavane service — the fifteen-passenger roster chapter 1 walked to exhaustion — books its reserved travellers into the head of coach C2. Fifteen records ride in berths 1 to 15, PNR-ascending, exactly as the manifest prints them. Berths 16 to 72 ride empty until the day fills them. An empty berth is not a hole in the slab. The four bytes exist; they are simply unwritten. That is why the coach’s **capacity** is 72, whether the morning carries fifteen records or a sell-out run carries all seventy-two. Keep berth 9 in view as you read the table: Indrayani’s record, position 9 of the chapter 1 roster, will be our first computed address in the next section.',
  },

  {
    kind: 'table',
    caption: 'The 8:05 Ambavane service takes its seats — fifteen roster records at the head of coach C2; berths 16..72 ride empty on the morning run.',
    head: ['Berth', 'Passenger'],
    rows: [
      ['1', 'Vaishali'],
      ['2', 'Rohan'],
      ['3', 'Tanmay'],
      ['4', 'Snehal'],
      ['5', 'Pratik'],
      ['6', 'Urmila'],
      ['7', 'Gauri'],
      ['8', 'Harsh'],
      ['9', 'Indrayani'],
      ['10', 'Jayant'],
      ['11', 'Kiran'],
      ['12', 'Laxmi'],
      ['13', 'Manisha'],
      ['14', 'Nilesh'],
      ['15', 'Omkar'],
    ],
  },

  {
    kind: 'para',
    text: 'Pause for a moment on what the machine actually does with the slab, because the array’s reputation for speed is earned below the reservation system, down in the memory itself. In the C view of memory — the view of our machine-level ground text — a declaration that asks for seventy-two integer records does two things. It reserves a contiguous region of $4 \\times 72$ bytes. And it binds the coach’s name to the address of that region’s first byte. That bound address is the **base address** — the anchor every offset in this lesson is measured from. After that, the hardware does the arithmetic of access unaided: a single load instruction can name the base, the berth **index** and the record width in one stride, and the memory hands back the record. The structure provides the layout. The machine provides the stride. Neither consults the other’s paperwork. That is why the array is fast by birth, not by effort — the layout itself does the work.',
  },

  {
    kind: 'para',
    text: 'One dialect note before the arithmetic starts — pinned now so it never surprises you later. Our berths count from 1. Berth 1 is the first record, berth 72 the last, because a railway numbers its berths that way. The C language counts from 0. So a C array of seventy-two integers offers indices 0 through 71, and its address law reads $\\mathrm{base} + 4 \\cdot i$ rather than $\\mathrm{base} + 4 \\cdot (i - 1)$. Both dialects name the same slab. The difference is one shift of the index, nothing more. Lesson 2.2 walks the two dialects carefully on the full reservation grid — that is where the examinations care about them. For this lesson, the railway’s 1-based numbering is our only dialect, and every offset below is honest to it.',
  },

  {
    kind: 'figure',
    caption: 'The berth strip: coach C2 drawn as it lives in memory — seventy-two touching cells, one 4-byte record each, berths 1 to 72 left to right. Berth 37 (blue) rides at base + 144; the forward walk to berth 60 (23 berths, 92 bytes) and the back walk to berth 1 (36 berths, 144 bytes) are each one subtraction. Berths 1 and 72 (green) both cost the same single computed read.',
    svg: ds21BerthStripSvg(),
  },

  {
    kind: 'para',
    text: 'Now read the strip with an engineer’s suspicion, because a picture can flatter what it draws. Look closer. Every cell in the figure is the same width — that is the identical-record clause, and without it the arithmetic below would be meaningless. Every cell touches its neighbours — that is the contiguity clause, and it is why “next berth” costs nothing to express. The strip has a first cell and a last cell, and nothing beyond either — that is the fixed-capacity clause, and section 3 will price what it forbids. And the two walks drawn beneath berth 37? They are not records moving at all. They are the arithmetic of distance, and the next section makes that literal: how many bytes from the base, how many from one berth to another, and why the answer never requires visiting the berths in between.',
  },

  {
    kind: 'para',
    text: 'So what does contiguity buy? The first purchase is the one this lesson keeps meeting: constant-time access, bought by arithmetic. The records are identical in size and unbroken in placement. So the berth number alone determines the address — nothing has to be consulted, followed or searched. The second purchase is packed space: the slab is nothing but records. Not one byte of the 288 is spent on couplings, markers or administrative links between records. The slab’s own shape already says who sits next to whom — the next berth is simply four bytes along. The linked future of lesson 1.2 will pay for every relationship it encodes, one coupling field per page, and chapter 3 will price that overhead honestly.',
  },

  {
    kind: 'para',
    text: 'The third purchase is quieter, and we name it honestly and lightly: **locality** — the habit of living close together in memory. Because the slab is one physical block, walking the berths in order walks memory in order. And the machines that run our programs reward visitors who stay close together: the cache keeps a neighbourhood of memory hot, betting that the next read lives near the last one. A structure whose records are scattered across memory pays for the scattering every time it walks. The array pays nothing. This book will not chase the cache down its hierarchy — that craft belongs to the computer-organisation texts — but every structure in this chapter carries a locality character, and the array’s is the best there is: perfect.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Chapter 1’s promise, paid in full view',
    text: 'Lesson 1.2 pinned two prices on the array future’s door — access $O(1)$, head insert $O(n)$ — and this lesson pays both, with named witnesses: berth 37’s computed address for the read, and a sixty-seven-shift ripple for the insert. Lesson 1.3 priced the constant class on a festival coach and called the berth read “the quietest superpower in this book.” The arithmetic in the next section is that superpower with its engine cover off. When the cost table’s first rows are printed in section 4, every cell will carry a witness you have already walked yourself. None of these prices is taken on trust. You will earn each one by hand.',
  },

  {
    kind: 'para',
    text: 'Here is the plan for the rest of the lesson. It follows the contract. The next section walks the contiguous witness — the address law, the offset ledger, and the position-blind honesty that charges berth 1 and berth 72 the same single read. The section after that walks the insert trap — the ripple of shifting records that contiguity charges for making room, and the refusal that meets a full coach. Then come the cost table’s first rows, with every witness named. And the close stands at the fixed-capacity door, pointing through it at chapter 3. One slab. Three clauses. Five stations. By the end, the first structure on the table will have paid its way in public.',
  },
]

/* Seat 2.1 — Part B: the middle third — THE CONTIGUOUS WITNESS (the address
   law, the offset ledger, position-blind access, the 23/36 adjacency honesty)
   and THE INSERT TRAP (the 11-shift warm-up, the 67-shift full-coach ripple,
   the 73rd passenger refused, the tail delete and the in-place update), with
   the builder ds21InsertTrapSvg() (pins A02–A08, B01, R01). */

/* ------------------------------------------------------------------ */
/* THE INSERT TRAP — the sell-out coach: berth 5’s gap, the ripple     */
/* re-seating 67 records into berths 6..72 (72 − 5), and the 73rd     */
/* berth that cannot be built — the 73rd booking refused at the door.  */
/* ------------------------------------------------------------------ */
function ds21InsertTrapSvg(): string {
  const W = 940
  const H = 310
  const stripX = 70
  const cellW = 11
  const cellH = 34
  const stripY = 90
  const stripBottom = stripY + cellH
  const center = (i: number) => stripX + (i - 1) * cellW + cellW / 2
  const stripEnd = stripX + 72 * cellW

  let cells = ''
  for (let i = 1; i <= 72; i++) {
    const x = stripX + (i - 1) * cellW
    let fill = '#e2e8f0'
    let stroke = '#94a3b8'
    if (i === 5) {
      fill = '#d97706'
      stroke = '#d97706'
    } else if (i >= 6) {
      fill = '#e2e8f0'
      stroke = '#dc2626'
    }
    cells +=
      '<rect x="' + x + '" y="' + stripY + '" width="' + cellW + '" height="' + cellH +
      '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1"/>'
  }

  let ticks = ''
  const ticked: { i: number; color: string }[] = [
    { i: 1, color: '#64748b' },
    { i: 5, color: '#d97706' },
    { i: 10, color: '#64748b' },
    { i: 20, color: '#64748b' },
    { i: 30, color: '#64748b' },
    { i: 40, color: '#64748b' },
    { i: 50, color: '#64748b' },
    { i: 60, color: '#64748b' },
    { i: 70, color: '#64748b' },
    { i: 72, color: '#64748b' },
  ]
  for (const t of ticked) {
    const cx = center(t.i)
    ticks +=
      '<line x1="' + cx + '" y1="' + stripBottom + '" x2="' + cx + '" y2="' + (stripBottom + 8) +
      '" stroke="' + t.color + '" stroke-width="1"/>' +
      '<text x="' + cx + '" y="' + (stripBottom + 22) + '" text-anchor="middle" font-size="12" fill="' + t.color + '">' + t.i + '</text>'
  }

  const rippleLeft = stripX + 5 * cellW
  const rippleRight = stripEnd - 4
  const c5 = center(5)
  const ghostX = stripEnd + 1
  const ghostCx = ghostX + cellW / 2

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The insert trap: a sell-out coach with seventy-two records in seventy-two berths; berth five is the amber gap; the ripple re-seats sixty-seven records into berths six through seventy-two; the ghost seventy-third berth does not exist, and the seventy-third booking is refused at the door." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="40" y="26" font-size="14" font-weight="700" fill="#1e293b">The insert trap — a late booking wants berth 5 of a full coach</text>' +
    '<text x="40" y="46" font-size="12" fill="#64748b">A sell-out run: 72 records fill 72 berths — the ripple would re-seat 67 records into berths 6..72 and demand a 73rd berth.</text>' +
    '<text x="' + (rippleLeft + rippleRight) / 2 + '" y="68" text-anchor="middle" font-size="12" fill="#dc2626">the ripple — berths 6..72 take the shifted records: 67 shifts (72 − 5)</text>' +
    '<line x1="' + rippleLeft + '" y1="76" x2="' + rippleRight + '" y2="76" stroke="#dc2626" stroke-width="1.5"/>' +
    '<line x1="' + rippleLeft + '" y1="76" x2="' + rippleLeft + '" y2="' + stripY + '" stroke="#dc2626" stroke-width="1.5"/>' +
    '<line x1="' + rippleRight + '" y1="76" x2="' + rippleRight + '" y2="' + stripY + '" stroke="#dc2626" stroke-width="1.5"/>' +
    '<polygon points="512,76 500,71.5 500,80.5" fill="#dc2626"/>' +
    '<text x="' + c5 + '" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706">the gap — berth 5</text>' +
    '<line x1="' + c5 + '" y1="73" x2="' + c5 + '" y2="' + stripY + '" stroke="#d97706" stroke-width="1" stroke-dasharray="3 3"/>' +
    cells +
    '<line x1="' + stripEnd + '" y1="' + (stripY - 6) + '" x2="' + stripEnd + '" y2="' + (stripBottom + 6) + '" stroke="#dc2626" stroke-width="2"/>' +
    '<rect x="' + ghostX + '" y="' + stripY + '" width="' + cellW + '" height="' + cellH + '" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>' +
    '<text x="' + ghostCx + '" y="' + (stripY + 22) + '" text-anchor="middle" font-size="14" fill="#dc2626">×</text>' +
    ticks +
    '<text x="' + ghostCx + '" y="162" text-anchor="middle" font-size="12" fill="#dc2626">no berth 73</text>' +
    '<line x1="' + ghostCx + '" y1="168" x2="' + ghostCx + '" y2="190" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>' +
    '<text x="40" y="184" font-size="12" fill="#1e293b">The honest system counts before it moves: 72 records already fill 72 berths,</text>' +
    '<text x="40" y="202" font-size="12" fill="#1e293b">so the would-be 73rd booking is refused at the door — zero shifts, nothing lost.</text>' +
    '<text x="40" y="226" font-size="12" fill="#64748b">Had a berth stood free at the tail, the same booking would pay its ripple in full:</text>' +
    '<text x="40" y="244" font-size="12" fill="#64748b">67 shifts — 72 − 5 — each one a record read and written one berth along the slab.</text>' +
    '<text x="40" y="268" font-size="12" fill="#64748b">The head berth is dearest of all: 72 − 1 = 71 shifts — the ripple runs the coach’s length.</text>' +
    '<rect x="650" y="190" width="282" height="108" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>' +
    '<text x="791" y="214" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">THE DOOR</text>' +
    '<text x="791" y="238" text-anchor="middle" font-size="12" fill="#1e293b">72 of 72 berths sold</text>' +
    '<text x="791" y="258" text-anchor="middle" font-size="12" fill="#1e293b">the 73rd booking → REFUSED</text>' +
    '<text x="791" y="278" text-anchor="middle" font-size="12" fill="#64748b">the slab cannot grow a berth 73</text>' +
    '</svg>'
  )
}

export const blocks21b: Block[] = [
  { kind: 'heading', text: 'The contiguous witness — arithmetic, not search' },

  {
    kind: 'para',
    text: 'Chapter 1 priced the berth read on faith. Lesson 1.3 said the address of berth $i$ is the base plus the berth number, and the register rounded the details away. The contiguous slab lets us open the engine cover. What is inside is almost embarrassingly plain. Berth 1 rides at the base itself — zero bytes in. Berth 2 begins four bytes in, exactly where berth 1’s record ends. Berth 3 begins eight bytes in. Can you see the rhythm yet? This is not a pattern to admire. It is the slab’s rhythm made arithmetic: each berth stands one record width — four bytes — further along than the berth before it. The address law of the one-dimensional array follows in one line, and it is the most reused formula in this book.',
  },

  {
    kind: 'formula',
    name: 'The berth address law — one dimension',
    latex: '\\mathrm{LOC}(\\text{berth } i) \\;=\\; \\mathrm{base} + w \\cdot (i - 1), \\qquad w = 4 \\text{ bytes}',
    note: 'Where berth $i$ lives: start at the base address, then add the record width $w$ once for every step walked from berth 1 — and that is $i - 1$ steps on a railway that counts berths from 1. The width $w$ is the formula’s silent partner: change the record, and every offset changes with it.',
  },

  {
    kind: 'derivation',
    title: 'Where berth 37 lives — the address computed, not searched',
    statement: 'Coach C2 holds one 4-byte roster record per berth, berths numbered from 1, and the slab begins at the base address. The task: find where berth 37’s record rides — without visiting a single berth on the way.',
    steps: [
      {
        label: 'Berth 1 rides at the base',
        formula: 'w \\cdot 0 = 0',
        explanation: 'The first record begins exactly at the slab’s start — zero bytes in. Every offset in this lesson is a distance measured from this berth, which is why the count of walked berths starts at zero.',
      },
      {
        label: 'Each step along the strip is one record width',
        formula: 'w = 4 \\text{ bytes}',
        explanation: 'Berth $i + 1$ begins exactly where berth $i$ ends — four bytes further along. This is the contiguity clause doing arithmetic: adjacency is not stored anywhere. It is measured.',
      },
      {
        label: 'Berth i is i − 1 steps from the base',
        formula: '\\text{offset}(i) = w \\cdot (i - 1)',
        explanation: 'Berth 2 is one step in. Berth 3 is two steps in. And berth $i$ is $i - 1$ steps in. The minus one is not decoration — it is berth 1’s head start at the base, and forgetting it is the classic off-by-one of address arithmetic.',
      },
      {
        label: 'Evaluate the law at berth 37',
        formula: '4 \\cdot (37 - 1) = 4 \\times 36 = 144',
        explanation: 'Thirty-six walked berths at four bytes each: one hundred forty-four. That number is the **byte offset** — berth 37’s distance from the base, counted in bytes. The whole computation is one multiplication and one addition. The berth number and the record width meet once, and they are done.',
      },
    ],
    result: 'Berth 37’s record rides at $\\mathrm{base} + 144$ — computed in one line, searched nowhere.',
  },

  {
    kind: 'para',
    text: 'The ledger below runs the law on five berths of coach C2 — and one of them should look familiar. Berth 9 is Indrayani’s: position 9 on the chapter 1 roster, the name the by-name scan hunted through nine probes. The law prices her record’s place in the slab at $\\mathrm{base} + 32$. That is chapter 1’s probe story told in bytes. The scan that read nine rows to find her was a search through unorganised names. But the berth that holds her record was never searched for at all. It was computed. Finding the name took nine probes; finding the berth takes one small sum. The same one-line law prices the mid-coach berth 40 at $\\mathrm{base} + 156$ and the tail at $\\mathrm{base} + 284$. No berth on the strip asks for a different method. The law is one line, and it covers all seventy-two.',
  },

  {
    kind: 'table',
    caption: 'The offset ledger — five berths of coach C2, every address the same little piece of arithmetic. Berth 9 is chapter 1’s Indrayani walk, priced as memory.',
    head: ['Berth', 'Walked berths (i − 1)', 'Arithmetic', 'Byte offset'],
    rows: [
      ['1', '0', '4 × 0', 'base + 0'],
      ['9', '8', '4 × 8', 'base + 32'],
      ['37', '36', '4 × 36', 'base + 144'],
      ['40', '39', '4 × 39', 'base + 156'],
      ['72', '71', '4 × 71', 'base + 284'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 1. Walk the offsets — the witness berths of coach C2',
    steps: [
      'Take the law as pinned: berth $i$ rides at $\\mathrm{base} + 4 \\cdot (i - 1)$ — one 4-byte record per berth, berths numbered from 1.',
      'So, berth 37: the walked berths are $37 - 1 = 36$, and $4 \\times 36 = 144$ — the record begins at $\\mathrm{base} + 144$, thirty-six record widths in.',
      'Now, the tail: berth 72 walks $72 - 1 = 71$ berths, and $4 \\times 71 = 284$ — the deepest record rides at $\\mathrm{base} + 284$.',
      'Check the head: berth 1 walks $1 - 1 = 0$ berths, and $4 \\times 0 = 0$ — the first record rides at $\\mathrm{base} + 0$, the base itself.',
      'Hence three addresses — $\\mathrm{base} + 0$, $\\mathrm{base} + 144$, $\\mathrm{base} + 284$ — and one price: each is a multiplication and an addition followed by a single read, so every access on the strip, head to tail, is $O(1)$.',
    ],
    answer: 'Berth 37 at $\\mathrm{base} + 144$; berth 72 at $\\mathrm{base} + 284$; berth 1 at $\\mathrm{base} + 0$ — all one computed read, $O(1)$.',
  },

  {
    kind: 'algorithm',
    title: 'THE BERTH READ — the computed access',
    lines: [
      { code: 'berthRead(coach, i):', note: 'the request: one berth, by number — never by search' },
      { code: '  if i is below 1 or above 72: report "no such berth"', note: 'the bounds check — the only comparison in the whole operation' },
      { code: '  address ← base + 4 · (i − 1)', note: 'the entire mystery of array access: one multiplication and one addition' },
      { code: '  return memory[address]', note: 'one read — the record is fetched, not found' },
    ],
    note: 'No loop, no walk, no halving: the berth read is the $O(1)$ witness that chapter 1 promised, now standing on a real slab with a real record width.',
  },

  {
    kind: 'para',
    text: 'Now for the honesty that makes the access row famous: the law is position-blind. Berth 1 costs one multiplication by zero — $\\mathrm{base} + 0$. Berth 72 costs one multiplication by 71 — $\\mathrm{base} + 284$. The difference between those two answers is all 284 bytes of it — and the price cannot see any of it. Neither read consults a record on the way. Neither read cares whether the coach is empty, half-full or sold out. Chapter 1’s register priced the computed read at one probe — a read with no verdict. The slab explains why that price cannot grow. The arithmetic is fixed work. The fetch is one access. Access on an array is $O(1)$ not because the coach is small, but because the coach’s size never enters the computation.',
  },

  {
    kind: 'para',
    text: 'Contiguity also prices the walks between berths, and it prices them fairly in both directions — this is the adjacency honesty. From berth 37, berth 60 is $60 - 37 = 23$ berths forward: twenty-three record widths, $23 \\times 4 = 92$ bytes along the slab. From berth 37 again, berth 1 is $37 - 1 = 36$ berths back: $36 \\times 4 = 144$ bytes. And notice, before the coincidence escapes you — 144 is exactly berth 37’s own offset from the base. It is no coincidence at all. Walking 36 berths back from berth 37 lands on berth 1, which rides at $\\mathrm{base} + 0$. The two computations are the same subtraction wearing different uniforms. Distance on a contiguous slab is always one subtraction of berth numbers. Forward and backward are ledger conventions, because memory itself has no direction — only addresses that grow.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The address law is the whole access story',
    text: 'For a contiguous array of identical records, the location of berth $i$ is $\\mathrm{base} + w \\cdot (i - 1)$, and the distance between berths $a$ and $b$ is $w \\cdot |b - a|$ — one multiplication either way. Access is $O(1)$ and adjacency is $O(1)$ because both are computed, never searched. In five-year-old words: the berth numbers already know the distance; you just multiply by the width. Every constant price in this lesson is that law wearing a railway uniform; every trap in the next section is what the same law charges for making room in a full slab.',
  },

  {
    kind: 'para',
    text: 'Priced, then, are the verbs that never move a record: access is one computed read. But the List contract of lesson 1.2 promised five verbs. The remaining honest prices belong to the verbs that rearrange things. Insert must make room. Delete must close ranks. Update only repaints. On a contiguous slab these split into two different worlds — and that split is the whole cost story of the array. The next section walks the expensive world first, because it hides the lesson’s one genuine trap.',
  },

  { kind: 'heading', text: 'The insert trap — the ripple and the refusal' },

  {
    kind: 'para',
    text: 'Begin on the roomy morning coach. The ripple is easiest to watch where it ends safely. The 8:05’s roster rides berths 1 to 15 of C2; berths 16 to 72 stand empty. A late booking arrives with a plain request — berth 5, please, next to a relative holding berth 4 — and the clerk must make room. On a contiguous slab, making room means moving records. A record cannot simply float between berths. So every record from berth 5 to the tail of the roster must step one berth along. The eleven records standing at berths 5 through 15 each move one berth toward the tail — berth 5’s record to berth 6, berth 15’s to berth 16 — and then the newcomer’s record is written into the opened gap at berth 5. Eleven shifts, one write. The roster has grown to sixteen records, still inside a 72-berth slab. The booking succeeds because berth 16 existed, empty, ready to absorb the ripple.',
  },

  {
    kind: 'para',
    text: 'Now the sell-out run, when the coach is full. Seventy-two records in seventy-two berths. Not one free slot. Capacity reached, exactly. The same booking arrives — berth 5, the same request — and the same ripple is priced before anyone moves. The records standing at berths 5 through 71 must re-seat into berths 6 through 72: that is $72 - 5 = 67$ shifts, and the block that receives them is exactly the berths 6..72 of the strip. But the ripple does not end there. The record at berth 72 must also step — into berth 73. No such berth exists. The slab was poured at seventy-two slots. The memory beyond it belongs to other data. The array cannot grow mid-journey. A coach that cannot hold a seventy-third record must refuse somebody. And the honest reservation system refuses the booking that would create the surplus: the would-be 73rd passenger is turned away at the door.',
  },

  {
    kind: 'para',
    text: 'Hold the two ledgers side by side. They price the same verb, and they do not agree — that disagreement is the trap. The completed ledger: the honest system counts first, finds 72 records in 72 berths, and refuses the new booking before a single record moves. A refused insert costs zero shifts. The demanded ledger: had a berth stood free at the tail, the same booking would have paid its ripple in full — 67 shifts, each one a record read from one berth and written to the next. Both ledgers are true. And the second is the one the cost table cares about, because it is the one that grows. At berth 5 the ripple is 67 shifts wide. At berth 1 it is $72 - 1 = 71$. On a coach of $n$ berths, a head-berth ripple demands $n - 1$ shifts. The refusal is one **capacity check** — constant work. The insert it refuses is a linear verb.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The clerk who shifts first',
    text: 'Run the ripple before running the count, and you discover the wall only at the tail. Sixty-seven records re-seat. Then the last of them steps toward berth 73 — a berth no builder ever poured. And a record pushed off the end of a slab is not refused. It is lost — overwritten into whatever memory happens to sit beyond the coach. The honest algorithm counts first: 72 records already fill 72 berths, the would-be 73rd is refused at the door, and not one record moves. The 67-shift ripple is real all the same. It is the bill the insert pays whenever room exists — and the bill that grows with the coach.',
  },

  {
    kind: 'figure',
    caption: 'The insert trap: the sell-out coach — berth 5’s gap (amber), the 67-shift ripple landing in berths 6..72 (red-rimmed), and the 73rd berth that cannot be built (ghost cell at the slab’s end). The honest system refuses the 73rd booking at the door; the ripple is the price the insert pays whenever room exists.',
    svg: ds21InsertTrapSvg(),
  },

  {
    kind: 'example',
    title: 'Illustration 2. Walk the insert trap — a berth-5 booking on the full coach',
    steps: [
      'Take the coach as it rolls on the sell-out run: 72 roster records in 72 berths, capacity 72, and not one free slot. A late booking arrives, wanting berth 5 — of course next to a relative at berth 4.',
      'So, price the ripple before anyone moves: the records standing at berths 5 through 71 must re-seat into berths 6 through 72, which is $72 - 5 = 67$ shifts.',
      'Now, the wall. The record at berth 72 must step into berth 73 — and berth 73 was never built. The slab was poured at 72 slots. The memory beyond it is spoken for. And the array cannot grow mid-journey.',
      'Check the honest ledger: the system counts first — 72 records already fill 72 berths — so the would-be 73rd booking is refused at the door, at zero shifts, and no record is lost.',
      'Hence the insert’s two prices: the refusal is one capacity check, constant work; the insert it refuses is priced by its ripple — 67 shifts here, 71 demanded at the head — and the ripple grows with the coach, which is why insert carries $O(n)$.',
    ],
    answer: 'The ripple demands 67 shifts (72 − 5) into berths 6..72 plus a berth 73 that cannot exist; the honest system refuses the 73rd booking at zero shifts — insert is $O(n)$, the refusal $O(1)$.',
  },

  {
    kind: 'algorithm',
    title: 'INSERT-AT-BERTH — check first, ripple from the tail',
    lines: [
      { code: 'insertAtBerth(coach, i, newRecord):', note: 'a booking that wants berth i of the coach' },
      { code: '  if count == 72: refuse "coach full — 72 of 72"', note: 'the capacity check comes FIRST: the 73rd record cannot ride' },
      { code: '  for j = count down to i:', note: 'the ripple — from the tail backward, so no record is overwritten on the way' },
      { code: '    berth[j + 1] ← berth[j]', note: 'one record, one berth toward the tail' },
      { code: '  berth[i] ← newRecord', note: 'the newcomer lands in the opened gap' },
      { code: '  count ← count + 1', note: 'the roster grows by one, never past 72' },
    ],
    note: 'The loop runs as many times as the block behind the gap is wide — every record from berth $i$ to the last one aboard — which is why insert is priced $O(n)$: the ripple grows with the roster.',
  },

  { kind: 'heading', text: 'The cheap seats — the tail delete and the in-place update' },

  {
    kind: 'para',
    text: 'Deletion runs the ripple in reverse. And one seat in the coach deletes for free. Cancel berth 72 — the last booking on a full coach — and nothing moves. The record is cleared where it sits. The roster count falls from seventy-two to seventy-one. The emptied berth still rides at $\\mathrm{base} + 284$, simply unwritten. This is the tail-delete honesty: the only delete that shifts nothing is the delete at the tail, because no records stand behind it to close ranks. Delete anywhere else, and the block that does stand behind it must re-seat. Cancelling berth 5 on the full coach pulls the records at berths 6..72 one berth toward the head — the same sixty-seven-record block, walking back. The delete row mirrors the insert row exactly: $O(1)$ at the tail, $O(n)$ anywhere a block must close ranks.',
  },

  {
    kind: 'para',
    text: 'The update verb is cheaper still, and it is worth being precise about why. A passenger at berth 40 exchanges tickets — the record’s contents must change. The system answers by overwriting the four bytes at $\\mathrm{base} + 156$: one computed address, one read, one write, zero shifts. Nothing about the berth’s position changes. Only the payload does. This is the honesty of the **in-place update**: an update changes a record’s contents at its own berth, while an insert changes which records ride which berths. The two verbs look alike in a reservation ledger — both are “a change to the coach” — and they are priced a complexity class apart, $O(1)$ against $O(n)$. Examinations and production incidents alike are built on the confusion between them. And the distinction is always the same question: does the operation repaint a berth, or does it re-seat the house?',
  },

  {
    kind: 'terms',
    items: [
      { term: 'byte offset', def: 'The distance in bytes from the slab’s base to a record — berth 37’s offset is 144: thirty-six walked berths at four bytes each.' },
      { term: 'ripple', def: 'The block of records that must each shift one berth to open (insert) or close (delete) a gap — its width is what prices mid-coach edits at $O(n)$.' },
      { term: 'in-place update', def: 'An edit that overwrites a record’s contents at its own berth — the position never changes, no record moves, $O(1)$.' },
      { term: 'capacity check', def: 'The count-first discipline: compare records held against slots declared before any shift runs — the honest refusal of the 73rd booking.' },
    ],
  },
]

/* Seat 2.1 — Part C: the last third — THE COST TABLE’S FIRST ROWS (access
   O(1), update O(1), insert O(n) with the 67-shift witness, tail delete O(1))
   and the close (the fixed-capacity door → chapter 3’s linked lists; the GATE
   S4 lens; forward to 2.2), ending with the quiz (key [3, 0, 1, 4, 3]) and
   the exercises, plus the two SOLUTION builders ds21CostTableSvg() and
   ds21OffsetLadderSvg() (pins A01–A08, B01, R01, R04). */

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE — the cost-table plate: the four operations priced  */
/* with their coach witnesses (pins A02, A04–A08).                      */
/* ------------------------------------------------------------------ */
function ds21CostTableSvg(): string {
  const W = 860
  const H = 330
  const rowH = 52
  const rows: { op: string; cost: string; tone: string; w1: string; w2: string }[] = [
    { op: 'access — read berth i', cost: 'O(1)', tone: '#059669', w1: 'base + 4·(i−1) — berth 37 at base + 144,', w2: 'one computed read, never a search' },
    { op: 'update — rewrite berth i', cost: 'O(1)', tone: '#059669', w1: 'berth 40’s record overwritten in place —', w2: 'zero shifts, one read and one write' },
    { op: 'insert at berth i', cost: 'O(n)', tone: '#dc2626', w1: 'the ripple: 67 shifts at berth 5 (72 − 5);', w2: '71 demanded at the head (72 − 1)' },
    { op: 'delete at the tail', cost: 'O(1)', tone: '#059669', w1: 'berth 72 cancelled — the last record', w2: 'cleared where it sits, zero shifts' },
  ]

  let body = ''
  rows.forEach((r, k) => {
    const y = 88 + k * rowH
    if (k % 2 === 0) {
      body += '<rect x="50" y="' + y + '" width="780" height="' + rowH + '" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>'
    }
    body +=
      '<text x="64" y="' + (y + 30) + '" font-size="13" font-weight="700" fill="#1e293b">' + r.op + '</text>' +
      '<rect x="320" y="' + (y + 14) + '" width="70" height="24" rx="12" fill="' + r.tone + '"/>' +
      '<text x="355" y="' + (y + 30) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">' + r.cost + '</text>' +
      '<text x="410" y="' + (y + 22) + '" font-size="12" fill="#334155">' + r.w1 + '</text>' +
      '<text x="410" y="' + (y + 40) + '" font-size="12" fill="#64748b">' + r.w2 + '</text>'
  })

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The cost table’s first rows as a plate: access O(1) witnessed by berth 37 at base plus 144; update O(1) witnessed by berth 40 overwritten in place; insert O(n) witnessed by the 67-shift ripple at berth 5 and 71 demanded at the head; tail delete O(1) witnessed by berth 72 cancelled with zero shifts." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="40" y="26" font-size="14" font-weight="700" fill="#1e293b">The cost table’s first rows — priced on coach C2</text>' +
    '<text x="40" y="46" font-size="12" fill="#64748b">72 berths · one 4-byte record each — the census chapter 1 promised, every row carrying its witness.</text>' +
    '<text x="64" y="78" font-size="12" fill="#64748b">Operation</text>' +
    '<text x="325" y="78" font-size="12" fill="#64748b">Cost</text>' +
    '<text x="410" y="78" font-size="12" fill="#64748b">The witness on the coach</text>' +
    body +
    '<text x="40" y="318" font-size="12" fill="#64748b">Three constant rows ride the computed address; the one linear row is the ripple — contiguity buys the first three and charges for the fourth.</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE — the offset ladder: berths 1, 37, 40, 72 as rungs  */
/* with their walked arithmetic and byte offsets 0/144/156/284.        */
/* ------------------------------------------------------------------ */
function ds21OffsetLadderSvg(): string {
  const W = 780
  const H = 306
  const baseX = 150
  const scale = 1.5
  const rungs: { berth: number; walked: number; offset: number; color: string }[] = [
    { berth: 1, walked: 0, offset: 0, color: '#059669' },
    { berth: 37, walked: 36, offset: 144, color: '#2563eb' },
    { berth: 40, walked: 39, offset: 156, color: '#2563eb' },
    { berth: 72, walked: 71, offset: 284, color: '#2563eb' },
  ]

  let body = ''
  rungs.forEach((r, k) => {
    const cy = 86 + k * 50
    const chipW = Math.round(('berth ' + r.berth).length * 6.6) + 20
    const barEnd = baseX + r.offset * scale
    body +=
      '<rect x="60" y="' + (cy - 9) + '" width="' + chipW + '" height="18" rx="9" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="' + (60 + chipW / 2) + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" fill="#1e293b">berth ' + r.berth + '</text>'
    if (r.offset === 0) {
      body +=
        '<rect x="' + baseX + '" y="' + (cy - 9) + '" width="6" height="18" fill="' + r.color + '"/>' +
        '<text x="' + (baseX + 16) + '" y="' + (cy + 4) + '" font-size="12" fill="#1e293b">base + 0 · 4 × 0 = 0 — the first record rides at the base</text>'
    } else {
      body +=
        '<rect x="' + baseX + '" y="' + (cy - 9) + '" width="' + (barEnd - baseX) + '" height="18" fill="' + r.color + '"/>' +
        '<text x="' + (baseX + (barEnd - baseX) / 2) + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" fill="#ffffff">4 × ' + r.walked + '</text>' +
        '<text x="' + (barEnd + 10) + '" y="' + (cy + 4) + '" font-size="12" fill="#1e293b">base + ' + r.offset + '</text>'
    }
  })

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The offset ladder: berths 1, 37, 40 and 72 as rungs — berth 1 rides at base plus 0, berth 37 at base plus 144, berth 40 at base plus 156, berth 72 at base plus 284; each rung’s bar length is the walked-berths count times the 4-byte record width." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="40" y="26" font-size="14" font-weight="700" fill="#1e293b">The offset ladder — four berths, four computed addresses</text>' +
    '<text x="40" y="46" font-size="12" fill="#64748b">Every rung is the same one multiplication and one addition: base + 4·(berth − 1).</text>' +
    '<line x1="' + baseX + '" y1="68" x2="' + baseX + '" y2="252" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>' +
    '<text x="' + baseX + '" y="62" text-anchor="middle" font-size="12" fill="#64748b">base</text>' +
    body +
    '<text x="40" y="286" font-size="12" fill="#334155">No record is ever searched for — berth 72 rides 284 bytes deep and still costs the one same read.</text>' +
    '</svg>'
  )
}

export const blocks21c: Block[] = [
  { kind: 'heading', text: 'The cost table’s first rows' },

  {
    kind: 'para',
    text: 'Chapter 1 promised a cost table and refused to print it. Why? Because a table of prices without witnesses is a table of opinions. The 72-berth coach has now walked every witness this lesson needs. So the first rows can be printed, each price tied to a named event. The census below is the honest one: four operations, four prices, and not one price quoted without the walk that earned it. This is the grid on which every later structure in this book will be measured — the stack and the queue of chapter 4, the trees and tables after them — and the array sets the standard simply by being first.',
  },

  {
    kind: 'table',
    caption: 'The cost table’s first rows — the chapter 1 preview honoured on a real structure: the census pinned on the 72-berth coach.',
    head: ['Operation', 'Cost', 'The witness on coach C2'],
    rows: [
      ['access — read berth i', '$O(1)$', 'base + 4·(i−1): berth 37 at base + 144 — one computed read, never a search'],
      ['update — rewrite berth i', '$O(1)$', 'berth 40’s record overwritten in place at base + 156 — zero shifts'],
      ['insert at berth i', '$O(n)$', 'the ripple: 67 shifts demanded at berth 5 (72 − 5); 71 at the head (72 − 1)'],
      ['delete at the tail', '$O(1)$', 'berth 72 cancelled — the last record cleared where it sits, zero shifts'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the table twice — once down the cost column, once across the witness column. Down the costs: three constant rows and one linear row, out of the same slab, under the same contract. The array is the first structure this book has priced completely, and its profile is not uniform. Access is $O(1)$ because the address is computed. Update is $O(1)$ because a berth is repainted in place. Tail delete is $O(1)$ because nothing stands behind the tail. Insert is $O(n)$ because making room means re-seating every record that stands behind the gap. Now across the witnesses: base + 144, zero shifts, 67 shifts, zero shifts — numbers you have already walked yourself, not prices taken on authority. That is the standard every table in this book will be held to: no row without its walk.',
  },

  {
    kind: 'para',
    text: 'The four rows tell one story, if you let them: contiguity buys the arithmetic and charges the shifting. Every constant row is the computed address being spent — a read, a repaint, a clear at the tail. And the linear row is the same contiguity being paid for: because the records touch, a new record cannot join the middle without pushing the whole neighbourhood along. The buy and the charge are the same fact. If the records did not touch, the arithmetic would die — no computed addresses, no $O(1)$ reads. But the ripple would die too, because records that do not touch need not shove each other along to make room. No structure in this book escapes that coupling. Each merely chooses where to stand on it.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The trade, named once',
    text: 'Contiguity BUYS the arithmetic and CHARGES the shifting — one clause, two consequences, and no version of the array that keeps the first while refusing the second. When chapter 3’s linked list walks onto this table, it will make the opposite trade at the same counter. It gives up the computed address — access becomes a walk down couplings — to buy the cheap insert: re-couple two links, move no house. Neither structure wins. Each is a priced answer, and the engineer’s question is always: which price does the day’s work actually pay?',
  },

  {
    kind: 'para',
    text: 'Which is why the honest question about the array is never “is it good?” but “what does the day’s work look like?”. A boarding morning is array weather. The guard’s checks are computed reads, berth after berth, each $O(1)$, and the roster rarely rearranges — the slab’s cheap rows carry the day. A cancellations afternoon is mild weather. Tail cancels are free, and mid-coach cancels pay a ripple the timetable can absorb. A group-booking rush is array storm. Every request wants adjacent berths. Every insert opens a mid-coach gap. And the ripple runs all day, at $O(n)$ a time. Chapter 1 taught you the register precisely so that days could be priced before structures are chosen — and the first priced structure already earns the lesson.',
  },

  { kind: 'heading', text: 'The fixed-capacity door' },

  {
    kind: 'para',
    text: 'Close the lesson where the contract closes: at the walls the array cannot move. The slab cannot grow. The 73rd booking is refused, whatever its berth preference, because seventy-two slots were poured and no more exist. It cannot shrink its way to savings either. An emptied berth still costs its four bytes, because the slab was paid for at build time and keeps its shape, empty or full. It cannot insert mid-coach without the ripple. It cannot delete mid-coach without the mirror ripple. None of these are bugs. They are the fixed-capacity clause read honestly — and every one of them is a door.',
  },

  {
    kind: 'para',
    text: 'Chapter 3 stands on the other side of that door, and it is worth naming what it sells. The linked list keeps the roster as separate pages — one record per page, coupled by links. Making room means re-coupling: a new page joins between two neighbours, two links change, and no record moves at all. A coach that grows by re-coupling never shifts a full house. Its insert is $O(1)$, wherever the gap is found. But the price is the mirror of the array’s. The linked list has no slab, so it has no computed addresses. Reaching berth $i$ means walking $i$ couplings from the head, and access becomes $O(n)$. Chapter 1’s two futures were drawn as two doors with two price tags. This lesson has now lived inside one of them; chapter 3 lives inside the other. The coupling answers the fixed-capacity honesty — that is the doorstep, and it is named.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens — a standing question family',
    text: 'The GATE CSE syllabus examines exactly this lesson’s centre: identify the time complexity of array operations, and trace what an insert or delete moves. The classic distractors are all in this lesson. The depth of the berth — position does not price access; the address is computed. The size of the coach — 72 berths or a coach twice the size, the class never moves. The confusion of update with insert — repaint the berth, or re-seat the house. Exam-style drills on this pattern appear in the exercises below; they are styled on the question family, never lifted from any past paper.',
  },

  {
    kind: 'para',
    text: 'One more piece of the same slab waits inside this chapter itself. Coach C2 is one row of the rake’s reservation grid — eight coaches by seventy-two berths — and the arithmetic that priced a berth can price a grid cell, once the two numbering dialects are walked honestly. Lesson 2.2 opens that grid: the row-major and column-major walks, the two dialects’ disagreement over a single berth’s address, and the three-dimensional rake above them. Lesson 2.3 then hands the slab characters — the station-name boards as arrays of bytes — and finds the contract holding there too. The contiguous contract is the foundation this chapter stands on. The next two lessons build on it. And chapter 3 arrives at its door.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The reservation system must read berth 37 of coach C2 — one 4-byte record per berth, berths numbered from 1. Which address does it compute?',
        options: [
          'base + 37 — the berth number used directly as the offset',
          'base + 148 — the width times the berth number, 4 × 37',
          'base + 284 — the deepest berth’s offset, 4 × 71',
          'base + 144 — the width times the walked berths, 4 × (37 − 1)',
          'base + 71 — the walked berths, 72 − 1, without the width',
        ],
        answer: 3,
        explain:
          'The law is $\\mathrm{base} + 4 \\cdot (i - 1)$. Berth 37 stands 36 berths — thirty-six record widths — from the base, and $4 \\times 36 = 144$. Option 0 forgets the 4-byte width entirely. A berth number is not a byte count. Option 1 multiplies correctly but walks 37 berths instead of 36. It forgets that berth 1 itself rides at the base, so only $i - 1$ widths are walked. Option 2 quotes a correct offset for the wrong berth — 284 is berth 72’s address, $4 \\times 71$. Option 4 counts walked berths in the wrong place (71 belongs to berth 72) and drops the width, naming berths where bytes are required. Only option 3 walks 36 berths and multiplies by the width.',
      },
      {
        q: 'On the sell-out run, coach C2 rolls full: 72 records in 72 berths. A late booking asks for berth 5. Why does the honest system refuse it?',
        options: [
          'The coach is at its declared capacity — 72 slots were poured at build time, and a fixed array cannot grow mid-journey',
          'Berth 5 is already sold, and an occupied berth can never be re-assigned',
          'The roster must stay PNR-ascending, and the new PNR would break the order',
          'Memory cannot move a record from one address to another, so the ripple is impossible',
          'A 4-byte record cannot be split across two berths, so no gap can be opened',
        ],
        answer: 0,
        explain:
          'Capacity is the wall. The slab was declared with 72 slots. All 72 hold records. A 73rd record has no bytes to ride — the array cannot grow, so the booking is refused at the door, at zero shifts. Option 1 misreads the mechanism: berth 5 being occupied is exactly what a shift ripple solves whenever room exists; the wall stands at the tail, not at the gap. Option 2 invents a promise — nothing in the array contract keeps records sorted. Ascending order is a property of the roster’s data, not of the slab. Option 3 is simply false. Shifting records between berths is precisely what memory does well, and the ripple is attempted arithmetic, not an impossibility. Option 4 describes a constraint that never arises: records move whole, four bytes at a time.',
      },
      {
        q: 'Before the capacity check refuses it, a berth-5 booking on the full 72-berth coach is priced. How wide is the ripple it demands?',
        options: [
          '66 shifts — the berths from 5 to 70',
          '67 shifts — the width of the block, 72 − 5',
          '68 shifts — every record from the gap to the tail, berths 5 through 72',
          '72 shifts — the entire roster moves',
          '6 shifts — only the berths beside the gap',
        ],
        answer: 1,
        explain:
          'Count the block standing at berths 5..71: $71 - 5 + 1 = 67$ records, which is also $72 - 5$. Sixty-seven shifts, landing in berths 6..72 — and the record at berth 72 is the one left demanding a berth 73 that does not exist. Option 0 miscounts by stopping at berth 70. Option 2 includes the tail record among the movers, but its destination — berth 73 — cannot be built; that demand is the refusal, not a completed shift. Option 3 overruns. Even a head-berth ripple moves only 71 records (berths 1 through 71), never 72, because the last destination is always the impossible berth 73. Option 4 imagines a local shuffle. On a contiguous slab every record behind the gap moves, all the way to the tail.',
      },
      {
        q: 'Four operations are requested on the full 72-berth coach. Which one is priced $O(1)$?',
        options: [
          'Insert a new booking at berth 1',
          'Insert a new booking at berth 5',
          'Cancel the booking at berth 5',
          'Insert a new booking at berth 36',
          'Cancel the booking at berth 72',
        ],
        answer: 4,
        explain:
          'Cancelling berth 72 clears the last record where it sits. No record stands behind the tail, so nothing closes ranks: zero shifts, $O(1)$. Option 0 is the dearest insert — the head ripple re-seats 71 records. Option 1 is this lesson’s witness ripple: 67 shifts. Option 3 is the seductive middle. A berth-36 insert still re-seats $72 - 36 = 36$ records, and a ripple half the coach long is the same class as a ripple the whole coach long. Option 2 hides a mirror ripple: deleting berth 5 pulls the 67 records at berths 6..72 one berth toward the head. Mid-coach delete is $O(n)$; only the tail deletes for free.',
      },
      {
        q: 'Which berth of coach C2 costs the most to read — a single access, one record fetched by number?',
        options: [
          'Berth 72 — it rides 284 bytes deep in the slab, the deepest read of the coach',
          'Berth 37 — the middle of the slab is farthest from either end',
          'Berth 1 — the head must be read before any other berth may be read',
          'None — berth 1, berth 37 and berth 72 all cost the same single computed read',
          'The berth of the last passenger to book — access cost depends on booking order',
        ],
        answer: 3,
        explain:
          'Access is computed, not walked. Every berth’s address is $\\mathrm{base} + 4 \\cdot (i - 1)$ — one multiplication and one addition — and the fetch is one read, whichever $i$ you name. Berth 1 computes $\\mathrm{base} + 0$. Berth 37 computes $\\mathrm{base} + 144$. Berth 72 computes $\\mathrm{base} + 284$. And all three computations are the same size. Option 0 mistakes depth for cost: 284 bytes is a distance, and the arithmetic does not travel it. Option 1 invents a middle premium — position names an address, never a surcharge. Option 2 describes a scan: nothing in a computed read touches berth 1, and there is no order to obey. Option 4 imports the roster’s history into the slab’s geometry. The slab has no memory of who booked when — only of berth numbers and bytes.',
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
            q: 'Walk the address law on coach C2. Compute the byte offset of berths 1, 9, 37, 40 and 72, showing the multiplication for each. Then say which berth chapter 1 already met — and at which address its record rides.',
            solution: [
              'Take the law exactly as pinned: berth $i$ rides at $\\mathrm{base} + 4 \\cdot (i - 1)$ — the base plus four bytes for every berth walked from the front.',
              'So, berth 1 walks $1 - 1 = 0$ berths: $4 \\times 0 = 0$, and the record rides at $\\mathrm{base} + 0$.',
              'Now, berth 9 walks $9 - 1 = 8$ berths: $4 \\times 8 = 32$, so $\\mathrm{base} + 32$ — this is Indrayani’s record, position 9 of the chapter 1 roster, the berth the by-name scan once hunted through nine probes.',
              'So, berth 37 walks $36$ berths — $4 \\times 36 = 144$ — and berth 40 walks $39$ — $4 \\times 39 = 156$.',
              'Check the tail: berth 72 walks $71$ berths, $4 \\times 71 = 284$, so $\\mathrm{base} + 284$.',
              'Hence the five offsets are 0, 32, 144, 156 and 284 — one multiplication and one addition each, and no record searched anywhere.',
            ],
            answer: 'Berths 1, 9, 37, 40, 72 ride at base + 0, base + 32, base + 144, base + 156, base + 284; berth 9 is Indrayani’s, chapter 1’s walk priced as memory.',
            figures: [
              {
                caption: 'The offset ladder for this solution: berths 1, 37, 40 and 72 as rungs. Each bar’s length is the walked-berths count times the 4-byte width, and every address is one multiplication from the berth number.',
                svg: ds21OffsetLadderSvg(),
              },
            ],
          },
          {
            q: 'The adjacency census. A guard stands at berth 37 of coach C2 and is asked to walk to berth 60; later, from berth 37 again, to walk to berth 1. State each walk in berths and in bytes. Then explain why neither walk ever needs to visit the berths in between.',
            solution: [
              'Take the slab’s distance rule: the gap between berths $a$ and $b$ is one subtraction of berth numbers, $|b - a|$ berths, each worth 4 bytes.',
              'So, the walk to berth 60 is $60 - 37 = 23$ berths forward — $23 \\times 4 = 92$ bytes along the slab.',
              'Now, the walk to berth 1 is $37 - 1 = 36$ berths back — $36 \\times 4 = 144$ bytes.',
              'Check the symmetry: 144 is exactly berth 37’s own offset from the base, because walking 36 berths back from berth 37 lands on berth 1 at $\\mathrm{base} + 0$ — the same subtraction in a different uniform.',
              'Hence both walks are computed, not travelled: contiguity makes distance an arithmetic fact, and no berth between the endpoints is consulted, read or stepped on.',
            ],
            answer: 'Berth 37 → berth 60: 23 berths, 92 bytes forward; berth 37 → berth 1: 36 berths, 144 bytes back — both one subtraction.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The insert census, two coaches. (a) The 8:05 roster rides berths 1..15 of coach C2, berths 16..72 empty; a late booking takes berth 5 — how many records shift, and why does the booking succeed? (b) On the sell-out run the same coach is full, 72 records in 72 berths; the same berth-5 booking arrives — what does the honest system do, and what would the ripple have demanded?',
            solution: [
              'Take (a) first. To open a gap at berth 5, every record from berth 5 to the tail of the roster must step one berth along. That is the records standing at berths 5 through 15.',
              'So, that block is $15 - 5 + 1 = 11$ records: eleven shifts into berths 6 through 16, and the newcomer’s record is written at berth 5.',
              'Check the landing: berth 16 stood empty, so the ripple has somewhere to end — the booking succeeds, and the roster grows to sixteen records, still inside the 72-berth slab.',
              'Now, (b). The full coach has no empty berth. So the honest system counts first — 72 records already fill 72 berths — and refuses the would-be 73rd booking at the door, at zero shifts.',
              'So, the refused ripple would have re-seated the records at berths 5 through 71 into berths 6 through 72 — $72 - 5 = 67$ shifts — and then demanded berth 73 for the tail record, a berth no builder poured.',
              'Hence the two ledgers. The refusal is a constant-time check. The insert it refuses is a linear verb — 11 shifts on the roomy roster, 67 demanded on the full one, $O(n)$ in general.',
            ],
            answer: '(a) 11 shifts — records 5..15 move to 6..16, berth 16 was free, the booking succeeds. (b) Refused at zero shifts — the check comes first; the ripple would have demanded 67 shifts (72 − 5) plus a berth 73 that cannot exist.',
          },
          {
            q: 'The head-berth worst case. Price the insert that wants berth 1 of the full 72-berth coach, compare its ripple with the berth-5 booking’s, and explain why both carry the same class $O(n)$ even though their shift counts differ.',
            solution: [
              'Take the head booking. To open a gap at berth 1, the records standing at berths 1 through 71 must re-seat into berths 2 through 72 — that is $72 - 1 = 71$ shifts.',
              'So, the tail record at berth 72 is again the surplus — it would need berth 73, which does not exist — and the honest system, counting first, refuses the booking at zero shifts.',
              'Now, compare. The berth-5 ripple demands 67 shifts and the berth-1 ripple demands 71 — just four shifts apart on a 72-berth coach.',
              'Check the class: both ripples grow in lockstep with the coach — a booking at berth $i$ demands $72 - i$ shifts — so growing the coach grows either ripple in the same proportion.',
              'Hence both are $O(n)$. The register deliberately cannot see the difference between 67 and 71, because the growth rate, not the count, decides the row. And the head berth is simply the ripple’s worst case.',
            ],
            answer: 'Berth 1 demands 71 shifts (72 − 1) against berth 5’s 67 (72 − 5); both grow linearly with the coach — the same cost-table row, $O(n)$, with the head as the worst case.',
          },
          {
            q: 'Update against insert, next door to each other. The 8:05 roster rides berths 1..15 of coach C2. Two requests arrive: (i) Indrayani’s ticket is re-issued — the record at berth 9 must be corrected; (ii) a new passenger is seated at berth 10. Price both requests, and name the distinction that puts them in different complexity classes.',
            solution: [
              'Take request (i). A correction changes a record’s contents, not its berth. The system computes berth 9’s address, $4 \\times 8 = 32$, so $\\mathrm{base} + 32$, and overwrites the four bytes in place.',
              'So, the cost is one computed address, one read and one write — zero shifts — priced $O(1)$.',
              'Now, request (ii). Seating a new passenger at berth 10 opens a gap. So the records at berths 10 through 15 must step to berths 11 through 16 — $15 - 10 + 1 = 6$ shifts — and the newcomer is written at berth 10.',
              'Check the landing: berth 16 stood empty, so the booking succeeds and the roster grows to sixteen records.',
              'Hence the distinction. Update repaints a berth in place — the record never moves. Insert re-seats the house behind the gap, one berth at a time. The repaint is $O(1)$, the re-seat is $O(n)$, and the two verbs are a complexity class apart even at neighbouring berths.',
            ],
            answer: '(i) In-place overwrite at base + 32 — zero shifts, $O(1)$. (ii) Six shifts (records 10..15 to 11..16), the newcomer at berth 10 — $O(n)$ in general.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The census question — assemble the cost table. Price access, in-place update, insert at berth $i$, and tail delete on coach C2, naming the witness for each row; then state the single property of the slab that buys the three constant rows, and the single property that charges the linear one.',
            solution: [
              'Take the four verbs one at a time. Pin each to a walk you have already made in this lesson.',
              'So, access: the address is computed — berth 37 at $4 \\times 36 = 144$, so $\\mathrm{base} + 144$ — one read, never a search: $O(1)$.',
              'So, update: berth 40’s record is overwritten at $\\mathrm{base} + 156$, in place — zero shifts: $O(1)$.',
              'Now, insert at berth $i$: the ripple — 67 shifts demanded at berth 5 ($72 - 5$), 71 at the head ($72 - 1$) — grows with the coach: $O(n)$; on a full coach the would-be 73rd record is refused at the door.',
              'Check the tail delete: cancelling berth 72 clears the last record where it sits — nothing stands behind the tail — zero shifts: $O(1)$.',
              'Hence the two properties are one property: contiguity. The records touch, so addresses are computed (the buy: three constant rows). And because they touch, records must shove along to make room (the charge: the linear row).',
            ],
            answer: 'Access $O(1)$ (base + 144 at berth 37), update $O(1)$ (berth 40 overwritten in place), insert $O(n)$ (67 shifts demanded at berth 5, 71 at the head), tail delete $O(1)$ (berth 72 cleared, zero shifts) — contiguity buys the arithmetic and charges the shifting.',
            figures: [
              {
                caption: 'The cost table’s first rows as a plate for this solution: three constant operations riding the computed address, and the one linear row — the ripple — that grows with the roster.',
                svg: ds21CostTableSvg(),
              },
            ],
          },
          {
            q: 'The door question — the full-coach honesty. Explain, with the ripple’s arithmetic, why coach C2 cannot seat a 73rd record; what the naive clerk who shifts first would lose; what the honest clerk checks and when; and which chapter’s structure answers the capacity charge — and at what price of its own.',
            solution: [
              'Take the arithmetic. A berth-5 booking on the full coach re-seats the records at berths 5..71 into berths 6..72 — $72 - 5 = 67$ shifts — and leaves the record at berth 72 demanding berth 73.',
              'So, the slab ends at berth 72. Seventy-two slots were poured at build time, the array cannot grow mid-journey, and seventy-two records plus one newcomer is one record too many — the 73rd cannot ride.',
              'Now, the naive clerk shifts first and discovers the wall only at the tail. The last displaced record would step off the end of the slab, into memory that belongs to other data — a record lost, not refused.',
              'Check the honest clerk: count before moving — 72 records already fill 72 berths. So the booking is refused at the door, at zero shifts, and nothing is lost. The refusal is a constant-time check standing guard over a linear-time verb.',
              'Hence the door. Chapter 3’s linked list answers the capacity charge — a coach that grows by re-coupling, a new page joined between neighbours, no house shifted, insert $O(1)$ wherever the gap is found. And it pays with its access, which walks couplings from the head at $O(n)$: the opposite trade at the same counter.',
            ],
            answer: 'The 73rd record cannot ride — 67 shifts re-seat berths 5..71 into 6..72 and berth 73 was never built; the naive clerk loses the tail record off the slab’s end, the honest clerk refuses the booking after one capacity check at zero shifts, and chapter 3’s linked list buys the cheap insert by selling the computed read.',
          },
        ],
      },
    ],
  },
]


const lesson21: Lesson = {
  id: 'ds-arrays-contiguous-contract',
  number: '2.1',
  title: 'Arrays: the Contiguous Contract',
  concepts: [
          'The contiguous contract: berth i+1 immediately after berth i',
          'The fixed capacity: 72 declared at build time, no growth mid-journey',
          'The O(1) access: berth i computed as base + 4·(i−1), never searched',
          'The insert trap: 67 shifts for one berth, the 73rd passenger refused',
          'The trade named: contiguity buys the arithmetic and charges the shifting',
  ],
  objectives: [
          'State the three-clause contract of the array on the 72-berth coach',
          'Compute berth offsets: berth 37 at base + 144, berth 72 at base + 284',
          'Walk the adjacency honesty: 23 forward and 36 back from berth 37',
          'Price the insert trap: berth 5 of a full coach shifts 67, refuses the 73rd',
          'Price the cost table first rows: access and update O(1), insert O(n), tail delete O(1)',
  ],
  prerequisites: ['ds-why-organisation-beats-brute-force', 'ds-abstract-data-type-idea'],
  sources: ['cs-ds-skiena3e', 'cs-ds-csapp3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks21a,
    ...blocks21b,
    ...blocks21c,
  ],
}
/* ------------------------------------------------------------------ */
/* THE GRID DIALECT MAP — the 8×72 reservation grid drawn as two       */
/* memory streets of the same 576 cells: row-major lays coaches C1..C8  */
/* end to end with berth (3,25) at element offset 168 · byte 672;       */
/* column-major lays the 72 berth columns end to end with the same     */
/* berth at element offset 194 · byte 776 — the 26-element / 104-byte  */
/* disagreement drawn between the two streets, the corner witnesses    */
/* (1,1) at 0 and (8,72) at 575 in both maps (PIN B02–B05).            */
/* ------------------------------------------------------------------ */
function ds22DialectMapSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const W = 800
  const H = 446
  const p: string[] = []
  // row-major street: 8 coach blocks of 72 cells each
  const rx = 40
  const rw = 84
  const rgap = 6
  const rtop = 84
  const rh = 30
  const span = 8 * rw + 7 * rgap // 714 — both streets span the same width
  // column-major street: 72 berth-column blocks of 8 cells each
  const cgap = 0.5
  const cw = (span - 71 * cgap) / 72
  const ctop = 240
  const ch = 30
  // the two markers: element offsets 168 (row) and 194 (column), both pinned
  const xRow = rx + 2 * (rw + rgap) + (24 / 72) * rw // inside C3: 2 coaches + 24 cells
  const xCol = rx + 24 * (cw + cgap) + (2.5 / 8) * cw // column 25, coach 3
  p.push(
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The grid dialect map. The eight by seventy-two reservation grid is drawn as two memory streets of the same five hundred and seventy-six cells. The row-major street lays coaches C1 through C8 end to end, seventy-two cells each; berth (coach 3, berth 25) is marked inside coach C3 at element offset 168, byte 672. The column-major street lays the seventy-two berth columns end to end, eight cells each; the same berth is marked in column 25 at element offset 194, byte 776. Between the streets the disagreement is drawn: 194 minus 168 equals 26 elements, 104 bytes. The corner witnesses: berth (1,1) sits at element offset 0 in both streets; berth (8,72) at element offset 575 in both." xmlns="http://www.w3.org/2000/svg" font-family="${font}">`,
  )
  p.push(
    `<text x="400" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">the grid dialect map — one reservation grid, two streets</text>`,
  )
  p.push(
    `<text x="400" y="44" text-anchor="middle" font-size="12" fill="#64748b">R[1..8][1..72] · 576 cells × 4 bytes = 2,304 bytes — the layout is a choice, not a property of the grid</text>`,
  )
  // ---------------- the row-major street ----------------
  p.push(
    `<text x="40" y="72" font-size="12.5" font-weight="700" fill="#2563eb">row-major — coach C1 whole, then C2, … then C8: a berth’s neighbours are its coachmates</text>`,
  )
  for (let c = 1; c <= 8; c++) {
    const bx = rx + (c - 1) * (rw + rgap)
    p.push(
      `<rect x="${bx}" y="${rtop}" width="${rw}" height="${rh}" rx="4" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>`,
    )
    p.push(
      `<text x="${bx + rw / 2}" y="${rtop + 19.5}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">C${c}</text>`,
    )
  }
  p.push(`<rect x="${xRow - 1.5}" y="${rtop}" width="3" height="${rh}" fill="#059669"/>`)
  p.push(
    `<text x="40" y="128" font-size="12" font-weight="700" fill="#059669">berth (3, 25): two full coaches = 144 cells + 24 into C3 → element offset 168 → byte 672</text>`,
  )
  // ---------------- the disagreement, drawn between ----------------
  p.push(`<line x1="${xRow}" y1="134" x2="${xRow}" y2="161" stroke="#059669" stroke-width="1.2" stroke-dasharray="4 3"/>`)
  p.push(`<line x1="${xCol}" y1="161" x2="${xCol}" y2="212" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>`)
  p.push(`<line x1="${xRow}" y1="161" x2="${xCol}" y2="161" stroke="#dc2626" stroke-width="2"/>`)
  p.push(`<polygon points="${xRow},161 ${xRow + 7},157.5 ${xRow + 7},164.5" fill="#dc2626"/>`)
  p.push(`<polygon points="${xCol},161 ${xCol - 7},157.5 ${xCol - 7},164.5" fill="#dc2626"/>`)
  p.push(
    `<text x="292" y="156" font-size="12" font-weight="700" fill="#dc2626">the disagreement: 194 − 168 = 26 elements</text>`,
  )
  p.push(
    `<text x="292" y="174" font-size="12" fill="#dc2626">26 × 4 = 104 bytes — one berth, two addresses</text>`,
  )
  // ---------------- the column-major street ----------------
  p.push(
    `<text x="40" y="228" font-size="12.5" font-weight="700" fill="#7c3aed">column-major — berth 1’s column (coaches C1…C8 stacked), then berth 2’s, … then berth 72’s</text>`,
  )
  for (let c = 0; c < 72; c++) {
    const bx = rx + c * (cw + cgap)
    p.push(`<rect x="${bx}" y="${ctop}" width="${cw}" height="${ch}" fill="#e2e8f0"/>`)
  }
  p.push(`<rect x="${rx}" y="${ctop}" width="${span}" height="${ch}" fill="none" stroke="#7c3aed" stroke-width="1.5"/>`)
  p.push(`<rect x="${xCol - 1.5}" y="${ctop}" width="3" height="${ch}" fill="#7c3aed"/>`)
  p.push(`<text x="40" y="288" font-size="12" fill="#64748b">berth column 1</text>`)
  p.push(`<text x="${xCol}" y="288" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">berth column 25</text>`)
  p.push(`<text x="754" y="288" text-anchor="end" font-size="12" fill="#64748b">berth column 72</text>`)
  p.push(
    `<text x="40" y="306" font-size="12" font-weight="700" fill="#7c3aed">the same berth: 24 full berth-columns = 192 cells + 2 into column 25 → element offset 194 → byte 776</text>`,
  )
  // ---------------- the corner witnesses ----------------
  p.push(`<rect x="40" y="330" width="714" height="68" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`)
  p.push(`<text x="56" y="350" font-size="12.5" font-weight="700" fill="#1e293b">the corner witnesses — where the two dialects agree</text>`)
  p.push(
    `<text x="56" y="370" font-size="12" fill="#334155">(1, 1) → element offset 0 in both streets — the base itself: the first cell is the first cell, either way</text>`,
  )
  p.push(
    `<text x="56" y="388" font-size="12" fill="#334155">(8, 72) → element offset 575 in both streets (byte 2,300) — the ends agree; the middle is conventional</text>`,
  )
  p.push(
    `<text x="400" y="424" text-anchor="middle" font-size="12" fill="#64748b">same grid, two maps — the address formula must name the layout that was actually used</text>`,
  )
  p.push(`</svg>`)
  return p.join('')
}

export const blocks22a: Block[] = [
  { kind: 'heading', text: 'A street of numbered bytes' },

  {
    kind: 'para',
    text: 'Come and visit the reservation office at Hadshi junction. Its charts hang on one long wall. There is a strip for every coach. Each strip holds seventy-two berths. The whole eight-coach rake is pinned in one row. Lesson 2.1 read that wall as our first structure. It drew up a contract: the berths contiguous, the capacity fixed at seventy-two, any berth reached in one computed stride. Now this lesson walks underneath the wall. A chart strip inside the reservation system is not paper. It is a run of machine memory. And memory has a shape that never varies: a street of numbered boxes, one byte to a box, every box carrying its own number for its whole life. The stride that lesson 2.1 promised — $\\mathrm{base} + 4 \\cdot (i - 1)$ — was always a promise about that street. Today we price it to the byte. Keep that wall in your head: every picture in this lesson is that same wall, seen from the machine’s side.',
  },

  {
    kind: 'para',
    text: 'Begin with the unit. Everything else in the lesson is arithmetic on it. A **byte** is the machine’s smallest independently numbered box — eight bits, room enough for one small integer or one character of a name. A box’s number is its **address** — its own little house number on the street. The numbering has two habits worth saying aloud before anything is computed. First, it never skips: the box after address 40 is address 41, always and everywhere. Second, it starts wherever the machine chooses to anchor it, not at some universal zero. House numbers work the same way on your own street: the numbers never skip, and different streets simply start at different places. Now meet our PNR record — the four-byte passenger record that lesson 2.1 pinned to every berth. It does not live in one box. It occupies four consecutive boxes. Its address is the number of the first of them. From here on, when a record is said to *sit at* an address, that is the whole meaning: the street number where its first byte opens.',
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The byte and the address',
    text: 'A **byte** is the smallest independently addressable unit of memory — eight bits. An **address** is the number the machine gives to one byte-sized box of the street. A multi-byte record’s address is the address of its first byte. In five-year-old words: memory is one long street of tiny numbered boxes. A byte is one box. An address is that box’s house number. A fat record gives you only its first box’s number — and you count on from there. The numbering is dense — every box has a successor, no box is skipped — and that denseness is exactly why a contiguous array can be walked by arithmetic instead of by search.',
  },

  {
    kind: 'para',
    text: 'Two more words and the vocabulary is complete. The **base address** — just *base*, from now on — is the address where an array’s first element opens. It is the anchor every offset in this chapter is measured from — like the first house on the street, where every measurement starts. An **offset** is a distance from that anchor. The lesson will keep two denominations of it deliberately separate. The **element offset** is counted in records: how many cells sit before the one you want. The **byte offset** is counted in boxes. The exchange rate between the denominations is the **element width** $w$ — the number of bytes one record occupies. For the valley’s PNR records $w = 4$, pinned since lesson 2.1. So one record ahead is four bytes ahead. A walk of eight records is a walk of 32 bytes. And the 168-record walk this chapter is heading for is a walk of 672. That multiplication — element offset times $w$ — is the quietest arithmetic in the chapter. It is also the one the examination most loves to hide.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'address', def: 'The number the machine gives to one byte-sized box of memory. A record’s address is simply its first byte’s number.' },
      { term: 'base address', def: 'The address where an array’s first element opens — the anchor every offset in this chapter is measured from.' },
      { term: 'offset', def: 'A distance from base. Element offsets count records; byte offsets count bytes. The two trade at $w$ bytes per record.' },
      { term: 'element width (w)', def: 'The size of one record in bytes — $w = 4$ for the PNR record. The silent multiplier inside every address formula.' },
      { term: 'LOC', def: 'The locator notation — $\\mathrm{LOC}(X)$ reads "the address of X". The standing symbol of the address-arithmetic family.' },
      { term: 'reservation grid', def: 'The 2D array $R[1..8][1..72]$ — the rake’s eight coaches by seventy-two berths, one 4-byte PNR record per cell.' },
    ],
  },

  {
    kind: 'equation',
    latex: '\\text{byte offset} = \\text{element offset} \\times w, \\qquad w = 4',
    note: 'The exchange law of the whole lesson: the two denominations of every offset, and their rate. Every byte witness this chapter prints — 32, 672, 776, 2,304 — is an element offset multiplied by the silent partner $w$. Learn this one little line and half the chapter is already yours.',
  },

  {
    kind: 'para',
    text: 'Now recite the one-dimensional law. Every formula in this lesson is a remix of it. For an array $A$ of $w$-byte records numbered from 1, the address of record $i$ is $\\mathrm{base} + w \\cdot (i - 1)$. Read the shape slowly, once. Base anchors the street. $w \\cdot (i - 1)$ is the distance down it. The $-1$ is there because offsets count *predecessors*. Record 1 has nothing before it, so it sits at base exactly. Record 9 has eight records ahead of it, so it sits eight widths down the street. Can you see the pattern? The walk is skip-counting, four bytes at a time on this roster. The law is not a convention to be memorised. It is the definition of what "sitting in an array" means, folded once.',
  },

  {
    kind: 'formula',
    name: 'the 1D address law (records numbered from 1)',
    latex: '\\mathrm{LOC}(A[i]) = \\mathrm{base} + w \\cdot (i - 1)',
    note: 'The chapter’s foundation. On the roster, $w = 4$. Position 1 sits at base + 0. Indrayani, at position 9, sits at base + 4 × 8 = base + 32. Position 15 sits at base + 4 × 14 = base + 56. Three little walks, one law.',
  },

  {
    kind: 'derivation',
    title: 'Indrayani, priced as an address',
    statement: 'The 8:05 roster is a 1D array of fifteen 4-byte PNR records, positions 1 through 15. Indrayani rides at position 9. Price her record as an address.',
    steps: [
      { label: 'Name the array', formula: 'A = \\mathrm{PNR}[1..15], \\quad w = 4', explanation: 'Fifteen records, numbered from 1 by the guard’s own counting. The railway counts from one, always.' },
      { label: 'Apply the 1D law', formula: '\\mathrm{LOC}(\\mathrm{PNR}[9]) = \\mathrm{base} + 4 \\cdot (9 - 1)', explanation: 'Position 9 enters the law as $i = 9$. Nothing else in the walk is free choice.' },
      { label: 'Multiply', formula: '\\mathrm{base} + 4 \\times 8 = \\mathrm{base} + 32', explanation: 'Eight records precede position 9. At four bytes each, they occupy 32 boxes of the street.' },
      { label: 'Read it back', explanation: 'The record opens at the thirty-second byte past the roster’s base. Not the ninth byte. Not the thirty-sixth.' },
    ],
    result: 'Indrayani’s record sits at base + 32 — chapter 1’s ninth probe, now priced as an address (PIN B01).',
  },

  {
    kind: 'para',
    text: 'Pause on the honest reading of that result. The $-1$ is where beginner arithmetic goes to die. The ninth record is not nine bytes in. It is not thirty-six bytes in either. The law prices predecessors, and position 9 has exactly eight of them. A candidate who writes $\\mathrm{base} + 4 \\cdot 9$ has silently priced position 10, which has nine predecessors. A candidate who writes $\\mathrm{base} + 9$ has quoted an index and called it a distance. Both slips produce legal-looking arithmetic on the wrong quantity. The answer comes out plausible and the record comes out wrong. That is precisely the shape of an examination trap. You now know its shape, and knowing the shape is half of not falling in. So remember this: when a walk in this book feels one step off, the first suspect is always the $-1$.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The off-by-one honesty',
    text: 'Offsets count predecessors. Record $i$ sits $i - 1$ widths past base, never $i$. Position 9 of the roster is base + 32 — eight records ahead. It is not base + 36, which is nine records ahead: that is position 10. Every grid formula in this lesson inherits the same $-1$ — twice, once per index. And the examination’s favourite wrong answers are always the formula with one $-1$ dropped or one added. When your walk feels one berth off, check the counting before you check the multiplication.',
  },

  {
    kind: 'para',
    text: 'There is a second, quieter honesty in the derivation. It runs straight back to chapter 1. When the guard walked the roster name by name, finding Indrayani cost nine probes. When the refunds desk asked the sorted column, the halving walk paid four. The machine pays neither. Given the index, it multiplies by the width, adds the base, and lands on the record in one stride. So the probe census of chapter 1 and the address arithmetic of this chapter are one story told twice. Once as a count of work for a walking finger. Once as a computation of place for a circuit. Lesson 2.1’s $O(1)$ access promise is this multiplication made good. One multiply, one add. That is the whole magic trick. The machine-level view underneath — memory as bytes, addresses as numbers, the scaled add the circuit actually performs — is the ground the CS:APP extract surveys for this chapter. This book borrows the headline and leaves the circuitry to the Computer Organisation and Architecture book, cross-referenced there.',
  },

  {
    kind: 'table',
    caption: 'The 1D law priced on the fifteen-record roster (w = 4) — every number one step from the law.',
    head: ['Position', 'Passenger', 'Element offset', 'Byte offset from base'],
    rows: [
      ['1', 'Vaishali', '0', '0'],
      ['9', 'Indrayani', '8', '32'],
      ['15', 'Omkar', '14', '56'],
    ],
  },

  { kind: 'heading', text: 'The rake declares a grid' },

  {
    kind: 'para',
    text: 'One array is priced. The day’s real declaration is bigger. The 8:05’s rake runs eight coaches — C1 through C8 — each with its seventy-two berths. The reservation system stores the whole day as one structure with two indices per record: a coach index and a berth index. This is the chapter’s standing world, and it is time to declare it properly. A **two-dimensional array** is an array whose elements are addressed by a pair of indices — a row index and a column index — instead of one. The clerk’s chart wall is exactly that: a rectangle of records rather than a line of them. A line asks one question — which one? A rectangle asks two — which coach, and which berth? The reservation system names it $R$. From this paragraph to the end of the chapter, $R$ is the object every formula walks.',
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The reservation grid R[1..8][1..72]',
    text: 'A two-dimensional array of 8 rows (the coaches C1…C8) and 72 columns (the berths 1…72): the cell $R[i][j]$ holds the 4-byte PNR record of coach $i$’s berth $j$ — so $R[3][25]$ is coach 3, berth 25. In five-year-old words: the chart wall is one big rectangle of little boxes. Pick a coach, pick a berth, and one box answers with one passenger’s record. The grid holds $8 \\times 72 = 576$ cells, $576 \\times 4 = 2{,}304$ bytes the whole rake (PIN B02). The object is literally a matrix, and the theory of matrices — their algebra and their products — belongs to the Mathematics shelf’s *Discrete Mathematics*, cross-referenced there; this book walks only their addresses.',
  },

  {
    kind: 'para',
    text: 'Count the grid before walking anywhere in it. A census is the cheapest error-check there is. Count first, walk later — that is the rule. Eight coaches of seventy-two berths: $8 \\times 72 = 576$ cells. At four bytes a record, one coach’s whole strip spans $72 \\times 4 = 288$ bytes. The entire grid spans $576 \\times 4 = 2{,}304$ bytes — the rake’s chart wall, priced as memory. That 2,304 is a fixed, declared quantity. The grid cannot grow mid-journey, just as a coach cannot sprout berths. The capacity honesty of lesson 2.1 rides up one dimension unchanged. The census is also a fence for every walk to come. No legal byte offset on this grid can exceed 2,303. No legal element offset can exceed 575. A formula that walks a cell outside those bounds is wrong by construction, and the census catches it before any passenger does.',
  },

  {
    kind: 'table',
    caption: 'The grid census — the declaration priced to the byte (PIN B02).',
    head: ['The quantity', 'The count', 'The arithmetic'],
    rows: [
      ['Coaches (rows of the grid)', '8', 'the rake C1…C8'],
      ['Berths per coach (columns)', '72', 'the pinned coach census'],
      ['Cells in the grid', '576', '8 × 72'],
      ['Bytes per record, w', '4', 'one PNR record'],
      ['One coach’s strip', '288 bytes', '72 × 4'],
      ['The whole grid', '2,304 bytes', '576 × 4'],
    ],
  },

  {
    kind: 'para',
    text: 'And now the question the whole lesson turns on. The machine’s memory is a street — one line of numbered boxes, first to last. The reservation grid is a picture — two directions, rows and columns, a rectangle. Somewhere between the clerk’s picture and the machine’s street, the two dimensions must be flattened into one. The 576 cells must be laid out in a single run. The only freedom anyone has is the *order* of the laying. Whose neighbours are whose? Does berth 25 of coach 3 live next to its coachmates — berths 24 and 26 of coach 3? Or next to its berth-mates, berth 25 of coaches 2 and 4? Memory does not care. The grid cannot remember. The layout is a choice, and exactly two honest choices exist. The rest of the lesson walks both, slowly and by hand.',
  },

  {
    kind: 'para',
    text: 'The first choice keeps coaches whole. Store all seventy-two berths of coach C1 as one run. Then all of C2, and so on down to C8 — the coaches laid end to end. This is **row-major order**: the grid is stored row by row, and a berth’s street neighbours are its coachmates. The second choice keeps berths whole. Store the eight coaches’ versions of berth 1 as one run. Then the eight of berth 2, up to berth 72 — the berth columns laid end to end. This is **column-major order**: the grid is stored column by column, and a berth’s street neighbours are the same berth number in the neighbouring coaches. Both maps hold all 576 cells. Neither loses a byte. Both are perfectly legal. But they are also different maps. The same grid becomes two different streets. The same berth receives two different addresses. Same train, same berths — two different streets. Hold that thought. The figure below draws both, with the disagreement measured between them.',
  },

  {
    kind: 'figure',
    caption: 'The grid dialect map — the 8 × 72 reservation grid drawn as two memory streets of the same 576 cells. Row-major (top) lays coaches C1…C8 end to end: berth (3, 25) sits 144 cells (two full coaches) plus 24 into C3 — element offset 168, byte 672. Column-major (below) lays the 72 berth columns end to end: the same berth sits 192 cells (24 full columns) plus 2 into column 25 — element offset 194, byte 776. Between the two streets sits the 26-element · 104-byte disagreement. At the corners, (1, 1) at base and (8, 72) at element offset 575 in both maps.',
    svg: ds22DialectMapSvg(),
  },

  {
    kind: 'para',
    text: 'Read the figure twice before any formula is written. The picture carries the whole argument. In the row-major street, the marked cell sits inside the C3 block. Two whole coach-strips come before it, then twenty-four cells into its own coach. That is where 168 comes from — no algebra is needed to see it. In the column-major street, the same berth sits far down the run. Twenty-four whole berth-columns come before it, then the third cell of column 25. That is where 194 comes from. The two marks sit 26 cells apart on streets of identical length. The bracket between them is the chapter’s first named disagreement: 26 elements, which at four bytes a cell is 104 bytes. Notice the corners as well. $(1, 1)$ is the first cell of both streets. $(8, 72)$ is the last cell of both — element offset 575, one less than the census. The ends of the street are fixed by counting. Only the middle is negotiable. Look at the picture until you can say that sentence without notes.',
  },

  {
    kind: 'para',
    text: 'The two maps are conventions, not discoveries. The world splits on them the way the register records. The languages this book’s readers will write in — C, Java, Python — store two-dimensional arrays row-major. Fortran, MATLAB and R store their matrices column-major. The internet register banked for this chapter — Wikipedia’s row- and column-major entry, and the GeeksforGeeks address-calculation census — lists the same division and the same two formula families. It is cited here as source. Every walk in this lesson is our own, on the valley’s own grid. Nothing about the reservation grid forces either choice. The chart wall happens to be pinned coach by coach, which makes the office row-major by habit. The machine would accept either map without complaint. It is the program that must remember the choice. What the choice forces is the discipline: an address formula must name the layout that was actually used, because the grid itself does not know its own map. The next section walks both maps on one berth, slowly, with every multiplication shown.',
  },
]

/* ------------------------------------------------------------------ */
/* THE OFFSET STREET — the grid’s memory as one numbered byte street:  */
/* base at the left, the 2,304-byte span to the right, berth (3,25)   */
/* landing at byte 672 row-major and 776 column-major with the        */
/* 104-byte disagreement bracketed between; beneath, the 1D roster    */
/* as its own array with Indrayani at base + 32 (PIN B01, B03, B04).  */
/* ------------------------------------------------------------------ */
function ds22OffsetStreetSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const W = 800
  const H = 340
  const p: string[] = []
  const x0 = 40
  const span = 714 // the street spans x 40..754
  const scale = span / 2304 // px per byte
  const sy = 96 // street top
  const sh = 32 // street height
  const xRow = x0 + 672 * scale // byte 672 — the row-major portrait
  const xCol = x0 + 776 * scale // byte 776 — the column-major portrait
  p.push(
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The offset street. The reservation grid’s memory drawn as one numbered street of 2,304 bytes from base. Berth (coach 3, berth 25) row-major lands at byte 672; the same berth column-major lands at byte 776; the 104-byte disagreement is bracketed between them. Tick marks at bytes 0, 576, 1,152, 1,728 and 2,304. Beneath, the fifteen-record roster as its own array: position 9, Indrayani, at base plus 32." xmlns="http://www.w3.org/2000/svg" font-family="${font}">`,
  )
  p.push(
    `<text x="400" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">the offset street — the rake’s memory, numbered in bytes</text>`,
  )
  p.push(
    `<text x="400" y="44" text-anchor="middle" font-size="12" fill="#64748b">byte offset = element offset × w · w = 4 · the street spans 2,304 bytes (576 × 4)</text>`,
  )
  // the row-major pin, above the street
  p.push(
    `<text x="${xRow}" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">berth (3, 25) row-major · element 168 → byte 672</text>`,
  )
  p.push(`<line x1="${xRow}" y1="68" x2="${xRow}" y2="${sy}" stroke="#059669" stroke-width="1.2" stroke-dasharray="4 3"/>`)
  p.push(`<line x1="${xCol}" y1="68" x2="${xCol}" y2="${sy}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>`)
  // the street itself
  p.push(`<rect x="${x0}" y="${sy}" width="${span}" height="${sh}" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  const ticks = [576, 1152, 1728]
  for (const t of ticks) {
    const tx = x0 + t * scale
    p.push(`<line x1="${tx}" y1="${sy}" x2="${tx}" y2="${sy + sh}" stroke="#94a3b8" stroke-width="1"/>`)
  }
  // the two pins on the street
  p.push(`<rect x="${xRow - 1.5}" y="${sy}" width="3" height="${sh}" fill="#059669"/>`)
  p.push(`<rect x="${xCol - 1.5}" y="${sy}" width="3" height="${sh}" fill="#d97706"/>`)
  // the disagreement bracket, above the street between the two pins
  p.push(`<line x1="${xRow}" y1="80" x2="${xCol}" y2="80" stroke="#dc2626" stroke-width="2"/>`)
  p.push(`<polygon points="${xRow},80 ${xRow + 7},76.5 ${xRow + 7},83.5" fill="#dc2626"/>`)
  p.push(`<polygon points="${xCol},80 ${xCol - 7},76.5 ${xCol - 7},83.5" fill="#dc2626"/>`)
  p.push(`<text x="292" y="84" font-size="12" font-weight="700" fill="#dc2626">104 bytes apart (26 cells × 4)</text>`)
  // tick labels below the street
  p.push(`<text x="40" y="150" font-size="12" fill="#64748b">base · byte 0</text>`)
  p.push(`<text x="${x0 + 576 * scale}" y="150" text-anchor="middle" font-size="12" fill="#64748b">576</text>`)
  p.push(`<text x="${x0 + 1152 * scale}" y="150" text-anchor="middle" font-size="12" fill="#64748b">1,152</text>`)
  p.push(`<text x="${x0 + 1728 * scale}" y="150" text-anchor="middle" font-size="12" fill="#64748b">1,728</text>`)
  p.push(`<text x="754" y="150" text-anchor="end" font-size="12" fill="#64748b">2,304</text>`)
  // the column-major pin, below the street
  p.push(`<line x1="${xCol}" y1="${sy + sh}" x2="${xCol}" y2="158" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 3"/>`)
  p.push(
    `<text x="${xCol}" y="174" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706">the same berth column-major · element 194 → byte 776</text>`,
  )
  // ---------------- the 1D roster, its own array ----------------
  p.push(
    `<text x="40" y="204" font-size="12.5" font-weight="700" fill="#1e293b">the 1D roster — fifteen 4-byte PNR records, the guard’s own ledger</text>`,
  )
  const rcw = (span - 14 * 2) / 15 // roster cell width
  for (let c = 1; c <= 15; c++) {
    const bx = x0 + (c - 1) * (rcw + 2)
    const found = c === 9
    p.push(
      `<rect x="${bx}" y="216" width="${rcw}" height="24" rx="3" fill="${found ? '#059669' : '#e2e8f0'}" stroke="${found ? '#059669' : '#2563eb'}" stroke-width="1"/>`,
    )
    p.push(
      `<text x="${bx + rcw / 2}" y="232.5" text-anchor="middle" font-size="12" font-weight="700" fill="${found ? '#ffffff' : '#1e293b'}">${c}</text>`,
    )
  }
  p.push(`<text x="${x0 + rcw / 2}" y="258" text-anchor="middle" font-size="12" fill="#64748b">byte 0</text>`)
  p.push(`<text x="${x0 + 8 * (rcw + 2) + rcw / 2}" y="258" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">byte 32</text>`)
  p.push(`<text x="${x0 + 14 * (rcw + 2) + rcw / 2}" y="258" text-anchor="middle" font-size="12" fill="#64748b">byte 56</text>`)
  p.push(
    `<text x="40" y="280" font-size="12" fill="#334155">the 1D law on the roster: LOC(PNR[9]) = base + 4 × (9 − 1) = base + 32 — Indrayani’s record, PNR 45905</text>`,
  )
  p.push(
    `<text x="40" y="298" font-size="12" fill="#64748b">chapter 1’s ninth probe — the walk that found her name — is now priced as an address: the arithmetic IS the search</text>`,
  )
  p.push(
    `<text x="400" y="324" text-anchor="middle" font-size="12" fill="#64748b">one street, one exchange law: byte offset = element offset × w</text>`,
  )
  p.push(`</svg>`)
  return p.join('')
}

export const blocks22b: Block[] = [
  { kind: 'heading', text: 'Two dialects, one grid: the row-major and column-major walks' },

  {
    kind: 'para',
    text: 'Walk the first map slowly, the way the mason who laid it would. The row-major street is built by one rule: whole coaches first, then the berth’s place inside its own coach. To address berth $(i, j)$ — coach $i$, berth $j$ — the street asks two questions and adds the answers. How many cells sit in the full coaches above coach $i$? That is $(i - 1)$ whole coaches of 72 cells each. How many cells sit before berth $j$ inside coach $i$ itself? That is $j - 1$. The element offset is the sum of the two answers. The byte offset is that sum times $w$. Nothing in the walk is deeper than counting in two denominations. That is why the arithmetic, once walked, never has to be re-derived. Walk it once by hand and the formula is yours forever.',
  },

  {
    kind: 'formula',
    name: 'the row-major law (records numbered from 1)',
    latex: '\\mathrm{LOC}(R[i][j]) = \\mathrm{base} + 4 \\cdot (72(i-1) + (j-1))',
    note: 'The grid’s first dialect: whole coaches first (72 cells each), then the berth’s place inside its coach. The general m × n form is base + w · (n(i − 1) + (j − 1)) — the row length n scales the row index.',
  },

  {
    kind: 'para',
    text: 'The formula is not handed down on tablets. It is the 1D law applied twice, and the derivation deserves one slow pass. It explains *why* the 72 scales the coach index. Read the grid as an array of coaches: eight elements, each element a whole coach-strip of seventy-two berths. A coach-strip weighs $72 \\times 4 = 288$ bytes. So coach $i$’s strip opens at $\\mathrm{base} + 288 \\cdot (i - 1)$ — the 1D law running on the outer array, whose element width happens to be a whole strip. Inside that strip, berth $j$ follows the same law again: add $4 \\cdot (j - 1)$. Collect the terms, factor out one width, and the street law appears. The nesting is the whole secret. And it is exactly how C and Java read a two-dimensional declaration: an array of arrays, outer law and inner law sharing one base.',
  },

  {
    kind: 'derivation',
    title: 'Where the row-major formula comes from',
    statement: 'Derive the row-major street law from the 1D law by reading the grid as an array of coach-strips.',
    steps: [
      { label: 'Name the nesting', formula: 'R = \\text{an array of } 8 \\text{ coach-strips, each } 72 \\text{ berths}', explanation: 'The outer array holds 8 elements. Its element width is a whole strip: $72 \\times 4 = 288$ bytes.' },
      { label: 'Price the outer walk', formula: '\\text{coach } i \\text{ opens at } \\mathrm{base} + 288 \\cdot (i-1)', explanation: 'The 1D law on the array of coaches: $i - 1$ full strips precede coach $i$, each 288 bytes wide.' },
      { label: 'Price the inner walk', formula: '\\text{berth } j \\text{ adds } 4 \\cdot (j-1)', explanation: 'Inside the strip the same 1D law runs again, now with $w = 4$ on the berths.' },
      { label: 'Factor the width', formula: '\\mathrm{base} + 4 \\cdot (72(i-1) + (j-1))', explanation: '288 = 4 × 72, so the distributive law gathers a single factor of $w$ over both terms — the row-major street law.' },
    ],
    result: 'Row-major is the 1D law applied twice — once to the array of coaches, once inside each coach — with the width factored out once.',
  },

  {
    kind: 'para',
    text: 'Now walk the law on the berth the pins have waiting. The target is coach 3, berth 25 — $R[3][25]$. This chapter will keep returning to that record, the way chapter 1 kept returning to Indrayani’s row. Every step below is one subtraction or one multiplication. Nothing harder will appear, here or in the examination. The ledger that follows the walk keeps the same arithmetic in rows.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Walk the row-major map to berth (3, 25)',
    steps: [
      'Take the declaration exactly as printed: $R[1..8][1..72]$, records of $w = 4$ bytes, stored row-major — coaches C1 through C8 laid end to end down the street.',
      'So, price the full coaches first: coach 3 has two whole coaches above it. Each holds 72 cells — $72 \\times (3 - 1) = 144$ cells.',
      'Now, price the berth inside its own coach: berth 25 has twenty-four berths before it — $25 - 1 = 24$ cells.',
      'Check the element offset: $144 + 24 = 168$ — the record is the 169th cell of the street. 168 cells precede it.',
      'Hence the byte price: $168 \\times 4 = 672$ — berth (3, 25) opens at $\\mathrm{base} + 672$, six hundred and seventy-two bytes down the street.',
    ],
    answer: 'Row-major, berth (3, 25) sits at element offset 168 → byte offset 672 from base (PIN B03).',
  },

  {
    kind: 'table',
    caption: 'The row-major walk on berth (3, 25) — every number one step from the law (PIN B03).',
    head: ['The leg of the walk', 'The arithmetic', 'The tally'],
    rows: [
      ['Full coaches above coach 3', '72 × (3 − 1) = 144 cells', '144'],
      ['Berths before berth 25 inside C3', '25 − 1 = 24 cells', '24'],
      ['Element offset', '144 + 24', '168 cells'],
      ['Byte offset', '168 × 4', '672 bytes'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the walk as the guard would run a finger down the chart wall. Skip two whole strips — 144 cells. Then count off twenty-four doors into coach 3’s strip. The record opens 672 bytes down the street. Two skips and twenty-four doors — that is all the arithmetic ever is. The walk also shows what row-major *buys*: adjacency inside the coach. Berths 24, 25 and 26 of one coach are consecutive cells. A coach’s whole strip is one unbroken 288-byte run. Any job that works a coach at a time — the conductor’s round, the berth audit — walks the street forward without a single jump. The machine likes the same property for its own reasons. A run of consecutive bytes is a run the hardware fetches cheaply. The deep version of that story — cache lines, hierarchies, the price of a miss — belongs to the Computer Organisation and Architecture book, cross-referenced there and only named here.',
  },

  {
    kind: 'para',
    text: 'The second mason answers the other preference. The column-major street is built berth by berth: the eight coaches’ versions of berth 1 as one run, then the eight of berth 2, and so on to berth 72. Now the two questions invert their roles. How many cells sit in the full berth-columns before berth $j$’s column? That is $(j - 1)$ whole columns of 8 cells each. How many cells sit before coach $i$ inside its own column? That is $i - 1$. The same two denominations. The same addition. But the scales have swapped places, and that swap alone moves addresses by hundreds of bytes on this grid.',
  },

  {
    kind: 'formula',
    name: 'the column-major law (records numbered from 1)',
    latex: '\\mathrm{LOC}(R[i][j]) = \\mathrm{base} + 4 \\cdot (8(j-1) + (i-1))',
    note: 'The grid’s second dialect: whole berth-columns first (8 cells each), then the coach’s place inside its column. The general m × n form is base + w · (m(j − 1) + (i − 1)) — the column height m scales the column index.',
  },

  {
    kind: 'para',
    text: 'The same nesting derivation builds this law, with the roles exchanged. Read the grid as an array of berth-columns: seventy-two elements, each a column of eight coaches. A column weighs $8 \\times 4 = 32$ bytes. So berth $j$’s column opens at $\\mathrm{base} + 32 \\cdot (j - 1)$ — the 1D law on the outer array of columns. Inside the column, coach $i$ adds $4 \\cdot (i - 1)$. Factored, that is $\\mathrm{base} + 4 \\cdot (8(j-1) + (i-1))$. The number 32 rides twice in this chapter. Once as Indrayani’s roster offset, once as the column-major stride — a coincidence of small arithmetic, not a shared meaning. The two derivations differ by exactly one exchange: strips of 72 against columns of 8. That exchange is the entire disagreement between the dialects.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. Walk the column-major map to the same berth',
    steps: [
      'Take the same declaration and the same target — coach 3, berth 25 — but the street is now laid berth by berth: column 1 (berth 1 of all eight coaches), column 2, and so on to column 72.',
      'So, price the full columns first: berth 25’s column has twenty-four whole berth-columns before it, each of 8 cells — $8 \\times (25 - 1) = 192$ cells.',
      'Now, price the coach inside its own column: coach 3 is the third cell of column 25, so $3 - 1 = 2$ cells precede it.',
      'Check the element offset: $192 + 2 = 194$ — 194 cells precede the record on this street.',
      'Hence the byte price: $194 \\times 4 = 776$ — the same berth, column-major, opens at $\\mathrm{base} + 776$.',
    ],
    answer: 'Column-major, berth (3, 25) sits at element offset 194 → byte offset 776 from base (PIN B04).',
  },

  {
    kind: 'table',
    caption: 'The column-major walk on the same berth (3, 25) — the scales swap, the address moves (PIN B04).',
    head: ['The leg of the walk', 'The arithmetic', 'The tally'],
    rows: [
      ['Full berth-columns before column 25', '8 × (25 − 1) = 192 cells', '192'],
      ['Coaches before coach 3 inside column 25', '3 − 1 = 2 cells', '2'],
      ['Element offset', '192 + 2', '194 cells'],
      ['Byte offset', '194 × 4', '776 bytes'],
    ],
  },

  {
    kind: 'para',
    text: 'Set the two walks side by side. The lesson’s first named witness falls out by subtraction. Row-major places the record at element offset 168. Column-major places the same record at 194. The distance between the two portraits is $194 - 168 = 26$ cells. At four bytes a cell, that is $26 \\times 4 = 104$ bytes — the **disagreement witness**: one berth, two addresses, 104 bytes apart. Neither map is wrong. Neither arithmetic slipped. The two dialects simply disagree about what "next to" means, and the disagreement is measured, not argued. In this book, numbers do the arguing. What the witness buys is a fence. Any formula that claims to give *the* address of $R[3][25]$ without naming its dialect is 104 bytes from being half wrong, every single time it is applied.',
  },

  {
    kind: 'equation',
    latex: '194 - 168 = 26 \\;\\text{elements}, \\qquad 26 \\times 4 = 104 \\;\\text{bytes}',
    note: 'The disagreement witness on berth (3, 25): the two dialects place one record 26 cells — 104 bytes — apart on the same 2,304-byte street (PIN B04).',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Same grid, two maps',
    text: 'An address is never just "where the record is". It is "where the record is *under a named layout*". The grid holds 576 cells either way. The street is 2,304 bytes either way. The first cell and the last cell sit at the ends either way. Only the middle moves — by 26 cells for berth (3, 25). The layout is a convention the program must know, and the grid itself cannot remember it.',
  },

  {
    kind: 'para',
    text: 'Anchor the two maps at their corners. Corners are where conventions run out of room. Berth $(1, 1)$: row-major gives $72 \\cdot 0 + 0 = 0$; column-major gives $8 \\cdot 0 + 0 = 0$. The first cell is the first cell — both dialects place it at base, byte 0. Berth $(8, 72)$: row-major gives $72 \\cdot 7 + 71 = 575$; column-major gives $8 \\cdot 71 + 7 = 575$. The last cell is the last cell. Both dialects place it at element offset 575, one less than the census, opening at byte 2,300 with the grid ending at 2,304. The two ends of the street are fixed by counting. Everything between them is the layout’s choice. And that is a free examination check: the last element’s offset is always cell-count minus one, in every dialect, under every counting. A formula that walks $(8, 72)$ anywhere but 575 is wrong before its arithmetic even starts.',
  },

  {
    kind: 'table',
    caption: 'The corner witnesses — where the two dialects agree (PIN B05).',
    head: ['Berth', 'Row-major element', 'Column-major element', 'The reading'],
    rows: [
      ['(1, 1)', '72·0 + 0 = 0', '8·0 + 0 = 0', 'base in both maps — the first cell'],
      ['(3, 25)', '144 + 24 = 168', '192 + 2 = 194', 'the disagreement: 26 cells · 104 bytes'],
      ['(8, 72)', '72·7 + 71 = 575', '8·71 + 7 = 575', 'the last cell in both maps — byte 2,300 (575 × 4)'],
    ],
  },

  {
    kind: 'para',
    text: 'Now draw the whole lesson on one street. The figure below lays the grid’s memory as a single numbered run — base at the left, the 2,304-byte span to the right. Onto it drop the two portraits of one berth: row-major at byte 672, column-major at byte 776, with the 104-byte gap bracketed between them. Beneath, the roster makes a second appearance as its own small array: fifteen records, four bytes each, Indrayani’s position-9 record at base + 32. Two arrays, two bases, one law. The offsets on both are measured from their own array’s base. No offset from one may ever be spent on the other.',
  },

  {
    kind: 'figure',
    caption: 'The offset street — the grid’s 2,304 bytes drawn as one numbered street from base, with berth (3, 25)’s row-major portrait landing at byte 672 and its column-major portrait at byte 776, the 104-byte disagreement bracketed between. Beneath, the 1D roster as its own array — fifteen 4-byte records, Indrayani’s position-9 record at base + 32, the roster’s own law priced on the guard’s ledger.',
    svg: ds22OffsetStreetSvg(),
  },

  {
    kind: 'para',
    text: 'Read the street with the ledger’s eye. The two pins sit 104 bytes apart. On the drawn scale they are close neighbours — 104 of 2,304 bytes is about a twenty-second of the street. That closeness is the trap. A wrong-dialect answer is a *near* address, not an absurd one. That is exactly why it survives casual checking. Near-wrong is still wrong — but it looks right at a glance. The roster strip beneath is sixty bytes long — fifteen records at four bytes. Its offsets 0, 32 and 56 are the one law applied at a smaller census. The street view also says what an address *is*, in one image: a number on a ruler, anchored at a base, computed from indices by a formula that knows the layout. Every question this chapter’s examination asks is a permutation of that image. Change the layout. Change the counting. Change the width. Add a dimension. The ruler never changes.',
  },

  {
    kind: 'para',
    text: 'Which dialect will you actually meet? The register’s census, absorbed here and re-walked on our own grid: C — and Java and Python after it — stores two-dimensional arrays row-major. That is why the nested-array derivation above reads so naturally in those languages. Fortran, MATLAB and R store column-major. That is why a matrix carried between those worlds arrives transposed in memory, even when it prints identically. The railway’s own chart wall is row-major — coach strips pinned end to end — and this chapter’s habit counts that way too. But the discipline is not a preference. The address formula must name the layout that was actually used. And a mismatch is not an error. The wrong-dialect formula computes a legal address. The machine serves whichever record lives there. The bug is silent. On berth $(3, 25)$, a row-major formula applied to a column-major grid lands 104 bytes early — still inside the grid, still a real record, simply the wrong passenger’s.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The dialect trap',
    text: 'A grid address question hides TWO conventions. One is the layout: row-major or column-major. The other is the counting: from 0 or from 1. This callout names the first half. A row-major formula on a column-major grid yields 672 for berth (3, 25) where 776 is true — 104 bytes off, perfectly legal, silently wrong. The layout must be read off the declaration or the storage code, never assumed. The second half — the counting — is the next section’s trap, and the examination loves setting them together.',
  },

  {
    kind: 'para',
    text: 'The walks so far have counted the railway’s way: berths numbered from 1, the first coach named coach 1. The languages of the register count the other way — from 0. The examination sets its traps exactly on the seam between the two habits. What follows, then, are the two formula families the exam actually prints, walked on the same berth both ways. And here is the one discipline that dissolves the whole trap family: read the counting off the declaration before touching the formula.',
  },
]

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE — THE FORMULA PLATE: the examination’s two formula   */
/* families walked on one berth — 0-based (2,24) and 1-based (3,25),    */
/* both computing 72·2 + 24 = 168 elements → 672 bytes (PIN B06).      */
/* ------------------------------------------------------------------ */
function ds22FormulaPlateSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const p: string[] = []
  const W = 800
  const H = 446
  const chip = (x: number, y: number, label: string, fill: string): number => {
    const w = label.length * 7.2 + 24
    p.push(`<rect x="${x}" y="${y}" width="${w}" height="20" rx="10" fill="${fill}"/>`)
    p.push(`<text x="${x + w / 2}" y="${y + 14}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${label}</text>`)
    return x + w
  }
  const arrow = (x: number, y: number) => {
    p.push(`<text x="${x + 11}" y="${y + 14}" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">→</text>`)
  }
  p.push(
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The formula plate. The 0-based family, LOC equals base plus 4 times 72 i plus j, walked on the pair (2, 24): 72 times 2 equals 144, plus 24 equals 168 elements, times 4 equals 672 bytes. The 1-based family, LOC equals base plus 4 times 72 times i minus 1 plus j minus 1, walked on the pair (3, 25): the same 144 plus 24 equals 168, times 4 equals 672 bytes. Verdict: two countings, one berth, one address — base plus 672." xmlns="http://www.w3.org/2000/svg" font-family="${font}">`,
  )
  p.push(
    `<text x="400" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">the formula plate — two countings, one berth, one address</text>`,
  )
  p.push(
    `<text x="400" y="44" text-anchor="middle" font-size="12" fill="#64748b">0-based (2, 24) and 1-based (3, 25) name the same cell of R[1..8][1..72] — both walk to element 168 · byte 672</text>`,
  )
  // panel A — the 0-based family
  p.push(`<rect x="40" y="60" width="714" height="140" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>`)
  p.push(`<text x="56" y="84" font-size="13" font-weight="700" fill="#7c3aed">the 0-based family — C and Java count positions from 0</text>`)
  p.push(`<text x="56" y="108" font-size="13" fill="#1e293b">LOC(R[i][j]) = base + 4 × (72·i + j)    with i = 0…7, j = 0…71</text>`)
  p.push(`<text x="56" y="132" font-size="12" fill="#334155">walk the 0-based pair (i, j) = (2, 24) — coach 3, berth 25 by the railway’s counting:</text>`)
  let cx = 56
  cx = chip(cx, 150, '72 × 2 = 144', '#7c3aed')
  arrow(cx, 150)
  cx = chip(cx + 22, 150, '144 + 24 = 168', '#7c3aed')
  arrow(cx, 150)
  cx = chip(cx + 22, 150, '168 × 4 = 672 bytes', '#7c3aed')
  // panel B — the 1-based family
  p.push(`<rect x="40" y="218" width="714" height="140" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.8"/>`)
  p.push(`<text x="56" y="242" font-size="13" font-weight="700" fill="#059669">the 1-based family — the railway counts berths from 1</text>`)
  p.push(`<text x="56" y="266" font-size="13" fill="#1e293b">LOC(R[i][j]) = base + 4 × (72·(i − 1) + (j − 1))    with i = 1…8, j = 1…72</text>`)
  p.push(`<text x="56" y="290" font-size="12" fill="#334155">walk the 1-based pair (i, j) = (3, 25) — the same berth by the valley’s own counting:</text>`)
  cx = 56
  cx = chip(cx, 308, '72 × 2 = 144', '#059669')
  arrow(cx, 308)
  cx = chip(cx + 22, 308, '144 + 24 = 168', '#059669')
  arrow(cx, 308)
  cx = chip(cx + 22, 308, '168 × 4 = 672 bytes', '#059669')
  // the verdict bar
  p.push(`<rect x="40" y="374" width="714" height="34" rx="6" fill="#1e293b"/>`)
  p.push(
    `<text x="397" y="395" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">the translation: 0-based (i, j) = 1-based (i + 1, j + 1) — one berth, one address: base + 672</text>`,
  )
  p.push(
    `<text x="400" y="428" text-anchor="middle" font-size="12" fill="#64748b">the standing trap: never plug a 0-based pair into a 1-based formula — the counting is part of the declaration</text>`,
  )
  p.push(`</svg>`)
  return p.join('')
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE — THE LEVEL WALK: the rake’s bay stack drawn as      */
/* three 576-cell level plates, level 2 highlighted, the 3D walk        */
/* traced — one full level (576) + the in-level row-major walk (168)    */
/* = element offset 744 → byte 2,976 (PIN B08).                         */
/* ------------------------------------------------------------------ */
function ds22LevelWalkSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const p: string[] = []
  const W = 800
  const H = 448
  const px = 100
  const pw = 600
  const phh = 56
  const levels = [
    { y: 72, label: 'level 1', line: 'element offsets 0…575 · bytes 0…2,303', hot: false },
    { y: 156, label: 'level 2', line: 'element offsets 576…1,151 · bytes 2,304…4,607', hot: true },
    { y: 240, label: 'level 3', line: 'element offsets 1,152…1,727 · bytes 4,608…6,911', hot: false },
  ]
  const chip = (x: number, y: number, label: string, fill: string): number => {
    const w = label.length * 7.2 + 24
    p.push(`<rect x="${x}" y="${y}" width="${w}" height="20" rx="10" fill="${fill}"/>`)
    p.push(`<text x="${x + w / 2}" y="${y + 14}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${label}</text>`)
    return x + w
  }
  p.push(
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The bay stack. Three level plates of 576 cells each: level 1 at element offsets 0 through 575, level 2 at 576 through 1,151, level 3 at 1,152 through 1,727. Level 2 is highlighted; the walk traces one full level of 576 cells below, plus the in-level row-major walk of 168, giving element offset 744, byte 2,976. The whole stack: 1,728 cells, 6,912 bytes." xmlns="http://www.w3.org/2000/svg" font-family="${font}">`,
  )
  p.push(`<text x="400" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">the bay stack — three levels, one walk</text>`)
  p.push(
    `<text x="400" y="44" text-anchor="middle" font-size="12" fill="#64748b">R[1..8][1..72][1..3] · 8 × 72 × 3 = 1,728 cells · the level stride is one full grid: 576 cells · 2,304 bytes</text>`,
  )
  for (const L of levels) {
    p.push(
      `<rect x="${px}" y="${L.y}" width="${pw}" height="${phh}" rx="8" fill="#e2e8f0" stroke="${L.hot ? '#059669' : '#94a3b8'}" stroke-width="${L.hot ? 2 : 1.2}"/>`,
    )
    p.push(`<text x="92" y="${L.y + 33}" text-anchor="end" font-size="12.5" font-weight="700" fill="${L.hot ? '#059669' : '#64748b'}">${L.label}</text>`)
    p.push(`<text x="120" y="${L.y + 33}" font-size="12.5" fill="#1e293b">${L.line}</text>`)
    chip(498, L.y + 18, '576 cells · 2,304 bytes', L.hot ? '#059669' : '#64748b')
  }
  // the walk: one full level below, then the in-level marker at cell 168
  const mx = px + (168 / 576) * pw // the (3,25) cell inside a level
  p.push(`<rect x="${mx - 2}" y="${levels[1].y}" width="4" height="${phh}" fill="#059669"/>`)
  p.push(`<line x1="${mx}" y1="${levels[0].y + phh}" x2="${mx}" y2="${levels[1].y - 5}" stroke="#059669" stroke-width="1.5" stroke-dasharray="5 4"/>`)
  p.push(`<polygon points="${mx},${levels[1].y} ${mx - 5},${levels[1].y - 8} ${mx + 5},${levels[1].y - 8}" fill="#059669"/>`)
  p.push(`<text x="${mx - 10}" y="146" text-anchor="end" font-size="12" font-weight="700" fill="#059669">one full level below = 576 cells</text>`)
  p.push(
    `<text x="${mx}" y="232" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">berth (3, 25) — 168 cells into the level</text>`,
  )
  // the walked arithmetic
  p.push(
    `<text x="40" y="318" font-size="12.5" font-weight="700" fill="#1e293b">the level walk on berth (3, 25), level 2 — full levels first, then the in-level walk:</text>`,
  )
  let cx = 40
  cx = chip(cx, 330, '1 × 576 = 576', '#059669')
  p.push(`<text x="${cx + 11}" y="344" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">→</text>`)
  cx = chip(cx + 22, 330, 'in-level row-major walk: + 168', '#059669')
  p.push(`<text x="${cx + 11}" y="344" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">→</text>`)
  cx = chip(cx + 22, 330, '= element offset 744', '#059669')
  p.push(`<text x="${cx + 11}" y="344" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">→</text>`)
  cx = chip(cx + 22, 330, '× 4 = byte 2,976', '#059669')
  // the census bar
  p.push(`<rect x="40" y="372" width="714" height="32" rx="6" fill="#2563eb"/>`)
  p.push(
    `<text x="397" y="392" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">the whole stack: 1,728 cells × 4 = 6,912 bytes — three 2,304-byte grids, one address arithmetic</text>`,
  )
  p.push(
    `<text x="400" y="428" text-anchor="middle" font-size="12" fill="#64748b">each new dimension contributes one more full-layers-below term — the 3D walk is the 2D walk plus one multiplication</text>`,
  )
  p.push(`</svg>`)
  return p.join('')
}

export const blocks22c: Block[] = [
  { kind: 'heading', text: 'The examination’s two families: counting from zero, counting from one' },

  {
    kind: 'para',
    text: 'The railway counts berths from 1 because passengers do: nobody books berth 0. The languages count from 0 because the index then *is* the offset. In a 0-based array, element $i$ sits exactly $w \\cdot i$ bytes from base, with no $-1$ anywhere, and the arithmetic wears one fewer moving part. One less thing to forget under exam light. Both habits are honest. Both are everywhere. The examination prints its address questions in both. So a candidate must read grids the way a bilingual clerk reads tickets: in whichever counting the declaration actually used. The reservation grid, declared $R[1..8][1..72]$, is 1-based in this book. The same grid in C or Java would be declared with eight rows 0…7 and seventy-two columns 0…71. The railway’s berth (3, 25) would be named $R[2][24]$ — the same cell, one counting lower.',
  },

  {
    kind: 'para',
    text: 'Write the 0-based family beside the 1-based one, and read the difference in a single breath. 1-based row-major: $\\mathrm{base} + 4 \\cdot (72(i-1) + (j-1))$. 0-based row-major: $\\mathrm{base} + 4 \\cdot (72i + j)$. The two formulas differ by nothing but the $-1$s. The index pairs they expect differ by exactly 1 each. The translation law is the whole bridge: 0-based $(i, j)$ and 1-based $(i+1, j+1)$ name the same cell, and each family computes the same element offset for its own pair. That claim deserves a formal walk on the standing berth. It is the pin the examination leans on hardest.',
  },

  {
    kind: 'formula',
    name: 'the 0-based row-major family (C and Java counting)',
    latex: '\\mathrm{LOC}(R[i][j]) = \\mathrm{base} + 4 \\cdot (72\\,i + j)',
    note: 'Row-major for indices i = 0…7, j = 0…71: the index is the count of predecessors, so no −1 appears. The translation law: 0-based (i, j) = 1-based (i + 1, j + 1).',
  },

  {
    kind: 'derivation',
    title: 'One berth, two countings',
    statement: 'Show that 0-based (2, 24) and 1-based (3, 25) walk to the same address of the reservation grid — row-major, w = 4.',
    steps: [
      { label: 'Take the 0-based pair', formula: '72 \\cdot 2 + 24 = 144 + 24 = 168', explanation: 'Coach 3, berth 25 by the railway’s counting is $(2, 24)$ by the machine’s: two coaches and twenty-four berths of predecessors.' },
      { label: 'Now the 1-based pair', formula: '72 \\cdot (3-1) + (25-1) = 144 + 24 = 168', explanation: 'The same predecessors, named by the railway’s indices with the law’s $-1$s.' },
      { label: 'Price both in bytes', formula: '168 \\times 4 = 672', explanation: 'One element offset, one width: both countings walk to $\\mathrm{base} + 672$ (PIN B06).' },
      { label: 'Name the translation', explanation: '0-based $i$ = 1-based $i - 1$, and 0-based $j$ = 1-based $j - 1$. Substitute one law into the other and the families convert exactly, with nothing left over.' },
    ],
    result: '0-based (2, 24) and 1-based (3, 25) name the same cell at element offset 168 — byte offset 672. The families agree whenever the pair is translated honestly.',
  },

  {
    kind: 'para',
    text: 'The trap is the honest translation skipped. A candidate who takes the 0-based pair $(2, 24)$ — perhaps lifted straight from a C loop — and plugs it into the 1-based formula pays the $-1$s twice: $72 \\cdot (2-1) + (24-1) = 72 + 23 = 95$ elements, $95 \\times 4 = 380$ bytes. That is a legal address, deep inside coach 2, holding berth 24’s record — one coach and one berth early, $672 - 380 = 292$ bytes short of the true 672. No error is raised. The machine cannot know the clerk’s intent; it simply serves whichever record lives at 380. Every paper in this question family is a permutation of that one slip: the wrong base in the right formula, or the right base in the wrong formula. The discipline is one sentence long — *read the counting off the declaration before touching the formula* — and it dissolves the whole family.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The counting trap (the examination’s standing form)',
    text: 'Never mix a 0-based index into a 1-based formula. Never the reverse either. The mixed walk on berth (3, 25): the 0-based pair (2, 24) pushed through the 1-based law gives element 95 → byte 380 — a legal address, 292 bytes early, silently wrong. The counting is part of the declaration, not a detail of style. 1-based $R[1..8][1..72]$ pairs with base + 4·(72(i − 1) + (j − 1)); 0-based pairs with base + 4·(72i + j). Translate the pair, never the formula.',
  },

  {
    kind: 'table',
    caption: 'The formula census on one berth — the four faces the examination prints (all faces walked on berth (3, 25) by the railway’s counting, w = 4).',
    head: ['The family', 'The pair', 'Element offset', 'Byte offset'],
    rows: [
      ['1-based row-major', '(3, 25)', '144 + 24 = 168', '672'],
      ['0-based row-major', '(2, 24)', '144 + 24 = 168', '672'],
      ['1-based column-major', '(3, 25)', '192 + 2 = 194', '776'],
      ['0-based column-major', '(2, 24)', '8 × 24 + 2 = 194', '776'],
    ],
  },

  {
    kind: 'para',
    text: 'The register’s formula census — the GeeksforGeeks address-calculation pages banked for this chapter — prints exactly these families for one-, two- and three-dimensional arrays. It carries the lower bound as a symbol precisely because papers mix it. This book’s counsel is narrower and cheaper. The census above is four lines. Every number in it is one subtraction from a pinned witness. A candidate who can rebuild those four lines from the two mason’s rules — whole coaches or whole columns; predecessors, not positions — never needs to memorise a formula at all. That is a fair trade: understanding for memory. The trace question itself is the standing GATE form: given a declaration, a width, a base and a cell, compute the address. Its distractors are always the neighbouring faces of the census — the other dialect, the other counting, or the width applied to the wrong quantity. The callout below returns to that lens at the close.',
  },

  { kind: 'heading', text: 'The silent partner: w, and the third dimension' },

  {
    kind: 'para',
    text: 'Every formula this lesson has printed carries a silent partner. The 168 never moves when the record grows. The 672 does. The element width $w$ prices what the layout places: element offsets are a property of the grid’s shape alone, and byte offsets are that property multiplied by the record’s weight. The examination hides $w$ in the element type. A character board weighs 1 byte a cell. The valley’s PNR record weighs 4. A re-platformed record could weigh 8. The trap is always the same shape: quoting an element offset where a byte offset was asked, or doubling the wrong one. Say it slowly twice: the cells stay, the prices move. So walk the re-platforming honestly. Suppose the office doubles its record width to 8 bytes. The census of cells does not move — still $8 \\times 72 = 576$. But every byte price doubles. The grid becomes $576 \\times 8 = 4{,}608$ bytes. Berth $(3, 25)$’s row-major address becomes $168 \\times 8 = 1{,}344$ bytes; its column-major portrait $194 \\times 8 = 1{,}552$. The element offsets — 168 and 194 — have not moved by a single cell. The disagreement, still 26 cells, now costs $26 \\times 8 = 208$ bytes.',
  },

  {
    kind: 'table',
    caption: 'The w census — the same grid under two record widths: element offsets never move; byte prices scale (PIN B07).',
    head: ['The quantity', 'w = 4 (the PNR record)', 'w = 8 (re-platformed)'],
    rows: [
      ['Cells in the grid', '576', '576 — unchanged'],
      ['The whole grid', '576 × 4 = 2,304 bytes', '576 × 8 = 4,608 bytes'],
      ['Berth (3, 25) row-major', '168 × 4 = 672 bytes', '168 × 8 = 1,344 bytes'],
      ['Berth (3, 25) column-major', '194 × 4 = 776 bytes', '194 × 8 = 1,552 bytes'],
      ['The disagreement', '26 × 4 = 104 bytes', '26 × 8 = 208 bytes'],
    ],
  },

  {
    kind: 'para',
    text: 'Read that table as the trap’s anatomy. The candidate who doubles the element offset — quoting 336 where 168 stood — has doubled the wrong quantity. The layout did not move; only the price per cell did. The candidate who keeps 2,304 for the grid has held the byte total while doubling the byte weight. No arithmetic permits that. And the candidate who reports the cells doubling to 1,152 has doubled a count of records, as though wider records were more records. Exactly one quantity type moved — byte prices. Every other number in the table is a different type that stayed put. Address arithmetic is type discipline in number form: indices, offsets, cells and bytes are four currencies, and $w$ is the only legal exchange rate between the last two.',
  },

  {
    kind: 'para',
    text: 'One extension completes the arithmetic, because the rake’s coaches do not hold flat berths — they hold bays. A coach’s seventy-two berths are made up as bays of three levels: lower, middle and upper. The reservation grid grows a third index — level $k$, running 1 to 3 — and becomes $R[1..8][1..72][1..3]$: eight coaches by seventy-two berths by three levels, $8 \\times 72 \\times 3 = 1{,}728$ cells, the **bay stack**. The census multiplies exactly as before: 1,728 records at four bytes is 6,912 bytes, three of the 2,304-byte grids. And the address law grows one term by the same mason’s logic that built the first two: full levels first, then the familiar walk inside the level. That is the entire craft of higher dimensions. One more "full layers below" term. One more multiplication.',
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The bay stack R[1..8][1..72][1..3]',
    text: 'The 3D extension of the reservation grid: 8 coaches × 72 berths × 3 bay levels = 1,728 cells of 4-byte PNR record (PIN B08). In five-year-old words: stack three copies of the chart wall, one above the other — lower, middle, upper — and give every copy a level number, 1 to 3. The level stride is one full grid — 576 cells, 2,304 bytes — so each new dimension contributes one more full-layers-below term to the address, and the counting of every lower dimension rides underneath unchanged.',
  },

  {
    kind: 'formula',
    name: 'the 3D law, row-major within levels (1-based)',
    latex: '\\mathrm{LOC}(R[i][j][k]) = \\mathrm{base} + 4 \\cdot (576(k-1) + 72(i-1) + (j-1))',
    note: 'Full levels first (576 cells each), then the row-major walk inside the level. On the bay stack: level 2 of coach 3, berth 25 sits at 576 + 168 = element offset 744 — byte 2,976.',
  },

  {
    kind: 'derivation',
    title: 'The level walk',
    statement: 'Walk level 2 of coach 3, berth 25 in the bay stack — the cell $R[3][25][2]$ — to its element offset and byte offset.',
    steps: [
      { label: 'Price the full levels', formula: '576 \\cdot (2-1) = 576', explanation: 'One whole level sits below level 2, and a level is the whole 2D grid: 576 cells.' },
      { label: 'Walk inside the level', formula: '72 \\cdot (3-1) + (25-1) = 144 + 24 = 168', explanation: 'Inside level 2, the familiar row-major walk to coach 3, berth 25 — the standing 168.' },
      { label: 'Sum the element offset', formula: '576 + 168 = 744', explanation: 'The 3D offset composes: full levels below, then the in-level walk (PIN B08).' },
      { label: 'Price it in bytes', formula: '744 \\times 4 = 2{,}976', explanation: 'The silent partner converts the element offset into the street’s counting.' },
    ],
    result: 'Level 2 of coach 3, berth 25 sits at element offset 744 — byte offset 2,976 from the stack’s base.',
  },

  {
    kind: 'para',
    text: 'Close the arithmetic with the census that reprices chapter 1’s whole register in one line. Berth $(3, 25)$, row-major, sits 168 elements — 672 bytes — from base. A guard who walked there record by record would pay 168 steps. The arithmetic arrives in one multiplication and one addition. That is lesson 2.1’s $O(1)$ access seen from underneath: not a promise the array makes, but a computation the formula performs. Indices in, address out. That is the whole trick. Really. No walking, no searching, no dependence on where in the grid the berth lies. The position-blind honesty of the berth strip rides up every dimension unchanged: berth $(1, 1)$ and berth $(8, 72)$, level 1 and level 3, all cost the same handful of arithmetic. Chapter 1 counted the walker’s work. This chapter computed the machine’s place. Every structure this book prices from here on stands on that computation — and is priced against the walking it replaces.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The O(1) witness, recited on the grid',
    text: '$\\mathrm{LOC}(R[i][j])$ is computed, never searched: a fixed handful of multiplies and adds — two terms for the 2D grid, three for the bay stack — whatever the address. The 672-byte walk to berth (3, 25) costs the arithmetic one stride: $72 \\times 2 + 24$, then × 4. Access is $O(1)$ because the address is a function of the indices, never of the journey (PIN B09).',
  },

  { kind: 'heading', text: 'The honest close: locality, the lens, the doorstep' },

  {
    kind: 'para',
    text: 'One honesty the chapter owes before it closes. Row-major keeps a coach’s berths adjacent — and a run of consecutive bytes is a run the machine fetches cheaply, because the hardware pulls memory into its caches in runs, not in singles. A program that walks a coach berth by berth walks a row-major street forward, and the machine rewards the pattern. The same program stepping berth by berth down a column-major grid jumps 8 cells at a time — every step a new run — and the machine pays for every jump. That is the whole of the locality story this book tells. The deep version — cache lines, hierarchies, the arithmetic of the miss — is the Computer Organisation and Architecture book’s territory, cross-referenced there and left there. For the data-structures shelf the lesson is already banked: the layout chooses the neighbours, the neighbours choose the cost of the walk, and that cost has a name in another book.',
  },

  {
    kind: 'para',
    text: 'The chapter’s other boundaries, named once and honoured. The grid is literally a matrix. The theory of matrices — their algebra, their products, the row-and-column craft — belongs to the Mathematics shelf’s *Discrete Mathematics*, cross-referenced there; this book borrows the shape and walks only its addresses. The machine-level ground that anchored the lesson — memory as bytes, addresses as numbers, the scaled arithmetic the circuit performs — is surveyed by the CS:APP extract banked for this chapter. The internet register’s census of the two storage dialects is the pole cited as source: Wikipedia’s row- and column-major entry, the GeeksforGeeks address-calculation pages. The sorting families that will ride these arrays belong to the *Algorithms* book. The language-level string libraries — C’s sentinel boards, Java’s length-carrying objects — belong to the C Programming and Java books, and lesson 2.3 meets them exactly at that boundary. And the fixed capacity this chapter’s arithmetic presupposes — 576 cells, 2,304 bytes, declared at build time and never grown — is chapter 3’s doorstep: the linked list’s coupling answers that honesty with re-coupling instead of shifting.',
  },

  {
    kind: 'para',
    text: 'Recite the chapter’s laws once more, cold. They are the whole kit. And every one of them rebuilds from the two mason’s rules rather than from memory:',
  },

  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'The 1D law: $\\mathrm{LOC}(A[i]) = \\mathrm{base} + w \\cdot (i-1)$ — offsets count predecessors; the roster’s position 9 sits at base + 32.',
      'Row-major: $\\mathrm{base} + 4 \\cdot (72(i-1) + (j-1))$ — whole coaches first; berth (3, 25) at element 168, byte 672.',
      'Column-major: $\\mathrm{base} + 4 \\cdot (8(j-1) + (i-1))$ — whole berth-columns first; the same berth at element 194, byte 776.',
      'The disagreement: 194 − 168 = 26 elements · 104 bytes — one berth, two addresses; the ends agree, the middle is conventional.',
      'The counting families: 0-based $\\mathrm{base} + 4 \\cdot (72i + j)$ against 1-based $\\mathrm{base} + 4 \\cdot (72(i-1) + (j-1))$ — (2, 24) and (3, 25) name one cell at 672.',
      'The silent partner: byte offset = element offset × w — at w = 8 the grid doubles to 4,608 bytes and not one cell moves.',
      'The bay stack: $\\mathrm{base} + 4 \\cdot (576(k-1) + 72(i-1) + (j-1))$ — level 2 of (3, 25) at element 744, byte 2,976.',
    ],
  },

  {
    kind: 'para',
    text: 'The berths are priced; the boards they hold come next. Every cell of the grid carries a PNR record — a number. But the reservation day also runs on names: stations on the destination board, passengers on the roster, the boards printed at every halt. A name is not a number. It is a sequence of characters, and a character array with a length question is a string — the last structure of this unit. It inherits everything this chapter built: a base, an element width of one byte, an address arithmetic, a capacity declared at build time. Lesson 2.3 walks those boards, and where the string ends turns out to be a design decision with a price. Beyond it, the fixed capacity this chapter presupposed becomes the honest limit of the array — and chapter 3’s coupling answers that limit.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE GATE LENS',
    text: 'GATE CSE Section 4 — "Programming and Data Structures" — sets the address-arithmetic trace as a standing form: given a declaration (dimensions and lower bound), a width, a base and a cell, compute the address. The distractors are always the neighbouring faces of the census. The other dialect (672 against 776). The other counting (translate the pair, never the formula). Or the width applied to the wrong quantity (element offset doubled, byte offset left alone). Rebuild the four faces from the two mason’s rules — whole rows or whole columns; predecessors, not positions — and the distractors dismantle themselves. The fresh-drill form, a berth you have never walked priced in both dialects with the disagreement named, is exactly this lesson’s exercise set below.',
  },

  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'Here is the roster again: a 1D array of fifteen 4-byte PNR records. Indrayani rides at position 9. At what offset from the roster’s base does her record sit?',
      options: [
        'base + 4 — one record’s width: position 9 needs only one stride past the first record.',
        'base + 9 — the position itself is the offset: the ninth record sits nine bytes in.',
        'base + 32 — eight records precede position 9, and 8 × 4 = 32.',
        'base + 36 — nine records at four bytes each: 9 × 4 = 36.',
        'base + 288 — a full coach-strip worth: 72 × 4 = 288.',
      ],
      answer: 2,
      explain: 'The 1D law prices position $i$ at $\\mathrm{base} + w \\cdot (i-1)$ with $w = 4$. Indrayani at position 9 has eight records ahead of her, and $4 \\times 8 = 32$ — the pinned roster witness. Option 0 counts one record instead of the eight that precede position 9. Option 1 quotes the bare index: the law multiplies by $w$ and subtracts 1, and nine is a position, not a distance. Option 3 forgets the $-1$ — 36 bytes is position 10’s offset, the off-by-one honesty in its exam costume. Option 4 quotes a coach strip: 288 bytes is the 2D grid’s per-coach span, a different array entirely.',
    },
    {
      q: 'Row-major, the reservation grid $R[1..8][1..72]$ (4-byte records) places berth (3, 25) at what element and byte offset?',
      options: [
        'element offset 144 · byte 576 — two full coaches, and the walk stops there.',
        'element offset 167 · byte 668 — one cell shy of the truth, the classic slip.',
        'element offset 194 · byte 776 — the berth’s other portrait in the other dialect.',
        'element offset 240 · byte 960 — 72 × 3 + 24: the indices used raw.',
        'element offset 168 · byte 672 — 144 cells of full coaches plus 24 into C3, priced at 4 bytes each.',
      ],
      answer: 4,
      explain: 'Row-major walks whole coaches first: $72 \\times (3-1) = 144$ cells for coaches 1 and 2, then $25 - 1 = 24$ cells into coach 3. That is $144 + 24 = 168$ elements, $\\times 4 = 672$ bytes. Option 0 stops after the two full coaches and forgets the 24 cells inside coach 3. Option 1 subtracts one berth too many — 167 is berth (3, 24)’s cell, the $-1$ applied twice. Option 2 quotes the column-major portrait: the same berth in the other dialect, 26 cells away — the layout confusion, not an arithmetic slip. Option 3 uses the indices raw, with no $-1$s at all: $72 \\times 3 + 24 = 240$ is what the 1-based pair (3, 25) would compute in the 0-based formula — the counting trap wearing the layout’s coat.',
    },
    {
      q: 'How far apart do the two dialects place berth (3, 25), and what is that distance in bytes?',
      options: [
        '13 elements · 52 bytes — half the true gap: a halving slip.',
        '25 elements · 100 bytes — the berth number, dressed up as a distance.',
        '26 elements · 104 bytes — 194 − 168 cells, priced at 4 bytes each.',
        '52 elements · 208 bytes — the gap doubled, as though w were 8.',
        '168 elements · 672 bytes — the row-major offset itself, quoted as a distance.',
      ],
      answer: 2,
      explain: 'The disagreement witness is $194 - 168 = 26$ elements. At $w = 4$ that is $26 \\times 4 = 104$ bytes — the pinned distance between the two portraits of one berth. Option 0 halves the subtraction and then prices the half. Option 1 quotes the berth number 25 — nothing in either formula yields 25 as a distance; it is an index, not a gap. Option 3 doubles both quantities: 52 elements is the gap under no width, though 208 bytes is what the honest 26-cell gap would cost at $w = 8$ — the w-trap previewed inside the disagreement. Option 4 confuses an offset with a distance: 168 is where row-major places the berth, not how far apart the two placements sit.',
    },
    {
      q: '0-based (2, 24) and 1-based (3, 25) name the same berth of $R[1..8][1..72]$. What byte offset does each pair walk to, and why?',
      options: [
        'Both walk to 672 — each family computes 72 × 2 + 24 = 168 elements, and 168 × 4 = 672 bytes.',
        'Both walk to 676 — one element further: 169 × 4, the 1-based family paying an extra berth.',
        '672 and 776 respectively — the counting question is secretly the dialect question.',
        'Both walk to 668 — the 1-based family pays its −1s twice: 167 × 4.',
        '672 for the 0-based pair and 676 for the 1-based — the two countings land one record’s width apart.',
      ],
      answer: 0,
      explain: 'The translation is honest: 0-based $(i, j)$ is 1-based $(i+1, j+1)$. So $(2, 24)$ and $(3, 25)$ are one cell under two countings, and both families compute $144 + 24 = 168$ elements → 672 bytes — the pinned same-berth witness. Option 1 adds a phantom element: neither family rounds up; both are exact. Option 2 confuses the counting axis with the layout axis — 776 is the column-major portrait, a different *dialect* question; either counting can be used in either dialect. Option 3 is the double-subtraction slip: 167 is what the pair (2, 24) computes in the 1-based formula — the counting trap itself, one berth early. Option 4 imagines the families disagreeing by a record’s width: translated honestly they cannot disagree at all, and addresses are never averages or approximations.',
    },
    {
      q: 'The office re-platforms its PNR records at 8 bytes each, and the cell count stays unchanged. What happens to the grid, and to berth (3, 25)’s row-major address?',
      options: [
        'The grid grows to 1,152 cells — the doubled width doubles the census.',
        'The grid stays 2,304 bytes — capacity is measured in cells, not bytes.',
        'The grid doubles to 4,608 bytes, and the element offset doubles too, to 336.',
        'The grid doubles to 4,608 bytes while the element offset stays 168 — the byte price alone doubles, to 1,344.',
        'Nothing changes — w is a detail of the record type that the address arithmetic never sees.',
      ],
      answer: 3,
      explain: '$w$ is the silent partner: byte prices are element offsets × $w$. The cells stay 576. The grid doubles to $576 \\times 8 = 4{,}608$ bytes. And the row-major element offset stays 168 while its byte price doubles to $168 \\times 8 = 1{,}344$. Option 0 doubles a count of records — cells count records, and wider records are not more records. Option 1 keeps the byte total while doubling the byte weight — no arithmetic permits that. Option 2 doubles the wrong quantity: the layout never moved, only the price per cell — the classic w-trap inversion. Option 4 claims $w$ is invisible, yet every byte offset in every formula is multiplied by it — it is the least invisible number in the chapter.',
    },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'The roster priced. State the 1D address law for an array of $w$-byte records numbered from 1. Then walk it on the fifteen-record roster ($w = 4$) at positions 1, 9 and 15 — element offsets and byte offsets. And say in one line why the law carries a $-1$.',
          solution: [
            'Take the law as pinned: $\\mathrm{LOC}(\\mathrm{PNR}[i]) = \\mathrm{base} + w \\cdot (i-1)$, with the roster’s $w = 4$ bytes per record.',
            'So, position 1 — Vaishali: $4 \\cdot (1-1) = 0$ — the first record IS the base; nothing precedes it.',
            'Now, position 9 — Indrayani: $4 \\cdot (9-1) = 4 \\times 8 = 32$ → base + 32, the pinned roster witness.',
            'Check position 15 — Omkar: $4 \\cdot (15-1) = 4 \\times 14 = 56$ → base + 56.',
            'Hence the $-1$: an offset counts the cells BEFORE the one addressed. Position $i$ has exactly $i - 1$ predecessors, and a record never pays for its own width.',
          ],
          answer: 'base + 0 · base + 32 · base + 56 — and the $-1$ because offsets count predecessors, not positions.',
        },
        {
          q: 'The grid census, recited cold. From the declaration $R[1..8][1..72]$ with 4-byte records, give the cell census, the byte census, the per-coach strip, and the two corner witnesses $(1, 1)$ and $(8, 72)$ in both dialects.',
          solution: [
            'Take the declaration: 8 coaches × 72 berths = 576 cells, each a 4-byte PNR record.',
            'So, the byte census: $576 \\times 4 = 2{,}304$ bytes the whole rake’s grid — the pinned grid total.',
            'Now, one coach’s strip: $72 \\times 4 = 288$ bytes — the span a row-major street gives each coach.',
            'Check the first corner: $(1, 1)$ → row-major $72 \\cdot 0 + 0 = 0$; column-major $8 \\cdot 0 + 0 = 0$ — base in both maps.',
            'Now, the far corner: $(8, 72)$ → row-major $72 \\cdot 7 + 71 = 575$; column-major $8 \\cdot 71 + 7 = 575$ — the last cell in both maps ($576 - 1 = 575$), opening at byte $575 \\times 4 = 2{,}300$.',
            'Hence the census: 576 cells · 2,304 bytes · 288-byte strips · corners pinned at 0 and 575. The ends agree in both dialects; only the middle is conventional.',
          ],
          answer: '576 cells; 2,304 bytes; 288 bytes per coach; $(1,1)$ at base and $(8,72)$ at element offset 575 (byte 2,300) in both dialects.',
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: 'A fresh berth, both dialects (the standing drill form). Price berth $(5, 40)$ — coach 5, berth 40 — in row-major and in column-major: element offsets and byte offsets, plus the disagreement in elements and bytes. Then verify the disagreement with the closed form $71(i-1) - 7(j-1)$.',
          solution: [
            'Take the berth: coach 5, berth 40, in the $8 \\times 72$ grid of 4-byte records.',
            'So, row-major: whole coaches first — $72 \\times (5-1) = 288$ cells — then $40 - 1 = 39$ cells into coach 5: $288 + 39 = 327$ elements → $327 \\times 4 = 1{,}308$ bytes.',
            'Now, column-major: whole berth-columns first — $8 \\times (40-1) = 312$ cells — then $5 - 1 = 4$ cells into column 40: $312 + 4 = 316$ elements → $316 \\times 4 = 1{,}264$ bytes.',
            'Check the closed form: row minus column $= 71(i-1) - 7(j-1) = 71 \\times 4 - 7 \\times 39 = 284 - 273 = 11$ — row-major places this berth 11 elements deeper, and indeed $327 - 316 = 11$.',
            'Now, the disagreement in bytes: $11 \\times 4 = 44$ bytes. The two maps place $(5, 40)$ nearer than they place $(3, 25)$ (26 elements), because the berth sits close to the line where the dialects agree.',
            'Hence the drill: row-major 327 elements · 1,308 bytes; column-major 316 elements · 1,264 bytes; 11 elements · 44 bytes apart — the pinned fresh-address census.',
          ],
          answer: 'row-major 327 → 1,308 bytes; column-major 316 → 1,264 bytes; the disagreement 11 elements · 44 bytes.',
        },
        {
          q: 'One berth, two countings (the formula plate). Show that 0-based $(2, 24)$ and 1-based $(3, 25)$ walk to the same address of $R$ — element and byte — and then walk the trap: the 0-based pair mis-plugged into the 1-based formula. Where does the trap land, and how far short of the true address is it?',
          solution: [
            'Take the two families as pinned: 0-based element $= 72i + j$; 1-based element $= 72(i-1) + (j-1)$.',
            'So, the honest 0-based walk on $(2, 24)$: $72 \\times 2 + 24 = 144 + 24 = 168$ elements → $168 \\times 4 = 672$ bytes.',
            'Now, the 1-based walk on $(3, 25)$: $72 \\times (3-1) + (25-1) = 144 + 24 = 168$ → 672 bytes — the same berth, the same address; the translation $i_0 = i_1 - 1$, $j_0 = j_1 - 1$ is the whole difference.',
            'Now, the trap: the 0-based pair pushed through the 1-based formula: $72 \\times (2-1) + (24-1) = 72 + 23 = 95$ elements → $95 \\times 4 = 380$ bytes — a perfectly legal address.',
            'Check the damage: the true address is 672; the trap lands at 380 — $672 - 380 = 292$ bytes early, inside coach 2. And no error is raised, because 380 holds some other berth’s perfectly real record.',
            'Hence the discipline: read the counting off the declaration before touching the formula — the base is part of the layout, not a detail of style.',
          ],
          answer: 'both families land at element 168 · byte 672; the mixed-base trap lands at element 95 · byte 380 — 292 bytes early, silently.',
          figures: [
            {
              caption: 'The formula plate — the two counting families walked side by side on one berth: 0-based (2, 24) and 1-based (3, 25) both compute 144 + 24 = 168 elements and price them at 168 × 4 = 672 bytes; the translation law beneath the verdict bar is the whole bridge between the families.',
              svg: ds22FormulaPlateSvg(),
            },
          ],
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: 'The silent partner re-priced. The office re-platforms the grid’s records at 8 bytes. Recompute the grid total, the row-major and column-major byte addresses of berth $(3, 25)$, and the disagreement in bytes — then state exactly which quantities moved and which did not.',
          solution: [
            'Take the unchanged census first: the grid still holds $8 \\times 72 = 576$ cells — $w$ never moves cells, only their price.',
            'So, the grid total: $576 \\times 8 = 4{,}608$ bytes — the pinned double of 2,304.',
            'Now, row-major on $(3, 25)$: the element offset is untouched — still 168 — but its price is now $168 \\times 8 = 1{,}344$ bytes.',
            'Now, column-major: the element offset still 194 → $194 \\times 8 = 1{,}552$ bytes.',
            'Check the disagreement: still 26 elements — now $26 \\times 8 = 208$ bytes.',
            'Hence the moved and the unmoved: cells (576) and element offsets (168, 194) unchanged; the grid total, both byte addresses and the byte disagreement all exactly doubled — $w$ prices what the layout places.',
          ],
          answer: 'grid 4,608 bytes; berth (3, 25) at 1,344 bytes row-major and 1,552 column-major; disagreement 208 bytes; cells and element offsets unchanged — only byte prices scaled.',
        },
        {
          q: 'The bay stack (the level walk). The rake’s coaches hold three bay levels, so the grid grows to $R[1..8][1..72][1..3]$. Give the cell census, walk level 2 of coach 3, berth 25 to its element offset and byte offset, and close with the stack’s total in bytes.',
          solution: [
            'Take the census: $8 \\times 72 \\times 3 = 1{,}728$ cells — three 576-cell grids stacked, one per bay level.',
            'So, the 3D law, 1-based: element $= 576 \\cdot (k-1) + 72 \\cdot (i-1) + (j-1)$ — full levels first, then the row-major walk inside the level.',
            'Now, the walk on level 2 of coach 3, berth 25 — $k = 2, i = 3, j = 25$. One full level below $= 1 \\times 576 = 576$ cells. Inside the level, the familiar $72 \\times 2 + 24 = 168$.',
            'Check the sum: $576 + 168 = 744$ — the pinned element offset; its byte price $744 \\times 4 = 2{,}976$ bytes.',
            'Now, the stack total: $1{,}728 \\times 4 = 6{,}912$ bytes — three 2,304-byte grids, one address arithmetic.',
            'Hence the composition: the 3D walk is the 2D walk plus one multiplication by the level stride. Each new dimension contributes one more full-layers-below term, and nothing else changes.',
          ],
          answer: '1,728 cells; level 2 of (3, 25) at element offset 744 · byte 2,976; the whole stack 6,912 bytes.',
          figures: [
            {
              caption: 'The bay stack — three 576-cell level plates, level 2 highlighted, the walk traced: one full level below (576 cells) plus the in-level row-major walk (168) gives element offset 744, priced at 744 × 4 = 2,976 bytes; the stack census 1,728 cells · 6,912 bytes along the base.',
              svg: ds22LevelWalkSvg(),
            },
          ],
        },
      ],
    },
  ] },
]


const lesson22: Lesson = {
  id: 'ds-address-arithmetic',
  number: '2.2',
  title: 'The Address Arithmetic',
  concepts: [
          'Memory as a numbered byte street: base, offset, element width w',
          'The 1D law: LOC(A[i]) = base + w·(i−1)',
          'Row-major and column-major: the two flattening dialects',
          'The 0-based and 1-based formula families',
          'The w-trap and the 3D extension',
  ],
  objectives: [
          'After this lesson you can price the roster as memory — Indrayani at position 9 sits at base + 32',
          'After this lesson you can census the reservation grid — 576 cells, 2,304 bytes',
          'After this lesson you can walk berth (3,25) both ways — 168 elements = 672 bytes row-major, 194 = 776 column-major',
          'After this lesson you can name the two formula families and the same-berth witness at byte 672',
          'After this lesson you can extend to three dimensions — the 1,728-cell bay stack with the 744 offset',
  ],
  prerequisites: ['ds-arrays-contiguous-contract'],
  sources: ['cs-ds-csapp3e', 'cs-ds-webref', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks22a,
    ...blocks22b,
    ...blocks22c,
  ],
}
/* ------------------------------------------------------------------ */
/* Seat 2.3 — Strings as Structures. Part A: the opening and the      */
/* length question. Body figure THE TWO BOARDS: the Ghodegoan board   */
/* drawn twice — null-terminated with the NUL sentinel cell at byte    */
/* 10, length-prefixed with the 9-count cell at byte 1 — the same     */
/* ten bytes, the length read in different places (PIN C01–C04).      */
/* ------------------------------------------------------------------ */

function ds23TwoBoardsSvg(): string {
  const W = 760
  const H = 440
  const cw = 56
  const chh = 34
  const x0 = 30
  const payload = ['G', 'h', 'o', 'd', 'e', 'g', 'o', 'a', 'n']

  // Board A — null-terminated: cells 1..9 payload, cell 10 the NUL sentinel.
  let cellsA = ''
  for (let i = 1; i <= 10; i++) {
    const x = x0 + (i - 1) * cw
    const cx = x + cw / 2
    if (i <= 9) {
      cellsA +=
        '<rect x="' + x + '" y="86" width="' + cw + '" height="' + chh + '" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
        '<text x="' + cx + '" y="108" text-anchor="middle" font-size="13" fill="#1e293b">' + payload[i - 1] + '</text>'
    } else {
      cellsA +=
        '<rect x="' + x + '" y="86" width="' + cw + '" height="' + chh + '" fill="#2563eb" stroke="#2563eb" stroke-width="1"/>' +
        '<text x="' + cx + '" y="108" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">NUL</text>'
    }
    cellsA += '<text x="' + cx + '" y="136" text-anchor="middle" font-size="12" fill="#64748b">' + i + '</text>'
  }

  // Board B — length-prefixed: cell 1 the count 9, cells 2..10 the payload.
  let cellsB = ''
  for (let i = 1; i <= 10; i++) {
    const x = x0 + (i - 1) * cw
    const cx = x + cw / 2
    if (i === 1) {
      cellsB +=
        '<rect x="' + x + '" y="214" width="' + cw + '" height="' + chh + '" fill="#7c3aed" stroke="#7c3aed" stroke-width="1"/>' +
        '<text x="' + cx + '" y="236" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">9</text>'
    } else {
      cellsB +=
        '<rect x="' + x + '" y="214" width="' + cw + '" height="' + chh + '" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
        '<text x="' + cx + '" y="236" text-anchor="middle" font-size="13" fill="#1e293b">' + payload[i - 2] + '</text>'
    }
    cellsB += '<text x="' + cx + '" y="264" text-anchor="middle" font-size="12" fill="#64748b">' + i + '</text>'
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The Ghodegoan board drawn twice: the null-terminated board with its nine characters and the NUL sentinel cell at byte ten, and the length-prefixed board with the count cell nine at byte one and its payload in cells two through ten — the same ten bytes, the length read in different places." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="30" y="26" font-size="14" font-weight="700" fill="#1e293b">The two boards — Ghodegoan stored twice, the same ten bytes</text>' +
    '<text x="30" y="45" font-size="12" fill="#64748b">Where does the string end? Two classic answers, drawn on one name.</text>' +
    '<text x="30" y="77" font-size="12" font-weight="700" fill="#334155">Board A — the NUL sentinel rides at cell 10 (C’s answer)</text>' +
    cellsA +
    '<line x1="58" y1="152" x2="506" y2="152" stroke="#059669" stroke-width="1.5"/>' +
    '<line x1="58" y1="146" x2="58" y2="158" stroke="#059669" stroke-width="1.5"/>' +
    '<line x1="506" y1="146" x2="506" y2="158" stroke="#059669" stroke-width="1.5"/>' +
    '<line x1="512" y1="152" x2="530" y2="152" stroke="#2563eb" stroke-width="1" stroke-dasharray="3 2"/>' +
    '<text x="30" y="172" font-size="12" fill="#059669">the length walk — nine probes, one per character — cost O(n)</text>' +
    '<text x="562" y="172" text-anchor="middle" font-size="12" fill="#2563eb">the halting read — NUL at cell 10</text>' +
    '<text x="30" y="204" font-size="12" font-weight="700" fill="#334155">Board B — the length prefix rides at cell 1 (Pascal’s answer)</text>' +
    cellsB +
    '<line x1="30" y1="280" x2="86" y2="280" stroke="#7c3aed" stroke-width="1.5"/>' +
    '<line x1="30" y1="274" x2="30" y2="286" stroke="#7c3aed" stroke-width="1.5"/>' +
    '<line x1="86" y1="274" x2="86" y2="286" stroke="#7c3aed" stroke-width="1.5"/>' +
    '<text x="100" y="300" font-size="12" fill="#7c3aed">one read — cell 1 holds the count 9: cost O(1)</text>' +
    '<text x="30" y="318" font-size="12" fill="#64748b">cells 2 through 10 carry the payload — the count already said where it ends</text>' +
    '<rect x="30" y="344" width="700" height="78" rx="8" fill="#e2e8f0"/>' +
    '<text x="42" y="366" font-size="12" font-weight="700" fill="#1e293b">The space bill ties: ten byte cells on both boards — 9 characters + 1 housekeeping cell either way.</text>' +
    '<text x="42" y="386" font-size="12" fill="#334155">The access does not tie: Board A answers how-long by walking all nine characters — O(n).</text>' +
    '<text x="42" y="406" font-size="12" fill="#334155">Board B answers with one read of cell 1 — O(1). The next two sections price that difference.</text>' +
    '</svg>'
  )
}

export const blocks23a: Block[] = [
  { kind: 'heading', text: 'A painted board and one unanswered question' },

  {
    kind: 'para',
    text: 'Every station on the Amba Valley Railway says its name in paint. Eight boards stand along the line. Each platform gets one board. Each board carries exactly one word: the station’s name. The painter’s work order lists them the way the line climbs. Hadshi sits at the junction, where the valley floor begins. Then come Ghodegoan, Fagane, Ekveera, Dhamane, Cheladi and Bhorgiri on the way up. Ambavane sits at the head of the valley, where the rails end. To a traveller, these boards are just signs. To this book they are something better. Each one is the smallest data structure you have met so far, standing in the open air. A station name is a **string** — a little line of letters kept in cells. This lesson takes a string seriously as a structure. It is an array of character cells with one question to answer.',
  },

  {
    kind: 'para',
    text: 'Now the grown-up name for the thing you just met. A **string**, in the structural sense this book uses, is a run of characters that a program handles as a single value — one name, one word, one line of a ticket. A **character** is one letter, digit or symbol of that run. On the boards of this lesson — ASCII boards — each character occupies exactly one **byte**. A byte is one cell of memory. Can you feel how small that is? One letter, one cell. That byte-per-cell fact makes the string the tiniest relative of the arrays you have already priced. The reservation grid of lesson 2.2 laid 576 cells of 4 bytes each into 2,304 bytes. The name board lays its cells just one byte wide. So cell $i$ of a name sits at $\\mathrm{base} + (i-1)$. It is the same one-step address law, walked at byte scale, with the cell width $w$ swapped from 4 to 1. Contiguity, capacity, address arithmetic: everything chapter 2 has built so far rides under every board on the platform.',
  },

  {
    kind: 'para',
    text: 'There is a second way to see the board, and it comes from the elementary-structures frame the classical texts set out. In that frame, an array is an object, and its attributes sit at fixed offsets. Do you remember the berth records? A berth record was one object in a contiguous run of cells. A pointer into the run was an index. An attribute was an offset from that index. A string board is that same frame at its smallest. The payload cells are the object. The length is one attribute stored at an offset. On a prefix board, that offset is 0 — the head cell. On a sentinel board, it sits just past the last character. Nothing new needs inventing here. The array-object frame already contained both string dialects. This lesson is simply where that frame meets a question the berth records never had to ask. Their count always lived in the reservation system, outside the cells.',
  },

  {
    kind: 'para',
    text: 'That question is the whole lesson. An array of berth records always travelled with two numbers kept outside the cells. One was the capacity the coach owns. The other was the count the system tracks — the roster’s fifteen, the grid’s berth numbers. A string’s payload is its characters. Now think about what a program does with a string. Print it. Copy it. Compare it. Measure it. Join it. Every one of those jobs must first know where the characters stop. The cells are silent about this. A cell holding G is just a cell holding G. Nothing inside it announces that it is the last G. The **length question** — where does this string end? — must therefore be answered by the board itself. The two classic answers are the two great dialects of the string world.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The length question',
    text: 'A string is its character cells plus one convention that says where the payload ends. The convention is not decoration. It is the structure itself. Answer one, the **sentinel** — a sentinel is a guard posted at the end, saying stop. A marker cell rides after the last character, and the string ends just before the first such marker. That is C’s answer: the NUL-terminated string. Answer two, the **prefix** — a prefix is a number riding in front, at the head. A count cell rides at the head of the board, and the string ends that many cells later. That is Pascal’s answer: the length-prefixed string. Either way the board pays one housekeeping cell beyond the payload. Everything this lesson prices follows from two small facts: where that cell sits, and what it is allowed to hold.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'string', def: 'A run of characters that a program handles as a single value. Under the hood it is a contiguous array of character cells, plus one convention for where the run ends.' },
      { term: 'character', def: 'One letter, digit or symbol of a string. On this lesson’s ASCII boards, one character occupies exactly one byte cell.' },
      { term: 'byte', def: 'One cell of memory. The boards of this lesson are cut from bytes, and one character rides in each cell.' },
      { term: 'payload', def: 'The cells that carry the string’s real cargo — the letters of the name. They stand apart from the housekeeping cell, which only marks or counts.' },
      { term: 'housekeeping cell', def: 'The one extra cell beyond the payload that every string dialect pays for. It holds either the end-marker, on sentinel boards, or the count, on prefix boards.' },
      { term: 'NUL (the sentinel byte)', def: 'The byte whose value is zero. This book writes it as the word NUL in prose, and C-family code writes it as ‘\\0’. It is the sentinel dialect’s end-marker.' },
      { term: 'length prefix', def: 'The counting convention. A cell at the head of the board holds the number of characters that follow, and the string ends that many cells later.' },
    ],
  },

  {
    kind: 'para',
    text: 'Count the cargo before you price the carriage. That is an old shop rule, and it works here too. The table below walks all eight station names and counts characters. It is the same job the painter does with a thumb along the work order. Ghodegoan is the longest, at 9 characters. Fagane and Hadshi tie for shortest, at 6. The full board census runs 8, 8, 7, 7, 7, 6, 9, 6 characters. Every number this lesson prints is pinned to that census. The engine that checks this chapter verified each count. Every byte bill that follows is always one addition away from the census. Count along with the table. Counting cells by hand is the first skill this lesson wants to give you — because on a string board, cells are all there are.',
  },

  {
    kind: 'table',
    caption: 'The station-name census — eight valley names, counted one character at a time (the engine-verified pins of this lesson).',
    head: ['Station', 'Characters', 'Where it stands on the line'],
    rows: [
      ['Ambavane', '8', 'the terminus, head of the valley'],
      ['Bhorgiri', '8', 'seventh station up from the junction'],
      ['Cheladi', '7', 'sixth station up from the junction'],
      ['Dhamane', '7', 'fifth station up from the junction'],
      ['Ekveera', '7', 'fourth station up from the junction'],
      ['Fagane', '6', 'third station up from the junction'],
      ['Ghodegoan', '9', 'second station up from the junction'],
      ['Hadshi', '6', 'the junction, foot of the valley'],
    ],
  },

  {
    kind: 'para',
    text: 'The census is not party trivia. It is a purchasing decision. The paint shop cuts one plate width for every station on the line. The plate must hold the longest name, plus whatever housekeeping cell the dialect demands. So a 9-character name needs a plate at least 10 cells wide, under either answer. Cut a plate too narrow, and the painter runs out of cells in the middle of a name. Cut every plate at 16 cells, and the short names ride with room to spare. That is exactly the capacity distinction of seat 2.1 — owned cells against occupied cells — now standing in a station yard. The roster will ask the same question of the passengers themselves before this lesson ends. The 8:05’s longest passenger name is Indrayani, at 9 characters. The guard’s ledger plate must be cut for her.',
  },

  {
    kind: 'para',
    text: 'The boards are ASCII boards. ASCII is the American Standard Code for Information Interchange — the old agreement that maps the alphabet onto byte values. It is the arrangement behind the one-byte cell this lesson has assumed from the start. One quiet property of that agreement matters more than all its letters. None of the printable characters maps onto the byte zero. Not one. So on an ASCII board, the zero byte is unemployed by the payload. It is free — free to be hired as a marker. The entire sentinel dialect stands on that freedom. A convention may give the zero byte a meaning, precisely because no letter ever needed it. Keep that fact close. The moment a payload does need the zero byte, the sentinel’s employment contract becomes the trap of section three.',
  },

  {
    kind: 'para',
    text: 'Now the two answers, named properly. The sentinel dialect stores a marker after the payload. That marker is one extra cell holding the **NUL** byte — the byte whose value is zero. This book always writes that byte as the word NUL in prose. Never as a raw control character — you are reading a textbook, not a memory dump. C-family code writes it as ‘\\0’. The backslash-zero names the same zero-valued byte. The string is the run of cells before the first NUL. The end is found, not recorded. The prefix dialect stores a count before the payload. The first cell of the board holds the number of characters that follow — 9 for Ghodegoan, 6 for Fagane. The end is recorded, not found. One marker byte at the tail. One count byte at the head. The same ten cells either way for Ghodegoan. Yet the two dialects carry two entirely different ideas of where a string’s truth lives.',
  },

  {
    kind: 'callout',
    tone: 'historical',
    title: 'Two family stories, one byte',
    text: 'The two answers have family stories, and the chapter’s research register cites them. The design argument is carried today by the LangDev StackExchange question on null-terminated versus length-prefixed strings. The Stack Overflow thread on the rationale for null termination carries more. So does Wikipedia’s article on the null-terminated string. The register keeps the URLs. The history is honest and small. C inherited the NUL sentinel from the PDP-11 era. In those days memory was priced by the byte, and one saved cell per string was a real argument. Pascal chose the prefix, and paid the choice back as a counting cap. This book copies none of their examples. The register is a source to study, never to reproduce. Instead, this book walks its own Amba Valley census, on boards small enough to count by hand.',
  },

  {
    kind: 'para',
    text: 'Paint the longest name under both answers, and the difference stops being a matter of taste. Below, the Ghodegoan board is drawn twice. The same ten byte cells. The same nine characters. Only the length read sits in a different place. Board A is the sentinel board. It ends with the NUL cell at byte 10. Its only statement about length is a stop sign. Board B is the prefix board. It begins with the count cell at byte 1. Its only statement about length is a number. Read both boards slowly. This figure is the whole lesson in one picture. The two sections that follow simply price what it shows.',
  },

  {
    kind: 'figure',
    caption: 'The Ghodegoan board drawn twice. Null-terminated (top): the NUL sentinel cell at byte 10. Length-prefixed (bottom): the count cell 9 at byte 1. The same ten byte cells, with the length read in different places.',
    svg: ds23TwoBoardsSvg(),
  },

  {
    kind: 'para',
    text: 'Three readings of the figure deserve a sentence each. First, the space bill ties. Both boards occupy ten cells. Both dialects pay exactly one housekeeping cell — the sentinel’s marker at the tail, the prefix’s count at the head. And on this board, where the prefix is a single byte, the census is len + 1 either way. Second, the access differs. Board A cannot say how long it is without walking its characters to the NUL. Board B answers the same question by reading one cell. Third, the payloads differ in what they may hold. That third difference is subtle enough, and dangerous enough, to get a whole section to itself later. Here is the lesson’s route from here. The sentinel board comes first. Then the prefix board, and the sentinel’s honesty. Then the operation census — joins, comparisons, capacity. And finally the two verdicts.',
  },

  {
    kind: 'list',
    items: [
      'where the payload begins — the first cell, the one the address arithmetic computes;',
      'where the payload ends — the convention’s answer, the whole subject of this lesson;',
      'how long the payload is — the count, read from a cell or walked from the front;',
      'what the payload may hold — the restriction each convention quietly imposes on the bytes it carries.',
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 1. Walk the two boards — where each dialect keeps its end',
    steps: [
      'Take Ghodegoan — 9 characters, the longest name on the line — and a ten-cell board for it. The census says 9 characters. Either dialect pays one housekeeping cell. So 9 + 1 = 10 cells.',
      'So, board A, the sentinel board: cells 1 through 9 carry G, h, o, d, e, g, o, a, n in order. Cell 10 carries the NUL marker. The end of this string lives *after* the payload — a stop sign.',
      'Now, board B, the prefix board: cell 1 carries the count 9. Cells 2 through 10 carry the nine characters. The end of this string lives *before* the payload — a number.',
      'Check the byte bill on both boards. Board A holds 9 + 1 = 10 cells. Board B holds 1 + 9 = 10 cells. The tie is len + 1, pinned on every name in the census.',
      'Hence both dialects answer the length question with one housekeeping cell, just in different places. Where that cell sits decides what the length costs. That is the next section’s whole business.',
    ],
    answer: 'Both boards hold ten cells; the sentinel keeps its answer at byte 10, the prefix at byte 1 — the end found by walking on A, recorded by reading on B.',
  },

  {
    kind: 'para',
    text: 'One small vocabulary note before the walking starts. The probe unit of chapter 1 is coming back. A string walk is priced in probes, exactly as the roster walks were. One probe is one cell read plus one test of that cell. Is it the NUL? Does it match? Nothing else is charged. So when the next section says the length walk costs nine probes on Ghodegoan, that means nine cell reads. Each read is answered *not the end, walk on*. The unit survived the trip from rosters to boards because it is the same discipline. Count the reads. Name the verdicts. And never print a cost you cannot walk.',
  },

  {
    kind: 'para',
    text: 'A boundary note, stated once and honoured all through the lesson. The language libraries own the craft of their own strings. The C Programming volume on this shelf owns the whole of the standard string interface. It owns the walking functions, the copying discipline, and the dangers priced in production code. The Java volume owns its string objects, with their counted, immutable design. This book owns what sits under both of them: the structure of the board itself. The census. The walks. Their costs. When this lesson says strlen, it means the walk any sentinel board must make, named for its most famous implementation. The walk itself is the structure. And the walk is ours to price.',
  },

  {
    kind: 'para',
    text: 'C’s answer comes first. Why? It is the dialect the valley’s own booking systems run. It is also the one whose costs you can walk by hand. The next section loads the sentinel board. It runs the length walk to the last probe. And it meets the hazard waiting just past a board whose writer forgot the marker. Pascal’s answer follows. With it comes the tie that is not a tie — same bytes, different truths.',
  },
]

/* ------------------------------------------------------------------ */
/* Seat 2.3 — Strings as Structures. Part B: the NUL-sentinel board,  */
/* the length-prefixed board, and the sentinel honesty. Body figure   */
/* THE SENTINEL TRAP: the board loaded Amba NUL vane — nine cells —    */
/* reads as Amba at 4 characters: the classic silent-truncation       */
/* witness (PIN C02–C05).                                             */
/* ------------------------------------------------------------------ */

function ds23SentinelTrapSvg(): string {
  const W = 760
  const H = 330
  const cw = 56
  const chh = 34
  const x0 = 30
  const cells = ['A', 'm', 'b', 'a', 'NUL', 'v', 'a', 'n', 'e']

  let board = ''
  for (let i = 1; i <= 9; i++) {
    const x = x0 + (i - 1) * cw
    const cx = x + cw / 2
    if (i <= 4) {
      board +=
        '<rect x="' + x + '" y="88" width="' + cw + '" height="' + chh + '" fill="#e2e8f0" stroke="#2563eb" stroke-width="1"/>' +
        '<text x="' + cx + '" y="110" text-anchor="middle" font-size="13" fill="#1e293b">' + cells[i - 1] + '</text>'
    } else if (i === 5) {
      board +=
        '<rect x="' + x + '" y="88" width="' + cw + '" height="' + chh + '" fill="#dc2626" stroke="#dc2626" stroke-width="1"/>' +
        '<text x="' + cx + '" y="110" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">NUL</text>'
    } else {
      board +=
        '<rect x="' + x + '" y="88" width="' + cw + '" height="' + chh + '" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>' +
        '<text x="' + cx + '" y="110" text-anchor="middle" font-size="13" fill="#94a3b8">' + cells[i - 1] + '</text>'
    }
    board += '<text x="' + cx + '" y="138" text-anchor="middle" font-size="12" fill="#64748b">' + i + '</text>'
  }

  let badges = ''
  for (let i = 1; i <= 4; i++) {
    const cx = x0 + (i - 1) * cw + cw / 2
    badges +=
      '<circle cx="' + cx + '" cy="70" r="11" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>' +
      '<text x="' + cx + '" y="74" text-anchor="middle" font-size="12" fill="#1e293b">' + i + '</text>'
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The sentinel trap: a nine-cell board holding A, m, b, a, NUL, v, a, n, e — four probes walk the first four cells, the NUL at cell five halts the walk, and the string reads Amba at four characters while the tail vane rides unread." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="30" y="26" font-size="14" font-weight="700" fill="#1e293b">The sentinel trap — a NUL inside the payload</text>' +
    '<text x="30" y="45" font-size="12" fill="#64748b">The board was loaded Amba NUL vane — nine cells — but every sentinel reader sees Amba.</text>' +
    badges +
    '<text x="250" y="74" font-size="12" fill="#2563eb">four probes — then cell 5 reads NUL and the walk halts</text>' +
    board +
    '<line x1="58" y1="156" x2="226" y2="156" stroke="#059669" stroke-width="1.5"/>' +
    '<line x1="58" y1="150" x2="58" y2="162" stroke="#059669" stroke-width="1.5"/>' +
    '<line x1="226" y1="150" x2="226" y2="162" stroke="#059669" stroke-width="1.5"/>' +
    '<text x="30" y="176" font-size="12" font-weight="700" fill="#059669">what the reader reports: the string Amba — length 4</text>' +
    '<line x1="338" y1="196" x2="506" y2="196" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>' +
    '<line x1="338" y1="190" x2="338" y2="202" stroke="#94a3b8" stroke-width="1"/>' +
    '<line x1="506" y1="190" x2="506" y2="202" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="30" y="216" font-size="12" fill="#64748b">what the report never sees: vane — 4 more characters beyond the reported end</text>' +
    '<rect x="30" y="232" width="700" height="76" rx="8" fill="#e2e8f0"/>' +
    '<text x="42" y="254" font-size="12" font-weight="700" fill="#dc2626">The census is silently wrong: the board holds 9 cells; the report says 4.</text>' +
    '<text x="42" y="274" font-size="12" fill="#334155">The true name is Ambavane — 8 characters — and a sentinel board cannot hold a NUL inside it.</text>' +
    '<text x="42" y="294" font-size="12" fill="#64748b">Any zero byte in the payload does this: the first NUL always wins, and the tail rides on unread.</text>' +
    '</svg>'
  )
}

export const blocks23b: Block[] = [
  { kind: 'heading', text: 'The NUL sentinel board — C’s answer' },

  {
    kind: 'para',
    text: 'First, a tiny scene. Picture Ghodegoan’s nine letters in a row, and one extra cell glued at the end holding a zero. That is the whole convention. Now the sentinel convention, stated precisely: a board holding a string of $n$ characters occupies $n + 1$ cells — the $n$ payload cells followed by one cell holding the NUL byte, the byte whose value is zero. The string is the run of cells from the start up to, but not including, the first NUL. Prose in this book writes the marker as the word NUL. C-family code writes it ‘\\0’. Either way, it is one byte holding the value 0. So the end of a sentinel string is a found thing, not a recorded thing. Nothing on the board says *nine*. The reader discovers nine by walking. That single fact will price everything this section measures.',
  },

  {
    kind: 'formula',
    name: 'The sentinel board’s byte census',
    latex: '\\text{cells}(s) = \\mathrm{len}(s) + 1',
    note: 'The NUL always rides. Every string, whatever its length, pays exactly one housekeeping cell at its end. On the eight-name board the census runs 9, 9, 8, 8, 8, 7, 10 and 7 cells. Each figure is the name census’s own character count, plus one.',
  },

  {
    kind: 'para',
    text: 'Walk the census on the whole name board. Ambavane’s 8 characters ride as 9 cells. Bhorgiri’s 8 ride as 9. Cheladi, Dhamane and Ekveera’s 7 ride as 8 apiece. Fagane and Hadshi’s 6 ride as 7. And Ghodegoan’s 9 ride as 10. The +1 is invisible on the painted sign. A traveller reads BHORGIRI, not BHORGIRI-plus-a-zero. But the store pays it on every string in the system, millions of times over. This is the arithmetic of the census table below. And the prefix column beside it is not a misprint. On this board, where the prefix is a single count cell, the two dialects occupy exactly the same cell counts. The space story ties here. Nothing else does.',
  },

  {
    kind: 'table',
    caption: 'The byte census — every name pays one housekeeping cell under either dialect (the engine-verified pins).',
    head: ['Station', 'Characters', 'Cells, NUL sentinel', 'Cells, 1-byte prefix'],
    rows: [
      ['Ambavane', '8', '9', '9'],
      ['Bhorgiri', '8', '9', '9'],
      ['Cheladi', '7', '8', '8'],
      ['Dhamane', '7', '8', '8'],
      ['Ekveera', '7', '8', '8'],
      ['Fagane', '6', '7', '7'],
      ['Ghodegoan', '9', '10', '10'],
      ['Hadshi', '6', '7', '7'],
    ],
  },

  {
    kind: 'para',
    text: 'The length census is the section’s main event. How does a sentinel board answer *how long?* The board stores no number. So the answer must be produced by walking. Open at cell 1. Read a cell. Test it against NUL. Keep going until the test succeeds. The classic name for the walk is strlen, the C standard library’s length function. This lesson uses the name the way it uses PNR — as a label for a structure, not as an endorsement of any library. The walk is the structure. The function is only its most famous caller. Here is the walk in full, priced in the probe unit of chapter 1: one probe, one cell read plus one test.',
  },

  {
    kind: 'algorithm',
    title: 'STRLEN — the sentinel length walk',
    lines: [
      { code: 'strlen(board):', note: 'the only way a sentinel board answers how long it is' },
      { code: '  p = 1', note: 'the pointer opens at the first payload cell' },
      { code: '  while board[p] != \'\\0\':', note: 'one probe per iteration: one cell read, one NUL test' },
      { code: '    p = p + 1', note: 'the verdict not-the-end: walk on' },
      { code: '  return p - 1', note: 'the halting cell’s index minus one: the characters walked' },
    ],
    note: 'The walk cannot skip and cannot jump. The address arithmetic of lesson 2.2 finds any cell it is asked for, but nothing on the board says which cell is the last, so no arithmetic can be aimed at the end. The cost is one probe per character — $O(n)$ on a board of $n$ characters.',
  },

  {
    kind: 'derivation',
    title: 'The length census on Ghodegoan — nine probes, then the halt',
    statement: 'Ghodegoan rides a ten-cell sentinel board: nine character cells, then the NUL at cell 10. What does the length walk pay, and what does it return?',
    steps: [
      { label: 'Open the walk', formula: 'p = 1', explanation: 'The pointer starts at the first payload cell. The walk has read nothing yet. It knows nothing yet.' },
      { label: 'Walk the payload', formula: 'p = 1, 2, \\ldots, 9', explanation: 'Nine probes read the nine character cells — G, h, o, d, e, g, o, a, n. Each test comes back not-the-end: walk on. One probe per character. The walk cannot do better, because no cell it passes carries the answer.' },
      { label: 'The halting read', formula: '\\text{board}[10] = \\text{NUL}', explanation: 'The next read is the board’s tenth and last cell. It tests true. The NUL is found. The walk stops. The cells beyond Ghodegoan’s board are never touched.' },
      { label: 'Return the count', formula: '\\mathrm{len} = 10 - 1 = 9', explanation: 'The halting cell’s index minus one is the number of characters walked: nine, the census’s own figure.' },
    ],
    result: 'The length census costs nine probes — one per character — and returns 9: the walk is $O(n)$, linear in the very number it is trying to discover. The prefix board answers the identical question with one read of its count cell, $O(1)$ — the price this section keeps promising and the next one pays out.',
  },

  {
    kind: 'para',
    text: 'Make the census general and the law appears. A name of $n$ characters costs $n$ probes to measure on a sentinel board. The walk reads every character it counts. Then the halting read ends it. The whole board — $n + 1$ cells — is touched one cell at a time. The class is $O(n)$, and the honest notation matters. The cost is not "a few reads". It is a count that grows exactly as the answer grows. On Hadshi the walk pays 6 probes. On Ambavane, 8. On a freight manifest of a thousand characters, a thousand. The prefix board, meanwhile, reads one cell whatever the name — Hadshi or a freight manifest. That cost is $O(1)$, and it does not grow at all. Walk against read: that contrast is the first row of the verdict table this lesson is building toward.',
  },

  {
    kind: 'para',
    text: 'Now for the hazard the convention quietly carries. Suppose the painter loads a board and forgets the NUL. That is a **non-terminated board** — a board malformed at its end. Watch what happens next. The length walk opens at cell 1 and reads. Every cell it passes is a character. None is the marker. So the walk runs off the board’s last cell and keeps going. It walks into whatever bytes happen to sit after it in the store. Nothing in the payload can stop it. The walk ends only when it happens upon a zero byte somewhere beyond. Perhaps the next board’s NUL. Perhaps a stray zero in someone else’s data. Perhaps not soon at all. The "length" it returns is garbage stitched from two boards. The program has read memory it does not own. That is the **over-read** — the hazard the chapter’s register names as the sentinel’s standing tax. And here is the sad part. The sentinel’s absence is the only evidence the board was malformed. The reader had no way to check.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The over-read hazard',
    text: 'A non-terminated board is not an empty string. It is a question with no end to it. The walk cannot know the board is malformed. Why not? The convention is a contract. The writer must place the NUL. The reader must trust it blindly. The contract’s broken promise is discovered only by reading past the end. So here is the discipline. Every writer writes the housekeeping cell, every time. The census law of this section, len + 1, is the check the writer runs before the board leaves the shop.',
  },

  {
    kind: 'para',
    text: 'Price C’s answer honestly before moving on. The sentinel board pays one byte of overhead per string. It hides no numbers in its cells. It can be walked, cut and compared with the simplest machinery in the book. But every question about length becomes a walk. And a malformed board becomes an over-read. Pascal’s answer buys the opposite trade, at the same byte price. It is time to paint it.',
  },

  { kind: 'heading', text: 'The length-prefixed board — and the sentinel’s honesty' },

  {
    kind: 'para',
    text: 'First a tiny scene. Imagine the count sitting in a little window at the front of the board, like the number on a race ticket. Now the prefix convention, stated precisely: cell 1 of the board — offset 0, the attribute slot in the array-object frame — holds the count. On this lesson’s boards the count is a single byte. The payload follows in cells 2 through $n + 1$. The string is the count cell plus its payload. A 6-character name rides as 1 + 6 = 7 cells. Ghodegoan rides as 1 + 9 = 10. The census table’s fourth column is born. The end of a prefix string is a recorded thing, not a found thing. The board says *nine* in its first cell. Every operation that needs the length reads that cell and stops. The array-object frame makes the point cleanly. The length is an attribute at a fixed offset, exactly like a record’s field. And reading it costs what any one-cell read costs.',
  },

  {
    kind: 'para',
    text: 'The cost of that one-cell read is the section’s headline. On a prefix board, the length question is one probe. Read cell 1. Done. That is the $O(1)$ the sentinel board cannot buy at any price. Walk the contrast on the census. Ghodegoan’s length costs 9 probes on a sentinel board and 1 on a prefix board. Hadshi’s costs 6 against 1. And the gap widens without limit. Why? The sentinel walk grows with the name. The prefix read does not grow at all. But there is a ceiling, and honesty requires naming it. A single count byte can count no higher than 255 characters. That is the byte’s own counting range. So a one-byte prefix caps a board there. Wider prefixes must pay more housekeeping cells to count higher. Our station names, none longer than 9 characters, will never notice the ceiling. A real system’s strings bump their heads on it the first week.',
  },

  {
    kind: 'para',
    text: 'But the tie in space hid the deepest difference. It is not about price at all. It is about what a byte may *mean*. The sentinel dialect uses a byte value as a marker. NUL means "the string ends here". The prefix dialect uses a byte value as a count. 9 means "nine characters follow". Now watch the moment a payload byte holds the value zero. Not the letter O — the byte 0. At that moment the two dialects part ways completely. On a prefix board, a zero byte in the payload is data. The count already said where the end is. So the zero just rides along, unremarkable. On a sentinel board, a zero byte in the payload is a lie. The reader believes it. It stops dead. And it reports a string that was never loaded.',
  },

  {
    kind: 'para',
    text: 'The witness is pinned on the Ambavane board itself. Suppose the paint shop’s transfer loads the terminus name with one byte gone wrong. The board holds Amba, then NUL, then vane. This book writes that as the words "Amba NUL vane" — nine cells, in the order A, m, b, a, NUL, v, a, n, e. The fifth cell was meant to carry the v of Ambavane. Instead it carries a zero. Now walk with me. The length walk opens at cell 1. A — not the end. m — not the end. b, a — four probes, four characters. Then cell 5 reads NUL. The walk halts. The string, every sentinel reader in the yard agrees, is Amba, length 4. And the report is silently wrong. The true name is Ambavane, at 8 characters. The board actually holds 9 cells. The four cells of vane ride beyond the reported end, unreachable by any operation that trusts the convention. No error is raised. No flag is set. The string simply became shorter, and nobody was told.',
  },

  {
    kind: 'figure',
    caption: 'The sentinel trap: the board holds A m b a NUL v a n e — nine cells. But the walk halts at cell 5. So the string reads Amba at 4 characters, while the tail vane rides beyond the reported end, forever unread: the classic silent-truncation witness.',
    svg: ds23SentinelTrapSvg(),
  },

  {
    kind: 'example',
    title: 'Illustration 2. Walk the sentinel trap — the silent truncation',
    steps: [
      'Take the board exactly as loaded: nine cells in the order A, m, b, a, NUL, v, a, n, e. This is the terminus name Ambavane, 8 characters, with its fifth byte carrying a zero instead of the v.',
      'So, the length walk opens at cell 1 and reads. A — not NUL, walk on. m — walk on. b — walk on. a — walk on. Four probes, four characters, four verdicts of not-the-end.',
      'Now, cell 5 reads NUL. The test succeeds and the walk halts. The string is the four cells before the marker, Amba, and the reported length is 4.',
      'Check the residue against the census. The board holds 9 cells. The true name is 8 characters. The report says 4. The census is silently wrong. And the four cells of vane sit beyond the reported end, unread by any sentinel operation.',
      'Hence the embedded-NUL restriction, stated as a law. The sentinel dialect cannot hold a NUL inside its payload. The byte it uses to end strings cannot appear inside them. So any data that may contain zero bytes — images, audio, machine records — cannot ride a sentinel board honestly.',
    ],
    answer: 'The walk halts at cell 5 and reports Amba — 4 characters — while 9 cells ride: the silent-truncation witness, pinned on the census’s own name.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The embedded-NUL restriction',
    text: 'This restriction is not a rare edge case. It is a boundary. A sentinel board can hold exactly the strings whose characters are never the zero byte. The ASCII letters of a station name qualify. The bytes of a photograph do not. C-family systems that must carry binary data keep a byte count alongside the buffer. Why? Because the NUL convention would truncate at the first zero. It is the counted dialect, smuggled back in through a side door. And when an exam asks what a sentinel board prints for a payload with an embedded zero, the answer is always the same. It is the payload’s prefix before the first zero. That is this section’s trap, word for word.',
  },

  {
    kind: 'para',
    text: 'Now run the same corruption on the prefix board. Watch the failure change its character. Load the same nine cells: A, m, b, a, then the zero byte, then v, a, n, e. Cell 1 holds the count 9. The length question still reads one cell and answers 9. And the answer is true: nine cells, nine characters, nothing hidden. The payload still contains a byte it should not contain. The paint error is still there. The name still prints wrong. But the structure reports its length honestly, and no operation truncates silently. On the sentinel board, the same load shortened the string without telling anyone. On the prefix board, it stays exactly the length the count recorded. A visible defect instead of an invisible one. That is the deepest form of the sentinel’s honesty problem. A convention that gives a meaning to a payload byte must then forbid that byte from the payload. And the forbidding is enforced by silence.',
  },

  {
    kind: 'para',
    text: 'Here is the section’s ledger. The space bill tied at len + 1 on this board. The length read split one cell against a walk — $O(1)$ against $O(n)$. And the payload restriction: the sentinel cannot hold the byte it uses to mark. Two boards, ten cells each, and three honest differences. What remains is to price the operations that use the boards. The joins. The comparisons. The plate’s capacity. Why? Because the verdicts at the lesson’s end are written in operation costs, not in cell counts.',
  },
]

/* ------------------------------------------------------------------ */
/* Seat 2.3 — Strings as Structures. Part C: the operation census     */
/* and the two verdicts, closing with the quiz and the exercises.     */
/* The two SOLUTION builders: the concat walk (Fagane + Hadshi =       */
/* 12 characters + 1 fresh sentinel = 13 cells) and the capacity       */
/* plate (the 16-slot board at 10 of 16 refusing the 20-slot join)      */
/* (PIN C06–C10).                                                     */
/* ------------------------------------------------------------------ */

function ds23ConcatWalkSvg(): string {
  const W = 760
  const H = 372
  const cw = 48
  const chh = 32
  const x0 = 30
  const fagane = ['F', 'a', 'g', 'a', 'n', 'e']
  const hadshi = ['H', 'a', 'd', 's', 'h', 'i']

  // Source boards — payload plus the NUL that will be skipped.
  let srcA = ''
  for (let i = 0; i < 7; i++) {
    const x = x0 + i * cw
    const cx = x + cw / 2
    if (i < 6) {
      srcA +=
        '<rect x="' + x + '" y="76" width="' + cw + '" height="' + chh + '" fill="#e2e8f0" stroke="#2563eb" stroke-width="1"/>' +
        '<text x="' + cx + '" y="97" text-anchor="middle" font-size="13" fill="#1e293b">' + fagane[i] + '</text>'
    } else {
      srcA +=
        '<rect x="' + x + '" y="76" width="' + cw + '" height="' + chh + '" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>' +
        '<text x="' + cx + '" y="97" text-anchor="middle" font-size="12" fill="#94a3b8">NUL</text>'
    }
  }
  let srcB = ''
  for (let i = 0; i < 7; i++) {
    const x = x0 + i * cw
    const cx = x + cw / 2
    if (i < 6) {
      srcB +=
        '<rect x="' + x + '" y="124" width="' + cw + '" height="' + chh + '" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1"/>' +
        '<text x="' + cx + '" y="145" text-anchor="middle" font-size="13" fill="#1e293b">' + hadshi[i] + '</text>'
    } else {
      srcB +=
        '<rect x="' + x + '" y="124" width="' + cw + '" height="' + chh + '" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>' +
        '<text x="' + cx + '" y="145" text-anchor="middle" font-size="12" fill="#94a3b8">NUL</text>'
    }
  }

  // The join — 13 cells: Fagane (1..6), Hadshi (7..12), fresh NUL (13).
  let join = ''
  for (let i = 1; i <= 13; i++) {
    const x = x0 + (i - 1) * cw
    const cx = x + cw / 2
    let glyph = ''
    let rect = ''
    if (i <= 6) {
      rect = '<rect x="' + x + '" y="172" width="' + cw + '" height="' + chh + '" fill="#e2e8f0" stroke="#2563eb" stroke-width="1"/>'
      glyph = '<text x="' + cx + '" y="193" text-anchor="middle" font-size="13" fill="#1e293b">' + fagane[i - 1] + '</text>'
    } else if (i <= 12) {
      rect = '<rect x="' + x + '" y="172" width="' + cw + '" height="' + chh + '" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1"/>'
      glyph = '<text x="' + cx + '" y="193" text-anchor="middle" font-size="13" fill="#1e293b">' + hadshi[i - 7] + '</text>'
    } else {
      rect = '<rect x="' + x + '" y="172" width="' + cw + '" height="' + chh + '" fill="#059669" stroke="#059669" stroke-width="1"/>'
      glyph = '<text x="' + cx + '" y="193" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">NUL</text>'
    }
    join += rect + glyph + '<text x="' + cx + '" y="220" text-anchor="middle" font-size="12" fill="#64748b">' + i + '</text>'
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The concatenation walk: Fagane and Hadshi, two six-character source boards with their NULs skipped, copied onto one thirteen-cell result board — twelve characters plus a fresh NUL at cell thirteen." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="30" y="26" font-size="14" font-weight="700" fill="#1e293b">The concatenation walk — Fagane + Hadshi onto one board</text>' +
    '<text x="30" y="45" font-size="12" fill="#64748b">Twelve characters ride in order; each source sentinel is skipped; one fresh NUL closes the join.</text>' +
    srcA +
    '<text x="382" y="96" font-size="12" font-weight="700" fill="#334155">board A — Fagane: 6 characters, 7 cells with its NUL</text>' +
    srcB +
    '<text x="382" y="144" font-size="12" font-weight="700" fill="#334155">board B — Hadshi: 6 characters, 7 cells with its NUL</text>' +
    join +
    '<text x="30" y="246" font-size="12" fill="#2563eb">cells 1..6 — Fagane’s payload copied, its NUL skipped (the dashed cell above)</text>' +
    '<text x="30" y="266" font-size="12" fill="#7c3aed">cells 7..12 — Hadshi’s payload copied, its NUL skipped</text>' +
    '<text x="30" y="286" font-size="12" fill="#059669">cell 13 — one fresh NUL: the join’s own terminator</text>' +
    '<rect x="30" y="304" width="700" height="52" rx="8" fill="#e2e8f0"/>' +
    '<text x="42" y="326" font-size="12" font-weight="700" fill="#1e293b">The census: 6 + 6 = 12 characters, and 12 + 1 fresh sentinel = 13 cells — len(A) + len(B) + 1.</text>' +
    '<text x="42" y="346" font-size="12" fill="#334155">The lengths had to be known before the first copy — two walks on a sentinel join.</text>' +
    '</svg>'
  )
}

function ds23CapacityPlateSvg(): string {
  const W = 800
  const H = 390
  const pw = 44
  const ph = 34
  const px0 = 32
  const dw = 60
  const dh = 34
  const dx0 = 32
  const payload = ['G', 'h', 'o', 'd', 'e', 'g', 'o', 'a', 'n']

  // The plate — 16 slots, cells 1..10 occupied, 11..16 empty.
  let plate = ''
  for (let i = 1; i <= 16; i++) {
    const x = px0 + (i - 1) * pw
    const cx = x + pw / 2
    if (i <= 9) {
      plate +=
        '<rect x="' + x + '" y="76" width="' + pw + '" height="' + ph + '" fill="#e2e8f0" stroke="#2563eb" stroke-width="1"/>' +
        '<text x="' + cx + '" y="98" text-anchor="middle" font-size="13" fill="#1e293b">' + payload[i - 1] + '</text>'
    } else if (i === 10) {
      plate +=
        '<rect x="' + x + '" y="76" width="' + pw + '" height="' + ph + '" fill="#2563eb" stroke="#2563eb" stroke-width="1"/>' +
        '<text x="' + cx + '" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">NUL</text>'
    } else {
      plate += '<rect x="' + x + '" y="76" width="' + pw + '" height="' + ph + '" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>'
    }
    plate += '<text x="' + cx + '" y="126" text-anchor="middle" font-size="12" fill="#64748b">' + i + '</text>'
  }

  // The demand — two Ghodegoan boards of 10 cells each.
  const demandRow = (y: number): string => {
    let row = ''
    for (let i = 1; i <= 10; i++) {
      const x = dx0 + (i - 1) * dw
      const cx = x + dw / 2
      if (i <= 9) {
        row +=
          '<rect x="' + x + '" y="' + y + '" width="' + dw + '" height="' + dh + '" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
          '<text x="' + cx + '" y="' + (y + 22) + '" text-anchor="middle" font-size="13" fill="#1e293b">' + payload[i - 1] + '</text>'
      } else {
        row +=
          '<rect x="' + x + '" y="' + y + '" width="' + dw + '" height="' + dh + '" fill="#2563eb" stroke="#2563eb" stroke-width="1"/>' +
          '<text x="' + cx + '" y="' + (y + 22) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">NUL</text>'
      }
    }
    return row
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The capacity plate: a sixteen-slot board holding Ghodegoan at ten of sixteen cells, and the twenty-slot join demand of two such boards, ten plus ten, which the plate must refuse." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="32" y="26" font-size="14" font-weight="700" fill="#1e293b">The capacity plate — a 16-slot board asked to hold a 20-slot join</text>' +
    '<text x="32" y="45" font-size="12" fill="#64748b">Ghodegoan rides at 10 of 16 slots; two such boards demand 20.</text>' +
    plate +
    '<line x1="54" y1="142" x2="450" y2="142" stroke="#059669" stroke-width="1.5"/>' +
    '<line x1="54" y1="136" x2="54" y2="148" stroke="#059669" stroke-width="1.5"/>' +
    '<line x1="450" y1="136" x2="450" y2="148" stroke="#059669" stroke-width="1.5"/>' +
    '<text x="32" y="162" font-size="12" fill="#059669">occupied: 10 of 16 — 9 characters + the NUL; 6 slots spare</text>' +
    '<text x="32" y="192" font-size="12" font-weight="700" fill="#334155">The join’s demand, board by board:</text>' +
    demandRow(202) +
    '<text x="648" y="224" font-size="12" fill="#334155">10 slots</text>' +
    demandRow(252) +
    '<text x="648" y="274" font-size="12" fill="#334155">10 slots</text>' +
    '<text x="32" y="306" font-size="12" font-weight="700" fill="#1e293b">10 + 10 = 20 slots needed; the plate holds 16.</text>' +
    '<text x="32" y="326" font-size="12" fill="#dc2626">20 overflows 16 — the join is refused: the fixed-capacity honesty of seat 2.1, string edition.</text>' +
    '<text x="32" y="346" font-size="12" fill="#64748b">Even the honest trim — drop board A’s NUL: 18 characters + 1 fresh sentinel = 19 cells — still overflows.</text>' +
    '<text x="32" y="366" font-size="12" fill="#64748b">The cure is a budget check before any write — the algorithm of this section does exactly that.</text>' +
    '</svg>'
  )
}

export const blocks23c: Block[] = [
  { kind: 'heading', text: 'The operation census — joins, comparisons and the plate’s limits' },

  {
    kind: 'para',
    text: 'Boards are stored so that operations can run. The operation census is where the two dialects finish their pricing. Three operations matter to a railway that keeps its names in cells. The first is **Concatenation** — joining two names end to end. It is the work order that turns Fagane and Hadshi into one board. The second is **Comparison** — asking whether two boards hold the same string. It is the ticket-checker’s question. The third is **capacity** — asking whether a join fits a given plate before a single cell is written. It is the shop-floor question. Now notice something about all three. Each one touches the length question within its first breath. That is why the two dialects part ways on all three.',
  },

  {
    kind: 'para',
    text: 'The concatenation witness is pinned on the two shortest names. Fagane, 6 characters, must ride in front of Hadshi, 6 characters, as one joined board. Here is the walk, step by step. The joiner must know both lengths first — 6 and 6. It copies Fagane’s six characters into cells 1 through 6 of the result. It skips Fagane’s own NUL, which must never ride in the middle of a joined string. It copies Hadshi’s six characters into cells 7 through 12. It skips Hadshi’s NUL for the same reason. And it writes one fresh NUL at cell 13 to end the new board. The census: 6 + 6 = 12 characters, and 12 + 1 = 13 cells. That is the join law $\\mathrm{len}(A) + \\mathrm{len}(B) + 1$ — the same len-plus-one arithmetic as a single board, now with two payloads inside it.',
  },

  {
    kind: 'table',
    caption: 'The concatenation census — two source boards and their join, every cell count pinned.',
    head: ['Board', 'Characters', 'Cells with the sentinel', 'What rides'],
    rows: [
      ['Fagane (source A)', '6', '7', 'the payload plus its own NUL — this NUL will be skipped'],
      ['Hadshi (source B)', '6', '7', 'the payload plus its own NUL — skipped too'],
      ['FaganeHadshi (the join)', '12', '13', 'both payloads in order, plus one fresh NUL at cell 13'],
    ],
  },

  {
    kind: 'para',
    text: 'The hidden line in that census is the first one the joiner executes: the lengths. On sentinel boards, the joiner cannot copy six cells and then six cells until it has walked both source boards. That is six probes on Fagane and six on Hadshi, just to learn where each payload stops. On prefix boards, the same knowledge costs two one-cell reads. The copies themselves are honest work under either dialect. Twelve character copies plus one NUL write — 13 cell writes on the result board. So the join’s total class is $O(n)$ in the payload either way, because every character must move. The difference is the budget. The prefix joiner knows the whole bill before it writes a single cell. The next paragraph shows why that knowledge is not a luxury.',
  },

  {
    kind: 'algorithm',
    title: 'JOIN-BOARDS — the sentinel concatenation, budgeted honestly',
    lines: [
      { code: 'concatSentinel(boardA, boardB, plate):' },
      { code: '  lenA = strlen(boardA)', note: 'walk one — six probes on Fagane' },
      { code: '  lenB = strlen(boardB)', note: 'walk two — six probes on Hadshi' },
      { code: '  if lenA + lenB + 1 > capacity(plate):', note: 'the budget check, BEFORE any write' },
      { code: '    return REFUSED', note: 'the fixed-capacity honesty, string edition' },
      { code: '  copy plate[1..lenA] = boardA[1..lenA]', note: 'board A’s NUL never rides mid-string' },
      { code: '  copy plate[lenA+1..lenA+lenB] = boardB[1..lenB]', note: 'board B’s NUL skipped too' },
      { code: '  plate[lenA + lenB + 1] = \'\\0\'', note: 'one fresh sentinel closes the join' },
    ],
    note: 'On Fagane + Hadshi: two six-probe walks to learn the lengths, then 6 + 6 = 12 character copies, then one fresh NUL at cell 13 — thirteen cells, and the two source sentinels never ride.',
  },

  {
    kind: 'para',
    text: 'Here is why the budget matters. The paint shop’s standard plate is cut 16 cells wide. The board census says a Ghodegoan board occupies 10 of them — 9 characters plus the NUL — leaving 6 spare. The shop’s standing order is to paint every through-board as a join of two stations. One morning the order reads Ghodegoan + Ghodegoan. The budget check runs first. Board A occupies 10 cells. Board B occupies 10 cells. The join needs their sum — 20 slots — on a plate that owns 16. So the join is refused before a single cell is written. Even the honest trim does not save it. Drop board A’s NUL, which must not ride in the middle. The join still needs 18 characters plus 1 fresh sentinel — 19 cells — on 16. The refusal is not a failure. It is the fixed-capacity honesty of seat 2.1 riding again. It is the full coach refusing its 73rd passenger, now priced in characters. A contiguous board owns its cells outright. It cannot grow by wishing.',
  },

  {
    kind: 'para',
    text: 'What does the refusal buy? It buys escape from the alternative’s fate. A joiner that skips the budget check and writes 19 or 20 cells onto a 16-cell plate does not overflow politely. It writes past the plate’s end, into whatever boards sit after it in the store. That is the over-write — the writing sibling of the section-two over-read. It is the reason the unbudgeted join is a classic source of real corruption. The prefix dialect makes the check almost free. One read per source board, and the arithmetic is done. That is the safe concat accounting its verdict will claim. The sentinel dialect can make the same check. It simply pays two walks for the knowledge. Either way the discipline is identical, and the algorithm above already has it. Budget first. Write second. Refuse honestly.',
  },

  {
    kind: 'para',
    text: 'The comparison census is next. It is the most disciplined walk in the lesson. Two boards are equal as strings when their characters agree cell by cell and their lengths agree. The honest equality walk reads both boards together, one pair of cells at a time. It stops at the first disagreement. That is the **early-exit discipline** — never read what the verdict does not need. The identical-name case is the walk’s worst case. Take two boards both holding Bhorgiri — 8 characters. They agree at every cell. So the walk reads all eight pairs, and then both NULs, before it may say equal. The typo case exits early. The clerk’s ticket says Bhorgiro — the final i mistyped as an o, an adjacent-key slip. The walk reads B, h, o, r, g, i, r as seven agreeing pairs. Then comes byte 8, where i meets o. That is the first difference. The walk stops at the eighth byte, having read nothing further.',
  },

  {
    kind: 'table',
    caption: 'The comparison ledger — Bhorgiri against the clerk’s typo Bhorgiro, walked pair by pair to the first difference (the identical-name case reads all 8 pairs and both NULs).',
    head: ['Byte', 'Board 1 (Bhorgiri)', 'Board 2 (Bhorgiro)', 'Verdict'],
    rows: [
      ['1', 'B', 'B', 'agree — walk on'],
      ['2', 'h', 'h', 'agree — walk on'],
      ['3', 'o', 'o', 'agree — walk on'],
      ['4', 'r', 'r', 'agree — walk on'],
      ['5', 'g', 'g', 'agree — walk on'],
      ['6', 'i', 'i', 'agree — walk on'],
      ['7', 'r', 'r', 'agree — walk on'],
      ['8', 'i', 'o', 'first difference — the walk stops'],
    ],
  },

  {
    kind: 'para',
    text: 'The prefix board brings one gift to the comparison counter. It is the same gift as always. Two prefix boards can compare counts before they compare characters. One read each. If the counts differ, the strings differ — no payload walk at all. Two sentinel boards have no such shortcut. The length is the walk’s own discovery. So the comparison must walk until a difference appears, or until the double-NUL halt reveals that the lengths were equal after all. The discipline reaches beyond strings. Early exit is honest laziness: read exactly what the verdict needs, and nothing more. But it only shines when the answer’s evidence can be checked up front. That is the prefix’s whole design, stated in one sentence.',
  },

  {
    kind: 'para',
    text: 'The census closes where the chapter began: on the roster. The guard’s ledger prints the 8:05’s fifteen passenger names. The plate that holds them must be cut for the longest. That is Indrayani, 9 characters — 10 cells with her sentinel. She is the roster’s longest name, priced by exactly the law that priced the stations. The runner-up Vaishali rides 9 cells the same way. Every shorter name pays its own len + 1. The platform’s names and the passengers’ names answer to one census. Strings as structures means precisely this. The same three questions are asked and priced on every board the railway owns. Where does it begin? Where does it end? What may it hold?',
  },

  {
    kind: 'para',
    text: 'The examination register, finally, has this lesson’s number. String walks are a standing trace family in the GATE CSE Section 4 line. You may be asked to predict what a length walk returns on a given board. To compute a byte census — always len + 1. To identify the class of a length read — $O(1)$ against $O(n)$, the dialect-identification trap. To predict what a sentinel board prints when a payload byte is zero — always the prefix before the first NUL. And to price a join against a plate’s capacity — budget, then refuse or write. Every one of those five forms is a pinned witness of this lesson wearing an exam mask. The walk. The census. The class. The trap. The refusal. The exercises below drill all five.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens — string walks as traces',
    text: 'Here is the trace family in one breath. A length walk returns the characters before the first NUL. A byte census is characters + 1 under either dialect on this board. The length class is $O(n)$ on a sentinel board and $O(1)$ on a prefix board — the single most-tested line in the family. An embedded NUL truncates the print to the prefix before it. And a join must budget $\\mathrm{len}(A) + \\mathrm{len}(B) + 1$ cells before it writes. These are exam-style forms in the register’s standing families, not past-paper questions. This book does not fabricate attributions.',
  },

  { kind: 'heading', text: 'The two verdicts' },

  {
    kind: 'para',
    text: 'The prefix’s verdict comes first. It wins the length read: one cell, $O(1)$, whatever the name. It wins the accounting too. Any joiner can budget its writes from two one-cell reads. That is the safe concat pricing the capacity law demanded. Now the price. The prefix pays a byte per string: on this board, exactly one — the same single cell the sentinel pays, so the census tied. But the tie is this board’s courtesy. Some strings must count past a byte’s ceiling — a freight manifest, a route log, any real system’s strings. Those force the prefix to widen its count cell and pay more housekeeping bytes. The sentinel’s marker, meanwhile, stays one cell whatever the name. So the prefix’s honesty is a subscription: instant answers, paid for in housekeeping cells for as long as the strings live.',
  },

  {
    kind: 'para',
    text: 'The sentinel’s verdict is the mirror. On an ASCII board, the payload is letters and never a zero byte. So its entire overhead is the one marker cell, whatever the length. That is the byte it saves against a widened prefix. And the simplicity is real — the walk-test-stop machinery is the simplest in this book. Now its costs — the three this lesson has walked in full. Every length question is an $O(n)$ walk across the very characters being counted. A board whose writer forgot the marker is an over-read waiting for a reader. And the payload may never hold the NUL the dialect uses to end. That is the Amba NUL vane witness — the silent truncation, the restriction that pushes binary data into counted arrangements. One byte, three prices. The trade-off table says the rest.',
  },

  {
    kind: 'table',
    caption: 'The two verdicts — the honest trade-off table, priced on the Amba Valley census.',
    head: ['Question at the counter', 'The prefix board', 'The sentinel board'],
    rows: [
      ['How long is the string?', 'one read of the count cell — $O(1)$', 'the walk to the NUL — $O(n)$, one probe per character'],
      ['What does the end cost?', 'a byte per string, widening when counts outgrow a byte', 'one marker cell on ASCII boards, whatever the length'],
      ['May a payload byte be NUL?', 'yes — the count says where it ends', 'no — the first NUL ends the string: the silent truncation'],
      ['Can a join budget before writing?', 'yes — two one-cell reads price the join', 'only after two walks — or it risks the over-write'],
      ['What does a forgotten end cost?', 'a wrong count — a visible defect', 'the over-read — memory the board does not own'],
    ],
  },

  {
    kind: 'para',
    text: 'Here is a boundary the book keeps honestly. The language libraries own their own strings. This lesson has priced the structures beneath them. The C Programming volume on this shelf owns the standard string interface in full — the walking functions, the copying discipline, the production dangers. When that book teaches strlen, it teaches the call and its craft. This book has already taught the walk beneath it. The Java volume owns its string objects — a counted, immutable design that descends plainly from the prefix side of this lesson. Its length is carried, not walked. Both lineages run the modern world. C’s sentinel still carries the systems software underneath nearly everything. The counted dialects carry most of the runtimes built on top. This book’s claim is narrower, and earlier: whoever writes those libraries writes them on a board. And the board must answer the length question one way or the other.',
  },

  {
    kind: 'para',
    text: 'So the lesson closes its census. Chapter 2 opened with the contiguous contract — cells owned outright, the berth arithmetic, the 67-shift insert trap. It walked through the grid’s address arithmetic to arrive here: boards of one-byte cells. And those boards must decide, as their one structural act, where their payload ends. The two answers were priced on real pins. The name census: 8, 8, 7, 7, 7, 6, 9, 6 characters. The byte census: 9, 9, 8, 8, 8, 7, 10, 7 cells. The nine-probe length walk against the one-cell read. The Amba NUL vane truncation. The 12-character, 13-cell join. The 16-slot plate refusing its 20-slot morning order. The next stop is the unit review, which recites all three seats on one map. Beyond it wait chapter 3’s linked lists, where the fixed-capacity honesty this lesson kept meeting is finally answered.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The doorstep: coupling',
    text: 'Every refusal this lesson priced is the same old honesty. The 20-slot join turned away from a 16-slot plate. The name that cannot ride without its marker. Both are the fixed-capacity honesty of the array contract, kept honestly. Chapter 3’s linked lists are the named answer. Cells coupled by pointers, growing one coupling at a time. Never shifting a full house. Never refusing a join for lack of a cell. The price there is the opposite one. The walk returns, because coupled cells cannot be addressed by arithmetic. The valley line runs on.',
  },

  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'The name board is loaded for Ekveera — 7 characters — under the sentinel convention. How many byte cells does the board occupy? And why that many?',
      options: [
        '7 cells — the characters only; the end needs no cell of its own',
        '9 cells — the seven characters plus a prefix cell and a sentinel cell, belt and braces',
        '16 cells — every name board rides the standard plate width whatever the name',
        '6 cells — the sentinel replaces the final character, so one character is lost to the marker',
        '8 cells — the seven characters plus the one NUL marker cell: the census law, len + 1',
      ],
      answer: 4,
      explain: 'The sentinel convention always rides one housekeeping cell after the payload — 7 + 1 = 8 — so option (e) is right. It is the pinned census itself: Ekveera occupies 8 cells. (a) forgets the marker. The NUL is a real byte cell, not a concept, and without it no reader could find the end. (b) double-pays. A board chooses ONE dialect — one marker or one count cell, never both. The census law is len + 1 either way, here 8. (c) mixes up the board with the plate. 16 is a capacity, a plate width, while the census counts what rides, and a 7-character name rides 8 cells on any plate. (d) flips the arithmetic. The marker rides AFTER the last character, so nothing is replaced — the name keeps all seven letters and pays the eighth cell besides.',
    },
    {
      q: 'Two boards both hold Ghodegoan — 9 characters. One is null-terminated. One is length-prefixed with a 1-byte count. What does each board charge for the question "how long?"',
      options: [
        'Both answer in one read — every board stores its length somewhere',
        'The sentinel board answers in one read of its last cell; the prefix board walks its nine characters',
        'The sentinel board walks its nine character cells to the NUL — $O(n)$; the prefix board reads its count cell once — $O(1)$',
        'Both must walk all nine cells: a length can never be known without reading every character',
        'The sentinel board computes the length by address arithmetic from the base; the prefix board walks to the NUL',
      ],
      answer: 2,
      explain: 'Option (c) is the pinned length census. The sentinel board stores no number, so its length is found by walking — nine probes, one per character, the class $O(n)$. The prefix board’s count cell is read once, $O(1)$. (a) is the dialect-blind trap. The sentinel board stores no length anywhere; its only end-evidence is the marker cell, which must be reached. (b) swaps the dialects — the classic exam inversion. Reading the last cell would not help anyway, since a sentinel board’s last cell is by definition the NUL, not a count. (d) overclaims for walking. The prefix board proves a length CAN be known from one cell. (e) misuses the arithmetic. Address arithmetic computes the address of cell $i$. But nothing on a sentinel board says which cell is the last, so no arithmetic can compute a length. And the second half swaps the dialects again.',
    },
    {
      q: 'A board is loaded with the cells A, m, b, a, NUL, v, a, n, e. That is the terminus name Ambavane, with its fifth byte corrupted to zero. What does a sentinel length walk report?',
      options: [
        '4 — the walk halts at the NUL in cell 5, so the string reads Amba while the board holds 9 cells: the census is silently wrong',
        '9 — the walk reads every cell on the board, so an embedded NUL cannot hide anything',
        '8 — the walk knows the true name is Ambavane and repairs the count',
        '5 — the NUL’s own cell is counted as a character',
        '4 — but only because the board was painted short; a full-size board would report 9',
      ],
      answer: 0,
      explain: 'Option (a) is the pinned truncation witness. The walk reads A, m, b, a — four probes. Then cell 5 tests as NUL and the walk halts. It reports Amba at 4 characters, while 9 cells ride and the true name is 8. (b) is the overclaim. A sentinel walk stops at the FIRST NUL by definition — the cells after the marker are unreachable through the convention. (c) invents a repair no walk performs. The structure has no oracle of intent, and the true name Ambavane is precisely what the board fails to say. (d) double-counts. The NUL ends the string and is never counted as a character — the return is the cells before the marker. (e) has the right number with the wrong reason, the exam’s favourite distractor. The board is not short — it holds all 9 cells — and the truncation is the embedded NUL’s doing. A longer plate would change nothing.',
    },
    {
      q: 'The guard joins Fagane — 6 characters — and Hadshi — 6 characters — onto one sentinel board. What is the join’s census?',
      options: [
        '12 characters, 12 cells — the sentinels cancel out and no housekeeping cell is needed',
        '12 characters, 13 cells — both payloads ride in order plus one fresh NUL: len(A) + len(B) + 1',
        '12 characters, 14 cells — both source NULs are copied along with the payloads',
        '13 characters, 14 cells — the joiner writes a separator cell between the names',
        '12 characters, 13 cells, but only on a prefix board — a sentinel board cannot be joined at all',
      ],
      answer: 1,
      explain: 'Option (b) is the pinned concatenation census. 6 + 6 = 12 characters, and the join needs one fresh NUL at cell 13 — 13 cells, the law $\\mathrm{len}(A) + \\mathrm{len}(B) + 1$. (a) forgets the housekeeping cell. A join with no end-marker is the non-terminated board of section two — an over-read waiting for a reader. (c) copies the source sentinels. But a NUL in the middle would truncate the join to Fagane, so both source markers are skipped and exactly one fresh one rides. (d) invents a separator. Concatenation joins end to end, and no dialect inserts anything between the payloads. (e) gets the numbers right and the condition wrong. A sentinel board joins perfectly well; the cost is two length walks first, not an impossibility, and the 13-cell census holds under either dialect.',
    },
    {
      q: 'A paint-shop plate owns 16 cells. It holds one Ghodegoan board — 9 characters plus its NUL, 10 cells occupied. The morning order is Ghodegoan + Ghodegoan. What does the join need, and what does the plate say?',
      options: [
        'The join needs 18 cells — 9 characters plus 9 — and 18 overflows the plate',
        'The join needs 20 cells — two boards at 10 each — and the plate absorbs it, because its 6 spare cells are enough',
        'The join needs 20 cells — two boards at 10 each — and 16 cannot hold 20: the join is refused before a single cell is written',
        'The join needs 10 cells — the second board overwrites the first, because the plate is already full at 10',
        'The join needs 13 cells, exactly like Fagane + Hadshi — every two-board join costs the same',
      ],
      answer: 2,
      explain: 'Option (c) is the pinned capacity law. Each Ghodegoan board occupies 10 cells — 9 characters plus the NUL. So the join’s demand is 10 + 10 = 20, on a plate that owns 16. The honest joiner refuses before writing. (a) forgets the sentinels. The demand counts the boards’ own cells, and even the trimmed result — 18 characters plus 1 fresh NUL = 19 cells — overflows. (b) has the demand right and the verdict upside down. 20 does not fit in 16, and 6 spare cells are not a doubling of anything. (d) describes corruption, not concatenation. Overwriting is the over-write hazard, and the plate is not full — 10 of 16 cells are occupied. (e) imports the wrong census. Fagane + Hadshi needed 13 because those names are 6 characters each. A join’s bill is always $\\mathrm{len}(A) + \\mathrm{len}(B) + 1$, and Ghodegoan + Ghodegoan bills 20.',
    },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: 'Run the name census on three stations: Ambavane, Ekveera and Hadshi. Give each name’s character count. Give its cell count under the sentinel convention. Then state the law that connects them.',
        solution: [
          'Take the three names and count characters by hand — the painter’s thumb along the work order. Ambavane has 8. Ekveera has 7. Hadshi has 6. These are three pinned rows of the station census.',
          'So, the sentinel convention rides one NUL marker cell after each payload. Each board occupies its payload plus one housekeeping cell.',
          'Now, add the marker. Ambavane: 8 + 1 = 9 cells. Ekveera: 7 + 1 = 8 cells. Hadshi: 6 + 1 = 7 cells. These are the census’s own figures.',
          'Check the law on all three rows. Cells = len + 1 everywhere, whatever the length. The engine-verified byte census reads 9, 8 and 7 on these names.',
          'Hence the census law $\\mathrm{cells} = \\mathrm{len} + 1$. One housekeeping cell per string, always — the sentinel always rides.',
        ],
        answer: 'Ambavane 8 characters → 9 cells; Ekveera 7 → 8; Hadshi 6 → 7 — the law: cells = len + 1.',
      },
      {
        q: 'Paint the length-prefixed Hadshi board cell by cell. Which cell holds the count? How many cells does the board occupy? And what does the question "how long?" cost on this board, against its sentinel twin?',
        solution: [
          'Take Hadshi — 6 characters — and the prefix convention. Cell 1 holds the count. The payload follows in the cells after it.',
          'So, the board reads: cell 1 the count 6, then cells 2 through 7 carrying H, a, d, s, h, i. Seven cells in all.',
          'Now, check the census. 1 count cell + 6 characters = 7 cells — the same len + 1 the sentinel board pays. So the space bill ties on this name.',
          'Check the length read. The prefix answers how-long with one read of cell 1 — $O(1)$. The sentinel twin must walk all six characters to its NUL — $O(n)$, six probes.',
          'Hence the prefixed Hadshi board occupies 7 cells and answers the length question in one read. Its sentinel twin occupies the same 7 cells — and pays a six-probe walk for the same answer.',
        ],
        answer: 'Cell 1 holds the count 6; the board occupies 7 cells; the length read costs one cell — $O(1)$ — against the sentinel twin’s six-probe walk.',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Walk the length census on Ghodegoan in full. Name every probe the sentinel walk pays. Name the halting read. Name the class of the walk. Then state what the same question costs on a prefix board.',
        solution: [
          'Take the Ghodegoan board as loaded. Cells 1 through 9 carry G, h, o, d, e, g, o, a, n. Cell 10 carries the NUL. Ten cells for a 9-character name.',
          'So, the walk opens at cell 1 and reads probe by probe: G, h, o, d, e, g, o, a, n. Nine probes, one per character. Every verdict is the same: not the end, walk on.',
          'Now, the halting read. The walk’s next cell, cell 10, tests as NUL. The walk stops. The return is the characters counted: 9.',
          'Check the class. The walk paid one probe per character — nine on a nine-character name. So the cost grows with the answer itself: $O(n)$.',
          'Hence the prefix board answers the identical question with one read of its count cell — $O(1)$. That is the pinned contrast of the length census.',
        ],
        answer: 'Nine probes — cells 1 through 9 — then the NUL at cell 10 halts the walk: return 9, class $O(n)$; the prefix board pays one read, $O(1)$.',
      },
      {
        q: 'Walk the concatenation witness in full. The guard joins Fagane and Hadshi onto one sentinel board. Give the lengths the joiner must learn first. Give every cell written, and both cells skipped. Then give the join’s census.',
        solution: [
          'Take the two source boards. Fagane occupies 7 cells — 6 characters plus its NUL. Hadshi occupies 7 cells the same way.',
          'So, the joiner learns both lengths first. On sentinel boards that is two walks, six probes each — the length walk of section two, run twice.',
          'Now, the copies. Fagane’s six characters ride into cells 1 through 6 of the result. Fagane’s own NUL is skipped, because a marker in the middle would truncate the join at 6. Hadshi’s six characters ride into cells 7 through 12, its NUL skipped for the same reason.',
          'Check the close. One fresh NUL is written at cell 13 to end the new board. It is the join’s own marker, the only housekeeping cell that rides.',
          'Hence the census: 6 + 6 = 12 characters, and 12 + 1 = 13 cells. That is the pinned join law $\\mathrm{len}(A) + \\mathrm{len}(B) + 1$, drawn cell by cell in the figure.',
        ],
        answer: '12 characters, 13 cells: both payloads in order, both source NULs skipped, one fresh NUL at cell 13.',
        figures: [
          { caption: 'The concatenation walk: Fagane and Hadshi copied cell by cell onto one board. The join rides 12 characters plus the fresh NUL at cell 13, with both source sentinels skipped.', svg: ds23ConcatWalkSvg() },
        ],
      },
      {
        q: 'Walk the comparison census. The ticket says Bhorgiro where the board says Bhorgiri. Walk both boards together to the verdict. Then state what the identical-name case costs, and what a prefix pair could have checked first.',
        solution: [
          'Take both boards. Bhorgiri — 8 characters, 9 cells with its NUL — stands against the clerk’s typo Bhorgiro, the final i mistyped as an o.',
          'So, the equality walk reads both boards together. Bytes 1 through 7 agree — B, h, o, r, g, i, r. Seven agreeing pairs, seven verdicts of walk on.',
          'Now, byte 8. Board 1 reads i, board 2 reads o. That is the first difference. The walk stops at the eighth byte, having read nothing further: the early-exit discipline.',
          'Check the identical-name case. Two boards both holding Bhorgiri agree at every cell. So the walk reads all 8 character pairs and both NULs before it may say equal — the comparison’s worst case, $O(n)$.',
          'Hence a prefix pair could have compared counts first — one read each. Any count mismatch would end the comparison without a payload walk. The sentinel pair has no such shortcut.',
        ],
        answer: 'The walk stops at the eighth byte — i against o — after seven agreeing pairs; the identical-name case reads all 8 characters plus both NULs; a prefix pair checks counts first.',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'Run the capacity law end to end. A 16-cell plate holds one Ghodegoan board, and the morning order is Ghodegoan + Ghodegoan. Price the demand two ways — the board census and the honest trim. Then state the plate’s verdict, and the discipline it demands.',
        solution: [
          'Take the plate. It owns 16 cells. Ten are occupied — Ghodegoan’s 9 characters plus its NUL — leaving 6 spare.',
          'So, the demand by the board census. Each Ghodegoan board occupies 10 cells. The join of two such boards needs 10 + 10 = 20 slots. And 20 overflows the plate’s 16.',
          'Now, the honest trim. The joiner drops board A’s NUL, which must not ride mid-string. So the trimmed result is 18 characters plus one fresh NUL — 19 cells. And 19 still overflows 16.',
          'Check the verdict. The plate refuses the join before a single cell is written. That is the fixed-capacity honesty of seat 2.1 — the 73rd-passenger refusal priced in characters — drawn on the plate below.',
          'Hence the discipline: budget before writing. $\\mathrm{len}(A) + \\mathrm{len}(B) + 1$ cells must fit before the first copy. A joiner that skips the check writes past the plate’s end: the over-write, the over-read’s sibling.',
        ],
        answer: 'The demand is 20 slots by the board census, 19 cells after the honest trim; the 16-cell plate refuses both — budget before writing.',
        figures: [
          { caption: 'The capacity plate: Ghodegoan aboard at 10 of 16 cells, and the 20-slot join demand — 10 + 10 — that the plate must refuse before a single cell is written.', svg: ds23CapacityPlateSvg() },
        ],
      },
      {
        q: 'The railway decides to store paint-mixing records on the same boards — machine data whose bytes include zeros by design. Which dialect must it abandon? Why? Price the choice on the lesson’s witnesses.',
        solution: [
          'Take the payload honestly. Paint-mix records are binary. Zero bytes appear as data, not as end-markers. And no convention can forbid a record its own zeros.',
          'So, the sentinel dialect is ruled out by its own law. The first NUL in the payload ends the string — the Amba NUL vane witness at scale. Every record would be silently truncated at its first zero byte.',
          'Now, the counted dialect holds. A prefix board’s count says where the payload ends. So a zero byte inside it is just a byte. The length report stays honest, and the record rides whole.',
          'Check the price. The prefix pays its byte per string, and widens when records outgrow a single count byte — the subscription the verdict named. And it buys the $O(1)$ length read besides.',
          'Hence the railway abandons the sentinel for binary cargo and pays the prefix’s byte. The embedded-NUL restriction is the deciding pin, and the trade-off table’s third row is the whole argument.',
        ],
        answer: 'Abandon the sentinel: it cannot hold a NUL in the payload; the counted boards carry the zeros and keep the length honest, at their byte-per-string price.',
      },
    ] },
  ] },
]


const lesson23: Lesson = {
  id: 'ds-strings-as-structures',
  number: '2.3',
  title: 'Strings as Structures',
  concepts: [
          'The length question: where does a string end?',
          'The NUL sentinel: len + 1 bytes, the O(n) walk',
          'The length prefix: the O(1) read at the same byte price',
          'The sentinel trap: an embedded NUL truncates silently',
          'The two verdicts: O(1) length against a byte per string',
  ],
  objectives: [
          'Census the station-name board: eight names, 9/9/8/8/8/7/10/7 bytes',
          'Price the length: strlen walks 9 probes on Ghodegoan; the prefix reads one',
          'Show the sentinel trap: a board holding NUL reads as 4 characters',
          'Walk the concat census: Fagane + Hadshi = 12 characters, 13 bytes',
          'State the two verdicts honestly with the capacity overflow at 20 slots',
  ],
  prerequisites: ['ds-address-arithmetic'],
  sources: ['cs-ds-webref', 'cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks23a,
    ...blocks23b,
    ...blocks23c,
  ],
}
function ds2RConceptMapSvg(): string {
  const ink = '#1e293b', mid = '#334155', sec = '#64748b', light = '#94a3b8',
    panel = '#e2e8f0', blue = '#2563eb', green = '#059669', violet = '#7c3aed',
    amber = '#d97706'
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const p: string[] = []
  const stations = [
    { tag: 'seat 2.1 · the contract', name: 'The Contiguous Coach', wit1: 'berth 37 → base + 144', wit2: 'the 67-shift · 73rd refused', q: 'asks: what does contiguity buy and charge?' },
    { tag: 'seat 2.2 · the arithmetic', name: 'The Address Arithmetic', wit1: '(3,25) → 168 vs 194 · 104 bytes', wit2: '576 cells · 2,304 bytes', q: 'asks: how does memory map the grid?' },
    { tag: 'seat 2.3 · the bytes', name: 'The String Boards', wit1: 'Ghodegoan 9 + NUL = 10 bytes', wit2: 'Fagane + Hadshi = 13 bytes', q: 'asks: where does the string end?' },
  ]
  const xs = [36, 424, 812], w = 250, y = 66, h = 138
  p.push('<text x="36" y="26" ' + F + ' font-size="13" fill="' + ink + '" font-weight="600">Unit 2 in one frame — three stations, three named edges</text>')
  p.push('<text x="36" y="45" ' + F + ' font-size="11.5" fill="' + sec + '">each station carries its question and its pinned witnesses · the ch.3 doorstep waits at the end of the line</text>')
  for (let i = 0; i < 3; i++) {
    const x = xs[i], cx = x + w / 2
    p.push('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="' + blue + '" opacity="0.08"/>')
    p.push('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="none" stroke="' + blue + '" stroke-width="1.4"/>')
    p.push('<text x="' + cx + '" y="' + (y + 24) + '" ' + F + ' font-size="11.5" fill="' + amber + '" text-anchor="middle" font-weight="600">' + stations[i].tag + '</text>')
    p.push('<text x="' + cx + '" y="' + (y + 48) + '" ' + F + ' font-size="13.5" fill="' + ink + '" text-anchor="middle" font-weight="600">' + stations[i].name + '</text>')
    p.push('<text x="' + cx + '" y="' + (y + 73) + '" ' + F + ' font-size="11.5" fill="' + green + '" text-anchor="middle" font-weight="600">' + stations[i].wit1 + '</text>')
    p.push('<text x="' + cx + '" y="' + (y + 91) + '" ' + F + ' font-size="11.5" fill="' + green + '" text-anchor="middle" font-weight="600">' + stations[i].wit2 + '</text>')
    p.push('<line x1="' + (x + 16) + '" y1="' + (y + 103) + '" x2="' + (x + w - 16) + '" y2="' + (y + 103) + '" stroke="' + panel + '" stroke-width="1"/>')
    p.push('<text x="' + cx + '" y="' + (y + 122) + '" ' + F + ' font-size="10.5" fill="' + sec + '" text-anchor="middle">' + stations[i].q + '</text>')
  }
  const edges = [['the arithmetic', 'beneath the promise'], ['the boards', 'the berths hold']]
  for (let i = 0; i < 2; i++) {
    const x1 = xs[i] + w + 8, x2 = xs[i + 1] - 18, ym = y + 69, c = (x1 + x2) / 2
    p.push('<line x1="' + x1 + '" y1="' + ym + '" x2="' + x2 + '" y2="' + ym + '" stroke="' + blue + '" stroke-width="1.6"/>')
    p.push('<polygon points="' + (x2 + 10) + ',' + ym + ' ' + x2 + ',' + (ym - 5) + ' ' + x2 + ',' + (ym + 5) + '" fill="' + blue + '"/>')
    p.push('<text x="' + c + '" y="' + (ym - 16) + '" ' + F + ' font-size="10" fill="' + sec + '" text-anchor="middle">' + edges[i][0] + '</text>')
    p.push('<text x="' + c + '" y="' + (ym + 24) + '" ' + F + ' font-size="10" fill="' + sec + '" text-anchor="middle">' + edges[i][1] + '</text>')
  }
  p.push('<line x1="937" y1="' + (y + h + 4) + '" x2="937" y2="244" stroke="' + blue + '" stroke-width="1.6"/>')
  p.push('<polygon points="937,252 932,244 942,244" fill="' + blue + '"/>')
  p.push('<text x="925" y="222" ' + F + ' font-size="10" fill="' + sec + '" text-anchor="end">the coupling</text>')
  p.push('<text x="925" y="238" ' + F + ' font-size="10" fill="' + sec + '" text-anchor="end">answers</text>')
  p.push('<rect x="36" y="252" width="1026" height="58" rx="9" fill="' + violet + '"/>')
  p.push('<text x="549" y="275" ' + F + ' font-size="12.5" fill="#ffffff" text-anchor="middle" font-weight="600">THE DOORSTEP · ch.3 Linked Lists — the coupling answers the fixed-capacity honesty</text>')
  p.push('<text x="549" y="296" ' + F + ' font-size="11.5" fill="#ffffff" text-anchor="middle">a coach that grows by re-coupling · inserts without shifting a full house · walks instead of computing</text>')
  p.push('<text x="36" y="338" ' + F + ' font-size="11.5" fill="' + mid + '">the register this unit paid: access O(1) · update O(1) · head insert O(n) · tail delete O(1) — the cost table drawn in full below</text>')
  return '<svg viewBox="0 0 1120 352" role="img" aria-label="Unit 2 as a concept map: three stations — the contiguous coach, the address arithmetic, the string boards — each carrying its pinned witnesses and its question, joined by three named edges to the linked-list doorstep of chapter 3, where the coupling answers the fixed-capacity honesty.">' + p.join('') + '</svg>'
}

export const blocks2Ra: Block[] = [
  { kind: 'heading', text: 'The Unit Recited' },
  { kind: 'para', text: 'Unit 2 asked one big question, in three moves. This review is the fourth move. Count it on your fingers. Three content seats plus this completion review make four lessons — the unit census. Seat 2.1, *Arrays: the Contiguous Contract*, walked the book’s first structure onto the table. Picture a coach with 72 berths. The berths are numbered 1..72. Each berth holds one roster record — a 4-byte PNR — per berth. The contract was named honestly, in three clauses. Clause one: **CONTIGUOUS**, so berth i+1 sits immediately after berth i in memory. Clause two: **FIXED CAPACITY**, so the 72 cells are declared at build time and the coach never grows mid-journey. Clause three: **CONSTANT-TIME ACCESS**, so berth i is computed, never searched — chapter 1’s $O(1)$ witness, made mechanical. The witnesses followed the clauses. Berth 37 sits at base + 4·(37−1) = base + 144. The adjacency is symmetric arithmetic — 23 berths forward from berth 37 to berth 60, 36 berths back to berth 1. And the **insert trap** charged the contract its fee: seating a walk-up at berth 5 of the full coach shifts berths 6..72, which is 72 − 5 = 67 shifts. The 73rd passenger is refused at the door. That is the whole unit in one paragraph. Take it slowly. Every number will come back below, with its own little walk.' },
  { kind: 'para', text: 'Seat 2.2, *The Address Arithmetic*, opened the machine level beneath the contract. Down there, memory is a numbered byte street. The 1D law locates any cell in one multiply and one add — $\\mathrm{LOC}(A[i]) = \\mathrm{base} + w \\cdot (i-1)$, with $w = 4$ bytes pinned — and on the 15-name roster it seats Indrayani, position 9, at base + 32. One multiply, one add. That is the whole machine trick. Next came the reservation grid $R[1..8][1..72]$ — 8 coaches × 72 berths. It holds 576 cells, 2,304 bytes. And here is the seat’s central honesty. Memory does not store a grid at all. It stores a line. A **dialect** — the folding rule that lays a grid onto the line — decides the fold. **Row-major** lays coach by coach. It seats berth (3,25) at element offset 72·(3−1) + (25−1) = 168, byte offset 672. **Column-major** lays berth by berth. It seats the very same berth at 8·(25−1) + (3−1) = 194, byte offset 776. The two maps disagree by 26 elements, 104 bytes, on one berth. The exam’s two formula families were walked on that same berth: 0-based (2,24) and 1-based (3,25) name the SAME cell at byte offset 672. Then the traps. The **w-trap** doubled the record to 8 bytes, and the grid to 4,608 bytes, without touching its 576 cells. The **bay extension** stacked 8 × 72 × 3 = 1,728 cells, with level 2 of coach 3 berth 25 at element offset 744.' },
  { kind: 'para', text: 'Seat 2.3, *Strings as Structures*, asked the one question a character array cannot dodge: where does the string end? The station-name board answered twice. Two ways to mark the end, and each way has its own price tag. The **NUL sentinel** — C’s answer — ends every string with a zero byte. So the byte census is always len + 1. The eight names Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan and Hadshi hold 8, 8, 7, 7, 7, 6, 9 and 6 characters. With the sentinel riding, they take 9, 9, 8, 8, 8, 7, 10 and 7 bytes — the sentinel always rides. The **length prefix** — Pascal’s answer — stores the length in a leading byte. It ties the sentinel on space for this board, and it wins the length access. The prefix reads Ghodegoan’s 9 in one. strlen on Ghodegoan walks 9 probes to find the NUL. The witnesses closed the census honestly. A NUL inside the payload truncates: a board holding Amba NUL vane reads as Amba, 4 characters — the census silently wrong. Fagane + Hadshi concatenate to 12 characters, 13 bytes null-terminated. A 16-slot board holds Ghodegoan at 10 of 16 slots, but a concatenation needing 20 slots overflows it. And the roster’s longest name, Indrayani, takes 9 characters and 10 bytes with the sentinel riding.' },
  { kind: 'para', text: 'The unit is examinable, and its register is standing. GATE CSE Section 4, *Programming and Data Structures*, names arrays, address arithmetic and string walks among its permanent families. The address trace and the formula census are the exam’s two honest forms. The complexity identification rides behind them. Unit 1 opened that register with the probe walks and the ADT contract. This unit paid the register’s first rows. Access is $O(1)$. Update is $O(1)$. Head insert is $O(n)$, with the 67-shift witness. Tail delete is $O(1)$. If the review has one exam-facing promise, it is this. By the weekend you can compute any berth’s address in either dialect, cold. You can count any insert’s shifts. You can census any string board. And you can do it all with the coach, the grid and the board in your head, rather than on your screen. That promise is the goal of this review. Keep score as you read.' },
  { kind: 'callout', tone: 'insight', title: 'The unit in one sentence', text: 'The array is a promise about addresses, and every promise has a price. Contiguity buys the arithmetic: any cell is computed in one multiply and one add, first berth or last. And contiguity charges fees: the shifting, the refusal, and the end-marker discipline. Or in one line: the array computes where other structures must walk, and it pays for that every time the data must move. The string is the same promise in miniature. It is an array of characters, plus a policy for where the ending is kept. Read the sentence twice. Once for the promise, once for the price.' },
  { kind: 'para', text: 'How does this review work? Five moves, in the order the unit taught them. First, the world is recited whole. Then every number which follows has an address, not a footnote. Second, the concept map is walked edge by edge — three stations, three named edges, and each edge is a question. Third, every pinned witness is re-run, not merely named. The offsets are recomputed. The shifts are recounted. The byte boards are re-censused. Fourth, the craft census drills the three standing exam forms on a fresh berth no seat has walked — and lays out the week plan. Fifth, the doorstep: chapter 3, *Linked Lists*, where the coupling answers the fixed-capacity honesty this unit kept refusing to hide. Read with a pencil. A review is a re-run, or it is nothing.' },
  { kind: 'heading', text: 'The World, Recited Whole' },
  { kind: 'para', text: 'Let me show you our world once more. The Amba Valley Railway is a narrow-gauge heritage line in the Sahyadri foothills, and it is ours. It has eight stations — Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan and Hadshi. A morning service departs Ambavane at 8:05. It carries fifteen passengers on its roster, and each passenger holds a five-digit PNR. Chapter 1 walked that roster as a ledger of probes. This unit gave every record an address. The service’s rake carries eight coaches, C1 through C8. Each is a 72-berth coach, with berths numbered 1..72 and one 4-byte PNR record per berth. Beneath the rake sits the reservation grid — 8 coaches × 72 berths = 576 cells, 2,304 bytes. Above the platforms hangs the station-name board, and its eight names are the string world’s whole cast. Four structures carry the unit: the coach, the grid, the board and the roster. Say the station names out loud once. They will feel like old friends by the weekend.' },
  { kind: 'para', text: 'Why this world, again? Because every number in the unit is a measurement on it. And every measurement is re-derivable by hand. Seventy-two berths is a census you can check cell by cell in under a minute. 576 cells and 2,304 bytes is one multiplication. The eight-name board is short enough to census aloud. The discipline is the study-never-reproduce law. The books whose arcs this unit absorbed — Skiena’s structure trade-offs, CS:APP’s machine-level arrays, the web register’s formula census — are cited as sources and walked on our own railway, never copied. So the reviews of this book re-run witnesses on the coach, the grid, the board and the roster every time. The same four structures, again and again, until the world itself becomes the mnemonic. Small world, honest numbers. That is the trick.' },
  { kind: 'para', text: 'The world is chapter 1’s world, carried whole — and now priced as memory. The 15-roster that chapter 1’s probe walks searched? It is the same roster the 1D law now seats at base + 32 for Indrayani. The berth arithmetic that stood quietly under chapter 1’s $O(1)$ promise is now the contract’s first clause, written in bytes. And the cost table chapter 1 previewed has its first real rows, priced on a structure that exists. The cross-references stand as before. The Mathematics shelf’s Discrete Mathematics owns the matrix theory the grid gestures at — cross-referenced, never duplicated. The Algorithms book owns the sorting families that ride on arrays. The C Programming and Java books own their language-level string libraries; this book owns the structures beneath them. And the machine-level view — memory as bytes, locality named honestly and lightly — is the CS:APP ground this unit stands on. The census below is the whole cast, with every pinned number attached. Recite it until the platform feels familiar.' },
  { kind: 'table', caption: 'The world census — four structures, every row a pinned witness the review will re-run.', head: ['the world object', 'the census', 'the pinned witness it carries'], rows: [
    ['the coach', '72 berths · 4 bytes each', 'berth 37 at base + 144 · berth 72 at base + 284'],
    ['the rake’s coaches', 'C1–C8', 'the 8 × 72 reservation grid beneath the rake'],
    ['the reservation grid', '576 cells · 2,304 bytes', 'berth (3,25) at 168 row-major vs 194 column-major'],
    ['the bay levels', '3 levels per coach · 1,728 cells', 'level 2 of coach 3 berth 25 at element offset 744'],
    ['the station board', '8 names · 9/9/8/8/8/7/10/7 bytes', 'Ghodegoan 9 characters · the NUL sentinel always rides'],
    ['the roster', '15 records · 4 bytes each', 'Indrayani at position 9, at base + 32'],
  ] },
  { kind: 'para', text: 'Notice what the census table quietly says. The four structures are one structure. The roster is a one-dimensional array of 15 cells. The coach is a one-dimensional array of 72 cells. The grid is the coach array repeated eight times, then laid onto one line by a dialect. The board is an array of characters per name, with a policy for the end. The same law prices all four: base, plus four bytes per cell walked. And that law is the unit’s true subject. When the witnesses are re-run below, watch how often the same subtraction, 4·(i−1), does all the work. The variety is in the worlds, not in the arithmetic. One law, four costumes. That is a small thing to hold in your head, and it prices everything in the unit.' },
  { kind: 'example',
    title: 'Illustration 1. Re-walk the contract whole',
    steps: [
      'Take the 72-berth coach and the 1D law with $w = 4$: $\\mathrm{LOC}(\\text{berth } i) = \\mathrm{base} + 4 \\cdot (i-1)$.',
      'So, berth 37 sits at base + 4·(37−1) = base + 4 × 36 = base + 144. That is thirty-six berths walked, four bytes each, from the first cell.',
      'Now, the position-blind honesty. Berth 1 sits at base + 4·0 = base + 0. Berth 72 sits at base + 4·71 = base + 284. And both cost exactly one probe, because the arithmetic computes and never walks.',
      'Check the charge side of the same contract. Seat a walk-up at berth 5 of the full coach, and berths 6..72 must shift — 72 − 5 = 67 moves. The 73rd passenger is refused outright. But cancel berth 72 instead, and nothing moves at all: the one-cheap-seat case.',
      'Hence the contract whole. Contiguity buys the arithmetic: base + 0, base + 144, base + 284 — all computed. It charges the shift: 67 moves for one head-seat. And it refuses to grow: the 73rd turned away. That is the cost census $O(1)$ · $O(1)$ · $O(n)$ · $O(1)$, re-walked in one move.',
    ],
    answer: 'The contract re-walked: berth 37 at base + 144, berth 72 at base + 284, one probe each. A head-seat costs 67 shifts. The 73rd passenger is refused. Contiguity buys the arithmetic and charges the shift.' },
  { kind: 'para', text: 'The unit is one argument, and the map below is that argument in a single frame. Three stations, joined by three named edges. Each station carries its question and its pinned witnesses. The stations are the contract, the arithmetic and the bytes. In plain words: what the array promises, how memory keeps the promise, and what the cells hold. The edges name the dependencies. The arithmetic sits beneath the promise. The boards are what the berths hold. And the coupling waits at the doorstep, to answer what the contract cannot. Keep the frame within reach while you audit yourself. The next section walks each edge slowly. The one after re-runs every witness. And the craft census drills the lot. If you can draw the frame from memory, the unit is yours.' },
  { kind: 'figure', caption: 'Unit 2 as a concept map: three stations — the contiguous coach, the address arithmetic, the string boards — each carrying its question and its pinned witnesses (144 and the 67-shift; 168 vs 194 and the 104-byte disagreement; Ghodegoan 9 + NUL = 10 and Fagane + Hadshi = 13 bytes), joined by named edges to the chapter 3 doorstep, where the coupling answers the fixed-capacity honesty.', svg: ds2RConceptMapSvg() },
  { kind: 'para', text: 'Read the frame left to right, and the unit’s questions hang off its stations. What does contiguity buy and charge? The arithmetic sits on one side of the ledger. The 67-shift sits on the other. How does memory map the grid? Two dialects, 104 bytes apart on a single berth. Where does the string end? At a sentinel or a prefix — and the two answers price their lengths differently, $O(n)$ against $O(1)$. A fourth question is already waiting off the frame’s right edge, at the violet bar. What grows? Chapter 3’s coupling is its named answer. Four questions. Three on the map, one at the violet bar. The next section walks the map edge by edge, question by question.' },
]

function ds2RCostTableSvg(): string {
  const ink = '#1e293b', mid = '#334155', sec = '#64748b', light = '#94a3b8',
    panel = '#e2e8f0', green = '#059669', violet = '#7c3aed', warning = '#dc2626'
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const p: string[] = []
  p.push('<text x="36" y="26" ' + F + ' font-size="13" fill="' + ink + '" font-weight="600">The unit’s cost table — four operations priced on the 72-berth coach</text>')
  p.push('<text x="36" y="45" ' + F + ' font-size="11.5" fill="' + sec + '">the O(1) prices in emerald · the O(n) shift in red · every witness a pinned number</text>')
  p.push('<text x="36" y="66" ' + F + ' font-size="11" fill="' + sec + '" font-weight="600">operation</text>')
  p.push('<text x="575" y="66" ' + F + ' font-size="11" fill="' + sec + '" font-weight="600" text-anchor="middle">price</text>')
  p.push('<text x="660" y="66" ' + F + ' font-size="11" fill="' + sec + '" font-weight="600">the pinned witness</text>')
  p.push('<line x1="36" y1="76" x2="1004" y2="76" stroke="' + light + '" stroke-width="1"/>')
  const rows = [
    { op: 'access(i) — read berth i', sub: 'any berth, one probe', price: 'O(1)', cheap: true, w1: 'berth 37 → base + 144 · berth 72 → base + 284', w2: 'computed, never walked' },
    { op: 'update(i, x) — swap the passenger', sub: 'in place, no shifts', price: 'O(1)', cheap: true, w1: 'berth 40’s record overwritten', w2: 'zero shifts — re-seated, not moved' },
    { op: 'insert at berth 5, coach full', sub: 'the shift ripples tailward', price: 'O(n)', cheap: false, w1: '67 shifts (72 − 5) · berths 6..72 move', w2: 'the 73rd passenger refused' },
    { op: 'delete at berth 72 — the tail', sub: 'the one-cheap-seat case', price: 'O(1)', cheap: true, w1: 'the last berth empties', w2: 'zero shifts' },
  ]
  for (let r = 0; r < 4; r++) {
    const y = 90 + r * 46, row = rows[r], col = row.cheap ? green : warning
    p.push('<text x="36" y="' + (y + 19) + '" ' + F + ' font-size="12.5" fill="' + ink + '" font-weight="600">' + row.op + '</text>')
    p.push('<text x="36" y="' + (y + 35) + '" ' + F + ' font-size="10.5" fill="' + sec + '">' + row.sub + '</text>')
    p.push('<rect x="520" y="' + (y + 8) + '" width="110" height="26" rx="13" fill="' + col + '"/>')
    p.push('<text x="575" y="' + (y + 25) + '" ' + F + ' font-size="12.5" fill="#ffffff" text-anchor="middle" font-weight="600">' + row.price + '</text>')
    p.push('<text x="660" y="' + (y + 19) + '" ' + F + ' font-size="11" fill="' + mid + '">' + row.w1 + '</text>')
    p.push('<text x="660" y="' + (y + 35) + '" ' + F + ' font-size="10.5" fill="' + sec + '">' + row.w2 + '</text>')
    if (r < 3) p.push('<line x1="36" y1="' + (y + 46) + '" x2="1004" y2="' + (y + 46) + '" stroke="' + panel + '" stroke-width="1"/>')
  }
  p.push('<rect x="36" y="284" width="968" height="46" rx="7" fill="' + panel + '" stroke="' + violet + '" stroke-width="1.3"/>')
  p.push('<text x="52" y="303" ' + F + ' font-size="11" fill="' + ink + '">the boards priced alongside: sentinel length O(n) — strlen walks 9 probes on Ghodegoan · prefix length O(1) — the 9 reads in one</text>')
  p.push('<text x="52" y="320" ' + F + ' font-size="11" fill="' + mid + '">the two verdicts: the prefix buys the O(1) length and the safe concat accounting · the sentinel ties on space here, pays the walk, cannot hold a NUL</text>')
  p.push('<text x="36" y="348" ' + F + ' font-size="11" fill="' + sec + '">the trade named once: contiguity buys the arithmetic and charges the shifting — every row above is that one sentence priced.</text>')
  return '<svg viewBox="0 0 1040 360" role="img" aria-label="The unit’s cost table: four operations priced on the 72-berth coach — access O(1) with berths 37 and 72 as witnesses, update O(1) with berth 40, head insert O(n) with the 67-shift and the refused 73rd passenger, tail delete O(1) with berth 72 — with the string-board prices alongside: sentinel length O(n) at 9 probes on Ghodegoan, prefix length O(1).">' + p.join('') + '</svg>'
}

export const blocks2Rb: Block[] = [
  { kind: 'heading', text: 'The Concept Map, Edge by Edge' },
  { kind: 'para', text: 'A concept map earns its keep only if its edges carry questions. Otherwise it is furniture. The unit’s map has three stations and three named edges. And each station asks one question. You should be able to answer it standing up, without notes, before you call the unit finished. The table recites the three stations, their questions, and the witnesses that answer them. The paragraphs after walk them one at a time, slowly enough to audit. Can you answer each question standing up? Try it after the walk below.' },
  { kind: 'table', caption: 'The three stations of the unit’s concept map, each with its question and the pinned witness that answers it.', head: ['the station', 'the question it asks', 'the pinned witness that answers'], rows: [
    ['1 · the contract — contiguous, fixed capacity', 'what does contiguity buy and charge?', 'buys: berth 37 at base + 144, berth 72 at base + 284, both one probe · charges: the 67-shift, the 73rd refused'],
    ['2 · the arithmetic — base + w·(i−1), the dialects', 'how does memory map the grid?', 'row-major (3,25) → 168 elements · column-major → 194 · 26 elements, 104 bytes apart'],
    ['3 · the bytes — the sentinel vs the prefix', 'where does the string end?', 'the census 9/9/8/8/8/7/10/7 bytes · Ghodegoan 9 + NUL = 10 · Fagane + Hadshi 13 bytes'],
  ] },
  { kind: 'para', text: 'Edge one — the contract. Its question: what does contiguity buy and charge? What it buys is the arithmetic. Berth i+1 sits immediately after berth i, so the whole coach is one address computation. Berth 37 is 36 cells — 144 bytes — past the base. The answer arrives in one multiply and one add, never a walk. And the purchase is position-blind. Berth 1 at base + 0 and berth 72 at base + 284 cost the same single probe. That is the whole meaning of $O(1)$: work that does not grow. What it charges is movement. A head-seat in a full house ripples 67 berths tailward. A 73rd passenger meets a closed door, because 72 was declared at build time. The two halves are not separable. The same contiguity that makes berth 37 computable makes berth 5 expensive. And the honest name for that coupling is the cost table, drawn in full at the end of this section. That is the honest ledger. One side is cheap. One side is dear.' },
  { kind: 'para', text: 'Edge two — the arithmetic. Its question: how does memory map the grid? Memory is a line of bytes. The reservation grid is two-dimensional. A dialect decides the fold. Row-major lays coach after coach — berth (3,25) at element offset 168. Column-major lays berth after berth — the same cell at 194. The two dialects disagree on that one berth by 26 elements, 104 bytes. And by different amounts on almost every other. The arithmetic’s honesty has three named traps. The dialect trap: never mix a 0-based index into a 1-based formula. 0-based (2,24) and 1-based (3,25) name the same berth at byte offset 672 — but (2,24) fed to the 1-based formula names somewhere else entirely. The w-trap: the element size is the formula’s silent partner. Records at 8 bytes keep the 576 cells but double the grid to 4,608 bytes. And the bay extension folds a third dimension — 1,728 cells, level 2 of coach 3 berth 25 at element offset 744 — the same law, one dimension up. The grid is a matrix, and the matrix theory lives in the Mathematics shelf’s Discrete Mathematics, cross-referenced. What this unit owns is the storage order and its price. One more honesty, named lightly. Row-major keeps a coach’s berths adjacent, so a machine that walks rows walks kindly. The deep cache story is the computer-organisation book’s, not ours. And a small comfort: the traps are not there to scare you. They are there to be named. A named trap cannot surprise you.' },
  { kind: 'para', text: 'Edge three — the bytes. Its question: where does the string end? A string is an array of characters, and its length is not stored in the array. So the ending must be marked somewhere. The two classic answers price differently. The sentinel marks the end inside the data. A NUL byte rides after every name, the census is len + 1, and finding the length is a walk — strlen on Ghodegoan reads 9 cells before the NUL answers. The prefix marks the end before the data. A leading byte holds the length, read in one. On this board the two answers tie on space — 9 bytes for Bhorgiri either way — and differ on everything else. On the length access: $O(n)$ against $O(1)$. On the payload: an embedded NUL truncates a sentinel string to Amba at 4 characters, while a prefix string has no forbidden byte. On the concatenation: the prefix knows its room before it builds — the 16-slot board refuses the 20-slot demand up front. The trade-off table is recited whole in the witnesses below. Two policies, one question. Hold that little shape in your head.' },
  { kind: 'formula', name: 'The 1D law, recited', latex: '\\mathrm{LOC}(A[i]) = \\mathrm{base} + w \\cdot (i-1)', note: 'With $w = 4$ bytes pinned. Berth 37 sits at base + 144, berth 72 at base + 284, and roster position 9 (Indrayani) at base + 32.' },
  { kind: 'formula', name: 'The row-major law, recited', latex: '\\mathrm{LOC}(R[i][j]) = \\mathrm{base} + w \\cdot \\big(72 \\cdot (i-1) + (j-1)\\big)', note: 'Coach by coach, 1-based, on $R[1..8][1..72]$. Berth (3,25) sits at element offset 168, byte offset 672.' },
  { kind: 'formula', name: 'The column-major law, recited', latex: '\\mathrm{LOC}(R[i][j]) = \\mathrm{base} + w \\cdot \\big(8 \\cdot (j-1) + (i-1)\\big)', note: 'Berth by berth, 1-based. The same berth (3,25) sits at element offset 194, byte offset 776 — exactly 104 bytes from its row-major address.' },
  { kind: 'formula', name: 'The bay extension, recited', latex: '\\mathrm{LOC}(R[k][i][j]) = \\mathrm{base} + w \\cdot \\big(576 \\cdot (k-1) + 72 \\cdot (i-1) + (j-1)\\big)', note: 'The 3D walk. Level 2 of coach 3 berth 25 sits at $1 \\cdot 576 + 168 = 744$ elements from base.' },
  { kind: 'heading', text: 'The Witnesses Re-Run' },
  { kind: 'para', text: 'A witness re-run is not a summary. It is the number performed again, on the world, aloud. The unit’s witnesses come in three tranches. The contract’s witnesses live on the coach. The arithmetic’s live on the grid. The bytes’ live on the board. Take them in order, pencil in hand. Treat any witness you cannot re-derive as a debt. The week plan in the craft census is where such debts get paid. Nothing below is new. Everything below is re-run — and that is the review’s whole method. Ready? Take the pencil.' },
  { kind: 'para', text: 'Tranche one: the coach. The offset ledger re-prices the landmark berths, one subtraction each. The law does the same work at every row. That is the position-blind honesty, drawn as a table.' },
  { kind: 'table', caption: 'The offset ledger re-run — the 1D law with w = 4 on the coach and the roster.', head: ['the cell', 'the law', 'the offset'], rows: [
    ['berth 1 — the first cell', 'base + 4·(1−1)', 'base + 0'],
    ['berth 37 — the contract witness', 'base + 4·36', 'base + 144'],
    ['berth 40 — the update witness', 'base + 4·39', 'base + 156'],
    ['berth 72 — the tail', 'base + 4·71', 'base + 284'],
    ['roster position 9 — Indrayani', 'base + 4·8', 'base + 32'],
  ] },
  { kind: 'para', text: 'The adjacency witnesses ride the same ledger. Berth 37 to berth 60 is 60 − 37 = 23 berths forward. Berth 37 to berth 1 is 37 − 1 = 36 berths back. Contiguity is symmetric arithmetic. Both directions are one subtraction. And neither walk ever touches the cells in between. Priced in bytes, the two hops are 23 × 4 = 92 bytes forward and 36 × 4 = 144 bytes back. Notice: the backward figure is exactly the offset that seats berth 37 at base + 144 from berth 1. The adjacency law and the offset law are one law wearing two uniforms. The insert trap and its two quiet siblings complete the tranche.' },
  { kind: 'derivation',
    title: 'The insert trap, re-run',
    statement: 'A full 72-berth coach gets a walk-up passenger who must sit at berth 5. Count the shifts. Then name what happens to the 73rd passenger.',
    steps: [
      { label: 'Open the coach', formula: 'n = 72, \\text{ full}', explanation: 'The coach declared 72 berths at build time. Every berth is taken. The fixed-capacity contract has no spare cell.' },
      { label: 'Insert at berth 5', formula: 'i = 5', explanation: 'The newcomer must occupy berth 5. So every passenger from berth 6 to berth 72 must move one cell toward the tail. That is what opens the seat.' },
      { label: 'Count the shift', formula: '72 - 5 = 67', explanation: 'Berths 6..72 is 67 berths. Each one shifts a cell. The contiguous contract charges the full tail for one head-seat.' },
      { label: 'The 73rd passenger', formula: '72 \\text{ stays } 72', explanation: 'The coach cannot grow mid-journey. The 73rd passenger is refused at the door. That is the full-coach honesty.' },
    ],
    result: '67 shifts and one refusal. Inserting at berth 5 of a full coach moves berths 6..72 and turns the 73rd passenger away: the price $O(n)$, named in witnesses.' },
  { kind: 'para', text: 'The two cheap siblings deserve their re-run too, because the exam loves the contrast. Cancel berth 72 — the tail — and the last berth simply empties. Zero shifts. That is the one-cheap-seat case, priced $O(1)$. Swap the passenger at berth 40 — the in-place update — and one record at base + 156 is overwritten. Zero shifts again. The record is re-seated exactly where it sat. Here is the pattern to carry forward. The arithmetic is free. Movement is expensive. Growth is impossible. Three facts, one contract.' },
  { kind: 'para', text: 'Tranche two: the grid. The reservation grid $R[1..8][1..72]$ holds 8 × 72 = 576 cells. At 4 bytes a record, the whole grid is 2,304 bytes. One contiguous run, however it is folded. The probe census re-priced the chapter 1 register on it. Berth (3,25) row-major sits 168 elements — 672 bytes — from base. The arithmetic computes that in one. Walking it cell by cell would cost the walk: all 168 reads. That is exactly the trade the contract names. The two dialects are re-walked side by side on the same berth, then compared.' },
  { kind: 'derivation',
    title: 'Row-major, re-run on (3,25)',
    statement: 'The reservation grid is stored row-major. Base sits at the first cell, and $w = 4$. Compute berth (coach 3, berth 25).',
    steps: [
      { label: 'Name the dialect', explanation: 'Row-major lays the grid coach by coach. First all 72 berths of coach 1, then all 72 of coach 2, and so on. C1’s street, then C2’s.' },
      { label: 'Skip the earlier coaches', formula: '72 \\cdot (3-1) = 144', explanation: 'Two whole coaches precede coach 3 in the row-major line. That is 2 × 72 = 144 cells already passed.' },
      { label: 'Walk into the coach', formula: '144 + (25-1) = 168', explanation: 'Berth 25 is the 24th cell of coach 3’s run. Element offset 168 from base.' },
      { label: 'Price the bytes', formula: '168 \\times 4 = 672', explanation: 'Each cell holds a 4-byte PNR record. So the byte offset is 672 — one multiply and two adds, never a walk.' },
    ],
    result: 'Row-major, berth (3,25) sits at element offset 168 — byte offset 672 from base.' },
  { kind: 'derivation',
    title: 'Column-major, re-run on the same berth',
    statement: 'The same grid, the same berth — but stored column-major. Compute (3,25) again. Then measure the disagreement.',
    steps: [
      { label: 'Name the dialect', explanation: 'Column-major lays the grid berth by berth. First berth 1 of all eight coaches, then berth 2, and so on. The berth columns, laid end to end.' },
      { label: 'Skip the earlier berths', formula: '8 \\cdot (25-1) = 192', explanation: 'Twenty-four berth-columns precede berth 25 in the column-major line. That is 24 × 8 = 192 cells already passed.' },
      { label: 'Walk into the column', formula: '192 + (3-1) = 194', explanation: 'Coach 3 is the third entry in berth 25’s column. Element offset 194 from base.' },
      { label: 'Price and compare', formula: '194 \\times 4 = 776', explanation: 'Byte offset 776. Against row-major’s 672, the two dialects disagree by 26 elements, 104 bytes, on this single berth.' },
    ],
    result: 'Column-major, the same berth (3,25) sits at element offset 194 — byte offset 776, exactly 104 bytes from its row-major address.' },
  { kind: 'para', text: 'The corner witnesses bracket both walks. Berth (1,1) is the base in both dialects — zero coaches and zero berths walked either way. Berth (8,72) is the last element of the row-major line, at offset 575. All 576 cells accounted. The dialect trap re-runs on the same stage. The 0-based formula computes base + 4·(72·i + j). 0-based (2,24) lands at 72·2 + 24 = 168 elements, byte offset 672. That is the identical cell the 1-based formula names for (3,25), through 72·(3−1) + (25−1) = 168. Two counting conventions, one berth, 672 bytes. But feed (2,24) carelessly into the 1-based formula, and the arithmetic dutifully computes 72·1 + 23 = 95. A different cell entirely. That is why the trace discipline always names the counting convention first.' },
  { kind: 'table', caption: 'The two dialects on one berth — the disagreement drawn in both units.', head: ['the dialect', 'the formula on (3,25)', 'element offset', 'byte offset'], rows: [
    ['row-major — coach by coach', '72·(3−1) + (25−1)', '168', '672'],
    ['column-major — berth by berth', '8·(25−1) + (3−1)', '194', '776'],
    ['the disagreement', '194 − 168 = 26 elements', '26', '104'],
  ] },
  { kind: 'para', text: 'The w-trap and the bay extension close the tranche. Double the record to $w = 8$, and the cell census does not move. Still 576 cells. But the byte census doubles to 4,608. The element size is the formula’s silent partner. Every byte answer in the ledger above silently multiplied by it. Stack the bays three levels high, and the census triples its dimensions, not its law. 8 × 72 × 3 = 1,728 cells. Level 2 of coach 3 berth 25 sits one full level of 576 cells past the grid’s base row, at 1·576 + 168 = 744 elements. The same two moves, one dimension up. Skip the slabs, then walk within the slab. Two moves each time: skip the slab, then walk inside it.' },
  { kind: 'para', text: 'Tranche three: the board. The station-name census re-counts every name with the sentinel riding. The byte column is the character column plus one, all the way down. The NUL always rides.' },
  { kind: 'table', caption: 'The station-name board, re-censused — characters, then bytes null-terminated (len + 1).', head: ['the station', 'characters', 'bytes null-terminated'], rows: [
    ['Ambavane', '8', '9'],
    ['Bhorgiri', '8', '9'],
    ['Cheladi', '7', '8'],
    ['Dhamane', '7', '8'],
    ['Ekveera', '7', '8'],
    ['Fagane', '6', '7'],
    ['Ghodegoan', '9', '10'],
    ['Hadshi', '6', '7'],
  ] },
  { kind: 'para', text: 'The board’s witnesses re-run in one breath. The length census: strlen on Ghodegoan walks 9 probes to find the NUL — $O(n)$. A board with no sentinel at all over-reads until it happens on some zero byte. The sentinel’s absence is the only evidence the walk has. The prefix on the same board: the leading byte reads the 9 in one — $O(1)$ — at the same byte count, len + 1. So space ties here. Only the accesses differ. The sentinel honesty: a board holding Amba NUL vane reads as Amba — 4 characters, though 9 cells are occupied. The census is silently wrong. And the embedded-NUL restriction is named: the sentinel cannot hold in its payload the very byte it uses as its mark. The comparison honesty: equality walks both strings to the FIRST difference. Bhorgiri against Bhorgiri agrees everywhere. Bhorgiri against a one-typo copy stops at the 8th byte. And the roster census: the longest passenger name, Indrayani, is 9 characters — 10 bytes with the sentinel riding. Exactly Ghodegoan’s arithmetic, on a different board. Each sentence above is a walk you can repeat with a finger on the board.' },
  { kind: 'derivation',
    title: 'Fagane + Hadshi, re-run',
    statement: 'Concatenate the two shortest station names on a null-terminated board. Then ask a 16-slot board holding Ghodegoan to hold two such names.',
    steps: [
      { label: 'Take the names', formula: '6 + 6 = 12', explanation: 'Fagane holds 6 characters. Hadshi holds 6. Together that is 12 characters of payload.' },
      { label: 'Add the sentinel', formula: '12 + 1 = 13', explanation: 'The NUL rides once, at the end of the pair. So 13 bytes null-terminated.' },
      { label: 'Check the capacity honesty', formula: '10 + 10 = 20 > 16', explanation: 'A 16-slot board holds Ghodegoan at 10 of 16 slots. But two such names demand 20 slots against 16 declared. The concatenation overflows.' },
      { label: 'Name the class', formula: 'O(n)', explanation: 'The copy reads every character of both names once. That is linear work in the payload copied. And the overflow verdict arrives only after the counting is done.' },
    ],
    result: 'Fagane + Hadshi: 12 characters, 13 bytes null-terminated. And the 20-slot demand overflows a 16-slot board.' },
  { kind: 'para', text: 'The two verdicts, recited whole, close the board. The prefix wins the $O(1)$ length and the safe concat accounting. It knows its room before it builds. But it pays a byte per string for the privilege. The sentinel saves that byte on ASCII boards and ties the prefix on space here. Yet it costs the $O(n)$ walk for every length question. And it cannot hold a NUL in its payload. Neither verdict is a winner. The trade-off is priced, and the engineer buys the pair of prices that fits the board at hand. The language libraries that chose between them — C’s sentinel, Pascal’s prefix — are the C Programming and Java books’ territory. This book owns the structure underneath. And that structure is now recited. No winners here. Only prices.' },
  { kind: 'para', text: 'The cost table gathers the whole re-run into the chapter’s four priced rows, with the string boards priced alongside. Three of the four rows ride the arithmetic. One row rides the shift. And the exam’s eye goes straight to the one red cell. That asymmetry is the unit’s argument in a single picture. Read it once as a table. Then read it once as a sentence. Contiguity buys the arithmetic and charges the shifting. The picture and the sentence say the same thing.' },
  { kind: 'figure', caption: 'The unit’s cost table: four operations priced on the 72-berth coach — access $O(1)$ (berth 37 at base + 144, berth 72 at base + 284), update $O(1)$ (berth 40, zero shifts), head insert $O(n)$ (the 67-shift, the 73rd refused), tail delete $O(1)$ (berth 72, zero shifts) — with the string boards priced alongside: sentinel length $O(n)$ at 9 probes on Ghodegoan, prefix length $O(1)$.', svg: ds2RCostTableSvg() },
  { kind: 'terms', items: [
    { term: 'contiguity', def: 'The promise that cell i+1 sits immediately after cell i in memory. The whole address arithmetic stands on this one fact.' },
    { term: 'fixed capacity', def: 'The 72 berths are declared at build time and never grow. The 73rd passenger is refused at the door.' },
    { term: 'address arithmetic', def: 'Computing a cell’s address instead of searching for it: $\\mathrm{LOC}(A[i]) = \\mathrm{base} + w \\cdot (i-1)$ — one multiply and one add.' },
    { term: 'row-major', def: 'The grid laid onto the line coach by coach. Berth (3,25) lands at element offset 168, byte offset 672.' },
    { term: 'column-major', def: 'The grid laid onto the line berth by berth. The same berth lands at element offset 194, byte offset 776 — 104 bytes away.' },
    { term: 'the w-trap', def: 'The element size is the formula’s silent partner. 576 cells at 8 bytes each double the grid to 4,608 bytes, without moving a single cell.' },
    { term: 'sentinel', def: 'The NUL byte that ends a string inside the data. The census is len + 1, and finding the length is an $O(n)$ walk.' },
    { term: 'length prefix', def: 'The leading byte that stores the length up front. It reads in one, $O(1)$, at the price of a byte per string.' },
    { term: 'the insert trap', def: 'One head-seat in a full coach costs 67 shifts. That is contiguity’s charge for making room in the middle of a line.' },
    { term: 'the cost table', def: 'Operations priced by growth class on the contract-plus-implementation pair. It is the honest difference between futures.' },
  ] },
  { kind: 'para', text: 'That is the whole re-run. Three tranches. Every pinned number performed again. The ledger subtracted. The shifts recounted. Both dialects walked on the one berth. The board re-censused byte by byte. Now ask yourself: does any witness above still feel like a fact to memorise, rather than a walk you can repeat? Then that witness is your study debt. The week plan two sections ahead is the schedule for paying it. Nothing in the unit is beyond re-derivation from the coach, the grid, the board and the roster. Which was the point of keeping the world small and our own. A number you can re-derive is a number you own.' },
]

function ds2RAddressDrillSvg(): string {
  const ink = '#1e293b', mid = '#334155', sec = '#64748b', light = '#94a3b8',
    panel = '#e2e8f0', blue = '#2563eb', green = '#059669', violet = '#7c3aed',
    warning = '#dc2626'
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const p: string[] = []
  p.push('<text x="16" y="24" ' + F + ' font-size="13" fill="' + ink + '" font-weight="600">The fresh drill — berth (coach 5, berth 40), walked in both dialects</text>')
  p.push('<text x="16" y="43" ' + F + ' font-size="11.5" fill="' + sec + '">the same berth · the same base · w = 4 bytes · two maps, two addresses</text>')
  const lane = (label: string, col: string, y: number, chips: string[][]) => {
    p.push('<text x="16" y="' + (y - 40) + '" ' + F + ' font-size="11.5" fill="' + col + '" font-weight="600">' + label + '</text>')
    for (let i = 0; i < 4; i++) {
      const x = 16 + i * 240, cx = x + 110
      p.push('<circle cx="' + cx + '" cy="' + (y - 16) + '" r="11" fill="' + panel + '" stroke="' + col + '" stroke-width="1.6"/>')
      p.push('<text x="' + cx + '" y="' + (y - 11.5) + '" ' + F + ' font-size="11" fill="' + ink + '" text-anchor="middle" font-weight="600">' + (i + 1) + '</text>')
      p.push('<rect x="' + x + '" y="' + y + '" width="220" height="56" rx="7" fill="' + col + '" opacity="0.07"/>')
      p.push('<rect x="' + x + '" y="' + y + '" width="220" height="56" rx="7" fill="none" stroke="' + col + '" stroke-width="1.3"/>')
      p.push('<text x="' + cx + '" y="' + (y + 20) + '" ' + F + ' font-size="10.5" fill="' + sec + '" text-anchor="middle">' + chips[i][0] + '</text>')
      p.push('<text x="' + cx + '" y="' + (y + 41) + '" ' + F + ' font-size="12.5" fill="' + ink + '" text-anchor="middle" font-weight="600">' + chips[i][1] + '</text>')
      if (i < 3) {
        p.push('<line x1="' + (x + 222) + '" y1="' + (y + 28) + '" x2="' + (x + 231) + '" y2="' + (y + 28) + '" stroke="' + col + '" stroke-width="1.4"/>')
        p.push('<polygon points="' + (x + 240) + ',' + (y + 28) + ' ' + (x + 231) + ',' + (y + 23.5) + ' ' + (x + 231) + ',' + (y + 32.5) + '" fill="' + col + '"/>')
      }
    }
  }
  lane('ROW-MAJOR · coach by coach — the coaches laid end to end', blue, 112, [
    ['the berth', 'coach 5, berth 40'],
    ['0-based (4, 39)', '72·4 + 39'],
    ['element offset', '288 + 39 = 327'],
    ['byte address', '327 × 4 = 1,308'],
  ])
  lane('COLUMN-MAJOR · berth by berth — the berth columns laid end to end', violet, 244, [
    ['the same berth', 'coach 5, berth 40'],
    ['0-based (4, 39)', '8·39 + 4'],
    ['element offset', '312 + 4 = 316'],
    ['byte address', '316 × 4 = 1,264'],
  ])
  p.push('<rect x="16" y="322" width="968" height="52" rx="7" fill="' + warning + '" opacity="0.10"/>')
  p.push('<rect x="16" y="322" width="968" height="52" rx="7" fill="none" stroke="' + warning + '" stroke-width="1.4"/>')
  p.push('<text x="500" y="344" ' + F + ' font-size="12.5" fill="' + ink + '" text-anchor="middle" font-weight="600">the disagreement: 327 − 316 = 11 elements · 11 × 4 = 44 bytes — the same berth, two maps</text>')
  p.push('<text x="500" y="362" ' + F + ' font-size="11" fill="' + mid + '" text-anchor="middle">row-major seats the berth 44 bytes further along the street — the dialect trap drawn in one number</text>')
  p.push('<text x="16" y="388" ' + F + ' font-size="11" fill="' + sec + '">the trace discipline: name the base, the dialect, w and the counting convention — then compute, never guess</text>')
  return '<svg viewBox="0 0 1000 398" role="img" aria-label="The fresh address drill: berth (coach 5, berth 40) walked row-major as 72·4 + 39 = 327 elements and 1,308 bytes, and column-major as 8·39 + 4 = 316 elements and 1,264 bytes — the two dialects 44 bytes apart on the same berth.">' + p.join('') + '</svg>'
}

function ds2RRosterStreetSvg(): string {
  const ink = '#1e293b', mid = '#334155', sec = '#64748b', light = '#94a3b8',
    panel = '#e2e8f0', blue = '#2563eb', green = '#059669'
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const p: string[] = []
  const names = ['Anaya', 'Bhaskar', 'Chinmay', 'Divya', 'Esha', 'Farid', 'Gauri', 'Harsh', 'Indrayani', 'Jayant', 'Kiran', 'Lalita', 'Mandar', 'Niraja', 'Omkar']
  p.push('<text x="14" y="24" ' + F + ' font-size="13" fill="' + ink + '" font-weight="600">The 15-roster as a byte street — one 4-byte PNR record per cell</text>')
  p.push('<text x="14" y="43" ' + F + ' font-size="11.5" fill="' + sec + '">the 1D law walks it: LOC(PNR[i]) = base + 4·(i−1) — Indrayani, position 9, at base + 32</text>')
  for (let i = 0; i < 15; i++) {
    const x = 14 + i * 68, cx = x + 31, hot = i === 8
    p.push('<rect x="' + x + '" y="64" width="62" height="58" rx="6" fill="' + (hot ? green : panel) + '" opacity="' + (hot ? '0.16' : '1') + '"/>')
    p.push('<rect x="' + x + '" y="64" width="62" height="58" rx="6" fill="none" stroke="' + (hot ? green : light) + '" stroke-width="' + (hot ? '1.8' : '1') + '"/>')
    p.push('<text x="' + cx + '" y="80" ' + F + ' font-size="10.5" fill="' + (hot ? green : sec) + '" text-anchor="middle" font-weight="' + (hot ? '600' : '400') + '">' + (i + 1) + '</text>')
    p.push('<text x="' + cx + '" y="101" ' + F + ' font-size="11" fill="' + ink + '" text-anchor="middle" font-weight="600">' + names[i] + '</text>')
    p.push('<text x="' + cx + '" y="134" ' + F + ' font-size="10" fill="' + mid + '" text-anchor="middle">base + ' + (i * 4) + '</text>')
  }
  p.push('<line x1="589" y1="139" x2="589" y2="149" stroke="' + green + '" stroke-width="1.2"/>')
  p.push('<text x="589" y="162" ' + F + ' font-size="11.5" fill="' + green + '" text-anchor="middle" font-weight="600">Indrayani — the record at base + 4·8 = base + 32</text>')
  p.push('<rect x="14" y="174" width="1014" height="46" rx="7" fill="' + panel + '" stroke="' + blue + '" stroke-width="1.3"/>')
  p.push('<text x="30" y="193" ' + F + ' font-size="11" fill="' + ink + '">the 1D law on the street: LOC(PNR[i]) = base + 4·(i−1) — position 1 at base + 0, position 15 at base + 56</text>')
  p.push('<text x="30" y="210" ' + F + ' font-size="11" fill="' + mid + '">the street reads whole: 15 records × 4 bytes = 60 bytes — one contiguous run, the contract in miniature</text>')
  p.push('<text x="14" y="244" ' + F + ' font-size="11" fill="' + sec + '">the same law prices the coach’s berths — berth 37 at base + 144, berth 72 at base + 284 (4 × 71)</text>')
  return '<svg viewBox="0 0 1060 258" role="img" aria-label="The 15-roster redrawn as a byte street: fifteen cells of one 4-byte PNR record each, positions 1 to 15 with byte offsets base + 0 through base + 56, Indrayani highlighted at position 9 at base + 32.">' + p.join('') + '</svg>'
}

export const blocks2Rc: Block[] = [
  { kind: 'heading', text: 'The Craft Census' },
  { kind: 'para', text: 'The unit’s craft is examinable. The exam has three standing forms, and all of them are drills on witnesses you have already re-run above. The address trace hands you a base, a width $w$, a dialect and a berth. It asks for the offset. The honest answer names the counting convention, skips the slabs, walks within the slab, and multiplies by $w$. That is the GATE Section 4 standing family. The shift count hands you an insertion point in a full house. It asks how many cells move. The honest answer is one subtraction, tailward, with the refusal named. The string census hands you a board. It asks for bytes, probes or verdicts. The honest answer is len + 1 arithmetic, with the sentinel’s behaviour made explicit. All three forms are re-run below. The first runs on a berth no seat of this unit has walked. Do not memorise the forms as lists. Each form is a walk you already own, wearing an exam hat.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE S4 register, recited whole', text: 'Section 4, Programming and Data Structures, names arrays, stacks, queues, linked lists, trees, BSTs and heaps. Unit 2 paid the register’s first line. What did it pay? The array’s contract and complexity. The address-arithmetic trace, in both dialects and both counting conventions. And the string walks — length, comparison, concatenation — as the standing trace families. Chapters 3 through 6 fill the register, structure by structure. One honesty note: the exam-style items in this book’s quizzes and exercises are labelled as such. No real past-paper questions are reproduced.' },
  { kind: 'para', text: 'Here is the address-trace form, demonstrated once, end to end, on a fresh berth: coach 5, berth 40. No content seat of this unit has priced this cell. Watch the discipline, not the answer. The counting convention is named before any arithmetic is done. The slab-skip is shown as its own move. And the width $w$ enters last, once, as a multiplication. That discipline — not cleverness — is what the exam pays for. It is also what a reviewer should be able to perform cold. Watch closely. The moves are few, and they never change.' },
  { kind: 'example',
    title: 'Illustration 2. Walk a fresh address drill: berth (coach 5, berth 40)',
    steps: [
      'Take the fresh berth — coach 5, berth 40 — and name its 0-based coordinates at once: (4, 39). The grid is $R[1..8][1..72]$, base at the first cell, $w = 4$.',
      'So, row-major — coach by coach, the coaches laid end to end. 72·4 + 39 = 288 + 39 = 327 elements from base. Priced in bytes, 327 × 4 = 1,308.',
      'Now, column-major — berth by berth, the very same cell. 8·39 + 4 = 312 + 4 = 316 elements. Priced in bytes, 316 × 4 = 1,264.',
      'Check the disagreement: 327 − 316 = 11 elements, and 11 × 4 = 44 bytes. The two dialects seat this berth 44 bytes apart. That is exactly the (3,25) walk’s 104-byte manner, only smaller.',
      'Hence the trace card, recited. Name the base, the dialect, $w$ and the counting convention BEFORE computing. Then one slab-skip, one walk and one multiply land the address. The exercises re-run this drill with the board drawn.',
    ],
    answer: 'Row-major: 327 elements = 1,308 bytes; column-major: 316 elements = 1,264 bytes — the same berth seated 44 bytes apart in the two maps.' },
  { kind: 'para', text: 'The shift-count form is one subtraction, with its direction named. Insert at berth $i$ of an $n$-berth coach, and the berths $i+1$ through $n$ shift tailward. That is $n - i$ moves. Berth 5 of the 72-berth coach means 72 − 5 = 67. And a full coach means the newcomer’s own arrival is the 73rd against 72 declared. A refusal. Delete at the tail, and the count is zero. Update in place, and the count is zero. The form’s traps are always the same two. Direction: tailward, never headward. Boundary: the 73rd passenger, never a 72nd shift. The string-census form is len + 1, with the policy named. Bytes under the sentinel. Probes to find the NUL. The truncation verdict when a NUL rides inside the payload. The overflow verdict when capacity is asked past its declaration. Every one of them is a witness re-run in the section above. Say the numbers out loud when you practise. Exactness is a habit.' },
  { kind: 'para', text: 'The complexity-identification form closes the census. This unit’s answer sheet is short. Two classes were paid. The $O(1)$ class prices every computed address. Berth 37 at base + 144. Berth 72 at base + 284. The in-place update. The tail delete. The prefix’s length read. The $O(n)$ class prices every walk that must touch data. The 67-shift. strlen’s 9 probes. The concatenation copy. The early-exit comparison at its worst. The unit’s exactness rule is the defence against the form’s traps. 67 is 67, never “about 70”. 9 probes is 9, never “a few”. And 104 bytes of disagreement is a number, not a vibe. When a distractor offers a class mix-up — the sentinel’s $O(n)$ walk sold as the prefix’s $O(1)$ read — the witnesses in your head should reject it before the clock does.' },
  { kind: 'para', text: 'The craft census closes with the study discipline, because a unit review is a plan or it is a decoration. The unit is small enough to re-read honestly inside one week. The plan below is the pacing the seats were built for. The contract and the arithmetic share two days, because they share the coach. The boards get a day of their own. And the exercises get the room their worked chains need:' },
  { kind: 'list', marker: 'decimal', items: [
    'Days 1–2 — re-read seats 2.1 and 2.2 together. The contract first: berth 37 at base + 144, the 23/36 adjacency, the 67-shift with the 73rd refused. Then the arithmetic on the same coach: the 576-cell, 2,304-byte grid; 168 vs 194 on berth (3,25); the 104-byte disagreement; the 0-based/1-based same berth at 672; the w-trap at 4,608; the 1,728-cell bays with the 744 offset.',
    'Day 3 — re-read seat 2.3. The board census: 8/8/7/7/7/6/9/6 characters at 9/9/8/8/8/7/10/7 bytes. Then strlen’s 9 probes, the Amba-NUL truncation to 4 characters, Fagane + Hadshi at 13 bytes, and the 16-slot overflow at 20.',
    'Days 4–5 — work the exercises below end to end, pencil in hand. The fresh drill (5,40) re-walks both dialects on its board. The roster street re-draws the 15-roster as bytes, with Indrayani at base + 32.',
    'The weekend — re-read this review. Recite the concept map’s three stations and their questions. Take the quiz cold. Then stand on the chapter 3 doorstep.',
  ] },
  { kind: 'para', text: 'Why does this pacing work? Not sentiment. The contract and the arithmetic are one lesson told twice. One is the promise. The other is the machine beneath the promise. Read them back to back, and you halve the memorisation and double the sense. The boards stand apart, because their arrays hold characters, not records. And their question — where does it end? — is a genuinely different question. Spaced re-reading plus re-running beats a single long re-read. The unit’s numbers are few enough that every one of them can be re-derived from the world in under a minute. Two subtractions for any berth. Two for any grid cell. One addition for any byte census. By the weekend, the coach, the grid, the board and the roster should all be recall rather than lookup. That is the only state in which the exam forms feel short. Trust the pacing. The plan fits the world.' },
  { kind: 'heading', text: 'The Doorstep: Linked Lists' },
  { kind: 'para', text: 'Chapter 3 is called *Linked Lists*. It is the named doorstep of this unit, because every honesty this unit paid comes due there. First, the fixed-capacity honesty. An array coach cannot grow. The 73rd passenger is refused. But a coupled coach grows by re-coupling, one carriage at a time, because capacity is no longer declared at build time. Second, the insert honesty. One head-seat in a full house costs 67 shifts, because making room in the middle of a line means moving everyone after the gap. But a linked insert re-points two couplings, and no more. Whether the house is full or empty. And the access honesty is the price on the other side of the door. The array computes berth i in one multiply and one add, $O(1)$. The linked list walks — counting couplings from the head, $O(n)$. That is the exact future chapter 1’s two-prices preview promised. The coupling answers the fixed-capacity honesty by trading away the arithmetic. It walks instead of computing. Three honest bills, and three new answers. That is the whole doorstep.' },
  { kind: 'para', text: 'So the unit closes where chapter 1 opened it. One contract, two futures. The List contract — access, insert, delete, search, length — is unchanged by the trade. What changes is the price tag each implementation hangs on it. The array future: access $O(1)$, head insert $O(n)$. The linked future: access $O(n)$, head insert $O(1)$. Unit 2 lived entirely inside the first column. It measured its gifts — berth 37 in one probe — and its bills — the 67-shift, the refusal — with equal honesty. Chapter 3 walks into the second column and pays its bills with the same pencil. The strings ride along. A linked string has no capacity to overflow and no contiguous payload to truncate. The cost of that freedom is the walk. Every question the boards answered in one line of arithmetic becomes a traversal. Keep both columns in view. No structure wins every row.' },
  { kind: 'callout', tone: 'insight', title: 'What survives into chapter 3', text: 'Three disciplines cross the doorstep with you. The cost table: every structure is priced on operations × growth classes. No verdict is issued without both columns. The ADT contract: the client never learns how the coach is coupled — only what the verbs mean. So the swap from contiguity to coupling breaks no client code. It only re-prices it. And the exactness rule: 67 shifts, 104 bytes, 13 bytes — numbers, never vibes. Chapter 3 is the same book, one structure further down the valley line.' },
  { kind: 'para', text: 'The GATE Section 4 lens, recited whole for the unit. Arrays and address arithmetic are the register’s first standing family. They come as the trace MCQ, with both dialects and both counting conventions, and the complexity identification on the four priced rows. The string walks are the register’s second family: the length census, the comparison walk, the concatenation, and the trade-off verdicts. And linked lists are the register’s next line, examined on exactly the two-prices swap this review just recited. So Unit 2 stands complete. Three content seats and this review: four lessons. One world — 72 berths, 8 coaches, 8 station names, a 15-roster — carried whole. One cost table, with its first rows paid. And one doorstep, with the coupling standing on it. The valley line runs on. Linked lists at chapter 3. Stacks and queues at chapter 4. The tree at chapter 5. You walked the whole unit, end to end. Knock.' },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'A walk-up passenger must be seated at berth 5 of the FULL 72-berth coach. What does the contiguous contract charge? And what happens to the 73rd passenger?', options: ['23 shifts — the adjacency law charges 23 moves, and the 73rd passenger is seated at berth 60', '67 shifts — berths 6..72 each move one cell, 72 − 5 = 67 — and the 73rd passenger is refused: a full coach cannot grow', '72 shifts — the whole coach re-seats itself, and the 73rd passenger is seated at berth 1', '5 shifts — only berths 1..5 move to make room, and the 73rd passenger waits at berth 5', '0 shifts — the record at berth 5 is simply overwritten in place, as with berth 40’s swap'], answer: 1, explain: 'Option (b) is right. Opening berth 5 means every berth from 6 to 72 shifts one cell toward the tail. That is 72 − 5 = 67 moves. And since 72 cells were declared at build time, the 73rd passenger is refused: the fixed-capacity honesty. (a) imports the adjacency witness 23 (berth 37 forward to berth 60). That counts the berths between two passengers, not an insertion’s ripple. (c) overcounts. Berth 5’s own cell is written, not shifted, so only the 67 berths after it move. (d) reverses the direction. The ripple runs tailward from the gap, and the berths before the insertion point never move. (e) confuses insert with update. Berth 40’s swap overwrote one record with zero shifts. But an insert must make room without losing anyone, which is exactly why it pays.' },
    { q: 'The reservation grid $R[1..8][1..72]$ is stored COLUMN-MAJOR, with base at the first cell and 4-byte records. Where does berth (coach 3, berth 25) sit?', options: ['element offset 168 · byte offset 672 — the coach-by-coach map', 'element offset 194 · byte offset 676 — the column count, one typo away', 'element offset 316 · byte offset 1,264 — the fresh drill’s berth', 'element offset 744 · byte offset 2,976 — the bay-level walk', 'element offset 194 · byte offset 776 — the berth-by-berth map'], answer: 4, explain: 'Option (e) is right. Column-major lays berth after berth, so 8·(25−1) + (3−1) = 194 elements, and 194 × 4 = 776 bytes from base. (a) is the row-major answer for the same berth — 72·(3−1) + (25−1) = 168 elements, 672 bytes. That is the other dialect, and the two disagree by 104 bytes on this cell. (b) lands the element offset but botches the byte price: 194 × 4 = 776, not 676. The w-trap’s small cousin — $w$ forgotten at the last multiply. (c) is the fresh drill’s column-major berth (5,40) — 8·39 + 4 = 316 elements, 1,264 bytes. The right dialect, on the wrong berth. (d) is the 3D walk’s offset, 1·576 + 168 = 744, with its byte price 744 × 4 = 2,976. A level number pasted into a 2D question.' },
    { q: 'Ghodegoan — 9 characters — is stored on a null-terminated board. How many bytes does the board hold, and what does strlen pay?', options: ['9 bytes · 1 probe — the sentinel answers length questions in a single read', '16 bytes · 9 probes — the board pads every name out to capacity', '10 bytes · 9 probes — the sentinel byte rides, and the walk reads all 9 characters before it', '9 bytes · 10 probes — the walk starts at the sentinel and reads backward', '10 bytes · 1 probe — the sentinel byte itself carries the length'], answer: 2, explain: 'Option (c) is right. The census is len + 1 = 10 bytes, because the NUL sentinel always rides after the payload. And strlen walks from the first cell through all 9 characters before the NUL answers — 9 probes, the $O(n)$ length census. (a) forgets the sentinel byte. It also invents the constant-time length the sentinel cannot deliver. The walk is the sentinel’s only instrument. (b) imports the 16-slot capacity board from the overflow witness. Capacity is the room declared, not the bytes stored, and nothing pads the name. (d) reverses both halves. The byte count drops the sentinel while the probe count adds it. And the walk starts at cell 1 and moves forward, never from the sentinel back. (e) is the PREFIX’s verdict: a leading byte that reads the 9 in one. That is the other discipline’s answer, not the sentinel’s.' },
    { q: 'The reservation grid keeps its 576 cells, but each PNR record doubles from 4 bytes to 8. What happens to the grid’s full byte census? And why?', options: ['It stays at 2,304 bytes — the cell count alone fixes the price', 'It falls to 1,152 bytes — doubling the record halves the census', 'It rises to 9,216 bytes — a doubled record doubles twice', 'It doubles to 4,608 bytes — 576 cells × 8 bytes, the w-trap named', 'It becomes 576 bytes — one byte per cell, the census re-based'], answer: 3, explain: 'Option (d) is right. The element size $w$ is the formula’s silent partner. The cells are untouched at 576, and the bytes are 576 × 8 = 4,608 — exactly double the 4-byte census. (a) leaves $w$ out of the arithmetic. 2,304 = 576 × 4 is the old record size’s price, and the record size changed. (b) confuses record size with cell count. Nothing halves. The cells never move, and shrinking bytes out of a growing record is backwards twice over (1,152 = 576 × 2 multiplies the cells by 2, not the record). (c) doubles twice — 576 × 16 = 9,216 — one doubling more than the record took. (e) counts cells as bytes and drops the record entirely. No census of a byte street may do that.' },
    { q: 'Chapter 3, Linked Lists, is the unit’s named doorstep. Which sentence states the coupling’s answer to the array’s fixed-capacity honesty?', options: ['A larger fixed coach — 144 berths declared at build time, the same contract at double scale', 'A coach that grows by re-coupling: a head-insert re-points two links instead of shifting a full house, and access walks instead of computing', 'A sentinel byte at the tail of every coach, so the length reads in one probe', 'A second reservation grid, stored column-major beside the first, so the two dialects cancel', 'A hash table keyed on berth numbers, so every berth is computed at a constant price'], answer: 1, explain: 'Option (b) is right. Coupling trades contiguity for links. Growth becomes re-coupling, one carriage at a time: no declared capacity, no refused 73rd. Insertion re-points the head link in $O(1)$, without shifting anyone. And the price is the walk: access(i) counts couplings from the head, $O(n)$. (a) only enlarges the honesty. A bigger full coach still refuses its 73rd and still shifts a full house. Scale is not growth. (c) is the string boards’ answer to a different question — where a string ends. It buys an $O(1)$ length, not a growth policy. (d) misfires twice. The two dialects are two storage orders for one grid, and they never cancel. They disagree by 104 bytes on berth (3,25). (e) imports chapter 7’s hash table, which does buy constant expected access — but by keying. It is not the doorstep, and it does not answer the insert-shift bill.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Re-run the contiguous witness on the 72-berth coach. At what offset does berth 37 sit? And what do berth 1 and berth 72 each cost to read?', solution: [
        'Take the 1D law with $w = 4$ bytes: $\\mathrm{LOC}(\\text{berth } i) = \\mathrm{base} + 4 \\cdot (i-1)$.',
        'So, berth 37: 4·(37−1) = 4 × 36 = 144. Berth 37 sits at base + 144 — thirty-six berths walked, four bytes each.',
        'Now, the position-blind honesty. Berth 1 sits at base + 4·0 = base + 0. Berth 72 sits at base + 4·71 = base + 284.',
        'Check both prices. Neither berth is walked to. Each is one probe, one address computation. That is the $O(1)$ access the contract promises.',
        'Hence berth 37 at base + 144, berth 1 at base + 0, berth 72 at base + 284 — all computed, never searched.',
      ], answer: 'Berth 37 at base + 144; berth 1 at base + 0 and berth 72 at base + 284, each one probe.' },
      { q: 'Walk the 1D law on the 15-roster. Where does the record at position 9 — Indrayani — sit? Where does the last record sit? And how long is the street?', solution: [
        'Take the roster as a 1D array of PNR records, 4 bytes each: $\\mathrm{LOC}(\\text{PNR}[i]) = \\mathrm{base} + 4 \\cdot (i-1)$.',
        'So, position 9: 4·(9−1) = 32. Indrayani sits at base + 32.',
        'Now, the last record, position 15: 4·(15−1) = 56. That is base + 56, the street’s final cell.',
        'Check the census: 15 records × 4 bytes = 60 bytes the whole street. One contiguous run, from base + 0 to base + 56.',
        'Hence Indrayani at base + 32, the last record at base + 56, and 60 bytes whole — chapter 1’s ledger priced as memory.',
      ], answer: 'Indrayani at base + 32; the last record at base + 56; the street is 60 bytes whole.' },
      { q: 'Recite the station-name board whole. Name all eight stations in order, with their character counts and their null-terminated byte counts.', solution: [
        'Take the board in platform order: Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi.',
        'So, the character census: 8, 8, 7, 7, 7, 6, 9, 6. Ghodegoan is the longest name, at 9 characters.',
        'Now, the byte census under the sentinel, len + 1 each: 9, 9, 8, 8, 8, 7, 10, 7 bytes. The NUL always rides.',
        'Check the witnesses the census feeds. strlen on Ghodegoan walks 9 probes. And the roster’s longest name Indrayani — 9 characters — takes 10 bytes the same way.',
        'Hence the board holds 9/9/8/8/8/7/10/7 bytes — the census every string question on this board stands on.',
      ], answer: 'Characters 8/8/7/7/7/6/9/6; bytes null-terminated 9/9/8/8/8/7/10/7 — Ghodegoan longest at 9 characters, 10 bytes.' },
      { q: 'Recite the unit’s cost table. Price all four operations on the 72-berth coach, and name the pinned witness behind each price.', solution: [
        'Take the four operations one at a time, the full 72-berth coach beneath them.',
        'So, access is $O(1)$ — berth 37 computed at base + 144, berth 72 at base + 284, both one probe. Update is $O(1)$ — berth 40’s passenger swaps in place, zero shifts.',
        'Now, insert at the head of a full coach is $O(n)$ — the 67-shift, 72 − 5, with the 73rd passenger refused. Delete at the tail is $O(1)$ — berth 72 empties, zero shifts, the one-cheap-seat case.',
        'Check the pattern. The three cheap rows ride the arithmetic. The one expensive row rides the shift. Contiguity buys, and contiguity charges.',
        'Hence $O(1)$ · $O(1)$ · $O(n)$ · $O(1)$ — chapter 1’s preview honoured on a real structure.',
      ], answer: 'Access $O(1)$, update $O(1)$, head insert $O(n)$ with the 67-shift witness, tail delete $O(1)$ — the cost census recited.' },
    ] },
    { level: 'L2', questions: [
      { q: 'Re-run the adjacency honesty. How many berths lie between berth 37 and berth 60? And between berth 37 and berth 1? Show both as one subtraction each, and price both in bytes.', solution: [
        'Take contiguity’s promise: berth i+1 sits immediately after berth i. So the distance between two berths is one subtraction.',
        'So, berth 37 → berth 60: 60 − 37 = 23 berths walked forward. Priced at 23 × 4 = 92 bytes.',
        'Now, berth 37 → berth 1: 37 − 1 = 36 berths walked back. Priced at 36 × 4 = 144 bytes.',
        'Check the tie-back. Those 144 bytes are exactly the offset that seats berth 37 at base + 144 from berth 1. The adjacency law and the offset law are one law.',
        'Hence 23 forward and 36 back. Contiguity is symmetric arithmetic: both answers one subtraction.',
      ], answer: '23 berths (92 bytes) forward to berth 60; 36 berths (144 bytes) back to berth 1 — symmetric subtraction.' },
      { q: 'Re-run the row-major walk on berth (coach 3, berth 25) and land both offsets. Then bracket the walk with the two corner witnesses.', solution: [
        'Take the row-major law, 1-based, $w = 4$: element offset $= 72 \\cdot (3-1) + (25-1)$.',
        'So, 72 × 2 = 144 cells for the two earlier coaches, plus 24 into coach 3’s run. That gives 144 + 24 = 168 elements from base.',
        'Now, the bytes: 168 × 4 = 672. Byte offset 672 from base.',
        'Check the corners. (1,1) is the base in both dialects — nothing skipped, nothing walked. (8,72) is the last element of the row-major line, at 72·7 + 71 = 575. All 576 cells accounted.',
        'Hence (3,25) sits at element offset 168, byte offset 672, between the corners base + 0 and 575 — the row-major street walked whole.',
      ], answer: 'Element offset 168, byte offset 672; the corners: (1,1) at base in both dialects, (8,72) at element offset 575 row-major.' },
      { q: 'The dialect trap, re-run. Show that 0-based (2,24) and 1-based (3,25) name the SAME berth of $R[1..8][1..72]$, at byte offset 672. Then show what (2,24) would compute if fed to the 1-based formula.', solution: [
        'Take the 1-based formula first: base + 4·(72·(i−1) + (j−1)); with (3,25) it computes 72·2 + 24 = 168 elements, byte offset 672.',
        'So, the 0-based formula: base + 4·(72·i + j); with (2,24) it computes 72·2 + 24 = 168 elements — the identical cell, byte offset 672.',
        'Now, the reason. The 0-based pair counts the same berth the 1-based pair names. Two rows and 24 cells before it — the same skips as “the third coach, the twenty-fifth berth”.',
        'Check the trap. Feeding (2,24) into the 1-based formula computes 72·(2−1) + (24−1) = 95. A different cell entirely — one row and one column early.',
        'Hence both conventions land the berth at byte offset 672 when used honestly. The standing exam trap is never the arithmetic — always the convention.',
      ], answer: 'Both name the same berth at byte offset 672; the mixed feed lands at element offset 95 — a different cell.' },
      { q: 'The concatenation census, re-run twice. (a) Fagane + Hadshi on an open board. (b) A 16-slot board already holding Ghodegoan, asked to hold two such names.', solution: [
        'Take (a): Fagane holds 6 characters, Hadshi holds 6. The pair concatenates to 6 + 6 = 12 characters of payload.',
        'So, null-terminated, the pair needs 12 + 1 = 13 bytes. The sentinel rides once, at the end.',
        'Now, (b): Ghodegoan alone is 9 characters + NUL = 10 of 16 slots. The board holds it with room to spare.',
        'Check the overflow. Two such names concatenated demand 10 + 10 = 20 slots against 16 declared. The concatenation overflows, because capacity was fixed at build time.',
        'Hence 13 bytes on the open board, and a refusal at 20 slots on the 16-slot board — the capacity law the coupling will answer in chapter 3.',
      ], answer: '(a) 12 characters, 13 bytes null-terminated; (b) 10 + 10 = 20 slots demanded against 16 — the overflow.' },
      { q: 'The sentinel trap, re-run. A board is loaded with the nine cells A·m·b·a, NUL, v·a·n·e. What does the board read as? How many characters does the census report? And why?', solution: [
        'Take the payload as stored. Nine cells, with the fifth holding the NUL sentinel byte mid-payload.',
        'So, every string operation on this board stops at the first NUL. The board reads as Amba — 4 characters.',
        'Now, the census consequence. The honest payload is 8 characters, but the census silently reports 4. Nothing on the board can testify to the cells after the NUL.',
        'Check the byte accounting. A terminated read prices the string at 4 + 1 = 5 bytes, though 9 cells are occupied.',
        'Hence the board reads Amba at 4 characters, the census silently wrong — the classic bug witness: the sentinel cannot hold in its payload the very byte it uses as its mark.',
      ], answer: 'The board reads Amba — 4 characters, 5 bytes by the terminated read, though 9 cells are occupied.' },
    ] },
    { level: 'L3', questions: [
      { q: 'The fresh drill, full trace. Berth (coach 5, berth 40) is walked in BOTH dialects. Compute both element offsets and both byte offsets, and name the disagreement.', solution: [
        'Take the fresh berth and name its 0-based coordinates at once: coach 5, berth 40 is (4, 39). Base at the first cell, $w = 4$.',
        'So, row-major — coach by coach: 72·4 + 39 = 288 + 39 = 327 elements from base. Priced at 327 × 4 = 1,308 bytes.',
        'Now, column-major — berth by berth, the same cell: 8·39 + 4 = 312 + 4 = 316 elements. Priced at 316 × 4 = 1,264 bytes.',
        'Check the disagreement: 327 − 316 = 11 elements, and 11 × 4 = 44 bytes. The two dialects seat this one berth 44 bytes apart.',
        'Hence row-major 327 elements = 1,308 bytes, column-major 316 elements = 1,264 bytes — same berth, two maps, 44 bytes apart, in the (3,25) walk’s 104-byte manner.',
      ], answer: 'Row-major 327 elements = 1,308 bytes; column-major 316 elements = 1,264 bytes — 11 elements, 44 bytes apart.', figures: [
        { caption: 'The address-drill board: berth (coach 5, berth 40) traced step by step in both dialects — 72·4 + 39 = 327 elements = 1,308 bytes row-major against 8·39 + 4 = 316 = 1,264 column-major, the 44-byte disagreement drawn between the two lanes.', svg: ds2RAddressDrillSvg() },
      ] },
      { q: 'The census ladder, re-run in 3D and in width. (a) The bay grid, and the level-2 walk for coach 3 berth 25. (b) The w-trap, when the record doubles to 8 bytes.', solution: [
        'Take (a): the rake’s bays stack 8 coaches × 72 berths × 3 levels = 1,728 cells. The grid, one dimension up.',
        'So, level 2 of coach 3, berth 25: skip one full level of 576 cells, then the familiar row-major 168. That gives 1·576 + 168 = 744 elements from base.',
        'Now, (b): doubling the record to $w = 8$ keeps the 2D grid’s 576 cells untouched, while the bytes double: 576 × 8 = 4,608.',
        'Check the pattern both halves share. $w$ never changes a cell count, only every byte count. And a new dimension never changes the law — it only adds one more slab-skip.',
        'Hence 1,728 cells with the 744 offset, and the 4,608-byte double — the census ladder re-run whole.',
      ], answer: '(a) 1,728 cells; level 2 of coach 3 berth 25 at element offset 744; (b) 576 × 8 = 4,608 bytes — the w-trap.' },
      { q: 'The roster street and the coach strip share one law. Walk both: Indrayani’s record on the 15-roster, and berth 37 on the 72-berth coach. Then price both streets whole.', solution: [
        'Take the 1D law once, $\\mathrm{LOC}(x[i]) = \\mathrm{base} + w \\cdot (i-1)$, with $w = 4$ bytes on both structures.',
        'So, the roster: position 9 is Indrayani — base + 4·(9−1) = base + 32.',
        'Now, the coach: berth 37 — base + 4·(37−1) = base + 144. Thirty-six berths walked, four bytes each.',
        'Check the census both ways. The roster street runs 15 × 4 = 60 bytes whole, from base + 0 to base + 56. The coach strip runs 72 × 4 = 288 bytes whole, its last berth at base + 284 with one record beyond it. The same law, two lengths.',
        'Hence base + 32 and base + 144 — one subtraction pricing a fifteen-cell roster and a seventy-two-berth coach alike.',
      ], answer: 'Indrayani at base + 32; berth 37 at base + 144; the streets read 60 and 288 bytes whole — one law.', figures: [
        { caption: 'The roster street: the 15-roster re-drawn as a byte street — one 4-byte PNR record per cell, offsets base + 0 through base + 56, Indrayani highlighted at position 9 at base + 32.', svg: ds2RRosterStreetSvg() },
      ] },
      { q: 'The two verdicts, defended on the board. Price the station board under BOTH disciplines — the length question, the concat question and the payload question — and state the trade honestly.', solution: [
        'Take the length question first. The prefix reads the length in one — $O(1)$. The sentinel walks to the NUL — $O(n)$, strlen’s 9 probes on Ghodegoan.',
        'So, the concat question. The prefix knows its room before it builds — the 16-slot board’s 20-slot demand is refused up front. The sentinel board must walk both strings first, to learn what the prefix already knew.',
        'Now, the payload question. The sentinel cannot hold a NUL in its payload — Amba NUL vane reads as Amba at 4 characters, the census silently wrong. The prefix has no forbidden byte.',
        'Check the space honestly. On this board the byte counts tie — len + 1 either way, 9 bytes for Bhorgiri under both disciplines. The difference is entirely the access, the accounting and the payload restriction.',
        'Hence the two verdicts: the prefix buys the $O(1)$ length and the safe concat accounting, paying a byte per string; the sentinel ties it on space here, pays the $O(n)$ walk, and cannot hold a NUL — priced, not judged.',
      ], answer: 'Prefix: $O(1)$ length, up-front concat accounting, no forbidden byte — pays a byte per string; sentinel: space ties on this board (len + 1 both ways), $O(n)$ length walk, embedded NUL forbidden.' },
    ] },
  ] },
]


const lesson2R: Lesson = {
  id: 'ds-unit-2-completion-review',
  number: '2.R',
  title: 'Unit 2 Completion Review',
  concepts: [
          'The unit recited: the contract, the arithmetic, the bytes',
          'The concept map: three stations, three named edges',
          'The witnesses re-run: every pinned number walked again',
          'The craft census: the address-arithmetic GATE register',
          'The ch.3 doorstep: the coupling answers the fixed capacity',
  ],
  objectives: [
          'Recite the cost table whole with the witnesses: 144, the 67-shift, 284',
          'Re-walk the grid dialects on (3,25): 168/672 against 194/776',
          'Re-run the string census: the boards, the truncation, the concat, the overflow',
          'Answer the exam-lens plates: offsets, shifts, byte counts',
          'Name the doorstep: linked lists — the coach that grows by re-coupling',
  ],
  prerequisites: ['ds-arrays-contiguous-contract', 'ds-address-arithmetic', 'ds-strings-as-structures'],
  sources: ['cs-ds-skiena3e', 'cs-ds-csapp3e', 'cs-ds-webref', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks2Ra,
    ...blocks2Rb,
    ...blocks2Rc,
  ],
}

export const chapter2: Chapter = {
  number: 2,
  slug: 'arrays-and-strings',
  title: 'Arrays and Strings',
  summary: 'Berths sit side by side. That is the contiguous contract. It buys O(1) indexing. It pays with the shifting cost. The chapter walks one-row and two-grid arrays with the address arithmetic. It counts the row-major and column-major ways to flatten a grid. Then it meets strings as structures. The null-terminated and length-prefixed designs each pay their own price. The chapter names both prices.',
  status: 'complete',
  lessons: [
  lesson21,
  lesson22,
  lesson23,
  lesson2R
  ],
  plannedLessons: [],
}
