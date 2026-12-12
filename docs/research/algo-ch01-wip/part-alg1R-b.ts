import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 65 · algorithms ch.1 · seat 1.R ‘Unit 1 Completion Review’  */
/*  part B — the flagship-census SVG builder (DLD slate palette) + the  */
/*  middle third of the lesson blocks: the reasoning and expression    */
/*  bloodlines, the honest trades recap and Illustration 2.             */
/* ------------------------------------------------------------------ */

/* Body figure — the flagship census: one scored panel row per seat —
   the witness, the counted verdict and a green verdict chip. */
function alg1RFlagshipCensusSvg(): string {
  const rows = [
    { seat: '1.1', name: 'The shelf hunt', witness: 'witness: 16 sorted titles, one wanted call number', verdict: 'linear 16 looks vs halving 5 — the ladder 16 → 8 → 4 → 2 → 1', chip: 'PRICED' },
    { seat: '1.2', name: 'The invariant walk', witness: 'witness: the array [47, 33, 91, 28, 55, 12], key by key', verdict: '12 comparisons, 10 shifts — closing at [12, 28, 33, 47, 55, 91]', chip: 'PROVED' },
    { seat: '1.3', name: 'The topper hunt', witness: 'witness: 40 students, five subjects each', verdict: 'the four CT approaches end at Sara, 439 of 500', chip: 'DECOMPOSED' },
    { seat: '1.4', name: 'The film festival', witness: 'witness: 8 films modelled as intervals on a line', verdict: 'earliest-end picks 4 of 8 — the longest-first trap picks 2', chip: 'MODELLED' },
    { seat: '1.5', name: 'The trace table', witness: 'witness: readings [23, 71, 45, 9, 88, 56, 34]', verdict: 'six iterations close at best = 88, position 5', chip: 'TRACED' },
  ]
  let panels = ''
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i]
    const y = 52 + i * 80
    panels += `<rect x="20" y="${y}" width="900" height="70" rx="10" fill="none" stroke="#334155" stroke-width="1.5"/>`
    panels += `<rect x="32" y="${y + 23}" width="44" height="24" rx="6" fill="#2563eb"/>`
    panels += `<text x="54" y="${y + 39}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${r.seat}</text>`
    panels += `<text x="92" y="${y + 26}" font-size="13" font-weight="700" fill="#1e293b">${r.name}</text>`
    panels += `<text x="92" y="${y + 46}" font-size="12" fill="#64748b">${r.witness}</text>`
    panels += `<text x="92" y="${y + 62}" font-size="12" font-weight="700" fill="#d97706">${r.verdict}</text>`
    panels += `<rect x="800" y="${y + 23}" width="108" height="24" rx="12" fill="#059669"/>`
    panels += `<text x="854" y="${y + 39}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${r.chip}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 480" role="img" aria-label="The flagship census as a scored panel: the shelf hunt priced at 16 looks versus 5, the invariant walk proved at 12 comparisons and 10 shifts, the topper hunt decomposed to Sara at 439 of 500, the film festival modelled at 4 of 8 films against the trap’s 2, and the trace table audited to a close of 88 at position 5.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The flagship census — five engine-verified verdicts, one scored panel</text>
    ${panels}
    <text x="470" y="462" text-anchor="middle" font-size="12" fill="#64748b">every verdict engine-verified — the panel re-prices the unit in one look</text>
  </g>
</svg>`
}

