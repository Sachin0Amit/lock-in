import type { Block } from '../../../src/data/library/types'

/* Seat 3.3 — “The Application Census: Polynomials and Sparse Matrices”.
   Part B: the sparse-grid builder ds33SparseGridSvg() + the MIDDLE third
   of the lesson — the product walk A × B = 8 + 6x + 22x² + 15x³ + 5x⁴
   (3 × 3 = 9 term-products, the x² pile 20 + 2 = 22) and the off-season
   sparse witness 576 vs 26 × 3 = 78 (498 saved), the density law with
   its one-third break-even at 192 (pins C03–C06, C09). */

/* ------------------------------------------------------------------ */
/* THE SPARSE GRID — the 8 × 72 = 576-cell reservation grid drawn as   */
/* one slab, the 26 bookings lit, and beneath it the storage census    */
/* panel: dense 576 cells against the sparse triples’ 26 × 3 = 78,   */
/* the 498-cell saving, the one-third line at 192.                     */
/* ------------------------------------------------------------------ */
function ds33SparseGridSvg(): string {
  const W = 940
  const H = 430
  const gx = 88
  const gy = 64
  const cw = 9
  const ch = 17
  const coaches = 8
  const berths = 72
  const gridW = berths * cw
  const gridH = coaches * ch

  // The 26 bookings of the off-season, (coach, berth) pairs.
  const booked: [number, number][] = [
    [1, 5], [1, 14], [1, 23], [1, 41], [1, 58], [1, 66],
    [2, 9], [2, 27], [2, 44], [2, 63],
    [3, 3], [3, 31], [3, 52],
    [4, 18], [4, 37], [4, 60],
    [5, 11], [5, 48], [5, 70],
    [6, 6], [6, 25], [6, 55],
    [7, 21], [7, 49],
    [8, 15], [8, 68],
  ]

  let slab =
    '<rect x="' + gx + '" y="' + gy + '" width="' + gridW + '" height="' + gridH + '" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>'
  for (let c = 1; c < coaches; c++) {
    const y = gy + c * ch
    slab += '<line x1="' + gx + '" y1="' + y + '" x2="' + (gx + gridW) + '" y2="' + y + '" stroke="#94a3b8" stroke-width="1"/>'
  }
  for (let k = 1; k <= 5; k++) {
    const x = gx + 12 * k * cw
    slab += '<line x1="' + x + '" y1="' + gy + '" x2="' + x + '" y2="' + (gy + gridH) + '" stroke="#94a3b8" stroke-width="1"/>'
  }
  for (const [c, b] of booked) {
    const x = gx + (b - 1) * cw
    const y = gy + (c - 1) * ch
    slab += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="#059669" stroke="#059669" stroke-width="1"/>'
  }

  let rowLabels = ''
  for (let c = 1; c <= coaches; c++) {
    rowLabels +=
      '<text x="80" y="' + (gy + (c - 1) * ch + ch / 2 + 4) + '" text-anchor="end" font-size="12" fill="#64748b">C' + c + '</text>'
  }

  let ticks = ''
  for (const b of [1, 18, 36, 54, 72]) {
    const cx = gx + (b - 1) * cw + cw / 2
    ticks +=
      '<line x1="' + cx + '" y1="' + (gy + gridH) + '" x2="' + cx + '" y2="' + (gy + gridH + 8) + '" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="' + cx + '" y="' + (gy + gridH + 22) + '" text-anchor="middle" font-size="12" fill="#64748b">' + b + '</text>'
  }

  // Census bars: 576 cells → 520 px, so 78 cells → 70 px.
  const barFull = 520
  const barSparse = Math.round((78 / 576) * barFull)

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The off-season reservation grid: eight coaches by seventy-two berths, five hundred seventy-six cells drawn as one slab, with twenty-six booking cells lit in emerald. Beneath it the storage census: the dense two-dimensional array pays five hundred seventy-six cells; the sparse triple list pays twenty-six bookings times three cells, seventy-eight cells; the saving is four hundred ninety-eight cells. The density is twenty-six over five hundred seventy-six, about four point five percent, and the break-even line sits at one hundred ninety-two entries." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="40" y="26" font-size="14" font-weight="700" fill="#1e293b">The off-season reservation grid — 576 cells, 26 bookings</text>' +
    '<text x="40" y="46" font-size="12" fill="#64748b">8 coaches × 72 berths; the lit cells are the season’s 26 bookings — the rest of the index is vacancy.</text>' +
    slab + rowLabels + ticks +
    '<text x="40" y="262" font-size="13" font-weight="700" fill="#1e293b">The storage census</text>' +
    '<text x="40" y="290" font-size="12" fill="#1e293b">dense 2-D array — every berth a cell, booked or not</text>' +
    '<rect x="40" y="298" width="' + barFull + '" height="20" fill="#334155"/>' +
    '<text x="52" y="312" font-size="12" font-weight="700" fill="#ffffff">576 cells</text>' +
    '<text x="40" y="342" font-size="12" fill="#1e293b">sparse triple list — 26 bookings × 3 cells = 78</text>' +
    '<rect x="40" y="350" width="' + barSparse + '" height="20" fill="#059669"/>' +
    '<text x="46" y="364" font-size="12" font-weight="700" fill="#ffffff">78 cells</text>' +
    '<text x="122" y="364" font-size="12" fill="#1e293b">one triple per booking — (coach, berth, PNR)</text>' +
    '<text x="40" y="396" font-size="12" font-weight="700" fill="#1e293b">the saving: 576 − 78 = 498 cells — the vacancy never billed</text>' +
    '<text x="40" y="416" font-size="12" fill="#64748b">the density law: 26/576 ≈ 4.5 percent; the break-even line sits at 192 entries (576/3).</text>' +
    '</svg>'
  )
}

