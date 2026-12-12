import type { Block } from '../../../src/data/library/types'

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
    text: 'Walk the first map slowly, the way the mason who laid it would. The row-major street is built by one rule: whole coaches first, then the berth’s place inside its own coach. To address berth $(i, j)$ — coach $i$, berth $j$ — the street asks two questions and adds the answers. How many cells sit in the full coaches above coach $i$? That is $(i - 1)$ whole coaches of 72 cells each. How many cells sit before berth $j$ inside coach $i$ itself? That is $j - 1$. The element offset is the sum of the two answers, and the byte offset is that sum times $w$. Nothing in the walk is deeper than counting in two denominations — which is why the arithmetic, once walked, never has to be re-derived.',
  },

  {
    kind: 'formula',
    name: 'the row-major law (records numbered from 1)',
    latex: '\\mathrm{LOC}(R[i][j]) = \\mathrm{base} + 4 \\cdot (72(i-1) + (j-1))',
    note: 'The grid’s first dialect: whole coaches first (72 cells each), then the berth’s place inside its coach. The general m × n form is base + w · (n(i − 1) + (j − 1)) — the row length n scales the row index.',
  },

  {
    kind: 'para',
    text: 'The formula is not handed down on tablets; it is the 1D law applied twice, and the derivation deserves one slow pass because it explains *why* the 72 scales the coach index. Read the grid as an array of coaches: eight elements, each element a whole coach-strip of seventy-two berths. A coach-strip weighs $72 \\times 4 = 288$ bytes, so coach $i$’s strip opens at $\\mathrm{base} + 288 \\cdot (i - 1)$ — the 1D law running on the outer array, whose element width happens to be a whole strip. Inside that strip, berth $j$ follows the same law again: add $4 \\cdot (j - 1)$. Collect the terms, factor out one width, and the street law appears — the nesting is the whole secret, and it is exactly how C and Java read a two-dimensional declaration: an array of arrays, outer law and inner law sharing one base.',
  },

  {
    kind: 'derivation',
    title: 'Where the row-major formula comes from',
    statement: 'Derive the row-major street law from the 1D law by reading the grid as an array of coach-strips.',
    steps: [
      { label: 'Name the nesting', formula: 'R = \\text{an array of } 8 \\text{ coach-strips, each } 72 \\text{ berths}', explanation: 'The outer array holds 8 elements, and its element width is a whole strip: $72 \\times 4 = 288$ bytes.' },
      { label: 'Price the outer walk', formula: '\\text{coach } i \\text{ opens at } \\mathrm{base} + 288 \\cdot (i-1)', explanation: 'The 1D law on the array of coaches: $i - 1$ full strips precede coach $i$, each 288 bytes wide.' },
      { label: 'Price the inner walk', formula: '\\text{berth } j \\text{ adds } 4 \\cdot (j-1)', explanation: 'Inside the strip the same 1D law runs again, now with $w = 4$ on the berths.' },
      { label: 'Factor the width', formula: '\\mathrm{base} + 4 \\cdot (72(i-1) + (j-1))', explanation: '288 = 4 × 72, so the distributive law gathers a single factor of $w$ over both terms — the row-major street law.' },
    ],
    result: 'Row-major is the 1D law applied twice — once to the array of coaches, once inside each coach — with the width factored out once.',
  },

  {
    kind: 'para',
    text: 'Now walk the law on the berth the pins have waiting. The target is coach 3, berth 25 — $R[3][25]$, the record this chapter will keep returning to the way chapter 1 kept returning to Indrayani’s row. Every step below is one subtraction or one multiplication, and the ledger that follows the walk keeps the same arithmetic in rows.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Walk the row-major map to berth (3, 25)',
    steps: [
      'Take the declaration exactly as printed: $R[1..8][1..72]$, records of $w = 4$ bytes, stored row-major — coaches C1 through C8 laid end to end down the street.',
      'So, price the full coaches first: coach 3 has two whole coaches above it, and each holds 72 cells — $72 \\times (3 - 1) = 144$ cells.',
      'Now, price the berth inside its own coach: berth 25 has twenty-four berths before it — $25 - 1 = 24$ cells.',
      'Check the element offset: $144 + 24 = 168$ — the record is the 169th cell of the street; 168 cells precede it.',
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
    text: 'Read the walk as the guard would run a finger down the chart wall: skip two whole strips — 144 cells — then count off twenty-four doors into coach 3’s strip, and the record opens 672 bytes down the street. The walk also shows what row-major *buys*: adjacency inside the coach. Berths 24, 25 and 26 of one coach are consecutive cells, a coach’s whole strip is one unbroken 288-byte run, and any job that works a coach at a time — the conductor’s round, the berth audit — walks the street forward without a single jump. The machine likes the same property for its own reasons: a run of consecutive bytes is a run the hardware fetches cheaply, and the deep version of that story — cache lines, hierarchies, the price of a miss — belongs to the Computer Organisation and Architecture book, cross-referenced there and only named here.',
  },

  {
    kind: 'para',
    text: 'The second mason answers the other preference. The column-major street is built berth by berth: the eight coaches’ versions of berth 1 as one run, then the eight of berth 2, and so on to berth 72. Now the two questions invert their roles. How many cells sit in the full berth-columns before berth $j$’s column? That is $(j - 1)$ whole columns of 8 cells each. How many cells sit before coach $i$ inside its own column? That is $i - 1$. The same two denominations, the same addition — but the scales have swapped places, and that swap alone moves addresses by hundreds of bytes on this grid.',
  },

  {
    kind: 'formula',
    name: 'the column-major law (records numbered from 1)',
    latex: '\\mathrm{LOC}(R[i][j]) = \\mathrm{base} + 4 \\cdot (8(j-1) + (i-1))',
    note: 'The grid’s second dialect: whole berth-columns first (8 cells each), then the coach’s place inside its column. The general m × n form is base + w · (m(j − 1) + (i − 1)) — the column height m scales the column index.',
  },

  {
    kind: 'para',
    text: 'The same nesting derivation builds this law, with the roles exchanged. Read the grid as an array of berth-columns: seventy-two elements, each a column of eight coaches. A column weighs $8 \\times 4 = 32$ bytes, so berth $j$’s column opens at $\\mathrm{base} + 32 \\cdot (j - 1)$ — the 1D law on the outer array of columns — and inside the column, coach $i$ adds $4 \\cdot (i - 1)$. Factored, that is $\\mathrm{base} + 4 \\cdot (8(j-1) + (i-1))$. The number 32 rides twice in this chapter, once as Indrayani’s roster offset and once as the column-major stride — a coincidence of small arithmetic, not a shared meaning. The two derivations differ by exactly one exchange, strips of 72 against columns of 8, and that exchange is the entire disagreement between the dialects.',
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
    text: 'Set the two walks side by side and the lesson’s first named witness falls out by subtraction. Row-major places the record at element offset 168; column-major places the same record at 194. The distance between the two portraits is $194 - 168 = 26$ cells, and at four bytes a cell that is $26 \\times 4 = 104$ bytes — the **disagreement witness**: one berth, two addresses, 104 bytes apart. Neither map is wrong and neither arithmetic slipped; the two dialects simply disagree about what "next to" means, and the disagreement is measured, not argued. What the witness buys is a fence. Any formula that claims to give *the* address of $R[3][25]$ without naming its dialect is 104 bytes from being half wrong, every single time it is applied.',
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
    text: 'An address is never "where the record is"; it is "where the record is *under a named layout*". The grid holds 576 cells either way; the street is 2,304 bytes either way; the first cell and the last cell sit at the ends either way. Only the middle moves — by 26 cells for berth (3, 25). The layout is a convention the program must know and the grid itself cannot remember.',
  },

  {
    kind: 'para',
    text: 'Anchor the two maps at their corners, because corners are where conventions run out of room. Berth $(1, 1)$: row-major gives $72 \\cdot 0 + 0 = 0$; column-major gives $8 \\cdot 0 + 0 = 0$. The first cell is the first cell — both dialects place it at base, byte 0. Berth $(8, 72)$: row-major gives $72 \\cdot 7 + 71 = 575$; column-major gives $8 \\cdot 71 + 7 = 575$. The last cell is the last cell — both dialects place it at element offset 575, one less than the census, opening at byte 2,300 with the grid ending at 2,304. The two ends of the street are fixed by counting; everything between them is the layout’s choice. And that is a free examination check: the last element’s offset is always cell-count minus one, in every dialect, under every counting — a formula that walks $(8, 72)$ anywhere but 575 is wrong before its arithmetic even starts.',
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
    text: 'Now draw the whole lesson on one street. The figure below lays the grid’s memory as a single numbered run — base at the left, the 2,304-byte span to the right — and drops the two portraits of one berth onto it: row-major at byte 672, column-major at byte 776, with the 104-byte gap bracketed between them. Beneath, the roster makes a second appearance as its own small array: fifteen records, four bytes each, Indrayani’s position-9 record at base + 32. Two arrays, two bases, one law — the offsets on both are measured from their own array’s base, and no offset from one may ever be spent on the other.',
  },

  {
    kind: 'figure',
    caption: 'The offset street — the grid’s 2,304 bytes drawn as one numbered street from base, with berth (3, 25)’s row-major portrait landing at byte 672 and its column-major portrait at byte 776, the 104-byte disagreement bracketed between. Beneath, the 1D roster as its own array — fifteen 4-byte records, Indrayani’s position-9 record at base + 32, the roster’s own law priced on the guard’s ledger.',
    svg: ds22OffsetStreetSvg(),
  },

  {
    kind: 'para',
    text: 'Read the street with the ledger’s eye. The two pins sit 104 bytes apart — on the drawn scale they are close neighbours, 104 of 2,304 bytes being about a twenty-second of the street — and that closeness is the trap: a wrong dialect answer is a *near* address, not an absurd one, which is exactly why it survives casual checking. The roster strip beneath is sixty bytes long — fifteen records at four bytes — and its offsets 0, 32 and 56 are the one law applied at a smaller census. The street view also says what an address *is*, in one image: a number on a ruler, anchored at a base, computed from indices by a formula that knows the layout. Every question this chapter’s examination asks is a permutation of that image — change the layout, change the counting, change the width, add a dimension — and the ruler never changes.',
  },

  {
    kind: 'para',
    text: 'Which dialect will you actually meet? The register’s census, absorbed here and re-walked on our own grid: C — and Java and Python after it — stores two-dimensional arrays row-major, which is why the nested-array derivation above reads so naturally in those languages; Fortran, MATLAB and R store column-major, which is why a matrix carried between those worlds arrives transposed in memory even when it prints identically. The railway’s own chart wall is row-major — coach strips pinned end to end — and this chapter’s habit counts that way too. But the discipline is not a preference. The address formula must name the layout that was actually used, and a mismatch is not an error: the wrong-dialect formula computes a legal address, the machine serves whichever record lives there, and the bug is silent. On berth $(3, 25)$, a row-major formula applied to a column-major grid lands 104 bytes early — still inside the grid, still a real record, simply the wrong passenger’s.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The dialect trap',
    text: 'A grid address question hides TWO conventions: the layout (row-major or column-major) and the counting (from 0 or from 1). This callout names the first half — a row-major formula on a column-major grid yields 672 for berth (3, 25) where 776 is true: 104 bytes off, perfectly legal, silently wrong. The layout must be read off the declaration or the storage code, never assumed. The second half — the counting — is the next section’s trap, and the examination loves setting them together.',
  },

  {
    kind: 'para',
    text: 'The walks so far have counted the railway’s way: berths numbered from 1, the first coach named coach 1. The languages of the register count the other way — from 0 — and the examination sets its traps exactly on the seam between the two habits. What follows, then, are the two formula families the exam actually prints, walked on the same berth both ways, and the one discipline that dissolves the whole trap family: read the counting off the declaration before touching the formula.',
  },
]
