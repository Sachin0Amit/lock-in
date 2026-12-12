import type { Block } from '../../../src/data/library/types'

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
    text: 'The cost plate prices the structures; the choice table names them. The reversal of reading is the whole point: the plate is read by structure — “what does the array charge?” — but no engineer ever arrives holding a structure and shopping for a workload. They arrive holding a workload — a desk, a line, a register, a network — and ask which structure to build. The choice table is the plate sorted by that question. Nine rows, one per structure, and each row reads as an if-then: *if* the workload asks this, *then* the structure that owns it is that, *because* the book shipped this witness. The table is not advice memorised; it is the plate re-indexed, and any row can be re-derived from the two prices of the previous section in one step. That is the honest way to hold a census: every entry traceable, none of it folklore.',
  },

  {
    kind: 'table',
    caption: 'The choice table — the nine-row census. Read the workload first, then name the structure; the witness column is the receipt, and every receipt was shipped by the chapter that built the structure.',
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
    text: 'Three rows deserve a second reading, because they carry the table’s subtlety. The BST and AVL rows share a manifest and split on the arrival: if the keys come in an order you do not control and cannot predict, the plain BST is a wager — the spine of 14 against the median-first 3 is the whole wager on one roster — and the AVL is the same wager closed by law, at the price of three pointer writes whenever a graft tilts. The examiner’s phrasing “adversarial arrival” is the flag: it names the row. The graph row splits on the *question*, not the arrival: the relationship question owns the lists, and the membership question — “is there a track u–v?” — owns the square at $V^2 = 64$ cells, because that square buys a one-cell answer to every pair at once, waste included. And the hash row is the only row whose price is a *ledger* rather than a class: one probe is the average the discipline earned, the load factor is the dial, and the rehash is the promise that the dial is watched — which is why the row’s receipt reads 2.0 and 1.53, measured averages, beside the 49,752-slot counterfactual that prices what the hashing spared.',
  },

  {
    kind: 'example',
    title: 'Illustration 5. One morning at the valley’s desks — the census walked',
    steps: [
      'Take the morning the book already witnessed, and let its asks arrive in the order the desks actually take them: the roster desk wants berth 37, the yard wants a new coach at the engine, the booking desk holds a nested fare, the platform holds a fair line, the register is asked for Kiran 47187, and the flood desk must serve the most urgent rider first.',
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
    text: 'In the GATE CSE Section 4 register, this entire plate is a standing family, and its most reliable form is exactly the choice table read backwards: *given this workload, name the structure.* The question rarely prints a growth class — it prints a workload: “a scheduler needs the most urgent task first,” “an editor needs nested undos,” “a router needs the shortest hops.” Each of those sentences is one row of the table wearing a story. The second-most reliable form prices a single verb against the witnesses: “the best-case and worst-case search on a BST of n nodes differ by how much?” — which is the spine’s 14 against the median-first 3, or in classes $n - 1$ against $\\lceil \\log_2(n+1) \\rceil - 1$. The preparation is therefore not memorisation but this map: hold the plate, read the workload, name the row. The register has asked variants of this family for two decades precisely because it compresses the whole subject into one decision.',
  },

  { kind: 'heading', text: 'The growth census — the logarithm, the second price' },

  {
    kind: 'para',
    text: 'The plate is priced; the prices themselves can now be counted. The book’s most-purchased price is the constant $O(1)$: the berth read, the stack’s three verbs, the ring’s wrap, the heap’s peek, the hash’s one probe — five structures own at least one constant verb, and the discipline rows own nothing else. The second most-purchased price is the logarithm, and it is worth counting where the book actually paid it. The binary search paid it: fifteen sorted keys answer in $\\lceil \\log_2 15 \\rceil = 4$ probes, because $2^3 = 8 < 15 \\le 16 = 2^4$, and the absent 46000 pays the same four before its verdict lands in the gap between Indrayani 45905 and Jayant 46546. The balanced trees paid it: the median-first BST stands at height 3 on fifteen keys, and the AVL holds the sorted fifteen at height 4, no search above 5 nodes. The heap paid it: the sift walks the height’s 3 levels, not the crowd of 10 — the 2-swap serve is the logarithm bought at two-thirds of its worst case. And the rehash paid it in amortized disguise: 7 → 31 slots, an $O(n)$ walk charged across the inserts that demanded it, a constant per insert overall.',
  },
  {
    kind: 'para',
    text: 'The logarithm’s census is best seen on the doubling ladder, the rungs chapter one pinned: a roster of 60 riders costs 6 probes at the worst; 120 costs 7; 240 costs 8; 480 costs 9; 960 costs 10; 1,920 costs 11. **Each doubling of the input adds exactly one probe** — that is the entire meaning of $O(\\log n)$, and the ladder is the shape to hold: thirty-two times the roster, five more probes. Set the linear witnesses beside it and the census sharpens: the array’s ripple at the head of a 72-berth coach is 71 shifts, and a 144-berth coach would ripple 143 — the linear price doubles when the input doubles, while the logarithmic price buys one step. This is why the book’s halved searches and balanced trees were worth building at all, and why the AVL’s rotations were worth three pointer writes: they convert an arrival-controlled linear risk into a guaranteed logarithmic price.',
  },
  {
    kind: 'para',
    text: 'The ladder’s third rung family is the powers themselves, and the book shipped the census twice. The perfect tree on 15 nodes: $15 = 2^4 - 1 = 1 + 2 + 4 + 8$, height 3 — the minimum any fifteen-key tree can reach, the median-first build’s exact shape. The AVL bound beside it: $h \\le 1.44 \\cdot \\log_2(n + 2)$, which at the fifteen reads $1.44 \\cdot \\log_2 16 \\approx 5.75$, one level above the shipped height 4 and two above the perfect 3 — the discipline’s slack, priced. And the rehash’s 7 → 31 is the ladder in table form: seven slots to thirty-one is the room multiplied past fourfold, so the load factor falls from the over-full $\\alpha \\approx 2.14$ to $15/31 \\approx 0.48$, and the next growth walk is pushed far down the insert ledger — the amortized line that keeps the hash’s one-probe average honest. The Discrete Mathematics book owns the logarithm algebra proper; this census only counts the book’s own purchases, and the count is finished: constants first, logarithms second, linears when the workload demands the walk, quadratics only when the square is bought deliberately — the adjacency square’s 64 cells, waste and all.',
  },

  {
    kind: 'equation',
    latex: '\\text{worst-case probes} = \\lceil \\log_2 n \\rceil \\quad \\text{and, at } n = 15, \\; \\lceil \\log_2 15 \\rceil = 4',
    note: 'The halved search’s price, stated once and pinned twice in the book: four probes on fifteen keys, found or absent — the same four Kiran paid and the absent 46000 paid.',
  },

  {
    kind: 'formula',
    name: 'The AVL height bound',
    latex: 'h \\le 1.44 \\cdot \\log_2(n + 2)',
    note: 'The balanced tree’s guaranteed logarithmic price. At the sorted fifteen the bound reads 1.44 · log₂ 16 ≈ 5.75 and the shipped build lands at height 4, no search above h + 1 = 5 nodes.',
  },

  {
    kind: 'example',
    title: 'Illustration 6. The growth census walked on one register',
    steps: [
      'Take the fifteen-key register the book has now repriced in three chapters, and walk its growth prices end to end.',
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
    text: 'The growth census is not a taxonomy exercise; it is a forecasting tool. When a workload doubles — more riders, more bookings, more stations — the linear prices double with it: the ripple of 67 on a 72-berth coach becomes 143 on a 144-berth coach, the 4-hop walk becomes 8, the 10-candidate scan becomes 20. The logarithmic prices buy one step: 4 probes on fifteen becomes 5 on thirty-one, 11 on 1,920 riders is the ladder’s top rung. The constant prices do not move at all. So the engineer’s real question is not “what does it cost today?” but “what happens to the account when the valley doubles?” — and the map answers it in one glance, because every row’s price was witnessed at a size and its class names the doubling behaviour. That is the difference between a price list and a growth census: the first says what you paid, the second says what you will pay.',
  },

  {
    kind: 'para',
    text: 'The map now stands complete, and the chapter’s remaining lessons walk around it. Lesson 9.2 re-censes the *craft* the exercises drilled — the trace families, from the reversal M4-M3-M2-M1 to the union ledger, named by family and by chapter of origin. Lesson 9.3 stands at the book’s doorstep and hands each structure to its rider in the Algorithms book: the heap to heapsort and to Dijkstra’s frontier, the union-find to Kruskal’s spanning tree, the balanced tree’s cousin to the exam register — cross-referenced, never duplicated, because the shelf’s no-duplication contract forbids the same lesson being taught twice. And the review closes the book’s census entirely. What this lesson leaves behind is the plate itself: nine structures, every verb priced, every price witnessed, and the standing sentence that no structure escapes its trade — the engineer’s first decision is not which structure is best, but which price the workload should pay.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The array’s row on the cost plate. Price its two hot verbs with the book’s own witnesses on the seventy-two-berth coach.',
        options: [
          'The read is one computed fetch — berth 37 at base + 4 × 36 = base + 144, O(1) — while the insert at berth 5 ripples 67 shifts (72 − 5), O(n), and a head insert would ripple 71.',
          'Both verbs are O(1): the read computes one address, and the insert simply writes the new record into its berth — a contiguous slab never moves.',
          'The read walks the berths one at a time, 36 touches to reach berth 37, while the insert writes in place in one step.',
          'The read is O(1) and the insert is O(1) on average, because the ripple is amortized away across the inserts that follow.',
          'The read is O(log n) by binary search on the berths, and the insert ripples 67 shifts only when the coach is completely full.',
        ],
        answer: 0,
        explain:
          'Option 0 is the chapter two ledger, re-priced: berth 37 rides at base + 4 × 36 = base + 144 — one multiply, one add, one fetch, O(1) — while seating a booking at berth 5 re-seats berths 6 through 72, that is 72 − 5 = 67 shifts, O(n), with the head’s bill at 72 − 1 = 71. Option 1 forgets the ripple: contiguity is exactly what must be repaired when an insert lands mid-slab, so the insert is the array’s expensive verb. Option 2 swaps the two verbs — the step-by-step walk is the *list’s* access price (the 4-hop walk to C5), not the slab’s; the slab owns arithmetic. Option 3 misuses amortization: the ripple is paid on every mid-slab insert and never spread out — contrast the rehash, where the O(n) walk genuinely is amortized because the growth multiplies the room. Option 4 invents an order the slab does not have — binary search needs sorted keys, and the berth slab is positional, not ordered; and the ripple is the ripple whatever the coach’s occupancy, as the 67-shift receipt shows.',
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
          'Option 0 is the chapter three ledger: coupling a new car ahead of C1 costs one redirect of the engine’s pointer and one write into the new car — the other coaches never move, O(1) — while reaching C5 crosses 4 couplings, one hop apiece, and the tenth coach would cost nine: O(n). Option 1 inverts the trade, handing the array’s prices to the list — precisely the confusion the two-prices figure exists to end. Option 2 awards the list an arithmetic it refused: the nodes live wherever the allocator pleased, so there is no base + stride to compute; that refusal is why the walk exists. Option 3 smuggles in a back pointer the singly linked rake does not own — the engine holds the only head, and every access starts there. Option 4 overstates the insert — exactly two pointers change — and invents a halving access that needs random access and an order the rake has neither.',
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
          'Option 1 is the three-build ledger chapter five shipped: sorted arrival, always right — a spine of height n − 1 = 14, a linked list wearing a tree; median-first arrival — 45264 at the root, then the middles of the quarters — the perfect shape at height 3; the same sorted arrival fed to the AVL — held at height 4, one level above the perfect minimum 3 and under the bound 1.44 · log₂ 16 ≈ 5.75; and the search receipt: Kiran at 11 hops on the spine against 4 probes on the balanced tree. Option 0 reverses the arrivals — sorting is the degenerate case, not the balanced one. Option 2 denies the chapter’s central lesson: the shape rides the arrival, 14 or 3 on the same fifteen keys. Option 3 misstates the rotations: they fire at the first graft that tilts a balance factor past 1 — the RR witness 41207-43952-46546 fired at the third sorted key, three pointer writes. Option 4 miscounts the spine — height is edges, n − 1 = 14 — and inflates Kiran’s bill: he sits at rank 11 and is found at probe 11, not 15; a full 15-read walk is the linear search the tree exists to escape.',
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
          'Option 3 is the staged receipt chapter six printed: the unsorted waitlist must read all 10 candidates to know which is most urgent — 10 reads, every serve — while the heap’s yard law keeps the most urgent rider at the root by construction, so Indrayani 96 is served in one read and the sifting re-seats Jayant 26 in exactly 2 swaps, touching 2 of the height’s 3 levels: O(log n) against O(n). Option 0 is wrong twice: the waitlist is unsorted — its first cell is whoever arrived first, not the most urgent — and the heap’s root is the priority by the yard’s law, not by luck. Option 1 inverts the witnesses — the heap’s swap count is 2 and the scan’s read count is 10, not the other way round. Option 2 swaps the verbs’ owners: FIFO is the queue’s discipline and costs O(1) on the ring — the waitlist’s scan is the price of *priority on an unsorted array*, not of fairness; and the heap never sorts the line, it maintains a partial order with the maximum at the root. Option 4 invents a scan-then-ripple serve: the sift re-seats the replacement by swaps walking down the height — and the 67-shift ripple is a different structure’s insert price, the berth slab’s.',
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
          'Option 2 is the census: the halved search buys $\\lceil \\log_2 15 \\rceil = 4$ probes — found or absent, the absent 46000 paying the same four — the AVL buys the guaranteed logarithm, the sorted fifteen held at height 4 under 1.44 · log₂ 16 ≈ 5.75, and the rehash buys the amortized line, 7 → 31 slots with the O(n) walk charged to a constant per insert. Option 0 collects the linear witnesses — the ripple, the coupling walk, the candidate scan — which are the census’s third class, purchased when the workload demands the walk, not its second. Option 1 lists constants and then mislabels them the second class: the constant is the *first* most-purchased price — the berth read, the stack’s verbs, the ring’s wrap, the peek, the probe. Option 3 begins with a genuine logarithmic shape — the perfect 15 = 2⁴ − 1 at height 3 — but then names the linear spine’s 14 and calls the trio quadratic; the book’s actual quadratic purchase is the adjacency square’s V² = 64 cells, which the option never mentions. Option 4 misprices the graph: V + E = 19 touches is linear in the map’s own size, the handshake 22 = 2E likewise, and BFS’s levels 1 / 3 / 4 are a census of stations per hop, not a growth class.',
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
              'Take the address law: berth i rides at base + 4(i − 1), the address computed, never searched for.',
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
              'Check the double-hash ledger: the same fifteen keys on the same slots cost 23 probes — the average 1.53 — and the shape matters as much as the size: Omkar, linear probing’s 5-probe casualty, is found at the first probe, though Chinmay pays 3 against linear’s 2 — the discipline buys the average, not every bill.',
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
