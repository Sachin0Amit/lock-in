import type { Block } from '../../../src/data/library/types'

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
    text: 'Chapter 1 promised a cost table and refused to print it, because a table of prices without witnesses is a table of opinions. The 72-berth coach has now walked every witness this lesson needs, and the first rows can be printed with each price tied to a named event. The census below is the honest one: four operations, four prices, and not one price quoted without the walk that earned it. This is the grid on which every later structure in this book will be measured — the stack and the queue of chapter 4, the trees and tables after them — and the array sets the standard simply by being first.',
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
    text: 'Read the table twice — once down the cost column, once across the witness column. Down the costs: three constant rows and one linear row, out of the same slab, under the same contract — the array is the first structure this book has priced completely, and its profile is not uniform. Access is $O(1)$ because the address is computed; update is $O(1)$ because a berth is repainted in place; tail delete is $O(1)$ because nothing stands behind the tail; insert is $O(n)$ because making room means re-seating every record that stands behind the gap. Across the witnesses: base + 144, zero shifts, 67 shifts, zero shifts — numbers you have already walked yourself, not prices taken on authority. That is the standard every table in this book will be held to: no row without its walk.',
  },

  {
    kind: 'para',
    text: 'The four rows tell one story if you let them: contiguity buys the arithmetic and charges the shifting. Every constant row is the computed address being spent — a read, a repaint, a clear at the tail — and the linear row is the same contiguity being paid for: because the records touch, a new record cannot join the middle without pushing the whole neighbourhood along. The buy and the charge are the same fact. If the records did not touch, the arithmetic would die — no computed addresses, no $O(1)$ reads — but the ripple would die too, because records that do not touch need not shove each other along to make room. No structure in this book escapes that coupling; each merely chooses where to stand on it.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The trade, named once',
    text: 'Contiguity BUYS the arithmetic and CHARGES the shifting — one clause, two consequences, and no version of the array that keeps the first while refusing the second. When chapter 3’s linked list walks onto this table, it will make the opposite trade at the same counter: it gives up the computed address (access becomes a walk down couplings) to buy the cheap insert (re-couple two links, move no house). Neither structure wins; each is a priced answer, and the engineer’s question is always which price the day’s work actually pays.',
  },

  {
    kind: 'para',
    text: 'Which is why the honest question about the array is never “is it good?” but “what does the day’s work look like?”. A boarding morning is array weather: the guard’s checks are computed reads, berth after berth, each $O(1)$, and the roster rarely rearranges — the slab’s cheap rows carry the day. A cancellations afternoon is mild weather: tail cancels are free, and mid-coach cancels pay a ripple the timetable can absorb. A group-booking rush is array storm: every request wants adjacent berths, every insert opens a mid-coach gap, and the ripple runs all day at $O(n)$ a time. Chapter 1 taught the register precisely so that days could be priced before structures are chosen, and the first priced structure already earns the lesson.',
  },

  { kind: 'heading', text: 'The fixed-capacity door' },

  {
    kind: 'para',
    text: 'Close the lesson where the contract closes: at the walls the array cannot move. The slab cannot grow — the 73rd booking is refused, whatever its berth preference, because seventy-two slots were poured and no more exist. It cannot shrink its way to savings — an emptied berth still costs its four bytes, because the slab was paid for at build time and keeps its shape empty or full. It cannot insert mid-coach without the ripple, and it cannot delete mid-coach without the mirror ripple. None of these are bugs; they are the fixed-capacity clause read honestly, and every one of them is a door.',
  },

  {
    kind: 'para',
    text: 'Chapter 3 stands on the other side of that door, and it is worth naming what it sells. The linked list keeps the roster as separate pages — one record per page, coupled by links — so that making room means re-coupling: a new page joins between two neighbours, two links change, and no record moves at all. A coach that grows by re-coupling never shifts a full house, and its insert is $O(1)$ wherever the gap is found. The price is the mirror of the array’s: the linked list has no slab, so it has no computed addresses — reaching berth $i$ means walking $i$ couplings from the head, and access becomes $O(n)$. Chapter 1’s two futures were drawn as two doors with two price tags; this lesson has now lived inside one of them, and chapter 3 lives inside the other. The coupling answers the fixed-capacity honesty — that is the doorstep, and it is named.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens — a standing question family',
    text: 'The GATE CSE syllabus examines exactly this lesson’s centre: identify the time complexity of array operations, and trace what an insert or delete moves. The classic distractors are all in this lesson — the depth of the berth (position does not price access; the address is computed), the size of the coach (72 berths or a coach twice the size, the class never moves), and the confusion of update with insert (repaint the berth, or re-seat the house). Exam-style drills on this pattern appear in the exercises below; they are styled on the question family, never lifted from any past paper.',
  },

  {
    kind: 'para',
    text: 'One more piece of the same slab waits inside this chapter itself. Coach C2 is one row of the rake’s reservation grid — eight coaches by seventy-two berths — and the arithmetic that priced a berth can price a grid cell, once the two numbering dialects are walked honestly. Lesson 2.2 opens that grid: the row-major and column-major walks, the two dialects’ disagreement over a single berth’s address, and the three-dimensional rake above them. Lesson 2.3 then hands the slab characters — the station-name boards as arrays of bytes — and finds the contract holding there too. The contiguous contract is the foundation this chapter stands on; the next two lessons build on it, and chapter 3 arrives at its door.',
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
          'The law is $\\mathrm{base} + 4 \\cdot (i - 1)$: berth 37 stands 36 berths — thirty-six record widths — from the base, and $4 \\times 36 = 144$. Option 0 forgets the 4-byte width entirely — a berth number is not a byte count. Option 1 multiplies correctly but walks 37 berths instead of 36, forgetting that berth 1 itself rides at the base, so only $i - 1$ widths are walked. Option 2 quotes a correct offset for the wrong berth — 284 is berth 72’s address, $4 \\times 71$. Option 4 counts walked berths in the wrong place (71 belongs to berth 72) and drops the width, naming berths where bytes are required. Only option 3 walks 36 berths and multiplies by the width.',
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
          'Capacity is the wall: the slab was declared with 72 slots, all 72 hold records, and a 73rd record has no bytes to ride — the array cannot grow, so the booking is refused at the door, at zero shifts. Option 1 misreads the mechanism: berth 5 being occupied is exactly what a shift ripple solves whenever room exists; the wall stands at the tail, not at the gap. Option 2 invents a promise — nothing in the array contract keeps records sorted; ascending order is a property of the roster’s data, not of the slab. Option 3 is simply false — shifting records between berths is precisely what memory does well, and the ripple is attempted arithmetic, not an impossibility. Option 4 describes a constraint that never arises: records move whole, four bytes at a time.',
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
          'The block standing at berths 5..71 counts $71 - 5 + 1 = 67$ records, which is also $72 - 5$: sixty-seven shifts, landing in berths 6..72 — and the record at berth 72 is the one left demanding a berth 73 that does not exist. Option 0 miscounts by stopping at berth 70. Option 2 includes the tail record among the movers, but its destination — berth 73 — cannot be built; that demand is the refusal, not a completed shift. Option 3 overruns: even a head-berth ripple moves only 71 records (berths 1 through 71), never 72, because the last destination is always the impossible berth 73. Option 4 imagines a local shuffle; on a contiguous slab every record behind the gap moves, all the way to the tail.',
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
          'Cancelling berth 72 clears the last record where it sits — no record stands behind the tail, so nothing closes ranks: zero shifts, $O(1)$. Option 0 is the dearest insert: the head ripple re-seats 71 records. Option 1 is this lesson’s witness ripple: 67 shifts. Option 3 is the seductive middle — a berth-36 insert still re-seats $72 - 36 = 36$ records, and a ripple half the coach long is the same class as a ripple the whole coach long. Option 2 hides a mirror ripple: deleting berth 5 pulls the 67 records at berths 6..72 one berth toward the head — mid-coach delete is $O(n)$; only the tail deletes for free.',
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
          'Access is computed, not walked: every berth’s address is $\\mathrm{base} + 4 \\cdot (i - 1)$ — one multiplication and one addition — and the fetch is one read, whichever $i$ you name. Berth 1 computes $\\mathrm{base} + 0$, berth 37 computes $\\mathrm{base} + 144$, berth 72 computes $\\mathrm{base} + 284$, and all three computations are the same size. Option 0 mistakes depth for cost: 284 bytes is a distance, and the arithmetic does not travel it. Option 1 invents a middle premium — position names an address, never a surcharge. Option 2 describes a scan: nothing in a computed read touches berth 1, and there is no order to obey. Option 4 imports the roster’s history into the slab’s geometry — the slab has no memory of who booked when, only of berth numbers and bytes.',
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
            q: 'Walk the address law on coach C2. Compute the byte offset of berths 1, 9, 37, 40 and 72, showing the multiplication for each; then say which berth chapter 1 already met, and at which address its record rides.',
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
                caption: 'The offset ladder for this solution: berths 1, 37, 40 and 72 as rungs — each bar’s length is the walked-berths count times the 4-byte width, and every address is one multiplication from the berth number.',
                svg: ds21OffsetLadderSvg(),
              },
            ],
          },
          {
            q: 'The adjacency census. A guard stands at berth 37 of coach C2 and is asked to walk to berth 60; later, from berth 37 again, to walk to berth 1. State each walk in berths and in bytes, and explain why neither walk ever needs to visit the berths in between.',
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
              'Take (a) first: to open a gap at berth 5, every record from berth 5 to the tail of the roster must step one berth along — the records standing at berths 5 through 15.',
              'So, that block is $15 - 5 + 1 = 11$ records: eleven shifts into berths 6 through 16, and the newcomer’s record is written at berth 5.',
              'Check the landing: berth 16 stood empty, so the ripple has somewhere to end — the booking succeeds, and the roster grows to sixteen records, still inside the 72-berth slab.',
              'Now, (b): the full coach has no empty berth, so the honest system counts first — 72 records already fill 72 berths — and refuses the would-be 73rd booking at the door, at zero shifts.',
              'So, the refused ripple would have re-seated the records at berths 5 through 71 into berths 6 through 72 — $72 - 5 = 67$ shifts — and then demanded berth 73 for the tail record, a berth no builder poured.',
              'Hence the two ledgers: the refusal is a constant-time check; the insert it refuses is a linear verb — 11 shifts on the roomy roster, 67 demanded on the full one, $O(n)$ in general.',
            ],
            answer: '(a) 11 shifts — records 5..15 move to 6..16, berth 16 was free, the booking succeeds. (b) Refused at zero shifts — the check comes first; the ripple would have demanded 67 shifts (72 − 5) plus a berth 73 that cannot exist.',
          },
          {
            q: 'The head-berth worst case. Price the insert that wants berth 1 of the full 72-berth coach, compare its ripple with the berth-5 booking’s, and explain why both carry the same class $O(n)$ even though their shift counts differ.',
            solution: [
              'Take the head booking: to open a gap at berth 1, the records standing at berths 1 through 71 must re-seat into berths 2 through 72 — that is $72 - 1 = 71$ shifts.',
              'So, the tail record at berth 72 is again the surplus — it would need berth 73, which does not exist — and the honest system, counting first, refuses the booking at zero shifts.',
              'Now, compare: the berth-5 ripple demands 67 shifts and the berth-1 ripple demands 71 — four shifts apart on a 72-berth coach.',
              'Check the class: both ripples grow in lockstep with the coach — a booking at berth $i$ demands $72 - i$ shifts — so growing the coach grows either ripple in the same proportion.',
              'Hence both are $O(n)$: the register deliberately cannot see the difference between 67 and 71, because the growth rate, not the count, decides the row — and the head berth is simply the ripple’s worst case.',
            ],
            answer: 'Berth 1 demands 71 shifts (72 − 1) against berth 5’s 67 (72 − 5); both grow linearly with the coach — the same cost-table row, $O(n)$, with the head as the worst case.',
          },
          {
            q: 'Update against insert, next door to each other. The 8:05 roster rides berths 1..15 of coach C2. Two requests arrive: (i) Indrayani’s ticket is re-issued — the record at berth 9 must be corrected; (ii) a new passenger is seated at berth 10. Price both requests, and name the distinction that puts them in different complexity classes.',
            solution: [
              'Take request (i): a correction changes a record’s contents, not its berth — the system computes berth 9’s address, $4 \\times 8 = 32$, so $\\mathrm{base} + 32$, and overwrites the four bytes in place.',
              'So, the cost is one computed address, one read and one write — zero shifts — priced $O(1)$.',
              'Now, request (ii): seating a new passenger at berth 10 opens a gap, so the records at berths 10 through 15 must step to berths 11 through 16 — $15 - 10 + 1 = 6$ shifts — and the newcomer is written at berth 10.',
              'Check the landing: berth 16 stood empty, so the booking succeeds and the roster grows to sixteen records.',
              'Hence the distinction: update repaints a berth in place — the record never moves — while insert re-seats the house behind the gap, one berth at a time; the repaint is $O(1)$, the re-seat is $O(n)$, and the two verbs are a complexity class apart even at neighbouring berths.',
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
              'Take the four verbs one at a time, and pin each to a walk already made in this lesson.',
              'So, access: the address is computed — berth 37 at $4 \\times 36 = 144$, so $\\mathrm{base} + 144$ — one read, never a search: $O(1)$.',
              'So, update: berth 40’s record is overwritten at $\\mathrm{base} + 156$, in place — zero shifts: $O(1)$.',
              'Now, insert at berth $i$: the ripple — 67 shifts demanded at berth 5 ($72 - 5$), 71 at the head ($72 - 1$) — grows with the coach: $O(n)$; on a full coach the would-be 73rd record is refused at the door.',
              'Check the tail delete: cancelling berth 72 clears the last record where it sits — nothing stands behind the tail — zero shifts: $O(1)$.',
              'Hence the two properties are one property: contiguity — the records touch, so addresses are computed (the buy: three constant rows) and so records must shove along to make room (the charge: the linear row).',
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
              'Take the arithmetic: a berth-5 booking on the full coach re-seats the records at berths 5..71 into berths 6..72 — $72 - 5 = 67$ shifts — and leaves the record at berth 72 demanding berth 73.',
              'So, the slab ends at berth 72: seventy-two slots were poured at build time, the array cannot grow mid-journey, and seventy-two records plus one newcomer is one record too many — the 73rd cannot ride.',
              'Now, the naive clerk shifts first and discovers the wall only at the tail: the last displaced record would step off the end of the slab, into memory that belongs to other data — a record lost, not refused.',
              'Check the honest clerk: count before moving — 72 records already fill 72 berths — so the booking is refused at the door, at zero shifts, and nothing is lost; the refusal is a constant-time check standing guard over a linear-time verb.',
              'Hence the door: chapter 3’s linked list answers the capacity charge — a coach that grows by re-coupling, a new page joined between neighbours, no house shifted, insert $O(1)$ wherever the gap is found — and it pays with its access, which walks couplings from the head at $O(n)$: the opposite trade at the same counter.',
            ],
            answer: 'The 73rd record cannot ride — 67 shifts re-seat berths 5..71 into 6..72 and berth 73 was never built; the naive clerk loses the tail record off the slab’s end, the honest clerk refuses the booking after one capacity check at zero shifts, and chapter 3’s linked list buys the cheap insert by selling the computed read.',
          },
        ],
      },
    ],
  },
]
