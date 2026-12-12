import type { Block } from '../../../src/data/library/types'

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
    text: 'Nine chapters, forty lessons. The Data Structures book has walked its reader from a booking desk drowning in a nine-probe by-name search to a flood-tolerant railway network that heals itself with six merges and one refusal, and the walk is over — thirty-six lessons shipped across chapters one through eight, four more in this closing chapter, forty in all. Chapter one taught the first lesson of organisation: a sorted manifest halves itself, and Kiran’s four probes against a roster of fifteen was the receipt. Chapter two poured the array into memory as one slab of berths. Chapter three coupled the linked list into a rake that grows at either end. Chapter four fenced the two disciplined ends — the stack and the queue — and taught the ring that reuses every slot. Chapter five let the tree branch, and then balanced it. Chapter six built the heap and taught it to serve the urgent. Chapter seven hashed the keys into lanes and priced the probes. Chapter eight let the stations carry relationships, and closed with the union that refuses a ring’s closing track.',
  },
  {
    kind: 'para',
    text: 'A book that has built nine structures owes its reader one more artefact before the door closes: the map. Not a new structure — there is no tenth — but a single plate on which every structure already built is re-priced, verb by verb, with the very witnesses the chapters shipped. This lesson draws that plate. Its discipline is strict, and it is the chapter’s standing law: **every number printed here is a number an earlier chapter already pinned**. The berth at base + 144, the ripple of 67 shifts, the 4-hop walk, the ring’s wrap $(7 + 1) \\bmod 8 = 0$, the spine of 14, Kiran’s 11 hops against 4, the height-4 build under the 1.44 bound, the 2-swap serve, the 49,752-slot waste, the probe ledgers 2.0 and 1.53, the handshake 22 = 2E — all of these were witnessed on the Amba Valley Railway in their own chapters, and the synthesis adds nothing. What it adds is the arrangement: side by side, comparable, honest.',
  },
  {
    kind: 'para',
    text: 'The engineer’s question that the map answers is the oldest one in the discipline: *given this workload, which structure should hold it?* The question cannot be answered by taste, because no structure in the book is free. Every one of them buys its signature verb at a price, and the price is paid in another verb of the same structure. The array reads any berth in one computed fetch and pays for that miracle with a ripple of shifts on every insert. The list inserts at the head in one redirect and pays with a walk on every access. The tree halves beautifully and pays with the arrival’s power to build a spine. The hash answers in one probe and pays with the load factor’s honesty and the rehash’s amortized line. The map’s whole lesson is that one of these prices is always being paid — the engineer’s freedom is not whether to pay, but *which* price to pay.',
  },

  {
    kind: 'table',
    caption: 'The book census — nine chapters, forty lessons, and each chapter’s signature witness. The four lessons of this closing chapter build no new structure: they re-price, re-cense and hand over.',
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
      { term: 'the structure map with costs', def: 'The closing chapter’s central artefact: all nine structures laid on one plate, each priced verb by verb, each price justified by a witness the building chapter already shipped. The map invents no number and no structure; its entire content is re-arrangement — the book’s own prices, set side by side so they can be compared at a glance.' },
      { term: 'the cost plate', def: 'The map’s first face: a row per structure — array, list, stack, queue, BST, AVL, heap, hash, graph — carrying the structure’s hot verbs with their growth classes and the shipped witness that pins each class. The plate answers “what does each structure cost?” before any workload is named.' },
      { term: 'the two prices', def: 'The map’s honest core: every structure buys its signature verb by paying in another verb. The array buys its O(1) berth read with the O(n) insert ripple; the list buys its O(1) head insert with the O(n) access walk. No structure in the book escapes its trade, and choosing a structure is choosing which price to pay.' },
      { term: 'the choice table', def: 'The map’s second face, read in reverse: given the workload — known peak, unbounded head growth, nested reversals, the fair line, the sorted manifest, the adversarial arrival, the urgent serve, the by-key lookup, the relationship question — name the structure that owns it. The engineer’s first decision, and the examiner’s standing family.' },
      { term: 'the growth census', def: 'The map’s price list of price lists: how often each growth class was actually purchased across the book. The constant O(1) is the most-purchased price — the berth read, the stack’s verbs, the ring’s wrap, the heap’s peek, the hash’s probe. The logarithm is the second — the halved search, the balanced height, the sift’s depth, the rehash’s amortized line.' },
      { term: 'the synthesis law', def: 'The closing chapter’s discipline: every number this chapter prints is a number an earlier chapter already pinned. Nothing is invented, nothing extrapolated — the witnesses are re-cited, their logic re-derived in one step, and the plate’s only new work is the arrangement.' },
      { term: 'hot verbs', def: 'The two or three operations a workload actually performs often — the verbs whose price dominates the account. A berth desk’s hot verbs are read and insert; a serve line’s are insert and serve-most-urgent. The map prices hot verbs first because a structure is chosen for the verbs that will run, not the verbs it could run.' },
      { term: 'a witness', def: 'A concrete, shipped measurement that pins a growth class to a structure: berth 37’s single computed fetch witnesses the array’s O(1) read; the 67 shifts witness its O(n) insert. A price without a witness is an assertion; the book’s prices are witnessed, which is why the synthesis can re-price without re-deriving.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The structure map with costs, stated once',
    text: 'A structure map with costs is a table whose rows are structures and whose columns are verbs, in which every cell holds a growth class pinned by a shipped witness — the array’s read O(1) at base + 144, the array’s insert O(n) at 67 shifts, the list’s insert O(1) at one coupling redirect, the list’s access O(n) at 4 hops, and so on through all nine. Read along a row, the map prices one structure honestly: what each verb costs, and which verb pays for the cheap one. Read down a column, it answers the engineer’s question: which structure owns this verb at this workload. The map is the book’s nine chapters compressed to one plate, and its only claim is arrangement.',
  },

  { kind: 'heading', text: 'The cost plate — nine structures, one price list' },

  {
    kind: 'para',
    text: 'Draw the plate before walking it. Nine rows, one per structure, and on each row three things: the structure’s name, its hot verbs priced, and the witness that pins the price. The point of drawing it all at once is comparison — growth classes are only meaningful against each other, and the book has deliberately never shown all nine structures side by side until now. Chapters two through eight each argued one structure’s case in isolation; the plate is where the cases meet. Notice, before any row is read, that the plate contains no verdicts. It does not say the array is better than the list, or the hash better than the BST, because no such sentence is true without a workload attached. It says only: here is what each structure charges, witnessed, for the verbs it is proud of — and for the verbs it would rather not discuss.',
  },

  {
    kind: 'figure',
    caption: 'The cost plate: nine structure rows — the array, the list, the stack, the queue, the BST, the AVL, the heap, the hash and the graph — each carrying its hot verbs priced and the book’s own shipped witness. Every number on the plate was pinned by the chapter that built the structure: berth 37 at base + 144, the 67-shift ripple, the 4-hop walk, top = 4, the wrap (7 + 1) mod 8 = 0, the spine 14 against the median-first 3, Kiran’s 11 hops against 4, the height-4 build under 1.44 · log₂(n + 2), the 2-swap serve against the 10-candidate scan, the 49,752-slot waste, the ledgers 2.0 and 1.53, and the handshake 22 = 2E.',
    svg: ds91CostPlateSvg(),
  },

  {
    kind: 'para',
    text: '**The array’s row, re-priced.** The read is the book’s oldest miracle: berth 37 of coach C2 rides at base + 4 × 36, which is base + 144 — one multiply, one add, one fetch, and the same single price whichever berth the desk names. That is $O(1)$, witnessed since chapter two. The insert is the same structure’s honest bill: when a booking lands at berth 5 of the seventy-two-berth coach, every record from berth 6 through berth 72 must be re-seated one berth along — 67 shifts, because $72 - 5 = 67$ — and at the head berth the bill is $72 - 1 = 71$ shifts. The ripple grows with the coach, which is the definition of $O(n)$: double the berths and the worst ripple doubles. The array’s row is the two prices in miniature, and chapter three was built on reading it honestly.',
  },
  {
    kind: 'para',
    text: '**The list’s row, re-priced.** The head insert is the mirror miracle: a new car coupled in ahead of C1 costs one redirect of the engine’s pointer and one write into the new car — the retired pointer is simply abandoned — and no other coach in the rake moves at all. That is $O(1)$, witnessed as the reversal’s cousin in chapter three. The access is the bill: to reach C5 from the engine, the walk crosses the couplings C1 → C2 → C3 → C4 → C5 — 4 hops, one per coupling crossed — because the list owns no arithmetic. The array reached berth 37 in one stride precisely because it had paid for the arithmetic with contiguity; the list refuses contiguity and therefore refuses the stride. The tenth coach would cost nine hops: the walk grows with the rake, $O(n)$, witnessed.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Berth 37, repriced on the synthesis plate',
    steps: [
      'Take the array’s two hot verbs on the coach the book already shipped: C2, seventy-two berths, one 4-byte roster record per berth, berth $i$ riding at $\\text{base} + 4(i-1)$.',
      'So, price the read: berth 37’s address is $\\text{base} + 4 \\times 36 = \\text{base} + 144$ — one multiply, one add, one fetch. The forward walk to berth 60 is 23 berths, 92 bytes, and the back walk to berth 1 is 36 berths, 144 bytes; both are one subtraction, because distance in a slab is arithmetic, not travel.',
      'Now, price the insert at berth 5: the records at berths 5 through 71 — that is $72 - 5 = 67$ of them — each shift one berth along, into berths 6 through 72, and the new booking takes berth 5. Every shift is a record read from one berth and written to the next: 67 shifts, witnessed.',
      'Check the growth claim both ways: at the head berth the ripple is $72 - 1 = 71$ shifts, and on a coach of $n$ berths the worst ripple is $n - 1$ — the bill scales with the coach, which is the $O(n)$ signature. The read, meanwhile, is the same one fetch on a coach of 72 or 7,200 berths: the $O(1)$ signature.',
      'Hence the array’s row on the plate reads exactly as the figure prints it — read $O(1)$ at base + 144, insert $O(n)$ at 67 shifts — and both numbers are the chapter two ledger, re-cited, not recomputed.',
    ],
    answer: 'Berth 37 reads at base + 4 × 36 = base + 144 in one fetch, O(1); the berth-5 insert ripples 67 shifts (72 − 5), O(n) — and the head insert would ripple 71. The plate’s array row is chapter two’s own ledger, re-priced.',
  },

  {
    kind: 'para',
    text: '**The stack’s row, re-priced.** Chapter four’s fenced end is the cheapest row on the plate, because its discipline is the price: by refusing every verb but the top, the stack makes every verb it owns constant. Push writes one cell above the old top; pop reads the cell the top names and steps the top down; peek reads it and steps nothing. The shipped witness is the booking desk’s plate stack — four pushes land top = 4, and two pops serve t4 and t3 to land top = 2, each verb one touch of one cell, $O(1)$ apiece, whatever the stack’s depth. The fares 104 and 64 ride the same row as the expression witness: the infix-to-postfix conversion pushes and pops through a nested expression and never once pays more than constant per symbol. What the stack refuses to do — touch its middle, serve its bottom — is not a limitation the desk feels, because a desk that wanted those verbs was never holding a stack in the first place; it was holding an array and paying its prices.',
  },
  {
    kind: 'para',
    text: '**The queue’s row, re-priced.** The fair line’s two verbs are constant too, but only after chapter four’s honest repair: the naive queue that only ever steps forward exhausts its slots, and the ring is the repair. Eight slots in a circle, and when the rear reaches slot 7 the next arrival computes $(7 + 1) \\bmod 8 = 0$ and lands at slot 0 — the wrap, witnessed — so no slot is ever stranded and both verbs stay one touch apiece, $O(1)$. The row’s second witness is the trap the ring had to be built to escape: with front = 2 and rear = 1, seven riders occupy the ring and exactly one slot stands free, yet the naive full test — *rear + 1 equals front* — reports the ring full, because the eighth slot is spent solely to tell full from empty. The false-full trap is on the plate as a warning, not a price: it costs one slot of capacity, never a growth class, and the count-dial or the sacrifice dialect closes it. The queue’s honesty is that a fair line is worth an engineering dialect: no rider is ever skipped, and no verb ever costs more than one touch.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. The ring’s wrap and the stack’s top, repriced',
    steps: [
      'Take the ring as chapter four shipped it: eight slots numbered 0 through 7, the rear index stepping by one arithmetic — the wrap lands the next rider at slot 0 when the rear leaves slot 7.',
      'So, price the enqueue: the rear computes $(\\text{rear} + 1) \\bmod 8$ and the rider is written at the slot named — from slot 7 that is $(7 + 1) \\bmod 8 = 0$, the shipped wrap. One add, one mod, one write: $O(1)$, whatever the ring’s occupancy.',
      'Now, price the dequeue: the rider at the front is served, the front steps one — one read, one write to the front index, $O(1)$. Neither verb ever walks the ring, and no rider inside it is ever touched: the discipline is the price.',
      'Check the trap that rides the same row: with front = 2 and rear = 1 the ring holds 7 riders, and the sacrifice dialect’s test $(1 + 1) \\bmod 8 = 2 = \\text{front}$ reports full though one slot stands free — a capacity cost of one slot, never a growth class. Beside it, the stack: top = 4 after four pushes, and the two pops that serve t4 and t3 step the top to 2 — each verb exactly one touch, on a stack of any depth.',
      'Hence the plate’s middle rows read: the stack’s three verbs all $O(1)$ at top = 4 falling to 2, the queue’s two verbs all $O(1)$ at the wrap $(7 + 1) \\bmod 8 = 0$ — with the false-full trap printed beside the wrap as the one-slot cost of telling full from empty.',
    ],
    answer: 'The ring wraps by (7 + 1) mod 8 = 0 and holds both verbs at one touch each, O(1), with the false-full trap costing one slot of capacity — front = 2, rear = 1, seven riders, one free slot; the stack’s verbs land top = 4 → 2 at one touch each. Both disciplined ends keep the plate’s cheapest rows.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Four linear structures, one honest split',
    text: 'The plate’s first four rows are all linear structures — the array, the list, the stack, the queue — and they split cleanly into two trades and two disciplines. The array and the list are trade structures: each buys a constant verb by paying a linear one, and the choice between them is the book’s first and most-repeated engineering decision. The stack and the queue are discipline structures: they are arrays or lists underneath (chapter four built both dialects), and their prices stay constant not by trade but by refusal — each fences its verbs to one end, and what it refuses to do never appears on its bill. When a workload’s hot verbs fit inside the fence, the disciplined end is the cheapest row on the whole plate; the moment a workload asks for the middle, the discipline is the wrong tool, and the account moves to a trade structure.',
  },
]
