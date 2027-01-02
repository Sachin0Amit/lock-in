export const blocks21a: Block[] = [
  {
    kind: 'heading',
    text: 'The unit of the calculus: what is one step?',
  },
  {
    kind: 'para',
    text: 'Chapter 1 ended with a promise and a number. The promise: the hand counts we priced there — sixteen looks against five, two laptops racing at $10^9$ and $10^8$ steps per second, an insertion walk closing at twelve comparisons and ten shifts — would grow into a calculus. The number: at $n = 1{,}000{,}000$ the quadratic method costs a trillion steps and the $n \\lg n$ method costs 19,931,569, a factor of 50,171.7 between them. This chapter is the calculus that makes such sentences precise. But a calculus needs a unit before it needs a theorem, and the unit of ours is deceptively plain: **one step**. Before any growth class can be honestly claimed, we must agree what the machine charges for, and what it politely ignores.',
  },
  {
    kind: 'para',
    text: 'The agreement has a name: the **random-access machine**, or RAM model. It is not a photograph of your laptop. It is a contract — an abstraction chosen because it predicts behaviour well while staying simple enough to reason about. The contract has three clauses, and every clause is an honesty decision.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The RAM census (the three-clause contract)',
    text: 'First: the machine executes **one instruction at a time** — no concurrency, no parallel lanes, no work smuggled into a single "instruction". Second: **every instruction takes a constant amount of time** — the same tick for a load as for a division. Third: the honest instruction set covers exactly three families: **arithmetic** (add, subtract, multiply, divide, remainder, floor, ceiling), **data movement** (load, store, copy between any register and any memory address), and **control** (conditional and unconditional branch, subroutine call and return). Running time, under this contract, is simply the **number of primitive operations executed** — we count instructions, never seconds.',
  },
  {
    kind: 'figure',
    caption: 'The RAM machine as three instruction bands over a one-at-a-time lane. The tick to the right is the contract\'s second clause: every instruction, whatever its family, costs the same constant time.',
    svg: alg21RamCensusSvg(),
  },
  {
    kind: 'heading',
    text: 'The honesty band: what the model refuses to see',
  },
  {
    kind: 'para',
    text: 'Each clause of the contract is false of real silicon, and the analysis community knows it. A division on a real processor costs more cycles than an addition. Memory is hierarchical — the word in a register arrives in a nanosecond, the word pulled from DRAM may arrive a hundred times later, and the cache between them changes the price of the "same" load depending on what you touched a moment ago. Compilers reorder, fuse and delete your instructions; the code you wrote is not the code that runs. None of this is hidden. The model is kept because, for the algorithms this book prices, the counts it produces **track the real machines** closely enough to rank methods correctly — and ranking methods correctly is the entire point. When two candidate algorithms differ by a factor of fifty thousand, the difference survives every cache and compiler on earth. The contract is an instrument calibrated for that job.',
  },
  {
    kind: 'para',
    text: 'There is a second, quieter honesty decision inside the phrase "input size". The notion of size depends on the problem being priced: two arrays being multiplied are measured by their dimensions, a polynomial by its degree, a graph by its vertices and edges. The analysis discipline names the size measure before it counts anything, because a running-time claim without a size measure is not a claim at all.',
  },
  {
    kind: 'figure',
    caption: 'The three-case ladder on the six-key witness: the reversed worst case at 15 · 15, our banked witness between at 12 · 10, the already-sorted best case at 5 · 0 — each cell one comparison, the inner-loop sum derived beneath.',
    svg: alg21ThreeCaseLadderSvg(),
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Worst, average, best — and why the usual contract is the worst case',
    text: 'For a fixed size $n$, an algorithm\'s running time varies with the input itself: an already-sorted array and a reversed array are both "size six", and insertion sort prices them very differently. The **best case** is the floor under the friendliest input; the **average case** prices an expectation over some assumed distribution of inputs; the **worst case** bounds the running time from above for *any* input of size $n$. The worst case is the usual contract because it asks for no beliefs about where inputs come from, and because for many algorithms the worst case occurs often in practice. When chapter 4 prices the sorting census, every class quoted there is a worst-case class unless the text says otherwise.',
  },
]

// ---------------------------------------------------------------------------
// seat 21 part part-alg21-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 67 · algorithms ch.2 · seat 2.1 ‘The RAM Model and What     */
/*  We Count’ — part B: the line-by-line cost-table SVG builder (DLD */
/*  slate palette) + the middle third of the lesson blocks (the      */
/*  line-by-line price on the banked witness, the inner-loop sum      */
/*  derived, the three inputs priced, and the cost model census).     */
/* ------------------------------------------------------------------ */

/* Body figure — the line-by-line price drawn: the charged operation
   (comparisons · moves) per key position for the three cases, the
   worst-case inner sum bracketed beneath its column. */
