import type { Block } from '../../../src/data/library/types'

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
