import type { Block } from '../../../src/data/library/types'

/* Seat 8.R — “Unit 8 Completion Review”. Part C: the LAST third —
   THE CRAFT CENSUS (the GATE S4 register’s four standing families; the
   eleven-structure cost table figure ds8RCostTableSvg(); the fold — the
   graph’s V + E against the earlier structures’ n; the week plan),
   THE CH.9 DOORSTEP (the synthesis — the structure map with costs read
   as one plate, the craft census at book scale, and the doorstep to
   Algorithms: the sorting families, Dijkstra, Kruskal, the red-black
   tree; Illustration 11), the quiz (pinned key [4, 3, 0, 1, 0]) and the
   exercise census (13 questions across L1/L2/L3 spanning all four
   content seats — at least three drills per seat, every solution a
   worked chain of 4+ connective-led steps) — the solution builders
   ds8RWalkDrillSvg() and ds8RUnionDrillSvg() are defined in part A and
   called here. */

export const blocks8Rc: Block[] = [
  { kind: 'heading', text: 'The craft census — the register and the eleven-structure cost table' },

  {
    kind: 'para',
    text: 'The GATE CSE Section 4 register does not examine this unit as history; it examines it as craft, and the graph’s craft arrives in four standing families. Every one of them is answered by a witness this review has just re-run, which is the point of re-running them: the register’s questions are the witnesses with the names changed. Learn the family, recognise the question, reach for the matching drill — the four families, with the drill that owns each, are the census below.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Degree and edge-count arithmetic — the handshake: given a degree census, the edge count; given the edges, the sum. One line of arithmetic, Σ deg = 2E — the 22 = 2 × 11 drill this review walked as Illustration 3, with the even-sum corollary as the trap-checker.',
      'Representation arithmetic — cells, entries, zeros: the 64 / 22 / 42 census, the 22-entry list, the space price V² against V + 2E — and which representation wins which query: the edge test one cell read against the three-entry walk, the degree the list’s length against the row walk.',
      'BFS/DFS order and level censuses — on a drawn graph, the visit order and the frontier levels from a named start: the order Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan with the census 1 / 3 / 4, and the other discipline’s dive — produced from the disciplines, never from memory.',
      'After-state censuses and the refused union — the components after named unions: the flood’s six merges falling 8 → 2, and the identification of the refusal — Ambavane–Fagane, the track whose ends are already connected, the cycle made visible in the union-find’s own arithmetic.',
    ],
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The register’s favourites, named',
    text: 'Four forms dominate the graph questions the register asks, and all four are censuses. The handshake appears as “the sum of the degrees of a graph with 11 edges” — answered by 2E = 22 without listing a single vertex. The representation census appears as “the adjacency matrix of an 8-vertex graph with 11 edges holds how many non-zero cells” — answered by the symmetric pair, 2 × 11 = 22, with the 42 zeros and the empty diagonal as the follow-up. The levels appear as “the BFS level of a named vertex” — answered by the frontier census: Dhamane sits at level 2, one hop past Bhorgiri, because the queue discovers him when Bhorgiri dequeues. And the after-state appears as “how many components after these unions — and which offered edge changes nothing” — answered by the count line and the refused cycle: two components, and the ring’s closing track, refused. Practise the censuses; the laws will keep themselves.',
  },

  {
    kind: 'para',
    text: 'The second half of the craft census is the book’s one-page ledger of prices, updated for this unit: eleven structures now, everything the book has shipped, each priced on find-or-peek, on insert-or-build, and named with the law behind the price. Read it the way an engineer reads a catalogue: not as a ranking but as a menu whose columns are questions. The structure you want is the one whose cheap column is the verb you actually perform — and the graph’s row is printed at the foot for exactly one reason: it is the row that prices connection, the question every structure above it could receive but none could answer.',
  },

  {
    kind: 'figure',
    caption: 'The cost table — every structure priced: the array (search O(log n) sorted, 4 probes at 15; insert O(n), the ripple), the linked list (search O(n) walking the couplings; the two-write insert), the stack (peek O(1) at the one open end — and DFS’s depth rides it), the queue ring (dequeue O(1) — and BFS’s frontier rides it), the BST (O(h) — 4 balanced, 11 on the spine), the AVL (O(log n) guaranteed — at most 5 hops at 15), the threaded tree (the successor in one hop; inorder O(n), no stack), the B-family (3 node reads at 1,000,000 — the fan-out flattened), the heap (peek O(1); extract-max O(log n) — 2 swaps; build O(n) — 7 against 8), the hash (find O(1) — one probe at α = 0.48, the bound 1.94 above it; insert O(1) amortized — 15 re-seats once), and the graph, this unit’s row in emerald: the edge test O(1) on the matrix against O(deg) on the list — 3 entries for Ambavane; traversal O(V + E) on the list — adjacency, not order, components answered by FIND in α(n).',
    svg: ds8RCostTableSvg(),
  },

  {
    kind: 'para',
    text: 'Read the table row by row and each row is a chapter’s honest confession, with the two oldest rows carrying the graph’s own ancestry. The array confesses that computed addresses and the ripple are one contract. The linked list confesses the mirror — and the adjacency list is that confession re-hired: 22 entries of pointer craft riding the tracks. The stack and the ring confess nothing — their disciplines are their speeds — and 8.3 re-hired both: DFS’s depth rides the stack, BFS’s frontier rides the ring. The BST confesses that order without shape is arrival-order roulette; the AVL confesses the price of the guarantee; the threaded tree confesses the waste it recycled; the B-family confesses the medium it serves; the heap confesses that its find is not a search at all; the hash confesses the narrowest promise of all — membership, one probe, no order, no extremes. And the graph’s row — the newest — confesses the widest content and the loosest prices: adjacency, not order; the edge test one cell read on the matrix or a degree-walk on the list; the traversals O(V + E); and the union-find standing beside it, answering components in α(n). No other row keeps a relation — that is the row’s whole point.',
  },

  {
    kind: 'para',
    text: 'One fold before the doorstep, because the graph changes the book’s arithmetic in a way the cost table’s rows only hint at. Every earlier structure priced its work in one dial, n: the array’s log n, the list’s n, the trees’ log n, the heap’s log n, the hash’s 1. The graph carries two dials, V and E, and prices its walks at O(V + E) — 8 + 11 on the maintenance map — because its work is two-knit: every station visited once, every track touched once. The two dials are not independent: on a sparse network E rides near V and the graph behaves like the linear structures; on a dense network E rides near V² and even the traversal inherits the matrix’s fixed bill. That is why the representation choice stands at the door of every graph algorithm: the list’s economy is the O(V + E) family’s ticket to ride, and the sparse maintenance map — 11 tracks on 28 possible pairs — is exactly the network that ticket was printed for.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Today, warm: take the five-item quiz below, then re-run the degree census and the two walk orders from memory — cover the ledger tables and recite all three before you check a single line.',
      'In three days, cold: work the exercise census below as a self-test — write every order, every count and every verdict down before reading any solution, and tag each miss with the seat that owns it; a seat missed twice is a seat to reopen.',
      'In a week, re-drill only the procedures: a fresh BFS ledger from Ambavane and a fresh union walk over the flood’s survivors — the register takes exactly these two first, and the drill plates hang beneath R11 and R8 below.',
    ],
  },

  { kind: 'heading', text: 'The doorstep to chapter 9 — the synthesis' },

  {
    kind: 'para',
    text: 'Stand on the doorstep and look back at the whole book, because chapter 9 is the fold and the fold needs every plank. The foundations: the complexity contract of chapter 1, the array’s contiguity, the linked list’s pointers, the two disciplined ends of chapter 4. The refined structures: the search trees’ order — from the BST’s arrival-order roulette to the AVL’s guaranteed logarithm, the threaded tree’s recycled nulls and the B-family’s disk-shaped fan-out. The two specialisms: the heap’s priority — the extreme in one read — and the hash’s address — the named key in one probe, honestly priced in α. And now the connectivity pair: the graph’s adjacency and the union-find’s components. Eight planks, one book, and each plank exists because the plank before it could not answer a question — which is the same dependency audit the concept map ran on this unit alone, now run on the whole shelf.',
  },

  {
    kind: 'para',
    text: 'The synthesis chapter’s first plate is this review’s cost table read as one map, and the reading is a set of questions, not a ranking. Where is the named key found in one step? — the hash, at α = 0.48, or the direct address the hash inherited. Where is the extreme found in one read? — the heap’s root. Where is the successor found in one hop? — the threaded tree. Where is the ordered walk found? — the trees, at log n a hop. Where is the connection found? — the graph’s two representations and its two walks, O(V + E), with the union-find answering the component question in α(n). And where is the answer to “which structure should I reach for?” — nowhere in the table, because the table prices and the workload chooses: the verb you perform is the row you hire. That reading — every structure on one plate, every price named, every question owned — is the synthesis the next chapter opens with.',
  },

  {
    kind: 'para',
    text: 'The synthesis chapter’s second plate is the craft census at book scale, and it is this unit’s register run over nine chapters of witnesses. The order censuses: the array’s probe counts, the trees’ inorder walks, now the graph’s BFS and DFS orders. The representation arithmetic: the array’s cell counts, the trees’ node counts, now the matrix’s 64 / 22 / 42 against the list’s 22. The after-state censuses: the heap’s array after the sifts, the hash’s table after the rehash, now the union-find’s components after the flood. The families repeat across the structures because the register’s questions repeat: count the cells, walk the order, name the after-state, price the query. A reader who can run this unit’s four families can run the book’s — the traces are the same craft with the names changed, and the gate-exam register knows it even when the syllabus labels hide it.',
  },

  {
    kind: 'para',
    text: 'And the far door — the one past chapter 9 — is the Algorithms book, and the families waiting there are the structures’ passengers, named forward and never duplicated here. The sorting families ride the array and the heap — the heapsort is the heap’s own sift re-hired as a sort. Dijkstra’s shortest path rides the priority queue — the lesson the heap taught at 6.3, now pointed at a graph’s weights. Kruskal’s minimum spanning tree rides this unit’s union-find — the refused ring track its standing picture, every refused union a cycle the spanning tree declines to buy. The red-black tree stands past the AVL as the balanced family’s industrial name. And the graph traversals this unit walked — BFS and DFS at O(V + E) — are the engine under the reachability questions those families begin with. The structures are the track; the algorithms are the trains; the synthesis chapter is the platform where the timetable is printed.',
  },

  {
    kind: 'example',
    title: 'Illustration 11. The doorstep — the synthesis in numbers',
    steps: [
      'Take the graph’s own census one last time: 8 stations, 11 tracks, the handshake 22 = 2 × 11, the ring of five, one component before the flood.',
      'So, set the two dials against the book’s one: the earlier structures priced their work in n — log n walks, one-probe finds — while the graph prices its walks at V + E = 8 + 11 = 19, two dials, because the work is two-knit: every station once, every track once.',
      'Now, read the plate: eleven structures priced — the array, the list, the stack, the queue ring, the BST, the AVL, the threaded tree, the B-family, the heap, the hash, the graph — with the union-find’s α(n) standing beside the graph’s row as the connectivity craft.',
      'Check the craft census at book scale: order censuses (the walks), representation arithmetic (the cells), after-state censuses (the components after the unions) — the same families the register has drilled since chapter 2, now run on the network.',
      'Hence the doorstep in one line: every structure on one plate, every price named, every family forward — the sorting families, Dijkstra on the priority queue, Kruskal on the union-find, the red-black tree past the AVL — and chapter 9 folds the book the way this review folded the unit.',
    ],
    answer: 'The synthesis in one line: eleven structures priced, the graph’s V + E (19 on the map) against the earlier structures’ n — two dials against one — and the families forward: sorting on the array, Dijkstra on the priority queue, Kruskal on the union-find, the red-black tree past the AVL.',
  },

  {
    kind: 'para',
    text: 'That is the unit, complete: a network that dropped the tree’s law, stored twice and priced honestly, walked by a queue and a stack at O(V + E), and answered in its flood’s hour by six merges and one refusal — the cycle refusing itself at the moment the monsoon needed the truth. The Mathematics shelf owns the theory; the Algorithms book owns the families; the register owns the censuses; and you own the recitals — the degree census, the two orders, the union ledger, the after-state — until they answer before you think. The review’s last act is below: five questions to check yourself against, and thirteen drills — the census — to take cold. The valley’s network is connected; go prove it.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The engine audits the maintenance map before the monsoon. Recite the degree census and the handshake it sums to.',
        options: [
          'Ambavane 3, Bhorgiri 3, Cheladi 2, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 2, Hadshi 3 — the sum 23, an odd total the handshake itself forbids.',
          'Six stations of degree 3 and two of degree 2, and the sum is 20 = 2 × 10, so the map carries ten tracks.',
          'Every station has degree 3 except Hadshi alone — the sum 25 = 2 × 12 plus one open end left over.',
          'Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 — the sum 24 = 2 × 12: twelve tracks on eight stations.',
          'Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 — the sum 22 = 2 × 11, every track counted at both its ends.',
        ],
        answer: 4,
        explain:
          'The census is pinned: Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 — and 3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2 × 11, the handshake, every track contributing one stub at each of its two ends — option 4. Option 0 swaps the two degree-2 stations (Bhorgiri and Hadshi are the 2s) and then reports an odd sum — the handshake law Σ deg = 2E makes every degree sum even, so 23 is impossible on any graph. Option 1 starts honestly (six 3s and two 2s) but sums wrong: 6 × 3 + 2 × 2 = 22, not 20 — and the map carries 11 tracks, not 10. Option 2 misplaces the exceptions — two stations have degree 2, Bhorgiri and Hadshi, not one — and “25 = 2 × 12 plus one open end” is not arithmetic the handshake permits: no open ends exist in a degree census, because every track-end is someone’s degree. Option 3 recites the census correctly and then sums it wrong: the eight degrees total 22 = 2 × 11, so eleven tracks, never twelve.',
      },
      {
        q: 'The map goes into an 8 × 8 adjacency matrix. Recite the cell census and name the query the matrix wins.',
        options: [
          '64 cells, 22 non-zero, 42 zero — and the diagonal carries the eight self-tracks, one per station.',
          '64 cells, 11 non-zero, 53 zero — one cell per track, the honest one-track-one-cell storage.',
          '56 cells in all — 22 non-zero and 34 zero — the diagonal trimmed away to save space.',
          '64 cells, 22 non-zero (2 × 11, the symmetric pairs), 42 zero, the diagonal empty — no self-tracks; and the edge test is one cell read, O(1).',
          '64 cells, 22 non-zero, 42 zero — and the matrix wins the degree query too, answering Ambavane’s degree in one read.',
        ],
        answer: 3,
        explain:
          'The census: 8 × 8 = 64 cells; each of the 11 tracks writes two cells — (u, v) and (v, u), the symmetric pair, because an undirected track belongs to both orderings — so 22 non-zero; 64 − 22 = 42 zero; and the 8 diagonal cells are empty because no track joins a station to itself. The query the matrix wins is the edge test: “is there a track Ambavane–Fagane?” is answered by reading the one cell (Ambavane, Fagane), O(1) — option 3. Option 0 keeps the counts and then contradicts them: the diagonal is empty by law, no self-tracks exist, and 22 non-zero cells leave no room for eight diagonal self-tracks anyway. Option 1 forgets the symmetry — one track writes both cells of its pair, so the non-zero count is 2 × 11 = 22, never 11. Option 2 invents a trimmed matrix: the storage is the full V² = 64 cells, and that fixed bill is exactly the space price the seat priced. Option 4 hands the matrix the degree query it loses: the degree is a row walk — 8 cells scanned for 3 hits, O(V) — while the list answers with its length in O(1); the matrix wins membership, not the census.',
      },
      {
        q: 'The parcels inspector walks breadth-first from Ambavane. Recite the visit order and the frontier levels.',
        options: [
          'Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — level 0: Ambavane; level 1: Bhorgiri, Cheladi, Fagane; level 2: Dhamane, Ekveera, Ghodegoan, Hadshi — the whole network within two hops.',
          'Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — the deepest first, with level 1 holding four stations.',
          'Ambavane, Cheladi, Fagane, Bhorgiri, Dhamane, Ekveera, Hadshi, Ghodegoan — the neighbours taken alphabetically inside each level.',
          'Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — but level 1 holds four stations and level 2 holds three.',
          'Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi — the stations in map order, one new level per station.',
        ],
        answer: 0,
        explain:
          'The queue’s discipline: Ambavane starts at level 0; her adjacency list [Bhorgiri, Cheladi, Fagane] fills level 1 in stored order; the level-2 discoveries are Dhamane (from Bhorgiri), Ekveera and Hadshi (from Cheladi), Ghodegoan (from Fagane) — so the visit order is Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan with the frontier census 1 / 3 / 4, the whole network within two hops — option 0. Option 1 recites the DFS order — the stack’s dive, the deepest first — and then miscounts its own levels: level 1 holds exactly three stations, and a four-station level 1 would make the census 1 / 4 / 3, which the queue never produced here. Option 2 keeps the level memberships but scrambles the order inside them: the queue visits in the adjacency lists’ stored order — Bhorgiri, Cheladi, Fagane from Ambavane’s list — not alphabetically. Option 3 gets the order right and then breaks the census arithmetic: 1 + 4 + 3 = 8, but the frontier census is 1 / 3 / 4 — level 1 holds exactly Bhorgiri, Cheladi and Fagane, and Dhamane waits at level 2. Option 4 invents a map-order walk with eight levels — BFS visits by the queue’s discipline, never by the drawing’s layout, and eight levels would mean a path, not a network carrying a ring.',
      },
      {
        q: 'The inspector then walks depth-first from Ambavane. Recite the visit order and name the discipline behind it.',
        options: [
          'Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — the queue’s frontier discipline, the levels rippling outward.',
          'Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — the stack’s discipline: the deepest unvisited offer first, one dive then seven back-outs, ch.5’s recursion at work on the graph.',
          'Ambavane, Bhorgiri, Dhamane, Ghodegoan, Hadshi, Cheladi, Ekveera, Fagane — the stack’s discipline, with the back-out taken before the dive continues.',
          'Ambavane, Cheladi, Ekveera, Fagane, Ghodegoan, Hadshi, Bhorgiri, Dhamane — the deepest first, walking the ring around to the spurs.',
          'Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — but the discipline is the queue’s, the frontier rippling level by level.',
        ],
        answer: 1,
        explain:
          'The depth-first walk follows the first unvisited offer at every station: Ambavane’s list offers Bhorgiri; Bhorgiri’s offers Dhamane; Dhamane’s offers Ekveera; Ekveera’s offers Cheladi; Cheladi’s offers Hadshi; Hadshi’s offers Ghodegoan; Ghodegoan’s offers Fagane — one straight dive, Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane, then seven back-outs — the stack’s discipline, ch.5’s recursive go at work on the graph — option 1. Option 0 hands back the BFS order under the DFS name; the two disciplines produce different orders on this network, which is the whole point of the comparison. Option 2 dives correctly through Dhamane and then re-orders his neighbourhood: Dhamane’s stored list offers Ekveera before Ghodegoan, so the dive goes A → B → D → E, and depth-first does not leave a station’s neighbourhood until everything reachable through it is visited — the back-outs come after the dive, not between its hops. Option 3 starts along the ring, but Ambavane’s list offers Bhorgiri first, not Cheladi — and a walk that names its own discipline “around the ring” is reciting the cycle witness, not the traversal. Option 4 recites the correct order and then names the wrong discipline: the queue’s ripple produces the level census 1 / 3 / 4 and the other order; this order’s one deep chain with back-outs is the stack’s signature.',
      },
      {
        q: 'The monsoon severs four cross-zone tracks. Name the survivors’ census, the union-find’s verdict over them, and the after-state.',
        options: [
          'Seven tracks survive; the union-find runs six merging unions and refuses one — Ambavane–Fagane, the ring’s closing track, both ends already connected; the after-state is two components: the East pair [Dhamane, Ekveera] and the six-station West+North.',
          'Seven tracks survive; the union-find runs seven merging unions — no refusals — and the network stays one component.',
          'Seven tracks survive; the union-find refuses two — Ambavane–Fagane and Cheladi–Hadshi, both ring tracks — leaving three components.',
          'Six tracks survive; six merging unions leave two components — the East pair and a five-station West.',
          'Seven tracks survive; the refused union is Dhamane–Ekveera — the East pair’s own track — so the after-state is one component.',
        ],
        answer: 0,
        explain:
          'The flood severs Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane and Dhamane–Ghodegoan, leaving seven survivors; over them the union-find merges six times — the component count falls 8 → 2 — and refuses the seventh offer, Fagane–Ambavane, because after the ring’s four other tracks and the west spur have merged, both of its ends already sit in the six-station West+North set; the after-state is two components — the East pair [Dhamane, Ekveera] isolated, the six-station West+North [Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi] still one — option 0. Option 1 forgets the refusal: Ambavane–Fagane is offered to a union-find whose two ends are already connected — the cycle’s redundancy — and seven merging unions would land the count at 1, contradicting the East pair’s isolation. Option 2 refuses a load-bearing track: Cheladi–Hadshi is one of the ring’s four merging tracks, and refusing it would split the West+North further — a three-component census the ledger never showed; only the closing track is refused, because only its ends are already connected. Option 3 miscounts the survivors — seven, not six: the ring’s five plus Ambavane–Bhorgiri and Dhamane–Ekveera — and then understates the West, which holds six stations, not five. Option 4 refuses the very track that builds the East pair: Dhamane–Ekveera is a merging union — the only survivor inside the East zone — and refusing it would leave two East singletons and a three-component after-state, not one.',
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
            q: 'R1 (8.1). The census, cold. Recite the degree census of the maintenance map, compute its sum, and state the law the sum obeys — then name the two stations whose degree is 2 and the tracks that give them it.',
            solution: [
              'Take the map’s eight stations in census order: Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi.',
              'So, recite the degrees: Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 — six stations of degree 3, two of degree 2.',
              'Now, sum them: $3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22$, and the handshake says the sum is $2E = 2 \\times 11 = 22$ — every track counted at both its ends.',
              'Check the two degree-2 stations: Bhorgiri hangs off the west with Ambavane–Bhorgiri and Bhorgiri–Dhamane; Hadshi rides the ring with Cheladi–Hadshi and Hadshi–Ghodegoan — the ring passes through her without adding a third track.',
              'Hence the corollary: the number of odd-degree stations is even — six, at degree 3 — and any degree census an examiner hands you must sum to an even number: the fastest self-check in the register.',
            ],
            answer: 'Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 — sum 22 = 2 × 11. The degree-2 stations: Bhorgiri (to Ambavane and Dhamane) and Hadshi (to Cheladi and Ghodegoan). Six odd-degree stations — an even count, as the handshake demands.',
          },
          {
            q: 'R2 (8.2). The matrix, cold. The maintenance map is stored in an 8 × 8 adjacency matrix — recite the cell census (cells, non-zero, zero), state the law of the diagonal, and explain why the non-zero count is 22 and not 11.',
            solution: [
              'Take the shape: 8 stations index the rows and the columns, so the grid is $8 \\times 8 = 64$ cells.',
              'So, write one track: Ambavane–Cheladi fills cell (Ambavane, Cheladi) and cell (Cheladi, Ambavane) — the undirected track writes its symmetric pair.',
              'Now, count: 11 tracks × 2 symmetric cells = 22 non-zero, and $64 - 22 = 42$ zero.',
              'Check the diagonal: the 8 cells (Ambavane, Ambavane) through (Hadshi, Hadshi) are empty — no self-tracks on this railway — so the diagonal is zero by law, not by weather.',
              'Hence the census: 64 cells, 22 non-zero, 42 zero, the diagonal empty — and the fixed bill V² = 64 whatever the tracks, the space price the list refuses to pay.',
            ],
            answer: '64 cells; 22 non-zero (2 × 11 symmetric pairs); 42 zero; the diagonal empty — no self-tracks. The non-zero count doubles the tracks because an undirected edge writes both (u, v) and (v, u).',
          },
          {
            q: 'R3 (8.3). The BFS walk, cold. From Ambavane, recite the breadth-first visit order and the frontier levels — then state each station’s level and the census of the frontier.',
            solution: [
              'Take the start: Ambavane, level 0, the queue’s only resident.',
              'So, fill level 1 from Ambavane’s adjacency list [Bhorgiri, Cheladi, Fagane] — the queue now holds the three of them in stored order.',
              'Now, fill level 2 as the level-1 stations dequeue: Bhorgiri’s list finds Dhamane; Cheladi’s finds Ekveera and Hadshi; Fagane’s finds Ghodegoan — four stations, all within two hops.',
              'Check the visit order: the discovery order is Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — and the FIFO queue preserves it as the visit order, every station dequeued once.',
              'Hence the frontier census: level 0 holds 1, level 1 holds 3, level 2 holds 4 — the census 1 / 3 / 4, and 1 + 3 + 4 = 8: every station reached, the whole network within two hops of Ambavane.',
            ],
            answer: 'BFS from Ambavane: Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan. Levels: 0 — Ambavane; 1 — Bhorgiri, Cheladi, Fagane; 2 — Dhamane, Ekveera, Ghodegoan, Hadshi. The frontier census 1 / 3 / 4; the whole network within two hops.',
          },
          {
            q: 'R4 (8.4). The flood, cold. Name the four cross-zone tracks the monsoon severs, count the survivors, and list the seven surviving tracks — then state the question the flood forces.',
            solution: [
              'Take the map’s eleven tracks and read the flood’s list: the four severed cross-zone tracks are Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane and Dhamane–Ghodegoan — every one of them joining the East zone to the West+North.',
              'So, count the survivors: $11 - 4 = 7$ — and name them: the ring’s five (Ambavane–Cheladi, Cheladi–Hadshi, Hadshi–Ghodegoan, Ghodegoan–Fagane, Fagane–Ambavane) plus Ambavane–Bhorgiri and Dhamane–Ekveera.',
              'Now, sort the survivors by zone: six live inside the West+North (the ring’s five plus the spur Ambavane–Bhorgiri); exactly one — Dhamane–Ekveera — lives inside the East.',
              'Check the arithmetic of the cut: every track leaving the East is gone, so the East pair hangs on its one inside track — and the West+North keeps the ring plus its spur.',
              'Hence the forced question: can the parcels still reach Ambavane? — a connectivity question the drawing cannot answer at a glance, and the union-find’s to answer: are Dhamane and Ambavane in the same component?',
            ],
            answer: 'Severed: Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane, Dhamane–Ghodegoan — all four cross-zone. Survivors: 7 — the ring’s five tracks plus Ambavane–Bhorgiri (West+North) and Dhamane–Ekveera (East). The forced question: is Dhamane still connected to Ambavane?',
          },
          {
            q: 'R5 (8.1). The cycle witness, cold. Walk the ring of five hop by hop, then set the graph’s 11 edges on 8 stations against the tree law n − 1 — and say what the four extra edges buy.',
            solution: [
              'Take the ring in its walked order: Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → back to Ambavane.',
              'So, walk the hops: Ambavane–Cheladi, Cheladi–Hadshi, Hadshi–Ghodegoan, Ghodegoan–Fagane, Fagane–Ambavane — five tracks, every station entered once and left once, the loop closed.',
              'Now, the tree law: a tree on 8 nodes carries exactly $n - 1 = 7$ edges — the graph carries 11, four beyond the law.',
              'Check what the extras buy: with 7 edges on 8 stations the map would be a spanning tree — every station reachable, exactly one path between any two; the four extra edges close cycles, and the ring of five is the standing witness — the second path from Ambavane to Cheladi, the long way around.',
              'Hence the honesty: ch.5’s tree was the first branching structure under the law n − 1; the graph drops the law — one parent replaced by any adjacency — and the dropped law is exactly why the union-find will later refuse a track as redundant.',
            ],
            answer: 'The ring: Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane — five tracks closing the loop. The tree law would allow n − 1 = 7 edges on 8 stations; the map carries 11 — four extra, closing cycles: the ring of five is the standing witness of the freedom.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'R6 (8.2). The list, cold. Recite the eight adjacency lists, total their entries, and set the space price against the matrix — then state the dense counter-case honestly.',
            solution: [
              'Take the lists in census order: Ambavane [Bhorgiri, Cheladi, Fagane]; Bhorgiri [Ambavane, Dhamane]; Cheladi [Ambavane, Ekveera, Hadshi]; Dhamane [Bhorgiri, Ekveera, Ghodegoan]; Ekveera [Cheladi, Dhamane, Fagane]; Fagane [Ambavane, Ekveera, Ghodegoan]; Ghodegoan [Dhamane, Fagane, Hadshi]; Hadshi [Cheladi, Ghodegoan].',
              'So, total the entries: $3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2E$ — the handshake again, in storage: every track appears in exactly two lists, once at each end.',
              'Now, price the space: the list pays V + 2E = 8 heads + 22 entries = 30 units against the matrix’s fixed V² = 64 cells — the sparse census 22 entries against 64, and the list wins it.',
              'Check the dense counter-case: if every pair were tracked — 28 tracks on 8 stations — the matrix’s 64 cells would carry 56 non-zero with only the 8 diagonal idle, honest structure rather than waste, while the list would carry 2E = 56 entries plus its heads and lose the lead.',
              'Hence the rule the register quotes: sparse networks ride the list, dense networks can afford the matrix — and the maintenance map, 11 tracks on 28 possible pairs, is sparse, so the list is its storage.',
            ],
            answer: 'The lists total 22 entries = 2E. Space: the list V + 2E = 8 + 22 = 30 against the matrix’s 64 — the list wins the sparse census. Dense case: 28 tracks would fill 56 of 64 cells honestly and the list’s 56 entries would close the gap. The map is sparse: the list.',
          },
          {
            q: 'R7 (8.3). The DFS walk, cold. From Ambavane, recite the depth-first visit order vertex by vertex — name the one long dive and the back-outs — then state the discipline and the cost.',
            solution: [
              'Take the start: Ambavane’s list [Bhorgiri, Cheladi, Fagane] offers Bhorgiri first — the walk dives without a glance at the other two.',
              'So, follow the dive: Bhorgiri’s [Ambavane, Dhamane] offers Dhamane; Dhamane’s [Bhorgiri, Ekveera, Ghodegoan] offers Ekveera; Ekveera’s [Cheladi, Dhamane, Fagane] offers Cheladi; Cheladi’s [Ambavane, Ekveera, Hadshi] offers Hadshi; Hadshi’s [Cheladi, Ghodegoan] offers Ghodegoan; Ghodegoan’s [Dhamane, Fagane, Hadshi] offers Fagane — the dive closes at Fagane.',
              'Now, the back-outs: Fagane’s list is exhausted, so return; Ghodegoan’s remaining offers are visited, return; and so on back through Hadshi, Cheladi, Ekveera, Dhamane and Bhorgiri — seven returns, each frame finding nothing new, until Ambavane’s own remaining offers are visited and the walk closes.',
              'Check the order: Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — all 8 stations, one dive through all of them to recursion depth 8, then seven back-outs.',
              'Hence the discipline and the cost: the stack’s — ch.5’s recursion at work on the graph, the deepest unvisited offer first — and the cost O(V + E): every station visited once, every track touched once on the list.',
            ],
            answer: 'DFS from Ambavane: Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — one dive through all eight stations to depth 8, then seven back-outs. The stack’s discipline, ch.5’s recursion; the cost O(V + E).',
          },
          {
            q: 'R8 (8.4). The union ledger, cold. Over the flood’s seven surviving tracks, walk the union-find union by union — the ring’s four first, then Ambavane–Bhorgiri, then Dhamane–Ekveera, then the ring’s closing track — and give the component count after each verdict.',
            solution: [
              'Take the survivors in the offered order: Ambavane–Cheladi, Cheladi–Hadshi, Hadshi–Ghodegoan, Ghodegoan–Fagane (the ring’s four), then Ambavane–Bhorgiri, then Dhamane–Ekveera, then Fagane–Ambavane (the ring’s closing track).',
              'So, walk the ring’s four: each FIND reads two different roots and each UNION merges — the component count falls 8 → 7 → 6 → 5 → 4, and after the fourth merge the ring’s five stations sit in one set built from four tracks.',
              'Now, the two zone-merges: Ambavane–Bhorgiri merges the west spur into the ring set — 4 → 3, the six-station West+North — and Dhamane–Ekveera merges the East pair — 3 → 2.',
              'Check the refused union: Fagane–Ambavane — FIND(Fagane) and FIND(Ambavane) return the same root, both ends already connected by the ring’s other four tracks — so the union is REFUSED and the count holds at 2: the cycle from 8.1 refusing itself as the union-find meets it.',
              'Hence the ledger’s last line: six merging unions, one refused, two components — and the craft that keeps every FIND near-constant: path compression with union by rank, the amortized bound α(n).',
            ],
            answer: '8 → 7 → 6 → 5 → 4 over the ring’s four tracks; 4 → 3 at Ambavane–Bhorgiri; 3 → 2 at Dhamane–Ekveera; Fagane–Ambavane REFUSED — same root, the ring’s closing track redundant. Six merges, one refusal, two components.',
            figures: [
              {
                caption: 'The fresh union drill plate for this solution: the flood’s seven surviving tracks walked as a union-find ledger. The ring’s four tracks merge first — the component count falls 8 → 7 → 6 → 5 → 4, the ring’s five stations one set after four merges; Ambavane–Bhorgiri merges the west spur — 4 → 3; Dhamane–Ekveera merges the East pair — 3 → 2; and Fagane–Ambavane, the ring’s closing track, is REFUSED — FIND reads one root, both ends already connected, the count holds at 2. The after-state strip names the two components: the East pair [Dhamane, Ekveera] isolated, the six-station West+North still one.',
                svg: ds8RUnionDrillSvg(),
              },
            ],
          },
          {
            q: 'R9 (8.2). The queries, cold. Price the edge query “is there a track Ambavane–Fagane?” and the degree query “what is Ambavane’s degree?” on both representations — and state which representation wins which.',
            solution: [
              'Take the edge query on the matrix: read the one cell (Ambavane, Fagane) — occupied — one cell read, O(1).',
              'So, the same query on the list: walk Ambavane’s list [Bhorgiri, Cheladi, Fagane] — three entries read before the answer — O(deg), and deg is 3 for Ambavane.',
              'Now, the degree query on the matrix: there is no shortcut — the matrix must walk Ambavane’s whole row, 8 cells scanned for 3 hits, O(V).',
              'Check the degree query on the list: the length IS the degree — once the head is in hand, the count is 3 in O(1).',
              'Hence the split verdict the choice table records: the matrix wins the edge test (one cell read against the three-entry walk), the list wins the degree query (the length against the row walk) — and the register’s standing question is which query your workload actually performs.',
            ],
            answer: 'Edge test: matrix O(1) — one cell read; list O(deg) — 3 entries for Ambavane. Degree: matrix O(V) — the 8-cell row walk with 3 hits; list O(1) — the length. The matrix wins membership; the list wins the census.',
          },
          {
            q: 'R10 (8.1). The one-component census, cold. Before the flood, run the union-find over all eleven tracks: how many unions merge, how many are refused, and why does the count land at exactly one component?',
            solution: [
              'Take the arithmetic first: 8 stations begin as 8 singleton components; every merging union reduces the count by exactly 1, and the count lands at 1 — so the merging unions number exactly 7.',
              'So, account for the tracks: 11 tracks offered, 7 merged — the count 8 → 1 — which leaves $11 - 7 = 4$ refused.',
              'Now, name the refused kind: each refusal is a track whose two ends are already connected — a cycle closing — and the map’s four edges beyond the tree law’s 7 built exactly those cycles.',
              'Check against the tree law: 7 merging unions join 8 stations — a spanning tree in the making — and the other 4 tracks are the cycles’ redundancy, refused as already-connected.',
              'Hence the census: one component, 7 merging unions, 4 refused — the whole network connected, and the four refusals are the graph’s freedom over n − 1 = 7 made visible in the union-find’s own arithmetic.',
            ],
            answer: '7 merging unions (8 → 1) and 4 refused — every refusal a cycle closing. The count lands at one component: the whole network is connected, and the 4 refusals are the graph’s freedom over the tree law n − 1 = 7.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'R11 (8.3). The two orders side by side, cold. Cover the plate, recite both orders from Ambavane, then explain — from the disciplines, not from memory — why BFS visits Ekveera sixth while DFS visits her fourth, and why both walks reach all eight stations.',
            solution: [
              'Take the plate covered and recite: BFS — Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan; DFS — Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane.',
              'So, place Ekveera in BFS: she is discovered when Cheladi — a level-1 station — dequeues, and the queue already holds Dhamane ahead of her, discovered when Bhorgiri dequeued — so she is visited sixth, after Dhamane, exactly as the FIFO discipline orders the discoveries.',
              'Now, place Ekveera in DFS: she is visited fourth — the dive goes Ambavane → Bhorgiri → Dhamane → Ekveera because depth-first follows the first unvisited offer immediately: Bhorgiri’s list offers Dhamane, Dhamane’s offers Ekveera — three hops deep before any backtrack.',
              'Check the reachability honesty: both orders list exactly the eight stations of Ambavane’s component — the two walks are two disciplines over one reachability — and on this map the whole network is that one component, so both visits close at 8.',
              'Hence the costs agree too: every station dequeued or dived once, every track touched once — both walks O(V + E) — and the register’s standing form is exactly this: given the drawing, produce the two orders and the levels, from the disciplines.',
            ],
            answer: 'BFS: Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan (Ekveera sixth — she enqueues when Cheladi dequeues, behind Dhamane). DFS: Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane (Ekveera fourth — the dive follows the first offer: Bhorgiri, then Dhamane, then Ekveera). Both reach all 8 — one component, two disciplines, both O(V + E).',
            figures: [
              {
                caption: 'The fresh walk drill plate for this solution: the two traversal orders ledgered. Above, the BFS walk — eight cells in visit order Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan, each with its visit badge and its level chip: level 0 for Ambavane, level 1 for Bhorgiri, Cheladi and Fagane, level 2 for the other four — the frontier census 1 / 3 / 4. Below, the DFS walk — Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane, each with its visit badge and its recursion-depth chip, depth 1 through depth 8: one dive through all eight stations, then seven back-outs.',
                svg: ds8RWalkDrillSvg(),
              },
            ],
          },
          {
            q: 'R12 (8.4). The after-state and the craft, cold. After the flood’s six merging unions: name the two components and their members, answer the parcels’ question, and state the craft that prices every FIND and UNION — including the bound and what “effectively constant” honestly means.',
            solution: [
              'Take the two sets the six merges built: the six-station West+North — Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi — and the East pair — Dhamane, Ekveera.',
              'So, verify the East’s isolation: all four tracks leaving the East zone are on the severed list — Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane, Dhamane–Ghodegoan — and the zone’s only survivor, Dhamane–Ekveera, stays inside: the East pair is an island.',
              'Now, answer the parcels’ question: from any West+North station the parcels still reach Ambavane; from Dhamane or Ekveera they do not — and the answer came from FIND, not from a walk.',
              'Check the craft: FIND with path compression — the walked path re-pointed at the root, so the next FIND along the same lane rides one hop — and UNION by rank — the shorter tree hung under the taller’s root — price every operation at the amortized bound α(n), the inverse Ackermann.',
              'Hence the honesty: α(n) is not a constant — it is a function that grows so slowly it stays under 5 for any addressable n, and “effectively constant” means exactly that; the proof is not needed here, and the register accepts the bound as named.',
            ],
            answer: 'Two components: the West+North six [Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi] and the East pair [Dhamane, Ekveera]. Parcels reach Ambavane from the West+North, not from the East. The craft: path compression with union by rank, the amortized bound α(n) — effectively constant for any addressable n.',
          },
          {
            q: 'R13 (the doorstep). The synthesis, named forward. Set the graph’s V + E against the earlier structures’ n, place all eleven structures on one plate with their prices, and name the families that ride them into the Algorithms book.',
            solution: [
              'Take the graph’s arithmetic: its work is priced in V + E — 8 + 11 = 19 units of traversal on the maintenance map — because the work is two-knit: every station visited once, every track touched once.',
              'So, set it against the book’s earlier prices: the array’s log n, the list’s n, the trees’ log n, the heap’s log n, the hash’s 1 — all functions of one size dial; the graph carries two, and on a sparse map E rides near V while on a dense map E rides near V² — the representation choice follows.',
              'Now, read the plate: the array (O(log n) sorted search, O(n) insert), the list (the O(n) walk, the two-write insert), the stack and the queue (O(1) at their ends), the BST (O(h)), the AVL (log n guaranteed), the threaded tree (the successor one hop), the B-family (3 reads at a million), the heap (peek O(1), extract O(log n)), the hash (one probe at α = 0.48), the graph (edge test O(1) on the matrix, traversal O(V + E) on the list) — with the union-find standing beside the graph’s row at α(n).',
              'Check the families waiting over the doorstep: the sorting families ride the array and the heap; Dijkstra rides the priority queue the heap gave — the lesson met at 6.3; Kruskal’s minimum spanning tree rides this unit’s union-find, the refused ring track its standing picture; the red-black tree stands past the AVL as the balanced family’s next name.',
              'Hence the fold: every structure on one plate, every price named, every family forward — and chapter 9’s synthesis is exactly this plate read as one map.',
            ],
            answer: 'The graph: V + E (19 on the map) against the earlier structures’ n — two dials against one. Eleven structures priced: array, list, stack, queue, BST, AVL, threaded, B-family, heap, hash, graph — with the union-find at α(n). Forward: the sorting families, Dijkstra on the priority queue, Kruskal on the union-find, the red-black tree past the AVL.',
          },
        ],
      },
    ],
  },
]
