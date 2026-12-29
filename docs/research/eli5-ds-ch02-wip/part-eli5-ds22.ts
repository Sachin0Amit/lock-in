import type { Lesson } from '../../src/data/library/types'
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


export const lesson22: Lesson = {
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
