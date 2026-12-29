import type { Block, Chapter, Lesson } from '../../../types'

/** Data Structures - chapter 9 "The Synthesis and the Doorstep" (the book's
 * closing chapter; whole-chapter 4-of-4: CS RUN 64, 2026-12-12, under the
 * owner directive 'pause dbms and start authoring data structure book and
 * finish it completely' — THE BOOK CLOSES). The bank-first swarm:
 * pins-ds9.txt 28 witnesses ALL GREEN before any prose — the synthesis
 * law: every number this chapter prints is a number an earlier chapter
 * already pinned. Seat 9.1 walks the structure map (THE COST PLATE with
 * every shipped witness re-priced — the array's base + 144 and the 67
 * shifts, the list's 4-hop walk, the ring's (7+1) mod 8 = 0, the fares
 * 104/64, the spine 14 against the median-first 3 with Kiran 11-vs-4, the
 * AVL height-4 build under the 1.44 bound, the heap's 2-swap serve, the
 * 49,752-slot waste, the ledgers 2.0/1.53, the handshake 22 = 2E; THE TWO
 * PRICES; THE CHOICE TABLE; the growth census); 9.2 the craft census (the
 * twelve trace families re-censed with their chapter origins, the fresh
 * drills law, the four-week plan, the two registers); 9.3 the doorstep
 * (heapsort, Dijkstra's frontier, Kruskal's refusal, the red-black cousin
 * — cross-referenced, never duplicated; the four cross-shelf doors; the
 * engineering census as the one-sentence arc); 9.R the unit review — THE
 * BOOK'S FINAL LESSON (the whole-book concept map, every flagship witness
 * re-run, THE CLOSE). Quiz keys pairwise distinct, banked-disjoint
 * near-permutations against the 231-tuple ledger. The palette is the DLD
 * slate scheme — the library-wide standard.
 *
 * PROVENANCE: ground = cs-ds-clrs3e + cs-ds-gate-s4 — absorbed, never
 * reproduced; every number a shipped chapter's own pinned witness. OUR OWN
 * Amba Valley Railway world rides the census one last time.
 */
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


