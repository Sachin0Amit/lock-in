export const blocks21a: Block[] = [
  {
    kind: 'heading',
    text: 'What is one step? The little unit we count in',
  },
  {
    kind: 'para',
    text: 'Chapter 1 ended with a promise and a number. The promise: the hand counts we priced there would grow into a calculus. Do you remember them? Sixteen looks against five. Two laptops racing at $10^9$ and $10^8$ steps per second. An insertion walk closing at twelve comparisons and ten shifts. The number: at $n = 1{,}000{,}000$ the quadratic method costs a trillion steps, and the $n \\lg n$ method costs only 19,931,569 — a factor of 50,171.7 between them. This chapter is the calculus that makes such sentences precise. But a calculus needs a unit before it needs a theorem. Ours is deceptively plain: **one step** — one single thing the machine does. You already count this way at home: one button pressed, one door opened, one candle blown out. Before any growth class can be honestly claimed, we must agree on two things. What does the machine charge for? And what does it politely ignore?',
  },
  {
    kind: 'para',
    text: 'How do we count a step? We need a rule-book that we all share. The rule-book has a name: the **random-access machine**, or **RAM model**. In plain words: it is a make-believe computer, kept simple on purpose, so we can reason about it. It is not a photograph of your laptop. Think of a board game. The board is not the real world. But if the rules are good, playing the game teaches you real things. Ours predicts how real machines behave, while staying simple enough to follow. The contract has three clauses, and every clause is an honesty decision.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The RAM census (the three-clause contract)',
    text: 'First: the machine executes **one instruction at a time** — no concurrency, no parallel lanes, no work smuggled into a single "instruction". Second: **every instruction takes a constant amount of time** — the same tick for a load as for a division. Third: the honest instruction set covers exactly three families: **arithmetic** (add, subtract, multiply, divide, remainder, floor, ceiling), **data movement** (load, store, copy between any register and any memory address), and **control** (conditional and unconditional branch, subroutine call and return). Running time, under this contract, is simply the **number of primitive operations executed** — we count instructions, never seconds. In five-year-old words: the machine is a toy robot. It obeys one command at a time. Every command costs one tick of its clock — a big command and a small command cost the very same tick. The robot may add numbers, carry numbers, or choose where to go next. To say how long a program took, we count the ticks. We never borrow a stopwatch.',
  },
  {
    kind: 'figure',
    caption: 'The RAM machine drawn as three instruction bands over a one-at-a-time lane. The tick on the right is the second clause of the contract: every instruction, whatever its family, costs the same constant time.',
    svg: alg21RamCensusSvg(),
  },
  {
    kind: 'heading',
    text: 'The honesty band: what the model politely refuses to see',
  },
  {
    kind: 'para',
    text: 'Time for a friendly confession. Each clause of the contract is false about real machines. The people who analyse algorithms know this, and they say it out loud. On a real chip, a division costs more ticks than an addition. Memory in a real machine is layered like a sandwich. The word in a register arrives in a nanosecond. The word pulled from DRAM may arrive a hundred times later. And the cache between them changes the price of the "same" load, depending on what you touched a moment ago. Compilers reorder, fuse and delete your instructions too. The code you wrote is not the code that runs. None of this is hidden. We keep the simple model anyway. Why? For the algorithms this book prices, its counts **track the real machines** closely enough to rank methods correctly. And ranking methods correctly is the entire point. When two candidate algorithms differ by a factor of fifty thousand, the difference survives every cache and every compiler on earth. The contract is an instrument calibrated for that job.',
  },
  {
    kind: 'para',
    text: 'Here is a second, quieter honesty decision. It hides inside the words "input size". How big is a problem? That depends on the problem. Two arrays being multiplied are measured by their dimensions. A polynomial is measured by its degree. A graph is measured by its vertices and its edges together. The analysis discipline names the size measure before it counts anything. Why so strict? Because a running-time claim without a size measure is not a claim at all.',
  },
  {
    kind: 'figure',
    caption: 'The three-case ladder on the six-key witness. The reversed worst case at 15 · 15. Our banked witness between at 12 · 10. The already-sorted best case at 5 · 0. Each cell one comparison, with the inner-loop sum derived beneath.',
    svg: alg21ThreeCaseLadderSvg(),
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Worst, average, best — and why the usual contract is the worst case',
    text: 'Fix a size $n$. Even then, one algorithm can run at different speeds. Why? Because the input itself matters. An already-sorted array and a reversed array are both "size six", yet insertion sort prices them very differently. It is like two walks home of the same length — one on dry pavement, one on ice. So we name three cases. The **best case** is the floor under the friendliest input. The **average case** prices an expectation over some assumed distribution of inputs. The **worst case** bounds the running time from above for *any* input of size $n$ — no input, however nasty, can break that promise. The worst case is the usual contract for two reasons. It asks for no beliefs about where inputs come from. And for many algorithms the worst case occurs often in practice. When chapter 4 prices the sorting census, every class quoted there is a worst-case class unless the text says otherwise.',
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
    text: 'The line-by-line price: one table, three bills',
  },
  {
    kind: 'para',
    text: 'A contract is only as good as the receipts it can produce. So let us produce some. The RAM census told us what running time is: the number of primitive operations executed. Now, how do we count them honestly? Walk the algorithm line by line. Give each line a price tag. Then ask: how many times does this line run? Chapter 1 quietly rehearsed exactly this. Its insertion walk came home with twelve comparisons and ten shifts — a number we accepted on trust. Today we audit it. We audit it three times over. Why three? Because the trichotomy of the previous section is not three opinions. It is three prices, on three different inputs of the same size.',
  },
  {
    kind: 'para',
    text: 'Here is the walk again, now written in the pseudocode style of chapter 1, with the price of each line named beside it. The register holds our banked six keys $[47, 33, 91, 28, 55, 12]$. Its positions are numbered $1$ through $6$. The sorted run grows left to right, exactly as Sara kept her library shelf: each new book slots in among the already-tidy ones.',
  },
  {
    kind: 'algorithm',
    title: 'The insertion walk, with a price tag on every line',
    lines: [
      { code: 'for j = 2 to n', note: 'the key loop — it runs n − 1 = 5 times' },
      { code: '  key = A[j]', note: 'one data-movement tick, paid once per key' },
      { code: '  i = j − 1', note: 'one data-movement tick, paid once per key' },
      { code: '  while i > 0 and A[i] > key', note: 'one comparison per test — this is the charged operation' },
      { code: '    A[i+1] = A[i]', note: 'one element move, paid for each test that finds a bigger neighbour' },
      { code: '    i = i − 1', note: 'one tick, paid for each such test too' },
      { code: '  A[i+1] = key', note: 'the key takes its seat — once per key' },
    ],
    note: 'Three lines cost the same on every pass: the two fixed opening ticks and the closing seat. The whole story lives inside the while line. Its frequency is exactly what the input itself decides.',
  },
  {
    kind: 'para',
    text: 'Read the pricing honestly. Three lines do their work exactly once per key pass: load the key, set the walker, seat the key. Across the five passes that is fifteen constant ticks in total. The census looks past that work on purpose. It does not grow with the shape of the input. The while line is the entire ledger. Every run of its test costs one comparison. And every test that finds $A[i] > key$ costs one element move — a move happens if and only if a test finds $A[i] > key$. So the two quantities chapter 1 counted separately, comparisons and shifts, are both priced inside this single line. Now the one question that decides everything: **how many times does the while test run?**',
  },
  {
    kind: 'para',
    text: 'The answer has three honest versions. First, the register arrives **already sorted**. Then every key fails its very first test — the key is already greater than everything in the run to its left. So each of the five key passes pays exactly one comparison and zero moves. Second, the register arrives **reversed**. Now every key walks all the way back to the front. The key at position $j$ must test against every one of the $j - 1$ keys before it — all failing, all shifting. Third, the register is **ours** — the banked witness $[47, 33, 91, 28, 55, 12]$. Its truth sits between the two poles, key by key, exactly as the ch.1 trace table recorded.',
  },
  {
    kind: 'table',
    caption: 'The charged operation, priced per key pass — comparisons · moves for the reversed worst case, for our banked witness, and for the sorted best case.',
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
    caption: 'The line-by-line price, drawn. The worst column brackets to 1 + 2 + 3 + 4 + 5 = 15 — the inner-loop sum. Our witness sits between at 12 · 10. The already-sorted best case pays one failing test per key.',
    svg: alg21CostTableSvg(),
  },
  {
    kind: 'para',
    text: 'The worst column deserves its arithmetic. That column is the one that becomes a theorem in the next lesson. Each of its cells came from one little rule. *In the reversed register, the key at position $j$ tests against all $j-1$ keys to its left*. Add that rule across the key passes, and the inner sum appears:',
  },
  {
    kind: 'derivation',
    title: 'The inner-loop sum, derived by pairing',
    statement: 'Price the total number of while-tests in the worst case — a reversed register — on $n$ keys.',
    steps: [
      {
        label: 'The per-key rule',
        formula: 'T(j) = j - 1',
        explanation: 'The key at position $j$ has $j - 1$ keys in the sorted run to its left. Reversed input makes every one of those tests fail. So the key shifts past the whole run, and the while line executes $j - 1$ tests for this key.',
      },
      {
        label: 'The sum over keys',
        formula: '1 + 2 + 3 + \\cdots + (n - 1)',
        explanation: 'The key loop runs for $j = 2, 3, \\ldots, n$. So the worst-case tests pile up as $1 + 2 + \\cdots + (n-1)$. At $n = 6$ this is the bracketed column in the figure: $1 + 2 + 3 + 4 + 5$.',
      },
      {
        label: 'The pairing argument',
        formula: 'n(n-1)/2',
        explanation: 'Pair the outermost terms: $1 + (n-1) = n$. Then $2 + (n-2) = n$, and so on. It works like tidying crayons — tallest with shortest, again and again, and every pair holds the same amount $n$. That gives $(n-1)/2$ pairs at $n$ each: the classical arithmetic-series verdict $n(n-1)/2$. The same verdict falls out of the school sum $1 + 2 + \\cdots + m = m(m+1)/2$ with $m = n - 1$.',
      },
      {
        label: 'At n = 6',
        formula: '6 \\times 5 / 2 = 15',
        explanation: 'On our register, the worst case prices the while line at fifteen tests. Each test fails. Each failure shifts. So we get fifteen comparisons and fifteen moves — the two columns of the total row agree.',
      },
    ],
    result: 'So the worst case prices the inner loop at $n(n-1)/2$ — at $n = 6$, that is the $15 \\cdot 15$ column. The sorted best case prices it at $n - 1$ failing tests with no moves. And the quadratic spine of the first number, $n(n-1)/2$, is exactly what the next lesson will name $\\Theta(n^2)$.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. One register, three different bills',
    steps: [
      'Take the same six values $[47, 33, 91, 28, 55, 12]$ and hand them to the walk in three orders. Reversed: $[91, 55, 47, 33, 28, 12]$. As our witness. Already sorted: $[12, 28, 33, 47, 55, 91]$. Then watch the price change.',
      'So, the reversed order makes every key climb the full ladder of tests — $1 + 2 + 3 + 4 + 5 = 15$ comparisons and 15 moves — because each arriving key is smaller than everything already on the shelf.',
      'Now, the sorted order makes every first test fail at once — the arriving key is already greater than its left neighbour — so the five passes pay $1 + 1 + 1 + 1 + 1 = 5$ comparisons and zero moves.',
      'Check our witness against both. Its honest census — banked in chapter 1, re-derived cell by cell above — reads 12 comparisons and 10 moves. That sits between the poles, closer to the worst than to the best. Why? Because the two smallest keys, 28 and 12, each walked almost the whole way home.',
      'Hence one register, three prices: $15 \\cdot 15$, $12 \\cdot 10$, $5 \\cdot 0$. The trichotomy is not philosophy. It is a table. And any claim about "the" running time must say which of these three contracts it means.',
    ],
  },
  {
    kind: 'para',
    text: 'Notice what the table quietly teaches about the three-case language. The best case is a *floor* under the friendly input. No input of size six can beat five comparisons, because every key must be tested at least once. The worst case is a *ceiling* over every input. No input of size six can cost more than fifteen. The average case asks a different question: what does an input cost, drawn from some assumed distribution? We will price it honestly in the sorting chapter. And the exam word "worst" is not pessimism. It is the only one of the three that needs no beliefs about where inputs come from. That is exactly why it is the default contract through the rest of the book.',
  },
  {
    kind: 'heading',
    text: 'Input size: chosen to fit the problem, not the array',
  },
  {
    kind: 'para',
    text: 'Every sentence above leaned on the words "size six" without stopping to look at them. Let us look now, because **the notion of input size depends on the problem being priced**. Our register is priced by its length, $n = 6$, because the walk\'s work grows with the number of keys. That is the right measure for a sorting problem. It is not the right measure everywhere. Two matrices being multiplied are priced by their dimensions — a row count against a column count. Why? Because the arithmetic lives in the whole grid, not in a single length. A polynomial is priced by its degree, because the degree is what fixes how many terms need handling. A graph is priced jointly by its vertices and its edges, $|V|$ and $|E|$. Why jointly? Because some algorithms walk the nodes and others walk the links. A claim priced on vertices alone can be dishonest about a graph that hides all its work in its edges.',
  },
  {
    kind: 'table',
    caption: 'The input-size census — the honest size measure for each problem family, and the question each measure answers.',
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
    text: 'This census is not pedantry. It is the pre-condition for every claim in the chapter. When chapter 1 priced the two laptops, the prices were honest for one reason: the size was named first. It was $n = 10{,}000$, and then $n = 1{,}000{,}000$. Both registers were priced by length, and both methods were quoted on the same measure. A running-time claim without a size measure is not a claim at all. Nobody can check it. Worse, it can quietly smuggle in a different problem\'s notion of size. So the discipline for the rest of the book is mechanical and short: **name the input, name its size measure, then count.** Only then do the counts that follow — fifteen, twelve, five — mean anything, because the "six" underneath them has been declared.',
  },
  {
    kind: 'heading',
    text: 'The cost model: count the frequencies, not the seconds',
  },
  {
    kind: 'para',
    text: 'Pricing line by line raises a practical question — one you meet on your first real program. The walk has seven lines. Several ticks happen only a handful of times. The full ledger is tedious. The working remedy is not to abandon counting. It is to *choose what to count*. A **cost model** names a small family of charged operations, and counts only their frequencies. In plain words: pick the few things that matter, and count only those. This walk charges **compares and moves**. A matrix product might charge **multiply–adds**. A search structure might charge **array accesses**. When is the choice honest? When the charged family captures the bulk of the running time. That means the lines left out are few, constant, or cheap beside the ones counted.',
  },
  {
    kind: 'para',
    text: 'This frame comes with a two-part discipline, and it will carry every analysis in this book. Two things set a program\'s total running time. One: **the cost of executing each statement** — a property of the machine and the compiler. The RAM census has already flattened it into "one tick". Two: **the frequency of execution of each statement** — a property of the program and its input, and where all the real analysis lives. Some frequencies are fixed by the code alone. The counter in a tally loop is set exactly once. The guard in a triple hunt over $n$ values executes exactly $n(n-1)(n-2)/6$ times — that is the number of ways to pick three different positions. Other frequencies the input itself decides. The increment inside that guard fires as many times as the data actually satisfies it — between none and all.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The triple hunt, priced on our register',
    steps: [
      'Take the register $[12, 28, 33, 47, 55, 60, 75, 91]$ — eight values — and one question: how many triples of distinct entries sum to exactly 100?',
      'So, the honest first price is not the answer. It is the *guard frequency*: three nested walks over the positions price the if-test at $8 \\times 7 \\times 6 / 6 = 56$ executions, whatever the register holds.',
      'Now, ask how many of the 56 tests succeed. That frequency belongs to the data, not the code. On one register the answer could be zero. On another, every triple could clear the bar. So the increment line is honestly priced only as "between none and all fifty-six" — until you name the register.',
      'Check the shape of the ledger. The once-per-run lines and the 56-test guard are the story. The leading term of the work is the guard itself. So the whole hunt is honestly summarised as work proportional to the number of triples — about $n^3/6$ guards on $n$ values.',
      'Hence the cost-model census in one line: *name the charged operation, count its frequency, and let the leading term carry the story* — the exact discipline the next lesson will formalise into classes.',
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why a good cost model is simple',
    text: 'A cost model is a promise about what the analysis will look at. This book keeps that promise hundreds of times — so the promise is built small. Charge the operation the algorithm is *about*: compares for a sort, accesses for a search, multiply–adds for a matrix product. Look past the bookkeeping ticks around it. Why is that honest? Because the ignored lines are constant in number. Why is it useful? Because the charged frequency is exactly the quantity that grows with the input. Now watch it work. When two methods disagree by a factor of fifty thousand, the disagreement lives entirely in the leading term. That was the two-laptops gap of chapter 1 — priced exactly at $1{,}000{,}000{,}000{,}000$ against $19{,}931{,}569$ steps. No amount of constant-tick accounting can rescue the losing method. That is the whole justification for the model: **the leading term is the story**.',
  },
  {
    kind: 'para',
    text: 'Step back and see what we hold. The step is now defined, priced, and audited. One tick under the RAM census. Counted where it executes. Summed into a line-by-line ledger. And summarised by a cost model that keeps only the growing part. What the ledger still lacks is a *language*. Fifteen and twelve and five are numbers. But "about $n^2$, eventually, up to a constant" is a claim, and claims need definitions. The next lesson gives the calculus its three symbols. An upper bound, $O$, for the ceiling. A lower bound, $\\Omega$, for the floor. And the tight sandwich, $\\Theta$ — only Θ pins a law from both sides at once. This lesson\'s worst column — $n(n-1)/2$, fifteen at six — is already reaching for it.',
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
    text: 'The step defined — the classes come next',
  },
  {
    kind: 'para',
    text: 'Take stock of the ledger this lesson built, because every later chapter will charge against it. The unit exists: one tick, under a three-clause contract whose honesty caveats are named, not hidden. The counting rule exists: running time is the number of primitive operations, priced where they execute. The size exists, and it is priced by the problem. A register by its length. A polynomial by its degree. A graph by its vertices and edges together. The cases exist. The worst case is the default contract. It bounds the bill from above for *any* input, and it asks nothing about where inputs come from. And the cost model exists: name the charged operation, count its frequency, and let the leading term carry the story.',
  },
  {
    kind: 'para',
    text: 'What does not exist yet is a language for the story the leading term tells. On the reversed register, the walk\'s while line priced at $1 + 2 + 3 + 4 + 5 = 15$ tests. Fifteen is a number. But $n(n-1)/2$ is a law — and a law needs words. How do we say "grows like the square of the input, up to a constant, eventually — and no better"? Not with one symbol. With three. An upper bound for the ceiling. A lower bound for the floor. A sandwich for the exact shape between. The next lesson defines those three symbols honestly. It prices them on exhibits with their constants. And it closes with the theorem that ties the sandwich to the two one-sided bounds. The worst column of this lesson\'s table — fifteen, and $n(n-1)/2$ above it — is the exhibit that lesson will name.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The direct-answer marks',
    text: 'For the examinations, three censuses from this lesson are repeat marks with direct answers. The RAM assumptions: one instruction at a time, no concurrency; every instruction a constant cost; the instruction set covering arithmetic, data movement and control. The counting definition: running time is the number of primitive operations executed — never seconds. And the trichotomy with its default: best is the floor. Worst bounds from above for any input, and it is the usual contract. Average prices an assumed distribution. GATE CSE and UGC NET ask all three outright. The input-size census — register by length, polynomial by degree, graph by |V| and |E| — appears inside nearly every numerical question. The size measure is the first thing the examiner names. Make it the first thing you name too.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'random-access machine (RAM model)', def: 'The make-believe machine our counting runs on — a rule-book, not a photo of a laptop. It executes one instruction at a time with no concurrent operations. Every instruction takes a constant amount of time. And its instruction set covers arithmetic, data movement and control.' },
      { term: 'primitive operation', def: 'One instruction from the honest set — an arithmetic step, a data-movement step, or a control step. Whatever its family, the machine charges it the same: one constant tick.' },
      { term: 'running time', def: 'How long a program takes, measured our way: the number of primitive operations the algorithm executes. We count them. We never time them in seconds.' },
      { term: 'input size', def: 'The measure that says how big a problem is — chosen to fit that problem, and named before any counting. A register is sized by its length. A polynomial by its degree. A graph by its vertices and edges jointly.' },
      { term: 'worst case', def: 'A promise about the nastiest input: the running time bound holds for any input of the given size, friendly or not. It is the usual contract, because it assumes no distribution over inputs — no beliefs at all.' },
      { term: 'best case', def: 'The floor under the friendliest input of the given size — the best the method can ever do. For insertion sort that is an already-sorted register, priced at n − 1 failing tests.' },
      { term: 'average case', def: 'The expected running time over some assumed distribution of inputs. It is a claim about two things at once: the algorithm, and the distribution you chose. Name both, or the claim is not honest.' },
      { term: 'charged operation', def: 'The family of operations a cost model decides to count. The insertion walk charges compares and moves. A search charges array accesses. A matrix product charges multiply–adds.' },
      { term: 'cost model', def: 'The declared choice of which operations to charge — and which bookkeeping to look past. The choice is honest when the charged family captures the bulk of the running time.' },
      { term: 'frequency of execution', def: 'How many times a statement runs. Some frequencies are fixed by the code alone — a guard over all triples, say. Others are decided by the input — an increment that fires only when the data satisfies the guard.' },
      { term: 'leading term', def: 'The fastest-growing term in the frequency ledger — the part the story is really about. It is the only part the next lesson\'s classes keep.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Under the RAM census, which statement is the honest contract?',
        options: [
          'One instruction at a time, no concurrency; every instruction a constant-time tick; the instruction set covers arithmetic, data movement and control.',
          'Wherever spare cores sit free, instructions run concurrently, and the model prices that parallelism.',
          'Each instruction’s price is looked up in the processor’s datasheet before any analysis may start.',
          'Only memory accesses are charged; arithmetic inside the model is free.',
          'The model runs the program on a reference laptop and reports the seconds it measured.',
        ],
        answer: 0,
        explain: 'The census has exactly three clauses, and option A carries all three. One instruction at a time. A constant tick per instruction. The honest three-family instruction set. Option B breaks the first clause — the model has no concurrency at all, and that absence is one of its named abstractions. Option C breaks the second. The census charges every instruction the same tick, on purpose, even though a division really costs more than an addition. That difference is a named caveat, not a lookup table. Option D invents a charge the census never makes — arithmetic is as chargeable as any other family. Option E breaks the counting rule — running time is a number of primitive operations, never a measurement in seconds.',
      },
      {
        q: 'Under the contract, what does “running time” mean?',
        options: [
          'The number of primitive operations the algorithm executes.',
          'The wall-clock seconds the program took on the machine that ran it.',
          'How many lines the program has.',
          'How many memory words the program occupies.',
          'The processor’s clock rate divided by the input size.',
        ],
        answer: 0,
        explain: 'Counting, not timing: running time is the number of primitive operations executed — option A. Option B is the habit the model exists to replace. Seconds fold in the machine, the compiler and the load. None of that survives comparison across machines — operation counts do. Option C confuses the program with its execution. A long program can run a constant number of lines, and a three-line loop can execute a trillion ticks. Option D prices space, not time. The space census is a separate ledger, and this chapter keeps the two apart. Option E is a dimension with no honest meaning. Clock rate per input size appears in no analysis and answers no question.',
      },
      {
        q: 'A reversed register of six distinct keys arrives for the insertion walk. What does its while line cost?',
        options: [
          '5 comparisons · 0 moves.',
          '15 comparisons · 15 moves.',
          '30 comparisons · 15 moves.',
          '12 comparisons · 10 moves.',
          '6 comparisons · 6 moves.',
        ],
        answer: 1,
        explain: 'Reversed input makes every key walk the full ladder. The key at position j tests against all j − 1 keys before it. Every test fails, and every failing test shifts. So the tests sum to 1 + 2 + 3 + 4 + 5 = 15 comparisons with 15 moves — option B. Option A is the sorted best case — one failing test per key, nothing to shift. Option C doubles the comparisons but keeps the moves. That cannot be. Tests and shifts go one per failing test, so the two agree in the worst case. And no input of size six can cost 30. Option D is our banked witness register’s honest price — between the poles, not at the ceiling. Option E prices one test and one move per key. That is neither case: the sorted register pays one test but zero moves, and no register pays a flat one-per-key on both counts.',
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
        explain: 'The input-size census prices a graph by its vertices and its edges jointly — option D. Why jointly? Because methods differ in what they walk. Some grow with the nodes; some grow with the links. A claim priced on vertices alone can be dishonest about a graph that hides its work in its edges. Options A and B each tell half the story, and neither half is safe “in every analysis”. Option C describes one particular representation. Bits on a diagonal carry no edges at all, and a graph has no self-loops here. Option E names a local maximum — one vertex’s wealth. It neither sizes the graph nor bounds any method’s work over it.',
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
        explain: 'The census in one line is option E. Name the charged operation — compares for a sort, accesses for a search. Count how often it executes. Report the leading term. The disagreement between two methods lives entirely in that term. Option A goes back to timing, the very habit counting exists to replace. Option B buries the story in bookkeeping. The once-per-run lines are constant, and the model deliberately looks past them; counting them equally is honest but useless. Option C hands the analysis to the compiler. The model counts what the algorithm does, not what an optimizer happens to speed up. Option D fixes one charged family for all programs. Memory accesses dominate some programs and are nearly absent from others. The charge is chosen per problem — never universal.',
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
            q: 'Our register arrives reversed: [91, 55, 47, 33, 28, 12]. Price the while line completely — comparisons and moves — and show the inner sum behind your totals.',
            solution: [
              'Take the reversed register and the per-key rule. The key at position $j$ must test against every one of the $j - 1$ keys before it, and reversed input makes every one of those tests fail.',
              'So, the key passes cost $1, 2, 3, 4$ and $5$ tests, in that order — one test and one move per failure.',
              'Now, sum the comparisons: $1 + 2 + 3 + 4 + 5 = 15$. The moves agree test for test: $1 + 2 + 3 + 4 + 5 = 15$ moves.',
              'Check against the general law: $n(n-1)/2 = 6 \\times 5/2 = 15$ on both counts. The pairing argument of the derivation gives the same verdict.',
              'Hence the reversed register prices the while line at fifteen comparisons and fifteen moves. That is the table\'s worst column, drawn with its bracketed sum in the figure below.',
            ],
            answer: '15 comparisons · 15 moves — the inner sum 1 + 2 + 3 + 4 + 5 = 15 = 6 × 5/2 on both counts.',
            figures: [
              {
                caption: 'The inner sum strip: the reversed register’s arriving keys pay 1, 2, 3, 4 and 5 tests. Each failing test costs one comparison and one move — the pairing bracket closes the staircase at 15 · 15.',
                svg: alg21InnerSumStripSvg(),
              },
            ],
          },
          {
            q: 'The same six values arrive already sorted: [12, 28, 33, 47, 55, 91]. Price the walk completely. Then say why no register of size six can beat your comparison total.',
            solution: [
              'Take the sorted register. Every arriving key is already greater than its left neighbour. So the very first while test fails for every key.',
              'So, each of the five key passes pays exactly one comparison and zero moves. The key seats where it stands.',
              'Now, check the floor claim. Every key must be tested at least once. The walk cannot know a key belongs where it stands without one look at the run to its left.',
              'Check the arithmetic: $1 + 1 + 1 + 1 + 1 = 5$ comparisons, $0$ moves. That is the best column of the table.',
              'Hence the sorted register prices at 5 · 0. The one-test-per-key floor is forced by the algorithm itself: five keys must each be looked at, so five comparisons is the smallest bill any input of this size can pay.',
            ],
            answer: '5 comparisons · 0 moves; the floor holds because each of the n − 1 keys must be tested at least once.',
            figures: [
              {
                caption: 'The two lanes. The already-sorted register pays one failing test per key (5 · 0, the floor). The reversed register pays the full ladder (15 · 15, the ceiling). Both registers are size six.',
                svg: alg21SortedLaneSvg(),
              },
            ],
          },
          {
            q: 'Name the three families of the honest instruction set, with two example instructions from each. Then state the one contract clause that makes the families interchangeable for pricing.',
            solution: [
              'Take the census. Arithmetic — add and divide, say — covers the computing. Data movement — load and store — covers carrying values between registers and addresses. Control — a conditional branch and a call — covers the steering.',
              'So, the three families are arithmetic, data movement and control. The honest set names them exactly.',
              'Now, the clause that makes them interchangeable: every instruction, whatever its family, takes the same constant amount of time — one tick.',
              'Check the honesty band beside it. Real machines charge division more than addition. Memories are hierarchical, and compilers rewrite code. These caveats are named, then kept anyway, because the model ranks methods correctly.',
              'Hence the families are interchangeable for pricing for one reason: the model is a contract calibrated for prediction, not a photograph of silicon.',
            ],
            answer: 'Arithmetic (add, divide), data movement (load, store), control (conditional branch, call); every instruction costs the same constant tick.',
          },
          {
            q: 'A register of ten distinct keys arrives reversed. Price the while line with the pairing argument, and write both totals.',
            solution: [
              'Take the per-key rule at $n = 10$. The key at position $j$ pays $j - 1$ tests, and all of them fail.',
              'So, the tests sum to $1 + 2 + \\cdots + 9$ — nine rungs on the ladder this time.',
              'Now, pair the outermost terms: $1 + 9 = 10$, then $2 + 8 = 10$, and so on. Nine rungs make four pairs and one middle 5. That is $4 \\times 10 + 5 = 45$.',
              'Check against the law: $n(n-1)/2 = 10 \\times 9/2 = 45$. The pairing and the closed form agree.',
              'Hence the reversed ten-key register prices at forty-five comparisons and forty-five moves. Same law, one size up.',
            ],
            answer: '45 comparisons · 45 moves — 1 + 2 + … + 9 = 45 = 10 × 9/2.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Walk the key 28 through our banked witness register [47, 33, 91, 28, 55, 12]. Write each while test as a comparison sentence. Count the tests and the moves. Then give the array once the key seats.',
            solution: [
              'Take the key 28 arriving at position $j = 4$. The run $[33, 47, 91]$ sits sorted to its left.',
              'So, the first test asks: is $91 > 28$? It is true — a failure for the run. So 91 shifts one seat right: one comparison, one move.',
              'Now, the second test asks: is $47 > 28$? True again. So 47 shifts right too: two comparisons, two moves.',
              'Check the third test: is $33 > 28$? True — the last of the run. So 33 shifts right, and the walker steps off the run\'s left edge: three comparisons, three moves.',
              'Hence the key seats at position 1, and the array reads $[28, 33, 47, 91, 55, 12]$. That is the 3 · 3 cell of the witness column — banked in chapter 1, re-priced here test by test.',
            ],
            answer: '3 comparisons · 3 moves; the array seats as [28, 33, 47, 91, 55, 12].',
          },
          {
            q: 'The triple hunt runs three nested walks over a register of ten values. Price the guard’s frequency exactly. Then explain why the counter inside it cannot be priced from the code alone.',
            solution: [
              'Take the guard over positions. It fires once for every way of choosing three different entries from the register.',
              'So, the frequency is $10 \\times 9 \\times 8 / 6 = 120$ executions. We divide by 6 because each triple of positions is generated in all six orders.',
              'Now, the counter. It increments only when the three chosen values clear the target. That is a property of the data, not of the code.',
              'Check the lesson’s two frequency classes against it. Fixed by the code alone: the guard, 120 times whatever the register holds. Decided by the input: the increment, between none and all one hundred twenty.',
              'Hence the ledger reads: guard 120, counter “depends”. An honest analysis stops there until you name the register. That stopping is exactly the cost-model census.',
            ],
            answer: 'The guard fires 120 times; the counter’s frequency is data-decided — between 0 and 120 — and cannot be priced from the code alone.',
          },
          {
            q: 'Chapter 1’s trace table walked the running-best hunt over seven readings, and it closed at best = 88 at position 5. Name the charged operation for that hunt. Price its frequency on seven readings. Then say which pattern-census shape it wears.',
            solution: [
              'Take the running-best hunt. One carried variable meets every reading once. The charged operation is the comparison of each new value against the best-so-far.',
              'So, the first reading crowns the best for free — no comparison yet. Each of the remaining readings pays exactly one comparison.',
              'Now, count: seven readings pay $7 - 1 = 6$ comparisons. The frequency is fixed by the code alone, whatever the readings hold.',
              'Check the shape against the pattern census: one pass, one crown, and every value meets the best exactly once. That is the running-best pattern — the topper hunt’s shape.',
              'Hence the trace table’s walk is priced at six comparisons on seven readings. That is a linear bill. The growth census of the next lessons will call it “one per key, minus the first crowning”.',
            ],
            answer: 'Charged operation: the best-so-far comparison; frequency 6 on seven readings; the running-best pattern.',
          },
          {
            q: 'A colleague reads your table and objects: “the worst case is 15 · 15 and the best case is 5 · 0, so insertion sort on six keys costs 10 · 7.5 — the average of the endpoints.” What is wrong with that average-of-endpoints bill? And what would an honest average-case claim have to name?',
            solution: [
              'Take the objection literally. It averages the two endpoints, as if real inputs were split half and half between reversed and sorted.',
              'So, the first defect is already visible. Nothing says real inputs sit at the endpoints. Most registers — like our witness at 12 · 10 — price between them.',
              'Now, the honest average case is an expectation. You must name a distribution over inputs of size six first. Then you average the walk’s price over that whole distribution.',
              'Check what the endpoints hide. Over all orderings of six distinct keys, the while tests average near half the ladder per key. The sorting chapter prices this honestly, and the verdict lands between the poles — but off the midpoint of 10 · 7.5.',
              'Hence the objection fails: it priced a distribution it never named. The average case is a claim about inputs as much as about code. That is exactly why the worst case, which assumes nothing, is the default contract.',
            ],
            answer: 'The average-of-endpoints assumes inputs split evenly between the two extremes; an honest average case must name a distribution over all inputs and take the true expectation.',
          },
          {
            q: 'For each hunt, name the honest charged operation and the input-size measure. (a) the shelf hunt on sorted titles. (b) the insertion walk on a register. (c) the triple hunt over a register. (d) a walk over a city map of junctions and lanes.',
            solution: [
              'Take the four hunts one at a time. Ask the two questions the census asks. What does the method actually do, over and over? And what does its work grow with?',
              'So, (a) the shelf hunt charges one comparison per look. It is priced by the number of titles $n$. Halving is only legal because the shelf is sorted.',
              'Now, (b) the insertion walk charges compares and moves. It is priced by the register length $n$ — the cell table of this lesson.',
              'Check (c): the triple hunt charges the guard comparison and the increments. It is priced by the register length $n$ — the frequency $n(n-1)(n-2)/6$ from the previous exercise.',
              'Hence (d): a city walk charges the per-lane or per-junction step. It is priced jointly by the junctions and the lanes — the graph census $|V|$ and $|E|$. A method that walks lanes must not be billed only in junctions.',
            ],
            answer: '(a) compares, by titles n; (b) compares and moves, by register length n; (c) guard comparisons, by register length n; (d) steps, by |V| and |E| jointly.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Without running the walk at all, prove both prices for any register of six distinct keys. No register can cost more than 15 · 15. And none can cost fewer than 5 comparisons. Which proof uses the algorithm’s structure, and which uses only its reach?',
            solution: [
              'Take the ceiling first. The key at position $j$ can test at most $j - 1$ times, because only $j - 1$ keys stand to its left. The run cannot offer more tests than it has members.',
              'So, the total is at most $1 + 2 + 3 + 4 + 5 = 15$ comparisons. A move can happen only on a failing test, so the moves are at most 15 too. The ceiling proof uses the algorithm’s structure: the run’s size caps the tests.',
              'Now, the floor. Every key pass must run the while test at least once. The walk cannot seat a key without looking left once. So at least $n - 1 = 5$ comparisons are forced on any register.',
              'Check what each argument leaned on. The ceiling used the run’s structure — its length. The floor used only the walk’s reach — every key must meet one test. Neither one ran the walk on any input.',
              'Hence 15 · 15 is a proved ceiling, and 5 a proved floor, for all registers of size six. They are the two poles in the figure below, with our witness between them.',
            ],
            answer: 'Ceiling: the run before position j has only j − 1 keys, so at most 15 tests and 15 moves. Floor: each of the n − 1 keys must be tested at least once, so at least 5 comparisons.',
            figures: [
              {
                caption: 'The bounds proof panel. The ceiling: the run before position j holds only j − 1 members, so the tests cap at 15 · 15. Below it, the floor: one forced test per key. Our witness sits between at 12 · 10.',
                svg: alg21BoundsProofSvg(),
              },
            ],
          },
          {
            q: 'A colleague claims: “Insertion sort is a quadratic method, so even the already-sorted register costs quadratic work.” Refute the claim with this lesson’s table. Then explain the two honest readings of “quadratic method” that keep the colleague partly right.',
            solution: [
              'Take the sorted column of the table. The already-sorted register of six keys paid $5 \\cdot 0$ — one failing test per key, nothing to shift. That is a linear bill, not a quadratic one.',
              'So, the claim as stated is false. On that friendly input the work grows at one test per key — the very shape the next lesson calls linear.',
              'Now, the first honest reading of “quadratic method”: the worst case is quadratic. The reversed register pays $n(n-1)/2$ tests, and that ceiling is what the default contract prices.',
              'Check the second honest reading. The method’s worst case is also its *tight* worst case — no smaller law bounds the reversed register from above. But the *best* case is separately linear. One adjective cannot price both cases honestly, and that is exactly why the three-case language exists.',
              'Hence the colleague mixed up the cases. “Quadratic” is true of the worst-case contract and false of the sorted register. The table — 15 · 15, 12 · 10, 5 · 0 — is the refutation, one row each.',
            ],
            answer: 'The sorted register pays 5 · 0 — linear. “Quadratic” is honest only as the worst-case (and tight worst-case) claim; the best case is separately linear, so the case must be named.',
          },
          {
            q: 'Two registers of eight values each run the triple hunt. On the first, three triples clear the target. On the second, nineteen do. Say which line prices identically on both registers, which line prices differently, and what this pair teaches about the cost model.',
            solution: [
              'Take the hunt’s two load-bearing lines. The guard tests every triple once. The increment fires only when a triple clears the target.',
              'So, the guard prices identically: $8 \\times 7 \\times 6 / 6 = 56$ executions on both registers. Its frequency is fixed by the code and the size alone.',
              'Now, the increment prices differently — three firings against nineteen. That is a data-decided frequency, just as the lesson named.',
              'Check the leading term. The guard’s 56 dominates both runs. So the two hunts still share one honest summary: work proportional to the number of triples.',
              'Hence the cost-model lesson in miniature. Fix the charged operation on the line whose frequency the code alone fixes — that line carries the shape of the work. And report the data-decided line for what it is: a distribution claim.',
            ],
            answer: 'The guard fires 56 times on both; the increment fires 3 and 19 times respectively; the code-fixed line carries the leading term, the data-decided line needs a distribution.',
          },
          {
            q: 'The two-laptops register of chapter 1 rides again. At n = 1,000,000 the quadratic method costs 1,000,000,000,000 steps, and the n lg n method costs 19,931,569. Price both runs in seconds on each laptop — 10⁹ and 10⁸ steps per second. Then verify the factor between the methods on the fast machine.',
            solution: [
              'Take the fast laptop at $10^9$ steps per second. The quadratic run costs $1{,}000{,}000{,}000{,}000 / 10^9 = 1{,}000$ s — seventeen minutes. The $n \\lg n$ run costs $19{,}931{,}569 / 10^9 \\approx 0.0199$ s — a blink.',
              'So, the slow laptop runs at $10^8$ steps per second — 100,000,000 steps every second. That multiplies both bills by ten: $10{,}000$ s for the quadratic run — nearly three hours — and about $0.199$ s for the $n \\lg n$ run.',
              'Now, verify the factor on the fast machine: $1{,}000{,}000{,}000{,}000 / 19{,}931{,}569 = 50{,}171.7$. The “fifty thousand times” of chapter 1 now carries its arithmetic.',
              'Check the lesson’s census inside the numbers. Both prices were honest only after the size was named: $n = 1{,}000{,}000$, priced by register length. And the bills are step counts divided by rates — never stopwatch readings.',
              'Hence the technology argument lands with its exact step arithmetic. The method gap of fifty thousand survives both machines. No laptop on either side of the ten-times line can close it.',
            ],
            answer: 'Fast laptop: 1,000 s versus 0.0199 s. Slow laptop: 10,000 s versus 0.199 s. The factor on the fast machine: 50,171.7 — the banked “fifty thousand times”, now computed.',
          },
        ],
      },
    ],
  },
]