function alg21CostTableSvg(): string {
  const rows = [
    { key: 'j = 2 · key 33', worst: '1 · 1', ours: '1 · 1', best: '1 · 0' },
    { key: 'j = 3 · key 91', worst: '2 · 2', ours: '1 · 0', best: '1 · 0' },
    { key: 'j = 4 · key 28', worst: '3 · 3', ours: '3 · 3', best: '1 · 0' },
    { key: 'j = 5 · key 55', worst: '4 · 4', ours: '2 · 1', best: '1 · 0' },
    { key: 'j = 6 · key 12', worst: '5 · 5', ours: '5 · 5', best: '1 · 0' },
  ]
  let grid = ''
  const xk = 70, xw = 240, xo = 455, xb = 670, xr = 870
  const yh = 96, rh = 30
  const heads = [
    { x: xk, w: xw - xk, label: 'KEY LOOP PASS', color: '#334155' },
    { x: xw, w: xo - xw, label: 'WORST (reversed)', color: '#dc2626' },
    { x: xo, w: xb - xo, label: 'OURS (the witness)', color: '#2563eb' },
    { x: xb, w: xr - xb, label: 'BEST (sorted)', color: '#059669' },
  ]
  for (const h of heads) {
    grid += `<rect x="${h.x}" y="72" width="${h.w}" height="24" fill="#e2e8f0"/>`
    grid += `<text x="${h.x + h.w / 2}" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="${h.color}">${h.label}</text>`
  }
  for (let i = 0; i < rows.length; i++) {
    const y = yh + i * rh
    grid += `<rect x="${xk}" y="${y}" width="${xr - xk}" height="${rh}" fill="#ffffff"/>`
    grid += `<line x1="${xk}" y1="${y + rh}" x2="${xr}" y2="${y + rh}" stroke="#e2e8f0" stroke-width="1"/>`
    grid += `<text x="${xk + 14}" y="${y + 20}" font-size="12.5" fill="#1e293b">${rows[i].key}</text>`
    grid += `<text x="${xw + (xo - xw) / 2}" y="${y + 20}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">${rows[i].worst}</text>`
    grid += `<text x="${xo + (xb - xo) / 2}" y="${y + 20}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">${rows[i].ours}</text>`
    grid += `<text x="${xb + (xr - xb) / 2}" y="${y + 20}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">${rows[i].best}</text>`
  }
  const yt = yh + rows.length * rh
  grid += `<rect x="${xk}" y="${yt}" width="${xr - xk}" height="32" fill="#e2e8f0"/>`
  grid += `<text x="${xk + 14}" y="${yt + 21}" font-size="12.5" font-weight="700" fill="#1e293b">TOTAL (n = 6)</text>`
  grid += `<text x="${xw + (xo - xw) / 2}" y="${yt + 21}" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">15 · 15</text>`
  grid += `<text x="${xo + (xb - xo) / 2}" y="${yt + 21}" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">12 · 10</text>`
  grid += `<text x="${xb + (xr - xb) / 2}" y="${yt + 21}" text-anchor="middle" font-size="13" font-weight="700" fill="#059669">5 · 0</text>`
  const yb = yt + 32
  const bx1 = xw + 16, bx2 = xo - 16
  const bracket =
    `M ${bx1} ${yb} L ${bx1} ${yb + 10} L ${bx2} ${yb + 10} L ${bx2} ${yb}` +
    ` M ${(bx1 + bx2) / 2} ${yb + 10} L ${(bx1 + bx2) / 2} ${yb + 16}`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 400" role="img" aria-label="The line-by-line price of insertion sort on six keys: each cell counts comparisons and moves for one key-loop pass. The worst case, a reversed register, prices its keys at one, two, three, four and five — the bracketed inner sum one plus two plus three plus four plus five equals fifteen comparisons and fifteen moves. Our banked witness register prices between at twelve comparisons and ten moves. The already-sorted best case prices one failing test per key: five comparisons, zero moves." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE LINE-BY-LINE PRICE — comparisons · moves per key pass (n = 6)</text>
  <text x="470" y="50" text-anchor="middle" font-size="12" fill="#64748b">the charged operation, counted where it executes — not in seconds</text>
  <rect x="${xk}" y="72" width="${xr - xk}" height="174" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
  ${grid}
  <path d="${bracket}" fill="none" stroke="#dc2626" stroke-width="1.5"/>
  <text x="${(bx1 + bx2) / 2}" y="${yb + 34}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">1 + 2 + 3 + 4 + 5 = 15</text>
  <text x="${(bx1 + bx2) / 2}" y="${yb + 52}" text-anchor="middle" font-size="12" fill="#64748b">the inner sum: n(n−1)/2 at n = 6</text>
  <text x="${xo + (xb - xo) / 2}" y="${yb + 34}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">ours: 12 · 10</text>
  <text x="${xo + (xb - xo) / 2}" y="${yb + 52}" text-anchor="middle" font-size="12" fill="#64748b">the banked ch.1 witness between</text>
  <text x="${xb + (xr - xb) / 2}" y="${yb + 34}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">best: 5 · 0</text>
  <text x="${xb + (xr - xb) / 2}" y="${yb + 52}" text-anchor="middle" font-size="12" fill="#64748b">one failing test per key</text>
</svg>`
}

export const blocks21b: Block[] = [
  {
    kind: 'heading',
    text: 'The line-by-line price: one table, three cases',
  },
  {
    kind: 'para',
    text: 'A contract is only as good as the receipts it can produce, so produce them. The RAM census said running time is the number of primitive operations executed; the honest way to count those operations is to walk the algorithm line by line, attach a price to each line, and ask how many times that line executes. This is the discipline the insertion walk of chapter 1 was quietly rehearsing when its engine returned twelve comparisons and ten shifts — a number we accepted on trust. Now we audit it, and we audit it three times over, because the trichotomy of the previous section is not three opinions but three prices on three different inputs of the same size.',
  },
  {
    kind: 'para',
    text: 'Here is the walk again, now in the pseudocode conventions of chapter 1, with the cost of each line named beside it. The register holds our banked six keys $[47, 33, 91, 28, 55, 12]$, positions numbered $1$ through $6$, and the sorted run grows left to right exactly as Sara kept it on the library shelf.',
  },
  {
    kind: 'algorithm',
    title: 'The insertion walk, priced line by line',
    lines: [
      { code: 'for j = 2 to n', note: 'the key loop — runs n − 1 = 5 times' },
      { code: '  key = A[j]', note: 'one data-movement tick, once per key' },
      { code: '  i = j − 1', note: 'one data-movement tick, once per key' },
      { code: '  while i > 0 and A[i] > key', note: 'one comparison per test — the charged operation' },
      { code: '    A[i+1] = A[i]', note: 'one element move per test that fails' },
      { code: '    i = i − 1', note: 'one tick per failing test' },
      { code: '  A[i+1] = key', note: 'the key takes its seat — once per key' },
    ],
    note: 'The two fixed opening ticks and the closing seat are three constant-cost lines per key; the whole story lives inside the while line, whose frequency is what the input itself decides.',
  },
  {
    kind: 'para',
    text: 'Read the pricing honestly. Three lines — load the key, set the walker, seat the key — execute exactly once per key pass: fifteen constant ticks in total across the five passes, work the census deliberately looks past because it does not grow with the shape of the input. The while line is the entire ledger. Every execution of its test costs one comparison; every test that finds $A[i] > key$ costs one element move. So the two quantities chapter 1 counted separately — comparisons and shifts — are both priced inside this single line, and the question that decides everything is: **how many times does the while test run?**',
  },
  {
    kind: 'para',
    text: 'The answer has three honest versions. If the register arrives **already sorted**, every key fails its first test — the key is already greater than everything in the run to its left — so each of the five key passes pays exactly one comparison and zero moves. If the register arrives **reversed**, every key walks all the way back to the front: the key at position $j$ must test against every one of the $j - 1$ keys before it, all failing, all shifting. And if the register is **ours** — the banked witness $[47, 33, 91, 28, 55, 12]$ — the truth sits between, key by key, exactly as the ch.1 trace table recorded.',
  },
  {
    kind: 'table',
    caption: 'The charged operation priced per key pass — comparisons · moves, for the reversed worst case, our banked witness, and the sorted best case.',
    head: ['key pass', 'worst (reversed)', 'ours (the witness)', 'best (sorted)'],
    rows: [
      ['j = 2 — key 33', '1 · 1', '1 · 1', '1 · 0'],
      ['j = 3 — key 91', '2 · 2', '1 · 0', '1 · 0'],
      ['j = 4 — key 28', '3 · 3', '3 · 3', '1 · 0'],
      ['j = 5 — key 55', '4 · 4', '2 · 1', '1 · 0'],
      ['j = 6 — key 12', '5 · 5', '5 · 5', '1 · 0'],
      ['total (n = 6)', '15 · 15', '12 · 10', '5 · 0'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The line-by-line price drawn: the worst column brackets to 1 + 2 + 3 + 4 + 5 = 15 — the inner-loop sum; our witness prices between at 12 · 10; the already-sorted best case pays one failing test per key.',
    svg: alg21CostTableSvg(),
  },
  {
    kind: 'para',
    text: 'The worst column deserves its arithmetic, because that column is the one that becomes a theorem in the next lesson. Each of its cells came from one rule: *in the reversed register, the key at position $j$ tests against all $j-1$ keys to its left*. Add the rule across the key passes and the inner sum appears:',
  },
  {
    kind: 'derivation',
    title: 'The inner-loop sum derived',
    statement: 'Price the total number of while-tests in the worst case (a reversed register) on $n$ keys.',
    steps: [
      {
        label: 'The per-key rule',
        formula: 'T(j) = j - 1',
        explanation: 'The key at position $j$ has $j - 1$ keys in the sorted run to its left. Reversed input makes every one of those tests fail — the key shifts past the whole run — so the while line executes $j - 1$ tests for this key.',
      },
      {
        label: 'The sum over keys',
        formula: '1 + 2 + 3 + \\cdots + (n - 1)',
        explanation: 'The key loop runs for $j = 2, 3, \\ldots, n$, so the worst-case total tests pile up as $1 + 2 + \\cdots + (n-1)$ — at $n = 6$ this is the bracketed column: $1 + 2 + 3 + 4 + 5$.',
      },
      {
        label: 'The pairing argument',
        formula: 'n(n-1)/2',
        explanation: 'Pair the outermost terms: $1 + (n-1) = n$, then $2 + (n-2) = n$, and so on — $(n-1)/2$ pairs at $n$ each, which is the classical arithmetic-series verdict $n(n-1)/2$. The same verdict falls out of the school sum $1 + 2 + \\cdots + m = m(m+1)/2$ with $m = n - 1$.',
      },
      {
        label: 'At n = 6',
        formula: '6 \\times 5 / 2 = 15',
        explanation: 'On our register the worst case prices the while line at fifteen tests, each failing, each shifting — fifteen comparisons and fifteen moves, the two columns of the total row in agreement.',
      },
    ],
    result: 'The worst case prices the inner loop at $n(n-1)/2$ — at $n = 6$, the $15 \\cdot 15$ column; the sorted best case prices it at $n - 1$ failing tests with no moves; and the quadratic spine of the first number, $n(n-1)/2$, is what the next lesson will name $\\Theta(n^2)$.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The three inputs priced on one register',
    steps: [
      'Take the same six values $[47, 33, 91, 28, 55, 12]$ and hand them to the walk in three orders: reversed as $[91, 55, 47, 33, 28, 12]$, as our witness, and already sorted as $[12, 28, 33, 47, 55, 91]$.',
      'So, the reversed order makes every key run the full ladder of tests — $1 + 2 + 3 + 4 + 5 = 15$ comparisons and 15 moves — because each arriving key is smaller than the entire run before it.',
      'Now, the sorted order turns every first test into an immediate failure — the arriving key is already greater than its left neighbour — so the five passes pay $1 + 1 + 1 + 1 + 1 = 5$ comparisons and zero moves.',
      'Check our witness against both: its honest census, banked in chapter 1 and re-derived cell by cell above, reads 12 comparisons and 10 moves — between the poles, closer to the worst than to the best, because the two smallest keys 28 and 12 each walked most of the way home.',
      'Hence one register, three prices: $15 \\cdot 15$, $12 \\cdot 10$, $5 \\cdot 0$ — the trichotomy is not philosophy but a table, and any claim about "the" running time must say which of these three contracts it means.',
    ],
  },
  {
    kind: 'para',
    text: 'Notice what the table quietly teaches about the three-case language. The best case is a *floor* under the friendly input — no input of size six can beat five comparisons, because every key must be tested at least once. The worst case is a *ceiling* over every input — no input of size six can cost more than fifteen. The average case, which we will price honestly in the sorting chapter, asks what an input drawn from some assumed distribution costs in expectation. The exam word "worst" is not pessimism; it is the only one of the three that needs no beliefs about where inputs come from, which is precisely why it is the default contract through the rest of the book.',
  },
  {
    kind: 'heading',
    text: 'Input size: priced by the problem, not by the array',
  },
  {
    kind: 'para',
    text: 'Every sentence above leaned on the phrase "size six" without inspecting it, and the inspection matters because **the notion of input size depends on the problem being priced**. Our register is priced by its length, $n = 6$, because the walk\'s work grows with the number of keys. That is the right measure for a sorting problem, but it is not the right measure everywhere. Two matrices being multiplied are priced by their dimensions — a row count against a column count — because the arithmetic lives in the grid, not in a single length. A polynomial is priced by its degree, because the number of terms to handle is what the degree fixes. A graph is priced jointly by its vertices and its edges, $|V|$ and $|E|$, because some algorithms walk nodes and others walk links, and a claim priced on vertices alone can be dishonest about a graph that hides all its work in edges.',
  },
  {
    kind: 'table',
    caption: 'The input-size census — the honest size measure per problem family, with the question each measure answers.',
    head: ['problem family', 'the size measure', 'the question the measure answers'],
    rows: [
      ['sorting or searching a register', 'the length n of the register', 'how many keys does the method touch as the register grows?'],
      ['multiplying two matrices', 'their dimensions', 'how many scalar products does the grid force?'],
      ['evaluating a polynomial', 'its degree', 'how many terms ride along as the degree climbs?'],
      ['walking a graph', 'the vertices |V| and the edges |E|', 'does the method grow with the nodes or with the links — or both?'],
    ],
  },
  {
    kind: 'para',
    text: 'The census is not pedantry; it is the pre-condition for every claim in the chapter. When chapter 1 priced the two laptops, the prices were honest only because the size was named first — $n = 10{,}000$ and then $n = 1{,}000{,}000$, both registers priced by length, both methods quoted on the same measure. A running-time claim without a size measure is not a claim at all: it cannot be checked, and worse, it can quietly smuggle in a different problem\'s notion of size. The discipline for the rest of the book is therefore mechanical and short: **name the input, name its size measure, then count.** The counting that follows — fifteen, twelve, five — is only meaningful once the "six" underneath it has been declared.',
  },
  {
    kind: 'heading',
    text: 'The cost model: count frequencies, not seconds',
  },
  {
    kind: 'para',
    text: 'Pricing line by line raises a practical question an engineer meets on the first real program: the walk has seven lines, several ticks happen a handful of times, and the ledger is tedious. The working remedy is not to abandon counting but to *choose what to count*. A **cost model** names a small family of charged operations and counts only their frequencies: this walk charges **compares and moves**; a matrix product might charge **multiply–adds**; a search structure might charge **array accesses**. The choice is honest when the charged family captures the bulk of the running time — when the lines not counted are few, constant, or cheap beside the ones that are.',
  },
  {
    kind: 'para',
    text: 'The frame comes with a two-part discipline that will carry every analysis in this book. The total running time of a program is determined by two primary factors: **the cost of executing each statement** — a property of the machine and compiler, which the RAM census has already flattened into "one tick" — and **the frequency of execution of each statement** — a property of the program and its input, which is where all real analysis lives. Some frequencies are fixed by the code alone: the counter in a tally loop is set exactly once, and the guard in a triple hunt over $n$ values executes exactly $n(n-1)(n-2)/6$ times, the number of ways to pick three different positions. Other frequencies the input itself decides: the increment inside that guard fires as many times as the data actually satisfies it — between none and all.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The triple hunt on our register',
    steps: [
      'Take the register $[12, 28, 33, 47, 55, 60, 75, 91]$ — eight values — and the question: how many triples of distinct entries sum to exactly 100?',
      'So, the honest first price is not the answer but the *guard frequency*: three nested walks over the positions price the if-test at $8 \\times 7 \\times 6 / 6 = 56$ executions, whatever the register holds.',
      'Now, ask how many of the 56 tests succeed: that frequency belongs to the data, not the code — on one register the answer could be zero, on another every triple could clear the bar, so the increment line is honestly priced only as "between none and all fifty-six" until the register is named.',
      'Check the shape of the ledger: the once-per-run lines and the 56-test guard are the story; the leading term of the work is the guard itself, and the whole hunt is honestly summarised as work proportional to the number of triples — about $n^3/6$ guards on $n$ values.',
      'Hence the cost-model census in one line: *name the charged operation, count its frequency, and let the leading term carry the story* — the exact discipline the next lesson will formalise into classes.',
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why a good cost model is simple',
    text: 'A cost model is a promise about what the analysis will look at, and the promise has to be kept hundreds of times in this book — so it is built small. Charge the operation the algorithm is *about* (compares for a sort, accesses for a search, multiply–adds for a matrix product) and ignore the bookkeeping ticks around it. The discipline is honest because the ignored lines are constant in number; it is useful because the charged frequency is exactly the quantity that grows with the input. When two methods disagree by a factor of fifty thousand — the two-laptops gap of chapter 1, priced exactly at $1{,}000{,}000{,}000{,}000$ against $19{,}931{,}569$ steps — the disagreement lives entirely in the leading term, and no amount of constant-tick accounting can rescue the losing method. That is the whole justification for the model: **the leading term is the story**.',
  },
  {
    kind: 'para',
    text: 'The step is now defined, priced, and audited: one tick under the RAM census, counted where it executes, summed into a line-by-line ledger, and summarised by a cost model that keeps only the growing part. What the ledger still lacks is a *language* — fifteen and twelve and five are numbers, but "about $n^2$, eventually, up to a constant" is a claim, and claims need definitions. The next lesson gives the calculus its three symbols: the upper bound $O$, the lower bound $\\Omega$, and the tight sandwich $\\Theta$ that this lesson\'s worst column — $n(n-1)/2$, fifteen at six — is already reaching for.',
  },
]

// ---------------------------------------------------------------------------
// seat 21 part part-alg21-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 67 · algorithms ch.2 · seat 2.1 ‘The RAM Model and What     */
/*  We Count’ — part C: the sorted-lane SVG builder (DLD slate        */
/*  palette) + the last third of the lesson blocks (the close and     */
/*  the exam lens, the terms census, the pinned quiz, and the         */
/*  thirteen exercises with their solution figures).                    */
/* ------------------------------------------------------------------ */

/* Solution figure — the inner sum strip: the reversed register's per-key
   test counts drawn as a staircase of cells, the pairing bracket beneath,
   closing at 15 comparisons · 15 moves. */
function alg21InnerSumStripSvg(): string {
  let rows = ''
  const counts = [1, 2, 3, 4, 5]
  const keys = ['55', '47', '33', '28', '12']
  for (let i = 0; i < counts.length; i++) {
    const y = 78 + i * 34
    rows += `<text x="60" y="${y + 19}" font-size="12" font-weight="700" fill="#1e293b">key ${keys[i]}</text>`
    for (let k = 0; k < counts[i]; k++) {
      rows += `<rect x="${150 + k * 30}" y="${y}" width="26" height="24" rx="4" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.2"/>`
    }
    rows += `<text x="${150 + counts[i] * 30 + 12}" y="${y + 19}" font-size="12.5" font-weight="700" fill="#dc2626">${counts[i]} · ${counts[i]}</text>`
  }
  const y5 = 78 + 5 * 34
  const bx = 150 + 5 * 30
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 380" role="img" aria-label="The inner sum strip for the reversed register: the arriving keys 55, 47, 33, 28 and 12 pay one, two, three, four and five tests, each failing test costing one comparison and one move. The pairing bracket beneath sums the staircase: one plus five makes six, two plus four makes six, and the middle three stands alone — two sixes and a three give fifteen comparisons and fifteen moves, the inner sum n times n minus one over two." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE INNER SUM STRIP — the reversed register, test by test (n = 6)</text>
  <text x="470" y="48" text-anchor="middle" font-size="12" fill="#64748b">each cell one comparison and one move — the pairing bracket closes the staircase</text>
  ${rows}
  <path d="M 150 ${y5 - 6} L 150 ${y5 + 6} L ${bx - 4} ${y5 + 6} L ${bx - 4} ${y5 - 6}" fill="none" stroke="#dc2626" stroke-width="1.5"/>
  <text x="${(150 + bx) / 2}" y="${y5 + 30}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">total 15 comparisons · 15 moves</text>
  <text x="470" y="${y5 + 56}" text-anchor="middle" font-size="12" fill="#64748b">the pairing argument: 1 + 5 = 6 and 2 + 4 = 6, the middle 3 alone — two sixes and a three give 15,</text>
  <text x="470" y="${y5 + 74}" text-anchor="middle" font-size="12" fill="#64748b">the inner sum n(n−1)/2 in its closed form</text>
