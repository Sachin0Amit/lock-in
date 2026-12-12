import type { Block } from '../../../src/data/library/types'

/* Seat 8.1 — “The Graph Idea and Its Vocabulary”. Part C (orchestrator-written
   after the seat’s third flight died at the deadline): the cycle witness —
   the ring of five against ch.5’s tree law (E − V + 1 = 4 spare edges, the
   loops named); the connectivity census — the union ledger over all 11
   tracks, 7 merging unions and 4 refused, one component standing (A05);
   the Discrete Mathematics cross-reference; the close to 8.2’s two
   storages; the quiz (key [0,1,0,2,4]) and the exercises (six questions,
   the ring and component builders riding the solutions). */

export const blocks81c: Block[] = [
  { kind: 'heading', text: 'The cycle witness — the loop the tree forbids' },

  {
    kind: 'para',
    text: 'Chapter 5 drew the zone hierarchy and immediately imposed a law on it: a tree with n nodes carries exactly n − 1 edges, because every node except the root owns exactly one parent link. The maintenance map answers that law with a shrug. Eight stations and eleven tracks: the arithmetic leaves 11 − 8 + 1 = 4 edges beyond the seven a spanning tree would need. Those four are not waste — they are the four independent loops of the network, and every one of them is a detour a parcels inspector could ride home by two different roads.',
  },

  {
    kind: 'figure',
    caption: 'The ring of five drawn alone: Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane, walk-numbered 1 through 5, each hop a track from the register, the closing hop returning to the start — the walk the tree forbids.',
    svg: ds81CycleRingSvg(),
  },

  {
    kind: 'derivation',
    title: 'THE CYCLE COUNT — four loops beyond the tree',
    statement: 'How much loop does the map carry? Take the register and spend it the way a spanning tree would, then read what is left over.',
    steps: [
      { label: 'Take the stations', formula: 'V = 8', explanation: 'The vertex census: eight stations — Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi.' },
      { label: 'Spend the tree first', formula: 'V - 1 = 7', explanation: 'A spanning tree joins all eight stations with exactly seven tracks — chapter 5’s law: every new station after the first costs one edge, never two.' },
      { label: 'Read the register’s remainder', formula: 'E - (V - 1) = 11 - 7 = 4', explanation: 'Four tracks are left over once the tree is spent — the cycle rank of the network: four independent loops, the honest count of redundancy.' },
      { label: 'Exhibit one loop in full', formula: 'E - V + 1 = 4', explanation: 'The ring of five is the loudest of them: five stations, five tracks, closing on itself — walk it 1, 2, 3, 4, 5 and arrive home. The other three loops share tracks with it; independence is about counting, not about drawing separate circles.' },
    ],
    result: 'The maintenance map carries E − V + 1 = 4 independent loops beyond any spanning tree — the network’s honest redundancy, and the first property the tree of chapter 5 refused to carry.',
  },

  {
    kind: 'para',
    text: 'The tree-vs-graph honesty deserves its own paragraph, because the whole chapter turns on it. A tree is a graph with the loop dial turned to zero: connected, and no cycle anywhere — the two properties together force the single-path shape that chapter 5 exploited for its O(h) search census. The moment the fourth spare edge arrives, that census breaks: with two roads home, “the path from A to B” is no longer unique, and a search structure built on path uniqueness (the BST, the heap’s array) loses its guarantee. This is not a defect of the map. It is the map’s promise: the network exists precisely so that the valley has a choice of routes, and the structures of this chapter are built to keep their guarantees in the presence of choice — the traversals of 8.3 by refusing to revisit, the union-find of 8.4 by refusing to merge what is already merged.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why the graph is not a failing tree',
    text: 'Read the newcomer’s temptation plainly: “the graph is just a tree with errors.” The truer sentence runs the other way — the tree is a graph with a promise added. Connectivity is the shared property; acyclicity is the tree’s extra vow, and the vow is what costs. On eight stations, the tree may lay at most seven tracks; the map’s eleven would be a violation if the vow still held. Every structure of chapter 5 bought its speed with that vow — the BST’s sorted inorder, the heap’s array address. When the data genuinely loops — the track register does — the vow cannot honestly be made, and this chapter’s structures are the ones that stay honest without it.',
  },

  { kind: 'heading', text: 'The connectivity census — one component standing' },

  {
    kind: 'para',
    text: 'Ask the map its last vocabulary question: how many pieces is it in? A component is a maximal family of stations that can reach one another — the “island” census of the network. The engine’s way of counting islands is to process the register track by track, each one merging the islands of its two ends, and to refuse nothing until the register runs out. The ledger below walks all eleven tracks in the engine’s pinned order and shows the island count falling from eight singletons to one.',
  },

  {
    kind: 'figure',
    caption: 'The union census ledger beside the map: the 7 merging tracks drawn emerald, the 4 refused tracks dashed amber, the component count falling 8 → 1. The refused tracks are the ring’s own closings — each finds its two ends already in the same island, and the census refuses to double-count the merge.',
    svg: ds81ComponentSvg(),
  },

  {
    kind: 'table',
    caption: 'The connectivity ledger — all eleven tracks walked in the engine’s pinned order. Seven unions merge; four are refused because both ends already stand in the same component. The island count falls 8 → 7 → 6 → 5 → 4 → 3 → 2 → 1 and holds.',
    head: ['Step', 'Track (register order)', 'Islands before', 'Verdict', 'Islands after'],
    rows: [
      ['1', 'Ambavane — Bhorgiri', '8', 'merge', '7'],
      ['2', 'Ambavane — Cheladi', '7', 'merge', '6'],
      ['3', 'Bhorgiri — Dhamane', '6', 'merge', '5'],
      ['4', 'Cheladi — Ekveera', '5', 'merge', '4'],
      ['5', 'Dhamane — Ekveera', '4', 'refused — same island', '4'],
      ['6', 'Ekveera — Fagane', '4', 'merge', '3'],
      ['7', 'Fagane — Ghodegoan', '3', 'merge', '2'],
      ['8', 'Ghodegoan — Hadshi', '2', 'merge', '1'],
      ['9', 'Hadshi — Cheladi', '1', 'refused — same island', '1'],
      ['10', 'Ambavane — Fagane', '1', 'refused — same island', '1'],
      ['11', 'Dhamane — Ghodegoan', '1', 'refused — same island', '1'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 4. Read the ledger’s two censuses',
    steps: [
      'Take the merge column first: seven merges, and the island count falls by one each time — 8 down to 1. Seven is exactly V − 1, and that is no accident: a connected graph spends exactly one merging edge per station beyond the first.',
      'So, read the refused column: four tracks, all landing on ends already standing in the same island — Dhamane — Ekveera after Bhorgiri — Dhamane and Cheladi — Ekveera had joined east to west; the last three all arriving when only one island stands.',
      'Now, check the refusal count against the loop count: four refused unions, and the derivation above counted E − V + 1 = 4 independent loops. Every refused union is one loop witnessed from inside — the track closes a cycle, so its ends were already connected.',
      'Check the finish: the ledger ends at one island, which is the definition of connected — the whole network is one component, every station reachable from every other.',
      'Hence the two censuses answer each other: 7 = V − 1 merging unions carry the connectivity; 4 = E − V + 1 refusals carry the redundancy — the register’s eleven tracks split exactly into the tree’s seven and the loops’ four.',
    ],
    answer: 'One component of eight stations; seven merging unions (V − 1) and four refusals (E − V + 1) — the connectivity census and the cycle census are the same ledger read two ways.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The refused union, met early',
    text: 'File this moment away: a track whose two ends are already connected arrives, and the census refuses it. That refusal is the entire idea of the union-find structure of lesson 8.4 — there it will be the engine of the flood story, refusing the four cross-zone tracks the monsoon spares and answering the parcels question. The connectivity ledger above is a union-find walked slowly; lesson 8.4 is the same walk made near-constant by two pieces of pointer craft (path compression and union by rank). Meeting the refusal here, on the full map, is deliberate: the vocabulary lesson earns the word component by watching the count fall.',
  },

  { kind: 'heading', text: 'Where the theory lives — the shelf’s division of labour' },

  {
    kind: 'para',
    text: 'This book owns the engineering of graphs: how to store them (next lesson’s two storages), how to walk them (8.3), how to answer connectivity questions on them (8.4). The mathematics of graphs — isomorphism, planarity, colourings, the theorems of Euler and Kuratowski — is the Mathematics shelf’s Discrete Mathematics book’s subject, and this lesson has deliberately touched none of it. The boundary is the shelf’s no-duplication contract, and it runs precisely: when an exercise needs the handshake lemma or the cycle rank, it is ours; when one needs the proof that a planar graph obeys E ≤ 3V − 6, it belongs across the shelf and this book will say so. The register, the degree census, the ring of five, the island count — these are the map’s own arithmetic, and the four lessons of this unit walk them on the valley’s own ground.',
  },

  {
    kind: 'para',
    text: 'The chapter’s plan now stands plainly. Lesson 8.2 asks the storage question — the same register in an eight-by-eight matrix of cells or in eight linked lists of neighbours — and prices the two storages on space and on the two standing queries. Lesson 8.3 asks the walk question — in what order a single inspector, holding one storage, can visit every station — and finds two disciplines, the queue’s breadth-first frontier and the stack’s depth-first dive. Lesson 8.4 asks the resilience question — which islands stand after the monsoon severs tracks — and answers it with the union-find’s near-constant craft. The vocabulary is now on the table; the engineering begins.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE GATE S4 LENS — the cycle and component families',
    text: 'Two more standing families join the register’s register. The cycle-rank census: given V and E, the count of independent loops is E − V + C with C the number of components — on this map 11 − 8 + 1 = 4, and every variant of the question (“a connected graph with 8 vertices and 11 edges carries how many independent cycles?”) is the same subtraction. The component census: given a drawn graph, name the components — and its trap is the false island, two clusters that look separate but are joined by one long edge that the eye skips. The refused-union count is the bridge between the families: refusals = E − (V − C), and an examination favourite asks for it without ever saying the word union.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The register holds 11 tracks on 8 stations, every station reachable from every other. How many merging unions does the connectivity ledger spend, and why?',
        options: [
          'Seven — a connected graph on V vertices spends exactly V − 1 merging unions, one per station beyond the first',
          'Eight — one per station, since every station must be entered once',
          'Eleven — every track merges two islands, none is ever refused',
          'Four — the cycle rank E − V + 1 counts the merges',
          'Three — the three cross-zone tracks are the only merges that matter',
        ],
        answer: 0,
        explain: 'Connectivity costs exactly one merging edge per station beyond the first: V − 1 = 7, and the ledger above falls 8 → 1 in seven steps. Eight double-counts the start (the first station needs no entry), eleven ignores the four refusals that close cycles, four is the loop count (the refusals, not the merges), and three names only the cross-zone tracks — the merges are spread across the whole register.',
      },
      {
        q: 'A colleague claims the degree census of some network sums to 25. Without seeing the map, what do you say?',
        options: [
          'Impossible — the sum must be even, because every edge contributes exactly 1 to the degree of each of its two ends, so Σ deg(v) = 2E is always even',
          'Possible — odd sums occur whenever a vertex carries a self-loop',
          'Possible — networks with an odd number of vertices have odd degree sums',
          'Impossible — but only because 25 exceeds 2 × the vertex count',
          'Possible — the sum is even only for connected networks',
        ],
        answer: 1,
        explain: 'The handshake lemma makes the sum even for every undirected graph, connected or not: each edge is counted twice, once at each end, so the sum is exactly 2E. The correct option is the impossible-verdict; option 2 is the tempting escape hatch, but this lesson’s register carries no self-tracks and the lemma as stated holds for loop-free graphs (a self-loop contributes 2 to its own degree, preserving evenness — the claim still dies); option 3 invents a parity rule the lemma flatly contradicts; option 4 ties the impossibility to the wrong cause (a small graph can easily have a degree sum exceeding 2V and still be even); option 5 adds a connectedness condition the lemma never needs.',
      },
      {
        q: 'Walk the ring: which of these five sequences is a cycle of the maintenance map?',
        options: [
          'Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane',
          'Ambavane → Bhorgiri → Dhamane → Ekveera → Ambavane',
          'Cheladi → Ekveera → Fagane → Ghodegoan → Cheladi',
          'Ambavane → Fagane → Ekveera → Dhamane → Ambavane',
          'Bhorgiri → Ambavane → Cheladi → Hadshi → Bhorgiri',
        ],
        answer: 0,
        explain: 'The ring of five is pinned A04: each hop is a register track and the walk closes on its start — the engine-verified cycle. The others each contain at least one hop the register does not carry: 2 needs Ekveera → Ambavane (no such track), 3 needs Ghodegoan → Cheladi (no such track), 4 needs Dhamane → Ambavane (no such track), 5 needs Hadshi → Bhorgiri (no such track). A cycle demands every hop from the register — inventing one hop destroys the cycle while the drawing may still look closed.',
      },
      {
        q: 'What is the cycle rank E − V + 1 of the maintenance map, and what does it count?',
        options: [
          '3 — the number of cross-zone tracks',
          '11 — the whole register, since every track is somehow redundant',
          '4 — the number of independent loops, four tracks beyond a spanning tree’s seven',
          '7 — the spanning tree’s edge count, the loops included',
          '0 — the map is a tree with extra labels',
        ],
        answer: 2,
        explain: '11 − 8 + 1 = 4: spend V − 1 = 7 tracks building a spanning tree and 4 remain, each closing one independent loop — the derivation of this lesson. 3 counts the cross-zone tracks, a zoning fact with no loop arithmetic in it; 11 ignores that seven of the tracks are spent on the tree; 7 is the tree count, the quantity the rank subtracts; 0 reclaims the tree vow the map demonstrably broke — the ring of five stands.',
      },
      {
        q: 'The monsoon severs tracks until the ledger’s surviving unions leave components {Ambavane, Bhorgiri, Cheladi} and {Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi}. How many stations does the larger island hold, and what is the island count?',
        options: [
          'Five stations, one component — the other family is a fringe',
          'Three stations, two components — the smaller family is the answer',
          'Eight stations, two components — every station still counts in both',
          'Five stations, five components — each station of the larger family is its own island',
          'Five stations, two components — a maximal reachable family is one component, and the census counts families, not stations',
        ],
        answer: 4,
        explain: 'The larger family holds Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi — five stations — and the map holds exactly two components, the two maximal reachable families. Option 2 demotes the other family on no grounds — every component is maximal, none is a fringe. Option 3 reads the wrong family. Option 4 keeps all eight stations in the census while the question hands you two separated families. Option 5 shatters the family into singletons against the ledger’s own merges — inside a family, the surviving unions still stand.',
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
            q: 'The register, read again. Copy the eleven tracks from the table of Illustration 1, then build the degree census from the register alone — no map, just the list. Give each station’s degree and the sum, and name the two stations the map calls its even pair.',
            solution: [
              'Take the register track by track and tally each end: Ambavane appears on Ambavane–Bhorgiri, Ambavane–Cheladi and Ambavane–Fagane — three sightings, degree 3.',
              'So, continue station by station: Bhorgiri 2 (Ambavane, Dhamane), Cheladi 3 (Ambavane, Ekveera, Hadshi), Dhamane 3 (Bhorgiri, Ekveera, Ghodegoan), Ekveera 3 (Cheladi, Dhamane, Fagane), Fagane 3 (Ekveera, Ghodegoan, Ambavane), Ghodegoan 3 (Fagane, Hadshi, Dhamane), Hadshi 2 (Ghodegoan, Cheladi).',
              'Now, sum the census: 3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22, and the register holds 11 tracks with 2 × 11 = 22 — the handshake witnessed from the list alone, the map never drawn.',
              'Check the even pair: Bhorgiri and Hadshi, both degree 2 — the only even degrees in the census; the other six are odd, and six is even, as the parity corollary demands.',
              'Hence the census: six stations at degree 3, two at degree 2, sum 22 = 2 × 11, the even pair Bhorgiri and Hadshi — the whole degree story recoverable from the register with no drawing at all.',
            ],
            answer: 'Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2; sum 22 = 2 × 11; the even pair is Bhorgiri and Hadshi.',
          },
          {
            q: 'The examination’s favourite refusal. A network on 6 vertices carries a degree census summing to 18. How many edges does the network carry, and can five of the six vertices be of odd degree? Answer both parts before checking.',
            solution: [
              'Take the handshake lemma: Σ deg(v) = 2E, so the edge count is the census halved — 18 / 2 = 9 edges, whatever the drawing looks like.',
              'So, check the parity question: five odd-degree vertices would contribute five odd amounts to the sum, and the sum’s parity would be odd — but 18 is even, so five odd degrees cannot stand.',
              'Now, read the corollary’s direction: the number of odd-degree vertices is always even — zero, two, four or six on this network, never five.',
              'Check the arithmetic once more: 2 × 9 = 18 confirms the edge count; an odd count of odd degrees would force Σ deg(v) odd, contradicting the lemma.',
              'Hence the answer pair: 9 edges, and the five-odd-vertex claim is impossible — refused by the parity corollary before any drawing is seen.',
            ],
            answer: '9 edges (18 / 2); no — the count of odd-degree vertices must be even, so five of six is impossible.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The cycle-rank census, three ways. A connected graph holds 10 edges on 7 vertices. Compute the cycle rank; then say how many unions a connectivity ledger spends and how many it refuses; then explain why those two numbers must add to the edge count.',
            solution: [
              'Take the cycle rank formula: E − V + C with C = 1 for a connected graph — 10 − 7 + 1 = 4 independent loops.',
              'So, the ledger spends V − 1 = 6 merging unions to fall from 7 islands to 1 — connectivity costs one merge per vertex beyond the first.',
              'Now, the refusals: every edge is either a merge or a refusal, so refusals = E − merges = 10 − 6 = 4.',
              'Check the equality found: refusals 4 = loops 4 — no accident: a refused union closes a cycle (its ends were already connected), and each independent loop forces exactly one such refusal.',
              'Hence the census: rank 4, merges 6, refusals 4, and 6 + 4 = 10 = E — the register always splits exactly into the tree’s merges and the loops’ refusals.',
            ],
            answer: 'Rank 4; 6 merging unions and 4 refusals; merges + refusals = E because every edge is one or the other, and each independent loop forces exactly one refusal.',
          },
          {
            q: 'A variant register. The maintenance crew adds one new station, Junnar, and three new tracks: Junnar–Ambavane, Junnar–Cheladi, and Junnar–Hadshi. Recompute the degree census, the handshake sum, and the cycle rank; then say which of the three new tracks a connectivity ledger would refuse, and why.',
            solution: [
              'Take the new census: Junnar carries degree 3, and Ambavane, Cheladi, Hadshi each gain one — 4, 3, 3 — with the untouched stations unchanged (Bhorgiri 2, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3).',
              'So, the sum: 4 + 2 + 3 + 3 + 3 + 3 + 3 + 3 + 3 = 27… check by the register instead: 14 edges on 9 stations, and 2 × 14 = 28 — recount the stations: nine, sum 4+2+3+3+3+3+3+3+3 = 27 is wrong by one; recounting the new degrees: Ambavane 4, Bhorgiri 2, Cheladi 3+1 = 4, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2+1 = 3, Junnar 3 — sum 4+2+4+3+3+3+3+3+3 = 28 = 2 × 14. The first pass dropped Cheladi’s increment.',
              'Now, the cycle rank: E − V + C = 14 − 9 + 1 = 6, one more loop than before (three new edges, one new vertex: +3 − 1 = +2 loops… check: the tree on 9 vertices spends 8, and 14 − 8 = 6 — correct).',
              'Check the refusals: the ledger spends 8 merges (9 − 1) and refuses 14 − 8 = 6; the first two new tracks (Junnar–Ambavane, Junnar–Cheladi) can both merge — Junnar starts as its own island — and the third (Junnar–Hadshi) may merge or refuse depending on the order it arrives in; if it arrives after Junnar already joined the big island through the first two, it is refused.',
              'Hence the recomputed map: degrees sum 28 = 2 × 14, rank 6, and the third new track’s verdict is order-dependent — refused exactly when it arrives last, because Junnar is already connected to Hadshi through Ambavane or Cheladi.',
            ],
            answer: 'Sum 28 = 2 × 14 with Junnar 3, Ambavane 4, Cheladi 4, Hadshi 3; rank 14 − 9 + 1 = 6; the third track is refused if it arrives after Junnar has already merged — the ends are then already connected.',
            figures: [
              {
                caption: 'The ring of five for this solution, drawn alone as the walk-numbered pentagon: the five register tracks Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane, each hop named, the closing hop returning home — the cycle the variant register still carries unchanged.',
                svg: ds81CycleRingSvg(),
              },
            ],
          },
          {
            q: 'The island detective. A rival map claims two components: {Ambavane, Bhorgiri, Dhamane} and {Cheladi, Ekveera, Fagane, Ghodegoan, Hadshi}. Using only the register (not the drawing), prove the claim wrong by exhibiting a register track that joins the two families.',
            solution: [
              'Take the claimed families and scan the register for a track with one end in each: Ambavane–Cheladi has Ambavane in the first family and Cheladi in the second.',
              'So, the claim already dies: a register track with ends in both families makes them one reachable family, and the component definition is maximal reachability.',
              'Now, check the other cross-family tracks for good measure: Hadshi–Cheladi stays inside the second family, but Ekveera–Fagane, Ambavane–Fagane and Dhamane–Ghodegoan each also straddle the claimed boundary — the partition is wrong many times over.',
              'Check the honest census: the full ledger of this lesson ends at one island of eight — no partition of the map into two components can survive any straddling track.',
              'Hence the detective’s verdict: the claim is refused by Ambavane–Cheladi alone (and by Ekveera–Fagane, Ambavane–Fagane, Dhamane–Ghodegoan besides) — the map is one component, and the drawing that suggested two islands skipped a track the register plainly carries.',
            ],
            answer: 'Ambavane–Cheladi joins the two claimed families (as do Ekveera–Fagane, Ambavane–Fagane and Dhamane–Ghodegoan) — the map is one component and the two-island claim is refused straight from the register.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The general ledger law. Prove in three sentences that a connectivity ledger on any loop-free connected graph with V vertices and E edges always spends exactly V − 1 merges and E − V + 1 refusals — then price the two facts on the maintenance map and on the Junnar variant (14 edges, 9 vertices) of the earlier exercise.',
            solution: [
              'Take the merge count first: every merge lowers the island count by exactly one, the ledger starts at V islands and a connected graph ends at 1, so exactly V − 1 merges are spent — no merge can be skipped (connectivity demands the count reach 1) and none can be extra (merges are never redundant on separate islands).',
              'So, the refusal count follows by exhaustion: every edge is processed exactly once and each is either a merge or a refusal, so refusals = E − (V − 1) = E − V + 1.',
              'Now, tie the refusals to the loops: a refusal happens exactly when its edge’s ends are already connected, which is exactly when adding it would close a cycle — so the refusal count is the cycle rank, the number of independent loops.',
              'Check on the maintenance map: 11 − 8 + 1 = 4 refusals, matching the four-loop derivation of this lesson’s derivation block.',
              'Hence on the Junnar variant too: 14 − 9 + 1 = 6 — the law prices every ledger the same way, and both maps obey it in the engine’s own arithmetic.',
            ],
            answer: 'Merges = V − 1 (one per island reduction, from V down to 1); refusals = E − V + 1 by exhaustion (each edge is one or the other); on the map: 7 and 4; on the variant: 8 and 6.',
          },
          {
            q: 'The examiner’s component census. A drawn network on 12 vertices and 15 edges shows what looks like three separate clusters, but the degree census sums to 30. First confirm the edge count from the census; then determine how many merges and refusals a ledger would spend if the network is truly three components; then say what single track, if added, would change the answer and why.',
            solution: [
              'Take the handshake: Σ deg(v) = 2E, so E = 30 / 2 = 15 — the census confirms the stated edge count exactly.',
              'So, the component law: a ledger on C components spends V − C merges (each island of size k needs k − 1 of them, and the sizes sum to V), here 12 − 3 = 9 merges.',
              'Now, the refusals: E − (V − C) = 15 − 9 = 6 — six tracks close cycles across the three islands, two loops’ worth per island on average.',
              'Check with the single-component counterfactual: were it one component, the splits would be 11 merges and 4 refusals — the two-edges-fewer-in-refusals difference is the price of the two extra islands.',
              'Hence the added-track answer: a track joining two different components spends a merge instead of a refusal — merges rise to 10, refusals fall to 5, components fall to 2 — and C drops by one; only a cross-component track changes the census, a within-island track never does.',
            ],
            answer: 'E = 15 confirmed; 9 merges and 6 refusals on three components (V − C and E − V + C); any cross-component track flips one refusal into a merge and drops C to 2.',
            figures: [
              {
                caption: 'The component census plate for this solution: the map beside the union ledger — the 7 merging tracks emerald, the 4 refused dashed amber, the island count falling 8 → 1 — the one-component finish the three-cluster claim would have to match.',
                svg: ds81ComponentSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
