import type { Block } from '../../../src/data/library/types'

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
    text: 'Chapter 1 priced the berth read on faith: the address of berth $i$, lesson 1.3 said, is the base plus the berth number, and the register rounded the details away. The contiguous slab lets us open the engine cover, and what is inside is almost embarrassingly plain. Berth 1 rides at the base itself — zero bytes in. Berth 2 begins four bytes in, exactly where berth 1’s record ends. Berth 3 begins eight bytes in. This is not a pattern to admire; it is the slab’s rhythm made arithmetic: each berth stands one record width, four bytes, further along than the berth before it. The address law of the one-dimensional array follows in one line, and it is the most reused formula in this book.',
  },

  {
    kind: 'formula',
    name: 'The berth address law — one dimension',
    latex: '\\mathrm{LOC}(\\text{berth } i) \\;=\\; \\mathrm{base} + w \\cdot (i - 1), \\qquad w = 4 \\text{ bytes}',
    note: 'The location of berth $i$ is the base address plus the record width $w$ times the number of steps walked from berth 1 — which is $i - 1$ on a railway that counts berths from 1. The width $w$ is the formula’s silent partner: change the record and every offset changes with it.',
  },

  {
    kind: 'derivation',
    title: 'Where berth 37 lives — the address computed, not searched',
    statement: 'Coach C2 holds one 4-byte roster record per berth, berths numbered from 1, and the slab begins at the base address. The task: compute where berth 37’s record rides, without visiting a single berth on the way.',
    steps: [
      {
        label: 'Berth 1 rides at the base',
        formula: 'w \\cdot 0 = 0',
        explanation: 'The first record begins exactly at the slab’s start — zero bytes in. Every offset in this lesson is a distance from this berth, which is why the count of walked berths starts at zero.',
      },
      {
        label: 'Each step along the strip is one record width',
        formula: 'w = 4 \\text{ bytes}',
        explanation: 'Berth $i + 1$ begins exactly where berth $i$ ends — four bytes further along. This is the contiguity clause doing arithmetic: adjacency is not stored anywhere, it is measured.',
      },
      {
        label: 'Berth i is i − 1 steps from the base',
        formula: '\\text{offset}(i) = w \\cdot (i - 1)',
        explanation: 'Berth 2 is one step in, berth 3 is two steps in, and berth $i$ is $i - 1$ steps in. The minus one is not decoration — it is berth 1’s head start at the base, and forgetting it is the classic off-by-one of address arithmetic.',
      },
      {
        label: 'Evaluate the law at berth 37',
        formula: '4 \\cdot (37 - 1) = 4 \\times 36 = 144',
        explanation: 'Thirty-six walked berths at four bytes each: one hundred forty-four. The whole computation is one multiplication and one addition — the berth number and the record width meet once and are done.',
      },
    ],
    result: 'Berth 37’s record rides at $\\mathrm{base} + 144$ — computed in one line, searched nowhere.',
  },

  {
    kind: 'para',
    text: 'The ledger below runs the law on five berths of coach C2, and one of them should look familiar. Berth 9 is Indrayani’s — position 9 on the chapter 1 roster, the name the by-name scan hunted through nine probes — and the law prices her record’s place in the slab at $\\mathrm{base} + 32$. That is chapter 1’s probe story told in bytes: the scan that read nine rows to find her was a search through unorganised names, but the berth that holds her record was never searched for at all; it was computed. The same one-line law prices the mid-coach berth 40 at $\\mathrm{base} + 156$ and the tail at $\\mathrm{base} + 284$. No berth on the strip asks for a different method — the law is one line, and it covers all seventy-two.',
  },

  {
    kind: 'table',
    caption: 'The offset ledger — five berths of coach C2, every address the same one-step arithmetic. Berth 9 is chapter 1’s Indrayani walk priced as memory.',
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
    text: 'Now the honesty that makes the access row famous: the law is position-blind. Berth 1 costs one multiplication by zero — $\\mathrm{base} + 0$ — and berth 72 costs one multiplication by 71 — $\\mathrm{base} + 284$ — and the difference between those two answers, all 284 bytes of it, is invisible to the price. Neither read consults a record on the way; neither read cares whether the coach is empty, half-full or sold out. Chapter 1’s register priced the computed read at one probe — a read with no verdict — and the slab explains why that price cannot grow: the arithmetic is fixed work, the fetch is one access, and access on an array is $O(1)$ not because the coach is small but because the coach’s size never enters the computation.',
  },

  {
    kind: 'para',
    text: 'Contiguity also prices the walks between berths, and it prices them symmetrically — this is the adjacency honesty. From berth 37, berth 60 is $60 - 37 = 23$ berths forward: twenty-three record widths, $23 \\times 4 = 92$ bytes along the slab. From berth 37 again, berth 1 is $37 - 1 = 36$ berths back: $36 \\times 4 = 144$ bytes — and notice, before the coincidence escapes, that 144 is exactly berth 37’s own offset from the base. It is no coincidence at all: walking 36 berths back from berth 37 lands on berth 1, which rides at $\\mathrm{base} + 0$, and the two computations are the same subtraction wearing different uniforms. Distance on a contiguous slab is always one subtraction of berth numbers — forward and backward are ledger conventions, because memory itself has no direction, only addresses that grow.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The address law is the whole access story',
    text: 'For a contiguous array of identical records, the location of berth $i$ is $\\mathrm{base} + w \\cdot (i - 1)$, and the distance between berths $a$ and $b$ is $w \\cdot |b - a|$ — one multiplication either way. Access is $O(1)$ and adjacency is $O(1)$ because both are computed, never searched. Every constant price in this lesson is that law wearing a railway uniform; every trap in the next section is what the same law charges for making room in a full slab.',
  },

  {
    kind: 'para',
    text: 'Priced, then, are the verbs that never move a record: access is one computed read. But the List contract of lesson 1.2 promised five verbs, and the remaining honest prices belong to the verbs that rearrange — insert, which must make room, delete, which must close ranks, and update, which only repaints. On a contiguous slab these split into two different worlds, and the split is the whole cost story of the array. The next section walks the expensive world first, because it hides the lesson’s one genuine trap.',
  },

  { kind: 'heading', text: 'The insert trap — the ripple and the refusal' },

  {
    kind: 'para',
    text: 'Begin on the roomy morning coach, because the ripple is easiest to watch where it ends safely. The 8:05’s roster rides berths 1 to 15 of C2; berths 16 to 72 stand empty. A late booking arrives with a plain request — berth 5, next to a relative holding berth 4 — and the clerk must make room. On a contiguous slab, making room is moving records: a record cannot simply float between berths, so every record from berth 5 to the tail of the roster must step one berth along. The eleven records standing at berths 5 through 15 each move one berth toward the tail — berth 5’s record to berth 6, berth 15’s to berth 16 — and the newcomer’s record is written into the opened gap at berth 5. Eleven shifts, one write, and the roster has grown to sixteen records inside a 72-berth slab: the booking succeeds because berth 16 existed, empty, to absorb the ripple.',
  },

  {
    kind: 'para',
    text: 'Now the sell-out run, when the coach is full: seventy-two records in seventy-two berths, not one free slot, capacity reached exactly. The same booking arrives — berth 5, the same request — and the same ripple is priced before anyone moves. The records standing at berths 5 through 71 must re-seat into berths 6 through 72: that is $72 - 5 = 67$ shifts, and the block that receives them is exactly the berths 6..72 of the strip. But the ripple does not end there, because the record at berth 72 must also step — into berth 73. No such berth exists. The slab was poured at seventy-two slots; the memory beyond it belongs to other data; the array cannot grow mid-journey. A coach that cannot hold a seventy-third record must refuse somebody, and the honest reservation system refuses the booking that would create the surplus: the would-be 73rd passenger is turned away at the door.',
  },

  {
    kind: 'para',
    text: 'Hold the two ledgers side by side, because they price the same verb and they do not agree — that disagreement is the trap. The completed ledger: the honest system counts first, finds 72 records in 72 berths, and refuses the new booking before a single record moves; a refused insert costs zero shifts. The demanded ledger: had a berth stood free at the tail, the same booking would have paid its ripple in full — 67 shifts, each one a record read from one berth and written to the next. Both ledgers are true, and the second is the one the cost table cares about, because it is the one that grows: at berth 5 the ripple is 67 shifts wide; at berth 1 it is $72 - 1 = 71$; on a coach of $n$ berths, a head-berth ripple demands $n - 1$ shifts. The refusal is a constant check; the insert it refuses is a linear verb.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The clerk who shifts first',
    text: 'Run the ripple before running the count, and you discover the wall only at the tail: sixty-seven records re-seat, and then the last of them steps toward berth 73 — a berth no builder ever poured. A record pushed off the end of a slab is not refused; it is lost, overwritten into whatever memory happens to sit beyond the coach. The honest algorithm counts first: 72 records already fill 72 berths, the would-be 73rd is refused at the door, and not one record moves. The 67-shift ripple is real all the same — it is the bill the insert pays whenever room exists, and the bill that grows with the coach.',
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
      'Take the coach as it rolls on the sell-out run: 72 roster records in 72 berths, capacity 72, not one free slot — and a late booking that wants berth 5, next to a relative at berth 4.',
      'So, price the ripple before anyone moves: the records standing at berths 5 through 71 must re-seat into berths 6 through 72, which is $72 - 5 = 67$ shifts.',
      'Now, the wall: the record at berth 72 must step into berth 73 — and berth 73 was never built. The slab was poured at 72 slots, the memory beyond it is spoken for, and the array cannot grow mid-journey.',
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
    text: 'Deletion runs the ripple in reverse, and one seat in the coach deletes for free. Cancel berth 72 — the last booking on a full coach — and nothing moves: the record is cleared where it sits, the roster count falls from seventy-two to seventy-one, and the emptied berth still rides at $\\mathrm{base} + 284$, simply unwritten. This is the tail-delete honesty: the only delete that shifts nothing is the delete at the tail, because no records stand behind it to close ranks. Delete anywhere else re-seats the block that does stand behind it — cancelling berth 5 on the full coach pulls the records at berths 6..72 one berth toward the head, the same sixty-seven-record block walking back. The delete row mirrors the insert row exactly: $O(1)$ at the tail, $O(n)$ anywhere a block must close ranks.',
  },

  {
    kind: 'para',
    text: 'The update verb is cheaper still, and it is worth being precise about why. A passenger at berth 40 exchanges tickets — the record’s contents must change — and the system answers by overwriting the four bytes at $\\mathrm{base} + 156$: one computed address, one read, one write, zero shifts. Nothing about the berth’s position changes; only the payload does. This is the in-place honesty of the array: an update changes a record’s contents at its berth, while an insert changes which records ride which berths. The two verbs look alike in a reservation ledger — both are “a change to the coach” — and they are priced a complexity class apart, $O(1)$ against $O(n)$. Examinations and production incidents alike are built on the confusion between them, and the distinction is always the same question: does the operation repaint a berth, or does it re-seat the house?',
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
