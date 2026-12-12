import type { Block } from '../../../src/data/library/types'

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