</svg>`
}

/* Solution figure — the two lanes: the already-sorted register paying
   one failing test per key, against the reversed register paying the
   full inner ladder, cell by cell. */
function alg21SortedLaneSvg(): string {
  const bestKeys = ['28', '33', '47', '55', '91']
  const worstKeys = ['55', '47', '33', '28', '12']
  const worstCost = ['1 · 1', '2 · 2', '3 · 3', '4 · 4', '5 · 5']
  let bestCells = ''
  for (let i = 0; i < bestKeys.length; i++) {
    const x = 168 + i * 118
    bestCells += `<rect x="${x}" y="96" width="104" height="58" rx="8" fill="#ffffff" stroke="#059669" stroke-width="1.5"/>`
    bestCells += `<text x="${x + 52}" y="116" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">key ${bestKeys[i]}</text>`
    bestCells += `<text x="${x + 52}" y="138" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">1 · 0</text>`
  }
  let worstCells = ''
  for (let i = 0; i < worstKeys.length; i++) {
    const x = 168 + i * 118
    worstCells += `<rect x="${x}" y="216" width="104" height="58" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.5"/>`
    worstCells += `<text x="${x + 52}" y="236" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">key ${worstKeys[i]}</text>`
    worstCells += `<text x="${x + 52}" y="258" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">${worstCost[i]}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 360" role="img" aria-label="The two lanes of the trichotomy on six keys. The already-sorted lane: each arriving key tests once against its smaller left neighbour, fails immediately, and seats — one comparison and zero moves per key, five comparisons and zero moves in total. The reversed lane: each arriving key walks the full ladder of tests — one, two, three, four, five comparisons with a move for every failing test — fifteen comparisons and fifteen moves in total. Both registers are size six; the input, not the size, sets the price." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE TWO LANES — already-sorted against reversed (n = 6)</text>
  <text x="470" y="46" text-anchor="middle" font-size="12" fill="#64748b">every cell: comparisons · moves for that key pass</text>
  <text x="76" y="112" font-size="12" font-weight="700" fill="#059669">SORTED</text>
  <text x="76" y="127" font-size="12" font-weight="700" fill="#059669">LANE</text>
  <text x="76" y="146" font-size="11" fill="#64748b">every first</text>
  <text x="76" y="160" font-size="11" fill="#64748b">test fails</text>
  ${bestCells}
  <rect x="762" y="96" width="128" height="58" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="826" y="120" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">total 5 · 0</text>
  <text x="826" y="140" text-anchor="middle" font-size="11.5" fill="#64748b">the floor</text>
  <text x="76" y="232" font-size="12" font-weight="700" fill="#dc2626">REVERSED</text>
  <text x="76" y="247" font-size="12" font-weight="700" fill="#dc2626">LANE</text>
  <text x="76" y="266" font-size="11" fill="#64748b">every key runs</text>
  <text x="76" y="280" font-size="11" fill="#64748b">the full ladder</text>
  ${worstCells}
  <rect x="762" y="216" width="128" height="58" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>
  <text x="826" y="240" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">total 15 · 15</text>
  <text x="826" y="260" text-anchor="middle" font-size="11.5" fill="#64748b">the ceiling</text>
  <text x="470" y="318" text-anchor="middle" font-size="12" fill="#64748b">both registers are size six — the input, not the size, sets the price;</text>
  <text x="470" y="336" text-anchor="middle" font-size="12" fill="#64748b">our banked witness prices between at 12 · 10</text>
</svg>`
}

