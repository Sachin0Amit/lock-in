import type { Block } from '../../../src/data/library/types'

/* Seat 8.1 — “The Graph Idea and Its Vocabulary”. Part B: the MIDDLE
   third — the vocabulary census finished (A03): the adjacency census
   table (each station’s neighbours in register order, the count column
   the degree in disguise), the travel words witnessed on the map
   (paths, the grand tour of eight, the walk that fails), Illustration 2
   and the formal definition callout — then THE HANDSHAKE (A02, A07):
   the degree census table with its running total 3, 5, 8, 11, 14, 17,
   20, 22; the counting argument; the degree-tally algorithm; the
   handshake formula Σ deg(v) = 2E; the derivation; the handshake plate
   figure; Illustration 3 (the check in both directions, the parity
   corollary: six odd-degree stations — an even count); the theorem
   callout; and the GATE S4 lens (the handshake arithmetic family). */

export const blocks81b: Block[] = [
  {
    kind: 'para',
    text: 'Take the census as a table, because a table is vocabulary made countable. Read each station’s neighbours off the register — the track numbers that touch it, in register order — and the whole relation lands on one plate. The count column is worth a second look before moving on: it is the degree census in disguise, one row per station, and two sections ahead it gets summed into the single most useful number in graph work. Notice also what the table does not say: nothing about distance, nothing about drawing, nothing about which neighbour is nearer — adjacency is a yes-or-no relation, eight rows of it, and that austerity is the graph’s whole personality.',
  },
  {
    kind: 'table',
    caption: 'The adjacency census — each station’s neighbours, read off the register in register order. The count column is the degree census in disguise: adjacency and degree are one data read two ways, and the next section sums that column into the handshake (A03).',
    head: ['Station', 'Its neighbours, in register order', 'The count'],
    rows: [
      ['Ambavane', 'Bhorgiri · Cheladi · Fagane', '3'],
      ['Bhorgiri', 'Ambavane · Dhamane', '2'],
      ['Cheladi', 'Ambavane · Ekveera · Hadshi', '3'],
      ['Dhamane', 'Bhorgiri · Ekveera · Ghodegoan', '3'],
      ['Ekveera', 'Cheladi · Dhamane · Fagane', '3'],
      ['Fagane', 'Ambavane · Ekveera · Ghodegoan', '3'],
      ['Ghodegoan', 'Dhamane · Fagane · Hadshi', '3'],
      ['Hadshi', 'Cheladi · Ghodegoan', '2'],
    ],
  },
  {
    kind: 'para',
    text: 'The travel words earn a second witness round, because a fixed map is where their differences become checkable. From Bhorgiri to Fagane, two paths: Bhorgiri → Ambavane → Fagane, two tracks; and Bhorgiri → Dhamane → Ekveera → Fagane, three. Both are paths — no station repeats; neither is a cycle — neither closes; and the shorter one is the shortest, for no single track runs Bhorgiri to Fagane and no other two-track ride exists: Bhorgiri’s only neighbours are Ambavane and Dhamane, and of those only Ambavane owns a track to Fagane. A fact the office can check by eye on eight stations becomes a discipline on eight thousand — the walks of lesson 8.3 exist for exactly that promotion. And one longer circuit deserves the name it earns: Ambavane → Bhorgiri → Dhamane → Ekveera → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane — eight tracks, all eight stations exactly once, closing home. A cycle of length 8, riding the whole map. The ring of five and this grand tour of eight are both cycles inside the same eleven tracks: the network is rich enough to hold several loops at once — a richness the tree law would have forbidden entirely.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Read the vocabulary off the map',
    steps: [
      'Take the census questions one word at a time on the fixed map. Ambavane’s neighbours — read track by track off the register, tracks 1, 2 and 3 — are Bhorgiri, Cheladi and Fagane, so its degree is 3.',
      'So, find the even-degree pair: Bhorgiri, touched only by tracks 1 and 4, and Hadshi, touched only by tracks 6 and 11 — degree 2 each; every other station runs degree 3.',
      'Now, the travel words: a path from Bhorgiri to Fagane — Bhorgiri → Ambavane → Fagane, length 2 — and a longer one, Bhorgiri → Dhamane → Ekveera → Fagane, length 3; both repeat no station, and neither closes, so neither is a cycle.',
      'Check the cycle witnesses: the ring of five — Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane, tracks 2, 6, 11, 10 and 3 — and the grand tour of all eight stations, tracks 1, 4, 7, 5, 6, 11, 10 and 3, closing home.',
      'Hence the component question stands live: every station named so far reached every other by some path, and the closing section’s census will turn that impression into a checked fact.',
    ],
    answer: 'Ambavane: neighbours Bhorgiri, Cheladi, Fagane, degree 3 · Bhorgiri and Hadshi carry degree 2 · a Bhorgiri-to-Fagane path of length 2 runs via Ambavane · the ring of five and the grand tour of eight are both cycles — and the one-component claim awaits its census.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE GRAPH, FORMALLY',
    text: 'A graph is a pair G = (V, E): a set V of vertices and a set E of edges, each edge an unordered pair {u, w} of distinct vertices. Unordered — the map is undirected, every track rides both ways, and adjacency is symmetric. Distinct — the map is simple: no self-tracks (no edge {u, u}) and no parallel tracks (no edge twice), which is why the register can name each track by its two ends alone. On the maintenance map the pair is fixed for the whole chapter: |V| = 8 stations, |E| = 11 tracks. Every block that follows — tables, walks, censuses — is this one pair of sets, read in a different direction.',
  },

  { kind: 'heading', text: 'The handshake — every track counted at both ends' },

  {
    kind: 'para',
    text: 'Now sum the degree census, and watch a companion number arrive with the sum. Reading the adjacency table’s count column downwards: 3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22. And 22 comes with a partner already standing beside it — twice eleven, the register’s length. The coincidence is not a coincidence. It is the single most useful arithmetic fact in graph work, it holds for every undirected graph that has ever been drawn or will be, and it deserves the full treatment: its own ledger, its own algorithm, its own derivation, and a name — the **handshake** — because of how it counts: every track shaking hands with a station at each of its two ends.',
  },
  {
    kind: 'table',
    caption: 'The degree census with its running total — the handshake’s ledger. Each station’s tracks are named by register number; the total column climbs to 22, which is exactly twice the register’s 11 tracks (A02).',
    head: ['Station', 'Its tracks (register numbers)', 'Degree', 'Running total'],
    rows: [
      ['Ambavane', '1, 2, 3', '3', '3'],
      ['Bhorgiri', '1, 4', '2', '5'],
      ['Cheladi', '2, 5, 6', '3', '8'],
      ['Dhamane', '4, 7, 8', '3', '11'],
      ['Ekveera', '5, 7, 9', '3', '14'],
      ['Fagane', '3, 9, 10', '3', '17'],
      ['Ghodegoan', '8, 10, 11', '3', '20'],
      ['Hadshi', '6, 11', '2', '22'],
    ],
  },
  {
    kind: 'para',
    text: 'Why must the sum be twice the edge count? Count the census the other way around. Instead of asking each station how many tracks it touches, ask each track how many stations it touches — and the answer is always two: one at each end. The ledger’s 22 degree entries are therefore 11 tracks × 2 sightings each. Every track is sighted once at each of its two ends and never anywhere else, so summing the degrees counts sightings, and sightings count tracks twice. The register never even needs opening: whatever the eleven tracks are, the census must total 22; and on a map with a twelfth track, the census would total 24 — the sum follows the track count the way a shadow follows its object, whatever the map’s shape.',
  },
  {
    kind: 'algorithm',
    title: 'Degree census — the register tallied',
    lines: [
      { code: 'DEGREE-CENSUS(G):', note: 'G is the maintenance map; the 11-track register is all the input the census needs.' },
      { code: '  for each station v of G: deg[v] ← 0', note: 'every station starts at zero — the empty census.' },
      { code: '  for each track {u, w} of G, in register order:', note: 'the register walk — tracks 1 through 11.' },
      { code: '    deg[u] ← deg[u] + 1', note: 'one sighting at the first end.' },
      { code: '    deg[w] ← deg[w] + 1', note: 'one sighting at the second end — the same track, counted at both ends, by construction.' },
      { code: '  return the table deg', note: 'the ledger above — and its sum is twice the register, automatically.' },
    ],
    note: 'The loop body adds 2 to the running total on every pass — 11 passes, so the sum is 22 without a single row being added by hand. The algorithm never looks at the drawing, and never needs to.',
  },
  {
    kind: 'formula',
    name: 'The handshake lemma',
    latex: '\\sum_{v \\in V} \\deg(v) = 2\\,|E|',
    note: 'The degree census of any undirected graph sums to exactly twice the edge count: every edge is counted once at each of its two ends. On the maintenance map: 3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2 × 11.',
  },
  {
    kind: 'derivation',
    title: 'Why the census is always twice the register',
    statement: 'On any undirected graph, the sum of all degrees equals twice the number of edges — not as a coincidence of this map but as a structural identity. The proof is a change of what is being counted.',
    steps: [
      {
        label: 'Count the sightings by station',
        formula: '\\sum_{v \\in V} \\deg(v)',
        explanation: 'The census sums, station by station, the number of tracks each touches — 22 sightings on the maintenance map, read straight off the ledger’s degree column.',
      },
      {
        label: 'Count the same sightings by track',
        formula: '\\sum_{e \\in E} 2 = 2\\,|E|',
        explanation: 'Each track, asked how many sightings it contributes, answers exactly 2 — one at each end. Eleven tracks, two sightings each: 22 again, with the register never opened.',
      },
      {
        label: 'Match the two counts',
        formula: '\\sum_{v \\in V} \\deg(v) = \\sum_{e \\in E} 2',
        explanation: 'Both sums count the same set: the incidences, the station-touches-a-track pairs. Counting a set by stations or by tracks cannot change its size, so the two totals must agree.',
      },
      {
        label: 'Read the identity backwards',
        formula: '|E| = \\tfrac{1}{2} \\sum_{v \\in V} \\deg(v)',
        explanation: 'Divide by 2 and the edge count falls out of the degree census: on this map E = 22 / 2 = 11 — the register recovered from the degrees alone.',
      },
    ],
    result: 'The degree census is the register counted twice: Σ deg(v) = 2E, and E = Σ deg(v) / 2 — the handshake, an identity of every undirected graph, witnessed here as 22 = 2 × 11.',
  },
  {
    kind: 'figure',
    caption: 'The degree census as a bar plate: each row is a station, each chip one track-sighting labelled with the neighbour at the track’s other end (A Ambavane · B Bhorgiri · C Cheladi · D Dhamane · E Ekveera · F Fagane · G Ghodegoan · H Hadshi). The running total climbs 3, 5, 8, 11, 14, 17, 20, 22; the right panel draws the counting argument — one track, two sightings — and the strip states the law: Σ deg(v) = 2E, 22 = 2 × 11.',
    svg: ds81HandshakeSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 3. Check the handshake, both directions',
    steps: [
      'Take the degree column as printed: 3 + 2 + 3 + 3 + 3 + 3 + 3 + 2. Group the six threes and the two twos — 6 × 3 = 18 and 2 × 2 = 4 — and 18 + 4 = 22.',
      'So, check against the register: the register holds 11 tracks, and 2 × 11 = 22 — the handshake holds on this map exactly as the lemma promises.',
      'Now, read it backwards, the direction the examination register prefers: a network whose degree census sums to 22 must hold 22 / 2 = 11 tracks — the edge count recovered from the degrees alone, no register needed.',
      'Check the parity corollary: the odd-degree stations are Ambavane, Cheladi, Dhamane, Ekveera, Fagane and Ghodegoan — six of them, an even number; Bhorgiri and Hadshi carry degree 2, even.',
      'Hence both laws stand on one table: Σ deg(v) = 2E, and the count of odd-degree vertices is even — the six threes pair their oddness away inside the even sum 22.',
    ],
    answer: 'The census sums to 22 = 2 × 11 — the handshake — and the six odd-degree stations (an even count) with the two even-degree stations are the whole parity story of the map.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE HANDSHAKE LEMMA — and its parity corollary',
    text: 'For every undirected graph, Σ deg(v) = 2E: each edge contributes exactly 1 to the degree of each of its two ends, so the census is the register counted twice. The corollary is immediate and beloved of examiners: the number of odd-degree vertices is even. The sum is even, because it is 2E; the even-degree vertices contribute even amounts to it; so the odd degrees must cancel in pairs — six odd-degree stations here, never five, never seven. On the maintenance map: 22 = 2 × 11, six odd (Ambavane, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan), two even (Bhorgiri, Hadshi).',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE GATE S4 LENS — the handshake arithmetic family',
    text: 'Degree-and-edge arithmetic is a standing examination family, and every member of it is solved by one identity: Σ deg(v) = 2E. The census itself: given all degrees, sum them and halve — 22 becomes 11 tracks. The parity trap: “a graph holds five vertices of odd degree” is impossible — refuse it before reading further. The counting trap: “the degrees sum to 22, so the graph holds 22 edges” doubles the answer — the sum counts every edge twice, once per end. The witness trap: on this map Bhorgiri and Hadshi, at degree 2, are the even pair — a variant census claiming seven odd-degree stations fails the corollary before a single track is checked. And the reverse census — given the track count, name the degree sum — is the same identity read right to left: 11 tracks force the sum 22, whatever the map’s shape.',
  },
]
