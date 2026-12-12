import type { Block } from '../../../src/data/library/types'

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