const lesson91: Lesson = {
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
/* Seat 9.2 — “The Craft Census”. Part A: the four builders —
   ds92TraceFamiliesSvg() (the family map: eight chapter cards, each
   naming its trace families with their flagship witnesses, the census
   strip below), ds92WeekPlanSvg() (the four-week revision ladder: four
   banded weeks with family chips and witnesses to name cold, the ladder
   rail on the left), ds92DrillLedgerSvg() (solution — the drill ledger,
   twelve rows, one per trace family, with chapter of origin, flagship
   witness and the move the drill trained) and ds92RegisterSvg()
   (solution — the two registers side by side: the GATE multiple-choice
   face against the university laboratory face, one census spine below)
   — plus the FIRST third of the lesson: the census taker’s question,
   the synthesis law restated for traces, the terms, and the founding
   crafts of chapters 1 to 4 re-censed with their one-step
   re-derivations (B01, first half). */

/* ------------------------------------------------------------------ */
/* THE FAMILY MAP — the craft census’s own plate: eight chapter cards   */
/* in two rows, every family name bold in ink, every witness a shipped  */
/* number. The census strip beneath closes the count: twelve trace      */
/* families, eight chapters of origin, one railway.                    */
/* ------------------------------------------------------------------ */
function ds92TraceFamiliesSvg(): string {
  const W = 1060
  const H = 622
  const cardW = 246
  const cardH = 192
  const gap = 14
  const x0 = (W - 4 * cardW - 3 * gap) / 2

  const cards: { tag: string; title: string; accent: string; lines: { t: string; b?: boolean }[] }[] = [
    {
      tag: 'CH. 1', title: 'THE SEARCH WALK', accent: '#2563eb',
      lines: [
        { t: 'the binary search walk', b: true },
        { t: 'Kiran 47187 at 4 probes ·' },
        { t: 'windows 15 → 7 → 3 → 1' },
        { t: 'the absence proof — 46000’s' },
        { t: 'gap: Indrayani 45905 before' },
        { t: 'Jayant 46546' },
      ],
    },
    {
      tag: 'CH. 2', title: 'THE ARRAY', accent: '#059669',
      lines: [
        { t: 'the address arithmetic', b: true },
        { t: 'berth 37 at base + 144 ·' },
        { t: 'the grid dialects 168 vs 194 —' },
        { t: 'a 26-element disagreement' },
        { t: 'the ripple: 67 shifts to seat' },
        { t: 'one berth mid-coach' },
      ],
    },
    {
      tag: 'CH. 3', title: 'THE LINKED LIST', accent: '#7c3aed',
      lines: [
        { t: 'the pointer walks', b: true },
        { t: 'the reversal M4-M3-M2-M1 —' },
        { t: 'four turns, no coach moves' },
        { t: 'insert at a known node: two' },
        { t: 're-couplings, against 67 shifts' },
        { t: 'access: the walk to C5' },
      ],
    },
    {
      tag: 'CH. 4', title: 'THE DISCIPLINES', accent: '#d97706',
      lines: [
        { t: 'the ring arithmetic', b: true },
        { t: '(7 + 1) mod 8 = 0 · the' },
        { t: 'false-full trap: front 2, rear 1' },
        { t: 'the expression conversions', b: true },
        { t: 'the fares 104 and 64 · the' },
        { t: 'shunting yard' },
      ],
    },
    {
      tag: 'CH. 5', title: 'THE TREES', accent: '#2563eb',
      lines: [
        { t: 'the traversal censuses', b: true },
        { t: 'pre · post · level on the' },
        { t: '12-node zone tree · 11 edges' },
        { t: 'the BST walks', b: true },
        { t: 'the delete: successor 45905' },
        { t: 'the rotations', b: true },
        { t: 'RR 41207 → 43952 → 46546 ·' },
        { t: 'the four cases' },
      ],
    },
    {
      tag: 'CH. 6', title: 'THE HEAP', accent: '#059669',
      lines: [
        { t: 'the heapify traces', b: true },
        { t: 'the build: seven swaps' },
        { t: 'the insert: Kiran 91 rides' },
        { t: '11 → 5 → 2 in two swaps' },
        { t: 'the extract: 96 served · 26' },
        { t: 'promoted · two sift hops' },
      ],
    },
    {
      tag: 'CH. 7', title: 'THE HASH TABLE', accent: '#7c3aed',
      lines: [
        { t: 'the hash censuses', b: true },
        { t: 'the chains: m = 7 · three' },
        { t: 'chains of three · the waste:' },
        { t: '49,752 slots · the rehash' },
        { t: '7 → 31' },
        { t: 'the probe ledgers', b: true },
        { t: '2.0 against 1.53' },
      ],
    },
    {
      tag: 'CH. 8', title: 'THE GRAPH', accent: '#d97706',
      lines: [
        { t: 'the BFS / DFS orders', b: true },
        { t: 'the frontier levels 1 + 3 + 4 = 8' },
        { t: 'the deepest-first dive — the' },
        { t: 'eight-station corridor' },
        { t: 'the union ledger', b: true },
        { t: '6 merges + 1 refused' },
      ],
    },
  ]

  let body = ''
  cards.forEach((c, i) => {
    const col = i % 4
    const row = Math.floor(i / 4)
    const x = x0 + col * (cardW + gap)
    const y = row === 0 ? 62 : 264
    let s =
      '<rect x="' + x + '" y="' + y + '" width="' + cardW + '" height="' + cardH + '" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<rect x="' + x + '" y="' + y + '" width="' + cardW + '" height="6" rx="3" fill="' + c.accent + '"/>' +
      '<rect x="' + (x + 12) + '" y="' + (y + 16) + '" width="46" height="20" rx="10" fill="' + c.accent + '"/>' +
      '<text x="' + (x + 35) + '" y="' + (y + 30.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + c.tag + '</text>' +
      '<text x="' + (x + 66) + '" y="' + (y + 30.5) + '" font-size="12.5" font-weight="700" fill="#1e293b">' + c.title + '</text>'
    let ly = y + 52
    let first = true
    for (const ln of c.lines) {
      if (!first && ln.b) ly += 5
      s +=
        '<text x="' + (x + 12) + '" y="' + ly + '" font-size="12"' +
        (ln.b ? ' font-weight="700" fill="#1e293b"' : ' fill="#334155"') + '>' + ln.t + '</text>'
      ly += 16
      first = false
    }
    body += s
  })

  const strip =
    '<rect x="16" y="472" width="1028" height="138" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="496" font-size="13" font-weight="700" fill="#1e293b">THE CENSUS STRIP — twelve trace families · eight chapters of origin · one railway</text>' +
    '<text x="32" y="520" font-size="12" fill="#334155">every number on this plate is a shipped witness — pinned by the engine, drawn by its home chapter’s figures, drilled by its home chapter’s exercises</text>' +
    '<text x="32" y="540" font-size="12" fill="#334155">the census names the family · pins its chapter of origin · names its flagship witness cold · points at the drill that trained the hand</text>' +
    '<text x="32" y="564" font-size="12" font-weight="700" fill="#1e293b">the founding crafts — the binary search walk · the address arithmetic · the pointer walks · the ring arithmetic · the conversions</text>' +
    '<text x="32" y="584" font-size="12" font-weight="700" fill="#1e293b">the branching crafts — the traversals · the BST walks · the rotations · the heapify traces · the hash censuses · the orders · the union ledger</text>' +
    '<text x="32" y="604" font-size="12" font-weight="700" fill="#059669">twelve families · eight chapters · one railway — the book’s whole craft on one plate</text>'

  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The craft census family map: eight chapter cards naming the twelve trace families with their flagship witnesses — chapter one the binary search walk with Kiran 47187 at four probes and the absent 46000’s gap between Indrayani 45905 and Jayant 46546, chapter two the address arithmetic with berth 37 at base plus 144 and the grid dialects 168 against 194, chapter three the pointer walks with the reversal M4-M3-M2-M1, chapter four the ring arithmetic with seven plus one mod eight equals zero and the expression conversions with the fares 104 and 64, chapter five the traversals, the BST walks and the rotations including the RR witness, chapter six the heapify traces with the seven-swap build, chapter seven the hash censuses with the probe ledgers 2.0 against 1.53, and chapter eight the frontier census with levels one plus three plus four equals eight and the union ledger of six merges plus one refused — with a census strip closing the count below." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">` +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The craft census — the trace families with their chapters of origin</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Eight chapters built the book’s craft; the census re-names each family where it was born, with the flagship witness its drills made famous.</text>' +
    body +
    strip +
    '</svg>'
}

/* ------------------------------------------------------------------ */
/* THE WEEK PLAN — the four-week revision ladder: four banded weeks,   */
/* each with its title, its opening line, its family chips and its     */
/* NAME COLD box of flagship witnesses; a ladder rail with numbered    */
/* rungs climbs the left edge; the ladder’s law closes the plate.      */
/* ------------------------------------------------------------------ */
function ds92WeekPlanSvg(): string {
  const W = 1000
  const H = 704

  const weeks: {
    n: string; color: string; title: string; sub: string
    chips: string[]; cold: string[]
  }[] = [
    {
      n: '1', color: '#d97706',
      title: 'WEEK 1 — the linear structures · chapters 2 to 4',
      sub: 'opened by the binary search walk of chapter 1 — the halving and the absence proof',
      chips: ['the binary search walk', 'the address arithmetic', 'the pointer walks', 'the ring arithmetic', 'the expression conversions'],
      cold: ['berth 37 at base + 144', 'M4-M3-M2-M1 · (7 + 1) mod 8 = 0', 'the fares 104 and 64'],
    },
    {
      n: '2', color: '#059669',
      title: 'WEEK 2 — the trees · chapters 5 to 6',
      sub: 'the branching crafts — the walks that descend, the turns that balance, the sifts that serve',
      chips: ['the traversal censuses', 'the BST walks', 'the rotations', 'the heapify traces'],
      cold: ['the successor swap 45905', 'RR: 41207 → 43952 → 46546', 'the 7-swap build · Kiran 91'],
    },
    {
      n: '3', color: '#7c3aed',
      title: 'WEEK 3 — the hash and the graph · chapters 7 to 8',
      sub: 'one probe when the hash is kind — the frontier and the flood when the question is reach',
      chips: ['the hash censuses', 'the probe ledgers', 'the BFS / DFS orders', 'the union ledger'],
      cold: ['m = 7 · the ledger 2.0 vs 1.53', 'the levels 1 + 3 + 4 = 8', '6 merges + 1 refused'],
    },
    {
      n: '4', color: '#2563eb',
      title: 'WEEK 4 — the synthesis · chapter 9',
      sub: 'the whole map at once — the cost plate of 9.1, this census, the doorstep of 9.3',
      chips: ['the structure map and costs', 'the craft census', 'the doorstep'],
      cold: ['the choice table', 'the doubling ladder', 'the two registers'],
    },
  ]

  /* family chips flow inside a max width, wrapping at 30px pitch */
  const chips = (labels: string[], x0: number, y0: number, maxW: number, color: string): string => {
    let s = ''
    let x = x0
    let y = y0
    labels.forEach((lb) => {
      const w = lb.length * 6.3 + 16
      if (x + w > x0 + maxW) {
        x = x0
        y += 30
      }
      s +=
        '<rect x="' + x.toFixed(1) + '" y="' + y + '" width="' + w.toFixed(1) + '" height="22" rx="11" fill="#e2e8f0" stroke="' + color + '" stroke-width="1.4"/>' +
        '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (y + 15) + '" text-anchor="middle" font-size="12" fill="#1e293b">' + lb + '</text>'
      x += w + 8
    })
    return s
  }

  const yBand = [64, 196, 328, 460]

  /* the ladder rail: two rails and evenly spaced rungs, the week discs */
  let ladder = ''
  ladder += '<line x1="46" y1="90" x2="46" y2="556" stroke="#94a3b8" stroke-width="1.5"/>'
  ladder += '<line x1="66" y1="90" x2="66" y2="556" stroke="#94a3b8" stroke-width="1.5"/>'
  for (let ry = 100; ry <= 548; ry += 32) {
    ladder += '<line x1="46" y1="' + ry + '" x2="66" y2="' + ry + '" stroke="#94a3b8" stroke-width="1.2"/>'
  }

  weeks.forEach((wk, i) => {
    const y = yBand[i]
    const cy = y + 60
    ladder +=
      '<line x1="72" y1="' + cy + '" x2="96" y2="' + cy + '" stroke="' + wk.color + '" stroke-width="1.6"/>' +
      '<circle cx="56" cy="' + cy + '" r="16" fill="' + wk.color + '"/>' +
      '<text x="56" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + wk.n + '</text>'
  })

  let bands = ''
  weeks.forEach((wk, i) => {
    const x = 96
    const y = yBand[i]
    bands +=
      '<rect x="' + x + '" y="' + y + '" width="884" height="120" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<rect x="' + x + '" y="' + y + '" width="6" height="120" rx="3" fill="' + wk.color + '"/>' +
      '<text x="' + (x + 20) + '" y="' + (y + 27) + '" font-size="13" font-weight="700" fill="#1e293b">' + wk.title + '</text>' +
      '<text x="' + (x + 20) + '" y="' + (y + 47) + '" font-size="12" fill="#64748b">' + wk.sub + '</text>' +
      '<rect x="' + (x + 624) + '" y="' + (y + 14) + '" width="250" height="92" rx="6" fill="none" stroke="' + wk.color + '" stroke-width="1.2"/>' +
      '<text x="' + (x + 636) + '" y="' + (y + 34) + '" font-size="12" font-weight="700" fill="' + wk.color + '">NAME COLD</text>' +
      '<text x="' + (x + 636) + '" y="' + (y + 54) + '" font-size="12" fill="#334155">' + wk.cold[0] + '</text>' +
      '<text x="' + (x + 636) + '" y="' + (y + 72) + '" font-size="12" fill="#334155">' + wk.cold[1] + '</text>' +
      '<text x="' + (x + 636) + '" y="' + (y + 90) + '" font-size="12" fill="#334155">' + wk.cold[2] + '</text>' +
      chips(wk.chips, x + 20, y + 58, 580, wk.color)
  })

  const strip =
    '<rect x="16" y="600" width="968" height="88" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="624" font-size="13" font-weight="700" fill="#1e293b">THE LADDER’S LAW — each week one pass, two drills, one re-pricing</text>' +
    '<text x="32" y="646" font-size="12" fill="#334155">each week re-censuses its families once, names its flagship witnesses cold, and re-runs two of its home chapters’ drills — fresh numbers, the same family</text>' +
    '<text x="32" y="664" font-size="12" fill="#334155">week 4 runs the whole map at once: the synthesis plate of 9.1, this census, and the doorstep of 9.3 — the ladder’s last rung</text>'

  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The four-week revision ladder: week one the linear structures of chapters two through four opened by chapter one’s binary search walk, week two the trees of chapters five and six, week three the hash table and the graph of chapters seven and eight, and week four the synthesis plate and the full trace census — each band carrying its family chips and the flagship witnesses to name cold, with a numbered ladder rail on the left and the ladder’s law beneath." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">` +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The week plan — the four-week revision ladder</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">The census names the families; the ladder schedules the owning of them — the weeks follow the book’s dependency order, week 4 the whole map at once.</text>' +
    ladder +
    bands +
    strip +
    '</svg>'
}

/* ------------------------------------------------------------------ */
/* THE DRILL LEDGER (solution figure) — twelve rows, one per trace     */
/* family: chapter of origin, flagship witness, and the move the       */
/* home chapter’s exercises drilled until it was reflex. The fresh      */
/* drills law is the footer: the ledger names, the drills own the      */
/* walk, and the re-walk stays home.                                   */
/* ------------------------------------------------------------------ */
function ds92DrillLedgerSvg(): string {
  const W = 1030
  const H = 548
  const rows: [string, string, string, string][] = [
    ['the binary search walk', '1', '47187 at 4 probes · 46000’s gap — 45905 to 46546', 'name the mid · halve the suspicion'],
    ['the address arithmetic', '2', 'berth 37 at base + 144 · the dialects 168 vs 194', 'the offset is the algorithm — one multiply, one add'],
    ['the pointer walks', '3', 'the reversal M4-M3-M2-M1 · the insert’s two re-couplings', 'the links carry the cost — the cells never move'],
    ['the ring arithmetic', '4', '(7 + 1) mod 8 = 0 · the false-full trap', 'wrap the index · fence the ends · count the truth'],
    ['the expression conversions', '4', 'the fares 104 and 64 · the shunting yard', 'precedence is the grammar — the stack reads it'],
    ['the traversal censuses', '5', 'pre · post · level on the 12-node zone tree', 'every node twice, every edge once — the walk is free'],
    ['the BST walks', '5', 'the successor swap — Indrayani 45905 takes the seat', 'one comparison per level — the price is the height'],
    ['the rotations', '5', 'the RR witness 41207 → 43952 → 46546 · four cases', 'one O(1) turn restores the balance law'],
    ['the heapify traces', '6', 'the 7-swap build · Kiran 91 rides 11 → 5 → 2', 'the shape is the invariant — the sift polices it'],
    ['the hash censuses', '7', 'm = 7, chains of three · the ledgers 2.0 vs 1.53', 'the hash buys one probe — the cluster sells it back'],
    ['the BFS / DFS orders', '8', 'the levels 1 + 3 + 4 = 8 · the deepest-first corridor', 'the container’s service law is the order'],
    ['the union ledger', '8', '6 merges + 1 refused · components 8 → 2', 'find before merge — the refusal certifies the cycle'],
  ]

  const yTab = 58
  const hHead = 30
  const hRow = 34
  let s =
    '<rect x="16" y="' + yTab + '" width="1002" height="' + (hHead + rows.length * hRow) + '" fill="none" stroke="#94a3b8" stroke-width="1"/>' +
    '<rect x="16" y="' + yTab + '" width="1002" height="' + hHead + '" fill="#334155"/>' +
    '<text x="26" y="' + (yTab + 19.5) + '" font-size="12.5" font-weight="700" fill="#ffffff">THE FAMILY</text>' +
    '<text x="256" y="' + (yTab + 19.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">CH.</text>' +
    '<text x="286" y="' + (yTab + 19.5) + '" font-size="12.5" font-weight="700" fill="#ffffff">THE FLAGSHIP WITNESS</text>' +
    '<text x="690" y="' + (yTab + 19.5) + '" font-size="12.5" font-weight="700" fill="#ffffff">WHAT THE DRILL TRAINED</text>'

  rows.forEach((r, i) => {
    const top = yTab + hHead + i * hRow
    const base = top + 21
    if (i % 2 === 1) {
      s += '<rect x="16" y="' + top + '" width="1002" height="' + hRow + '" fill="#e2e8f0"/>'
    }
    s +=
      '<text x="26" y="' + base + '" font-size="12" font-weight="700" fill="#1e293b">' + r[0] + '</text>' +
      '<text x="256" y="' + base + '" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">' + r[1] + '</text>' +
      '<text x="286" y="' + base + '" font-size="12" fill="#334155">' + r[2] + '</text>' +
      '<text x="690" y="' + base + '" font-size="12" fill="#334155">' + r[3] + '</text>'
  })

  for (let i = 1; i < rows.length; i++) {
    const yy = yTab + hHead + i * hRow
    s += '<line x1="16" y1="' + yy + '" x2="1018" y2="' + yy + '" stroke="#94a3b8" stroke-width="1"/>'
  }
  s +=
    '<line x1="226" y1="' + yTab + '" x2="226" y2="' + (yTab + hHead + rows.length * hRow) + '" stroke="#94a3b8" stroke-width="1"/>' +
    '<line x1="278" y1="' + yTab + '" x2="278" y2="' + (yTab + hHead + rows.length * hRow) + '" stroke="#94a3b8" stroke-width="1"/>' +
    '<line x1="684" y1="' + yTab + '" x2="684" y2="' + (yTab + hHead + rows.length * hRow) + '" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="16" y="518" font-size="12" fill="#64748b">the fresh drills law — the ledger names the family and its drill; the walk itself stays with the home chapter’s own exercises</text>' +
    '<text x="16" y="536" font-size="12" font-weight="700" fill="#059669">twelve rows · eight chapters of origin · every witness shipped — the census is the map the drills made walkable</text>'

  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The drill ledger for the fresh drills law: twelve rows, one per trace family, each naming its chapter of origin, its flagship witness and the move the drill trained — from the binary search walk of chapter one with 47187 at four probes to the union ledger of chapter eight with six merges plus one refused — with the fresh drills law as its footer." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">` +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The drill ledger — the census names the family, the drills trained the hand</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">One row per trace family: its chapter of origin, its flagship witness, and the move the home chapter’s exercises drilled until it was reflex.</text>' +
    s +
    '</svg>'
}

/* ------------------------------------------------------------------ */
/* THE TWO REGISTERS (solution figure) — the GATE register’s five     */
/* recognition faces against the laboratory register’s five           */
/* construction faces, panel beside panel, with one census spine      */
/* closing the plate: neither face invents a number the other has      */
/* not pinned.                                                         */
/* ------------------------------------------------------------------ */
function ds92RegisterSvg(): string {
  const W = 1040
  const H = 538

  const gate: [string, string][] = [
    ['given the workload, name the structure', 'the choice table of 9.1, printed as five options'],
    ['name the next move of a pinned trace', 'the walk families, window by window — probe, turn, swap'],
    ['which orders can this container produce?', 'the frontier levels against the deepest-first corridor'],
    ['which repair fixes this witness?', 'BF −2 on a right-right chain — one left rotation, O(1)'],
    ['read the ledger: 2.0 against 1.53', 'what the second hash breaks — the cluster itself'],
  ]
  const lab: [string, string][] = [
    ['build the ring and fence the trap', 'wrap (7 + 1) mod 8 = 0 · front 2, rear 1'],
    ['run the shunting yard', 'the fares 104 and 64 read out as postfix'],
    ['code the rebalance', 'the RR witness 41207 → 43952 → 46546 · four cases'],
    ['grow the table under load', 'the rehash 7 → 31 · the load factor fenced'],
    ['run the flood', 'find before merge · 6 merges + 1 refused · 8 → 2'],
  ]

  const panel = (x: number, head: string, color: string, rows: [string, string][]): string => {
    const y = 62
    const h = 336
    let s =
      '<rect x="' + x + '" y="' + y + '" width="500" height="' + h + '" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<rect x="' + (x + 10) + '" y="' + (y + 14) + '" width="' + (head.length * 7 + 24) + '" height="26" rx="13" fill="' + color + '"/>' +
      '<text x="' + (x + 10 + (head.length * 7 + 24) / 2) + '" y="' + (y + 31) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + head + '</text>'
    rows.forEach((r, i) => {
      const rowY = y + 62 + i * 54
      s +=
        '<circle cx="' + (x + 30) + '" cy="' + (rowY + 7) + '" r="11" fill="#e2e8f0" stroke="' + color + '" stroke-width="1.4"/>' +
        '<text x="' + (x + 30) + '" y="' + (rowY + 11.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + (i + 1) + '</text>' +
        '<text x="' + (x + 52) + '" y="' + (rowY + 11) + '" font-size="12.5" font-weight="700" fill="#1e293b">' + r[0] + '</text>' +
        '<text x="' + (x + 52) + '" y="' + (rowY + 29) + '" font-size="12" fill="#334155">' + r[1] + '</text>'
    })
    return s
  }

  const spine =
    '<rect x="16" y="414" width="1008" height="108" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="438" font-size="13" font-weight="700" fill="#1e293b">ONE CENSUS, TWO FACES</text>' +
    '<text x="32" y="462" font-size="12" fill="#334155">the GATE register reads the map — recognition under a clock; the laboratory register builds it — construction at a bench</text>' +
    '<text x="32" y="480" font-size="12" fill="#334155">both ride the same census: twelve families, eight chapters of origin, every number a shipped witness — neither face invents what the other pinned</text>' +
    '<text x="32" y="502" font-size="12" font-weight="700" fill="#059669">the two registers are the one craft seen twice — and the doorstep of 9.3 sends both through it</text>'

  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The two registers side by side: the GATE register’s five multiple-choice faces of the census — name the structure for the workload, the next move of a trace, the orders a container can produce, the rotation that repairs a witness, and the ledger read — beside the laboratory register’s five implementation faces, from building the ring and fencing the false-full trap to running the flood, with a spine naming one census in two faces." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">` +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The two registers — the examination face and the laboratory face</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">One census, two examinations: the GATE traces ask the reader to recognise the family; the implementation sets ask the reader to perform it.</text>' +
    panel(16, 'THE GATE REGISTER — the multiple-choice face', '#2563eb', gate) +
    panel(524, 'THE LABORATORY REGISTER — the implementation face', '#059669', lab) +
    spine +
    '</svg>'
}

export const blocks92a: Block[] = [
  { kind: 'heading', text: 'The census taker’s question — what the hand actually does' },

  {
    kind: 'para',
    text: 'Lesson 9.1 priced the structures. The choice table named the structure for each workload. The growth census named the price each family pays. The cost plate set every verb the book owns beside its bill. This lesson counts something quieter — the craft itself. Not the prices. The hands. Watch the shunter’s hands, not the yard’s price board. Every verb on that plate is performed by a hand running one of a small number of named **trace families** — the same few shapes of hand-work, reused chapter after chapter. The halving walk reads a sorted manifest. The address arithmetic lands a berth in one multiply and one add. The pointer walk turns links without moving cells. The ring wrap fences a queue’s ends. The conversion reads precedence with a stack. So the census taker’s question is not what the structure costs. It is what the hand actually does — and the book’s answer, laid end to end, is shorter than any chapter made it feel.',
  },
  {
    kind: 'para',
    text: 'The synthesis law binds this census exactly as it bound the cost plate. Every number printed here is a number an earlier chapter already pinned. Look at the guest list. Kiran’s 47187 at four probes. Berth 37 at base + 144. The reversal M4-M3-M2-M1. The ring’s (7 + 1) mod 8 = 0. The fares 104 and 64. The successor swap 45905. The RR rotation 41207-43952-46546. The seven-swap build. The m = 7 chains of three. The probe ledgers 2.0 and 1.53. The frontier levels 1 + 3 + 4 = 8. The six merges and one refusal. Each one is a **flagship witness** — a number a shipped chapter pinned and a shipped figure drew. Nothing here is invented. The census only collects. What is new is the arrangement: the families lifted out of their home chapters and laid side by side. Now the reader can see how few shapes of work the whole book actually contains.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Trace family',
    text: 'A trace family is a named shape of hand-work — a fixed sequence of comparisons, pointer turns, index wraps or swaps — that survives across structures and chapters. In five-year-old words: it is a named move your hand makes over and over, like the one coupling trick that works on every coach in the rake. The binary search walk of chapter 1 and the BST search of chapter 5 are one family, the comparison-descend walk, wearing two structures. The ring wrap of chapter 4 and the division hash of chapter 7 are one arithmetic wearing two masks. The census counts families, not instances, because the examination — and the engineer — always meets the family first, and only then asks which structure is wearing it.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'Trace family', def: 'A named shape of hand-work — comparisons, pointer turns, wraps, swaps — that comes back across structures and chapters; the census counts families, not instances.' },
      { term: 'Craft census', def: 'This lesson’s plate: the book’s trace families re-named with their home chapters and their flagship witnesses — one map to revise from.' },
      { term: 'Flagship witness', def: 'The shipped number a family is remembered by — Kiran 47187 at four probes for the halving walk, the rotation 41207-43952-46546 for the repair family.' },
      { term: 'Chapter of origin', def: 'The home chapter whose figures pinned the family’s witnesses — the census pins one chapter per family, even where the family shows up later wearing other structures.' },
      { term: 'Fresh drill', def: 'An exercise run on new numbers over an old family — the drills’ standing law: the family stays, the witnesses change.' },
      { term: 'Register', def: 'One of the two faces the census is examined in: the GATE register’s multiple-choice traces and the university register’s implementation sets.' },
    ],
  },
  {
    kind: 'para',
    text: 'The census is a review instrument. It must be honest about what review is. Its job is to name each family, pin its **chapter of origin**, and point at the drills that already trained the hand — not to re-walk every flagship trace at full length. When a family’s logic can be re-derived in one step, the census pays that step and moves on. The full walks live in their home chapters. The drills that built them live in those chapters’ exercise sets. The formal statement of that discipline — the **fresh drills law** — comes in the middle third. The week plan that schedules it comes after. For now the working rule is enough: one step of logic per family, then the name, the chapter and the witness. Can you hold that rule in one breath? Good. It is the whole lesson’s rhythm.',
  },
  {
    kind: 'para',
    text: 'The Amba Valley Railway rides the census one last time, because the witnesses are its own. The 8:05’s manifest. The reservation grid. The maintenance rake. The parcel ring. The fare register. The zone tree. The roster. The priority heap. The booking hash. The maintenance map. The flood. Each chapter of origin built its families on this one world, and the **craft census** keeps the world’s numbers so the revision never memorises strangers. You already know every face on this roster. When the reader meets 47187 below, it is Kiran’s booking again. When the reader meets 45905, it is Indrayani’s. When the ledger says the refusal is Ambavane to Fagane, it is the ring’s closing track again. The census is the book’s own craft re-read in its own digits — which is the only way a synthesis chapter can honestly re-read anything.',
  },
  {
    kind: 'figure',
    caption: 'The craft census’s family map: eight chapter cards, each naming its trace families with their flagship witnesses — from chapter 1’s binary search walk (Kiran 47187 at four probes, the absent 46000’s gap between Indrayani 45905 and Jayant 46546) to chapter 8’s union ledger (six merges, one refused). Twelve families, eight chapters of origin, one railway.',
    svg: ds92TraceFamiliesSvg(),
  },

  { kind: 'heading', text: 'The founding crafts — halves, addresses, links and rings' },

  {
    kind: 'para',
    text: 'The first four chapters built the founding crafts. Their census is short enough to hold in one table. Read it by rows. First the family. Then its chapter of origin. Then its flagship witness. Then the law the drills trained. The table is deliberately the re-walk the census refuses to perform at length. But every row can be re-derived in one step, and the paragraphs after the table pay exactly those steps. A reader who can reproduce each one-step derivation owns the family. A reader who can only recite the witness owns a page number. Which reader do you want to be? The census is for the first one.',
  },
  {
    kind: 'table',
    caption: 'The founding crafts — the census of chapters 1 to 4. Every witness is a shipped number; the last column names what the family’s drills trained the hand to do.',
    head: ['Trace family', 'Chapter of origin', 'The flagship witness', 'The law the drills trained'],
    rows: [
      ['the binary search walk', 'ch. 1 — the manifest', 'Kiran 47187 at 4 probes, windows 15 → 7 → 3 → 1; the absent 46000’s gap between Indrayani 45905 and Jayant 46546', 'name the mid, halve the suspicion — two verdicts: found names a row, absent names a gap'],
      ['the address arithmetic', 'ch. 2 — the array', 'berth 37 at base + 144; the grid dialects 168 against 194 — a 26-element disagreement', 'the offset is the algorithm — one multiply, one add; and 67 shifts when the middle is wanted'],
      ['the pointer walks', 'ch. 3 — the linked list', 'the reversal M4-M3-M2-M1; the insert’s two re-couplings against those 67 shifts; the four-coupling walk to C5', 'the links carry the cost — the cells never move, and access still pays the walk'],
      ['the ring arithmetic', 'ch. 4 — the disciplines', '(7 + 1) mod 8 = 0; the false-full trap with front 2 and rear 1', 'wrap the index, fence the ends — count the truth, never infer it from the ends'],
      ['the expression conversions', 'ch. 4 — the disciplines', 'the fares 104 and 64 — the infix (40 + 12) × 2 against 40 + 12 × 2, read by the shunting yard', 'precedence is the grammar, the stack is the reader — the same tokens, two fares'],
    ],
  },
  {
    kind: 'para',
    text: 'The binary search walk, in one step. Suspicion is a window of sorted rows. A probe reads the row at the window’s middle. The verdict — too small, too large, the row itself — deletes the half the booking cannot live in. That single move is the whole family. Everything else in the search chapter was bookkeeping around it. One move. That is all. The price of the move is the logarithm, because the window halves every probe. And the shipped witnesses pay exactly the bound on both of its faces — the found walk and the absent walk. The derivation below is the one step the census pays. The manifest’s own digits carry it.',
  },
  {
    kind: 'derivation',
    title: 'Why fifteen rows cost at most four probes',
    statement: 'The halving walk’s price on the 8:05’s fifteen-row manifest, re-derived from the window law the drills trained.',
    steps: [
      {
        label: 'Probe the middle',
        formula: 'w_{i+1} = \\lceil (w_i - 1)/2 \\rceil',
        explanation: 'each probe reads the middle row and deletes it, together with the half the booking cannot live in. Fifteen rows of suspicion fall to seven. Seven fall to three. Three fall to one.',
      },
      {
        label: 'Count the halvings',
        formula: '\\text{probes} \\le \\lceil \\log_2(n + 1) \\rceil',
        explanation: 'the window reaches its empty verdict after at most the ceiling of the base-two logarithm of n + 1 probes. That logarithm’s algebra belongs to the Discrete Mathematics book.',
      },
      {
        label: 'Evaluate at fifteen',
        formula: '\\lceil \\log_2 16 \\rceil = 4',
        explanation: 'sixteen is the first power of two past fifteen, so the bound reads four. And both shipped walks pay exactly four — the found booking and the absent one alike.',
      },
    ],
    result: 'Fifteen rows cost at most 4 probes — Kiran 47187 found at mid positions 8, 12, 10 and 11, and the absent 46000 paying the same four to certify a gap instead of a row.',
  },
  {
    kind: 'para',
    text: 'The absence proof is the same family’s second verdict. The census insists on it because examinations do. The walk for the absent 46000 halves identically until the window is exhausted. The verdict still reads absent — the booking books no berth on the 8:05. And the honest answer then names the gap: behind Indrayani 45905 at row 9, ahead of Jayant 46546 at row 10, the insertion point where a 46000 booking would sit. Found names a row. Absent names a gap. The bill is the same either way. Found or absent — the walk does not care. That symmetry — the same price for presence and for absence — is the family’s signature, and chapter 5 will pin it a second time on the tree.',
  },
  {
    kind: 'para',
    text: 'The address arithmetic, in one step. The cell’s index times the cell’s width, plus the base — that is the whole algorithm. Berth 37 sits at base + 144 because the coach’s berths are four bytes wide and the numbering starts at one: base + (37 − 1) × 4. And every neighbour costs the same one multiply and one add. Berth 1 rides at the base itself. Berth 72 rides 284 bytes in. Same two little sums, every time. The grid dialects are the same arithmetic run twice. One reservation — berth (3, 25) of the eight-by-seventy-two grid, 576 cells — sits at element offset 168 in the row-major street and 194 in the column-major street. That is a 26-element, 104-byte disagreement between two honest arithmetics. And the ripple is the price the same arithmetic charges for the middle seat: the berth-5 insert on the full seventy-two-berth coach rolls 67 shifts, because the slab must close ranks to keep the address law true. So the address buys its constant-time read with a linear-time middle write — the trade 9.1’s plate priced and this census re-names.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. One berth, two streets',
    steps: [
      'Take the reservation grid as chapter 2 shipped it: eight coaches by seventy-two berths — 576 cells — each cell four bytes, one reservation to a cell.',
      'So, the row-major street: berth (3, 25) sits at element offset $(3 - 1) \\times 72 + (25 - 1) = 144 + 24 = 168$ — that is, byte 672 from the base.',
      'Now, the column-major street: the same reservation sits at $(25 - 1) \\times 8 + (3 - 1) = 192 + 2 = 194$ — byte 776.',
      'Check the disagreement: $194 - 168 = 26$ elements — 104 bytes of drift between the two dialects — while the corners agree: berth (1, 1) at element offset 0 in both streets, berth (8, 72) at 575 in both.',
      'Hence the family’s law: the address is a decision, not a fact. One grid, two arithmetics — and the dialect must be pinned before any pointer is computed. The machine’s own view of these streets belongs to the CS:APP ground the cross-shelf contract names. The craft that matters here is the arithmetic itself.',
    ],
    answer: 'Berth (3, 25) prices 168 row-major against 194 column-major — a 26-element, 104-byte disagreement — with both dialects agreeing only at the corners, offsets 0 and 575.',
  },
  {
    kind: 'para',
    text: 'The pointer walks, in one step. The link carries the cost, and the cells never move. No coach is lifted. No siding is changed. The reversal walk visits the maintenance rake once — M1, M2, M3, M4 — turning one coupling around at each visit. The rake then reads M4-M3-M2-M1 without a single coach leaving its siding. Four coupling turns and one head re-assignment: O(n) over the rake, O(1) per coach. The insert at a known node pays exactly two re-couplings — the new node’s next and the predecessor’s next. The same seat on the array slab costs the 67-shift ripple. And the census line is the trade, not a winner. Access still pays the walk, witnessed by the four-coupling walk out to C5. So the list buys its O(1) insert with an O(n) reach — the price 9.1’s map already pinned, and the exercises drilled from both sides.',
  },
  {
    kind: 'para',
    text: 'The ring arithmetic, in one step. Wrap the index, and fence the ends. The parcel ring holds eight slots. When the rear stands at 7, the next landing is (7 + 1) mod 8 = 0 — the wrap that lets a bounded circle serve an unbounded shift. The circle stays small. The work keeps rolling. The false-full trap is the family’s honesty test. With front 2 and rear 1, the naive test — the rear’s next equals the front — reports full while one seat still stands empty. Why? A ring of n slots can hold at most n − 1 residents if the ends are to be told apart at all. The drill trained the cure: keep the count, count the steps, or spend a slot — but never infer the truth from the ends alone. It is the smallest witness in the founding census, and one of the most examined. The trap and its cure ride every implementation register in the last third.',
  },
  {
    kind: 'para',
    text: 'The expression conversions, in one step. Precedence is the grammar, and the stack is the reader. The fare register’s two fares are the family’s witnesses. (40 + 12) × 2 prices 104 and reads 40 12 + 2 × in postfix. 40 + 12 × 2 prices 64 and reads 40 12 2 × +. The same four tokens, two fares — and the entire difference is the grammar the reader applies. Read them again and see. The shunting yard runs the conversion. Operands roll straight to the output. Operators wait on a stack. And a waiting operator of higher or equal precedence is shunted out when a newcomer of lower rank arrives. The discipline the drills trained is seeing the stack wherever a grammar is read: the yard of chapter 4, the call stacks of chapter 5’s recursions, the flood’s frames in chapter 8. That is why this family is founding even though it looks like a speciality. It is the book’s first grammar, and every later structure that parses anything rides it.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The yard is a railway name',
    text: 'The shunting-yard algorithm is Dijkstra’s — the same hand that returns at this book’s doorstep riding the priority queue. And the name is the craft itself. A marshalling yard converts a mixed arrival into an ordered departure by holding rolling stock on sidings. The operator stack does exactly the same: it converts infix arrivals into a postfix departure. The census keeps the railway name because the family’s discipline is the valley’s own. The stack is a siding. Precedence is the timetable.',
  },
]

/* Seat 9.2 — “The Craft Census”. Part B: the MIDDLE third: the
   branching crafts of chapters 5 to 8 re-censed (B01, second half) with
   the traversal censuses, the BST walks and the parting at 46546, the
   rotations with the RR witness, the heapify traces, the hash censuses
   with the two probe ledgers, the BFS / DFS orders and the union
   ledger; then THE FRESH DRILLS LAW (B02 — the census names the
   family, the exercises drilled it; the review owns the map, not the
   re-walk), and THE WEEK PLAN (B03 — the four-week revision ladder with
   its weekly census pass). */

export const blocks92b: Block[] = [
  { kind: 'heading', text: 'The branching crafts — walks, rotations, sifts and frontiers' },

  {
    kind: 'para',
    text: 'Chapters 5 through 8 built the branching crafts. Their census is the larger half of the book’s hand-work. The tree walks descend by comparison. The rotations keep the descent short. The sifts maintain the heap’s shape. The hash’s probing lands on a slot. The graph’s two orders cross the map. The union ledger counts components. The same table shape carries it all — family, chapter of origin, flagship witness, the law the drills trained. And the same one-step honesty governs the paragraphs that follow. A founding family’s step was a wrap or a multiply. A branching family’s step is a descent or a repair. That is the whole catalogue. The census’s promise: there is nothing else in the book.',
  },
  {
    kind: 'table',
    caption: 'The branching crafts — the census of chapters 5 to 8. The tree families carry the balance law between them; the graph families close the book’s hand.',
    head: ['Trace family', 'Chapter of origin', 'The flagship witness', 'The law the drills trained'],
    rows: [
      ['the traversal censuses', 'ch. 5 — the trees', 'pre, post and level on the zone tree — 12 nodes, 11 edges', 'every node twice, every edge once — the walk is the report'],
      ['the BST walks', 'ch. 5 — the trees', '47187 found at 45264 → 47828 → 46546; 46000 absent, parting at 46546; the delete — Harsh 45264 cancels and the successor Indrayani 45905 takes the seat', 'one comparison per level — the price is the height, honest at O(h)'],
      ['the rotations', 'ch. 5 — the trees', 'the RR witness 41207-43952-46546 — BF −2 to every BF 0 in one left turn; the spine’s 14 against the median-first 3', 'one O(1) turn restores the balance law — the 1.44 · log₂(n + 2) fence'],
      ['the heapify traces', 'ch. 6 — the heap', 'the 7-swap build; Kiran 91’s insert riding 11 → 5 → 2; the extract — Indrayani 96 served, Jayant 26 promoted, two sift hops', 'the shape is the invariant — the sift is the police'],
      ['the hash censuses', 'ch. 7 — the hash table', 'm = 7 with chains of three; the probe ledgers 2.0 against 1.53; the 49,752-slot waste; the rehash 7 → 31', 'the hash buys one probe — the cluster sells it back'],
      ['the BFS / DFS orders', 'ch. 8 — the graph', 'the frontier levels 1 + 3 + 4 = 8; the deepest-first dive — the eight-station corridor', 'the container’s service law is the walk’s order'],
      ['the union ledger', 'ch. 8 — the graph', 'six merges and one refused — Ambavane to Fagane, the ring’s closing track; components 8 → 2', 'find before merge — the refusal certifies the cycle'],
    ],
  },
  {
    kind: 'para',
    text: 'The traversal censuses, in one step. The walk is the report. The zone tree’s preorder reads HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi — the root first, each zone before its stations. The postorder reads the stations first and HQ last. The level order reads the whole width before the next depth: HQ, West, East, North, then the eight stations. Each of the three walks is the same twelve visits over the same eleven edges, walked twice — once down, once up. So the census itself is free: the report costs exactly the traversal, no more. The walk writes its own receipt. What changes is what the report is for. Preorder seats each zone before its stations for an audit. Level order is chapter 4’s queue wearing a tree. Postorder frees the children before the parent — the order a destructor wants.',
  },
  {
    kind: 'para',
    text: 'The BST walks, in one step. One comparison per level, and the height is the honest bill. The roster’s root is Harsh 45264. The found walk for Kiran 47187 reads: too small — right, to 47828; too large — left, to 46546; too small — right, onto 47187 itself. Four probes. The booking is found. The absent walk for the cancelled 46000 pays the same first three hops, then parts at 46546 — too large, left, down to Indrayani 45905, whose right link reads null. Absent after four probes. Same count, other verdict. And the verdict names the null link exactly where the manifest named the gap. The delete census is the family’s third verb. The leaf 47187 detaches under 46546 with one pointer write. The one-child node 45905 splices her child 46000 up. And the two-child root Harsh 45264 cancels by the successor swap — the right subtree’s leftmost, Indrayani 45905, takes the seat. Three cases, one craft. The walk descends, and what it descends through is the price.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The gap, certified twice',
    text: 'The manifest’s gap and the tree’s null link are one absence wearing two structures. Chapter 1’s walk proved 46000 absent by ending at a window between Indrayani 45905 and Jayant 46546. Chapter 5’s walk proved the same booking absent by ending at 45905’s null right link. And 46546 was the parting node both times. The census reads this as the family’s signature. An absent key is never merely missing. It is located — between two sorted neighbours on the slab, at a null link in the tree. And both certificates name the same two witnesses.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The parting of the walks at 46546',
    steps: [
      'Take the roster’s root, Harsh 45264, and the two bookings the census follows: Kiran 47187, riding found, and the cancelled 46000, riding absent.',
      'So, the found walk: 47187 against 45264 reads too small — right, to 47828; against 47828 reads too large — left, to 46546; against 46546 reads too small — right, onto 47187 itself. Four probes. The booking is found.',
      'Now, the absent walk: 46000 pays the same three hops — 45264, 47828, 46546 — and parts there: too large, left, down to Indrayani 45905; too small, right, onto a null link. Four probes. The verdict is absent.',
      'Check the certificate: 45905’s null right link sits exactly where the manifest’s gap sits — between Indrayani 45905 and Jayant 46546 — the same two witnesses chapter 1 named at rows 9 and 10.',
      'Hence the census line: found and absent pay the same bill, the walk’s height, and the verdict differs only in what it names — a node against a gap. O(h) buys both, and h is the tree’s honesty.',
    ],
    answer: 'Both walks pay four probes on this roster and part at 46546: 47187 found to its right, 46000 absent at 45905’s null right link — the manifest’s gap certified a second time.',
  },
  {
    kind: 'para',
    text: 'The rotations, in one step. The **balance factor** — BF for short, the lean of one node’s two subtrees — reads the offence. One turn repairs it. The RR witness is the straight right case. The chain 41207 → 43952 → 46546 puts BF −2 at the top. One left rotation at 41207 promotes 43952 to the root. Now 41207 sits at its left and 46546 at its right. Height 1. Every BF 0. Three nodes, two links re-directed, one head change — and no data moved. The four cases are the family’s complete census. The two straight chains take one turn. The two crooked zigzags take two. Nothing else can go wrong. And the fence the turns buy is the **AVL** bound — the height limit a self-balancing tree lives inside.',
  },
  {
    kind: 'equation',
    latex: 'h \\;\\le\\; 1.44 \\cdot \\log_2(n + 2)',
    note: 'The AVL fence: the worst balanced tree’s height stays inside a constant of the logarithm. The shipped builds price the fence from both sides. The sorted fifteen grow a spine of height 14, with Kiran eleven hops deep. The median-first fifteen build the perfect tree of height 3, with Kiran four hops in. And the AVL holds the sorted fifteen at height 4 — inside the fence, with headroom.',
  },
  {
    kind: 'para',
    text: 'The heapify traces, in one step. The shape is the invariant — the rule that never bends. The sift is the police. The build walks the roster’s parents from the last one backward and sifts each one down. Seven swaps turn the arbitrary array into a heap. And the honest build bound is O(n) — not the n sift-ups’ price a naive insert-by-insert would pay. The insert is the failed swim. Kiran 91 lands fresh at index 11 and rides 11 → 5 → 2 in two swaps, stopping just under the root Indrayani 96. The extract is the family’s third verb. The root is served — Indrayani 96. The last leaf Jayant 26 is promoted into the vacated seat. Then the sift-down takes two hops: Jayant swaps with the larger child Kiran 91 from 1 to 2, then with the larger child Bhaskar 87 from 2 to 5, stopping above his only child Esha 8. Every swap obeys the shape. And Kiran 91 lands at the root where Indrayani stood. The serve reads the most urgent in one probe — the retirement of chapter 4’s ten-candidate scan, the debt lesson 4.2 promised the heap would pay.',
  },
  {
    kind: 'para',
    text: 'The hash censuses, in one step. The slot is the question. The chain or the probe is the answer. The division census files the fifteen PNRs by $h(k) = k \\bmod m$ on m = 7. Kiran 47187 = 7 × 6741, so she files at slot 0, third in her chain. The census draws its chains of three where the birthdays collide. Same birthday, same slot — that is all a collision is. The probe ledgers are the family’s second face, on the same fifteen keys. Linear probing pays 30 probes for an average of 2.0 — Omkar’s five-probe wrap past the table’s edge is the itemised bill of the six-cluster. Double hashing pays 23 for about 1.53, with no passenger paying more than three. The waste witness prices the direct-address alternative the hash retires: 49,752 slots with 15 seated and 49,737 empty. And the growth witness is the rehash 7 → 31. When the load climbs, the table is rebuilt and every key re-filed. The amortized line keeps the verbs O(1) anyway. One family, four witnesses — the census’s widest.',
  },
  {
    kind: 'formula',
    name: 'The two ledger averages',
    latex: '\\bar{p} = \\frac{\\text{probes}}{\\text{inserts}} \\;\\Rightarrow\\; \\frac{30}{15} = 2.0, \\;\\; \\frac{23}{15} \\approx 1.53',
    note: 'Linear probing’s thirty probes over fifteen inserts, against double hashing’s twenty-three. The same keys. The same slots. And the whole difference is the cluster — the run of neighbours the second hash’s stride refuses to walk through.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Two ledgers, one cluster',
    steps: [
      'Take the ledger family’s control as chapter 7 pinned it: the same fifteen keys, the same table, two open-addressing disciplines.',
      'So, the linear ledger: each landing probes forward cell by cell. Thirty probes in all across the fifteen inserts, an average of $30 / 15 = 2.0$ — with Omkar’s five-probe wrap past the table’s edge as the six-cluster’s itemised bill.',
      'Now, the double-hashing ledger: each landing probes by its own stride — a second hash of the key. Twenty-three probes, an average of $23 / 15 \\approx 1.53$, and no passenger pays more than three.',
      'Check the difference: $30 - 23 = 7$ probes saved by nothing but the stride. The runs of consecutive occupied cells that linear probing grows are exactly what the second hash’s per-key step refuses to walk through.',
      'Hence the census line: the ledger pair is the family’s honesty — the hash buys one probe, the cluster sells it back, and the second hash fences the sale. The growth census of 9.1 priced the amortized rehash, 7 → 31, that keeps the ledgers honest at scale.',
    ],
    answer: 'Linear probing: 30 probes, average 2.0, Omkar paying 5 of them; double hashing: 23 probes, average about 1.53, no bill over three — the same keys, and the cluster is the whole difference.',
  },
  {
    kind: 'para',
    text: 'The BFS / DFS orders, in one step. The container’s service law is the walk’s order. The breadth-first walk from Ambavane seats the frontier in bands. A single source first. Then the three one-hop stations: Bhorgiri, Cheladi and Fagane. Then the four two-hop stations. And 1 + 3 + 4 = 8 — the whole network within two hops. The level census is the queue’s own discipline read aloud. The deepest-first dive is the stack’s. From Ambavane the corridor runs Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane. Eight visits. Seven descents. The whole network in one corridor, with the stack never popping before the last push. The same map. The same twenty-two entry scans — the handshake 22 = 2E. Two honest orders. One map, two containers. And the order is not noise: the queue’s bands are hop distances, the stack’s corridor is a spanning tree — each walk handing back a structure report the container wrote for free.',
  },
  {
    kind: 'para',
    text: 'The union ledger, in one step. Find before merge, and the refusal is the certificate. The flood walks the cut map’s surviving tracks in weight order and merges whatever it finds apart. Six merges carry the component count from eight stations down to two. Then the seventh track arrives — Ambavane to Fagane, the ring’s closing track. It is refused, because its two ends are already connected by the time it arrives. The refusal is not an error. It is the algorithm’s testimony that a cycle has been met. A refusal is proof of work already done. The after-state census reads the two components. The East pair, Dhamane and Ekveera, stands alone. The six-station West, with North, is still one. And the count holds at 2 through the refusal — exactly the fall the flood made possible, and exactly where it stops, because the seventh track has nothing left to join. The ledger that ends six merges plus one refused is the minimum spanning tree’s own census — the Kruskal door that 9.3 will open.',
  },

  { kind: 'heading', text: 'The fresh drills law — the map, not the re-walk' },

  {
    kind: 'para',
    text: 'Now the law that keeps this census honest about what it is. Every family in the two tables above has ridden the exercises since its chapter of origin. Chapter 1’s sets drilled the halving walk on fresh keys. Chapter 3’s drilled the reversal coach by coach. Chapter 5’s drilled the four rotation cases until the turn was reflex. Chapter 7’s drilled the ledger averages until the cluster could be felt in the digits. Chapter 8’s drilled the flood’s find-before-merge. The drills were always fresh — new numbers, the same family. And that freshness was the point: a drill that merely re-runs its own chapter’s flagship witness trains the page’s memory, not the hand. The exercise sets have been running the census’s law since long before this chapter named it. The family stays. The witnesses change. That single line is the whole law.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The fresh drills law',
    text: 'The census names the trace family, pins its chapter of origin, and names its flagship witness; the home chapter’s exercise sets own the walk. In five-year-old words: the census draws the map, and the home chapter’s exercises are the legs that walk it — so revision keeps the map fresh and practises the walking on new numbers. Revision maintains the map — which family, which chapter, which witness, which law — and re-runs at most a drill’s worth of the family on fresh numbers. The full re-walk of every flagship trace is not revision; it is re-reading.',
  },
  {
    kind: 'para',
    text: 'The law divides the labour, because recognition and recall are different possessions. Recall — performing the family’s walk on new numbers — is what the drills built. And it is already built. Recognition — seeing the family inside a fresh witness — is what the census maintains. A reader who revises by re-performing every flagship trace at full length is re-buying what the exercise sets already own. And the quiet failure is worse than the wasted hours. The rehearsal trains the instance. And the instance is exactly what the examination does not print. The register’s witnesses are always fresh — a new probe sequence, a new before-and-after pair, a new component count. The only thing that transfers across fresh witnesses is the family. The census is the transfer’s maintenance schedule. That is its whole job.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The re-walk trap',
    text: 'The commonest revision failure is performing the flagship trace until it feels known, then meeting the same family wearing new numbers and stalling. Diagnose honestly. Can you name the family but not run a fresh drill? You need a drill, not a re-read — go to the home chapter’s exercises. Can you run the drills but not name the family or its chapter of origin? You need the census. You are already holding the craft and calling it a stranger. The one skill the examination buys is the transfer: family in, fresh witness out.',
  },

  { kind: 'heading', text: 'The week plan — the four-week revision ladder' },

  {
    kind: 'para',
    text: 'The census closes with a schedule, because a map needs a road. The four-week revision ladder assigns the families where their dependencies live. Week 1 takes the linear structures — chapters 2 to 4, opened by chapter 1’s binary search walk: the halving and the absence proof. Week 2 takes the trees — chapters 5 and 6: the walks that descend, the turns that balance, the sifts that serve. Week 3 takes the hash and the graph — chapters 7 and 8: the by-key crafts and the reach crafts. Week 4 takes the synthesis plate — the structure map and costs of 9.1, this census, and the doorstep of 9.3: the whole map run at once. Four weeks. Twelve families. One ladder. And no week re-opens a chapter whose dependencies the reader does not already own.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Week 1 — the linear structures, chapters 2 to 4, opened by chapter 1’s binary search walk. The families: the address arithmetic, the pointer walks, the ring arithmetic, the expression conversions. The witnesses to name cold: berth 37 at base + 144, the reversal M4-M3-M2-M1 with its two re-couplings against 67 shifts, the wrap (7 + 1) mod 8 = 0 with its trap, the fares 104 and 64.',
      'Week 2 — the trees, chapters 5 and 6. The families: the traversal censuses, the BST walks, the rotations, the heapify traces. The witnesses to name cold: the three orders on the twelve-node zone tree, the successor swap 45905, the RR witness 41207-43952-46546 among the four cases, the 7-swap build with Kiran 91’s two-swap insert and the extract that serves Indrayani 96.',
      'Week 3 — the hash and the graph, chapters 7 and 8. The families: the hash censuses with their probe ledgers, the BFS / DFS orders, the union ledger. The witnesses to name cold: m = 7 with its chains of three and the ledgers 2.0 against 1.53, the frontier levels 1 + 3 + 4 = 8 beside the deepest-first corridor, the six merges and the one refusal.',
      'Week 4 — the synthesis plate and the full trace census, chapter 9. The families: all twelve at once. The witnesses to name cold: the choice table and the doubling ladder of 9.1, this lesson’s twelve rows, and the two registers — with the doorstep of 9.3 as the last rung.',
    ],
  },
  {
    kind: 'algorithm',
    title: 'THE WEEKLY CENSUS PASS — one week of the ladder, honestly spent',
    lines: [
      { code: 'for each family on the week’s plate:', note: 'the ladder names the week’s families before the week begins' },
      { code: '  name the family and its chapter of origin', note: 'recognition — the census’s own possession' },
      { code: '  name its flagship witness cold', note: 'the witness is the family’s handle, never the family itself' },
      { code: '  re-derive the family’s law in one step', note: 'why the window halves, why the turn repairs — one step, not the full walk' },
      { code: '  point at the drill that trained it — do not re-walk', note: 'the fresh drills law: the home chapter’s sets own the walk' },
      { code: 're-run two drills from the home chapters’ own sets', note: 'fresh numbers, the same family — recall, kept honest' },
      { code: 're-price the week’s verbs on the cost plate of 9.1', note: 'every family ends beside its bill' },
      { code: 'in week 4: run the whole map at once', note: 'the synthesis plate, this census, the doorstep — the ladder’s last rung' },
    ],
    note: 'One pass, two drills, one re-pricing — the week is short by design, and the re-walk is not in it.',
  },
  {
    kind: 'para',
    text: 'The ladder’s order is the book’s own dependency order, not a preference. The linear structures come first because the trees and the graph stand on them. The level order walk is chapter 4’s queue. The heap’s array is chapter 2’s slab. The flood’s union-find is a forest of linked trees. The hash’s chains are chapter 3’s lists. Break any one of those legs, and the later weeks wobble. The trees hold a week of their own because the branching crafts are the book’s deepest cluster: the traversal censuses, the BST walks with their three-case delete, the rotations with their four cases and the 1.44 fence, the heapify traces. Four families whose drills deserve a week’s spacing from the linear crafts they ride. The hash and the graph come third, as the by-key and reach crafts that generalise the walk. And week 4 is synthesis precisely because it can be nothing else: the plate needs every family on the table at once, and no earlier week owns them all.',
  },
  {
    kind: 'figure',
    caption: 'The four-week revision ladder: week 1 the linear structures (chapters 2 to 4, opened by the binary search walk of chapter 1), week 2 the trees (chapters 5 and 6), week 3 the hash and the graph (chapters 7 and 8), week 4 the synthesis plate and the full trace census — each band carrying its family chips and the flagship witnesses to name cold.',
    svg: ds92WeekPlanSvg(),
  },
  {
    kind: 'para',
    text: 'One warning belongs to the ladder itself. The weeks are a floor for spacing, not a licence for cramming. A family that survives week 1’s pass untouched until the examination will not still be cold-named in week 4. The census pass is cheap precisely so it can be re-run. Cheap things get done. That is the design. The honest rhythm is the ladder’s shape. A full pass in its week. A light pass of the names before the next. And the drills chosen fresh each time. So by week 4 the reader has run the map whole, and the families have been met at least twice under at least two sets of numbers. That is what the synthesis week assumes — and it is all it assumes.',
  },
]

/* Seat 9.2 — “The Craft Census”. Part C: the LAST third: the two
   registers — the GATE multiple-choice face named alongside the
   university implementation face, both riding the one census (B04, the
   GATE lens at book scale); Illustration 4 reads the union ledger’s
   refusal in both registers; the close hands the census toward 9.3’s
   doorstep; then the quiz (pinned key [1, 0, 3, 2, 0]) and the
   exercises — six questions across L1 / L2 / L3, with the drill-ledger
   and two-registers solution figures. */

export const blocks92c: Block[] = [
  { kind: 'heading', text: 'The two registers — and the door they open' },

  {
    kind: 'para',
    text: 'The census has one more division to draw, and it is the one the examination rides. The book’s sources stand in two **registers** — two faces the same craft is examined in. Think of one railway, inspected twice. The GATE CSE Section 4 register asks its traces as multiple choice: a pinned workload, five options, one structure. The university-implementation register asks its sets in the laboratory: build the ring, run the yard, code the rebalance, instrument the flood. The census’s claim — this lesson’s last structural point — is that these are two faces of one body. The GATE trace asks you to recognise the family inside a fresh witness. The laboratory set asks you to perform the family until it runs. Both ride the same twelve families, the same eight chapters of origin, the same shipped witnesses. One craft. Two exams. And neither face can invent a number the other has not pinned.',
  },
  {
    kind: 'para',
    text: 'Read the GATE register through the census, and its questions stop being a syllabus and become a pattern-book. Given this workload, name the structure — the choice table of 9.1 printed as five options. Name the next move of this trace — the walk families, window by window, hop by hop. Which of these orders can this container produce — the frontier bands against the deepest-first corridor. Which repair fixes this tree — the four cases read off a balance factor. What does this ledger’s average price — the cluster against the stride. The register never asks for a paragraph. It asks you to see the family fast. Spot the shape. Pick the name. Move on. And the census is the training for exactly that sight. Its witnesses are always fresh. That is why the fresh drills law and this register were made for each other.',
  },
  {
    kind: 'para',
    text: 'Read the laboratory register through the census and the same families appear as build targets. Reading becomes building. The ring is built to be wrapped and trapped — (7 + 1) mod 8 = 0 and the front 2, rear 1 state as unit tests, not trivia. The yard is run until the two fares print as postfix. The rebalance is coded against the four cases, with the RR witness as the regression test. The table is grown through the rehash 7 → 31 under load. The flood is instrumented find-before-merge, six merges and one refusal in the log. The laboratory’s discipline is the census’s discipline with the hands attached. And a reader who owns the map of this lesson and the drills of the home chapters walks into either register already holding the other. The two faces meet on every family, from the halving walk to the flood. That double service is what one census means.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: the families at book scale',
    text: 'The Section 4 register compresses the whole book into the census’s twelve families. And its most reliable questions are family questions. A probe sequence is the halving walk or the probe ledger. An order list is the frontier or the corridor. A before-and-after pair is a rotation. A component count is the union ledger. Train the transfer, not the recall — the register’s witnesses are always fresh, and the family is the only thing that transfers. The register’s quietest member — which structure does a named algorithm ride — is the doorstep family. And lesson 9.3 owns that door.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. The refusal, read in both registers',
    steps: [
      'Take the flood’s closing witness as chapter 8 pinned it: the seventh track, Ambavane to Fagane, arrives with both FINDs returning the same root — the merge is refused.',
      'So, the GATE face: the item prints the ledger — six merges accepted, the seventh refused — and asks what the refusal certifies. The family is the union ledger, chapter 8; the answer is the cycle: same root means already connected, and the ring’s closing track is precisely the edge a spanning tree must refuse.',
      'Now, the laboratory face: the same witness as a logging exercise — instrument find before merge, run the flood over the cut map, and read the log. The refusal line is not an error; it is the certificate the instrumentation exists to emit.',
      'Check both faces against the census: the component count reads 8 → 2 across the six merges and holds at 2 through the refusal — the East pair alone, the six-station West with North still one — and no fresh witness changes that reading, because the family does not change.',
      'Hence the register law: one witness, two examinations — recognition and construction — and both are the same craft, seen twice. Neither face prints a number the census has not pinned; that is what makes both honest.',
    ],
    answer: 'The refusal of Ambavane to Fagane certifies the cycle — same root, already connected; the GATE item asks what it certifies, the laboratory set asks that it be logged, and the census holds both faces to the same ledger: six merges, one refused, components 8 → 2.',
  },
  {
    kind: 'para',
    text: 'The review now owns its two plates. The structure map of 9.1 named the structures and their prices — the choice table, the growth census, the cost plate. That is the what to choose. The craft census of 9.2 has named the hand-work that runs inside those prices — the twelve families, their chapters of origin, their flagship witnesses, the law each drill trained. That is the what the chosen thing does. Together they are the book’s whole content in reviewable form, and the week plan schedules the owning of them. What remains is not content at all. It is a door.',
  },
  {
    kind: 'para',
    text: 'One door remains, and the next lesson opens it. The census has counted structures no rider has yet mounted. The heap that heapsort will lay sideways. The priority queue that Dijkstra’s shortest path will serve frontier by frontier. The union-find that Kruskal’s minimum spanning tree will refuse cycles with. The red-black tree that carries the AVL’s balance law into the examination register under its own name. Those families belong to the Algorithms book — the shelf’s contract is cross-referenced, never duplicated. And the doorstep’s whole business is the hand-off: which structure each named algorithm rides, and what exactly it asks of the structure. So the census’s last line is a pointer. The map is drawn. The craft is named. The drills are ridden. Step through.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The census pairs each founding family with its flagship witness. Which pairing is the honest one?',
        options: [
          'The binary search walk’s witness is the 67-shift ripple, and the insert ripple’s witness is Kiran 47187 at four probes.',
          'The binary search walk’s witness is Kiran 47187 at four probes, and the insert ripple’s witness is the 67-shift seating of one mid-coach berth.',
          'The grid dialects’ witness is the reversal M4-M3-M2-M1, and the pointer walks’ witness is the 26-element disagreement.',
          'The ring wrap’s witness is the fare 104, and the expression conversions’ witness is (7 + 1) mod 8 = 0.',
          'The address arithmetic’s witness is the frontier census 1 + 3 + 4 = 8, and the BST walk’s witness is berth 37 at base + 144.',
        ],
        answer: 1,
        explain:
          'Option 1 is the census’s own pairing. The halving walk was pinned by Kiran 47187 found at four probes — the windows 15 → 7 → 3 → 1. The ripple was pinned by the 67 shifts a full seventy-two-berth coach rolls for one mid-coach insert. Option 0 swaps the two witnesses. Both numbers are real. Both attachments are wrong. And that swap is exactly the error the census exists to prevent. Option 2 swaps the dialects with the reversal. 168 against 194 is the address arithmetic’s grid witness. M4-M3-M2-M1 is the pointer walk’s. Option 3 swaps the ring with the conversions. The wrap is (7 + 1) mod 8 = 0 with its false-full trap. The conversions own the fares 104 and 64. Option 4 crosses chapters entirely. The frontier census is chapter 8’s witness, and berth 37 is chapter 2’s. Neither belongs to the family named beside it. Name the witness, and you name the family.',
      },
      {
        q: 'Under the fresh drills law, what is the review’s job?',
        options: [
          'The census names the family, pins its chapter of origin, and points at the drills that trained it — the map, not the re-walk.',
          'The review re-walks every flagship trace at full length, chapter by chapter, until each one feels known again.',
          'The review re-prices only the structures the reader likes, leaving the rest to be met for the first time in the examination.',
          'The census replaces the drills: once the family is named, the hand needs no further practice at running it.',
          'The review memorises the flagship witnesses’ digits verbatim, since the examination prints the same numbers in its options.',
        ],
        answer: 0,
        explain:
          'Option 0 is the law’s statement. The drills already built the recall. The census maintains the recognition — the family, the chapter, the witness, the law. Revision that re-performs every trace re-buys what the exercise sets own. Option 1 is the re-walk trap the law exists to prevent. Performing the flagship instance trains the page’s memory, not the transfer. And a fresh witness in the examination exposes the difference at once. Option 2 abandons families to chance — and the examination’s workloads are precisely the ones a reader skips. Option 3 overstates the census. Naming the family without running drills loses the recall the drills built. The map needs the legs. Option 4 misreads the register. The examination’s witnesses are fresh numbers in the family’s shape, and digits memorised are exactly what does not transfer.',
      },
      {
        q: 'The four-week ladder assigns the chapters to the weeks. Which assignment is the pinned one?',
        options: [
          'Week 1 the trees, week 2 the linear structures, week 3 the synthesis plate, week 4 the hash and the graph.',
          'Week 1 the hash, week 2 the graph, week 3 the trees, week 4 the linear structures and the synthesis together.',
          'Week 1 the linear structures, week 2 the hash and the graph, week 3 the trees, week 4 the synthesis plate.',
          'Week 1 the linear structures of chapters 2 to 4, week 2 the trees of chapters 5 and 6, week 3 the hash and the graph of chapters 7 and 8, week 4 the synthesis plate and the full trace census.',
          'Week 1 the synthesis plate, week 2 the trees, week 3 the linear structures, week 4 the hash and the graph — synthesis first, so the map frames every family.',
        ],
        answer: 3,
        explain:
          'Option 3 is the pinned ladder, and its order is the book’s dependency order. The linear structures come first because the trees and the graph stand on them — the level order walk is chapter 4’s queue, the heap’s array chapter 2’s slab. Then come the trees with the balance law. Then the by-key and reach crafts. And only then the synthesis, which needs every family on the table at once. Option 0 inverts the first two weeks and puts the synthesis before the hash and graph it must synthesise. Option 1 leaves the synthesis to share a week with the linear structures, starving both, and opens with the hash whose chains ride the lists of week 1. Option 2 swaps weeks 2 and 3, so the graph’s traversals arrive before the tree walks they generalise. Option 4 puts the synthesis first — impossible, since a map of families is owned only after the families. The ladder’s whole point is that week 4 must be earned.',
      },
      {
        q: 'The census rides two registers. Which statement names them honestly?',
        options: [
          'The GATE register owns the craft outright, and the university register borrows simplified copies of it — the two faces never meet.',
          'The university register is the theoretical face and the GATE register the practical one, so the laboratory owns the map and the examination owns the build.',
          'The GATE traces are the multiple-choice face and the university implementation sets the laboratory face — and both ride the same census.',
          'The registers divide the families between them: the heap and the hash belong to the laboratory, the walks and the trees to the examination.',
          'The registers meet only on the synthesis plate, since every other chapter’s families belong to exactly one of the two faces.',
        ],
        answer: 2,
        explain:
          'Option 2 is the census’s claim. Recognition and construction are two faces of one body — the same twelve families, the same chapters of origin, the same shipped witnesses, examined two ways. Option 0 makes the laboratory a copy-shop. But the implementation sets do not simplify the craft; they perform it. The ring is built to be trapped, not admired. Option 1 inverts the faces. The GATE register is the recognition face, the laboratory the construction face, and neither owns the map alone. Option 3 partitions the families, but no family belongs to one register. The RR witness is a multiple-choice repair and a regression test in the same afternoon. Option 4 confines the meeting to the synthesis plate. Yet every family, from the halving walk to the flood, is examined in both registers — that double service is what one census means.',
      },
      {
        q: 'At book scale, the probe ledger family reads 2.0 against 1.53 on the same fifteen keys. What does the census read from the pair?',
        options: [
          'The same keys and the same slots, two ledgers — the cluster linear probing builds is what the second hash’s stride breaks: Omkar’s five-probe wrap against no passenger paying more than three.',
          'A luckier draw of keys — double hashing’s fifteen happened to hash apart, and a different fifteen would restore the 2.0 average.',
          'A verdict on the structures: the pair retires the BST, since hashing’s ledgers beat the tree’s four probes at every workload and every key shape.',
          'A fixed law of linear probing: the 2.0 average cannot be moved by load factor, table size or tuning — the cluster is the arithmetic’s fate.',
          'The direct-address census itself: the 49,752-slot register priced at one probe each, with the two ledgers as its rounding error.',
        ],
        answer: 0,
        explain:
          'Option 0 is the ledger’s lesson. Thirty probes over fifteen inserts price 2.0. Twenty-three price about 1.53. The keys and the slots are the same. So the seven-probe difference is nothing but the cluster — the runs linear probing grows, which the second hash’s per-key stride refuses to walk through. Omkar’s five-probe wrap is the itemised bill on one side. The cap of three is on the other. Option 1 misreads the control. The keys are pinned and identical, so luck is not a variable the census allows. Option 2 overreaches. The pair compares two hashing disciplines, not hashing against the tree — and the worst-case hash walk is the list’s walk. Option 3 denies the rehash. The growth witness 7 → 31 exists precisely because the load factor is the knob the cluster turns. Option 4 confuses the family. The 49,752-slot waste is the direct-address witness the hash retires, not the open-addressing ledger. The stride, not the luck, is the lesson.',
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
            q: 'The founding crafts, named cold. (a) Name the chapter of origin of each founding family: the binary search walk, the address arithmetic, the pointer walks, the ring arithmetic, the expression conversions. (b) Name each family’s flagship witness. (c) Which two families share a chapter of origin, and which two chapters share the witness pair 45905 and 46546?',
            solution: [
              'Take the families in the census table’s order: the binary search walk, the address arithmetic, the pointer walks, the ring arithmetic, the expression conversions.',
              'So, the chapters of origin. The walk is chapter 1’s — the manifest’s halving. The arithmetic is chapter 2’s — the berth addresses and the grid. The pointer walks are chapter 3’s — the rake and its couplings. And both the ring arithmetic and the expression conversions are chapter 4’s — the queue and the stack, the two disciplines of one chapter.',
              'Now, the flagship witnesses: Kiran 47187 found at four probes with windows 15 → 7 → 3 → 1, beside the absent 46000’s gap; berth 37 at base + 144 with the dialects 168 against 194; the reversal M4-M3-M2-M1 with the insert’s two re-couplings against 67 shifts; the wrap (7 + 1) mod 8 = 0 with the false-full trap at front 2, rear 1; and the fares 104 and 64 read by the shunting yard.',
              'Check the shared chapter: the ring arithmetic and the expression conversions both open their homes in chapter 4 — the queue’s wrap and the stack’s grammar.',
              'Hence the shared witnesses: 45905 and 46546 — Indrayani and Jayant — ride chapter 1’s gap (the absent 46000 falls between them at rows 9 and 10) and chapter 5’s parting (the found and absent walks divide at 46546, with the null link hanging from 45905). One pair of bookings, two chapters, two certificates of the same absence.',
            ],
            answer:
              'Chapters 1, 2, 3, 4 and 4; the witnesses as pinned above; the ring arithmetic and the expression conversions share chapter 4, and chapters 1 and 5 share Indrayani 45905 and Jayant 46546 — the gap’s two ends and the tree’s parting pair.',
          },
          {
            q: 'The ladder, assigned cold. (a) Assign the book’s chapters to the four weeks. (b) Why do the trees hold a week of their own? (c) What does week 4 own that no earlier week can own?',
            solution: [
              'Take the ladder’s law first: each week takes the families where their dependencies live, and no week re-opens what an earlier week has not fenced.',
              'So, the assignment: week 1 the linear structures — chapters 2 to 4, opened by chapter 1’s binary search walk; week 2 the trees — chapters 5 and 6; week 3 the hash and the graph — chapters 7 and 8; week 4 the synthesis plate and the full trace census — chapter 9.',
              'Now, the trees’ week: the branching crafts are the book’s deepest cluster — the traversal censuses, the BST walks with their three-case delete, the rotations with their four cases and the 1.44 · log₂(n + 2) fence, the heapify traces with the sift — four families whose drills deserve a week’s spacing from the linear crafts they ride.',
              'Check the dependency: the heap’s array is chapter 2’s slab, and the level order walk is chapter 4’s queue — the trees’ week must follow the linear week, or the drills re-open chapters the reader has not revised.',
              'Hence week 4: the synthesis plate needs every family on the table at once — the choice table and the growth census of 9.1, this census’s twelve rows, and the doorstep of 9.3 — a whole-map pass no single-family week can imitate.',
            ],
            answer:
              'Week 1 chapters 2 to 4 opened by chapter 1’s walk; week 2 chapters 5 and 6; week 3 chapters 7 and 8; week 4 chapter 9. The trees hold a week for their four-family depth, and week 4 alone owns the whole map at once.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The drill ledger, walked. (a) For each of the twelve families, name the chapter of origin and the flagship witness. (b) State the fresh drills law, and apply it: a classmate plans week 4 as a full re-walk of all twelve flagship traces — correct the plan. (c) The PNR 47187 rides three rows of the ledger — name them.',
            solution: [
              'Take the ledger row by row: the binary search walk (ch. 1), the address arithmetic (ch. 2), the pointer walks (ch. 3), the ring arithmetic (ch. 4), the expression conversions (ch. 4), the traversal censuses (ch. 5), the BST walks (ch. 5), the rotations (ch. 5), the heapify traces (ch. 6), the hash censuses (ch. 7), the BFS / DFS orders (ch. 8), the union ledger (ch. 8).',
              'So, the witnesses in the same order: 47187 at four probes beside 46000’s gap; berth 37 at base + 144 beside the dialects 168 against 194; the reversal M4-M3-M2-M1 with its two re-couplings; the wrap (7 + 1) mod 8 = 0 with the false-full trap; the fares 104 and 64; the three orders on the twelve-node zone tree; the successor swap 45905; the RR witness 41207-43952-46546; the 7-swap build beside Kiran 91’s insert; m = 7 with the ledgers 2.0 against 1.53; the levels 1 + 3 + 4 = 8 beside the corridor; and the six merges plus one refused.',
              'Now, the law: the census names the family, pins its chapter and witness, and points at the drills that trained the hand — the review’s job is the map, not the re-walk.',
              'Check the correction: the classmate’s plan re-buys the walks the exercise sets already own. Week 4 should run the whole map at once — each family named, its witness named cold, its law re-derived in one step — with at most a drill’s worth of fresh practice per family. Never twelve full re-walks.',
              'Hence the three rows 47187 rides: chapter 1’s halving walk (the found probe), chapter 5’s BST walk (the found path 45264 → 47828 → 46546 → 47187), and chapter 7’s hash census (47187 = 7 × 6741, so slot 0, third in her chain) — one booking, three families, three chapters of origin.',
            ],
            answer:
              'The twelve rows as pinned; the law as stated, with week 4 re-censused rather than re-walked; and 47187 riding the halving walk, the BST walk and the division hash — three rows, one booking.',
            figures: [
              {
                caption:
                  'The drill ledger for this solution: twelve rows — one per trace family — each naming its chapter of origin, its flagship witness and the move the drill trained, from the halving walk of chapter 1 to the union ledger of chapter 8.',
                svg: ds92DrillLedgerSvg(),
              },
            ],
          },
          {
            q: 'Two ledgers, one cluster. (a) Re-derive linear probing’s average of 2.0 from its thirty probes. (b) Re-derive double hashing’s 1.53 from its twenty-three. (c) What exactly does the second hash break, and which witness names it on each side? (d) Where does the census put the waste this table retires, and the growth it buys?',
            solution: [
              'Take the ledger family’s control as chapter 7 pinned it: the same fifteen keys, the same table, two open-addressing disciplines.',
              'So, the linear ledger: thirty probes across the fifteen inserts give $30 / 15 = 2.0$ — and the itemised extreme is Omkar’s five-probe wrap past the table’s edge, the six-cluster’s bill.',
              'Now, the double-hashing ledger: twenty-three probes across the same fifteen give $23 / 15 \\approx 1.53$ — and the cap is the witness: no passenger pays more than three.',
              'Check what the stride breaks: the cluster — the runs of consecutive occupied cells that linear probing grows, and that the second hash’s per-key step refuses to walk through. The seven-probe difference between the ledgers is nothing else. And Omkar’s 5 against the cap of 3 names it on the two sides.',
              'Hence the frame: the waste this table retires is the direct-address register — 49,752 slots with 15 seated and 49,737 empty — and the growth it buys is the rehash 7 → 31 when the load climbs, the amortized line that keeps the verbs O(1) anyway.',
            ],
            answer:
              '30 / 15 = 2.0 with Omkar paying 5; 23 / 15 ≈ 1.53 with no bill over three; the second hash’s stride breaks the cluster; the retired waste is the 49,752-slot register, and the growth is the rehash 7 → 31.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The registers, side by side. (a) Write the GATE-register face of the RR witness. (b) Write the laboratory face of the same witness. (c) What does each face take for granted that the other supplies? (d) Why does the census insist both ride one body?',
            solution: [
              'Take the witness as chapter 5 pinned it: the chain 41207 → 43952 → 46546, BF −2 at the top, the straight right-right case.',
              'So, the GATE face: a before-and-after pair with five options — the repair is one left rotation at 41207, promoting 43952 to the root with 41207 at its left and 46546 at its right; height 1, every BF 0, and the census strip reads three nodes, two links re-directed, one head change, no data moved.',
              'Now, the laboratory face: the same witness as a build target — code the four cases, take the RR chain as the regression test, and assert the after-state: every balance factor zero and the head re-assigned in constant pointer work.',
              'Check the division of labour: the examination face takes the pointer mechanics for granted and tests recognition — which turn, which case; the laboratory face supplies exactly those mechanics and tests construction — the turn that runs. What one assumes, the other builds.',
              'Hence the one-body claim: the family does not change between the registers — a reader who can recognise the repair but not write it, or write it but not name its case, owns half a craft; the census maintains both halves because the examination and the bench both draw from it.',
            ],
            answer:
              'The GATE face: name the one-turn repair of the RR chain (41207-43952-46546, BF −2 to every BF 0, O(1) pointer work); the laboratory face: implement and regression-test the four cases; each face assumes what the other supplies — recognition against construction — and one census holds both.',
            figures: [
              {
                caption:
                  'The two registers for this solution: the GATE register’s five recognition faces — workload to structure, the next move of a trace, the orders a container can produce, the repair a witness needs, the ledger read — beside the laboratory register’s five construction faces, from building the ring to running the flood, on one census.',
                svg: ds92RegisterSvg(),
              },
            ],
          },
          {
            q: 'An examiner’s full census, GATE style. Five bare witnesses arrive with no names attached: (i) 104, (ii) (7 + 1) mod 8 = 0, (iii) 45905, (iv) the levels 1 + 3 + 4 = 8, (v) six merges plus one refused. Name each witness’s family and chapter of origin, and say in one step what it certifies. (vi) Which witness names a number the census counts twice, and why twice?',
            solution: [
              'Take the witnesses one at a time and read the family off the shape, not the digits. That is the transfer the register pays for.',
              'So, (i): 104 is a fare — the expression conversions of chapter 4. The infix (40 + 12) × 2 read by the shunting yard as 40 12 + 2 ×, and its partner fare 64 (from 40 + 12 × 2) is the same four tokens under a different grammar: precedence certified in digits.',
              'Now, (ii): the wrap is the ring arithmetic of chapter 4 — the rear at 7 lands at slot 0 — and its partner witness is the false-full trap at front 2, rear 1: the fence that keeps a bounded circle’s ends legible.',
              'So, (iii): 45905 is Indrayani — chapter 1’s manifest row 9, the left end of the absent 46000’s gap — and chapter 5’s successor, the right subtree’s leftmost, who takes the root’s seat when Harsh 45264 cancels. Now (iv): the levels are the BFS order of chapter 8 — the single source, the three one-hop stations, the four two-hop stations, 1 + 3 + 4 = 8, the whole network within two hops. And (v): the ledger is chapter 8’s union ledger — six merges carrying the components 8 → 2, with the refusal of Ambavane to Fagane certifying the cycle.',
              'Check (vi): 45905 is counted twice — the same PNR is the gap’s left end on the manifest and the delete’s stand-in on the tree — and its partner 46546 rides the same double duty: the gap’s right end and the parting node of the two search walks.',
              'Hence the census rule the examiner is drilling: identify the family first — a fare is a conversion, a wrap is a ring, a level sum is a frontier, a refusal is a union — and the digits then name themselves.',
            ],
            answer:
              '(i) the expression conversions, ch. 4; (ii) the ring arithmetic, ch. 4; (iii) the binary search walk’s absence proof, ch. 1, and the BST walk’s delete, ch. 5; (iv) the BFS order, ch. 8; (v) the union ledger, ch. 8; and 45905 — with 46546 — counts twice: the manifest’s gap and the tree’s parting and successor.',
          },
        ],
      },
    ],
  },
]


