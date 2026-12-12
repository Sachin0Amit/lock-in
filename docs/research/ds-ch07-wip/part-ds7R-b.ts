import type { Block } from '../../../src/data/library/types'

/* Seat 7.R — “Unit 7 Completion Review”. Part B: the MIDDLE third —
   THE WITNESSES RE-RUN, every content pin re-walked as a review drill:
   the 49,752-slot direct-address waste (Illustration 3); the m = 7
   division census with the chains of three and Kiran 47187 third at
   slot 0 (the slot-census table, Illustration 4, the two-methods and
   good-modulus callout); the birthday census 23 → 50.7% (Illustration
   5); the open-addressing refusal — the eighth key probing forever
   (the refusal algorithm, Illustration 6); the linear probe census
   averaging 2.0 with Omkar’s 5-probe bill and the primary cluster of 6
   (the probe ledger table, Illustration 7, quadratic probing named);
   the double-hash census averaging 1.53 (the comparison table); the
   load factor 15/31 ≈ 0.48 with the probe-cost bound 31/16 ≈ 1.94 (the
   formulas, the derivation, Illustration 8, the chaining prices 3.14
   and 1.48); and the rehash 7 → 31 with the honest slot-25 census (the
   growth algorithm, the dial table, Illustration 9, the amortized
   honesty). */

