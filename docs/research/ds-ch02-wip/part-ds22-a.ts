import type { Block } from '../../../src/data/library/types'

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
    text: 'The reservation office at Hadshi junction keeps its charts on one long wall: a strip for every coach, seventy-two berths to a strip, the whole eight-coach rake pinned in a row. Lesson 2.1 read that wall as our first structure and drew up its contract — the berths contiguous, the capacity fixed at seventy-two, any berth reached in one computed stride. This lesson walks underneath the wall. A chart strip inside the reservation system is not paper; it is a run of machine memory, and memory has a shape that never varies: a street of numbered boxes, one byte to a box, every box carrying its own number for its whole life. The stride that lesson 2.1 promised — $\\mathrm{base} + 4 \\cdot (i - 1)$ — was always a promise about that street, and today we price it to the byte.',
  },

  {
    kind: 'para',
    text: 'Begin with the unit, because everything else in the lesson is arithmetic on it. A **byte** is the machine’s smallest independently numbered box — eight bits, room enough for one small integer or one character of a name. A box’s number is its **address**, and the numbering has two habits worth saying aloud before anything is computed: it never skips, so the box after address 40 is address 41, always and everywhere; and it starts wherever the machine chooses to anchor it, not at some universal zero. Our PNR record — the four-byte passenger record that lesson 2.1 pinned to every berth — does not live in one box. It occupies four consecutive boxes, and its address is the number of the first of them. From here on, when a record is said to *sit at* an address, that is the whole meaning: the street number where its first byte opens.',
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The byte and the address',
    text: 'A **byte** is the smallest independently addressable unit of memory — eight bits. An **address** is the number the machine gives to one byte-sized box of the street. A multi-byte record’s address is the address of its first byte. The numbering is dense — every box has a successor, no box is skipped — and that denseness is exactly why a contiguous array can be walked by arithmetic instead of by search.',
  },

  {
    kind: 'para',
    text: 'Two more words and the vocabulary is complete. The **base address** — just *base*, from now on — is the address where an array’s first element opens; it is the anchor every offset in this chapter is measured from. An **offset** is a distance from that anchor, and the lesson will keep two denominations of it deliberately separate: the **element offset**, counted in records (how many cells sit before the one you want), and the **byte offset**, counted in boxes. The exchange rate between the denominations is the **element width** $w$ — the number of bytes one record occupies — and for the valley’s PNR records $w = 4$, pinned since lesson 2.1. One record ahead is four bytes ahead; a walk of eight records is a walk of 32 bytes; and the 168-record walk this chapter is heading for is a walk of 672. That multiplication — element offset times $w$ — is the quietest arithmetic in the chapter and the one the examination most loves to hide.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'address', def: 'The number the machine gives to one byte-sized box of memory; a record’s address is the address of its first byte.' },
      { term: 'base address', def: 'The address where an array’s first element opens; every offset in this chapter is measured from it.' },
      { term: 'offset', def: 'A distance from base. Element offsets count records; byte offsets count bytes; the two trade at $w$ bytes per record.' },
      { term: 'element width (w)', def: 'The size of one record in bytes — $w = 4$ for the PNR record; the silent multiplier inside every address formula.' },
      { term: 'LOC', def: 'The locator notation — $\\mathrm{LOC}(X)$ reads "the address of X"; the standing symbol of the address-arithmetic family.' },
      { term: 'reservation grid', def: 'The 2D array $R[1..8][1..72]$ — the rake’s eight coaches by seventy-two berths, one 4-byte PNR record per cell.' },
    ],
  },

  {
    kind: 'equation',
    latex: '\\text{byte offset} = \\text{element offset} \\times w, \\qquad w = 4',
    note: 'The exchange law of the whole lesson: the two denominations of every offset, and their rate. Every byte witness this chapter prints — 32, 672, 776, 2,304 — is an element offset multiplied by the silent partner $w$.',
  },

  {
    kind: 'para',
    text: 'Now recite the one-dimensional law, because every formula in this lesson is a remix of it. For an array $A$ of $w$-byte records numbered from 1, the address of record $i$ is $\\mathrm{base} + w \\cdot (i - 1)$. Read the shape slowly, once: base anchors the street; $w \\cdot (i - 1)$ is the distance down it; and the $-1$ is there because offsets count *predecessors*. Record 1 has nothing before it and sits at base exactly; record 9 has eight records ahead of it and sits eight widths down the street. The law is not a convention to be memorised — it is the definition of what "sitting in an array" means, folded once.',
  },

  {
    kind: 'formula',
    name: 'the 1D address law (records numbered from 1)',
    latex: '\\mathrm{LOC}(A[i]) = \\mathrm{base} + w \\cdot (i - 1)',
    note: 'The chapter’s foundation. On the roster, $w = 4$: position 1 sits at base + 0; Indrayani at position 9 at base + 4 × 8 = base + 32; position 15 at base + 4 × 14 = base + 56.',
  },

  {
    kind: 'derivation',
    title: 'Indrayani, priced as an address',
    statement: 'The 8:05 roster is a 1D array of fifteen 4-byte PNR records, positions 1 through 15. Price the record of Indrayani, who rides at position 9.',
    steps: [
      { label: 'Name the array', formula: 'A = \\mathrm{PNR}[1..15], \\quad w = 4', explanation: 'Fifteen records, numbered from 1 by the guard’s own counting — the railway counts from one, always.' },
      { label: 'Apply the 1D law', formula: '\\mathrm{LOC}(\\mathrm{PNR}[9]) = \\mathrm{base} + 4 \\cdot (9 - 1)', explanation: 'Position 9 enters the law as $i = 9$; nothing else in the walk is free choice.' },
      { label: 'Multiply', formula: '\\mathrm{base} + 4 \\times 8 = \\mathrm{base} + 32', explanation: 'Eight records precede position 9; at four bytes each they occupy 32 boxes of the street.' },
      { label: 'Read it back', explanation: 'The record opens at the thirty-second byte past the roster’s base — not the ninth byte, and not the thirty-sixth.' },
    ],
    result: 'Indrayani’s record sits at base + 32 — chapter 1’s ninth probe, now priced as an address (PIN B01).',
  },

  {
    kind: 'para',
    text: 'Pause on the honest reading of that result, because the $-1$ is where beginner arithmetic goes to die. The ninth record is not nine bytes in, and not thirty-six: the law prices predecessors, and position 9 has exactly eight of them. A candidate who writes $\\mathrm{base} + 4 \\cdot 9$ has silently priced position 10, whose eight-predecessor count is nine; a candidate who writes $\\mathrm{base} + 9$ has quoted an index and called it a distance. Both slips produce legal-looking arithmetic on the wrong quantity — the answer comes out plausible and the record comes out wrong, which is precisely the shape of an examination trap. When a walk in this book feels one step off, the first suspect is always the $-1$.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The off-by-one honesty',
    text: 'Offsets count predecessors. Record $i$ sits $i - 1$ widths past base, never $i$: position 9 of the roster is base + 32 (eight records ahead), not base + 36 (nine ahead — that is position 10). Every grid formula in this lesson inherits the same $-1$ — twice, once per index — and the examination’s favourite wrong answers are always the formula with one $-1$ dropped or one added. When your walk feels one berth off, check the counting before you check the multiplication.',
  },

  {
    kind: 'para',
    text: 'There is a second, quieter honesty in the derivation, and it runs straight back to chapter 1. When the guard walked the roster name by name, finding Indrayani cost nine probes; when the refunds desk asked the sorted column, the halving walk paid four. The machine pays neither. Given the index, it multiplies by the width, adds the base, and lands on the record in one stride — so the probe census of chapter 1 and the address arithmetic of this chapter are one story told twice: once as a count of work for a walking finger, once as a computation of place for a circuit. Lesson 2.1’s $O(1)$ access promise is this multiplication made good. The machine-level view underneath — memory as bytes, addresses as numbers, the scaled add the circuit actually performs — is the ground the CS:APP extract surveys for this chapter; this book borrows the headline and leaves the circuitry to the Computer Organisation and Architecture book, cross-referenced there.',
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
    text: 'One array is priced, and the day’s real declaration is bigger. The 8:05’s rake runs eight coaches — C1 through C8 — each with its seventy-two berths, and the reservation system stores the whole day as one structure with two indices per record: a coach index and a berth index. This is the chapter’s standing world, and it is time to declare it properly. A **two-dimensional array** is an array whose elements are addressed by a pair of indices — a row index and a column index — instead of one; the clerk’s chart wall is exactly that, a rectangle of records rather than a line of them. The reservation system names it $R$, and from this paragraph to the end of the chapter $R$ is the object every formula walks.',
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The reservation grid R[1..8][1..72]',
    text: 'A two-dimensional array of 8 rows (the coaches C1…C8) and 72 columns (the berths 1…72): the cell $R[i][j]$ holds the 4-byte PNR record of coach $i$’s berth $j$ — so $R[3][25]$ is coach 3, berth 25. The grid holds $8 \\times 72 = 576$ cells, $576 \\times 4 = 2{,}304$ bytes the whole rake (PIN B02). The object is literally a matrix, and the theory of matrices — their algebra and their products — belongs to the Mathematics shelf’s *Discrete Mathematics*, cross-referenced there; this book walks only their addresses.',
  },

  {
    kind: 'para',
    text: 'Count the grid before walking anywhere in it, because a census is the cheapest error-check there is. Eight coaches of seventy-two berths: $8 \\times 72 = 576$ cells. At four bytes a record, one coach’s whole strip spans $72 \\times 4 = 288$ bytes, and the entire grid spans $576 \\times 4 = 2{,}304$ bytes — the rake’s chart wall, priced as memory. That 2,304 is a fixed, declared quantity: the grid cannot grow mid-journey any more than a coach can sprout berths, and the capacity honesty of lesson 2.1 rides up one dimension unchanged. The census is also a fence for every walk to come. No legal byte offset on this grid can exceed 2,303, and no legal element offset can exceed 575 — a formula that walks a cell outside those bounds is wrong by construction, and the census catches it before any passenger does.',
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
    text: 'And now the question the whole lesson turns on. The machine’s memory is a street — one line of numbered boxes, first to last. The reservation grid is a picture — two directions, rows and columns, a rectangle. Somewhere between the clerk’s picture and the machine’s street, the two dimensions must be flattened into one: the 576 cells must be laid out in a single run, and the only freedom anyone has is the *order* of the laying. Whose neighbours are whose? Does berth 25 of coach 3 live next to its coachmates — berths 24 and 26 of coach 3 — or next to its berth-mates, berth 25 of coaches 2 and 4? Memory does not care, and the grid cannot remember. The layout is a choice, and exactly two honest choices exist.',
  },

  {
    kind: 'para',
    text: 'The first choice keeps coaches whole. Store all seventy-two berths of coach C1 as one run, then all of C2, and so on down to C8 — the coaches laid end to end. This is **row-major order**: the grid is stored row by row, and a berth’s street neighbours are its coachmates. The second choice keeps berths whole. Store the eight coaches’ versions of berth 1 as one run, then the eight of berth 2, up to berth 72 — the berth columns laid end to end. This is **column-major order**: the grid is stored column by column, and a berth’s street neighbours are the same berth number in the neighbouring coaches. Both maps hold all 576 cells; neither loses a byte; both are perfectly legal. They are also different maps — the same grid becomes two different streets, and the same berth receives two different addresses. The figure below draws both, with the disagreement measured between them.',
  },

  {
    kind: 'figure',
    caption: 'The grid dialect map — the 8 × 72 reservation grid drawn as two memory streets of the same 576 cells. Row-major (top) lays coaches C1…C8 end to end: berth (3, 25) sits 144 cells (two full coaches) plus 24 into C3 — element offset 168, byte 672. Column-major (below) lays the 72 berth columns end to end: the same berth sits 192 cells (24 full columns) plus 2 into column 25 — element offset 194, byte 776. Between the streets, the 26-element · 104-byte disagreement; at the corners, (1, 1) at base and (8, 72) at element offset 575 in both maps.',
    svg: ds22DialectMapSvg(),
  },

  {
    kind: 'para',
    text: 'Read the figure twice before any formula is written, because the picture carries the whole argument. In the row-major street, the marked cell sits inside the C3 block: two whole coach-strips before it, then twenty-four cells into its own coach — that is where 168 comes from, and no algebra is needed to see it. In the column-major street, the same berth sits far down the run: twenty-four whole berth-columns before it, then the third cell of column 25 — that is where 194 comes from. The two marks sit 26 cells apart on streets of identical length, and the bracket between them is the chapter’s first named disagreement: 26 elements, which at four bytes a cell is 104 bytes. Notice the corners as well: $(1, 1)$ is the first cell of both streets, and $(8, 72)$ is the last cell of both — element offset 575, one less than the census. The ends of the street are fixed by counting; only the middle is negotiable.',
  },

  {
    kind: 'para',
    text: 'The two maps are conventions, not discoveries, and the world splits on them the way the register records. The languages this book’s readers will write in — C, Java, Python — store two-dimensional arrays row-major; Fortran, MATLAB and R store their matrices column-major. The internet register banked for this chapter — Wikipedia’s row- and column-major entry, and the GeeksforGeeks address-calculation census — lists the same division and the same two formula families; it is cited here as source, and every walk in this lesson is our own, on the valley’s own grid. Nothing about the reservation grid forces either choice: the chart wall happens to be pinned coach by coach, which makes the office row-major by habit, but the machine would accept either map without complaint. What the choice forces is the discipline — an address formula must name the layout that was actually used, because the grid itself does not know its own map. The next section walks both maps on one berth, slowly, with every multiplication shown.',
  },
]
