import type { Block } from '../../../src/data/library/types'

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
  { kind: 'heading', text: 'The first structure walks onto the table' },

  {
    kind: 'para',
    text: 'Chapter 1 closed with a promise and a price tag. The promise was a cost table — one honest grid on which every structure in this book would be priced, row by row, in the probe unit and its complexity classes. The price tag hung on a door: lesson 1.2 drew two futures for one List contract, and the array future already carried its two prices, $O(1)$ for a computed read and $O(n)$ for a head insert, printed as a preview and deliberately unearned. This chapter pays the first instalment. The first structure walks onto the table, and it arrives the only way this book allows anything to arrive — on the Amba Valley Railway, wearing a coach number.',
  },

  {
    kind: 'para',
    text: 'Meet coach C2. It is one of the rake’s eight coaches, C1 through C8, and like every AVR coach it is built to a single disciplined plan: seventy-two berths, numbered 1 to 72 in one unbroken sequence, one berth per passenger. For this chapter the railway does something quietly radical with that plan — it lets us look at the coach the way the reservation system does, not the way a passenger does. To the system a berth is a numbered slot, and what rides in the slot is not a mattress and a window but a record: one roster entry, four bytes of memory holding a single integer, the PNR — the Passenger Name Record reference — of the passenger assigned to that berth. Seventy-two slots, four bytes each, one number per slot.',
  },

  {
    kind: 'para',
    text: 'In memory, coach C2 is not a picture of a coach at all — it is a slab. The system reserves one unbroken block of $72 \\times 4 = 288$ bytes and lays the seventy-two records into it side by side: record 1 at the front, record 72 at the back, no gap, no marker and no spare room between them. That arrangement is the oldest and most consequential idea in this book, and it has a name. An array is a fixed number of identical records held in one contiguous block of memory, each record reached by its position rather than by searching. Everything in this lesson — the arithmetic that makes access free, the ripple that makes insertion dear, the refusal that caps the roster — follows from that one sentence.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'array', def: 'A fixed number of identical records held in one contiguous block of memory, in which each record is reached by its position, never by searching.' },
      { term: 'element (record)', def: 'One slot’s payload — for coach C2, one 4-byte integer holding a passenger’s PNR.' },
      { term: 'index', def: 'The position number that names a slot — the berth number, 1 through 72 in our railway.' },
      { term: 'base address', def: 'The memory address where the slab’s first byte sits — berth 1’s first byte, the anchor of every offset in this lesson.' },
      { term: 'capacity', def: 'The number of slots the array was declared with — 72 for coach C2 — fixed at build time and never extended mid-journey.' },
      { term: 'contiguous', def: 'Occupying one unbroken block — berth $i + 1$ begins exactly where berth $i$ ends, four bytes down the slab.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The contract of the array — three clauses',
    text: 'An array is a fixed number of identical records in one contiguous block, and the contract has exactly three clauses. CONTIGUOUS: berth $i + 1$ begins exactly where berth $i$ ends — one slab, no gaps, no links between records. FIXED CAPACITY: the slab is declared with 72 slots at build time and is never grown mid-journey. CONSTANT-TIME ACCESS: the address of berth $i$ is computed from $i$ by one line of arithmetic, never found by searching. Every price in this lesson is one of these three clauses wearing a rupee sign — and a structure that quietly drops a clause is not a clever array but a different structure with different prices.',
  },

  {
    kind: 'para',
    text: 'Read the contract clause by clause, because each clause is a promise the machine keeps without being asked. The first clause is CONTIGUITY: berth $i + 1$ begins exactly where berth $i$ ends, four bytes further along the slab. There is no padding between records, no pointer from one record to the next, and no empty berth held back for growth — the records touch. Contiguity is what turns a berth number into an address, and it is also what makes every record’s position a matter of public arithmetic rather than private knowledge: anyone who knows where the slab starts can compute where any berth sits, without consulting a single berth on the way.',
  },

  {
    kind: 'para',
    text: 'The second clause is FIXED CAPACITY: the slab is poured at seventy-two slots, declared once at build time, and it is never stretched. If a seventy-third booking wants a berth on coach C2, the answer is not to extend the slab — the memory on either side of it is already spoken for — but to refuse the booking, or to pour a new and bigger slab elsewhere and carry the records over. This clause is an honesty rather than an inconvenience, and this lesson will price it exactly: the day the 73rd passenger is refused at the door of a full coach is the day the fixed-capacity clause becomes visible. Chapter 3 exists, in large part, because of this clause.',
  },

  {
    kind: 'para',
    text: 'The third clause is CONSTANT-TIME ACCESS: the address of berth $i$ is computed from $i$ by arithmetic, never found by searching. Chapter 1 met this promise in its simplest uniform — lesson 1.3’s berth read, priced $O(1)$ because the berth’s address was the base plus its number, and the register rounded the details away. The honest form of the promise carries the record width: berth $i$ rides at $\\mathrm{base} + 4 \\cdot (i - 1)$, and the next section walks that arithmetic slowly enough to see every step of it. No probe is spent walking, no range is halved, no verdict is returned — one multiplication, one addition, one read.',
  },

  {
    kind: 'para',
    text: 'Where does this structure sit in the frame chapter 1 built? An abstract data type names its verbs and hides its machinery; an array is machinery, not a contract — it is one honest answer to the List contract of lesson 1.2, the first of the two futures on that lesson’s plate. The List promised five verbs: access, length, search, insert, delete. The slab answers all five, and this lesson prices each answer on the 72-berth coach: two verbs ride the arithmetic for free, one pays the ripple, one walks the records, one keeps a count. That is the honest way to meet any structure — never as a bundle of syntax, always as a priced answer to a published contract — and the array is the first answer this book can price completely.',
  },

  {
    kind: 'para',
    text: 'The morning service gives the slab its passengers. The 8:05 Ambavane service — the fifteen-passenger roster chapter 1 walked to exhaustion — books its reserved travellers into the head of coach C2: fifteen records in berths 1 to 15, PNR-ascending exactly as the manifest prints them, and berths 16 to 72 riding empty until the day fills them. An empty berth is not a hole in the slab — the four bytes exist and are simply unwritten — which is why the coach’s capacity is 72 whether the morning carries fifteen records or a sell-out run carries all seventy-two. Keep berth 9 in view as you read the table: Indrayani’s record, position 9 of the chapter 1 roster, will be our first computed address in the next section.',
  },

  {
    kind: 'table',
    caption: 'The 8:05 Ambavane service re-seated — fifteen roster records at the head of coach C2; berths 16..72 ride empty on the morning run.',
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
    text: 'It is worth pausing on what the machine actually does with the slab, because the array’s reputation for speed is earned below the reservation system, in the memory itself. In the C view of memory — the view of our machine-level ground text — a declaration that asks for seventy-two integer records does two things: it reserves a contiguous region of $4 \\times 72$ bytes, and it binds the coach’s name to the address of that region’s first byte. The bound address is the base. After that, the hardware does the arithmetic of access unaided: a single load instruction can name the base, the berth index and the record width in one stride, and the memory hands back the record. The structure provides the layout; the machine provides the stride; neither consults the other’s paperwork.',
  },

  {
    kind: 'para',
    text: 'One dialect note before the arithmetic starts, pinned now so it never surprises you later. Our berths count from 1 — berth 1 is the first record, berth 72 the last — because a railway numbers its berths that way. The C language counts from 0, so a C array of seventy-two integers offers indices 0 through 71, and its address law reads $\\mathrm{base} + 4 \\cdot i$ rather than $\\mathrm{base} + 4 \\cdot (i - 1)$. Both dialects name the same slab, and the difference is one shift of the index, nothing more. Lesson 2.2 walks the two dialects carefully on the full reservation grid, where the examinations care about them; for this lesson the railway’s 1-based numbering is our only dialect, and every offset below is honest to it.',
  },

  {
    kind: 'figure',
    caption: 'The berth strip: coach C2 drawn as it lives in memory — seventy-two touching cells, one 4-byte record each, berths 1 to 72 left to right. Berth 37 (blue) rides at base + 144; the forward walk to berth 60 (23 berths, 92 bytes) and the back walk to berth 1 (36 berths, 144 bytes) are each one subtraction. Berths 1 and 72 (green) both cost the same single computed read.',
    svg: ds21BerthStripSvg(),
  },

  {
    kind: 'para',
    text: 'Read the strip with an engineer’s suspicion, because a diagram can flatter what it draws. Every cell in the figure is the same width — that is the identical-record clause, and without it the arithmetic below would be meaningless. Every cell touches its neighbours — that is the contiguity clause, and it is why “next berth” costs nothing to express. The strip has a first cell and a last cell and nothing beyond either — that is the fixed-capacity clause, and section 3 will price what it forbids. And the two walks drawn beneath berth 37 are not movements of records at all; they are the arithmetic of distance, which the next section makes literal: how many bytes from the base, how many from one berth to another, and why the answer never requires visiting the berths in between.',
  },

  {
    kind: 'para',
    text: 'What does contiguity buy? The first purchase is the one this lesson keeps meeting: constant-time access, bought by arithmetic. Because the records are identical in size and unbroken in placement, the berth number alone determines the address — nothing has to be consulted, followed or searched. The second purchase is packed space: the slab is nothing but records. Not one byte of the 288 is spent on couplings, markers or administrative links between records, because the geometry of the slab already encodes every relationship — the next berth is simply four bytes along. The linked future of lesson 1.2 will pay for every relationship it encodes, one coupling field per page, and chapter 3 will price that overhead honestly.',
  },

  {
    kind: 'para',
    text: 'The third purchase is quieter, and we name it honestly and lightly: locality. Because the slab is one physical block, walking the berths in order walks memory in order, and the machines that run our programs reward visitors who stay close together — the cache keeps a neighbourhood of memory hot on the expectation that the next read lives near the last one. A structure whose records are scattered across memory pays for the scattering every time it walks; the array pays nothing. This book will not chase the cache down its hierarchy — that craft belongs to the computer-organisation texts — but every structure in this chapter carries a locality character, and the array’s is the best there is: perfect.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Chapter 1’s promise, paid in full view',
    text: 'Lesson 1.2 pinned two prices on the array future’s door — access $O(1)$, head insert $O(n)$ — and this lesson pays both with named witnesses: berth 37’s computed address for the read, and a sixty-seven-shift ripple for the insert. Lesson 1.3 priced the constant class on a festival coach and called the berth read “the quietest superpower in this book”; the arithmetic in the next section is that superpower with its engine cover off. When the cost table’s first rows are printed in section 4, every cell will carry a witness you have already walked yourself.',
  },

  {
    kind: 'para',
    text: 'The plan for the rest of the lesson follows the contract. The next section walks the contiguous witness — the address law, the offset ledger, and the position-blind honesty that charges berth 1 and berth 72 the same single read. The section after it walks the insert trap — the ripple of shifting records that contiguity charges for making room, and the refusal that meets a full coach. Then come the cost table’s first rows with every witness named, and the close stands at the fixed-capacity door and points through it at chapter 3. One slab, three clauses, five stations — and by the end, the first structure on the table will have paid its way in public.',
  },
]
