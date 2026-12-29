import type { Lesson } from '../../src/data/library/types'
/* Seat 7.3 — “The Load-Factor Arithmetic and Rehashing”. Part A: the
   builder ds73LoadFactorSvg() (the α plate — the thirty-one-slot grown
   table with its fifteen occupied cells, the fill meter priced at
   α = 15/31 ≈ 0.48, the two search bills previewed as pills, and the
   seven-slot over-full register in the contrast strip) + the FIRST
   third of the lesson: the opening (the censuses of 7.2 recited as
   measurement, the promise of a law underneath them, the five-stop
   plan, the standing state), the load factor defined and computed on
   both registers, the misreads fenced, and the hand-off to the
   probe-cost formula. */

/* ------------------------------------------------------------------ */
/* THE α PLATE — the load factor priced on the grown register. The    */
/* thirty-one-slot strip in two rows (slots 0–15 and 16–30), the      */
/* fifteen occupied cells of the open-addressing census marked with  */
/* structure borders, six one-probe keys named at their cells, the    */
/* fill meter pricing n = 15 over m = 31 at α ≈ 0.48, the two search  */
/* bills previewed as emerald and amber pills, and the seven-slot     */
/* over-full register (α ≈ 2.14, the refusal) in the warning strip.   */
/* ------------------------------------------------------------------ */
function ds73LoadFactorSvg(): string {
  const W = 980
  const H = 560

  /* the occupied cells of the grown table’s open-addressing census —
     fifteen keys, each in its own cell, whatever the discipline */
  const occupied = [0, 1, 4, 5, 6, 8, 11, 15, 16, 18, 23, 25, 26, 27, 29]
  const named: { s: number; n: string }[] = [
    { s: 4, n: 'Esha' },
    { s: 5, n: 'Kiran' },
    { s: 8, n: 'Anaya' },
    { s: 15, n: 'Divya' },
    { s: 25, n: 'Farid' },
    { s: 27, n: 'Omkar' },
  ]

  /* one row of the strip: cells 46 wide, 52 tall, sixteen to a row */
  const cellRow = (slots: number[], y: number): string => {
    let s = ''
    for (const sl of slots) {
      const x = 88 + (sl % 16) * 48
      const occ = occupied.includes(sl)
      s +=
        '<rect x="' + x + '" y="' + y + '" width="46" height="52" rx="5" fill="' +
        (occ ? '#e2e8f0' : '#ffffff') + '" stroke="' + (occ ? '#2563eb' : '#94a3b8') +
        '" stroke-width="' + (occ ? '1.6' : '1') + '"/>'
      s +=
        '<text x="' + (x + 23) + '" y="' + (y + 16) + '" text-anchor="middle" font-size="12" fill="#64748b">' +
        sl + '</text>'
      const nm = named.find((p) => p.s === sl)
      if (nm) {
        s +=
          '<text x="' + (x + 23) + '" y="' + (y + 38) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' +
          nm.n + '</text>'
      } else if (occ) {
        s +=
          '<rect x="' + (x + 17) + '" y="' + (y + 28) + '" width="12" height="12" rx="3" fill="#2563eb"/>'
      }
    }
    return s
  }

  /* the price pill — width computed from its label */
  const pill = (x: number, y: number, label: string, color: string): string => {
    const w = label.length * 7.0 + 24
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="28" rx="14" fill="' + color + '"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + 18.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }

  const row1 = cellRow([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], 92)
  const row2 = cellRow([16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30], 176)

  /* the fill meter: 800 units of bar stand for the 31 slots; 15 keys fill 800 × 15/31 ≈ 387 */
  const fillW = 387
  const meter =
    '<text x="88" y="248" font-size="12" fill="#64748b">n = 15 keys</text>' +
    '<text x="888" y="248" text-anchor="end" font-size="12" fill="#64748b">m = 31 slots</text>' +
    '<rect x="88" y="256" width="800" height="34" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<rect x="88" y="256" width="' + fillW + '" height="34" rx="8" fill="#2563eb"/>' +
    '<rect x="' + (88 + fillW - 8) + '" y="256" width="16" height="34" fill="#2563eb"/>' +
    '<text x="' + (88 + fillW / 2) + '" y="' + (256 + 22) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">15 keys seated</text>' +
    '<text x="' + (88 + fillW + (800 - fillW) / 2) + '" y="' + (256 + 22) + '" text-anchor="middle" font-size="12.5" fill="#1e293b">16 empty seats</text>' +
    '<text x="488" y="312" text-anchor="middle" font-size="12" fill="#334155">α = n/m = 15/31 ≈ 0.48 — the average number of keys a slot answers for</text>'

  const pills =
    pill(88, 336, 'chaining — 1 + α ≈ 1.48 probes a search', '#059669') +
    '<text x="88" y="382" font-size="12" fill="#64748b">one hash step plus a walk of expected depth α</text>' +
    pill(500, 336, 'open addressing — at most 1/(1 − α) ≈ 1.94', '#d97706') +
    '<text x="500" y="382" font-size="12" fill="#64748b">the unsuccessful search, under uniform hashing</text>'

  const contrast =
    '<rect x="88" y="408" width="800" height="96" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.6"/>' +
    '<text x="104" y="434" font-size="13" font-weight="700" fill="#dc2626">the seven-slot register for contrast — α = 15/7 ≈ 2.14, over-full</text>' +
    '<text x="104" y="458" font-size="12" fill="#334155">chaining tolerates α above 1: the chains of three are real — the average search walks 1 + 2.14 ≈ 3.14</text>' +
    '<text x="104" y="478" font-size="12" fill="#334155">open addressing refuses: fifteen keys into seven slots fills the table at the seventh insert,</text>' +
    '<text x="104" y="496" font-size="12" fill="#334155">and the eighth probes forever — α under 1 is that discipline’s survival demand</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The load factor plate: the thirty-one-slot grown table drawn in two rows with fifteen occupied cells marked in blue and six one-probe keys named at their cells — Esha at slot 4, Kiran at 5, Anaya at 8, Divya at 15, Farid at 25 and Omkar at 27; a fill meter prices fifteen keys over thirty-one slots at alpha equal to fifteen thirty-firsts, about 0.48; two pills preview the chaining bill 1 plus alpha, about 1.48 probes, and the open-addressing unsuccessful bound 1 over 1 minus alpha, about 1.94; and a red-bordered contrast strip names the seven-slot register at alpha 2.14 as over-full — chaining tolerating it, open addressing refusing it." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="20" y="30" font-size="14" font-weight="700" fill="#1e293b">The load factor — the grown table priced at α = 15/31 ≈ 0.48</text>' +
    '<text x="20" y="52" font-size="12" fill="#64748b">n = 15 keys over m = 31 slots — the one number every search bill in this chapter is written in terms of</text>' +
    row1 +
    row2 +
    meter +
    pills +
    contrast +
    '<text x="20" y="540" font-size="12" fill="#334155">the honest half-full register: 31 is prime — the good-modulus law — and fifteen keys in thirty-one slots weigh in just under one half</text>' +
    '</svg>'
  )
}