const lesson92: Lesson = {
  id: 'ds-craft-census',
  number: '9.2',
  title: 'The Craft Census',
  concepts: [
          'THE TRACE FAMILIES re-censed by family with their chapter of origin',
          'THE FRESH DRILLS LAW: the census names the family, the exercises drilled it',
          'THE WEEK PLAN: the four-week revision ladder',
          'The university-implementation register named alongside the GATE traces',
          'The two registers as one census: the multiple-choice face and the laboratory face',
  ],
  objectives: [
          'Census the founding crafts: the search walk, the address arithmetic, the pointer walks, the ring',
          'Census the branching crafts: the traversals, the BST walks, the rotations, the heapify traces',
          'Census the later crafts: the hash censuses, the probe ledgers, the BFS/DFS orders, the union ledger',
          'Walk the four-week revision ladder',
          'Read the two registers: the GATE traces and the implementation sets',
  ],
  prerequisites: ['ds-structure-map-costs'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks92a,
    ...blocks92b,
    ...blocks92c,
  ],
}
/* Seat 9.3 — “The Doorstep: Algorithms Rides the Structures”. Part A:
   the two body builders — ds93DoorstepSvg() (the hand-off plate: four
   rows, each a structure card on the left handing its ask across an
   arrow to its rider on the right — the heap to heapsort, the priority
   queue’s min form to Dijkstra, the union-find to Kruskal, the AVL’s
   craft to the red-black tree, with the no-duplication contract in the
   footer) and ds93HandoffsSvg() (the cross-shelf map: this book’s
   plate at the centre, the Algorithms book’s big door above it, the
   four named doors along the bottom — Discrete Mathematics, Database
   Management Systems, Operating Systems, CS:APP — every arrow a
   hand-off) — plus the FIRST third of the lesson: the opening (9.2’s
   door opened, the five-stop plan, the standing state), what riding
   means and the no-duplication contract, and the riders named one by
   one — heapsort read as chapter six’s serves, Dijkstra’s frontier,
   Kruskal’s refusal, the red-black cousin — with the terms, the
   riders’ census table and Illustration 1 (heapsort’s receipt on the
   ten-name register: 7 build swaps + at most 16 sift swaps). */

