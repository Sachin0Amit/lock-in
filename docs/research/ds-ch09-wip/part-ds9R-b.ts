import type { Block } from '../../../src/data/library/types'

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
    text: 'A completion review owes the book one service no other lesson can perform: the census re-run, in which every flagship witness is named once more, in the book’s own order, with the one-step re-derivation that proves the number was computed rather than memorised. The method is the synthesis law stated as a procedure. Take the chapter, take its witness, re-derive the number in a single step, and move on — no re-walk, no new drills, no invented numbers; the walks belong to the home chapters and the drills belong to their exercises. What follows is therefore the whole book on one plate of prose: eight chapters of witnesses, then the synthesis chapter’s own three receipts, each witness carrying the number that made it famous. Read it as the auditor’s column: if any line fails to answer before you think, that line’s home lesson is the one to reopen — the review has no other purpose than to find those lines before the examination does.',
  },

  {
    kind: 'para',
    text: '**Chapter 1, re-run: the measurement and the promise.** The by-name walk: Indrayani sits ninth on the PNR-sorted roster, so a name scan that cannot halve reads positions 1 through 9 — 9 probes; Omkar at position 15 costs the whole roster, and an absent name costs it too, because only the roster’s end can say no. The scale census: the Diwali Special’s sixty passengers pay 60 at worst and 30.5 on the average success, while the Mela’s 1,200 pay 1,200 — and the sorted answer to the same crowds pays 6 and 11, the doubling ladder’s rungs 60 → 6 … 1,920 → 11. The halved walk itself: Kiran 47187 found at positions 8, 12, 10, 11 — four probes, $\\lceil \\log_2 15 \\rceil = 4$, because $2^3 = 8 < 15 \\le 16 = 2^4$ — and the absent 46000 paying the same four before its verdict lands in the gap between Indrayani 45905 and Jayant 46546. The organisation was paid for once: the sixty-cell sort cost 360 probe-units, the borrowed $O(n \\log n)$ scale. And the chapter’s quiet second gift was the contract — the five verbs, access, search, insert, delete and length, drawn out of the walks chapter 1 itself had already performed.',
  },

  {
    kind: 'para',
    text: '**Chapters 2 and 3, re-run: the two bodies.** The array’s read is one computed fetch — berth 37 rides at base + 4 × 36 = base + 144, one multiply, one add, one fetch, whichever berth the desk names — and the grid dialects priced the same arithmetic twice: berth (3, 25) lands at element offset 168 row-major against 194 column-major, a 26-element disagreement. The array’s insert is the ripple: seating a booking at berth 5 re-seats berths 6 through 72, that is 72 − 5 = 67 shifts, and the head’s bill is 72 − 1 = 71. The list answers with the signs reversed: the head insert is one redirect of the engine’s pointer and one write into the new car — two writes, no coach moves — and an insert at a known node costs two re-couplings against the array’s 67 shifts. The list’s access is the walk: C5 from the engine crosses the couplings C1 → C2 → C3 → C4 → C5, 4 hops, one per coupling, and the tenth coach would cost nine. And the list’s flagship performance was the reversal M4-M3-M2-M1 — four turns of the couplings, no coach moving a metre, the pointer craft that chapter 8 would re-hire for the adjacency chains.',
  },

  {
    kind: 'para',
    text: '**Chapters 4 and 5, re-run: the fences and the branches.** The stack’s ledger is short: top = 4 after four pushes, two pops landing top = 2, every verb $O(1)$ because every verb touches the one open end — and the fares witness made the discipline earn its keep twice, (40 + 12) × 2 charging 104 while 40 + 12 × 2 charges 64, the precedence the postfix forms 40 12 + 2 × and 40 12 2 × + read honestly. The queue ring wraps: (7 + 1) mod 8 = 0, slot 7 handing on to slot 0, every cell reused forever — and the false-full trap (7 riders, one free slot, front = 2, rear = 1) is the honesty that a rider counter must fence. Then the trees: the 12-node zone tree with its 11 edges carried the traversal censuses — pre, post and level; the BST’s price is the arrival’s, the sorted fifteen degenerating to the spine of 14 while the median-first build (45264 at the root, then the middles of the quarters) stands at the perfect height 3, $15 = 2^4 - 1$; Kiran 47187 found at probe 11 on the spine and probe 4 on the balanced tree, walking 45264 → 47828 → 46546 → 47187. The AVL revoked the arrival’s power: the same sorted fifteen held at height 4, under $1.44 \\cdot \\log_2 16 \\approx 5.75$, no search above $h + 1 = 5$ nodes — the repair witnessed by the RR rotation 41207-43952-46546, one left rotation at 41207 promoting 43952, three pointer writes. The delete’s successor swap seated Indrayani 45905; the threaded tree recycled the 16 nulls — $2n - (n - 1) = n + 1 = 16$ — into successor hops; and the B-family read 3 nodes at a million bookings, the fan-out $100^3 = 1{,}000{,}000$ flattening the tree for the disk it serves.',
  },

  {
    kind: 'para',
    text: '**Chapters 6 and 7, re-run: the yard and the lanes.** The heap’s build witness is the 7-swap ledger — BUILD-HEAP on the ten keys landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8] — and its serve witness is the staged comparison: Indrayani 96 leaves in one read at the root, Jayant 26 is promoted and re-seated in exactly 2 swaps walking 2 of the height’s 3 levels, while lesson 4.2’s waitlist had scanned all 10 candidates — 10 reads, every serve. The insert rides the same law upward: Kiran 91’s arrival cost 2 swaps of sift-up, riding 11 → 5 → 2. The hash’s census begins with the waste it refused: the roster’s top key is 49751, so key-as-index addressing would demand 49,752 cells to seat 15 passengers — 49,737 standing empty forever — and the chapter hashed into m = 7 lanes instead, three chains of three at the deepest, tolerating the over-full load factor $\\alpha = 15/7 \\approx 2.14$ that chaining survives. The probe ledgers priced the disciplines: linear probing’s 30 probes over 15 keys, the average exactly 2.0, riding the primary cluster of 6 consecutive occupied cells with Omkar’s 5 the top bill — against double hashing’s 23 probes, the average 1.53. And the growth answer was the rehash: 7 → 31 slots, the load factor falling to $15/31 \\approx 0.48$, under the bound $1/(1 - \\alpha) \\approx 1.94$, on the amortized line that keeps the insert constant overall.',
  },

  {
    kind: 'para',
    text: '**Chapter 8, re-run: the map and the flood.** The maintenance map is 8 stations joined by 11 tracks, and its degree census — Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 — sums to 22 = 2 × 11, every track counted at both its ends, with the ring of five standing as the cycle the tree law n − 1 forbids. The storages: the matrix’s 64 cells carrying 22 non-zero (the symmetric pairs) and 42 zero with the diagonal empty, against the list’s 22 entries riding the tracks, Ambavane’s [Bhorgiri, Cheladi, Fagane] first. The walks: breadth-first from Ambavane visits Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan with the frontier census 1 / 3 / 4 — the whole network within two hops — and depth-first dives Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane, both $O(V + E)$, 19 touches on the lists. And the flood: the monsoon severs Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane and Dhamane–Ghodegoan — 7 survivors — over which the union-find runs 6 merging unions, the component count falling 8 → 2, and refuses the seventh offer, Ambavane–Fagane, the ring’s closing track, both ends already connected. The after-state: two components — the East pair [Dhamane, Ekveera] isolated and the six-station West+North still one — each query priced at the near-constant $\\alpha(n)$.',
  },

  {
    kind: 'para',
    text: '**Chapter 9’s own receipts, re-run in one breath.** 9.1 priced the nine structures on the cost plate and named the two prices honestly — no structure escapes its trade; the choice table answered “given the workload, name the structure”; the growth census counted the purchases, constant first and logarithm second. 9.2 censused the twelve trace families with their chapters of origin and scheduled them on the four-week ladder — week 1 the linear structures, week 2 the trees, week 3 the hash and the graph, week 4 the whole map at once — with the two registers riding the same census, the GATE traces as recognition under a clock and the implementation sets as construction at a bench. 9.3 named the doorstep: heapsort is the heap laid sideways, Dijkstra’s shortest path rides the priority queue’s min form, Kruskal’s minimum spanning tree rides the union-find — the refused ring track its standing picture — and the red-black tree stands past the AVL as the balanced family’s industrial name; the cross-shelf doors re-cited: Discrete Mathematics owns the graph theory and the logarithm algebra, DBMS owns the B+ on disk, Operating Systems owns the scheduler riding the priority queue, CS:APP owns the machine’s memory view. That is the whole book, recited — and the plate below is the same recitation drawn.',
  },

  {
    kind: 'figure',
    caption: 'The synthesis plate — the whole book’s structures priced: eleven rows from the array (read O(1) at base + 144, insert the 67-shift ripple, 71 at the head, the dialects 168 vs 194) through the list (the reversal M4-M3-M2-M1, the two re-couplings, the 4-hop walk), the stack (top = 4, the fares 104 and 64), the queue ring ((7 + 1) mod 8 = 0, the false-full trap front 2 rear 1), the BST (the spine 14 against the median-first 3, Kiran 11 hops against 4 probes), the AVL (height 4 under ≈ 5.75, the RR rotation in 3 writes), the threaded tree (the 16 nulls recycled, the successor one hop, inorder with no stack), the B-family (3 node reads at a million bookings, the fan-out 100³), the heap (the 7-swap build, Jayant 26 in 2 swaps, Kiran 91 in two), the hash (one probe against the 49,752-slot waste, the ledgers 2.0 / 1.53, the rehash 7 → 31) to the graph (the edge test O(1) on the square at V² = 64, the walks O(V + E) on the lists, the handshake 22 = 2E, 6 merges + 1 refused) — closed by the price census strip and the honest sentence strip.',
    svg: ds9RFinalPlateSvg(),
  },

  {
    kind: 'para',
    text: 'Read the plate column by column and the book’s growth story counts itself. The find-or-peek column is where the constants live: the berth read, the stack’s peek, the ring’s dequeue, the heap’s root read, the hash’s probe — five rows answering in one step, and the discipline rows own nothing else. The same column is where the logarithm lives twice — the AVL’s guaranteed $O(\\log n)$ and, one row up, the BST’s $O(h)$ that becomes logarithmic only when the arrival is kind. The insert column carries the honest prices: the array’s ripple, the list’s redirect, the trees’ grafts, the heap’s sift, the hash’s amortized seat. And the witness column is the book’s own signature — every price stamped with the number that proved it. Count the purchases and the census reads: the constant first, purchased five times or more; the logarithm second, purchased by the halved search, the balanced trees, the sift and the rehash; the linear third, purchased when the workload demands the walk — the ripple, the coupling walk, the candidate scan, the V + E traversal; and one deliberate quadratic, the adjacency square’s $V^2 = 64$ cells, bought for the one-read edge test and priced honestly as waste on a sparse map.',
  },

  {
    kind: 'para',
    text: 'The plate’s two oldest rows still carry the whole book’s central sentence, now at full scale. The array buys its $O(1)$ berth with the 67-shift ripple — contiguity is the gift and the price at once. The list buys its $O(1)$ insert with the 4-hop walk — the pointers that make the insert free are the pointers that forbid the stride. But the sentence did not stop at chapter 3; every later row paid it again in its own currency. The stack and the ring escaped the trade only by shrinking it: they fenced their verbs to the ends, so the $O(1)$ is bought by law. The BST paid the arrival for its halving; the AVL paid three pointer writes per repair to revoke the arrival’s power; the heap paid the partial order — most of the order’s information deliberately discarded — for its one-read serve; the hash paid the load factor’s honesty and the rehash’s amortized walk for its one-probe average; the graph paid the two-dial arithmetic, V and E, for the relationship question no single-key structure could receive. The book’s final sentence on price is therefore not “choose the best structure” — no such row exists — but “name the workload first, then read its row.”',
  },

  {
    kind: 'example',
    title: 'Illustration 3. One roster, every price — the fifteen keys, final audit',
    steps: [
      'Take the fifteen-key register the book has now priced in more chapters than any other witness, and walk its prices end to end — the same keys, every growth class.',
      'So, the linear purchase: grafted sorted into a plain BST the fifteen become the spine of 14, and Kiran’s search reads 11 ranks — the arrival’s power priced in hops; the absent 46000 would pay 10 on the same spine, and the by-name walk on the underlying roster paid 9 for Indrayani.',
      'Now, the logarithmic purchases: the median-first build stands at height 3 — the perfect shape $15 = 2^4 - 1$ — and answers Kiran in 4 probes, walking 45264 → 47828 → 46546 → 47187; the AVL build holds the sorted arrival at height 4 under $1.44 \\cdot \\log_2 16 \\approx 5.75$, no search above 5 nodes; and the threaded build recycles the same tree’s 16 nulls into successor hops.',
      'Check the average-priced purchase: the same fifteen keys hashed into m = 7 lanes answer in one probe when the lane is free, the ledgers averaging 2.0 under linear probing against 1.53 under double hashing — the constant bought on average and managed by the rehash, 7 → 31.',
      'Hence the audit’s verdict: one roster purchased the linear (9, 11), the logarithmic (4, at most 5), the amortized constant and the load-factor-managed probe — the book’s entire price list, paid by fifteen keys and witnessed line by line.',
    ],
    answer: 'One register, every price: the spine’s 11 hops and the by-name walk’s 9 (linear); the balanced tree’s 4 probes and the AVL’s at-most-5 nodes (logarithmic, the latter guaranteed under ≈ 5.75); the hash’s one probe on a free lane with the ledgers 2.0 / 1.53 (constant on average); and the 49,752-slot counterfactual pricing what the compression spared.',
  },

  {
    kind: 'table',
    caption: 'The flagship witness census — one flagship per chapter, with the number that made it famous and the lesson that pinned it. The census is the book’s table of contents in numbers.',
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
      'Take the parcel desk’s two days one last time, because the whole book grew out of them. The lookup day: the desk asks for berth 37 and the array answers in one computed fetch — base + 4 × 36 = base + 144 — while the same question on the rake is the 4-hop walk to C5, one hop per coupling, no arithmetic to shorten it.',
      'So, the arrival day: a new booking lands at the front, and the list answers with one redirect and one write — no coach moves — while the same arrival on the slab is the ripple, 67 shifts at berth 5 and 71 at the head, each shift a record read and written one berth along.',
      'Now, extend the sentence down the plate: the stack and the ring escaped the trade by fencing it — their verbs touch only the ends, so the law itself pays; the trees converted the trade’s arrival risk into a bounded bill — three pointer writes per rotation; the heap narrowed the trade to one extreme — the partial order discards most of the order and keeps the serve; the hash managed the trade statistically — the load factor watched, the rehash charged to the amortized line; the graph split the trade across two dials — V and E, storage against walk.',
      'Check that no row dodged: every structure on the plate pays for its signature verb in another verb of the same row — the gift and the price are one property, seen from two ends.',
      'Hence the engineer’s standing procedure, the book’s last practical lesson: name the workload first — its hot verb, its arrival pattern, its size dial or dials — then read the row whose expensive verb the workload will never run.',
    ],
    answer: 'The two prices at book scale: 1 fetch against 4 hops on the lookup day, 1 redirect against 67 shifts on the arrival day — and every later row pays the same law in its own currency: the fence (the disciplines), the rotation (the AVL), the partial order (the heap), the load factor (the hash), the two dials (the graph).',
  },

  {
    kind: 'formula',
    name: 'The AVL height bound — the guarantee, re-cited',
    latex: 'h \\le 1.44 \\cdot \\log_2(n + 2)',
    note: 'The balanced tree’s guaranteed logarithmic price. At the sorted fifteen the bound reads 1.44 · log₂ 16 ≈ 5.75 and the shipped build lands at height 4, no search above h + 1 = 5 nodes — the arrival’s power revoked for three pointer writes per repair.',
  },

  {
    kind: 'formula',
    name: 'The handshake law — the graph’s census engine, re-cited',
    latex: '\\sum_{v \\in V} \\deg(v) = 2E',
    note: 'Every track contributes two stubs, so the degrees must sum to twice the edge count: 3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2 × 11 on the maintenance map — the fastest self-check in the register, and the even-sum corollary its standing trap-catcher.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'No structure escapes its trade — the book’s standing law',
    text: 'The law the cost plate printed row by row, stated once at book scale: every structure buys its signature verb by paying in another verb of the same structure. The array buys the $O(1)$ berth with the $O(n)$ ripple — 67 shifts witnessed. The list buys the $O(1)$ insert with the $O(n)$ walk — 4 hops witnessed. The disciplines buy their $O(1)$ by renouncing verbs — one end or two, no middle. The BST buys its halving with the arrival’s power — the spine of 14 witnessed; the AVL converts that price to constant repairs — three pointer writes witnessed. The heap buys its $O(1)$ peek with the $O(\\log n)$ sift — 2 swaps witnessed. The hash buys its one-probe average with the load factor’s honesty and the rehash’s amortized walk — 7 → 31 witnessed. The graph buys its $V + E$ walks with the chain’s degree, or its $O(1)$ edge test with $V^2 = 64$ cells. The engineer’s first decision is therefore never “which structure is best” — it is always “which price will this workload actually pay?”',
  },
]