export const blocks73a: Block[] = [
  {
    kind: 'para',
    text: 'Think back to how lesson 7.2 ended. It priced the collision rules by measuring them. Chaining on the seven-slot table walked its chains of three. Linear probing on the thirty-one-slot table averaged 2.0 probes, with the 6-cluster named as its disease. Double hashing averaged 1.53, with the second hash spreading the walk. Every one of those numbers was counted. The engine seated the roster, hop by hop, and read the census back. But a census is not a law. Can you see the problem? A table priced only by measurement is a table whose cost arrives as a surprise later. And a railway cannot budget on surprises. This lesson is where the chapter keeps its deepest promise. The numbers of the last lesson are not accidents of this roster. They are instances of arithmetic — one small division that predicts them all, a bound that caps them, and a growth move that resets the whole register when the fill runs high. The one-probe promise of the chapter’s opening now gets its price tag. And the tag is honest: it names what it assumes.',
  },
  {
    kind: 'para',
    text: 'The plan runs in five stops, like a little train down the valley. Stop one: the **load factor** α. That is the one number, n over m, that measures how full the table is. Our two registers read it honestly: 15/7 ≈ 2.14, **over-full**, on the seven-slot table, and 15/31 ≈ 0.48, just under half, on the grown table. Stop two: the probe-cost formula. Open addressing’s unsuccessful search is priced at 1/(1 − α). We derive it honestly, with its assumption named as an assumption. Then the two censuses of lesson 7.2 are read against the bound. Stop three: the chaining bill, 1 + α, priced on both registers — 3.14 before the growth, 1.48 after. Stop four: **rehashing** itself. The table grows 7 → 31, and every key is re-seated by the same division hash, walked key by key. Then the after-census is read with the birthday honesty it demands. Stop five: the growth law. That is the **amortized** argument — the reading that charges the O(n) rehash across the inserts that caused it. The doubling ladder keeps every insert O(1) on average. Keep the map in view — each stop is a small one. The examination thread is the α arithmetic throughout: given n and m, the expected probes. That is the standing GATE family this lesson drills cold.',
  },
  {
    kind: 'para',
    text: 'Before any arithmetic begins, set the standing state. The roster is the fifteen PNRs of the Amba Valley Railway, Anaya 41207 through Omkar 49751. Each passenger is named for their booking. Lesson 7.1 seated them by the division method h(k) = k mod 7. The census has stood since. Slots 0, 2 and 6 hold chains of three: Bhaskar, Chinmay and Kiran on slot 0; Esha, Harsh and Omkar on slot 2; Farid, Gauri and Indrayani on slot 6. Slots 3 and 5 hold the pairs Divya with Jayant and Anaya with Niraja. Slots 1 and 4 hold the lone keys Mandar and Lalita. So five of seven slots collide. Lesson 7.2 then grew the substrate to thirty-one slots for the probing disciplines. **The refusal** — open addressing’s flat no when every cell is taken — demanded it, since fifteen keys cannot live in seven cells. And the engine’s censuses there are the witnesses this lesson will read against the law: linear probing’s 2.0 with the 6-cluster, and double hashing’s 1.53. Nothing here invents a number. Every census was computed in the earlier seats. The arithmetic of this lesson predicts what they measured. Read the census once more; it is the ground every law of this chapter stands on.',
  },

  { kind: 'heading', text: 'The load factor — how full the table is' },

  {
    kind: 'para',
    text: 'Every cost law in this chapter is written in one variable. And the variable is a single division. Think of cookies shared out among plates. How many cookies does each plate hold? That one little number tells you how crowded the jar was. The load factor α of a hash table with m slots holding n keys is α = n/m: the average number of keys per slot. That is the whole definition, and it deserves a slow reading. Suppose the fifteen-passenger roster sits in a thirty-one-slot table. Then each slot answers for 15/31 ≈ 0.48 keys on average. That is not quite half a key a slot — the honest **half-full register**. Now suppose the same roster crowds the seven-slot table. Each slot answers for 15/7 ≈ 2.14 keys. That is more than two keys a slot — a register that is over-full in the strict sense that there are more keys than slots. So the load factor is a density. It says nothing about which key sits where. It says everything about how hard the average slot is working. Under **the uniform-hashing ideal** of lesson 7.1 — each key equally likely to land in any slot, independently of the others — the chain hanging off a given slot holds exactly α keys in expectation. That is the bridge from density to search cost. Both disciplines’ bills will come out as functions of α, and of nothing else.',
  },
  {
    kind: 'formula',
    name: 'The load factor',
    latex: '\\alpha = \\dfrac{n}{m}',
    note: 'n keys seated in m slots — the average number of keys one slot answers for. Every search-cost law in the chapter is written in this one little number.',
  },
  {
    kind: 'para',
    text: 'Why thirty-one slots? And why is the honest reading 0.48, not exactly one half? Here is the reason. The modulus law of lesson 7.1 still stands. The division method wants a prime. Not a power of two. Not a power-of-two’s next-door neighbour either. Why? A power-of-two modulus keeps only the low bits of the key. The PNR’s leading digits would vanish from the slot. Now, a thirty-slot table would seat the roster at exactly α = 0.5. But 30 is composite. And it sits right beside 32, a power of two. The good-modulus honesty skips it. 31 is prime, honest under division, and seats the same fifteen keys at 15/31 ≈ 0.48. The chapter’s witnesses were chosen once, in lesson 7.1. This lesson inherits them: seven slots for the over-full chain register, thirty-one for the grown one. No third modulus appears. And the half-full language is honest arithmetic, not a rounding. 0.48 is what fifteen keys in thirty-one prime slots actually weigh.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE LOAD FACTOR — how full the register is, one division',
    text: 'The load factor of a hash table is said to be α = n/m, where n is the number of keys stored and m the number of slots. In five-year-old words: it is keys per slot — how many cookies each plate carries. Three readings, three honest registers. The seven-slot table at 15/7 ≈ 2.14 is over-full — more keys than slots. That is a state only chaining can tolerate, since a chain may be as long as it pleases while a cell holds exactly one key. The grown table at 15/31 ≈ 0.48 is the chapter’s working register, just under half full. And any open-addressed table demands α under 1 on principle — lesson 7.2’s refusal witnessed it: the table filled at the seventh insert, and the eighth probed forever. Under the uniform-hashing ideal the expected chain length at any slot is α. That is the bridge from density to cost.',
  },
  {
    kind: 'figure',
    caption: 'The α plate: the grown thirty-one-slot table, with its fifteen occupied cells marked — the open-addressing census, one key a cell. Six one-probe keys are named at their seats. The fill meter prices n = 15 over m = 31 at α = 15/31 ≈ 0.48. The two search bills of the next sections are previewed as pills. And the seven-slot over-full register stands in the contrast strip, with the refusal named.',
    svg: ds73LoadFactorSvg(),
  },
  {
    kind: 'para',
    text: 'Read the plate in three passes. Each pass is one of the lesson’s claims. First, the cells. Fifteen of thirty-one are occupied. Under open addressing, that occupancy is the load factor drawn literally: every cell holds one key at most. So the fraction of filled cells is exactly n/m. The drawing and the division agree by construction. Six keys are named. Each is a one-probe passenger of the double-hashing census: Esha at 4, Kiran at 5, Anaya at 8, Divya at 15, Farid at 25, Omkar at 27. The nine unnamed occupied cells hold the rest of the roster. Which discipline seated them matters not at all to α — and that is the point. Second, the meter. Fifteen keys fill 15/31 of the bar. The number 0.48 is that fraction read as a decimal. It is the density, nothing more mystical. Third, the pills and the strip. The two bills previewed there — chaining at 1 + α ≈ 1.48, open addressing at 1/(1 − α) ≈ 1.94 — are the laws of the next two stops. And the seven-slot strip is the register those laws refuse: over-full, tolerated by chains alone. That is the whole plate, read honestly.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'load factor', def: 'α = n/m — the average number of keys one slot answers for, like cookies per plate. It is the density gauge every search bill in the chapter is written in terms of, and the examination register’s favourite one-step division.' },
      { term: 'over-full register', def: 'a table with α above 1 — more keys than slots. Chaining tolerates it, since a chain may be as long as it pleases. Open addressing cannot live there at all — lesson 7.2’s refusal witnessed the eighth insert probing forever.' },
      { term: 'the half-full register', def: 'this chapter’s working register: fifteen keys in thirty-one slots, α = 15/31 ≈ 0.48 — just under one key per two slots, with walks priced under two probes by both disciplines’ laws.' },
      { term: 'the uniform-hashing ideal', def: 'the assumption — say it slowly, it is an assumption — that a key’s probe sequence is equally likely to be any ordering of the m slots. It is open addressing’s share of lesson 7.1’s simple uniform hashing. No implementable discipline keeps it. Double hashing approximates it best.' },
      { term: 'the refusal', def: 'open addressing’s survival demand: α under 1. With every cell holding at most one key, a full table has nowhere left to probe. Fifteen keys into seven slots fill the table at the seventh insert — and the eighth never lands.' },
      { term: 'rehash', def: 'the growth move: build the bigger table, keep the same division hash under the new modulus, re-seat every key once — O(n), fifteen re-seats on this roster — and retire the old table.' },
      { term: 'the amortized reading', def: 'the cost view that prices a whole sequence, not one operation — the total divided by the count, like one big bill split across many meals. Under this reading, the doubling table’s inserts stay O(1) on average despite their occasional census-sized spikes.' },
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. The load factor, computed on both registers',
    steps: [
      'Take the seven-slot register first. Here n = 15 keys — the full PNR roster, Anaya 41207 through Omkar 49751. And m = 7 slots: the division table whose census lesson 7.1 pinned.',
      'So, divide. α = n/m = 15/7 = 2.1428… ≈ 2.14. Each slot answers for just over two keys. And the census agrees in the mean: three slots hold chains of three, two hold pairs, two hold lone keys. The average of that census is exactly the 2.14 the division prints.',
      'Now, the grown register: the same n = 15 keys, m = 31 slots. Then α = 15/31 = 0.4838… ≈ 0.48 — just under one key per two slots. That is the honest half-full register the rest of the chapter prices.',
      'Check the discipline tolerance. Chaining lives on both registers — chains may be as long as they like, and the 2.14 register’s chains of three are the standing proof. Open addressing lives only on the second. Its cells hold one key each. So n no more than m is survival, and α under 1 is the demand — the refusal of lesson 7.2, witnessed at the eighth insert.',
      'Hence the one-line summary the desk keeps on the wall: the load factor is the table’s density, and density decides the bill. 2.14 buys a 3.14-deep average walk on the chains — the third stop prices it. 0.48 buys walks under two probes.',
    ],
    answer: 'α = 15/7 ≈ 2.14 on the seven-slot register — over-full, chaining’s country alone; α = 15/31 ≈ 0.48 on the grown register — the honest half-full working table both disciplines can live on.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One number prices the whole chapter — the exchange rate',
    text: 'Here is the structural fact that makes α worth a lesson of its own. Every search cost in this chapter is a function of α alone, and of nothing else. That means: chaining successful, chaining unsuccessful, open addressing unsuccessful, open-addressed insert. Not the roster’s names. Not the PNRs’ digits. Not which slots happened to collide. Given n and m, the bills are decided before a single key is hashed. That is why the examination register loves this arithmetic. “Given n and m, compute the expected probes” is a standing family precisely because it has a one-step answer. And it is why the implementer’s only lever is growth policy. The bills cannot be argued with. But α can be changed. And at fixed n, the only way to change α is to grow m. The rehash of this lesson’s second half is that lever, pulled once, at a cost this lesson will price honestly.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Three α misreads, named before they cost marks',
    text: 'First: α is n/m — keys per slot — never m/n. The seven-slot register’s α is 15/7 ≈ 2.14, not 7/15. An inverted reading calls the over-full register two-thirds empty. It misses the refusal entirely. Second: α is not a collision probability. At α = 0.48 the grown table still collided all over — lesson 7.2’s probe walks began at homes that were taken. The birthday arithmetic of lesson 7.1 promises collisions at far lower densities than half. α counts keys per slot, never the chance of a clash. Third: α under 1 promises nothing about any individual search. It is an average. The guarantees ride the uniform-hashing assumption and speak in expectation. And the longest chain on the grown register will prove, in this lesson’s own census, to be exactly as long as it was before the growth. The honest slogan: α decides the average, never the walk. Each of the three misreads is easy to avoid, once you can name it.',
  },
  {
    kind: 'para',
    text: 'The gauge is set, and the misreads are fenced. What remains is the law the gauge feeds. Ask the tiny question: if the average chain holds α keys, what does a search cost? The two disciplines answer with two formulas. The probe walk gets 1/(1 − α). The chain walk gets 1 + α. Both answers keep the chapter’s honesty. The derivation names its assumption before it counts. And the witnesses of lesson 7.2 are read against the bound, not swallowed by it. The probe walk comes first, and it is smaller than it looks.',
  },
]

/* Seat 7.3 — “The Load-Factor Arithmetic and Rehashing”. Part B: the
   MIDDLE third of the lesson — the probe-cost formula 1/(1 − α)
   derived honestly (the uniform-hashing assumption named as an
   assumption, the geometric sketch as a derivation block), the two
   witnesses of lesson 7.2 read against the bound (linear 2.0 just
   over, double 1.53 well under), the fill-point arithmetic at 0.48,
   0.5 and 0.9, and the chaining bill 1 + α priced on both registers
   (3.14 over-full, 1.48 grown) — closing on the hand-off to the
   rehash walk. */

