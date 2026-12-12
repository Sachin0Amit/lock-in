import type { Block } from '../../../src/data/library/types'

/* Seat 7.2 — “Collision Resolution: Chaining versus Probing”. Part B: the
   MIDDLE third — LINEAR PROBING on the grown table m = 31 (pin B03: the
   engine’s probe census Anaya 1 … Omkar 5, the average 2.0), THE PRIMARY
   CLUSTER (pin B04: the longest run of consecutive occupied cells is 6 —
   Omkar’s 5-probe walk is the cluster’s bill), QUADRATIC PROBING named
   honestly (pin B05: the c·i + d·i² step scatters the neighbourhood but
   leaves the second clustering), and DOUBLE HASHING (pin B06: the census
   Anaya 1, Chinmay 3, Gauri 3, Harsh 3, Indrayani 2, Jayant 2 and ten
   first-probe landings — the average 1.53; the step 1 + k mod 30). */

export const blocks72b: Block[] = [
  { kind: 'heading', text: 'Linear probing on the grown table — the census of 2.0 and the cluster it builds' },

  {
    kind: 'para',
    text: 'The grown table keeps the division hash’s shape but changes the modulus: h(k) = k mod 31. Thirty-one is prime — lesson 7.1’s good-modulus honesty, no power of two eating the PNRs’ leading digits — and fifteen passengers in thirty-one slots price the register at α = 15/31 ≈ 0.48, the honest half-full state. Linear probing runs the same walk the seven-slot refusal began: h(k, i) = (h(k) + i) mod 31 — the home, then one cell to the right, then the next, wrapping past slot 30 to slot 0. The arithmetic never forgets the modulus: a walk off the right edge re-enters at the left edge, because the cells of a hash table form a ring, not a line — a fact the census below will make Omkar pay for.',
  },

  {
    kind: 'para',
    text: 'The engine seated the fifteen passengers in arrival order, and the census is walked here hop by hop. Anaya 41207 hashes to slot 8 and lands at once; Bhaskar 41538 to slot 29, at once. Chinmay 42189 also hashes to 29 — he finds Bhaskar there and steps once to 30: two probes. Divya 42640 lands on 15, Esha 43311 on 4, Farid 43952 on 25 — each at the first probe. Gauri 44603 hashes to Farid’s 25 and steps once to 26; Harsh 45264 hashes to Esha’s 4 and steps once to 5; Indrayani 45905 hashes to 25 and walks 25 → 26 → 27, three probes. Jayant 46546 finds Divya at 15 and steps to 16; Kiran 47187 finds Harsh at 5 and steps to 6; Lalita 47828 finds Gauri at 26 and walks 26 → 27 → 28; Mandar 48469 finds Jayant at 16 and steps to 17; Niraja 49110 finds Kiran at 6 and steps to 7. Then Omkar 49751, home 27, pays the census’s longest bill: 27 → 28 → 29 → 30 → 0 — four occupied cells and the wrap — landing at slot 0 on the fifth probe.',
  },

  {
    kind: 'table',
    caption: 'THE LINEAR PROBE LEDGER on m = 31 — every insert’s walk named hop by hop, the home first, then the landing. Sum the last column: 30 probes over 15 inserts, the average exactly 2.0.',
    head: ['Passenger', 'PNR', 'Home k mod 31', 'The walk, hop by hop', 'Lands', 'Probes'],
    rows: [
      ['Anaya', '41207', '8', '8', 'slot 8', '1'],
      ['Bhaskar', '41538', '29', '29', 'slot 29', '1'],
      ['Chinmay', '42189', '29', '29 → 30', 'slot 30', '2'],
      ['Divya', '42640', '15', '15', 'slot 15', '1'],
      ['Esha', '43311', '4', '4', 'slot 4', '1'],
      ['Farid', '43952', '25', '25', 'slot 25', '1'],
      ['Gauri', '44603', '25', '25 → 26', 'slot 26', '2'],
      ['Harsh', '45264', '4', '4 → 5', 'slot 5', '2'],
      ['Indrayani', '45905', '25', '25 → 26 → 27', 'slot 27', '3'],
      ['Jayant', '46546', '15', '15 → 16', 'slot 16', '2'],
      ['Kiran', '47187', '5', '5 → 6', 'slot 6', '2'],
      ['Lalita', '47828', '26', '26 → 27 → 28', 'slot 28', '3'],
      ['Mandar', '48469', '16', '16 → 17', 'slot 17', '2'],
      ['Niraja', '49110', '6', '6 → 7', 'slot 7', '2'],
      ['Omkar', '49751', '27', '27 → 28 → 29 → 30 → 0', 'slot 0', '5'],
    ],
  },

  {
    kind: 'figure',
    caption: 'The m = 31 probe ledger: the fifteen passengers in arrival order, the linear walk in the left column against the double walk in the right, hop by hop, with each walk’s probe count in its chip. The linear census pays 30 probes for the average 2.0 — Omkar’s five-probe wrap in warning red is the cluster’s bill — while the double census pays 23 for the average ≈ 1.53, no passenger above 3.',
    svg: ds72ProbeLedgerSvg(),
  },

  {
    kind: 'para',
    text: 'Sum the ledger and the census lands on a suspiciously round number: 30 probes across 15 inserts, an average of exactly 2.0. The uniform-hashing ideal — the assumption that a key’s probe sequence is as good as a random permutation of the cells — prices an insert at at most 1/(1 − α) ≈ 1.94 probes at α = 0.48, a bound lesson 7.3 derives as the load-factor law. The linear census rides a hair above the ideal’s cap, and that hair is not noise. Linear probing is not uniform hashing: its walks are consecutive runs, its collisions become adjacencies, and the geometry that follows keeps the census above the ideal. The disease has a name, and this section names it with the engine’s own witness.',
  },

  {
    kind: 'formula',
    name: 'The linear walk',
    latex: 'h(k, i) = (h(k) + i) \\bmod m',
    note: 'Home first (i = 0), then one cell right per hop; the modulus wraps the walk past slot 30 back to slot 0 — Omkar’s landing is (27 + 4) mod 31 = 0, the fifth probe.',
  },

  {
    kind: 'algorithm',
    title: 'LINEAR-INSERT — one step right, forever honest about the guard',
    lines: [
      { code: 'LINEAR-INSERT(T, k)', note: 'the grown table, m = 31, α < 1' },
      { code: '  i ← 0', note: 'the probe counter — the ledger’s row' },
      { code: '  while T[(h(k) + i) mod m] is occupied', note: 'the walk: home, then right — the modulus keeps the walk on the ring' },
      { code: '    i ← i + 1', note: 'the step is always 1 — the discipline’s whole personality, and its whole disease' },
      { code: '  T[(h(k) + i) mod m] ← k', note: 'the landing — Indrayani’s took i = 2 (25 → 26 → 27); Omkar’s took i = 4' },
    ],
    note: 'The guard of OPEN-INSERT still applies underneath: α < 1 is what keeps this loop finite. On the fifteen-key census the loop ran at most 5 times — because the table was only half full, not because the walk was short.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. Omkar’s walk — the census’s longest bill',
    steps: [
      'Take the table as the fourteen earlier arrivals left it: cells 25, 26 and 27 hold Farid, Gauri and Indrayani; 28 holds Lalita; 29 and 30 hold Bhaskar and Chinmay — while slot 0 still sits free on the far side of the wrap.',
      'So, the hash: 49751 mod 31 = 27, Indrayani’s cell — the walk begins inside occupied territory.',
      'Now, hop by hop: 28 — Lalita; 29 — Bhaskar; 30 — Chinmay; the wrap — (27 + 4) mod 31 = 0 — free at last, on the fifth probe.',
      'Check the census: five probes, the longest bill any passenger pays on the linear table, and every cell Omkar walked through — 27, 28, 29, 30 — belongs to one run of consecutive occupied cells at the table’s right edge.',
      'Hence the reading: Omkar’s home sits inside the run, his bill is the run’s bill, and his landing at slot 0 founds a new occupied cell on the far side of the wrap. The walk is lawful, cheap by array standards — and a symptom, which the next section names.',
    ],
    answer: 'Omkar walks 27 → 28 → 29 → 30 → 0: five probes, the linear census’s longest, wrapping past the table’s edge — his home sits inside the run of six.',
  },

  {
    kind: 'para',
    text: 'Lay the fifteen landings on the strip and read the runs of consecutive occupied cells. The census: slot 0 alone — Omkar’s wrapped landing, a run of 1; slots 4 through 8 — Esha, Harsh, Kiran, Niraja, Anaya — a run of 5; slots 15 through 17 — Divya, Jayant, Mandar — a run of 3; and slots 25 through 30 — Farid, Gauri, Indrayani, Lalita, Bhaskar, Chinmay — the longest run, 6. The engine verifies it: after the fifteen inserts, the longest run of consecutive occupied cells on the linear table is 6. That run is the primary cluster, and it is the disease of linear probing made visible on the register.',
  },

  {
    kind: 'table',
    caption: 'The run census — the four runs of consecutive occupied cells after the fifteen linear inserts. The runs sum to 15 passengers; the longest, the primary cluster at slots 25 – 30, is Omkar’s five-probe bill drawn as one block.',
    head: ['The run', 'Slots', 'The passengers, in cell order', 'Length'],
    rows: [
      ['the wrapped landing', '0', 'Omkar', '1'],
      ['the morning run', '4 – 8', 'Esha · Harsh · Kiran · Niraja · Anaya', '5'],
      ['the pair run', '15 – 17', 'Divya · Jayant · Mandar', '3'],
      ['THE PRIMARY CLUSTER', '25 – 30', 'Farid · Gauri · Indrayani · Lalita · Bhaskar · Chinmay', '6'],
    ],
  },

  {
    kind: 'para',
    text: 'Why do runs grow? Because a run absorbs homes. An insert lands in the first empty cell at or after its home, so an empty cell preceded by i occupied cells receives the next landing whenever the newcomer’s home is any of those i cells or the cell itself — probability (i + 1)/m. A run of length L therefore collects a share (L + 1)/m of all future landings, and the longer the run, the larger its share: the rich get richer, and the average search climbs with every absorption. This roster caught the mechanism in the act. The home-25 trio — Farid, Gauri, Indrayani — stacked into 25, 26, 27; Lalita’s home 26 then fed the run a fourth cell, Bhaskar’s and Chinmay’s homes at 29 sat beside it, and by Omkar’s arrival the run of six owned the whole right edge of the table.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Primary clustering, named',
    text: 'Long runs of occupied cells build up and increase the average search time: an empty cell preceded by i occupied cells receives the next landing with probability (i + 1)/m, so runs grow faster than their share of the table and the average climbs with every absorption. The engine’s witness: the run of six at slots 25 – 30, and Omkar’s five-probe walk through it. The discipline’s second structural fact sharpens the disease: the initial probe determines the entire sequence — a linear table owns only m = 31 distinct probe sequences, one per home, so every home-25 key walks the same cells in the same order.',
  },

  {
    kind: 'para',
    text: 'Notice what the cluster is not: it is not fullness. At α = 0.48 the table is barely half occupied — sixteen empty cells — and still Omkar walked five probes, because his home sat inside a run that consecutive homes had stacked. The disease is geometric: linear probing converts every collision into adjacency, and adjacency compounds. A repair that only grows the table would thin the cluster but keep the geometry that builds it; the repair must change the shape of the walk itself. The register names two such repairs — one partial, one thorough.',
  },

  {
    kind: 'para',
    text: 'The partial repair is quadratic probing: replace the step of 1 with a step that grows with the probe number — h(k, i) = (h(k) + c·i + d·i²) mod m, with c and d positive constants. The idea is exactly to scatter the immediate neighbourhood: a colliding key no longer shadows the cluster’s edge, because its first hop jumps c + d cells, its second 2c + 4d, its third 3c + 9d — the offsets grow quadratically, and the walk leaves home’s vicinity almost at once. But the honest trade is the one the register refuses to hide: the initial probe still determines the entire sequence. Two keys sharing a home share the whole walk — h(k, 0) equal implies h(k, i) equal for every i — they ride the same quadratic ladder in the same order, and that is the second clustering: milder than the primary disease, since the shared walk at least leaves the neighbourhood, but real, and on a crowded table it stacks walkers exactly as the linear walk stacks neighbours.',
  },

  {
    kind: 'equation',
    latex: 'h(k, i) = (h(k) + c \\cdot i + d \\cdot i^2) \\bmod m',
    note: 'Quadratic probing: c and d positive constants; the growing step scatters the immediate neighbourhood, but the initial probe still determines the entire sequence — the second clustering, keys sharing a home sharing the whole walk.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Linear probing — the step is 1: the cheapest arithmetic, the worst geometry; collisions become adjacencies, adjacencies become clusters, and the run of six is the census’s receipt.',
      'Quadratic probing — the step is c·i + d·i²: the neighbourhood is scattered, but the home determines the whole walk, so the second clustering remains: only m distinct probe sequences.',
      'Double hashing — the step is a second hash h₂(k): the home and the step both depend on the key, so walkers from one home travel apart, and the probe sequences number m(m − 1) = 930 on this table.',
      'The shared law — all three are permutations of the m cells when the arithmetic is kept honest, so all three can seat at most m passengers and demand α < 1: the refusal of the seven-slot table belongs to the family, not to one member.',
    ],
  },

  { kind: 'heading', text: 'Double hashing — the second hash spreads the walk' },

  {
    kind: 'para',
    text: 'The thorough repair gives each key its own stride. Double hashing probes with h(k, i) = (h₁(k) + i · h₂(k)) mod m, where h₁(k) = k mod 31 is the familiar division hash — the home — and h₂(k) = 1 + (k mod 30) is a second, independent verdict: the offset that every hop adds. Two keys may share a home and still walk apart, because their steps differ; a key’s walk is its own arithmetic progression around the ring, not a shared queue and not a shared ladder. One condition keeps the walk lawful: the step must be coprime to m, or the walk cycles through a subset of cells and misses the empty ones — and here the prime modulus pays its second dividend, because every step from 1 to 30 is coprime to 31, so no key can be trapped short of a free cell.',
  },

  {
    kind: 'para',
    text: 'The engine ran the same fifteen keys, in the same arrival order, on the same table — and the census is startlingly cleaner. Ten of the fifteen land at the first probe: Anaya (home 8), Bhaskar (29), Divya (15), Esha (4), Farid (25), Kiran (5), Lalita (26), Mandar (16), Niraja (6) and Omkar (27) all find their homes free. Chinmay 42189, home 29 behind Bhaskar, steps by his own stride 10: 29 → 8 — Anaya — → 18, landing at slot 18 on the third probe, far from home. Gauri 44603, home 25 behind Farid, steps by 24: 25 → 18 — Chinmay’s landing — → 11, three probes. Harsh 45264, home 4 behind Esha, steps by 25: 4 → 29 — Bhaskar — → 23, three probes. Indrayani 45905, home 25, steps by 6: 25 → 0, two probes. Jayant 46546, home 15, steps by 17: 15 → 1, two probes. The sum: 23 probes over 15 inserts, an average of 23/15 ≈ 1.53 — against linear’s 30 and 2.0 on the identical roster.',
  },

  {
    kind: 'table',
    caption: 'THE DOUBLE-HASH LEDGER on m = 31 — the same roster, the second hash’s step named per key, every walk hop by hop. Ten first-probe landings, three 3-probe walks scattered far from their homes, two 2-probe walks: 23 probes, the average ≈ 1.53.',
    head: ['Passenger', 'PNR', 'Home k mod 31', 'Step 1 + (k mod 30)', 'The walk, hop by hop', 'Lands', 'Probes'],
    rows: [
      ['Anaya', '41207', '8', '18', '8', 'slot 8', '1'],
      ['Bhaskar', '41538', '29', '19', '29', 'slot 29', '1'],
      ['Chinmay', '42189', '29', '10', '29 → 8 → 18', 'slot 18', '3'],
      ['Divya', '42640', '15', '11', '15', 'slot 15', '1'],
      ['Esha', '43311', '4', '22', '4', 'slot 4', '1'],
      ['Farid', '43952', '25', '3', '25', 'slot 25', '1'],
      ['Gauri', '44603', '25', '24', '25 → 18 → 11', 'slot 11', '3'],
      ['Harsh', '45264', '4', '25', '4 → 29 → 23', 'slot 23', '3'],
      ['Indrayani', '45905', '25', '6', '25 → 0', 'slot 0', '2'],
      ['Jayant', '46546', '15', '17', '15 → 1', 'slot 1', '2'],
      ['Kiran', '47187', '5', '28', '5', 'slot 5', '1'],
      ['Lalita', '47828', '26', '9', '26', 'slot 26', '1'],
      ['Mandar', '48469', '16', '20', '16', 'slot 16', '1'],
      ['Niraja', '49110', '6', '1', '6', 'slot 6', '1'],
      ['Omkar', '49751', '27', '12', '27', 'slot 27', '1'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the two censuses against each other where the cluster lived. Linear probing seated the home-25 trio Farid, Gauri and Indrayani at 25, 26, 27 — three keys in three consecutive cells — and the run grew from there into the six that Omkar paid for. Double hashing seats the same trio at 25, 11 and 0: the same three homes, scattered into three regions of the table, because Gauri strides 24 and Indrayani strides 6, and neither follows the other’s footprints. And Omkar himself — the linear census’s longest bill at five probes — lands at his home 27 at the first probe in the double table, because the walkers who would have stacked beside him were scattered away before he arrived. The step does not shrink the table or the load; it changes the geometry of every collision after the first, and the cluster never forms.',
  },

  {
    kind: 'formula',
    name: 'The double-hash walk',
    latex: 'h(k, i) = (h_1(k) + i \\cdot h_2(k)) \\bmod m, \\qquad h_2(k) = 1 + (k \\bmod (m - 1))',
    note: 'On m = 31 the steps run 1 to 30, all coprime to the prime modulus, so every walk can reach every cell. The engine’s census: 23 probes over 15 inserts, an average of ≈ 1.53 — against linear’s 2.0 with the 6-cluster.',
  },

  {
    kind: 'example',
    title: 'Illustration 4. Chinmay walks by his own stride — the step witnessed',
    steps: [
      'Take the double table as the engine built it, with Chinmay 42189 arriving third — after Anaya, seated at slot 8, and Bhaskar, seated at slot 29.',
      'So, the two hashes: h₁ = 42189 mod 31 = 29 — Bhaskar’s occupied cell — and the stride h₂ = 1 + (42189 mod 30) = 1 + 9 = 10.',
      'Now, the walk: (29 + 10) mod 31 = 8 — Anaya’s cell, occupied; (8 + 10) mod 31 = 18 — free, and Chinmay lands at slot 18 on the third probe.',
      'Check the honesty against the other discipline: three probes is Chinmay’s bill under double hashing, against two under linear probing, where he walked 29 → 30 and stacked the cluster’s edge. Double hashing does not make every key cheaper; it removes the stacking — and the averages tell that story: 2.0 falls to ≈ 1.53.',
      'Hence the scatter: Chinmay’s landing sits 11 cells from his home, in a region no other walker of that neighbourhood visits. He and Bhaskar share exactly one cell of their walks — the home — and nothing after it.',
    ],
    answer: 'Chinmay hashes home to 29 and strides by 10: 29 → 8 → 18, landing at slot 18 on the third probe — his walk shares only the home with Bhaskar’s.',
  },

  {
    kind: 'para',
    text: 'One more structural fact earns the discipline its name in the register. A linear table owns exactly m = 31 distinct probe sequences — one per home, the initial probe determining everything — and a quadratic table owns the same count. A double-hashed table pairs each of the 31 homes with each of the 30 strides — m(m − 1) = 930 distinct walks — so two keys share a whole walk only when they share both hash verdicts, a coincidence the birthday arithmetic prices as rare. That is why the register treats double hashing as the closest practical cousin of the ideal uniform hashing the 1.94 bound assumes: not because any single walk is shorter, but because the walks refuse to coincide. The price of the stride is a second hash computation per walk — cheap arithmetic against the cluster’s compounding bill — and the same α < 1 refusal, which no member of the probing family escapes.',
  },

  {
    kind: 'para',
    text: 'So the same roster, one grown table, three disciplines, and the plate is set for the comparison. Chaining seated all fifteen in seven slots and billed the average at 1 + α ≈ 3.14 in its over-full honesty; linear probing seated them in thirty-one slots and billed 2.0 with a cluster of six; double hashing seated them again and billed ≈ 1.53 with no walk above three. The last third of the lesson sets the three side by side — and hands the whole arithmetic to the load-factor laws of lesson 7.3.',
  },
]
