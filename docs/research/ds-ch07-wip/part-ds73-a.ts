import type { Block } from '../../../src/data/library/types'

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
