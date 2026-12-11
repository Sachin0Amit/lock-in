import type { Block } from '../../../src/data/library/types'

/* Seat 3.3 — “The Application Census: Polynomials and Sparse Matrices”.
   Part C: the LAST third — the winter timetable witness (7 × 6 = 42 cells,
   9 services, 42 vs 27, the 15-cell saving) and the zero-term census
   (B’s 0x dropped, [2, 5], 2 nodes), the choice table priced on both
   columns, the GATE lens, the close, the quiz (key V-DS33 [2, 0, 4, 1, 0])
   and the exercises — with the two SOLUTION builders ds33ProductCrossSvg()
   (the 3 × 3 term-pairing grid summing to 8/6/22/15/5) and
   ds33TimetablePlateSvg() (the 7 × 6 board, 9 services, 42 vs 27).
   (pins C03, C06–C10.) */

/* ------------------------------------------------------------------ */
/* THE PRODUCT CROSS-WALK (solution figure) — the 3 × 3 term-pairing   */
/* grid: rows A’s terms, columns B’s terms; each cell a term-product, */
/* coloured by the exponent it lands on; the collected result strip    */
/* 8 / 6 / 22 / 15 / 5 beneath, the x² pile 20 + 2 = 22 marked.       */
/* ------------------------------------------------------------------ */
function ds33ProductCrossSvg(): string {
  const W = 800
  const H = 430
  const xs = [160, 360, 560]
  const ys = [100, 162, 224]
  const cw = 190
  const chh = 54
  const colHead = ['× 2 · x⁰', '× 0 · x¹', '× 5 · x²']
  const rowHead = ['4 · x⁰', '3 · x¹', '1 · x²']
  // each cell: [text, fill, text ink] — zeros ride on the panel.
  const cells: [string, string, string][][] = [
    [
      ['8 · x⁰', '#2563eb', '#ffffff'],
      ['0 · x¹', '#e2e8f0', '#64748b'],
      ['20 · x²', '#d97706', '#ffffff'],
    ],
    [
      ['6 · x¹', '#7c3aed', '#ffffff'],
      ['0 · x²', '#e2e8f0', '#64748b'],
      ['15 · x³', '#059669', '#ffffff'],
    ],
    [
      ['2 · x²', '#d97706', '#ffffff'],
      ['0 · x³', '#e2e8f0', '#64748b'],
      ['5 · x⁴', '#334155', '#ffffff'],
    ],
  ]

  let grid = ''
  for (let j = 0; j < 3; j++) {
    grid +=
      '<text x="' + (xs[j] + cw / 2) + '" y="82" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + colHead[j] + '</text>'
  }
  for (let i = 0; i < 3; i++) {
    grid +=
      '<text x="148" y="' + (ys[i] + 32) + '" text-anchor="end" font-size="13" font-weight="700" fill="#1e293b">' + rowHead[i] + '</text>'
    for (let j = 0; j < 3; j++) {
      const c = cells[i][j]
      grid +=
        '<rect x="' + xs[j] + '" y="' + ys[i] + '" width="' + cw + '" height="' + chh + '" rx="3" fill="' + c[1] + '" stroke="#94a3b8" stroke-width="1"/>' +
        '<text x="' + (xs[j] + cw / 2) + '" y="' + (ys[i] + 32) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + c[2] + '">' + c[0] + '</text>'
    }
  }

  // The collected product strip: exponents 0..4, the x² pile marked.
  const stripX = [40, 160, 280, 400, 520]
  const stripFill = ['#2563eb', '#7c3aed', '#d97706', '#059669', '#334155']
  const stripText = ['8 · x⁰', '6 · x¹', '22 · x²', '15 · x³', '5 · x⁴']
  let strip = ''
  for (let k = 0; k < 5; k++) {
    strip +=
      '<rect x="' + stripX[k] + '" y="300" width="110" height="44" rx="3" fill="' + stripFill[k] + '"/>' +
      '<text x="' + (stripX[k] + 55) + '" y="327" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">' + stripText[k] + '</text>'
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The product cross-walk: a three by three grid pairing every term of A with every term of B — nine term-products. Row four pairs with two, zero and five giving eight at x to the zero, zero at x to the one, twenty at x to the two; row three gives six, zero and fifteen; row one gives two, zero and five. Three pairings land on B’s zero-x column and produce zero. Collected by exponent, the product strip reads eight, six, twenty-two, fifteen, five — the x-squared pile collects twenty plus two equals twenty-two." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="40" y="26" font-size="14" font-weight="700" fill="#1e293b">The product cross-walk — every term of A paired with every term of B</text>' +
    '<text x="40" y="46" font-size="12" fill="#64748b">3 × 3 = 9 term-products; coefficients multiply, exponents add, and the x² pile collects 20 + 2 = 22.</text>' +
    grid +
    '<text x="40" y="292" font-size="12" fill="#64748b">collected by exponent — the merged product:</text>' +
    strip +
    '<text x="335" y="366" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706">the x² pile: 20 + 2 = 22</text>' +
    '<text x="40" y="390" font-size="12" fill="#334155">Three of the nine pairings land on B’s 0x column and produce zero — nothing to collect, no node to keep.</text>' +
    '<text x="40" y="412" font-size="12" fill="#64748b">A(x) × B(x) = 8 + 6x + 22x² + 15x³ + 5x⁴ — the degree-2 rules compose into a degree-4 rule.</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE TIMETABLE PLATE (solution figure) — the 7 × 6 = 42-cell winter  */
/* board with the 9 services lit, and the storage census panel:        */
/* dense 42 cells against the sparse triples’ 9 × 3 = 27, the         */
/* 15-cell saving, the one-third line at 14.                           */
/* ------------------------------------------------------------------ */
function ds33TimetablePlateSvg(): string {
  const W = 940
  const H = 356
  const bx = 88
  const by = 70
  const cw = 76
  const chh = 28
  const pitchX = 82
  const pitchY = 34
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  // The 9 winter services: [day index, slot index], labelled S1..S9.
  const services: [number, number][] = [
    [0, 0], [0, 3],
    [1, 1],
    [2, 0], [2, 4],
    [3, 2],
    [4, 1],
    [5, 4],
    [6, 5],
  ]

  let board = ''
  for (let j = 0; j < 6; j++) {
    board +=
      '<text x="' + (bx + j * pitchX + cw / 2) + '" y="62" text-anchor="middle" font-size="12" fill="#64748b">slot ' + (j + 1) + '</text>'
  }
  for (let i = 0; i < 7; i++) {
    const ry = by + i * pitchY
    board +=
      '<text x="80" y="' + (ry + 19) + '" text-anchor="end" font-size="12" fill="#64748b">' + days[i] + '</text>'
    for (let j = 0; j < 6; j++) {
      board +=
        '<rect x="' + (bx + j * pitchX) + '" y="' + ry + '" width="' + cw + '" height="' + chh + '" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>'
    }
  }
  for (let s = 0; s < services.length; s++) {
    const [d, sl] = services[s]
    const x = bx + sl * pitchX
    const y = by + d * pitchY
    board +=
      '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + chh + '" fill="#059669" stroke="#059669" stroke-width="1"/>' +
      '<text x="' + (x + cw / 2) + '" y="' + (y + 19) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">S' + (s + 1) + '</text>'
  }

  // Census bars: 42 cells → 280 px, so 27 cells → 180 px.
  const denseW = 280
  const sparseW = Math.round((27 / 42) * denseW)

  const census =
    '<text x="620" y="90" font-size="13" font-weight="700" fill="#1e293b">The storage census</text>' +
    '<text x="620" y="118" font-size="12" fill="#1e293b">dense matrix</text>' +
    '<rect x="620" y="126" width="' + denseW + '" height="18" fill="#334155"/>' +
    '<text x="630" y="139" font-size="12" font-weight="700" fill="#ffffff">42 cells</text>' +
    '<text x="620" y="166" font-size="12" fill="#1e293b">sparse triple list — 9 services × 3</text>' +
    '<rect x="620" y="174" width="' + sparseW + '" height="18" fill="#059669"/>' +
    '<text x="630" y="187" font-size="12" font-weight="700" fill="#ffffff">27 cells</text>' +
    '<text x="620" y="214" font-size="12" font-weight="700" fill="#1e293b">the saving: 42 − 27 = 15 cells</text>' +
    '<text x="620" y="238" font-size="12" fill="#1e293b">the one-third line: 42/3 = 14 services</text>' +
    '<text x="620" y="262" font-size="12" fill="#64748b">the winter’s 9 services sit under it</text>' +
    '<text x="620" y="286" font-size="12" fill="#64748b">one triple per service:</text>' +
    '<text x="620" y="304" font-size="12" fill="#64748b">(day, slot, service number)</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The winter timetable plate: seven days by six slots, forty-two cells, with nine service cells lit and labelled S one through S nine. The storage census panel prices the dense matrix at forty-two cells against the sparse triple list’s twenty-seven cells — nine services times three cells — saving fifteen cells; the one-third line sits at fourteen services, and the winter’s nine sit under it." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="40" y="26" font-size="14" font-weight="700" fill="#1e293b">The winter timetable plate — 7 days × 6 slots</text>' +
    '<text x="40" y="46" font-size="12" fill="#64748b">42 cells in the dense matrix; the 9 lit cells are the winter services. Dense 42 against sparse 27 — 15 cells saved.</text>' +
    board +
    census +
    '<text x="88" y="330" font-size="12" fill="#334155">Each lit cell is one winter service; the sparse list stores a (day, slot, service) triple for each of the 9 — 27 cells against the matrix’s 42.</text>' +
    '</svg>'
  )
}

export const blocks33c: Block[] = [
  { kind: 'heading', text: 'The timetable witness and the zero-term census' },

  {
    kind: 'para',
    text: 'Winter cuts the valley’s schedule to the bone, and the timetable board shows it. The winter matrix is 7 days by 6 departure slots — $7 \\times 6 = 42$ cells — and the season’s plate holds 9 services: nine lit cells scattered across the week, thirty-three of the cells empty. Price the two storages exactly as the grid was priced. The dense matrix pays all 42 cells. The sparse list pays one (day, slot, service number) triple per service — $9 \\times 3 = 27$ cells — and the saving is $42 - 27 = 15$ cells. The sparse list still wins, but the margin has thinned dramatically: 15 cells saved against the reservation grid’s 498, because the winter density is that much higher.',
  },

  {
    kind: 'para',
    text: 'Check the winter board against the density law before trusting that win. The one-third line for this matrix sits at $42/3 = 14$ services, and the winter’s 9 sits under it — roughly 21 percent of the cells filled, against the line’s third. The law holds: under the line the triples win, over it the matrix wins. But notice how much of the win the law has eaten. The off-season grid’s discount ran 498 cells deep; the winter board’s runs 15. Between the two witnesses lies the whole career of the sparse-storage decision — the same two structures, priced again and again as the data’s density moves. The census’s lesson is not “sparse lists win”; it is “sparse lists win while the index stays vacant, and the win drains cell by cell as the index fills.”',
  },

  {
    kind: 'para',
    text: 'The timetable also opens the census’s last arithmetic question: what does the sparse principle do to the fare rules themselves? The winter plate stores a triple only where a service exists — no cell is paid for the empty slots. The same discipline, applied to a coefficient list, drops the zero terms. A term with coefficient 0 contributes nothing to any sum, any pile, or any value the polynomial ever takes, so the stored list may simply refuse it a node. The *zero-term census* for the fare rules: $B(x) = 2 + 0x + 5x^2$, stored sparsely, is two nodes — the coefficient census $[2, 5]$ at the exponents 0 and 2 — and the polynomial means exactly what it meant before. A’s list is untouched: $[4, 3, 1]$ has no zero to drop.',
  },

  {
    kind: 'algorithm',
    title: 'The insert-in-order walk — a new term finds its exponent’s place',
    lines: [
      { code: 'INSERT-TERM(L, c, e)', note: 'L is a stored coefficient list in ascending powers, zeros dropped.' },
      { code: '1  guard ← L.header;  curr ← guard.next', note: 'The two-pointer discipline: a hand on the node behind, a hand on the node at hand.' },
      { code: '2  while curr ≠ null and curr.exp < e', note: 'Walk while the stored exponent runs below the newcomer’s.' },
      { code: '3      guard ← curr;  curr ← curr.next', note: 'Both hands step one coupling — the access walk of lesson 3.1, now hunting a sort key.' },
      { code: '4  splice the node (c, e) between guard and curr', note: 'Two re-couplings: guard to the new node, the new node to curr — the insert witness of lesson 3.1, no coach moved.' },
      { code: '5  return L', note: 'The term rides at its exponent’s place; the list stays ascending.' },
    ],
    note: 'The walk to the place is O(n) and the splice itself O(1) — the array’s mirror of the same insert ripples every cell behind the index, chapter 2’s 67 shifts in algebraic dress.',
  },

  {
    kind: 'para',
    text: 'Follow the stored B through the sum walk and check that nothing breaks. The cursors open at the exponents 0 and 0: $4 + 2 = 6$, as before. At the exponent 1, currA stands on $(3, x^1)$ — and currB stands on $(5, x^2)$, because B’s stored list has no $x^1$ node at all. The unequal-exponent branch fires: A’s smaller term emits alone and advances A only, and the sum’s x-node carries 3, born of A’s coefficient by itself. Then the tails meet: $1 + 5 = 6$. The merged list still reads $6 + 3x + 6x^2$ — the same sum, from one node fewer of storage. The zero never rode because there was nothing to ride: this is the design census in a single walk, both storages honest, the answers identical.',
  },

  {
    kind: 'para',
    text: 'The stored product walks the same way, and its census is worth writing out. With B stored as $[2, 5]$, the cross-walk pairs A’s 3 nodes with B’s 2: $3 \\times 2 = 6$ term-products, not 9 — B’s zero column never meets anyone, so its three zero-landings never happen. The piles are unchanged: the exponent 2 still collects $20 + 2 = 22$, because the pairings that exist are the pairings that count, and the product still lands $8 + 6x + 22x^2 + 15x^3 + 5x^4$. Dropping zeros is free arithmetic and cheaper storage at once. The only price is that inserts must walk — a term’s exponent no longer implies its position, the way an array index did — and that price is the chapter’s oldest trade.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'zero-term census', def: 'The stored-list discipline of dropping zero-coefficient terms — B’s full list [2, 0, 5] stores as the 2-node list [2, 5], and the polynomial means the same thing.' },
      { term: 'insert-in-order', def: 'The stored list’s insert: a new term walks from the head until its exponent’s place is found, then splices — the sorted insert, the merge’s quieter sibling.' },
      { term: 'exponent as index', def: 'The array list’s law — cell $k$ holds the coefficient of $x^k$, so every read is a computed stride, $O(1)$.' },
    ],
  },

  { kind: 'heading', text: 'The choice table: algebra on both columns' },

  {
    kind: 'para',
    text: 'The census closes where chapter 2 opened: the cost table, now with both columns standing and algebra seated at the counter. The array list sells the computed stride — exponent as index, the coefficient of $x^k$ read at cell $k$ in $O(1)$ — and charges the ripple for every structural change. The linked coefficient list sells the splice — a term inserted at its exponent’s place by two re-couplings, $O(1)$ at a known node — and charges the walk for every read. Between the fare desk’s own requests the verdict splits cleanly: a desk that reads coefficients by exponent wants the array; a desk that composes rules — summing, multiplying, receiving new terms in sorted order — wants the list. Neither column wins. The job chooses.',
  },

  {
    kind: 'table',
    caption: 'The choice table priced — the same two columns chapter 2 built, applied to algebra and to the valley’s grids.',
    head: ['The request', 'Array list (exponent = index)', 'Linked coefficient list'],
    rows: [
      ['Read the coefficient of $x^k$', '$O(1)$ — cell $k$, one computed stride', '$O(n)$ — the walk from the head'],
      ['Insert a term at its exponent’s place', '$O(n)$ — the ripple of cells behind the index', '$O(1)$ — two re-couplings at a known node'],
      ['Add two rules (the merge)', 'walks every cell up to the higher degree', '$O(n + m)$ — each list walked once'],
      ['Multiply two rules (the cross-walk)', 'walks the index ranges cell by cell', '$O(n \\cdot m)$ pairings — terms, not exponents'],
      ['Store a rule of degree $d$ with $t$ terms', '$d + 1$ cells, the zeros billed', '$t$ nodes, one per nonzero term'],
      ['Store the off-season grid (576 cells, 26 bookings)', '576 cells always', '26 × 3 = 78 cells — 498 saved'],
    ],
  },

  {
    kind: 'formula',
    name: 'The exponent-as-index law',
    latex: '\\mathrm{coef}(x^k) = a[k]',
    note: 'The array list’s read: the coefficient of $x^k$ rides in cell $k$ — chapter 2’s berth arithmetic applied to algebra, one stride, $O(1)$.',
  },

  {
    kind: 'para',
    text: 'The GATE lens. Under the CSE Section 4 line — Programming and Data Structures — two families of multiple-choice question stand on exactly this census’s ground. The polynomial-addition walk asks for the after-state of a merge: which nodes the merged list holds, what a zero coefficient does at a meeting, which term crosses alone when one stored list has no partner exponent. The sparse-cell count asks for the census itself: given an $r \\times c$ grid holding $t$ nonzero entries, the dense bill is $rc$, the sparse bill is $3t$, and the break-even sits at $rc/3$ — the numbers change from paper to paper, the law never does. Both families reward the one habit this chapter has drilled into the reader: walk it, count it, and price it — never recite a structure’s reputation.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'Examination style — the two standing families',
    text: 'Family one, the merge trace: given the coefficient lists [4, 3, 1] and [2, 0, 5] in ascending powers, the merged x-node is asked for — it carries 3 + 0 = 3, the zero riding; a stored-B variant drops the zero first, and A’s 3 crosses alone — the answer is 3 either way, and knowing which design you are walking is the point. Family two, the census count: given the 576-cell grid and its 26 bookings, the bills are 576 against 26 × 3 = 78, and the tie sits at 576/3 = 192 — change the grid and the numbers, never the law: entries times three against cells, the line at a third.',
  },

  {
    kind: 'para',
    text: 'And so the census closes, and with it the chapter’s third station. Lesson 3.1 gave the coupling; lesson 3.2 gave the craft; this lesson gave the work — algebra on the coefficient lists, bookings on the triple list, the same machine earning its keep in two uniforms. The concept map reads: the coupling (the node and its next) → the craft (the header, the two-pointer walk, the reversal) → the census (the polynomials, the sparse grid) — three stations, three named edges. The next lesson is the unit review, which re-runs every witness on one plate. Beyond it waits chapter 4’s doorstep: the stacks and queues — the plate dispenser and the tea-stall line — returning to be implemented on both structures, the array ring and the linked couplings, the two columns of the cost table finally working the same shift.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Sparseness is the sale; the walk is the price',
    text: 'That sentence is the whole census, and it is the same sentence chapter 2 wrote about the array with its terms reversed — there the stride was the sale and the ripple the price. No structure wins; every structure signs. The applications made the trade visible because their data is mostly vacancy: exponents that do not exist, berths that no one booked, timetable slots that no service fills. When your data looks like that — when the index is sparse — reach for the list, pay the walk, and bank the discount. When your data is dense, or your questions are computed reads, keep the array and its arithmetic. The census is a habit, not a verdict.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The fare desk runs the sum walk on A(x) = 4 + 3x + x² and B(x) = 2 + 0x + 5x², both stored as linked coefficient lists in ascending powers. What does the merged list emit at the x² exponent?',
        options: [
          '5 — B’s x² coefficient passes through unchanged, because A’s list has already ended by then',
          '1 — A’s x² coefficient stands alone, because the merge never reaches B’s x² node',
          '6 — the merge reaches both x² nodes, and the coefficients add: 1 + 5 = 6',
          '22 — the cross-walk piles every term-product with exponent 2: 20 + 2 = 22',
          '0 — equal exponents cancel, so the x² term of the sum drops out',
        ],
        answer: 2,
        explain:
          'The merge walks both lists once in lockstep, and at the exponent 2 the two cursors meet A’s 1 and B’s 5 — equal exponents add, $1 + 5 = 6$, and the merged list’s tail node carries 6, so the sum reads $6 + 3x + 6x^2$. Option 0 describes a splice, not a sum: B’s x² node is met and added, never passed through alone. Option 1 reverses the failure — A’s list has not ended, and the merge reaches both x² nodes; no term is left unmet. Option 3 quotes the product walk’s x² pile, 20 + 2 = 22 — that is the cross-census’s arithmetic, not the merge’s. Option 4 invents a cancellation law: equal exponents add their coefficients; only equal-and-opposite coefficients would cancel, and $1 + 5 = 6$.',
      },
      {
        q: 'At the x¹ exponent, the sum walk meets A’s coefficient 3 and B’s coefficient 0. What does the merged list emit, and what happens to B’s zero node?',
        options: [
          'It emits the x term as 3x — the zero rides honestly, 3 + 0 = 3, and the walk skips no node',
          'It emits nothing at x¹ — the merge skips B’s zero node, and the sum’s list jumps straight from the constant term to the x² term',
          'It emits the x term as 0x — the merged node stores B’s zero coefficient and drops A’s 3',
          'It halts the merge — a zero coefficient terminates the walk, and the x² terms are never compared',
          'It emits two nodes — A’s 3x first and then B’s 0x, because the merge concatenates unmatched terms',
        ],
        answer: 0,
        explain:
          'The merge adds whatever it meets: $3 + 0 = 3$, so the sum’s x-node carries 3, the zero contributing nothing while its node is still visited — no node is skipped unless the stored list itself omits zeros, a design choice the census names the zero-term census. Option 1 confuses the two designs: even a zero-dropping stored list still yields a 3x node here (A’s 3 emits alone through the unequal-exponent branch), so the sum never jumps from the constant to the x² term. Option 2 reverses the addition — the merged coefficient is $3 + 0 = 3$, not 0. Option 3 invents a termination rule: zeros never halt a merge; the walk ends only when both cursors reach null. Option 4 misreads the walk — equal exponents add into one node; concatenation is what the product walk refuses, not what the merge does.',
      },
      {
        q: 'The off-season reservation grid covers 8 coaches × 72 berths = 576 cells and holds 26 bookings. What does the sparse (coach, berth, PNR) triple list pay, and how many cells does it save against the dense grid?',
        options: [
          '52 cells, saving 524 — the record stores only coach and berth, 26 × 2 = 52, and 576 − 52 = 524',
          '26 cells, saving 550 — each booking is one cell, and 576 − 26 = 550',
          '156 cells, saving 420 — each PNR pays six cells, 26 × 6 = 156, and 576 − 156 = 420',
          '576 cells, saving nothing — the grid is paid in full either way; the sparse list only changes the addressing',
          '78 cells, saving 498 — each booking pays a triple of 3 cells, 26 × 3 = 78, and 576 − 78 = 498',
        ],
        answer: 4,
        explain:
          'Each booking is a record of three fields — coach, berth, PNR — so 26 bookings pay $26 \\times 3 = 78$ cells against the dense array’s fixed 576, saving $576 - 78 = 498$: the census’s headline. Option 0 drops the PNR, but a booking without its identity cannot be looked up — the third field is the record’s whole point, and the census prices all three. Option 1 imagines one cell per booking — a single cell cannot hold a three-field record, and the census counts fields, not bookings. Option 2 invents a six-cell PNR no pinned ledger prices; the record is a triple, three cells, not six. Option 3 recites the dense array’s own bill — the grid is indeed paid whether or not it is filled, which is precisely the charge the sparse list exists to refuse.',
      },
      {
        q: 'The density law for the 576-cell grid: at how many bookings does the sparse triple list stop being the cheaper storage?',
        options: [
          'At 26 bookings — the observed census point, where the sparse list’s price crosses the grid’s',
          'At 192 bookings — each triple pays 3 cells, so the lists tie the grid when 3 × 192 = 576, one third of the cells',
          'At 288 bookings — half the cells, the natural halfway tie between two storages',
          'At 576 bookings — the sparse list only loses when every cell of the grid is filled',
          'At 78 bookings — the sparse census count itself, where the triples’ price equals the bookings',
        ],
        answer: 1,
        explain:
          'Each entry pays 3 cells — its triple — so $t$ bookings pay $3t$ against the dense grid’s fixed 576; the tie is $3t = 576$, that is $t = 576/3 = 192$, one third of the cells. The off-season’s 26 bookings sit at about 4.5 percent, far under the line. Option 0 mistakes the observed census for the break-even — 26 is where the valley happens to run, not where the bills tie. Option 2 follows the halfway instinct, which silently prices an entry at 2 cells; a triple is 3. Option 3 waits for a full grid — by then the triples would pay $3 \\times 576 = 1{,}728$ cells, three times the grid’s price, so the loss arrives long before the last cell fills. Option 4 mixes units: 78 is the sparse price in cells at 26 bookings, not a count of bookings — the census’s standing trap.',
      },
      {
        q: 'The fare desk wants a store where the request “give me the coefficient of x²” is answered without walking. Which representation wins, and at what price elsewhere?',
        options: [
          'The array list — the exponent is the index, so the coefficient of x² is one computed read at cell 2, priced O(1)',
          'The linked list — the merge walk reaches any exponent in one coupling hop',
          'The linked list — the coefficient of x² always rides at the head, one hop from the engine',
          'The array list — but the O(1) read holds only while the degree stays at 2',
          'Neither — the coefficient must be searched in both, so the request is O(n) either way',
        ],
        answer: 0,
        explain:
          'On the array list the exponent is the index: cell $k$ holds the coefficient of $x^k$, so the read is one computed stride — chapter 2’s berth arithmetic applied to algebra, $O(1)$. The price elsewhere is structural: inserting a term at its exponent’s place ripples every cell behind the index, $O(n)$. Option 1 names the linked list’s sale falsely — no coupling hop is computed; the walk steps node by node from the head, $O(n)$ in the worst case, and even binary search cannot ride a linked list (lesson 3.1’s honesty: there is no mid to jump to). Option 2 misplaces the cargo — ascending powers put the low exponents first, so x² rides at the tail, not the head. Option 3 invents an expiry: the computed read is $O(1)$ for any declared capacity; the degree only sets how many cells the slab pays for. Option 4 denies the array’s one gift — the array never searches, and that is exactly what the stride replaces.',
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
            q: 'Walk the sum. Add A(x) = 4 + 3x + x² and B(x) = 2 + 0x + 5x² term by term, showing the merged coefficient at each exponent, and write the sum in ascending powers.',
            solution: [
              'Take both lists at their heads, in ascending powers: A’s nodes carry 4, 3 and 1 at the exponents 0, 1 and 2; B’s carry 2, 0 and 5 at the same three exponents.',
              'So, at the exponent 0 the cursors meet 4 and 2 — equal exponents add — and the merged node carries $4 + 2 = 6$.',
              'Now, at the exponent 1 they meet 3 and 0 — the zero rides honestly — and the merged node carries $3 + 0 = 3$.',
              'Check the exponent 2: the tail nodes meet, $1 + 5 = 6$, and the merged list’s own tail is born.',
              'Hence the sum reads $6 + 3x + 6x^2$ — three nodes, both lists walked once, the zero coefficient never skipping a node.',
            ],
            answer: 'A(x) + B(x) = 6 + 3x + 6x² — the merged coefficient list [6, 3, 6].',
          },
          {
            q: 'The zero-term census. B(x) = 2 + 0x + 5x² is stored the sparse way — only the nonzero terms keep nodes. State the stored list’s coefficient census and node count, explain why dropping the 0x term changes nothing the polynomial means, and say what the sum walk of A and the stored B now does at the x¹ exponent.',
            solution: [
              'Take the zero-term census first: the stored list keeps the nonzeros only — the coefficient census $[2, 5]$ — two nodes, at the exponents 0 and 2.',
              'So, the dropped $0x$ term contributes nothing: it adds nothing in any sum, multiplies into zero in any pile, and leaves every value the rule takes exactly where it was — $B(x)$ still means $2 + 5x^2$.',
              'Now, the sum walk meets A’s 3 at the exponent 1 and no node of B there at all — the unequal-exponent branch fires: emit the smaller exponent’s term alone, and advance A only.',
              'Check the other exponents: at 0 the pair still adds $4 + 2 = 6$; at 2 the tails still add $1 + 5 = 6$.',
              'Hence the sum still reads $6 + 3x + 6x^2$ — the same answer from one node fewer of storage, the x-node now emitted by A alone.',
            ],
            answer: 'The stored list is [2, 5] — 2 nodes; the sum walk still lands 6 + 3x + 6x², the x-node emitted from A alone.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The product walk. Multiply A(x) = 4 + 3x + x² by B(x) = 2 + 0x + 5x² by the cross-walk: list the 9 term-products, show the x² pile, and write the product in ascending powers.',
            solution: [
              'Take the cross-census: every term of A pairs with every term of B — $3 \\times 3 = 9$ term-products; coefficients multiply, exponents add.',
              'So, A’s constant 4 pairs with 2, 0 and 5: $8x^0$, $0x^1$, $20x^2$; A’s 3 pairs likewise: $6x^1$, $0x^2$, $15x^3$; A’s 1 completes the cross: $2x^2$, $0x^3$, $5x^4$.',
              'Now, collect by exponent: the exponent 0 collects 8, the exponent 1 collects $6 + 0 = 6$, the exponent 3 collects 15, and the exponent 4 collects 5.',
              'Check the pile: the exponent 2 collects the two nonzero products — $20 + 2 = 22$, from $4 \\times 5$ and $1 \\times 2$ — with B’s middle term contributing a third, zero landing.',
              'Hence $A(x) \\times B(x) = 8 + 6x + 22x^2 + 15x^3 + 5x^4$ — five exponents, the x² pile the whole point of the collection.',
            ],
            answer: 'A(x) × B(x) = 8 + 6x + 22x² + 15x³ + 5x⁴ — 9 term-products, the x² pile 20 + 2 = 22.',
            figures: [
              {
                caption: 'The cross-walk for this solution: the 3 × 3 term-pairing grid, each cell coloured by the exponent it lands on, and the collected strip beneath — the x² pile meeting as 20 + 2 = 22.',
                svg: ds33ProductCrossSvg(),
              },
            ],
          },
          {
            q: 'The sparse census and the break-even. The off-season grid holds 26 bookings in 576 cells. Price dense storage against the sparse triple list, state the saving, and derive the one-third break-even line.',
            solution: [
              'Take the dense bill first: the 2-D array pays all $8 \\times 72 = 576$ cells, bookings or not — the 550 empty berths are billed exactly like the 26 booked ones.',
              'So, the sparse bill: 26 bookings, each one (coach, berth, PNR) triple of 3 cells — $26 \\times 3 = 78$ cells, and nothing paid for vacancy.',
              'Now, the saving: $576 - 78 = 498$ cells, at a density of $26/576 \\approx 4.5$ percent of the cells carrying data.',
              'Check the law: $t$ bookings pay $3t$ cells, the sparse list wins while $3t < 576$, and the tie sits at $t = 576/3 = 192$ — one third of the cells.',
              'Hence the census: 576 against 78, a saving of 498, and the break-even named honestly at 192 — the off-season’s 26 sits far under the line.',
            ],
            answer: 'Dense 576 cells; sparse 26 × 3 = 78; the saving 498; the break-even at 192 = 576/3 (density 26/576 ≈ 4.5 percent).',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The timetable witness. The winter timetable is a 7 days × 6 slots = 42-cell matrix holding 9 services. Price dense storage against the sparse (day, slot, service number) list, state the saving, and check the winter density against this matrix’s own one-third line.',
            solution: [
              'Take the dense bill: the matrix pays all $7 \\times 6 = 42$ cells, services or not — thirty-three empty slots billed like the nine filled ones.',
              'So, the sparse bill: 9 services, one (day, slot, service number) triple each — $9 \\times 3 = 27$ cells.',
              'Now, the saving: $42 - 27 = 15$ cells — a real win, but a thin one: the reservation grid’s saving ran 498 cells deep, and the timetable’s runs 15.',
              'Check the one-third line for this matrix: $42/3 = 14$ services is the tie, and the winter’s 9 sits under it — roughly 21 percent of the cells filled against the line’s third.',
              'Hence the winter census: 42 against 27, 15 saved — the sparse list still wins, and the drained margin is the density law made visible: as the board fills, the win drains cell by cell toward the line.',
            ],
            answer: 'Dense 42 cells; sparse 9 × 3 = 27; the saving 15 cells; the 9 services sit under the one-third line at 14 (42/3) — about 21 percent density.',
            figures: [
              {
                caption: 'The winter plate for this solution: the 7 × 6 board with its 9 services lit, and the census panel — dense 42 cells against the sparse triples’ 27, the 15-cell saving, the one-third line at 14.',
                svg: ds33TimetablePlateSvg(),
              },
            ],
          },
          {
            q: 'The choice table for the fare desk. Price the two representations — the array list (exponent as index) and the linked coefficient list (one node per term, ascending) — for: (a) reading the coefficient of x²; (b) inserting a new term at its exponent’s place; (c) adding two rules by the merge; (d) storing the product rule and the stored B. Name the witness for each row.',
            solution: [
              'Take (a): the array computes — cell 2 holds the coefficient of $x^2$, one stride, $O(1)$; the linked list walks from the head through ascending exponents, up to all of its nodes, $O(n)$ — lesson 3.1’s access honesty.',
              'So, (b): the linked list re-couples — the new term walks to its exponent’s place and splices with two re-couplings at a known node, $O(1)$; the array ripples — every cell behind the index shifts, $O(n)$, chapter 2’s 67-shift witness in algebraic dress.',
              'Now, (c): the merge walks both linked lists once in lockstep — $O(n + m)$, the two-pointer discipline of lesson 3.2 doing algebra; on the array the same addition walks every cell up to the higher degree, zeros included.',
              'Check (d): the degree-4 product $8 + 6x + 22x^2 + 15x^3 + 5x^4$ pays 5 array cells — its exponents are contiguous, no zero hides in it — while B’s full list $[2, 0, 5]$ pays an array cell for its $0x$ term and the stored list pays only 2 nodes, the census $[2, 5]$.',
              'Hence the verdict: reads want the array, composition wants the list, and sparseness is the tie-breaker that started the census — the list sells the absent, the array sells the stride.',
            ],
            answer: '(a) Array O(1) at cell 2 vs linked O(n); (b) linked O(1) by two re-couplings vs array O(n) ripple; (c) the merge O(n + m), both lists once; (d) the degree-4 product pays 5 cells with no zero inside, while B’s stored list pays 2 nodes ([2, 5]) against the full array’s 3.',
          },
        ],
      },
    ],
  },
]
