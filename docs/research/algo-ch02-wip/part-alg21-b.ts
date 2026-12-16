import type { Block } from '../../../src/data/library/types'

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
  <rect x="${xk}" y="72" width="${xr - xk}" height="184" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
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