/* ------------------------------------------------------------------ */
/* THE DOORSTEP PLATE — four hand-offs drawn as four rows: the         */
/* structure card on the left (its chapter chip, its own shipped      */
/* witnesses), the ask carried across the arrow in the middle, and    */
/* the rider card on the right (the Algorithms book’s family, the     */
/* ask’s shape spelled out). Row one: the heap to heapsort. Row two:  */
/* the priority queue’s min form to Dijkstra. Row three: the           */
/* union-find to Kruskal. Row four: the AVL’s craft to the red-black   */
/* tree. The footer carries the shelf’s no-duplication contract.      */
/* ------------------------------------------------------------------ */
function ds93DoorstepSvg(): string {
  const rows: {
    chip: string; color: string; lines: string[]
    ask: string[]
    rider: string; riderLines: string[]
  }[] = [
    {
      chip: 'CH. 6 — THE HEAP', color: '#d97706',
      lines: [
        'the build: 7 swaps, bottom-up, i from ⌊10/2⌋ = 5',
        'the serve: Indrayani 96 read once at the root,',
        'Jayant 26 sifted down in 2 swaps — height 3',
      ],
      ask: ['the ask:', 'serve the max,', 'again and again'],
      rider: 'HEAPSORT',
      riderLines: [
        'the build once — the 7 swaps — then serve after serve:',
        'each serve reads the root and sifts the last leaf down',
        'the shrinking height; the served maxima land at the tail —',
        'the register read ascending: Esha 8 first, Indrayani 96 last.',
      ],
    },
    {
      chip: 'CH. 6 — THE PRIORITY QUEUE, MIN FORM', color: '#059669',
      lines: [
        'extract-min: the smallest at the root, one read',
        'decrease-key: Harsh re-scored 92 — 2 swaps up',
        'the same ⌊i/2⌋ arithmetic, comparison flipped',
      ],
      ask: ['the ask:', 'the nearest station', 'of the frontier first,', 're-scored live'],
      rider: 'DIJKSTRA’S SHORTEST PATH',
      riderLines: [
        'the frontier served nearest-first — chapter eight’s level',
        'census with the FIFO discipline flipped to distance: the',
        'whole network within two hops of the source, served in',
        'order of the desk’s own shortest path, every distance final.',
      ],
    },
    {
      chip: 'CH. 8 — THE UNION-FIND', color: '#7c3aed',
      lines: [
        'the flood ledger: 6 merges + 1 refused',
        'same root = already connected: refuse it',
        'components 8 → 2, named find by find',
      ],
      ask: ['the ask:', 'does this track', 'close a cycle?'],
      rider: 'KRUSKAL’S MINIMUM SPANNING TREE',
      riderLines: [
        'the tracks sorted by weight, then fed to the unions —',
        'every merge extends the spanning forest, every refusal',
        'dodges a cycle the tree must not carry: the ring’s closing',
        'track refused last, exactly as the flood register saw it.',
      ],
    },
    {
      chip: 'CH. 5 — THE AVL’S CRAFT', color: '#2563eb',
      lines: [
        'the RR rotation 41207-43952-46546',
        'one rotation, three pointer writes — O(1)',
        'the spine’s 14 held at 4, under 1.44 · log₂ 16',
      ],
      ask: ['the ask:', 'logarithmic walks,', 'whatever arrives'],
      rider: 'THE RED-BLACK TREE',
      riderLines: [
        'the AVL’s cousin in the exam register — balance kept by a',
        'colour discipline rather than a height census, the same',
        'rotations underneath, the same O(log n) promise on every',
        'verb — its own analysis lives one door down the shelf.',
      ],
    },
  ]

  let body = ''
  rows.forEach((r, i) => {
    const y0 = 66 + i * 118
    body +=
      '<rect x="16" y="' + y0 + '" width="300" height="104" rx="7" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<rect x="24" y="' + (y0 + 7) + '" width="284" height="24" rx="5" fill="' + r.color + '"/>' +
      '<text x="166" y="' + (y0 + 24) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + r.chip + '</text>'
    r.lines.forEach((t, j) => {
      body += '<text x="28" y="' + (y0 + 50 + j * 18) + '" font-size="12" fill="#334155">' + t + '</text>'
    })
    r.ask.forEach((t, j) => {
      body += '<text x="391" y="' + (y0 + 26 + j * 14) + '" text-anchor="middle" font-size="12" fill="#64748b">' + t + '</text>'
    })
    body +=
      '<line x1="336" y1="' + (y0 + 84) + '" x2="444" y2="' + (y0 + 84) + '" stroke="#64748b" stroke-width="1.8"/>' +
      '<polygon points="452,' + (y0 + 84) + ' 442,' + (y0 + 79) + ' 442,' + (y0 + 89) + '" fill="#64748b"/>' +
      '<rect x="466" y="' + y0 + '" width="518" height="104" rx="7" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>' +
      '<rect x="474" y="' + (y0 + 7) + '" width="502" height="24" rx="5" fill="#2563eb"/>' +
      '<text x="725" y="' + (y0 + 24) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + r.rider + '</text>'
    r.riderLines.forEach((t, j) => {
      body += '<text x="478" y="' + (y0 + 48 + j * 16) + '" font-size="12" fill="#334155">' + t + '</text>'
    })
  })

  const footer =
    '<rect x="16" y="542" width="968" height="58" rx="7" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="566" font-size="12.5" font-weight="700" fill="#1e293b">THE CONTRACT — cross-referenced, never duplicated</text>' +
    '<text x="32" y="586" font-size="12" fill="#334155">this book owns the machinery and its prices; the Algorithms book owns the riders and their analyses; the doorstep names the hand-off.</text>'

  return (
    '<svg viewBox="0 0 1000 616" role="img" aria-label="The doorstep plate: four hand-off rows, each a structure card on the left handing its ask across an arrow to its rider card on the right. The heap of chapter six hands heapsort the ask to serve the maximum again and again — the build of seven swaps, the serve of one root read plus a two-swap sift. The priority queue in its min form hands Dijkstra the ask to serve the nearest frontier station first, re-scored as shortcuts land. The union-find of chapter eight hands Kruskal the ask to refuse any track that would close a cycle — six merges and one refusal on the flood register. The AVL craft of chapter five hands the red-black tree the ask to keep every walk logarithmic whatever arrives. The footer names the contract: cross-referenced, never duplicated." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The doorstep — the structures hand off to their riders</text>' +
    '<text x="16" y="47" font-size="12" fill="#64748b">each row: the structure this book built, the ask its rider makes of it, and the Algorithms book’s family that makes it</text>' +
    body +
    footer +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE CROSS-SHELF MAP — the doorstep is five doors, not one. This    */
/* book’s plate sits at the centre; the Algorithms book’s door stands */
/* above it (the riders); the four named doors stand along the bottom */
/* — Discrete Mathematics (the graph theory and the logarithm         */
/* algebra), Database Management Systems (the B+ tree on disk),       */
/* Operating Systems (the scheduler riding the priority queue), and   */
/* CS:APP (the machine’s memory view). Every arrow is a hand-off at   */
/* a named door — the footer states the law.                          */
/* ------------------------------------------------------------------ */
function ds93HandoffsSvg(): string {
  const topDoor =
    '<rect x="170" y="62" width="660" height="126" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>' +
    '<rect x="186" y="76" width="628" height="24" rx="5" fill="#2563eb"/>' +
    '<text x="500" y="93" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">THE ALGORITHMS BOOK — THE DOORSTEP ITSELF</text>' +
    '<text x="186" y="120" font-size="12" fill="#334155">the families that RIDE the structures — cross-referenced, never duplicated:</text>' +
    '<text x="186" y="139" font-size="12" fill="#334155">heapsort on the heap · Dijkstra’s shortest path on the priority queue’s min form</text>' +
    '<text x="186" y="158" font-size="12" fill="#334155">Kruskal’s minimum spanning tree on the union-find · the red-black tree beside the AVL</text>' +
    '<text x="186" y="176" font-size="12" fill="#64748b">the biggest door: every rider this lesson names is this book’s nearest neighbour</text>'

  const centre =
    '<rect x="330" y="226" width="340" height="128" rx="8" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.5"/>' +
    '<rect x="342" y="238" width="316" height="24" rx="5" fill="#1e293b"/>' +
    '<text x="500" y="255" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">THIS BOOK — DATA STRUCTURES</text>' +
    '<text x="346" y="282" font-size="12" fill="#334155">nine chapters · forty lessons</text>' +
    '<text x="346" y="300" font-size="12" fill="#334155">the machinery built, priced and drilled</text>' +
    '<text x="346" y="318" font-size="12" fill="#334155">the doorstep: every arrow on this map</text>' +
    '<text x="346" y="336" font-size="12" fill="#334155">is a hand-off at a named door</text>'

  const upArrow =
    '<line x1="500" y1="226" x2="500" y2="196" stroke="#64748b" stroke-width="1.8"/>' +
    '<polygon points="500,188 495,198 505,198" fill="#64748b"/>'

  const fan = (() => {
    const pts: { x1: number; y1: number; x2: number; y2: number }[] = [
      { x1: 368, y1: 354, x2: 134, y2: 428 },
      { x1: 420, y1: 354, x2: 378, y2: 428 },
      { x1: 580, y1: 354, x2: 622, y2: 428 },
      { x1: 632, y1: 354, x2: 866, y2: 428 },
    ]
    let s = ''
    pts.forEach((p) => {
      s +=
        '<line x1="' + p.x1 + '" y1="' + p.y1 + '" x2="' + p.x2 + '" y2="' + p.y2 + '" stroke="#64748b" stroke-width="1.8"/>' +
        '<polygon points="' + p.x2 + ',' + (p.y2 - 4) + ' ' + (p.x2 - 6) + ',' + (p.y2 + 6) + ' ' + (p.x2 + 6) + ',' + (p.y2 + 6) + '" fill="#64748b"/>'
    })
    return s
  })()

  const cards: { x: number; chip: string; color: string; owns: string; lines: string[] }[] = [
    {
      x: 18, chip: 'DISCRETE MATHEMATICS', color: '#7c3aed',
      owns: 'owns: graph theory · log laws',
      lines: [
        'the handshake 22 = 2E · the walk',
        'theorems · the register’s laws',
        'the log laws — ⌈log₂ 15⌉ = 4,',
        '⌈log₂ 60⌉ = 6, the 1.44 line,',
        'the floors and the ceilings',
      ],
    },
    {
      x: 262, chip: 'DATABASE MGMT SYSTEMS', color: '#059669',
      owns: 'owns: the B+ tree on disk',
      lines: [
        'the reservation archive:',
        '1,000,000 bookings at height 3',
        '(degree 100), against the',
        'binary tree’s ≈ 20 disk reads',
        'the leaf chain for range walks',
      ],
    },
    {
      x: 506, chip: 'OPERATING SYSTEMS', color: '#d97706',
      owns: 'owns: the process scheduler',
      lines: [
        'the priority queue’s min form —',
        'the deadlines served at the root,',
        'the same verbs chapter six built',
        'for the medical desk, carried to',
        'the process table verbatim',
      ],
    },
    {
      x: 750, chip: 'CS:APP — THE MACHINE', color: '#2563eb',
      owns: 'owns: the machine’s memory',
      lines: [
        'base + 144 is a real address on',
        'a real slab · the stride · the',
        'caches · the couplings are',
        'pointers in the machine’s own',
        'memory, and the ring is a buffer',
      ],
    },
  ]

  let cardStr = ''
  cards.forEach((c) => {
    cardStr +=
      '<rect x="' + c.x + '" y="432" width="232" height="172" rx="8" fill="#e2e8f0" stroke="' + c.color + '" stroke-width="2"/>' +
      '<rect x="' + (c.x + 8) + '" y="444" width="216" height="22" rx="5" fill="' + c.color + '"/>' +
      '<text x="' + (c.x + 116) + '" y="460" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + c.chip + '</text>' +
      '<text x="' + (c.x + 12) + '" y="488" font-size="12" font-weight="700" fill="#1e293b">' + c.owns + '</text>'
    c.lines.forEach((t, j) => {
      cardStr += '<text x="' + (c.x + 12) + '" y="' + (508 + j * 18) + '" font-size="12" fill="#334155">' + t + '</text>'
    })
  })

  const footer =
    '<rect x="16" y="620" width="968" height="44" rx="7" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="638" font-size="12.5" font-weight="700" fill="#1e293b">THE HAND-OFF LAW — every cross-reference ends at a named door</text>' +
    '<text x="32" y="656" font-size="12" fill="#334155">the machinery stays here; the ride’s analysis lives at its door — cross-referenced, never duplicated.</text>'

  return (
    '<svg viewBox="0 0 1000 676" role="img" aria-label="The cross-shelf hand-off map: this book’s plate stands at the centre — nine chapters, forty lessons, the machinery built, priced and drilled. Above it, the big door of the Algorithms book carries the riders: heapsort, Dijkstra’s shortest path, Kruskal’s minimum spanning tree and the red-black tree. Along the bottom stand the four named doors: Discrete Mathematics owns the graph theory and the logarithm algebra; Database Management Systems owns the B plus tree on disk, the million-booking archive at height three; Operating Systems owns the scheduler that rides the priority queue; and CS:APP owns the machine’s memory view. Five arrows run from the centre plate to the five doors, and the footer states the hand-off law: every cross-reference ends at a named door." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The cross-shelf hand-offs — five doors, one doorstep</text>' +
    '<text x="16" y="47" font-size="12" fill="#64748b">the shelf’s contract: this book owns the machinery; each neighbour owns its own subject — and every arrow names its door</text>' +
    topDoor +
    centre +
    upArrow +
    fan +
    cardStr +
    footer +
    '</svg>'
  )
}

export const blocks93a: Block[] = [
  {
    kind: 'para',
    text: 'Lesson 9.2 ended with a pointer. The craft census had counted its twelve trace families. It had drawn its week plan. It had named its two registers. And then, instead of a summary, it named a door. Behind that door stand the riders. The heap is there, and heapsort will lay it sideways. The priority queue is there, and Dijkstra’s shortest path will serve it frontier by frontier. The union-find is there, and Kruskal’s minimum spanning tree will refuse cycles with it. And the red-black tree is there, carrying the AVL’s balance law into the examination register under its own name. Those families belong to the Algorithms book, the census said. And the doorstep’s whole business is the hand-off. This lesson is that doorstep. Nothing new is built here. Nothing new is priced either. The synthesis law holds to the last page, and every number this lesson prints is a number an earlier chapter already pinned. So what is new? A point of view. The same witnesses the chapters shipped, read one last time — as receipts for the riders that will mount them.',
  },
  {
    kind: 'para',
    text: 'The plan runs in five stops. Count them on one hand. First, the doorstep itself. The riders get named one by one — heapsort, the array sorts, Dijkstra’s shortest path, Kruskal’s minimum spanning tree, the red-black tree. Each rider shrinks to two things: the structure it rides, and the ask it makes of that structure. The book’s own witnesses stand as the receipt. Second, the cross-shelf hand-offs. The Algorithms book is the biggest door. But it is not the only one. Four more doors stand open on the shelf. Discrete Mathematics owns the graph theory and the logarithm algebra. Database Management Systems owns the B+ tree on disk. Operating Systems owns the scheduler that rides the priority queue. And CS:APP owns the machine’s memory view. Third, the engineering census. Structure choice is the engineer’s first decision, and the book’s nine-chapter arc can be recited as one sentence. The doorstep is that sentence’s last clause. Fourth, the examination’s own reading. The door-step family — “which structure does algorithm X ride?” — is the register’s quietest and most reliable member. Fifth, the close. The book’s arc ends where it always had to end: at an open door.',
  },
  {
    kind: 'para',
    text: 'Set the standing state, one last time. The world is the Amba Valley Railway, and every witness this lesson calls was shipped in that world. Remember them? The morning waitlist of ten names: chapter six heapified it in exactly 7 swaps, served its root Indrayani 96 with one read, and re-seated Jayant 26 in 2 swaps. The maintenance map of eight stations and eleven tracks: its breadth-first frontier fell into levels 1 / 3 / 4, and its flood ledger read 6 merges and 1 refused union. The roster of fifteen PNRs: it built a spine of height 14 sorted, a perfect 3 median-first, and an AVL-held 4. The coach of seventy-two berths: berth 37 answered at base + 144, and a mid-coach insert cost 67 shifts. The ring that wrapped (7 + 1) mod 8 = 0. And the fare desk that priced 104 and 64 on the stack. The railway does not change in this lesson either. It simply turns its witnesses around, like tools in a roll. That way the examiner — and the engineer — can see which handle each rider grips.',
  },

  { kind: 'heading', text: 'The door stands open — what riding a structure means' },

  {
    kind: 'para',
    text: 'Here is the lesson’s first new word. An algorithm **rides** a structure when its inner loop is the structure’s own verb. Picture a rider on a horse. The rider picks the way. The horse does the walking. The algorithm contributes the policy — which passenger to serve next, which track to consider, which key to promote — and the structure contributes the machinery that makes the policy cheap. Heapsort’s inner loop is the heap’s serve: read the root, promote the last leaf, sift down. Dijkstra’s inner loop is the priority queue’s extract-min, with an occasional decrease-key when a shorter way into a frontier station turns up. Kruskal’s inner loop is the union-find’s union, one track at a time, with the refusal doing the cycle-detection work for free. Do you see the pattern? In each case the rider names a verb. And the verb already has a price this book pinned. That is why the doorstep is the right closing image for a structures book. The machinery was never the destination. Every verb the riders ask for is a verb an earlier chapter already priced, witnessed and drilled. Hold onto that sentence. Every rider below gets read this way.',
  },
  {
    kind: 'para',
    text: 'And here is a happy secret. The riders were visible in miniature all along. Why? Because the railway’s own desks were small algorithms themselves. The fare desk of chapter four rode the stack. Its evaluation walk pushed 40, pushed 12, popped them into 52, and pushed the fare 104. That IS an algorithm — the oldest one in computing — running on a structure this book built. The parcels walk of chapter eight rode the queue. The breadth-first frontier with its level census 1 / 3 / 4 is a complete algorithm, and its entire engine is a FIFO ring. The medical desk of chapter six rode the heap before anyone called it that. “Serve the most urgent patient first” is a full specification. The waitlist of chapter four confessed it could only honour that by scanning all 10 candidates every serve. Then chapter six’s yard law put the urgent one at the root and cut the serve to one read plus 2 swaps. So the rider idea is not a new chapter of content. It is the book’s own story, told from the far side of the door.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'A rider is a workload profile wearing an algorithm’s name',
    text: 'Strip away the famous names, and what is left? Every named algorithm reduces, at the doorstep, to a workload profile — a list of verbs with frequencies. And a workload profile is exactly what the choice table of lesson 9.1 consumes. Ask each rider what it wants. Dijkstra asks: extract-min many times, decrease-key now and then, membership at the frontier. Kruskal asks: union and find over a sorted stream. Heapsort asks: build once, then serve n − 1 times. The red-black tree asks: search, insert and delete with a logarithmic guarantee, whatever the arrival order. Read this way, “which structure does algorithm X ride?” stops being memorisation. It becomes table lookup — the same table the engineer consults. And that is why the exam family and the engineering census are one family seen twice. You will meet the question twice below, and you will answer it the same way both times.',
  },
  {
    kind: 'para',
    text: 'One law governs everything this lesson does, and it is the shelf’s own: the **no-duplication contract**. What does it say? Each book owns its own subject, and no book repeats a neighbour’s. The Algorithms book owns the riders. Their correctness proofs, their growth analyses, their trade-offs against rival rides — all of that lives there. This book owns the machinery and its prices. When this lesson says heapsort, it says what chapter six already shipped — the build and the serve — and points at the Algorithms door for the sort’s own analysis. It does not rebuild the ride. Why not? Because duplicating a neighbour’s subject forks the truth across the shelf, and a forked truth drifts. The contract has a promise for you, the reader, too. When you step through any of these doors, you are assumed to own this book’s machinery. So the doorstep is not a farewell. It is a list of prerequisites, read aloud.',
  },

  { kind: 'heading', text: 'The riders, one by one — heapsort, Dijkstra, Kruskal, the red-black' },

  {
    kind: 'para',
    text: 'The first rider is **heapsort**, and it is the heap laid sideways — the one rider whose whole body is visible in this book. Its first loop is chapter six’s bottom-up build, word for word: i from ⌊n/2⌋ = 5 down to 1 over the ten-name register, exactly 7 swaps, Indrayani 96 arriving at the root. Its second loop is chapter six’s serve, repeated. Read the root — one read; the maximum is always at the root by the yard law. Swap the last leaf into the empty seat. Shrink the heap by one. Then sift down through at most the height. On the shipped witness that serve cost 2 swaps, with Jayant 26 sinking past Kiran 91 and Bhaskar 87. On any serve it costs at most the height ⌊log₂ 10⌋ = 3, and never the crowd. Serve after serve, the maxima land at the tail of the array — the served passenger takes the highest empty seat. When the loop ends, the register reads ascending from the head. And here is the lovely part. No second slab is bought. The complete tree of chapter five’s array representation — node i’s parent at ⌊i/2⌋, children at 2i and 2i + 1 — means the heap lives inside the very array being sorted. The 67-shift ripple that a mid-coach insert pays on the slab is never paid at all.',
  },
  {
    kind: 'figure',
    caption: 'The doorstep plate: four hand-off rows, one for each rider. The heap — the 7-swap build, the serve of one root read plus a 2-swap sift — hands heapsort the ask “serve the max, again and again”. The priority queue in its min form — extract-min at the root, decrease-key as Harsh’s 2-swap promotion — hands Dijkstra the frontier served nearest-first. The union-find — the flood’s 6 merges + 1 refused — hands Kruskal the cycle test. The AVL’s craft — the RR rotation’s three writes — hands the red-black tree the logarithmic guarantee. The footer names the contract: cross-referenced, never duplicated.',
    svg: ds93DoorstepSvg(),
  },
  {
    kind: 'algorithm',
    title: 'HEAPSORT — chapter six’s verbs, read as one loop',
    lines: [
      { code: 'HEAPSORT(A):', note: 'A carries n scores in the heap’s own array — no second slab is bought.' },
      { code: '  BUILD-HEAP(A)', note: 'the bottom-up build of 6.2 — 7 swaps on the ten-name register, i from ⌊n/2⌋ down to 1.' },
      { code: '  for i ← n down to 2:', note: 'the serve loop: n − 1 serves, the last passenger landing free in the one seat left.' },
      { code: '    swap A[1] ↔ A[i]', note: 'the served maximum lands at the tail — the register grows ascending from the end.' },
      { code: '    SIFT-DOWN(A, 1, i − 1)', note: 'the last leaf sifted down the shrinking height — 6.3’s serve, nothing more.' },
    ],
    note: 'Every line is a chapter six verb under a new name: the build once, the serve repeated. The sort rides the heap; the heap never notices.',
  },
  {
    kind: 'para',
    text: 'The second rider is **Dijkstra’s shortest path**, and it rides the priority queue in its min form. What is the min form? The dialect chapter six named honestly when it built the waitlist: the same ⌊i/2⌋ machinery with the comparison flipped — the smallest at the root instead of the largest, deadlines instead of urgencies. The ride’s shape is chapter eight’s breadth-first walk with one discipline changed. Where the frontier queue served whichever station arrived first — the FIFO ring, from which the level census 1 / 3 / 4 fell out — Dijkstra’s frontier serves the *nearest* station first. Extract-min hands the desk the station whose distance is final. Then its neighbours are relaxed. And a station whose just-found way in is shorter than the one recorded is re-scored. That is decrease-key — the verb chapter six witnessed when Harsh was re-scored 92 and rose through the yard in 2 swaps. Serve, relax, re-score, serve again. Every station is served exactly once, its distance final at service. And the whole network sits within two hops of the source on the maintenance map — so the entire valley is priced in a handful of serves.',
  },
  {
    kind: 'para',
    text: 'The third rider is **Kruskal’s minimum spanning tree**, and its receipt is the flood ledger of lesson 8.4 — almost line for line. Kruskal sorts the tracks by weight. Then it feeds them to a union-find in weight order. Every merging union extends the spanning forest. And every refused union — same root at both ends, already connected — refuses exactly the track that would close a cycle the tree must not carry. Now read the flood register with the weights left unnamed. Seven surviving tracks. Six merges. And one REFUSED: Ambavane–Fagane, the ring’s closing track, whose two ends the other four ring tracks had already connected. That ledger IS Kruskal’s inner loop on the maintenance map. Lesson 8.4 said so at its close. This lesson only adds the rider’s name. The engineering moral travels with it: the union-find’s refusal is cycle detection bought at the cost of two finds. And the flood’s after-state — two components, the East pair and the six — is what a spanning forest looks like in the middle of a build. Weigh the tracks, and the ledger becomes the tree.',
  },
  {
    kind: 'para',
    text: 'The fourth rider is the **red-black tree**, and it is the AVL’s cousin rather than the AVL itself. Two balanced trees live in the examination register, and lesson 5.4 named the second one at its close. Its balance is kept not by a height census at every node, but by a colour discipline — the same rotations underneath, the same logarithmic promise on every verb. The craft the two trees share is this book’s own. The RR witness 41207-43952-46546 is one rotation, three pointer writes — the same move a red-black rebalance rides. And the height the AVL held on the sorted fifteen is the same height class the cousin guarantees. What differs is the analysis: why does the discipline hold the height logarithmic? That analysis is the Algorithms book’s subject under the shelf’s contract. This book’s job — and this lesson’s — is the hand-off. Through the door, the reader carries the rotation craft, the balance-factor census, and the O(1) rotation law. The proofs wait on the other side.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'riding', def: 'When an algorithm’s inner loop is the structure’s own verb, the algorithm rides that structure. The algorithm brings the policy — which one, and when. The structure brings the machinery and the price. Heapsort rides the serve. Dijkstra rides extract-min. Kruskal rides the union.' },
      { term: 'heapsort', def: 'The sorting ride that lays the heap sideways. Build the max-heap once — chapter six’s bottom-up build, 7 swaps on the ten-name register. Then serve n − 1 times, each serve one sift down the shrinking height. The served maxima land at the tail, and the register ends ascending. It is in-place: the heap lives in the array’s own cells.' },
      { term: 'Dijkstra’s shortest path', def: 'The single-source shortest-path ride. The frontier of not-yet-final stations is held in a priority queue in its min form and served nearest-first (extract-min). When a shorter way into a frontier station appears, the station is re-scored (decrease-key). It is chapter six’s queue with the comparison flipped, serving chapter eight’s frontier.' },
      { term: 'Kruskal’s minimum spanning tree', def: 'The MST ride that sorts the tracks by weight and feeds them to a union-find. Every merge extends the spanning forest. Every refusal refuses a cycle-closing track. The flood ledger — 6 merges, 1 refused — is this very loop on the maintenance map, with the weights unnamed.' },
      { term: 'the red-black tree', def: 'The examination register’s other balanced tree — the AVL’s cousin. Balance is kept by a colour discipline over the same O(1) rotations, and every verb stays logarithmic whatever the arrival. Its analysis is the Algorithms book’s subject; the rotation craft is chapter five’s.' },
      { term: 'the no-duplication contract', def: 'The shelf’s law: each book owns its own subject. A neighbour’s subject is cross-referenced at a named door, never duplicated. This book owns the structures and their prices. The Algorithms book owns the riders’ analyses. Discrete Mathematics, DBMS, Operating Systems and CS:APP own their own doors in turn.' },
      { term: 'the door-step family', def: 'The examination register’s quietest member: “which structure does algorithm X ride?” Pure census, no trace. It transfers perfectly because it never asks for a number the book has not pinned. Own the census, and the family answers itself.' },
    ],
  },
  {
    kind: 'table',
    caption: 'The riders’ census — the doorstep’s own table. Every rider shrinks to three things: a structure, an ask, and a receipt this book already shipped. Nothing in the right-hand column was invented for this lesson.',
    head: ['The rider', 'The structure it rides', 'Built in', 'The ask', 'This book’s receipt'],
    rows: [
      ['heapsort', 'the binary heap, max form', 'ch. 6', 'build once, then serve n − 1 times', 'the 7-swap build · the serve’s one read plus the 2-swap sift'],
      ['the array sorts', 'the array’s own slab', 'ch. 2', 'in-place reads, writes and shifts', 'insertion sort IS the 67-shift ripple · binary insertion rides the halving walk’s 4 probes'],
      ['Dijkstra’s shortest path', 'the priority queue, min form', 'ch. 6', 'extract-min on the frontier, decrease-key live', 'the root’s one read · Harsh re-scored 92 in 2 swaps · the frontier census 1 / 3 / 4'],
      ['Kruskal’s MST', 'the union-find', 'ch. 8', 'unions on weight-sorted tracks, refusals on same-root', 'the flood’s 6 merges + 1 refused — the ring’s closing track'],
      ['the red-black tree', 'the balanced-tree craft', 'ch. 5', 'logarithmic verbs, whatever arrives', 'the RR rotation’s three writes · the AVL’s height-4 build under 1.44 · log₂ 16 ≈ 5.75'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. Heapsort’s receipt on the ten-name register',
    steps: [
      'Take the morning list chapter six heapified. It reads: Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26. The bottom-up build ran i from ⌊10/2⌋ = 5 down to 1, and took exactly 7 swaps.',
      'So, heapsort’s first loop is that build, paid in full: 7 swaps. The register is now a max-heap with Indrayani 96 at the root — the medical emergency seat where the yard law keeps her.',
      'Now, the serve loop. Nine serves, each reading the root — 96 first, then 87, then 74, and so on — then sifting the promoted last leaf down through at most the current height. The heights fall as the heap drains. A 9-station tree has height 3. Then 8 is 3. Then 7, 6, 5, 4 are 2. Then 3 and 2 are 1. And the tenth passenger — Esha 8, the smallest of the ten — lands free in the one seat left. No sift at all.',
      'Check the bound: 3 + 3 + 2 + 2 + 2 + 2 + 1 + 1 + 0 = 16 sift swaps at most, on top of the build’s 7. That is at most 23 swaps on the whole register. Every swap touches only what the height asks. The crowd of ten is never scanned once.',
      'Hence the landing. The served maxima fill the tail first — 96 at seat 10, 87 at seat 9 — until the register reads ascending from the head: Esha 8, Chinmay 19, Jayant 26, Harsh 31, Anaya 42, Farid 53, Divya 65, Gauri 74, Bhaskar 87, Indrayani 96. The sort is chapter six’s two verbs and nothing else: build once, serve n − 1 times.',
    ],
    answer: 'The build’s 7 swaps plus at most 16 sift swaps — at most 23 on the ten-name register — land the register ascending: 8, 19, 26, 31, 42, 53, 65, 74, 87, 96. Every number in the receipt is chapter six’s own.',
  },
]

/* Seat 9.3 — “The Doorstep: Algorithms Rides the Structures”. Part B:
   the MIDDLE third: the cross-shelf hand-offs (the four named doors
   re-cited with their shipped witnesses — Discrete Mathematics owns
   the graph theory and the logarithm algebra, DBMS owns the B+ on
   disk, Operating Systems owns the scheduler riding the priority
   queue, CS:APP owns the machine’s memory view — with the hand-off
   map figure and Illustration 2, the logarithm door worked through
   its three shipped ceilings), then THE ENGINEERING CENSUS (the
   nine-chapter arc recited as one sentence, unfolded station by
   station with the flagship witnesses, the census table, and
   Illustration 3 — one workload walked the whole ladder from
   chapter one’s scan to the scheduler that inherits the heap). */

export const blocks93b: Block[] = [
  { kind: 'heading', text: 'The cross-shelf hand-offs — every cross-reference ends at a named door' },

  {
    kind: 'para',
    text: 'The Algorithms book is the doorstep’s biggest door. But it is not the only one, and a reader who only learns one door learns a distorted shelf. This book has been making cross-references since chapter one, and the closing chapter owes them a census of their own. Five doors stand open around the machinery. Each has a subject. Each has a contract. Each has a list of what the reader carries through it. The etiquette is the same at every door, and it is worth stating once as law. A lazy textbook says “this is beyond our scope.” It leaves the reader facing a wall. A shelf under the no-duplication contract says something kinder: “this is the next door’s subject — here is its name, and here is what you already own that it needs.” And the wall becomes a corridor. Every cross-reference this book has ever made ends at a named door. This section names all of them.',
  },
  {
    kind: 'para',
    text: 'The first named door is **Discrete Mathematics**, and it owns two subjects this book leaned on from the first chapter to the last. The first is the graph theory. The handshake law that chapter eight used to check the register — the degree census summing to 22 = 2E, every track sighted at both its ends — is a theorem about graphs. Its proof, its siblings and its register of named shapes (paths, cycles, trees, the planarity questions) live next door. The second is the logarithm algebra. Every log this book printed was purchased on Discrete Mathematics’ account. The search law ⌈log₂ 15⌉ = 4 — Kiran 47187 found at four probes, the windows halving 15 → 7 → 3 → 1 — is a ceiling computation. The chapter-one census ⌈log₂ 60⌉ = 6, exact and never about, is the same algebra at another size. So is the AVL bound 1.44 · log₂(n + 2) ≈ 5.75 at n = 15. So is the perfect tree’s 15 = 2⁴ − 1 nodes at height 3. So is the archive’s ⌈log₂ 1,000,001⌉ ≈ 20. One algebra, three chapters, one door. This book used the laws honestly. The laws’ own proofs are the neighbour’s subject.',
  },
  {
    kind: 'para',
    text: 'The second named door is **Database Management Systems**, and it owns the B+ tree on disk — the structure chapter five built as its external lesson and then, by contract, declined to analyse further. The witness is worth one more reading. It is the clearest example in the whole book of a structure’s shape being decided by its machine. The reservation archive holds 1,000,000 bookings. A binary tree over it would stand ⌈log₂ 1,000,001⌉ ≈ 20 levels tall, and on disk that is ≈ 20 reads to find one booking. Why so slow? Disk reads blocks, and every pointer hop is a block. The B-tree’s answer is fan-out. A 100-way node holds a hundred keys. The height collapses to 3 (100³ = 1,000,000), and any booking answers in three reads. The B+ variant goes further: it puts all the data in the leaves and links the leaf chain, so the fare-archive’s between-dates query walks the chain once. The structure and its prices are this book’s. The index’s life under load — the page splits, the insertion patterns, the query planner that chooses the index — is DBMS’ subject, one door down.',
  },
  {
    kind: 'para',
    text: 'The third named door is **Operating Systems**, and it owns the scheduler that rides the priority queue. Chapter six built the min form and named its register honestly: deadlines served at the root — the same ⌊i/2⌋ machinery with the comparison flipped, the nearest instead of the most urgent. The scheduler is that dialect’s biggest customer. Picture a process table where each process carries a priority. The running question is always “who is served next?” That is extract-min — exactly the verb the medical desk performed when it served Indrayani 96 in one read and re-seated Jayant 26 in 2 swaps. The scheduling policies themselves belong to Operating Systems: which priority scheme, starvation and aging, the fair-share questions. The machinery under the policy is chapter six’s, unchanged. So when the OS book says “the ready queue is implemented as a priority queue,” this book has already shipped the receipt.',
  },
  {
    kind: 'para',
    text: 'The fourth named door is **CS:APP**, the machine’s own ground, and it owns the memory view underneath every structure this book named abstractly. Berth 37 at base + 144 is not a metaphor. It is a machine address: four bytes at an offset of 144 from a base register, fetched by one multiply and one add. And the machine has its own questions. What does a cache do to that fetch? What does the stride do to locality? Why does the array’s slab walk faster than the list’s scattered nodes? The couplings of chapter three are pointers in real memory, each allocation scattered wherever the allocator pleased. The ring of chapter four is a buffer with two indices, and the false-full trap is a census dialect in the machine’s own terms. The structures are the same on both sides of the door. The difference is which law is being stated. This book states the structure’s contract; CS:APP states the machine’s behaviour under it.',
  },
  {
    kind: 'figure',
    caption: 'The cross-shelf hand-off map. This book’s plate stands at the centre — nine chapters, forty lessons, the machinery built, priced and drilled. Above it, the Algorithms book’s big door carries the riders: heapsort, Dijkstra, Kruskal, the red-black. Below stand the four named doors: Discrete Mathematics (the graph theory and the logarithm algebra), Database Management Systems (the B+ on disk), Operating Systems (the scheduler on the queue), CS:APP (the machine’s memory view). Every arrow is a hand-off at a named door.',
    svg: ds93HandoffsSvg(),
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE HAND-OFF CONTRACT — the shelf’s no-duplication law',
    text: 'A shelf of books under the no-duplication contract assigns each subject to exactly one book. In five-year-old words: each book on the shelf owns one job, and no two books share a job — when a book meets its neighbour’s job, it points at it, it does not copy it. The Data Structures book owns the structures, their representations, their prices and their craft. The Algorithms book owns the riders that mount them — the sorting families, the shortest-path and spanning-tree rides, the balanced-tree analyses. Discrete Mathematics owns the graph theory and the logarithm algebra. Database Management Systems owns the disk-scale index and its life under load. Operating Systems owns the scheduling policies. CS:APP owns the machine’s memory view. And a cross-reference at a named door is a promise on both sides. The reader arrives owning the machinery. The neighbour does not reprint it.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The logarithm door — one algebra, three chapters, one owner',
    steps: [
      'Take the three ceilings this book printed, chapter by chapter. Chapter one, on a register of 60: ⌈log₂ 60⌉ = 6. Exact, never about — the halving law’s census on a name-count the desk actually held. Chapter five, on the roster of 15: ⌈log₂ 15⌉ = 4. That is Kiran 47187’s four probes, the windows 15 → 7 → 3 → 1 — and the same four probes paid by the absent 46000 before its gap verdict. Chapter five again, on the disk archive: ⌈log₂ 1,000,001⌉ ≈ 20. That is the binary tree’s height over the million-booking archive — the number that forced the fan-out.',
      'So, notice what all three are. The same computation — a ceiling of a base-two logarithm — answering the same question at three scales. How many halvings until the candidate set is one? Six on sixty. Four on fifteen. About twenty on a million.',
      'Now, check who owns the computation. The halving law itself — why halving a set of n candidates finds any member or its absence in ⌈log₂ n⌉ steps — is a theorem. The theorem lives in Discrete Mathematics: the log laws, the floors and ceilings, the exponent arithmetic that turns 15 = 2⁴ − 1 into a height of 3. This book stated the law in chapter one. It priced it in five chapters of witnesses. And it never once proved it.',
      'Check the AVL line too. 1.44 · log₂ 16 ≈ 5.75 is a constant times a logarithm. Both halves of that expression are the neighbour’s algebra: why the Fibonacci shape forces the 1.44, and why the log answers the height. Used here under the hand-off contract.',
      'Hence the census: three ceilings, one algebra, one door. The doorstep does not open only toward the Algorithms book. The machinery leans on every neighbour, and the honest close names them all.',
    ],
    answer: '⌈log₂ 60⌉ = 6, ⌈log₂ 15⌉ = 4 and ⌈log₂ 1,000,001⌉ ≈ 20 are one computation at three scales — the halving law — and the halving law’s proof, its algebra and its bounds are Discrete Mathematics’ subject. This book shipped the witnesses; the neighbour owns the mathematics.',
  },

  { kind: 'heading', text: 'The engineering census — nine chapters in one sentence' },

  {
    kind: 'para',
    text: 'The doorstep’s last content is not about riders or neighbours at all. It is about the engineer, and it is the census the whole book has been building toward. **Structure choice is the engineer’s first decision.** Read that twice. Not the algorithm — the structure. A workload arrives before any policy does. The verbs are named before the cleverness is chosen. And the structure that makes the verbs cheap is picked before the first line of the algorithm is written. Why? Because the algorithm will be written *against* the structure. Every rider in the first half of this lesson was decided this way. Dijkstra’s walk is clever because a min priority queue exists to make its frontier cheap — not the other way round. And the book’s nine chapters, recited as one sentence, are the engineer’s decision ladder:',
  },
  {
    kind: 'para',
    text: 'Here is that sentence, whole. Read it one station at a time — say it out loud if it helps. Organisation beats brute force (chapter one), the contract names the verbs (the ADT), the array and the list trade their prices (chapters two and three), the disciplines fence the ends (chapter four), the tree branches and balances (chapter five), the heap serves the urgent (chapter six), the hash finds in one probe (chapter seven), the graph carries the relationships (chapter eight) — and the doorstep hands each to its rider.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE ONE-SENTENCE ARC — the census read as a decision, not a history',
    text: 'Read forward, the sentence is the book’s history. Read backward — from the workload to the structure — it is the engineer’s algorithm, and that is its real use. Try it. A workload names its hot verbs. The verbs name their prices on the cost plate of 9.1. The prices name the structure. And the structure names the rider it will carry. Why is the sentence one line long? Because the engineer’s first decision must be: the whole census, every station, compressed until it can be held in mind at the moment the workload arrives.',
  },
  {
    kind: 'para',
    text: 'Unfold the sentence, station by station, with the flagship witness each station contributed. Chapter one taught that organisation beats brute force. The by-name walk found Indrayani at position 9 with 9 probes, against the halved walk’s 4. And chapter one taught the contract: the ADT names the operations and hides the representation — five List verbs, four Stack verbs, four Queue verbs. Chapters two and three taught the two prices. The array’s computed berth at base + 144 stands against its 67-shift ripple. The list’s one-coupling head insert stands against its 4-hop walk. Chapter four fenced the ends — the fares 104 and 64 on the stack, the ring’s (7 + 1) mod 8 = 0 wrap. Chapter five branched and balanced — the spine’s 14 against the median-first 3, the AVL holding 4 under 1.44 · log₂ 16 ≈ 5.75. Chapter six served the urgent — the 2-swap serve against the 10-candidate scan. Chapter seven found in one probe — against the 49,752-slot waste, with ledgers 2.0 and 1.53. Chapter eight carried the relationships — the handshake 22 = 2E, the flood’s 6 merges and 1 refused. And the doorstep, the ninth station, hands each of them to its rider.',
  },
  {
    kind: 'table',
    caption: 'The engineering census — the one-sentence arc unfolded. Each station is a chapter. Each chapter is a contribution. Each contribution is a witness already shipped. And the last column is the hand-off this lesson makes.',
    head: ['Station', 'The contribution', 'The flagship witness', 'The doorstep hands it to'],
    rows: [
      ['ch. 1', 'organisation beats brute force · the contract names the verbs', 'the by-name 9 probes halved to 4 · 5 List, 4 Stack, 4 Queue verbs', 'every rider — the profile’s verbs are named here first'],
      ['ch. 2–3', 'the array and the list trade their prices', 'base + 144 at berth 37 · the 67-shift ripple · the 4-hop walk', 'the array sorts — insertion sort IS the ripple; the slab IS the arena'],
      ['ch. 4', 'the disciplines fence the ends', 'the fares 104 and 64 · the wrap (7 + 1) mod 8 = 0', 'the frontier queues — the ready ring and every buffer the OS owns'],
      ['ch. 5', 'the tree branches and balances', 'the spine’s 14 · the median-first 3 · the AVL’s held 4', 'the red-black tree — the cousin, riding the same rotations'],
      ['ch. 6', 'the heap serves the urgent', 'the 7-swap build · the serve’s one read plus 2 swaps', 'heapsort · Dijkstra’s frontier · the OS scheduler'],
      ['ch. 7', 'the hash finds in one probe', 'one probe against the 49,752-slot waste · ledgers 2.0 vs 1.53', 'the by-key riders — symbol tables, caches, the DBMS joins'],
      ['ch. 8', 'the graph carries the relationships', 'the handshake 22 = 2E · BFS’s levels 1 / 3 / 4 · the flood’s 6 + 1', 'Kruskal’s MST · Dijkstra again — the walks become rides'],
      ['ch. 9', 'the census and the doorstep', 'the cost plate · the twelve families · the choice table', 'the shelf — every door named, every hand-off made'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 3. One workload, walked down the whole ladder',
    steps: [
      'Take a workload the railway has held since chapter four: the medical desk’s register. Book any arriving passenger. When the desk opens, serve the most urgent one first — over and over, all day. The verbs were named years before the structure was chosen: insert, over and over; serve-most-urgent, over and over. That is the profile.',
      'So, walk it down the ladder from the top. Chapter one’s honesty comes first. Brute force here is the unsorted list. The by-name census of chapter one — Indrayani found at position 9 with 9 probes — is the shape of the cost: the serve scans, and on a register of n it reads n. Chapter four shipped exactly that machine as the honest confession. The waitlist served its most urgent rider by scanning all 10 candidates, every serve — 10 reads.',
      'Now, the contract asks what the profile needs. Insert at O(log n) or better. Serve-the-minimum at O(log n) or better. Never a full scan. The cost plate of 9.1 answers. The array gives O(1) insert but an O(n) serve. The sorted array gives an O(1) serve but a 67-shift insert. The list gives neither without a walk. The BST gives O(h) on both — and h rides the arrival: the spine’s 14 against the median-first 3. The AVL pins h at logarithmic, but never puts the minimum anywhere special.',
      'Check the winner: the heap. The complete tree in the array, the most urgent at the root by the yard law. The build is 7 swaps on ten names. The insert is Kiran’s 2 swaps. The serve is one read plus the 2-swap sift — the height ⌊log₂ 10⌋ = 3, and never the crowd. Both hot verbs priced at the height. That is the exact profile.',
      'Hence the doorstep: the same machine, mounted by its biggest rider. The operating system’s scheduler, serving processes by priority at the root of the same min-form yard. One workload, five stations of the ladder, one structure — and the rider inherits it whole.',
    ],
    answer: 'The medical register’s profile — insert and serve-most-urgent, both hot — walks the ladder from chapter one’s 9-probe scan, through chapter four’s 10-candidate confession, to chapter six’s heap (7-swap build, 2-swap insert, one-read serve plus 2-swap sift). And the doorstep hands the same machine to the OS scheduler. The choice was the first decision; everything else was written against it.',
  },
]

/* Seat 9.3 — “The Doorstep: Algorithms Rides the Structures”. Part C:
   the two solution builders — ds93RidersSvg() (the riders census
   plate: seven rows — heapsort, Dijkstra, Kruskal, the red-black, the
   OS scheduler, the DBMS index, the exam register itself — each with
   the structure ridden, the chapter that built it, and the ask) and
   ds93ArcSvg() (the one-sentence arc drawn as the book’s spine: nine
   stations on a vertical rail, each with its chapter chip, its arc
   phrase and its flagship witness, the doorstep station last in
   emerald) — plus the LAST third: the door-step examination family
   (the register’s quietest member, Illustration 4 works a live item),
   the book’s close (the doorstep stands open), the quiz (pinned key
   [2, 0, 0, 1, 4]) and the exercises — six questions across L1/L2/L3
   with the riders-census and arc solution figures. */

/* ------------------------------------------------------------------ */
/* THE RIDERS CENSUS — the door-step family’s answer bank: seven      */
/* rows, one per rider, each carrying the structure ridden, the      */
/* chapter that built it, and the ask the rider makes. The last row   */
/* is the register itself — the family that asks the question the     */
/* table answers.                                                     */
/* ------------------------------------------------------------------ */
function ds93RidersSvg(): string {
  const rows: { rider: string; st: string; ch: string; ask: string; color: string }[] = [
    { rider: 'HEAPSORT', st: 'the binary heap, max form', ch: 'ch. 6', ask: 'build once, then serve n − 1 times', color: '#d97706' },
    { rider: 'DIJKSTRA’S SHORTEST PATH', st: 'the priority queue, min form', ch: 'ch. 6', ask: 'extract-min on the frontier · decrease-key live', color: '#059669' },
    { rider: 'KRUSKAL’S MST', st: 'the union-find', ch: 'ch. 8', ask: 'unions on sorted tracks · refusals dodge cycles', color: '#7c3aed' },
    { rider: 'THE RED-BLACK TREE', st: 'the balanced-tree craft', ch: 'ch. 5', ask: 'logarithmic verbs, whatever arrives', color: '#2563eb' },
    { rider: 'THE OS SCHEDULER', st: 'the priority queue, min form', ch: 'ch. 6', ask: 'serve the most urgent process at the root', color: '#d97706' },
    { rider: 'THE DBMS INDEX', st: 'the B+ tree on disk', ch: 'ch. 5', ask: 'any key in three reads · the leaf chain', color: '#2563eb' },
    { rider: 'THE EXAM REGISTER ITSELF', st: 'the whole census', ch: 'ch. 9', ask: 'which structure does algorithm X ride?', color: '#059669' },
  ]

  let body = ''
  rows.forEach((r, i) => {
    const y0 = 86 + i * 54
    body +=
      '<rect x="16" y="' + y0 + '" width="968" height="48" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<rect x="16" y="' + y0 + '" width="6" height="48" rx="3" fill="' + r.color + '"/>' +
      '<text x="32" y="' + (y0 + 29) + '" font-size="12.5" font-weight="700" fill="#1e293b">' + r.rider + '</text>' +
      '<text x="310" y="' + (y0 + 29) + '" font-size="12.5" font-weight="700" fill="#2563eb">' + r.st + '</text>' +
      '<text x="566" y="' + (y0 + 29) + '" font-size="12" fill="#64748b">' + r.ch + '</text>' +
      '<text x="648" y="' + (y0 + 29) + '" font-size="12" fill="#334155">' + r.ask + '</text>'
  })

  const footer =
    '<rect x="16" y="474" width="968" height="48" rx="7" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="493" font-size="12.5" font-weight="700" fill="#1e293b">THE FAMILY IS PURE CENSUS — the algorithm names a workload, the workload names a structure</text>' +
    '<text x="32" y="512" font-size="12" fill="#334155">and the structure is always one this book built — read the inner loop as a profile, then look the profile up on the cost plate.</text>'

  return (
    '<svg viewBox="0 0 1000 534" role="img" aria-label="The riders census: seven rows, each naming a rider, the structure it rides, the chapter that built the structure, and the ask. Heapsort rides the binary heap in max form, built in chapter six, asking build once then serve n minus 1 times. Dijkstra’s shortest path rides the priority queue in min form, chapter six, asking extract-min on the frontier with decrease-key live. Kruskal’s minimum spanning tree rides the union-find, chapter eight, asking unions on sorted tracks with refusals dodging cycles. The red-black tree rides the balanced-tree craft, chapter five, asking logarithmic verbs whatever arrives. The operating system scheduler rides the priority queue in min form, chapter six, asking to serve the most urgent process at the root. The database index rides the B plus tree on disk, chapter five, asking any key in three reads with the leaf chain. And the examination register itself rides the whole census, chapter nine, asking which structure a given algorithm rides." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The riders census — the door-step family’s answer bank</text>' +
    '<text x="16" y="47" font-size="12" fill="#64748b">every rider reduces to a structure, a chapter of origin and an ask — the pairing the register tests and the engineer consults</text>' +
    '<text x="32" y="76" font-size="12" font-weight="700" fill="#64748b">THE RIDER</text>' +
    '<text x="310" y="76" font-size="12" font-weight="700" fill="#64748b">THE STRUCTURE RIDDEN</text>' +
    '<text x="566" y="76" font-size="12" font-weight="700" fill="#64748b">BUILT IN</text>' +
    '<text x="648" y="76" font-size="12" font-weight="700" fill="#64748b">THE ASK</text>' +
    body +
    footer +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE ARC AS SPINE — the one-sentence census drawn vertically: nine  */
/* stations on one rail, each a disc with its chapter number, the     */
/* arc’s phrase in bold ink, and the flagship witness beneath in      */
/* secondary. The ninth station — the doorstep — stands last in      */
/* emerald: the clause that hands every station above it to its       */
/* rider. The footer prints the sentence once more, whole.           */
/* ------------------------------------------------------------------ */
function ds93ArcSvg(): string {
  const stations: { disc: string; phrase: string; witness: string; color: string }[] = [
    { disc: '1', phrase: 'ORGANISATION BEATS BRUTE FORCE', witness: 'the by-name 9 probes halved to 4 — Kiran 47187 at four probes, the windows 15 → 7 → 3 → 1', color: '#2563eb' },
    { disc: '·', phrase: 'THE CONTRACT NAMES THE VERBS — the ADT', witness: '5 List operations · 4 Stack · 4 Queue — the what named, the how never promised', color: '#7c3aed' },
    { disc: '2–3', phrase: 'THE ARRAY AND THE LIST TRADE THEIR PRICES', witness: 'base + 144 at berth 37 · the 67-shift ripple against the 4-hop walk and its one re-coupling', color: '#059669' },
    { disc: '4', phrase: 'THE DISCIPLINES FENCE THE ENDS', witness: 'the stack’s fares 104 and 64 · the ring’s wrap (7 + 1) mod 8 = 0', color: '#d97706' },
    { disc: '5', phrase: 'THE TREE BRANCHES AND BALANCES', witness: 'the spine’s 14 against the median-first 3 · the AVL holds 4 under 1.44 · log₂ 16 ≈ 5.75', color: '#2563eb' },
    { disc: '6', phrase: 'THE HEAP SERVES THE URGENT', witness: 'the 7-swap build · the serve’s one root read plus a 2-swap sift against the 10-candidate scan', color: '#7c3aed' },
    { disc: '7', phrase: 'THE HASH FINDS IN ONE PROBE', witness: 'one probe against the 49,752-slot waste · the ledgers 2.0 against 1.53 · the rehash 7 → 31', color: '#059669' },
    { disc: '8', phrase: 'THE GRAPH CARRIES THE RELATIONSHIPS', witness: 'the handshake 22 = 2E · the frontier census 1 / 3 / 4 · the flood’s 6 merges + 1 refused', color: '#d97706' },
    { disc: '9', phrase: 'THE DOORSTEP HANDS EACH TO ITS RIDER', witness: 'heapsort · Dijkstra · Kruskal · the red-black · four more doors named — the door stands open', color: '#059669' },
  ]

  let body = ''
  stations.forEach((s, i) => {
    const y = 92 + i * 64
    const last = i === 8
    body +=
      '<line x1="64" y1="' + (i === 0 ? y : 92 + (i - 1) * 64 + 14) + '" x2="64" y2="' + (y - 14) + '" stroke="#94a3b8" stroke-width="1.6"/>' +
      '<circle cx="64" cy="' + y + '" r="14" fill="#e2e8f0" stroke="' + s.color + '" stroke-width="' + (last ? '2.4' : '1.8') + '"/>' +
      '<text x="64" y="' + (y + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + s.disc + '</text>' +
      '<text x="92" y="' + (y + 1) + '" font-size="13" font-weight="700" fill="' + (last ? '#059669' : '#1e293b') + '">' + s.phrase + '</text>' +
      '<text x="92" y="' + (y + 21) + '" font-size="12" fill="#64748b">' + s.witness + '</text>'
  })

  const footer =
    '<rect x="16" y="634" width="968" height="62" rx="7" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="655" font-size="12" font-weight="700" fill="#1e293b">THE SENTENCE, WHOLE — organisation beats brute force · the contract names the verbs · the array and the list</text>' +
    '<text x="32" y="673" font-size="12" font-weight="700" fill="#1e293b">trade their prices · the disciplines fence the ends · the tree branches and balances · the heap serves the urgent</text>' +
    '<text x="32" y="691" font-size="12" font-weight="700" fill="#1e293b">the hash finds in one probe · the graph carries the relationships — and the doorstep hands each to its rider.</text>'

  return (
    '<svg viewBox="0 0 1000 708" role="img" aria-label="The one-sentence arc drawn as the book’s spine: nine stations on a vertical rail. Station one, organisation beats brute force — the by-name nine probes halved to four. The contract names the verbs — five List operations, four Stack, four Queue. Chapters two and three, the array and the list trade their prices — base plus 144 against the 67-shift ripple and the 4-hop walk. Chapter four, the disciplines fence the ends — the fares 104 and 64, the ring’s wrap. Chapter five, the tree branches and balances — the spine’s 14 against the median-first 3, the AVL held at 4. Chapter six, the heap serves the urgent — the 7-swap build and the 2-swap serve. Chapter seven, the hash finds in one probe — against the 49,752-slot waste. Chapter eight, the graph carries the relationships — the handshake 22 equals 2E, the flood’s 6 merges and 1 refusal. The ninth station, in green, is the doorstep: it hands each structure to its rider." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The arc as spine — one sentence, nine stations</text>' +
    '<text x="16" y="47" font-size="12" fill="#64748b">the book’s whole census read top to bottom: each station its chapter, its phrase and its flagship witness — the doorstep last, in green</text>' +
    body +
    footer +
    '</svg>'
  )
}

export const blocks93c: Block[] = [
  { kind: 'heading', text: 'The door-step family — the register’s quietest member' },

  {
    kind: 'para',
    text: 'The GATE CSE Section 4 register has asked the same question for as long as there has been a register. It is the quietest question on the paper: “which structure does algorithm X ride?” No trace. No walk. No number. One pairing, five options, one circle to shade. Why is it quiet? Because it never demands a performance. Why is it reliable? Because the pairings are as stable as the structures themselves. Heapsort rides the heap. Dijkstra rides the min priority queue. Kruskal rides the union-find. The register has never once had reason to change its mind. And it is also, quietly, the highest-leverage family on the paper. The same pairing the examiner tests is the pairing the engineer consults before writing the first line of any system. That is why this lesson and the engineering census are the same content read twice — once for the shelf, once for the register.',
  },
  {
    kind: 'para',
    text: 'The family’s standing members are worth naming as a bank, because a bank is exactly how the register treats them. The sorting ride: heapsort on the binary heap — the build and the serve, nothing else. The shortest-path ride: Dijkstra on the priority queue in its min form — extract-min and decrease-key, the frontier served nearest-first. The spanning-tree pair: Kruskal on the union-find, with sorted tracks and refusals dodging cycles. And Prim — the minimum spanning tree’s other build — rides the same min priority queue Dijkstra does. The register loves asking the pair together, precisely because the two builds share a goal and split their machinery. The dictionary ride: the red-black tree in the examination register, the AVL in this book’s — cousins on the same rotations. And the cross-shelf members: the scheduler on the priority queue, the database index on the B+ tree. Every one of the seven rows is one structure, one chapter of origin, one ask. Seven rows — that is the whole bank.',
  },
  {
    kind: 'para',
    text: 'How do you answer one, honestly? The same method as the engineering census — three steps. Step one: read the algorithm’s inner loop and name the verb it repeats. Heapsort repeats the serve. Dijkstra repeats extract-min. Kruskal repeats the union. Step two: turn the verb into a workload profile with its frequencies. Does the loop also re-score (decrease-key)? Sort its input first (the weight sort)? Ask for order at all (the by-key families)? Step three: match the profile against the cost plate of lesson 9.1, and shade the structure whose hot verbs the profile repeats. Nothing in the method is memorisation. Nothing in it can be bluffproofed the night before. And that is why the family rewards exactly the reader who owns this book — and punishes the reader who tried to own only the Algorithms book, without the machinery under it.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. A door-step item, worked in the register’s own shape',
    steps: [
      'Take the item as the register prints it: “Dijkstra’s single-source shortest-path algorithm is most efficiently implemented using which data structure?” The options: a sorted array, an unsorted array, a min-heap priority queue, a union-find, a balanced binary search tree. No numbers, no trace. One pairing.',
      'So, read the inner loop as a profile. The algorithm holds a frontier of not-yet-final stations. It repeatedly serves the nearest one — extract-min, over and over. And whenever relaxation finds a shorter way into a frontier station, the recorded distance is lowered — decrease-key, occasionally but all day.',
      'Now, match the profile against the cost plate. The unsorted array serves the minimum only by scanning the crowd — chapter four’s 10-candidate confession. The sorted array serves in one read, but every decrease-key re-seats the crowd — the 67-shift ripple, paid per relaxation. The union-find answers connectivity, not distance. The BST keeps order by key, but the frontier’s key is a distance that keeps changing — and the tree was never asked to serve its minimum cheaply.',
      'Check the winner: the min-heap priority queue. That is the binary heap with the comparison flipped — chapter six’s named dialect. Extract-min is one read at the root plus a sift down the height. Decrease-key is Harsh’s promotion, a sift up the yard witnessed at 2 swaps. Both verbs are priced at the height ⌊log₂ n⌋, never the crowd.',
      'Hence the answer, and the method’s receipt: the min-heap priority queue. The item was never memorised. It was looked up — on a table this book spent eight chapters populating.',
    ],
    answer: 'The min-heap priority queue: extract-min and decrease-key are the profile’s two hot verbs, and both are priced at the heap’s height — the root’s one read, the 2-swap sift — while the array forms pay a scan or a ripple, the union-find answers the wrong question, and the BST was never built to serve its minimum.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: the door-step family’s three standing traps',
    text: 'Trap one, the two dialects. The register says “priority queue” — and means the min form whenever the rider is Dijkstra, Prim or a scheduler. The max form belongs to heapsort and the medical desk. Flip the comparison, not the machinery. Trap two, the spanning-tree pair. Kruskal rides the union-find. Prim rides the min priority queue. One goal, two builds, two structures. Read which one sorts tracks and which one grows a frontier, and the pairing follows. Trap three, the cross-shelf confusions. The B+ tree belongs to the database door. The scheduler belongs to the operating-systems door. The register borrows their names freely — and the honest answer still names the structure this book built. Read the inner loop before you shade anything, and the three traps close on their own.',
  },

  { kind: 'heading', text: 'The book’s close — the doorstep stands open' },

  {
    kind: 'para',
    text: 'The census can be closed now. And it closes the way it opened — with a count. Nine chapters. Forty lessons. Thirty-six of them shipped before this closing chapter began. Every flagship witness the book shipped did three things. It named a structure. It priced a verb. It drilled a craft. Think of chapter one’s by-name walk: Indrayani found at position 9 with 9 probes, then the halving that found Kiran 47187 at 4. And think of chapter eight’s flood ledger: 6 merges and 1 refused union. The cost plate of 9.1 laid the nine structures side by side with their witnesses. The craft census of 9.2 named the twelve trace families and the week plan that owns them. And this lesson has taken the last step — which was never a step to new content at all. It was the pointing. Every structure now names its rider. And every rider names a door.',
  },
  {
    kind: 'para',
    text: 'Consider what the reader carries through that door — because the doorstep is, finally, a list of prerequisites read aloud. Through the Algorithms door: the heap with its yard law and its two sifts, the priority queue in both dialects, the union-find with its refusal, the rotations and the balance-factor census, the whole cost plate. The riders will use every one of them on their first page. Through the Discrete Mathematics door: the graph theory this book’s registers obeyed, and the logarithm algebra every halving paid for. Through the DBMS door: the B+ tree’s fan-out arithmetic, the 1,000,000-booking archive at height 3. Through the Operating Systems door: the priority queue the scheduler rides, and the ring, and every buffer the machine owns. Through the CS:APP door: the address arithmetic, the slab, the pointer discipline — the machine’s own census under every abstraction this book named. The machinery does not stay behind. The machinery is the luggage.',
  },
  {
    kind: 'para',
    text: 'And the railway? The railway keeps its evening. The waitlist stands heapified at the medical desk, Indrayani 96 at the root, one read from her serve. The frontier stands queued at Ambavane, its levels 1 / 3 / 4 unchanged since the monsoon. The union ledger stands two components deep — the East pair and the six — the ring’s closing track still refused. The fares still price 104 and 64 on the desk’s stack. Berth 37 still answers at base + 144. Nothing in the valley changes because a door opened. But nothing in the valley was ever just a story either. Heapsort is the yard’s serve, repeated. Dijkstra is the frontier’s queue, re-scored. Kruskal is the flood’s ledger, weighted. The red-black is the roster’s rebalance, re-coloured. The witnesses were riders all along. The doorstep stands open, and the last thing this book does is hold the door.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The doorstep stands open',
    text: 'A closing chapter of a structures book could have ended with a summary. This one refused. Why? A summary looks backward, and a doorstep faces forward. The nine-chapter arc ends mid-sentence on purpose: organisation beats brute force, the contract names the verbs, the array and the list trade their prices, the disciplines fence the ends, the tree branches and balances, the heap serves the urgent, the hash finds in one probe, the graph carries the relationships — and the doorstep hands each to its rider. The sentence’s last clause is not this book’s to finish. Algorithms rides these structures into its families, and the machinery holds.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The doorstep’s first rider is heapsort. Read as this book’s own craft — what is heapsort, exactly?',
        options: [
          'The AVL’s rotations repeated n times — each serve is a rotation at the root, and the register is rebalanced into order',
          'The union-find’s merges repeated — each serve merges the two smallest runs, and every refusal dodges a duplicate',
          'Chapter six’s build once — the 7 swaps — then chapter six’s serve repeated n − 1 times: read the root, promote the last leaf, sift down the shrinking height; the served maxima land at the tail and the register ends ascending',
          'The binary search repeated — the register halved window by window, 15 → 7 → 3 → 1, until every key has been its own probe',
          'The ring’s wrap repeated — the register cycled (7 + 1) mod 8 = 0 until the keys fall into their sorted berths',
        ],
        answer: 2,
        explain:
          'Option 2 is the receipt Illustration 1 printed. The bottom-up build of 7 swaps is 6.2’s own. The serve loop — root read, last leaf promoted, sift down at most the current height — is 6.3’s own, repeated. The served maxima fill the tail (96 at seat 10, 87 at seat 9) until the register reads ascending — at most 7 + 16 = 23 swaps on the ten names. Option 0 hands the tree’s craft to the heap. Rotations re-pointer subtrees in O(1) and move no data; the sift swaps payload through the array — and the AVL belongs to the red-black’s family, not heapsort’s. Option 1 hands the union-find’s verb to the heap. Kruskal’s merges join components and never re-seat a key; heapsort’s serve moves data, not membership. Option 3 hands chapter one’s walk to chapter six. Binary search needs a sorted register — which is what heapsort is busy producing; it is not the sort’s engine. Option 4 hands chapter four’s wrap to the sort. The ring’s arithmetic reuses slots and orders nothing.',
      },
      {
        q: 'Kruskal’s minimum spanning tree rides which structure? And what is its inner loop’s refusal for?',
        options: [
          'The union-find — the tracks sorted by weight and fed to the unions: every merge extends the spanning forest, and every refusal refuses a cycle-closing track, exactly the flood’s 6 merges + 1 refused on the maintenance map',
          'The priority queue in its min form — the frontier of stations served nearest-first, the tree growing outward from one root',
          'The red-black tree — the tracks grafted in weight order, the colour discipline rebalancing the tree as the forest grows',
          'The hash table — each track hashed to its component, the collisions marking the cycles to refuse',
          'The plain FIFO queue — the tracks served in arrival order, which the register guarantees is already weight order',
        ],
        answer: 0,
        explain:
          'Option 0 is the doorstep’s cleanest receipt. Lesson 8.4’s flood ledger — six merging unions and one refused, Ambavane–Fagane, whose two ends the other ring tracks had already connected — IS Kruskal’s inner loop with the weights unnamed. And a refusal certifies a cycle the spanning tree must not carry. Option 1 names Prim’s ride, the spanning tree’s other build. It grows a frontier from one station through a min priority queue — and the register loves the pair precisely because the two builds split their machinery. Option 2 hands the dictionary’s craft to the graph. The red-black keeps keys logarithmic and has nothing to say about connectivity; the rotations are chapter five’s, unused here. Option 3 invents a role for the hash. Components are equivalence classes maintained by roots, not keys hashed to slots; nothing in the census hashes a track. Option 4 denies the sort. Kruskal’s first act is to sort the tracks by weight, and arrival order has no such promise — the FIFO ring is BFS’s discipline, which walks a graph rather than building a tree.',
      },
      {
        q: 'Dijkstra’s shortest path makes one specific ask of one specific structure. Which ask, and of which structure?',
        options: [
          'The priority queue in its min form — extract-min serving the nearest frontier station first, and decrease-key re-scoring a station whenever a shorter way in is found (Harsh’s 2-swap promotion in miniature)',
          'The binary heap in its max form — the most urgent station served first, exactly the medical desk’s waitlist riding the map',
          'The union-find — every relaxation is a merge, and the shortest path is the component the merges build',
          'The sorted array — the frontier kept sorted by distance, every decrease-key a 67-shift ripple through the slab',
          'The stack — the frontier served deepest-first, the shunting yard’s discipline carried onto the map',
        ],
        answer: 0,
        explain:
          'Option 0 is the profile match. The inner loop serves the nearest not-yet-final station — extract-min, one read at the root plus a sift. And relaxation re-scores frontier stations — decrease-key, the promotion chapter six witnessed at 2 swaps. Chapter six named this dialect honestly as the min form: the same ⌊i/2⌋ machinery with the comparison flipped. Option 1 names the other dialect. The max form is the waitlist’s and heapsort’s, and “most urgent” is not “nearest”; flipping the comparison is the whole point of the dialect census. Option 2 hands Kruskal’s structure to Dijkstra. The union-find answers “are these already connected,” while Dijkstra’s question is “how far” — and distances change, which is exactly what a merge never does. Option 3 prices the wrong trade honestly. The sorted array does serve its minimum in one read, but every re-score would ripple the slab — 67 shifts per relaxation, the price the heap exists to refuse. Option 4 hands the stack’s discipline to the frontier. Depth-first serves the deepest corridor, and the shortest-path walk needs the nearest, not the newest.',
      },
      {
        q: 'The cross-shelf census names four doors besides the Algorithms door. Which hand-off is named correctly?',
        options: [
          'Database Management Systems owns the scheduler that rides the priority queue, and Operating Systems owns the B+ tree on disk',
          'Database Management Systems owns the B+ tree on disk — the 1,000,000-booking archive at height 3 against the binary tree’s ≈ 20 reads — and Operating Systems owns the scheduler that rides the priority queue',
          'Discrete Mathematics owns the machine’s memory view, and CS:APP owns the logarithm algebra',
          'CS:APP owns the graph theory — the handshake 22 = 2E is a machine theorem — and Discrete Mathematics owns the pointer discipline',
          'Operating Systems owns the array sorts, and the Algorithms book owns the ring’s wrap (7 + 1) mod 8 = 0',
        ],
        answer: 1,
        explain:
          'Option 1 is the honest pair. The B+ tree on disk is DBMS’ subject — chapter five built the structure (the fan-out collapsing the archive’s ≈ 20 binary-tree reads to height 3) and handed its life under load to the database door. And the scheduler riding the priority queue is Operating Systems’ subject — the min form’s deadlines served at the root. Option 0 swaps the two neighbours. The scheduler is a policy over chapter six’s queue; it could not be a database subject. Option 2 swaps Discrete Mathematics with CS:APP. The machine’s memory view (base + 144 as a real address, the slab, the caches) is CS:APP’s ground. And the logarithm algebra — ⌈log₂ 15⌉ = 4, the 1.44 line — is Discrete Mathematics’ own. Option 3 invents a machine theorem. The handshake counts register sightings, 22 = 2E, and it is graph theory, Discrete Mathematics’ subject. The couplings are pointers in memory, which is CS:APP’s view — but the two halves of the option belong to two different doors. Option 4 reassigns this book’s own subjects. The array sorts ride the slab chapter two priced, the ring is chapter four’s buffer, and the Algorithms book owns riders, never machinery.',
      },
      {
        q: 'The engineering census recites the whole book as one sentence. Which recitation is the honest one?',
        options: [
          'Brute force beats organisation, the contract hides the verbs, the array and the list share one price, the disciplines meet in the middle, the tree degenerates, the heap scans the crowd, the hash finds in n probes, the graph carries the relationships',
          'The doorstep comes first — the hand-offs named before any machinery exists — and then organisation, the contract, the prices, the disciplines, the tree, the heap, the hash, the graph',
          'Organisation beats brute force, the disciplines fence the ends, the array and the list trade their prices, the tree branches and balances, the heap serves the urgent, the hash finds in one probe, the graph carries the relationships — and the contract names the verbs last of all',
          'Organisation beats brute force, the contract names the verbs, the array and the list trade their prices, the tree branches and balances, the disciplines fence the ends, the heap serves the urgent, the hash finds in one probe, the graph carries the relationships',
          'Organisation beats brute force (ch. 1), the contract names the verbs, the array and the list trade their prices (ch. 2–3), the disciplines fence the ends (ch. 4), the tree branches and balances (ch. 5), the heap serves the urgent (ch. 6), the hash finds in one probe (ch. 7), the graph carries the relationships (ch. 8) — and the doorstep hands each to its rider',
        ],
        answer: 4,
        explain:
          'Option 4 is the census’s own sentence. The stations sit in book order, and the last clause does the doorstep’s work: handing each structure to its rider. Option 0 inverts every clause. Brute force never beat organisation (chapter one’s 9-probe walk against 4 probes). The contract names rather than hides. The array and the list hold two different prices (that IS the lesson). And the hash never found in n probes. Option 1 puts the doorstep first. But the hand-off can only name machinery that exists — the arc’s whole shape is dependency, which is why the doorstep is the last station. Option 2 breaks the order by a station. The disciplines of chapter four precede the trees of chapter five in the book and in the dependency (the heap’s array is a disciplined slab; the level walk is chapter four’s queue). And it demotes the contract to the end, when the ADT is the second station, named before any structure is built. Option 3 gets every clause right and swaps exactly one pair — chapters four and five — which the census cannot allow: the disciplines fence the ends before the tree can branch.',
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
            q: 'The doorstep, named cold. For each of the five riders — heapsort, the array sorts, Dijkstra’s shortest path, Kruskal’s minimum spanning tree, the red-black tree — name the structure it rides, the chapter that built it, and the ask it makes. One line per rider.',
            solution: [
              'Take the five riders in census order, with their machinery. Heapsort — the binary heap in max form, chapter six. The array sorts — the array’s own slab, chapter two. Dijkstra — the priority queue in min form, chapter six. Kruskal — the union-find, chapter eight. The red-black — the balanced-tree craft, chapter five.',
              'So, state each ask. Heapsort asks build-once-then-serve-n−1-times — the 7-swap build, then the serve of one root read plus a 2-swap sift, repeated. The array sorts ask in-place reads, writes and shifts on the slab — insertion sort IS the 67-shift ripple, and binary insertion pairs it with the halving walk’s 4 probes.',
              'Now, the last three asks. Dijkstra asks extract-min on the frontier, plus decrease-key whenever relaxation finds a shorter way in — Harsh’s 2-swap promotion in miniature. Kruskal asks unions on weight-sorted tracks, with the refusals dodging cycles — the flood’s 6 merges + 1 refused. The red-black asks logarithmic verbs whatever the arrival — the AVL’s height-4 build’s guarantee, kept by a colour discipline.',
              'Check the receipts against the shipped witnesses. Every pairing traces to a pinned number: the 7 swaps, the 67 shifts, Harsh’s 92, the refused Ambavane–Fagane, the RR rotation 41207-43952-46546. And none of the five riders is asked for machinery a chapter did not build.',
              'Hence the doorstep, one line each: five riders, five structures, five chapters of receipts — cross-referenced, never duplicated.',
            ],
            answer: 'heapsort → the max-form heap (ch. 6): build once, serve n − 1 times · the array sorts → the slab (ch. 2): in-place reads, writes, shifts · Dijkstra → the min-form priority queue (ch. 6): extract-min + decrease-key · Kruskal → the union-find (ch. 8): unions on sorted tracks, refusals dodge cycles · the red-black → the balanced craft (ch. 5): logarithmic verbs, whatever arrives.',
          },
          {
            q: 'Heapsort’s receipt, re-run. Take the ten-name register — Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26. Price the build loop. Bound the serve loop. Then give the landing register and the total swap bound.',
            solution: [
              'Take the build first, exactly as chapter six shipped it. Bottom-up, i from ⌊10/2⌋ = 5 down to 1, and exactly 7 swaps. The register becomes a max-heap with Indrayani 96 at the root: [96, 87, 74, 65, 26, 53, 19, 31, 42, 8].',
              'So, the serve loop. Nine serves. Each one reads the root — the maximum, one read — swaps the last leaf into the root seat, shrinks the heap by one, and sifts down through at most the current height.',
              'Now, bound the sifts. After each serve the heap holds 9, 8, 7, 6, 5, 4, 3, 2, 1 stations, whose heights are 3, 3, 2, 2, 2, 2, 1, 1, 0. That is a sum of 16 sift swaps at most. And the tenth passenger — Esha 8, the smallest — lands free in the one seat left.',
              'Check the landing. The served maxima fill the tail first — 96 at seat 10, then 87, then 74. So the register ends ascending from the head: Esha 8, Chinmay 19, Jayant 26, Harsh 31, Anaya 42, Farid 53, Divya 65, Gauri 74, Bhaskar 87, Indrayani 96.',
              'Hence the receipt: 7 build swaps plus at most 16 sift swaps — at most 23 on the whole register. Every swap touches only what the height asks, and the crowd of ten is never scanned. And no second slab was bought, because the complete tree lives in the array at ⌊i/2⌋, 2i and 2i + 1.',
            ],
            answer: 'The build: 7 swaps. The serves: at most 3 + 3 + 2 + 2 + 2 + 2 + 1 + 1 + 0 = 16 sift swaps; total at most 23. The landing register: 8, 19, 26, 31, 42, 53, 65, 74, 87, 96 — ascending, in place, on the heap’s own array.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The four doors, with receipts. Name the four cross-shelf doors besides the Algorithms door. State what each owns. Attach one shipped witness per door. Then state the contract all five doors share.',
            solution: [
              'Take the doors one at a time. Discrete Mathematics owns the graph theory — the handshake 22 = 2E that checked the maintenance register, and the walk theorems. It also owns the logarithm algebra: ⌈log₂ 15⌉ = 4, ⌈log₂ 60⌉ = 6, the AVL line 1.44 · log₂ 16 ≈ 5.75, the perfect 15 = 2⁴ − 1.',
              'So, Database Management Systems owns the B+ tree on disk. The reservation archive holds 1,000,000 bookings. A binary tree would stand ⌈log₂ 1,000,001⌉ ≈ 20 reads tall, and the 100-way tree collapses it to height 3 (100³ = 1,000,000), with the leaf chain serving the between-dates range walk.',
              'Now, Operating Systems owns the scheduler that rides the priority queue — the min form’s deadlines served at the root. These are the same verbs the medical desk performed: one read for the most urgent, a 2-swap sift to re-seat the last leaf. CS:APP owns the machine’s memory view. Berth 37 at base + 144 is a real address on a real slab — and the stride, the caches, and the couplings as pointers in the machine’s own memory go with it.',
              'Check the fifth door for completeness. The Algorithms book owns the riders — heapsort, Dijkstra, Kruskal, the red-black — the families that mount the machinery this book built.',
              'Hence the shared contract — the shelf’s no-duplication law. Each subject has exactly one owner. Every cross-reference ends at a named door. And the reader arrives at each door owning the machinery, but not the neighbour’s analysis.',
            ],
            answer: 'Discrete Mathematics: the graph theory (22 = 2E) and the log algebra (⌈log₂ 15⌉ = 4). DBMS: the B+ on disk (1,000,000 bookings, height 3 against ≈ 20). Operating Systems: the scheduler on the min-form priority queue (the root’s one read, the 2-swap sift). CS:APP: the machine’s memory view (base + 144, the slab, the couplings as pointers). All five doors share the no-duplication contract.',
          },
          {
            q: 'The door-step family, worked and generalised. (a) Answer the register’s item — “Dijkstra’s shortest path is most efficiently implemented on which structure?” — by the profile method. (b) Now generalise: name the spanning-tree pair’s two builds and their two different structures. Say why the register loves asking them together. (c) What does the inverse family ask, and what is its standing trap?',
            solution: [
              'Take the item’s method before its answer. Read the inner loop as a workload profile: extract-min over and over on a changing frontier, decrease-key whenever relaxation finds a shorter way in. Then match the profile against the cost plate of 9.1.',
              'So, the match. The unsorted array serves the minimum only by the 10-candidate scan. The sorted array pays a 67-shift ripple per re-score. The union-find answers connectivity, not distance. The BST was never built to serve its minimum cheaply. The winner is the min-heap priority queue — both hot verbs priced at the height, decrease-key witnessed as Harsh’s 2-swap promotion.',
              'Now, the spanning-tree pair. Kruskal sorts the tracks by weight and feeds them to the union-find — every merge extends the forest, every refusal dodges a cycle, the flood’s 6 + 1 the receipt. Prim grows a tree from one station through a min priority queue, the frontier served nearest-first. One goal, two builds, two structures. And the register loves the pair because a reader who memorised one pairing must still read the other’s inner loop to place it.',
              'Check the inverse family: “which algorithm rides structure X?” The heap answers heapsort and the scheduler. The union-find answers Kruskal. The min priority queue answers Dijkstra and Prim. The standing trap is the dialect trap. The register’s “priority queue” is the min form whenever the rider is Dijkstra, Prim or a scheduler, and the max form only for heapsort and the medical desk. The comparison flips; the machinery does not.',
              'Hence the family’s law: every member is table lookup on the riders census. The algorithm names a workload. The workload names a structure. And the structure is always one this book built.',
            ],
            answer: '(a) The min-heap priority queue — extract-min and decrease-key both priced at the heap’s height. (b) Kruskal rides the union-find (sorted tracks, refusals dodging cycles); Prim rides the min priority queue (a frontier grown nearest-first) — the pair shares a goal and splits its machinery. (c) The inverse family asks which algorithms ride a given structure, and its trap is the dialect: min form for Dijkstra, Prim and the scheduler; max form for heapsort and the waitlist.',
            figures: [
              {
                caption:
                  'The riders census: seven rows. Heapsort on the max-form heap. Dijkstra on the min-form priority queue. Kruskal on the union-find. The red-black on the balanced-tree craft. The OS scheduler on the priority queue again. The DBMS index on the B+ tree on disk. And the exam register itself on the whole census. Each row carries its chapter of origin and its ask — the door-step family’s answer bank.',
                svg: ds93RidersSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The engineering census, recited and exercised. (a) Recite the one-sentence arc, verbatim, all nine stations. (b) Walk one workload of your own choosing down the ladder — name its hot verbs, price them on the cost plate, name the winning structure — then name the rider that inherits it at the doorstep. (c) Why does the census read the sentence backward, as an algorithm rather than a history?',
            solution: [
              'Take the sentence as pinned. It runs: organisation beats brute force (ch. 1), the contract names the verbs (the ADT), the array and the list trade their prices (ch. 2–3), the disciplines fence the ends (ch. 4), the tree branches and balances (ch. 5), the heap serves the urgent (ch. 6), the hash finds in one probe (ch. 7), the graph carries the relationships (ch. 8) — and the doorstep hands each to its rider.',
              'So, choose the workload — the parcels’ evening. Seven out-stations must reach the sorting office at Ambavane over the post-flood register. The hot verb is a reachability ask, repeated per origin: is this origin connected to Ambavane?',
              'Now, walk the ladder. Brute force would re-travel the map per parcel — the walk’s honest price, paid seven times. The contract names the ask as a component census, not a journey. The array and the list price storage, not connectivity. The disciplines order arrivals, not reach. The tree orders keys, and there are no keys here. The heap orders urgency, and there is none. The hash finds by key, and the question is relational. So the graph carries the relationships, with the union-find keeping the census.',
              'Check the receipt. After the survivor walk, FIND(origin) = FIND(Ambavane) = Fagane for Bhorgiri, Cheladi, Fagane, Ghodegoan and Hadshi — five through. Dhamane and Ekveera return their own root and ride nothing. Two components stand, the East pair and the six, maintained by 6 merges + 1 refused.',
              'Hence the rider: Kruskal — the same union ledger over weight-sorted tracks. And the census’s reason for reading backward: a workload arrives before a policy does. So the engineer runs the sentence from the ask to the structure, while the book had to build it the other way round. History and decision are the same sentence, read in opposite directions.',
            ],
            answer: '(a) The arc: organisation beats brute force · the contract names the verbs · the array and the list trade their prices · the disciplines fence the ends · the tree branches and balances · the heap serves the urgent · the hash finds in one probe · the graph carries the relationships — and the doorstep hands each to its rider. (b) The parcels’ evening: a relational reachability ask → the graph with the union-find (five origins through, two cut off, roots Fagane and Dhamane) → inherited by Kruskal. (c) Backward, the sentence is the engineer’s decision ladder — the workload names the verbs, the verbs name the prices, the prices name the structure, the doorstep names the rider.',
            figures: [
              {
                caption:
                  'The arc as spine: nine stations on one rail. Organisation beats brute force (the 9 probes halved to 4). The contract (5 List, 4 Stack, 4 Queue verbs). The array and the list’s two prices (base + 144 against the 67 shifts and the 4-hop walk). The disciplines (the fares 104 and 64, the wrap). The tree (the spine’s 14 against 3, the AVL’s held 4). The heap (the 7-swap build, the 2-swap serve). The hash (one probe against the 49,752-slot waste). The graph (22 = 2E, the flood’s 6 + 1). And the doorstep last, in green: it hands each to its rider.',
                svg: ds93ArcSvg(),
              },
            ],
          },
          {
            q: 'The inheritance ledger — the book’s close, itemised. (a) Name which rider inherits each of the flagship witnesses: the 7-swap build, Harsh’s 2-swap promotion, the flood’s 6 + 1, the RR rotation, the 67-shift ripple, the wrap (7 + 1) mod 8 = 0, and the halving walk’s 4 probes. (b) For three of them, state what the rider adds that the witness alone did not name. (c) State the contract this ledger exhibits, and why it holds from both sides of the door.',
            solution: [
              'Take the witnesses in book order and match them to riders. The halving walk’s 4 probes are inherited by binary insertion sort — the walk finds the gap, the ripple seats the key — and by every halving rider through the Algorithms door. The 67-shift ripple is inherited by the array sorts, insertion sort being the ripple itself. The wrap (7 + 1) mod 8 = 0 is inherited by every buffer the Operating Systems book owns, the ready ring among them.',
              'So, continue. The RR rotation’s three pointer writes are inherited by the red-black tree — the same rotations under a colour discipline. Harsh’s 2-swap promotion is inherited by Dijkstra as decrease-key, and by the OS scheduler as the priority change. The 7-swap build and the 2-swap serve are inherited by heapsort, whole. The flood’s 6 merges + 1 refused is inherited by Kruskal as the cycle-refusing inner loop.',
              'Now, what three riders add. Heapsort adds the loop — the serve repeated n − 1 times, with the served maxima growing the sorted region from the tail. That is a policy the witness never named. Dijkstra adds relaxation — the re-scoring of frontier stations when shorter ways in appear, which turns the priority queue from a serving desk into a pricing engine. Kruskal adds the weight sort — the feeding order that turns the flood’s arbitrary ledger into a minimum spanning tree.',
              'Check the contract from both sides. From this side, the machinery and its prices are ours, and the riders’ analyses are not duplicated. From the far side, the rider is assumed to arrive owning the machinery. The Algorithms book does not re-teach the sift, the union or the rotation — because the doorstep promised the luggage.',
              'Hence the close: nine chapters of witnesses, five riders, four neighbours, one doorstep. An inheritance ledger with no orphans and no duplicates, standing open.',
            ],
            answer: '(a) The 4 probes → binary insertion and every halving rider · the 67 shifts → the array sorts (insertion sort IS the ripple) · the wrap → the OS buffers · the RR rotation → the red-black · Harsh’s promotion → Dijkstra’s decrease-key and the scheduler’s priority change · the 7-swap build and 2-swap serve → heapsort, whole · the flood’s 6 + 1 → Kruskal. (b) Heapsort adds the serve loop; Dijkstra adds relaxation; Kruskal adds the weight sort. (c) The no-duplication contract — the machinery stays here, the ride’s analysis lives at its door, and both sides hold the same list of prerequisites.',
          },
        ],
      },
    ],
  },
]


const lesson93: Lesson = {
  id: 'ds-the-doorstep-algorithms',
  number: '9.3',
  title: 'The Doorstep: Algorithms Rides the Structures',
  concepts: [
          'THE DOORSTEP NAMED: heapsort, the array sorts, Dijkstra’s frontier, Kruskal’s refusal, the red-black cousin — cross-referenced, never duplicated',
          'The cross-shelf hand-offs re-cited: Discrete Mathematics, DBMS, Operating Systems, CS:APP',
          'THE ENGINEERING CENSUS: the nine-chapter arc recited as one sentence',
          'The quietest exam family: which structure does algorithm X ride?',
          'The book’s close: the doorstep stands open — Algorithms rides these structures',
  ],
  objectives: [
          'Name the riders, one by one: what each structure lends its family in the Algorithms book',
          'Walk the four cross-shelf doors: the graph theory, the B+ on disk, the scheduler, the machine’s memory',
          'Recite the arc in one sentence: organisation through the doorstep',
          'Answer the door-step family: the rider of each named algorithm',
          'Close the book: the doorstep stands open — the machinery is the luggage',
  ],
  prerequisites: ['ds-craft-census'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks93a,
    ...blocks93b,
    ...blocks93c,
  ],
}
/* Seat 9.R — “Unit 9 Completion Review”. Part A: the FOUR builders this
   final review owns — ds9RBookMapSvg() (THE CONCEPT MAP OF THE WHOLE
   BOOK: nine stations from brute force to the graph, joined by eight
   named edges — the sort paid once, the verbs named, the verbs
   embodied, the ends fenced, the order branched, the extreme served,
   the address compressed, the relation carried — with the doorstep
   standing at the exit), ds9RFinalPlateSvg() (THE SYNTHESIS PLATE —
   every structure the book built, priced verb by verb with its own
   shipped witness, eleven rows from the array to the graph),
   ds9RArcDrillSvg() (solution — the arc drill: nine chapter rows, one
   law each, the flagship witnesses named cold) and ds9RCostDrillSvg()
   (solution — the cost drill: the three price bands with their
   witnesses and the doubling ladder) — plus the FIRST third of the
   lesson: the unit recited (3 + 1 = 4 — the book’s closing chapter;
   the whole cast of the valley; the census table; the glossary) and
   THE CONCEPT MAP (the figure, the eight edges read one by one, the
   ride across them). */

/* ------------------------------------------------------------------ */
/* THE CONCEPT MAP OF THE WHOLE BOOK — nine stations read down one      */
/* valley line: brute force (ch.1’s measured walk), organisation       */
/* (ch.1’s halving), the contract (the five verbs), the array/list    */
/* trade (ch.2-3), the disciplines (ch.4), the trees (ch.5), the      */
/* heap (ch.6), the hash (ch.7), the graph (ch.8). Eight named       */
/* edges join them — the sort paid once, the verbs named, the verbs  */
/* embodied, the ends fenced, the order branched, the extreme        */
/* served, the address compressed, the relation carried — and one    */
/* exit arrow leaves the graph’s station for the doorstep, where    */
/* every structure is handed to its rider in the Algorithms book.    */
/* ------------------------------------------------------------------ */
function ds9RBookMapSvg(): string {
  const W = 880
  const H = 1172

  const head = (x2: number, y2: number, dx: number, dy: number, col: string): string => {
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len
    const uy = dy / len
    const bx = x2 - ux * 10
    const by = y2 - uy * 10
    const w = 4
    return (
      '<polygon points="' + x2 + ',' + y2 + ' ' + (bx - uy * w).toFixed(1) + ',' + (by + ux * w).toFixed(1) + ' ' + (bx + uy * w).toFixed(1) + ',' + (by - ux * w).toFixed(1) + '" fill="' + col + '"/>'
    )
  }
  const arrow = (x1: number, y1: number, x2: number, y2: number, col: string, wd: number): string =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="' + wd + '"/>' + head(x2, y2, x2 - x1, y2 - y1, col)

  const stations: { line1: string; line2: string; line3: string; line4: string; col: string }[] = [
    { line1: 'CH. 1 · the first station', line2: 'brute force, measured', line3: 'the by-name walk: Indrayani at 9 probes', line4: 'Omkar’s 15 · the Mela’s 1,200 · the 30.5 average', col: '#2563eb' },
    { line1: 'CH. 1 · the second station', line2: 'organisation', line3: 'Kiran 47187 at 4 probes — 8 · 12 · 10 · 11', line4: '⌈log₂ 15⌉ = 4 · the ladder 60 → 6 … 1,920 → 11', col: '#7c3aed' },
    { line1: 'CH. 1 · the third station', line2: 'the contract', line3: 'the five verbs: access · search · insert · delete · length', line4: 'the ADT every later structure signs', col: '#059669' },
    { line1: 'CH. 2-3 · the fourth station', line2: 'the array/list trade', line3: 'base + 144 against the 67-shift ripple', line4: 'the reversal M4-M3-M2-M1 · the 4-hop walk', col: '#d97706' },
    { line1: 'CH. 4 · the fifth station', line2: 'the disciplines', line3: 'the ring: (7 + 1) mod 8 = 0 · top = 4', line4: 'the fares 104 and 64 · the false-full trap', col: '#2563eb' },
    { line1: 'CH. 5 · the sixth station', line2: 'the trees', line3: 'the spine 14 against the median-first 3', line4: 'the AVL height 4 · the RR rotation · the 16 nulls', col: '#7c3aed' },
    { line1: 'CH. 6 · the seventh station', line2: 'the heap', line3: 'the 7-swap build · the serve in one read', line4: 'the re-seat in 2 swaps · Kiran 91, two of sift-up', col: '#059669' },
    { line1: 'CH. 7 · the eighth station', line2: 'the hash', line3: 'one probe against the 49,752-slot waste', line4: 'the ledgers 2.0 / 1.53 · the rehash 7 → 31', col: '#d97706' },
    { line1: 'CH. 8 · the ninth station', line2: 'the graph', line3: 'the handshake 22 = 2E on 8 stations, 11 tracks', line4: 'the levels 1 / 3 / 4 · the flood: 6 merges + 1 refused', col: '#2563eb' },
  ]

  const edges: { name: string; sub: string }[] = [
    { name: 'the sort, paid once', sub: 'the line exchanged for the logarithm — 9 against 4' },
    { name: 'the verbs named', sub: 'the halving becomes a specification — five verbs' },
    { name: 'the verbs embodied', sub: 'two bodies, two prices for the same verbs' },
    { name: 'the ends fenced', sub: 'the verbs kept at the ends buy O(1) by law' },
    { name: 'the order branched', sub: 'the manifest’s halves kept standing between searches' },
    { name: 'the extreme served', sub: 'only the maximum kept — the serve line born' },
    { name: 'the address compressed', sub: 'equality in one probe — the key range refused' },
    { name: 'the relation carried', sub: 'adjacency, not order — the walk at V + E' },
  ]

  const topOf = (i: number): number => 70 + i * 112

  const station = (i: number): string => {
    const s = stations[i]
    const top = topOf(i)
    return (
      '<rect x="120" y="' + top + '" width="360" height="68" rx="9" fill="#e2e8f0" stroke="' + s.col + '" stroke-width="1.6"/>' +
      '<text x="300" y="' + (top + 17) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + s.col + '">' + s.line1 + '</text>' +
      '<text x="300" y="' + (top + 34) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + s.line2 + '</text>' +
      '<text x="300" y="' + (top + 50) + '" text-anchor="middle" font-size="12" fill="#334155">' + s.line3 + '</text>' +
      '<text x="300" y="' + (top + 64) + '" text-anchor="middle" font-size="12" fill="#64748b">' + s.line4 + '</text>'
    )
  }

  let st = ''
  for (let i = 0; i < stations.length; i++) st += station(i)

  let ed = ''
  let lb = ''
  for (let i = 0; i < edges.length; i++) {
    const top = topOf(i)
    const col = stations[i + 1].col
    ed += arrow(300, top + 71, 300, top + 105, col, 1.6)
    lb +=
      '<text x="316" y="' + (top + 88) + '" font-size="12" font-weight="700" fill="' + col + '">' + edges[i].name + '</text>' +
      '<text x="316" y="' + (top + 103) + '" font-size="12" fill="#64748b">' + edges[i].sub + '</text>'
  }

  const boundary =
    '<rect x="70" y="52" width="600" height="1004" rx="12" fill="none" stroke="#64748b" stroke-width="1.2" stroke-dasharray="7 5"/>' +
    '<text x="84" y="1050" font-size="12" font-weight="700" fill="#64748b">THE DATA STRUCTURES BOOK — nine chapters, one line</text>'

  const exit =
    arrow(300, 1058, 300, 1080, '#1e293b', 1.5) +
    '<text x="316" y="1073" font-size="12" font-weight="700" fill="#334155">the exit — every structure handed to its rider, never duplicated</text>' +
    '<rect x="100" y="1084" width="540" height="62" rx="9" fill="#1e293b" stroke="#1e293b" stroke-width="1.6"/>' +
    '<text x="370" y="1106" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">THE DOORSTEP — the Algorithms book</text>' +
    '<text x="370" y="1124" text-anchor="middle" font-size="12" fill="#ffffff">heapsort rides the heap · Dijkstra’s frontier rides the priority queue</text>' +
    '<text x="370" y="1140" text-anchor="middle" font-size="12" fill="#ffffff">Kruskal’s tree rides the union-find · the red-black rides the AVL’s law</text>'

  const title =
    '<text x="16" y="22" font-size="14" font-weight="700" fill="#1e293b">The concept map of the whole book — nine stations, eight named edges</text>' +
    '<text x="16" y="42" font-size="12" fill="#64748b">The book as one valley line, from chapter 1’s measured brute force to chapter 8’s graph — the doorstep waits at the exit.</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The concept map of the whole book, drawn as one nine-station valley line. The stations read down the line: brute force, measured, with the by-name walk finding Indrayani at 9 probes and Omkar’s 15; organisation, with Kiran 47187 at 4 probes and the ceiling of log base 2 of 15 equal to 4; the contract, the five verbs access, search, insert, delete and length; the array and list trade, berth 37 at base plus 144 against the 67-shift ripple, the reversal M4-M3-M2-M1 and the 4-hop walk; the disciplines, the ring’s 7 plus 1 mod 8 equals 0 and the fares 104 and 64; the trees, the spine 14 against the median-first 3, the AVL height 4, the RR rotation and the 16 nulls; the heap, the 7-swap build and the serve in one read; the hash, one probe against the 49,752-slot waste with the ledgers 2.0 and 1.53; and the graph, the handshake 22 equals 2E on 8 stations and 11 tracks, the frontier levels 1, 3 and 4, and the flood’s 6 merges plus 1 refused. Eight named edges join the stations: the sort paid once, the line exchanged for the logarithm, 9 against 4; the verbs named, the halving becomes a specification; the verbs embodied, two bodies and two prices for the same verbs; the ends fenced, the verbs kept at the ends buy the constant by law; the order branched, the manifest’s halves kept standing between searches; the extreme served, only the maximum kept; the address compressed, equality in one probe; and the relation carried, adjacency not order, the walk at V plus E. One exit arrow leaves the graph’s station for the doorstep of the Algorithms book, where heapsort rides the heap, Dijkstra’s frontier rides the priority queue, Kruskal’s tree rides the union-find, and the red-black rides the AVL’s law." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    title +
    boundary +
    ed +
    lb +
    st +
    exit +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE SYNTHESIS PLATE — the whole book’s structures priced on one    */
/* figure: ELEVEN rows, every structure from chapter 2’s array to     */
/* chapter 8’s graph, each carrying its find-or-peek price, its       */
/* insert-or-build price, and the flagship witness the home          */
/* chapter pinned. Two strips close the plate: the price census       */
/* (the constant first, the logarithm second, the linear when the     */
/* walk is demanded) and the honest sentence (no structure           */
/* escapes its trade).                                                */
/* ------------------------------------------------------------------ */
function ds9RFinalPlateSvg(): string {
  const W = 1000
  const H = 872

  const rows: { name: string; home: string; col: string; find1: string; find2: string; ins: string; ins2: string; w1: string; w2: string }[] = [
    { name: 'the array', home: 'chapter 2’s coach', col: '#2563eb', find1: 'read O(1) — one multiply, one add', find2: 'whichever berth the desk names', ins: 'insert O(n) — the shift ripple', ins2: 'O(1) only at the settled end', w1: 'berth 37 at base + 144 · the 67 shifts', w2: '71 at the head · the dialects 168 vs 194' },
    { name: 'the linked list', home: 'chapter 3’s rake', col: '#7c3aed', find1: 'access O(n) — the coupling walk', find2: 'no arithmetic to shorten it', ins: 'head insert O(1) — one redirect', ins2: 'two writes, no coach moves', w1: 'the reversal M4-M3-M2-M1 · two re-couplings', w2: 'the 4-hop walk to C5' },
    { name: 'the stack', home: 'chapter 4 · one open end', col: '#059669', find1: 'peek O(1) at the one end', find2: 'not a searching structure', ins: 'push O(1) · pop O(1)', ins2: 'every verb touches one end only', w1: 'top = 4, two pops to top = 2', w2: 'the fares 104 and 64 — the postfix witness' },
    { name: 'the queue ring', home: 'chapter 4 · two doors', col: '#d97706', find1: 'dequeue O(1) — the wrap', find2: 'the fair line, first in first out', ins: 'enqueue O(1)', ins2: 'the ring reuses every slot forever', w1: '(7 + 1) mod 8 = 0 · every slot reused', w2: 'the false-full trap: front 2, rear 1' },
    { name: 'the BST', home: 'chapter 5’s desk', col: '#2563eb', find1: 'search O(h) — the arrival decides', find2: '3 balanced, 14 on the spine', ins: 'insert O(h) — a failed search', ins2: 'plus one write at a null link', w1: 'the spine 14 against the median-first 3', w2: 'Kiran 47187: 11 hops against 4 probes' },
    { name: 'the AVL', home: 'chapter 5’s register', col: '#7c3aed', find1: 'search O(log n), guaranteed', find2: 'the arrival’s power revoked', ins: 'insert O(log n) + O(1) repairs', ins2: 'the rotation at the graft', w1: 'the sorted fifteen held at height 4', w2: 'under ≈ 5.75 · the RR rotation, 3 writes' },
    { name: 'the threaded tree', home: 'chapter 5’s threads', col: '#059669', find1: 'the successor in one hop', find2: 'the nulls recycled into threads', ins: 'the BST’s insert', ins2: 'the threads re-aimed, O(1) extra', w1: 'the 16 nulls recycled into hops', w2: 'the successor one hop · inorder, no stack' },
    { name: 'the B-family', home: 'chapter 5’s archive', col: '#d97706', find1: '3 node reads at a million bookings', find2: 'the fan-out flattens the tree', ins: 'one node read per level', ins2: 'the disk served in blocks', w1: 'the fan-out 100³ = 1,000,000 bookings', w2: 'DBMS’s door — the B+ on disk' },
    { name: 'the heap', home: 'chapter 6’s yard', col: '#2563eb', find1: 'peek O(1) — the root in one read', find2: 'Indrayani 96, served once', ins: 'serve and insert O(log n)', ins2: 'walks the height, not the crowd', w1: 'the 7-swap build · the serve in one read', w2: 'Jayant 26 in 2 swaps · Kiran 91 in two' },
    { name: 'the hash', home: 'chapter 7’s roster', col: '#7c3aed', find1: 'lookup O(1) on average', find2: 'the load factor decides the bill', ins: 'insert O(1) amortized', ins2: 'the rehash charged to the inserts', w1: 'one probe against the 49,752-slot waste', w2: 'the ledgers 2.0 / 1.53 · the rehash 7 → 31' },
    { name: 'the graph', home: 'chapter 8’s network', col: '#059669', find1: 'the edge test O(1) on the square', find2: 'V² = 64 cells of standing cost', ins: 'the walks O(V + E) on the lists', ins2: 'every station and track once', w1: 'the handshake 22 = 2E · 19 touches', w2: 'the flood: 6 merges + 1 refused · α(n)' },
  ]

  let body = ''
  rows.forEach((r, i) => {
    const y = 86 + i * 58
    const fill = i % 2 === 0 ? 'none' : '#e2e8f0'
    body +=
      '<rect x="20" y="' + y + '" width="960" height="52" rx="8" fill="' + fill + '" stroke="#94a3b8" stroke-width="1"/>' +
      '<rect x="20" y="' + y + '" width="7" height="52" rx="3" fill="' + r.col + '"/>' +
      '<text x="38" y="' + (y + 21) + '" font-size="13" font-weight="700" fill="#1e293b">' + r.name + '</text>' +
      '<text x="38" y="' + (y + 40) + '" font-size="12" fill="#64748b">' + r.home + '</text>' +
      '<text x="240" y="' + (y + 21) + '" font-size="12" font-weight="700" fill="#1e293b">' + r.find1 + '</text>' +
      '<text x="240" y="' + (y + 40) + '" font-size="12" fill="#334155">' + r.find2 + '</text>' +
      '<text x="470" y="' + (y + 21) + '" font-size="12" font-weight="700" fill="#1e293b">' + r.ins + '</text>' +
      '<text x="470" y="' + (y + 40) + '" font-size="12" fill="#334155">' + r.ins2 + '</text>' +
      '<text x="700" y="' + (y + 21) + '" font-size="12" fill="#1e293b">' + r.w1 + '</text>' +
      '<text x="700" y="' + (y + 40) + '" font-size="12" fill="#1e293b">' + r.w2 + '</text>'
  })

  const headers =
    '<text x="38" y="74" font-size="12" font-weight="700" fill="#334155">STRUCTURE</text>' +
    '<text x="240" y="74" font-size="12" font-weight="700" fill="#334155">FIND · PEEK</text>' +
    '<text x="470" y="74" font-size="12" font-weight="700" fill="#334155">INSERT · BUILD</text>' +
    '<text x="700" y="74" font-size="12" font-weight="700" fill="#334155">THE FLAGSHIP WITNESS</text>'

  const strip1 =
    '<rect x="20" y="730" width="960" height="66" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="36" y="750" font-size="12.5" font-weight="700" fill="#1e293b">THE PRICE CENSUS — the constant first, the logarithm second, the linear when the walk is demanded</text>' +
    '<text x="36" y="769" font-size="12" fill="#334155">five structures own a constant verb · the halved search and the AVL own the logarithm · the ripple, the walk and the scan own the linear</text>' +
    '<text x="36" y="788" font-size="12" fill="#334155">and the one deliberate quadratic — the adjacency square’s V² = 64 cells, bought for the one-read edge test</text>'

  const strip2 =
    '<rect x="20" y="806" width="960" height="56" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>' +
    '<text x="36" y="828" font-size="12.5" font-weight="700" fill="#1e293b">THE HONEST SENTENCE — no structure escapes its trade: the engineer’s first decision is which price to pay</text>' +
    '<text x="36" y="848" font-size="12" fill="#334155">the array buys its berth with the ripple · the list buys its insert with the walk · every row pays for its signature verb in another</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The synthesis plate: eleven structure rows, every structure the book built, each priced on find or peek, on insert or build, with its flagship witness. The array: read O of 1 at base plus 144, insert O of n, the 67 shifts, 71 at the head, the dialects 168 against 194. The linked list: access O of n on the coupling walk, head insert O of 1, the reversal M4-M3-M2-M1, two re-couplings, the 4-hop walk. The stack: peek, push and pop O of 1, top equals 4, the fares 104 and 64. The queue ring: the wrap 7 plus 1 mod 8 equals 0, the false-full trap with front 2 and rear 1. The BST: search O of h, the spine 14 against the median-first 3, Kiran at 11 hops against 4 probes. The AVL: search O of log n guaranteed, the sorted fifteen held at height 4 under about 5.75, the RR rotation in 3 writes. The threaded tree: the successor in one hop, the 16 nulls recycled, inorder with no stack. The B-family: 3 node reads at a million bookings, the fan-out 100 cubed. The heap: peek O of 1, serve and insert O of log n, the 7-swap build, Jayant 26 in 2 swaps. The hash: lookup O of 1 on average, one probe against the 49,752-slot waste, the ledgers 2.0 and 1.53, the rehash 7 to 31. And the graph: the edge test O of 1 on the square at V squared equals 64 cells, the walks O of V plus E on the lists, the handshake 22 equals 2E, the flood’s 6 merges plus 1 refused. Two strips close the plate: the price census, constant first, logarithm second, linear when the walk is demanded; and the honest sentence, no structure escapes its trade." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The synthesis plate — the whole book’s structures, priced</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Eleven rows from the array to the graph: every hot verb priced, every price witnessed — the synthesis adds nothing, it re-cites.</text>' +
    headers +
    body +
    strip1 +
    strip2 +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE ARC DRILL (solution figure) — the engineering census as a      */
/* recitation plate: nine chapter rows, each a chapter chip, its      */
/* one-line law and the flagship witnesses to name cold; the         */
/* register’s form strip and the one-sentence arc close the plate.   */
/* ------------------------------------------------------------------ */
function ds9RArcDrillSvg(): string {
  const W = 1000
  const H = 630

  const rows: { ch: string; col: string; law: string; cold: string }[] = [
    { ch: 'CH. 1', col: '#2563eb', law: 'organisation beats brute force · the contract names the verbs', cold: 'the 9-probe walk · Kiran’s 4 · the five verbs' },
    { ch: 'CH. 2', col: '#7c3aed', law: 'the array: the computed berth, the ripple the honest price', cold: 'base + 144 · the 67 shifts · 168 vs 194' },
    { ch: 'CH. 3', col: '#059669', law: 'the list: the coupling craft — no coach ever moves', cold: 'M4-M3-M2-M1 · two re-couplings · the 4-hop walk' },
    { ch: 'CH. 4', col: '#d97706', law: 'the disciplines fence the ends — O(1) by law', cold: '(7 + 1) mod 8 = 0 · top = 4 · the fares 104 and 64' },
    { ch: 'CH. 5', col: '#2563eb', law: 'the tree branches and balances — the arrival’s power revoked', cold: 'the spine 14 · the AVL height 4 · the RR rotation' },
    { ch: 'CH. 6', col: '#7c3aed', law: 'the heap serves the urgent — the extreme in one read', cold: 'the 7-swap build · 2 swaps against the 10-read scan' },
    { ch: 'CH. 7', col: '#059669', law: 'the hash finds in one probe — the load factor managed', cold: 'm = 7 · the ledgers 2.0 / 1.53 · the rehash 7 → 31' },
    { ch: 'CH. 8', col: '#d97706', law: 'the graph carries the relationships — adjacency, not order', cold: 'the handshake 22 = 2E · the levels 1 / 3 / 4 · 6 + 1' },
    { ch: 'CH. 9', col: '#1e293b', law: 'the synthesis and the doorstep — priced, censused, handed on', cold: 'the cost plate · the twelve families · the riders' },
  ]

  let body = ''
  rows.forEach((r, i) => {
    const y = 86 + i * 44
    const fill = i % 2 === 0 ? 'none' : '#e2e8f0'
    body +=
      '<rect x="16" y="' + y + '" width="968" height="38" rx="7" fill="' + fill + '" stroke="#94a3b8" stroke-width="1"/>' +
      '<rect x="26" y="' + (y + 7) + '" width="58" height="24" rx="12" fill="' + r.col + '"/>' +
      '<text x="55" y="' + (y + 23.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + r.ch + '</text>' +
      '<text x="98" y="' + (y + 24) + '" font-size="12.5" font-weight="700" fill="#1e293b">' + r.law + '</text>' +
      '<text x="510" y="' + (y + 24) + '" font-size="12" fill="#334155">' + r.cold + '</text>'
  })

  const headers =
    '<text x="98" y="76" font-size="12" font-weight="700" fill="#64748b">THE ONE-LINE LAW</text>' +
    '<text x="510" y="76" font-size="12" font-weight="700" fill="#64748b">NAME COLD — THE FLAGSHIP WITNESSES</text>'

  const strip1 =
    '<rect x="16" y="490" width="968" height="50" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="511" font-size="12.5" font-weight="700" fill="#1e293b">THE REGISTER’S FORM — cover the law column, recite the arc from chapter 1, then check</text>' +
    '<text x="32" y="530" font-size="12" fill="#334155">nine chapters, one sentence each — recite, then check: the drill’s standing discipline since chapter 1</text>'

  const strip2 =
    '<rect x="16" y="548" width="968" height="66" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>' +
    '<text x="32" y="570" font-size="12.5" font-weight="700" fill="#1e293b">THE ONE-SENTENCE ARC — the book in one breath</text>' +
    '<text x="32" y="590" font-size="12" fill="#334155">organisation beats brute force · the contract names the verbs · the array and the list trade · the disciplines fence the ends</text>' +
    '<text x="32" y="608" font-size="12" fill="#334155">the tree branches and balances · the heap serves the urgent · the hash finds · the graph carries — the doorstep hands each to its rider</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The arc drill plate: nine chapter rows for recitation, each with its one-line law and its flagship witnesses to name cold. Chapter one: organisation beats brute force and the contract names the verbs — the 9-probe walk, Kiran’s 4, the five verbs. Chapter two: the array’s computed berth with the ripple as the honest price — base plus 144, the 67 shifts, the dialects 168 against 194. Chapter three: the list’s coupling craft — M4-M3-M2-M1, two re-couplings, the 4-hop walk. Chapter four: the disciplines fence the ends at O of 1 by law — 7 plus 1 mod 8 equals 0, top equals 4, the fares 104 and 64. Chapter five: the tree branches and balances — the spine 14, the AVL height 4, the RR rotation. Chapter six: the heap serves the urgent — the 7-swap build, 2 swaps against the 10-read scan. Chapter seven: the hash finds in one probe — m equals 7, the ledgers 2.0 and 1.53, the rehash 7 to 31. Chapter eight: the graph carries the relationships — the handshake 22 equals 2E, the levels 1, 3 and 4, 6 merges plus 1 refused. Chapter nine: the synthesis and the doorstep — the cost plate, the twelve families, the riders. The register’s form: cover the law column, recite the arc from chapter 1, then check. The one-sentence arc closes the plate." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The arc drill — nine chapters, one sentence each, recited cold</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">The engineering census as a drill plate: cover a column, recite the arc from chapter 1, then check — every witness a shipped number.</text>' +
    headers +
    body +
    strip1 +
    strip2 +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE COST DRILL (solution figure) — the growth census as a         */
/* recitation plate: three price bands — the constants, the          */
/* logarithms, the linears — each with its witness chips, the         */
/* doubling ladder strip, and the register’s form strip.             */
/* ------------------------------------------------------------------ */
function ds9RCostDrillSvg(): string {
  const W = 1000
  const H = 616

  const chips = (labels: string[], x0: number, y0: number, maxW: number, color: string): string => {
    let s = ''
    let x = x0
    let y = y0
    labels.forEach((lb) => {
      const w = 16 + lb.length * 6.2
      if (x + w > x0 + maxW) {
        x = x0
        y += 30
      }
      s +=
        '<rect x="' + x.toFixed(1) + '" y="' + y + '" width="' + w.toFixed(1) + '" height="22" rx="11" fill="#e2e8f0" stroke="' + color + '" stroke-width="1.4"/>' +
        '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (y + 15) + '" text-anchor="middle" font-size="12" fill="#1e293b">' + lb + '</text>'
      x += w + 10
    })
    return s
  }

  const band = (top: number, color: string, title: string, sub: string, labels: string[]): string =>
    '<rect x="16" y="' + top + '" width="968" height="122" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<rect x="16" y="' + top + '" width="7" height="122" rx="3" fill="' + color + '"/>' +
    '<text x="36" y="' + (top + 26) + '" font-size="13" font-weight="700" fill="#1e293b">' + title + '</text>' +
    '<text x="36" y="' + (top + 46) + '" font-size="12" fill="#64748b">' + sub + '</text>' +
    chips(labels, 36, top + 60, 900, color)

  const b1 = band(
    64, '#059669',
    'THE CONSTANTS — O(1), the book’s most-purchased price',
    'five structures own at least one constant verb — the price that does not move when the valley doubles',
    ['the berth read — base + 144', 'the stack’s verbs — top = 4', 'the ring’s wrap — (7 + 1) mod 8 = 0', 'the heap’s peek — Indrayani 96, one read', 'the hash’s probe — one, the lane free']
  )
  const b2 = band(
    200, '#7c3aed',
    'THE LOGARITHMS — O(log n), the second most-purchased price',
    'each doubling adds exactly one step — the price the balanced structures guarantee',
    ['the halved search — ⌈log₂ 15⌉ = 4', 'the AVL — height 4 under ≈ 5.75', 'the heap’s sift — 2 swaps', 'the rehash — 7 → 31, amortized', 'the balanced walk — at most 5 nodes']
  )
  const b3 = band(
    336, '#d97706',
    'THE LINEARS — O(n) and O(V + E), when the walk is demanded',
    'the price doubles when the input doubles — purchased when the workload demands the walk',
    ['the ripple — 67 shifts', 'the coupling walk — 4 hops', 'the waitlist scan — 10 reads', 'the graph walk — V + E = 19 touches', 'the one quadratic — the square’s V² = 64']
  )

  const ladder =
    '<rect x="16" y="472" width="968" height="66" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="494" font-size="12.5" font-weight="700" fill="#1e293b">THE DOUBLING LADDER — 60 → 6 · 120 → 7 · 240 → 8 · 480 → 9 · 960 → 10 · 1,920 → 11</text>' +
    '<text x="32" y="514" font-size="12" fill="#334155">each doubling adds exactly one probe — while the linear prices double: 67 shifts on the 72-berth coach becomes 143 on the 144-berth coach</text>' +
    '<text x="32" y="532" font-size="12" fill="#64748b">the constant does not move at all — the three classes’ doubling behaviour is the whole forecasting lesson</text>'

  const drill =
    '<rect x="16" y="548" width="968" height="52" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>' +
    '<text x="32" y="570" font-size="12.5" font-weight="700" fill="#1e293b">THE REGISTER’S FORM — cover a band, recite its witnesses cold, then check</text>' +
    '<text x="32" y="590" font-size="12" fill="#334155">the price is the class; the witness is the receipt — and the class names what happens when the valley doubles</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The cost drill plate: the growth census as three price bands with witness chips. The constants band: the berth read at base plus 144, the stack’s verbs at top equals 4, the ring’s wrap at 7 plus 1 mod 8 equals 0, the heap’s peek with Indrayani 96 in one read, and the hash’s one probe when the lane is free. The logarithms band: the halved search at the ceiling of log base 2 of 15 equals 4, the AVL held at height 4 under about 5.75, the heap’s 2-swap sift, the rehash 7 to 31 on the amortized line, and the balanced walk’s at most 5 nodes. The linears band: the 67-shift ripple, the 4-hop coupling walk, the 10-read waitlist scan, the graph walk at V plus E equals 19 touches, and the one deliberate quadratic, the square’s V squared equals 64 cells. The doubling ladder strip: 60 to 6, 120 to 7, 240 to 8, 480 to 9, 960 to 10 and 1,920 to 11 — each doubling adds exactly one probe while the linear prices double, 67 shifts becoming 143 on the 144-berth coach. The register’s form strip: cover a band, recite its witnesses cold, then check — the price is the class and the witness is the receipt." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The cost drill — the price census, recited cold</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Three bands, every witness a shipped number: cover a band, recite its witnesses, then check — the class names the doubling behaviour.</text>' +
    b1 +
    b2 +
    b3 +
    ladder +
    drill +
    '</svg>'
  )
}

export const blocks9Ra: Block[] = [
  { kind: 'heading', text: 'The unit, said aloud — the last chapter of the book' },

  {
    kind: 'para',
    text: 'Unit 8’s completion review ended at a signed door. The sign read: chapter 9 will fold the whole book. This unit is the other side of that door. And there is no door after it. Three content seats plus this review make four lessons. 9.1 laid the structure map with costs. 9.2 ran the craft census. 9.3 stood at the doorstep to Algorithms. And 9.R — this review — makes you recite the book until the witnesses answer before you think. Chapters 1 through 8 each built or priced structures. Chapter 9 builds nothing at all. It is the **synthesis** chapter — the one that only lays the older chapters side by side — and its law is absolute: every number it prints is a number an earlier chapter already pinned. The book’s status flips to complete at the end of this lesson. That flip is not a ceremony. It means every structure has been priced, every craft censused, and every rider named at the door. The review you are reading is therefore the book’s last lesson, and its four sections are the whole book pressed small: the concept map, the book census re-run, the craft census at book scale, and the close. Take a breath before the recital begins. You walked eight chapters to stand here, and you have earned this view.',
  },

  {
    kind: 'para',
    text: 'The world is the book’s own, whole and final: the Amba Valley Railway, in full cast, said once more because every witness below rides it. Here is the 8:05’s manifest, with fifteen bookings sorted by PNR. Harsh 45264 sits at position 8. Indrayani 45905 sits at position 9. Jayant 46546 sits at position 10. Kiran 47187 sits at position 11. The absent 46000 would land in the gap between Indrayani and Jayant. Here is the seventy-two-berth coach, where berth 37 lives at base + 144 and one insert once rippled 67 shifts. Here is the rake of coupled coaches, C1 through C5 behind the engine, that the reversal M4-M3-M2-M1 turned in four turns. Here is the fares desk, where (40 + 12) × 2 charges 104 and 40 + 12 × 2 charges 64. Here is the priority yard of ten riders, with Indrayani 96 at the root. Here is the fifteen-key roster, hashed into m = 7 lanes. And here is the maintenance map — eight stations, eleven tracks — with the monsoon flood waiting to sever four cross-zone tracks. Thirty-six shipped lessons built this cast. This review re-runs it. No number below is borrowed from anywhere. Say each number out loud once. That is how the cast settles in.',
  },

  {
    kind: 'para',
    text: 'Recite the unit’s three receipts exactly. A review that cannot name what it owes is just a summary. 9.1’s receipt is the cost plate. Nine structures sit on it — the array, the list, the stack, the queue, the BST, the AVL, the heap, the hash, the graph — each with its hot verbs priced and its own shipped witness beside the price. Then come the two prices, named honestly: the array buys its $O(1)$ berth with the 67-shift ripple, and the list buys its $O(1)$ insert with the 4-hop walk. Then the choice table — given the workload, name the structure. Then the growth census — the constant first, the logarithm second, the linear when the walk is demanded. 9.2’s receipt is the craft census: twelve trace families re-counted with their chapters of origin, from ch.1’s binary search walk to ch.8’s union ledger — plus the fresh drills law, the four-week revision ladder, and the two registers: the GATE traces as the multiple-choice face and the implementation sets as the laboratory face. 9.3’s receipt is the doorstep. The riders are named there — heapsort on the heap, Dijkstra’s frontier on the priority queue, Kruskal’s tree on the union-find, the red-black tree as the AVL’s cousin — along with the cross-shelf hand-offs and the engineering census: structure choice is the engineer’s first decision. Three receipts, three seats, one fold. Say the fold line once more. The whole unit fits in your hand.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'the synthesis law', def: 'the closing chapter’s one rule, with no exceptions — every number the chapter prints is a number an earlier chapter already pinned; the synthesis adds nothing new, it just lays the witnesses side by side' },
      { term: 'the census fold', def: 'the review’s closing arithmetic — 9 chapters, 40 lessons (36 shipped plus this chapter’s four), roughly 460,000 words — the book’s whole ledger folded into one line' },
      { term: 'the cost plate', def: 'the synthesis plate — every structure the book built, priced again verb by verb, each price backed by a witness the chapters already shipped. Read it like a menu of prices' },
      { term: 'the choice table', def: 'the table of choices — given the workload, name the structure; one row per priced structure, and every call is backed by a shipped witness' },
      { term: 'the growth census', def: 'the count of prices — the constant $O(1)$ the book bought most often, the logarithm second, the linear when the walk is demanded, and the one on-purpose quadratic at $V^2 = 64$ cells' },
      { term: 'the two prices', def: 'the honest sentence of the linear trade — the array buys its $O(1)$ berth with the 67-shift ripple; the list buys its $O(1)$ insert with the 4-hop walk; no structure escapes its trade' },
      { term: 'the trace family', def: 'a named shape of hand-work — the binary search walk, the address arithmetic, the pointer walks, the ring arithmetic, the conversions, the traversals, the BST walks, the rotations, the heapify traces, the hash censuses, the orders, the union ledger: twelve families in all, from eight chapters of origin' },
      { term: 'the fresh drills law', def: 'the review’s craft rule — the census names the family and its flagship witness; the re-walk belongs to the home chapter’s own exercises' },
      { term: 'the week plan', def: 'the four-week revision ladder — week 1 the linear structures (ch.2-4); week 2 the trees (ch.5-6); week 3 the hash and the graph (ch.7-8); week 4 the synthesis plate and the whole trace census' },
      { term: 'the two registers', def: 'the one craft, examined in two ways — the GATE traces as the multiple-choice face, the university implementation sets as the laboratory face, both riding the same census' },
      { term: 'the doorstep', def: 'the book’s far door — the Algorithms book, whose families ride these structures: heapsort, Dijkstra’s priority queue, Kruskal’s union-find, the red-black tree. Cross it, and the riding begins' },
      { term: 'the no-duplication contract', def: 'the shelf’s standing law — cross-references end at named doors (Discrete Mathematics, DBMS, Operating Systems, CS:APP); nothing is taught twice on the same shelf' },
      { term: 'the engineering census', def: 'the close’s recital — structure choice is the engineer’s first decision, and the nine-chapter arc says that choice in one sentence' },
      { term: 'the flagship witness', def: 'the one number a chapter is famous for — Kiran’s 4 probes, base + 144, M4-M3-M2-M1, (7 + 1) mod 8 = 0, the RR rotation, the 7-swap build, the 49,752-slot waste, the 6 merges + 1 refused. Every chapter owns one' },
      { term: 'the concept map', def: 'the dependency audit — nine stations from brute force to the graph, eight named edges, one exit to the doorstep; learn the edges and you can rebuild the book’s whole plot from an empty page' },
      { term: 'the census re-run', def: 'the review’s method — every flagship witness named once more on the synthesis plate, each re-derived in one step, never invented' },
      { term: 'the doubling ladder', def: 'the logarithm’s shape — 60 → 6, 120 → 7, 240 → 8, 480 → 9, 960 → 10, 1,920 → 11: each time the input doubles, exactly one more probe is added' },
      { term: 'the price census', def: 'the fold of the cost plate — the constant first, the logarithm second, the linear third; the class tells you what happens to the bill when the valley doubles' },
    ],
  },

  {
    kind: 'table',
    caption: 'The unit census — three content seats and the review, each with its flagship witnesses and its one-line law. Every number comes back in this review’s census section, re-walked in one step. Read it as a roll call.',
    head: ['Seat', 'The seat’s name', 'Its flagship witnesses', 'Its one-line law'],
    rows: [
      ['9.1', 'The Structure Map with Costs', 'the cost plate’s nine rows — berth 37 at base + 144 and the 67 shifts; the reversal M4-M3-M2-M1 against the 4-hop walk; the spine 14 against the median-first 3; the AVL height 4 under 1.44 · log₂ 16 ≈ 5.75; the 2-swap serve against the 10-read scan; one probe against the 49,752-slot waste; the handshake 22 = 2E — plus the choice table and the growth census', 'every verb priced with the chapter’s own witness — and no structure escapes its trade'],
      ['9.2', 'The Craft Census', 'the twelve trace families with their chapters of origin — the binary search walk, the address arithmetic, the pointer walks, the ring arithmetic, the expression conversions, the traversal censuses, the BST walks, the rotations, the heapify traces, the hash censuses, the BFS/DFS orders, the union ledger — plus the week plan and the two registers', 'the census names the family; the drills own the walk'],
      ['9.3', 'The Doorstep: Algorithms Rides the Structures', 'the riders named — heapsort, Dijkstra’s priority queue, Kruskal’s union-find, the red-black tree; the cross-shelf doors — Discrete Mathematics, DBMS, Operating Systems, CS:APP; the engineering census recited in one sentence', 'the structures are the track; the algorithms are the trains'],
      ['9.R', 'Unit 9 Completion Review', 'every witness above, re-run once more on the synthesis plate — plus the book’s concept map, the census fold, and the close', 'recite the book until it answers before you think — then step through the door'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the table the way an auditor would: one column at a time. The seat names are the unit’s table of contents, word for word. The third column is concrete. It never says “various structures”. It says a berth at base + 144. It says a rake turned in four turns. It says a spine of 14 against a median-first 3, a serve in 2 swaps against a 10-candidate scan, a 49,752-slot waste refused, a handshake summing to 22. Every count was computed, not asserted, by the seat that owns it. The law column is the unit’s spine in four sentences. The plate prices. The census names. The doorstep hands on. The review makes it answer before you think. And look at what the fourth row does not claim. It claims no new witnesses at all. The review’s witnesses are the three seats’ witnesses. Those are the eight chapters’ witnesses. That is the chain of custody the synthesis law demands, and this lesson keeps it. That honesty is the whole review method.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why this unit is the book’s last',
    text: 'A textbook’s closing chapter can be written two ways. One way adds one more topic at the end, like an appendix. The other way folds everything already shipped. This book chose the fold. That choice is a claim about how structures are learned. They are not nine chapters of trivia. They are one map of prices, one census of craft, and one doorstep of riders. The fold is why nothing here is new. A new number in the final lesson would prove the map incomplete. And the map is complete: 9 chapters, 40 lessons, every structure priced with its own witness. The shelf’s other books wait exactly here. The Algorithms book rides these structures into its sorting and shortest-path families. Discrete Mathematics owns the graph theory and the logarithm algebra. DBMS owns the B+ on disk. Operating Systems owns the scheduler riding the priority queue. CS:APP owns the machine’s memory view. Every cross-reference ends at a named door. The last door this book owns is the one this review closes. The fold is the book’s goodbye, said with numbers.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. The unit census, said out loud',
    steps: [
      'Take 9.1 first: the cost plate, with nine structures priced verb by verb. It has three companions. The two prices: the array’s berth against its ripple, the list’s insert against its walk. The choice table: the workload names the structure. And the growth census: the constant first, the logarithm second, and the doubling ladder 60 → 6 … 1,920 → 11.',
      'So, 9.2: the craft census — twelve trace families with their chapters of origin. It runs from ch.1’s binary search walk (Kiran at 4 probes, the absent 46000’s gap) to ch.8’s union ledger (6 merges + 1 refused). It adds the fresh drills law, the four-week ladder, and the two registers. The GATE traces read the map; the implementation sets build it.',
      'Now, 9.3: the doorstep. Heapsort is the heap laid sideways. Dijkstra’s frontier is the priority queue’s min form. Kruskal’s tree is the union-find refusing the ring’s closing track. The red-black tree is the AVL’s cousin. All are cross-referenced, never duplicated, per the shelf’s no-duplication contract.',
      'Check the unit’s own arithmetic: 3 content seats + this review = 4 lessons. Add the 36 shipped lessons of chapters 1 through 8. The book’s census reads 40 lessons in 9 chapters — the fold this review closes.',
      'Hence the review’s job in one line. Re-run the book’s witnesses — the map, the census, the craft, the close — until they answer before you think. Then leave the book standing complete at the doorstep.',
    ],
    answer: 'The unit’s receipts: 9.1’s cost plate, two prices, choice table and growth census; 9.2’s twelve trace families, fresh drills law, week plan and two registers; 9.3’s riders, cross-shelf doors and engineering census; and this review’s fold — 3 + 1 = 4 lessons, 9 chapters, 40 lessons in all.',
  },

  { kind: 'heading', text: 'The concept map of the whole book — nine stations, eight named edges' },

  {
    kind: 'para',
    text: 'A review’s honest map is a **dependency audit** — a check of which idea needed which idea first — not a decoration. So fix the grammar before the drawing. A station is a concept. It is on the map for one reason only: the station before it left a door open. That door is a question the earlier idea could receive but could not answer. An edge is the door itself. It is the precise, nameable reason the next concept had to exist. The book owns nine stations — brute force, organisation, the contract, the array/list trade, the disciplines, the trees, the heap, the hash, the graph. Eight named edges join them, and the doorstep stands at the exit, where the ninth hand-off names each structure’s rider. The count is exact, and it is worth reciting: nine stations, eight named edges, one exit. And the map’s first station is humble on purpose. It is brute force, measured, not mocked — because the book’s whole arc is one comparison: a price that multiplies with the crowd against a price that barely moves. Why does one idea need another? Watch the doors.',
  },

  {
    kind: 'para',
    text: 'Name the eight edges now, before any drawing, because each name is a sentence of book history. **The sort, paid once** runs from brute force to organisation. The by-name walk spent 9 probes on Indrayani, because the roster is PNR-sorted, not name-sorted. Kiran’s PNR was found at 4. That is the line exchanged for the logarithm — at the price of the sixty-cell sort’s 360 probe-units. **The verbs named** runs from organisation to the contract. A halved walk is not yet a structure. It becomes one only when the five verbs — access, search, insert, delete, length — say what any structure must answer. **The verbs embodied** runs from the contract to the array/list trade. The verbs need bodies, and the two bodies pay opposite prices for the same verbs. The array gives one computed fetch but a 67-shift ripple. The list gives one redirect but a 4-hop walk. **The ends fenced** runs from the trade to the disciplines. When the verbs are fenced to one end or two, the $O(1)$ is bought by law, not luck — the stack’s top = 4, the ring’s (7 + 1) mod 8 = 0, the fares 104 and 64. **The order branched** runs from the disciplines to the trees. The fair line cannot serve by priority, and the sorted question wants its halves kept standing between searches — the spine 14 against the median-first 3. **The extreme served** runs from the trees to the heap. Keep only the maximum, and the serve is one read plus 2 swaps against the waitlist’s 10-read scan. **The address compressed** runs from the heap to the hash. Equality in one probe, the key range refused — one probe against the 49,752-slot direct-address waste. **The relation carried** runs from the hash to the graph. Keys without relation could not answer who is joined to whom — the handshake 22 = 2E, the walks at V + E, the flood’s 6 merges + 1 refused. Eight edges, eight sentences — and the book’s plot rebuilds from them alone. Cover the names and try it. The plot still rebuilds.',
  },

  {
    kind: 'figure',
    caption: 'Here is the whole book as one picture. The concept map of the whole book, drawn as the valley’s own line: nine stations read downward — brute force measured (the 9-probe walk, Omkar’s 15, the Mela’s 1,200), organisation (Kiran at 4 probes, ⌈log₂ 15⌉ = 4, the ladder), the contract (the five verbs), the array/list trade (base + 144 against the 67-shift ripple, the reversal M4-M3-M2-M1), the disciplines (the ring’s (7 + 1) mod 8 = 0, the fares 104 and 64), the trees (the spine 14 against the median-first 3, the AVL height 4, the RR rotation, the 16 nulls), the heap (the 7-swap build, the serve in one read), the hash (one probe against the 49,752-slot waste, the ledgers 2.0 / 1.53) and the graph (the handshake 22 = 2E, the levels 1 / 3 / 4, the flood’s 6 merges + 1 refused) — joined by the eight named edges: the sort paid once, the verbs named, the verbs embodied, the ends fenced, the order branched, the extreme served, the address compressed, the relation carried. One exit arrow leaves the graph’s station for the doorstep — heapsort, Dijkstra’s queue, Kruskal’s union-find, the red-black tree.',
    svg: ds9RBookMapSvg(),
  },

  {
    kind: 'para',
    text: 'Now read the drawing edge by edge, with the numbers riding each one. Notice how each edge is a question the previous station could not answer. The sort, paid once is visible in the first two stations’ witnesses. The same fifteen-row roster pays 9 by name and 4 by PNR. The whole difference is the sortedness of the column asked. The verbs named is visible in the third station’s inventory: access, search, insert, delete, length. Chapter 1 drew those five verbs out of its own walks, and every later structure signed them. The verbs embodied is visible in the fourth station’s two readings: base + 144 against the 67-shift ripple on the slab; one redirect against the 4-hop walk on the rake. Same verbs, two price lists. The ends fenced is visible in the fifth station’s arithmetic: (7 + 1) mod 8 = 0, and the fares 104 and 64 — disciplines that are their own speeds. The order branched is visible in the sixth station’s contrast: the spine 14 against the median-first 3, and the AVL revoking the arrival’s power at height 4. The extreme served, the address compressed and the relation carried are visible in the last three stations’ witnesses: one read plus 2 swaps against the 10-read scan; one probe against the 49,752-slot waste; the handshake 22 = 2E and the flood’s 6 merges + 1 refused. And the exit is visible in the question the graph leaves open: what rides these structures? The Algorithms book’s families — named at the doorstep, never duplicated here. Every arrow is a promise the next chapter kept.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Do not read the book as nine unrelated chapters',
    text: 'The standing misreading of a finished book is to file its chapters as nine separate topics — “the complexity chapter, the array chapter, the list chapter” — and then reach for the right file by memory. The map refuses the filing cabinet. This is one arc, and each station is meaningless without the one before it. A binary search you cannot trace back to the sort is a trick. The 4 probes exist only because the column was paid for at 360 probe-units. An array you cannot trace back to the contract is just a slab of cells. The ripple is the price of the very same contiguity that makes base + 144 computable. A heap you cannot trace back to the disciplines is a partly sorted array. Its 2-swap serve is the priority the waitlist’s 10-read scan was scanning for. And a union-find you cannot trace back to the graph’s cycle is a party trick. The refused ring track is the flood’s own arithmetic. The register’s synthesis questions are built the other way round: given the workload, produce the structure, the price and the witness. Each answer traces back along these eight edges. Drop a rung, and the ladder above it is decoration. Keep the ladder whole. The book reads better that way.',
  },

  {
    kind: 'table',
    caption: 'The edges of the book’s concept map — the eight named edges and the exit. Each row carries the exact hand-off and the number that rides it. Every number is a shipped chapter’s own. Trace each row with a finger. The book rebuilds.',
    head: ['The edge', 'Runs', 'The exact hand-off', 'The number that rides it'],
    rows: [
      ['the sort, paid once', 'brute force → organisation', 'the unsorted column walks; the sorted column halves — organisation is bought with one sort, and one promise keeps it', '9 probes against 4 · the sixty-cell sort at 360 probe-units'],
      ['the verbs named', 'organisation → the contract', 'the halving becomes a specification: five verbs every structure must answer, no matter who builds it', 'access · search · insert · delete · length'],
      ['the verbs embodied', 'the contract → the array/list trade', 'the verbs need bodies, and the two bodies pay opposite prices for the same verbs', 'base + 144 against the 67 shifts · one redirect against the 4-hop walk'],
      ['the ends fenced', 'the array/list trade → the disciplines', 'the trade’s lesson — choose the price — becomes law when the verbs are fenced to the ends', 'top = 4 · (7 + 1) mod 8 = 0 · the fares 104 and 64'],
      ['the order branched', 'the disciplines → the trees', 'the fair line cannot serve by priority; the sorted question wants its halves standing between searches', 'the spine 14 against the median-first 3 · the AVL height 4 · the RR rotation'],
      ['the extreme served', 'the trees → the heap', 'the tree keeps the whole order; the serve line needs only the maximum — the partial order at the root', 'one read + 2 swaps against 4.2’s 10-candidate scan · the 7-swap build'],
      ['the address compressed', 'the heap → the hash', 'the extreme found, the equality question remains — the key compressed into a lane, the key range refused', 'one probe against the 49,752-slot waste · the ledgers 2.0 / 1.53 · the rehash 7 → 31'],
      ['the relation carried', 'the hash → the graph', 'the hash keeps keys without relation; the relationship question needs adjacency — two storages, two walks, one answer craft', 'the handshake 22 = 2E · the walks at V + E = 19 touches · 6 merges + 1 refused'],
      ['the exit — the doorstep', 'the graph → the Algorithms book', 'every structure priced, every craft censused — each handed to its rider at a named door, never duplicated', 'heapsort · Dijkstra’s queue · Kruskal’s union-find · the red-black tree'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 2. Ride the map — the whole book’s hand-offs in numbers',
    steps: [
      'Take the first crossing, the sort paid once. The by-name walk reads positions 1 through 9 for Indrayani — the roster is PNR-sorted, and names did not inherit the order. The PNR walk reads 8, 12, 10, 11 for Kiran — $\\lceil \\log_2 15 \\rceil = 4$, because $2^3 = 8 < 15 \\le 16 = 2^4$. And the absent 46000 pays the same four before landing in the gap between 45905 and 46546.',
      'So, cross the verbs embodied. The contract’s five verbs take their two bodies. The array answers access in one computed fetch — base + 4 × 36 = base + 144 — and charges insert 67 shifts at berth 5 (72 − 5, and 71 at the head). The list answers insert in one redirect and two writes, and charges access the 4-hop walk to C5, one hop per coupling.',
      'Now, cross the order branched and the extreme served together. The fifteen keys grafted sorted degenerate to the spine of 14 — Kiran found at probe 11. The median-first build stands at height 3 and finds him at probe 4. And when only the maximum matters, the heap keeps it at the root: Indrayani 96 served in one read, the re-seat done in 2 swaps, against the waitlist’s 10 reads a serve.',
      'Check the last two crossings. The address compressed: one probe when the lane is free, against the direct-address counterfactual of 49,752 cells for 15 passengers. And the relation carried: the maintenance map’s degree census summing 22 = 2 × 11, with the walks touching 8 heads and 22 entries once each — V + E = 19.',
      'Hence the exit in one line. Nine stations crossed, and every hand-off carries a number the book already pinned. At the doorstep each structure meets its rider: the heap to heapsort, the priority queue to Dijkstra, the union-find to Kruskal, the balanced tree’s cousin to the exam register.',
    ],
    answer: 'The ride in one line: 9 against 4 (the sort) → the five verbs (the contract) → base + 144 against 67 shifts, one redirect against 4 hops (the trade) → (7 + 1) mod 8 = 0 and the fares 104 / 64 (the disciplines) → the spine 14 against the median-first 3, height 4 under ≈ 5.75 (the trees) → one read + 2 swaps against 10 reads (the heap) → one probe against 49,752 slots (the hash) → 22 = 2E and 6 merges + 1 refused (the graph) → the doorstep, the riders named.',
  },
]

/* Seat 9.R — “Unit 9 Completion Review”. Part B: the MIDDLE third —
   THE BOOK CENSUS RE-UN (pin R02): every flagship witness from ch.1’s
   9-probe by-name walk to ch.8’s union ledger named once more on the
   synthesis plate — chapter by chapter, re-derived in one step each
   (the berth 144, the 67 shifts, the reversal M4-M3-M2-M1, the ring
   (7 + 1) mod 8 = 0, the fares 104 / 64, the spine 14 against the
   median-first 3, Kiran 11 against 4, the AVL height 4 under the
   1.44 bound, the RR rotation, the 7-swap build, the 49,752-slot
   waste, the ledgers 2.0 / 1.53, the handshake 22 = 2E, the flood’s
   6 merges + 1 refused) — then the synthesis plate figure
   ds9RFinalPlateSvg(), the price census read off it, the flagship
   witness census table, Illustrations 3 and 4, the two standing
   formulas, and the trade theorem. */

export const blocks9Rb: Block[] = [
  { kind: 'heading', text: 'The book census re-run — every flagship witness, once more' },

  {
    kind: 'para',
    text: 'A completion review owes the book one service no other lesson can perform: the **census re-run**. That means every flagship witness is named once more, in the book’s own order, each with a one-step re-derivation. The quick re-derivation proves the number was computed, not memorised. The method is the synthesis law stated as a procedure. Take the chapter. Take its witness. Re-derive the number in a single step. Move on. No re-walk. No new drills. No invented numbers. The walks belong to the home chapters, and the drills belong to their exercises. What follows is the whole book on one plate of prose: eight chapters of witnesses, then the synthesis chapter’s own three receipts, each witness carrying the number that made it famous. Read it as the auditor’s column. If any line fails to answer before you think, that line’s home lesson is the one to reopen. The review has no other purpose than to find those lines before the examination does. Slow is fine here. Cold is the goal.',
  },

  {
    kind: 'para',
    text: '**Chapter 1, re-run: the measurement and the promise.** The by-name walk first. Indrayani sits ninth on the PNR-sorted roster, so a name scan that cannot halve reads positions 1 through 9 — 9 probes. Omkar at position 15 costs the whole roster, and an absent name costs it too, because only the roster’s end can say no. The scale census: the Diwali Special’s sixty passengers pay 60 at worst and 30.5 on the average success, while the Mela’s 1,200 pay 1,200 — and the sorted answer to the same crowds pays 6 and 11, the doubling ladder’s rungs 60 → 6 … 1,920 → 11. The halved walk itself: Kiran 47187 found at positions 8, 12, 10, 11 — four probes, $\\lceil \\log_2 15 \\rceil = 4$, because $2^3 = 8 < 15 \\le 16 = 2^4$ — and the absent 46000 paying the same four before its verdict lands in the gap between Indrayani 45905 and Jayant 46546. The organisation was paid for once: the sixty-cell sort cost 360 probe-units, the borrowed $O(n \\log n)$ scale. And the chapter’s quiet second gift was the contract — the five verbs, access, search, insert, delete and length, drawn out of the walks chapter 1 itself had already performed. That was the first station. The measurement still stands.',
  },

  {
    kind: 'para',
    text: '**Chapters 2 and 3, re-run: the two bodies.** The array’s read is one computed fetch — berth 37 rides at base + 4 × 36 = base + 144, one multiply, one add, one fetch, whichever berth the desk names. The grid dialects priced the same arithmetic twice: berth (3, 25) lands at element offset 168 row-major against 194 column-major, a 26-element disagreement. The array’s insert is the ripple. Seating a booking at berth 5 re-seats berths 6 through 72 — that is 72 − 5 = 67 shifts — and the head’s bill is 72 − 1 = 71. The list answers with the signs reversed. Its head insert is one redirect of the engine’s pointer and one write into the new car: two writes, no coach moves. An insert at a known node costs two re-couplings, against the array’s 67 shifts. The list’s access is the walk: C5 from the engine crosses the couplings C1 → C2 → C3 → C4 → C5 — 4 hops, one per coupling — and the tenth coach would cost nine. And the list’s flagship performance was the reversal M4-M3-M2-M1: four turns of the couplings, no coach moving a metre, the pointer craft that chapter 8 would re-hire for the adjacency chains. Two bodies, one contract — the trade in one line.',
  },

  {
    kind: 'para',
    text: '**Chapters 4 and 5, re-run: the fences and the branches.** The stack’s ledger is short. Top = 4 after four pushes; two pops land top = 2. Every verb is $O(1)$, because every verb touches the one open end. And the fares witness made the discipline earn its keep twice: (40 + 12) × 2 charges 104 while 40 + 12 × 2 charges 64 — the precedence the postfix forms 40 12 + 2 × and 40 12 2 × + read honestly. The queue ring wraps: (7 + 1) mod 8 = 0, slot 7 handing on to slot 0, every cell reused forever. And the false-full trap (7 riders, one free slot, front = 2, rear = 1) is the honesty that a rider counter must fence. Then the trees. The 12-node zone tree with its 11 edges carried the traversal censuses — pre, post and level. The BST’s price is the arrival’s: the sorted fifteen degenerate to the spine of 14, while the median-first build (45264 at the root, then the middles of the quarters) stands at the perfect height 3, $15 = 2^4 - 1$. Kiran 47187 is found at probe 11 on the spine and probe 4 on the balanced tree, walking 45264 → 47828 → 46546 → 47187. The AVL revoked the arrival’s power: the same sorted fifteen held at height 4, under $1.44 \\cdot \\log_2 16 \\approx 5.75$, no search above $h + 1 = 5$ nodes — the repair witnessed by the RR rotation 41207-43952-46546, one left rotation at 41207 promoting 43952, three pointer writes. The delete’s successor swap seated Indrayani 45905. The threaded tree recycled the 16 nulls — $2n - (n - 1) = n + 1 = 16$ — into successor hops. And the B-family read 3 nodes at a million bookings, the fan-out $100^3 = 1{,}000{,}000$ flattening the tree for the disk it serves. The fences, then the branches: the book’s middle, recited.',
  },

  {
    kind: 'para',
    text: '**Chapters 6 and 7, re-run: the yard and the lanes.** The heap’s build witness is the 7-swap ledger. BUILD-HEAP on the ten keys lands [96, 87, 74, 65, 26, 53, 19, 31, 42, 8]. Its serve witness is the staged comparison. Indrayani 96 leaves in one read at the root. Jayant 26 is promoted and re-seated in exactly 2 swaps, walking 2 of the height’s 3 levels — while lesson 4.2’s waitlist had scanned all 10 candidates: 10 reads, every serve. The insert rides the same law upward: Kiran 91’s arrival cost 2 swaps of sift-up, riding 11 → 5 → 2. The hash’s census begins with the waste it refused. The roster’s top key is 49751, so key-as-index addressing would demand 49,752 cells to seat 15 passengers — 49,737 standing empty forever. The chapter hashed into m = 7 lanes instead, three chains of three at the deepest, tolerating the over-full load factor $\\alpha = 15/7 \\approx 2.14$ that chaining survives. The probe ledgers priced the disciplines. Linear probing paid 30 probes over 15 keys, the average exactly 2.0, riding the primary cluster of 6 consecutive occupied cells with Omkar’s 5 the top bill. Double hashing paid 23 probes, the average 1.53. And the growth answer was the rehash: 7 → 31 slots, the load factor falling to $15/31 \\approx 0.48$, under the bound $1/(1 - \\alpha) \\approx 1.94$, on the amortized line that keeps the insert constant overall. One read at the root, one probe in the lane: the two fastest serves in the book.',
  },

  {
    kind: 'para',
    text: '**Chapter 8, re-run: the map and the flood.** The maintenance map is 8 stations joined by 11 tracks. Its degree census — Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 — sums to 22 = 2 × 11. Every track is counted at both its ends, and the ring of five stands as the cycle the tree law n − 1 forbids. The storages: the matrix’s 64 cells carry 22 non-zero (the symmetric pairs) and 42 zero, with the diagonal empty — against the list’s 22 entries riding the tracks, Ambavane’s [Bhorgiri, Cheladi, Fagane] first. The walks: breadth-first from Ambavane visits Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan, with the frontier census 1 / 3 / 4 — the whole network within two hops. Depth-first dives Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane. Both are $O(V + E)$: 19 touches on the lists. And the flood: the monsoon severs Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane and Dhamane–Ghodegoan — 7 survivors. Over the survivors the union-find runs 6 merging unions, the component count falling 8 → 2, and refuses the seventh offer, Ambavane–Fagane — the ring’s closing track, both ends already connected. The after-state: two components. The East pair [Dhamane, Ekveera] is isolated, and the six-station West+North is still one — each query priced at the near-constant $\\alpha(n)$. Two storages, two walks, one map — and the flood could not break the census.',
  },

  {
    kind: 'para',
    text: '**Chapter 9’s own receipts, re-run in one breath.** 9.1 priced the nine structures on the cost plate and named the two prices honestly — no structure escapes its trade. The choice table answered “given the workload, name the structure”. The growth census counted the purchases: constant first, logarithm second. 9.2 censused the twelve trace families with their chapters of origin and scheduled them on the four-week ladder — week 1 the linear structures, week 2 the trees, week 3 the hash and the graph, week 4 the whole map at once — with the two registers riding the same census: the GATE traces as recognition under a clock, the implementation sets as construction at a bench. 9.3 named the doorstep. Heapsort is the heap laid sideways. Dijkstra’s shortest path rides the priority queue’s min form. Kruskal’s minimum spanning tree rides the union-find — the refused ring track its standing picture. The red-black tree stands past the AVL as the balanced family’s industrial name. And the cross-shelf doors re-cited: Discrete Mathematics owns the graph theory and the logarithm algebra; DBMS owns the B+ on disk; Operating Systems owns the scheduler riding the priority queue; CS:APP owns the machine’s memory view. That is the whole book, recited — and the plate below is the same recitation, drawn. With that, the recitation is done.',
  },

  {
    kind: 'figure',
    caption: 'Here is the price list of the whole book. The synthesis plate — the whole book’s structures priced: eleven rows from the array (read O(1) at base + 144, insert the 67-shift ripple, 71 at the head, the dialects 168 vs 194) through the list (the reversal M4-M3-M2-M1, the two re-couplings, the 4-hop walk), the stack (top = 4, the fares 104 and 64), the queue ring ((7 + 1) mod 8 = 0, the false-full trap front 2 rear 1), the BST (the spine 14 against the median-first 3, Kiran 11 hops against 4 probes), the AVL (height 4 under ≈ 5.75, the RR rotation in 3 writes), the threaded tree (the 16 nulls recycled, the successor one hop, inorder with no stack), the B-family (3 node reads at a million bookings, the fan-out 100³), the heap (the 7-swap build, Jayant 26 in 2 swaps, Kiran 91 in two), the hash (one probe against the 49,752-slot waste, the ledgers 2.0 / 1.53, the rehash 7 → 31) to the graph (the edge test O(1) on the square at V² = 64, the walks O(V + E) on the lists, the handshake 22 = 2E, 6 merges + 1 refused) — closed by the price census strip and the honest sentence strip.',
    svg: ds9RFinalPlateSvg(),
  },

  {
    kind: 'para',
    text: 'Read the plate column by column, and the book’s growth story counts itself. The find-or-peek column is where the constants live. The berth read, the stack’s peek, the ring’s dequeue, the heap’s root read, the hash’s probe — five rows answer in one step, and the discipline rows own nothing else. The same column is where the logarithm lives twice: the AVL’s guaranteed $O(\\log n)$ and, one row up, the BST’s $O(h)$ that becomes logarithmic only when the arrival is kind. The insert column carries the honest prices: the array’s ripple, the list’s redirect, the trees’ grafts, the heap’s sift, the hash’s amortized seat. And the witness column is the book’s own signature — every price stamped with the number that proved it. Now count the purchases, and the census reads: the constant first, purchased five times or more; the logarithm second, purchased by the halved search, the balanced trees, the sift and the rehash; the linear third, purchased when the workload demands the walk — the ripple, the coupling walk, the candidate scan, the V + E traversal; and one deliberate quadratic, the adjacency square’s $V^2 = 64$ cells, bought for the one-read edge test and priced honestly as waste on a sparse map. Glance down the columns, and the book prices itself.',
  },

  {
    kind: 'para',
    text: 'The plate’s two oldest rows still carry the whole book’s central sentence, now at full scale. The array buys its $O(1)$ berth with the 67-shift ripple — contiguity is the gift and the price at once. The list buys its $O(1)$ insert with the 4-hop walk — the pointers that make the insert free are the pointers that forbid the stride. But the sentence did not stop at chapter 3. Every later row paid it again in its own currency. The stack and the ring escaped the trade only by shrinking it: they fenced their verbs to the ends, so the $O(1)$ is bought by law. The BST paid the arrival for its halving. The AVL paid three pointer writes per repair to revoke the arrival’s power. The heap paid the partial order — most of the order’s information deliberately discarded — for its one-read serve. The hash paid the load factor’s honesty and the rehash’s amortized walk for its one-probe average. The graph paid the two-dial arithmetic, V and E, for the relationship question no single-key structure could receive. The book’s final sentence on price is therefore not “choose the best structure” — no such row exists. It is “name the workload first, then read its row.” That is the engineer’s whole trick, learned over nine chapters.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. One roster, every price — the fifteen keys, final audit',
    steps: [
      'Take the fifteen-key register. The book has priced it in more chapters than any other witness. Now walk its prices end to end: the same keys, every growth class.',
      'So, the linear purchase. Grafted sorted into a plain BST, the fifteen become the spine of 14, and Kiran’s search reads 11 ranks — the arrival’s power priced in hops. The absent 46000 would pay 10 on the same spine, and the by-name walk on the underlying roster paid 9 for Indrayani.',
      'Now, the logarithmic purchases. The median-first build stands at height 3 — the perfect shape $15 = 2^4 - 1$ — and answers Kiran in 4 probes, walking 45264 → 47828 → 46546 → 47187. The AVL build holds the sorted arrival at height 4 under $1.44 \\cdot \\log_2 16 \\approx 5.75$, no search above 5 nodes. And the threaded build recycles the same tree’s 16 nulls into successor hops.',
      'Check the average-priced purchase. The same fifteen keys hashed into m = 7 lanes answer in one probe when the lane is free — the ledgers averaging 2.0 under linear probing against 1.53 under double hashing. That is the constant bought on average, and managed by the rehash, 7 → 31.',
      'Hence the audit’s verdict: one roster purchased the linear (9, 11), the logarithmic (4, at most 5), the amortized constant and the load-factor-managed probe — the book’s entire price list, paid by fifteen keys and witnessed line by line.',
    ],
    answer: 'One register, every price: the spine’s 11 hops and the by-name walk’s 9 (linear); the balanced tree’s 4 probes and the AVL’s at-most-5 nodes (logarithmic, the latter guaranteed under ≈ 5.75); the hash’s one probe on a free lane with the ledgers 2.0 / 1.53 (constant on average); and the 49,752-slot counterfactual pricing what the compression spared.',
  },

  {
    kind: 'table',
    caption: 'The flagship witness census — one flagship per chapter, with the number that made it famous and the lesson that pinned it. The census is the book’s table of contents, written in numbers. Say one flagship a night, and the book stays warm.',
    head: ['Chapter', 'The flagship witness', 'The number that made it famous'],
    rows: [
      ['ch.1 — the measurement and the promise', 'the by-name walk against the halved walk', '9 probes against 4 · ⌈log₂ 15⌉ = 4 · the absent 46000’s gap between 45905 and 46546 · the ladder 60 → 6 … 1,920 → 11'],
      ['ch.2 — the array', 'the computed berth against the ripple', 'berth 37 at base + 4 × 36 = base + 144 · the 67 shifts (72 − 5) · 71 at the head · the dialects 168 vs 194'],
      ['ch.3 — the linked list', 'the reversal and the walk', 'M4-M3-M2-M1 — four turns, no coach moves · two re-couplings at a known node · the 4-hop walk to C5'],
      ['ch.4 — the disciplines', 'the ring and the fares', '(7 + 1) mod 8 = 0 · the false-full trap: 7 riders, front = 2, rear = 1 · the fares 104 and 64'],
      ['ch.5 — the trees', 'the spine against the balanced build', 'the spine 14 against the median-first 3 · Kiran 11 against 4 · the AVL height 4 under 1.44 · log₂ 16 ≈ 5.75 · the RR rotation 41207-43952-46546 · the 16 nulls · 3 node reads at a million'],
      ['ch.6 — the heap', 'the 2-swap serve against the 10-read scan', 'the 7-swap build landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8] · Indrayani 96 in one read · Jayant 26 in 2 swaps · Kiran 91 riding 11 → 5 → 2'],
      ['ch.7 — the hash table', 'the one probe against the waste', 'one probe · the 49,752-slot direct-address waste (49,737 empty) · the ledgers 2.0 / 1.53 · the rehash 7 → 31, α from 2.14 to 0.48'],
      ['ch.8 — the graph', 'the handshake and the flood', '22 = 2E on 8 stations and 11 tracks · the matrix 64 / 22 / 42 · the levels 1 / 3 / 4 · 6 merges + 1 refused · 2 components at α(n)'],
      ['ch.9 — the synthesis', 'the plate, the census, the doorstep', 'the nine-structure cost plate · the twelve trace families · the riders named: heapsort, Dijkstra’s queue, Kruskal’s union-find, the red-black tree'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 4. The two prices, re-run at book scale',
    steps: [
      'Take the parcel desk’s two days one last time, because the whole book grew out of them. The lookup day: the desk asks for berth 37, and the array answers in one computed fetch — base + 4 × 36 = base + 144. The same question on the rake is the 4-hop walk to C5, one hop per coupling, with no arithmetic to shorten it.',
      'So, the arrival day. A new booking lands at the front. The list answers with one redirect and one write — no coach moves. The same arrival on the slab is the ripple: 67 shifts at berth 5 and 71 at the head, each shift a record read and written one berth along.',
      'Now, extend the sentence down the plate. The stack and the ring escaped the trade by fencing it — their verbs touch only the ends, so the law itself pays. The trees converted the trade’s arrival risk into a bounded bill — three pointer writes per rotation. The heap narrowed the trade to one extreme — the partial order discards most of the order and keeps the serve. The hash managed the trade statistically — the load factor watched, the rehash charged to the amortized line. The graph split the trade across two dials — V and E, storage against walk.',
      'Check that no row dodged: every structure on the plate pays for its signature verb in another verb of the same row — the gift and the price are one property, seen from two ends.',
      'Hence the engineer’s standing procedure, the book’s last practical lesson. Name the workload first — its hot verb, its arrival pattern, its size dial or dials. Then read the row whose expensive verb the workload will never run.',
    ],
    answer: 'The two prices at book scale: 1 fetch against 4 hops on the lookup day, 1 redirect against 67 shifts on the arrival day — and every later row pays the same law in its own currency: the fence (the disciplines), the rotation (the AVL), the partial order (the heap), the load factor (the hash), the two dials (the graph).',
  },

  {
    kind: 'formula',
    name: 'The AVL height bound — the guarantee, re-cited',
    latex: 'h \\le 1.44 \\cdot \\log_2(n + 2)',
    note: 'The balanced tree’s guaranteed logarithmic price. At the sorted fifteen, the bound reads 1.44 · log₂ 16 ≈ 5.75, and the shipped build lands at height 4 — no search above h + 1 = 5 nodes. That is the arrival’s power revoked, for the price of three pointer writes per repair. Hold the bound in your head. No shipped build ever broke it.',
  },

  {
    kind: 'formula',
    name: 'The handshake law — the graph’s census engine, re-cited',
    latex: '\\sum_{v \\in V} \\deg(v) = 2E',
    note: 'Every track contributes two stubs, so the degrees must sum to twice the edge count: 3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2 × 11 on the maintenance map. It is the fastest self-check in the register — and the even-sum corollary is its standing trap-catcher. Say the sum aloud once. It always lands even.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'No structure escapes its trade — the book’s standing law',
    text: 'The law the cost plate printed row by row, stated once at book scale: every structure buys its signature verb by paying in another verb of the same structure. The array buys the $O(1)$ berth with the $O(n)$ ripple — 67 shifts witnessed. The list buys the $O(1)$ insert with the $O(n)$ walk — 4 hops witnessed. The disciplines buy their $O(1)$ by renouncing verbs — one end or two, no middle. The BST buys its halving with the arrival’s power — the spine of 14 witnessed. The AVL converts that price to constant repairs — three pointer writes witnessed. The heap buys its $O(1)$ peek with the $O(\\log n)$ sift — 2 swaps witnessed. The hash buys its one-probe average with the load factor’s honesty and the rehash’s amortized walk — 7 → 31 witnessed. The graph buys its $V + E$ walks with the chain’s degree — or its $O(1)$ edge test with $V^2 = 64$ cells. So the engineer’s first decision is never “which structure is best”. It is always “which price will this workload actually pay?” Ask the price question first. The structure answers second.',
  },
]

/* Seat 9.R — “Unit 9 Completion Review”. Part C: the LAST third —
   THE CRAFT CENSUS AT BOOK SCALE (pin B01-B03: the twelve trace
   families re-cited with their origins; the fresh drills law; the two
   registers; the four-week ladder as a table; the CENSUS-FOLD
   algorithm), THE CLOSE (pin R04 + C03: the engineering census in
   one sentence; the riders and the cross-shelf doors re-cited; the
   census fold — 9 chapters, 40 lessons, ~460,000 words — and the
   book’s status flips to complete; Illustration 5), the quiz (pinned
   key [4, 0, 0, 1, 3]) and THE FINAL REVIEW CENSUS — thirteen
   questions across L1/L2/L3 spanning all three content seats and the
   whole book’s arc, every solution a worked chain of 4+ connective-
   led steps, with the solution builders ds9RArcDrillSvg() and
   ds9RCostDrillSvg() defined in part A and called here. */

export const blocks9Rc: Block[] = [
  { kind: 'heading', text: 'The craft census at book scale — the families and the week plan' },

  {
    kind: 'para',
    text: 'The book census re-priced the structures. The craft census re-names the hand-work that runs them. And at book scale the census is startlingly short. Twelve trace families. Eight chapters of origin. One railway. That is the entire craft the book drilled, from the first halving walk of chapter 1 to the union ledger of chapter 8. The review’s job, per the fresh drills law, is the census — not the re-walk. Name each family. Pin its chapter of origin. Recite its flagship witness cold. Then point at the home chapter’s exercises, which own the walk itself. A reader who can run the twelve families can run any question the register asks. The register’s questions are just the families with the names changed — a truth the GATE syllabus labels hide and the implementation sets honour. Twelve families. That is all the hand-work there is.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'the binary search walk (ch.1) — Kiran 47187 at 4 probes, windows 15 → 7 → 3 → 1; the absence proof: the absent 46000’s gap between Indrayani 45905 and Jayant 46546.',
      'the address arithmetic (ch.2) — berth 37 at base + 144; the grid dialects 168 vs 194, a 26-element disagreement; the ripple’s 67 shifts (72 − 5).',
      'the pointer walks (ch.3) — the reversal M4-M3-M2-M1, four turns and no coach moves; the insert’s two re-couplings at a known node against the array’s 67 shifts; the 4-hop access walk.',
      'the ring arithmetic (ch.4) — the wrap (7 + 1) mod 8 = 0; the false-full trap: 7 riders, one free slot, front = 2, rear = 1.',
      'the expression conversions (ch.4) — the fares 104 and 64; the postfix forms 40 12 + 2 × and 40 12 2 × +; the shunting yard that reads precedence with a stack.',
      'the traversal censuses (ch.5) — pre, post and level on the 12-node zone tree with its 11 edges; every node twice, every edge once.',
      'the BST walks (ch.5) — the insert, the search, the delete with the successor swap: Indrayani 45905 takes the seat.',
      'the rotations (ch.5) — the RR witness 41207 → 43952 → 46546, one left rotation and three pointer writes; the four cases of the rebalance.',
      'the heapify traces (ch.6) — the 7-swap build landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8]; Kiran 91 riding 11 → 5 → 2 in two swaps of sift-up; the extract landing, Jayant 26 re-seated in 2 swaps.',
      'the hash censuses (ch.7) — the m = 7 lanes, three chains of three at the deepest; the waste: 49,752 slots; the rehash 7 → 31; the probe ledgers 2.0 against 1.53.',
      'the BFS / DFS orders (ch.8) — the frontier census 1 + 3 + 4 = 8; the deepest-first dive through the eight-station corridor.',
      'the union ledger (ch.8) — 6 merges + 1 refused, the component count 8 → 2; find before merge, and the refusal certifies the cycle.',
    ],
  },

  {
    kind: 'para',
    text: 'The fresh drills law holds at book scale exactly as it held at chapter scale. The census names the family. The re-walk stays with the home chapter’s exercises. What the review adds is the schedule — the four-week revision ladder, which owns the families in the book’s dependency order — and the two examinations that will ask them. The GATE traces are the multiple-choice face: recognition under a clock, five options, the family recognised by its signature move. The university implementation sets are the laboratory face: construction at a bench — the ring built and fenced, the rebalance coded, the flood run. Both ride the same census: twelve families, every number a shipped witness. Neither face invents a number the other has not pinned. And the register’s standing synthesis question sits above them both: given the workload, name the structure. That is the choice table of 9.1 printed as an examination family — the book’s whole map pressed into one question form. Two faces, one census. No number is invented on either side.',
  },

  {
    kind: 'table',
    caption: 'The week plan — the four-week revision ladder, re-cited at the book’s close. Each week is one pass, two drills, one re-pricing; week 4 runs the whole map at once. One week at a time.',
    head: ['Week', 'The ground', 'The families re-censused', 'Name cold'],
    rows: [
      ['week 1', 'the linear structures · ch.2-4, opened by ch.1’s search walk', 'the binary search walk · the address arithmetic · the pointer walks · the ring arithmetic · the expression conversions', 'berth 37 at base + 144 · M4-M3-M2-M1 · (7 + 1) mod 8 = 0 · the fares 104 and 64'],
      ['week 2', 'the trees · ch.5-6', 'the traversal censuses · the BST walks · the rotations · the heapify traces', 'the successor swap 45905 · the RR rotation 41207-43952-46546 · the 7-swap build · Kiran 91 riding 11 → 5 → 2'],
      ['week 3', 'the hash and the graph · ch.7-8', 'the hash censuses with the probe ledgers · the BFS/DFS orders · the union ledger', 'm = 7 · the ledgers 2.0 vs 1.53 · the levels 1 + 3 + 4 = 8 · 6 merges + 1 refused'],
      ['week 4', 'the synthesis · ch.9', 'the structure map with costs · the craft census · the doorstep', 'the choice table · the doubling ladder 60 → 6 … 1,920 → 11 · the two registers · the riders named'],
    ],
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The register’s favourites, at book scale',
    text: 'Four forms dominate the synthesis questions, and all four are folds. The choice question — “given this workload, name the structure” — is answered from the choice table: the hot verb names the row. The price question — “what does this verb cost, and what is the receipt?” — is answered from the plate: 4 probes, 2 swaps, 67 shifts, one probe, each with its witness. The trace question — “what is the next move of this walk?” — is answered from the families: name the mid, wrap the index, take the successor, find before merge. And the door-step question — “which structure does algorithm X ride?” — is the register’s quietest and most reliable member. Heapsort rides the heap; Dijkstra the priority queue; Kruskal the union-find; the red-black the balanced family. Practise the censuses, and the families will keep themselves. Meet all four forms, and the register holds no surprises.',
  },

  {
    kind: 'algorithm',
    title: 'CENSUS-FOLD — the review’s register, run over the whole book',
    lines: [
      { code: 'for each station of the map, from brute force to the graph:', note: 'nine stations, in the book’s own order' },
      { code: '  name the structure and its home chapter', note: 'the array is ch.2’s, the heap ch.6’s, the graph ch.8’s' },
      { code: '  recite its flagship witness cold, with the number', note: 'base + 144 · M4-M3-M2-M1 · the 7-swap build · 22 = 2E' },
      { code: '  price its hot verbs against the synthesis plate', note: 'the constant, the logarithm, the linear — each with its receipt' },
      { code: '  name the trace family the drills trained', note: 'twelve families, eight chapters of origin' },
      { code: '  name the rider waiting at the doorstep', note: 'heapsort · Dijkstra’s queue · Kruskal’s union-find · the red-black' },
      { code: 'close the book: status ← complete', note: 'the census fold — 9 chapters, 40 lessons, every witness named once more' },
    ],
    note: 'The fold is the review itself, written as a drill: recite, price, name, check — and the last line is the only state change the synthesis chapter is allowed to make.',
  },

  { kind: 'heading', text: 'The close — the doorstep stands open' },

  {
    kind: 'para',
    text: 'The engineering census deserves the book’s next-to-last paragraph, because it is the sentence the nine chapters were building all along. Structure choice is the engineer’s first decision. Before any algorithm is written, before any line is coded, the question “what should hold this data?” has already set the price of every verb to follow. And the book’s arc is that decision’s family tree, recited in one breath: organisation beats brute force, the contract names the verbs, the array and the list trade their prices, the disciplines fence the ends, the tree branches and balances, the heap serves the urgent, the hash finds in one probe, the graph carries the relationships — and the doorstep hands each to its rider. Every clause is a chapter. Every chapter is a clause. And the sentence’s grammar never once needed a number the book had not already pinned. Say the sentence once more, slowly. The book is that sentence.',
  },

  {
    kind: 'para',
    text: 'The riders, named one last time at the door. Heapsort is the heap laid sideways — the sift re-hired as a sort, the array’s own cells wearing the yard’s law. Dijkstra’s shortest path rides the priority queue — the heap’s min form serving the frontier, the lesson the yard taught at one end, now pointed at a graph’s weights. Kruskal’s minimum spanning tree rides the union-find — every refused union is a cycle the spanning tree declines to buy, and this book’s refused ring track, Ambavane–Fagane, is its standing picture. The red-black tree stands past the AVL as the balanced family’s industrial name — the cousin in the exam register. And the cross-shelf doors, re-cited, because every cross-reference the book made ends at a named one: Discrete Mathematics owns the graph theory and the logarithm algebra; Database Management Systems owns the B+ on disk; Operating Systems owns the scheduler that rides the priority queue; CS:APP owns the machine’s memory view. Named forward, never duplicated — the shelf’s no-duplication contract, kept to the last line. The door is named. The riders are mounted.',
  },

  {
    kind: 'derivation',
    title: 'The census fold, computed once',
    statement: 'The book’s closing arithmetic: the census fold that flips the book’s status to complete — computed from the shipped chapters and this chapter alone.',
    steps: [
      { label: 'The chapters', formula: '8 + 1 = 9', explanation: 'Eight chapters shipped: the foundations, the linear structures, the disciplines, the trees, the heap, the hash, the graph. This chapter, the synthesis, is the ninth.' },
      { label: 'The lessons', formula: '36 + 4 = 40', explanation: 'The shipped chapters carry 36 lessons. The synthesis chapter adds its four: three content seats and this review. The book’s census reads 40 lessons.' },
      { label: 'The words', formula: '\\approx 460{,}000', explanation: 'The ledger the shelf kept across the nine chapters reads roughly 460,000 words. The long-form bar held to the end — roughly eleven and a half thousand words a lesson on average.' },
      { label: 'The witnesses', formula: '36 + 3', explanation: 'Every shipped lesson pinned its own witnesses, and this chapter added none — it re-ran them: the berth’s 144, the 67 shifts, the reversal, the wrap, the fares, the spine, the rotation, the build, the probe, the handshake, the flood.' },
    ],
    result: 'The census fold: 9 chapters, 40 lessons (36 shipped + this chapter’s four), roughly 460,000 words — and with every witness named once more, the book’s status flips to complete. The doorstep stands open.',
  },

  {
    kind: 'example',
    title: 'Illustration 5. The fold, walked once more',
    steps: [
      'Take the census fold’s four lines and walk them as a recital: nine chapters — the measurement and the promise, the two bodies, the fences, the branches, the yard, the lanes, the map, and the synthesis.',
      'So, the lessons: 36 shipped — from the 9-probe by-name walk of lesson 1.1 to the flood’s 6 merges + 1 refused of 8.4 — plus this chapter’s four: the cost plate, the craft census, the doorstep, and this review. Forty in all.',
      'Now, the witnesses, once more and finally: 9 against 4 · base + 144 · the 67 shifts · M4-M3-M2-M1 · (7 + 1) mod 8 = 0 · the fares 104 and 64 · the spine 14 against the median-first 3 · the AVL height 4 · the RR rotation · the 7-swap build · one probe against 49,752 slots · 2.0 against 1.53 · 22 = 2E · 6 merges + 1 refused.',
      'Check the exit: every structure priced, every craft censused, every rider named — heapsort, Dijkstra’s queue, Kruskal’s union-find, the red-black — and every cross-reference ending at a named door.',
      'Hence the last line of the fold: the book’s status flips to complete, and the doorstep stands open — Algorithms rides these structures into its families.',
    ],
    answer: 'The fold in one line: 9 chapters, 40 lessons (36 + 4), roughly 460,000 words, every witness named once more — the status flips to complete, and the doorstep stands open.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'What the book leaves behind',
    text: 'A finished book leaves its reader three things. They are the same three this review has been running. First, a map — nine stations, eight named edges — that turns nine chapters of detail into one dependency audit you can rebuild from an empty page. Second, a census — the plate and its witnesses — that prices every verb with a number the book computed rather than asserted, from base + 144 to the 6 merges and 1 refusal. Third, a door — the doorstep — where the structures meet their riders and the shelf’s other books take over: the Algorithms families, the graph theory, the disk, the scheduler, the machine’s memory. The numbers will fade. The map, the census habit and the door will not. And a reader who can name the workload, read the row and recite the witness is equipped for every register this shelf owns. That was the whole design, and the fold is its proof. Take the three with you. They do not need the book to work.',
  },

  {
    kind: 'para',
    text: 'That is the book, complete. A valley railway that measured brute force honestly. It bought organisation at 360 probe-units. It embodied a contract in two trading bodies. It fenced the ends until the speed was law. It branched and balanced the order. It served the urgent from one root. It compressed the address into one probe. It carried the relationships across eight stations. And then it folded the whole ledger onto one plate, so you could read it at a glance. The review’s last act is below. Five questions, to check yourself against. Thirteen drills — the final review census — to take cold. The doorstep stands open. Go prove you can name what rides through it.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The book’s concept map, recited cold. Name the nine stations in their order. Name the eight named edges that join them. And say where the doorstep stands.',
        options: [
          'The contract → brute force → organisation → the array/list trade → the disciplines → the trees → the heap → the hash → the graph, joined by eight edges — the map begins from the verbs every structure must answer.',
          'Ten stations joined by nine named edges: brute force, organisation, the contract, the array/list trade, the disciplines, the trees, the heap, the hash, the graph and the doorstep — the doorstep being the tenth station, joined by the ninth edge.',
          'Seven stations: organisation, the contract, the array/list trade, the trees, the heap, the hash and the graph — brute force is not a station because it is not a structure, and the disciplines fold inside the trade.',
          'Brute force → organisation → the contract → the array/list trade → the disciplines → the trees → the heap → the hash → the graph — but the edges between them are unnamed on this map: the stations are recorded, and the hand-offs are left to the reader to invent.',
          'Brute force → organisation → the contract → the array/list trade → the disciplines → the trees → the heap → the hash → the graph, joined by the eight named edges — the sort paid once, the verbs named, the verbs embodied, the ends fenced, the order branched, the extreme served, the address compressed, the relation carried — with the doorstep standing at the exit, where the ninth hand-off names each structure’s rider.',
        ],
        answer: 4,
        explain:
          'Option 4 is the map this review drew. Nine stations, in the book’s dependency order. The eight named edges join them. And the doorstep stands at the exit — drawn as the arrow leaving the graph’s station, not a station itself. Option 0 scrambles the first three stations. The contract cannot open the map, because the five verbs exist only after the walks of chapters 1 performed them — brute force is the measured start. Option 1 miscounts by promoting the exit to a station. The doorstep is where the ninth hand-off points: the door out of the map, exactly as chapter 9’s synthesis was the exit of unit 8’s map rather than a member of it. Option 2 drops two stations. Brute force is a station precisely because the book’s arc is the comparison between the 9-probe walk and the 4-probe halving. And the disciplines earned their own station when the stack and the ring bought O(1) by law. Option 3 keeps the stations and erases the edges. The map’s whole point is that each edge is a named door — the question the previous station could not answer. A map of stations without edges is a table of contents, not a dependency audit.',
      },
      {
        q: 'The book census on one roster. The fifteen-key register has been priced in more chapters than any other witness. Recite the ledger.',
        options: [
          'The by-name walk paid 9 for Indrayani and 15 for Omkar; the sorted graft built the spine of 14 and Kiran paid 11 hops; the median-first build stood at height 3 and Kiran paid 4 probes, walking 45264 → 47828 → 46546 → 47187; the AVL held the sorted arrival at height 4, no search above 5 nodes; and the hash’s ledgers averaged 2.0 linear against 1.53 double — one roster, every growth class the book purchased.',
          'The by-name walk paid 4 for Indrayani because the roster is sorted; the median-first graft degenerated to the spine of 14; the AVL held the sorted arrival at height 3; and the hash’s ledgers averaged 1.53 linear against 2.0 double.',
          'The by-name walk paid 9, the sorted spine stands at height 3, Kiran pays 4 hops on it, the AVL holds the same arrival at height 14, and the hash averages one probe always — the ledgers never differed by discipline.',
          'The by-name walk paid 15 for Indrayani and 9 for Omkar; the spine and the balanced build both stand at height 14; Kiran pays 11 on both; and the hash’s ledgers average 2.0 under double hashing against 1.53 under linear probing.',
          'The by-name walk paid 9; the spine of 14 costs Kiran 15 hops; the median-first build stands at height 4; the AVL is bounded only on average at 2.14; and the hash’s rehash runs 31 → 7 when the table shrinks.',
        ],
        answer: 0,
        explain:
          'Option 0 is the ledger the book pinned, chapter by chapter. The name column did not inherit the PNR order, so Indrayani at position 9 costs 9 probes, and Omkar at 15 costs the roster. The sorted graft degenerates to the spine of height n − 1 = 14, with Kiran found at probe 11. The median-first build (45264 at the root) stands at the perfect height 3 and finds Kiran at probe 4, walking 45264 → 47828 → 46546 → 47187. The AVL holds the same sorted arrival at height 4 under 1.44 · log₂ 16 ≈ 5.75, no search above h + 1 = 5. And the probe ledgers read 2.0 linear against 1.53 double. Option 1 inverts nearly every witness. The roster is PNR-sorted, not name-sorted, so the by-name walk cannot halve. The median-first build is the balanced one. The AVL’s shipped height is 4. And linear probing owns the 2.0 average — double hashing the 1.53. Option 2 hands the spine the balanced height and the AVL the degenerate one — the exact reversal of chapter 5’s central lesson — and erases the ledgers’ difference, which was the whole point of pricing two disciplines. Option 3 swaps Indrayani’s and Omkar’s positions, makes the spine a halving structure, and hands double hashing the cluster-riding 2.0 — linear probing’s own bill. Option 4 miscounts spine searches as 15, lifts the median-first build to the AVL’s height, recites the chaining load factor 2.14 as an AVL bound, and runs the rehash backwards — the table grew 7 → 31 and never shrank.',
      },
      {
        q: 'The craft census, cold. How many trace families does the book own, and which chapters built them?',
        options: [
          'Twelve families across eight chapters of origin — the binary search walk (ch.1), the address arithmetic (ch.2), the pointer walks (ch.3), the ring arithmetic and the expression conversions (ch.4), the traversal censuses, the BST walks and the rotations (ch.5), the heapify traces (ch.6), the hash censuses with the probe ledgers (ch.7), and the BFS/DFS orders with the union ledger (ch.8).',
          'Ten families, one per shipped chapter except the synthesis — the census counts only chapters that built structures, so chapter 1’s search walk and chapter 9’s fold are left out.',
          'Twelve families, but re-assigned: the ring arithmetic is ch.5’s, the rotations are ch.4’s, the heapify traces are ch.7’s, and the union ledger is ch.6’s — the families follow the week plan’s order, not the chapters’.',
          'Eight families, one per chapter — the search walk, the address arithmetic, the pointer walks, the ring arithmetic, the traversals, the rotations, the hash censuses and the union ledger.',
          'Fourteen families across eight chapters — the twelve the census names plus the choice table and the growth census, which the synthesis chapter contributes as its own families.',
        ],
        answer: 0,
        explain:
          'Option 0 is the census 9.2 shipped and this review re-ran: twelve families, eight chapters of origin, every family carrying its flagship witness — from Kiran at 4 probes and the absent 46000’s gap to the 6 merges + 1 refused. Option 1 undercounts and mis-states the rule. Chapter 1 owns the founding family, the binary search walk — the whole ladder of revision opens with it. And the synthesis chapter contributes no new families, which is the point of the fold. Option 2 scrambles the origins. The ring arithmetic is chapter 4’s discipline; the rotations are chapter 5’s repair craft; the heapify traces are chapter 6’s yard; the union ledger is chapter 8’s flood. The origins are pinned by the home chapters, not by the week plan’s convenience. Option 3 undercounts by merging chapter 4’s two families into one and chapter 5’s three into one, and dropping chapter 7’s probe ledgers entirely. The census counts twelve because the conversions and the ring arithmetic are different crafts — as are the traversals, the walks and the rotations. A family is a shape of hand-work, not a chapter. Option 4 counts the synthesis chapter’s two plates as families. But the choice table and the growth census are folds of structures and prices, not shapes of hand-work — the fresh drills law keeps the re-walk home and the census honest.',
      },
      {
        q: 'The doorstep family — the register’s quietest and most reliable member. Name the structure each rider rides.',
        options: [
          'Heapsort rides the array’s ripple, Dijkstra’s frontier rides the queue ring, Kruskal’s tree rides the adjacency matrix, and the red-black tree is the B-family’s cousin in the exam register.',
          'Heapsort rides the heap — the sift re-hired as a sort; Dijkstra’s shortest path rides the priority queue — the heap’s min form serving the frontier; Kruskal’s minimum spanning tree rides the union-find — the refused ring track its standing picture; and the red-black tree is the AVL’s cousin in the exam register — the balanced family’s industrial name.',
          'Heapsort rides the BST — the successor swap re-hired as a sort; Dijkstra rides the threaded tree; Kruskal rides the hash table’s chaining; and the red-black tree is the AVL’s industrial rival on the disk.',
          'Heapsort rides the union-find; Dijkstra’s frontier rides the stack — depth-first’s discipline; Kruskal rides the priority queue’s max form; and the red-black tree stands before the AVL as the balanced family’s ancestor.',
          'Heapsort rides the linked list — the reversal M4-M3-M2-M1 re-hired as a sort; Dijkstra rides the array’s computed berth; Kruskal rides the queue ring’s wrap; and the red-black tree is the heap’s cousin.',
        ],
        answer: 1,
        explain:
          'Option 1 is the doorstep 9.3 named. Heapsort is the heap laid sideways — the partial order re-hired as a full sort. Dijkstra’s shortest path needs the frontier served most-promising-first, which is the priority queue, the heap’s min form. Kruskal’s minimum spanning tree grows a forest by weight and refuses any edge that would close a cycle — exactly the union-find’s FIND-before-UNION, with this book’s refused Ambavane–Fagane ring track as the standing picture. And the red-black tree stands past the AVL as the balanced family’s industrial, exam-register name. Option 0 hands every rider the wrong mount. The ripple is the array’s insert price, not a sort’s engine. The queue ring is fair order, not priority — Dijkstra needs most-promising-first. Kruskal’s is a question of connectivity, not adjacency storage, and the matrix prices an edge test rather than answering it. The red-black is the AVL’s cousin, not the B-family’s. Option 2 mis-hires a search-tree craft for a sorting job, hands Dijkstra a successor structure he never asked for, and lends Kruskal the hash’s chaining — which keeps neither order nor components. Option 3 swaps the graph riders wholesale. The union-find answers connectivity for Kruskal, not heapsort. Dijkstra’s frontier is served by priority, not by the stack’s depth discipline. And the red-black descends from the same balanced idea as the AVL — it is the cousin after, not the ancestor before. Option 4 recites the linear chapters’ witnesses as if they were sorting and pathfinding engines. None of the reversal, the berth or the wrap sorts anything or serves a frontier.',
      },
      {
        q: 'The close, recited cold. What does the census fold read, and what happens at it?',
        options: [
          'Eight chapters, thirty-six lessons, and the ninth chapter left unwritten — the fold is the promise of a synthesis, not its delivery.',
          'Nine chapters and forty lessons, but the arc ends at the graph: the doorstep is a later book’s business, and no rider is named on this side of it.',
          'The fold counts nine chapters, forty lessons and roughly 46,000 words — a slim volume whose lessons average under a thousand words apiece.',
          'Nine chapters, forty lessons — thirty-six shipped plus this chapter’s four — roughly 460,000 words; the book’s status flips to complete, and at the doorstep every structure is handed to its rider: organisation beat brute force, the contract named the verbs, the array and the list traded, the disciplines fenced the ends, the trees branched and balanced, the heap served the urgent, the hash found in one probe, the graph carried the relationships — and Algorithms rides them into its families.',
          'The fold is the last exercise set: thirteen drills, three levels, and the book’s status depends on the score — complete only if every drill answers before you think.',
        ],
        answer: 3,
        explain:
          'Option 3 is the fold this review computed: 9 chapters, 40 lessons (36 shipped + 4), roughly 460,000 words — about eleven and a half thousand a lesson. The status flip is the only state change the synthesis chapter is allowed, and the one-sentence arc is recited as the hand-off. Option 0 denies the chapter you have just read. The synthesis is written, its four lessons are this unit, and the fold is delivered here. Option 1 stops the arc at the graph and leaves the doorstep unnamed. But the doorstep is this chapter’s third seat, and the riders (heapsort, Dijkstra’s queue, Kruskal’s union-find, the red-black) are named precisely so the arc ends at a door rather than a wall. Option 2 misplaces a zero: 46,000 words would make this a pamphlet, and the shelf’s ledger reads roughly 460,000 — the long-form bar the whole book kept. Option 4 confuses the census with an examination. The fold is a count of chapters, lessons and words, not a score. The drills are practice for the register, and the book’s completeness was earned by its shipped chapters, not by any reader’s score.',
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
            q: 'R1 (the map). The concept map, cold. Recite the nine stations in their order. Name the eight edges that join them. Give the number that rides each edge.',
            solution: [
              'Take the book’s line in order: brute force → organisation → the contract → the array/list trade → the disciplines → the trees → the heap → the hash → the graph — nine stations, with the doorstep standing at the exit.',
              'So, the first three edges. The sort, paid once: the by-name walk’s 9 probes against Kiran’s 4 on the sorted column, bought at the sixty-cell sort’s 360 probe-units. The verbs named: the five verbs — access, search, insert, delete and length. The verbs embodied: the two bodies paying opposite prices for the same verbs.',
              'Now, the middle edges. The ends fenced: top = 4, the ring’s (7 + 1) mod 8 = 0, the fares 104 and 64. The order branched: the spine 14 against the median-first 3, the AVL holding height 4 under $1.44 \\cdot \\log_2 16 \\approx 5.75$. The extreme served: one read at the root plus 2 swaps, against 4.2’s 10-candidate scan.',
              'Check the last two edges. The address compressed: one probe against the 49,752-slot direct-address waste, the ledgers 2.0 and 1.53, the rehash 7 → 31. The relation carried: the handshake 22 = 2E on 8 stations and 11 tracks, the walks at V + E = 19 touches, the flood’s 6 merges + 1 refused.',
              'Hence the exit: the doorstep, where every structure is handed to its rider. Heapsort on the heap. Dijkstra’s frontier on the priority queue. Kruskal’s tree on the union-find. The red-black as the AVL’s cousin. Named forward, never duplicated.',
            ],
            answer: 'Nine stations — brute force, organisation, the contract, the array/list trade, the disciplines, the trees, the heap, the hash, the graph — joined by: the sort paid once (9 vs 4, 360 probe-units), the verbs named (the five verbs), the verbs embodied (base + 144 vs the 67 shifts; one redirect vs the 4-hop walk), the ends fenced ((7 + 1) mod 8 = 0; the fares 104 and 64), the order branched (14 vs 3; height 4), the extreme served (one read + 2 swaps vs 10 reads), the address compressed (one probe vs 49,752 slots), the relation carried (22 = 2E; V + E; 6 + 1).',
          },
          {
            q: 'R2 (ch.1). The oldest witnesses, cold. Price the three walks of chapter 1’s census: Indrayani by name, Kiran by PNR, and the absent 46000. Then scale them to the festival and the Mela.',
            solution: [
              'Take the roster: fifteen bookings sorted by PNR — Harsh 45264 at position 8, Indrayani 45905 at position 9, Jayant 46546 at position 10, Kiran 47187 at position 11 — and the name column, which did not inherit the order.',
              'So, the by-name walk. Indrayani sits ninth, and a scan that cannot halve reads positions 1 through 9 — 9 probes. Omkar at position 15 costs the whole roster, and an absent name also costs 15, because only the roster’s end can say no.',
              'Now, the PNR walks. Kiran 47187 is found at positions 8, 12, 10, 11 — four probes, $\\lceil \\log_2 15 \\rceil = 4$, because $2^3 = 8 < 15 \\le 16 = 2^4$. And the absent 46000 pays the same four before its verdict lands in the gap between Indrayani 45905 and Jayant 46546.',
              'Check the scale census. The Diwali Special’s sixty passengers pay 60 at worst and 30.5 on the average success, but 6 sorted. The Mela’s 1,200 pay 1,200 against 11. And the doubling ladder runs 60 → 6, 120 → 7, 240 → 8, 480 → 9, 960 → 10, 1,920 → 11 — each doubling adding exactly one probe.',
              'Hence the first station’s lesson: organisation converts a price that multiplies with the crowd into a price that barely moves — and the sort was paid once, at 360 probe-units on the sixty-cell roster.',
            ],
            answer: 'Indrayani 9 by name, Omkar 15, absent 15; Kiran 4 by PNR (8, 12, 10, 11), the absent 46000 4 in the gap 45905–46546; ⌈log₂ 15⌉ = 4. The scale: 60 / 30.5 / 6 on the Diwali, 1,200 / 11 on the Mela — the ladder 60 → 6 … 1,920 → 11, the sort at 360 probe-units.',
          },
          {
            q: 'R3 (ch.2-3). The two prices, cold. Price the array’s read and insert, then the list’s insert and access, with every shipped witness.',
            solution: [
              'Take the array’s read. Berth 37 on the seventy-two-berth coach rides at base + 4 × 36 = base + 144 — one multiply, one add, one fetch, whichever berth the desk names. The same arithmetic priced the grid dialects: berth (3, 25) at element offset 168 row-major against 194 column-major — a 26-element disagreement.',
              'So, the array’s insert. Seating a booking at berth 5 re-seats berths 6 through 72 — that is 72 − 5 = 67 shifts, each a record read and written one berth along. And the head’s bill is 72 − 1 = 71.',
              'Now, the list’s insert. A new car at the head costs one redirect of the engine’s pointer and one write into the new car — two writes, no coach moves. An insert at a known node costs two re-couplings, against the array’s 67 shifts.',
              'Check the list’s access. C5 from the engine crosses the couplings C1 → C2 → C3 → C4 → C5 — 4 hops, one per coupling, and the tenth coach would cost nine. And the list’s flagship turn was the reversal M4-M3-M2-M1: four turns of the couplings, with no coach moving a metre.',
              'Hence the honest sentence: the array buys its $O(1)$ berth with the 67-shift ripple; the list buys its $O(1)$ insert with the 4-hop walk — no structure escapes its trade.',
            ],
            answer: 'The array: read O(1) at base + 144 (dialects 168 vs 194); insert 67 shifts at berth 5, 71 at the head. The list: head insert one redirect, two writes; insert at a known node two re-couplings; access 4 hops to C5; the reversal M4-M3-M2-M1 in four turns.',
          },
          {
            q: 'R4 (ch.4). The disciplines, cold. Recite the stack’s ledger, the fares witness, and the ring’s two witnesses.',
            solution: [
              'Take the stack’s ledger. Top = 4 after four pushes, and two pops land top = 2. Every verb is $O(1)$, because every verb touches the one open end only.',
              'So, the fares. (40 + 12) × 2 charges 104, while 40 + 12 × 2 charges 64. That is the precedence the desk must read, written honestly in the postfix forms 40 12 + 2 × and 40 12 2 × +, and converted by the shunting yard with operators waiting on a stack.',
              'Now, the ring. (7 + 1) mod 8 = 0: slot 7 hands on to slot 0, the index wrapped by arithmetic, every cell reused forever — enqueue and dequeue both $O(1)$.',
              'Check the false-full trap: 7 riders, one free slot, front = 2, rear = 1. The count alone cannot tell full from empty, so the fence is a rider counter, not a cell census.',
              'Hence the disciplines’ law. The verbs restricted to the ends buy $O(1)$ by law, not luck — and the book re-hired both: DFS’s depth rides the stack, BFS’s frontier rides the ring.',
            ],
            answer: 'The stack: top = 4, two pops to top = 2. The fares: 104 against 64, the postfix forms 40 12 + 2 × and 40 12 2 × +. The ring: (7 + 1) mod 8 = 0; the false-full trap — 7 riders, one free slot, front 2, rear 1.',
          },
          {
            q: 'R5 (ch.8). The handshake and the flood, cold. Recite the degree census, the two storages, the flood’s ledger and the after-state.',
            solution: [
              'Take the census: Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 — summing to $3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2 \\times 11$, every track counted at both its ends.',
              'So, the storages. The matrix’s 64 cells carry 22 non-zero (the symmetric pairs, $2 \\times 11$) and 42 zero, with the diagonal empty — no self-tracks. Against that, the list’s 22 entries ride the tracks, Ambavane’s [Bhorgiri, Cheladi, Fagane] first.',
              'Now, the flood: the monsoon severs Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane and Dhamane–Ghodegoan — all four cross-zone — leaving 7 survivors.',
              'Check the union ledger over the survivors. 6 merging unions, the component count falling 8 → 2, and 1 refused — Ambavane–Fagane, the ring’s closing track, FIND reading one root because both ends already belong to the West+North set.',
              'Hence the after-state: two components. The East pair [Dhamane, Ekveera] is isolated, and the six-station West+North [Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi] is still one. The parcels reach Ambavane from the west and never from the east — each query priced at the near-constant $\\alpha(n)$.',
            ],
            answer: 'The census 3 · 2 · 3 · 3 · 3 · 3 · 3 · 2 = 22 = 2E; the matrix 64 / 22 / 42 with an empty diagonal against the list’s 22 entries; the flood severs 4, leaving 7; the ledger: 6 merges (8 → 2) + 1 refused (Ambavane–Fagane); the after-state — the East pair isolated, the West+North six one component, at α(n).',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'R6 (ch.5). The trees, cold. One roster of fifteen keys, three builds — then the rotation, the threads and the archive.',
            solution: [
              'Take the spine: the sorted fifteen grafted key by key, always descending the right link, degenerate to height $n - 1 = 14$ — a linked list wearing a tree’s clothes — with Kiran 47187 found at probe 11 and the absent 46000 refused at probe 10.',
              'So, the median-first build: 45264 at the root, then the middles of the quarters — height 3, the perfect shape $15 = 2^4 - 1 = 1 + 2 + 4 + 8$ — and Kiran found at probe 4, walking 45264 → 47828 → 46546 → 47187.',
              'Now, the AVL. The same sorted arrival is held at height 4, under the bound $1.44 \\cdot \\log_2 16 \\approx 5.75$, no search above $h + 1 = 5$ nodes. The repair is witnessed by the RR case 41207-43952-46546: one left rotation at 41207 promoting 43952, three pointer writes, height 1, every balance factor 0.',
              'Check the rest of the chapter. The delete’s successor swap seated Indrayani 45905. The threaded tree recycled the 16 nulls — $2n - (n - 1) = n + 1 = 16$ — into successor hops, inorder $O(n)$ with no stack. And the B-family read 3 nodes at 1,000,000 bookings, the fan-out $100^3 = 1{,}000{,}000$ flattening the tree for the disk.',
              'Hence the chapter’s sentence: the tree branches and balances — the shape rides the arrival (14 or 3 on the same keys) until the AVL revokes the arrival’s power at height 4.',
            ],
            answer: 'The spine 14 (Kiran 11, the absent 10) against the median-first 3 (Kiran 4: 45264 → 47828 → 46546 → 47187); the AVL height 4 under ≈ 5.75, the RR rotation 41207-43952-46546 in 3 writes; the successor swap 45905; the 16 nulls recycled; the B-family’s 3 reads at a million (100³).',
          },
          {
            q: 'R7 (ch.6). The heap ledger, cold. Recite the build, the serve and the insert — then the scan the heap was built to beat.',
            solution: [
              'Take the build: BUILD-HEAP on the ten-key yard ran 7 swaps in all, landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8] — the shape built from the bottom up, every parent at least as urgent as its children.',
              'So, the serve: Indrayani 96 departs in one read at the root — the peek’s price, $O(1)$ — and Jayant 26, promoted from the last leaf, is re-seated in exactly 2 swaps, walking 2 of the height’s 3 levels.',
              'Now, the insert: Kiran 91’s arrival cost 2 swaps of sift-up, riding 11 → 5 → 2 — the same law in the other direction, the height walked, never the crowd.',
              'Check the comparison the chapter staged: lesson 4.2’s waitlist served its most urgent rider by scanning all 10 candidates — 10 reads, every serve — while the heap reads one cell and spends 2 swaps: $O(\\log n)$ against $O(n)$, witnessed as 2 against 10.',
              'Hence the heap’s sentence: the extreme served — the shape is the invariant, the sift polices it, and the serve is one read plus the height’s walk.',
            ],
            answer: 'The build: 7 swaps landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8]. The serve: Indrayani 96 in one read, Jayant 26 re-seated in 2 swaps. The insert: Kiran 91 riding 11 → 5 → 2 in two swaps. The comparison: 2 swaps against the waitlist’s 10 reads a serve.',
          },
          {
            q: 'R8 (ch.7). The hash ledgers, cold. Recite the lanes, the waste refused, the two probe ledgers and the rehash.',
            solution: [
              'Take the lanes: the fifteen-key register hashed into m = 7 lanes — three chains of three at the deepest — an over-full load factor $\\alpha = 15/7 \\approx 2.14$ that chaining survives precisely because the chain never needs to probe.',
              'So, the waste refused: the roster’s top key is 49751, so key-as-index addressing would demand cells 0 through 49751 — 49,752 cells to seat 15 passengers, 49,737 standing empty forever; the hash compresses the key and pays 7 lanes instead.',
              'Now, the ledgers: linear probing paid 30 probes over 15 keys — the average exactly 2.0, riding the primary cluster of 6 consecutive occupied cells, with Omkar’s 5 the top bill — while double hashing paid 23 probes, the average 1.53, the second hash breaking the cluster.',
              'Check the rehash: 7 → 31 slots — the load factor falling from $\\approx 2.14$ to $15/31 \\approx 0.48$, under the bound $1/(1 - \\alpha) \\approx 1.94$ — an $O(n)$ walk charged across the inserts that demanded it, a constant per insert on the amortized line.',
              'Hence the hash’s sentence: equality in one probe on a free lane — the average a ledger, not a law; membership is the whole promise, and the load factor is the manager.',
            ],
            answer: 'm = 7 with chains of three at α ≈ 2.14; the 49,752-slot direct-address waste (49,737 empty) refused; the ledgers 2.0 (the 6-cluster, Omkar’s 5) against 1.53; the rehash 7 → 31, α to 15/31 ≈ 0.48 under 1/(1 − α) ≈ 1.94.',
          },
          {
            q: 'R9 (9.1). The choice table, cold. Five workloads arrive at the valley’s desks. Name the structure each hires, with the witness that justifies the call.',
            solution: [
              'Take the parcel desk that knows its peak and serves by position all day: the array — berth 37 answered at base + 144, one computed fetch, with the ripple 67 accepted as the honest price of a hot read column.',
              'So, the arrivals yard whose growth is unbounded and always lands at the head: the list — one coupling redirect and one write, no coach moves, with the 4-hop access accepted as the price of the pointer craft.',
              'Now, the desk that must serve the most urgent rider first: the heap — the root read once (Indrayani 96 served in a single read) and the re-seat in 2 swaps, against the waitlist’s 10-candidate scan. And when the arrival is adversarial, the AVL — the sorted fifteen held at height 4 under the 1.44 bound.',
              'Check the reservation desk asking by key at scale, equality only: the hash — one probe when the lane is free, the load factor watched, the rehash 7 → 31 on the amortized line, and no order promised at all.',
              'Hence the relationship question — who is joined to whom, and how many hops: the graph — the walks at V + E = 19 touches on the lists, the edge test one cell read on the square, and the components answered by the union-find in $\\alpha(n)$.',
            ],
            answer: 'The hot-read desk: the array (base + 144, the ripple 67). The head arrivals: the list (one redirect, the 4-hop price). The urgent serve: the heap (one read + 2 swaps against 10 reads); adversarial arrival: the AVL (height 4 under ≈ 5.75). The by-key lookup: the hash (one probe, the rehash 7 → 31). The relationship question: the graph (V + E = 19; the edge test O(1) on the square; components at α(n)).',
          },
          {
            q: 'R10 (9.2). The trace-family census, cold. Name the twelve families in the week plan’s order, each with its chapter of origin and its flagship witness.',
            solution: [
              'Take week 1’s families: the binary search walk (ch.1 — Kiran 47187 at 4 probes, the absent 46000’s gap between 45905 and 46546); the address arithmetic (ch.2 — berth 37 at base + 144, the dialects 168 vs 194); the pointer walks (ch.3 — the reversal M4-M3-M2-M1); the ring arithmetic (ch.4 — (7 + 1) mod 8 = 0); the expression conversions (ch.4 — the fares 104 and 64, the shunting yard).',
              'So, week 2’s families: the traversal censuses (ch.5 — pre, post and level on the 12-node zone tree with its 11 edges); the BST walks (ch.5 — the delete’s successor swap, Indrayani 45905 taking the seat); the rotations (ch.5 — the RR witness 41207-43952-46546, the four cases); the heapify traces (ch.6 — the 7-swap build, Kiran 91 riding 11 → 5 → 2).',
              'Now, week 3’s families: the hash censuses (ch.7 — m = 7, the ledgers 2.0 vs 1.53); the BFS/DFS orders (ch.8 — the frontier census 1 + 3 + 4 = 8, the deepest-first dive); the union ledger (ch.8 — 6 merges + 1 refused, the count 8 → 2).',
              'Check the fresh drills law: the census names the family and points at the drill; the re-walk stays with the home chapter’s exercises — twelve families, eight chapters of origin, one railway.',
              'Hence week 4’s fold: the whole map at once — the cost plate of 9.1, the craft census of 9.2, the doorstep of 9.3 — the ladder’s last rung, which this review has just run.',
            ],
            answer: 'The twelve: the binary search walk (1), the address arithmetic (2), the pointer walks (3), the ring arithmetic (4), the expression conversions (4), the traversal censuses (5), the BST walks (5), the rotations (5), the heapify traces (6), the hash censuses (7), the BFS/DFS orders (8), the union ledger (8) — flagship witnesses from Kiran’s 4 probes to the 6 merges + 1 refused.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'R11 (9.1). The price census, cold. Count the book’s purchases by class: the constants, the logarithms, the linears. Give the witnesses that pin each, and read the doubling ladder.',
            solution: [
              'Take the constants: the berth read (base + 144, one multiply, one add, one fetch), the stack’s verbs (top = 4), the ring’s wrap ((7 + 1) mod 8 = 0), the heap’s peek (Indrayani 96 in one read), the hash’s probe (one, the lane free) — five structures owning at least one constant verb, the price that does not move when the valley doubles.',
              'So, the logarithms: the halved search’s $\\lceil \\log_2 15 \\rceil = 4$ — the absent 46000 paying the same four; the AVL’s height 4 under $1.44 \\cdot \\log_2 16 \\approx 5.75$, no search above 5 nodes; the heap’s 2-swap sift walking the height; the rehash’s 7 → 31 on the amortized line.',
              'Now, the linears: the ripple (67 shifts at berth 5, 71 at the head), the coupling walk (4 hops to C5), the waitlist scan (10 reads a serve), the graph walk (V + E = 19 touches) — and the one deliberate quadratic: the adjacency square’s $V^2 = 64$ cells, bought for the one-read edge test.',
              'Check the ladder: 60 → 6, 120 → 7, 240 → 8, 480 → 9, 960 → 10, 1,920 → 11 — each doubling adds exactly one probe, while the linear prices double with the input: 67 shifts on the 72-berth coach becomes 143 on the 144-berth coach, and the 4-hop walk becomes 8.',
              'Hence the census as a forecasting tool. The constant does not move. The logarithm buys one step. The linear doubles. The engineer’s real question is what happens to the account when the valley doubles — and the plate answers it at a glance.',
            ],
            answer: 'Constants: base + 144, top = 4, (7 + 1) mod 8 = 0, the one-read serve, the one probe. Logarithms: 4 probes (⌈log₂ 15⌉ = 4), height 4 under ≈ 5.75, the 2-swap sift, the rehash 7 → 31. Linears: 67 shifts, 4 hops, 10 reads, V + E = 19 — plus the one quadratic, V² = 64. The ladder: 60 → 6 … 1,920 → 11.',
            figures: [
              {
                caption: 'Here is the price census as a drill plate. The cost drill plate for this solution: the price census as three recitation bands — the constants (base + 144, top = 4, (7 + 1) mod 8 = 0, Indrayani 96 in one read, the one probe), the logarithms (⌈log₂ 15⌉ = 4, the AVL height 4 under ≈ 5.75, the 2-swap sift, the rehash 7 → 31, the balanced walk’s at-most-5 nodes) and the linears (the 67-shift ripple, the 4-hop walk, the 10-read scan, the V + E = 19 walk, the one quadratic V² = 64) — with the doubling ladder strip 60 → 6 … 1,920 → 11 and the register’s form: cover a band, recite, then check.',
                svg: ds9RCostDrillSvg(),
              },
            ],
          },
          {
            q: 'R12 (9.3). The doorstep and the doors, cold. Name each rider and the structure it rides. Then name the four cross-shelf doors. And state the family the register asks.',
            solution: [
              'Take the riders. Heapsort: the heap laid sideways, the sift re-hired as a sort. Dijkstra’s shortest path: the priority queue’s min form serving the frontier. Kruskal’s minimum spanning tree: the union-find refusing the ring’s closing track — this book’s Ambavane–Fagane refusal its standing picture. The red-black tree: the AVL’s cousin in the exam register, the balanced family’s industrial name.',
              'So, the array sorts live on the array’s trade: the ripple accepted where the reads are hot — the same contract chapter 2 printed, now pointed at sorting.',
              'Now, the cross-shelf doors: Discrete Mathematics owns the graph theory and the logarithm algebra; Database Management Systems owns the B+ on disk; Operating Systems owns the scheduler that rides the priority queue; CS:APP owns the machine’s memory view — every cross-reference the book made ends at a named door.',
              'Check the no-duplication contract: named forward, never duplicated — the shelf does not teach the same lesson twice, and this book’s job was the structures, not the families that ride them.',
              'Hence the quietest family: “which structure does algorithm X ride?” — the register’s most reliable member, because it cannot be crammed; it is owned only by the reader who knows the structures well enough to name what any family mounts.',
            ],
            answer: 'Heapsort on the heap; Dijkstra on the priority queue (the heap’s min form); Kruskal on the union-find (the refused ring track); the red-black as the AVL’s cousin; the array sorts on the array’s trade. The doors: Discrete Mathematics (graphs, logarithms), DBMS (the B+ on disk), Operating Systems (the scheduler), CS:APP (the machine’s memory). The family: “which structure does algorithm X ride?”',
          },
          {
            q: 'R13 (the fold). The engineering census and the census fold, cold. Recite the one-sentence arc. Then give the fold’s numbers and the state change it makes.',
            solution: [
              'Take the arc, clause by clause: organisation beats brute force (ch.1 — 9 probes against 4, the sort paid once at 360 probe-units); the contract names the verbs (access, search, insert, delete, length); the array and the list trade their prices (ch.2-3 — base + 144 against the 67 shifts, one redirect against the 4-hop walk); the disciplines fence the ends (ch.4 — (7 + 1) mod 8 = 0, the fares 104 and 64).',
              'So, the arc’s second half: the tree branches and balances (ch.5 — the spine 14 against the median-first 3, the AVL holding height 4); the heap serves the urgent (ch.6 — one read + 2 swaps against the 10-read scan); the hash finds in one probe (ch.7 — the ledgers 2.0 / 1.53, the rehash 7 → 31); the graph carries the relationships (ch.8 — 22 = 2E, 6 merges + 1 refused).',
              'Now, the fold’s numbers: 9 chapters — the eight shipped plus the synthesis; 40 lessons — the 36 shipped plus this chapter’s four; roughly 460,000 words, the long-form bar held to the last line.',
              'Check the arithmetic once: $36 + 4 = 40$ lessons, and $460{,}000 / 40 \\approx 11{,}500$ words a lesson on average — the shelf’s standing depth, kept chapter after chapter.',
              'Hence the state change, the only one the synthesis chapter is allowed: the book’s status flips to complete — every structure priced, every craft censused, every rider named — and the doorstep stands open for Algorithms to ride these structures into its families.',
            ],
            answer: 'The arc: organisation beats brute force · the contract names the verbs · the array and the list trade · the disciplines fence · the tree branches and balances · the heap serves · the hash finds · the graph carries — the doorstep hands each to its rider. The fold: 9 chapters, 40 lessons (36 + 4), ~460,000 words — the status flips to complete.',
            figures: [
              {
                caption: 'Here is the arc, ready to recite. The arc drill plate for this solution: nine chapter rows for recitation — each with its one-line law (organisation beats brute force; the computed berth; the coupling craft; the fenced ends; the branching and balancing; the urgent served; the one probe; the relationships carried; the synthesis and the doorstep) and its flagship witnesses named cold — closed by the register’s form strip and the one-sentence arc: the doorstep hands each structure to its rider.',
                svg: ds9RArcDrillSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]


const lesson9R: Lesson = {
  id: 'ds-unit-9-completion-review',
  number: '9.R',
  title: 'Unit 9 Completion Review',
  concepts: [
          'The unit recited: 3 + 1 = 4 — the book’s closing chapter',
          'THE CONCEPT MAP OF THE WHOLE BOOK: nine stations, eight named edges',
          'THE BOOK CENSUS re-run: every flagship witness from the 9-probe walk to the union ledger',
          'THE CRAFT CENSUS at book scale and THE CLOSE: the status flips to complete',
          'The final review census: twelve families, the whole arc, the doorstep handed over',
  ],
  objectives: [
          'By the end of this lesson, you can re-run the whole book’s flagship witnesses on the synthesis plate',
          'You can walk the whole-book concept map: nine stations, eight named edges',
          'You can census the twelve trace families by chapter',
          'You can name the riders and the cross-shelf doors one last time',
          'You can close the book: the doorstep stands open — Algorithms rides these structures',
  ],
  prerequisites: ['ds-structure-map-costs', 'ds-craft-census', 'ds-the-doorstep-algorithms'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks9Ra,
    ...blocks9Rb,
    ...blocks9Rc,
  ],
}

export const chapter9: Chapter = {
  number: 9,
  slug: 'the-synthesis-and-the-doorstep',
  title: 'The Synthesis and the Doorstep',
  summary: 'The last chapter lays the whole book on one plate. Every structure, array to union-find, priced side by side. Then the craft census: trace questions at gate-exam level. Convert infix to postfix. Turn rotations. Trace probes. Search and sort on the right structure. Then the doorstep. Algorithms rides these structures into its families. Database Management Systems grows them onto disk. The door stands open.',
  status: 'complete',
  lessons: [
  lesson91,
  lesson92,
  lesson93,
  lesson9R
  ],
  plannedLessons: [],
}