export const blocks7Rb: Block[] = [
  { kind: 'heading', text: 'The witnesses re-run — every receipt walked again' },

  {
    kind: 'para',
    text: 'A review that merely lists its numbers would be a table of contents wearing a hat, so this section re-runs the unit’s witnesses the way the seats first ran them: slot by slot, probe by probe, census by census. Treat each witness as a drill. Cover the paragraph beneath its name with your hand, recite what you believe the numbers were, then check — the recital you get wrong is the seat to reopen tonight, and the recital you get right costs thirty seconds. Every number below was first computed in a content seat of this chapter; nothing new is derived here except by one honest step, and nothing is asserted that the seats did not walk.',
  },

  {
    kind: 'para',
    text: 'The witnesses are the unit’s receipts, in the accountant’s sense: proof that the one-probe promise was not merely stated but executed against the railway’s own data. The waste proves the direct-address bill. The census proves the compression’s price. The birthday proves the collision is arithmetic. The refusal proves the probing law. The two ledgers prove the disciplines’ prices, the dial proves why they differ, and the rehash proves the growth keeps the promise honest. Eight receipts, and the review walks them in dependency order — the bill first, because every walk below exists to shrink it.',
  },

  {
    kind: 'para',
    text: '**Witness one — the direct-address waste.** The founding witness is the promise itself, priced. Chapter 2’s array addressed a cell by computing its index — and direct addressing takes that law literally: the key IS the index, one cell reserved for every key the roster could ever hold. The Amba Valley roster runs fifteen PNRs, Anaya 41207 the lowest to Omkar 49751 the highest, and the key-as-index demand is brutal: the array must span every possible index from 0 to 49751, whether or not anyone ever books. That is 49,752 cells to seat 15 passengers — 49,737 of them empty, a stadium built for a birthday party. The promise is honest — one read, worst case, no average-case asterisk — and the waste is equally honest: the one-probe promise, bought at the direct address, is bought in memory.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. The 49,752-slot bill, computed cold',
    steps: [
      'Take the roster’s span: fifteen booked PNRs, the lowest Anaya’s 41207 and the highest Omkar’s 49751 — the desk’s whole key universe in residence.',
      'So, read the demand literally: with the key as the index, a search for PNR k reads cell k — so the array must have a cell for every index the desk might ever be handed, from 0 up to the top of the PNR range, 49751.',
      'Now, count: cells 0 through 49751 is 49751 + 1 = 49,752 slots — the direct-address demand, computed in one step from the roster’s own top key.',
      'Check the waste against the use: 15 passengers seated, 49,752 − 15 = 49,737 cells standing empty forever — the honest cost of the one-read worst case.',
      'Hence the compression’s whole motive: the hash function exists to fold the 49,752-cell universe into m slots — 7 on the small table, 31 on the grown one — and the price of that fold is the collision, which is every witness below.',
    ],
    answer: 'Direct addressing demands 49,752 slots (cells 0 through 49751) to seat 15 passengers — 49,737 cells empty. One read, worst case — and the memory bill that drives the whole chapter toward compression.',
  },

  {
    kind: 'para',
    text: '**Witness two — the m = 7 division census.** The compression witness seats the whole roster by the division method, $h(k) = k \\bmod 7$, and the engine’s census is the chapter’s most-quoted table. Three slots hold chains of three: slot 0 queues Bhaskar, Chinmay and Kiran; slot 2 queues Esha, Harsh and Omkar; slot 6 queues Farid, Gauri and Indrayani. Two slots hold pairs: Divya with Jayant at slot 3, Anaya with Niraja at slot 5. Two slots hold lone keys: Mandar at slot 1, Lalita at slot 4. Count the collisions the way the register does — a slot collides when it holds more than one key — and the census says 5 of 7 slots collide. And the worst-case walk has a name and a number: Kiran 47187, whose $47187 = 7 \\times 6741$ exactly, rides slot 0, third in a chain of three behind Bhaskar and Chinmay.',
  },

  {
    kind: 'formula',
    name: 'The division method',
    latex: 'h(k) = k \\bmod m',
    note: 'The chapter’s primary hash: the remainder of the key on the modulus m. On the roster: m = 7 for the small table, m = 31 for the grown one — Kiran 47187 = 7 × 6741 exactly, so h(47187) = 0: third in slot 0’s chain of three.',
  },

  {
    kind: 'table',
    caption: 'The seven-slot census, re-run — h(k) = k mod 7 on the fifteen PNRs. Fifteen keys, 5 of 7 slots colliding, the longest chain 3.',
    head: ['Slot', 'Its chain, in seating order', 'The census reading'],
    rows: [
      ['0', 'Bhaskar → Chinmay → Kiran 47187', 'a chain of three — Kiran third: the worst-case walk'],
      ['1', 'Mandar', 'lone key'],
      ['2', 'Esha → Harsh → Omkar', 'a chain of three'],
      ['3', 'Divya → Jayant', 'a pair'],
      ['4', 'Lalita', 'lone key'],
      ['5', 'Anaya → Niraja', 'a pair'],
      ['6', 'Farid → Gauri → Indrayani', 'a chain of three'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 4. The census recited, hop by hop',
    steps: [
      'Take the chains of three first, in slot order: slot 0 queues Bhaskar, then Chinmay, then Kiran — $47187 = 7 \\times 6741$, so Kiran’s home is slot 0 and he is third in the queue; slot 2 queues Esha, Harsh, Omkar; slot 6 queues Farid, Gauri, Indrayani.',
      'So, the pairs: slot 3 holds Divya with Jayant, slot 5 holds Anaya with Niraja — two slots where exactly two PNRs claim one home.',
      'Now, the lone keys: Mandar rides slot 1 alone and Lalita rides slot 4 alone — the census’s two peaceful slots.',
      'Check the arithmetic of the census: 3 + 3 + 3 + 2 + 2 + 1 + 1 = 15 keys seated, and the colliding slots are 0, 2, 3, 5 and 6 — five of seven, the collision count the register asks for.',
      'Hence the two readings the census forces: the load factor $\\alpha = 15/7 \\approx 2.14$ — the table is over-full before any policy is chosen — and the worst-case walk is the longest chain, 3, with Kiran third in slot 0’s queue: one probe to the slot, then three chain steps.',
    ],
    answer: 'Chains of three at 0 (Bhaskar, Chinmay, Kiran 47187), 2 (Esha, Harsh, Omkar) and 6 (Farid, Gauri, Indrayani); pairs at 3 (Divya, Jayant) and 5 (Anaya, Niraja); lone keys at 1 (Mandar) and 4 (Lalita). 15 keys, 5 of 7 slots colliding, longest chain 3, α = 15/7 ≈ 2.14.',
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The two hash functions, and the good modulus',
    text: 'The chapter taught two compressors, and the review recites both. The division method, $h(k) = k \\bmod m$, is the workhorse — and its honesty lives in the modulus: a prime not close to a power of two, because a power-of-two modulus keeps only the low bits of the key, and with the PNRs the leading digits would vanish — the census would be an accident of low bits. The chapter’s witnesses are the primes 7 and 31. The multiplication method is the partner practice: hash by the fractional multiply — take the fractional part of kA with the constant A ≈ 0.618, the golden ratio’s neighbour, multiply by m, take the floor — and the leading digits do their share of the work. Two functions, one census each: the register’s identification questions are answered by reading which function produced which slot.',
  },

  {
    kind: 'para',
    text: '**Witness three — the birthday census.** Why is the collision a promise rather than bad luck? Because the arithmetic of shared birthdays says crowds collide early. Among 23 people spread over 365 possible birthdays, the probability that two share one is 50.7% — the engine’s product is exact: each newcomer fails to collide with the i people already seated with probability $1 - i/365$, the failures multiply, and the complement crosses half at 23. Hashing is the same arithmetic with keys for people and slots for days, and the moral is the compression’s own: the table does not need to be full for collisions to be likely — 23 is barely 6% of 365. The collision discipline is therefore not an afterthought bolted onto the hash function; it is the hash function’s shadow, present from the first insert.',
  },

  {
    kind: 'formula',
    name: 'The birthday census',
    latex: 'P = 1 - \\prod_{i=1}^{22}\\left(1 - \\frac{i}{365}\\right) \\approx 0.5073',
    note: 'Twenty-three people, 365 days: each of the 22 newcomers avoids all earlier birthdays with probability 1 − i/365; the product of avoidances is 0.4927, and the complement — at least one shared birthday — is 50.7%. The hash table runs the identical arithmetic with keys and slots.',
  },

  {
    kind: 'example',
    title: 'Illustration 5. The birthday arithmetic, walked',
    steps: [
      'Take the crowd in order: the first person takes any of the 365 days — no collision is possible yet; the second avoids the first with probability $1 - 1/365$; the third avoids both with probability $1 - 2/365$.',
      'So, the pattern holds for the i-th newcomer: they avoid all i earlier people with probability $1 - i/365$ — the avoidance gets harder exactly as the crowd grows.',
      'Now, multiply the avoidances for 23 people — the 22 factors from $1 - 1/365$ to $1 - 22/365$ — and the product, the chance that nobody shares anything with anybody, is about 0.4927: the crowd’s peace is already a coin flip past half.',
      'Check the complement: $1 - 0.4927 = 0.5073$ — a 50.7% chance of at least one shared birthday, at only 23 people among 365 days, barely 6% of the calendar.',
      'Hence the hashing translation: keys are people, slots are days, and the roster of 15 into 31 slots is the same arithmetic — collisions arrive long before the table is crowded, which is why the grown ledger’s honest census still finds a chain of three standing at slot 25.',
    ],
    answer: 'P(shared birthday among 23) = 1 − 0.4927 = 0.5073 — 50.7%, at 23 people on 365 days. The hash table promises its collisions just as early: the discipline is load-bearing from the first insert.',
  },

  {
    kind: 'para',
    text: '**Witness four — the open-addressing refusal.** The chaining census above runs at α = 15/7 ≈ 2.14, over-full, and chaining does not care: chains grow past their slots, and the discipline has no capacity ceiling — that tolerance is chaining’s signature. Open addressing has the opposite signature: all keys live in the table’s own cells, so a free cell must exist for every arrival, which demands α < 1 before the first insert is attempted. Seat the roster’s first seven keys into seven slots under any probing discipline and the table is full at the seventh insert — every cell occupied. The eighth key computes its home slot, probes, and finds it occupied; steps to the next, occupied; the next, occupied — and with all seven cells taken, the probe sequence cycles the table forever. The insert cannot land: this is the refusal witnessed, the discipline’s law in one walk — 15 keys into 7 slots is not slow, it is impossible.',
  },

  {
    kind: 'algorithm',
    title: 'THE EIGHTH KEY — the refusal walk',
    lines: [
      { code: 'INSERT-OPEN-ADDRESS(T, k, m)   — the eighth key, m = 7', note: 'the table holds 7 keys in 7 slots: α = 1 already' },
      { code: '  slot ← h(k)                    — the home slot', note: 'the one probe the promise hoped for' },
      { code: '  while T[slot] is occupied:', note: 'the walk begins — and it does not end' },
      { code: '    slot ← (slot + 1) mod m      — the linear step', note: 'slot 0, 1, 2 … 6, then 0 again — the cycle' },
      { code: '  T[slot] ← k                    — never reached', note: 'all 7 cells occupied: the loop never terminates' },
    ],
    note: 'The refusal, witnessed: open addressing demands α < 1, and 15 > 7 refuses it outright. Chaining seated the same census at α = 15/7 ≈ 2.14 with the average price 1 + α ≈ 3.14 — over-full, honest, tolerated; open addressing cannot seat the eighth key at any price.',
  },

  {
    kind: 'example',
    title: 'Illustration 6. The refusal, walked to its end',
    steps: [
      'Take the table’s state: seven slots, seven keys already seated by the probing discipline — the census is full, α = 1, and no cell anywhere is free.',
      'So, the eighth key arrives: compute the home slot $h(k)$ — probe 1 — occupied; step to $h(k) + 1$ — probe 2 — occupied; the walk has begun, and every step finds what the last one found.',
      'Now, count the cycle: the walk visits $h(k), h(k)+1, \\ldots, h(k)+6$, then wraps by the modulus to $h(k)$ again — all seven probes exhausted, no free cell found, the sequence repeating.',
      'Check the law the walk names: open addressing demands α < 1 — a free cell for every arrival — and the roster’s 15 keys into 7 slots violates it by more than double: the insert is not slow, it is impossible.',
      'Hence the two disciplines’ signatures in one line: chaining tolerated the same census at α = 15/7 ≈ 2.14 with the price 1 + α ≈ 3.14; open addressing refuses it at the door — the tolerance is the first fork of every collision-policy question.',
    ],
    answer: 'The eighth key probes h(k), h(k)+1 … h(k)+6, wraps, and cycles forever — the table filled at the seventh insert. Open addressing demands α < 1; 15 > 7 is the refusal. Chaining’s tolerance (α = 2.14, price 3.14) is the contrasting signature.',
  },

  {
    kind: 'para',
    text: '**Witness five — the linear probe census.** On the grown ledger, m = 31, the same fifteen keys arrive in roster order and probe linearly: home slot first, then home + 1, home + 2, each occupied cell one more probe. The engine’s census is the unit’s price list: Anaya 1, Bhaskar 1, Chinmay 2, Divya 1, Esha 1, Farid 1, Gauri 2, Harsh 2, Indrayani 3, Jayant 2, Kiran 2, Lalita 3, Mandar 2, Niraja 2, and Omkar 5. The total is 30 probes across 15 keys — the average exactly 2.0. Two readings matter more than the list. First, the early keys ride free: seven of the fifteen pay a single probe, because an empty table gives every home slot away. Second, the last key pays the most: Omkar, arriving fifteenth into a table that has been filling for fourteen inserts, walks five probes — his home slot and three neighbours occupied, the landing at the fifth — and his bill is not personal but structural.',
  },

  {
    kind: 'algorithm',
    title: 'LINEAR-PROBE-INSERT — the walk that prices the census',
    lines: [
      { code: 'LINEAR-PROBE-INSERT(T, k, m)', note: 'the discipline behind the m = 31 census' },
      { code: '  slot ← h(k)                    — probe 1: the home slot', note: 'the promise’s one probe, when the lane is free' },
      { code: '  while T[slot] is occupied:', note: 'each occupied cell on the lane is one further probe' },
      { code: '    slot ← (slot + 1) mod m     — the linear step', note: 'the walk grafts itself onto the cluster it meets' },
      { code: '  T[slot] ← k                    — the first free cell on the lane', note: 'and the landing lengthens the cluster by one' },
    ],
    note: 'The census it produced on the roster: 30 probes over 15 keys, average exactly 2.0 — with Omkar’s 5 the top bill and the primary cluster of 6 the disease the average hides.',
  },

  {
    kind: 'table',
    caption: 'The linear probe ledger, re-run — the fifteen keys in arrival order on m = 31. Total 30 probes, average exactly 2.0.',
    head: ['The key (arrival order)', 'Linear probes', 'The reading'],
    rows: [
      ['Anaya', '1', 'home free — the empty table gives the lane away'],
      ['Bhaskar', '1', 'home free'],
      ['Chinmay', '2', 'home occupied, one step aside'],
      ['Divya', '1', 'home free'],
      ['Esha', '1', 'home free'],
      ['Farid', '1', 'home free'],
      ['Gauri', '2', 'home occupied, one step aside'],
      ['Harsh', '2', 'home occupied, one step aside'],
      ['Indrayani', '3', 'home and two neighbours occupied'],
      ['Jayant', '2', 'home occupied, one step aside'],
      ['Kiran', '2', 'home occupied, one step aside'],
      ['Lalita', '3', 'home and two neighbours occupied'],
      ['Mandar', '2', 'home occupied, one step aside'],
      ['Niraja', '2', 'home occupied, one step aside'],
      ['Omkar 49751', '5', 'home and three neighbours occupied — the cluster’s bill'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 7. Omkar’s bill and the cluster’s disease',
    steps: [
      'Take the census total: 30 probes across 15 keys — the average $30/15 = 2.0$ exactly, the linear discipline’s price on this roster.',
      'So, find the outlier: Omkar’s 5 — the top bill, triple the average — and read it as a walk: probe 1 the home slot, occupied; probes 2, 3 and 4 the three neighbours, occupied; probe 5 the next cell, free — the landing.',
      'Now, name the structure his walk crossed: the primary cluster — the longest run of consecutive occupied cells after the fifteen inserts, which the engine measured at exactly 6.',
      'Check the disease’s mechanism: linear probing steps every collided key to the very next cell, so keys sharing a home share the whole walk, and every landing lengthens the run — the cluster grows by attraction, and Omkar, arriving last, paid the grown cluster’s price.',
      'Hence the honest average: 2.0 looks comfortable, but the census hides a structural disease — the cluster’s 6 — and the cure is witness six’s second hash, not a bigger table.',
    ],
    answer: 'Omkar 49751: probes 1–4 on the home slot and three neighbours, landing at probe 5 — the primary cluster’s bill (the longest run of consecutive occupied cells is 6). Census: 30 probes, average exactly 2.0 — the cluster hidden inside the comfortable average.',
  },

  {
    kind: 'para',
    text: 'Quadratic probing is named honestly here because the register will offer it as the middle road. Its step is not +1 but $c \\cdot i + d \\cdot i^{2}$ — the first jump aside, the second jump further, the third further still — and the widening steps do scatter the immediate neighbourhood that linear probing clogs. But the trade is real, and its name is the second clustering: keys that share a home slot still share the whole walk, because the step sequence depends only on the probe number, never on the key. The primary cluster dissolves; its ghost — a run of keys marching the same widening lane — remains. The chapter’s honest cure is the discipline of the next witness, which makes the step itself a function of the key.',
  },

  {
    kind: 'para',
    text: '**Witness six — the double-hash census.** Double hashing gives the walk a second hash: the first computes the home slot, and the second — a hash of the same key — computes the step, so two keys with one home leave in different directions. The engine re-ran the identical census, the same fifteen keys in the same arrival order on the same m = 31: Anaya 1, Bhaskar 1, Chinmay 3, Divya 1, Esha 1, Farid 1, Gauri 3, Harsh 3, Indrayani 2, Jayant 2, Kiran 1, Lalita 1, Mandar 1, Niraja 1, Omkar 1. The total is 23 probes — the average 1.53 — and the shape of the improvement matters as much as its size. The top bill vanished: Omkar, linear probing’s 5-probe casualty, is found at the first probe. But the discipline buys the average, not every bill: Chinmay pays 3 under double hashing against 2 under linear — a key-hashed step can land a walk on a busier lane than +1 would have. On one roster, three disciplines, three prices: chaining at 1 + α ≈ 3.14 on the over-full table, linear at 2.0 with the 6-cluster, double at 1.53.',
  },

  {
    kind: 'table',
    caption: 'The comparison census on one plate — the same roster under three disciplines. Chaining ran on the seven-slot table; linear and double ran on the same thirty-one-slot ledger, the same keys, the same order.',
    head: ['The discipline', 'Its rule', 'The census reading', 'The average'],
    rows: [
      ['separate chaining, m = 7', 'every slot owns a linked chain; collided keys queue', '3 chains of three, 2 pairs, 2 lone keys — 5 of 7 collide; the worst walk 3 (Kiran, slot 0); α = 15/7 ≈ 2.14, tolerated', '1 + α ≈ 3.14'],
      ['linear probing, m = 31', 'the walk steps +1: home, home + 1, home + 2 …', '30 probes; Omkar’s 5 the top bill; the primary cluster of 6 — keys sharing a home share the whole walk', '2.0'],
      ['double hashing, m = 31', 'a second hash of the key sets the step', '23 probes; Omkar found at 1 — but Chinmay pays 3 against linear’s 2: the average is bought, not every bill', '1.53'],
    ],
  },

  {
    kind: 'para',
    text: '**Witness seven — the load-factor law.** Both probing censuses ran on the same ledger — same keys, same m — so why did the average fall from 2.0 to 1.53? Nothing in the table changed; everything is written in $\\alpha = n/m$. On the grown ledger, $\\alpha = 15/31 \\approx 0.48$ — the honest half-full register — and the law of the unsuccessful search says the expected probes are at most $1/(1-\\alpha)$: the reciprocal of the empty share. The derivation is two moves and lands on an exact fraction, and the witnesses straddle it: the linear census, 2.0, rides the bound from above — clustering’s honest excess — while the double census, 1.53, stays under it. Chaining reads the same dial through its own formula, $1 + \\alpha$: on the seven-slot table $1 + 2.14 \\approx 3.14$ (the over-full bill), on the grown table $1 + 0.48 \\approx 1.48$. One Greek letter, four witnessed numbers — the dial the whole unit turns.',
  },

  {
    kind: 'formula',
    name: 'The load factor',
    latex: '\\alpha = \\frac{n}{m}',
    note: 'Keys over slots — the price dial. The seven-slot census ran at 15/7 ≈ 2.14, over-full; the grown ledger runs at 15/31 ≈ 0.48, half-full. Every expected cost in the unit is a reading on this one ratio.',
  },

  {
    kind: 'formula',
    name: 'The probe-cost bound',
    latex: '\\text{unsuccessful search} \\le \\frac{1}{1-\\alpha}',
    note: 'Open addressing’s law: the expected probes of an unsuccessful search are at most the reciprocal of the empty share. At α = 15/31 the bound is 31/16 ≈ 1.94 — the linear census 2.0 rides it, the double census 1.53 stays under it.',
  },

  {
    kind: 'derivation',
    title: 'The bound on the grown ledger — 31/16 in two moves',
    statement: 'The grown ledger holds 15 keys in 31 slots under open addressing. Derive the unsuccessful-search bound at this load factor, and place the two witnessed averages against it.',
    steps: [
      { label: 'Read the dial', formula: '\\alpha = \\frac{15}{31} \\approx 0.48', explanation: 'Fifteen keys, thirty-one slots — the honest half-full register: the table is just under half used, which is where the probing prices live.' },
      { label: 'Take the empty share', formula: '1 - \\alpha = 1 - \\frac{15}{31} = \\frac{16}{31}', explanation: 'Sixteen of the thirty-one cells stand empty — the empty share is 16/31, and the bound is its reciprocal.' },
      { label: 'Invert', formula: '\\frac{1}{1-\\alpha} = \\frac{31}{16} = 1.9375', explanation: 'The expected probes of an unsuccessful search are at most 31/16 ≈ 1.94 — a successful search typically cheaper still, and the witnesses land on both sides.' },
      { label: 'Check against the witnesses', explanation: 'The linear census averaged exactly 2.0 — riding the bound from above, the primary cluster’s honest excess over the uniform-hashing law; the double census averaged 1.53 — under the bound, the second hash’s step spending the walk more honestly. Chaining on the same ledger reads 1 + α ≈ 1.48.' },
    ],
    result: 'The unsuccessful-search bound at α = 15/31 is 31/16 = 1.9375 ≈ 1.94 — the linear census 2.0 rides it, the double census 1.53 stays under it, and the chaining price on the same ledger is 1 + 0.48 ≈ 1.48.',
  },

  {
    kind: 'example',
    title: 'Illustration 8. The dial read twice, cold',
    steps: [
      'Take the first reading — the seven-slot census: $\\alpha = n/m = 15/7 \\approx 2.14$, the table over-full before any policy is chosen.',
      'So, price it: chaining reads $1 + \\alpha \\approx 3.14$ — the over-full bill, honestly paid because chains grow past their slots — while the open-addressing bound $1/(1-\\alpha)$ refuses to exist at all: $1 - \\alpha$ is negative, and the refusal witness (the eighth key’s infinite walk) is exactly that reading made flesh.',
      'Now, take the second reading — the grown ledger: $\\alpha = 15/31 \\approx 0.48$, the honest half-full register, sixteen of thirty-one cells empty.',
      'Check the prices it writes: the unsuccessful-search bound $1/(1-\\alpha) = 31/16 \\approx 1.94$, straddled by the linear census 2.0 and the double census 1.53; the chaining price $1 + 0.48 \\approx 1.48$; and the refusal line crossed nowhere — 15 < 31, the discipline can seat every arrival.',
      'Hence the register’s method in one line: compute α first, then the discipline’s price — $1 + \\alpha$ for chaining, $1/(1-\\alpha)$ for probing — and the refusal line α < 1 sorts which prices exist at all.',
    ],
    answer: 'Seven slots: α ≈ 2.14 — chaining 3.14, the probing bound refused (the eighth key’s infinite walk). Thirty-one slots: α ≈ 0.48 — the bound 31/16 ≈ 1.94 (linear 2.0 above it, double 1.53 below it), chaining 1.48. The dial first, the price second, the refusal line α < 1 always.',
  },

  {
    kind: 'para',
    text: '**Witness eight — the rehash walk.** When the dial’s readings stop being honest, the table grows. The rehash takes the seven-slot census and re-seats every key by the same division hash on the new modulus: m = 31. The walk is exactly fifteen re-seats — each key hashed once into the new table, chains rebuilt from scratch — and the cost is O(n), once: not per insert, not per search, once. The dial falls from 2.14 to 0.48, and the chaining price from 3.14 to 1.48. But the honest census keeps the birthday’s warning in view: of the thirty-one slots, 10 are used and 21 stand empty; the used slots hold 6 lone keys and 4 colliding slots; and the longest direct-hash chain is still 3, standing at slot 25. The growth did not abolish the collision — no growth ever does — it moved the average to where the average is honest, and the guarantees remain on average, not per slot.',
  },

  {
    kind: 'algorithm',
    title: 'REHASH — the growth walk, 7 → 31',
    lines: [
      { code: 'REHASH(T, m_old = 7, m_new = 31)', note: 'the dial’s readings demanded it: α was 15/7 ≈ 2.14' },
      { code: '  T_new ← 31 empty slots', note: 'the next honest prime — 31, the chapter’s grown witness' },
      { code: '  for each key k seated in T:', note: 'the seven-slot census, key by key — 15 keys' },
      { code: '    seat k in T_new at h_new(k) = k mod 31', note: 'the same division hash, the new modulus' },
      { code: '  T ← T_new;  discard T', note: '15 re-seats, once — O(n), the whole cost of growth' },
    ],
    note: 'The dial after the walk: α = 15/31 ≈ 0.48, the chaining price 1.48 — and the honest census: 10 of 31 slots used, 6 lone keys, 4 colliding slots, the longest chain still 3 at slot 25.',
  },

  {
    kind: 'table',
    caption: 'The rehash dial — before and after the growth walk, the same fifteen keys. The cost: fifteen re-seats, once — O(n).',
    head: ['The reading', 'Before — m = 7', 'After — m = 31'],
    rows: [
      ['the load factor α', '15/7 ≈ 2.14 — over-full', '15/31 ≈ 0.48 — half-full'],
      ['the chaining price 1 + α', '≈ 3.14 — the over-full bill', '≈ 1.48'],
      ['slots used', '7 of 7 — every slot holds a chain', '10 of 31 — 21 stand empty'],
      ['the census', '3 chains of three, 2 pairs, 2 lone keys', '6 lone keys, 4 colliding slots'],
      ['the longest chain', '3 (slot 0’s queue among them)', 'still 3 — standing at slot 25'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 9. The re-seating walked, and priced',
    steps: [
      'Take the trigger: the seven-slot census runs at α = 15/7 ≈ 2.14 with the average chaining price 3.14 — the dial’s readings have stopped being honest, so the desk grows the table to the next honest prime, m = 31.',
      'So, walk the re-seating: every one of the fifteen keys is hashed afresh by the division method on the new modulus — $h_{\\text{new}}(k) = k \\bmod 31$ — and seated in the new table; the chains are rebuilt from scratch, not carried over.',
      'Now, count the walk: fifteen re-seats, each one hash computation and one seating — the rehash costs O(n), once, and nothing in the table’s later life pays it again.',
      'Check the honest census on the far side: 10 of 31 slots used — 6 lone keys and 4 colliding slots — with 21 cells standing empty; and the longest direct-hash chain is still 3, standing at slot 25 — the birthday honesty again, on average, not per slot.',
      'Hence the amortized close: the O(n) rehash is charged across the O(n) inserts that caused it, and the doubling ladder’s arithmetic stays light — the total re-seat work over n inserts sums like a geometric series, so each insert pays O(1) on average, the growth included.',
    ],
    answer: 'Fifteen re-seats by k mod 31, once — O(n). The dial falls 2.14 → 0.48; the chaining price 3.14 → 1.48; the census: 10 of 31 used, 6 lone, 4 colliding, 21 empty — and the longest chain still 3 at slot 25. Amortized: each insert stays O(1) on average.',
  },

  {
    kind: 'para',
    text: 'The amortized honesty deserves its own recital, because it is the promise’s last defence and the register’s least-understood line. The rehash is expensive — fifteen re-seats, O(n) — and a naive accounting would say the insert that triggered it paid fifteen prices for one booking. The amortized ledger refuses that accounting: the growth happened because many inserts filled the table, so the walk is charged across them all. Better, the growth multiplies the room — 7 → 31 — so the next rehash is far away and far cheaper per key: the total re-seat work over n inserts behaves like a geometric series, which sums to O(n) — a constant per insert. That is the doubling ladder’s arithmetic, kept deliberately light here: the Algorithms book owns the full analysis. The bookkeeping honesty is the point — O(1) on average per insert, with the growth included, is a promise about a ledger, not about any single walk.',
  },
]