export const blocks1Rb: Block[] = [
  {
    kind: 'para',
    text: 'The reasoning bloodline begins where a claim is made and ends where a pretender is broken. Its spine runs invariant → induction → recursion → contradiction → counterexample, walked on live witnesses. The discipline it teaches is the proof census: a proper proof states precisely what is being proven, lists the assumptions taken as true, chains reasoning from assumptions to statement, and closes with the tombstone — proofs are useful only when they are honest, crisp arguments, and reasonable-looking algorithms can easily be incorrect.',
  },
  {
    kind: 'para',
    text: 'The spine’s first link is the insertion walk on [47, 33, 91, 28, 55, 12]. Key by key: after 33 the array reads [33, 47, 91, 28, 55, 12]; inserting 91 moves nothing; after 28 it reads [28, 33, 47, 91, 55, 12]; after 55 it reads [28, 33, 47, 55, 91, 12]; and after 12 it closes at [12, 28, 33, 47, 55, 91]. The engine counts 12 comparisons and 10 element shifts: each while-iteration costs one comparison and one shift together, an insertion that stops interior ends on one failing comparison, and one that falls off the left edge costs neither. The count is the seed of chapter 2’s arithmetic, and chapter 4’s sorting census grows from exactly this walk.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The invariant, and the three steps that prove it',
    text: 'At the start of each iteration of the for loop, the subarray A[1..j−1] consists of the elements originally in A[1..j−1] but in sorted order. Initialization — the one-element subarray is trivially sorted. Maintenance — each iteration sorts the new key into the subarray, preserving the invariant for the next iteration. Termination — the loop ends at j = n+1, so the sorted subarray is the entire array; the invariant plus termination yields correctness.',
  },
  {
    kind: 'para',
    text: 'The second link is induction, and the invariant walk is induction on the iteration count wearing a work uniform: the basis case is initialization, the inductive step is maintenance. Induction also prices the counting itself: the unit’s witness is the sum 1 + 2 + … + 8 = 36, checked at the basis 1 = 1 and closed by the inductive step, which lands the formula at (k+1)(k+2)/2 — the same closed form that prices a worst-case scan of n items. Recursion is induction turned inward: the function calls itself on a smaller instance, and every recursive description needs its decomposition rules and its basis cases — the empty set for permutations and subsets of nothing, a single vertex for the smallest tree or graph, the triangle for the smallest genuine polygon, and the empty string.',
  },
  {
    kind: 'equation',
    latex: '1 + 2 + 3 + \\cdots + 8 = 36 = \\frac{8 \\times 9}{2}',
    note: 'The engine-computed sum witness: the basis 1 = 1 holds, and the inductive step closes the formula at (k+1)(k+2)/2 — the closed form that also prices the worst-case scan of n items.',
  },
  {
    kind: 'para',
    text: 'The third link is contradiction: assume the hypothesis false, derive consequences, and exhibit one consequence that is demonstrably false. Euclid’s proof that the primes are unbounded is the classic — assume finitely many primes p1 through pm, build N as their product, and observe that N + 1 leaves remainder 1 against every listed prime. The licensed conclusion is that N + 1 has a prime factor outside the list — and the unit priced the wording on [2, 3, 5, 7, 11, 13]: N = 30,030, N + 1 = 30,031, and the engine factors 30,031 = 59 × 509. Composite. The careless reading — “so N + 1 is prime” — dies on exactly this witness, which is why the careful wording is the lesson.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The 30031 wording',
    text: 'For the six primes [2, 3, 5, 7, 11, 13], N = 30,030 and N + 1 = 30,031; every remainder against the listed primes is 1, so none of them divides it. The licensed conclusion: 30,031 has a prime factor outside the list. The engine’s factorisation — 30,031 = 59 × 509 — shows the composite case is the norm, and any argument claiming more than “a prime factor outside the list” has overstated Euclid.',
  },
  {
    kind: 'para',
    text: 'The fourth link is the counterexample craft: when a plausible rule claims universality, seek the small decisive instance that breaks it, and draw it. The unit’s witness is the grid-city courier map — depot T1 at (0,0), stops T2(8,0) and T3(16,0) on the top row and B1(4,3), B2(12,3), B3(20,3) on the bottom, road distances block by block. The engine walked all 120 tours: the optimum costs 46 blocks along T1 → T2 → T3 → B3 → B2 → B1 → T1, while the nearest-neighbour rule — always drive to the nearest unvisited stop — costs 58 blocks along T1 → B1 → T2 → B2 → T3 → B3 → T1. The zigzag rides five 7-block diagonals, strands the van at B3 and forces a 23-block return. A rule that looks like thrift and prices like waste: that is what a counterexample is for.',
  },
  {
    kind: 'para',
    text: 'The expression bloodline carries a story from a wish to a running, auditable artefact, in four links. The first is the thinking: decomposition breaks the problem into smaller subproblems, pattern recognition spots similarities among the subproblems and with solved problems, abstraction strips detail to keep only what matters, and algorithm design assembles the ordered steps that solve it. Three preparers and one destination, and the class-topper story paid the toll: four subproblems — read one student’s five marks, total them, keep a running best, compare and update — with the first three repeating per student as the pattern, and the roster abstracted to (name, total) pairs that close at Sara, 439 out of 500.',
  },
  {
    kind: 'para',
    text: 'The second link is the objects shelf: permutations, subsets, trees, graphs, points, polygons, strings and sets — and choosing the object IS the modelling decision, priced before any algorithm is chosen. The film festival modelled its 8 films with (start, end) hours as intervals on a line, where the earliest-end-first rule picked Crimson Tide, Blue Umbrella, Dune Sea and High Tide — 4 of 8 — while the plausible longest-film-first trap managed only Granite Peak and High Tide, 2 films, the 6-hour epic eating the afternoon whole. The exam-clash story modelled 5 students each enrolled in two of four subjects as a graph — subject vertices, one edge per shared student, five edges — and the two triangles that force three exam slots. The courier’s day modelled as a permutation question: 120 orderings at 6 stops, brute-forceable, but already 254,251,200 at 50 stops.',
  },
  {
    kind: 'para',
    text: 'The third link is the writing, and the house pseudocode is the book’s working language. Its grammar: indentation marks block structure; the loop header “for j = 2 to A.length” iterates inclusive of the bound, with downto as the reverse; while and repeat-until are named; x = y = expression is a legal multiple assignment; variables are local to procedures; arrays index as A[i] with dot-attributes as in A.length; parameters are passed by value; return transfers control back; AND and OR short-circuit; and the index honesty stands — the index is not checked against A.length, the caller is responsible. The Cambridge 9618 census rides alongside: identifiers self-documenting, case-sensitive, never starting with a digit; assignment := or the left arrow, never the comparison equals; constants and variables distinct; the data types INTEGER, REAL, CHAR, STRING and BOOLEAN; and the three control structures — sequence, selection (IF-THEN-ELSE, CASE), iteration (while-endwhile, repeat-until, for-to-next).',
  },
  {
    kind: 'algorithm',
    title: 'The running-best hunt, in the house pseudocode',
    lines: [
      { code: 'BEST-OF(R)', note: 'R holds the readings; the hunt returns the largest.' },
      { code: 'best = R[1]', note: 'initialization — the first reading is the best so far.' },
      { code: 'for i = 2 to R.length', note: 'the for header iterates inclusive of the bound.' },
      { code: '    if R[i] > best', note: 'the comparison.' },
      { code: '        best = R[i]', note: 'the update — the two lines the trace table watches.' },
      { code: 'return best', note: 'over the unit’s readings the return is 88.' },
    ],
    note: 'Five lines, the unit’s smallest complete algorithm: the same walk the flowchart draws and the trace table audits — six iterations, two updates, the close at 88, position 5.',
  },
  {
    kind: 'para',
    text: 'The fourth link is the audit. The flowchart census is six symbols: the terminal (rounded rectangle) for start and stop; the process (rectangle) for assignment and computation; input/output as the parallelogram; the decision as a diamond with one flow in and two out; flow lines drawn downward or rightward by convention; and the small circle connector for page breaks. The unit’s discipline was to express ONE algorithm three ways — the maximum hunt in English as “keep the largest seen so far”, in the five-line pseudocode above, and in a flowchart of terminal, loop-decision diamond and update process — and then to run any of the three through the trace table. The trace census: identifiers in the header, one row per iteration, the columns carrying the variable values after the step; the unit’s table ran six iterations over [23, 71, 45, 9, 88, 56, 34], updated twice — at 71 and at 88 — and closed with best = 88 at position 5, with reading, best and i typed INTEGER and the update flag BOOLEAN. The audit is the return edge: the table’s rows are the evidence the invariant proofs marshal.',
  },
  {
    kind: 'heading',
    text: 'The honest trades recap',
  },
  {
    kind: 'para',
    text: 'Every seat paid for something with something else, and a completion review is the place the bills are read aloud, because a trade you cannot name is a trade you will make again by accident. The unit priced four, and the table states them at a glance before the paragraphs argue them:',
  },
  {
    kind: 'table',
    caption: 'The unit’s four honest trades — the plausible rule, the honest answer, and the price each paid',
    head: ['The trade', 'The plausible rule', 'The honest answer', 'The price'],
    rows: [
      ['Scan or halve', 'always halve — it is faster', 'the halving hunt demands a sorted shelf; the linear scan demands nothing', '16 looks vs 5 — on 8 titles, 8 vs 4'],
      ['Nearest neighbour', 'always drive to the nearest unvisited stop', 'the optimum walks the top row first and pays 46 blocks', 'the rule pays 58 — the 23-block return'],
      ['Longest film first', 'book the longest films to fill the day', 'the earliest-end rule keeps every ending early', '2 films vs 4 of 8 — the 6-hour epic eats the day'],
      ['Keep or discard', 'keep every detail, just in case', 'keep only (name, total) pairs — enough to find the topper', 'subject names, roll numbers and seating discarded'],
    ],
  },
  {
    kind: 'para',
    text: 'The first trade is simplicity against the ceiling. The linear scan is the cheaper method to own: no precondition, no maintenance, no order to verify — point it at any shelf and it works. The halving scan buys its 5-look ceiling with a contract: the shelf must be sorted, and the claim must say so, because on an unsorted shelf the discard step can throw away the very title it was asked to find. On the unit’s shelf the census read 16 versus 5; on the half-size shelf, 8 versus 4 — halving the shelf halved the linear bill but cost the halving hunt only one look. Chapter 2 turns that asymmetry into a calculus, chapter 3 names the pattern binary search, and the discipline stands: a claim with a condition carries the condition inside it.',
  },
  {
    kind: 'para',
    text: 'The second trade is greed against proof. Nearest-neighbour is one sentence long and, on the grid city, 12 blocks wrong — 58 paid against a 46-block optimum — because five local thrifts compose into one global disaster, the 23-block return nobody scheduled. The third is the same lesson in a programmer’s costume: the longest-film-first trap books Granite Peak’s 6-hour epic first and strands the festival at 2 films, while the earliest-end-first rule keeps every ending early and closes at 4 of 8. The proof that earliest-end is optimal is chapter 8’s exchange argument, previewed only; until then the honest line is that the rule wins on this instance census — a bet with a good record, not a theorem.',
  },
  {
    kind: 'para',
    text: 'The fourth trade is abstraction’s throwaway list. Modelling the roster discarded subject names, roll numbers and seating, keeping only (name, total) pairs — and the topper question survived the discard, which is the only reason the discard was honest. The trade cuts both ways: keep too little and the question can no longer be asked of the model; keep too much and the model bloats until the algorithm priced against it drowns. The objects shelf is the ledger of what each keep costs — a permutation of 6 stops is walkable at 120 orderings, but 50 stops already mean 254,251,200 — so the courier story priced the object before any algorithm was chosen. The object is the decision, and the abstraction decides the object.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Where the examinations draw from this unit',
    text: 'GATE CSE and UGC NET draw the direct-answer marks from the definition census — the five properties in standing order, problem versus instance, correctness on every instance — and the reasoning census: the loop-invariant three steps, induction’s basis and step, contradiction’s shape, the counterexample discipline. Cambridge 9618 and the IB draw the expression census: the four computational-thinking approaches, the pseudocode conventions — identifiers, the := assignment, the data types, the three control structures — the six flowchart symbols, and trace tables read row by row. This is the one lesson where all of these live on one page, which is why it ends with a ladder.',
  },
  {
    kind: 'figure',
    caption:
      'The flagship census as a scored panel: one row per seat — the shelf hunt priced at 16 looks versus 5, the invariant walk proved at 12 comparisons and 10 shifts, the topper hunt decomposed to Sara at 439 of 500, the film festival modelled at 4 of 8 against the trap’s 2, and the trace table audited to a close of 88 at position 5.',
    svg: alg1RFlagshipCensusSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. The census priced',
    steps: [
      'Take the five flagship verdicts as claims to be re-priced in one pass, with every tool from every seat available.',
      'So, price the shelf hunt: the linear worst case is 16 looks, and the halving ladder $16 \\to 8 \\to 4 \\to 2 \\to 1$ costs at most 5 — with the sortedness condition carried inside the claim.',
      'Now, price the invariant walk: the engine counted 12 comparisons and 10 shifts over [47, 33, 91, 28, 55, 12], and the three-step discipline is what makes the final order [12, 28, 33, 47, 55, 91] a theorem rather than an observation.',
      'Check the topper hunt and the festival together: the four CT approaches carry 40 students to Sara at 439 out of 500, and the earliest-end rule carries 8 films to 4 picks while the trap manages 2.',
      'Hence the census closes: the trace table’s six iterations end at best = 88, position 5 — five engine-verified verdicts, each affordable in one line, which is what knowing a subject means.',
    ],
    answer:
      'Priced: 16 looks vs 5 · 12 comparisons and 10 shifts · Sara 439 out of 500 · 4 of 8 films against 2 · best = 88 at position 5.',
  },
]
