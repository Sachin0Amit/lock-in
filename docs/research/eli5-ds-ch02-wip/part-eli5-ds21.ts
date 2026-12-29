import type { Lesson } from '../../src/data/library/types'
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


export const lesson21: Lesson = {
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