export const blocks73b: Block[] = [
  { kind: 'heading', text: 'The probe-cost formula — the unsuccessful search priced at 1/(1 − α)' },

  {
    kind: 'para',
    text: 'State the claim before deriving it. And state its terms with care. In an open-addressed table with load factor α under 1, under the uniform-hashing assumption, an unsuccessful search examines at most 1/(1 − α) slots on average. What is an unsuccessful search? It is the walk that looks for a key the table does not hold. It stops at the first empty cell. At the chapter’s working register, α = 15/31 ≈ 0.48, that is 1/(1 − 0.48) ≈ 1.94 probes. Under two probes, for a search that fails. The number deserves suspicion — and the suspicion is the lesson. The 1.94 is not a fact about our roster. It is a fact about an idealized table, one whose probe sequences behave like random orderings of the slots. The honest derivation shows exactly where the idealism enters. So name the assumption now, once, plainly. Keep that flag in view through the whole derivation. **Uniform hashing** says each key’s probe sequence is equally likely to be any of the orderings of the m slots. No implementable discipline achieves it. Linear probing has one step and builds clusters. Double hashing comes closest. And the formula’s honest use is as a bound the real censuses are read against — never as a cap they are promised to fit under.',
  },
  {
    kind: 'equation',
    latex: '\\text{probes}_{\\text{unsuccessful}} \\;\\le\\; \\frac{1}{1-\\alpha}',
    note: 'open addressing under uniform hashing. At the working register α = 15/31, the bound prices a failing search at 31/16 = 1.9375 ≈ 1.94 probes.',
  },
  {
    kind: 'derivation',
    title: 'Why 1/(1 − α) — the geometric sketch, with the idealism on the label',
    statement: 'An unsuccessful search probes cells until it finds an empty one. Price the walk probe by probe, under the uniform-hashing assumption. Keep every overcount honest.',
    steps: [
      {
        label: 'The first probe is certain',
        formula: '1',
        explanation: 'Every search, successful or not, makes the first probe. The hash is computed and its cell read. The bill opens at exactly 1, always.',
      },
      {
        label: 'The second probe fires with probability α',
        formula: '1 \\cdot \\alpha',
        explanation: 'The first cell is occupied with probability n/m = α. With fifteen keys in thirty-one slots, that is just under half. Only an occupied cell forces the walk onward. So the expected second probe costs α.',
      },
      {
        label: 'Each further probe costs at most another α',
        formula: '1 \\cdot \\alpha \\cdot \\alpha \\cdot \\;\\cdots',
        explanation: 'After j occupied cells, the next probe fires with probability (n − j)/(m − j). Each of these shrinking fractions is at most n/m = α. Bounding every step by α is where the estimate becomes an overcount. The bound form of the law is the honesty, not a slip.',
      },
      {
        label: 'Sum the geometric series',
        formula: '1 + \\alpha + \\alpha^{2} + \\cdots \\;=\\; \\frac{1}{1-\\alpha}',
        explanation: 'The probe count is at most the geometric sum with ratio α. And a **geometric series** — each term a fixed ratio times the one before — sums to 1/(1 − α). The walk is priced by its ratio. The ratio is the density.',
      },
      {
        label: 'Read it at the register',
        formula: '\\frac{1}{1-\\frac{15}{31}} = \\frac{31}{16} = 1.9375',
        explanation: 'At α = 15/31 the bound is 31/16 = 1.9375 ≈ 1.94. That is the working register’s failing search, priced under two probes.',
      },
    ],
    result: 'An unsuccessful open-addressed search examines at most 1/(1 − α) slots on average under uniform hashing — at the chapter’s register, $\\frac{31}{16} = 1.9375 \\approx 1.94$ probes.',
  },
  {
    kind: 'para',
    text: 'Now read the bound against the two censuses the engine already measured. This is where the honesty pays its keep. Double hashing averaged 1.53 probes on the fifteen inserts. That is comfortably under the 1.94 bound — exactly as it should be. Why? The second hash’s step is the closest practical approximation to uniform hashing the chapter has met. Linear probing averaged 2.0 — a touch over the bound. And the overage is not mathematics broken. It is an assumption broken. Linear probing’s single step builds the **primary cluster** — the 6-run of consecutive occupied cells that lesson 7.2 named. Inside a cluster, the walk’s next cell is more likely to be occupied than α says. The assumption of an unbiased walk is precisely what clustering violates. And the violation prices itself at roughly a quarter of a probe on this register. So the bound is a promise made to tables that keep the assumption. The witnesses are the display case. A discipline that approximates the assumption rides under. A discipline that breaks it pays a small premium over. That is the honest reading of every number in the comparison. Hold the two censuses and the bound together; the comparison is the lesson. And it is why the chapter carries linear probing with a caution label rather than a verdict.',
  },
  {
    kind: 'table',
    caption: 'The bound against the witnesses — every row on the grown table at α = 15/31 ≈ 0.48, the honest half-full register',
    head: ['The walk', 'The bill', 'Against the bound 1.94', 'The honest reading'],
    rows: [
      ['open addressing, unsuccessful — the bound', 'at most 1/(1 − α) = 31/16 ≈ 1.94', 'the bound itself', 'under uniform hashing — an assumption, and it is named as one, right on the label'],
      ['linear probing — the engine census', '2.0 probes on average', 'just over, by 0.06', 'clustering breaks the assumption — the 6-run is the measured premium'],
      ['double hashing — the engine census', '1.53 probes on average', 'well under, by 0.41', 'the second hash’s step approximates uniform hashing, and rides under'],
      ['chaining — the next section’s law', '1 + α ≈ 1.48', 'a different discipline, its own law', 'the chain walk, not the probe walk — priced by its own bill'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 2. The bound computed at three fill points',
    steps: [
      'Take the working register and keep it as a fraction. α = 15/31, so 1 − α = 16/31. Then the bound is 1/(16/31) = 31/16 = 1.9375 ≈ 1.94 probes for a failing search.',
      'So, at half full — the theory’s idealized register, α = 0.5 — the same division gives 1/(1 − 0.5) = 1/0.5 = 2 probes. That is the classic half-full bill, and the reason half-full tables are the textbook’s favourite exhibit.',
      'Now, push the fill and watch the shape. At α = 0.8 the bound is 1/0.2 = 5 probes. At α = 0.9 it is 1/0.1 = 10. The bill has quintupled from half full, while the table gained less than half again its fill.',
      'Check the limit honestly. The bound is a geometric sum, 1 + α + α² + ⋯ — flat and friendly while α is small, walling upward as α climbs to 1. At α = 1 it divides by zero. That is the refusal itself in arithmetic form: a completely full open-addressed table has no empty cell at which a failing search could stop.',
      'Hence the desk’s rule, stated without magic: rehash while the register is comfortable. The chapter’s rung lands at 0.48, where the bound is under two probes. And no table of this book is ever allowed near 0.9, where the bill is ten.',
    ],
    answer: '31/16 = 1.9375 ≈ 1.94 at α = 0.48; 2 at α = 0.5; 5 at α = 0.8; 10 at α = 0.9 — the geometric wall: the fuller the table, the steeper the bill, and the refusal at α = 1 is a division by zero.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE PROBE-COST LAW — 1/(1 − α), with its assumption on the label',
    text: 'Under uniform hashing — each key’s probe sequence equally likely to be any ordering of the slots — an unsuccessful open-addressed search at load factor α under 1 examines at most 1/(1 − α) slots on average. And so does an insert. Why? An insert is a failing search followed by one write. The bound is written in α alone. At the chapter’s register it prices both walks at 31/16 = 1.9375 ≈ 1.94 probes. Two honest footnotes ride the law. First, the assumption is an idealization. No implementable discipline is truly uniform. Linear probing’s census (2.0, just over) against double hashing’s (1.53, well under) is the chapter’s measured display of what breaking or keeping the assumption costs. Second, the successful-search version of the law carries a gentler logarithmic form. Its derivation belongs to the Algorithms book’s register — cross-referenced at this lesson’s close, and never re-derived here.',
  },
  {
    kind: 'para',
    text: 'The shape of the formula deserves one more look. It is the reason this lesson exists at all. Between α = 0.48 and α = 0.9 the bound multiplies by more than five — from 1.94 to 10. And the table has not even doubled its fill. So the bill is not proportional to the crowd. It is proportional to the crowd’s squeeze on the empty cells. The last empty tenth of a table is the most expensive real estate in the structure. That asymmetry is the whole argument for rehashing early. The desk does not wait for the table to fill. It waits for the bound to climb. And the bound climbs gently at half full, violently near full. Before the rehash itself, one more law must be priced. It behaves quite differently. The chain walk’s bill grows gently, linearly. It can even live where α passes 1. That is the chaining formula, and it is the plainest arithmetic in the chapter.',
  },

  { kind: 'heading', text: 'The chaining bill — 1 + α on both registers' },

  {
    kind: 'para',
    text: 'Chaining’s walk is a chain walk. The price is just as plain. To find a key, the search computes the hash — one step, the division itself. Then it walks the chain at the hashed slot, comparing keys as it goes. Under the uniform-hashing ideal the chain at any slot holds α keys in expectation. So the unsuccessful search — which must walk the whole chain to its end before concluding the key is absent — examines α expected keys, plus the one hash step. The bill is 1 + α. The successful search carries the same classical form. The law prices it at 1 + α as well: one step for the hash, and a walk averaged over the chain’s depth. One honest footnote belongs beside the equality. With keys inserted at the chain’s head, the tight average-case walk works out to about half the expected chain. So the 1 + α the register pins is the coarse classical statement — kept deliberately, because it is the form the examination world expects, and the bound the over-full register must pay in the worst honest reading. The chapter prices both walks at 1 + α, and keeps the footnote where it can be seen.',
  },
  {
    kind: 'equation',
    latex: '\\text{probes}_{\\text{chaining}} \\;\\approx\\; 1 + \\alpha',
    note: 'the chaining bill — successful and unsuccessful alike in the classical statement. One hash step plus a walk of expected depth α: 3.14 on the seven-slot register, 1.48 on the grown one.',
  },
  {
    kind: 'para',
    text: 'Price it on the over-full register first. That register is where the formula earns its honesty. With α = 15/7 ≈ 2.14, the chaining bill is 1 + 2.14 ≈ 3.14. Three-plus steps for an average find, on a table that holds more than twice as many keys as slots. The census said as much before the formula did. Three chains of three are real walking distance from an average of 3.14. And the worst walk is worse still. Kiran 47187 rides slot 0 third in his chain, behind Bhaskar and Chinmay. So the unlucky search for Kiran walks the whole chain of three before the find. Nothing about the 3.14 is a failure. Chaining tolerates α above 1 precisely because its chains may be as long as they please. A 3.14 average on an over-full table is the honest bill for the crowding. But the desk reads a 3.14 and asks the implementer’s question: can the number be improved without improving the roster? The formula answers: only through α. And α moves only when m moves.',
  },
  {
    kind: 'para',
    text: 'On the grown register the same law reads 1 + 0.48 ≈ 1.48. One hash step, and on average under half a comparison past it. The arithmetic is a straight subtraction of crowding. The walk component fell from 2.14 expected keys to 0.48 expected keys. Why? The seats went from seven to thirty-one, while the roster stood still. This is the first glimpse of what the rehash buys. And it deserves a careful phrasing. The 1.48 is the expected bill on a chaining table of thirty-one slots holding the roster — the register this lesson will actually build in its second half, walked key by key, with an honest census of its own. The comparison table below sets the two registers side by side. Its last row is the deepest row: the worst walk. On the seven-slot register the longest chain is 3. On the grown register the engine’s census — computed in the next section, and worth the walk — finds the longest chain still 3. The average fell by more than half. The extreme did not fall at all. Both numbers are honest. And holding them together without flinching is what this chapter means by O(1)-honest.',
  },
  {
    kind: 'table',
    caption: 'The chaining bill on both registers — the law 1 + α, the census, and the worst walk, side by side',
    head: ['The register', 'α', 'The bill 1 + α', 'The worst walk', 'The honest reading'],
    rows: [
      ['seven slots, fifteen keys', '15/7 ≈ 2.14', '1 + 2.14 ≈ 3.14', 'the chain of 3 — Kiran, third at slot 0', 'over-full and tolerated: chains may grow as they please, and the average pays for the crowding'],
      ['thirty-one slots, fifteen keys', '15/31 ≈ 0.48', '1 + 0.48 ≈ 1.48', 'still a chain of 3 — slot 25, the next section’s census', 'the grown register: the average halves twice over, while the extreme keeps its length'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The exchange rate, read in one line — four bills, one variable',
    text: 'Set the chapter’s four walks side by side at the working register. The O(1) promise becomes four numbers on one line. The chaining search: 1 + α ≈ 1.48. The open-addressing unsuccessful search and the insert: at most 1/(1 − α) ≈ 1.94. The measured double-hashing census: 1.53, riding under its bound. The measured linear census: 2.0, riding just over. Every number is a function of α, and of the discipline’s distance from the uniform-hashing ideal. Nothing else enters. On the over-full register the same line reads: chaining 1 + 2.14 ≈ 3.14, tolerated; open addressing refused outright — the bound divides by a negative number that has no meaning, because the table has no empty cells. The implementer’s lever follows immediately. The only variable in every bill is α. The only way to move α at a fixed roster is to grow m. And the only question left is what growth costs. That question is the rehash. It is answered with a walk, a census and an amortized ledger in the second half of this lesson.',
  },
  {
    kind: 'para',
    text: 'The gauge is priced. The bound is derived, with its assumption on the label. The chain walk has its bill on both registers. Now notice what no law in this section can do: change α. The laws describe the register. They do not improve it. The improvement is a move. Allocate the bigger table. Keep the same division hash under the bigger modulus. Re-seat every key. That move is the rehash. It costs O(n), and it is walked key by key in the next section. And the register it leaves behind — 2.14 fallen to 0.48 — is the one every bill in this chapter has been quietly pricing all along. The next section pulls the lever.',
  },
]

/* Seat 7.3 — “The Load-Factor Arithmetic and Rehashing”. Part C: the
   builders ds73RehashSvg() (the 7 → 31 growth: the seven-slot
   register with its chains, the rehash arrow naming fifteen re-seats
   once, and the grown register with the census badges — ten used, six
   lone, four colliding, the chain of three intact at slot 25),
   ds73CostFormulaSvg() (solution — the 1/(1 − α) curve with the four
   bills marked at α = 0.48 and the wall at 0.9) and
   ds73DoublingLadderSvg() (solution — the rungs 1 + 2 + 4 + 8 + 16 =
   31 against the 32 inserts, the per-insert spikes and the amortized
   line) + the LAST third: the rehash walked key by key, the fated
   families arithmetic, the growth law and the amortized ledger, the
   GATE lens, the quiz (pinned key [2, 0, 3, 0, 4]) and the exercises
   (6 questions across L1/L2/L3). */

/* ------------------------------------------------------------------ */
/* THE REHASH PLATE — the growth 7 → 31. Above: the seven-slot        */
/* register with every chain drawn (the three chains of three, the    */
/* two pairs, the two lone keys) at α = 15/7 ≈ 2.14. Middle: the      */
/* growth arrow — the same division hash under the bigger modulus,    */
/* fifteen re-seats, once, O(n). Below: the thirty-one-slot register  */
/* with the used seats colour-coded — emerald lone keys, amber        */
/* colliding pairs, the warning-red chain of three at slot 25 — the   */
/* census pills, the colliding families and the birthday honesty.     */
/* ------------------------------------------------------------------ */
function ds73RehashSvg(): string {
  const W = 980
  const H = 560

  /* the seven-slot register, chains in roster order */
  const before: string[][] = [
    ['Bhaskar', 'Chinmay', 'Kiran'],
    ['Mandar'],
    ['Esha', 'Harsh', 'Omkar'],
    ['Divya', 'Jayant'],
    ['Lalita'],
    ['Anaya', 'Niraja'],
    ['Farid', 'Gauri', 'Indrayani'],
  ]

  let beforeSvg = ''
  for (let j = 0; j < 7; j++) {
    const x = 88 + j * 114
    beforeSvg +=
      '<rect x="' + x + '" y="92" width="104" height="30" rx="5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>' +
      '<text x="' + (x + 52) + '" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">slot ' + j + '</text>'
    for (let c = 0; c < before[j].length; c++) {
      const cy = 132 + c * 24
      beforeSvg +=
        '<rect x="' + x + '" y="' + cy + '" width="104" height="22" rx="4" fill="#ffffff" stroke="#94a3b8" stroke-width="1"/>' +
        '<text x="' + (x + 52) + '" y="' + (cy + 15.5) + '" text-anchor="middle" font-size="12" fill="#334155">' + before[j][c] + '</text>'
    }
  }

  /* the grown register: seat kind by census — lone, pair, the chain of three */
  const lone = [5, 6, 8, 16, 26, 27]
  const pair = [4, 15, 29]
  const chainLen: { [slot: number]: number } = {
    4: 2, 5: 1, 6: 1, 8: 1, 15: 2, 16: 1, 25: 3, 26: 1, 27: 1, 29: 2,
  }

  let afterSvg = ''
  for (let sl = 0; sl < 31; sl++) {
    const x = 88 + sl * 27
    const used = chainLen[sl] !== undefined
    const stroke = !used ? '#94a3b8' : sl === 25 ? '#dc2626' : pair.includes(sl) ? '#d97706' : '#059669'
    afterSvg +=
      '<rect x="' + x + '" y="316" width="26" height="34" rx="3" fill="' + (used ? '#e2e8f0' : '#ffffff') +
      '" stroke="' + stroke + '" stroke-width="' + (used ? '1.6' : '1') + '"/>' +
      '<text x="' + (x + 13) + '" y="337" text-anchor="middle" font-size="12" fill="#64748b">' + sl + '</text>'
    if (used) {
      afterSvg +=
        '<text x="' + (x + 13) + '" y="364" text-anchor="middle" font-size="12" font-weight="700" fill="' + stroke + '">' +
        chainLen[sl] + '</text>'
    }
  }

  const censusPill = (x: number, label: string): string => {
    const w = label.length * 6.8 + 22
    return (
      '<rect x="' + x + '" y="384" width="' + w + '" height="26" rx="13" fill="#7c3aed"/>' +
      '<text x="' + (x + w / 2) + '" y="401.5" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }

  const pills =
    censusPill(88, '10 of 31 slots used') +
    censusPill(253, '6 lone keys') +
    censusPill(364, '4 colliding slots') +
    censusPill(515, 'longest chain still 3 — slot 25')

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The rehash plate: above, the seven-slot register at alpha 2.14 with slot 0 holding Bhaskar, Chinmay and Kiran, slot 1 holding Mandar, slot 2 holding Esha, Harsh and Omkar, slot 3 holding Divya and Jayant, slot 4 holding Lalita, slot 5 holding Anaya and Niraja, and slot 6 holding Farid, Gauri and Indrayani; a growth arrow names the move — allocate thirty-one slots, re-seat every key by the same division hash under the new modulus, fifteen re-seats once, order n; below, the thirty-one-slot register at alpha 0.48 with ten used seats colour-coded — emerald lone keys at 5, 6, 8, 16, 26 and 27, amber colliding pairs at 4, 15 and 29, and the warning-red chain of three at slot 25 — with census pills naming ten of thirty-one slots used, six lone keys, four colliding slots, and the longest chain still three, and the birthday honesty named: the average falls, the longest chain need not." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="20" y="30" font-size="14" font-weight="700" fill="#1e293b">The rehash — the table grown 7 → 31, every key re-seated by the same division hash</text>' +
    '<text x="20" y="52" font-size="12" fill="#64748b">h(k) = k mod 7 becomes h(k) = k mod 31 · fifteen re-seats, once — O(n) · the load factor falls 2.14 → 0.48</text>' +
    '<text x="20" y="78" font-size="13" font-weight="700" fill="#334155">BEFORE — the seven-slot register · α = 15/7 ≈ 2.14 · five of seven slots collide</text>' +
    beforeSvg +
    '<text x="490" y="244" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">REHASH — allocate 31 slots · re-seat every key by h(k) = k mod 31</text>' +
    '<line x1="300" y1="256" x2="676" y2="256" stroke="#2563eb" stroke-width="2"/>' +
    '<polygon points="676,250 690,256 676,262" fill="#2563eb"/>' +
    '<text x="490" y="276" text-anchor="middle" font-size="12" fill="#64748b">the same division hash, a bigger modulus · fifteen re-seats, once — O(n) · no key changes, only its seat</text>' +
    '<text x="20" y="300" font-size="13" font-weight="700" fill="#334155">AFTER — the grown register · α = 15/31 ≈ 0.48 · the average falls, the longest chain need not</text>' +
    afterSvg +
    '<text x="650" y="364" text-anchor="middle" font-size="12" fill="#64748b">chain length at the seat</text>' +
    pills +
    '<text x="88" y="436" font-size="12" fill="#334155">the colliding families: slot 4 — Esha · Harsh · slot 15 — Divya · Jayant · slot 29 — Bhaskar · Chinmay</text>' +
    '<text x="88" y="456" font-size="12" fill="#334155">slot 25 — Farid · Gauri · Indrayani: the old slot-6 chain, intact through the growth</text>' +
    '<text x="88" y="476" font-size="12" fill="#334155">the six lone keys: Kiran at 5 · Niraja at 6 · Anaya at 8 · Mandar at 16 · Lalita at 26 · Omkar at 27</text>' +
    '<text x="88" y="502" font-size="12" font-weight="700" fill="#dc2626">the birthday honesty: the guarantees are on average, not per slot</text>' +
    '<text x="88" y="520" font-size="12" font-weight="700" fill="#dc2626">the average fell 2.14 → 0.48, and the longest chain kept its length</text>' +
    '<text x="20" y="540" font-size="12" fill="#334155">the bills after: chaining 1 + 0.48 ≈ 1.48 · open addressing, unsuccessful — at most 1/(1 − 0.48) ≈ 1.94, the refusal lifted</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE COST CURVE (solution figure) — the bound 1/(1 − α) from empty  */
/* to 90% full, the dashed chaining line 1 + α on the gentle slope,  */
/* the working register’s vertical line at α = 15/31 carrying the     */
/* four bills (the bound 1.94 and double hashing’s 1.53 on the left, */
/* linear probing’s 2.0 just over and chaining’s 1.48 on the right), */
/* the half-full and 90% reference points, and the wall panel.        */
/* ------------------------------------------------------------------ */
function ds73CostFormulaSvg(): string {
  const W = 960
  const H = 500
  const x = (a: number): number => 84 + (a / 0.92) * 552
  const y = (c: number): number => 408 - c * 30

  let grid = ''
  for (let c = 1; c <= 10; c++) {
    grid +=
      '<line x1="84" y1="' + y(c) + '" x2="636" y2="' + y(c) + '" stroke="#e2e8f0" stroke-width="1"/>' +
      '<text x="76" y="' + (y(c) + 4) + '" text-anchor="end" font-size="12" fill="#64748b">' + c + '</text>'
  }
  let ticks = ''
  for (let i = 0; i <= 9; i++) {
    const a = i / 10
    ticks +=
      '<line x1="' + x(a) + '" y1="408" x2="' + x(a) + '" y2="413" stroke="#64748b" stroke-width="1.2"/>' +
      '<text x="' + x(a) + '" y="428" text-anchor="middle" font-size="12" fill="#64748b">' + a.toFixed(1) + '</text>'
  }

  const curvePts: string[] = []
  for (let i = 0; i <= 18; i++) {
    const a = i * 0.05
    curvePts.push(x(a).toFixed(1) + ',' + y(1 / (1 - a)).toFixed(1))
  }
  const chainPts = x(0).toFixed(1) + ',' + y(1).toFixed(1) + ' ' + x(0.9).toFixed(1) + ',' + y(1.9).toFixed(1)

  /* the register line at α = 15/31, with the four bills as side ticks */
  const xr = x(15 / 31)
  const register =
    '<line x1="' + xr + '" y1="90" x2="' + xr + '" y2="408" stroke="#64748b" stroke-width="1.2" stroke-dasharray="5 4"/>' +
    '<line x1="' + (xr - 30) + '" y1="' + y(1.9375) + '" x2="' + (xr - 4) + '" y2="' + y(1.9375) + '" stroke="#2563eb" stroke-width="2.5"/>' +
    '<line x1="' + (xr - 30) + '" y1="' + y(1.5333) + '" x2="' + (xr - 4) + '" y2="' + y(1.5333) + '" stroke="#059669" stroke-width="2.5"/>' +
    '<line x1="' + (xr + 4) + '" y1="' + y(2.0) + '" x2="' + (xr + 30) + '" y2="' + y(2.0) + '" stroke="#d97706" stroke-width="2.5"/>' +
    '<line x1="' + (xr + 4) + '" y1="' + y(1.4839) + '" x2="' + (xr + 30) + '" y2="' + y(1.4839) + '" stroke="#059669" stroke-width="2.5"/>' +
    '<text x="' + (xr - 36) + '" y="' + (y(1.9375) + 4) + '" text-anchor="end" font-size="12" font-weight="700" fill="#2563eb">the bound — 1.94</text>' +
    '<text x="' + (xr - 36) + '" y="' + (y(1.5333) + 4) + '" text-anchor="end" font-size="12" font-weight="700" fill="#059669">double hashing — 1.53</text>' +
    '<text x="' + (xr + 36) + '" y="' + (y(2.0) + 10) + '" font-size="12" font-weight="700" fill="#d97706">linear probing — 2.0, just over</text>' +
    '<text x="' + (xr + 36) + '" y="' + (y(1.4839) + 16) + '" font-size="12" font-weight="700" fill="#059669">chaining — 1.48</text>' +
    '<text x="' + xr + '" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">the register — α = 0.48</text>'

  /* reference points on the curve: half full and 90% full */
  const refs =
    '<circle cx="' + x(0.5) + '" cy="' + y(2) + '" r="4" fill="none" stroke="#dc2626" stroke-width="1.8"/>' +
    '<text x="' + (x(0.5) + 8) + '" y="' + (y(2) - 8) + '" font-size="12" fill="#dc2626">half full — 2</text>' +
    '<circle cx="' + x(0.9) + '" cy="' + y(10) + '" r="4" fill="none" stroke="#dc2626" stroke-width="1.8"/>' +
    '<text x="' + (x(0.9) - 10) + '" y="' + (y(10) + 4) + '" text-anchor="end" font-size="12" fill="#dc2626">90% full — 10</text>'

  const panel =
    '<rect x="660" y="76" width="280" height="332" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>' +
    '<text x="676" y="102" font-size="13" font-weight="700" fill="#dc2626">THE WALL</text>' +
    '<text x="676" y="126" font-size="12" fill="#334155">the bill is priced by the squeeze on</text>' +
    '<text x="676" y="144" font-size="12" fill="#334155">the empty cells, not by the crowd:</text>' +
    '<text x="676" y="172" font-size="12" font-weight="700" fill="#1e293b">α = 0.48 → 1.94 probes</text>' +
    '<text x="676" y="196" font-size="12" font-weight="700" fill="#1e293b">α = 0.50 → 2</text>' +
    '<text x="676" y="220" font-size="12" font-weight="700" fill="#1e293b">α = 0.80 → 5</text>' +
    '<text x="676" y="244" font-size="12" font-weight="700" fill="#1e293b">α = 0.90 → 10</text>' +
    '<text x="676" y="272" font-size="12" fill="#334155">at α = 1 the bound divides by zero:</text>' +
    '<text x="676" y="290" font-size="12" fill="#334155">no empty cell to stop a failing walk.</text>' +
    '<text x="676" y="318" font-size="12" fill="#334155">the register’s four bills — 1.48, 1.53,</text>' +
    '<text x="676" y="336" font-size="12" fill="#334155">1.94 and 2.0 — bunch under two probes:</text>' +
    '<text x="676" y="354" font-size="12" fill="#334155">the O(1) promise, read in numbers.</text>' +
    '<text x="676" y="382" font-size="12" fill="#334155">α above 1 is chaining’s country alone —</text>' +
    '<text x="676" y="400" font-size="12" fill="#334155">the 3.14 bill sits off this scale.</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The probe-cost curve: the open-addressing unsuccessful bound 1 over 1 minus alpha, drawn in blue, climbing from one probe at empty to two at half full, five at 80% full and ten at 90% full, with the dashed green chaining line 1 plus alpha riding the gentle slope below it; a vertical dashed line at the working register alpha 0.48 carries four marked bills — the bound 1.94 and double hashing’s census 1.53 on the left, linear probing’s census 2.0 just over the bound and chaining’s 1.48 on the right; a wall panel lists the fill-point bills and names the division by zero at alpha 1." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="20" y="30" font-size="14" font-weight="700" fill="#1e293b">The probe-cost curve — 1/(1 − α), the witnesses marked at the register</text>' +
    '<text x="20" y="52" font-size="12" fill="#64748b">both laws of the lesson on one plate: the probe walk’s bound in blue, the chain walk’s bill dashed in green</text>' +
    grid +
    '<line x1="84" y1="408" x2="636" y2="408" stroke="#64748b" stroke-width="1.4"/>' +
    '<line x1="84" y1="76" x2="84" y2="408" stroke="#64748b" stroke-width="1.4"/>' +
    ticks +
    '<text x="360" y="452" text-anchor="middle" font-size="12" fill="#64748b">the load factor α — keys per slot</text>' +
    '<text x="40" y="242" transform="rotate(-90 40 242)" text-anchor="middle" font-size="12" fill="#64748b">expected probes</text>' +
    '<line x1="' + x(0.9) + '" y1="' + y(1.9) + '" x2="648" y2="' + y(1.9) + '" stroke="#e2e8f0" stroke-width="1"/>' +
    '<polyline points="' + chainPts + '" fill="none" stroke="#059669" stroke-width="2" stroke-dasharray="7 5"/>' +
    '<polyline points="' + curvePts.join(' ') + '" fill="none" stroke="#2563eb" stroke-width="2.2"/>' +
    register +
    refs +
    '<text x="636" y="70" text-anchor="end" font-size="12" fill="#2563eb">open addressing, unsuccessful — at most 1/(1 − α)</text>' +
    '<text x="96" y="396" font-size="12" fill="#059669">chaining — 1 + α</text>' +
    panel +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE DOUBLING LADDER (solution figure) — left: the rungs, the       */
/* re-seating work at each growth of a table that doubles (grow to 2  */
/* re-seats 1, grow to 4 re-seats 2, … grow to 32 re-seats 16),       */
/* summing to 1 + 2 + 4 + 8 + 16 = 31, less than the 32 inserts they  */
/* serve; right: the per-insert bill across census 1 to 32 — plain    */
/* inserts at one write, the growth inserts spiking at 2, 3, 5, 9     */
/* and 17 — with the amortized line under two writes an insert.       */
/* ------------------------------------------------------------------ */
function ds73DoublingLadderSvg(): string {
  const W = 960
  const H = 500
  const unit = 13
  const base = 396

  /* left panel: the rungs */
  let rungs = ''
  const growTo = [2, 4, 8, 16, 32]
  const reseat = [1, 2, 4, 8, 16]
  for (let i = 0; i < 5; i++) {
    const bx = 82 + i * 74
    const h = reseat[i] * unit
    rungs +=
      '<rect x="' + bx + '" y="' + (base - h) + '" width="48" height="' + h + '" fill="#2563eb" rx="3"/>' +
      '<text x="' + (bx + 24) + '" y="' + (base - h - 7) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + reseat[i] + '</text>' +
      '<text x="' + (bx + 24) + '" y="' + (base + 17) + '" text-anchor="middle" font-size="12" fill="#64748b">to ' + growTo[i] + '</text>'
  }

  /* right panel: the per-insert bill, census 1 to 32 */
  const spike: { [i: number]: number } = { 2: 2, 3: 3, 5: 5, 9: 9, 17: 17 }
  let bars = ''
  let barLabels = ''
  for (let i = 1; i <= 32; i++) {
    const bx = 500 + (i - 1) * 12.5
    const c = spike[i] !== undefined ? spike[i] : 1
    const h = c * unit
    const grow = spike[i] !== undefined
    bars +=
      '<rect x="' + bx + '" y="' + (base - h) + '" width="10" height="' + h + '" rx="2" fill="' + (grow ? '#d97706' : '#2563eb') + '"/>'
    if (grow || i === 1 || i === 32) {
      barLabels +=
        '<text x="' + (bx + 5) + '" y="' + (base + 17) + '" text-anchor="middle" font-size="12" fill="#64748b">' + i + '</text>'
    }
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The doubling ladder: on the left, the rungs of a table that doubles whenever an insert finds it full — growing to 2 seats re-seats 1 key, to 4 re-seats 2, to 8 re-seats 4, to 16 re-seats 8 and to 32 re-seats 16, a geometric ladder summing to 31 re-seats, less than the 32 inserts they serve; on the right, the per-insert bill across the census from 1 to 32 — plain inserts at one write each in blue, and the growth inserts spiking in amber at 2, 3, 5, 9 and 17 — under a dashed amortized line at two writes an insert; the footer sums the ledger: 32 inserts plus 31 re-seats is 63 writes, every insert order 1 on average." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="20" y="30" font-size="14" font-weight="700" fill="#1e293b">The doubling ladder — the rehash bill charged across the inserts that caused it</text>' +
    '<text x="20" y="52" font-size="12" fill="#64748b">grow by a constant factor and the census must roughly double before the next rehash is owed — the ladder stays under the inserts</text>' +
    '<rect x="56" y="88" width="392" height="358" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>' +
    '<text x="72" y="112" font-size="13" font-weight="700" fill="#334155">THE RUNGS — every growth’s re-seats</text>' +
    '<line x1="72" y1="' + base + '" x2="432" y2="' + base + '" stroke="#64748b" stroke-width="1.4"/>' +
    rungs +
    '<text x="72" y="426" font-size="12" font-weight="700" fill="#1e293b">1 + 2 + 4 + 8 + 16 = 31 re-seats</text>' +
    '<text x="72" y="440" font-size="12" fill="#334155">— less than the 32 inserts they serve</text>' +
    '<rect x="484" y="88" width="456" height="358" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>' +
    '<text x="500" y="112" font-size="13" font-weight="700" fill="#334155">THE PER-INSERT BILL — census 1 to 32</text>' +
    '<line x1="500" y1="' + base + '" x2="920" y2="' + base + '" stroke="#64748b" stroke-width="1.4"/>' +
    bars +
    barLabels +
    '<line x1="500" y1="' + (base - 2 * unit) + '" x2="920" y2="' + (base - 2 * unit) + '" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="6 4"/>' +
    '<text x="726" y="364" font-size="12" font-weight="700" fill="#dc2626">amortized — under 2 a booking</text>' +
    '<rect x="620" y="120" width="12" height="12" rx="3" fill="#2563eb"/>' +
    '<text x="638" y="130" font-size="12" fill="#334155">a plain insert — one write</text>' +
    '<rect x="620" y="140" width="12" height="12" rx="3" fill="#d97706"/>' +
    '<text x="638" y="150" font-size="12" fill="#334155">a growth insert — re-seats the census</text>' +
    '<text x="20" y="472" font-size="12" fill="#334155">the ledger: 32 inserts + 31 re-seats = 63 writes — every insert O(1) on average · the witnessed rung: 7 → 31, fifteen re-seats, once</text>' +
    '</svg>'
  )
}

export const blocks73c: Block[] = [
  { kind: 'heading', text: 'Rehashing — the grown table, every key re-seated' },

  {
    kind: 'para',
    text: 'The move is almost embarrassingly plain to state. It is like adding a bigger coach to the train: same passengers, new seat numbers. Build a new table of thirty-one slots. Keep the division method. Change the modulus from 7 to 31. Walk the old table’s chains in order, and re-seat every key into the new table by h(k) = k mod 31. Then retire the old seven-slot array. No key changes. No hash family changes. Only the modulus changes — and therefore only the seats. The cost is honest and linear: one re-seat per key, fifteen re-seats, once — O(n) in the census, with n = 15. And the payoff is the whole point. The load factor falls from α = 15/7 ≈ 2.14 to α = 15/31 ≈ 0.48. The chaining bill falls from 3.14 to 1.48. And the open-addressing refusal is lifted: at α under 1, the probing disciplines of lesson 7.2 become legal on this roster. That is exactly why that lesson grew the table before it probed. This section walks the re-seating key by key — the walk law holds for growth as it held for probes. Then it reads the after-census with the birthday honesty it demands.',
  },
  {
    kind: 'algorithm',
    title: 'REHASH — the table grown, every key re-seated once',
    lines: [
      { code: 'REHASH(T_old, m_old, m_new): T_new ← array of m_new empty slots', note: 'the fresh table — thirty-one slots, prime, honest under division' },
      { code: 'for each slot j of T_old, in order:', note: 'the census walks the old register slot by slot' },
      { code: '  for each key k in T_old[j].chain, in order:', note: 'and each chain key by key — fifteen keys in all' },
      { code: '    T_new[k mod m_new].append(k)', note: 'the same division hash, the new modulus — one re-seat' },
      { code: 'return T_new', note: 'fifteen re-seats, once — O(n), linear in the census and nothing more' },
    ],
    note: 'The move is deliberately unoriginal: the hash does not change, the discipline does not change, only m does. Every key is touched exactly once — the O(n) census is not a sort and not a rebuild, it is a re-seating.',
  },
  {
    kind: 'para',
    text: 'Walk one re-seat slowly. The walk is the whole move. Take Farid, PNR 43952. The old register hashed him to 43952 mod 7 = 6 — the head of slot 6’s chain of three, with Gauri and Indrayani behind him. The new register hashes the same key to 43952 mod 31 = 25. How? Thirty-one goes 1417 times into 43952 with 25 over, since 31 × 1417 = 43927 and 43952 − 43927 = 25. One division, one append: Farid re-seats at slot 25, first of the new chain there. Gauri follows — 44603 mod 31 = 25 again, because 31 × 1438 = 44578 and the remainder is 25. Then Indrayani — 45905 mod 31 = 25 a third time, since 31 × 1480 = 45880 with 25 over. So the entire chain that shared slot 6 under modulus 7 shares slot 25 under modulus 31. And that is not luck, as the arithmetic below will show: their PNRs differ by multiples of a number that both moduli divide. Every one of the fifteen re-seats is exactly this walk — one division, one append. The ledger below prints all of them.',
  },
  {
    kind: 'table',
    caption: 'The re-seating ledger — every one of the fifteen keys walked from its mod-7 seat to its mod-31 seat',
    head: ['Passenger', 'PNR', 'k mod 7 — old seat', 'k mod 31 — new seat', 'The new chain at the seat'],
    rows: [
      ['Anaya', '41207', '5', '8', 'rides alone at 8'],
      ['Bhaskar', '41538', '0', '29', 'first of slot 29’s pair'],
      ['Chinmay', '42189', '0', '29', 'second of slot 29’s pair'],
      ['Divya', '42640', '3', '15', 'first of slot 15’s pair'],
      ['Esha', '43311', '2', '4', 'first of slot 4’s pair'],
      ['Farid', '43952', '6', '25', 'first of slot 25’s chain of three'],
      ['Gauri', '44603', '6', '25', 'second of slot 25’s chain of three'],
      ['Harsh', '45264', '2', '4', 'second of slot 4’s pair'],
      ['Indrayani', '45905', '6', '25', 'third of slot 25’s chain of three'],
      ['Jayant', '46546', '3', '15', 'second of slot 15’s pair'],
      ['Kiran', '47187', '0', '5', 'rides alone at 5'],
      ['Lalita', '47828', '4', '26', 'rides alone at 26'],
      ['Mandar', '48469', '1', '16', 'rides alone at 16'],
      ['Niraja', '49110', '5', '6', 'rides alone at 6'],
      ['Omkar', '49751', '2', '27', 'rides alone at 27'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The rehash: the seven-slot register — three chains of three, two pairs, two lone keys, α = 15/7 ≈ 2.14 — grown into the thirty-one-slot register, α = 15/31 ≈ 0.48, by re-seating every key under k mod 31. Ten slots used, six lone keys, four colliding. And slot 25’s chain of three rides intact. The growth arrow names the move: fifteen re-seats, once, O(n).',
    svg: ds73RehashSvg(),
  },
  {
    kind: 'para',
    text: 'Count the grown table once the dust settles. This is the engine’s honest census, and the lesson’s most counter-intuitive number. Ten of the thirty-one slots are used: 4, 5, 6, 8, 15, 16, 25, 26, 27 and 29. Six keys ride alone — Kiran at 5, Niraja at 6, Anaya at 8, Mandar at 16, Lalita at 26 and Omkar at 27. Four slots collide — Esha with Harsh at 4, Divya with Jayant at 15, Farid, Gauri and Indrayani at 25, Bhaskar with Chinmay at 29. And the longest chain is still 3. Slot 25’s chain of three rode the growth intact. The average fell from 2.14 keys a slot to 0.48. The longest chain did not fall at all. Both facts are honest. Together they are the birthday honesty of lesson 7.1, spoken in censuses: the load factor’s promise is an expectation. Each slot answers for 0.48 keys on average. No individual slot ever signed the contract. The partnerships moved without asking permission, too. Anaya and Niraja shared slot 5 for the whole seven-slot era, and now sit apart at 8 and 6. Bhaskar and Chinmay shared slot 0 and still share 29. Kiran left them and rides alone at 5. Omkar left Esha and Harsh and rides alone at 27.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'THE FATED PAIRS — why some collisions ride the growth intact',
    text: 'The survivors are not luck. They are divisibility. Two keys collide under a modulus m exactly when m divides their difference. Bhaskar and Chinmay differ by 42189 − 41538 = 651. And 651 = 93 × 7 = 21 × 31 — a multiple of both the old modulus and the new. So the pair that shared slot 0 was fated to share slot 29. Divya and Jayant differ by 3906 = 6 × 651. Esha and Harsh differ by 1953 = 3 × 651. Those are also multiples of both moduli — also fated. And the slot-6 chain — Farid, Gauri and Indrayani — differs pairwise by 651 and 1302 = 2 × 651. The whole chain of three was destined to ride together into slot 25. What split, split for the same reason. Kiran differs from Bhaskar by 5649, which is 807 × 7 but not a multiple of 31 — thirty-one goes in 182 times with 7 over. So the partnership the modulus 7 forced, the modulus 31 dissolves. The rehash is not a reshuffle. It is the same arithmetic under a stricter modulus. And the census it prints was decided the day the PNRs were issued.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The after-census, verified like an examiner',
    steps: [
      'Take the ledger row by row and count the used seats. The distinct new seats are 4, 5, 6, 8, 15, 16, 25, 26, 27 and 29 — ten of thirty-one slots used, twenty-one empty.',
      'So, count the lone keys: Kiran at 5, Niraja at 6, Anaya at 8, Mandar at 16, Lalita at 26 and Omkar at 27. Six slots hold exactly one key each.',
      'Now, count the collisions. Slot 4 holds Esha and Harsh. Slot 15 holds Divya and Jayant. Slot 29 holds Bhaskar and Chinmay. And slot 25 holds Farid, Gauri and Indrayani — four colliding slots.',
      'Check the extreme. The longest chain is slot 25’s three — the same length as the old register’s longest, though the average fell from 2.14 to 0.48. The birthday honesty stands: the guarantee was always about the average, never about a named slot.',
      'Hence the census the engine prints: 10 of 31 used, 6 lone, 4 colliding, longest chain 3. At α = 15/31 ≈ 0.48 the bills read 1 + 0.48 ≈ 1.48 on the chains, and at most 1/(1 − 0.48) ≈ 1.94 on the probes.',
    ],
    answer: '10 of 31 slots used · 6 lone keys · 4 colliding slots · the longest chain still 3, at slot 25 — the average fell 2.14 → 0.48, and the longest chain kept its length.',
  },
  {
    kind: 'para',
    text: 'The desk’s ledger after the move reads like a promotion notice. The chaining bill fell from 1 + 2.14 ≈ 3.14 to 1 + 0.48 ≈ 1.48. The average find now costs one hash step, and under half a comparison past it. The open-addressing disciplines — refused on the seven-slot register at α = 2.14 — are now legal and priced. An unsuccessful search or an insert costs at most 1/(1 − 0.48) ≈ 1.94 probes under uniform hashing. And lesson 7.2’s measured censuses on this very table — linear probing’s 2.0, double hashing’s 1.53 — are the witnesses riding that bound. One O(n) move bought every future search a cheaper register. The only question left: does the move itself break the one-probe promise? Can a table that must sometimes spend a whole census on growing still be honestly called O(1)? That question is the growth law, and it closes the lesson.',
  },

  { kind: 'heading', text: 'The growth law — the amortized honesty' },

  {
    kind: 'para',
    text: 'Here is the fear, stated plainly so it can be answered plainly. A rehash is O(n). Fifteen re-seats on this roster — and at railway scale, a re-seating is not fifteen divisions but a whole night’s census. If the desk rehashed on every insert, the structure would be O(n) per insert, and the one-probe promise a fraud. The salvation: a sane growth policy makes the rehash rare. And the arithmetic of its rarity is the last law of the chapter. Grow the table by a constant factor — doubling is the classic rule. Then after a rehash at census n, the table must fill to roughly twice that census before the next rehash is owed. About n more inserts must arrive — each paying its own constant seat — before the O(n) bill comes due again. Now charge the rehash’s n re-seats across the n inserts that piled up since the last growth. The bill is n/n = O(1) an insert. The average cost of an insert stays constant, even though the occasional insert carries a census-sized spike. It is the same honesty the heap’s bottom-up build wore in chapter 6: the whole list was repaired once in a linear pass, rather than per arrival.',
  },
  {
    kind: 'para',
    text: 'The complexity contract of chapter 1 has a name for this reading. The name deserves its sentence. An amortized bound prices a sequence, not one operation. Instead of asking what one insert costs, it asks what n inserts cost together — and divides. Think of one big dinner bill split across many meals. The worst single insert on a doubling table costs O(n) — the one that triggers the rehash. But the amortized cost — the total divided by the count — is O(1). Both statements are true at once. Neither rescues the other. The honest answer to how much an insert costs is: O(n) worst case, O(1) amortized. The sentence that holds both is the honesty this chapter trades in. The examination register cares about the phrasing. The multiple-choice family loves to set the worst case and the amortized bound against each other, as if one of them must be false. They are both true. They answer different questions. And the question being asked is the first thing to read.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE GROWTH LAW — O(1) amortized, the doubling ladder underneath',
    text: 'If the table grows by a constant factor — doubling, classically — then the total re-seating work across a whole ladder of growths is a geometric sum. And a geometric sum stays smaller than the census it serves. Growing from one seat to thirty-two costs 1 + 2 + 4 + 8 + 16 = 31 re-seats in all — less than the 32 inserts they accompanied. Charge the ladder to the inserts, and the amortized bill is under two writes an insert. That is O(1). The single growth-triggering insert still pays the spike. The chapter’s witnessed rung is bigger than a doubling, and honest about it: 7 → 31, fifteen re-seats, once — more than double the seating, since 31 beats 2 × 7 = 14, and prime besides, per the modulus law. Any constant factor at or above two keeps the ladder geometric and the amortized bill constant. The exact factor is policy. The arithmetic is the law.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. The amortized ladder, walked on a small table',
    steps: [
      'Take a table that starts at one seat. It doubles whenever an insert finds it full. Each growth’s re-seating is charged to the insert that triggered it.',
      'So, the spike census. The first insert seats at cost 1. The second pays 2 — re-seat the one key into the two-seat table, then write. The third pays 3 — re-seat two into four seats, then write. The fifth pays 5 — re-seat four into eight. The ninth pays 9 — re-seat eight into sixteen. The seventeenth pays 17 — re-seat sixteen into thirty-two.',
      'Now, sum the re-seating work alone: 1 + 2 + 4 + 8 + 16 = 31 re-seats across the whole climb from one seat to thirty-two. That is the geometric ladder — one less than the census it serves, since 32 − 1 = 31.',
      'Check the total. Thirty-two inserts, each with its own write, plus 31 re-seats, equal 63 slot-writes for the first thirty-two bookings. And 63 is under 2 × 32, so the average sits under two writes an insert.',
      'Hence the law read honestly. Most inserts cost one write. The rare growth insert costs a spike. And the average across the ladder is constant — O(1) amortized, the promise kept by charging the bill where it was caused.',
    ],
    answer: 'The ladder: spikes of 2, 3, 5, 9 and 17 at the growth inserts; re-seating work 1 + 2 + 4 + 8 + 16 = 31; total 32 + 31 = 63 writes for 32 inserts — under two a booking, O(1) on average.',
  },
  {
    kind: 'para',
    text: 'The chapter’s promise can now be read in full. And it is more honest than the slogan. A hash table finds a stored key in O(1) expected probes. Not by magic. Three reasons hold it up. The search bills are functions of α alone. The growth policy holds α in a comfortable band. And the rehash that does the holding is amortized away. The costs, named: the unsuccessful probe walk, at most 1/(1 − α) ≈ 1.94 at the working register; the chain walk 1 + α — 3.14 over-full, 1.48 grown; the rehash O(n), fifteen re-seats, once; the insert O(1) amortized under the doubling ladder. And the worst cases stand unhushed beside them. The longest chain is still 3 on the grown register. A cluster still formed under linear probing. A table run to α = 0.9 would bill ten probes a failing search. This is the O(1)-honest chapter’s ledger: every average named with its assumption, every spike named with its cause. The shelf keeps its division of labour to the end. The Database Management Systems book carries the disk-scale indexes this register hands off to. The Algorithms book owns the hash families’ deeper analysis. And the review lesson that closes the unit re-runs every witness on one plate.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE GATE S4 LENS — the α arithmetic, drilled cold',
    text: 'The standing family is one line: given n and m, compute the expected probes. Here are its three formulas and their traps. First, α = n/m — never m/n. The inverted reading is the favourite distractor. Second, the open-addressing unsuccessful bound 1/(1 − α). At 15/31, work it as a fraction: 31/16 = 1.9375 ≈ 1.94. The decimal 0.48 alone invites slips. Third, the chaining bill 1 + α — 3.14 on the over-full register, 1.48 on the grown one. Now the second-order traps. Read the discipline before the formula: chaining tolerates α above 1, and open addressing refuses it. Read the assumption before the bound: 1/(1 − α) is a uniform-hashing promise, and a census just over it — linear probing’s 2.0 — is a broken assumption, not a broken theorem. And read the search type: failing walks and finding walks are priced differently. The register also loves the census question. After a rehash, count the used slots, the lone keys and the colliding slots straight from the keys’ moduli. That is one-step arithmetic — and this lesson’s own ledger is the template.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The desk’s grown table seats the fifteen-PNR roster into thirty-one slots. What is the load factor α — and what exactly does the number count?',
        options: [
          'α = 31/15 ≈ 2.07 — the slots each key may claim, the table’s spare-capacity gauge',
          'α = 15/31 ≈ 0.48 — the fraction of slots that collide, since ten of the thirty-one slots are used and four of them hold more than one key',
          'α = 15/31 ≈ 0.48 — the average number of keys per slot: under uniform hashing the expected chain length, and the one number every search bill in the chapter is written in terms of',
          'α = 15 × 31 = 465 — the total pairwise comparisons the birthday arithmetic promises among the roster',
          'α = 31 − 15 = 16 — the empty slots, the room the table has left before the refusal',
        ],
        answer: 2,
        explain:
          'The load factor is n/m — keys per slot. 15 keys over 31 slots is 15/31 ≈ 0.48. That is the average number of keys a slot answers for. And under uniform hashing it is the expected chain length at any slot — the variable every cost law of this chapter is written in. So option 2. Option 0 inverts the division: 31/15 would be slots per key, and the chapter never prices anything in that coin. Option 1 has the right number and the wrong definition. The fraction of slots that collide is not α. Ten slots are used and only four collide. Neither 10/31 nor 4/31 is 0.48. α counts keys per slot, not colliding slots. Option 3 multiplies where the law divides: a pair count is not a density, and no bill in the chapter is a product of the roster and the modulus. Option 4 counts the empty seats — a capacity fact, not a density, and it moves the wrong way when keys arrive.',
      },
      {
        q: 'Open addressing, uniform hashing assumed, the grown register at α = 15/31 ≈ 0.48. How many probes does an unsuccessful search pay, in expectation?',
        options: [
          'at most 1/(1 − α) = 31/16 = 1.9375 ≈ 1.94 — the first probe always, then a geometric tail of retries at roughly α each',
          'exactly 1 — the hash computes the slot in one arithmetic step, so every search is one probe',
          'at most 1 + α ≈ 1.48 — the chaining bill, which caps every discipline’s walk',
          'at most α ≈ 0.48 — the search costs the load factor itself, a fraction of a probe on average',
          'at most m − n = 16 — the worst case, the number of empty slots the search might have to visit',
        ],
        answer: 0,
        explain:
          'Under uniform hashing the failing search pays 1 for the first probe, then a retry with probability about α, then about α² for the third. The geometric sum is 1/(1 − α). At α = 15/31 that is 31/16 = 1.9375 ≈ 1.94 — option 0. Option 1 forgets the collision: the hash computes a home, not a seat, and an occupied home forces the walk onward. Option 2 quotes the chaining law at the probe discipline — 1 + α is the chain walk’s bill, and it never capped a probe walk in this chapter. Option 4 caps the walk at the empty-cell count — that is a worst-case visit bound, not the expectation the theorem prices, and the bound speaks in averages under its assumption. Option 3 is not even a legal bill — a search cannot cost a fraction of a probe, since the first probe is always paid in full.',
      },
      {
        q: 'The engine’s censuses on the grown table: linear probing averages 2.0 probes, double hashing 1.53, and the bound reads 1/(1 − α) ≈ 1.94 at α = 0.48. Which reading of the three numbers is honest?',
        options: [
          'linear’s 2.0 proves the bound false — a census above the theorem means the mathematics failed',
          'the bound is a hard per-search cap: no search on this table may ever exceed 1.94 probes',
          'double hashing’s 1.53 shows the bound is loose for every discipline — all censuses ride well under it',
          'the bound holds under the uniform-hashing assumption; linear probing’s clustering breaks the assumption and its 2.0 rides just over 1.94, while double hashing approximates the assumption and rides under at 1.53 — the guarantees are averages, not per-key promises',
          'the averages 2.0 and 1.53 are worst cases — every linear search walks 2 probes and every double search 1.53',
        ],
        answer: 3,
        explain:
          'The bound is a theorem about an idealized table — probe sequences like random orderings — and it prices the expectation, not each walk: 1.94 at this register. Linear probing is not uniform. Its one-step walk builds the primary cluster, the 6-run of lesson 7.2. Clustering biases the walk toward occupied cells, so the measured 2.0 rides just over the bound — the assumption is broken, not the mathematics. Double hashing’s second hash spreads the walk and approximates uniformity, so its 1.53 rides comfortably under — option 3. Option 0 has it exactly backwards: a violated assumption prices a premium, and 2.0 against 1.94 is the premium measured, not a refutation. Option 1 turns an average into a cap — the theorem never promised any single search its bound, and the census Omkar walked at 5 probes in lesson 7.2 already sat far above 1.94. Option 2 overclaims the looseness: linear’s 2.0 is over, not under, which is the whole point of the comparison. Option 4 turns averages into worst cases — a census of 2.0 means the fifteen inserts averaged 2.0, and Omkar’s 5-probe walk was real.',
      },
      {
        q: 'The table is rehashed 7 → 31: every key re-seated by the same division hash, h(k) = k mod 31. Which census does the engine print for the grown table — used slots, lone keys, collisions and all?',
        options: [
          '10 of 31 slots used, 6 lone keys, 4 colliding slots, and the longest chain still 3 — slot 25 holds Farid, Gauri and Indrayani, the old slot-6 chain intact: the average falls to 0.48, the longest chain need not fall',
          'all 15 slots hold exactly one key each — the growth evens the hash out, and collisions vanish at α = 0.48',
          '15 of 31 slots used and no two keys share a seat — uniform spreading is what a bigger modulus buys',
          'the longest chain falls from 3 to 1 — a bigger table shortens every chain, the average and the extreme together',
          '7 of 31 slots used — the same seven slots as before, merely re-indexed, the census unchanged by the modulus',
        ],
        answer: 0,
        explain:
          'The re-seating ledger sums exactly as option 0 says. Ten seats used: 4, 5, 6, 8, 15, 16, 25, 26, 27, 29. Six lone keys. Four colliding slots. And slot 25 still holds a chain of three — Farid, Gauri and Indrayani differ pairwise by multiples of 651, which both 7 and 31 divide, so the old slot-6 chain was fated to ride intact. The average fell 2.14 → 0.48. The longest chain kept its length — the birthday honesty in one census. Option 1 dreams of a perfect spread: fifteen keys into thirty-one slots still promise collisions by the birthday arithmetic, and four slots collide here. Option 2 counts the open-addressed table — a probing discipline seats each key in its own cell — but this rehash re-seats by the direct division hash, and chains form; 10, not 15, slots are used. Option 3 claims the extreme follows the average — the census’s whole point is that it does not: slot 25 kept all three keys. Option 4 imagines the modulus re-indexes the same seats — no key keeps its seat when the modulus changes, and ten seats are used, not seven.',
      },
      {
        q: 'The rehash is an O(n) move — fifteen re-seats, once. Why does the desk not fear that bill when it books passengers all day long?',
        options: [
          'the rehash is free — the same division hash is reused, and reuse costs nothing',
          'the rehash is O(1) — only the table’s size register changes; the keys never move',
          'the next search pays the bill — the faster searches that follow reimburse the rehash, and the desk evens out over reads',
          'the desk rehashes on every insert — a small rehash each time keeps every individual bill tiny',
          'the rehash is charged across the inserts that caused it — grow by a constant factor and the census must roughly double before the next rehash is owed, so the geometric ladder 1 + 2 + 4 + ⋯ stays under the inserts themselves and every insert remains O(1) on average',
        ],
        answer: 4,
        explain:
          'The amortized reading is the answer. Under constant-factor growth — doubling, classically — a rehash at census n is followed by about n more inserts before the next rehash is owed. So charging the n re-seats across those inserts prices each at O(1). The ladder 1 + 2 + 4 + 8 + 16 = 31 re-seats serves 32 inserts, and the total 63 writes stays under two an insert — option 4. Option 0 confuses hash reuse with free movement — the divisions are cheap, but fifteen keys are still re-seated, and the census is the bill. Option 1 denies the movement outright — every key moves to a new seat; the size register is the cheapest line of the whole move. Option 2 charges the wrong customer — searches reimburse nothing in the accounting; the inserts that caused the growth pay, and only they. Option 3 inverts the policy — rehashing on every insert is precisely the O(n)-per-insert fraud the growth law exists to avoid; the rarity of the rehash is what saves it.',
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
            q: 'The α arithmetic, cold — one little division per register. (a) Compute the load factor of the seven-slot register (n = 15, m = 7) and of the grown register (n = 15, m = 31). (b) Which disciplines tolerate each register, and why? (c) A thirty-slot table would seat the same roster at exactly half full — so why does the desk still pick 31? Answer with the good-modulus law.',
            solution: [
              'Take the definition first: α = n/m, keys per slot. It is the average number of keys a slot answers for — and nothing else.',
              'So, the seven-slot register: α = 15/7 = 2.1428… ≈ 2.14. Over-full — more keys than slots.',
              'Now, the grown register: α = 15/31 = 0.4838… ≈ 0.48. That is the honest half-full register, just under one key per two slots.',
              'Check the tolerances. Chaining rides both registers — its chains may be as long as they please, and the 2.14 register’s chains of three are the standing proof. Open addressing rides only the second. Its cells hold one key each, so α under 1 is a survival demand — the refusal of lesson 7.2: the table full at the seventh insert, the eighth probing forever.',
              'Hence the prime honesty of (c). A thirty-slot table would read α = 15/30 = 0.5 exactly. But 30 is composite, and it sits right beside 32, a power of two. The good-modulus law of lesson 7.1 sends the division method to primes instead. 31 seats the roster at 0.48 and keeps the division honest.',
            ],
            answer: 'α = 15/7 ≈ 2.14 (chaining only — over-full) and α = 15/31 ≈ 0.48 (both disciplines); the desk skips the exact half of 15/30 = 0.5 because 30 is a power-of-two neighbour, and 31 is the honest prime.',
          },
          {
            q: 'The bound at three fill points — watch the wall build. (a) At the working register α = 15/31, compute 1/(1 − α) exactly and approximately. (b) At half full. (c) At ninety percent full — and state the one-line lesson the three numbers teach the desk about waiting too long.',
            solution: [
              'Take the working register as a fraction, not a decimal. α = 15/31, so 1 − α = 16/31. The bound is 1/(16/31) = 31/16 = 1.9375 ≈ 1.94 probes for a failing search.',
              'So, at half full, α = 0.5: the complement is 0.5, and the bound is 1/0.5 = 2 probes. That is the classic half-full bill.',
              'Now, at ninety percent, α = 0.9: the complement is 0.1, and the bound is 1/0.1 = 10 probes. Five times the half-full bill, on a table not even twice as full.',
              'Check the shape across the three readings. The numbers 1.94, 2 and 10 sit on a curve that walls upward as α climbs to 1. The bill is priced by the squeeze on the empty cells, not by the size of the crowd.',
              'Hence the lesson: rehash while the register is comfortable. The chapter’s rung lands at 0.48, where the bound is under two probes. And no honest desk lets a table near 0.9, where the bill is ten.',
            ],
            answer: '31/16 = 1.9375 ≈ 1.94 at α = 0.48; 2 at α = 0.5; 10 at α = 0.9 — the geometric wall, and the reason the desk rehashes early.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The chaining bill on both registers — one hash step plus the walk. (a) State the law and price the search on the seven-slot register. (b) Price it on the grown register. (c) Name the worst-case walk on the seven-slot table — the passenger and the chain. (d) Why is the worst case not the average? Say it with the birthday honesty.',
            solution: [
              'Take the law: the chaining search costs 1 + α. That is one step for the hash, plus a walk of expected depth α — the classical average-case bill the register pins for the chain discipline, successful and unsuccessful alike.',
              'So, the seven-slot register: 1 + 15/7 = 1 + 2.14 ≈ 3.14. The honest over-full bill — three-plus steps for an average find on a table holding more than twice as many keys as slots.',
              'Now, the grown register: 1 + 15/31 = 1 + 0.48 ≈ 1.48. One hash step, and on average under half a comparison past it.',
              'Check the worst case. The longest chain on the seven-slot table holds three — Kiran 47187 rides slot 0, third in the chain behind Bhaskar and Chinmay. So the search for Kiran walks three comparisons, and no law of this chapter forbids it.',
              'Hence the honesty of (d). The 3.14 average is an expectation under the uniform-hashing ideal. The worst walk is a fact of the census. That is the birthday honesty again: guarantees on the average, never on the named slot.',
            ],
            answer: '1 + 2.14 ≈ 3.14 on the seven-slot register; 1 + 0.48 ≈ 1.48 on the grown one; the worst case walks the chain of 3 — Kiran, third at slot 0 — and the average never promised otherwise.',
          },
          {
            q: 'The rehash, walked and counted, key by key. The table grows 7 → 31 and every key re-seats by h(k) = k mod 31. (a) Re-seat Anaya 41207, Farid 43952 and Omkar 49751 — show the arithmetic. (b) Give the engine’s after-census. (c) Which collision families survive the growth, and which split? (d) What happens to α — and what does not happen to the longest chain?',
            solution: [
              'Take Anaya: 41207 mod 31. Thirty-one goes 1329 times into 41207 (31 × 1329 = 41199), and the remainder is 8. She re-seats at slot 8, riding alone.',
              'So, Farid: 31 × 1417 = 43927, and 43952 − 43927 = 25 — slot 25, first of a chain. And Omkar: 31 × 1604 = 49724, and 49751 − 49724 = 27 — slot 27, riding alone.',
              'Now, the census: 10 of 31 slots used (4, 5, 6, 8, 15, 16, 25, 26, 27 and 29), 6 lone keys (Kiran at 5, Niraja at 6, Anaya at 8, Mandar at 16, Lalita at 26, Omkar at 27), 4 colliding slots (4, 15, 29 and 25), and the longest chain still 3 — slot 25’s Farid, Gauri and Indrayani.',
              'Check the families. The slot-6 chain rode intact into 25, because their PNRs differ by multiples of 651, which both 7 and 31 divide. Divya and Jayant stayed together at 15, Esha and Harsh at 4, Bhaskar and Chinmay at 29. Anaya and Niraja split — 8 and 6. Kiran left Bhaskar and Chinmay — alone at 5. Omkar left Esha and Harsh — alone at 27.',
              'Hence the register: α fell from 15/7 ≈ 2.14 to 15/31 ≈ 0.48. The average more than halved, while the longest chain kept its length — the birthday honesty in one census.',
            ],
            answer: 'Anaya → 8, Farid → 25 (first of three), Omkar → 27; the census: 10 used, 6 lone, 4 colliding, longest chain still 3 at slot 25; α falls 2.14 → 0.48.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The examination register — all four walks priced on one line. The grown table holds the roster at α = 15/31 ≈ 0.48. (a) Bound an unsuccessful open-addressing search. (b) Read the two engine censuses — linear 2.0, double 1.53 — against that bound. (c) Price a chaining search on the grown register. (d) State the assumption honestly, in one sentence, naming the ideal.',
            solution: [
              'Take the bound first: 1/(1 − α) with α = 15/31. So 1 − α = 16/31, and the bound is 31/16 = 1.9375 ≈ 1.94 probes at most.',
              'So, the censuses against it. Linear probing averaged 2.0 — a touch over the bound — because its one-step walk builds the primary cluster, the 6-run of lesson 7.2, and clustering is exactly what the uniform-hashing assumption forbids. Double hashing averaged 1.53, comfortably under, because the second hash’s step is the closest practical approximation to a uniform walk.',
              'Now, the chain walk on the same register: 1 + α = 1 + 0.48 ≈ 1.48 — one hash step plus a walk of expected depth under half a key.',
              'Check the four bills on one line. 1.94 the bound. 2.0 linear, just over — assumption broken. 1.53 double, under — assumption approximated. 1.48 chaining, by its own law. All four under two probes and a half at the half-full register — that is the O(1) promise in numbers.',
              'Hence the honest sentence: the bound is a promise made to tables whose probe sequences behave like random orderings. Uniform hashing is an assumption. No implementable discipline fully keeps it. And the censuses are the chapter’s measured display of what breaking or approximating it costs.',
            ],
            answer: 'At most 31/16 = 1.9375 ≈ 1.94 (unsuccessful, uniform hashing); linear 2.0 rides just over — clustering breaks the assumption; double 1.53 rides under; chaining 1.48 by its own 1 + α; and the assumption is uniform hashing, named as one.',
            figures: [
              {
                caption:
                  'The cost curve for this solution, drawn end to end: the open-addressing unsuccessful bound 1/(1 − α) climbing from one probe at empty to 2 at half full, 5 at 80% and 10 at 90%, with the working register’s vertical line at α = 0.48 carrying the four bills — the bound 1.94 and double hashing’s 1.53 on the left, linear probing’s 2.0 just over and chaining’s 1.48 on the right — and the dashed chaining line 1 + α riding the gentle slope below it.',
                svg: ds73CostFormulaSvg(),
              },
            ],
          },
          {
            q: 'The amortized ledger, built and summed, rung by rung. A table starts at one seat and doubles whenever an insert finds it full; each growth’s re-seating is charged to the insert that triggered it. (a) List the growth inserts and their bills. (b) Sum the re-seating work alone. (c) Sum everything — inserts and re-seats together. (d) State the growth law, and price the chapter’s witnessed rung on it.',
            solution: [
              'Take the ladder. The one-seat table seats the first insert at cost 1. Insert 2 grows the table to 2 seats — re-seat 1 key, then write; bill 2. Insert 3 grows to 4 — re-seat 2, write; bill 3. Insert 5 grows to 8 — re-seat 4, write; bill 5. Insert 9 grows to 16 — bill 9. Insert 17 grows to 32 — re-seat 16, write; bill 17.',
              'So, the re-seating work alone is the geometric sum 1 + 2 + 4 + 8 + 16 = 31 — one less than the census of 32 the ladder serves.',
              'Now, the total: thirty-two inserts’ own writes plus 31 re-seats = 63 slot-writes for the first thirty-two bookings. That is under 2 × 32, so under two writes an insert on average.',
              'Check the law. Charge each spike to the inserts that caused it, and the average is constant. Most inserts pay 1. The growth inserts pay a census. The geometric ladder keeps the total linear: O(1) amortized, O(n) worst case on the single growth insert — both true at once, because they answer different questions.',
              'Hence the chapter’s rung priced: 7 → 31, fifteen re-seats, once — more than a doubling, since 31 beats 2 × 7 = 14, and prime by the modulus law. And the fifteen bookings that filled the seven-slot register are exactly the inserts the bill is charged across. Every insert stays O(1) on average.',
            ],
            answer: 'Growth inserts 2, 3, 5, 9 and 17 with bills 2, 3, 5, 9 and 17; re-seating work 1 + 2 + 4 + 8 + 16 = 31; total 32 + 31 = 63 writes — under two an insert; the law: O(1) amortized under any constant-factor growth, and the witnessed rung 7 → 31 costs fifteen re-seats, once.',
            figures: [
              {
                caption:
                  'The doubling ladder for this solution, rung by rung: on the left, the rungs — the re-seating at each growth of a doubling table, 1 + 2 + 4 + 8 + 16 = 31 re-seats in all, less than the 32 inserts they serve; on the right, the per-insert bill across the census 1 to 32 — plain inserts at one write each, the growth inserts spiking at 2, 3, 5, 9 and 17, and the amortized line under two writes an insert — with the chapter’s witnessed rung, 7 → 31 at fifteen re-seats, named in the footer.',
                svg: ds73DoublingLadderSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]


export const lesson73: Lesson = {
  id: 'ds-load-factor-arithmetic-rehashing',
  number: '7.3',
  title: 'The Load-Factor Arithmetic and Rehashing',
  concepts: [
          'THE LOAD FACTOR α = n/m — 15/31 ≈ 0.48, the honest half-full register',
          'THE PROBE-COST FORMULA 1/(1 − α) ≈ 1.94 — the witnesses ride the bound',
          'The chaining bill 1 + α — 3.14 over-full, 1.48 grown',
          'REHASHING 7 → 31 — every key re-seated once, the honest slot-25 census',
          'The growth law: the amortized honesty keeps every insert O(1) on average',
  ],
  objectives: [
          'Compute the load factor on both tables: 15/7 ≈ 2.14 and 15/31 ≈ 0.48',
          'Price the unsuccessful search at the bound 1/(1 − α) ≈ 1.94',
          'Walk the rehash: 15 re-seats, the census before and after',
          'Name the honest census: 10 of 31 slots used, the longest chain still 3',
          'Charge the rehash amortized across the inserts that caused it',
  ],
  prerequisites: ['ds-collision-resolution-chaining-probing'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks73a,
    ...blocks73b,
    ...blocks73c,
  ],
}
