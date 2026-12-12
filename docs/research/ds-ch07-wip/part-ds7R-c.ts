import type { Block } from '../../../src/data/library/types'

/* Seat 7.R — “Unit 7 Completion Review”. Part C: the LAST third —
   THE CRAFT CENSUS (the GATE S4 register’s five families; the
   ten-structure cost table figure ds7RCostTableSvg(); the week plan),
   THE CH.8 DOORSTEP (graphs and sets — the adjacency matrix against
   the list, the DFS/BFS traversals as structure discipline, the
   disjoint-set/union-find with its near-constant craft; the hash’s
   O(1) against the graph’s O(V+E) named forward; Illustration 10),
   the quiz (pinned key [3, 1, 4, 0, 0]) and the exercise census (13
   questions across L1/L2/L3 spanning all three content seats — at
   least three drills per seat, every solution a worked chain of 4+
   connective-led steps) — the solution builders ds7RProbeDrillSvg()
   and ds7RSlotDrillSvg() are defined in part A and called here. */

export const blocks7Rc: Block[] = [
  { kind: 'heading', text: 'The craft census — the register and the ten-structure cost table' },

  {
    kind: 'para',
    text: 'The GATE CSE Section 4 register does not examine this unit as history; it examines it as craft, and the hash table’s craft arrives in five standing families. Every one of them is answered by a witness this review has just re-run, which is the point of re-running them: the register’s questions are the witnesses with the names changed. Learn the family, recognise the question, reach for the matching drill — the five families, with the drill that owns each, are the census below.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Hash-function identification — given h and a named key, the slot: answered by one division with remainder (Kiran 47187 = 7 × 6741, so slot 0, third in the chain), and by telling the two methods apart — the division $k \\bmod m$ against the multiplication constant A ≈ 0.618.',
      'The modulus-choice trap — why a power-of-two modulus betrays the PNRs (only the low bits survive; the leading digits vanish) and why the primes 7 and 31 are the chapter’s honest witnesses.',
      'Probe-sequence traces — where a named key lands under each discipline: the linear walk home, home + 1, home + 2 …; the double walk’s key-hashed step; Omkar’s bill of 5 against his landing at 1.',
      'The refusal and the α < 1 law — fifteen keys into seven slots, the eighth key’s infinite walk, and the tolerance contrast: chaining seated the same census at α = 15/7 ≈ 2.14.',
      'The α arithmetic — given n and m, the expected probes: α itself, the chaining price 1 + α, the open-addressing bound 1/(1−α), and where each witnessed average sits — the register’s most-quoted family.',
    ],
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The register’s favourites, named',
    text: 'Four forms dominate the hash questions the register asks, and all four are censuses. Identification appears as “key k hashes to which slot?” — answered in one line of remainder arithmetic, with Kiran 47187 → slot 0 the standing example and the modulus trap as the follow-up. Probe traces appear as “where does the key land under linear probing?” — answered by the walk, home and step named, never by a memorised landing. The refusal appears as “why can this insert not terminate?” — answered by α < 1 and a full table. And the α arithmetic appears as “given n = 15 and m = 31, the expected probes of an unsuccessful search” — answered by the dial: 1/(1−α) = 31/16 ≈ 1.94, with 1 + α ≈ 1.48 the chaining companion. Practise the censuses; the laws will keep themselves.',
  },

  {
    kind: 'para',
    text: 'The second half of the craft census is the book’s one-page ledger of prices, updated for the last time this unit: ten structures, everything the book has shipped, each priced on find-or-peek, on insert-or-build, and named with the law behind the price. Read it the way an engineer reads a catalogue: not as a ranking but as a menu whose columns are questions. The structure you want is the one whose cheap column is the verb you actually perform — and the hash’s row is printed at the foot for exactly one reason: it is the row that answers the desk’s standing question, membership, in one probe.',
  },

  {
    kind: 'figure',
    caption: 'The cost table — every structure priced so far: the array (O(log n) sorted search, 4 probes at 15; O(n) insert — the ripple), the linked list (O(n) search walking the couplings; the two-write insert), the stack (peek O(1) at the one open end), the queue ring (dequeue O(1) — and 4.2’s waitlist, served by the O(n) scan, its debt paid), the BST (O(h) — 4 balanced, 11 on the spine), the AVL (O(log n) guaranteed, at most 5 hops at 15), the threaded tree (the successor in one hop; inorder O(n), no stack), the B-family (3 node reads at 1,000,000 — the fan-out flattening the tree), the heap (peek O(1); extract-max O(log n) — 2 swaps; build O(n) — 7 against 8), and the hash, this unit’s row in emerald: find O(1) — one probe at α = 0.48 with the bound 1.94 above it; insert O(1) amortized — 15 re-seats charged across the inserts; no order kept — membership the whole promise, the birthday honesty priced.',
    svg: ds7RCostTableSvg(),
  },

  {
    kind: 'para',
    text: 'Read the table row by row and each row is a chapter’s honest confession. The array confesses that computed addresses and the ripple are one contract — and the hash is the array’s own promise rescued from that contract’s memory bill. The linked list confesses the mirror, and its chain is the hash’s first collision discipline. The stack and the ring confess nothing — their disciplines are their speeds. The BST confesses that order without shape is arrival-order roulette; the AVL confesses the price of the guarantee; the threaded tree confesses the waste it recycled; the B-family confesses the medium it serves; the heap confesses that its find is not a search at all. And the hash’s row — the newest — confesses the most interesting limit of all: it keeps no order, so it cannot answer the tree’s question (rank, successor) and it cannot answer the heap’s question (the extreme); what it buys is the named key, in one probe, honestly priced in α. A specialist’s row — and membership is exactly a specialist’s question.',
  },

  {
    kind: 'para',
    text: 'A review owes you one honest forecast besides: nothing in this unit decays at the same rate, so the re-practice plan should not treat it as one subject. The census-shaped laws — the division method, the two formulas, the refusal line — are single-glance sentences with receipts, and they keep themselves. What decays fastest is the procedures: the probe traces and the census recitals, which must run under pressure with no intermediate receipt until the last cell lands. Schedule the procedures, not the laws.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Today, warm: take the five-item quiz below, then re-run the two censuses of Illustrations 4 and 7 from memory — cover the census tables and recite the seven chains and the fifteen probe bills before you check a single cell.',
      'In three days, cold: work the exercise census below as a self-test — write every dial reading and every landing down before reading any solution, and tag each miss with the seat that owns it; a seat missed twice is a seat to reopen.',
      'In a week, re-drill only the two procedures: a fresh probe trace on the grown ledger, and a fresh census recital on the seven-slot table — the register takes exactly these two first, and the drills are the last section’s plates.',
    ],
  },

  { kind: 'heading', text: 'The doorstep to chapter 8 — graphs and sets' },

  {
    kind: 'para',
    text: 'Stand on the doorstep and look back at the act one last time. The second act gave the array three laws: chapter 5 gave it order and the search trees walked logarithms; chapter 6 gave it priority and the heap pinned the extreme to cell 1; chapter 7 gave it address and the desk finds any named PNR in one probe, the cost honestly written in α. That was the act’s project — to make the array answer questions it could not answer as a plain ledger of cells — and the hash closes it because the hash is the array with nothing added: no order law inside the nodes, no heap property, no shape at all. Just the computed address, the collision policy, and the Greek letter that prices them. The promise the whole unit built is exactly the promise the direct address made in the first paragraph — one read — kept honest at a memory bill the desk can actually pay.',
  },

  {
    kind: 'para',
    text: 'The third act opens with structures the array cannot host: graphs and sets. A graph is vertices joined by edges — stations joined by track, passengers joined by bookings in common — and its questions are connection questions: is Omkar reachable from Anaya’s booking? what is the shortest route? is the network connected? The hash cannot hear these questions: nothing in a hashed cell knows which other cells it connects to, so the connection answer costs a full scan at best. The graph’s two representations trade cells for speed the way the whole book has traded: the adjacency matrix reserves a cell for every possible edge — V² cells — and answers “is there an edge between these two?” in one read, the direct-address instinct one last time; the adjacency list reserves a cell only for each edge that exists — V + E cells — and gives up the one-read edge test to the traversal’s economy.',
  },

  {
    kind: 'formula',
    name: 'The adjacency trade',
    latex: '\\text{matrix } \\Theta(V^{2}) \\text{ cells} \\quad \\text{against} \\quad \\text{list } \\Theta(V+E) \\text{ cells}',
    note: 'The matrix buys the one-read edge test with the whole edge universe in memory — the direct-address instinct applied to edges. The list pays only for edges that exist and owns the traversal’s law in exchange: O(V+E), the price both DFS and BFS obey on it.',
  },

  {
    kind: 'para',
    text: 'The traversals are the graph’s structure discipline, the counterpart of the heap’s sift and the hash’s probe walk: depth-first search dives along edges and backs out when the track ends; breadth-first search ripples outward in rings of increasing distance. Both touch each vertex once and each edge once on the list representation, which is the traversal law — O(V+E) — the price every graph question rides. And the third structure at the door is the disjoint set — the union-find — which answers “are these two in the same component?” and merges components with a near-constant amortized craft: the same amortized honesty the rehash taught, at the graph’s own door. Named forward, the standing comparison the shelf will build: the hash’s O(1) membership against the graph’s O(V+E) traversal — two different promises about two different question shapes, and the systems that need both keep both.',
  },

  {
    kind: 'example',
    title: 'Illustration 10. The doorstep — the two costs, named forward',
    steps: [
      'Take the hash’s one probe: the desk asks “is this PNR on the roster?” — one probe at α = 0.48, the bound 1.94 riding above, the double census’s 1.53 under it — membership, the promise this whole unit priced.',
      'So, ask the hash the graph’s question: “which bookings connect Anaya to Omkar?” — the hash has no edges; nothing in a hashed cell knows about connection, and the answer degrades to scanning everything the desk ever hashed.',
      'Now, take the graph’s ledger: the adjacency matrix owns V² cells and answers the edge question in one read — the direct-address instinct one last time; the adjacency list owns V + E cells and answers the connection questions in O(V+E), the law both traversals obey.',
      'Check the discipline named: DFS and BFS, the graph’s traversals — each vertex once, each edge once, the structure discipline the third act rides; and the disjoint-set’s near-constant merges stand beside them, the amortized honesty the rehash taught.',
      'Hence the forward comparison in one line: the hash’s O(1) answers membership; the graph’s O(V+E) answers connection; the union-find answers component questions in near-constant amortized time — three promises, three structures, and chapter 8 opens by building the second and third.',
    ],
    answer: 'The hash: membership in one probe, no edges, no extremes. The graph: connection in O(V+E) — the matrix’s V² one-read edge test against the list’s V + E traversal economy. The union-find: near-constant components, amortized. Three promises named forward; chapter 8 builds the connection structures.',
  },

  {
    kind: 'para',
    text: 'That is the unit, complete: a promise inherited from the array, compressed by the hash function, answered by two collision disciplines, priced on one dial, and kept honest by amortized growth — four lessons, eight receipts, and a register of witnesses you can now recite cold. The Algorithms book owns the hash-based families’ analysis beyond this register; the Database Management Systems book owns the disk-scale indexes the B+ hand-off named; the Operating Systems book keeps its own hashed tables at the scheduler’s door. The review’s last act is below: five questions to check yourself against, and thirteen drills — the census — to take cold. The valley’s roster is found in one probe; go prove it.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The engine seats the fifteen PNRs by the division method, h(k) = k mod 7. Recite the census: which slots hold chains of three, which hold pairs, which hold lone keys — and how many slots collide?',
        options: [
          'Slots 0, 2 and 6 hold pairs; slots 3 and 5 hold the chains of three, Bhaskar-Chinmay-Kiran among them; slots 1 and 4 hold lone keys — 4 of 7 slots collide.',
          'Slots 1, 3 and 5 hold the chains of three; slots 0, 2, 4 and 6 hold pairs; no slot holds a lone key — 6 of 7 slots collide.',
          'Every slot holds at most two keys — three pairs and four lone keys across the seven slots, the longest chain 2, and only 3 of 7 slots collide.',
          'Slots 0, 2 and 6 hold chains of three — Bhaskar-Chinmay-Kiran, Esha-Harsh-Omkar, Farid-Gauri-Indrayani; slots 3 and 5 hold pairs — Divya-Jayant, Anaya-Niraja; slots 1 and 4 hold lone keys — Mandar, Lalita: 5 of 7 slots collide.',
          'Slots 0, 2 and 6 hold chains of three; slots 3 and 5 hold pairs; slots 1 and 4 hold lone keys — but only 2 of 7 slots collide, the chains and pairs sharing their slots peacefully.',
        ],
        answer: 3,
        explain:
          'The engine’s census, verbatim: the three-of-a-kind slots are 0, 2 and 6 (Bhaskar-Chinmay-Kiran; Esha-Harsh-Omkar; Farid-Gauri-Indrayani), the pairs sit at 3 (Divya-Jayant) and 5 (Anaya-Niraja), the lone keys at 1 (Mandar) and 4 (Lalita) — and a slot collides whenever it holds more than one key, so the colliding slots are 0, 2, 3, 5 and 6: five of seven — option 3, complete. Option 0 swaps the chains and the pairs — the census’s queues of three stand at 0, 2 and 6 — and then miscounts its own collisions: the pairs’ slots collide too, making 5, not 4. Option 1 moves the chains to the odd slots and abolishes the lone keys — Mandar rides slot 1 and Lalita slot 4, two of the census’s seven facts gone. Option 2 flattens the census to at-most-two — three slots hold queues of three, so the longest chain is 3, not 2 — and its count of 3 misses both pairs and two of the three chains. Option 4 recites the census correctly and then refuses its own arithmetic: five slots hold more than one key, so the colliding count is 5, never 2.',
      },
      {
        q: 'The grown ledger holds all fifteen keys in thirty-one slots under open addressing. State the load factor and the unsuccessful-search bound, and place the witnessed averages.',
        options: [
          'α = 31/15 ≈ 2.07 — the ledger is over-full, and the bound 1/(1−α) is negative, so the probing prices are void.',
          'α = 15/31 ≈ 0.48 — the honest half-full register; the bound 1/(1−α) = 31/16 ≈ 1.94, with the linear census 2.0 riding it and the double census 1.53 under it.',
          'α = 15/31 ≈ 0.48 — and the unsuccessful-search bound is 1 + α ≈ 1.48.',
          'α = 15/7 ≈ 2.14 — the census is over-full even on the grown ledger, so the bound is refused.',
          'α = 15/31 ≈ 0.48 — and the bound is exactly 2.0, which is why the linear census equals it by law.',
        ],
        answer: 1,
        explain:
          'Read the dial first: α = n/m = 15/31 ≈ 0.48, sixteen of thirty-one cells standing empty; the unsuccessful-search bound is the reciprocal of that empty share, 1/(1−α) = 31/16 = 1.9375 ≈ 1.94 — and the witnesses straddle it: the linear census averaged 2.0, riding the bound from above with clustering’s honest excess, the double census 1.53, staying under it — option 1. Option 0 inverts the ratio (α is keys over slots, not slots over keys) and then reports its own absurdity: a negative bound is the refusal’s signature on an over-full table, not a reading of this half-full ledger. Option 2 quotes the chaining price 1 + α ≈ 1.48 — the successful-search line for the chaining discipline — as if it were open addressing’s bound; the two formulas live on different disciplines. Option 3 hands back the seven-slot table’s α — the reading before the growth, 15/7, not the grown ledger’s. Option 4 confuses witness with law: the linear census’s 2.0 is an engine measurement that happens to sit just above 1.94; the bound is a law under uniform hashing, not a promise that every census equals it.',
      },
      {
        q: 'The comparison census: the same fifteen keys, the same m = 31 ledger, linear probing against double hashing. Recite the averages, the cluster, and Omkar’s two bills.',
        options: [
          'Both disciplines average 2.0 probes — the second hash evens out the individual walks but cannot move the average.',
          'Linear averages 1.53 and double averages 2.0 — the second hash concentrates the walks onto busy lanes.',
          'Linear averages 2.0 and owns no cluster; double averages 1.53 and owns the primary cluster of 6.',
          'Linear averages 2.0 with a primary cluster of 6; double averages 1.53 — but Omkar still pays 5 under both disciplines.',
          'Linear averages 2.0 — Omkar’s 5-probe bill the cluster’s price, the longest run of consecutive occupied cells 6; double averages 1.53, and Omkar is found at the first probe, the second hash’s step moving his walk off the crowded lane.',
        ],
        answer: 4,
        explain:
          'The engine ran both disciplines on identical keys, order and modulus: linear probing spent 30 probes — average exactly 2.0 — with the primary cluster of 6 consecutive occupied cells, and Omkar’s 5 the top bill; double hashing spent 23 — average 1.53 — and found Omkar at the first probe, the key-hashed step moving his walk off the lane the cluster clogged — option 4. Option 0 denies the measured difference: 30 probes against 23 on the same roster is the whole point of the comparison. Option 1 swaps the averages — the improvement belongs to the second hash, whose step depends on the key rather than on the probe number. Option 2 reassigns the cluster: the primary cluster is linear probing’s disease, born of the +1 step that grafts every collided walk onto the same lane; the second hash’s varying step is precisely the cure that breaks the graft. Option 3 keeps half the census and then denies the other half: Omkar’s cure is the engine’s own reading — under double hashing he pays 1, not 5.',
      },
      {
        q: 'The refusal witness: fifteen keys, seven slots, open addressing. What happens, and what law does the walk name?',
        options: [
          'The table fills at the seventh insert; the eighth key probes its home, then every neighbour, and cycles forever — open addressing demands α < 1, and 15 > 7 refuses it; chaining had seated the same census at α = 15/7 ≈ 2.14.',
          'The eighth key wraps the table by the modulus and lands back at slot 0, where the discipline finally seats it.',
          'The refusal is that the average search price reaches 3.14 probes, the highest the register asks.',
          'Open addressing demands α ≤ 2 — two keys per cell are tolerated before the walk slows.',
          'The table refuses the roster because 7 shares a common factor with the PNRs, so the hash values repeat.',
        ],
        answer: 0,
        explain:
          'Seven slots seat seven keys — the table is full at the seventh insert — and the eighth key’s walk never ends: home slot occupied, every neighbour occupied, the modulus wrapping the probe sequence back to the start, cycling forever — the insert cannot land, and the walk names the law: open addressing demands α < 1, a free cell for every arrival, and 15 > 7 refuses it by more than double, while chaining seated the same census at α = 15/7 ≈ 2.14 with the price 1 + α ≈ 3.14 — option 0. Option 1 invents a landing the arithmetic forbids: wrapping returns to cells already occupied, and the modulus only cycles the walk, it never frees a cell. Option 2 names a cost, not a refusal — 3.14 is the chaining price of an over-full table, honestly paid because chains grow past their slots. Option 3 invents a tolerance law open addressing does not have: every cell holds at most one key, so the line is α < 1, not α ≤ 2. Option 4 blames the modulus — 7 is prime and shares no factor with the census; the refusal is about capacity, 15 keys against 7 cells, not about the hash values repeating.',
      },
      {
        q: 'The rehash witness: the seven-slot table grows to thirty-one. What does the walk cost, what does the dial do, and what does the honest census find?',
        options: [
          'Fifteen re-seats by the same division hash on the new modulus, once — O(n); α falls 2.14 → 0.48; the census: 10 of 31 slots used, 6 lone keys, 4 colliding slots, and the longest chain still 3, standing at slot 25.',
          'Fifteen re-seats, and every one of the thirty-one slots ends up used — the growth abolishes the collisions, so no chain is longer than 2.',
          'The rehash is free — the keys keep their seats and only the array grows, so α rises from 0.48 to 2.14 as the desk adds slots.',
          'The walk costs O(1) amortized at the moment of the rehash itself — the fifteen re-seats are charged to the single insert that triggered them.',
          'The rehash re-seats the keys by a fresh multiplication hash, A ≈ 0.618, because the division hash cannot serve a larger modulus.',
        ],
        answer: 0,
        explain:
          'The growth walk re-seats every key by the same division method on the new modulus — h(k) = k mod 31 — fifteen re-seats, once, O(n); the dial falls 2.14 → 0.48, the chaining price 3.14 → 1.48; and the honest census on the far side: 10 of 31 slots used, 6 lone keys, 4 colliding slots, 21 cells empty, and the longest direct-hash chain still 3, standing at slot 25 — the birthday honesty again, on average, not per slot — option 0. Option 1 promises the growth cannot keep: 21 slots stand empty (only 10 used), and slot 25 still queues three keys — growth moves the average, never the birthday. Option 2 is backwards twice — the keys cannot keep their seats, because k mod 7 and k mod 31 disagree on nearly every key, and α falls as m grows, it does not rise. Option 3 mischarges the ledger: the amortized honesty divides the O(n) walk across all the inserts that filled the table, not onto the one insert that triggered it — that spreading is exactly what keeps every insert O(1) on average. Option 4 swaps the hash: the rehash keeps the division method; the multiplication constant A ≈ 0.618 names the other function the chapter taught, not a rehash replacement.',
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
            q: 'R1 (7.1). Hash-function identification, cold. The engine hashes by h(k) = k mod 7. Recite the full slot census — which slots hold chains of three, which hold pairs, which hold lone keys — then place Kiran 47187 exactly, and say why his position is the worst-case walk.',
            solution: [
              'Take the roster: fifteen PNRs, Anaya 41207 the lowest and Omkar 49751 the highest, all hashed by the division method $h(k) = k \\bmod 7$ into seven slots.',
              'So, recite the chains of three: slot 0 queues Bhaskar, Chinmay, Kiran; slot 2 queues Esha, Harsh, Omkar; slot 6 queues Farid, Gauri, Indrayani.',
              'Now, the pairs and the lone keys: slot 3 holds Divya with Jayant; slot 5 holds Anaya with Niraja; slot 1 holds Mandar alone; slot 4 holds Lalita alone — 3 + 3 + 3 + 2 + 2 + 1 + 1 = 15 keys seated.',
              'Check Kiran: $47187 = 7 \\times 6741$ exactly, so $h(47187) = 0$ — Kiran rides slot 0, third in the queue of three behind Bhaskar and Chinmay.',
              'Hence the worst-case walk: a chaining search for Kiran probes the slot once, then walks the chain — Bhaskar, Chinmay, Kiran — three chain steps, the census’s longest chain and the unit’s standing worst case.',
            ],
            answer:
              'Chains of three at 0 (Bhaskar, Chinmay, Kiran), 2 (Esha, Harsh, Omkar) and 6 (Farid, Gauri, Indrayani); pairs at 3 (Divya, Jayant) and 5 (Anaya, Niraja); lone keys at 1 (Mandar) and 4 (Lalita) — 5 of 7 slots collide. Kiran 47187 = 7 × 6741, slot 0, third in the chain: the worst-case walk of three.',
          },
          {
            q: 'R2 (7.2). The chaining arithmetic, cold. On the seven-slot census, state the load factor, the average chaining price, and the worst-case walk — then say why chaining tolerates an over-full table where open addressing cannot.',
            solution: [
              'Take the counts: n = 15 keys, m = 7 slots — the table is over-full before any policy is even chosen.',
              'So, read the dial: $\\alpha = n/m = 15/7 \\approx 2.14$ — more keys than slots, α above 1.',
              'Now, price the discipline: the chaining search costs $1 + \\alpha \\approx 3.14$ — one probe to the slot, then the chain’s share of the walking.',
              'Check the worst case: the longest chain in the census is 3 — Kiran’s queue at slot 0 — so the worst walk costs one probe plus three chain steps.',
              'Hence the tolerance: a chain is a linked list and grows past its slot without limit, so α > 1 merely lengthens the queues; open addressing seats every key in a table cell, so a free cell must exist for every arrival — α < 1 — and 15 > 7 is the refusal witnessed.',
            ],
            answer:
              'α = 15/7 ≈ 2.14; the chaining price 1 + α ≈ 3.14; the worst walk 3 (Kiran, slot 0). Chaining tolerates α > 1 because chains grow past their slots; open addressing demands α < 1 — a free cell per arrival — and refuses 15 keys into 7.',
          },
          {
            q: 'R3 (7.3). The load-factor arithmetic, cold. The grown ledger holds 15 keys in 31 slots. Compute α, the unsuccessful-search bound, and set the two witnessed averages against the bound — then price the chaining search on the same ledger.',
            solution: [
              'Take the counts: n = 15 keys, m = 31 slots — the honest half-full register.',
              'So, read the dial: $\\alpha = 15/31 \\approx 0.48$ — sixteen of thirty-one cells standing empty.',
              'Now, take the bound: $1/(1-\\alpha) = 1/(1-15/31) = 1/(16/31) = 31/16 = 1.9375 \\approx 1.94$ — the unsuccessful search’s at-most price.',
              'Check the witnesses against it: the linear census averaged exactly 2.0 — riding the bound from above, the primary cluster’s honest excess; the double census averaged 1.53 — under the bound, the second hash spending the walk more honestly.',
              'Hence the chaining companion on the same ledger: $1 + \\alpha = 1 + 0.48 \\approx 1.48$ — four numbers off one dial: 1.48, 1.53, 1.94, 2.0.',
            ],
            answer:
              'α = 15/31 ≈ 0.48; the bound 31/16 = 1.9375 ≈ 1.94. Linear 2.0 rides the bound; double 1.53 stays under it; chaining on the same ledger reads 1 + 0.48 ≈ 1.48.',
          },
          {
            q: 'R4 (7.2). The linear census, cold. Recite the fifteen probe bills on the m = 31 linear table, compute the average, name the three most expensive walks — and explain Omkar’s bill as the cluster’s price.',
            solution: [
              'Take the census in arrival order: Anaya 1, Bhaskar 1, Chinmay 2, Divya 1, Esha 1, Farid 1, Gauri 2, Harsh 2, Indrayani 3, Jayant 2, Kiran 2, Lalita 3, Mandar 2, Niraja 2, Omkar 5.',
              'So, total and average: the bills sum to 30 probes across 15 keys — $30/15 = 2.0$ exactly, the linear discipline’s price on this roster.',
              'Now, the expensive walks: Omkar’s 5, then Indrayani’s 3 and Lalita’s 3 — the three bills above the average, all paid late in the arrival order as the table filled.',
              'Check the structure behind the top bill: the primary cluster — the longest run of consecutive occupied cells after the fifteen inserts — measures exactly 6, and Omkar’s walk crossed it: home slot occupied, three neighbours occupied, the landing at the fifth probe.',
              'Hence the mechanism: the +1 step grafts every collided walk onto the same lane, keys sharing a home share the whole walk, and each landing lengthens the run — Omkar, arriving last, paid the cluster the fourteen earlier arrivals built.',
            ],
            answer:
              'Bills: Anaya 1, Bhaskar 1, Chinmay 2, Divya 1, Esha 1, Farid 1, Gauri 2, Harsh 2, Indrayani 3, Jayant 2, Kiran 2, Lalita 3, Mandar 2, Niraja 2, Omkar 5 — total 30, average 2.0. Dearest: Omkar 5, Indrayani 3, Lalita 3. The primary cluster of 6 priced Omkar’s walk: home and three neighbours taken, landing at probe 5.',
          },
          {
            q: 'R5 (7.1). The direct-address bill, cold. State what direct addressing promises for the fifteen-PNR roster, compute the array it demands, and name the honest waste — then say what the hash function does to the bill.',
            solution: [
              'Take the promise: chapter 2’s array with the key as the index — a cell reserved for every possible key, and any named key’s question answered in one read, worst case O(1), no average-case asterisk.',
              'So, compute the demand: the roster’s PNRs run 41207 (Anaya) to 49751 (Omkar); key-as-index addressing must span cells 0 through 49751 — that is $49751 + 1 = 49{,}752$ slots.',
              'Now, name the waste: 15 passengers seated against 49,752 cells — $49{,}752 - 15 = 49{,}737$ standing empty forever.',
              'Check the compression: the division hash $h(k) = k \\bmod 7$ folds the same roster into 7 slots — the bill falls from 49,752 cells to 7 — and the fold’s price is the collision: 5 of 7 slots now share, three of them with chains of three.',
              'Hence the trade the whole unit prices: the one-read promise is bought either with memory (the direct address, 49,752 slots) or with a collision policy (the hash table, 7 slots and the birthday honesty) — the hash table is the second purchase.',
            ],
            answer:
              'Direct addressing: one read, worst case — at 49,752 slots for 15 passengers, 49,737 of them empty. The hash function compresses to 7 slots at the price of the collision: 5 of 7 slots colliding, chains of three — the promise kept, the bill restructured.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'R6 (7.1). The birthday census, cold. Compute the probability that among 23 people two share a birthday across 365 days — name the engine’s product — and state the hashing moral in one clause.',
            solution: [
              'Take the complement: no two of the 23 share a day — the first person takes any of 365 days, and the i-th newcomer then avoids all earlier people with probability $1 - i/365$.',
              'So, multiply the avoidances — the 22 factors from $1 - 1/365$ up to $1 - 22/365$ — and the product, the chance that nobody shares anything with anybody, is about 0.4927.',
              'Now, take the complement of that: $1 - 0.4927 = 0.5073$ — a 50.7% chance of at least one shared birthday, at only 23 people.',
              'Check the scale: 23 people is barely 6% of the 365 days — the crowd is nowhere near filling the calendar, yet the collision coin has already flipped past half.',
              'Hence the hashing moral: keys are people and slots are days, the same arithmetic runs on every insert — collisions arrive long before the table fills, so the collision policy is load-bearing from the first key.',
            ],
            answer:
              'P(shared birthday among 23) = 1 − ∏(1 − i/365) = 1 − 0.4927 = 0.5073 — 50.7%, at 23 people on 365 days. The moral: the hash table collides early by arithmetic, not by bad luck — the policy must exist from the first insert.',
          },
          {
            q: 'R7 (7.2). The refusal witnessed, cold. Fifteen keys, seven slots, open addressing. Walk the eighth key’s insert, state the law the walk names, and price the same census under chaining instead.',
            solution: [
              'Take the state: seven slots, seven keys already seated — the table is full at the seventh insert, α = 1, no free cell anywhere.',
              'So, walk the eighth key: probe 1 the home slot — occupied; the linear step to the next — occupied; and so on through all seven cells, each probe finding what the last one found.',
              'Now, watch the wrap: after the seventh cell the modulus returns the walk to the home slot — the probe sequence cycles, and the insert can never land: the loop does not terminate.',
              'Check the law: open addressing demands α < 1 — a free cell must exist for every arrival — and the roster’s 15 > 7 refuses it by more than double.',
              'Hence the chaining price of the same census: chains grow past their slots, so α = 15/7 ≈ 2.14 is tolerated at $1 + \\alpha \\approx 3.14$ average, the worst walk 3 — over-full, honest, no refusal.',
            ],
            answer:
              'Fills at the seventh insert; the eighth key probes h(k), h(k)+1 … h(k)+6, wraps, and cycles forever — the law is α < 1, refused by 15 > 7. Chaining prices the same census: α = 15/7 ≈ 2.14, average 1 + α ≈ 3.14, worst chain 3.',
          },
          {
            q: 'R8 (7.2). The two probe censuses side by side, cold. On the same m = 31 ledger, recite the double-hashing census, compute its average, and set it against the linear census — then explain why one key pays more under the better discipline.',
            solution: [
              'Take the double census in arrival order: Anaya 1, Bhaskar 1, Chinmay 3, Divya 1, Esha 1, Farid 1, Gauri 3, Harsh 3, Indrayani 2, Jayant 2, Kiran 1, Lalita 1, Mandar 1, Niraja 1, Omkar 1.',
              'So, total and average: the bills sum to 23 probes across 15 keys — $23/15 \\approx 1.53$, against the linear census’s 30 probes and 2.0.',
              'Now, the per-key honesty: Chinmay pays 3 under double hashing against 2 under linear probing — a key-hashed step can land a walk on a busier lane than +1 would have; the discipline buys the average, not every bill.',
              'Check the cured extreme: Omkar’s bill falls from 5 to 1 — the second hash’s step moved his walk off the crowded lane, and the primary cluster’s graft (keys sharing a home sharing the whole walk) is exactly what the varying step breaks.',
              'Hence the comparison census on one plate: chaining at $1 + \\alpha \\approx 3.14$ on the over-full seven-slot table, linear at 2.0 with the 6-cluster, double at 1.53 — one roster, three disciplines, the costs named.',
            ],
            answer:
              'Double census: 23 probes, average ≈ 1.53 (linear: 30, 2.0). Chinmay pays 3 against linear’s 2 — the average is bought, not every bill; Omkar falls 5 → 1, the key-hashed step moving his walk off the crowded lane. Chaining 3.14 · linear 2.0 · double 1.53 — the comparison census.',
            figures: [
              {
                caption:
                  'The fresh probe drill plate for this solution: Omkar 49751’s two walks on the thirty-one-slot ledger. Above, the linear walk — home slot and three neighbours occupied, badges 1 to 5, the landing at the fifth probe, the walk crossing the primary cluster whose longest run of consecutive occupied cells is 6. Below, the double walk — the home slot free at the first probe, the second hash’s step having moved him off the crowded lane. The census panel prices both disciplines: linear average 2.0 with Omkar’s 5 the top bill; double average 1.53 with Omkar at 1.',
                svg: ds7RProbeDrillSvg(),
              },
            ],
          },
          {
            q: 'R9 (7.1). The slot census, drawn and covered. Cover the plate and recite: the chain at slot 0, the two other chains of three, the pairs, the lone keys — then read the collision count, the load factor, and the worst-case walk off the drawing.',
            solution: [
              'Take the plate: the seven-slot table, every chain drawn as a linked list — slot 0’s queue first.',
              'So, recite slot 0: Bhaskar → Chinmay → Kiran 47187 — a chain of three, Kiran third; the other chains of three stand at slot 2 (Esha → Harsh → Omkar) and slot 6 (Farid → Gauri → Indrayani).',
              'Now, the pairs and the lone keys: slot 3 holds Divya → Jayant; slot 5 holds Anaya → Niraja; slot 1 holds Mandar alone; slot 4 holds Lalita alone.',
              'Check the census arithmetic: 15 keys seated — 3 + 3 + 3 + 2 + 2 + 1 + 1 — with slots 0, 2, 3, 5 and 6 holding more than one key: 5 of 7 collide, and $\\alpha = 15/7 \\approx 2.14$.',
              'Hence the worst-case walk off the drawing: the longest chain is 3 at slot 0, with Kiran third — one probe to the slot, three chain steps — and the average chaining price $1 + \\alpha \\approx 3.14$.',
            ],
            answer:
              'Slot 0: Bhaskar, Chinmay, Kiran 47187 (Kiran third). Chains of three also at 2 (Esha, Harsh, Omkar) and 6 (Farid, Gauri, Indrayani); pairs at 3 (Divya, Jayant) and 5 (Anaya, Niraja); lone keys at 1 (Mandar) and 4 (Lalita). 5 of 7 collide; α = 15/7 ≈ 2.14; worst walk 3; 1 + α ≈ 3.14.',
            figures: [
              {
                caption:
                  'The fresh slot-census drill plate for this solution: the seven-slot table with every chain drawn — slot 0 (Bhaskar, Chinmay, Kiran 47187 in amber, Kiran third), slot 1 (Mandar, lone), slot 2 (Esha, Harsh, Omkar), slot 3 (Divya, Jayant), slot 4 (Lalita, lone), slot 5 (Anaya, Niraja) and slot 6 (Farid, Gauri, Indrayani) — with the census strip: 15 keys, 3 chains of three, 2 pairs, 2 lone keys, 5 of 7 slots colliding, α = 15/7 ≈ 2.14, the chaining price 1 + α ≈ 3.14.',
                svg: ds7RSlotDrillSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'R10 (7.3). The rehash, cold and priced. Walk the growth 7 → 31: what is re-seated and by what hash, what does the walk cost, what does the honest census find — and why does the O(n) bill leave the insert at O(1) on average?',
            solution: [
              'Take the trigger: the seven-slot census runs at α = 15/7 ≈ 2.14 — over-full, chains of three, the average 3.14 — so the desk grows the table to the next honest modulus, m = 31.',
              'So, walk the re-seating: every one of the fifteen keys is hashed afresh by the same division method on the new modulus, $h_{\\text{new}}(k) = k \\bmod 31$, and seated in the new table — the chains are rebuilt from scratch, not carried over.',
              'Now, count and read the far side: fifteen re-seats, each one hash and one seating — O(n), once — and the honest census finds 10 of 31 slots used (6 lone keys, 4 colliding slots, 21 empty) with the longest direct-hash chain still 3, standing at slot 25.',
              'Check the dial: α falls 2.14 → 0.48, and the chaining price falls 3.14 → 1.48 — the growth bought exactly that reading.',
              'Hence the amortized honesty: the O(n) walk is charged across the O(n) inserts that caused it, and because the ladder grows m geometrically, the total re-seat work over n inserts sums like a geometric series to O(n) — a constant per insert, the growth included.',
            ],
            answer:
              'Fifteen re-seats by k mod 31, once — O(n). Census: 10 of 31 used, 6 lone keys, 4 colliding slots, longest chain still 3 at slot 25; α falls 2.14 → 0.48, the chaining price 3.14 → 1.48. Amortized across the inserts that filled the table, every insert stays O(1) on average.',
          },
          {
            q: 'R11 (7.3). The α arithmetic, the register’s standing form. Given (a) n = 15, m = 7 with chaining, and (b) n = 15, m = 31 with open addressing — compute α, the chaining price 1 + α, and the unsuccessful-search bound 1/(1−α) where it exists; state where the bound refuses to exist and why.',
            solution: [
              'Take (a): $\\alpha = 15/7 \\approx 2.14$ — the chaining price $1 + \\alpha \\approx 3.14$; and the bound $1/(1-\\alpha)$ does not exist here, because $1 - \\alpha$ is negative — the open-addressing prices are void on an over-full table.',
              'So, read that refusal arithmetically: the bound is the reciprocal of the empty share, and on a table with more keys than slots the empty share is negative — the eighth key’s infinite walk is this sign made flesh.',
              'Now, take (b): $\\alpha = 15/31 \\approx 0.48$ — the empty share is $16/31$, so the bound is $1/(1-\\alpha) = 31/16 = 1.9375 \\approx 1.94$.',
              'Check the witnesses on the dial: the linear census 2.0 rides the bound from above (the primary cluster’s excess over the uniform-hashing law); the double census 1.53 stays under it; the chaining companion on the same ledger is $1 + 0.48 \\approx 1.48$.',
              'Hence the method in one line: compute α first, then the discipline’s price — $1 + \\alpha$ for chaining, $1/(1-\\alpha)$ for probing — and the refusal line α < 1 sorts which prices exist at all.',
            ],
            answer:
              '(a) α ≈ 2.14: chaining 3.14; the bound refused — 1 − α is negative, the over-full table’s signature. (b) α ≈ 0.48: the bound 31/16 ≈ 1.94, chaining 1.48. The bound exists exactly while α < 1; the refusal line sorts the disciplines before any price is quoted.',
          },
          {
            q: 'R12 (7.1). Identification and the modulus trap. (a) Place Kiran 47187 under h(k) = k mod 7, showing the arithmetic. (b) Name the chapter’s two hash methods and their constants. (c) State the good-modulus law, and say what a power-of-two modulus would do to the PNRs.',
            solution: [
              'Take (a): $47187 = 7 \\times 6741$ exactly — the division is clean, so $h(47187) = 0$: Kiran rides slot 0, third in the queue behind Bhaskar and Chinmay, the census’s worst-case walk.',
              'So, take (b): the division method, $h(k) = k \\bmod m$ — the chapter’s witnesses m = 7 and m = 31 — and the multiplication method, the fractional multiply with the constant A ≈ 0.618, the golden ratio’s neighbour.',
              'Now, take (c): the good modulus is a prime not close to a power of two — the chapter’s 7 and 31 are the honest witnesses.',
              'Check the trap: a power-of-two modulus keeps only the low bits of the key — with the PNRs, the leading digits would vanish from the hash, and the census would become an accident of whatever the low bits happened to hold.',
              'Hence the register’s two standing forms answered: “given h and k, the slot” — one division with remainder — and “which modulus, and why” — prime, not close to a power of two, so every part of the key does its share of the work.',
            ],
            answer:
              '(a) 47187 = 7 × 6741, so slot 0 — Kiran third in the chain. (b) Division, k mod m (witnesses 7 and 31); multiplication, the fractional multiply with A ≈ 0.618. (c) A prime not close to a power of two — a power-of-two modulus keeps only the low bits, and the PNRs’ leading digits would vanish.',
          },
          {
            q: 'R13 (the doorstep). Chapter 8, named forward. State what the hash answers in one probe that the graph cannot, set the adjacency matrix against the adjacency list with their cell counts, name the two traversals and their law, and state the disjoint-set’s craft.',
            solution: [
              'Take the hash’s specialty: membership — the named PNR found in one probe at α = 0.48, the promise this whole unit priced; a graph answers no named-key question in one step, because its questions are connections, priced by traversal.',
              'So, set the representations: the adjacency matrix reserves a cell for every possible edge — V² cells, the edge test one read, the direct-address instinct one last time; the adjacency list reserves a cell only for each existing edge — V + E cells — and gives up the one-read test to the traversal’s economy.',
              'Now, name the traversals: depth-first search, diving and backing out; breadth-first search, rippling outward in rings — both touch each vertex once and each edge once on the list, which is the law O(V+E).',
              'Check the third structure: the disjoint-set — union-find — answers “same component?” and merges components in near-constant amortized time, the same amortized honesty the rehash taught, at the graph’s own door.',
              'Hence the forward comparison named: the hash’s O(1) membership against the graph’s O(V+E) traversal — two promises about two different question shapes, and the systems that need both keep both.',
            ],
            answer:
              'Hash: membership in one probe; no edges, no connection answers. Matrix: V² cells, the edge test one read; list: V + E cells, the traversal O(V+E) — DFS and BFS both. Union-find: near-constant amortized components. The hash’s O(1) against the graph’s O(V+E): the shelf’s next standing comparison.',
          },
        ],
      },
    ],
  },
]
