import type { Lesson } from '../../src/data/library/types'
/* Seat 9.1 — “The Structure Map with Costs”. Part A: the FOUR
   builders — ds91CostPlateSvg() (the nine-structure cost map on one
   plate: array, list, stack, queue, BST, AVL, heap, hash, graph —
   each row carrying its hot verbs priced and its own shipped
   witness), ds91TwoPricesSvg() (the array/list trade drawn — the
   berth’s one computed fetch against the 67-shift ripple, the head’s
   one coupling redirect against the 4-hop walk),
   ds91ChoiceTableSvg() (solution — the nine-row workload→structure
   choice table) and ds91GrowthCensusSvg() (solution — the doubling
   ladder 60→6 … 1920→11 beside the logarithm’s four shipped
   witnesses) — plus the FIRST third of the lesson: the book census
   (pin A01: 9 chapters, 40 lessons, the arc recited) and the cost
   plate’s linear half (pin A02: the array’s berth 37 at base + 144
   and its 67-shift ripple; the list’s O(1) head insert and the 4-hop
   walk; the stack’s O(1) verbs at top = 4; the queue ring’s
   (7 + 1) mod 8 = 0 and the false-full trap). */

/* ------------------------------------------------------------------ */
/* THE COST PLATE — nine structures, one plate: each row a structure   */
/* chip, its hot verbs priced, and the book’s own shipped witness.    */
/* Every number printed below was pinned by the chapter that built    */
/* the structure — the synthesis adds nothing, it re-prices.          */
/* ------------------------------------------------------------------ */
function ds91CostPlateSvg(): string {
  const rows: { chip: string; color: string; v1: string; v2: string; w1: string; w2: string }[] = [
    {
      chip: 'THE ARRAY', color: '#2563eb',
      v1: 'read O(1) — one multiply, one add',
      v2: 'insert O(n) — the shift ripple',
      w1: 'berth 37 at base + 4 × 36 = base + 144 — one computed fetch',
      w2: 'the insert at berth 5 ripples 67 shifts (72 − 5)',
    },
    {
      chip: 'THE LIST', color: '#7c3aed',
      v1: 'head insert O(1) — one coupling redirect',
      v2: 'access O(n) — the coupling walk',
      w1: 'the 4-hop walk C1 → C2 → C3 → C4 → C5 · the reversal M4-M3-M2-M1',
      w2: 'the head insert’s one redirect against the array’s 71',
    },
    {
      chip: 'THE STACK', color: '#059669',
      v1: 'push O(1) · pop O(1) · peek O(1)',
      v2: 'every verb touches one end only',
      w1: 'top = 4 after four pushes; two pops land top = 2',
      w2: 'the fares 104 and 64 — the desk’s postfix witness',
    },
    {
      chip: 'THE QUEUE', color: '#d97706',
      v1: 'enqueue O(1) · dequeue O(1)',
      v2: 'the ring reuses every slot forever',
      w1: 'the wrap: (7 + 1) mod 8 = 0 — slot 7 hands on to slot 0',
      w2: 'the false-full trap: 7 riders, one free slot, front = 2, rear = 1',
    },
    {
      chip: 'THE BST', color: '#2563eb',
      v1: 'search, insert, delete: O(h)',
      v2: 'h rides the arrival: 3 to 14 on the fifteen',
      w1: 'the sorted spine at 14 against the median-first 3',
      w2: 'Kiran 47187: 11 hops on the spine, 4 probes on the balanced',
    },
    {
      chip: 'THE AVL', color: '#7c3aed',
      v1: 'the balanced guarantee: O(log n)',
      v2: 'height at most 1.44 · log₂(n + 2)',
      w1: 'the sorted fifteen built AVL: height 4, bound ≈ 5.75',
      w2: 'the RR witness 41207-43952-46546 — one rotation, three writes',
    },
    {
      chip: 'THE HEAP', color: '#d97706',
      v1: 'peek O(1) · serve O(log n)',
      v2: 'the sift walks the height, not the crowd',
      w1: 'Indrayani 96 served in one read; the re-seat: 2 swaps',
      w2: 'against 4.2’s waitlist scan: 10 candidates, 10 reads, every serve',
    },
    {
      chip: 'THE HASH', color: '#059669',
      v1: 'lookup O(1) on average',
      v2: 'the load factor α decides the probe bill',
      w1: 'one probe against the 49,752-slot direct-address waste',
      w2: 'the ledgers: linear 2.0 (the 6-cluster) · double 1.53',
    },
    {
      chip: 'THE GRAPH', color: '#7c3aed',
      v1: 'the lists walk V + E',
      v2: 'the square answers in O(1) — at V² cells',
      w1: 'the maintenance map: 19 touches, the handshake 22 = 2E',
      w2: 'BFS levels 1 / 3 / 4 · the flood’s 6 merges + 1 refused',
    },
  ]

  let body = ''
  rows.forEach((r, i) => {
    const y0 = 86 + i * 62
    body +=
      '<rect x="16" y="' + y0 + '" width="968" height="54" rx="7" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<rect x="24" y="' + (y0 + 7) + '" width="156" height="40" rx="6" fill="' + r.color + '"/>' +
      '<text x="102" y="' + (y0 + 31) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">' + r.chip + '</text>' +
      '<text x="196" y="' + (y0 + 22) + '" font-size="12.5" font-weight="700" fill="#1e293b">' + r.v1 + '</text>' +
      '<text x="196" y="' + (y0 + 43) + '" font-size="12" fill="#334155">' + r.v2 + '</text>' +
      '<text x="520" y="' + (y0 + 22) + '" font-size="12" fill="#334155">' + r.w1 + '</text>' +
      '<text x="520" y="' + (y0 + 43) + '" font-size="12" fill="#334155">' + r.w2 + '</text>'
  })

  const strip =
    '<rect x="16" y="648" width="968" height="50" rx="7" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="670" font-size="12.5" font-weight="700" fill="#1e293b">THE PLATE’S LAW — every price was witnessed, not asserted: each number is the book’s own, from the chapter that built it.</text>' +
    '<text x="32" y="690" font-size="12" fill="#334155">The synthesis adds nothing — it lays the witnesses side by side, so the engineer reads the whole price list at one glance.</text>'

  return (
    '<svg viewBox="0 0 1000 712" role="img" aria-label="The cost plate: nine structure rows — the array, the list, the stack, the queue, the BST, the AVL, the heap, the hash, the graph — each carrying its hot verbs priced on the left of the row and the book’s own shipped witness on the right: the array’s read at base plus 144 and its 67-shift ripple; the list’s one coupling redirect and its 4-hop walk; the stack’s verbs at top equals 4; the queue ring’s 7 plus 1 mod 8 equals 0; the BST’s spine at 14 against the median-first 3 with Kiran at 11 hops against 4; the AVL’s height-4 build under the 1.44 bound; the heap’s 2-swap serve against the 10-candidate scan; the hash’s one probe against the 49,752-slot waste with ledgers 2.0 and 1.53; the graph’s 19 touches and handshake 22 equals 2E." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The cost plate — nine structures, one price list</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Every structure the book built, re-priced verb by verb with the witnesses the chapters already shipped — nothing new, everything re-cited.</text>' +
    '<text x="26" y="74" font-size="12" font-weight="700" fill="#64748b">THE STRUCTURE</text>' +
    '<text x="196" y="74" font-size="12" font-weight="700" fill="#64748b">THE HOT VERBS, PRICED</text>' +
    '<text x="520" y="74" font-size="12" font-weight="700" fill="#64748b">THE BOOK’S OWN WITNESS</text>' +
    body +
    strip +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE TWO PRICES (body figure) — above: the array’s trade, the read   */
/* as one computed fetch (berth 37 at base + 4 × 36 = base + 144)     */
/* against the insert’s ripple (berths 6..72 re-seated: 67 shifts,     */
/* 72 − 5); below: the list’s trade, the head insert as one coupling   */
/* redirect against the 4-hop walk to C5 — and the honest strip that   */
/* names the trade unescapable (A03).                                  */
/* ------------------------------------------------------------------ */
function ds91TwoPricesSvg(): string {
  const W = 1000
  const H = 640

  /* — the array’s read: berths 34..40 drawn, berth 37 marked — */
  let readCells = ''
  for (let i = 0; i < 7; i++) {
    const x = 44 + i * 36
    const hot = i === 3
    readCells +=
      '<rect x="' + x + '" y="124" width="32" height="30" rx="4" fill="' + (hot ? '#2563eb' : '#e2e8f0') + '" stroke="' + (hot ? '#2563eb' : '#94a3b8') + '" stroke-width="' + (hot ? 2 : 1) + '"/>' +
      '<text x="' + (x + 16) + '" y="144" text-anchor="middle" font-size="12" font-weight="' + (hot ? '700' : '400') + '" fill="' + (hot ? '#ffffff' : '#334155') + '">' + (34 + i) + '</text>'
  }
  const readPill = 'berth 37 · base + 4 × 36 = base + 144'
  const rpw = readPill.length * 6.6 + 20
  const readBlock =
    '<text x="40" y="106" font-size="12.5" font-weight="700" fill="#1e293b">THE READ — priced at one computed fetch</text>' +
    readCells +
    '<rect x="44" y="182" width="' + rpw.toFixed(1) + '" height="21" rx="10.5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="' + (44 + rpw / 2).toFixed(1) + '" y="197" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + readPill + '</text>' +
    '<text x="44" y="228" font-size="12.5" font-weight="700" fill="#059669">one multiply, one add, one fetch — O(1), forever</text>' +
    '<text x="44" y="248" font-size="12" fill="#334155">whichever berth the desk names, the same single price.</text>'

  /* — the array’s insert: berths 5..12, the amber booking and the ripple — */
  let insCells = ''
  for (let i = 0; i < 8; i++) {
    const x = 560 + i * 38
    const fresh = i === 0
    insCells +=
      '<rect x="' + x + '" y="124" width="34" height="30" rx="4" fill="' + (fresh ? '#d97706' : '#2563eb') + '" stroke="' + (fresh ? '#d97706' : '#2563eb') + '" stroke-width="1"/>' +
      '<text x="' + (x + 17) + '" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + (5 + i) + '</text>'
    if (i > 0) {
      insCells +=
        '<line x1="' + (x - 9) + '" y1="112" x2="' + (x - 1) + '" y2="112" stroke="#dc2626" stroke-width="1.6"/>' +
        '<polygon points="' + x + ',112 ' + (x - 6) + ',108.5 ' + (x - 6) + ',115.5" fill="#dc2626"/>'
    }
  }
  const insPill = 'insert at berth 5 — berths 6..72 re-seated: 67 shifts (72 − 5)'
  const ipw = insPill.length * 6.2 + 20
  const insBlock =
    '<text x="556" y="106" font-size="12.5" font-weight="700" fill="#1e293b">THE INSERT — priced by the ripple</text>' +
    insCells +
    '<text x="598" y="170" font-size="12" fill="#64748b">the new booking (amber) · every later record shifts along</text>' +
    '<rect x="556" y="182" width="' + ipw.toFixed(1) + '" height="21" rx="10.5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="' + (556 + ipw / 2).toFixed(1) + '" y="197" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + insPill + '</text>' +
    '<text x="556" y="228" font-size="12.5" font-weight="700" fill="#dc2626">the ripple grows with the coach — O(n)</text>' +
    '<text x="556" y="248" font-size="12" fill="#334155">at the head berth the bill is 72 − 1 = 71 shifts.</text>'

  const arrayPanel =
    '<rect x="16" y="58" width="968" height="252" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="82" font-size="13" font-weight="700" fill="#1e293b">THE ARRAY’S PRICE — the O(1) berth, bought with the 67-shift ripple</text>' +
    readBlock +
    insBlock

  /* — the list’s head insert: one coupling redirect — */
  const larrow = (x1: number, x2: number, y: number, color: string): string =>
    '<line x1="' + x1 + '" y1="' + y + '" x2="' + (x2 - 6) + '" y2="' + y + '" stroke="' + color + '" stroke-width="1.5"/>' +
    '<polygon points="' + x2 + ',' + y + ' ' + (x2 - 6) + ',' + (y - 3.5) + ' ' + (x2 - 6) + ',' + (y + 3.5) + '" fill="' + color + '"/>'
  const listHead =
    '<text x="40" y="364" font-size="12.5" font-weight="700" fill="#1e293b">THE HEAD INSERT — priced at one redirect</text>' +
    '<rect x="44" y="382" width="74" height="30" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="1.3"/>' +
    '<text x="81" y="402" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">engine</text>' +
    larrow(122, 158, 397, '#d97706') +
    '<rect x="160" y="382" width="66" height="30" rx="5" fill="#d97706" stroke="#d97706" stroke-width="1.3"/>' +
    '<text x="193" y="402" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">X new</text>' +
    larrow(230, 266, 397, '#64748b') +
    '<rect x="268" y="382" width="56" height="30" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.1"/>' +
    '<text x="296" y="402" text-anchor="middle" font-size="12" fill="#1e293b">C1</text>' +
    larrow(328, 364, 397, '#64748b') +
    '<rect x="366" y="382" width="56" height="30" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.1"/>' +
    '<text x="394" y="402" text-anchor="middle" font-size="12" fill="#1e293b">C2</text>' +
    '<text x="296" y="434" font-size="12" fill="#64748b">the retired pointer, dashed below</text>' +
    '<line x1="81" y1="412" x2="296" y2="412" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="4 3"/>' +
    '<rect x="44" y="446" width="384" height="21" rx="10.5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="236" y="461" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">the engine now points at X · X points at C1 — two writes</text>' +
    '<text x="44" y="492" font-size="12.5" font-weight="700" fill="#059669">no ripple, whatever the rake’s length — O(1)</text>'

  /* — the list’s access: the 4-hop walk with read badges — */
  const badge = (cx: number, cy: number, n: number): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="10.5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>' +
    '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + n + '</text>'
  const chain = ['C1', 'C2', 'C3', 'C4', 'C5']
  let walk = ''
  walk += '<text x="556" y="364" font-size="12.5" font-weight="700" fill="#1e293b">THE ACCESS — priced by the walk</text>'
  chain.forEach((c, i) => {
    const x = 560 + i * 84
    const hot = i === 4
    walk +=
      '<rect x="' + x + '" y="382" width="58" height="30" rx="5" fill="' + (hot ? '#2563eb' : '#e2e8f0') + '" stroke="' + (hot ? '#2563eb' : '#94a3b8') + '" stroke-width="' + (hot ? 2 : 1.1) + '"/>' +
      '<text x="' + (x + 29) + '" y="402" text-anchor="middle" font-size="12" font-weight="' + (hot ? '700' : '400') + '" fill="' + (hot ? '#ffffff' : '#1e293b') + '">' + c + '</text>'
    if (i < 4) {
      walk +=
        larrow(x + 60, x + 82, 397, '#64748b') +
        badge(x + 71, 373, i + 1)
    }
  })
  walk +=
    '<rect x="556" y="446" width="412" height="21" rx="10.5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="762" y="461" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">access to C5 from the engine: 4 hops, one per coupling crossed</text>' +
    '<text x="556" y="492" font-size="12.5" font-weight="700" fill="#dc2626">the tenth coach would cost nine — O(n), no arithmetic</text>'

  const listPanel =
    '<rect x="16" y="322" width="968" height="252" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="342" font-size="13" font-weight="700" fill="#1e293b">THE LIST’S PRICE — the O(1) head insert, bought with the 4-hop walk</text>' +
    listHead +
    walk

  const strip =
    '<rect x="16" y="586" width="968" height="46" rx="7" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="606" font-size="12.5" font-weight="700" fill="#1e293b">THE HONEST SENTENCE — the array buys its O(1) berth with the 67-shift ripple; the list its O(1) insert with the 4-hop walk.</text>' +
    '<text x="32" y="625" font-size="12" fill="#334155">No structure escapes its trade — the map’s whole lesson is choosing WHICH price to pay, because one is always being paid.</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The two prices: above, the array’s trade — berths thirty-four through forty drawn with berth thirty-seven marked, its read priced as one computed fetch at base plus four times thirty-six equals base plus one hundred forty-four, and the insert drawn as berths five through twelve with the new booking in amber and red shift arrows above, the ripple of sixty-seven shifts, seventy-two minus five; below, the list’s trade — the head insert as an engine pointer redirected to a new car X ahead of C1 in two writes, and the access as the four-hop walk C1 to C2 to C3 to C4 to C5 with read badges one through four landing on C5 in blue." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The two prices — what each structure buys, and what it pays</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">The array and the list, priced with the book’s own witnesses: one computed read against the 67-shift ripple; one redirect against the 4-hop walk.</text>' +
    arrayPanel +
    listPanel +
    strip +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE CHOICE TABLE (solution figure) — the nine-row workload census:  */
/* the workload asked, the structure that owns it, and the book’s      */
/* witness that justifies the call (A04).                              */
/* ------------------------------------------------------------------ */
function ds91ChoiceTableSvg(): string {
  const rows: { chip: string; color: string; w1: string; w2: string; t1: string; t2: string }[] = [
    {
      chip: 'THE ARRAY', color: '#2563eb',
      w1: 'the peak is known and the verbs are hot —',
      w2: 'read and serve by position, at a settled size',
      t1: 'berth 37 in one computed read, base + 144',
      t2: 'the ripple 67 accepted as the honest price',
    },
    {
      chip: 'THE LIST', color: '#7c3aed',
      w1: 'growth is unbounded and lands at the head —',
      w2: 'no settled peak, ever',
      t1: 'one coupling redirect at the engine',
      t2: 'the 4-hop access accepted as the price',
    },
    {
      chip: 'THE STACK', color: '#059669',
      w1: 'nested reversals — the clipboard, the undo,',
      w2: 'the newest first',
      t1: 'top = 4, served down to top = 2 in O(1) verbs',
      t2: 'the fares 104 and 64, converted not computed',
    },
    {
      chip: 'THE QUEUE', color: '#d97706',
      w1: 'the fair line — first in, first out,',
      w2: 'no priority and no skipping',
      t1: 'the ring: (7 + 1) mod 8 = 0, every slot reused',
      t2: 'every rider served in arrival order',
    },
    {
      chip: 'THE BST', color: '#2563eb',
      w1: 'a sorted manifest, walked by halves —',
      w2: 'the arrival friendly or merely unknown',
      t1: 'the median-first 3 · Kiran’s 4 probes',
      t2: 'insert, search, delete all at O(h)',
    },
    {
      chip: 'THE AVL', color: '#7c3aed',
      w1: 'the same manifest, but the arrival is',
      w2: 'adversarial — sorted, even',
      t1: 'the sorted fifteen held at height 4',
      t2: 'under 1.44 · log₂(n + 2) ≈ 5.75, guaranteed',
    },
    {
      chip: 'THE HEAP', color: '#d97706',
      w1: 'the most urgent rider served first —',
      w2: 'a serve line ordered by priority',
      t1: 'one read at the root, 2 swaps down the height',
      t2: 'against 4.2’s 10-candidate scan, 10 reads a serve',
    },
    {
      chip: 'THE HASH', color: '#059669',
      w1: 'the by-key lookup at scale —',
      w2: 'equality asked, not order',
      t1: 'one probe against the 49,752-slot waste',
      t2: 'the ledgers: linear 2.0 · double 1.53',
    },
    {
      chip: 'THE GRAPH', color: '#7c3aed',
      w1: 'the relationship question —',
      w2: 'who is joined to whom, and how many hops',
      t1: 'the V + E walks: 19 touches on the map',
      t2: 'the handshake 22 = 2E, BFS levels 1 / 3 / 4',
    },
  ]

  let body = ''
  rows.forEach((r, i) => {
    const y0 = 86 + i * 62
    body +=
      '<rect x="16" y="' + y0 + '" width="968" height="54" rx="7" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<rect x="24" y="' + (y0 + 7) + '" width="156" height="40" rx="6" fill="' + r.color + '"/>' +
      '<text x="102" y="' + (y0 + 31) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">' + r.chip + '</text>' +
      '<text x="196" y="' + (y0 + 22) + '" font-size="12" fill="#334155">' + r.w1 + '</text>' +
      '<text x="196" y="' + (y0 + 43) + '" font-size="12" fill="#334155">' + r.w2 + '</text>' +
      '<text x="520" y="' + (y0 + 22) + '" font-size="12" fill="#334155">' + r.t1 + '</text>' +
      '<text x="520" y="' + (y0 + 43) + '" font-size="12" fill="#334155">' + r.t2 + '</text>'
  })

  const strip =
    '<rect x="16" y="648" width="968" height="50" rx="7" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="670" font-size="12.5" font-weight="700" fill="#1e293b">THE REGISTER’S LAW — “given this workload, name the structure”: the GATE S4 family and the engineer’s first decision.</text>' +
    '<text x="32" y="690" font-size="12" fill="#334155">Read the workload before the structure: the nine rows are the book’s whole cast, asked the question every desk actually asks.</text>'

  return (
    '<svg viewBox="0 0 1000 712" role="img" aria-label="The choice table: nine workload rows, each naming the structure that owns it and the book’s witness — a known peak with hot verbs names the array; unbounded growth at the head names the list; nested reversals name the stack; the fair line names the queue; a sorted manifest walked by halves names the BST; an adversarial arrival names the AVL at height 4 under the 1.44 bound; the most-urgent-first serve names the heap with its 2-swap serve against the 10-candidate scan; the by-key lookup at scale names the hash with one probe against the 49,752-slot waste; and the relationship question names the graph with its 19 touches and the handshake 22 equals 2E." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The choice table — given the workload, name the structure</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">The census of choices: nine workloads, nine owners, each call justified by a witness the book already shipped.</text>' +
    '<text x="26" y="74" font-size="12" font-weight="700" fill="#64748b">THE WORKLOAD ASKS</text>' +
    '<text x="196" y="74" font-size="12" font-weight="700" fill="#64748b">THE STRUCTURE THAT OWNS IT</text>' +
    '<text x="520" y="74" font-size="12" font-weight="700" fill="#64748b">THE BOOK’S OWN WITNESS</text>' +
    body +
    strip +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE GROWTH CENSUS (solution figure) — left: the doubling ladder     */
/* (60 → 6, 120 → 7, 240 → 8, 480 → 9, 960 → 10, 1920 → 11 — each    */
/* doubling adds exactly one probe); right: the logarithm’s four      */
/* shipped witnesses (the binary search’s 4 probes on fifteen; the     */
/* perfect 15 = 2⁴ − 1 at height 3; the AVL’s height 4 under           */
/* 1.44 · log₂ 16 ≈ 5.75; the rehash 7 → 31 on the amortized line);    */
/* the strip names the census: the constant first, the logarithm      */
/* second (A05).                                                      */
/* ------------------------------------------------------------------ */
function ds91GrowthCensusSvg(): string {
  const ladder: { n: string; probes: number; label: string }[] = [
    { n: '60', probes: 6, label: '60 riders → 6 probes' },
    { n: '120', probes: 7, label: '120 → 7' },
    { n: '240', probes: 8, label: '240 → 8' },
    { n: '480', probes: 9, label: '480 → 9' },
    { n: '960', probes: 10, label: '960 → 10' },
    { n: '1,920', probes: 11, label: '1,920 → 11' },
  ]
  let bars = ''
  ladder.forEach((r, i) => {
    const y = 116 + i * 50
    const wBar = 42 + (r.probes - 6) * 30
    bars +=
      '<text x="94" y="' + (y + 15) + '" text-anchor="end" font-size="12" font-weight="700" fill="#334155">' + r.n + '</text>' +
      '<rect x="102" y="' + y + '" width="' + wBar + '" height="24" rx="4" fill="#2563eb"/>' +
      '<text x="' + (102 + wBar + 12) + '" y="' + (y + 16) + '" font-size="12" font-weight="700" fill="#1e293b">' + r.probes + '</text>'
  })

  const ladderPanel =
    '<rect x="16" y="58" width="430" height="380" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="84" font-size="13" font-weight="700" fill="#1e293b">THE DOUBLING LADDER — a probe a rung</text>' +
    '<text x="32" y="104" font-size="12" fill="#64748b">the roster doubles six times; the worst case climbs by one</text>' +
    bars +
    '<line x1="102" y1="416" x2="428" y2="416" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="434" font-size="12" font-weight="700" fill="#059669">each doubling adds exactly one probe — that is log₂</text>'

  const cards: { h: string; l1: string; l2: string }[] = [
    { h: 'THE BINARY SEARCH — ch.1', l1: 'fifteen sorted keys: ⌈log₂ 15⌉ = 4 probes', l2: 'the absent 46000 pays the same four before its gap' },
    { h: 'THE PERFECT TREE — ch.5', l1: '15 = 2⁴ − 1 = 1 + 2 + 4 + 8 nodes at height 3', l2: 'the median-first build reaches exactly this shape' },
    { h: 'THE AVL BUILD — ch.5', l1: 'the sorted fifteen held at height 4', l2: 'under the bound 1.44 · log₂ 16 ≈ 5.75 — no search above 5 nodes' },
    { h: 'THE REHASH — ch.7', l1: '7 → 31 slots on the growth walk', l2: 'the amortized line: O(n) once, a constant per insert overall' },
  ]
  let cardBody = ''
  cards.forEach((c, i) => {
    const y = 112 + i * 82
    cardBody +=
      '<rect x="478" y="' + y + '" width="490" height="70" rx="7" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="494" y="' + (y + 22) + '" font-size="12.5" font-weight="700" fill="#7c3aed">' + c.h + '</text>' +
      '<text x="494" y="' + (y + 42) + '" font-size="12" font-weight="700" fill="#1e293b">' + c.l1 + '</text>' +
      '<text x="494" y="' + (y + 60) + '" font-size="12" fill="#334155">' + c.l2 + '</text>'
  })

  const witnessPanel =
    '<rect x="462" y="58" width="522" height="380" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="478" y="84" font-size="13" font-weight="700" fill="#1e293b">THE LOGARITHM’S SHIPPED WITNESSES</text>' +
    '<text x="478" y="104" font-size="12" fill="#64748b">four chapters, four sightings of the same purchased price</text>' +
    cardBody

  const strip =
    '<rect x="16" y="452" width="968" height="90" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="478" font-size="12.5" font-weight="700" fill="#1e293b">THE CENSUS — the constant is the book’s most-purchased price: the read, the verbs, the wrap, the peek, the probe.</text>' +
    '<text x="32" y="500" font-size="12.5" font-weight="700" fill="#7c3aed">The logarithm is the second: the halved search, the balanced tree’s height, the sift’s depth, the rehash’s amortized line.</text>' +
    '<text x="32" y="522" font-size="12" fill="#334155">The linear and the quadratic are prices too — the ripple’s 67, the 4-hop walk, the square’s 64 — paid when the workload demands the walk.</text>'

  return (
    '<svg viewBox="0 0 1000 560" role="img" aria-label="The growth census: on the left the doubling ladder — rosters of 60, 120, 240, 480, 960 and 1,920 riders priced at 6, 7, 8, 9, 10 and 11 probes, each doubling adding exactly one; on the right the logarithm’s four shipped witnesses — the binary search’s ceiling of log base two of fifteen at four probes, the perfect tree’s fifteen equals two to the fourth minus one at height three, the AVL build’s height four under the 1.44 bound of about 5.75, and the rehash from seven to thirty-one slots on the amortized line; the strip names the census — the constant first, the logarithm second." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The growth census — the constant first, the logarithm second</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">The book’s purchased prices, counted: how often each growth class was actually paid across the eight structure chapters.</text>' +
    ladderPanel +
    witnessPanel +
    strip +
    '</svg>'
  )
}

export const blocks91a: Block[] = [
  { kind: 'heading', text: 'The book stands — a census before the map' },

  {
    kind: 'para',
    text: 'Nine chapters. Forty lessons. That is the whole Data Structures book, and you have walked every step of it. You began at a booking desk drowning in a nine-probe by-name search. You end at a flood-tolerant railway network that heals itself with six merges and one refusal. And now the walk is over. Thirty-six lessons shipped across chapters one through eight. Four more live in this closing chapter. Forty in all. Let us say each chapter’s gift out loud, like reciting a favourite story. Chapter one taught the first lesson of organisation: a sorted manifest halves itself, and Kiran’s four probes against a roster of fifteen was the receipt. Chapter two poured the array into memory as one slab of berths. Chapter three coupled the linked list into a rake that grows at either end. Chapter four fenced the two disciplined ends — the stack and the queue — and taught the ring that reuses every slot. Chapter five let the tree branch, and then balanced it. Chapter six built the heap and taught it to serve the urgent. Chapter seven hashed the keys into lanes and priced the probes. Chapter eight let the stations carry relationships, and closed with the union that refuses a ring’s closing track. You own all of it now. Really.',
  },
  {
    kind: 'para',
    text: 'A book that has built nine structures owes its reader one more artefact before the door closes. That artefact is the map. Is it a new structure? No — there is no tenth. It is a single plate, and on that plate every structure already built is re-priced, verb by verb, with the very witnesses the chapters shipped. This lesson draws that plate. Its discipline is strict, and it is the chapter’s standing law: **every number printed here is a number an earlier chapter already pinned**. Look at the receipts you are about to meet again. The berth at base + 144. The ripple of 67 shifts. The 4-hop walk. The ring’s wrap $(7 + 1) \\bmod 8 = 0$. The spine of 14. Kiran’s 11 hops against 4. The height-4 build under the 1.44 bound. The 2-swap serve. The 49,752-slot waste. The probe ledgers 2.0 and 1.53. The handshake 22 = 2E. All of these were witnessed on the Amba Valley Railway in their own chapters, and the synthesis adds nothing. What it adds is the arrangement: side by side, comparable, honest.',
  },
  {
    kind: 'para',
    text: 'The map answers the oldest question in the discipline: *given this workload, which structure should hold it?* Can taste answer that question? No — because no structure in the book is free. Every one of them buys its signature verb at a price. The price is paid in another verb of the same structure. The array reads any berth in one computed fetch, and pays for that miracle with a ripple of shifts on every insert. The list inserts at the head in one redirect, and pays with a walk on every access. The tree halves beautifully, and pays with the arrival’s power to build a spine. The hash answers in one probe, and pays with the load factor’s honesty and the rehash’s amortized line. So the map’s whole lesson is this: one of these prices is always being paid. The engineer’s freedom is not whether to pay, but *which* price to pay.',
  },

  {
    kind: 'table',
    caption: 'The book census — nine chapters, forty lessons, one signature witness per chapter. The four lessons of this closing chapter build no new structure: they re-price, re-cense and hand over. Read a row, then meet its receipt again on the plate.',
    head: ['Chapter', 'What it built', 'The signature witness already shipped'],
    rows: [
      ['1 · Organisation beats brute force', 'the sorted manifest, searched by halves', 'Kiran’s 4 probes on fifteen; the absent 46000 pays the same four'],
      ['2 · The array', 'the berth slab, one contiguous line', 'berth 37 at base + 144; the 67-shift ripple (72 − 5)'],
      ['3 · The linked list', 'the coupled rake, growing anywhere', 'the 4-hop walk to C5; the reversal M4-M3-M2-M1'],
      ['4 · The stack and the queue', 'the fenced ends and the ring', 'top = 4 falling to 2; the wrap (7 + 1) mod 8 = 0'],
      ['5 · The trees', 'BST, AVL, threaded, B-family', 'the spine 14; the AVL height-4 build; the RR rotation 41207-43952-46546'],
      ['6 · The heap', 'the priority yard on the array’s back', 'the 7-swap build; the 2-swap serve'],
      ['7 · The hash table', 'the keyed lanes and the probe ledger', 'one probe against the 49,752-slot waste; 2.0 vs 1.53'],
      ['8 · The graph', 'the stations’ relationships, with union-find', 'the handshake 22 = 2E; V + E = 19 touches'],
      ['9 · The synthesis', 'this map — nothing new, everything re-priced', 'the cost plate, the choice table, the growth census'],
    ],
  },

  {
    kind: 'terms',
    items: [
      { term: 'the structure map with costs', def: 'The closing chapter’s central artefact: all nine structures laid on one plate, each priced verb by verb, each price justified by a witness the building chapter already shipped. In five-year-old words: one big menu that lists what every structure charges, priced with receipts the book already owns. The map invents no number and no structure; its entire content is re-arrangement — the book’s own prices, set side by side so they can be compared at a glance.' },
      { term: 'the cost plate', def: 'The map’s first face: a row per structure — array, list, stack, queue, BST, AVL, heap, hash, graph — carrying the structure’s hot verbs with their growth classes and the shipped witness that pins each class. In five-year-old words: the menu’s first page — one row per structure, its busy verbs, their prices, and the receipt for each. The plate answers “what does each structure cost?” before any workload is named.' },
      { term: 'the two prices', def: 'The map’s honest core: every structure buys its signature verb by paying in another verb. In five-year-old words: each structure has one cheap trick and one expensive trick, and the cheap trick is bought with the expensive one. The array buys its O(1) berth read with the O(n) insert ripple; the list buys its O(1) head insert with the O(n) access walk. No structure in the book escapes its trade, and choosing a structure is choosing which price to pay.' },
      { term: 'the choice table', def: 'The map’s second face, read in reverse: given the workload — known peak, unbounded head growth, nested reversals, the fair line, the sorted manifest, the adversarial arrival, the urgent serve, the by-key lookup, the relationship question — name the structure that owns it. In five-year-old words: read the job first, then point at the structure built for that job. The engineer’s first decision, and the examiner’s standing family.' },
      { term: 'the growth census', def: 'The map’s price list of price lists: how often each growth class was actually purchased across the book. In five-year-old words: count how many times the book paid each kind of price. The constant O(1) is the most-purchased price — the berth read, the stack’s verbs, the ring’s wrap, the heap’s peek, the hash’s probe. The logarithm is the second — the halved search, the balanced height, the sift’s depth, the rehash’s amortized line.' },
      { term: 'the synthesis law', def: 'The closing chapter’s discipline: every number this chapter prints is a number an earlier chapter already pinned. In five-year-old words: no new numbers — only old receipts, read out again. Nothing is invented, nothing extrapolated — the witnesses are re-cited, their logic re-derived in one step, and the plate’s only new work is the arrangement.' },
      { term: 'hot verbs', def: 'The two or three operations a workload actually performs often — the verbs whose price dominates the account. In five-year-old words: the things the desk does all day long. A berth desk’s hot verbs are read and insert; a serve line’s are insert and serve-most-urgent. The map prices hot verbs first because a structure is chosen for the verbs that will run, not the verbs it could run.' },
      { term: 'a witness', def: 'A concrete, shipped measurement that pins a growth class to a structure: berth 37’s single computed fetch witnesses the array’s O(1) read; the 67 shifts witness its O(n) insert. In five-year-old words: a receipt — real work, really counted, really printed. A price without a witness is an assertion; the book’s prices are witnessed, which is why the synthesis can re-price without re-deriving.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The structure map with costs, stated once',
    text: 'A structure map with costs is a table whose rows are structures and whose columns are verbs, in which every cell holds a growth class pinned by a shipped witness — the array’s read O(1) at base + 144, the array’s insert O(n) at 67 shifts, the list’s insert O(1) at one coupling redirect, the list’s access O(n) at 4 hops, and so on through all nine. In five-year-old words: a big price chart. One row for each structure. One column for each job. Every box holds a price, and every price comes with a receipt. Read along a row, and the map prices one structure honestly: what each verb costs, and which verb pays for the cheap one. Read down a column, and it answers the engineer’s question: which structure owns this verb at this workload. The map is the book’s nine chapters pressed onto one plate, and its only claim is arrangement — it made nothing new.',
  },

  { kind: 'heading', text: 'The cost plate — nine structures, one price list' },

  {
    kind: 'para',
    text: 'Draw the plate before walking it. Nine rows, one per structure. On each row sit three things: the structure’s name, its hot verbs priced, and the witness that pins the price. Why draw it all at once? For comparison — growth classes only mean something against each other, and the book has deliberately never shown all nine structures side by side until now. Chapters two through eight each argued one structure’s case alone. The plate is where the cases meet. Now notice one thing before any row is read. The plate contains no verdicts. It does not say the array is better than the list. It does not say the hash is better than the BST. No such sentence is true without a workload attached. The plate says only this: here is what each structure charges, witnessed, for the verbs it is proud of — and for the verbs it would rather not discuss. That honesty is the whole point.',
  },

  {
    kind: 'figure',
    caption: 'The cost plate: nine structure rows — the array, the list, the stack, the queue, the BST, the AVL, the heap, the hash and the graph — each row carrying its hot verbs priced and the book’s own shipped witness. Every number on the plate was pinned by the chapter that built that structure: berth 37 at base + 144; the 67-shift ripple; the 4-hop walk; top = 4; the wrap (7 + 1) mod 8 = 0; the spine 14 against the median-first 3; Kiran’s 11 hops against 4; the height-4 build under 1.44 · log₂(n + 2); the 2-swap serve against the 10-candidate scan; the 49,752-slot waste; the ledgers 2.0 and 1.53; and the handshake 22 = 2E. Nothing here is new — it is the whole book, priced for one glance.',
    svg: ds91CostPlateSvg(),
  },

  {
    kind: 'para',
    text: '**The array’s row, re-priced.** The read is the book’s oldest miracle. Berth 37 of coach C2 rides at base + 4 × 36, which is base + 144 — one multiply, one add, one fetch, and the same single price whichever berth the desk names. That is $O(1)$, witnessed since chapter two. The insert is the same structure’s honest bill. A booking lands at berth 5 of the seventy-two-berth coach. Now every record from berth 6 through berth 72 must be re-seated one berth along — 67 shifts, because $72 - 5 = 67$. At the head berth the bill is $72 - 1 = 71$ shifts. The ripple grows with the coach, and that is the very definition of $O(n)$: double the berths, and the worst ripple doubles. So the array’s row is the two prices in miniature — and chapter three was built on reading it honestly.',
  },
  {
    kind: 'para',
    text: '**The list’s row, re-priced.** The head insert is the mirror miracle. A new car coupled in ahead of C1 costs one redirect of the engine’s pointer and one write into the new car. The retired pointer is simply abandoned. No other coach in the rake moves at all. That is $O(1)$, witnessed as the reversal’s cousin in chapter three. The access is the bill. To reach C5 from the engine, the walk crosses the couplings C1 → C2 → C3 → C4 → C5 — 4 hops, one per coupling crossed — because the list owns no arithmetic. Remember why the array could stride? It reached berth 37 in one stride precisely because it had paid for the arithmetic with contiguity. The list refuses contiguity, and so it refuses the stride. The tenth coach would cost nine hops. The walk grows with the rake: $O(n)$, witnessed.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Berth 37, re-priced on the synthesis plate',
    steps: [
      'Take the array’s two hot verbs on the coach the book already shipped: C2, seventy-two berths, one 4-byte roster record per berth, berth $i$ riding at $\\text{base} + 4(i-1)$. Two verbs, one coach, old receipts.',
      'So, price the read: berth 37’s address is $\\text{base} + 4 \\times 36 = \\text{base} + 144$ — one multiply, one add, one fetch. The forward hop to berth 60 is 23 berths, 92 bytes. The back hop to berth 1 is 36 berths, 144 bytes. Both cost one subtraction, because distance in a slab is arithmetic, not travel.',
      'Now, price the insert at berth 5. The records at berths 5 through 71 — that is $72 - 5 = 67$ of them — each shift one berth along, into berths 6 through 72, and the new booking takes berth 5. Every shift is a record read from one berth and written into the next: 67 shifts, witnessed.',
      'Check the growth claim both ways. At the head berth the ripple is $72 - 1 = 71$ shifts. On a coach of $n$ berths the worst ripple is $n - 1$ — the bill scales with the coach, and that is the $O(n)$ signature. The read, meanwhile, is the same one fetch on a coach of 72 or of 7,200 berths: the $O(1)$ signature.',
      'Hence the array’s row on the plate reads exactly as the figure prints it — read $O(1)$ at base + 144, insert $O(n)$ at 67 shifts. Both numbers are the chapter two ledger, re-cited, not recomputed.',
    ],
    answer: 'Berth 37 reads at base + 4 × 36 = base + 144 in one fetch, O(1); the berth-5 insert ripples 67 shifts (72 − 5), O(n) — and the head insert would ripple 71. The plate’s array row is chapter two’s own ledger, re-priced.',
  },

  {
    kind: 'para',
    text: '**The stack’s row, re-priced.** Chapter four’s fenced end is the cheapest row on the plate, and the discipline is the price. By refusing every verb but the top, the stack makes every verb it owns constant. Push writes one cell above the old top. Pop reads the cell the top names and steps the top down. Peek reads it and steps nothing. The shipped witness is the booking desk’s plate stack: four pushes land top = 4, and two pops serve t4 and t3 to land top = 2 — each verb one touch of one cell, $O(1)$ apiece, whatever the stack’s depth. The fares 104 and 64 ride the same row as the expression witness: the infix-to-postfix conversion pushes and pops through a nested expression, and never once pays more than constant per symbol. And what the stack refuses to do — touch its middle, serve its bottom — is not a limitation the desk feels. Why? Because a desk that wanted those verbs was never holding a stack in the first place. It was holding an array, and paying its prices.',
  },
  {
    kind: 'para',
    text: '**The queue’s row, re-priced.** The fair line’s two verbs are constant too — but only after chapter four’s honest repair. The naive queue that only ever steps forward exhausts its slots, and the ring is the repair. Eight slots in a circle. When the rear reaches slot 7, the next arrival computes $(7 + 1) \\bmod 8 = 0$ and lands at slot 0 — the wrap, witnessed. So no slot is ever stranded, and both verbs stay one touch apiece, $O(1)$. The row’s second witness is the trap the ring had to be built to escape. With front = 2 and rear = 1, seven riders occupy the ring and exactly one slot stands free. Yet the naive full test — *rear + 1 equals front* — reports the ring full, because the eighth slot is spent solely to tell full from empty. The false-full trap sits on the plate as a warning, not a price. It costs one slot of capacity, never a growth class, and the count-dial or the sacrifice dialect closes it. The queue’s honesty is that a fair line is worth an engineering dialect: no rider is ever skipped, and no verb ever costs more than one touch.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. The ring’s wrap and the stack’s top, re-priced',
    steps: [
      'Take the ring as chapter four shipped it: eight slots numbered 0 through 7, the rear index stepping by one — and the wrap lands the next rider at slot 0 when the rear leaves slot 7.',
      'So, price the enqueue: the rear computes $(\\text{rear} + 1) \\bmod 8$, and the rider is written at the slot named — from slot 7 that is $(7 + 1) \\bmod 8 = 0$, the shipped wrap. One add, one mod, one write: $O(1)$, however full the ring is.',
      'Now, price the dequeue: the rider at the front is served, and the front steps once — one read, one write to the front index, $O(1)$. Neither verb ever walks the ring, and no rider inside it is ever touched: the discipline is the price.',
      'Check the trap that rides the same row. With front = 2 and rear = 1 the ring holds 7 riders, and the sacrifice dialect’s test $(1 + 1) \\bmod 8 = 2 = \\text{front}$ reports full — though one slot stands free. A capacity cost of one slot, never a growth class. Beside it, the stack: top = 4 after four pushes, and the two pops that serve t4 and t3 step the top to 2 — each verb exactly one touch, on a stack of any depth.',
      'Hence the plate’s middle rows read: the stack’s three verbs all $O(1)$ at top = 4 falling to 2; the queue’s two verbs all $O(1)$ at the wrap $(7 + 1) \\bmod 8 = 0$ — with the false-full trap printed beside the wrap as the one-slot cost of telling full from empty.',
    ],
    answer: 'The ring wraps by (7 + 1) mod 8 = 0 and holds both verbs at one touch each, O(1), with the false-full trap costing one slot of capacity — front = 2, rear = 1, seven riders, one free slot; the stack’s verbs land top = 4 → 2 at one touch each. Both disciplined ends keep the plate’s cheapest rows.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Four linear structures, one honest split',
    text: 'The plate’s first four rows are all linear structures — the array, the list, the stack, the queue — and they split cleanly into two trades and two disciplines. The array and the list are trade structures: each buys a constant verb by paying a linear one. Choosing between them is the book’s first and most-repeated engineering decision. The stack and the queue are discipline structures. Underneath, they are arrays or lists — chapter four built both dialects — and their prices stay constant not by trade but by refusal. Each fences its verbs to one end, and what it refuses to do never appears on its bill. So: when a workload’s hot verbs fit inside the fence, the disciplined end is the cheapest row on the whole plate. The moment a workload asks for the middle, the discipline is the wrong tool — and the account moves to a trade structure.',
  },
]

/* Seat 9.1 — “The Structure Map with Costs”. Part B: the MIDDLE
   third — the cost plate’s branching half (pin A02 continued: the
   BST’s O(h) with the spine 14 against the median-first 3 and Kiran’s
   11 hops against 4 probes; the AVL’s height-4 build of the sorted
   fifteen under the 1.44 · log₂(n + 2) ≈ 5.75 bound with the RR
   witness 41207-43952-46546; the heap’s 2-swap serve against 4.2’s
   10-candidate scan; the hash’s one probe against the 49,752-slot
   direct-address waste with the ledgers 2.0 vs 1.53; the graph’s
   V + E walks with the handshake 22 = 2E) — and THE TWO PRICES named
   honestly (pin A03): the array buys its O(1) berth with the 67-shift
   ripple, the list buys its O(1) insert with the 4-hop access, no
   structure escapes its trade, and the map’s lesson is choosing WHICH
   price to pay. */

export const blocks91b: Block[] = [
  { kind: 'heading', text: 'The cost plate, continued — the branching structures' },

  {
    kind: 'para',
    text: '**The BST’s row, re-priced.** The binary search tree prices all three of its verbs — search, insert, delete — with one letter: $h$, the height. And $h$ is not the tree’s own property. It is the arrival’s. Chapter five shipped the proof on one roster of fifteen keys. Graft the sorted fifteen key by key, always descending the right link, and the tree degenerates into a spine of height $n - 1 = 14$ — a linked list wearing a tree’s clothes, lawful at every node. Build the same fifteen median-first — 45264 at the root, then the middles of the quarters — and the tree stands at height 3, the perfect shape: $1 + 2 + 4 + 8 = 15$. Same keys. Same verbs. Two different prices. The only variable is the order of arrival. The row’s search witness is Kiran 47187. On the spine he is found at probe 11, reading ranks 1 through 11 — the tree reduced to the linear search chapter one taught you to escape. On the balanced tree he is found at probe 4, walking 45264 → 47828 → 46546 → 47187. Eleven against four is the entire case for the next row.',
  },
  {
    kind: 'para',
    text: '**The AVL’s row, re-priced.** The AVL is the BST with a promise. The promise is a rotation whenever a graft tilts a node’s balance factor past 1 — and with it, the guarantee that the height can never ride the arrival. The shipped guarantee is the bound $h \\le 1.44 \\cdot \\log_2(n + 2)$: the constant rides the Fibonacci shape, the sparsest tree the balance discipline tolerates. The shipped witness is brutal on purpose. Take the sorted fifteen — the very keys that built the spine of 14 — and feed them to the AVL register key by key, with no care taken. The register holds the line at height 4: one level above the perfect minimum 3, and well under the bound $1.44 \\cdot \\log_2 16 \\approx 5.75$. No search on that tree visits more than $h + 1 = 5$ nodes. The price of the promise is printed beside it: the RR witness 41207-43952-46546, arriving sorted and tilting the root’s balance factor to $-2$ — one left rotation at 41207 promoting 43952, three pointer writes, height 1, every balance factor 0. So the AVL buys its logarithm with constant repair work at the graft. And the repair is cheap enough that the account still wins.',
  },

  {
    kind: 'derivation',
    title: 'The AVL bound, priced at fifteen',
    statement: 'The AVL height law fixes the sorted fifteen’s worst case at one number. No matter what order the fifteen keys arrive in, the register’s height stays under the bound — and the shipped build lands well inside it.',
    steps: [
      {
        label: 'The law',
        formula: 'h \\le 1.44 \\cdot \\log_2(n + 2)',
        explanation: 'The AVL’s rotations hold the tree’s height under a logarithmic line. The constant 1.44 is the price of the discipline’s tolerance: the sparsest shape the balance factor will permit is the Fibonacci tree, and its height is this constant times the logarithm.',
      },
      {
        label: 'At the fifteen',
        formula: '1.44 \\cdot \\log_2 16 \\approx 5.75',
        explanation: 'Chapter five priced the bound at the register’s size. Fifteen keys give $n + 2 = 17$, and the chapter’s pinned reading of the line is $1.44 \\cdot \\log_2 16 \\approx 5.75$. The height may not pass it, whatever the arrival does.',
      },
      {
        label: 'The build’s answer',
        formula: 'h = 4',
        explanation: 'The shipped witness: the sorted fifteen, built AVL key by key, delivered height 4. That is one level above the perfect minimum 3 — the shape $15 = 2^4 - 1$ makes exact — and two levels of margin under the bound.',
      },
      {
        label: 'The search census',
        formula: 'h + 1 = 5',
        explanation: 'A search on a height-$h$ tree visits at most $h + 1$ nodes. So no search on the fifteen visits more than 5 — against Kiran’s 11 on the spine, and the 15 a full linear scan of the roster would demand.',
      },
    ],
    result: 'The AVL row reads: verbs $O(\\log n)$, guaranteed — the sorted fifteen held at height 4 under the bound $1.44 \\cdot \\log_2 16 \\approx 5.75$, no search above 5 nodes, the whole guarantee bought with the RR witness’s three pointer writes. And the spine’s 11 and the balanced tree’s 4 were the same keys. Only the discipline differed.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. Kiran’s two walks, re-priced on one roster',
    steps: [
      'Take the roster chapter five shipped — fifteen keys, Kiran 47187 among them — and the two builds the chapter put side by side: the sorted graft and the median-first graft. Same fifteen keys both times.',
      'So, walk the spine: grafted in sorted order the fifteen degenerate to height $n - 1 = 14$, and Kiran’s search descends reading ranks 1 through 11 — found at probe 11, a tree doing the very linear walk it was built to escape.',
      'Now, walk the balanced tree: the median-first build stands at height 3, and Kiran’s search reads 45264 → 47828 → 46546 → 47187 — found at probe 4, the halving the tree was built to deliver.',
      'Check the failure both ways, because a search’s price must hold when the answer is no. The absent 46000 is refused at probe 4 on the balanced tree, at 45905’s null right link — and at probe 10 on the spine, at 46546’s null left link. Success and failure pay the same class on a given shape.',
      'Hence the BST’s $O(h)$ named honestly: $h$ is not the structure’s choice but the arrival’s — 14 or 3 on the same fifteen keys. And the AVL row is the same structure with the arrival’s power revoked: height 4, always, under $\\approx 5.75$.',
    ],
    answer: 'Kiran 47187: 11 hops on the spine of 14 against 4 probes on the median-first 3 (45264 → 47828 → 46546 → 47187); the absent 46000 pays 4 on the balanced tree and 10 on the spine. The BST’s price is the arrival’s choice; the AVL revokes the choice.',
  },

  {
    kind: 'para',
    text: '**The heap’s row, re-priced.** The heap is the array laid sideways into a yard with one law: every parent at least as urgent as its children. The law prices two verbs. The peek is free — the most urgent rider sits at the root, one read, $O(1)$, witnessed by Indrayani 96 served in a single read. The serve is the logarithm: extract the root, then sift the replacement down the height, never the crowd. The shipped witness is Jayant 26’s re-seat after Indrayani’s departure — exactly 2 swaps, walking 2 of the height’s 3 levels on the ten-key yard. The build witness is the 7-swap ledger: BUILD-HEAP on the ten keys, seven swaps in all, landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8]. The row’s sharpest number is the comparison the chapter itself staged. Lesson 4.2’s waitlist served the most urgent rider by scanning all 10 candidates — 10 reads, every serve. The heap reads one cell and spends 2 swaps. Insert rides the same law in the other direction: Kiran’s arrival cost 2 swaps of sift-up. $O(\\log n)$ is the class; 2 against 10 is the receipt.',
  },
  {
    kind: 'para',
    text: '**The hash’s row, re-priced.** The hash table buys the book’s boldest promise: a lookup in one probe, $O(1)$ on average. The row prints the promise and its two bills. First, the promise kept: a key hashed to a free lane answers in one probe, and the fifteen-key register found most of its keys exactly so. The first bill is space, and the direct-address counterfactual pins it. The roster’s top key is 49751, so key-as-index addressing would demand cells 0 through 49751 — 49,752 cells to seat 15 passengers, with 49,737 of them standing empty forever. That is why the chapter hashed into m = 7 lanes and tolerated the over-full load factor $\\alpha \\approx 2.14$ that chaining can survive. The second bill is clustering, and the probe ledgers pin it. Linear probing cost 30 probes over 15 keys — the average exactly 2.0, riding the primary cluster of 6 consecutive occupied cells, with Omkar’s 5 the top bill. Double hashing cost 23 probes, the average 1.53. And remember: the average is a ledger, not a law. The load factor decides the bill. When it climbs, the register rehashes — 7 → 31 slots — on the amortized line that keeps the insert constant overall.',
  },
  {
    kind: 'para',
    text: '**The graph’s row, re-priced.** The graph’s verbs are walks, and the walks are priced by what the storage touches. On the adjacency lists, a traversal of the maintenance map touches each of the 8 heads and each of the 22 entries exactly once: $V + E = 8 + 11 = 19$ touches — where the adjacency square would pay $V^2 = 64$ cell scans for the same census. The handshake rides the same row: the 22 entries count the 11 tracks twice, $22 = 2E$, and the degree census 3 · 2 · 3 · 3 · 3 · 3 · 3 · 2 sums to the same 22. The walks’ witness is BFS’s level ledger — levels of size 1 / 3 / 4, the whole network within two hops. The update witness is the flood’s union ledger: 6 merges and 1 refused, with Ambavane–Fagane turned away because both ends already belonged to one component. The graph’s row is the plate’s reminder that a structure can be priced per question as well as per verb. The square answers the edge query in one cell read, $O(1)$, at $V^2 = 64$ cells of standing cost. The lists answer the neighbourhood in one chain walk, $O(\\deg)$, at 30 cells of standing cost. Two storages, one map — and the choice is again the workload’s.',
  },

  {
    kind: 'table',
    caption: 'The branching census — the plate’s lower half, verb by verb, witness by witness. Every price is the building chapter’s own, re-cited; nothing on this table is new. Read a row, then find its receipt beside it.',
    head: ['Structure', 'The signature verbs, priced', 'The shipped witness'],
    rows: [
      ['The BST', 'search, insert, delete at O(h) — h rides the arrival', 'the spine 14 against the median-first 3; Kiran 11 hops against 4 probes'],
      ['The AVL', 'the same verbs at the guaranteed O(log n)', 'the sorted fifteen held at height 4, under 1.44 · log₂ 16 ≈ 5.75; the RR rotation 41207-43952-46546'],
      ['The heap', 'peek O(1) · serve and insert O(log n)', 'Indrayani 96 served in one read, Jayant re-seated in 2 swaps, against 4.2’s 10-candidate scan'],
      ['The hash table', 'lookup O(1) on average — α decides the bill', 'one probe against the 49,752-slot waste; the ledgers: linear 2.0, double 1.53'],
      ['The graph', 'the walks at V + E on the lists; the edge query at O(1) on the square', '19 touches against 64 cell scans; the handshake 22 = 2E; BFS levels 1 / 3 / 4'],
    ],
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Guarantee against average — the plate’s quiet fault line',
    text: 'The lower half of the plate splits on a question the upper half never asks: is the price a promise or a measurement? The AVL’s logarithm is a promise. The height cannot exceed $1.44 \\cdot \\log_2(n + 2)$, whatever the arrival does, because the rotation happens at the graft. The hash’s one probe is a measurement. The average was 2.0 or 1.53 or one, depending on the discipline and the load — and a bad ledger can be re-run into a good one by the rehash, but no law forbids a cluster. The BST’s O(h) is neither. It is a wager on the arrival, and the arrival won it 14 to 3 the day the keys came sorted. So read the buyer before the price. An engineer who must bound a worst case buys the promise. An engineer who can tolerate a blip buys the average and manages the load factor. An engineer who controls the arrival can even buy the wager. The plate prices all three — and the choice table will ask which one the workload can afford.',
  },

  { kind: 'heading', text: 'The two prices, named honestly' },

  {
    kind: 'para',
    text: 'The plate has been read row by row. Now read it column by column, because two of its columns tell one story twice. First, the array’s story. Its read is the book’s cheapest verb — berth 37 at base + 144, one multiply, one add, one fetch, $O(1)$ on a coach of any size. Its insert is the same structure’s most expensive: 67 shifts to seat one booking at berth 5 — $72 - 5 = 67$ records, each read from one berth and written to the next — and $71 = 72 - 1$ at the head. So the cheap verb is not free. It is *paid for*, and the payment is taken in the other verb: the contiguity that makes the address computable is exactly the property that makes the ripple unavoidable. The two prices are not two structures’ quirks. They are one law, seen from two ends of the same slab.',
  },
  {
    kind: 'para',
    text: 'The list tells the same story with the signs reversed. Its insert is the cheap verb: a new car at the head costs one redirect of the engine’s pointer and one write into the new car, $O(1)$ — and the other coaches never move at all. Its access is the payment: to reach C5 the walk crosses the couplings C1 → C2 → C3 → C4 → C5, 4 hops, one per coupling, because the list owns no arithmetic and cannot jump. The tenth coach would cost nine hops. The walk grows with the rake, $O(n)$, exactly as the ripple grows with the coach. The pointers that make the insert free are the same pointers that forbid the stride. So the map’s central sentence is not “the array is faster,” and not “the list is cheaper.” It is this: **every structure buys its signature verb by paying in another verb, and the engineer’s real choice is which price to pay**. A berth desk whose day is reads by position should pay the ripple and buy the array. A yard whose day is arrivals at the front should pay the walk and buy the list.',
  },

  {
    kind: 'figure',
    caption: 'The two prices, drawn: above, the array’s trade — berth 37’s read priced at one computed fetch, base + 4 × 36 = base + 144, against the berth-5 insert’s ripple of 67 shifts (72 − 5), berths 6 through 72 re-seated, with the head insert’s 71 = 72 − 1 named; below, the list’s trade — the head insert as one coupling redirect ahead of C1, two writes and no ripple, against the 4-hop walk C1 → C2 → C3 → C4 → C5 with read badges one through four. The honest strip names the trade unescapable: the map’s lesson is choosing which price to pay — and one of them is always being paid.',
    svg: ds91TwoPricesSvg(),
  },

  {
    kind: 'example',
    title: 'Illustration 4. One desk, two days — the trade paid both ways',
    steps: [
      'Take the parcel desk on the two days the book already witnessed, and price each day’s account honestly against the two linear structures. One day is all lookups. The other is all arrivals.',
      'So, the lookup day: the desk asks for berth 37, and the array answers in one computed fetch — base + 4 × 36 = base + 144. The same question, put to a rake of coupled coaches, is a coupling walk — the 4-hop walk to C5 is the shipped scale: one hop per coupling, and no arithmetic to shorten it.',
      'Now, the arrival day: a new booking lands at the front, and the list answers with one redirect and one write — no other coach moves. The same arrival, put to the array, is the ripple: 67 shifts at berth 5, and 71 at the head, each shift a record read and written one berth along.',
      'Check the trade in both directions: the array’s cheap verb is the list’s expensive one, and the list’s cheap verb is the array’s expensive one — 1 fetch against 4 hops on the lookup day, 1 redirect against 67 shifts on the arrival day.',
      'Hence the map’s lesson in one sentence: neither day is cheaper in general, only cheaper *for a workload* — the desk that knows its hot verb buys the structure whose expensive verb it will never run.',
    ],
    answer: 'Lookup day: 1 computed fetch against a 4-hop walk. Arrival day: 1 redirect against 67 shifts. The two prices are the same law paid on opposite verbs — the choice of structure is the choice of which price the workload’s hot verb will pay.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'No structure escapes its trade',
    text: 'Every row of the plate pays for its signature verb in another verb of the same row. Look at the ledger of trades. The array buys its $O(1)$ berth read with the $O(n)$ insert ripple — 67 shifts witnessed. The list buys its $O(1)$ head insert with the $O(n)$ access walk — 4 hops witnessed. The BST buys its halving with the arrival’s power — the spine of 14 witnessed. The AVL buys its guaranteed logarithm with constant rotation work at every graft — the RR witness’s three pointer writes. The heap buys its $O(1)$ peek with the $O(\\log n)$ sift — the 2-swap serve witnessed. The hash buys its one-probe average with the load factor’s honesty and the rehash’s amortized walk — 7 → 31 witnessed. The graph buys its $V + E$ walks with the chain’s degree, or its $O(1)$ edge read with $V^2 = 64$ cells. So the map’s lesson is not to dodge the trade — no row ever has — but to choose which price the workload will actually pay.',
  },

  {
    kind: 'para',
    text: 'The two prices close the plate’s column-wise reading and open the map’s practical question. If the trade is unescapable, then the engineer’s decision procedure cannot be “pick the best structure” — there is no such row on the plate. It must instead be “name the workload first, then read its row.” That procedure is the choice table, and it is the map’s second face: the cost plate prices the structures; the choice table names them. But before the table is drawn, the prices themselves deserve one last census. Why? Because the plate’s cells are not scattered growth classes. They are a short price list with a clear most-purchased item — and knowing which prices the book bought often, sometimes, and rarely is the fastest way to know which price a new workload will be asked to pay. That census is the logarithm’s census, and it closes the lesson.',
  },
]

/* Seat 9.1 — “The Structure Map with Costs”. Part C: the LAST third —
   THE CHOICE TABLE (pin A04: the nine-row workload census — known
   peak and hot verbs → the array; unbounded head growth → the list;
   nested reversals → the stack; the fair line → the queue; the
   sorted manifest walked by halves → the BST; the adversarial
   arrival → the AVL at height 4; the most-urgent-first serve → the
   heap; the by-key lookup at scale → the hash; the relationship
   question → the graph), the GATE S4 lens (pin A06: the cost table
   IS the examination register), THE GROWTH CENSUS (pin A05: the
   doubling ladder 60 → 6 … 1920 → 11, ⌈log₂ 15⌉ = 4, the perfect
   15 = 2⁴ − 1, the AVL’s 1.44 · log₂(n + 2), the rehash 7 → 31 on
   the amortized line — the logarithm as the book’s second
   most-purchased price) — plus the quiz (pinned key [0, 0, 1, 3, 2])
   and the exercises (7 questions across L1/L2/L3) with the two
   SOLUTION builders from part A: ds91ChoiceTableSvg() (the
   workload → structure choice table) and ds91GrowthCensusSvg() (the
   growth census). */

export const blocks91c: Block[] = [
  { kind: 'heading', text: 'The choice table — given the workload, name the structure' },

  {
    kind: 'para',
    text: 'The cost plate prices the structures; the choice table names them. The reversal of reading is the whole point. The plate is read by structure — “what does the array charge?” — but no engineer ever arrives holding a structure and shopping for a workload. They arrive holding a workload — a desk, a line, a register, a network — and they ask which structure to build. The choice table is the plate sorted by that question. Nine rows, one per structure, and each row reads as an if-then: *if* the workload asks this, *then* the structure that owns it is that, *because* the book shipped this witness. And the table is not advice memorised. It is the plate re-indexed, and any row can be re-derived from the two prices of the previous section in one step. That is the honest way to hold a census: every entry traceable, none of it folklore.',
  },

  {
    kind: 'table',
    caption: 'The choice table — the nine-row census. Read the workload first, then name the structure. The witness column is the receipt, and every receipt was shipped by the chapter that built the structure.',
    head: ['The workload asks', 'The structure that owns it', 'The book’s own witness'],
    rows: [
      ['a known peak and hot verbs — read and serve by position, at a settled size', 'the array', 'berth 37 in one computed read, base + 144; the ripple 67 accepted as the price'],
      ['unbounded growth that lands at the head', 'the linked list', 'one coupling redirect at the engine; the 4-hop access accepted as the price'],
      ['nested reversals — the clipboard, the undo, the newest first', 'the stack', 'top = 4 served down to 2; the fares 104 and 64, converted not computed'],
      ['the fair line — first in, first served, no skipping', 'the queue', 'the ring: (7 + 1) mod 8 = 0, every slot reused; the false-full trap closed by a dialect'],
      ['a sorted manifest, walked by halves — arrival friendly or unknown', 'the BST', 'the median-first 3; Kiran’s 4 probes on the balanced tree'],
      ['the same manifest, but the arrival is adversarial — sorted, even', 'the AVL', 'the sorted fifteen held at height 4, under 1.44 · log₂(n + 2) ≈ 5.75'],
      ['the most urgent rider served first', 'the heap', 'one read at the root, 2 swaps down — against 4.2’s 10-candidate scan'],
      ['the by-key lookup at scale — equality, not order', 'the hash table', 'one probe against the 49,752-slot waste; the ledgers 2.0 and 1.53'],
      ['the relationship question — who is joined to whom', 'the graph', 'the V + E walks: 19 touches; the handshake 22 = 2E; BFS levels 1 / 3 / 4'],
    ],
  },

  {
    kind: 'para',
    text: 'Three rows deserve a second reading, because they carry the table’s subtlety. The BST and AVL rows share a manifest and split on the arrival. If the keys come in an order you do not control and cannot predict, the plain BST is a wager — the spine of 14 against the median-first 3 is the whole wager on one roster. The AVL is the same wager closed by law, at the price of three pointer writes whenever a graft tilts. The examiner’s phrasing “adversarial arrival” is the flag: it names the row. The graph row splits on the *question*, not the arrival. The relationship question owns the lists. The membership question — “is there a track u–v?” — owns the square at $V^2 = 64$ cells, because that square buys a one-cell answer to every pair at once, waste included. And the hash row is the only row whose price is a *ledger* rather than a class. One probe is the average the discipline earned. The load factor is the dial. The rehash is the promise that the dial is watched. That is why the row’s receipt reads 2.0 and 1.53 — measured averages — beside the 49,752-slot counterfactual that prices what the hashing spared.',
  },

  {
    kind: 'example',
    title: 'Illustration 5. One morning at the valley’s desks — the census walked',
    steps: [
      'Take the morning the book already witnessed, and let its asks arrive in the order the desks actually take them: the roster desk wants berth 37, the yard wants a new coach at the engine, the booking desk holds a nested fare, the platform holds a fair line, the register is asked for Kiran 47187, and the flood desk must serve the most urgent rider first. Six asks, one valley.',
      'So, the roster desk: berth 37 is a position — the array’s verb — and the answer is one computed fetch, base + 4 × 36 = base + 144, the row’s witness verbatim. The yard’s new coach is a head arrival — the list’s verb — and the answer is one coupling redirect, no other coach moving.',
      'Now, the booking desk’s nested fare is a reversal — the stack’s verb — and the answer is the operator stack that converted the fares 104 and 64 without ever computing a parenthesis; the platform’s fair line is the queue’s verb, and the answer is the ring whose wrap reads (7 + 1) mod 8 = 0, serving Anaya first because Anaya arrived first.',
      'Check the two asks that ask by value rather than by position or turn: the register’s Kiran 47187 is a manifest walked by halves — the balanced BST’s verb, answered in 4 probes on the median-first shape — and the flood desk’s most-urgent-first serve is the heap’s verb, answered in one read at the root and 2 swaps of re-seat, against the 10-candidate scan the waitlist used to pay.',
      'Hence the morning closed without a single new structure being invented: six asks, six rows, six shipped receipts — the census held, and the choice table earned its place as the engineer’s first decision.',
    ],
    answer: 'Berth 37 → the array (one fetch, base + 144); the head arrival → the list (one redirect); the nested fare → the stack (104 and 64); the fair line → the queue (the wrap (7 + 1) mod 8 = 0); Kiran 47187 → the balanced BST (4 probes); the urgent serve → the heap (one read, 2 swaps). Six asks, six rows, all witnessed.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens — the cost table is the examination register',
    text: 'In the GATE CSE Section 4 register, this entire plate is a standing family, and its most reliable form is exactly the choice table read backwards: *given this workload, name the structure.* The question rarely prints a growth class. It prints a workload. “A scheduler needs the most urgent task first.” “An editor needs nested undos.” “A router needs the shortest hops.” Each of those sentences is one row of the table wearing a story. The second-most reliable form prices a single verb against the witnesses: “the best-case and worst-case search on a BST of n nodes differ by how much?” — which is the spine’s 14 against the median-first 3, or in classes $n - 1$ against $\\lceil \\log_2(n+1) \\rceil - 1$. So the preparation is not memorisation. It is this map: hold the plate, read the workload, name the row. The register has asked variants of this family for two decades, precisely because it compresses the whole subject into one decision.',
  },

  { kind: 'heading', text: 'The growth census — the logarithm, the second price' },

  {
    kind: 'para',
    text: 'The plate is priced. Now the prices themselves can be counted. The book’s most-purchased price is the constant $O(1)$: the berth read, the stack’s three verbs, the ring’s wrap, the heap’s peek, the hash’s one probe. Five structures own at least one constant verb, and the discipline rows own nothing else. The second most-purchased price is the logarithm. So where did the book actually pay it? The binary search paid it: fifteen sorted keys answer in $\\lceil \\log_2 15 \\rceil = 4$ probes, because $2^3 = 8 < 15 \\le 16 = 2^4$ — and the absent 46000 pays the same four before its verdict lands in the gap between Indrayani 45905 and Jayant 46546. The balanced trees paid it: the median-first BST stands at height 3 on fifteen keys, and the AVL holds the sorted fifteen at height 4, no search above 5 nodes. The heap paid it: the sift walks the height’s 3 levels, not the crowd of 10 — the 2-swap serve is the logarithm bought at two-thirds of its worst case. And the rehash paid it in amortized disguise: 7 → 31 slots, an $O(n)$ walk charged across the inserts that demanded it, a constant per insert overall. Four sightings, one price.',
  },
  {
    kind: 'para',
    text: 'The logarithm’s census is best seen on the doubling ladder, the rungs chapter one pinned. A roster of 60 riders costs 6 probes at the worst. 120 costs 7. 240 costs 8. 480 costs 9. 960 costs 10. 1,920 costs 11. **Each doubling of the input adds exactly one probe** — that is the entire meaning of $O(\\log n)$, and the ladder is the shape to hold: thirty-two times the roster, five more probes. Now set the linear witnesses beside it, and the census sharpens. The array’s ripple at the head of a 72-berth coach is 71 shifts, and a 144-berth coach would ripple 143. The linear price doubles when the input doubles, while the logarithmic price buys one step. This is why the book’s halved searches and balanced trees were worth building at all — and why the AVL’s rotations were worth three pointer writes: they convert an arrival-controlled linear risk into a guaranteed logarithmic price.',
  },
  {
    kind: 'para',
    text: 'The ladder’s third rung family is the powers themselves, and the book shipped the census twice. The perfect tree on 15 nodes: $15 = 2^4 - 1 = 1 + 2 + 4 + 8$, height 3 — the minimum any fifteen-key tree can reach, the median-first build’s exact shape. The AVL bound beside it: $h \\le 1.44 \\cdot \\log_2(n + 2)$, which at the fifteen reads $1.44 \\cdot \\log_2 16 \\approx 5.75$ — one level above the shipped height 4, two above the perfect 3: the discipline’s slack, priced. And the rehash’s 7 → 31 is the ladder in table form. Seven slots to thirty-one is the room multiplied past fourfold, so the load factor falls from the over-full $\\alpha \\approx 2.14$ to $15/31 \\approx 0.48$, and the next growth walk is pushed far down the insert ledger — the amortized line that keeps the hash’s one-probe average honest. The Discrete Mathematics book owns the logarithm algebra proper. This census only counts the book’s own purchases, and the count is finished: constants first, logarithms second, linears when the workload demands the walk, quadratics only when the square is bought deliberately — the adjacency square’s 64 cells, waste and all.',
  },

  {
    kind: 'equation',
    latex: '\\text{worst-case probes} = \\lceil \\log_2 n \\rceil \\quad \\text{and, at } n = 15, \\; \\lceil \\log_2 15 \\rceil = 4',
    note: 'The halved search’s price, stated once and pinned twice in the book: four probes on fifteen keys, found or absent — the same four Kiran paid, and the same four the absent 46000 paid.',
  },

  {
    kind: 'formula',
    name: 'The AVL height bound',
    latex: 'h \\le 1.44 \\cdot \\log_2(n + 2)',
    note: 'The balanced tree’s guaranteed logarithmic price. At the sorted fifteen the bound reads 1.44 · log₂ 16 ≈ 5.75, and the shipped build lands at height 4 — no search above h + 1 = 5 nodes.',
  },

  {
    kind: 'example',
    title: 'Illustration 6. The growth census walked on one register',
    steps: [
      'Take the fifteen-key register the book has now re-priced in three chapters, and walk its growth prices end to end. One roster, every price.',
      'So, the linear purchase: grafted sorted into a plain BST the fifteen become a spine of height 14, and Kiran’s search reads 11 ranks — the arrival’s power priced in hops; the same spine would make an absent key pay 10.',
      'Now, the logarithmic purchases: the median-first build stands at height 3 — the perfect shape $15 = 2^4 - 1$ — and answers Kiran in 4 probes; the AVL build holds the sorted arrival at height 4, under the bound $1.44 \\cdot \\log_2 16 \\approx 5.75$, no search above 5 nodes; and on the hash side the same register’s probe ledgers average 2.0 linear against 1.53 double, with the one-probe read the promise kept.',
      'Check the constant purchase on the same register: the direct-address counterfactual would seat the fifteen in 49,752 cells — 49,737 of them empty — while the hash answers in one probe when the lane is free: the constant bought by refusing to size the table by the key range.',
      'Hence the census on one roster: 11 against 4 against at-most-5 — linear against logarithmic against guaranteed-logarithmic — with the constant riding beneath them all; the book’s whole price list, purchased by a single set of fifteen keys.',
    ],
    answer: 'One register, every price: the spine’s 11 hops (linear, arrival-controlled), the balanced tree’s 4 probes (logarithmic, median-first), the AVL’s at-most-5 nodes (guaranteed logarithmic, height 4 under ≈ 5.75), and the hash’s one probe (constant, average) — with the 49,752-slot counterfactual pricing what the constant spared.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why the census is counted at all',
    text: 'The growth census is not a taxonomy exercise. It is a forecasting tool. When a workload doubles — more riders, more bookings, more stations — the linear prices double with it: the ripple of 67 on a 72-berth coach becomes 143 on a 144-berth coach; the 4-hop walk becomes 8; the 10-candidate scan becomes 20. The logarithmic prices buy one step: 4 probes on fifteen becomes 5 on thirty-one, and 11 on 1,920 riders is the ladder’s top rung. The constant prices do not move at all. So the engineer’s real question is not “what does it cost today?” It is “what happens to the account when the valley doubles?” And the map answers it in one glance, because every row’s price was witnessed at a size, and its class names the doubling behaviour. That is the difference between a price list and a growth census: the first says what you paid; the second says what you will pay.',
  },

  {
    kind: 'para',
    text: 'The map now stands complete, and the chapter’s remaining lessons walk around it. Lesson 9.2 re-censes the *craft* the exercises drilled — the trace families, from the reversal M4-M3-M2-M1 to the union ledger, named by family and by chapter of origin. Lesson 9.3 stands at the book’s doorstep and hands each structure to its rider in the Algorithms book: the heap to heapsort and to Dijkstra’s frontier, the union-find to Kruskal’s spanning tree, the balanced tree’s cousin to the exam register — cross-referenced, never duplicated, because the shelf’s no-duplication contract forbids the same lesson being taught twice. And the review closes the book’s census entirely. What this lesson leaves behind is the plate itself. Nine structures. Every verb priced. Every price witnessed. And the standing sentence that no structure escapes its trade — the engineer’s first decision is not which structure is best, but which price the workload should pay. Take the plate with you. It is the whole book on one sheet.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The array’s row on the cost plate. On the seventy-two-berth coach, price its two hot verbs with the book’s own witnesses.',
        options: [
          'The read is one computed fetch — berth 37 at base + 4 × 36 = base + 144, O(1) — while the insert at berth 5 ripples 67 shifts (72 − 5), O(n), and a head insert would ripple 71.',
          'Both verbs are O(1): the read computes one address, and the insert simply writes the new record into its berth — a contiguous slab never moves.',
          'The read walks the berths one at a time, 36 touches to reach berth 37, while the insert writes in place in one step.',
          'The read is O(1) and the insert is O(1) on average, because the ripple is amortized away across the inserts that follow.',
          'The read is O(log n) by binary search on the berths, and the insert ripples 67 shifts only when the coach is completely full.',
        ],
        answer: 0,
        explain:
          'Option 0 is the chapter two ledger, re-priced: berth 37 rides at base + 4 × 36 = base + 144 — one multiply, one add, one fetch, O(1). Seating a booking at berth 5 re-seats berths 6 through 72, that is 72 − 5 = 67 shifts, O(n), with the head’s bill at 72 − 1 = 71. Option 1 forgets the ripple: contiguity is exactly what must be repaired when an insert lands mid-slab, so the insert is the array’s expensive verb. Option 2 swaps the two verbs — the step-by-step walk is the *list’s* access price (the 4-hop walk to C5), not the slab’s. The slab owns arithmetic. Option 3 misuses amortization: the ripple is paid on every mid-slab insert and never spread out — contrast the rehash, where the O(n) walk genuinely is amortized, because the growth multiplies the room. Option 4 invents an order the slab does not have — binary search needs sorted keys, and the berth slab is positional, not ordered. And the ripple is the ripple whatever the coach’s occupancy, as the 67-shift receipt shows.',
      },
      {
        q: 'The list’s row on the same plate — and the trade it names. What does the book’s witness pair actually pin?',
        options: [
          'The head insert is one coupling redirect — O(1), no other coach moves — while access to C5 from the engine crosses the couplings C1 → C2 → C3 → C4 → C5 in 4 hops, one per coupling: O(n).',
          'The head insert ripples the whole rake exactly the way the array’s insert ripples the slab, and the access is one computed fetch.',
          'Both verbs are O(1): the pointers compute any car’s address the way the slab computes berth 37’s.',
          'The head insert is O(1) and the access is O(1) too, because a search may start from whichever end of the rake is nearer the target.',
          'The insert re-writes every coupling after the new car — O(n) — and the access halves the rake to find a car in O(log n).',
        ],
        answer: 0,
        explain:
          'Option 0 is the chapter three ledger: coupling a new car ahead of C1 costs one redirect of the engine’s pointer and one write into the new car — the other coaches never move, O(1). Reaching C5 crosses 4 couplings, one hop apiece, and the tenth coach would cost nine: O(n). Option 1 inverts the trade, handing the array’s prices to the list — precisely the confusion the two-prices figure exists to end. Option 2 awards the list an arithmetic it refused: the nodes live wherever the allocator pleased, so there is no base + stride to compute. And that refusal is why the walk exists. Option 3 smuggles in a back pointer the singly linked rake does not own — the engine holds the only head, and every access starts there. Option 4 overstates the insert — exactly two pointers change — and invents a halving access that needs random access and an order the rake has neither.',
      },
      {
        q: 'One roster of fifteen keys, three builds. What does the growth census read?',
        options: [
          'The sorted graft builds height 3 — a sorted arrival happens to be the balanced shape — while the median-first build degenerates to the spine of 14, and the AVL repairs it to 4.',
          'The sorted graft degenerates to the spine of height n − 1 = 14; the median-first build stands at height 3; the AVL build of the same sorted arrival holds height 4, under 1.44 · log₂ 16 ≈ 5.75 — and Kiran 47187 pays 11 hops on the spine against 4 probes on the balanced tree.',
          'All three builds land at the same height, because the keys are the same — only the node labels differ from build to build.',
          'The AVL degenerates to the spine of 14 exactly as the plain BST does, because its rotations only begin firing after the fourth key is grafted.',
          'The spine stands at height 15, the median-first build at 4, and Kiran pays the full 15 hops on the spine — a search must be prepared to read every key.',
        ],
        answer: 1,
        explain:
          'Option 1 is the three-build ledger chapter five shipped. Sorted arrival, always right — a spine of height n − 1 = 14, a linked list wearing a tree. Median-first arrival — 45264 at the root, then the middles of the quarters — the perfect shape at height 3. The same sorted arrival fed to the AVL — held at height 4, one level above the perfect minimum 3 and under the bound 1.44 · log₂ 16 ≈ 5.75. And the search receipt: Kiran at 11 hops on the spine against 4 probes on the balanced tree. Option 0 reverses the arrivals — sorting is the degenerate case, not the balanced one. Option 2 denies the chapter’s central lesson: the shape rides the arrival, 14 or 3 on the same fifteen keys. Option 3 misstates the rotations: they fire at the first graft that tilts a balance factor past 1 — the RR witness 41207-43952-46546 fired at the third sorted key, three pointer writes. Option 4 miscounts the spine — height is edges, n − 1 = 14 — and inflates Kiran’s bill: he sits at rank 11 and is found at probe 11, not 15. A full 15-read walk is the linear search the tree exists to escape.',
      },
      {
        q: 'The serve census. Lesson 4.2’s waitlist served its most urgent rider by scanning the line; the heap serves the same rider differently. Price the two serves with the shipped witnesses.',
        options: [
          'Both serves are O(1): the waitlist reads its first cell and the heap reads its root — a serve line is a serve line.',
          'The waitlist scans 2 candidates and the heap sifts 10 swaps — on a ten-rider line the heap actually loses.',
          'The waitlist’s scan is the fair price of FIFO order, and the heap cannot serve by priority without sorting the whole line first.',
          'The waitlist scans all 10 candidates — 10 reads, every serve — while the heap reads the root once (Indrayani 96 served in one read) and re-seats the replacement in exactly 2 swaps (Jayant 26), walking the height’s 3 levels, not the crowd.',
          'The heap’s serve scans the 10 candidates to find the new root, then ripples the yard like an array insert — 67 shifts of re-seating.',
        ],
        answer: 3,
        explain:
          'Option 3 is the staged receipt chapter six printed. The unsorted waitlist must read all 10 candidates to know which is most urgent — 10 reads, every serve. The heap’s yard law keeps the most urgent rider at the root by construction, so Indrayani 96 is served in one read, and the sifting re-seats Jayant 26 in exactly 2 swaps, touching 2 of the height’s 3 levels: O(log n) against O(n). Option 0 is wrong twice: the waitlist is unsorted — its first cell is whoever arrived first, not the most urgent — and the heap’s root is the priority by the yard’s law, not by luck. Option 1 inverts the witnesses — the heap’s swap count is 2 and the scan’s read count is 10, not the other way round. Option 2 swaps the verbs’ owners: FIFO is the queue’s discipline and costs O(1) on the ring — the waitlist’s scan is the price of *priority on an unsorted array*, not of fairness. And the heap never sorts the line; it maintains a partial order with the maximum at the root. Option 4 invents a scan-then-ripple serve: the sift re-seats the replacement by swaps walking down the height — and the 67-shift ripple is a different structure’s insert price, the berth slab’s.',
      },
      {
        q: 'The growth census. Which trio names the logarithm as the book’s second most-purchased price, with the witnesses that pin it?',
        options: [
          'The 67-shift ripple, the 4-hop walk and the 10-candidate scan — the linear prices, which the book paid most often.',
          'The ring’s wrap (7 + 1) mod 8 = 0, the stack’s top = 4 and the hash’s one probe — the constants, which the book purchased second most often after the linear.',
          'The binary search’s 4 probes (⌈log₂ 15⌉ = 4, the absent 46000 paying the same four), the AVL’s height-4 build under 1.44 · log₂ 16 ≈ 5.75, and the rehash’s 7 → 31 on the amortized line.',
          'The perfect tree’s 15 = 2⁴ − 1 nodes, the spine’s 14 and the median-first 3 — the quadratic prices, which the book worked hardest to avoid.',
          'The handshake 22 = 2E, the V + E = 19 touches and BFS’s levels 1 / 3 / 4 — the graph’s walks, the book’s only logarithmic purchases.',
        ],
        answer: 2,
        explain:
          'Option 2 is the census. The halved search buys $\\lceil \\log_2 15 \\rceil = 4$ probes — found or absent, the absent 46000 paying the same four. The AVL buys the guaranteed logarithm: the sorted fifteen held at height 4 under 1.44 · log₂ 16 ≈ 5.75. And the rehash buys the amortized line: 7 → 31 slots, with the O(n) walk charged to a constant per insert. Option 0 collects the linear witnesses — the ripple, the coupling walk, the candidate scan — which are the census’s third class, purchased when the workload demands the walk, not its second. Option 1 lists constants and then mislabels them the second class: the constant is the *first* most-purchased price — the berth read, the stack’s verbs, the ring’s wrap, the peek, the probe. Option 3 begins with a genuine logarithmic shape — the perfect 15 = 2⁴ − 1 at height 3 — but then names the linear spine’s 14 and calls the trio quadratic. The book’s actual quadratic purchase is the adjacency square’s V² = 64 cells, which the option never mentions. Option 4 misprices the graph: V + E = 19 touches is linear in the map’s own size, the handshake 22 = 2E likewise, and BFS’s levels 1 / 3 / 4 are a census of stations per hop, not a growth class.',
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
            q: 'The array’s two ledgers, re-run. On coach C2 — seventy-two berths, one 4-byte record each, berth i at base + 4(i − 1) — price the read of berth 37 and the insert at berth 5, and check the head insert’s bill.',
            solution: [
              'Take the address law: berth i rides at base + 4(i − 1), the address computed, never searched for. No walking — just arithmetic.',
              'So, the read: berth 37 sits at base + 4 × 36 = base + 144 — one multiply, one add, one fetch, O(1), and the same one fetch on a coach of any size.',
              'Now, the insert at berth 5: the new booking takes berth 5, and every record from berth 5 through 71 must move one berth along, into berths 6 through 72 — that is 72 − 5 = 67 shifts, each a read and a write.',
              'Check the growth: the head berth is dearest — 72 − 1 = 71 shifts — and on a coach of n berths the worst ripple is n − 1, so the insert is O(n): the bill scales with the coach.',
              'Hence the row as the plate prints it: read O(1) at base + 144, insert O(n) at 67 shifts (71 at the head) — chapter two’s ledger, re-cited.',
            ],
            answer: 'Read: one computed fetch at base + 144, O(1). Insert at berth 5: 67 shifts (72 − 5), O(n); at the head: 71 = 72 − 1. The cheap verb is paid for in the other verb.',
          },
          {
            q: 'The disciplined ends, re-run. Price the stack’s push and pop on the booking desk’s plate stack, and the queue ring’s enqueue and dequeue; then name the false-full trap and what it costs.',
            solution: [
              'Take the two fenced structures as chapter four shipped them: the plate stack with its top index, and the 8-slot ring with front and rear indices.',
              'So, the stack: push writes one cell above the top and steps the top up — four pushes land top = 4 — and pop reads the cell the top names and steps it down — serving t4 and t3 lands top = 2. Each verb is one touch, O(1), whatever the depth.',
              'Now, the ring: enqueue computes the rear’s next as (rear + 1) mod 8 — from slot 7 the wrap lands at (7 + 1) mod 8 = 0 — and writes the rider there; dequeue serves the front and steps the front once. Both verbs one touch, O(1).',
              'Check the trap: with front = 2 and rear = 1 the ring holds 7 riders and looks full under the sacrifice test (1 + 1) mod 8 = 2 = front, though one slot stands free — the cost is one slot of capacity, never a growth class; the count dialect closes it by trusting a rider count instead.',
              'Hence the plate’s cheapest rows: all five verbs constant — the discipline is the price, and neither structure ever touches its middle.',
            ],
            answer: 'Push and pop: one touch each (top = 4 → 2, witnessed). Enqueue and dequeue: one touch each, the wrap (7 + 1) mod 8 = 0. The false-full trap costs one slot of capacity (7 riders in 8 slots looking full) — a dialect closes it, and no verb ever pays more than O(1).',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The AVL bound, re-derived at fifteen. State the height bound, price it at n = 15, set the shipped build’s answer beside it, and name what the perfect minimum would have been.',
            solution: [
              'Take the AVL’s law: rotations at every graft that tilts a balance factor past 1 hold the height under h ≤ 1.44 · log₂(n + 2) — the constant riding the Fibonacci shape, the sparsest tree the discipline tolerates.',
              'So, at the fifteen: chapter five’s pinned reading of the line is 1.44 · log₂ 16 ≈ 5.75 — the height may not pass it whatever the keys do.',
              'Now, the build’s answer: the sorted fifteen, fed key by key with no care taken, delivered height 4 — one level above the perfect minimum and two under the bound — and no search on it visits more than h + 1 = 5 nodes.',
              'Check the perfect minimum: a perfect tree on 15 nodes is 1 + 2 + 4 + 8 = 15 = 2⁴ − 1 at height 3 — the median-first build’s exact shape, the shallowest fifteen-key tree possible.',
              'Hence the census: 3 the perfect, 4 the shipped AVL, ≈ 5.75 the bound — the discipline’s slack priced at one level, and Kiran’s 11 hops on the spine against 4 probes on the balanced tree the wager it revokes.',
            ],
            answer: 'The bound reads 1.44 · log₂ 16 ≈ 5.75 at n = 15; the shipped AVL build of the sorted fifteen lands at height 4, searches capped at 5 nodes; the perfect minimum is 3 (15 = 2⁴ − 1, the median-first shape). The AVL’s slack over perfect is one level — its margin under the bound, two.',
          },
          {
            q: 'The hash’s two bills, re-run. Price the direct-address counterfactual on the fifteen-key roster, and then the two probe ledgers — naming what each ledger’s average hides.',
            solution: [
              'Take the roster’s spread: the keys run up to 49751, so key-as-index addressing must span cells 0 through 49751 — 49,752 cells to seat 15 passengers.',
              'So, the space bill: 49,752 − 15 = 49,737 cells stand empty forever — the counterfactual the chapter priced, and the reason the register hashed into m = 7 lanes instead, tolerating the over-full load factor α ≈ 2.14 that chaining survives at 1 + α ≈ 3.14.',
              'Now, the probe bill under linear probing: the fifteen keys cost 30 probes — the average exactly 2.0 — riding a primary cluster of 6 consecutive occupied cells, with Omkar’s 5 the top bill on the roster.',
              'Check the double-hash ledger: the same fifteen keys on the same slots cost 23 probes — the average 1.53. And the shape matters as much as the size: Omkar, linear probing’s 5-probe casualty, is found at the first probe, though Chinmay pays 3 against linear’s 2 — the discipline buys the average, not every bill.',
              'Hence the two bills honestly: space — one probe’s sparseness bought against 49,752 cells of waste; probes — the average 2.0 or 1.53 a ledger to be managed by the load factor and the rehash 7 → 31, never a law.',
            ],
            answer: 'Direct addressing: 49,752 cells for 15 passengers, 49,737 empty forever. Linear probing: 30 probes, average 2.0, the 6-cluster and Omkar’s 5 beneath it. Double hashing: 23 probes, average 1.53, the top bill erased but Chinmay’s 3 the honest cost. The average is a ledger managed by α and the rehash 7 → 31 — not a guarantee.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The serve census, staged once more. Price one most-urgent-first serve under lesson 4.2’s waitlist and under the heap, with the shipped witnesses; then say which growth class each belongs to and why the heap’s yard law is what makes the difference.',
            solution: [
              'Take the line as shipped: ten riders, unordered on an array — the waitlist — and the same riders built into the heap whose 7-swap build landed [96, 87, 74, 65, 26, 53, 19, 31, 42, 8].',
              'So, the waitlist’s serve: to know which rider is most urgent it must read all 10 candidates — 10 reads, every serve — because an unsorted array keeps its maximum nowhere in particular.',
              'Now, the heap’s serve: the most urgent rider sits at the root by the yard’s law, so Indrayani 96 is served in one read; the last leaf, Jayant 26, is lifted to the root and sifted down — exactly 2 swaps, with Kiran 91 (Jayant 1 → 2) and then Bhaskar 87 (Jayant 2 → 5) — touching 2 of the height’s 3 levels.',
              'Check the classes: the scan is O(n) — every candidate, every serve — while the sift is O(log n): it walks the height, and the height of a ten-key yard is 3, with the worst sift bounded by that height no matter how many riders queue.',
              'Hence the difference is the yard law itself — every parent at least as urgent as its children — which converts “find the most urgent” from a search into a position: the root. The serve stops being a hunt and becomes a read plus a repair, and the repair walks levels, not crowds.',
            ],
            answer: 'The waitlist pays 10 reads per serve, O(n); the heap pays one read at the root plus Jayant’s 2-swap re-seat, O(log n) — walking 2 of the height’s 3 levels. The yard law makes the maximum a position instead of a search, which is the whole conversion.',
          },
          {
            q: 'The choice table, walked. For each ask, name the structure and its shipped witness: a settled berth desk read by position; a yard growing at the head; a nested-fare clipboard; a fair platform line; a manifest walked by halves under an unknown arrival; the same manifest under a sorted arrival; a most-urgent-first serve line; a by-key lookup at scale; a maintenance planner’s relationship question.',
            solution: [
              'Take the asks one at a time, reading the workload before naming the row — the census question itself.',
              'So, the positional read names the array: berth 37 at base + 144 in one fetch, the ripple 67 accepted. The head growth names the list: one coupling redirect at the engine, the 4-hop access accepted.',
              'Now, the nested clipboard names the stack: top = 4 falling to 2, the fares 104 and 64 converted without parentheses. The fair line names the queue: the ring’s wrap (7 + 1) mod 8 = 0, every rider served in arrival order.',
              'Check the value-asks: the manifest under an unknown arrival names the BST — the median-first 3, Kiran’s 4 probes — and under a sorted arrival the same manifest names the AVL, the sorted fifteen held at height 4 under 1.44 · log₂ 16 ≈ 5.75. The urgent serve names the heap — one read, 2 swaps, against the 10-candidate scan. The by-key lookup at scale names the hash — one probe against the 49,752-slot waste, the ledgers 2.0 and 1.53 managed by α.',
              'Hence the last ask: the relationship question names the graph — the V + E walks at 19 touches, the handshake 22 = 2E, BFS levels 1 / 3 / 4 — and the table is closed: nine asks, nine rows, nine receipts, every one shipped before this chapter was written.',
            ],
            answer: 'Array (base + 144, ripple 67), list (one redirect, 4 hops), stack (104 and 64, top = 4 → 2), queue ((7 + 1) mod 8 = 0), BST (median-first 3, Kiran 4), AVL (height 4 under ≈ 5.75), heap (one read, 2 swaps vs 10 reads), hash (one probe vs 49,752 slots), graph (19 touches, 22 = 2E) — the census of choices, witnessed.',
            figures: [
              {
                caption:
                  'The choice table for this solution: nine workload rows — the known peak with hot verbs naming the array, unbounded head growth naming the list, nested reversals naming the stack, the fair line naming the queue, the sorted manifest naming the BST, the adversarial arrival naming the AVL at height 4 under the 1.44 bound, the urgent serve naming the heap with its 2-swap serve against the 10-candidate scan, the by-key lookup naming the hash with one probe against the 49,752-slot waste, and the relationship question naming the graph with 19 touches and the handshake 22 = 2E.',
                svg: ds91ChoiceTableSvg(),
              },
            ],
          },
          {
            q: 'The growth census, walked. Recite the doubling ladder with its rungs, price the fifteen-key register at each growth class it purchased, and state why the AVL’s three pointer writes are the cheapest purchase on the whole ladder.',
            solution: [
              'Take the ladder chapter one pinned: 60 riders → 6 probes, 120 → 7, 240 → 8, 480 → 9, 960 → 10, 1,920 → 11 — each doubling of the input adds exactly one probe.',
              'So, the constant on the fifteen: the hash’s one probe when the lane is free, and the heap’s one read at the root — prices that do not move when the roster doubles.',
              'Now, the logarithm on the fifteen: the binary search’s ⌈log₂ 15⌉ = 4 probes (2³ = 8 < 15 ≤ 16 = 2⁴), the absent 46000 paying the same four; the median-first tree’s height 3 — the perfect 15 = 2⁴ − 1 = 1 + 2 + 4 + 8; the AVL’s height 4 under 1.44 · log₂ 16 ≈ 5.75, no search above 5 nodes.',
              'Check the linear on the same fifteen: the spine’s height 14 with Kiran’s 11 hops, the array ripple’s 67 shifts on the 72-berth coach — prices that double when the input doubles.',
              'Hence the AVL’s arithmetic: three pointer writes per tilting graft — the RR witness’s whole cost — convert the spine’s linear 11 into the guaranteed at-most-5. No other purchase on the ladder buys a class change for constant work, and that is the sentence the whole map exists to teach.',
            ],
            answer: 'The ladder: 60 → 6, 120 → 7, 240 → 8, 480 → 9, 960 → 10, 1,920 → 11 — one probe per doubling. On the fifteen: the constant (one probe, one root read), the logarithm (4 probes; heights 3 and 4 under ≈ 5.75), the linear (the spine’s 14, Kiran’s 11, the ripple’s 67). The AVL’s three pointer writes per rotation are the cheapest purchase on the ladder: constant work revoking the linear risk.',
            figures: [
              {
                caption:
                  'The growth census for this solution: on the left the doubling ladder — 60 → 6, 120 → 7, 240 → 8, 480 → 9, 960 → 10 and 1,920 → 11, each doubling adding exactly one probe; on the right the logarithm’s four shipped witnesses — the binary search’s 4 probes with the absent 46000 paying the same four, the perfect tree’s 15 = 2⁴ − 1 at height 3, the AVL build’s height 4 under 1.44 · log₂ 16 ≈ 5.75, and the rehash 7 → 31 on the amortized line; the strip counts the census — the constant first, the logarithm second, the linear and the quadratic paid only when the workload demands the walk.',
                svg: ds91GrowthCensusSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]


export const lesson91: Lesson = {
  id: 'ds-structure-map-costs',
  number: '9.1',
  title: 'The Structure Map with Costs',
  concepts: [
          'THE COST PLATE: every structure re-priced with its own shipped witnesses',
          'THE TWO PRICES named honestly: the array buys its berth with the ripple, the list buys its insert with the walk',
          'THE CHOICE TABLE: given the workload, name the structure — the nine-row census',
          'The growth census: the logarithm as the book’s second most-purchased price',
          'The synthesis law: every number a shipped witness — the book priced on one plate',
  ],
  objectives: [
          'You can re-price the array: the O(1) berth at base + 144, the 67-shift ripple',
          'You can re-price the list: the O(1) head insert, the 4-hop access',
          'You can re-price the BST: the spine 14 against the median-first 3, Kiran 11 vs 4',
          'You can re-price the heap and the hash: the 2-swap serve, the one-probe promise',
          'You can read the choice table: the workload names the structure',
  ],
  prerequisites: ['ds-unit-8-completion-review'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks91a,
    ...blocks91b,
    ...blocks91c,
  ],
}
