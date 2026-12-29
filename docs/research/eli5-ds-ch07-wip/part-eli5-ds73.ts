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
    text: 'Lesson 7.2 closed with the collision disciplines priced by measurement: chaining on the seven-slot table walking its chains of three, linear probing on the thirty-one-slot table averaging 2.0 probes with the 6-cluster named as its disease, double hashing averaging 1.53 with the second hash spreading the walk. Every one of those numbers was counted — the engine seated the roster, hop by hop, and read the census back. But a census is not a law. A table whose cost is known only by measurement is a table whose cost arrives as a surprise, and a railway cannot budget on surprises. This lesson is where the chapter keeps its deepest promise: the numbers of the last lesson are not accidents of this roster. They are instances of arithmetic — one small division that predicts them all, a bound that caps them, and a growth move that resets the whole register when the fill runs high. The one-probe promise of the chapter’s opening now gets its price tag, and the tag is honest: it names what it assumes.',
  },
  {
    kind: 'para',
    text: 'The plan runs in five stops. First the load factor α — the one number, n over m, that measures how full the table is, with the honest readings of both of our registers: 15/7 ≈ 2.14, over-full, on the seven-slot table, and 15/31 ≈ 0.48, just under half, on the grown table. Second the probe-cost formula — open addressing’s unsuccessful search priced at 1/(1 − α), derived honestly with its assumption named as an assumption, and the two censuses of lesson 7.2 read against the bound. Third the chaining bill, 1 + α, priced on both registers — 3.14 before the growth, 1.48 after. Fourth rehashing itself: the table grown 7 → 31, every key re-seated by the same division hash, walked key by key, and the after-census read with the birthday honesty it demands. Fifth the growth law — the amortized argument that charges the O(n) rehash across the inserts that caused it, and the doubling ladder that keeps every insert O(1) on average. The examination thread is the α arithmetic throughout: given n and m, the expected probes — the standing GATE family this lesson drills cold.',
  },
  {
    kind: 'para',
    text: 'Set the standing state before any arithmetic begins. The roster is the fifteen PNRs of the Amba Valley Railway, Anaya 41207 through Omkar 49751, each passenger named for their booking. Lesson 7.1 seated them by the division method h(k) = k mod 7, and the census has stood since: slots 0, 2 and 6 hold chains of three — Bhaskar, Chinmay and Kiran on slot 0; Esha, Harsh and Omkar on slot 2; Farid, Gauri and Indrayani on slot 6 — slots 3 and 5 hold the pairs Divya with Jayant and Anaya with Niraja, and slots 1 and 4 hold the lone keys Mandar and Lalita: five of seven slots collide. Lesson 7.2 then grew the substrate to thirty-one slots for the probing disciplines — the refusal demanded it, since fifteen keys cannot live in seven cells — and the engine’s censuses there, linear probing’s 2.0 with the 6-cluster and double hashing’s 1.53, are the witnesses this lesson will read against the law. Nothing here invents a number: every census was computed in the earlier seats, and the arithmetic of this lesson predicts what they measured.',
  },

  { kind: 'heading', text: 'The load factor — the table’s density gauge' },

  {
    kind: 'para',
    text: 'Every cost law in this chapter is written in one variable, and the variable is a single division. The load factor α of a hash table with m slots holding n keys is α = n/m: the average number of keys per slot. That is the whole definition, and it deserves a slow reading. If the fifteen-passenger roster sits in a thirty-one-slot table, each slot answers for 15/31 ≈ 0.48 keys on average — not quite half a key a slot, the honest half-full register. If the same roster crowds the seven-slot table, each slot answers for 15/7 ≈ 2.14 keys — more than two keys a slot, a register that is over-full in the strict sense that there are more keys than slots. The load factor is a density: it says nothing about which key sits where, and everything about how hard the average slot is working. Under the uniform-hashing ideal of lesson 7.1 — each key equally likely to land in any slot, independently of the others — the expected length of the chain hanging off a given slot is exactly α, and that is the bridge from density to search cost: both disciplines’ bills will come out as functions of α and of nothing else.',
  },
  {
    kind: 'formula',
    name: 'The load factor',
    latex: '\\alpha = \\dfrac{n}{m}',
    note: 'n keys seated in m slots — the average number of keys a slot answers for; every search-cost law in the chapter is written in this one number.',
  },
  {
    kind: 'para',
    text: 'Why thirty-one slots, and why is the honest reading 0.48 rather than exactly one half? Because the modulus law of lesson 7.1 still stands: the division method wants a prime, and not a power of two nor its next-door neighbour, since a power-of-two modulus keeps only the low bits of the key and the PNR’s leading digits would vanish from the slot. A thirty-slot table would seat the roster at exactly α = 0.5 — but 30 is composite and sits right beside 32, a power of two, and the good-modulus honesty skips it; 31 is prime, honest under division, and seats the same fifteen keys at 15/31 ≈ 0.48. The chapter’s witnesses were chosen once, in lesson 7.1, and this lesson inherits them: seven slots for the over-full chain register, thirty-one for the grown one, and no third modulus appears. The half-full language is honest arithmetic, not a rounding — 0.48 is what fifteen keys in thirty-one prime slots actually weigh.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE LOAD FACTOR — the register’s density, one division',
    text: 'α = n/m, where n is the number of keys stored and m the number of slots. Read it as keys per slot. Three readings, three honest registers: the seven-slot table at 15/7 ≈ 2.14 is over-full — more keys than slots, a state only chaining can tolerate, since a chain may be as long as it pleases while a cell holds exactly one key; the grown table at 15/31 ≈ 0.48 is the chapter’s working register, just under half full; and any open-addressed table demands α under 1 on principle — lesson 7.2’s refusal witnessed it, the table filling at the seventh insert and the eighth probing forever. Under the uniform-hashing ideal the expected chain length at any slot is α, which is the bridge from density to cost.',
  },
  {
    kind: 'figure',
    caption: 'The α plate: the grown thirty-one-slot table with its fifteen occupied cells marked — the open-addressing census, one key a cell — six one-probe keys named at their seats; the fill meter prices n = 15 over m = 31 at α = 15/31 ≈ 0.48; the two search bills of the next sections are previewed as pills, and the seven-slot over-full register stands in the contrast strip with the refusal named.',
    svg: ds73LoadFactorSvg(),
  },
  {
    kind: 'para',
    text: 'Read the plate in three passes, because each pass is one of the lesson’s claims. First the cells: fifteen of thirty-one are occupied, and under open addressing that occupancy is the load factor drawn literally — every cell holds one key at most, so the fraction of filled cells is exactly n/m, and the drawing and the division agree by construction. Six keys are named, each a one-probe passenger of the double-hashing census — Esha at 4, Kiran at 5, Anaya at 8, Divya at 15, Farid at 25, Omkar at 27 — and the nine unnamed occupied cells hold the rest of the roster; which discipline seated them matters not at all to α, which is the point. Second the meter: fifteen keys fill 15/31 of the bar, and the number 0.48 is that fraction read as a decimal — the density, nothing more mystical. Third the pills and the strip: the two bills previewed there — chaining at 1 + α ≈ 1.48, open addressing at 1/(1 − α) ≈ 1.94 — are the laws of the next two stops, and the seven-slot strip is the register those laws refuse: over-full, tolerated by chains alone.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'load factor', def: 'α = n/m — the average number of keys a slot answers for; the density gauge every search bill in the chapter is written in terms of, and the examination register’s favourite one-step division.' },
      { term: 'over-full register', def: 'a table with α above 1 — more keys than slots. Chaining tolerates it, since a chain may be as long as it pleases; open addressing cannot live there at all, and lesson 7.2’s refusal witnessed the eighth insert probing forever.' },
      { term: 'the half-full register', def: 'this chapter’s working register: fifteen keys in thirty-one slots, α = 15/31 ≈ 0.48 — just under one key per two slots, and priced under two probes a walk by both disciplines’ laws.' },
      { term: 'the uniform-hashing ideal', def: 'the assumption that a key’s probe sequence is equally likely to be any ordering of the m slots — open addressing’s share of lesson 7.1’s simple uniform hashing; named as an assumption, kept by no implementable discipline, approximated best by double hashing.' },
      { term: 'the refusal', def: 'open addressing’s survival demand α under 1: with every cell holding at most one key, a full table has nowhere left to probe — the fifteen keys into seven slots fill the table at the seventh insert, and the eighth never lands.' },
      { term: 'rehash', def: 'the growth move: allocate the bigger table, keep the same division hash under the new modulus, re-seat every key once — O(n), fifteen re-seats on this roster — and retire the old table.' },
      { term: 'the amortized reading', def: 'the cost view that prices a sequence rather than a single operation — the total divided by the count; the reading under which the doubling table’s inserts stay O(1) on average despite their occasional census-sized spikes.' },
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. The load factor, computed on both registers',
    steps: [
      'Take the seven-slot register first: n = 15 keys — the full PNR roster, Anaya 41207 through Omkar 49751 — and m = 7 slots, the division table whose census lesson 7.1 pinned.',
      'So, divide: α = n/m = 15/7 = 2.1428… ≈ 2.14 — each slot answers for just over two keys, and the census agrees in the mean: three slots hold chains of three, two hold pairs, two hold lone keys, and the average of that census is exactly the 2.14 the division prints.',
      'Now, the grown register: the same n = 15 keys, m = 31 slots — α = 15/31 = 0.4838… ≈ 0.48, just under one key per two slots: the honest half-full register the rest of the chapter prices.',
      'Check the discipline tolerance: chaining lives on both — chains may be as long as they like, and the 2.14 register’s chains of three are the standing proof; open addressing lives only on the second — its cells hold one key each, so n no more than m is survival and α under 1 is the demand, the refusal of lesson 7.2 witnessed at the eighth insert.',
      'Hence the one-line summary the desk keeps on the wall: the load factor is the table’s density, and density decides the bill — 2.14 buys a 3.14-deep average walk on the chains (the third stop prices it), 0.48 buys walks under two probes.',
    ],
    answer: 'α = 15/7 ≈ 2.14 on the seven-slot register — over-full, chaining’s country alone; α = 15/31 ≈ 0.48 on the grown register — the honest half-full working table both disciplines can live on.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One number prices the whole chapter — the exchange rate',
    text: 'Here is the structural fact that makes α worth a lesson of its own. Every search cost in this chapter — chaining successful, chaining unsuccessful, open addressing unsuccessful, open-addressed insert — is a function of α alone, and of nothing else. Not of the roster’s names, not of the PNRs’ digits, not of which slots happened to collide: given n and m, the bills are decided before a single key is hashed. That is why the examination register loves the arithmetic — given n and m, compute the expected probes is a standing family precisely because it has a one-step answer — and it is why the implementer’s only lever is growth policy: the bills cannot be argued with, but α can be changed, and at fixed n the only way to change α is to grow m. The rehash of this lesson’s second half is that lever, pulled once, at a cost this lesson will price honestly.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Three α misreads, named before they cost marks',
    text: 'First, α is n/m — keys per slot — never m/n: the seven-slot register’s α is 15/7 ≈ 2.14, not 7/15; an inverted reading calls the over-full register two-thirds empty and misses the refusal entirely. Second, α is not a collision probability: at α = 0.48 the grown table still collided all over — lesson 7.2’s probe walks began at homes that were taken — because the birthday arithmetic of lesson 7.1 promises collisions at far lower densities than half; α counts keys per slot, never the chance of a clash. Third, α under 1 promises nothing about any individual search: it is an average, the guarantees ride the uniform-hashing assumption and speak in expectation, and the longest chain on the grown register will prove, in this lesson’s own census, to be exactly as long as it was before the growth. The honest slogan: α decides the average, never the walk.',
  },
  {
    kind: 'para',
    text: 'The gauge is set and the misreads are fenced. What remains is the law the gauge feeds. If the average chain holds α keys, what does a search cost? The two disciplines answer with two formulas — 1/(1 − α) for the probe walk, 1 + α for the chain walk — and both answers keep the chapter’s honesty: the derivation names its assumption before it counts, and the witnesses of lesson 7.2 are read against the bound rather than swallowed by it. The probe walk comes first.',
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
    text: 'State the claim before deriving it, and state its terms with care. In an open-addressed table with load factor α under 1, under the uniform-hashing assumption, an unsuccessful search — the walk that looks for a key the table does not hold and stops at the first empty cell — examines at most 1/(1 − α) slots on average. At the chapter’s working register, α = 15/31 ≈ 0.48, that is 1/(1 − 0.48) ≈ 1.94 probes: under two probes for a search that fails. The number deserves suspicion, and the suspicion is the lesson. The 1.94 is not a fact about our roster; it is a fact about an idealized table — one whose probe sequences behave like random orderings of the slots — and the honest derivation shows exactly where the idealism enters. Name the assumption now, once, plainly: uniform hashing says each key’s probe sequence is equally likely to be any of the orderings of the m slots. No implementable discipline achieves it — linear probing has one step and builds clusters, double hashing comes closest — and the formula’s honest use is as a bound that the real censuses are read against, never as a cap they are promised to fit under.',
  },
  {
    kind: 'equation',
    latex: '\\text{probes}_{\\text{unsuccessful}} \\;\\le\\; \\frac{1}{1-\\alpha}',
    note: 'open addressing under uniform hashing — at the working register α = 15/31 the bound prices a failing search at 31/16 = 1.9375 ≈ 1.94 probes.',
  },
  {
    kind: 'derivation',
    title: 'Why 1/(1 − α) — the geometric sketch, with the idealism on the label',
    statement: 'An unsuccessful search probes cells until it finds an empty one. Price the walk probe by probe under the uniform-hashing assumption, and keep every overcount honest.',
    steps: [
      {
        label: 'The first probe is certain',
        formula: '1',
        explanation: 'Every search, successful or not, makes the first probe: the hash is computed and its cell read. The bill opens at exactly 1, always.',
      },
      {
        label: 'The second probe fires with probability α',
        formula: '1 \\cdot \\alpha',
        explanation: 'The first cell is occupied with probability n/m = α — with fifteen keys in thirty-one slots, just under half — and only an occupied cell forces the walk onward. So the expected second probe costs α.',
      },
      {
        label: 'Each further probe costs at most another α',
        formula: '1 \\cdot \\alpha \\cdot \\alpha \\cdot \\;\\cdots',
        explanation: 'After j occupied cells, the next probe fires with probability (n − j)/(m − j), and each of these shrinking fractions is at most n/m = α. Bounding every step by α is where the estimate becomes an overcount — the bound form of the law is the honesty, not a slip.',
      },
      {
        label: 'Sum the geometric series',
        formula: '1 + \\alpha + \\alpha^{2} + \\cdots \\;=\\; \\frac{1}{1-\\alpha}',
        explanation: 'The probe count is at most the geometric sum with ratio α, and a geometric series sums to 1/(1 − α). The walk is priced by its ratio, and the ratio is the density.',
      },
      {
        label: 'Read it at the register',
        formula: '\\frac{1}{1-\\frac{15}{31}} = \\frac{31}{16} = 1.9375',
        explanation: 'At α = 15/31 the bound is 31/16 = 1.9375 ≈ 1.94 — the working register’s failing search, priced under two probes.',
      },
    ],
    result: 'An unsuccessful open-addressed search examines at most 1/(1 − α) slots on average under uniform hashing — at the chapter’s register, $\\frac{31}{16} = 1.9375 \\approx 1.94$ probes.',
  },
  {
    kind: 'para',
    text: 'Now read the bound against the two censuses the engine already measured — this is where the honesty pays its keep. Double hashing averaged 1.53 probes on the fifteen inserts: comfortably under the 1.94 bound, exactly as it should be, because the second hash’s step is the closest practical approximation to uniform hashing the chapter has met. Linear probing averaged 2.0 — a touch over the bound — and the overage is not mathematics broken but an assumption broken: linear probing’s single step builds the primary cluster, the 6-run of consecutive occupied cells that lesson 7.2 named, and inside a cluster the walk’s next cell is more likely to be occupied than α says. The assumption of an unbiased walk is precisely what clustering violates, and the violation prices itself at roughly a quarter of a probe on this register. So the bound is a promise made to tables that keep the assumption, and the witnesses are the display case: a discipline that approximates the assumption rides under, a discipline that breaks it pays a small premium over. That is the honest reading of every number in the comparison, and it is why the chapter carries linear probing with a caution label rather than a verdict.',
  },
  {
    kind: 'table',
    caption: 'The bound against the witnesses — all on the grown table at α = 15/31 ≈ 0.48',
    head: ['The walk', 'The bill', 'Against the bound 1.94', 'The honest reading'],
    rows: [
      ['open addressing, unsuccessful — the bound', 'at most 1/(1 − α) = 31/16 ≈ 1.94', 'the bound itself', 'under uniform hashing — an assumption, named as one'],
      ['linear probing — the engine census', '2.0 probes on average', 'just over, by 0.06', 'clustering breaks the assumption — the 6-run is the premium'],
      ['double hashing — the engine census', '1.53 probes on average', 'well under, by 0.41', 'the second hash’s step approximates uniform hashing'],
      ['chaining — the next section’s law', '1 + α ≈ 1.48', 'a different discipline, its own law', 'the chain walk, not the probe walk'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 2. The bound computed at three fill points',
    steps: [
      'Take the working register and keep it as a fraction: α = 15/31, so 1 − α = 16/31, and the bound is 1/(16/31) = 31/16 = 1.9375 ≈ 1.94 probes for a failing search.',
      'So, at half full — the theory’s idealized register, α = 0.5 — the same division gives 1/(1 − 0.5) = 1/0.5 = 2 probes: the classic half-full bill, and the reason half-full tables are the textbook’s favourite exhibit.',
      'Now, push the fill and watch the shape: at α = 0.8 the bound is 1/0.2 = 5 probes; at α = 0.9 it is 1/0.1 = 10 — the bill has quintupled from half full while the table gained less than half again its fill.',
      'Check the limit honestly: the bound is a geometric sum, 1 + α + α² + ⋯, flat and friendly while α is small and walling upward as α climbs to 1 — where it divides by zero, which is the refusal itself in arithmetic form: a completely full open-addressed table has no empty cell at which a failing search could stop.',
      'Hence the desk’s rule, stated without magic: rehash while the register is comfortable. The chapter’s rung lands at 0.48, where the bound is under two probes, and no table of this book is ever allowed near 0.9, where the bill is ten.',
    ],
    answer: '31/16 = 1.9375 ≈ 1.94 at α = 0.48; 2 at α = 0.5; 5 at α = 0.8; 10 at α = 0.9 — the geometric wall: the fuller the table, the steeper the bill, and the refusal at α = 1 is a division by zero.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE PROBE-COST LAW — 1/(1 − α), with its assumption on the label',
    text: 'Under uniform hashing — each key’s probe sequence equally likely to be any ordering of the slots — an unsuccessful open-addressed search at load factor α under 1 examines at most 1/(1 − α) slots on average, and so does an insert, which is a failing search followed by one write. The bound is written in α alone: at the chapter’s register it prices both walks at 31/16 = 1.9375 ≈ 1.94 probes. Two honest footnotes ride the law. First, the assumption is an idealization: no implementable discipline is truly uniform, and linear probing’s census (2.0, just over) against double hashing’s (1.53, well under) is the chapter’s measured display of what breaking or keeping the assumption costs. Second, the successful-search version of the law carries a gentler logarithmic form — its derivation belongs to the Algorithms book’s register, cross-referenced at this lesson’s close and never re-derived here.',
  },
  {
    kind: 'para',
    text: 'The shape of the formula deserves one more look, because it is the reason this lesson exists at all. Between α = 0.48 and α = 0.9 the bound multiplies by more than five — from 1.94 to 10 — while the table has not even doubled its fill. The bill is not proportional to the crowd; it is proportional to the crowd’s squeeze on the empty cells, and the last empty tenth of a table is the most expensive real estate in the structure. That asymmetry is the whole argument for rehashing early: the desk does not wait for the table to fill, it waits for the bound to climb — and the bound climbs gently at half full and violently near full. Before the rehash itself, one more law must be priced, and it behaves quite differently: the chain walk’s bill grows gently, linearly, and can even live where α passes 1. That is the chaining formula, and it is the plainest arithmetic in the chapter.',
  },

  { kind: 'heading', text: 'The chaining bill — 1 + α on both registers' },

  {
    kind: 'para',
    text: 'Chaining’s walk is a chain walk, and the price is correspondingly plain. To find a key, the search computes the hash — one step, the division itself — and then walks the chain at the hashed slot, comparing keys as it goes. Under the uniform-hashing ideal the chain at any slot holds α keys in expectation, so the unsuccessful search — which must walk the whole chain to its end before concluding the key is absent — examines α expected keys plus the one hash step: the bill 1 + α. The successful search carries the same classical form: the law prices it at 1 + α as well, one step for the hash and a walk averaged over the chain’s depth, and one honest footnote belongs beside the equality — with keys inserted at the chain’s head, the tight average-case walk works out to about half the expected chain, so the 1 + α the register pins is the coarse classical statement, deliberately kept because it is the form the examination world expects and the bound the over-full register must pay in the worst honest reading. The chapter prices both walks at 1 + α and keeps the footnote where it can be seen.',
  },
  {
    kind: 'equation',
    latex: '\\text{probes}_{\\text{chaining}} \\;\\approx\\; 1 + \\alpha',
    note: 'the chaining bill, successful and unsuccessful alike in the classical statement — one hash step plus a walk of expected depth α: 3.14 on the seven-slot register, 1.48 on the grown one.',
  },
  {
    kind: 'para',
    text: 'Price it on the over-full register first, because that register is where the formula earns its honesty. With α = 15/7 ≈ 2.14, the chaining bill is 1 + 2.14 ≈ 3.14: three-plus steps for an average find on a table that holds more than twice as many keys as slots. The census said as much before the formula did — three chains of three are real walking distance from an average of 3.14, and the worst walk is worse still: Kiran 47187 rides slot 0 third in his chain, behind Bhaskar and Chinmay, so the unlucky search for Kiran walks the whole chain of three before the find. Nothing about the 3.14 is a failure: chaining tolerates α above 1 precisely because its chains may be as long as they please, and a 3.14 average on an over-full table is the honest bill for the crowding. But the desk reads a 3.14 and asks the implementer’s question: can the number be improved without improving the roster? The formula answers: only through α — and α moves only when m moves.',
  },
  {
    kind: 'para',
    text: 'On the grown register the same law reads 1 + 0.48 ≈ 1.48 — one hash step and, on average, under half a comparison past it. The arithmetic is a straight subtraction of crowding: the walk component fell from 2.14 expected keys to 0.48 expected keys because the seats went from seven to thirty-one while the roster stood still. This is the first glimpse of what the rehash buys, and it deserves a careful phrasing: the 1.48 is the expected bill on a chaining table of thirty-one slots holding the roster — the register this lesson will actually build in its second half, walked key by key, with an honest census of its own. The comparison table below sets the two registers side by side, and the last row of the table is the deepest row: the worst walk. On the seven-slot register the longest chain is 3; on the grown register the engine’s census — computed in the next section, and worth the walk — finds the longest chain still 3. The average fell by more than half; the extreme did not fall at all. Both numbers are honest, and holding them together without flinching is what this chapter means by O(1)-honest.',
  },
  {
    kind: 'table',
    caption: 'The chaining bill on both registers — the law 1 + α, the census, the worst walk',
    head: ['The register', 'α', 'The bill 1 + α', 'The worst walk', 'The honest reading'],
    rows: [
      ['seven slots, fifteen keys', '15/7 ≈ 2.14', '1 + 2.14 ≈ 3.14', 'the chain of 3 — Kiran, third at slot 0', 'over-full and tolerated: chains may grow, and the average pays for the crowding'],
      ['thirty-one slots, fifteen keys', '15/31 ≈ 0.48', '1 + 0.48 ≈ 1.48', 'still a chain of 3 — slot 25, the next section’s census', 'the grown register: the average halves twice over, the extreme keeps its length'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The exchange rate, read in one line — four bills, one variable',
    text: 'Set the chapter’s four walks side by side at the working register and the O(1) promise becomes four numbers on one line: the chaining search 1 + α ≈ 1.48; the open-addressing unsuccessful search and the insert at most 1/(1 − α) ≈ 1.94; the measured double-hashing census 1.53 riding under its bound; the measured linear census 2.0 riding just over. Every number is a function of α and of the discipline’s distance from the uniform-hashing ideal — nothing else enters. On the over-full register the same line reads: chaining 1 + 2.14 ≈ 3.14, tolerated; open addressing refused outright, the bound dividing by a negative number that has no meaning because the table has no empty cells. The implementer’s lever follows immediately: the only variable in every bill is α, the only way to move α at a fixed roster is to grow m, and the only question left is what growth costs. That question is the rehash — and it is answered with a walk, a census and an amortized ledger in the second half of this lesson.',
  },
  {
    kind: 'para',
    text: 'The gauge is priced, the bound is derived with its assumption on the label, and the chain walk has its bill on both registers. What no law in this section can do is change α — the laws describe the register, they do not improve it. The improvement is a move: allocate the bigger table, keep the same division hash under the bigger modulus, and re-seat every key. That move is the rehash; it costs O(n) and it is walked key by key in the next section; and the register it leaves behind — 2.14 fallen to 0.48 — is the one every bill in this chapter has been quietly pricing all along.',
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
    text: 'The move is almost embarrassingly plain to state. Allocate a new table of thirty-one slots; keep the division method; change the modulus from 7 to 31; walk the old table’s chains in order and re-seat every key into the new table by h(k) = k mod 31; retire the old seven-slot array. No key changes, no hash family changes — only the modulus, and therefore only the seats. The cost is honest and linear: one re-seat per key, fifteen re-seats, once — O(n) in the census, with n = 15. The payoff is the whole point: the load factor falls from α = 15/7 ≈ 2.14 to α = 15/31 ≈ 0.48, the chaining bill falls from 3.14 to 1.48, and the open-addressing refusal is lifted — at α under 1, the probing disciplines of lesson 7.2 become legal on this roster, which is exactly why that lesson grew the table before it probed. This section walks the re-seating key by key — the walk law holds for growth as it held for probes — and then reads the after-census with the birthday honesty it demands.',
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
    text: 'Walk one re-seat slowly, because the walk is the whole move. Take Farid, PNR 43952. The old register hashed him to 43952 mod 7 = 6 — the head of slot 6’s chain of three, with Gauri and Indrayani behind him. The new register hashes the same key to 43952 mod 31 = 25: thirty-one goes 1417 times into 43952 with 25 over, since 31 × 1417 = 43927 and 43952 − 43927 = 25. One division, one append: Farid re-seats at slot 25, first of the new chain there. Gauri follows — 44603 mod 31 = 25 again, because 31 × 1438 = 44578 and the remainder is 25 — and then Indrayani — 45905 mod 31 = 25 a third time, since 31 × 1480 = 45880 with 25 over. The entire chain that shared slot 6 under modulus 7 shares slot 25 under modulus 31, and that is not luck, as the arithmetic below will show: their PNRs differ by multiples of a number that both moduli divide. Every one of the fifteen re-seats is exactly this walk — one division, one append — and the ledger below prints all of them.',
  },
  {
    kind: 'table',
    caption: 'The re-seating ledger — every key walked from its mod-7 seat to its mod-31 seat',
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
    caption: 'The rehash: the seven-slot register with its three chains of three, two pairs and two lone keys (α = 15/7 ≈ 2.14) grown into the thirty-one-slot register (α = 15/31 ≈ 0.48) by re-seating every key under k mod 31 — ten slots used, six lone keys, four colliding, and slot 25’s chain of three riding intact — the growth arrow naming the move: fifteen re-seats, once, O(n).',
    svg: ds73RehashSvg(),
  },
  {
    kind: 'para',
    text: 'Count the grown table once the dust settles — the engine’s honest census, and the lesson’s most counter-intuitive number. Ten of the thirty-one slots are used: 4, 5, 6, 8, 15, 16, 25, 26, 27 and 29. Six keys ride alone — Kiran at 5, Niraja at 6, Anaya at 8, Mandar at 16, Lalita at 26 and Omkar at 27. Four slots collide — Esha with Harsh at 4, Divya with Jayant at 15, Farid, Gauri and Indrayani at 25, Bhaskar with Chinmay at 29. And the longest chain is still 3: slot 25’s chain of three rode the growth intact. The average fell from 2.14 keys a slot to 0.48; the longest chain did not fall at all. Both facts are honest, and together they are the birthday honesty of lesson 7.1 spoken in censuses — the load factor’s promise is an expectation, each slot answers for 0.48 keys on average, and no individual slot ever signed the contract. The partnerships moved without asking permission, too: Anaya and Niraja shared slot 5 for the whole seven-slot era and now sit apart at 8 and 6; Bhaskar and Chinmay shared slot 0 and still share 29; Kiran left them and rides alone at 5; Omkar left Esha and Harsh and rides alone at 27.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'THE FATED PAIRS — why some collisions ride the growth intact',
    text: 'The survivors are not luck; they are divisibility. Two keys collide under a modulus m exactly when m divides their difference. Bhaskar and Chinmay differ by 42189 − 41538 = 651 — and 651 = 93 × 7 = 21 × 31, a multiple of both the old modulus and the new: the pair that shared slot 0 was fated to share slot 29. Divya and Jayant differ by 3906 = 6 × 651, Esha and Harsh by 1953 = 3 × 651 — also multiples of both moduli, also fated. And the slot-6 chain — Farid, Gauri and Indrayani — differs pairwise by 651 and 1302 = 2 × 651: the whole chain of three was destined to ride together into slot 25. What split, split for the same reason: Kiran differs from Bhaskar by 5649, which is 807 × 7 but not a multiple of 31 — thirty-one goes in 182 times with 7 over — so the partnership the modulus 7 forced, the modulus 31 dissolves. The rehash is not a reshuffle; it is the same arithmetic under a stricter modulus, and the census it prints was decided the day the PNRs were issued.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The after-census, verified like an examiner',
    steps: [
      'Take the ledger row by row and count the used seats: the distinct new seats are 4, 5, 6, 8, 15, 16, 25, 26, 27 and 29 — ten of thirty-one slots used, twenty-one empty.',
      'So, count the lone keys: Kiran at 5, Niraja at 6, Anaya at 8, Mandar at 16, Lalita at 26 and Omkar at 27 — six slots hold exactly one key each.',
      'Now, count the collisions: slot 4 holds Esha and Harsh, slot 15 holds Divya and Jayant, slot 29 holds Bhaskar and Chinmay, and slot 25 holds Farid, Gauri and Indrayani — four colliding slots.',
      'Check the extreme: the longest chain is slot 25’s three — the same length as the old register’s longest, though the average fell from 2.14 to 0.48; the birthday honesty stands, because the guarantee was always about the average and never about a named slot.',
      'Hence the census the engine prints: 10 of 31 used, 6 lone, 4 colliding, longest chain 3 — at α = 15/31 ≈ 0.48 the bills read 1 + 0.48 ≈ 1.48 on the chains and at most 1/(1 − 0.48) ≈ 1.94 on the probes.',
    ],
    answer: '10 of 31 slots used · 6 lone keys · 4 colliding slots · the longest chain still 3, at slot 25 — the average fell 2.14 → 0.48, and the longest chain kept its length.',
  },
  {
    kind: 'para',
    text: 'The desk’s ledger after the move reads like a promotion notice. The chaining bill fell from 1 + 2.14 ≈ 3.14 to 1 + 0.48 ≈ 1.48 — the average find now costs one hash step and under half a comparison past it. The open-addressing disciplines, refused on the seven-slot register at α = 2.14, are now legal and priced: an unsuccessful search or an insert costs at most 1/(1 − 0.48) ≈ 1.94 probes under uniform hashing, and lesson 7.2’s measured censuses on this very table — linear probing’s 2.0, double hashing’s 1.53 — are the witnesses riding that bound. One O(n) move bought every future search a cheaper register, and the only question left is whether the move itself breaks the one-probe promise — whether a table that must occasionally spend a whole census on growing can still honestly be called O(1). That question is the growth law, and it closes the lesson.',
  },

  { kind: 'heading', text: 'The growth law — the amortized honesty' },

  {
    kind: 'para',
    text: 'Here is the fear, stated plainly so it can be answered plainly. A rehash is O(n): fifteen re-seats on this roster, and at railway scale a re-seating is not fifteen divisions but a whole night’s census. If the desk rehashed on every insert, the structure would be O(n) per insert and the one-probe promise a fraud. The salvation is that a sane growth policy makes the rehash rare, and the arithmetic of its rarity is the last law of the chapter. Grow the table by a constant factor — doubling is the classic rule — and after a rehash at census n the table must fill to roughly twice that census before the next rehash is owed: about n more inserts must arrive, each paying its own constant seat, before the O(n) bill comes due again. Charge the rehash’s n re-seats across the n inserts that accumulated since the last growth, and the bill is n/n = O(1) an insert. The average cost of an insert stays constant even though the occasional insert carries a census-sized spike — the same honesty the heap’s bottom-up build wore in chapter 6, where the whole list was repaired once in a linear pass rather than per arrival.',
  },
  {
    kind: 'para',
    text: 'The complexity contract of chapter 1 has a name for this reading, and the name deserves its sentence. An amortized bound prices a sequence, not an operation: instead of asking what one insert costs, it asks what n inserts cost together, and divides. The worst single insert on a doubling table costs O(n) — the one that triggers the rehash — but the amortized cost, the total divided by the count, is O(1). Both statements are true at once, and neither rescues the other: the honest answer to how much an insert costs is O(n) worst case, O(1) amortized, and the sentence that holds both is the honesty this chapter trades in. The examination register cares about the phrasing, because the multiple-choice family loves to set the worst case and the amortized bound against each other as if one of them must be false — they are both true, they answer different questions, and the question being asked is the first thing to read.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE GROWTH LAW — O(1) amortized, the doubling ladder underneath',
    text: 'If the table grows by a constant factor — doubling, classically — then the total re-seating work across a whole ladder of growths is a geometric sum, and a geometric sum stays smaller than the census it serves: growing from one seat to thirty-two costs 1 + 2 + 4 + 8 + 16 = 31 re-seats in all, less than the 32 inserts they accompanied. Charge the ladder to the inserts and the amortized bill is under two writes an insert — O(1) — though the single growth-triggering insert pays the spike. The chapter’s witnessed rung is bigger than a doubling and honest about it: 7 → 31, fifteen re-seats, once — more than double the seating, since 31 beats 2 × 7 = 14, and prime besides, per the modulus law. Any constant factor at or above two keeps the ladder geometric and the amortized bill constant; the exact factor is policy, the arithmetic is the law.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. The amortized ladder, walked on a small table',
    steps: [
      'Take a table that starts at one seat and doubles whenever an insert finds it full, with each growth’s re-seating charged to the insert that triggered it.',
      'So, the spike census: the first insert seats at cost 1; the second pays 2 — re-seat the one key into the two-seat table, then write; the third pays 3 — re-seat two into four seats, then write; the fifth pays 5 — re-seat four into eight; the ninth pays 9 — re-seat eight into sixteen; the seventeenth pays 17 — re-seat sixteen into thirty-two.',
      'Now, sum the re-seating work alone: 1 + 2 + 4 + 8 + 16 = 31 re-seats across the whole climb from one seat to thirty-two — the geometric ladder, one less than the census it serves, since 32 − 1 = 31.',
      'Check the total: thirty-two inserts, each with its own write, plus 31 re-seats = 63 slot-writes for the first thirty-two bookings — and 63 is under 2 × 32, so the average sits under two writes an insert.',
      'Hence the law read honestly: most inserts cost one write, the rare growth insert costs a spike, and the average across the ladder is constant — O(1) amortized, the promise kept by charging the bill where it was caused.',
    ],
    answer: 'The ladder: spikes of 2, 3, 5, 9 and 17 at the growth inserts; re-seating work 1 + 2 + 4 + 8 + 16 = 31; total 32 + 31 = 63 writes for 32 inserts — under two a booking, O(1) on average.',
  },
  {
    kind: 'para',
    text: 'The chapter’s promise can now be read in full, and it is more honest than the slogan. A hash table finds a stored key in O(1) expected probes — not by magic, but because the search bills are functions of α alone, because the growth policy holds α in a comfortable band, and because the rehash that does the holding is amortized away. The costs, named: the unsuccessful probe walk at most 1/(1 − α) ≈ 1.94 at the working register; the chain walk 1 + α, 3.14 over-full and 1.48 grown; the rehash O(n), fifteen re-seats, once; the insert O(1) amortized under the doubling ladder. The worst cases stand unhushed beside them: the longest chain is still 3 on the grown register, a cluster still formed under linear probing, and a table run to α = 0.9 would bill ten probes a failing search. This is the O(1)-honest chapter’s ledger — every average named with its assumption, every spike named with its cause. The shelf keeps its division of labour to the end: the Database Management Systems book carries the disk-scale indexes this register hands off to, the Algorithms book owns the hash families’ deeper analysis, and the review lesson that closes the unit re-runs every witness on one plate.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE GATE S4 LENS — the α arithmetic, drilled cold',
    text: 'The standing family is one line: given n and m, compute the expected probes. Its three formulas and their traps. α = n/m — never m/n, the inverted reading is the favourite distractor. The open-addressing unsuccessful bound 1/(1 − α) — at 15/31, work it as a fraction, 31/16 = 1.9375 ≈ 1.94, because the decimal 0.48 alone invites slips. The chaining bill 1 + α — 3.14 on the over-full register, 1.48 on the grown one. The second-order traps: read the discipline before the formula, since chaining tolerates α above 1 and open addressing refuses it; read the assumption before the bound, since 1/(1 − α) is a uniform-hashing promise and a census just over it — linear probing’s 2.0 — is a broken assumption, not a broken theorem; and read the search type, since failing walks and finding walks are priced differently. The register also loves the census question: after a rehash, count the used slots, the lone keys and the colliding slots straight from the keys’ moduli — one-step arithmetic, and this lesson’s own ledger is the template.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The desk’s grown table seats the fifteen-PNR roster into thirty-one slots. What is the load factor α, and what does it count?',
        options: [
          'α = 31/15 ≈ 2.07 — the slots each key may claim, the table’s spare-capacity gauge',
          'α = 15/31 ≈ 0.48 — the fraction of slots that collide, since ten of the thirty-one slots are used and four of them hold more than one key',
          'α = 15/31 ≈ 0.48 — the average number of keys per slot: under uniform hashing the expected chain length, and the one number every search bill in the chapter is written in terms of',
          'α = 15 × 31 = 465 — the total pairwise comparisons the birthday arithmetic promises among the roster',
          'α = 31 − 15 = 16 — the empty slots, the room the table has left before the refusal',
        ],
        answer: 2,
        explain:
          'The load factor is n/m — keys per slot: 15 keys over 31 slots is 15/31 ≈ 0.48, the average number of keys a slot answers for, and under uniform hashing the expected chain length at any slot — the variable every cost law of this chapter is written in. Option 2. Option 0 inverts the division: 31/15 would be slots per key, and the chapter never prices anything in that coin. Option 1 has the right number and the wrong definition — the fraction of slots that collide is not α; ten slots are used and only four collide, and neither 10/31 nor 4/31 is 0.48; α counts keys per slot, not colliding slots. Option 3 multiplies where the law divides: a pair count is not a density, and no bill in the chapter is a product of the roster and the modulus. Option 4 counts the empty seats — a capacity fact, not a density, and it moves the wrong way when keys arrive.',
      },
      {
        q: 'Open addressing, uniform hashing assumed, the grown register at α = 15/31 ≈ 0.48. What is the expected number of probes in an unsuccessful search?',
        options: [
          'at most 1/(1 − α) = 31/16 = 1.9375 ≈ 1.94 — the first probe always, then a geometric tail of retries at roughly α each',
          'exactly 1 — the hash computes the slot in one arithmetic step, so every search is one probe',
          'at most 1 + α ≈ 1.48 — the chaining bill, which caps every discipline’s walk',
          'at most α ≈ 0.48 — the search costs the load factor itself, a fraction of a probe on average',
          'at most m − n = 16 — the worst case, the number of empty slots the search might have to visit',
        ],
        answer: 0,
        explain:
          'Under uniform hashing the failing search pays 1 for the first probe, then a retry with probability about α, then about α² for the third, and the geometric sum is 1/(1 − α): at α = 15/31 that is 31/16 = 1.9375 ≈ 1.94 — option 0. Option 1 forgets the collision: the hash computes a home, not a seat, and an occupied home forces the walk onward. Option 2 quotes the chaining law at the probe discipline — 1 + α is the chain walk’s bill, and it never capped a probe walk in this chapter. Option 4 caps the walk at the empty-cell count — that is a worst-case visit bound, not the expectation the theorem prices, and the bound speaks in averages under its assumption. Option 3 is not even a legal bill — a search cannot cost a fraction of a probe, since the first probe is always paid in full.',
      },
      {
        q: 'The engine’s censuses on the grown table: linear probing averages 2.0 probes, double hashing 1.53, and the bound reads 1/(1 − α) ≈ 1.94 at α = 0.48. Which reading is honest?',
        options: [
          'linear’s 2.0 proves the bound false — a census above the theorem means the mathematics failed',
          'the bound is a hard per-search cap: no search on this table may ever exceed 1.94 probes',
          'double hashing’s 1.53 shows the bound is loose for every discipline — all censuses ride well under it',
          'the bound holds under the uniform-hashing assumption; linear probing’s clustering breaks the assumption and its 2.0 rides just over 1.94, while double hashing approximates the assumption and rides under at 1.53 — the guarantees are averages, not per-key promises',
          'the averages 2.0 and 1.53 are worst cases — every linear search walks 2 probes and every double search 1.53',
        ],
        answer: 3,
        explain:
          'The bound is a theorem about an idealized table — probe sequences like random orderings — and it prices the expectation, not each walk: 1.94 at this register. Linear probing is not uniform: its one-step walk builds the primary cluster, the 6-run of lesson 7.2, and clustering biases the walk toward occupied cells, so the measured 2.0 rides just over the bound — the assumption is broken, not the mathematics. Double hashing’s second hash spreads the walk, approximates uniformity, and its 1.53 rides comfortably under — option 3. Option 0 has it exactly backwards: a violated assumption prices a premium, and 2.0 against 1.94 is the premium measured, not a refutation. Option 1 turns an average into a cap — the theorem never promised any single search its bound, and the census Omkar walked at 5 probes in lesson 7.2 already sat far above 1.94. Option 2 overclaims the looseness: linear’s 2.0 is over, not under, which is the whole point of the comparison. Option 4 turns averages into worst cases — a census of 2.0 means the fifteen inserts averaged 2.0, and Omkar’s 5-probe walk was real.',
      },
      {
        q: 'The table is rehashed 7 → 31: every key re-seated by the same division hash, h(k) = k mod 31. Which census does the engine print for the grown table?',
        options: [
          '10 of 31 slots used, 6 lone keys, 4 colliding slots, and the longest chain still 3 — slot 25 holds Farid, Gauri and Indrayani, the old slot-6 chain intact: the average falls to 0.48, the longest chain need not fall',
          'all 15 slots hold exactly one key each — the growth evens the hash out, and collisions vanish at α = 0.48',
          '15 of 31 slots used and no two keys share a seat — uniform spreading is what a bigger modulus buys',
          'the longest chain falls from 3 to 1 — a bigger table shortens every chain, the average and the extreme together',
          '7 of 31 slots used — the same seven slots as before, merely re-indexed, the census unchanged by the modulus',
        ],
        answer: 0,
        explain:
          'The re-seating ledger sums exactly as option 0 says: ten seats used (4, 5, 6, 8, 15, 16, 25, 26, 27, 29), six lone keys, four colliding slots, and slot 25 still holding a chain of three — Farid, Gauri and Indrayani differ pairwise by multiples of 651, which both 7 and 31 divide, so the old slot-6 chain was fated to ride intact. The average fell 2.14 → 0.48; the longest chain kept its length — the birthday honesty in one census. Option 1 dreams of a perfect spread: fifteen keys into thirty-one slots still promise collisions by the birthday arithmetic, and four slots collide here. Option 2 counts the open-addressed table — a probing discipline seats each key in its own cell — but this rehash re-seats by the direct division hash, and chains form; 10, not 15, slots are used. Option 3 claims the extreme follows the average — the census’s whole point is that it does not: slot 25 kept all three keys. Option 4 imagines the modulus re-indexes the same seats — no key keeps its seat when the modulus changes, and ten seats are used, not seven.',
      },
      {
        q: 'The rehash is an O(n) move — fifteen re-seats, once. Why does the desk not fear the bill when it books passengers all day?',
        options: [
          'the rehash is free — the same division hash is reused, and reuse costs nothing',
          'the rehash is O(1) — only the table’s size register changes; the keys never move',
          'the next search pays the bill — the faster searches that follow reimburse the rehash, and the desk evens out over reads',
          'the desk rehashes on every insert — a small rehash each time keeps every individual bill tiny',
          'the rehash is charged across the inserts that caused it — grow by a constant factor and the census must roughly double before the next rehash is owed, so the geometric ladder 1 + 2 + 4 + ⋯ stays under the inserts themselves and every insert remains O(1) on average',
        ],
        answer: 4,
        explain:
          'The amortized reading is the answer. Under constant-factor growth — doubling, classically — a rehash at census n is followed by about n more inserts before the next rehash is owed, so charging the n re-seats across those inserts prices each at O(1): the ladder 1 + 2 + 4 + 8 + 16 = 31 re-seats serves 32 inserts, and the total 63 writes stays under two an insert — option 4. Option 0 confuses hash reuse with free movement — the divisions are cheap, but fifteen keys are still re-seated, and the census is the bill. Option 1 denies the movement outright — every key moves to a new seat; the size register is the cheapest line of the whole move. Option 2 charges the wrong customer — searches reimburse nothing in the accounting; the inserts that caused the growth pay, and only they. Option 3 inverts the policy — rehashing on every insert is precisely the O(n)-per-insert fraud the growth law exists to avoid; the rarity of the rehash is what saves it.',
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
            q: 'The α arithmetic, cold. (a) Compute the load factor of the seven-slot register (n = 15, m = 7) and of the grown register (n = 15, m = 31). (b) Which disciplines tolerate each register, and why? (c) A thirty-slot table would seat the same roster at exactly half full — why does the desk still pick 31?',
            solution: [
              'Take the definition first: α = n/m, keys per slot — the average number of keys a slot answers for, and nothing else.',
              'So, the seven-slot register: α = 15/7 = 2.1428… ≈ 2.14 — over-full, more keys than slots.',
              'Now, the grown register: α = 15/31 = 0.4838… ≈ 0.48 — the honest half-full register, just under one key per two slots.',
              'Check the tolerances: chaining rides both — its chains may be as long as they please, and the 2.14 register’s chains of three are the standing proof; open addressing rides only the second, since its cells hold one key each, so α under 1 is a survival demand — the refusal of lesson 7.2, the table full at the seventh insert and the eighth probing forever.',
              'Hence the prime honesty of (c): a thirty-slot table would read α = 15/30 = 0.5 exactly, but 30 is composite and sits right beside 32, a power of two, and the good-modulus law of lesson 7.1 sends the division method to primes instead — 31 seats the roster at 0.48 and keeps the division honest.',
            ],
            answer: 'α = 15/7 ≈ 2.14 (chaining only — over-full) and α = 15/31 ≈ 0.48 (both disciplines); the desk skips the exact half of 15/30 = 0.5 because 30 is a power-of-two neighbour, and 31 is the honest prime.',
          },
          {
            q: 'The bound at three fill points. (a) At the working register α = 15/31, compute 1/(1 − α) exactly and approximately. (b) At half full. (c) At ninety percent full — and state the one-line lesson the three numbers teach the desk.',
            solution: [
              'Take the working register as a fraction, not a decimal: α = 15/31, so 1 − α = 16/31, and the bound is 1/(16/31) = 31/16 = 1.9375 ≈ 1.94 probes for a failing search.',
              'So, at half full, α = 0.5: the complement is 0.5, and the bound is 1/0.5 = 2 probes — the classic half-full bill.',
              'Now, at ninety percent, α = 0.9: the complement is 0.1, and the bound is 1/0.1 = 10 probes — five times the half-full bill on a table not even twice as full.',
              'Check the shape across the three readings: 1.94, 2 and 10 sit on a curve that walls upward as α climbs to 1 — the bill is priced by the squeeze on the empty cells, not by the size of the crowd.',
              'Hence the lesson: rehash while the register is comfortable — the chapter’s rung lands at 0.48, where the bound is under two probes, and no honest desk lets a table near 0.9, where the bill is ten.',
            ],
            answer: '31/16 = 1.9375 ≈ 1.94 at α = 0.48; 2 at α = 0.5; 10 at α = 0.9 — the geometric wall, and the reason the desk rehashes early.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The chaining bill on both registers. (a) State the law and price the search on the seven-slot register. (b) Price it on the grown register. (c) Name the worst-case walk on the seven-slot table — the passenger and the chain. (d) Why is the worst case not the average?',
            solution: [
              'Take the law: the chaining search costs 1 + α — one step for the hash plus a walk of expected depth α, the classical average-case bill the register pins for the chain discipline, successful and unsuccessful alike.',
              'So, the seven-slot register: 1 + 15/7 = 1 + 2.14 ≈ 3.14 — the honest over-full bill, three-plus steps for an average find on a table holding more than twice as many keys as slots.',
              'Now, the grown register: 1 + 15/31 = 1 + 0.48 ≈ 1.48 — one hash step and, on average, under half a comparison past it.',
              'Check the worst case: the longest chain on the seven-slot table holds three — Kiran 47187 rides slot 0, third in the chain behind Bhaskar and Chinmay — so the search for Kiran walks three comparisons, and no law of this chapter forbids it.',
              'Hence the honesty of (d): the 3.14 average is an expectation under the uniform-hashing ideal, and the worst walk is a fact of the census — the birthday honesty again, guarantees on the average, never on the named slot.',
            ],
            answer: '1 + 2.14 ≈ 3.14 on the seven-slot register; 1 + 0.48 ≈ 1.48 on the grown one; the worst case walks the chain of 3 — Kiran, third at slot 0 — and the average never promised otherwise.',
          },
          {
            q: 'The rehash, walked and counted. The table grows 7 → 31 and every key re-seats by h(k) = k mod 31. (a) Re-seat Anaya 41207, Farid 43952 and Omkar 49751 — show the arithmetic. (b) Give the engine’s after-census. (c) Which collision families survive the growth, and which split? (d) What happens to α?',
            solution: [
              'Take Anaya: 41207 mod 31 — thirty-one goes 1329 times into 41207 (31 × 1329 = 41199), and the remainder is 8 — she re-seats at slot 8, riding alone.',
              'So, Farid: 31 × 1417 = 43927, and 43952 − 43927 = 25 — slot 25, first of a chain; and Omkar: 31 × 1604 = 49724, and 49751 − 49724 = 27 — slot 27, riding alone.',
              'Now, the census: 10 of 31 slots used (4, 5, 6, 8, 15, 16, 25, 26, 27 and 29), 6 lone keys (Kiran at 5, Niraja at 6, Anaya at 8, Mandar at 16, Lalita at 26, Omkar at 27), 4 colliding slots (4, 15, 29 and 25), and the longest chain still 3 — slot 25’s Farid, Gauri and Indrayani.',
              'Check the families: the slot-6 chain rode intact into 25, because their PNRs differ by multiples of 651, which both 7 and 31 divide; Divya and Jayant stayed together at 15, Esha and Harsh at 4, Bhaskar and Chinmay at 29; Anaya and Niraja split — 8 and 6; Kiran left Bhaskar and Chinmay — alone at 5; Omkar left Esha and Harsh — alone at 27.',
              'Hence the register: α fell from 15/7 ≈ 2.14 to 15/31 ≈ 0.48 — the average more than halved, while the longest chain kept its length: the birthday honesty in one census.',
            ],
            answer: 'Anaya → 8, Farid → 25 (first of three), Omkar → 27; the census: 10 used, 6 lone, 4 colliding, longest chain still 3 at slot 25; α falls 2.14 → 0.48.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The examination register — all four walks priced. The grown table holds the roster at α = 15/31 ≈ 0.48. (a) Bound an unsuccessful open-addressing search. (b) Read the two engine censuses — linear 2.0, double 1.53 — against that bound. (c) Price a chaining search on the grown register. (d) State the assumption honestly, in one sentence.',
            solution: [
              'Take the bound first: 1/(1 − α) with α = 15/31 — so 1 − α = 16/31, and the bound is 31/16 = 1.9375 ≈ 1.94 probes at most.',
              'So, the censuses against it: linear probing averaged 2.0, a touch over the bound, because its one-step walk builds the primary cluster — the 6-run of lesson 7.2 — and clustering is exactly what the uniform-hashing assumption forbids; double hashing averaged 1.53, comfortably under, because the second hash’s step is the closest practical approximation to a uniform walk.',
              'Now, the chain walk on the same register: 1 + α = 1 + 0.48 ≈ 1.48 — one hash step plus a walk of expected depth under half a key.',
              'Check the four bills on one line: 1.94 the bound, 2.0 linear just over — assumption broken; 1.53 double under — assumption approximated; 1.48 chaining by its own law — all four under two probes and a half at the half-full register, which is the O(1) promise in numbers.',
              'Hence the honest sentence: the bound is a promise made to tables whose probe sequences behave like random orderings — uniform hashing is an assumption, no implementable discipline fully keeps it, and the censuses are the chapter’s measured display of what breaking or approximating it costs.',
            ],
            answer: 'At most 31/16 = 1.9375 ≈ 1.94 (unsuccessful, uniform hashing); linear 2.0 rides just over — clustering breaks the assumption; double 1.53 rides under; chaining 1.48 by its own 1 + α; and the assumption is uniform hashing, named as one.',
            figures: [
              {
                caption:
                  'The cost curve for this solution: the open-addressing unsuccessful bound 1/(1 − α) climbing from one probe at empty to 2 at half full, 5 at 80% and 10 at 90%, with the working register’s vertical line at α = 0.48 carrying the four bills — the bound 1.94 and double hashing’s 1.53 on the left, linear probing’s 2.0 just over and chaining’s 1.48 on the right — and the dashed chaining line 1 + α riding the gentle slope.',
                svg: ds73CostFormulaSvg(),
              },
            ],
          },
          {
            q: 'The amortized ledger, built and summed. A table starts at one seat and doubles whenever an insert finds it full; each growth’s re-seating is charged to the insert that triggered it. (a) List the growth inserts and their bills. (b) Sum the re-seating work alone. (c) Sum everything. (d) State the growth law, and price the chapter’s witnessed rung on it.',
            solution: [
              'Take the ladder: the one-seat table seats the first insert at cost 1; insert 2 grows the table to 2 seats — re-seat 1 key, then write, bill 2; insert 3 grows to 4 — re-seat 2, write, bill 3; insert 5 grows to 8 — re-seat 4, write, bill 5; insert 9 grows to 16 — bill 9; insert 17 grows to 32 — re-seat 16, write, bill 17.',
              'So, the re-seating work alone is the geometric sum 1 + 2 + 4 + 8 + 16 = 31 — one less than the census of 32 the ladder serves.',
              'Now, the total: thirty-two inserts’ own writes plus 31 re-seats = 63 slot-writes for the first thirty-two bookings — under 2 × 32, so under two writes an insert on average.',
              'Check the law: charge each spike to the inserts that caused it and the average is constant — most inserts pay 1, the growth inserts pay a census, and the geometric ladder keeps the total linear: O(1) amortized, O(n) worst case on the single growth insert, both true at once because they answer different questions.',
              'Hence the chapter’s rung priced: 7 → 31, fifteen re-seats, once — more than a doubling, since 31 beats 2 × 7 = 14, and prime by the modulus law — and the fifteen bookings that filled the seven-slot register are exactly the inserts the bill is charged across; every insert stays O(1) on average.',
            ],
            answer: 'Growth inserts 2, 3, 5, 9 and 17 with bills 2, 3, 5, 9 and 17; re-seating work 1 + 2 + 4 + 8 + 16 = 31; total 32 + 31 = 63 writes — under two an insert; the law: O(1) amortized under any constant-factor growth, and the witnessed rung 7 → 31 costs fifteen re-seats, once.',
            figures: [
              {
                caption:
                  'The doubling ladder for this solution: on the left, the rungs — the re-seating at each growth of a doubling table, 1 + 2 + 4 + 8 + 16 = 31 re-seats in all, less than the 32 inserts they serve; on the right, the per-insert bill across the census 1 to 32 — plain inserts at one write, the growth inserts spiking at 2, 3, 5, 9 and 17, and the amortized line under two writes an insert — with the chapter’s witnessed rung, 7 → 31 at fifteen re-seats, named in the footer.',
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
