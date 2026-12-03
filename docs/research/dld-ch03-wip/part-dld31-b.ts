import type { Block } from '../../../src/data/library/types'

export const blocks31b: Block[] = [
  {
    kind: 'heading',
    text: 'Prime implicants and essential ones',
  },
  {
    kind: 'para',
    text: 'Group reading needs vocabulary precise enough to argue with. A **group** you have met: a legal rectangle of 1s. An **implicant** is any product term that is 1 only where the function is 1 — every legal group is an implicant, and so is any smaller rectangle inside it. A **prime implicant** is an implicant that is not contained in any larger legal group: you cannot grow it without leaving the 1s. Prime implicants are the only candidates for a minimal expression, because any non-prime group is beaten by the bigger group that contains it. On the map, the prime implicants are exactly the maximal rectangles of 1s.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Prime and essential prime implicants',
    text: 'An implicant of F is a product term that implies F. A prime implicant (PI) is an implicant that no larger implicant contains. An essential prime implicant is a prime implicant that covers at least one minterm of F which no other prime implicant covers — a 1 reachable from exactly one maximal rectangle. Every minimal expression must contain all the essential prime implicants; they are forced.',
  },
  {
    kind: 'para',
    text: 'That last sentence is the working procedure of the whole method, so it deserves a second reading. First find *all* the prime implicants — grow every group until it cannot grow. Then look at each 1 and count how many prime implicants reach it. If a 1 is reached by exactly one prime implicant, that implicant is essential and its term goes into the answer, no discussion. Only after the essentials are in place do you have a genuine choice: the remaining 1s may be coverable in several ways of equal cost, and you pick any cheapest completion. The NPTEL lecture notes we banked phrase it exactly this way — find the smallest set of prime implicants that includes all the essential ones — and the tabulation method of seat 3.4 will turn this same sentence into a chart-and-tick algorithm.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why "prime" is the right word',
    text: 'The terminology comes from logic and number theory: a prime implicant cannot be factored into — or covered by — a bigger one, just as a prime number cannot be factored into smaller pieces. And as with primes, the *essential* ones are those that cannot be replaced by any of their colleagues. The map shows both visually: maximal rectangles are prime; rectangles owning a private 1 are essential.',
  },
  {
    kind: 'heading',
    text: 'The cyclic flagship: a map with no essential implicant',
  },
  {
    kind: 'para',
    text: 'Most textbook examples are engineered so that the essential prime implicants already cover everything, and the "procedure" collapses to listing them. Engineering is not always so polite. Our pinned **cyclic flagship** is the function F = \u03a3(0, 1, 2, 5, 6, 7), chosen by the engine precisely because it has *no* essential prime implicant at all. Place the 1s: on the x = 0 row, cells m0, m1 and m2 are 1 (m3 is 0); on the x = 1 row, cells m5, m6 and m7 are 1 (m4 is 0). The two 0s sit diagonally across the middle of the map — m3 top-right area and m4 bottom-left — and that diagonal split is what makes the map *cyclic*.',
  },
  {
    kind: 'para',
    text: 'Enumerate the pairs with the engine, not with hope. The six adjacent pairs inside F are: {0, 1} = x\u2032y\u2032, {0, 2} = x\u2032z\u2032, {1, 5} = y\u2032z, {2, 6} = yz\u2032, {5, 7} = xz and {6, 7} = xy. The engine also answers the quad question honestly: no quad exists inside F — every would-be 2\u00d72 or 1\u00d74 rectangle stumbles on m3 or m4. So the prime implicants are exactly these six pairs. Now count coverage: each of the six 1s — m0, m1, m2, m5, m6, m7 — lies in *exactly two* pairs (the engine census reads 0:2, 1:2, 2:2, 5:2, 6:2, 7:2). No 1 has a private owner, so no prime implicant is essential. The essentials-first procedure has nothing to grip.',
  },
  {
    kind: 'figure',
    caption: 'The cyclic flagship F = \u03a3(0, 1, 2, 5, 6, 7) and its two tied minimum covers. Cover A (blue) groups {0,1}, {2,6}, {5,7} and reads x\u2032y\u2032 + yz\u2032 + xz; cover B (purple) groups {0,2}, {1,5}, {6,7} and reads x\u2032z\u2032 + y\u2032z + xy. Both are 6 literals, both are engine-verified equal to F on all 8 rows.',
    svg: dld31CyclicCoversSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 3. Walk the cyclic flagship end to end',
    steps: [
      'Take the minterm list F = \u03a3(0, 1, 2, 5, 6, 7). Place the 1s on the Gray map: row x = 0 carries m0, m1, m2 (not m3); row x = 1 carries m5, m6, m7 (not m4).',
      'Now, grow every group. Each 1 has exactly two neighbours among the 1s, and every attempt to fold four cells together hits m3 or m4 — so all six maximal groups are pairs: {0,1}, {0,2}, {1,5}, {2,6}, {5,7}, {6,7}.',
      'Check each 1 for a private owner: every 1 appears in exactly two pairs — the engine census says 2 for all six minterms — so there is no essential prime implicant. The map is cyclic.',
      'Choose a cover by hand: cover A takes {0,1} = x\u2032y\u2032, {2,6} = yz\u2032 and {5,7} = xz. Check the union: {0,1} \u222a {2,6} \u222a {5,7} = {0,1,2,5,6,7} — every 1 is covered, exactly once.',
      'Hence F = x\u2032y\u2032 + yz\u2032 + xz, and the engine confirms it equals the minterm list on all 8 input rows. The alternative cover B = x\u2032z\u2032 + y\u2032z + xy is equally valid and equally short.',
    ],
    answer: 'F = x\u2032y\u2032 + yz\u2032 + xz (cover A) or F = x\u2032z\u2032 + y\u2032z + xy (cover B) — both minimal',
  },
  {
    kind: 'para',
    text: 'The honest lesson of the cyclic map is that **the minimum is not unique**. Cover A and cover B both use three product terms and six literals; the engine verified both against the truth table, and neither can be beaten — a two-pair cover leaves at least two 1s uncovered, so three terms is a floor. When a checker or an examiner accepts "any minimal form", this is why. When a circuit must match a *specific* published expression, you need the whole specification, not just the minterm list — a point that returns with force when don\u2019t-care conditions enter in seat 3.4, because there the freedom is even wider.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Cyclic maps are an examination favourite',
    text: 'The GATE Digital Logic paper and every university exam in our banked syllabi love cyclic maps, because they separate students who memorised "essential first" from students who understand it. On a cyclic map, the essentials step returns nothing and the exam wants the tie-breaking judgement. Practise the flagship until you can produce either cover, with its pair census, without notes.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Three traps the flip test catches',
    text: 'Trap one: the illegal shape. Groups must be rectangles of 2\u1d4f cells — an L of three cells or a diagonal pair is never legal, however tempting the drawing looks. Trap two: the odd count. A group of three, five or six cells is never a legal group, because 3, 5 and 6 are not powers of two; six adjacent 1s (a full row of four plus a neighbouring pair, say) must be read as a quad plus a pair, and the two groups may overlap. Trap three — and this one surprises everyone the first time — the answer to "may a cell belong to two groups?" is YES. Overlapping groups are perfectly legal: cover A of the cyclic flagship reuses no cell, but the expansion witness reuses m1 in both of its essential pairs, and bigger maps routinely overlap groups to reach the minimum. The flip test on each group separately is all the law there is.',
  },
  {
    kind: 'heading',
    text: 'A tamer flagship: one essential, then a free choice',
  },
  {
    kind: 'para',
    text: 'Between the tame "essentials cover everything" examples and the fully cyclic flagship sits the most instructive case of all: a map with exactly one essential prime implicant and a genuine choice for the rest. Our second pinned witness is G = \u03a3(1, 3, 4, 5, 7). Its five 1s: m1 and m3 on the top row, m4, m5 and m7 on the bottom. The engine enumerates the pairs: {1,3} = x\u2032z, {1,5} = y\u2032z, {3,7} = yz, {4,5} = xy\u2032 and {5,7} = xz. Again no quad exists — the 1s are too scattered — so the five pairs are the prime implicants.',
  },
  {
    kind: 'para',
    text: 'Now the coverage census differs from the cyclic case in one crucial spot: m4 appears in exactly *one* pair, {4,5}. Its only neighbour among the 1s is m5; no other prime implicant reaches it. So {4,5} = xy\u2032 is an **essential** prime implicant — the term is forced into every minimal expression. The remaining minterms {1, 3, 7} can be closed two ways, both engine-verified: cover P adds {1,3} = x\u2032z and {3,7} = yz, giving G = xy\u2032 + x\u2032z + yz; cover Q adds {1,5} = y\u2032z and {3,7} = yz, giving G = xy\u2032 + y\u2032z + yz. Both cost six literals. The essential term is a fact; the finishing is a choice.',
  },
  {
    kind: 'figure',
    caption: 'The essential-implicant drama on G = \u03a3(1, 3, 4, 5, 7). Minterm m4 (dashed ring) has exactly one neighbouring 1, m5, so the pair {4,5} = xy\u2032 is essential. After it, the remainder {1,3,7} closes either as x\u2032z + yz (cover P) or as y\u2032z + yz (cover Q).',
    svg: dld31EssentialGSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 4. Find the essential, then choose freely',
    steps: [
      'Take G = \u03a3(1, 3, 4, 5, 7) and place the 1s. Enumerate the pairs with the adjacency rule: {1,3}, {1,5}, {3,7}, {4,5}, {5,7} — all engine-pinned.',
      'Count owners per 1: m1 has two ({1,3} and {1,5}), m3 has two ({1,3} and {3,7}), m5 has three, m7 has two — but m4 has exactly one, {4,5}.',
      'So {4,5} = xy\u2032 is essential: it must appear. Cross off its minterms {4,5}; the uncovered remainder is {1,3,7}.',
      'Close the remainder: {1,3} = x\u2032z plus {3,7} = yz covers it (cover P), or {1,5} = y\u2032z plus {3,7} = yz also covers it (cover Q). Check both are within the pinned pair list — they are.',
      'Hence G = xy\u2032 + x\u2032z + yz or G = xy\u2032 + y\u2032z + yz; the engine verifies both equal the minterm list on all 8 rows, at 6 literals each.',
    ],
    answer: 'essential xy\u2032, then either x\u2032z + yz or y\u2032z + yz — two minimal forms',
  },
  {
    kind: 'para',
    text: 'Notice what the two flagships teach together. The cyclic F shows a map where *nothing* is forced; G shows a map where *one thing* is forced and the rest is free. Every map you will ever meet is a mixture of these two situations: some 1s are private property of a single prime implicant, others are contested ground. The procedure — enumerate the prime implicants, mark the private 1s, ship the essentials, then choose the cheapest completion — handles every mixture, and it is worth stating as an algorithm before the seat closes.',
  },
  {
    kind: 'algorithm',
    title: 'Reading a Karnaugh map (the three-variable procedure)',
    lines: [
      { code: 'place: mark a 1 in each cell of Sigma-list, 0 elsewhere', note: 'the map is the truth table folded' },
      { code: 'grow: for every 1, find the maximal rectangle of 1s containing it', note: 'rectangles of 2^k cells only; wraparound counts' },
      { code: 'list: collect the distinct maximal rectangles — the prime implicants', note: 'each is a candidate product term' },
      { code: 'mark: for each 1, count the prime implicants that cover it', note: 'a count of 1 means: private property' },
      { code: 'ship: take every prime implicant that owns a private 1 (essential)', note: 'these terms are forced' },
      { code: 'close: cover the remaining 1s with the fewest extra prime implicants', note: 'ties are real — any cheapest completion ships' },
    ],
    note: 'Literal cost = sum of literal counts of the chosen terms. Fewer, bigger groups always cost less.',
  },
]