export const blocks33b: Block[] = [
  {
    kind: 'para',
    text: 'Multiplication refuses the merge’s discipline, and the refusal is instructive. When two rules multiply, every term of A meets every term of B — there is no matching of equal exponents, because the product’s exponents are not known until the arithmetic makes them. Hence the *cross-census*: for each term node of A, walk the whole of B’s list, and at each meeting multiply the coefficients and add the exponents. A’s 3 nodes against B’s 3 nodes give $3 \\times 3 = 9$ term-products. Each product lands on the exponent $a + b$, where $a$ and $b$ were the meeting exponents — and since different meetings can land on the same exponent, the walk’s second half is collection: the pile.',
  },

  {
    kind: 'para',
    text: 'Walk it on the fare rules, term by term. A’s constant 4 pairs with each of B’s terms: $4 \\times 2 = 8$ at $x^0$, $4 \\times 0 = 0$ at $x^1$, and $4 \\times 5 = 20$ at $x^2$. A’s 3 pairs next: $3 \\times 2 = 6$ at $x^1$, $3 \\times 0 = 0$ at $x^2$, and $3 \\times 5 = 15$ at $x^3$. A’s 1 completes the cross: $1 \\times 2 = 2$ at $x^2$, $1 \\times 0 = 0$ at $x^3$, and $1 \\times 5 = 5$ at $x^4$. Nine term-products, and the pile is already visible in the prose: the exponent 2 was reached three separate times — by 20, by 0 and by 2 — and only the honest addition $20 + 2 = 22$ makes the product a product.',
  },

  {
    kind: 'derivation',
    title: 'The product walk, collected by exponent',
    statement: 'Multiply A(x) = 4 + 3x + x² by B(x) = 2 + 0x + 5x² by the cross-walk — 9 term-products — and collect the piles by exponent.',
    steps: [
      {
        label: 'Pair the constants',
        formula: '4 \\times 2 = 8 \\;\\text{at}\\; x^0',
        explanation: 'The outer term (4, x⁰) meets B’s (2, x⁰): coefficients multiply, exponents add. This is the product’s only landing on x⁰, so it stands alone.',
      },
      {
        label: 'The x pile',
        formula: '6 + 0 = 6 \\;\\text{at}\\; x^1',
        explanation: 'The exponent 1 is reached twice: 4 × 0 from the constants-x meeting and 3 × 2 from the x-constants meeting. The zero contributes nothing; the pile keeps 6.',
      },
      {
        label: 'The x² pile',
        formula: '20 + 2 = 22 \\;\\text{at}\\; x^2',
        explanation: 'Three landings: 4 × 5 = 20, 3 × 0 = 0 and 1 × 2 = 2. The pile collects the nonzeros — 20 + 2 = 22 — the whole walk’s lesson in one line.',
      },
      {
        label: 'The x³ pile',
        formula: '15 + 0 = 15 \\;\\text{at}\\; x^3',
        explanation: '3 × 5 = 15 and 1 × 0 = 0: another zero to absorb, another single nonzero standing after the collection.',
      },
      {
        label: 'The x⁴ term',
        formula: '1 \\times 5 = 5 \\;\\text{at}\\; x^4',
        explanation: 'The two tail terms meet, and the highest exponents add to 4 — the product’s degree is the sum of the rules’ degrees, a degree-4 rule.',
      },
    ],
    result: 'A(x) × B(x) = 8 + 6x + 22x² + 15x³ + 5x⁴ — nine term-products, three of the five exponents fed by piles, the x² pile the walk’s named witness.',
  },

  {
    kind: 'table',
    caption: 'The cross-census table — every term of A against every term of B: 3 × 3 = 9 term-products, coefficients multiplied, exponents added.',
    head: ['A’s term', '× 2 (at x⁰)', '× 0 (at x¹)', '× 5 (at x²)'],
    rows: [
      ['4 (at x⁰)', '8 · x⁰', '0 · x¹', '20 · x²'],
      ['3 (at x¹)', '6 · x¹', '0 · x²', '15 · x³'],
      ['1 (at x²)', '2 · x²', '0 · x³', '5 · x⁴'],
    ],
  },

  {
    kind: 'equation',
    latex: 'A(x) \\times B(x) = 8 + 6x + 22x^2 + 15x^3 + 5x^4',
    note: 'The collected product in ascending powers — the two degree-2 rules compose into a degree-4 rule; the x² pile is 20 + 2 = 22, the zeros absorbed.',
  },

  {
    kind: 'algorithm',
    title: 'The cross-walk product — every term against every term',
    lines: [
      { code: 'CROSS-PRODUCT(A, B)', note: 'P starts empty; its exponents will arrive out of order.' },
      { code: '1  P ← empty list behind a header node', note: 'The product list is born unordered — the pile must be collected before the walk ends.' },
      { code: '2  for each node a of A, head to tail', note: 'The outer walk: 3 nodes of A for the fare rules.' },
      { code: '3      for each node b of B, head to tail', note: 'The inner walk: 3 nodes of B, restarted for every outer node — 3 × 3 = 9 pairings.' },
      { code: '4          ACCUMULATE(P, a.coef × b.coef, a.exp + b.exp)', note: 'Coefficients multiply, exponents add; ACCUMULATE inserts at the exponent’s place or adds into the node already there — the insert-in-order walk of section 5.' },
      { code: '5  return P', note: 'The collected product, ascending after the accumulation.' },
    ],
    note: 'The inner list is walked once per outer node — 9 pairings for the 3 × 3 fare rules; the product census is O(n · m), the one quadratic bill this chapter prices, and it is named honestly rather than hidden.',
  },

  {
    kind: 'para',
    text: 'The pile is the point of the product walk, and it deserves a paragraph of its own. A walk that merely concatenated its nine term-products would not have multiplied the rules — it would have mislaid the algebra, because two of the landings on the exponent 2 carry real weight and must meet. The collecting step — insert the product at its exponent’s place, or add into the node already standing there — is the *insert-in-order* walk: the new term walks the list until its exponent’s place is found, then splices with two re-couplings. This is where the linked list’s $O(1)$ insert earns algebraic rent: a landing on an existing pile re-couples one node and shifts nothing, while the array’s version of the same collection ripples — every cell behind the index steps aside, chapter 2’s 67-shift lesson in a new uniform. Accumulation, not concatenation, is what makes the cross-walk a multiplication.',
  },

  {
    kind: 'para',
    text: 'The cost census of the cross-walk: the inner list is walked once per outer node. For the fare rules that is $3 \\times 3 = 9$ pairings; for rules with $n$ and $m$ terms it is $n \\times m$ — the product census is $O(n \\cdot m)$, the one quadratic bill this chapter has priced, and it is named honestly rather than hidden. But notice what the bill is quadratic *in*: terms, not exponents. Two sparse rules of high degree but few terms multiply in a handful of pairings — the gaps between exponents are never visited, because no node lives there. The sparse sale has now appeared on both sides of the ledger: the sum walk billed the terms that exist, and the product walk multiplies them.',
  },

  {
    kind: 'para',
    text: 'One more census before the algebra closes: the degree. The highest exponents add — degree 2 times degree 2 is degree $2 + 2 = 4$ — so the product’s list carries 5 nodes for the fare rules, and its array twin would pay 5 cells, one per exponent from 0 through 4. The pattern holds generally: degree $d_1$ times degree $d_2$ is degree $d_1 + d_2$, so the array bill grows with the degrees even when the term counts stay small. Two rules of a handful of terms each can force an array to pay for every vacated exponent between the real ones, while the coefficient list pays for the real terms alone. That is the census’s arithmetic in miniature — and it is exactly the shape of the next witness, where the vacancy stops being a metaphor.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The pile is the point',
    text: 'A product walk that merely concatenated its term-products would mislay the algebra: two of the landings on the exponent 2 carry real weight — 20 from 4 × 5 and 2 from 1 × 2 — and the rules are only multiplied when they meet and add, 20 + 2 = 22. The census names this the accumulation step, and it is where the linked list’s O(1) insert pays algebraic rent: a landing on an existing pile is one splice and two re-couplings, and nothing shifts. Three of the nine pairings land on B’s 0x column and contribute nothing — the zeros are absorbed for free, and a stored list may refuse them nodes entirely.',
  },

  { kind: 'heading', text: 'The sparse witness: the off-season grid' },

  {
    kind: 'para',
    text: 'The monsoon has emptied the valley’s trains, and the reservation system shows it. The system still holds the whole rake in its grid: 8 coaches, 72 berths each, $8 \\times 72 = 576$ cells — the same grid chapter 2 poured as a dense two-dimensional array and walked with its address arithmetic. The off-season census: the entire rake holds 26 bookings. Five hundred seventy-six cells; twenty-six of them carrying a passenger. The index is better than 95 percent vacancy — 26 bookings in 576 cells is about 4.5 percent density — and that is the classic pair’s second half arriving on the same platform: sparse in the index, this time with a reservation ledger to prove it.',
  },

  {
    kind: 'para',
    text: 'Price the two storages. *Dense storage* is the 2-D array: all 576 cells are paid for, every berth a cell whether booked or empty, and chapter 2’s row-major arithmetic reaches any cell in one stride — $O(1)$ access, the array’s standing sale. *Sparse storage* refuses to pay for vacancy: a list of booking records, one node per booking actually made. Each node is a triple — (coach, berth, PNR) — the coach and the berth naming where the booking lives, the PNR — the Passenger Name Record reference, the booking’s identity since chapter 1 — naming who. Twenty-six bookings at 3 cells each: $26 \\times 3 = 78$ cells. Against the dense grid’s 576, the sparse list saves $576 - 78 = 498$ cells — the census’s headline number, and the reason the sparse matrix is an application of the linked list at all.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'dense storage', def: 'A two-dimensional array holding every cell — booked or empty; 576 cells for the valley grid, any cell reached by one computed stride.' },
      { term: 'sparse matrix', def: 'A matrix whose entries are mostly zero — stored as a list of records holding only the nonzero entries; the off-season grid is the valley’s witness.' },
      { term: 'triple', def: 'The sparse record — (coach, berth, PNR): where the booking lives and who holds it; 3 cells each in the census.' },
      { term: 'PNR', def: 'The Passenger Name Record reference — the booking’s identity, the third field of the valley’s triple.' },
      { term: 'density', def: 'The fraction of cells carrying data — 26 bookings in 576 cells is about 4.5 percent for the off-season grid.' },
      { term: 'break-even line', def: 'The entry count at which sparse storage’s bill ties the dense grid’s — 192 bookings for the 576-cell grid, one third of the cells.' },
      { term: 'cross-walk', def: 'The product walk’s pairing of every term of A with every term of B — 3 × 3 = 9 term-products for the fare rules.' },
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 2. Walk the sparse census',
    steps: [
      'Take the grid exactly as poured: $8 \\times 72 = 576$ cells, one cell per berth — and take the season’s ledger: 26 bookings, scattered across the rake.',
      'So, the dense bill is fixed before the season even opens: the 2-D array pays 576 cells, and the 550 empty berths cost exactly what the 26 booked ones cost — vacancy is billed like cargo.',
      'Now, the sparse bill: each booking becomes one triple (coach, berth, PNR) — 3 cells of record — so the whole season costs $26 \\times 3 = 78$ cells, and no cell is paid for a berth nobody booked.',
      'Check the saving and the density together: $576 - 78 = 498$ cells saved, at a density of $26/576 \\approx 4.5$ percent of the cells carrying data.',
      'Hence the census verdict: at 4.5 percent density the sparse list pays 78 against the grid’s 576 — the second witness of the classic pair priced, and the discount is enormous precisely because the vacancy is.',
    ],
    answer: 'Dense 576 cells; sparse 26 × 3 = 78 cells; the saving 576 − 78 = 498, at 4.5 percent density.',
  },

  {
    kind: 'figure',
    caption: 'The off-season grid: the 8 × 72 = 576 cells drawn as one slab with the 26 bookings lit, and the storage census beneath — dense 576 cells against the sparse triples’ 26 × 3 = 78, the 498-cell saving, and the break-even line at 192 entries.',
    svg: ds33SparseGridSvg(),
  },

  {
    kind: 'table',
    caption: 'The off-season storage census — the dense grid’s fixed bill against the sparse triple list’s per-booking bill.',
    head: ['Storage', 'Cells paid', 'What is paid for'],
    rows: [
      ['Dense 2-D array', '576', 'Every berth — the 26 booked and the 550 empty alike'],
      ['Sparse triple list', '78 (26 × 3)', 'One (coach, berth, PNR) triple per booking made'],
      ['The saving', '498', '576 − 78 — the vacancy never billed'],
    ],
  },

  {
    kind: 'para',
    text: 'What the triple buys, and what it charges. The dense grid answers “who holds berth 37 of coach C4?” in one stride — the address arithmetic of chapter 2, $O(1)$, the array’s sale, and no list can match it. The triple list answers the reverse question better: “which berths does this PNR hold?” is one walk down the booking list, meeting every matching record on the way, whereas the grid would sweep all 576 cells hunting the name. The seasonal question — “how many bookings this week?” — is the stored list’s length, one number the grid cannot quote without a full census of its own cells. Each structure answers its own questions cheaply; the census’s job is to know which questions the season will actually ask.',
  },

  {
    kind: 'derivation',
    title: 'The break-even derivation — where the triple list ties the grid',
    statement: 'For the 576-cell reservation grid, find the booking count at which the sparse triple list stops being the cheaper storage.',
    steps: [
      {
        label: 'The sparse bill',
        formula: '3t \\;\\text{cells for } t \\;\\text{bookings}',
        explanation: 'Each booking pays one triple — 3 cells — so $t$ bookings pay $3t$ cells: a bill that grows with the season, one cell of it per field.',
      },
      {
        label: 'The dense bill',
        formula: '576 \\;\\text{cells, always}',
        explanation: 'The grid’s price is fixed at $8 \\times 72 = 576$ whether the season is empty or sold out — the array’s standing honesty, capacity paid in advance.',
      },
      {
        label: 'The tie',
        formula: '3t = 576',
        explanation: 'The sparse list is cheaper while $3t < 576$; the two bills tie exactly when $3t = 576$, and every booking beyond the tie makes the grid the cheaper store.',
      },
      {
        label: 'The line',
        formula: 't = 576/3 = 192',
        explanation: 'One third of the cells: at 192 bookings the triples pay 576 cells and the discount is gone — the census’s one-third line, named honestly.',
      },
    ],
    result: 'The break-even sits at 192 bookings — one third of the 576 cells; the off-season’s 26 sits at about 4.5 percent, far under the line.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The density law',
    text: 'Sparse storage wins while the entries stay under one third of the cells. The law is not folklore — it is the triple’s own price: each entry costs 3 cells, so $t$ entries cost $3t$, and the dense array’s $r \\times c$ cells are tied when $t = rc/3$. For the valley grid, $576/3 = 192$. At 26 bookings the season runs at about 4.5 percent density — deep in the sparse list’s country. The fine print, named honestly: the census prices the three data fields; the coupling of a linked sparse list rides besides, one cell more per record, which pulls the real tie slightly earlier than the printed line. An array-of-triples storage pays no coupling at all — the census’s numbers price the records either way.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The one-third trap',
    text: 'Two misreadings of the break-even line are standing examination fodder. The first reads the line at one half — the instinct that two structures should tie halfway — but the tie comes from the record’s price: 3 cells per entry, not 2, so the line is $576/3 = 192$, not 288. The second reads the line at the full grid — 576 — as though sparse storage only lost when every cell filled; by then the triples would pay $3 \\times 576 = 1{,}728$ cells, three times the grid’s own price. Read the law from the record’s width, always: an entry costs as many cells as its record has fields, and the tie is the cell count divided by that width.',
  },

  {
    kind: 'para',
    text: 'The sparse list is not a new machine — that is the census’s quiet point. The booking node is the term node with different cargo: data fields (coach, berth, PNR) instead of (coefficient, exponent), and the same single coupling. Sorted by coach and then berth, the booking list is again a sorted list, and the chapter’s whole craft carries over untouched — the insert-in-order walk for a new booking, the merge for two seasons’ ledgers, the two-pointer deletion for a cancellation, the header node keeping the head uniform. The fare rules and the reservation grid share the census’s one law: store what exists, walk to find it, and never pay for what is absent. The applications were never appendices to the linked list; they are its reason.',
  },
]
