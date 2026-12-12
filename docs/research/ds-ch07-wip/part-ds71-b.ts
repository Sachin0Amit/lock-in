import type { Block } from '../../../src/data/library/types'

/* Seat 7.1 — “Hash Functions: the Direct-Address Growth”. Part B: the MIDDLE
   third — the division method h(k) = k mod 7 walked key by key over the
   fifteen PNRs (A02): the engine’s census table, the chains drawn, the
   pigeonhole law stated (15 keys > 7 slots forces collisions), the chain
   census with Kiran third in slot 0’s chain as the worst-case walk (A03),
   then the good-modulus honesty (A06): the power-of-two trap witnessed —
   Anaya 41207 and Omkar 49751 both ≡ 7 under m = 16, their 8,544 gap a
   multiple of the modulus — and the prime-modulus law with 7 and 31 as the
   chapter’s honest witnesses. */

export const blocks71b: Block[] = [
  { kind: 'heading', text: 'The division method — the seven-slot census' },
  {
    kind: 'para',
    text: 'The division method maps a key $k$ into one of $m$ slots by taking the remainder of $k$ divided by $m$: $h(k) = k \\bmod m$. The cost is a single division — one operation, whatever the key’s width — and the whole slot set is reachable: every key from $0$ to $m-1$ hashes to itself, $m$ itself hashes to $0$, and the keys march through the slots in order, wrapping like a clock face. That marching order is the method’s honesty and its fragility at once. Honest, because the function is transparent: given the key and the modulus, anyone can name the slot, by hand, in one line — which is exactly what the examination register means when it asks “which slot does the named key take?” Fragile, because transparent arithmetic responds to patterns in the keys, and real key spaces are nothing but patterns; the modulus-choice section at the end of this third exists entirely because of that fragility.',
  },
  {
    kind: 'para',
    text: 'Take the standing table, $m = 7$, and hash the morning census. The engine’s result deserves to be read slowly, because every claim the rest of the chapter makes about collisions is already fully present in it. Three slots come under triple occupation: slot 0 holds Bhaskar 41538, Chinmay 42189 and Kiran 47187; slot 2 holds Esha 43311, Harsh 45264 and Omkar 49751; slot 6 holds Farid 43952, Gauri 44603 and Indrayani 45905 — three chains of three. Two slots hold pairs: slot 3 holds Divya 42640 and Jayant 46546; slot 5 holds Anaya 41207 and Niraja 49110. And two slots hold lone keys: Mandar 48469 rides slot 1 alone, Lalita 47828 rides slot 4 alone. Count the colliding slots — those holding two or more keys — and the census reads five of seven. The fifteen-passenger roster, compressed from a 49,752-slot table into seven slots, has paid for the compression with exactly this: five slots where a lookup must now decide between candidates.',
  },
  {
    kind: 'table',
    caption: 'The engine’s division census on the standing table m = 7: each slot, the keys that hash to it in chain order, and the chain length. Three chains of three, two pairs, two lone keys — the sum 3 + 3 + 3 + 2 + 2 + 1 + 1 = 15 seats the whole roster, and 5 of 7 slots collide.',
    head: ['Slot (k mod 7)', 'Keys in chain order', 'Chain length'],
    rows: [
      ['0', 'Bhaskar 41538 · Chinmay 42189 · Kiran 47187', '3'],
      ['1', 'Mandar 48469', '1'],
      ['2', 'Esha 43311 · Harsh 45264 · Omkar 49751', '3'],
      ['3', 'Divya 42640 · Jayant 46546', '2'],
      ['4', 'Lalita 47828', '1'],
      ['5', 'Anaya 41207 · Niraja 49110', '2'],
      ['6', 'Farid 43952 · Gauri 44603 · Indrayani 45905', '3'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk all fifteen keys through h(k) = k mod 7',
    steps: [
      'Take the fifteen PNRs in roster order, the modulus m = 7, and the division identity $k = 7 \\cdot q + r$ — the remainder $r$ is the slot, never the quotient $q$, never the modulus.',
      'So, the first five: Anaya $41207 = 7 \\cdot 5886 + 5$ → slot 5; Bhaskar $41538 = 7 \\cdot 5934 + 0$ → slot 0; Chinmay $42189 = 7 \\cdot 6027 + 0$ → slot 0; Divya $42640 = 7 \\cdot 6091 + 3$ → slot 3; Esha $43311 = 7 \\cdot 6187 + 2$ → slot 2.',
      'Now, the middle five: Farid $43952 = 7 \\cdot 6278 + 6$ → slot 6; Gauri $44603 = 7 \\cdot 6371 + 6$ → slot 6; Harsh $45264 = 7 \\cdot 6466 + 2$ → slot 2; Indrayani $45905 = 7 \\cdot 6557 + 6$ → slot 6; Jayant $46546 = 7 \\cdot 6649 + 3$ → slot 3.',
      'Check the last five: Kiran $47187 = 7 \\cdot 6741 + 0$ → slot 0; Lalita $47828 = 7 \\cdot 6832 + 4$ → slot 4; Mandar $48469 = 7 \\cdot 6924 + 1$ → slot 1; Niraja $49110 = 7 \\cdot 7015 + 5$ → slot 5; Omkar $49751 = 7 \\cdot 7107 + 2$ → slot 2.',
      'Hence the census, key by key: slot 0 — Bhaskar, Chinmay, Kiran; slot 2 — Esha, Harsh, Omkar; slot 6 — Farid, Gauri, Indrayani (three chains of three); slot 3 — Divya, Jayant; slot 5 — Anaya, Niraja (two pairs); slots 1 and 4 — Mandar and Lalita (lone keys); 5 of 7 slots collide, and the longest chain holds three.',
    ],
    answer: 'Fifteen keys, seven slots: slots 0, 2 and 6 hold chains of three (Bhaskar–Chinmay–Kiran; Esha–Harsh–Omkar; Farid–Gauri–Indrayani); slots 3 and 5 hold pairs (Divya–Jayant; Anaya–Niraja); slots 1 and 4 hold lone keys (Mandar; Lalita) — 5 of 7 slots collide.',
  },
  {
    kind: 'para',
    text: 'The census deserves its picture, because a table of remainders hides what a drawing makes obvious: the census is lopsided by design of no one. Slot 1 and slot 4 stand nearly idle — one passenger each — while slot 0, slot 2 and slot 6 each carry three, and the pairs sit between. Nothing chose this distribution; fifteen remainders mod 7 landed where the arithmetic put them. The figure also names the walk the census forces: a search for Mandar reads slot 1 and stops — one probe, the hash table’s promise kept — while a search for Kiran reads slot 0, walks past Bhaskar, walks past Chinmay, and only then finds her passenger: third in the chain, three probes, the worst-case walk this census owns.',
  },
  {
    kind: 'figure',
    caption: 'The division census drawn: seven slot columns under h(k) = k mod 7, each hanging its chain — slot 0 (Bhaskar 41538, Chinmay 42189, Kiran 47187), slot 2 (Esha 43311, Harsh 45264, Omkar 49751) and slot 6 (Farid 43952, Gauri 44603, Indrayani 45905) in red as the chains of three; slots 3 and 5 in amber as the pairs (Divya–Jayant; Anaya–Niraja); slots 1 and 4 in emerald as the lone keys (Mandar; Lalita). Each column names its head key’s division identity, Kiran’s node is ringed as third in slot 0’s chain — the worst-case walk, 3 probes — and the strip recites the census: 3 + 3 + 3 + 2 + 2 + 1 + 1 = 15, 5 of 7 slots colliding, the pigeonhole floor ⌈15/7⌉ = 3 met exactly.',
    svg: ds71DivisionCensusSvg(),
  },
  {
    kind: 'algorithm',
    title: 'The division hash and the two searches it stands between',
    lines: [
      { code: 'DIVISION-HASH(k, m)', note: 'the whole function — nothing but a remainder' },
      { code: '  return k mod m', note: 'on the roster: 47187 mod 7 = 0 — Kiran’s slot, named in one division' },
      { code: 'DIRECT-SEARCH(T, k)', note: 'the direct-address register, for contrast' },
      { code: '  return T[k]', note: 'one read, O(1) worst-case — priced by the 49,752-slot waste' },
      { code: 'HASHED-SEARCH(T, k)', note: 'the hashed register, honestly' },
      { code: '  j = DIVISION-HASH(k, m)', note: 'the slot the function computes' },
      { code: '  return CHAIN-WALK(T[j], k)', note: 'walk slot j’s chain until the key or the chain’s end — the collision’s bill, lesson 7.2’s whole subject' },
    ],
    note: 'One division against one read: the hash trades the direct-address table’s size for the chain walk the census drew. The direct search never walks but always pays 49,752 slots; the hashed search pays 7 slots and walks exactly as far as its chain runs — one probe for Mandar, three for Kiran.',
  },
  {
    kind: 'para',
    text: 'Say the structural fact out loud, because the census is about to look like bad luck and it is nothing of the kind. Fifteen keys were hashed into seven slots. Even a perfect spread — the fairest possible dealing — would put at least $\\lceil 15/7 \\rceil = 3$ keys in some slot: with fifteen keys and seven slots, some slot must receive a third key, because seven slots holding at most two keys each could hold at most fourteen. This is the pigeonhole principle, and it applies to the census with cold indifference: the arithmetic did not merely allow the chains of three, it demanded at least one of them — and the division method’s remainders obliged three times over. Five of seven slots collide not because mod 7 is a poor function but because compression without collision is arithmetically impossible whenever the universe exceeds the table.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE PIGEONHOLE LAW — collisions are structural, not accidental',
    text: 'A hash function h maps the universe U into the slot set {0, 1, …, m − 1}. Whenever the universe is larger than the table — |U| > m, which is the entire point of hashing — at least two keys of U must share a hash value: no function from a larger set into a smaller set can be one-to-one. Collisions therefore cannot be designed away; they can only be made rare (a good function), made cheap (a good resolution discipline, lesson 7.2), or made impossible by refusing to compress (direct addressing, and its 49,752 slots). On the roster: |U| = 49,752 against m = 7, and the pigeonhole floor ⌈15/7⌉ = 3 is not merely met but tripled — three separate slots hold chains of three.',
  },
  {
    kind: 'para',
    text: 'The census’s worst case deserves its own honest paragraph, because the hash table’s average-case promise is only credible when its worst case is written down. The longest chain the census owns holds three keys, and Kiran 47187 rides slot 0 third in that chain: a search for Kiran examines Bhaskar’s node, then Chinmay’s, then hers — three probes, and the hash table’s one-probe promise broken honestly open. Worse is possible in principle: nothing in the arithmetic forbids all fifteen keys from landing in a single slot — a chain of fifteen, a search cost of $O(n)$, the whole table degenerated into chapter 2’s unsorted array with extra steps. The division method on this roster did not do that, and a well-chosen function makes it unlikely. But unlikely is not never, and the discipline that handles the inevitable collision — separate chaining and open addressing — is lesson 7.2’s subject. This lesson’s remaining work is the function itself: what makes a hash function good, and how to choose the modulus that a division method lives or dies by.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'THE WORST CASE, NAMED — a chain of all fifteen',
    text: 'The engine’s census puts three keys at most in a slot, but the pigeonhole law permits all fifteen in one: a search would then walk the whole roster, O(n), and the hash table would be an unsorted array wearing a function as a badge. The average-case promise — the one-probe lookup — is a statement about good functions on typical keys, never a guarantee about every key set. The examination register’s honest framing: direct addressing guarantees O(1) worst-case and pays in storage; the hash table averages O(1) and pays in the discipline that resolves the collisions the pigeonhole law guarantees. Both prices are real; neither is hidden.',
  },
  { kind: 'heading', text: 'Choosing the modulus — the good-modulus honesty' },
  {
    kind: 'para',
    text: 'The division method has exactly one knob — the modulus $m$ — and the knob turns out to matter more than a first look suggests. The trap is the convenient-looking power of two. Suppose the desk, seduced by round binary numbers, chose $m = 16 = 2^4$. The remainder after dividing by a power of two is just the key’s lowest bits: $k \\bmod 16$ reads off the last four bits of $k$ and discards everything else. Every bit the PNR carries above those last few — the leading digits, the 41 of Anaya’s key and the 49 of Omkar’s, everything that distinguishes one block of bookings from another — vanishes from the hash entirely. The desk would have built a machine that files fifteen keys by a handful of low bits while ignoring thousands of high ones, and patterned key sets — the kind real systems issue, where whole ranges of keys share their endings — would pile into the same few slots by construction.',
  },
  {
    kind: 'para',
    text: 'Witness the trap on the roster’s own two ends. Under $m = 16$: Anaya’s $41207 = 16 \\cdot 2575 + 7$ — slot 7; Omkar’s $49751 = 16 \\cdot 3109 + 7$ — slot 7 again. The roster’s smallest and largest PNRs, 8,544 apart at the two ends of the register, land in the same slot, and the arithmetic says exactly why: $49751 - 41207 = 8544 = 534 \\cdot 16$ — their gap is a whole number of moduli, invisible to the remainder. Under the honest modulus $m = 7$ the same two keys land apart (Anaya in slot 5, Omkar in slot 2), because 7 does not divide the roster’s natural spacings evenly. This is the entire art of the modulus in one example: a modulus that shares factors with the key patterns collapses keys together; a modulus that shares none spreads them as far as remainders can.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Price the power-of-two trap on the roster’s two ends',
    steps: [
      'Take the trap modulus $m = 16 = 2^4$ and the roster’s extremes: Anaya 41207, the smallest PNR, and Omkar 49751, the largest.',
      'So, hash both: $41207 = 16 \\cdot 2575 + 7$ → slot 7; and $49751 = 16 \\cdot 3109 + 7$ → slot 7 — the two ends of the register collide.',
      'Now, explain the collision structurally: $49751 - 41207 = 8544 = 534 \\cdot 16$ — the gap between the keys is an exact multiple of the modulus, so the two keys are arithmetic twins under mod 16, and any two keys differing by a multiple of 16 must collide by construction.',
      'Check what was lost: the hash of $k \\bmod 16$ sees only the key’s last four bits — the leading digits 41… and 49… that name the booking blocks contributed nothing; under the honest $m = 7$, by contrast, Anaya hashes to slot 5 and Omkar to slot 2, apart, because 7 shares no factor with the roster’s spacing.',
      'Hence the register’s law: choose a prime not close to a power of two, so that no pattern of key spacing — the blocks, runs and round numbers real key spaces are full of — aligns with the modulus and collapses into one slot.',
    ],
    answer: 'Under m = 16: Anaya 41207 and Omkar 49751 both hash to slot 7, because their difference 8,544 = 534 × 16 is an exact multiple of the modulus and only the keys’ last four bits survive the hash. The good modulus is a prime not close to a power of two — 7 keeps the two ends apart, in slots 5 and 2.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE GOOD-MODULUS LAW',
    text: 'For the division method h(k) = k mod m, prefer a prime m not close to an exact power of two. A power-of-two modulus keeps only the key’s lowest bits — $h(k) = k \\bmod 2^p$ is just the last p bits of k — so the leading digits of a wide key vanish and keys differing by multiples of the modulus collide by construction. A prime away from the powers of two shares factors with no round-number pattern, letting every part of the key’s arithmetic contribute to the slot. The register’s witnesses: 7 and 31 — small primes the chapter can walk on paper.',
  },
  {
    kind: 'para',
    text: 'Two honest footnotes belong to the law, because an examination will probe both. First, the chapter’s own witnesses sit one below powers of two — $7 = 2^3 - 1$ and $31 = 2^5 - 1$ — which is precisely the neighbourhood the register’s law warns about at practice scale; they are chosen here because fifteen keys need a table small enough to draw every chain of, and the low-bit collapse needs key patterns aligned to the modulus to bite, which this roster’s scattered PNRs do not supply. At practice scale — thousands of keys, patterns everywhere — the register’s advice is the prime well away from every power of two. Second, the modulus is also the table size, so it cannot be chosen for bit-hygiene alone: it must suit the load the table carries, a trade lesson 7.3 prices properly as the load factor $\\alpha = n/m$. The division method’s honest summary: a beautiful, cheap, transparent function — whose one knob must be turned with the key patterns in one hand and the load arithmetic in the other.',
  },
  {
    kind: 'equation',
    latex: '3 + 3 + 3 + 2 + 2 + 1 + 1 = 15, \\qquad 5/7 \\text{ slots collide}, \\qquad \\lceil 15/7 \\rceil = 3',
    note: 'The division census in one line: three chains of three, two pairs, two lone keys — all fifteen seated on the seven-slot table; five of seven slots collide, and the pigeonhole floor — at least one slot holding ⌈15/7⌉ = 3 keys — is met exactly, three times over.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'modulus m', def: 'The division method’s single knob and the table’s size: h(k) = k mod m. The good choice is a prime not close to a power of two; the chapter walks m = 7 and m = 31.' },
      { term: 'the low-bits law', def: 'The power-of-two trap: $k \\bmod 2^p$ is exactly the lowest p bits of k — the key’s leading digits vanish from the hash. Witness: Anaya 41207 and Omkar 49751 both ≡ 7 under m = 16, their 8,544 gap a multiple of the modulus.' },
      { term: 'prime modulus', def: 'A modulus sharing no factor with round-number key patterns, so every part of the key’s arithmetic can reach the slot — the register’s standing advice for the division method.' },
      { term: 'chain', def: 'The keys sharing a slot, kept in a linked list — the census’s three chains of three (slots 0, 2 and 6), two pairs (slots 3 and 5) and two lone keys (slots 1 and 4). Building and walking chains is lesson 7.2’s subject.' },
      { term: 'the worst-case walk', def: 'The longest chain a census owns: here 3 probes deep — Kiran 47187, third in slot 0’s chain behind Bhaskar and Chinmay. The average-case promise is priced against this honestly, never hidden by it.' },
    ],
  },
]
