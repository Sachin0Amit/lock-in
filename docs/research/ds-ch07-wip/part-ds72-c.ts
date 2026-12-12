import type { Block } from '../../../src/data/library/types'

/* Seat 7.2 — “Collision Resolution: Chaining versus Probing”. Part C: the
   LAST third — THE COMPARISON PLATE (pin B07: chaining with its chains of 3
   on the seven-slot table, linear probing with the average 2.0 and the
   6-cluster, double hashing with the average 1.53 — one roster, three
   disciplines) and the GATE S4 lens (pin B08: probe-sequence traces — where
   a named key lands after each discipline) — plus the quiz (pinned key
   [1, 2, 0, 4, 0]) and the exercises (6 questions across L1/L2/L3) with the
   two SOLUTION builders from part A: ds72ClusterSvg() (the 6-cluster
   drawn) and ds72RefusalSvg() (the eighth key probing forever). */

export const blocks72c: Block[] = [
  { kind: 'heading', text: 'The comparison plate — one roster, three disciplines' },

  {
    kind: 'para',
    text: 'Set the three disciplines side by side on the one roster that tested them all. Separate chaining on the seven-slot table: α = 15/7 ≈ 2.14, the over-full state, seated all fifteen passengers in chains of at most 3, billed the average search at 1 + α ≈ 3.14, and never refused an arrival — because the passengers live in nodes outside the slots. Linear probing on the grown table: α = 15/31 ≈ 0.48, the average insert paid 2.0 probes, the worst walk paid 5, and the table’s right edge carries the run of six. Double hashing on the same grown table: the same fifteen homes, the average ≈ 1.53, no walk above 3 — and the scatter meant the cluster never formed at all.',
  },

  {
    kind: 'table',
    caption: 'The comparison census on one plate — the same fifteen passengers under chaining, linear probing and double hashing. The first row prices the over-full state only chaining can occupy; the last three share the grown table and its α = 0.48.',
    head: ['Discipline', 'Table', 'Load factor α', 'The worst witness', 'The average bill'],
    rows: [
      ['Separate chaining', 'm = 7', '15/7 ≈ 2.14', 'the chain of 3 — Kiran, third at slot 0', '1 + α ≈ 3.14'],
      ['Separate chaining, grown', 'm = 31', '15/31 ≈ 0.48', 'the longest chain still runs 3 — lesson 7.3’s rehash census', '1 + α ≈ 1.48'],
      ['Linear probing', 'm = 31', '15/31 ≈ 0.48', 'Omkar — 5 probes into the 6-cluster at slots 25 – 30', '2.0'],
      ['Double hashing', 'm = 31', '15/31 ≈ 0.48', 'Chinmay, Gauri and Harsh — 3 probes each, scattered landings', '≈ 1.53'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the plate honestly, because the numbers do not sit on one axis. The chained 3.14 was paid on the over-full table — a state the probing family cannot enter at all, as the refusal witnessed. On the same thirty-one-slot table the chaining law bills 1 + 0.48 ≈ 1.48, which is cheaper per search than either probing discipline on this register — but the chained table pays a node and a pointer for every passenger beyond the array, while the probed table pays nothing but the array itself: memory against probes is the family trade. And every number on the plate is an average with a birthday honesty underneath — lesson 7.3’s rehash census finds the longest direct-hash chain still running 3 even on the grown table, because the guarantees are on average, not per slot.',
  },

  {
    kind: 'para',
    text: 'The examiner’s favourite form draws one named key through the whole plate: the probe-sequence trace — where does this passenger land after each discipline? Omkar 49751 is the register’s chosen witness. Under chaining he rides third in slot 2’s chain, Esha → Harsh → Omkar, and his search walks three nodes. Under linear probing he hashes to 27, walks 27 → 28 → 29 → 30 → 0, and lands at slot 0 on the fifth probe — the wrap, the cluster’s bill. Under double hashing he hashes home to 27 with stride 12, finds it free — the earlier walkers were scattered away from his neighbourhood — and lands at the first probe. One passenger, three landings, three bills: 3, 5 and 1 probes. Chinmay 42189 is the honest counterweight: third in no chain at all — he sits second in slot 0’s chain under chaining — he pays 2 under linear probing (29 → 30) but 3 under double hashing (29 → 8 → 18), a reminder that the disciplines are averages, and the single key can pay either way.',
  },

  {
    kind: 'example',
    title: 'Illustration 5. One passenger, three landings — Omkar traced under every discipline',
    steps: [
      'Take Omkar 49751 and the three tables as the engine built them: the chained seven-slot census, the linear thirty-one-slot census, and the double thirty-one-slot census.',
      'So, chaining first: 49751 mod 7 = 2, and slot 2’s chain reads Esha → Harsh → Omkar — Omkar rides third, and his audit search walks three nodes.',
      'Now, linear probing: 49751 mod 31 = 27, and the walk runs 27 → 28 → 29 → 30 → 0 — five probes, wrapping past the table’s right edge, the 6-cluster’s bill.',
      'Check, double hashing: h₁ = 27 and the stride h₂ = 1 + (49751 mod 30) = 1 + 11 = 12; slot 27 sits empty in the double table — Indrayani walked to 0, Gauri to 11 — and Omkar lands at home on the first probe.',
      'Hence the trace family the register demands: the same passenger is seated at slot 2 (third of a chain), at slot 0 (after a five-probe walk) and at slot 27 (at once) — three landings for one key, and each walk named hop by hop: the home, then the walk, then the landing.',
    ],
    answer: 'Omkar lands third in slot 2’s chain under chaining, at slot 0 after the five-probe wrap under linear probing, and at his home 27 on the first probe under double hashing — the same key, three landings.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: probe-sequence traces',
    text: 'Standing families in the Section 4 register: given the hash, the modulus and the discipline, trace a named key’s landing — the home, then the walk, then the landing, hop by hop. The traps are structural. Forgetting the wrap: Omkar’s linear landing is 0, not 31 — the walk is (h + i) mod m, and the cells form a ring. Assuming the linear step inside double hashing: the stride is h₂(k), key-dependent — Chinmay strides 10 while Bhaskar strides 19, which is the whole point of the second hash. And forgetting the refusal: asked whether the fifteenth key can be inserted into a seven-slot probed table, the answer is that it cannot — the table fills at the seventh insert, and open addressing demands α < 1.',
  },

  {
    kind: 'para',
    text: 'The lesson’s censuses all reduce, in the end, to one variable. The chaining average 1 + α, the probing bound 1/(1 − α) ≈ 1.94 at α = 0.48, the growth decision that moved the roster from the refused seven slots to the honest half-full thirty-one — these are the laws of α, and they belong to lesson 7.3, which derives them, pays the rehash census, and closes the unit’s honest account: the one-probe promise, priced. What this lesson owns is the mechanism underneath every one of those laws — where the colliding passenger lives: in a chain that tolerates any crowd, or on a walk whose shape decides whether the table clusters.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The desk tries open addressing on the seven-slot table with the full fifteen-passenger roster. What honestly happens?',
        options: [
          'All fifteen land — the probe walk makes over-filling legal, because an occupied cell simply passes the key along to the next.',
          'The seventh insert — Gauri, walking 6 → 0 → 1 → 2 → 3 → 4 to find the last free cell — fills the table, and the eighth, Harsh, walks 2 → 3 → 4 → 5 → 6 → 0 → 1 and then repeats the lap forever: a full table owns no empty cell, and open addressing demands α < 1.',
          'The eighth key overwrites the oldest passenger — the table stays at seven and the hash quietly recycles Anaya’s berth.',
          'The table grows to fifteen slots as part of the insert itself — the refusal never happens, because growth is built into the probe loop.',
          'The eighth key is hashed again with a second modulus until it fits — the double-hash escape from over-fullness.',
        ],
        answer: 1,
        explain:
          'Option 1 is the refusal witnessed: Gauri’s six-probe walk takes the last free cell at the seventh insert, and Harsh’s walk then visits all seven occupied cells before repeating the lap — the discipline can seat at most m = 7 passengers, so 15 > 7 is impossible, not merely slow. Option 0 claims chaining’s privilege for probing: a walk can pass a key along occupied cells, but it cannot create a cell to pass to — the probe sequence is a permutation of the m cells and nothing more. Option 2 loses a passenger outright; no resolution discipline overwrites, because the table’s first duty is to find every seated key again. Option 3 names the honest fix but hides it in the wrong place: growth is the desk’s separate decision — the rehash of lesson 7.3 — not a step the probe loop takes by itself. Option 4 confuses the stride with a rescue: re-hashing changes the walk’s shape, but with all seven cells occupied, every walk of every stride finds only occupied cells — the refusal is arithmetic, not routing.',
      },
      {
        q: 'On the seven-slot chained table — fifteen passengers, α = 15/7 ≈ 2.14 — what is the honest bill: the average law and the worst walk?',
        options: [
          'The chained table refuses too: fifteen passengers cannot share seven slots in any discipline.',
          'Every search pays exactly one probe — the chain is part of the slot, so the load factor never matters.',
          'The average search walks 1 + α ≈ 3.14 — the hash’s leading 1 plus the chain traffic — while the worst search walks the longest chain of 3: chaining tolerates α > 1, and the seven-slot table holds all fifteen honestly.',
          'The average search walks 15 probes — a chain is a list, and searching a list is a linear scan of every passenger.',
          'The average is exactly 2.14 — the leading 1 of the law is paid only when a slot sits empty.',
        ],
        answer: 2,
        explain:
          'Option 2 is the register’s law: the average chained search bills 1 + α — the leading 1 for the hash, α for the expected traffic of the chain holding the key — so 1 + 2.14 ≈ 3.14, and the worst walk is the chain of 3, Kiran third at slot 0; the over-full state is legal because the passengers live in nodes outside the table. Option 0 projects the probing family’s existence condition onto chaining — chaining has none; it is exactly the discipline that tolerates α > 1. Option 1 forgets the walk entirely: the slot is found in one hash, but the passenger sits in a chain that must be walked node by node. Option 3 prices the degenerate case as the average — only if all fifteen shared one home would a search scan the whole roster, and the birthday arithmetic makes that far end improbable while the law prices the honest middle. Option 4 mangles the law’s bookkeeping: the leading 1 is the hash computation, paid on every search regardless of empty slots; α alone is the traffic term.',
      },
      {
        q: 'Omkar 49751 books onto the linear-probed table of m = 31 after the fourteen earlier arrivals. Name his home, his walk and his landing.',
        options: [
          'Home h(k) = 49751 mod 31 = 27; the walk runs 27 → 28 → 29 → 30, then wraps — (27 + 4) mod 31 = 0 — and he lands at slot 0 on the fifth probe: the 6-cluster’s bill.',
          'Home 27, and the walk ends there — the cluster never touches the last arrival; 1 probe.',
          'Home 27 → 28: the second cell is free, so he lands at 28 on the second probe.',
          'Home 27 → 26 → 25: the walk runs downward from the home and lands at 25 on the third probe.',
          'Home 27 → 28 → 29: he lands at 29 on the third probe, at the first cell whose passenger has left.',
        ],
        answer: 0,
        explain:
          'Option 0 is the census’s longest bill, walked lawfully: the home is 49751 mod 31 = 27; cells 28, 29 and 30 hold Lalita, Bhaskar and Chinmay; the fifth hop wraps past the right edge by (27 + 4) mod 31 = 0, and slot 0 — free — is the landing. Option 1 denies the census: slot 27 holds Indrayani, whose home-25 walk stacked the very cluster Omkar now pays for. Option 2 stops the walk a hop early — 28 holds Lalita, so the walk must continue. Option 3 reverses the discipline: linear probing steps right, (h + i) mod m, never left — a downward walk is not among the family’s moves. Option 4 invents a departure: nothing in an insert-only census leaves the table, and cell 29 holds Bhaskar in any case.',
      },
      {
        q: 'The register names quadratic probing honestly. Which statement is the true one?',
        options: [
          'Quadratic probing eliminates clustering — the c·i + d·i² step scatters every walk, so no runs ever build.',
          'Quadratic probing owns more distinct probe sequences than double hashing — the quadratic step beats the second hash at its own game.',
          'Its second clustering arises when two keys with different homes nonetheless walk the same cells.',
          'Quadratic probing demands α > 1 — it is the over-full specialist of the probing family.',
          'The c·i + d·i² step scatters the immediate neighbourhood, but two keys sharing a home share the whole walk — the second clustering — so only m distinct probe sequences exist, exactly as in linear probing.',
        ],
        answer: 4,
        explain:
          'Option 4 states the honest trade: the growing step carries a colliding key out of the home’s vicinity — the first hop jumps c + d cells, the second 2c + 4d — but the initial probe still determines the entire sequence: h(k, 0) equal implies h(k, i) equal for every i, so home-sharers walk together and the count of distinct sequences stays at m. Option 0 overclaims: the second clustering is precisely the residual disease the step cannot touch. Option 1 inverts the register: the quadratic table owns m probe sequences, one per home, while the double-hashed table pairs m homes with m − 1 strides — 930 on this table. Option 2 misstates the mechanism: home-sharers, not different-homers, are the ones who coincide — different homes give different ladders from the very first hop. Option 3 confuses the families: every probing discipline demands α < 1 — the refusal belongs to the family — and tolerating over-fullness is chaining’s distinction alone.',
      },
      {
        q: 'Chinmay 42189 walks by double hashing on m = 31. Name his home, his stride and his landing.',
        options: [
          'Home h₁(k) = 42189 mod 31 = 29; stride h₂(k) = 1 + (42189 mod 30) = 10; the walk 29 → 8 → 18 lands at slot 18 on the third probe.',
          'Home 29; stride 1 — the smallest stride keeps him near home; he lands at 30 on the second probe.',
          'Home 29; stride 19 — Bhaskar’s stride, since the two share a home and must share a walk; he lands at 8 on the second probe.',
          'Home 8 — the second hash replaces the first whenever the first collides; stride 10; he lands at 18 on the second probe.',
          'Home 29; stride 10; the walk 29 → 30 → 0 wraps the table’s edge and lands at 0 on the third probe.',
        ],
        answer: 0,
        explain:
          'Option 0 is the engine’s trace: the home is 42189 mod 31 = 29, Bhaskar’s occupied cell; the stride is 1 + (42189 mod 30) = 1 + 9 = 10, Chinmay’s own second verdict; the hops run (29 + 10) mod 31 = 8 — Anaya’s cell — and (8 + 10) mod 31 = 18, free, the landing on the third probe. Option 1 invents a minimum-stride rule: the stride is a hash, not a choice, and it is key-dependent. Option 2 is linear thinking — sharing a home does not mean sharing a stride; Bhaskar’s stride 19 belongs to Bhaskar alone, and home-sharers walking apart is the whole point of the second hash. Option 3 demotes the second hash to a fallback: both hashes are computed before any walk begins, and the home stays 29. Option 4 borrows linear probing’s step: the walk advances by h₂ = 10 per hop, not by 1, so it never touches 30 or 0.',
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
            q: 'The chained audit. On the seven-slot chained table — lesson 7.1’s census — the desk searches Kiran 47187. Name her hash, her chain in order, the node reads her search pays, and the two numbers the register attaches to this table: the worst chained walk and the law’s average 1 + α.',
            solution: [
              'Take the chained table as the census printed it: slot 0 owns the chain Bhaskar → Chinmay → Kiran, and Kiran books third in that chain of three.',
              'So, the hash: 47187 mod 7 = 0 — the desk follows slot 0’s chain head.',
              'Now, the walk: Bhaskar’s node is read and mismatched (1), Chinmay’s node is read and mismatched (2), Kiran’s node is read and found (3) — three node reads, the roster’s worst chained walk.',
              'Check the average law: α = n/m = 15/7 ≈ 2.14, so the register bills the average search at 1 + α ≈ 3.14 — the hash’s leading 1 plus the chain traffic.',
              'Hence the two numbers the register attaches: the worst walk is the chain of 3 — Kiran, third at slot 0 — and the average bill is 1 + α ≈ 3.14 at α = 2.14, a state chaining tolerates and open addressing cannot.',
            ],
            answer:
              'Kiran hashes to slot 0 and walks three nodes — Bhaskar, then Chinmay, then Kiran — the roster’s worst chained walk; the table’s average bill is 1 + α ≈ 3.14 at α = 15/7 ≈ 2.14.',
          },
          {
            q: 'The refusal, witnessed end to end. The desk attempts open addressing with the fifteen-passenger roster on the seven-slot table. Name which insert fills the table, the walk that insert pays, and what the eighth arrival does — then state the law the experiment witnesses.',
            solution: [
              'Take the seven-slot table empty and the roster arriving in order: Anaya home 5, Bhaskar home 0, Chinmay home 0, Divya home 3, Esha home 2, Farid home 6 — six arrivals and six occupied cells, after Chinmay’s single-step walk to slot 1.',
              'So, the seventh insert: Gauri 44603 hashes home to 6 — Farid’s cell — and walks 6 → 0 → 1 → 2 → 3 → 4, six probes, landing at slot 4, the last empty cell on the table: α = 7/7 = 1.',
              'Now, the eighth arrival: Harsh 45264 hashes to 2 — Esha’s cell — and walks 2 → 3 → 4 → 5 → 6 → 0 → 1, seven probes, every cell occupied.',
              'Check the wrap: the sequence (2 + i) mod 7 has now visited every cell exactly once, and the second lap repeats the first — no empty cell exists for the walk to find, so the unguarded loop never ends.',
              'Hence the law the experiment witnesses: open addressing demands α < 1, and 15 > 7 is the refusal — the table must grow to m = 31 (lesson 7.3’s rehash) before the probing family can seat this roster at all.',
            ],
            answer:
              'Gauri’s six-probe walk — 6 → 0 → 1 → 2 → 3 → 4 — fills the last cell at the seventh insert; Harsh, the eighth, walks 2 → 3 → 4 → 5 → 6 → 0 → 1 and then repeats the lap forever: open addressing demands α < 1.',
            figures: [
              {
                caption:
                  'The refusal for this solution: the full seven-slot table drawn as a ring, every cell occupied after Gauri’s sixth-probe walk, with Harsh’s walk traced clockwise from his home slot 2 through every occupied cell — probe badges one to seven — and the dashed arc beginning the second lap; the fill ledger of the seven inserts and the refusal census fill the right panel.',
                svg: ds72RefusalSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The wrap, traced. On the linear-probed m = 31 table after the fourteen earlier inserts, Omkar 49751 books. Name his home, each hop with its occupant, the arithmetic of the wrap, and his landing — then set his bill against the census average.',
            solution: [
              'Take the table’s right edge as the fourteen inserts left it: 25 Farid, 26 Gauri, 27 Indrayani, 28 Lalita, 29 Bhaskar, 30 Chinmay — and slot 0 free across the wrap.',
              'So, the hash: 49751 mod 31 = 27 — Indrayani’s occupied cell, and the walk begins inside occupied territory.',
              'Now, hop by hop: 28 — Lalita; 29 — Bhaskar; 30 — Chinmay; the next hop is (27 + 4) mod 31 = 0, which re-enters at the table’s left edge — free, and Omkar lands at slot 0.',
              'Check the bill: 5 probes, the census’s longest, against the average of 30/15 = 2.0 — Omkar pays two and a half times the average insert of his own roster.',
              'Hence the reading: his home 27 sits inside the run of six at slots 25 – 30, and the walk he pays is that cluster’s bill — the disease the next discipline must cure.',
            ],
            answer:
              'Omkar hashes to 27 and walks 27 → 28 → 29 → 30 → 0 — five probes, the wrap arithmetic (27 + 4) mod 31 = 0 — against the census average of 2.0: the 6-cluster’s bill.',
          },
          {
            q: 'The stride witnessed, twice. Under double hashing on m = 31, Gauri 44603 and Indrayani 45905 both hash home to slot 25 — Farid’s cell. Name each one’s stride, walk and landing, and say what the two landings did to the cluster that linear probing built.',
            solution: [
              'Take the double table at their arrivals: Farid landed at 25 on his first probe; Chinmay, earlier, had landed at 18; Anaya at 8; Bhaskar at 29.',
              'So, Gauri: h₁ = 44603 mod 31 = 25, occupied by Farid; her stride is h₂ = 1 + (44603 mod 30) = 1 + 23 = 24.',
              'Now, her walk: (25 + 24) mod 31 = 18 — occupied by Chinmay; (18 + 24) mod 31 = 42 mod 31 = 11 — free, and Gauri lands at slot 11 on the third probe.',
              'Check Indrayani: the same home h₁ = 25, but her stride is h₂ = 1 + (45905 mod 30) = 1 + 5 = 6; the walk (25 + 6) mod 31 = 0 — free — and she lands at slot 0 on the second probe.',
              'Hence the scatter: the same three homes that linear probing stacked at 25, 26 and 27 land at 25, 11 and 0 under double hashing — the run never forms, Omkar’s later home 27 sits free for his first-probe landing, and the table’s average falls to 23/15 ≈ 1.53 with no walker above 3 probes.',
            ],
            answer:
              'Gauri strides 24: 25 → 18 → 11, three probes; Indrayani strides 6: 25 → 0, two probes — the home-25 trio scatters to 25, 11 and 0, and the cluster never forms.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The cluster audit. After the fifteen linear inserts on m = 31, give the census of runs of consecutive occupied cells, name the longest run and its members, price Omkar’s walk as its bill, and state the mechanism that makes runs grow.',
            solution: [
              'Take the occupied cells as the ledger left them: 0; 4 through 8; 15 through 17; 25 through 30 — fifteen passengers in four runs.',
              'So, the census of runs: a run of 1 (slot 0, Omkar’s wrapped landing), a run of 5 (slots 4 – 8: Esha, Harsh, Kiran, Niraja, Anaya), a run of 3 (slots 15 – 17: Divya, Jayant, Mandar) and the run of 6 (slots 25 – 30: Farid, Gauri, Indrayani, Lalita, Bhaskar, Chinmay) — and 1 + 5 + 3 + 6 = 15 accounts for every passenger.',
              'Now, the longest run: 6, the primary cluster, and Omkar’s home 27 sits inside it — his walk 27 → 28 → 29 → 30 → 0 pays 5 probes, the census’s longest bill, which is why the register calls his walk the cluster’s bill.',
              'Check the mechanism: an empty cell preceded by i occupied cells receives the next landing with probability (i + 1)/m — the run of 6 collects 7/31 of all future homes, so it grows faster than its share of the table.',
              'Hence the diagnosis: at α = 0.48 the table is half empty — the cluster is not fullness but geometry, collisions converted into adjacency — and the repair must change the walk’s shape, which double hashing’s stride does: average ≈ 1.53 and no run of six.',
            ],
            answer:
              'The runs are 1, 5, 3 and 6 — the longest at slots 25 – 30, Farid through Chinmay — and Omkar’s five-probe walk is its bill; runs grow because an empty cell preceded by i occupied cells receives the next landing with probability (i + 1)/m.',
            figures: [
              {
                caption:
                  'The primary cluster for this solution: the thirty-one-cell strip after the fifteen linear inserts with the six-cell run at slots 25 – 30 outlined in warning red, Omkar’s five-probe walk drawn as amber badges over cells 27, 28, 29, 30 and the wrapped landing at 0, and the run census 1 · 5 · 3 · 6 with the (i + 1)/m mechanism named below.',
                svg: ds72ClusterSvg(),
              },
            ],
          },
          {
            q: 'The comparison plate, written out. For the same fifteen-passenger roster, give the average search bill under chaining on the seven-slot table, under chaining on the grown table, under linear probing and under double hashing on the grown table — and state honestly which of the four numbers are comparable and which are not.',
            solution: [
              'Take the four states: the chained seven-slot table at α = 15/7 ≈ 2.14, the chained thirty-one-slot table at α = 15/31 ≈ 0.48, and the linear- and double-probed thirty-one-slot tables, both at α = 0.48.',
              'So, the chained bills: the law is 1 + α — the seven-slot table bills 1 + 2.14 ≈ 3.14, the honest over-full price; the grown chained table bills 1 + 0.48 ≈ 1.48.',
              'Now, the probed bills: linear probing pays 30 probes over 15 inserts — an average of 2.0 with the 6-cluster’s disease; double hashing pays 23 — an average of ≈ 1.53, no walk above three probes.',
              'Check the comparability: the two probing bills and the grown chained bill sit on the same table and the same α = 0.48 — 1.48 against 2.0 against 1.53 — while the 3.14 belongs to the over-full state that only chaining can occupy at all.',
              'Hence the honest reading: on the same table chaining bills the least on average but pays a node and a pointer per passenger outside the array; double hashing bills ≈ 1.53 with no auxiliary memory and no cluster; linear probing bills 2.0 with the cheapest arithmetic of the three. The plate is a trade, not a winner — and the α laws of lesson 7.3 are its derivation.',
            ],
            answer:
              'Chaining: 1 + α ≈ 3.14 on the over-full seven-slot table and ≈ 1.48 on the grown table; linear probing: 2.0 with the 6-cluster; double hashing: ≈ 1.53 — the last three share α = 0.48, while the 3.14 prices the over-full state only chaining tolerates.',
          },
        ],
      },
    ],
  },
]
