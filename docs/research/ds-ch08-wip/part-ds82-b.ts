import type { Block } from '../../../src/data/library/types'

/* Seat 8.2 — “Representations: Matrix versus List”. Part B: the MIDDLE
   third — THE LIST (pin B02: the adjacency list’s 22 entries, 11 tracks
   × 2 directions, the undirected storage doubled and named honestly —
   Ambavane’s [Bhorgiri, Cheladi, Fagane] and the rest of the census,
   chapter 3’s pointer craft riding, the alphabetical order convention
   that 8.3’s walks read) and THE SPACE PRICE (pin B03: the dense
   matrix V² = 64 cells whatever the tracks against the sparse list’s
   V + 2E = 30 — 22 entries riding the register; the sparse maintenance
   map’s census 22 against 64; the dense counterfactual’s 28 tracks,
   56 non-zero cells and the tie 8 + 56 = 64, the matrix’s zeros become
   honest structure). */

export const blocks82b: Block[] = [
  { kind: 'heading', text: 'The adjacency list — the pointer craft rides again' },

  {
    kind: 'para',
    text: 'The other storage begins from the other side of the question. The square answers “which pairs?” by position; the list answers “who stands next to me?” by naming — and it never names a neighbour that does not exist. Build it: an array of V = 8 heads, one per station, in the same fixed alphabetical order as the square’s rows; and each head owns a linked chain whose nodes name, one node per entry, every station joined to it by a track. Ambavane’s head owns the chain Bhorgiri → Cheladi → Fagane; Bhorgiri’s owns Ambavane → Dhamane; Hadshi’s owns Cheladi → Ghodegoan. This is chapter 3’s pointer craft exactly — the same node, the same next arrow, the same null tail — now doing graph work: the chains ARE the map’s adjacency, stored as “reachable from here”, with not one cell anywhere for a pair that lacks a track.',
  },

  {
    kind: 'para',
    text: 'The honesty of the doubling must be named before anything else, because it is the list’s signature fact: an undirected graph’s list stores every track twice. The track Ambavane–Fagane lives as the node Fagane in Ambavane’s chain and as the node Ambavane in Fagane’s chain — eleven tracks × two directions each = 22 entries, the undirected storage doubled and named honestly. The full census, head by head: Ambavane’s chain holds 3 entries, Bhorgiri’s 2, Cheladi’s 3, Dhamane’s 3, Ekveera’s 3, Fagane’s 3, Ghodegoan’s 3, Hadshi’s 2 — sum 22 = 2 × 11, the handshake lemma again, now a chain-length census. And the order inside each chain is alphabetical, the convention this chapter fixes: any order is a legal list, but the fixed convention is what makes the censuses reproducible — lesson 8.3’s breadth-first walk from Ambavane meets the neighbours as Bhorgiri, Cheladi, Fagane precisely because that is this chain’s order, and the whole traversal discipline is reproducible off the page for exactly that reason.',
  },

  {
    kind: 'figure',
    caption: 'The adjacency list of the maintenance map: eight head boxes — one per station, in the fixed order — each owning the linked chain of its neighbours, drawn with chapter 3’s pointer craft: node, arrow, null tail. The length chips read 3 · 2 · 3 · 3 · 3 · 3 · 3 · 2 — the degree census — and the entries total 22 = 11 tracks × 2 directions, the undirected doubling the panel names honestly.',
    svg: ds82ListSvg(),
  },

  {
    kind: 'table',
    caption: 'The list census: every head, its chain of neighbours in the chapter’s alphabetical order, and its length. The lengths are the degree census; their sum is 22 = 2 × 11 — the same handshake the square’s rows counted.',
    head: ['Head (station)', 'Its chain of neighbours', 'Length — the degree'],
    rows: [
      ['Ambavane', 'Bhorgiri → Cheladi → Fagane', '3'],
      ['Bhorgiri', 'Ambavane → Dhamane', '2'],
      ['Cheladi', 'Ambavane → Ekveera → Hadshi', '3'],
      ['Dhamane', 'Bhorgiri → Ekveera → Ghodegoan', '3'],
      ['Ekveera', 'Cheladi → Dhamane → Fagane', '3'],
      ['Fagane', 'Ambavane → Ekveera → Ghodegoan', '3'],
      ['Ghodegoan', 'Dhamane → Fagane → Hadshi', '3'],
      ['Hadshi', 'Cheladi → Ghodegoan', '2'],
    ],
  },

  {
    kind: 'para',
    text: 'Two censuses, one register. The square’s row sums and the chains’ lengths are the same eight numbers — 3, 2, 3, 3, 3, 3, 3, 2 — because both count the same incidences, the station-touches-a-track pairs of lesson 8.1’s handshake plate; the square counts them in cells, the list in nodes, and neither can disagree with the other without disagreeing with the map. What differs is access. In the square, Ambavane’s degree is stored nowhere: it must be walked out of the row, eight cells read one after another. In the list, the degree IS the chain’s length — the count lives at the head, one read away, the way a length lives at the head of chapter 3’s lists. That single difference is one of the two query prices of the final section, and it is worth holding the contrast now, in one sentence: the square stores pairs and leaves degrees to be computed; the list stores neighbours and gives degrees away.',
  },

  {
    kind: 'algorithm',
    title: 'BUILD-LIST — the register written into the chains',
    lines: [
      { code: 'BUILD-LIST(V, E)', note: 'the same register, the other geometry' },
      { code: '  Adj[0..V-1] ← empty head, length 0', note: 'eight heads born empty — nothing paid ahead of the tracks' },
      { code: '  for each track {u, v} in E:', note: 'the register read once, as in the square’s build' },
      { code: '    insert v at the head of Adj[u]', note: 'one node, one pointer write — chapter 3’s head insert' },
      { code: '    insert u at the head of Adj[v]', note: 'the same track’s second home — the doubling, honest' },
      { code: '  return Adj', note: '8 heads · 22 entries · no cell ever names a trackless pair' },
    ],
    note: 'Head-insertion lands each newcomer at the chain’s front, so the arrival order is reversed inside the chain; the chapter’s alphabetical convention is one ordering pass away — the price of censuses that reproduce, and lesson 8.3’s walks ride the result.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. Dhamane’s chain, built entry by entry',
    steps: [
      'Take Dhamane’s head, born empty, and walk the register for tracks touching Dhamane: it names three — Bhorgiri–Dhamane, Dhamane–Ekveera, Dhamane–Ghodegoan.',
      'So, the entries, in the chapter’s order: Bhorgiri, from the track Bhorgiri–Dhamane; Ekveera, from Dhamane–Ekveera; Ghodegoan, from Dhamane–Ghodegoan — three nodes, each a name and a pointer, threaded onto one chain: Bhorgiri → Ekveera → Ghodegoan → ∅.',
      'Now, the mirrors: each entry has a twin — Dhamane’s node sits in Bhorgiri’s chain, in Ekveera’s chain, and in Ghodegoan’s chain. Dhamane’s three tracks contribute six entries in all: three here, three at their far ends.',
      'Check the length: 3 entries = Dhamane’s degree 3, the census’s number, now read as a chain length rather than a row sum — and the same number the square’s row D walked eight cells to compute.',
      'Hence the arithmetic either way: Dhamane contributes 3 to the entry census, the eight stations’ contributions sum to 22 = 2 × 11, and every track has been counted at both its ends — exactly what the handshake demands of any honest storage.',
    ],
    answer: 'Dhamane’s chain reads Bhorgiri → Ekveera → Ghodegoan — three entries, Dhamane’s degree 3 — and its three tracks contribute six entries in all: three on this chain, three on the chains of their far ends.',
  },

  {
    kind: 'para',
    text: 'Where the craft of chapter 3 lives on, concretely. The head array is contiguous — chapter 2 again — so reaching station u’s chain is one indexed read, the same arithmetic the square used to find a cell. But the chains themselves are nodes joined by pointers, and the nodes live wherever the allocator pleased: a chain is not a row of adjacent cells but a trail of reads, one pointer-hop at a time, exactly the trade chapter 3 priced between arrays and linked lists. The verbs price out accordingly. A new track after the monsoon repairs is two head-inserts on the list — O(1) each, no walking — against two cell-writes on the square, also O(1): insertion is a tie. Severing a track — the flood of lesson 8.4 will sever four — is two walks on the list, O(deg) each, to find and unlink the node, against two plain cell-writes on the square: deletion favours the square. And enumeration — naming every neighbour of u, the verb the traversals ride — walks the chain in deg(u) reads against the square’s full V = 8 row scan: enumeration favours the list, and lesson 8.3 is built on that verb.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The doubling is the design, not a defect',
    text: 'A directed one-way system would store each track once — 11 entries for this map; the undirected map stores 22, because every track must be findable from either end, and each head answers “who stands next to me?” with no one else’s help. The examiner’s version of the trap: “the map holds 11 tracks, so the list holds 11 entries” — it holds 22, the same 2E the handshake counts on the degree plate. The doubling also prices the space census honestly before the next section states it: 2E entries plus the V heads — 22 + 8 = 30 on this map — against the square’s fixed 64. And when the flood severs a track, both of its entries must go: one unlink per end, or the storage stops agreeing with the register.',
  },

  { kind: 'heading', text: 'The space price — 64 cells against 22 entries' },

  {
    kind: 'para',
    text: 'Now price the two storages as memory, and the first honest observation is the asymmetry of what the prices depend on. The square’s price is V² = 64 cells — full stop, no dependence on the register at all. It is sized by the station count alone: the square exists because the 8 stations exist, and it would hold its 64 cells if the register were empty, if it held the current 11 tracks, or if it held all 28 possible pairs — the tracks decide only which cells read 1. The list’s price is V + 2E = 8 + 22 = 30, the heads plus the entries, and it rides the register: sever every track and the list holds its 8 empty heads and nothing else; add a track and the entries grow by two. On the maintenance map the list wins the census before the heads are even charged — 22 entries against 64 cells — and with the heads charged the census reads 30 against 64, a win of more than half.',
  },

  {
    kind: 'formula',
    name: 'The two space prices',
    latex: '\\text{matrix: } V^2 = 8^2 = 64 \\;\\text{cells} \\qquad \\text{list: } V + 2E = 8 + 22 = 30 \\;\\text{heads and entries}',
    note: 'The matrix’s price is the square of the station count; the list’s price rides the register. The chapter counts cells and entries and names its units: a matrix cell is one bit, a list entry is a reference and a pointer — heavier per unit, fewer of them — so the census is honest only while its units are named with it.',
  },

  {
    kind: 'derivation',
    title: 'Why the square pays V² whatever the tracks',
    statement: 'The matrix’s storage bill is fixed by V alone, independent of E — and the reason is structural, not implementational.',
    steps: [
      {
        label: 'What a cell is',
        formula: '(i, j) \\;\\text{for every ordered pair}',
        explanation: 'The square must own a cell for every ordered pair of stations, because its one verb is “read the cell (i, j)” — the answer must have an address whether or not a track runs there.',
      },
      {
        label: 'Count the pairs',
        formula: 'V^2 = 8 \\times 8 = 64',
        explanation: 'Eight stations in the fixed order give 8 × 8 = 64 ordered pairs — 64 cells, the bill in full, decided the moment the station list is fixed.',
      },
      {
        label: 'The tracks only paint',
        formula: '22 + 42 = 64',
        explanation: 'The register decides which cells read 1 — 22 of them — but painting a cell costs nothing beside owning it: the 42 zeros are stored exactly like the 22 ones, and emptying a cell does not unpay it.',
      },
      {
        label: 'The list’s contrast',
        formula: 'V + 2E = 30',
        explanation: 'The list owns only what exists: 8 heads because 8 stations exist, 22 entries because 11 tracks × 2 directions exist. Trackless pairs are simply absent — never stored, never paid for.',
      },
    ],
    result: 'The square pays V² = 64 whatever the register holds; the list pays V + 2E = 30, growing and shrinking with the tracks. On the maintenance map the difference is the census of waste: 42 cells the map never uses, against a storage that skipped them all.',
  },

  {
    kind: 'table',
    caption: 'The space census on the maintenance map. The matrix’s 64 cells are decided by the 8 stations alone; the list’s 30 ride the 11 tracks. The map tracks 11 of the 28 possible pairs — the sparse regime, where the list’s win is largest.',
    head: ['Storage', 'What is stored', 'The price on this map', 'What the price depends on'],
    rows: [
      ['The adjacency matrix', 'every ordered pair of stations — 64 cells: 22 ones, 42 zeros, the diagonal empty', '64 cells', 'V alone — 8²'],
      ['The adjacency list', 'the heads and the neighbour entries — 8 heads, 22 entries, nothing for trackless pairs', '30 (22 in entries alone)', 'V and E — 8 + 2E'],
    ],
  },

  {
    kind: 'para',
    text: 'The honest engineer immediately asks the counterfactual: what if the map were dense? Suppose the valley doubled its fleet and tracked every possible pair — C(8, 2) = 8 × 7 / 2 = 28 tracks. The square would then carry 56 non-zero cells — 2 × 28 — and only its 8 diagonal cells would read 0: the empty diagonal, honest structure, the only zeros left in the square, saying truthfully that no station tracks to itself. The list’s entries would rise to 2E = 56, and with its 8 heads the census would read 8 + 56 = 64 — the tie, exact to the cell. The list’s win on the maintenance map — 30 against 64 — was never a law about lists; it was a fact about this map’s sparsity, the 11 of 28 possible pairs it actually tracks. As the register fills toward the maximum, the two storages converge, and the square’s completeness stops looking like waste: when nearly every pair is tracked, nearly every cell is answering a real question, and the zeros that remain are the diagonal’s honest “no self-tracks”.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: '“The list is smaller” is map-specific, not law',
    text: 'The standing error is to memorise “lists are smaller” as if it were the representation’s definition. The honest law has two clauses. In the census of units, the list never loses: a simple network can hold at most C(V, 2) tracks, so V + 2E can never exceed V + 2 × C(V, 2) = V² — on eight stations, 8 + 56 = 64 = 8², the exact tie of the dense counterfactual. But in real memory the units are not equal: a matrix cell is a single bit, while a list entry is a reference and a pointer — a machine word or two of storage apiece — so the dense square’s 64 light cells and the dense list’s 56 heavy entries are not the same purchase, and the hardware census can favour the square well before the counting tie. Say what you mean: the list wins on sparse maps because the entries are few; the square wins on dense maps because its cells are light and all of them work; “smaller” is a census with named units, not a birthright.',
  },

  {
    kind: 'para',
    text: 'Space, though, is only half the bill — and on the sparse maintenance map it is the less interesting half, because the list’s win there is comfortable and uncontested. The contested ground is the queries. The two storages answer the network’s two standing questions at prices that point in opposite directions, and the two maintenance verbs — inserting a track, severing one — price differently as well. Which storage should the valley’s desk choose? That depends entirely on which questions the desk asks more often, and pricing the questions, one read at a time, is the business of the final section.',
  },
]
