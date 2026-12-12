import type { Block } from '../../../src/data/library/types'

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
