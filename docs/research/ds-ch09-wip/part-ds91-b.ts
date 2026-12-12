import type { Block } from '../../../src/data/library/types'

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
    text: '**The BST’s row, re-priced.** The binary search tree prices all three of its verbs — search, insert, delete — with the same single letter: $h$, the height. And $h$ is not the tree’s own property; it is the arrival’s. Chapter five shipped the proof on one roster of fifteen keys. Graft the sorted fifteen key by key, always descending the right link, and the tree degenerates into a spine of height $n - 1 = 14$ — a linked list wearing a tree’s clothes, lawful at every node. Build the same fifteen median-first — 45264 at the root, then the middles of the quarters — and the tree stands at height 3, the perfect shape: $1 + 2 + 4 + 8 = 15$. Same keys, same verbs, two different prices, and the only variable is the order of arrival. The row’s search witness is Kiran 47187: found at probe 11 on the spine, reading ranks 1 through 11 — the tree reduced to the linear search chapter one taught the reader to escape — and found at probe 4 on the balanced tree, walking 45264 → 47828 → 46546 → 47187. Eleven against four is the entire case for the next row.',
  },
  {
    kind: 'para',
    text: '**The AVL’s row, re-priced.** The AVL is the BST with a promise: a rotation whenever a graft tilts a node’s balance factor past 1, and with it the guarantee that the height can never ride the arrival. The shipped guarantee is the bound $h \\le 1.44 \\cdot \\log_2(n + 2)$ — the constant rides the Fibonacci shape, the sparsest tree the balance discipline tolerates. The shipped witness is brutal on purpose: the sorted fifteen, the very keys that built the spine of 14, fed to the AVL register key by key with no care taken — and the register holds the line at height 4, one level above the perfect minimum 3 and well under the bound $1.44 \\cdot \\log_2 16 \\approx 5.75$. No search on that tree visits more than $h + 1 = 5$ nodes. The price of the promise is printed beside it: the RR witness 41207-43952-46546, arriving sorted and tilting the root’s balance factor to $-2$ — one left rotation at 41207 promoting 43952, three pointer writes, height 1, every balance factor 0. The AVL buys its logarithm with constant repair work at the graft, and the repair is cheap enough that the account still wins.',
  },

  {
    kind: 'derivation',
    title: 'The AVL bound, priced at fifteen',
    statement: 'The AVL height law fixes the sorted fifteen’s worst case at one number: no matter what order the fifteen keys arrive in, the register’s height stays under the bound — and the shipped build lands well inside it.',
    steps: [
      {
        label: 'The law',
        formula: 'h \\le 1.44 \\cdot \\log_2(n + 2)',
        explanation: 'The AVL’s rotations hold the tree’s height under a logarithmic line. The constant 1.44 is the price of the discipline’s tolerance: the sparsest shape the balance factor will permit is the Fibonacci tree, and its height is this constant times the logarithm.',
      },
      {
        label: 'At the fifteen',
        formula: '1.44 \\cdot \\log_2 16 \\approx 5.75',
        explanation: 'Chapter five priced the bound at the register’s size: fifteen keys give $n + 2 = 17$, and the chapter’s pinned reading of the line is $1.44 \\cdot \\log_2 16 \\approx 5.75$ — the height may not pass it, whatever the arrival does.',
      },
      {
        label: 'The build’s answer',
        formula: 'h = 4',
        explanation: 'The shipped witness: the sorted fifteen, built AVL key by key, delivered height 4 — one level above the perfect minimum 3, the shape $15 = 2^4 - 1$ makes exact, and two levels of margin under the bound.',
      },
      {
        label: 'The search census',
        formula: 'h + 1 = 5',
        explanation: 'A search on a height-$h$ tree visits at most $h + 1$ nodes, so no search on the fifteen visits more than 5 — against Kiran’s 11 on the spine and the 15 a full linear scan of the roster would demand.',
      },
    ],
    result: 'The AVL row reads: verbs $O(\\log n)$, guaranteed — the sorted fifteen held at height 4 under the bound $1.44 \\cdot \\log_2 16 \\approx 5.75$, no search above 5 nodes, the whole guarantee bought with the RR witness’s three pointer writes. The spine’s 11 and the balanced tree’s 4 were the same keys; only the discipline differed.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. Kiran’s two walks, repriced on one roster',
    steps: [
      'Take the roster chapter five shipped — fifteen keys, Kiran 47187 among them — and the two builds the chapter put side by side: the sorted graft and the median-first graft.',
      'So, walk the spine: grafted in sorted order the fifteen degenerates to height $n - 1 = 14$, and Kiran’s search descends reading ranks 1 through 11 — found at probe 11, a tree performing the linear walk it was built to escape.',
      'Now, walk the balanced tree: the median-first build stands at height 3, and Kiran’s search reads 45264 → 47828 → 46546 → 47187 — found at probe 4, the halving the tree was built to deliver.',
      'Check the failure both ways, because a search’s price must hold when the answer is no: the absent 46000 is refused at probe 4 on the balanced tree, at 45905’s null right link, and at probe 10 on the spine, at 46546’s null left link — success and failure pay the same class on a given shape.',
      'Hence the BST’s $O(h)$ named honestly: $h$ is not the structure’s choice but the arrival’s, 14 or 3 on the same fifteen keys — and the AVL row is the same structure with the arrival’s power revoked: height 4, always, under $\\approx 5.75$.',
    ],
    answer: 'Kiran 47187: 11 hops on the spine of 14 against 4 probes on the median-first 3 (45264 → 47828 → 46546 → 47187); the absent 46000 pays 4 on the balanced tree and 10 on the spine. The BST’s price is the arrival’s choice; the AVL revokes the choice.',
  },

  {
    kind: 'para',
    text: '**The heap’s row, re-priced.** The heap is the array laid sideways into a yard with one law — every parent at least as urgent as its children — and the law prices two verbs. The peek is free: the most urgent rider sits at the root, one read, $O(1)$, witnessed by Indrayani 96 served in a single read. The serve is the logarithm: extract the root and sift the replacement down the height, never the crowd. The shipped witness is Jayant 26’s re-seat after Indrayani’s departure — exactly 2 swaps, walking 2 of the height’s 3 levels on the ten-key yard — and the build witness is the 7-swap ledger: BUILD-HEAP on the ten keys, seven swaps in all, landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8]. The row’s sharpest number is the comparison the chapter itself staged: lesson 4.2’s waitlist served the most urgent rider by scanning all 10 candidates — 10 reads, every serve — while the heap reads one cell and spends 2 swaps. Insert rides the same law in the other direction: Kiran’s arrival cost 2 swaps of sift-up. $O(\\log n)$ is the class; 2 against 10 is the receipt.',
  },
  {
    kind: 'para',
    text: '**The hash’s row, re-priced.** The hash table buys the book’s boldest promise — a lookup in one probe, $O(1)$ on average — and the row prints both the promise and its two bills. The witness of the promise kept: a key hashed to a free lane answers in one probe, and the fifteen-key register found most of its keys exactly so. The first bill is space, and the direct-address counterfactual pins it: the roster’s top key is 49751, so key-as-index addressing would demand cells 0 through 49751 — 49,752 cells to seat 15 passengers, 49,737 of them standing empty forever — which is why the chapter hashed into m = 7 lanes and tolerated the over-full load factor $\\alpha \\approx 2.14$ that chaining can survive. The second bill is clustering, and the probe ledgers pin it: linear probing’s 30 probes over 15 keys — the average exactly 2.0, riding the primary cluster of 6 consecutive occupied cells with Omkar’s 5 the top bill — against double hashing’s 23 probes, the average 1.53. The average is a ledger, not a law: the load factor decides the bill, and when it climbs the register rehashes — 7 → 31 slots — on the amortized line that keeps the insert constant overall.',
  },
  {
    kind: 'para',
    text: '**The graph’s row, re-priced.** The graph’s verbs are walks, and the walks are priced by what the storage touches. On the adjacency lists, a traversal of the maintenance map touches each of the 8 heads and each of the 22 entries exactly once: $V + E = 8 + 11 = 19$ touches — where the adjacency square would pay $V^2 = 64$ cell scans for the same census. The handshake rides the same row: the 22 entries count the 11 tracks twice, $22 = 2E$, the degree census 3 · 2 · 3 · 3 · 3 · 3 · 3 · 2 summing to the same 22. The walks’ witness is BFS’s level ledger — levels of size 1 / 3 / 4, the whole network within two hops — and the update witness is the flood’s union ledger: 6 merges and 1 refused, Ambavane–Fagane turned away because both ends already belonged to one component. The graph’s row is the plate’s reminder that a structure can be priced per question as well as per verb: the square answers the edge query in one cell read, $O(1)$, at $V^2 = 64$ cells of standing cost; the lists answer the neighbourhood in one chain walk, $O(\\deg)$, at 30 cells of standing cost. Two storages, one map — and the choice is again the workload’s.',
  },

  {
    kind: 'table',
    caption: 'The branching census — the plate’s lower half, verb by verb, witness by witness. Every price is the building chapter’s own, re-cited; nothing on this table is new.',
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
    text: 'The lower half of the plate splits on a question the upper half never asks: is the price a promise or a measurement? The AVL’s logarithm is a promise — the height cannot exceed $1.44 \\cdot \\log_2(n + 2)$, whatever the arrival does, because the rotation happens at the graft. The hash’s one probe is a measurement — the average was 2.0 or 1.53 or one, depending on the discipline and the load, and a bad ledger can be re-run into a good one by the rehash, but no law forbids a cluster. The BST’s O(h) is neither: it is a wager on the arrival, and the arrival won it 14 to 3 the day the keys came sorted. An engineer who must bound a worst case buys the promise; an engineer who can tolerate a blip buys the average and manages the load factor; an engineer who controls the arrival can even buy the wager. The plate prices all three — the choice table will ask which one the workload can afford.',
  },

  { kind: 'heading', text: 'The two prices, named honestly' },

  {
    kind: 'para',
    text: 'The plate has been read row by row; now read it column by column, because two of its columns tell one story twice. The array’s story: its read is the book’s cheapest verb — berth 37 at base + 144, one multiply, one add, one fetch, $O(1)$ on a coach of any size — and its insert is the same structure’s most expensive — 67 shifts to seat one booking at berth 5, $72 - 5 = 67$ records each read from one berth and written to the next, and $71 = 72 - 1$ at the head. The cheap verb is not free. It is *paid for*, and the payment is taken in the other verb: the contiguity that makes the address computable is exactly the property that makes the ripple unavoidable. The two prices are not two structures’ quirks; they are one law seen from two ends of the same slab.',
  },
  {
    kind: 'para',
    text: 'The list tells the story with the signs reversed. Its insert is the cheap verb — a new car at the head costs one redirect of the engine’s pointer and one write into the new car, $O(1)$, and the other coaches never move at all — and its access is the payment: to reach C5 the walk crosses the couplings C1 → C2 → C3 → C4 → C5, 4 hops, one per coupling, because the list owns no arithmetic and cannot jump. The tenth coach would cost nine hops; the walk grows with the rake, $O(n)$, exactly as the ripple grows with the coach. The pointers that make the insert free are the same pointers that forbid the stride. So the map’s central sentence is not “the array is faster” and not “the list is cheaper” — it is that **every structure buys its signature verb by paying in another verb, and the engineer’s real choice is which price to pay**. A berth desk whose day is reads by position should pay the ripple and buy the array; a yard whose day is arrivals at the front should pay the walk and buy the list.',
  },

  {
    kind: 'figure',
    caption: 'The two prices, drawn: above, the array’s trade — berth 37’s read priced as one computed fetch at base + 4 × 36 = base + 144, against the berth-5 insert’s ripple of 67 shifts (72 − 5), berths 6 through 72 re-seated, with the head insert’s 71 = 72 − 1 named; below, the list’s trade — the head insert as one coupling redirect ahead of C1, two writes and no ripple, against the 4-hop walk C1 → C2 → C3 → C4 → C5 with read badges one through four. The honest strip names the trade unescapable: the map’s lesson is choosing which price to pay.',
    svg: ds91TwoPricesSvg(),
  },

  {
    kind: 'example',
    title: 'Illustration 4. One desk, two days — the trade paid both ways',
    steps: [
      'Take the parcel desk on the two days the book already witnessed, and price each day’s account honestly against the two linear structures.',
      'So, the lookup day: the desk asks for berth 37, and the array answers in one computed fetch — base + 4 × 36 = base + 144 — while the same question put to a rake of coupled coaches is a coupling walk, the 4-hop walk to C5 being the shipped scale: one hop per coupling, no arithmetic to shorten it.',
      'Now, the arrival day: a new booking lands at the front, and the list answers with one redirect and one write — no other coach moves — while the same arrival put to the array is the ripple: 67 shifts at berth 5, 71 at the head, each shift a record read and written one berth along.',
      'Check the trade in both directions: the array’s cheap verb is the list’s expensive one, and the list’s cheap verb is the array’s expensive one — 1 fetch against 4 hops on the lookup day, 1 redirect against 67 shifts on the arrival day.',
      'Hence the map’s lesson in one sentence: neither day is cheaper in general, only cheaper *for a workload* — the desk that knows its hot verb buys the structure whose expensive verb it will never run.',
    ],
    answer: 'Lookup day: 1 computed fetch against a 4-hop walk. Arrival day: 1 redirect against 67 shifts. The two prices are the same law paid on opposite verbs — the choice of structure is the choice of which price the workload’s hot verb will pay.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'No structure escapes its trade',
    text: 'Every row of the plate pays for its signature verb in another verb of the same row. The array buys its $O(1)$ berth read with the $O(n)$ insert ripple — 67 shifts witnessed. The list buys its $O(1)$ head insert with the $O(n)$ access walk — 4 hops witnessed. The BST buys its halving with the arrival’s power — the spine of 14 witnessed. The AVL buys its guaranteed logarithm with constant rotation work at every graft — the RR witness’s three pointer writes. The heap buys its $O(1)$ peek with the $O(\\log n)$ sift — the 2-swap serve witnessed. The hash buys its one-probe average with the load factor’s honesty and the rehash’s amortized walk — 7 → 31 witnessed. The graph buys its $V + E$ walks with the chain’s degree, or its $O(1)$ edge read with $V^2 = 64$ cells. The map’s lesson is not to dodge the trade — no row has — but to choose which price the workload will actually pay.',
  },

  {
    kind: 'para',
    text: 'The two prices close the plate’s column-wise reading and open the map’s practical question. If the trade is unescapable, then the engineer’s decision procedure cannot be “pick the best structure” — there is no such row on the plate — and must instead be “name the workload first, then read its row.” That procedure is the choice table, and it is the map’s second face: the cost plate prices the structures; the choice table names them. Before the table is drawn, though, the prices themselves deserve one last census — because the plate’s cells are not scattered growth classes but a short price list with a clear most-purchased item, and knowing which prices the book bought often, sometimes, and rarely is the fastest way to know which price a new workload will be asked to pay. That census is the logarithm’s census, and it closes the lesson.',
  },
]