/* Solution figure — the bounds proof panel: the ceiling (the run before
   position j holds only j − 1 keys, capping the tests) above, the floor
   (every arriving key must meet one test) below. */
function alg21BoundsProofSvg(): string {
  let capRow = ''
  for (let j = 2; j <= 6; j++) {
    const x = 96 + (j - 2) * 148
    capRow += `<rect x="${x}" y="96" width="136" height="58" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.5"/>`
    capRow += `<text x="${x + 68}" y="118" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">position ${j}</text>`
    capRow += `<text x="${x + 68}" y="140" text-anchor="middle" font-size="12" fill="#dc2626">at most ${j - 1} tests</text>`
  }
  let floorRow = ''
  const keys = ['28', '33', '47', '55', '91']
  for (let i = 0; i < 5; i++) {
    const x = 96 + i * 148
    floorRow += `<rect x="${x}" y="240" width="136" height="58" rx="8" fill="#ffffff" stroke="#059669" stroke-width="1.5"/>`
    floorRow += `<text x="${x + 68}" y="262" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">key ${keys[i]}</text>`
    floorRow += `<text x="${x + 68}" y="284" text-anchor="middle" font-size="12" fill="#059669">at least 1 test</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 370" role="img" aria-label="The bounds proof for any register of six distinct keys. Above: the ceiling — the run before position j holds only j minus 1 keys, so the key at position j can test at most j minus 1 times, summing to at most fifteen tests and fifteen moves. Below: the floor — every arriving key must meet the run at least once, so at least five comparisons are forced. The witness prices between at twelve and ten." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE BOUNDS PROOF — no register of six keys, without running the walk</text>
  <text x="470" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">THE CEILING — the run before position j has only j − 1 members</text>
  ${capRow}
  <text x="470" y="182" text-anchor="middle" font-size="12" fill="#64748b">so the tests sum to at most 1 + 2 + 3 + 4 + 5 = 15, and a move needs a failing test: at most 15 · 15</text>
  <text x="470" y="212" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">THE FLOOR — every key must look left once before seating</text>
  ${floorRow}
  <text x="470" y="330" text-anchor="middle" font-size="12" fill="#64748b">so at least 5 comparisons on any register; the witness prices between at 12 · 10 — ceiling, witness, floor</text>
</svg>`
}

export const blocks21c: Block[] = [
  {
    kind: 'heading',
    text: 'The step defined, the classes named next',
  },
  {
    kind: 'para',
    text: 'Take stock of the ledger this lesson built, because every later chapter charges against it. The unit exists: one tick, under a three-clause contract whose honesty caveats are named rather than hidden. The counting rule exists: running time is the number of primitive operations, priced where they execute. The size exists, and it is priced by the problem — a register by length, a polynomial by degree, a graph by its vertices and edges together. The cases exist, and the worst case is the default contract because it bounds the bill from above for *any* input, asking nothing about where inputs come from. And the cost model exists: name the charged operation, count its frequency, let the leading term carry the story.',
  },
  {
    kind: 'para',
    text: 'What does not exist yet is a language for the story the leading term tells. On the reversed register the walk\'s while line priced at $1 + 2 + 3 + 4 + 5 = 15$ tests — and fifteen is a number, but $n(n-1)/2$ is a law, and the law needs words. How do we say "grows like the square of the input, up to a constant, eventually — and no better"? Not with one symbol but with three: an upper bound for the ceiling, a lower bound for the floor, and a sandwich for the exact shape between. The next lesson defines those three symbols honestly, prices them on exhibits with their constants, and closes with the theorem that ties the sandwich to the two one-sided bounds. The worst column of this lesson\'s table — fifteen, and $n(n-1)/2$ above it — is the exhibit that lesson will name.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The direct-answer marks',
    text: 'For the examinations, three censuses from this lesson are repeat marks with direct answers. The RAM assumptions: one instruction at a time, no concurrency; every instruction a constant cost; the instruction set covering arithmetic, data movement and control. The counting definition: running time is the number of primitive operations executed — never seconds. And the trichotomy with its default: best is the floor, worst bounds from above for any input and is the usual contract, average prices an assumed distribution. GATE CSE and UGC NET ask all three outright, and the input-size census (register by length, polynomial by degree, graph by |V| and |E|) appears inside nearly every numerical question — the size measure is the first thing the examiner names, and the first thing you should.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'random-access machine (RAM model)', def: 'The contract machine of the analysis: it executes one instruction at a time with no concurrent operations, every instruction takes a constant amount of time, and its instruction set covers arithmetic, data movement and control.' },
      { term: 'primitive operation', def: 'One instruction of the honest set — an arithmetic, data-movement or control step — charged as one constant tick regardless of its family.' },
      { term: 'running time', def: 'The number of primitive operations the algorithm executes — counted, never timed in seconds.' },
      { term: 'input size', def: 'The problem-dependent measure the analysis names before counting: a register by its length, a polynomial by its degree, a graph by its vertices and edges jointly.' },
      { term: 'worst case', def: 'The running time bound that holds for any input of the given size — the usual contract, because it assumes no distribution over inputs.' },
      { term: 'best case', def: 'The floor under the friendliest input of the given size — for insertion sort, an already-sorted register priced at n − 1 failing tests.' },
      { term: 'average case', def: 'The expected running time over some assumed distribution of inputs — a claim about both the algorithm and the distribution.' },
      { term: 'charged operation', def: 'The named family of primitive operations a cost model counts — compares and moves for the insertion walk, array accesses for a search, multiply–adds for a matrix product.' },
      { term: 'cost model', def: 'The declared choice of which operations to charge and which bookkeeping to look past; honest when the charged family captures the bulk of the running time.' },
      { term: 'frequency of execution', def: 'How many times a statement runs: fixed by the code alone for some statements (a guard over all triples), decided by the input for others (an increment that fires only when the data satisfies the guard).' },
      { term: 'leading term', def: 'The fastest-growing term of the frequency ledger — the part the story is about, and the only part the next lesson\'s classes keep.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Under the RAM census, which statement is the honest contract?',
        options: [
          'One instruction at a time, no concurrency; each instruction a constant-time tick; the instruction set covers arithmetic, data movement and control.',
          'Wherever cores are free, instructions run concurrently and the model prices that parallelism.',
          'Each instruction’s price is looked up in the processor’s datasheet before any analysis is allowed.',
          'Only memory accesses are charged; arithmetic inside the model is free.',
          'The model runs the program on a reference laptop and reports the seconds it measured.',
        ],
        answer: 0,
        explain: 'The census has exactly three clauses, and option A carries all three: one instruction at a time, a constant tick per instruction, and the honest three-family instruction set. B breaks the first clause — the model has no concurrency at all, which is precisely one of its named abstractions. C breaks the second — the census charges every instruction the same tick, deliberately ignoring that a division really costs more than an addition; that difference is a named caveat, not a lookup table. D invents a charge the census never makes — arithmetic is as chargeable as any other family. E breaks the counting rule — running time is a number of primitive operations, never a measurement in seconds.',
      },
      {
        q: 'What does “running time” mean under the contract?',
        options: [
          'The number of primitive operations the algorithm executes.',
          'The wall-clock seconds the program took on the machine that ran it.',
          'The number of lines the program has.',
          'The number of memory words the program occupies.',
          'The processor’s clock rate divided by the input size.',
        ],
        answer: 0,
        explain: 'Counting, not timing: running time is the number of primitive operations executed — option A. B is the habit the model exists to replace — seconds fold in the machine, the compiler and the load, none of which survive comparison across machines, while operation counts do. C confuses the program with its execution — a long program can run a constant number of lines, and a three-line loop can execute a trillion ticks. D prices space, not time — the space census is a separate ledger, and this chapter keeps them distinct. E is a dimension with no honest meaning — clock rate per input size appears in no analysis and answers no question.',
      },
      {
        q: 'A reversed register of six distinct keys arrives for the insertion walk. What does the while line cost?',
        options: [
          '5 comparisons · 0 moves.',
          '15 comparisons · 15 moves.',
          '30 comparisons · 15 moves.',
          '12 comparisons · 10 moves.',
          '6 comparisons · 6 moves.',
        ],
        answer: 1,
        explain: 'Reversed input makes every key walk the full ladder: the key at position j tests against all j − 1 keys before it, every test fails, every failing test shifts — so the tests sum to 1 + 2 + 3 + 4 + 5 = 15 comparisons with 15 moves, option B. A is the sorted best case — one failing test per key, nothing to shift. C doubles the comparison count while keeping the moves — the tests and the shifts are one-per-failing-test, so they agree in the worst case; 30 counts something no input of size six can cost. D is our banked witness register’s honest price — between the poles, not at the ceiling. E prices one test and one move per key — that is neither case: the sorted register pays one test but zero moves, and no register pays a flat one-per-key on both counts.',
      },
      {
        q: 'A graph problem’s input size is honestly priced by —',
        options: [
          'its number of vertices alone, in every analysis.',
          'its number of edges alone, in every analysis.',
          'the count of bits on the diagonal of its adjacency matrix.',
          'its vertices and its edges jointly — |V| and |E| together.',
          'the degree of its highest-degree vertex.',
        ],
        answer: 3,
        explain: 'The input-size census prices a graph by its vertices and its edges jointly — option D — because methods differ in what they walk: some grow with the nodes, some with the links, and a claim priced on vertices alone can be dishonest about a graph hiding its work in edges. A and B each tell half the story, and neither half is safe “in every analysis”. C describes a property of a particular representation — bits on a diagonal carry no edges at all, since a graph has no self-loops here. E names a local maximum — one vertex’s wealth — which neither sizes the graph nor bounds any method’s work over it.',
      },
      {
        q: 'The cost-model discipline, in one line —',
        options: [
          'time the program, then divide the seconds by the register length.',
          'count every line’s ticks equally, the once-per-run bookkeeping included.',
          'choose the operation the compiler optimizes best and count its seconds.',
          'count only the memory accesses, since they dominate every program.',
          'name the charged operation, count its frequency, and let the leading term carry the story.',
        ],
        answer: 4,
        explain: 'The census in one line is option E: name the charged operation — compares for a sort, accesses for a search — count how often it executes, and report the leading term, because the disagreement between two methods lives entirely in that term. A returns to timing, the habit counting exists to replace. B buries the story in bookkeeping — the once-per-run lines are constant and the model deliberately looks past them; counting them equally is honest but useless. C hands the analysis to the compiler — the model counts what the algorithm does, not what an optimizer happens to speed up. D fixes one charged family for all programs — memory accesses dominate some programs and are nearly absent from others; the charge is chosen per problem, never universal.',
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
            q: 'Our register arrives in reversed order, [91, 55, 47, 33, 28, 12]. Price the while line completely — comparisons and moves — and show the inner sum that produces your totals.',
            solution: [
              'Take the reversed register and the per-key rule: reversed input makes the key at position $j$ test against every one of the $j - 1$ keys before it, and every test fails.',
              'So, the key passes cost $1, 2, 3, 4$ and $5$ tests in order — one test and one move per failure.',
              'Now, sum the comparisons: $1 + 2 + 3 + 4 + 5 = 15$, and the moves agree test for test: $1 + 2 + 3 + 4 + 5 = 15$ moves.',
              'Check against the general law: $n(n-1)/2 = 6 \\times 5/2 = 15$ on both counts — the pairing argument of the derivation gives the same verdict.',
              'Hence the reversed register prices the while line at fifteen comparisons and fifteen moves — the table\'s worst column, drawn with its bracketed sum in the figure below.',
            ],
            answer: '15 comparisons · 15 moves — the inner sum 1 + 2 + 3 + 4 + 5 = 15 = 6 × 5/2 on both counts.',
            figures: [
              {
                caption: 'The inner sum strip: the reversed register’s arriving keys pay 1, 2, 3, 4 and 5 tests, each failing test one comparison and one move — the pairing bracket closes the staircase at 15 · 15.',
                svg: alg21InnerSumStripSvg(),
              },
            ],
          },
          {
            q: 'The same six values arrive already sorted, [12, 28, 33, 47, 55, 91]. Price the walk completely, and say why no register of size six can beat your comparison total.',
            solution: [
              'Take the sorted register: every arriving key is already greater than its left neighbour, so the very first while test fails for every key.',
              'So, each of the five key passes pays exactly one comparison and zero moves — the key seats where it stands.',
              'Now, check the floor claim: every key must be tested at least once, because the walk cannot know a key belongs where it stands without one look at the run to its left.',
              'Check the arithmetic: $1 + 1 + 1 + 1 + 1 = 5$ comparisons, $0$ moves — the best column of the table.',
              'Hence the sorted register prices at 5 · 0, and the one-test-per-key floor is forced by the algorithm itself: five keys must each be looked at, so five comparisons is the minimum any input of this size can be billed.',
            ],
            answer: '5 comparisons · 0 moves; the floor holds because each of the n − 1 keys must be tested at least once.',
            figures: [
              {
                caption: 'The two lanes: the already-sorted register paying one failing test per key (5 · 0, the floor) against the reversed register paying the full ladder (15 · 15, the ceiling) — both registers size six.',
                svg: alg21SortedLaneSvg(),
              },
            ],
          },
          {
            q: 'Name the three families of the honest instruction set, with two example instructions from each, and state the one clause of the contract that makes the families interchangeable for pricing.',
            solution: [
              'Take the census: arithmetic — add and divide, say — covering the computing; data movement — load and store — covering the moving of values between registers and addresses; control — a conditional branch and a call — covering the steering.',
              'So, the three families are arithmetic, data movement and control, and the honest set names them exactly.',
              'Now, the clause that makes them interchangeable: every instruction, whatever its family, takes the same constant amount of time — one tick.',
              'Check the honesty band alongside it: real machines charge division more than addition, memories are hierarchical and compilers rewrite code — named caveats, kept anyway because the model ranks methods correctly.',
              'Hence the families are interchangeable for pricing precisely because the model is a contract calibrated for prediction, not a photograph of silicon.',
            ],
            answer: 'Arithmetic (add, divide), data movement (load, store), control (conditional branch, call); every instruction costs the same constant tick.',
          },
          {
            q: 'A register of ten distinct keys arrives reversed. Price the while line using the pairing argument, and write both totals.',
            solution: [
              'Take the per-key rule at $n = 10$: the key at position $j$ pays $j - 1$ tests, all failing.',
              'So, the tests sum to $1 + 2 + \\cdots + 9$ — nine rungs this time.',
              'Now, pair the outermost terms: $1 + 9 = 10$, $2 + 8 = 10$, and so on — nine rungs make four pairs and the middle 5, which is $4 \\times 10 + 5 = 45$.',
              'Check against the law: $n(n-1)/2 = 10 \\times 9/2 = 45$ — the pairing and the closed form agree.',
              'Hence the reversed ten-key register prices at forty-five comparisons and forty-five moves — the same law, one size up.',
            ],
            answer: '45 comparisons · 45 moves — 1 + 2 + … + 9 = 45 = 10 × 9/2.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Walk the key 28 through our banked witness register [47, 33, 91, 28, 55, 12]: write each while test as a comparison sentence, count the tests and moves, and give the array when the key seats.',
            solution: [
              'Take the key 28 arriving at position $j = 4$, with the run $[33, 47, 91]$ sorted to its left.',
              'So, the first test reads: is $91 > 28$? — true, a failure for the run: 91 shifts one seat right, one comparison, one move.',
              'Now, the second test reads: is $47 > 28$? — true again: 47 shifts right, two comparisons, two moves.',
              'Check the third test: is $33 > 28$? — true, the last of the run: 33 shifts right, and the walker falls off the run\'s left edge — three comparisons, three moves.',
              'Hence the key seats at position 1 and the array reads $[28, 33, 47, 91, 55, 12]$ — the 3 · 3 cell of the witness column, banked in chapter 1 and re-priced here test by test.',
            ],
            answer: '3 comparisons · 3 moves; the array seats as [28, 33, 47, 91, 55, 12].',
          },
          {
            q: 'The triple hunt runs three nested walks over a register of ten values. Price the guard’s frequency exactly, and explain why the counter inside it cannot be priced from the code alone.',
            solution: [
              'Take the guard over positions: it fires once for every way of choosing three different entries from the register.',
              'So, the frequency is $10 \\times 9 \\times 8 / 6 = 120$ executions — the division by 6 because each triple of positions is generated in all six orders.',
              'Now, the counter: it increments only when the three chosen values clear the target, and that is a property of the data, not the code.',
              'Check the two frequency classes from the lesson: fixed by the code alone (the guard, 120 times whatever the register holds) against decided by the input (the increment, between none and all one hundred twenty).',
              'Hence the ledger reads: guard 120, counter “depends” — and an honest analysis stops there until the register is named, which is exactly the cost-model census.',
            ],
            answer: 'The guard fires 120 times; the counter’s frequency is data-decided — between 0 and 120 — and cannot be priced from the code alone.',
          },
          {
            q: 'Chapter 1’s trace table walked the running-best hunt over seven readings and closed at best = 88 at position 5. Name the charged operation for that hunt, price its frequency on seven readings, and say which pattern census shape it wears.',
            solution: [
              'Take the running-best hunt: one carried variable meets every reading once, and the charged operation is the comparison of each new value against the best-so-far.',
              'So, the first reading crowns the best without any comparison, and each of the remaining readings pays exactly one comparison.',
              'Now, count: seven readings pay $7 - 1 = 6$ comparisons — the frequency is fixed by the code alone, whatever the readings hold.',
              'Check the shape against the pattern census: one pass, one crown, every value meets the best exactly once — the running-best pattern, the topper hunt\'s shape.',
              'Hence the trace table’s walk is priced at six comparisons on seven readings — a linear bill the growth census of the next lessons will call “one per key, minus the first crowning”.',
            ],
            answer: 'Charged operation: the best-so-far comparison; frequency 6 on seven readings; the running-best pattern.',
          },
          {
            q: 'A colleague reads your table and objects: “the worst case is 15 · 15 and the best case is 5 · 0, so the running time of insertion sort on six keys is 10 · 7.5 — the average of the endpoints.” What is wrong with the average-of-endpoints bill, and what would an honest average-case claim have to name?',
            solution: [
              'Take the objection literally: it averages two endpoints as if inputs were split half and half between reversed and sorted.',
              'So, the first defect is already visible: nothing says real inputs sit at the endpoints — most registers, like our witness at 12 · 10, price between them.',
              'Now, the honest average case is an expectation: it requires naming a distribution over inputs of size six, then averaging the walk\'s price over that whole distribution.',
              'Check what the endpoints hide: over all orderings of six distinct keys, the while tests average near half the ladder per key — the sorting chapter prices this honestly, and the verdict lands between the poles but off the midpoint of 10 · 7.5.',
              'Hence the objection fails because it prices a distribution it never named — the average case is a claim about inputs as much as about code, which is precisely why the worst case, which assumes nothing, is the default contract.',
            ],
            answer: 'The average-of-endpoints assumes inputs split evenly between the two extremes; an honest average case must name a distribution over all inputs and take the true expectation.',
          },
          {
            q: 'For each hunt, name the honest charged operation and the input-size measure: (a) the shelf hunt on sorted titles; (b) the insertion walk on a register; (c) the triple hunt over a register; (d) a walk over a city map of junctions and lanes.',
            solution: [
              'Take the four hunts one at a time and ask the two questions the census asks: what does the method actually do repeatedly, and what does the work grow with?',
              'So, (a) the shelf hunt charges one comparison per look and is priced by the number of titles $n$ — halving is only legal because the shelf is sorted.',
              'Now, (b) the insertion walk charges compares and moves, priced by the register length $n$ — the cell table of this lesson.',
              'Check (c) the triple hunt charges the guard comparison and increments, priced by the register length $n$ — the frequency $n(n-1)(n-2)/6$ from the previous exercise.',
              'Hence (d) a city walk charges the per-lane or per-junction step, priced jointly by the junctions and lanes — the graph census $|V|$ and $|E|$, and a method that walks lanes must not be billed only in junctions.',
            ],
            answer: '(a) compares, by titles n; (b) compares and moves, by register length n; (c) guard comparisons, by register length n; (d) steps, by |V| and |E| jointly.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Without running the walk at all, prove both prices for any register of six distinct keys: no register can cost more than 15 · 15, and none can cost fewer than 5 comparisons. Which of the two proofs uses the structure of the algorithm, and which uses only its reach?',
            solution: [
              'Take the ceiling first: the key at position $j$ can test at most $j - 1$ times, because only $j - 1$ keys stand to its left — the run cannot offer more tests than it has members.',
              'So, the total is at most $1 + 2 + 3 + 4 + 5 = 15$ comparisons, and a move can happen only on a failing test, so moves are at most 15 too — the ceiling proof uses the algorithm\'s structure: the run\'s size caps the tests.',
              'Now, the floor: every key pass must execute the while test at least once — the walk cannot seat a key without looking left once — so at least $n - 1 = 5$ comparisons are forced on any register.',
              'Check what each argument leaned on: the ceiling used the run\'s structure (its length), the floor used only the walk\'s reach (every key must meet one test) — and neither ran the walk on any input.',
              'Hence 15 · 15 is a proved ceiling and 5 a proved floor for all registers of size six — the two poles of the ladder figure below, with our witness between them.',
            ],
            answer: 'Ceiling: the run before position j has only j − 1 keys, so at most 15 tests and 15 moves. Floor: each of the n − 1 keys must be tested at least once, so at least 5 comparisons.',
            figures: [
              {
                caption: 'The bounds proof panel: the ceiling — the run before position j holds only j − 1 members, capping the tests at 15 · 15 — above the floor of one forced test per key, with the witness 12 · 10 between.',
                svg: alg21BoundsProofSvg(),
              },
            ],
          },
          {
            q: 'A colleague claims: “Insertion sort is a quadratic method, so even the already-sorted register costs quadratic work.” Refute the claim with this lesson\'s table, and explain the two honest readings of “quadratic method” that keep the colleague partly right.',
            solution: [
              'Take the sorted column of the table: the already-sorted register of six keys paid $5 \\cdot 0$ — one failing test per key, nothing to shift — a linear bill, not a quadratic one.',
              'So, the claim as stated is false: on that friendly input the walk\'s work grows with one test per key, which is the shape the next lesson calls linear.',
              'Now, the first honest reading of “quadratic method”: the worst case is quadratic — the reversed register pays $n(n-1)/2$ tests, and that ceiling is what the default contract prices.',
              'Check the second honest reading: the method\'s worst case is also its *tight* worst case — no smaller law bounds the reversed register from above — while the *best* case is separately linear; a single adjective cannot price both cases honestly, which is exactly why the three-case language exists.',
              'Hence the colleague conflates the cases: “quadratic” is true of the worst-case contract and false of the sorted register, and the table — 15 · 15, 12 · 10, 5 · 0 — is the refutation in one row each.',
            ],
            answer: 'The sorted register pays 5 · 0 — linear. “Quadratic” is honest only as the worst-case (and tight worst-case) claim; the best case is separately linear, so the case must be named.',
          },
          {
            q: 'Two registers of eight values each run the triple hunt. On the first, three triples clear the target; on the second, nineteen do. State which line of the hunt prices identically on both registers, which line prices differently, and what this pair teaches about the cost model.',
            solution: [
              'Take the hunt\'s two load-bearing lines: the guard, which tests every triple once, and the increment, which fires only when a triple clears the target.',
              'So, the guard prices identically: $8 \\times 7 \\times 6 / 6 = 56$ executions on both registers — its frequency is fixed by the code and the size alone.',
              'Now, the increment prices differently — three firings against nineteen — a data-decided frequency, as the lesson named.',
              'Check the leading term: the guard\'s 56 dominates both runs, so the two hunts still share one honest summary — work proportional to the number of triples.',
              'Hence the cost-model lesson in miniature: fix the charged operation to the line whose frequency the code alone fixes, because that line carries the shape of the work — and report the data-decided line as what it is, a distribution claim.',
            ],
            answer: 'The guard fires 56 times on both; the increment fires 3 and 19 times respectively; the code-fixed line carries the leading term, the data-decided line needs a distribution.',
          },
          {
            q: 'The two-laptops register of chapter 1 rides again: at n = 1,000,000 the quadratic method costs 1,000,000,000,000 steps and the n lg n method costs 19,931,569. Price both runs in seconds on each laptop (10⁹ and 10⁸ steps per second), and verify the factor between the methods on the fast machine.',
            solution: [
              'Take the fast laptop at $10^9$ steps per second: the quadratic run costs $1{,}000{,}000{,}000{,}000 / 10^9 = 1{,}000$ s — seventeen minutes — and the $n \\lg n$ run costs $19{,}931{,}569 / 10^9 \\approx 0.0199$ s.',
              'So, the slow laptop at $10^8$ steps per second multiplies both bills by ten: $10{,}000$ s for the quadratic run — nearly three hours — and about $0.199$ s for the $n \\lg n$ run.',
              'Now, verify the factor on the fast machine: $1{,}000{,}000{,}000{,}000 / 19{,}931{,}569 = 50{,}171.7$ — the “fifty thousand times” of chapter 1 now carries its arithmetic.',
              'Check the census of the lesson in the numbers: both prices were honest only after the size was named — $n = 1{,}000{,}000$, priced by register length — and the bills are step counts divided by rates, never stopwatch readings.',
              'Hence the technology argument lands with its exact step arithmetic: the method gap of fifty thousand survives both machines, and no laptop on either side of the ten-times line closes it.',
            ],
            answer: 'Fast laptop: 1,000 s versus 0.0199 s. Slow laptop: 10,000 s versus 0.199 s. The factor on the fast machine: 50,171.7 — the banked “fifty thousand times”, now computed.',
          },
        ],
      },
    ],
  },
]
