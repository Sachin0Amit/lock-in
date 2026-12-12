import type { Block } from '../../../src/data/library/types'

/* Seat 8.2 — “Representations: Matrix versus List”. Part C: the LAST
   third — THE QUERIES PRICED (pins B04, B05: the edge query — the
   matrix’s one-cell read O(1), failure-proof, against the list’s chain
   walk O(deg), the failed query Ekveera–Ghodegoan paying the full
   degree 3; the degree query — the list’s one-read length O(1) against
   the matrix’s 8-cell row walk with 3 hits), the CHOICE TABLE on one
   plate (pin B06) and the door to lesson 8.3’s traversals — plus the
   quiz (pinned key [1, 3, 0, 4, 0]) and the exercises (7 questions
   across L1/L2/L3) with the two SOLUTION builders from part A:
   ds82SpacePriceSvg() (the 64-vs-22 census) and ds82QuerySvg() (the
   two queries priced). */

export const blocks82c: Block[] = [
  { kind: 'heading', text: 'The queries priced — one cell against one walk' },

  {
    kind: 'para',
    text: 'Two questions dominate the desk’s day, and every network application asks them at scale. The edge query — “is there a track u–v?” — is the membership question: the parcels desk asks it before routing anything anywhere, and it is the first question any algorithm touching the network asks too. The degree query — “how many tracks touch u?” — is the counting question: the maintenance planner asks it before sending crews, and any algorithm that budgets work by station asks it as well. Price both under both storages, and the choice between the storages stops being taste and becomes arithmetic — four numbers, two winners, one plate.',
  },

  {
    kind: 'para',
    text: 'Under the square, the edge query is one read. “Is there a track Ambavane–Fagane?” computes the address 0 × 8 + 5, fetches cell (A, F), and reads 1: yes — one arithmetic, one fetch, O(1). The failure case prices identically, and this is the square’s quiet strength: “is there a track Ekveera–Ghodegoan?” reads cell (E, G), finds 0, and answers no in the same single read — the square cannot be made to walk, because the answer’s address exists before the question is asked, whatever the answer turns out to be. Under the list, the same query is a walk. Ambavane’s chain is read node by node: Bhorgiri — not Fagane; Cheladi — not Fagane; Fagane — yes, on the third read: O(deg(A)) = 3. And the failure case prices the walk’s worst: Ekveera’s chain holds Cheladi, Dhamane and Fagane — all three are read, none is Ghodegoan, and only the null tail can say no. A failed membership query always pays the full degree, every entry, every time.',
  },

  {
    kind: 'example',
    title: 'Illustration 4. “Is there a track Ambavane–Fagane?” — priced both ways',
    steps: [
      'Take the query as the parcels desk asks it, and price it under the square first: the address of (A, F) is 0 × 8 + 5 = 5 — one multiply, one add.',
      'So, the read: cell 5 of the row-major line holds 1 — the answer is yes, in one fetch, O(1); the mirror (F, A) at address 40 was never needed, because the question was asked at Ambavane.',
      'Now, the same query under the list: Ambavane’s head is read, and the chain is walked — Bhorgiri, read, not Fagane (1); Cheladi, read, not Fagane (2); Fagane, read — yes (3).',
      'Check the count: three node reads against one cell read — O(deg(A)) = 3 against O(1) — and the walk could only have been longer for a station of higher degree; on this map the maximum degree is 3, so three reads is the worst the list can pay.',
      'Hence the first price of the choice plate: the edge query belongs to the square — one cell, found or not — while the list pays its own degree for every membership question, and would pay it even to answer yes.',
    ],
    answer: 'The square answers in one read — cell (A, F) = 1, O(1); the list walks Ambavane’s three entries — Bhorgiri, Cheladi, Fagane — and answers yes on the third read, O(deg(A)) = 3.',
  },

  {
    kind: 'example',
    title: 'Illustration 5. The failed query — Ekveera–Ghodegoan, the full degree paid',
    steps: [
      'Take the negative question: no track joins Ekveera and Ghodegoan — the two stations sit two hops apart through Dhamane, Ekveera → Dhamane → Ghodegoan, but no single track runs between them.',
      'So, the square prices it: the cell (E, G) sits at the address 4 × 8 + 6 = 38 — one fetch reads 0, and the answer is no: the failure cost exactly what a success would have cost, one read.',
      'Now, the list prices it: Ekveera’s chain is walked — Cheladi, read, not Ghodegoan (1); Dhamane, read, not Ghodegoan (2); Fagane, read, not Ghodegoan (3); the null tail, read — no.',
      'Check the arithmetic of the failure: all 3 entries read — the full degree, deg(Ekveera) = 3 — because nothing but the tail can end the walk: a failed membership query cannot stop early, ever.',
      'Hence the honest asymmetry: the square’s O(1) is failure-proof — the cell’s address never depended on the answer — while the list’s failure is its worst case, the degree paid in full. On this map that is 3 reads against 1; on a hub of degree d it is d against 1, the price the walk cannot refuse.',
    ],
    answer: 'The failed query costs the square one read — cell (E, G) = 0, O(1) — and the list its full degree: all three of Ekveera’s entries read before the null tail can say no.',
  },

  {
    kind: 'algorithm',
    title: 'THE TWO QUERIES UNDER BOTH STORAGES — four verbs, four prices',
    lines: [
      { code: 'EDGE-MATRIX(M, u, v): return M[u][v]', note: 'one address, one fetch — O(1), found or not' },
      { code: 'EDGE-LIST(Adj, u, v):', note: 'the walk — the list’s only way to membership' },
      { code: '  x ← Adj[u].head', note: 'Bhorgiri’s node first, for Ambavane’s query' },
      { code: '  while x ≠ NIL and x.neighbour ≠ v:', note: 'read, mismatch, hop — the pointer craft of chapter 3' },
      { code: '    x ← x.next', note: 'Cheladi, then Fagane — three reads when v is Fagane' },
      { code: '  return x ≠ NIL', note: 'the tail is the only “no” — a failure pays the full degree' },
      { code: 'DEG-MATRIX(M, u): count ← 0', note: 'no cell holds the degree — it must be computed' },
      { code: '  for j in 0..V-1: count ← count + M[u][j]', note: 'the row walk — 8 cells read, 3 hits, O(V)' },
      { code: 'DEG-LIST(Adj, u): return Adj[u].length', note: 'the count IS the length — one read at the head, O(1)' },
    ],
    note: 'The four prices on one plate: the square owns membership — one cell either way; the list owns the degree — its length field. A bare chain with no length field still answers the degree in O(deg(u)) reads, under the square’s O(V) on this map, but the census keeps the field and the O(1).',
  },

  {
    kind: 'para',
    text: 'The degree query reverses the ownership. Under the list, the count IS the length: the desk reads Ambavane’s head, and the length field answers 3 — one read, O(1), the chain itself never entered. Under the square, no cell holds the degree, because the square stores pairs, not counts: the degree is the row’s sum, and summing means reading. Ambavane’s row is scanned cell by cell — (A, A) 0, (A, B) 1, (A, C) 1, (A, D) 0, (A, E) 0, (A, F) 1, (A, G) 0, (A, H) 0 — eight cells read, three hits counted, O(V). The census is exact on this map: 1 read against 8; and the square’s bill grows with the station count, V reads for every degree question on any map whatever, while the list’s stays at one read whatever the map.',
  },

  {
    kind: 'example',
    title: 'Illustration 6. Ambavane’s degree — priced both ways',
    steps: [
      'Take the counting question and price the list first: the desk reads Ambavane’s head, and the length field answers 3 — one read, O(1); the chain of Bhorgiri, Cheladi and Fagane is never entered.',
      'So, the square’s turn: no cell holds the answer — the degree is the row sum, so the desk reads row A cell by cell: (A, A) 0, (A, B) 1, (A, C) 1, (A, D) 0, (A, E) 0, (A, F) 1, (A, G) 0, (A, H) 0.',
      'Now, the count: eight cells read, three 1s found — the census’s degree 3, but paid in 8 reads, O(V).',
      'Check the contrast at the map’s quietest station: Hadshi’s degree 2 costs the list the same single read of its length field, and the square the same 8-cell scan of row H — the square’s degree bill is V reads whatever the degree, the list’s one read whatever the degree.',
      'Hence the second price of the choice plate: the degree query belongs to the list, and it is not a close call — the square computes what the list stores.',
    ],
    answer: 'The list answers 3 in one read — the length IS the degree; the square reads all eight cells of row A and counts 3 hits — one read against eight, O(1) against O(V).',
  },

  {
    kind: 'table',
    caption: 'The choice plate: the census of prices on the maintenance map. The square owns the membership question; the list owns the degree and the neighbourhood; the traversal door — the verb lesson 8.3 rides — prices the whole map at O(V + E) on the list against O(V²) on the square.',
    head: ['The verb', 'The adjacency matrix', 'The adjacency list'],
    rows: [
      ['Space', 'V² = 64 cells, whatever the tracks', 'V + 2E = 30 — 22 entries + 8 heads'],
      ['The edge query (“track u–v?”)', 'one cell read — O(1), failure-proof', 'the chain walk — O(deg(u)); a failure pays the full degree'],
      ['The degree query (“tracks touching u?”)', 'the row walk — O(V): 8 cells read for 3 hits', 'the length at the head — O(1): the count IS the length'],
      ['Enumerating u’s neighbours', 'scan the row — O(V) per station', 'walk the chain — O(deg(u)) reads'],
      ['The traversal door (8.3)', 'every enumeration is V cells — O(V²) over the map', 'every entry once — O(V + E): 8 + 11 = 19 touches'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the plate as a desk reads it — by workload, not by taste. A membership-heavy desk, routing parcels where every label asks “track u–v?” before anything else, buys the square, and buys it even on the sparse map, because the O(1) edge test does not care how empty the register is. A walk-heavy desk, planning inspection rounds that name neighbourhood after neighbourhood, buys the list, because every enumeration walks deg(u) entries against the square’s full row of V. And the traversal door settles the chapter’s own choice: the walks of lesson 8.3 live on the lists, where the whole map is enumerated in V + E = 19 touches and would cost V² = 64 cell scans on the square. The maintenance desk — sparse map, walk-dominated work — chooses the list. A dense parcel hub with a membership-heavy day would choose the square. Neither choice is a law, and the plate is the reason.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE GATE S4 LENS — the representation census',
    text: 'The Section 4 register carries this whole lesson as standing families, and every member is census arithmetic. The cell census: an undirected network’s matrix holds twice the register in non-zero cells — 22 non-zero means 11 tracks — and a diagonal 1 means a self-track (this map’s diagonal is empty: none exist). The space census: V² against V + 2E — know both prices and which variable each depends on; the dense tie V + 2 × C(V, 2) = V² is a favourite, and on 8 stations it reads 8 + 56 = 64. The query census: which storage answers the edge test in O(1) — the matrix — and which answers the degree in O(1) — the list, at its head; swapping the two owners is the standing trap. The traversal census: a walk over the list costs O(V + E), over the square O(V²) — price the storage before choosing the algorithm. And the after-state census: a severed track is two cell-writes on the square, two unlinks on the list — the flood family of lesson 8.4, priced here.',
  },

  { kind: 'heading', text: 'The choice — and the door to the walks' },

  {
    kind: 'para',
    text: 'The lesson’s censuses assemble into one paragraph. The same register of 8 stations and 11 tracks stores twice: as a 64-cell square — 22 ones, 42 zeros, the diagonal empty — or as 8 chains holding 22 entries, the undirected doubling named honestly. The space census: 64 cells whatever the tracks, against 30 heads-and-entries riding the tracks — the list’s win on the sparse map, the exact tie on the dense one, 8 + 56 = 64. The query census: the square’s one-cell edge test, failure-proof; the list’s one-read degree, the count IS the length; enumeration walking the chain while the square scans its row. Neither storage wins outright; each owns one verb and rents the other, and the engineering choice is a workload question the plate prices. One honest footnote completes the picture: a third storage exists between the two — an adjacency set per row, chapter 7’s hash answering membership without the square’s space — and the trade it makes is exactly this lesson’s trade, priced on the same two queries; the chapter prices the two canonical storages and leaves the hybrid as a named door.',
  },

  {
    kind: 'para',
    text: 'The chapter’s road runs on from here along the list. Lesson 8.3 asks the walk question — reach, and in what order — and its two disciplines read exactly the chains of this lesson, in exactly their alphabetical order: the queue’s breadth-first frontier and the stack’s depth-first dive both enumerate neighbours by walking the lists, which is why the whole traversal prices at O(V + E) — every head read once, every entry walked once, 19 touches on this map — where the square would pay V² = 64 cell scans for the same reachability. Lesson 8.4 asks the resilience question — which islands stand after the monsoon severs the four cross-zone tracks — and its union-find needs no storage beyond the register itself, though its after-state is priced by this lesson’s arithmetic: the severing is two unlinks per track on the list, two cell-writes on the square, and the survivors’ census — 14 non-zero cells, 50 zeros, 14 entries — is this lesson’s audit run on the flood. And beyond the book, the Algorithms shelf’s graph families — the spanning-tree ride on the union-find, the shortest-path ride on the priority queue of 6.3 — all begin by assuming one of this lesson’s two storages underneath: the representation is the first engineering decision every graph algorithm inherits, and now it has a price tag.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The engine builds the maintenance map’s adjacency matrix. What is the honest census of the square?',
        options: [
          '64 cells, 11 non-zero — one cell per track, the square storing the register once over.',
          '64 cells, 22 non-zero — each of the 11 tracks writes its symmetric pair of 1s, 2 × 11 in all — and the other 42 cells read 0, with the 8 diagonal cells empty because no station tracks to itself.',
          '64 cells, 42 non-zero — the zeros are the rare exception on this sparse map.',
          '64 cells, 56 non-zero — every off-diagonal pair of stations shares a track on the maintenance map.',
          '64 cells, 28 non-zero — one cell for each unordered pair of stations that shares a track.',
        ],
        answer: 1,
        explain:
          'Option 1 is the engine’s census: 8 × 8 = 64 cells; the register’s 11 tracks each write two cells — (u, v) and (v, u) — giving 22 non-zero, the symmetric pairs; the remaining 42 cells read 0, and the diagonal’s 8 cells are empty because the map holds no self-tracks. Option 0 stores the register once — the doubling error: an undirected graph’s square writes each track twice, which is why the census is 22, not 11. Option 2 swaps the roles: 42 is the zero count — the non-zero cells are the rare ones on this sparse map, and there are 22 of them. Option 3 quotes the dense counterfactual: 56 non-zero is what every-pair-tracked would write (2 × 28); this map tracks 11 of the 28 possible pairs. Option 4 counts unordered pairs — 28 is the number of possible pairs and 11 of them are tracked — but the square owns a cell for every ordered pair, and a tracked pair occupies two cells, not one.',
      },
      {
        q: 'The space census on the maintenance map: what do the two storages pay, in the chapter’s counting of cells and entries?',
        options: [
          'The matrix pays 11 cells — one per track — and the list pays 22 entries: the list loses.',
          'Both pay the same — the matrix’s 64 cells and the list’s total balance exactly on this map.',
          'The matrix pays only its 22 non-zero cells — the 42 zeros are not stored, since a 0 is the absence of a track and absences are free.',
          'The matrix pays 64 cells whatever the tracks; the list pays 2E = 22 entries — 30 with its 8 heads — so the list wins the sparse map’s census.',
          'The matrix pays 64 cells and the list pays 8 entries — one per station head, the chains being free.',
        ],
        answer: 3,
        explain:
          'Option 3 is the census: the square is sized by the station count alone — 8² = 64, stored in full, zeros included — while the list rides the register: 2E = 22 entries plus the V = 8 heads, 30 in all; on a map tracking only 11 of 28 possible pairs, 30 against 64 is the sparse win. Option 0 shrinks the square to one cell per track — the square never stores a register “once over”; every ordered pair owns a cell whether or not a track runs there. Option 1 awards the dense tie to the sparse map: 30 equals 64 only when every pair is tracked, 2E = 56 and 8 + 56 = 64. Option 2 is the classic “zeros are free” error — a cell reading 0 is stored exactly like a cell reading 1, and the square’s price is 64 cells, not 22. Option 4 forgets the cargo: the heads are only the starting points, and the 22 neighbour entries are the list’s actual freight — the doubling the handshake counts.',
      },
      {
        q: 'The parcels desk asks the edge query: “is there a track Ambavane–Fagane?” How do the two storages answer, and at what price?',
        options: [
          'The matrix computes the address of (A, F) — 0 × 8 + 5 — and reads 1 in a single fetch, O(1); the list walks Ambavane’s chain — Bhorgiri (read 1), Cheladi (read 2), Fagane (read 3, yes) — paying O(deg(A)) = 3 reads.',
          'The matrix walks row A cell by cell until Fagane’s column appears, O(V); the list reads the length field at Ambavane’s head, O(1).',
          'Both answer in O(1): the matrix by its one cell, the list by the head’s length field — the count answers membership too.',
          'The matrix must read the symmetric pair (A, F) and (F, A) before answering — two reads — while the list finds Fagane at Ambavane’s head in one read.',
          'The matrix answers from the row sum — 3 tracks touch Ambavane, so yes — while the list must walk the whole register of 11 tracks.',
        ],
        answer: 0,
        explain:
          'Option 0 is the priced plate: the square’s edge test is one arithmetic and one fetch — cell (A, F) = 1, found in O(1) — while the list’s test is a chain walk: three node reads for Ambavane, O(deg(A)) = 3, the hit landing on the third read because the chapter’s chain order is alphabetical. Option 1 swaps the two queries’ owners — the row walk is the degree query’s price on the matrix, and the length field answers counts, never membership. Option 2 awards the list an O(1) it does not own: the length says how many neighbours, never which — membership demands the walk. Option 3 double-fetches: the square reads one cell, and the symmetry guarantees the mirror’s value — reading both is redundant, not required. Option 4 invents a degree-to-membership inference — knowing Ambavane has 3 tracks says nothing about which 3 — and the list never touches the register; it walks one chain only.',
      },
      {
        q: 'The maintenance planner asks the degree query: “how many tracks touch Ambavane?” Price both storages honestly.',
        options: [
          'Both answer in O(1): the matrix reads a degree field stored beside the row, and the list reads its length field.',
          'The matrix answers in O(1) — the row’s sum is stored with it — while the list must walk its chain to count it, O(deg).',
          'The matrix walks its row of 8 cells and counts 3 hits, O(V); the list must also walk its chain of 3 entries to count them, O(deg) — the query is a tie on this map.',
          'The list answers by walking every other station’s chain to see who names Ambavane — O(V + E) — while the matrix reads one cell.',
          'The list answers by the length at the head — the count IS the length, one read, O(1); the matrix has no degree cell and must walk row A: 8 cells read, 3 hits, O(V).',
        ],
        answer: 4,
        explain:
          'Option 4 is the honest plate: the list stores the count as the chain’s length — one read at the head, O(1) — while the square stores pairs, not degrees, and computes the answer by scanning row A cell by cell: eight reads, three 1s, O(V). Option 0 invents a degree field for the matrix — no such cell exists; the degree is the row’s sum, not a stored value. Option 1 hands the stored field to the wrong storage and then underprices the list: even a bare chain without a length field counts itself in deg(u) = 3 reads, never the row’s 8. Option 2 calls it a tie — 3 reads against 8 is the list’s win even without the length field, and with the field it is 1 against 8. Option 3 prices a census nobody asked for: scanning every chain to count one station’s tracks is O(V + E) work that the head’s length field settles in one read — and the matrix reads one cell only when the question is membership, not counting.',
      },
      {
        q: 'The counterfactual census: suppose the valley tracked every possible pair — the dense map. What does the space census read then?',
        options: [
          '28 tracks — C(8, 2) = 8 × 7 / 2; the square’s 64 cells carry 56 non-zero (2 × 28) with only the 8 diagonal zeros left — honest structure — and the list’s entries rise to 56, so 8 + 56 = 64: the tie.',
          'The list keeps its sparse win: 22 entries against 64 cells — the doubling stays at 2 × 11 whatever the register holds.',
          'The square’s census doubles too: 128 cells for 28 tracks, so the matrix loses the dense map as well.',
          '28 tracks write 28 non-zero cells — one per track — and the list pays 28 entries: a second tie, at 28.',
          'The dense map favours the list more than the sparse one — more entries to store means the list pulls further ahead.',
        ],
        answer: 0,
        explain:
          'Option 0 is the dense census: every pair tracked means C(8, 2) = 28 tracks; the square writes 2 × 28 = 56 non-zero cells, leaving only its empty diagonal — 8 honest zeros, the no-self-track law — while the list’s entries rise to 2E = 56 and the head-inclusive census reads 8 + 56 = 64 = 8²: the exact tie, the sparse win gone. Option 1 freezes the sparse numbers — 22 entries is 2 × 11, and the dense register holds 28 tracks, not 11. Option 2 invents a second square: the station count still fixes 64 cells; density paints cells, it does not resize the square. Option 3 makes the doubling error twice over — undirected storage writes 56 entries and 56 non-zero cells, never one per track. Option 4 reverses the census: the list wins by scarcity, and the more of the square the register fills, the less there is to skip — at the maximum the two storages meet at 64.',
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
            q: 'Ambavane’s row and Ambavane’s chain. Write the matrix row A and the list Adj[A] from the register; read the degree off each; and name each storage’s price for that counting question.',
            solution: [
              'Take the register’s tracks touching Ambavane: Ambavane–Bhorgiri, Ambavane–Cheladi, Ambavane–Fagane — the ring of five’s closing track among them.',
              'So, the row: cells (A, B), (A, C) and (A, F) read 1, and the other five — (A, A), (A, D), (A, E), (A, G), (A, H) — read 0: the row is 0 1 1 0 0 1 0 0, the diagonal cell (A, A) empty because no self-track exists.',
              'Now, the chain: Adj[A] reads Bhorgiri → Cheladi → Fagane in the chapter’s alphabetical order — three entries, three nodes of chapter 3’s craft, the null tail closing the chain.',
              'Check the degree both ways: the row sums to 3 — eight cells read, three hits, O(V) — while the chain’s length field says 3 in one read, O(1): the count IS the length.',
              'Hence the same number, two prices: the square computes its degree by an 8-cell row walk, the list stores it as a length — the degree query belongs to the list, and this exercise has walked both bills.',
            ],
            answer: 'Row A is 0 1 1 0 0 1 0 0 and Adj[A] is Bhorgiri → Cheladi → Fagane; the degree is 3 either way — but the square pays an 8-cell row walk, O(V), against the list’s single length read, O(1).',
          },
          {
            q: 'The 64-cell audit. From V = 8 and E = 11 alone, count the square’s non-zero cells, its zero cells, and the trackless pairs; then verify that the whole census closes.',
            solution: [
              'Take the two inputs the register gives — 8 stations in the fixed order, 11 tracks — plus the map’s two standing laws: no self-tracks and no parallel tracks.',
              'So, the square: 8 × 8 = 64 cells, and each of the 11 tracks writes its symmetric pair — 2 × 11 = 22 non-zero cells, no more, no fewer.',
              'Now, the zeros: 64 − 22 = 42 in all; the diagonal holds 8 of them (no self-tracks), leaving 34 off-diagonal zeros — 17 trackless pairs at two cells each.',
              'Check the pair arithmetic: C(8, 2) = 8 × 7 / 2 = 28 possible pairs, 11 tracked, so 28 − 11 = 17 trackless — and 8 + 2 × 17 = 42 closes the zero census exactly.',
              'Hence the full audit: 22 non-zero + 42 zero = 64, every cell accounted — and nothing beyond V, E and the map’s two laws was needed to write it.',
            ],
            answer: '22 non-zero (2 × 11), 42 zero (8 diagonal + 2 × 17 trackless), 17 trackless pairs of the 28 possible — and 22 + 42 = 64 closes the audit.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The failed query, priced twice. The desk asks “is there a track Ekveera–Ghodegoan?” — no such track exists. Price the failure under both storages, and state the law about failures that the pricing witnesses.',
            solution: [
              'Take the failure under the square first: the address of (E, G) is 4 × 8 + 6 = 38 — one fetch reads 0, and the answer is no, at the same price a yes would have cost.',
              'So, the failure under the list: Ekveera’s chain is walked — Cheladi, read, not Ghodegoan; Dhamane, read, not Ghodegoan; Fagane, read, not Ghodegoan — and the null tail ends the walk.',
              'Now, the count: three node reads, deg(Ekveera) = 3 — the full degree, every entry — because only the tail can say no: a failed membership query cannot stop early.',
              'Check the asymmetry the two prices witness: the square’s O(1) is failure-proof — the cell’s address existed before the question was asked, whatever the answer — while the list’s failure is its worst case, the degree paid in full.',
              'Hence the law: on this map the failure costs 1 read against 3 — in general O(1) against O(deg(u)) — and a membership-heavy desk on a network of high-degree hubs buys the square for exactly this reason.',
            ],
            answer: 'The square pays one read — cell (E, G) = 0 — and the list pays its full degree: Cheladi, Dhamane and Fagane all read before the null tail can say no. Failures are failure-proof only on the square; on the list, a failure always costs deg(u).',
            figures: [
              {
                caption:
                  'The two queries priced for this solution: the edge query — the matrix’s single amber cell (A, F) = 1 against the list’s three-read walk of Ambavane’s chain — and the failed query Ekveera–Ghodegoan, where the matrix still reads one cell while the list walks Ekveera’s full chain of three before the null tail can say no; the degree query closes the plate with the list’s one-read length field against the matrix’s 8-cell row walk.',
                svg: ds82QuerySvg(),
              },
            ],
          },
          {
            q: 'The flood’s after-state, repriced. The monsoon severs the four cross-zone tracks — Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane, Dhamane–Ghodegoan — leaving 7. Give the after-state census of both storages: the square’s non-zero and zero cells, and the lists’ new lengths — and name the one station whose storage never changed at all.',
            solution: [
              'Take the survivors: 11 − 4 = 7 tracks — Ambavane–Bhorgiri, Ambavane–Cheladi, Ambavane–Fagane, Cheladi–Hadshi, Dhamane–Ekveera, Fagane–Ghodegoan, Ghodegoan–Hadshi.',
              'So, the square’s after-census: each survivor writes its symmetric pair — 2 × 7 = 14 non-zero cells — and 64 − 14 = 50 cells read 0, the diagonal still empty.',
              'Now, the lists, head by head: Ambavane [Bhorgiri, Cheladi, Fagane] (3); Bhorgiri [Ambavane] (1); Cheladi [Ambavane, Hadshi] (2); Dhamane [Ekveera] (1); Ekveera [Dhamane] (1); Fagane [Ambavane, Ghodegoan] (2); Ghodegoan [Fagane, Hadshi] (2); Hadshi [Cheladi, Ghodegoan] (2).',
              'Check the entry census: 3 + 1 + 2 + 1 + 1 + 2 + 2 + 2 = 14 = 2 × 7 — the handshake on the after-state, and the square’s 14 non-zero cells and the list’s 14 entries are the same 14 sightings, one for one.',
              'Hence the unchanged station: Ambavane — none of its three tracks was severed, so its row and its chain read exactly as before the flood, while the other seven stations all shrank. The after-state’s components are lesson 8.4’s business; this exercise prices only the storage, and the storage says 14 and 50.',
            ],
            answer: 'The after-square holds 14 non-zero cells and 50 zeros; the after-lists hold 14 entries with lengths 3, 1, 2, 1, 1, 2, 2, 2; and Ambavane alone is unchanged — all three of its tracks survived the flood.',
          },
          {
            q: 'The space census on one plate. Price the two storages on the maintenance map; then price them again on the dense counterfactual; and state exactly where the maintenance map sits between the two censuses.',
            solution: [
              'Take the maintenance map’s register: V = 8 stations, E = 11 tracks — 11 of the 28 possible pairs tracked, the sparse regime.',
              'So, the prices on the map: the square pays V² = 64 cells whatever the register; the list pays V + 2E = 8 + 22 = 30, of which 22 are entries — and 30 against 64 is the list’s win.',
              'Now, the dense counterfactual: every pair tracked means C(8, 2) = 28 tracks; the square still pays 64 — now with 56 non-zero cells and only the 8 diagonal zeros, honest structure — while the list pays 8 + 56 = 64: the exact tie.',
              'Check the placement: the maintenance map’s 2E = 22 entries sit far below the dense line’s 56 — the register holds 11 of 28 possible pairs, so the list stores 22 of the 56 entries it would carry when full, and the win 30 against 64 narrows by two entries per added track.',
              'Hence the honest sentence: the list wins the space census on this map because this map is sparse — and the win disappears only at the maximum, where both storages read 64.',
            ],
            answer: 'The maintenance map: 64 cells against 30 heads-and-entries, 22 in entries alone; the dense map: 64 against 64 — the tie; the map sits at 11 of 28 possible pairs, 22 of the 56 full-register entries — the sparse regime, and the list’s win is its census.',
            figures: [
              {
                caption:
                  'The space price plate for this solution: the 64-cell square with its 22 blue non-zero cells beside the list’s 8 amber heads and 22 blue entries; the census lines price 30 against 64 on the maintenance map, and the dense counterfactual strip closes the gap to the tie 8 + 56 = 64.',
                svg: ds82SpacePriceSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The four queries on one plate. Price, under both storages: the successful edge query Ambavane–Fagane, the failed edge query Ekveera–Ghodegoan, the degree query at Ambavane, and the enumeration of Ambavane’s neighbours. Then say which storage owns which verb, and what the enumeration price decides for lesson 8.3.',
            solution: [
              'Take the four verbs one at a time, with prices from the censuses this lesson printed.',
              'So, the successful edge query: the square reads cell (A, F) = 1 in one fetch, O(1); the list walks Bhorgiri, Cheladi, Fagane — three reads, O(deg(A)) = 3 — the square’s verb.',
              'Now, the failed edge query: the square reads cell (E, G) = 0, the same one fetch, O(1) — failure-proof; the list reads Ekveera’s whole chain — Cheladi, Dhamane, Fagane, then the tail — the full degree 3, its worst case.',
              'Check the degree and the enumeration: the degree reads the list’s length field, 3, in one read, O(1), against the square’s row walk — 8 cells, 3 hits, O(V); the enumeration of Ambavane’s neighbours walks the chain’s 3 entries, O(deg), against the square’s 8-cell row scan, O(V) — both the list’s verbs.',
              'Hence the ownership: the square owns membership — one cell, found or not; the list owns counting and the neighbourhood — the length and the walk. And the enumeration price is why 8.3’s traversals ride the lists: the whole map enumerates in V + E = 19 touches against the square’s V² = 64 cell scans.',
            ],
            answer: 'Edge query: 1 read on the square against 3 on the list — and the failure prices 1 against the full degree 3; degree query: 1 read on the list against 8 on the square; enumeration: 3 reads on the list against 8 on the square. The square owns membership; the list owns the neighbourhood — and the traversals of 8.3 follow the enumeration to the list.',
          },
          {
            q: 'The examiner’s reverse census. An undirected network on 8 stations has an adjacency matrix with 22 non-zero cells, none on the diagonal. Recover the track count and the trackless-pair count; verify the handshake from the row sums 3, 2, 3, 3, 3, 3, 3, 2; and price the dense completion — how many non-zero cells the square gains, and what the list’s census would then read.',
            solution: [
              'Take the given matrix: 8 × 8 = 64 cells, 22 non-zero, the diagonal all zero — so every non-zero cell is one half of a symmetric pair, and no self-track exists to complicate the count.',
              'So, the track count: 22 / 2 = 11 tracks — the square stores each undirected track twice, and 2 × 11 = 22 recovers the register from the cells alone.',
              'Now, the trackless pairs: C(8, 2) = 28 possible pairs, 11 tracked, so 17 pairs share no track — 34 off-diagonal zeros — and with the 8 diagonal zeros the zero census is 42: 22 + 42 = 64, the audit closed.',
              'Check the handshake: the row sums 3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2 × 11 — the degrees are exactly the row sums, their total is exactly the non-zero census, and one law has now been counted three ways: ends, cells, entries.',
              'Hence the dense completion: tracking the 17 missing pairs adds 2 × 17 = 34 non-zero cells — 56 in all, only the diagonal left zero — and the list would carry 2 × 28 = 56 entries, so with its heads the census reads 8 + 56 = 64: the tie, and the examiner’s answer complete.',
            ],
            answer: '11 tracks, 17 trackless pairs (34 off-diagonal zeros plus the 8 diagonal = 42 zeros; 22 + 42 = 64); the row sums verify 22 = 2 × 11; the dense completion adds 34 non-zero cells for 56, and the list reads 8 + 56 = 64 — the tie.',
          },
        ],
      },
    ],
  },
]
