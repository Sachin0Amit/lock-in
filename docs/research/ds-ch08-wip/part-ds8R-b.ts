import type { Block } from '../../../src/data/library/types'

/* Seat 8.R — “Unit 8 Completion Review”. Part B: the MIDDLE third —
   THE WITNESSES RE-RUN, every content pin re-walked as a review drill:
   the 8-station/11-track census with the degree census and the handshake
   22 = 2E (the degree table, the formula, Illustration 3); the cycle
   ring of five against the tree law n − 1 (Illustration 4); the matrix
   64/22/42 with the empty diagonal (Illustration 5); the list’s 22
   entries, all eight chains recited (the list table, Illustration 6); the
   space price and the two queries priced (the choice table, the dense
   honesty callout); the BFS order from Ambavane with the frontier levels
   1/3/4 (the queue ledger, the BFS algorithm, Illustration 7); the DFS
   order — one dive, seven back-outs (the DFS algorithm, Illustration 8,
   the order honesty); the flood’s four severed cross-zone tracks and
   seven survivors (the flood census table); the union ledger — 6 merging
   unions and 1 REFUSED ring track (Illustration 9); and the 2-component
   after-state with the craft recited (Illustration 10, the Kruskal
   doorstep callout). */

export const blocks8Rb: Block[] = [
  { kind: 'heading', text: 'The witnesses re-run — every receipt walked again' },

  {
    kind: 'para',
    text: 'A review that merely lists its numbers would be a table of contents wearing a hat, so this section re-runs the unit’s witnesses the way the seats first ran them: hop by hop, union by union, census by census. Treat each witness as a drill. Cover the paragraph beneath its name with your hand, recite what you believe the numbers were, then check — the recital you get wrong is the seat to reopen tonight, and the recital you get right costs thirty seconds. Every number below was first computed in a content seat of this chapter; nothing new is derived here except by one honest step, and nothing is asserted that the seats did not walk.',
  },

  {
    kind: 'para',
    text: 'The witnesses are the unit’s receipts, in the accountant’s sense: proof that the connectivity answers were not merely stated but executed against the railway’s own data. The census and the handshake prove the counting laws. The ring proves the freedom the graph bought over the tree. The matrix and the list prove the storage arithmetic, and the two queries prove its consequences. The two walk ledgers prove the disciplines, and the flood’s ledger proves the union-find’s verdict — six merges, one refusal, two components. Nine receipts, and the review walks them in dependency order — the census first, because every witness below counts what the census counted.',
  },

  {
    kind: 'para',
    text: '**Witness one — the census and the handshake.** The founding witness is the map itself, treated as data: eight vertices, eleven edges — the maintenance map IS the drawing, and the first seat’s move was to stop apologising for that. Count the track-ends at each station and the degree census falls out: Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2. Six stations of degree 3, two of degree 2, and the two degree-2 stations make a neat contrast: Hadshi rides the ring yet keeps degree 2, because the ring merely passes through her; Bhorgiri hangs off the network’s west, a spur with exactly two tracks. The census is not decoration — it is the input to the handshake law, the chapter’s first formula and the register’s first family.',
  },

  {
    kind: 'table',
    caption: 'The degree census, re-run — every station’s tracks named, every track-end counted once. The bottom line is the handshake: 22 = 2 × 11.',
    head: ['Station', 'The tracks at its door', 'Degree'],
    rows: [
      ['Ambavane', 'to Bhorgiri, to Cheladi, to Fagane', '3'],
      ['Bhorgiri', 'to Ambavane, to Dhamane', '2'],
      ['Cheladi', 'to Ambavane, to Ekveera, to Hadshi', '3'],
      ['Dhamane', 'to Bhorgiri, to Ekveera, to Ghodegoan', '3'],
      ['Ekveera', 'to Cheladi, to Dhamane, to Fagane', '3'],
      ['Fagane', 'to Ambavane, to Ekveera, to Ghodegoan', '3'],
      ['Ghodegoan', 'to Dhamane, to Fagane, to Hadshi', '3'],
      ['Hadshi', 'to Cheladi, to Ghodegoan', '2'],
      ['the census', '3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2 × 11', '22'],
    ],
  },

  {
    kind: 'formula',
    name: 'The handshake law',
    latex: '\\sum_{v \\in V} \\deg(v) = 2|E|',
    note: 'Every track has two ends, and the degree census counts each end once — so the degrees must sum to twice the edge count. On the map: 3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2 × 11. The corollary the register loves: the number of odd-degree stations is always even — here six, at degree 3.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. The handshake, walked to the stub',
    steps: [
      'Take the census in order: Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 — six stations of degree 3, two of degree 2.',
      'So, sum it: $3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22$ — no station skipped, no track-end dropped.',
      'Now, read the law’s right side: $2E = 2 \\times 11 = 22$ — and the two sides agree because every track contributes exactly two stubs, one at each end, and the census counts stubs.',
      'Check the corollary: the degree sum is even, and the number of odd-degree stations is even — here six at degree 3 — so any census an examiner hands you with an odd sum is refusing itself.',
      'Hence the register’s fastest self-check: count the edges, double, compare — 11 tracks, 22 stubs, 22 degrees — and the handshake has audited the whole map in one line.',
    ],
    answer: '3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2 × 11 — the handshake, every track counted at both its ends; six odd-degree stations, an even count as the law demands.',
  },

  {
    kind: 'para',
    text: '**Witness two — the ring of five, and the dropped law.** The second witness is the cycle. Walk the ring: Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → back to Ambavane — five tracks closing a loop, every station on the loop entered once and left once. Chapter 5’s tree could not contain this walk: the tree law n − 1 says a tree on 8 nodes carries exactly 7 edges, and the moment an eighth edge arrives a cycle closes. The map carries 11 edges — four beyond the law — and the graph’s whole freedom over the tree is those four cycles made visible; the ring of five is the one the chapter names. The same freedom returns at the unit’s far end as a refusal: a cycle means two paths between the same stations, and the union-find will refuse the second path as redundant. And the theory this witness touches — isomorphism, the cycle theorems — belongs to the Mathematics shelf’s Discrete Mathematics, cross-referenced there, never duplicated here.',
  },

  {
    kind: 'example',
    title: 'Illustration 4. The ring walked hop by hop',
    steps: [
      'Take the ring’s stations in walked order: Ambavane, Cheladi, Hadshi, Ghodegoan, Fagane — five stations, and the walk promises to return.',
      'So, walk the hops: Ambavane–Cheladi (hop 1), Cheladi–Hadshi (hop 2), Hadshi–Ghodegoan (hop 3), Ghodegoan–Fagane (hop 4), Fagane–Ambavane (hop 5 — the closing hop).',
      'Now, read what the walk proves: five distinct tracks, five distinct stations, every station entered exactly once and left exactly once — a closed walk with no repetition, which is the definition of a cycle.',
      'Check it against the tree law: a tree on 8 nodes carries n − 1 = 7 edges and forbids exactly this — the map carries 11, four beyond the law, and each edge beyond the tree’s 7 closes some cycle; the ring of five is the one the chapter names.',
      'Hence the vocabulary the ring forces — path (the five hops), cycle (the closed five) — and the graph’s freedom over ch.5: one parent replaced by any adjacency; the same ring will be refused as redundant by 8.4’s union-find, the freedom meeting its price.',
    ],
    answer: 'The ring: Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane — five tracks closing the loop, every station entered and left once. Against the tree law n − 1 = 7, the map’s 11 edges are four beyond — the ring the standing witness of the freedom.',
  },

  {
    kind: 'para',
    text: '**Witness three — the matrix census.** The third witness stores the map in its first storage: the 8 × 8 adjacency matrix, one cell for every ordered pair of stations — 64 cells in all. The census: 22 non-zero and 42 zero. The 22 is the handshake in storage — each of the 11 tracks writes two cells, (u, v) and (v, u), the symmetric pair, because the track belongs to both orderings; the 42 is the remainder, 64 − 22. And the 8 diagonal cells are empty by law, not by accident: no track joins a station to itself, no self-tracks on this railway. The fixed 64 is the price the matrix pays whatever the map holds — the space census the second seat ran, and the register’s standing arithmetic.',
  },

  {
    kind: 'example',
    title: 'Illustration 5. The 22 non-zero cells, written twice each',
    steps: [
      'Take the grid: 8 stations index the rows and the columns — $8 \\times 8 = 64$ cells, each cell (u, v) asking “is there a track from u to v?”',
      'So, write one track: the Ambavane–Cheladi track sets cell (Ambavane, Cheladi) and cell (Cheladi, Ambavane) — one track, two cells, the symmetric pair; the undirected map writes every track twice.',
      'Now, count the census: 11 tracks × 2 symmetric cells = 22 non-zero, and $64 - 22 = 42$ zero — the trackless cells the sparse map cannot avoid.',
      'Check the diagonal: the 8 cells (Ambavane, Ambavane) through (Hadshi, Hadshi) sit empty — no self-tracks on this railway — so the diagonal is zero by law, not by weather.',
      'Hence the fixed bill: the matrix pays V² = 64 cells whatever the tracks hold — 42 of them trackless zeros here — which is the space price the list refuses to pay, and the register’s standing census: 64 cells, 22 non-zero, 42 zero.',
    ],
    answer: '64 cells; 22 non-zero — the 2 × 11 symmetric pairs; 42 zero; the diagonal empty. The matrix’s bill is fixed at V² = 64 whatever the tracks — the space price the sparse census names.',
  },

  {
    kind: 'para',
    text: '**Witness four — the list census.** The fourth witness is the second storage: the adjacency list, one chain of neighbours per station, riding chapter 3’s pointer craft — every entry a node, every head a station. The census is eight lists totalling 22 entries, and the total is the handshake a third time: every track appears in exactly two lists, once at each end. Read the lists in census order — Ambavane’s [Bhorgiri, Cheladi, Fagane], Bhorgiri’s [Ambavane, Dhamane], Cheladi’s [Ambavane, Ekveera, Hadshi], and the rest below — and notice what each list IS: the degree is the length, the neighbours are the entries, and the walk disciplines of 8.3 will process exactly these lists, in exactly this stored order. The storage is not neutral bookkeeping; the order inside each list decides the order inside each walk.',
  },

  {
    kind: 'table',
    caption: 'The adjacency lists, re-run — the eight chains in census order. The bottom line is the handshake in storage: 22 entries = 2E.',
    head: ['Station', 'Its adjacency list', 'Entries'],
    rows: [
      ['Ambavane', '[Bhorgiri, Cheladi, Fagane]', '3'],
      ['Bhorgiri', '[Ambavane, Dhamane]', '2'],
      ['Cheladi', '[Ambavane, Ekveera, Hadshi]', '3'],
      ['Dhamane', '[Bhorgiri, Ekveera, Ghodegoan]', '3'],
      ['Ekveera', '[Cheladi, Dhamane, Fagane]', '3'],
      ['Fagane', '[Ambavane, Ekveera, Ghodegoan]', '3'],
      ['Ghodegoan', '[Dhamane, Fagane, Hadshi]', '3'],
      ['Hadshi', '[Cheladi, Ghodegoan]', '2'],
      ['the total', '22 entries = 2E — every track in exactly two lists', '22'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 6. The list census, recited chain by chain',
    steps: [
      'Take the lists in census order: Ambavane’s [Bhorgiri, Cheladi, Fagane] — three entries; Bhorgiri’s [Ambavane, Dhamane] — two; Cheladi’s [Ambavane, Ekveera, Hadshi] — three.',
      'So, continue through the east and the south: Dhamane’s [Bhorgiri, Ekveera, Ghodegoan], Ekveera’s [Cheladi, Dhamane, Fagane], Fagane’s [Ambavane, Ekveera, Ghodegoan] — three each; Ghodegoan’s [Dhamane, Fagane, Hadshi] — three; Hadshi’s [Cheladi, Ghodegoan] — two.',
      'Now, total the entries: $3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2E$ — the handshake a third time, now in storage: every track appears in exactly two lists, once at each end.',
      'Check what each list IS: the length is the degree — Ambavane’s 3 entries, degree 3, the O(1) degree query — and the entries are the neighbours the walks will process in exactly this stored order.',
      'Hence the storage’s honesty: the list pays only for tracks that exist — 22 entries plus 8 heads, V + 2E — and on this sparse map that beats the matrix’s fixed 64; the walk orders of 8.3 were already sleeping inside these lists.',
    ],
    answer: 'Eight lists totalling 22 entries = 2E — every track in exactly two lists. The length is the degree, the entries are the walks’ fuel; the space is V + 2E, the sparse winner.',
  },

  {
    kind: 'para',
    text: '**Witness five — the price and the two queries.** The fifth witness is the arithmetic the two storages force. The space price: the matrix pays V² = 64 cells whatever the tracks — on this sparse map, 42 of them trackless zeros — while the list pays V + 2E = 8 heads + 22 entries = 30 units, riding only the tracks that exist: the list wins the sparse census, 22 entries against 64 cells. The queries: the edge query “is there a track Ambavane–Fagane?” is one cell read on the matrix, O(1), but a walk down Ambavane’s three entries on the list, O(deg); the degree query is the mirror — the matrix must walk Ambavane’s whole row, 8 cells scanned for 3 hits, O(V), while the list answers with its length the moment the head is in hand, O(1). The choice table is the honest summary: neither storage wins outright, and the workload’s own questions pick the winner.',
  },

  {
    kind: 'table',
    caption: 'The choice table, re-run — the two storages priced on space, on the edge test, on the degree query. The workload’s questions pick the winner.',
    head: ['The question', 'The matrix', 'The list'],
    rows: [
      ['the space', 'V² = 64 cells — fixed, whatever the tracks', 'V + 2E = 8 heads + 22 entries = 30 units'],
      ['the edge test — is there a track Ambavane–Fagane?', 'one cell read — O(1)', 'walks the 3 entries — O(deg)'],
      ['the degree query — Ambavane’s degree?', 'a row walk: 8 cells scanned, 3 hits — O(V)', 'the length IS the degree — O(1)'],
      ['the sparse census', '42 trackless zeros of 64 — the waste', '22 entries riding the tracks — the list wins'],
      ['the dense counter-case', 'every pair tracked: 56 of 64 cells honest', '2E = 56 entries — the lead gone'],
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The dense honesty — the list’s win is a fact about this map, not a law about graphs',
    text: 'If every pair of the eight stations were tracked — 28 tracks, the dense network — the matrix’s 64 cells would carry 56 non-zero with only the 8 diagonal cells idle: honest structure, not waste, because the reserved cell is the stored edge. The list on the same dense network would carry 2E = 56 entries plus its 8 heads and lose the lead it owns here. The rule the register quotes: sparse networks ride the list, dense networks can afford the matrix — and the maintenance map, 11 tracks on 28 possible pairs, is sparse, so the list is its storage and the traversals’ O(V + E) economy rides it. The two queries keep their split either way: the edge test stays one cell read on the matrix, the degree stays the list’s length — the choice table’s columns are about the workload, and only its space row is about the density.',
  },

  {
    kind: 'para',
    text: '**Witness six — the BFS ledger.** The sixth witness is the first walk: breadth-first search from Ambavane, the queue’s discipline — chapter 4’s ring at work on the graph. The visit order: Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan. The frontier census: level 0 holds Ambavane alone; level 1 holds Bhorgiri, Cheladi and Fagane — the three entries of Ambavane’s list; level 2 holds Dhamane, Ekveera, Ghodegoan and Hadshi — the whole network within two hops of Ambavane, the census 1 / 3 / 4. The ledger below re-walks the queue step by step, and the law it demonstrates is the deepest one in the seat: the FIFO queue does not merely record the walk — the frontier IS the level census, each level discovered exactly one hop beyond the last.',
  },

  {
    kind: 'table',
    caption: 'The BFS queue ledger, re-run — every dequeue named, every discovery credited to the list that offered it. The visit order is the dequeue order.',
    head: ['Step', 'The dequeue', 'The discoveries (from the list)', 'The level'],
    rows: [
      ['start', '—', 'Ambavane enqueued', 'level 0'],
      ['1', 'Ambavane', 'Bhorgiri, Cheladi, Fagane', 'level 1'],
      ['2', 'Bhorgiri', 'Dhamane', 'level 2'],
      ['3', 'Cheladi', 'Ekveera, Hadshi', 'level 2'],
      ['4', 'Fagane', 'Ghodegoan', 'level 2'],
      ['5', 'Dhamane', 'none left to find', '—'],
      ['6', 'Ekveera', 'none left to find', '—'],
      ['7', 'Hadshi', 'none left to find', '—'],
      ['8', 'Ghodegoan', 'none left to find', '—'],
    ],
  },

  {
    kind: 'algorithm',
    title: 'BFS — the queue’s discipline, from Ambavane',
    lines: [
      { code: 'BFS(G, s)                      — s = Ambavane, level 0', note: 'the frontier seed' },
      { code: '  mark s discovered; level[s] ← 0', note: 'the only level-0 station' },
      { code: '  ENQUEUE(Q, s)', note: 'ch.4’s ring begins its work' },
      { code: '  while Q is not empty:', note: 'the frontier drains, level by level' },
      { code: '    u ← DEQUEUE(Q)', note: 'the earliest discovered leaves first — FIFO' },
      { code: '    for each v in Adj[u]:', note: 'the adjacency list at work, in stored order' },
      { code: '      if v not discovered:', note: 'the census guards the double-visit' },
      { code: '        mark v discovered; level[v] ← level[u] + 1', note: 'the frontier IS the level census' },
      { code: '        ENQUEUE(Q, v)', note: 'the next level queues behind this one' },
    ],
    note: 'On the maintenance map from Ambavane, the ledger visits Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — the frontier census 1 / 3 / 4, the whole network within two hops — at O(V + E): every station dequeued once, every track touched once.',
  },

  {
    kind: 'example',
    title: 'Illustration 7. The BFS walk, hop by hop',
    steps: [
      'Take the start: Ambavane is discovered and enqueued at level 0 — the queue holds [Ambavane], and the frontier census begins 1.',
      'So, dequeue Ambavane: her list [Bhorgiri, Cheladi, Fagane] offers three undiscovered stations — all three enqueue at level 1, the census reads 1 / 3, and the queue holds [Bhorgiri, Cheladi, Fagane].',
      'Now, dequeue the level-1 stations in order: Bhorgiri’s [Ambavane, Dhamane] finds Dhamane new — level 2; Cheladi’s [Ambavane, Ekveera, Hadshi] finds Ekveera and Hadshi new — level 2; Fagane’s [Ambavane, Ekveera, Ghodegoan] finds Ghodegoan new — level 2; the census closes at 1 / 3 / 4.',
      'Check the draining dequeues: Dhamane, Ekveera, Hadshi and Ghodegoan each dequeue in FIFO order and find nothing new — every neighbour already discovered — so the visit order is Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan.',
      'Hence the reading the register wants: the order is the queue’s discipline — ch.4’s ring at work — and the frontier IS the level census: level 0 Ambavane; level 1 Bhorgiri, Cheladi, Fagane; level 2 Dhamane, Ekveera, Ghodegoan, Hadshi — the whole network within two hops, at O(V + E).',
    ],
    answer: 'BFS from Ambavane: Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — levels 0 / 1 / 2 with the frontier census 1 / 3 / 4, the whole network within two hops, at O(V + E).',
  },

  {
    kind: 'para',
    text: '**Witness seven — the DFS walk.** The seventh witness is the second walk: depth-first search from Ambavane, the stack’s discipline — ch.5’s recursion at work on the graph, the deepest unvisited offer taken first, the back-out only when the track ends. The visit order: Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane. Read the order as one dive and seven back-outs: the dive follows the first unvisited offer at every station — Ambavane’s list offers Bhorgiri, Bhorgiri’s offers Dhamane, Dhamane’s offers Ekveera, Ekveera’s offers Cheladi, Cheladi’s offers Hadshi, Hadshi’s offers Ghodegoan, Ghodegoan’s offers Fagane — eight stations deep before the first return, and the back-outs then run Fagane → Ghodegoan → Hadshi → Cheladi → Ekveera → Dhamane → Bhorgiri → Ambavane with every remaining offer already visited. One network, one start, two disciplines: the queue rippled level by level; the stack dived.',
  },

  {
    kind: 'algorithm',
    title: 'DFS — the stack’s discipline, from Ambavane',
    lines: [
      { code: 'DFS(G, u)                      — from u = Ambavane', note: 'the recursive go' },
      { code: '  mark u visited', note: 'the census guards the loop' },
      { code: '  for each v in Adj[u]:', note: 'the stored order of the list rules' },
      { code: '    if v not visited:', note: 'the deepest unvisited offer first' },
      { code: '      DFS(G, v)', note: 'dive — return only when v’s whole reach is visited' },
      { code: '  return                        — the back-out', note: 'the stack unwinds one frame' },
    ],
    note: 'On the map from Ambavane: one dive through all eight stations — Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — then seven back-outs. O(V + E): every station visited once, every track touched once.',
  },

  {
    kind: 'example',
    title: 'Illustration 8. The DFS walk, vertex by vertex',
    steps: [
      'Take the start: Ambavane visited; her list [Bhorgiri, Cheladi, Fagane] offers Bhorgiri first — the walk dives without a glance at the other two.',
      'So, follow the dive: Bhorgiri visited; his [Ambavane, Dhamane] offers Dhamane — dive; Dhamane’s [Bhorgiri, Ekveera, Ghodegoan] offers Ekveera — dive; Ekveera’s [Cheladi, Dhamane, Fagane] offers Cheladi — dive; Cheladi’s [Ambavane, Ekveera, Hadshi] offers Hadshi — dive; Hadshi’s [Cheladi, Ghodegoan] offers Ghodegoan — dive; Ghodegoan’s [Dhamane, Fagane, Hadshi] offers Fagane — dive; Fagane visited.',
      'Now, count the dive: eight stations in one straight chain — Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — the recursion reaching depth 8 before its first return.',
      'Check the back-outs: Fagane’s remaining offers are visited, so return; Ghodegoan’s are visited, return; and so on back through Hadshi, Cheladi, Ekveera, Dhamane and Bhorgiri — seven returns, each frame finding nothing new, until Ambavane’s own remaining offers (Cheladi, Fagane) are visited too and the walk closes.',
      'Hence the discipline named: the stack’s — ch.5’s recursive go at work on the graph, the deepest unvisited offer first, the back-out only when the track ends — the same eight stations the queue found, found again in the other order, at the same O(V + E).',
    ],
    answer: 'DFS from Ambavane: Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — one dive to depth 8, then seven back-outs; the stack’s discipline, O(V + E).',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The order honesty — two disciplines, one reachability',
    text: 'Set the two orders side by side and the honesty is structural, not coincidental: both walks visit exactly the eight stations of Ambavane’s component — the same reachability — because both walks follow the same tracks and guard against the same double-visits. The difference is discipline, not coverage: BFS’s frontier IS the level census — the queue holds one level while it discovers the next — while DFS’s walk IS the recursion — one deep chain with back-outs, and no level census at all. And the cost agrees: every station is visited once and every track is touched once on the list representation, so both walks are O(V + E) — 8 + 11 on this map. The register’s standing question exploits exactly this: given a drawn graph and a start, produce either order — and the producer must be the discipline, never memory.',
  },

  {
    kind: 'para',
    text: '**Witness eight — the flood and the unions.** The eighth witness is the event: the monsoon severs four cross-zone tracks — Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane and Dhamane–Ghodegoan — and seven tracks survive: the ring’s five (Ambavane–Cheladi, Cheladi–Hadshi, Hadshi–Ghodegoan, Ghodegoan–Fagane, Fagane–Ambavane), the west spur Ambavane–Bhorgiri, and the East’s own Dhamane–Ekveera. Over the seven survivors the union-find answers the flood’s question. The ledger: six merging unions — the component count falls 8 → 7 → 6 → 5 → 4 → 3 → 2 — and one REFUSED: Ambavane–Fagane, the ring’s closing track, whose FIND reads the same root at both ends, both stations already connected by the ring’s other four tracks. The refusal is the cycle refusing itself: the redundancy the graph’s freedom bought in 8.1, met by the structure that answers connectivity without walking.',
  },

  {
    kind: 'table',
    caption: 'The flood census, re-run — all eleven tracks named with their fate. Seven survive, four are severed, and every severed track is cross-zone.',
    head: ['The track', 'After the monsoon', 'The zone it served'],
    rows: [
      ['Ambavane–Bhorgiri', 'survives', 'inside the West+North'],
      ['Ambavane–Cheladi', 'survives — the ring', 'inside the West+North'],
      ['Ambavane–Fagane', 'survives — the ring’s closing track', 'inside the West+North'],
      ['Bhorgiri–Dhamane', 'SEVERED', 'cross-zone — the west spur east'],
      ['Cheladi–Ekveera', 'SEVERED', 'cross-zone'],
      ['Cheladi–Hadshi', 'survives — the ring', 'inside the West+North'],
      ['Dhamane–Ekveera', 'survives', 'inside the East'],
      ['Dhamane–Ghodegoan', 'SEVERED', 'cross-zone'],
      ['Ekveera–Fagane', 'SEVERED', 'cross-zone'],
      ['Ghodegoan–Fagane', 'survives — the ring', 'inside the West+North'],
      ['Ghodegoan–Hadshi', 'survives — the ring', 'inside the West+North'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 9. The union ledger, walked union by union',
    steps: [
      'Take the survivors in the ledger’s order: the ring’s four tracks first, then the west spur, then the East’s own track, then the ring’s closing track.',
      'So, walk the ring’s four: Ambavane–Cheladi merges (8 → 7, the set {Ambavane, Cheladi}); Cheladi–Hadshi merges (7 → 6); Hadshi–Ghodegoan merges (6 → 5); Ghodegoan–Fagane merges (5 → 4) — and after four merges the ring’s five stations sit in one set built from four tracks.',
      'Now, the two zone-merges: Ambavane–Bhorgiri merges the west spur into the ring set (4 → 3) — the six-station West+North; Dhamane–Ekveera merges the East pair (3 → 2) — the count’s last fall.',
      'Check the refused offer: Fagane–Ambavane, the ring’s closing track — FIND(Fagane) and FIND(Ambavane) return the same root, both ends already connected by the ring’s other four tracks — so the union is REFUSED and the count holds at 2: the cycle from 8.1 refusing itself as redundant.',
      'Hence the ledger’s summary: 7 offers, 6 merging unions, 1 refused, the component count 8 → 2 — and every FIND rode the compressed paths and every UNION hung the shorter tree under the taller, the craft that prices the whole ledger at α(n).',
    ],
    answer: 'The ledger: 8 → 7 → 6 → 5 → 4 over the ring’s four tracks; 4 → 3 at Ambavane–Bhorgiri; 3 → 2 at Dhamane–Ekveera; Fagane–Ambavane REFUSED — one root, the ring’s closing track. Six merges, one refusal, two components.',
  },

  {
    kind: 'para',
    text: '**Witness nine — the after-state.** The last witness is the answer. After the six merging unions the map holds exactly two components: the six-station West+North — Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi — and the East pair, Dhamane with Ekveera. The West+North’s wholeness is arithmetic: six stations held together by six surviving tracks — the ring’s five plus the spur — one more than a spanning tree’s 5, and the one more is the ring, the redundancy the union-find refused. The East’s isolation is arithmetic too: every track that left the East zone is on the severed list, and the zone’s only survivor, Dhamane–Ekveera, stays inside. So the parcels’ question — can they still reach Ambavane? — has the two-part answer the drawing could not give at a glance: from every West+North station, yes; from Dhamane or Ekveera, no. And the answer cost no walk at all: six unions and one refusal, each priced in the near-constant craft.',
  },

  {
    kind: 'example',
    title: 'Illustration 10. The after-state census, verified both ways',
    steps: [
      'Take the two sets the six merges built: the six-station West+North — Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi — and the East pair — Dhamane, Ekveera.',
      'So, verify the West+North from inside: six surviving tracks hold the six stations — the ring’s five plus Ambavane–Bhorgiri — and 6 tracks on 6 stations is one beyond the spanning tree’s 5: exactly one cycle, the ring, exactly one redundant track, the refused Fagane–Ambavane.',
      'Now, verify the East’s isolation from outside: all four tracks leaving the East zone are on the severed list — Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane, Dhamane–Ghodegoan — and the zone’s only survivor, Dhamane–Ekveera, stays inside; the East pair is an island.',
      'Check the parcels’ question against the two sets: from any West+North station the parcels still reach Ambavane — over the ring, over the spur; from Dhamane or Ekveera they do not — the answer the drawing could not give at a glance, given by FIND in α(n).',
      'Hence the census: 8 stations, 2 components, 6 + 2 — and the component count is the union ledger’s last line, 8 → 2, the flood’s whole story in one number.',
    ],
    answer: 'Two components: the six-station West+North (six tracks survive inside — the ring’s five plus the spur) and the East pair [Dhamane, Ekveera] (one track inside, all four exits severed). The parcels reach Ambavane from the West+North only.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The craft, recited — and the Kruskal doorstep',
    text: 'The near-constant claim has a name and two moves. The moves: FIND with path compression — every walked path is re-pointed at the root, so the next FIND along the same lane rides one hop; and UNION by rank — the shorter tree is hung under the taller’s root, so the forest stays shallow. The name: the amortized bound is the inverse Ackermann α(n), a function that grows so slowly it stays under 5 for any addressable n — “effectively constant” means exactly that, and the proof is not needed here; the bound is named and used. And the doorstep this craft opens: the Algorithms book’s minimum-spanning-tree ride — Kruskal’s algorithm — is this engine at scale, sorting the edges and refusing exactly the tracks whose ends are already connected, the refused ring track its standing picture. That family belongs to the Algorithms book — cross-referenced here, never duplicated.',
  },
]
