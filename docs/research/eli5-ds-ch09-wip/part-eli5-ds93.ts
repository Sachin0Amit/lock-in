import type { Lesson } from '../../src/data/library/types'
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
    text: 'Lesson 9.2 ended with a pointer. The craft census had counted its twelve trace families, drawn its week plan, named its two registers — and then, instead of a summary, it named a door: the heap that heapsort will lay sideways, the priority queue that Dijkstra’s shortest path will serve frontier by frontier, the union-find that Kruskal’s minimum spanning tree will refuse cycles with, the red-black tree that carries the AVL’s balance law into the examination register under its own name. Those families belong to the Algorithms book, the census said, and the doorstep’s whole business is the hand-off. This lesson is that doorstep. Nothing new is built here, and nothing new is priced — the synthesis law holds to the last page, and every number this lesson prints is a number an earlier chapter already pinned. What is new is a point of view: the same witnesses the chapters shipped, read one last time as receipts for the riders that will mount them.',
  },
  {
    kind: 'para',
    text: 'The plan runs in five stops. First the doorstep itself: the riders named one by one — heapsort, the array sorts, Dijkstra’s shortest path, Kruskal’s minimum spanning tree, the red-black tree — each reduced to the structure it rides and the ask it makes of that structure, with the book’s own witnesses standing as the receipt. Second the cross-shelf hand-offs: the Algorithms book is the biggest door, but it is not the only one, and four more doors stand open on the shelf — Discrete Mathematics owns the graph theory and the logarithm algebra, Database Management Systems owns the B+ tree on disk, Operating Systems owns the scheduler that rides the priority queue, and CS:APP owns the machine’s memory view. Third the engineering census: structure choice is the engineer’s first decision, and the book’s nine-chapter arc recited as one sentence — the doorstep is that sentence’s last clause. Fourth the examination’s own reading: the door-step family — “which structure does algorithm X ride?” — the register’s quietest and most reliable member. Fifth the close: the book’s arc ends where it always had to end, at an open door.',
  },
  {
    kind: 'para',
    text: 'Set the standing state, one last time. The world is the Amba Valley Railway, and every witness this lesson calls was shipped in that world: the morning waitlist of ten names that chapter six heapified in exactly 7 swaps, and served its root Indrayani 96 with one read and re-seated Jayant 26 in 2 swaps; the maintenance map of eight stations and eleven tracks whose breadth-first frontier fell into levels 1 / 3 / 4, and whose flood ledger read 6 merges and 1 refused union; the roster of fifteen PNRs that built a spine of height 14 sorted, a perfect 3 median-first, and an AVL-held 4; the coach of seventy-two berths where berth 37 answered at base + 144 and a mid-coach insert cost 67 shifts; the ring that wrapped (7 + 1) mod 8 = 0; the fare desk that priced 104 and 64 on the stack. The railway does not change in this lesson either. It simply turns its witnesses around, like tools in a roll, so the examiner — and the engineer — can see which handle each rider grips.',
  },

  { kind: 'heading', text: 'The door stands open — what it means to ride a structure' },

  {
    kind: 'para',
    text: 'An algorithm **rides** a structure when its inner loop is the structure’s own verb. The algorithm contributes the policy — which passenger to serve next, which track to consider, which key to promote — and the structure contributes the machinery that makes the policy cheap. Heapsort’s inner loop is the heap’s serve: read the root, promote the last leaf, sift down. Dijkstra’s inner loop is the priority queue’s extract-min, with an occasional decrease-key when a shorter way into a frontier station turns up. Kruskal’s inner loop is the union-find’s union, one track at a time, with the refusal doing the cycle-detection work for free. In each case the rider names a verb, and the verb already has a price this book pinned. That is why the doorstep is the right closing image for a structures book: the machinery was never the destination, and every verb the riders ask for is a verb an earlier chapter already priced, witnessed and drilled.',
  },
  {
    kind: 'para',
    text: 'The riders were visible in miniature all along, because the railway’s own desks were small algorithms themselves. The fare desk of chapter four rode the stack — its evaluation walk pushed 40, pushed 12, popped them into 52, and pushed the fare 104; that IS an algorithm, the oldest one in computing, executed on a structure this book built. The parcels walk of chapter eight rode the queue — the breadth-first frontier with its level census 1 / 3 / 4 is a complete algorithm whose entire engine is a FIFO ring. The medical desk of chapter six rode the heap before anyone called it that: serve the most urgent patient first is a full specification, and the waitlist chapter four confessed it could only honour by scanning all 10 candidates every serve, until chapter six’s yard law put the urgent one at the root and cut the serve to one read plus 2 swaps. The rider idea is not a new chapter of content. It is the book’s own story, told from the far side of the door.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'A rider is a workload profile wearing an algorithm’s name',
    text: 'Every named algorithm reduces, at the doorstep, to a workload profile — a list of verbs with frequencies — and a workload profile is exactly what the choice table of lesson 9.1 consumes. Dijkstra asks: extract-min many times, decrease-key now and then, membership at the frontier. Kruskal asks: union and find over a sorted stream. Heapsort asks: build once, then serve n − 1 times. The red-black tree asks: search, insert and delete with a logarithmic guarantee, whatever the arrival order. Read this way, “which structure does algorithm X ride?” stops being memorisation and becomes table lookup — the same table the engineer consults, which is why the exam family and the engineering census are one family seen twice.',
  },
  {
    kind: 'para',
    text: 'One law governs everything this lesson does, and it is the shelf’s own: the **no-duplication contract**. The Algorithms book owns the riders — their correctness proofs, their growth analyses, their trade-offs against rival rides. This book owns the machinery and its prices. When this lesson says heapsort, it says what chapter six already shipped — the build and the serve — and points at the Algorithms door for the sort’s own analysis; it does not rebuild the ride, because duplicating a neighbour’s subject forks the truth across the shelf, and a forked truth drifts. The contract has a reader-facing promise too: when you step through any of these doors, you are assumed to own this book’s machinery. The doorstep is not a farewell; it is a list of prerequisites, read aloud.',
  },

  { kind: 'heading', text: 'The riders named — heapsort, Dijkstra, Kruskal and the red-black' },

  {
    kind: 'para',
    text: 'The first rider is **heapsort**, and it is the heap laid sideways — the one rider whose whole body is visible in this book. Its first loop is chapter six’s bottom-up build, verbatim: i from ⌊n/2⌋ = 5 down to 1 over the ten-name register, exactly 7 swaps, Indrayani 96 arriving at the root. Its second loop is chapter six’s serve, repeated: read the root — one read, the maximum is always at the root by the yard law — swap the last leaf into the vacated seat, shrink the heap by one, and sift down through at most the height. On the shipped witness that serve cost 2 swaps, Jayant 26 sinking past Kiran 91 and Bhaskar 87; on any serve it costs at most the height ⌊log₂ 10⌋ = 3, and never the crowd. Serve after serve, the maxima land at the tail of the array — the served passenger takes the highest empty seat — and when the loop ends the register reads ascending from the head. No second slab is bought: the complete tree of chapter five’s array representation, node i’s parent at ⌊i/2⌋, children at 2i and 2i + 1, means the heap lives inside the very array being sorted, and the 67-shift ripple that a mid-coach insert pays on the slab is never paid at all.',
  },
  {
    kind: 'figure',
    caption: 'The doorstep plate: four hand-off rows. The heap (the 7-swap build, the serve of one root read plus a 2-swap sift) hands heapsort the ask “serve the max, again and again”; the priority queue in its min form (extract-min at the root, decrease-key as Harsh’s 2-swap promotion) hands Dijkstra the frontier served nearest-first; the union-find (the flood’s 6 merges + 1 refused) hands Kruskal the cycle test; the AVL’s craft (the RR rotation’s three writes) hands the red-black tree the logarithmic guarantee. The footer names the contract: cross-referenced, never duplicated.',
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
    text: 'The second rider is **Dijkstra’s shortest path**, and it rides the priority queue in its min form — the dialect chapter six named honestly when it built the waitlist: the same ⌊i/2⌋ machinery with the comparison flipped, the smallest at the root instead of the largest, deadlines instead of urgencies. The ride’s shape is chapter eight’s breadth-first walk with one discipline changed: where the frontier queue served whichever station arrived first — the FIFO ring, and the level census 1 / 3 / 4 fell out — Dijkstra’s frontier serves the *nearest* station first. Extract-min hands the desk the station whose distance is final; then its neighbours are relaxed, and a station whose just-found way in is shorter than the one recorded is re-scored — decrease-key, the verb chapter six witnessed when Harsh was re-scored 92 and rose through the yard in 2 swaps. Serve, relax, re-score, serve again: every station is served exactly once, its distance final at service, and the whole network within two hops of the source on the maintenance map means the entire valley is priced in a handful of serves.',
  },
  {
    kind: 'para',
    text: 'The third rider is **Kruskal’s minimum spanning tree**, and the receipt for it is the flood ledger of lesson 8.4, almost line for line. Kruskal sorts the tracks by weight, then feeds them to a union-find in weight order; every merging union extends the spanning forest, and every refused union — same root both ends, already connected — refuses exactly the track that would close a cycle the tree must not carry. Now read the flood register with the weights left unnamed: seven surviving tracks, six merges, and one REFUSED — Ambavane–Fagane, the ring’s closing track, whose two ends the other four ring tracks had already connected. That ledger IS Kruskal’s inner loop on the maintenance map; lesson 8.4 said so at its close, and this lesson only adds the rider’s name. The engineering moral travels with it: the union-find’s refusal is cycle detection bought at the cost of two finds, and the flood’s after-state — two components, the East pair and the six — is what a spanning forest looks like in the middle of a build.',
  },
  {
    kind: 'para',
    text: 'The fourth rider is the **red-black tree**, and it is the AVL’s cousin rather than the AVL itself. The examination register carries two balanced trees, and lesson 5.4 named the second one at its close: balance kept not by a height census at every node but by a colour discipline, the same rotations underneath, the same logarithmic promise on every verb. The craft the two trees share is this book’s own — the RR witness 41207-43952-46546 is one rotation, three pointer writes, the same move a red-black rebalance rides; the height the AVL held on the sorted fifteen is the same height class the cousin guarantees. What differs is the analysis — why the discipline holds the height logarithmic — and that analysis is the Algorithms book’s subject under the shelf’s contract. This book’s job, and this lesson’s, is the hand-off: through the door, the reader carries the rotation craft, the balance-factor census, and the O(1) rotation law; the proofs wait on the other side.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'riding', def: 'An algorithm rides a structure when its inner loop is the structure’s own verb — the algorithm supplies the policy (which, when), the structure supplies the machinery and the price. Heapsort rides the serve; Dijkstra rides extract-min; Kruskal rides the union.' },
      { term: 'heapsort', def: 'The sorting ride that lays the heap sideways: build the max-heap once (chapter six’s bottom-up build — 7 swaps on the ten-name register), then serve n − 1 times, each serve one sift down the shrinking height; the served maxima land at the tail and the register ends ascending. In-place: the heap lives in the array’s own cells.' },
      { term: 'Dijkstra’s shortest path', def: 'The single-source shortest-path ride: the frontier of not-yet-final stations held in a priority queue in its min form, served nearest-first (extract-min); a shorter way into a frontier station re-scores it (decrease-key). Chapter six’s queue with the comparison flipped, serving chapter eight’s frontier.' },
      { term: 'Kruskal’s minimum spanning tree', def: 'The MST ride that sorts the tracks by weight and feeds them to a union-find: every merge extends the spanning forest, every refusal refuses a cycle-closing track. The flood ledger — 6 merges, 1 refused — is this loop on the maintenance map with the weights unnamed.' },
      { term: 'the red-black tree', def: 'The examination register’s other balanced tree — the AVL’s cousin: balance kept by a colour discipline over the same O(1) rotations, every verb logarithmic whatever the arrival. Its analysis is the Algorithms book’s subject; the rotation craft is chapter five’s.' },
      { term: 'the no-duplication contract', def: 'The shelf’s law: each book owns its own subject; a neighbour’s subject is cross-referenced at a named door, never duplicated. This book owns the structures and their prices; the Algorithms book owns the riders’ analyses; Discrete Mathematics, DBMS, Operating Systems and CS:APP own their own doors in turn.' },
      { term: 'the door-step family', def: 'The examination register’s quietest member: “which structure does algorithm X ride?” — pure census, no trace, the family that transfers perfectly because it never asks for a number the book has not pinned.' },
    ],
  },
  {
    kind: 'table',
    caption: 'The riders’ census — the doorstep’s own table. Every rider reduces to a structure, an ask, and a receipt this book already shipped; nothing in the right-hand column was invented for this lesson.',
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
      'Take the morning list chapter six heapified: Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26 — the bottom-up build, i from ⌊10/2⌋ = 5 down to 1, exactly 7 swaps.',
      'So, the first loop of heapsort is that build, paid in full: 7 swaps, and the register is a max-heap with Indrayani 96 at the root, the medical emergency where the yard law keeps her.',
      'Now, the serve loop: nine serves, each reading the root — 96 first, then 87, then 74, and so on — and sifting the promoted last leaf down through at most the current height. The heights fall as the heap drains: a 9-station tree has height 3, then 8 is 3, then 7, 6, 5, 4 are 2, then 3 and 2 are 1, and the tenth passenger — Esha 8, the smallest of the ten — lands free in the one seat left, no sift at all.',
      'Check the bound: 3 + 3 + 2 + 2 + 2 + 2 + 1 + 1 + 0 = 16 sift swaps at most, on top of the build’s 7 — at most 23 swaps on the whole register, every swap touching only what the height asks, and the crowd of ten never scanned once.',
      'Hence the landing: the served maxima fill the tail first — 96 at seat 10, 87 at seat 9 — until the register reads ascending from the head: Esha 8, Chinmay 19, Jayant 26, Harsh 31, Anaya 42, Farid 53, Divya 65, Gauri 74, Bhaskar 87, Indrayani 96. The sort is chapter six’s two verbs and nothing else: build once, serve n − 1 times.',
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
    text: 'The Algorithms book is the doorstep’s biggest door, but it is not the only one, and a reader who only learns one door learns a distorted shelf. This book has been making cross-references since chapter one, and the closing chapter owes them a census of their own: five doors stand open around the machinery, each with a subject, each with a contract, and each with a list of what the reader carries through it. The etiquette is the same at every door, and it is worth stating once as law. A lazy textbook says “this is beyond our scope” and leaves the reader facing a wall. A shelf under the no-duplication contract says “this is the next door’s subject — here is its name, here is what you already own that it needs” — and the wall becomes a corridor. Every cross-reference this book has ever made ends at a named door, and this section names all of them.',
  },
  {
    kind: 'para',
    text: 'The first named door is **Discrete Mathematics**, and it owns two subjects this book leaned on from the first chapter to the last. The first is the graph theory: the handshake law that chapter eight used to check the register — the degree census summing to 22 = 2E, every track sighted at both its ends — is a theorem about graphs, and its proof, its siblings and its register of named shapes (paths, cycles, trees, the planarity questions) live next door. The second is the logarithm algebra: every log this book printed was purchased on Discrete Mathematics’ account. The search law ⌈log₂ 15⌉ = 4 — Kiran 47187 found at four probes, the windows halving 15 → 7 → 3 → 1 — is a ceiling computation. The chapter-one census ⌈log₂ 60⌉ = 6, exact and never about, is the same algebra at another size. The AVL bound 1.44 · log₂(n + 2) ≈ 5.75 at n = 15, the perfect tree’s 15 = 2⁴ − 1 nodes at height 3, the archive’s ⌈log₂ 1,000,001⌉ ≈ 20 — one algebra, three chapters, one door. This book used the laws honestly; the laws’ own proofs are the neighbour’s subject.',
  },
  {
    kind: 'para',
    text: 'The second named door is **Database Management Systems**, and it owns the B+ tree on disk — the structure chapter five built as its external lesson and then, by contract, declined to analyse further. The witness is worth one more reading because it is the clearest example in the whole book of a structure’s shape being decided by its machine. The reservation archive holds 1,000,000 bookings; a binary tree over it would stand ⌈log₂ 1,000,001⌉ ≈ 20 levels tall, and on disk that is ≈ 20 reads to find one booking — because disk reads blocks, and every pointer hop is a block. The B-tree’s answer is fan-out: a 100-way node holds a hundred keys, the height collapses to 3 (100³ = 1,000,000), and any booking answers in three reads. The B+ variant puts all data in the leaves and links the leaf chain, so the fare-archive’s between-dates query walks the chain once. The structure and its prices are this book’s; the index’s life under load — the page splits, the insertion patterns, the query planner that chooses the index — is DBMS’ subject, one door down.',
  },
  {
    kind: 'para',
    text: 'The third named door is **Operating Systems**, and it owns the scheduler that rides the priority queue. Chapter six built the min form and named its register honestly: deadlines served at the root — the same ⌊i/2⌋ machinery with the comparison flipped, the nearest instead of the most urgent. The scheduler is that dialect’s biggest customer: a process table where each process carries a priority, and the running question is always “who is served next?” — extract-min, exactly the verb the medical desk performed when it served Indrayani 96 in one read and re-seated Jayant 26 in 2 swaps. The scheduling policies themselves — which priority scheme, starvation and aging, the fair-share questions — belong to Operating Systems; the machinery under the policy is chapter six’s, unchanged. When the OS book says “the ready queue is implemented as a priority queue,” this book has already shipped the receipt.',
  },
  {
    kind: 'para',
    text: 'The fourth named door is **CS:APP**, the machine’s own ground, and it owns the memory view underneath every structure this book named abstractly. Berth 37 at base + 144 is not a metaphor: it is a machine address, four bytes at an offset of 144 from a base register, fetched by one multiply and one add — and what a cache does to that fetch, what the stride does to locality, why the array’s slab walks faster than the list’s scattered nodes, are the machine’s questions. The couplings of chapter three are pointers in real memory, each allocation scattered wherever the allocator pleased; the ring of chapter four is a buffer with two indices, and the false-full trap is a census dialect in the machine’s own terms. The structures are the same on both sides of the door; the difference is which law is being stated — this book states the structure’s contract, CS:APP states the machine’s behaviour under it.',
  },
  {
    kind: 'figure',
    caption: 'The cross-shelf hand-off map: this book’s plate at the centre — nine chapters, forty lessons, the machinery built, priced and drilled — with the Algorithms book’s big door above (the riders: heapsort, Dijkstra, Kruskal, the red-black) and the four named doors below: Discrete Mathematics (the graph theory and the logarithm algebra), Database Management Systems (the B+ on disk), Operating Systems (the scheduler on the queue), CS:APP (the machine’s memory view). Every arrow is a hand-off at a named door.',
    svg: ds93HandoffsSvg(),
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE HAND-OFF CONTRACT — the shelf’s no-duplication law',
    text: 'A shelf of books under the no-duplication contract assigns each subject to exactly one book. The Data Structures book owns the structures, their representations, their prices and their craft. The Algorithms book owns the riders that mount them — the sorting families, the shortest-path and spanning-tree rides, the balanced-tree analyses. Discrete Mathematics owns the graph theory and the logarithm algebra. Database Management Systems owns the disk-scale index and its life under load. Operating Systems owns the scheduling policies. CS:APP owns the machine’s memory view. A cross-reference at a named door is a promise on both sides: the reader arrives owning the machinery, and the neighbour does not reprint it.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The logarithm door — one algebra, three chapters, one owner',
    steps: [
      'Take the three ceilings this book printed, chapter by chapter. Chapter one, on a register of 60: ⌈log₂ 60⌉ = 6 — exact, never about, the halving law’s census on a name-count the desk actually held. Chapter five, on the roster of 15: ⌈log₂ 15⌉ = 4 — Kiran 47187’s four probes, the windows 15 → 7 → 3 → 1, and the same four probes paid by the absent 46000 before its gap verdict. Chapter five again, on the disk archive: ⌈log₂ 1,000,001⌉ ≈ 20 — the binary tree’s height over the million-booking archive, the number that forced the fan-out.',
      'So, notice what all three are: the same computation — a ceiling of a base-two logarithm — answering the same question at three scales. How many halvings until the candidate set is one? Six on sixty, four on fifteen, about twenty on a million.',
      'Now, check who owns the computation. The halving law itself — why halving a set of n candidates finds any member or its absence in ⌈log₂ n⌉ steps — is a theorem, and the theorem lives in Discrete Mathematics: the log laws, the floors and ceilings, the exponent arithmetic that turns 15 = 2⁴ − 1 into a height of 3. This book stated the law in chapter one, priced it in five chapters of witnesses, and never once proved it.',
      'Check the AVL line too: 1.44 · log₂ 16 ≈ 5.75 is a constant times a logarithm, and both halves of that expression — why the Fibonacci shape forces the 1.44, why the log answers the height — are the neighbour’s algebra, used here under the hand-off contract.',
      'Hence the census: three ceilings, one algebra, one door. The doorstep does not open only toward the Algorithms book; the machinery leans on every neighbour, and the honest close names them all.',
    ],
    answer: '⌈log₂ 60⌉ = 6, ⌈log₂ 15⌉ = 4 and ⌈log₂ 1,000,001⌉ ≈ 20 are one computation at three scales — the halving law — and the halving law’s proof, its algebra and its bounds are Discrete Mathematics’ subject. This book shipped the witnesses; the neighbour owns the mathematics.',
  },

  { kind: 'heading', text: 'The engineering census — one sentence for nine chapters' },

  {
    kind: 'para',
    text: 'The doorstep’s last content is not about riders or neighbours at all; it is about the engineer, and it is the census the whole book has been building toward. **Structure choice is the engineer’s first decision.** Not the algorithm — the structure. A workload arrives before any policy does; the verbs are named before the cleverness is chosen; and the structure that makes the verbs cheap is picked before the first line of the algorithm is written, because the algorithm will be written *against* the structure. Every rider in the first half of this lesson was decided this way: Dijkstra’s walk is clever because a min priority queue exists to make its frontier cheap, not the other way round. The book’s nine chapters, recited as one sentence, are the engineer’s decision ladder:',
  },
  {
    kind: 'para',
    text: 'Organisation beats brute force (chapter one), the contract names the verbs (the ADT), the array and the list trade their prices (chapters two and three), the disciplines fence the ends (chapter four), the tree branches and balances (chapter five), the heap serves the urgent (chapter six), the hash finds in one probe (chapter seven), the graph carries the relationships (chapter eight) — and the doorstep hands each to its rider.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE ONE-SENTENCE ARC — the census read as a decision, not a history',
    text: 'Read forward, the sentence is the book’s history. Read backward — from the workload to the structure — it is the engineer’s algorithm, and that is its real use. A workload names its hot verbs; the verbs name their prices on the cost plate of 9.1; the prices name the structure; and the structure names the rider it will carry. The sentence is one line long because the engineer’s first decision must be: the whole census, every station, compressed until it can be held in mind at the moment the workload arrives.',
  },
  {
    kind: 'para',
    text: 'Unfold the sentence, station by station, with the flagship witness each station contributed. Chapter one taught that organisation beats brute force — the by-name walk that found Indrayani at position 9 with 9 probes against the halved walk’s 4 — and taught the contract: the ADT names the operations and hides the representation, five List verbs, four Stack verbs, four Queue verbs. Chapters two and three taught the two prices — the array’s computed berth at base + 144 against its 67-shift ripple; the list’s one-coupling head insert against its 4-hop walk. Chapter four fenced the ends — the fares 104 and 64 on the stack, the ring’s (7 + 1) mod 8 = 0 wrap. Chapter five branched and balanced — the spine’s 14 against the median-first 3, the AVL holding 4 under 1.44 · log₂ 16 ≈ 5.75. Chapter six served the urgent — the 2-swap serve against the 10-candidate scan. Chapter seven found in one probe — against the 49,752-slot waste, with ledgers 2.0 and 1.53. Chapter eight carried the relationships — the handshake 22 = 2E, the flood’s 6 merges and 1 refused. And the doorstep, the ninth station, hands each of them to its rider.',
  },
  {
    kind: 'table',
    caption: 'The engineering census — the one-sentence arc unfolded. Each station a chapter, each chapter a contribution, each contribution a witness already shipped — and the last column the hand-off this lesson makes.',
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
      'Take a workload the railway has held since chapter four: the medical desk’s register — book any arriving passenger, and when the desk opens, serve the most urgent one first, over and over, all day. The verbs were named years before the structure was chosen: insert, over and over; serve-most-urgent, over and over. That is the profile.',
      'So, walk it down the ladder from the top. Chapter one’s honesty first: brute force here is the unsorted list, and the by-name census of chapter one — Indrayani found at position 9 with 9 probes — is the shape of the cost: the serve scans, and on a register of n it reads n. Chapter four shipped exactly that machine as the honest confession: the waitlist that served its most urgent rider by scanning all 10 candidates, every serve, 10 reads.',
      'Now, the contract asks what the profile needs: insert at O(log n) or better, serve-the-minimum at O(log n) or better, never a full scan. The cost plate of 9.1 answers: the array gives O(1) insert but an O(n) serve; the sorted array gives an O(1) serve but a 67-shift insert; the list gives neither without a walk; the BST gives O(h) on both, and h rides the arrival — the spine’s 14 against the median-first 3; the AVL pins h at logarithmic but never puts the minimum anywhere special.',
      'Check the winner: the heap — the complete tree in the array, the most urgent at the root by the yard law. The build is 7 swaps on ten names; the insert is Kiran’s 2 swaps; the serve is one read plus the 2-swap sift, the height ⌊log₂ 10⌋ = 3 and never the crowd. Both hot verbs priced at the height: the exact profile.',
      'Hence the doorstep: the same machine, mounted by its biggest rider — the operating system’s scheduler, serving processes by priority at the root of the same min-form yard. One workload, five stations of the ladder, one structure — and the rider inherits it whole.',
    ],
    answer: 'The medical register’s profile — insert and serve-most-urgent, both hot — walks the ladder from chapter one’s 9-probe scan, through chapter four’s 10-candidate confession, to chapter six’s heap (7-swap build, 2-swap insert, one-read serve plus 2-swap sift), and the doorstep hands the same machine to the OS scheduler. The choice was the first decision; everything else was written against it.',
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
    text: 'The GATE CSE Section 4 register has asked the same question for as long as there has been a register, and it is the quietest question on the paper: “which structure does algorithm X ride?” No trace, no walk, no number — one pairing, five options, one circle to shade. It is quiet because it never demands a performance; it is reliable because the pairings are as stable as the structures themselves — heapsort rides the heap, Dijkstra rides the min priority queue, Kruskal rides the union-find, and the register has never once had reason to change its mind. It is also, quietly, the highest-leverage family on the paper: the same pairing the examiner tests is the pairing the engineer consults before writing the first line of any system, which is why this lesson and the engineering census are the same content read twice — once for the shelf, once for the register.',
  },
  {
    kind: 'para',
    text: 'The family’s standing members are worth naming as a bank, because a bank is exactly how the register treats them. The sorting rides: heapsort on the binary heap — the build and the serve, nothing else. The shortest-path ride: Dijkstra on the priority queue in its min form — extract-min and decrease-key, the frontier served nearest-first. The spanning-tree pair: Kruskal on the union-find — sorted tracks, refusals dodging cycles — while Prim, the minimum spanning tree’s other build, rides the same min priority queue Dijkstra does; the register loves asking the pair together precisely because the two builds share a goal and split their machinery. The dictionary rides: the red-black tree in the examination register, the AVL in this book’s — cousins on the same rotations. And the cross-shelf members: the scheduler on the priority queue, the database index on the B+ tree. Every one of the seven rows is one structure, one chapter of origin, one ask.',
  },
  {
    kind: 'para',
    text: 'How to answer one, honestly — the same method as the engineering census, three steps. Read the algorithm’s inner loop and name the verb it repeats: heapsort repeats the serve, Dijkstra repeats extract-min, Kruskal repeats the union. Turn the verb into a workload profile with its frequencies: does the loop also re-score (decrease-key), or sort its input first (the weight sort), or ask for order at all (the by-key families)? Match the profile against the cost plate of lesson 9.1 and shade the structure whose hot verbs the profile repeats. Nothing in the method is memorisation, and nothing in it can be bluffproofed the night before — which is why the family rewards exactly the reader who owns this book, and punishes the reader who tried to own only the Algorithms book without the machinery under it.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. A door-step item, worked in the register’s own shape',
    steps: [
      'Take the item as the register prints it: “Dijkstra’s single-source shortest-path algorithm is most efficiently implemented using which data structure?” — with the options a sorted array, an unsorted array, a min-heap priority queue, a union-find, a balanced binary search tree. No numbers, no trace; one pairing.',
      'So, read the inner loop as a profile: the algorithm holds a frontier of not-yet-final stations and repeatedly serves the nearest one — extract-min, over and over; and whenever relaxation finds a shorter way into a frontier station, the recorded distance is lowered — decrease-key, occasionally but all day.',
      'Now, match the profile against the cost plate: the unsorted array serves the minimum only by scanning the crowd — chapter four’s 10-candidate confession; the sorted array serves in one read but every decrease-key re-seats the crowd — the 67-shift ripple, paid per relaxation; the union-find answers connectivity, not distance; the BST keeps order by key, but the frontier’s key is a distance that keeps changing, and the tree was never asked to serve its minimum cheaply.',
      'Check the winner: the min-heap priority queue — the binary heap with the comparison flipped, chapter six’s named dialect. Extract-min is one read at the root plus a sift down the height; decrease-key is Harsh’s promotion, a sift up the yard witnessed at 2 swaps; both verbs priced at the height ⌊log₂ n⌋, never the crowd.',
      'Hence the answer and the method’s receipt: the min-heap priority queue — and the item was never memorised, it was looked up, on a table this book spent eight chapters populating.',
    ],
    answer: 'The min-heap priority queue: extract-min and decrease-key are the profile’s two hot verbs, and both are priced at the heap’s height — the root’s one read, the 2-swap sift — while the array forms pay a scan or a ripple, the union-find answers the wrong question, and the BST was never built to serve its minimum.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: the door-step family’s three standing traps',
    text: 'Trap one, the two dialects: the register says “priority queue” and means the min form whenever the rider is Dijkstra, Prim or a scheduler — the max form belongs to heapsort and the medical desk. Flip the comparison, not the machinery. Trap two, the spanning-tree pair: Kruskal rides the union-find and Prim rides the min priority queue — one goal, two builds, two structures; read which one sorts tracks and which one grows a frontier, and the pairing follows. Trap three, the cross-shelf confusions: the B+ tree belongs to the database door and the scheduler to the operating-systems door — the register borrows their names freely, and the honest answer still names the structure this book built.',
  },

  { kind: 'heading', text: 'The book’s close — the doorstep stands open' },

  {
    kind: 'para',
    text: 'The census can be closed now, and it closes the way it opened, with a count. Nine chapters; forty lessons; thirty-six of them shipped before this closing chapter began. From chapter one’s by-name walk — Indrayani found at position 9 with 9 probes, then the halving that found Kiran 47187 at 4 — to chapter eight’s flood ledger of 6 merges and 1 refused union, every flagship witness the book shipped named a structure, priced a verb, and drilled a craft. The cost plate of 9.1 laid the nine structures side by side with their witnesses; the craft census of 9.2 named the twelve trace families and the week plan that owns them; and this lesson has taken the last step, which was never a step to new content at all — it was the pointing. Every structure now names its rider, and every rider names a door.',
  },
  {
    kind: 'para',
    text: 'Consider what the reader carries through that door, because the doorstep is, finally, a list of prerequisites read aloud. Through the Algorithms door: the heap with its yard law and its two sifts, the priority queue in both dialects, the union-find with its refusal, the rotations and the balance-factor census, the whole cost plate — the riders will use every one of them on their first page. Through the Discrete Mathematics door: the graph theory this book’s registers obeyed, and the logarithm algebra every halving paid for. Through the DBMS door: the B+ tree’s fan-out arithmetic, the 1,000,000-booking archive at height 3. Through the Operating Systems door: the priority queue the scheduler rides, and the ring, and every buffer the machine owns. Through the CS:APP door: the address arithmetic, the slab, the pointer discipline — the machine’s own census under every abstraction this book named. The machinery does not stay behind; the machinery is the luggage.',
  },
  {
    kind: 'para',
    text: 'And the railway? The railway keeps its evening. The waitlist stands heapified at the medical desk, Indrayani 96 at the root, one read from her serve; the frontier stands queued at Ambavane, its levels 1 / 3 / 4 unchanged since the monsoon; the union ledger stands two components deep, the East pair and the six, the ring’s closing track still refused; the fares still price 104 and 64 on the desk’s stack; berth 37 still answers at base + 144. Nothing in the valley changes because a door opened — but nothing in the valley was ever just a story either. Heapsort is the yard’s serve, repeated; Dijkstra is the frontier’s queue, re-scored; Kruskal is the flood’s ledger, weighted; the red-black is the roster’s rebalance, re-coloured. The witnesses were riders all along. The doorstep stands open, and the last thing this book does is hold the door.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The doorstep stands open',
    text: 'A closing chapter of a structures book could have ended with a summary, and this one refused, because a summary looks backward and a doorstep faces forward. The nine-chapter arc ends mid-sentence on purpose: organisation beats brute force, the contract names the verbs, the array and the list trade their prices, the disciplines fence the ends, the tree branches and balances, the heap serves the urgent, the hash finds in one probe, the graph carries the relationships — and the doorstep hands each to its rider. The sentence’s last clause is not this book’s to finish. Algorithms rides these structures into its families, and the machinery holds.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The doorstep’s first rider is heapsort. Read as this book’s own craft, what is heapsort, exactly?',
        options: [
          'The AVL’s rotations repeated n times — each serve is a rotation at the root, and the register is rebalanced into order',
          'The union-find’s merges repeated — each serve merges the two smallest runs, and every refusal dodges a duplicate',
          'Chapter six’s build once — the 7 swaps — then chapter six’s serve repeated n − 1 times: read the root, promote the last leaf, sift down the shrinking height; the served maxima land at the tail and the register ends ascending',
          'The binary search repeated — the register halved window by window, 15 → 7 → 3 → 1, until every key has been its own probe',
          'The ring’s wrap repeated — the register cycled (7 + 1) mod 8 = 0 until the keys fall into their sorted berths',
        ],
        answer: 2,
        explain:
          'Option 2 is the receipt Illustration 1 printed: the bottom-up build of 7 swaps is 6.2’s own, and the serve loop — root read, last leaf promoted, sift down at most the current height — is 6.3’s own, repeated; the served maxima fill the tail (96 at seat 10, 87 at seat 9) until the register reads ascending, at most 7 + 16 = 23 swaps on the ten names. Option 0 hands the tree’s craft to the heap — rotations re-pointer subtrees in O(1) and move no data; the sift swaps payload through the array, and the AVL belongs to the red-black’s family, not heapsort’s. Option 1 hands the union-find’s verb to the heap — Kruskal’s merges join components and never re-seat a key; heapsort’s serve moves data, not membership. Option 3 hands chapter one’s walk to chapter six — binary search needs a sorted register, which is what heapsort is busy producing; it is not the sort’s engine. Option 4 hands chapter four’s wrap to the sort — the ring’s arithmetic reuses slots and orders nothing.',
      },
      {
        q: 'Kruskal’s minimum spanning tree rides which structure, and what is its inner loop’s refusal for?',
        options: [
          'The union-find — the tracks sorted by weight and fed to the unions: every merge extends the spanning forest, and every refusal refuses a cycle-closing track, exactly the flood’s 6 merges + 1 refused on the maintenance map',
          'The priority queue in its min form — the frontier of stations served nearest-first, the tree growing outward from one root',
          'The red-black tree — the tracks grafted in weight order, the colour discipline rebalancing the tree as the forest grows',
          'The hash table — each track hashed to its component, the collisions marking the cycles to refuse',
          'The plain FIFO queue — the tracks served in arrival order, which the register guarantees is already weight order',
        ],
        answer: 0,
        explain:
          'Option 0 is the doorstep’s cleanest receipt: lesson 8.4’s flood ledger — six merging unions and one refused, Ambavane–Fagane, whose two ends the other ring tracks had already connected — IS Kruskal’s inner loop with the weights unnamed, and a refusal certifies a cycle the spanning tree must not carry. Option 1 names Prim’s ride, the spanning tree’s other build — it grows a frontier from one station through a min priority queue, and the register loves the pair precisely because the two builds split their machinery. Option 2 hands the dictionary’s craft to the graph — the red-black keeps keys logarithmic and has nothing to say about connectivity; the rotations are chapter five’s, unused here. Option 3 invents a role for the hash — components are equivalence classes maintained by roots, not keys hashed to slots; nothing in the census hashes a track. Option 4 denies the sort: Kruskal’s first act is to sort the tracks by weight, and arrival order has no such promise — the FIFO ring is BFS’s discipline, which walks a graph rather than building a tree.',
      },
      {
        q: 'Dijkstra’s shortest path makes a specific ask of a specific structure. Which ask, of which structure?',
        options: [
          'The priority queue in its min form — extract-min serving the nearest frontier station first, and decrease-key re-scoring a station whenever a shorter way in is found (Harsh’s 2-swap promotion in miniature)',
          'The binary heap in its max form — the most urgent station served first, exactly the medical desk’s waitlist riding the map',
          'The union-find — every relaxation is a merge, and the shortest path is the component the merges build',
          'The sorted array — the frontier kept sorted by distance, every decrease-key a 67-shift ripple through the slab',
          'The stack — the frontier served deepest-first, the shunting yard’s discipline carried onto the map',
        ],
        answer: 0,
        explain:
          'Option 0 is the profile match: the inner loop serves the nearest not-yet-final station — extract-min, one read at the root plus a sift — and relaxation re-scores frontier stations — decrease-key, the promotion chapter six witnessed at 2 swaps; chapter six named this dialect honestly as the min form, the same ⌊i/2⌋ machinery with the comparison flipped. Option 1 names the other dialect — the max form is the waitlist’s and heapsort’s, and “most urgent” is not “nearest”; flipping the comparison is the whole point of the dialect census. Option 2 hands Kruskal’s structure to Dijkstra — the union-find answers “are these already connected,” while Dijkstra’s question is “how far,” and distances change, which is exactly what a merge never does. Option 3 prices the wrong trade honestly: the sorted array does serve its minimum in one read, but every re-score would ripple the slab — 67 shifts per relaxation, the price the heap exists to refuse. Option 4 hands the stack’s discipline to the frontier — depth-first serves the deepest corridor, and the shortest-path walk needs the nearest, not the newest.',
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
          'Option 1 is the honest pair: the B+ tree on disk is DBMS’ subject — chapter five built the structure (the fan-out collapsing the archive’s ≈ 20 binary-tree reads to height 3) and handed its life under load to the database door — and the scheduler riding the priority queue is Operating Systems’ subject, the min form’s deadlines served at the root. Option 0 swaps the two neighbours — the scheduler is a policy over chapter six’s queue and could not be a database subject. Option 2 swaps Discrete Mathematics with CS:APP — the machine’s memory view (base + 144 as a real address, the slab, the caches) is CS:APP’s ground, and the logarithm algebra — ⌈log₂ 15⌉ = 4, the 1.44 line — is Discrete Mathematics’ own. Option 3 invents a machine theorem — the handshake counts register sightings, 22 = 2E, and it is graph theory, Discrete Mathematics’ subject; the couplings are pointers in memory, which is CS:APP’s view, but the two halves of the option belong to two different doors. Option 4 reassigns this book’s own subjects — the array sorts ride the slab chapter two priced, the ring is chapter four’s buffer, and the Algorithms book owns riders, never machinery.',
      },
      {
        q: 'The engineering census recites the book as one sentence. Which recitation is the honest one?',
        options: [
          'Brute force beats organisation, the contract hides the verbs, the array and the list share one price, the disciplines meet in the middle, the tree degenerates, the heap scans the crowd, the hash finds in n probes, the graph carries the relationships',
          'The doorstep comes first — the hand-offs named before any machinery exists — and then organisation, the contract, the prices, the disciplines, the tree, the heap, the hash, the graph',
          'Organisation beats brute force, the disciplines fence the ends, the array and the list trade their prices, the tree branches and balances, the heap serves the urgent, the hash finds in one probe, the graph carries the relationships — and the contract names the verbs last of all',
          'Organisation beats brute force, the contract names the verbs, the array and the list trade their prices, the tree branches and balances, the disciplines fence the ends, the heap serves the urgent, the hash finds in one probe, the graph carries the relationships',
          'Organisation beats brute force (ch. 1), the contract names the verbs, the array and the list trade their prices (ch. 2–3), the disciplines fence the ends (ch. 4), the tree branches and balances (ch. 5), the heap serves the urgent (ch. 6), the hash finds in one probe (ch. 7), the graph carries the relationships (ch. 8) — and the doorstep hands each to its rider',
        ],
        answer: 4,
        explain:
          'Option 4 is the census’s own sentence, stations in book order and the last clause doing the doorstep’s work: handing each structure to its rider. Option 0 inverts every clause — brute force never beat organisation (chapter one’s 9-probe walk against 4 probes), the contract names rather than hides, the array and the list hold two different prices (that IS the lesson), and the hash never found in n probes. Option 1 puts the doorstep first, but the hand-off can only name machinery that exists — the arc’s whole shape is dependency, which is why the doorstep is the last station. Option 2 breaks the order by a station — the disciplines of chapter four precede the trees of chapter five in the book and in the dependency (the heap’s array is a disciplined slab; the level walk is chapter four’s queue) — and demotes the contract to the end, when the ADT is the second station, named before any structure is built. Option 3 gets every clause right and swaps exactly one pair — chapters four and five — which the census cannot allow: the disciplines fence the ends before the tree can branch.',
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
            q: 'The doorstep named cold. For each of the five riders — heapsort, the array sorts, Dijkstra’s shortest path, Kruskal’s minimum spanning tree, the red-black tree — name the structure it rides, the chapter that built it, and the ask it makes, each in one line.',
            solution: [
              'Take the five riders in census order and their machinery: heapsort — the binary heap in max form, chapter six; the array sorts — the array’s own slab, chapter two; Dijkstra — the priority queue in min form, chapter six; Kruskal — the union-find, chapter eight; the red-black — the balanced-tree craft, chapter five.',
              'So, state each ask: heapsort asks build-once-then-serve-n−1-times — the 7-swap build, then the serve of one root read plus a 2-swap sift, repeated; the array sorts ask in-place reads, writes and shifts on the slab — insertion sort IS the 67-shift ripple, and binary insertion pairs it with the halving walk’s 4 probes.',
              'Now, the last three asks: Dijkstra asks extract-min on the frontier plus decrease-key whenever relaxation finds a shorter way in — Harsh’s 2-swap promotion in miniature; Kruskal asks unions on weight-sorted tracks with the refusals dodging cycles — the flood’s 6 merges + 1 refused; the red-black asks logarithmic verbs whatever the arrival — the AVL’s height-4 build’s guarantee, kept by a colour discipline.',
              'Check the receipts against the shipped witnesses: every pairing traces to a pinned number — the 7 swaps, the 67 shifts, Harsh’s 92, the refused Ambavane–Fagane, the RR rotation 41207-43952-46546 — and none of the five riders is asked for machinery a chapter did not build.',
              'Hence the doorstep in one line each: five riders, five structures, five chapters of receipts — cross-referenced, never duplicated.',
            ],
            answer: 'heapsort → the max-form heap (ch. 6): build once, serve n − 1 times · the array sorts → the slab (ch. 2): in-place reads, writes, shifts · Dijkstra → the min-form priority queue (ch. 6): extract-min + decrease-key · Kruskal → the union-find (ch. 8): unions on sorted tracks, refusals dodge cycles · the red-black → the balanced craft (ch. 5): logarithmic verbs, whatever arrives.',
          },
          {
            q: 'Heapsort’s receipt, re-run. On the ten-name register — Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26 — price the build loop and bound the serve loop, then give the landing register and the total swap bound.',
            solution: [
              'Take the build first, exactly as chapter six shipped it: bottom-up, i from ⌊10/2⌋ = 5 down to 1, and exactly 7 swaps — the register becomes a max-heap with Indrayani 96 at the root, [96, 87, 74, 65, 26, 53, 19, 31, 42, 8].',
              'So, the serve loop: nine serves, each reading the root — the maximum, one read — swapping the last leaf into the root seat, shrinking the heap by one, and sifting down through at most the current height.',
              'Now, bound the sifts: after each serve the heap holds 9, 8, 7, 6, 5, 4, 3, 2, 1 stations, whose heights are 3, 3, 2, 2, 2, 2, 1, 1, 0 — a sum of 16 sift swaps at most, with the tenth passenger, Esha 8 the smallest, landing free in the one seat left.',
              'Check the landing: the served maxima fill the tail first — 96 at seat 10, then 87, then 74 — so the register ends ascending from the head: Esha 8, Chinmay 19, Jayant 26, Harsh 31, Anaya 42, Farid 53, Divya 65, Gauri 74, Bhaskar 87, Indrayani 96.',
              'Hence the receipt: 7 build swaps plus at most 16 sift swaps — at most 23 on the whole register — with every swap touching only what the height asks and the crowd of ten never scanned; and no second slab was bought, because the complete tree lives in the array at ⌊i/2⌋, 2i and 2i + 1.',
            ],
            answer: 'The build: 7 swaps. The serves: at most 3 + 3 + 2 + 2 + 2 + 2 + 1 + 1 + 0 = 16 sift swaps; total at most 23. The landing register: 8, 19, 26, 31, 42, 53, 65, 74, 87, 96 — ascending, in place, on the heap’s own array.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The four doors, with receipts. Name the four cross-shelf doors besides the Algorithms door, state what each owns, and attach one shipped witness per door — then state the contract all five doors share.',
            solution: [
              'Take the doors one at a time. Discrete Mathematics owns the graph theory — the handshake 22 = 2E that checked the maintenance register, the walk theorems — and the logarithm algebra: ⌈log₂ 15⌉ = 4, ⌈log₂ 60⌉ = 6, the AVL line 1.44 · log₂ 16 ≈ 5.75, the perfect 15 = 2⁴ − 1.',
              'So, Database Management Systems owns the B+ tree on disk: the reservation archive of 1,000,000 bookings — a binary tree would stand ⌈log₂ 1,000,001⌉ ≈ 20 reads tall, and the 100-way tree collapses it to height 3 (100³ = 1,000,000), with the leaf chain serving the between-dates range walk.',
              'Now, Operating Systems owns the scheduler that rides the priority queue — the min form’s deadlines served at the root, the same verbs the medical desk performed: one read for the most urgent, a 2-swap sift to re-seat the last leaf. CS:APP owns the machine’s memory view — berth 37 at base + 144 is a real address on a real slab, the stride, the caches, and the couplings are pointers in the machine’s own memory.',
              'Check the fifth door for completeness: the Algorithms book owns the riders — heapsort, Dijkstra, Kruskal, the red-black — the families that mount the machinery this book built.',
              'Hence the shared contract — the shelf’s no-duplication law: each subject has exactly one owner, every cross-reference ends at a named door, and the reader arrives at each door owning the machinery but not the neighbour’s analysis.',
            ],
            answer: 'Discrete Mathematics: the graph theory (22 = 2E) and the log algebra (⌈log₂ 15⌉ = 4). DBMS: the B+ on disk (1,000,000 bookings, height 3 against ≈ 20). Operating Systems: the scheduler on the min-form priority queue (the root’s one read, the 2-swap sift). CS:APP: the machine’s memory view (base + 144, the slab, the couplings as pointers). All five doors share the no-duplication contract.',
          },
          {
            q: 'The door-step family, worked and generalised. (a) Answer the register’s item — “Dijkstra’s shortest path is most efficiently implemented on which structure?” — by the profile method. (b) Now generalise: name the spanning-tree pair’s two builds and their two different structures, and say why the register loves asking them together. (c) What does the inverse family ask, and what is its standing trap?',
            solution: [
              'Take the item’s method before its answer: read the inner loop as a workload profile — extract-min over and over on a changing frontier, decrease-key whenever relaxation finds a shorter way in — then match the profile against the cost plate of 9.1.',
              'So, the match: the unsorted array serves the minimum only by the 10-candidate scan; the sorted array pays a 67-shift ripple per re-score; the union-find answers connectivity, not distance; the BST was never built to serve its minimum cheaply — the winner is the min-heap priority queue, both hot verbs priced at the height, decrease-key witnessed as Harsh’s 2-swap promotion.',
              'Now, the spanning-tree pair: Kruskal sorts the tracks by weight and feeds them to the union-find — every merge extends the forest, every refusal dodges a cycle, the flood’s 6 + 1 the receipt; Prim grows a tree from one station through a min priority queue, the frontier served nearest-first. One goal, two builds, two structures — and the register loves the pair because a reader who memorised one pairing must still read the other’s inner loop to place it.',
              'Check the inverse family: “which algorithm rides structure X?” — the heap answers heapsort and the scheduler; the union-find answers Kruskal; the min priority queue answers Dijkstra and Prim. The standing trap is the dialect trap: the register’s “priority queue” is the min form whenever the rider is Dijkstra, Prim or a scheduler, and the max form only for heapsort and the medical desk — the comparison flips, the machinery does not.',
              'Hence the family’s law: every member is table lookup on the riders census — the algorithm names a workload, the workload names a structure, and the structure is always one this book built.',
            ],
            answer: '(a) The min-heap priority queue — extract-min and decrease-key both priced at the heap’s height. (b) Kruskal rides the union-find (sorted tracks, refusals dodging cycles); Prim rides the min priority queue (a frontier grown nearest-first) — the pair shares a goal and splits its machinery. (c) The inverse family asks which algorithms ride a given structure, and its trap is the dialect: min form for Dijkstra, Prim and the scheduler; max form for heapsort and the waitlist.',
            figures: [
              {
                caption:
                  'The riders census: seven rows — heapsort on the max-form heap, Dijkstra on the min-form priority queue, Kruskal on the union-find, the red-black on the balanced-tree craft, the OS scheduler on the priority queue again, the DBMS index on the B+ tree on disk, and the exam register itself on the whole census — each with its chapter of origin and its ask, the door-step family’s answer bank.',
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
            q: 'The engineering census, recited and exercised. (a) Recite the one-sentence arc, verbatim, all nine stations. (b) Walk one workload of your own choosing down the ladder — name its hot verbs, price them on the cost plate, name the winning structure — and name the rider that inherits it at the doorstep. (c) Why does the census read the sentence backward, as an algorithm rather than a history?',
            solution: [
              'Take the sentence as pinned: organisation beats brute force (ch. 1), the contract names the verbs (the ADT), the array and the list trade their prices (ch. 2–3), the disciplines fence the ends (ch. 4), the tree branches and balances (ch. 5), the heap serves the urgent (ch. 6), the hash finds in one probe (ch. 7), the graph carries the relationships (ch. 8) — and the doorstep hands each to its rider.',
              'So, choose the workload — the parcels’ evening: seven out-stations must reach the sorting office at Ambavane over the post-flood register. The hot verb is a reachability ask, repeated per origin: is this origin connected to Ambavane?',
              'Now, walk the ladder: brute force would re-travel the map per parcel — the walk’s honest price, paid seven times; the contract names the ask as a component census, not a journey; the array and the list price storage, not connectivity; the disciplines order arrivals, not reach; the tree orders keys, and there are no keys here; the heap orders urgency, and there is none; the hash finds by key, and the question is relational — the graph carries the relationships, with the union-find keeping the census.',
              'Check the receipt: after the survivor walk, FIND(origin) = FIND(Ambavane) = Fagane for Bhorgiri, Cheladi, Fagane, Ghodegoan and Hadshi — five through — while Dhamane and Ekveera return their own root and ride nothing; two components, the East pair and the six, maintained by 6 merges + 1 refused.',
              'Hence the rider: Kruskal — the same union ledger over weight-sorted tracks; and the census’s reason for reading backward: a workload arrives before a policy does, so the engineer runs the sentence from the ask to the structure, while the book had to build it the other way round — history and decision are the same sentence, read in opposite directions.',
            ],
            answer: '(a) The arc: organisation beats brute force · the contract names the verbs · the array and the list trade their prices · the disciplines fence the ends · the tree branches and balances · the heap serves the urgent · the hash finds in one probe · the graph carries the relationships — and the doorstep hands each to its rider. (b) The parcels’ evening: a relational reachability ask → the graph with the union-find (five origins through, two cut off, roots Fagane and Dhamane) → inherited by Kruskal. (c) Backward, the sentence is the engineer’s decision ladder — the workload names the verbs, the verbs name the prices, the prices name the structure, the doorstep names the rider.',
            figures: [
              {
                caption:
                  'The arc as spine: nine stations on one rail — organisation beats brute force (the 9 probes halved to 4), the contract (5 List, 4 Stack, 4 Queue verbs), the array and the list’s two prices (base + 144 against the 67 shifts and the 4-hop walk), the disciplines (the fares 104 and 64, the wrap), the tree (the spine’s 14 against 3, the AVL’s held 4), the heap (the 7-swap build, the 2-swap serve), the hash (one probe against the 49,752-slot waste), the graph (22 = 2E, the flood’s 6 + 1) — and the doorstep last, in green: it hands each to its rider.',
                svg: ds93ArcSvg(),
              },
            ],
          },
          {
            q: 'The inheritance ledger — the book’s close, itemised. (a) Name which rider inherits each of the flagship witnesses: the 7-swap build, Harsh’s 2-swap promotion, the flood’s 6 + 1, the RR rotation, the 67-shift ripple, the wrap (7 + 1) mod 8 = 0, the halving walk’s 4 probes. (b) For three of them, state what the rider adds that the witness alone did not name. (c) State the contract this ledger exhibits, and why it holds from both sides of the door.',
            solution: [
              'Take the witnesses in book order and match them to riders: the halving walk’s 4 probes are inherited by binary insertion sort — the walk finds the gap, the ripple seats the key — and by every halving rider through the Algorithms door; the 67-shift ripple is inherited by the array sorts, insertion sort being the ripple itself; the wrap (7 + 1) mod 8 = 0 is inherited by every buffer the Operating Systems book owns, the ready ring among them.',
              'So, continue: the RR rotation’s three pointer writes are inherited by the red-black tree — the same rotations under a colour discipline; Harsh’s 2-swap promotion is inherited by Dijkstra as decrease-key and by the OS scheduler as the priority change; the 7-swap build and the 2-swap serve are inherited by heapsort, whole; the flood’s 6 merges + 1 refused is inherited by Kruskal as the cycle-refusing inner loop.',
              'Now, what three riders add: heapsort adds the loop — the serve repeated n − 1 times with the served maxima growing the sorted region from the tail, a policy the witness never named; Dijkstra adds relaxation — the re-scoring of frontier stations when shorter ways in appear, which turns the priority queue from a serving desk into a pricing engine; Kruskal adds the weight sort — the feeding order that turns the flood’s arbitrary ledger into a minimum spanning tree.',
              'Check the contract from both sides: from this side, the machinery and its prices are ours, and the riders’ analyses are not duplicated; from the far side, the rider is assumed to arrive owning the machinery — the Algorithms book does not re-teach the sift, the union or the rotation, because the doorstep promised the luggage.',
              'Hence the close: nine chapters of witnesses, five riders, four neighbours, one doorstep — an inheritance ledger with no orphans and no duplicates, standing open.',
            ],
            answer: '(a) The 4 probes → binary insertion and every halving rider · the 67 shifts → the array sorts (insertion sort IS the ripple) · the wrap → the OS buffers · the RR rotation → the red-black · Harsh’s promotion → Dijkstra’s decrease-key and the scheduler’s priority change · the 7-swap build and 2-swap serve → heapsort, whole · the flood’s 6 + 1 → Kruskal. (b) Heapsort adds the serve loop; Dijkstra adds relaxation; Kruskal adds the weight sort. (c) The no-duplication contract — the machinery stays here, the ride’s analysis lives at its door, and both sides hold the same list of prerequisites.',
          },
        ],
      },
    ],
  },
]


export const lesson93: Lesson = {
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
          'Name the riders: what each structure lends its family in the Algorithms book',
          'Walk the four cross-shelf doors: the graph theory, the B+ on disk, the scheduler, the machine’s memory',
          'Recite the arc: organisation through the doorstep',
          'Answer the door-step family: the rider of each named algorithm',
          'Close the book: the doorstep stands open',
  ],
  prerequisites: ['ds-craft-census'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks93a,
    ...blocks93b,
    ...blocks93c,
  ],
}
