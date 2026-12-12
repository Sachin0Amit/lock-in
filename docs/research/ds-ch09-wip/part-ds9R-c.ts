import type { Block } from '../../../src/data/library/types'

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
    text: 'The book census re-priced the structures; the craft census re-names the hand-work that runs them, and at book scale the census is startlingly short. Twelve trace families, eight chapters of origin, one railway — that is the entire craft the book drilled, from the first halving walk of chapter 1 to the union ledger of chapter 8. The review’s job per the fresh drills law is the census, not the re-walk: name each family, pin its chapter of origin, recite its flagship witness cold, and point at the home chapter’s exercises that own the walk itself. A reader who can run the twelve families can run any question the register asks, because the register’s questions are the families with the names changed — a truth the GATE syllabus labels hide and the implementation sets honour.',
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
    text: 'The fresh drills law holds at book scale exactly as it held at chapter scale: the census names the family, and the re-walk stays with the home chapter’s exercises. What the review adds is the schedule — the four-week revision ladder that owns the families in the book’s dependency order — and the two examinations that will ask them. The GATE traces are the multiple-choice face: recognition under a clock, five options, the family recognised by its signature move. The university implementation sets are the laboratory face: construction at a bench, the ring built and fenced, the rebalance coded, the flood run. Both ride the same census — twelve families, every number a shipped witness — and neither face invents a number the other has not pinned. The register’s standing synthesis question sits above them both: given the workload, name the structure — the choice table of 9.1 printed as an examination family, the book’s whole map compressed into one question form.',
  },

  {
    kind: 'table',
    caption: 'The week plan — the four-week revision ladder, re-cited at the book’s close. Each week one pass, two drills, one re-pricing; week 4 runs the whole map at once.',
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
    text: 'Four forms dominate the synthesis questions, and all four are folds. The choice question — “given this workload, name the structure” — is answered from the choice table: the hot verb names the row. The price question — “what does this verb cost, and what is the receipt?” — is answered from the plate: 4 probes, 2 swaps, 67 shifts, one probe, each with its witness. The trace question — “what is the next move of this walk?” — is answered from the families: name the mid, wrap the index, take the successor, find before merge. And the door-step question — “which structure does algorithm X ride?” — is the register’s quietest and most reliable member: heapsort the heap, Dijkstra the priority queue, Kruskal the union-find, the red-black the balanced family. Practise the censuses; the families will keep themselves.',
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
    text: 'The engineering census deserves the book’s penultimate paragraph, because it is the sentence the nine chapters were building all along. Structure choice is the engineer’s first decision — before any algorithm is written, before any line is coded, the question “what should hold this data?” has already set the price of every verb to follow. And the book’s arc is that decision’s genealogy, recited in one breath: organisation beats brute force, the contract names the verbs, the array and the list trade their prices, the disciplines fence the ends, the tree branches and balances, the heap serves the urgent, the hash finds in one probe, the graph carries the relationships — and the doorstep hands each to its rider. Every clause is a chapter; every chapter is a clause; and the sentence’s grammar never once needed a number the book had not already pinned.',
  },

  {
    kind: 'para',
    text: 'The riders, named one last time at the door. Heapsort is the heap laid sideways — the sift re-hired as a sort, the array’s own cells wearing the yard’s law. Dijkstra’s shortest path rides the priority queue — the heap’s min form serving the frontier, the lesson the yard taught at one end pointed at a graph’s weights. Kruskal’s minimum spanning tree rides the union-find — every refused union a cycle the spanning tree declines to buy, and this book’s refused ring track, Ambavane–Fagane, is its standing picture. The red-black tree stands past the AVL as the balanced family’s industrial name — the cousin in the exam register. And the cross-shelf doors re-cited, because every cross-reference the book made ends at a named one: Discrete Mathematics owns the graph theory and the logarithm algebra; Database Management Systems owns the B+ on disk; Operating Systems owns the scheduler that rides the priority queue; CS:APP owns the machine’s memory view. Named forward, never duplicated — the shelf’s no-duplication contract, kept to the last line.',
  },

  {
    kind: 'derivation',
    title: 'The census fold, computed once',
    statement: 'The book’s closing arithmetic: the census fold that flips the book’s status to complete, computed from the shipped chapters and this chapter alone.',
    steps: [
      { label: 'The chapters', formula: '8 + 1 = 9', explanation: 'Eight chapters shipped — the foundations, the linear structures, the disciplines, the trees, the heap, the hash, the graph — and this chapter, the synthesis, is the ninth.' },
      { label: 'The lessons', formula: '36 + 4 = 40', explanation: 'The shipped chapters carry 36 lessons; the synthesis chapter adds its four — three content seats and this review. The book’s census reads 40 lessons.' },
      { label: 'The words', formula: '\\approx 460{,}000', explanation: 'The ledger the shelf kept across the nine chapters reads roughly 460,000 words — the long-form bar held to the end, roughly eleven and a half thousand words a lesson on average.' },
      { label: 'The witnesses', formula: '36 + 3', explanation: 'Every shipped lesson pinned its own witnesses and this chapter added none — it re-ran them: the berth’s 144, the 67 shifts, the reversal, the wrap, the fares, the spine, the rotation, the build, the probe, the handshake, the flood.' },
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
    text: 'A finished book leaves its reader three things, and they are the same three this review has been running. A map — nine stations, eight named edges — that turns nine chapters of detail into one dependency audit you can rebuild from an empty page. A census — the plate and its witnesses — that prices every verb with a number the book computed rather than asserted, from base + 144 to the 6 merges and 1 refusal. And a door — the doorstep — where the structures meet their riders and the shelf’s other books take over: the Algorithms families, the graph theory, the disk, the scheduler, the machine’s memory. The numbers will fade; the map, the census habit and the door will not — and a reader who can name the workload, read the row and recite the witness is equipped for every register this shelf owns. That was the whole design, and the fold is its proof.',
  },

  {
    kind: 'para',
    text: 'That is the book, complete: a valley railway that measured brute force honestly, bought organisation at 360 probe-units, embodied a contract in two trading bodies, fenced the ends until the speed was law, branched and balanced the order, served the urgent from one root, compressed the address into one probe, carried the relationships across eight stations — and then folded the whole ledger onto one plate so you could read it at a glance. The review’s last act is below: five questions to check yourself against, and thirteen drills — the final review census — to take cold. The doorstep stands open; go prove you can name what rides through it.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The book’s concept map, recited cold. Name the nine stations in their order and the eight named edges that join them — and say where the doorstep stands.',
        options: [
          'The contract → brute force → organisation → the array/list trade → the disciplines → the trees → the heap → the hash → the graph, joined by eight edges — the map begins from the verbs every structure must answer.',
          'Ten stations joined by nine named edges: brute force, organisation, the contract, the array/list trade, the disciplines, the trees, the heap, the hash, the graph and the doorstep — the doorstep being the tenth station, joined by the ninth edge.',
          'Seven stations: organisation, the contract, the array/list trade, the trees, the heap, the hash and the graph — brute force is not a station because it is not a structure, and the disciplines fold inside the trade.',
          'Brute force → organisation → the contract → the array/list trade → the disciplines → the trees → the heap → the hash → the graph — but the edges between them are unnamed on this map: the stations are recorded, and the hand-offs are left to the reader to invent.',
          'Brute force → organisation → the contract → the array/list trade → the disciplines → the trees → the heap → the hash → the graph, joined by the eight named edges — the sort paid once, the verbs named, the verbs embodied, the ends fenced, the order branched, the extreme served, the address compressed, the relation carried — with the doorstep standing at the exit, where the ninth hand-off names each structure’s rider.',
        ],
        answer: 4,
        explain:
          'Option 4 is the map this review drew: nine stations in the book’s dependency order, the eight named edges joining them, and the doorstep at the exit — drawn as the arrow leaving the graph’s station, not a station itself. Option 0 scrambles the first three stations: the contract cannot open the map, because the five verbs exist only after the walks of chapters 1 performed them — brute force is the measured start. Option 1 miscounts by promoting the exit to a station: the doorstep is where the ninth hand-off points, the door out of the map, exactly as chapter 9’s synthesis was the exit of unit 8’s map rather than a member of it. Option 2 drops two stations — brute force is a station precisely because the book’s arc is the comparison between the 9-probe walk and the 4-probe halving, and the disciplines earned their own station when the stack and the ring bought O(1) by law. Option 3 keeps the stations and erases the edges — the map’s whole point is that each edge is a named door, the question the previous station could not answer; a map of stations without edges is a table of contents, not a dependency audit.',
      },
      {
        q: 'The book census on one roster. The fifteen-key register has been priced in more chapters than any other witness — recite the ledger.',
        options: [
          'The by-name walk paid 9 for Indrayani and 15 for Omkar; the sorted graft built the spine of 14 and Kiran paid 11 hops; the median-first build stood at height 3 and Kiran paid 4 probes, walking 45264 → 47828 → 46546 → 47187; the AVL held the sorted arrival at height 4, no search above 5 nodes; and the hash’s ledgers averaged 2.0 linear against 1.53 double — one roster, every growth class the book purchased.',
          'The by-name walk paid 4 for Indrayani because the roster is sorted; the median-first graft degenerated to the spine of 14; the AVL held the sorted arrival at height 3; and the hash’s ledgers averaged 1.53 linear against 2.0 double.',
          'The by-name walk paid 9, the sorted spine stands at height 3, Kiran pays 4 hops on it, the AVL holds the same arrival at height 14, and the hash averages one probe always — the ledgers never differed by discipline.',
          'The by-name walk paid 15 for Indrayani and 9 for Omkar; the spine and the balanced build both stand at height 14; Kiran pays 11 on both; and the hash’s ledgers average 2.0 under double hashing against 1.53 under linear probing.',
          'The by-name walk paid 9; the spine of 14 costs Kiran 15 hops; the median-first build stands at height 4; the AVL is bounded only on average at 2.14; and the hash’s rehash runs 31 → 7 when the table shrinks.',
        ],
        answer: 0,
        explain:
          'Option 0 is the ledger the book pinned, chapter by chapter: the name column did not inherit the PNR order, so Indrayani at position 9 costs 9 probes and Omkar at 15 costs the roster; the sorted graft degenerates to the spine of height n − 1 = 14 with Kiran found at probe 11; the median-first build (45264 at the root) stands at the perfect height 3 and finds Kiran at probe 4, walking 45264 → 47828 → 46546 → 47187; the AVL holds the same sorted arrival at height 4 under 1.44 · log₂ 16 ≈ 5.75, no search above h + 1 = 5; and the probe ledgers read 2.0 linear against 1.53 double. Option 1 inverts nearly every witness — the roster is PNR-sorted, not name-sorted, so the by-name walk cannot halve; the median-first build is the balanced one; the AVL’s shipped height is 4; and linear probing owns the 2.0 average, double hashing the 1.53. Option 2 hands the spine the balanced height and the AVL the degenerate one — the exact reversal of chapter 5’s central lesson — and erases the ledgers’ difference, which was the whole point of pricing two disciplines. Option 3 swaps Indrayani’s and Omkar’s positions, makes the spine a halving structure, and hands double hashing the cluster-riding 2.0 — linear probing’s own bill. Option 4 miscounts spine searches as 15, lifts the median-first build to the AVL’s height, recites the chaining load factor 2.14 as an AVL bound, and runs the rehash backwards — the table grew 7 → 31 and never shrank.',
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
          'Option 0 is the census 9.2 shipped and this review re-ran: twelve families, eight chapters of origin, every family carrying its flagship witness — from Kiran at 4 probes and the absent 46000’s gap to the 6 merges + 1 refused. Option 1 undercounts and mis-states the rule: chapter 1 owns the founding family, the binary search walk — the whole ladder of revision opens with it — and the synthesis chapter contributes no new families, which is the point of the fold. Option 2 scrambles the origins: the ring arithmetic is chapter 4’s discipline, the rotations are chapter 5’s repair craft, the heapify traces are chapter 6’s yard, and the union ledger is chapter 8’s flood — the origins are pinned by the home chapters, not by the week plan’s convenience. Option 3 undercounts by merging chapter 4’s two families into one and chapter 5’s three into one, and dropping chapter 7’s probe ledgers entirely: the census counts twelve because the conversions and the ring arithmetic are different crafts, as are the traversals, the walks and the rotations — a family is a shape of hand-work, not a chapter. Option 4 counts the synthesis chapter’s two plates as families — but the choice table and the growth census are folds of structures and prices, not shapes of hand-work; the fresh drills law keeps the re-walk home and the census honest.',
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
          'Option 1 is the doorstep 9.3 named: heapsort is the heap laid sideways — the partial order re-hired as a full sort; Dijkstra’s shortest path needs the frontier served most-promising-first, which is the priority queue, the heap’s min form; Kruskal’s minimum spanning tree grows a forest by weight and refuses any edge that would close a cycle — exactly the union-find’s FIND-before-UNION, with this book’s refused Ambavane–Fagane ring track as the standing picture; and the red-black tree stands past the AVL as the balanced family’s industrial, exam-register name. Option 0 hands every rider the wrong mount: the ripple is the array’s insert price, not a sort’s engine; the queue ring is fair order, not priority — Dijkstra needs most-promising-first; Kruskal’s is a question of connectivity, not adjacency storage, and the matrix prices an edge test rather than answering it; the red-black is the AVL’s cousin, not the B-family’s. Option 2 mis-hires a search-tree craft for a sorting job, hands Dijkstra a successor structure he never asked for, and lends Kruskal the hash’s chaining — which keeps neither order nor components. Option 3 swaps the graph riders wholesale: the union-find answers connectivity for Kruskal, not heapsort; Dijkstra’s frontier is served by priority, not by the stack’s depth discipline; and the red-black descends from the same balanced idea as the AVL — it is the cousin after, not the ancestor before. Option 4 recites the linear chapters’ witnesses as if they were sorting and pathfinding engines — none of the reversal, the berth or the wrap sorts anything or serves a frontier.',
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
          'Option 3 is the fold this review computed: 9 chapters, 40 lessons (36 shipped + 4), roughly 460,000 words — about eleven and a half thousand a lesson — with the status flip as the only state change the synthesis chapter is allowed, and the one-sentence arc recited as the hand-off. Option 0 denies the chapter you have just read: the synthesis is written, its four lessons are this unit, and the fold is delivered here. Option 1 stops the arc at the graph and leaves the doorstep unnamed — but the doorstep is this chapter’s third seat, and the riders (heapsort, Dijkstra’s queue, Kruskal’s union-find, the red-black) are named precisely so the arc ends at a door rather than a wall. Option 2 misplaces a zero: 46,000 words would make this a pamphlet, and the shelf’s ledger reads roughly 460,000 — the long-form bar the whole book kept. Option 4 confuses the census with an examination: the fold is a count of chapters, lessons and words, not a score; the drills are practice for the register, and the book’s completeness was earned by its shipped chapters, not by any reader’s score.',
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
            q: 'R1 (the map). The concept map, cold. Recite the nine stations in their order, name the eight edges that join them, and give the number that rides each edge.',
            solution: [
              'Take the book’s line in order: brute force → organisation → the contract → the array/list trade → the disciplines → the trees → the heap → the hash → the graph — nine stations, with the doorstep standing at the exit.',
              'So, the first three edges: the sort, paid once — the by-name walk’s 9 probes against Kiran’s 4 on the sorted column, bought at the sixty-cell sort’s 360 probe-units; the verbs named — the five verbs, access, search, insert, delete and length; the verbs embodied — the two bodies paying opposite prices for the same verbs.',
              'Now, the middle edges: the ends fenced — top = 4, the ring’s (7 + 1) mod 8 = 0, the fares 104 and 64; the order branched — the spine 14 against the median-first 3, the AVL holding height 4 under $1.44 \\cdot \\log_2 16 \\approx 5.75$; the extreme served — one read at the root plus 2 swaps, against 4.2’s 10-candidate scan.',
              'Check the last two edges: the address compressed — one probe against the 49,752-slot direct-address waste, the ledgers 2.0 and 1.53, the rehash 7 → 31; the relation carried — the handshake 22 = 2E on 8 stations and 11 tracks, the walks at V + E = 19 touches, the flood’s 6 merges + 1 refused.',
              'Hence the exit: the doorstep, where every structure is handed to its rider — heapsort on the heap, Dijkstra’s frontier on the priority queue, Kruskal’s tree on the union-find, the red-black as the AVL’s cousin — named forward, never duplicated.',
            ],
            answer: 'Nine stations — brute force, organisation, the contract, the array/list trade, the disciplines, the trees, the heap, the hash, the graph — joined by: the sort paid once (9 vs 4, 360 probe-units), the verbs named (the five verbs), the verbs embodied (base + 144 vs the 67 shifts; one redirect vs the 4-hop walk), the ends fenced ((7 + 1) mod 8 = 0; the fares 104 and 64), the order branched (14 vs 3; height 4), the extreme served (one read + 2 swaps vs 10 reads), the address compressed (one probe vs 49,752 slots), the relation carried (22 = 2E; V + E; 6 + 1).',
          },
          {
            q: 'R2 (ch.1). The oldest witnesses, cold. Price the three walks of chapter 1’s census — Indrayani by name, Kiran by PNR, the absent 46000 — then scale them to the festival and the Mela.',
            solution: [
              'Take the roster: fifteen bookings sorted by PNR — Harsh 45264 at position 8, Indrayani 45905 at position 9, Jayant 46546 at position 10, Kiran 47187 at position 11 — and the name column, which did not inherit the order.',
              'So, the by-name walk: Indrayani sits ninth, and a scan that cannot halve reads positions 1 through 9 — 9 probes; Omkar at position 15 costs the whole roster, and an absent name also costs 15, because only the roster’s end can say no.',
              'Now, the PNR walks: Kiran 47187 is found at positions 8, 12, 10, 11 — four probes, $\\lceil \\log_2 15 \\rceil = 4$ because $2^3 = 8 < 15 \\le 16 = 2^4$ — and the absent 46000 pays the same four before its verdict lands in the gap between Indrayani 45905 and Jayant 46546.',
              'Check the scale census: the Diwali Special’s sixty passengers pay 60 at worst and 30.5 on the average success, but 6 sorted; the Mela’s 1,200 pay 1,200 against 11 — and the doubling ladder runs 60 → 6, 120 → 7, 240 → 8, 480 → 9, 960 → 10, 1,920 → 11, each doubling adding exactly one probe.',
              'Hence the first station’s lesson: organisation converts a price that multiplies with the crowd into a price that barely moves — and the sort was paid once, at 360 probe-units on the sixty-cell roster.',
            ],
            answer: 'Indrayani 9 by name, Omkar 15, absent 15; Kiran 4 by PNR (8, 12, 10, 11), the absent 46000 4 in the gap 45905–46546; ⌈log₂ 15⌉ = 4. The scale: 60 / 30.5 / 6 on the Diwali, 1,200 / 11 on the Mela — the ladder 60 → 6 … 1,920 → 11, the sort at 360 probe-units.',
          },
          {
            q: 'R3 (ch.2-3). The two prices, cold. Price the array’s read and insert, then the list’s insert and access, with every shipped witness.',
            solution: [
              'Take the array’s read: berth 37 on the seventy-two-berth coach rides at base + 4 × 36 = base + 144 — one multiply, one add, one fetch, whichever berth the desk names; and the same arithmetic priced the grid dialects, berth (3, 25) at element offset 168 row-major against 194 column-major — a 26-element disagreement.',
              'So, the array’s insert: seating a booking at berth 5 re-seats berths 6 through 72, that is 72 − 5 = 67 shifts, each a record read and written one berth along — and the head’s bill is 72 − 1 = 71.',
              'Now, the list’s insert: a new car at the head costs one redirect of the engine’s pointer and one write into the new car — two writes, no coach moves; an insert at a known node costs two re-couplings against the array’s 67 shifts.',
              'Check the list’s access: C5 from the engine crosses the couplings C1 → C2 → C3 → C4 → C5 — 4 hops, one per coupling, and the tenth coach would cost nine; and the list’s flagship turn was the reversal M4-M3-M2-M1, four turns of the couplings with no coach moving a metre.',
              'Hence the honest sentence: the array buys its $O(1)$ berth with the 67-shift ripple; the list buys its $O(1)$ insert with the 4-hop walk — no structure escapes its trade.',
            ],
            answer: 'The array: read O(1) at base + 144 (dialects 168 vs 194); insert 67 shifts at berth 5, 71 at the head. The list: head insert one redirect, two writes; insert at a known node two re-couplings; access 4 hops to C5; the reversal M4-M3-M2-M1 in four turns.',
          },
          {
            q: 'R4 (ch.4). The disciplines, cold. Recite the stack’s ledger, the fares witness, and the ring’s two witnesses.',
            solution: [
              'Take the stack’s ledger: top = 4 after four pushes, and two pops land top = 2 — every verb $O(1)$, because every verb touches the one open end only.',
              'So, the fares: (40 + 12) × 2 charges 104, while 40 + 12 × 2 charges 64 — the precedence the desk must read, written honestly in the postfix forms 40 12 + 2 × and 40 12 2 × +, and converted by the shunting yard with operators waiting on a stack.',
              'Now, the ring: (7 + 1) mod 8 = 0 — slot 7 hands on to slot 0, the index wrapped by arithmetic, every cell reused forever, enqueue and dequeue both $O(1)$.',
              'Check the false-full trap: 7 riders, one free slot, front = 2, rear = 1 — the count alone cannot tell full from empty, so the fence is a rider counter, not a cell census.',
              'Hence the disciplines’ law: the verbs restricted to the ends buy $O(1)$ by law, not luck — and the book re-hired both: DFS’s depth rides the stack, BFS’s frontier rides the ring.',
            ],
            answer: 'The stack: top = 4, two pops to top = 2. The fares: 104 against 64, the postfix forms 40 12 + 2 × and 40 12 2 × +. The ring: (7 + 1) mod 8 = 0; the false-full trap — 7 riders, one free slot, front 2, rear 1.',
          },
          {
            q: 'R5 (ch.8). The handshake and the flood, cold. Recite the degree census, the two storages, the flood’s ledger and the after-state.',
            solution: [
              'Take the census: Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 — summing to $3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2 \\times 11$, every track counted at both its ends.',
              'So, the storages: the matrix’s 64 cells carry 22 non-zero (the symmetric pairs, $2 \\times 11$) and 42 zero with the diagonal empty — no self-tracks — against the list’s 22 entries riding the tracks, Ambavane’s [Bhorgiri, Cheladi, Fagane] first.',
              'Now, the flood: the monsoon severs Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane and Dhamane–Ghodegoan — all four cross-zone — leaving 7 survivors.',
              'Check the union ledger over the survivors: 6 merging unions, the component count falling 8 → 2, and 1 refused — Ambavane–Fagane, the ring’s closing track, FIND reading one root because both ends already belong to the West+North set.',
              'Hence the after-state: two components — the East pair [Dhamane, Ekveera] isolated, the six-station West+North [Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi] still one — the parcels reach Ambavane from the west and never from the east, each query priced at the near-constant $\\alpha(n)$.',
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
              'Now, the AVL: the same sorted arrival held at height 4, under the bound $1.44 \\cdot \\log_2 16 \\approx 5.75$, no search above $h + 1 = 5$ nodes — the repair witnessed by the RR case 41207-43952-46546, one left rotation at 41207 promoting 43952, three pointer writes, height 1, every balance factor 0.',
              'Check the rest of the chapter: the delete’s successor swap seated Indrayani 45905; the threaded tree recycled the 16 nulls — $2n - (n - 1) = n + 1 = 16$ — into successor hops, inorder $O(n)$ with no stack; and the B-family read 3 nodes at 1,000,000 bookings, the fan-out $100^3 = 1{,}000{,}000$ flattening the tree for the disk.',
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
            q: 'R9 (9.1). The choice table, cold. Five workloads arrive at the valley’s desks — name the structure each hires, with the witness that justifies the call.',
            solution: [
              'Take the parcel desk that knows its peak and serves by position all day: the array — berth 37 answered at base + 144, one computed fetch, with the ripple 67 accepted as the honest price of a hot read column.',
              'So, the arrivals yard whose growth is unbounded and always lands at the head: the list — one coupling redirect and one write, no coach moves, with the 4-hop access accepted as the price of the pointer craft.',
              'Now, the desk that must serve the most urgent rider first: the heap — the root read once (Indrayani 96 served in a single read) and the re-seat in 2 swaps, against the waitlist’s 10-candidate scan; and when the arrival is adversarial, the AVL — the sorted fifteen held at height 4 under the 1.44 bound.',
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
            q: 'R11 (9.1). The price census, cold. Count the book’s purchases by class — the constants, the logarithms, the linears — with the witnesses that pin each, and read the doubling ladder.',
            solution: [
              'Take the constants: the berth read (base + 144, one multiply, one add, one fetch), the stack’s verbs (top = 4), the ring’s wrap ((7 + 1) mod 8 = 0), the heap’s peek (Indrayani 96 in one read), the hash’s probe (one, the lane free) — five structures owning at least one constant verb, the price that does not move when the valley doubles.',
              'So, the logarithms: the halved search’s $\\lceil \\log_2 15 \\rceil = 4$ — the absent 46000 paying the same four; the AVL’s height 4 under $1.44 \\cdot \\log_2 16 \\approx 5.75$, no search above 5 nodes; the heap’s 2-swap sift walking the height; the rehash’s 7 → 31 on the amortized line.',
              'Now, the linears: the ripple (67 shifts at berth 5, 71 at the head), the coupling walk (4 hops to C5), the waitlist scan (10 reads a serve), the graph walk (V + E = 19 touches) — and the one deliberate quadratic: the adjacency square’s $V^2 = 64$ cells, bought for the one-read edge test.',
              'Check the ladder: 60 → 6, 120 → 7, 240 → 8, 480 → 9, 960 → 10, 1,920 → 11 — each doubling adds exactly one probe, while the linear prices double with the input: 67 shifts on the 72-berth coach becomes 143 on the 144-berth coach, and the 4-hop walk becomes 8.',
              'Hence the census as a forecasting tool: the constant does not move, the logarithm buys one step, the linear doubles — the engineer’s real question is what happens to the account when the valley doubles, and the plate answers it at a glance.',
            ],
            answer: 'Constants: base + 144, top = 4, (7 + 1) mod 8 = 0, the one-read serve, the one probe. Logarithms: 4 probes (⌈log₂ 15⌉ = 4), height 4 under ≈ 5.75, the 2-swap sift, the rehash 7 → 31. Linears: 67 shifts, 4 hops, 10 reads, V + E = 19 — plus the one quadratic, V² = 64. The ladder: 60 → 6 … 1,920 → 11.',
            figures: [
              {
                caption: 'The cost drill plate for this solution: the price census as three recitation bands — the constants (base + 144, top = 4, (7 + 1) mod 8 = 0, Indrayani 96 in one read, the one probe), the logarithms (⌈log₂ 15⌉ = 4, the AVL height 4 under ≈ 5.75, the 2-swap sift, the rehash 7 → 31, the balanced walk’s at-most-5 nodes) and the linears (the 67-shift ripple, the 4-hop walk, the 10-read scan, the V + E = 19 walk, the one quadratic V² = 64) — with the doubling ladder strip 60 → 6 … 1,920 → 11 and the register’s form: cover a band, recite, then check.',
                svg: ds9RCostDrillSvg(),
              },
            ],
          },
          {
            q: 'R12 (9.3). The doorstep and the doors, cold. Name each rider and the structure it rides, then the four cross-shelf doors — and state the family the register asks.',
            solution: [
              'Take the riders: heapsort — the heap laid sideways, the sift re-hired as a sort; Dijkstra’s shortest path — the priority queue’s min form serving the frontier; Kruskal’s minimum spanning tree — the union-find refusing the ring’s closing track, this book’s Ambavane–Fagane refusal its standing picture; the red-black tree — the AVL’s cousin in the exam register, the balanced family’s industrial name.',
              'So, the array sorts live on the array’s trade: the ripple accepted where the reads are hot — the same contract chapter 2 printed, now pointed at sorting.',
              'Now, the cross-shelf doors: Discrete Mathematics owns the graph theory and the logarithm algebra; Database Management Systems owns the B+ on disk; Operating Systems owns the scheduler that rides the priority queue; CS:APP owns the machine’s memory view — every cross-reference the book made ends at a named door.',
              'Check the no-duplication contract: named forward, never duplicated — the shelf does not teach the same lesson twice, and this book’s job was the structures, not the families that ride them.',
              'Hence the quietest family: “which structure does algorithm X ride?” — the register’s most reliable member, because it cannot be crammed; it is owned only by the reader who knows the structures well enough to name what any family mounts.',
            ],
            answer: 'Heapsort on the heap; Dijkstra on the priority queue (the heap’s min form); Kruskal on the union-find (the refused ring track); the red-black as the AVL’s cousin; the array sorts on the array’s trade. The doors: Discrete Mathematics (graphs, logarithms), DBMS (the B+ on disk), Operating Systems (the scheduler), CS:APP (the machine’s memory). The family: “which structure does algorithm X ride?”',
          },
          {
            q: 'R13 (the fold). The engineering census and the census fold, cold. Recite the one-sentence arc, then give the fold’s numbers and the state change it makes.',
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
                caption: 'The arc drill plate for this solution: nine chapter rows for recitation — each with its one-line law (organisation beats brute force; the computed berth; the coupling craft; the fenced ends; the branching and balancing; the urgent served; the one probe; the relationships carried; the synthesis and the doorstep) and its flagship witnesses named cold — closed by the register’s form strip and the one-sentence arc: the doorstep hands each structure to its rider.',
                svg: ds9RArcDrillSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
