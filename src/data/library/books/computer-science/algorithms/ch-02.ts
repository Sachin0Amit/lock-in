
import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Algorithms — chapter 2 "Analysis" (whole-chapter 4-of-4: CS RUN 67,
 * 2026-12-17). The pins engine ALL GREEN before any prose (pins_alg2.py:
 * the RAM census + what we count + the insertion-sort line table 15/15
 * worst · 12/10 witness · 5/0 best + the cost-model frame; the O/Omega/
 * Theta definitions with the two exhibits — ½n²−3n held from n₀ = 22
 * after the naive n₀ = 10 failed, 2n²+3n+1 repaired to n₀ = 4 after the
 * naive n₀ = 1 failed at 6 > 4 — + the duality mirror + the property
 * census; the six-family growth table digit for digit (lg [3,7,10,13,17,20],
 * n lg n [33,664,9,966,132,877,1,660,964,19,931,569]) + the doubling
 * census 22,528/10,240 = 2.2 + the one-second quartet 100M/~4.5M/10,000/464
 * + the technology ratio 50,171.7 = n/lg n + the monotonicity census;
 * the three log laws + the base-change lg 10 = 29.90/9 = 3.32 + the handy
 * conversion 27 vs the true 29.90 + the halving quartet 5/10/20/30 with
 * the doubling rule +1 + the floor/ceiling census + lg(n!) = Θ(n lg n) at
 * ratios 0.656/0.79/0.856 + the mod census 30,031 = 59 × 509). The four
 * seats: 2.1 the RAM model and what we count, 2.2 asymptotic notation
 * priced, 2.3 the growth census table, 2.4 logarithms the slow miracle.
 * Quiz keys [0,0,1,3,4]/[0,1,1,3,2]/[0,1,3,4,0]/[0,2,1,3,1] — pairwise
 * distinct, probed free vs the live bank. Sources: the banked extracts
 * clrs3e-ch3-ref.txt (CLRS 3e ch.3) + sedgewick4e-ch14-ref.txt (§1.4).
 * STUDY-NEVER-REPRODUCE absolute: every roster, register, figure, quiz
 * item and exercise below is OUR OWN, engine-pinned in scripts/pins_alg2.py
 * and scanned per-file by scripts/scan_cs67.py.
 */

// ---------------------------------------------------------------------------
// seat 21 part part-alg21-a.ts
// ---------------------------------------------------------------------------

/* Body figure — the RAM machine strip: the three instruction families as
   labelled bands over a one-at-a-time execution lane, the constant-cost
   tick riding every instruction. */
function alg21RamCensusSvg(): string {
  const band = (y: number, name: string, items: string, fill: string, stroke: string): string =>
    `<rect x="20" y="${y}" width="470" height="44" rx="8" fill="${fill}"/>
<rect x="20" y="${y}" width="470" height="44" rx="8" fill="none" stroke="${stroke}" stroke-width="1.5"/>
<text x="34" y="${y + 26}" font-size="12.5" font-weight="700" fill="#1e293b">${name}</text>
<text x="150" y="${y + 26}" font-size="12" fill="#334155">${items}</text>`
  return `<svg viewBox="0 0 760 300" role="img" aria-label="The RAM model as three instruction bands over a one-instruction-at-a-time lane: arithmetic (add, subtract, multiply, divide, remainder, floor, ceiling), data movement (load, store, copy), and control (branch, call, return); each instruction costs one constant-time tick; the honesty caveats named below — caches, unequal instruction prices, compiler rewrites." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="380" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">THE RAM MACHINE — one instruction at a time, each a constant-cost tick</text>
  ${band(46, 'ARITHMETIC', 'add · subtract · multiply · divide · remainder · floor · ceiling', '#e2e8f0', '#2563eb')}
  ${band(100, 'DATA MOVEMENT', 'load · store · copy — any register, any address', '#e2e8f0', '#059669')}
  ${band(154, 'CONTROL', 'conditional branch · unconditional branch · call · return', '#e2e8f0', '#7c3aed')}
  <rect x="510" y="46" width="120" height="152" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
  <text x="570" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">the clock</text>
  <line x1="530" y1="92" x2="610" y2="92" stroke="#d97706" stroke-width="2"/>
  <text x="570" y="110" text-anchor="middle" font-size="11.5" fill="#64748b">every instruction</text>
  <text x="570" y="126" text-anchor="middle" font-size="11.5" fill="#64748b">costs the same</text>
  <text x="570" y="142" text-anchor="middle" font-size="11.5" fill="#64748b">constant time</text>
  <text x="570" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706">the tick</text>
  <text x="380" y="238" text-anchor="middle" font-size="12" fill="#64748b">the honesty band — caches are hierarchical, division really costs more than addition,</text>
  <text x="380" y="256" text-anchor="middle" font-size="12" fill="#64748b">and compilers rewrite your code: the model is an abstraction priced for prediction</text>
</svg>`
}

/* Body figure — the three-case ladder: worst / our witness / best as three
   rows of counted comparison cells for insertion sort on n = 6. */
function alg21ThreeCaseLadderSvg(): string {
  const cells = (n: number, fill: string, stroke: string): string => {
    let s = ''
    for (let i = 0; i < n; i++) {
      s += `<rect x="${130 + i * 26}" y="0" width="22" height="22" rx="3" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>`
    }
    return s
  }
  const row = (y: number, label: string, sub: string, n: number, fill: string, stroke: string, tail: string): string =>
    `<g transform="translate(0,${y})">
    ${cells(n, fill, stroke)}
    <text x="16" y="15" font-size="12.5" font-weight="700" fill="#1e293b">${label}</text>
    <text x="16" y="30" font-size="11" fill="#64748b">${sub}</text>
    <text x="${130 + n * 26 + 14}" y="15" font-size="12" fill="#334155">${tail}</text>
  </g>`
  return `<svg viewBox="0 0 760 320" role="img" aria-label="The three-case ladder for insertion sort on six keys: the worst case (reversed input) costs fifteen comparisons and fifteen moves; the banked chapter-one witness array 47 33 91 28 55 12 sits between at twelve comparisons and ten moves; the best case (already sorted) costs five comparisons and zero moves." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="380" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">THE THREE-CASE LADDER — insertion sort priced on n = 6</text>
  <text x="380" y="46" text-anchor="middle" font-size="12" fill="#64748b">each cell is one comparison: the inner-loop sum n(n-1)/2 = 15 derived below</text>
  <g transform="translate(0,64)">
    ${row(0, 'WORST', 'reversed input', 15, '#e2e8f0', '#dc2626', '15 comparisons · 15 moves')}
    ${row(44, 'OURS', 'the banked witness', 12, '#e2e8f0', '#2563eb', '12 comparisons · 10 moves')}
    ${row(88, 'BEST', 'already sorted', 5, '#e2e8f0', '#059669', '5 comparisons · 0 moves')}
  </g>
  <text x="380" y="234" text-anchor="middle" font-size="12" fill="#64748b">the key loop runs n - 1 = 5 times; the worst case walks every key to the front:</text>
  <text x="380" y="252" text-anchor="middle" font-size="12" fill="#64748b">2 + 3 + 4 + 5 + 6 = 20 shifts of position but 1 + 2 + 3 + 4 + 5 = 15 comparisons</text>
  <text x="380" y="270" text-anchor="middle" font-size="12" fill="#64748b">— each key at position j compares against the sorted run until it fails or falls off,</text>
  <text x="380" y="288" text-anchor="middle" font-size="12" fill="#64748b">so the worst case prices the inner sum at j - 1 per key for j = 2 through n</text>
</svg>`
}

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
  <text x="76" y="120" font-size="12.5" font-weight="700" fill="#059669">SORTED LANE</text>
  <text x="76" y="138" font-size="11.5" fill="#64748b">every first test</text>
  <text x="76" y="153" font-size="11.5" fill="#64748b">fails at once</text>
  ${bestCells}
  <rect x="762" y="96" width="128" height="58" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="826" y="120" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">total 5 · 0</text>
  <text x="826" y="140" text-anchor="middle" font-size="11.5" fill="#64748b">the floor</text>
  <text x="76" y="240" font-size="12.5" font-weight="700" fill="#dc2626">REVERSED LANE</text>
  <text x="76" y="258" font-size="11.5" fill="#64748b">every key runs</text>
  <text x="76" y="273" font-size="11.5" fill="#64748b">the full ladder</text>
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

// ---------------------------------------------------------------------------
// seat 22 part part-alg22-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 67 · algorithms ch.2 · seat 2.2 ‘Asymptotic Notation:        */
/*  Big-Oh Honestly, Definitions Priced’ — part A: the two part-A      */
/*  SVG builders (DLD slate palette) + the first third of the         */
/*  lesson blocks (the opening from step counts to classes, the O      */
/*  definition priced, the Omega mirror, and the Theta sandwich        */
/*  with its own exhibit).                                             */
/* ------------------------------------------------------------------ */

/* Body figure — the sandwich: one n-axis with f(n) = ½n² − 3n
   squeezed between c₁·g = ¼n² and c₂·g = ½n² past the verified
   witness n₀ = 22 (the naive n₀ = 10 failed: 25 > 20). */
function alg22SandwichSvg(): string {
  const x0 = 90, x1 = 880, yBase = 250, yTop = 70
  const nMax = 60, valMax = 1800
  const px = (n: number): number => x0 + (n / nMax) * (x1 - x0)
  const py = (v: number): number => yBase - (v / valMax) * (yBase - yTop)
  const path = (f: (n: number) => number, from: number, to: number): string => {
    let d = ''
    for (let n = from; n <= to; n += 1) {
      d += `${n === from ? 'M' : ' L'} ${px(n).toFixed(1)} ${py(f(n)).toFixed(1)}`
    }
    return d
  }
  const f = (n: number): number => 0.5 * n * n - 3 * n
  const lo = (n: number): number => 0.25 * n * n
  const hi = (n: number): number => 0.5 * n * n
  let hold = ''
  for (let n = 22; n <= nMax; n += 2) {
    hold += `<rect x="${px(n)}" y="${py(hi(n))}" width="${px(n + 2) - px(n)}" height="${py(lo(n)) - py(hi(n))}" fill="#2563eb" opacity="0.10"/>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 330" role="img" aria-label="The Theta sandwich: the curve f of n equals one half n squared minus three n, drawn between the dashed lower curve one quarter n squared and the dashed upper curve one half n squared. To the right of the verified witness n zero equals 22 the curve stays inside the band, shaded light; to its left the curve dips below the lower dashed curve — the naive n zero equals 10 failed because one quarter of 100 makes 25, which is greater than f of 10 equals 20." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE SANDWICH — ½n² − 3n held between ¼n² and ½n²</text>
  <line x1="${x0}" y1="${yBase}" x2="${x1}" y2="${yBase}" stroke="#64748b" stroke-width="1.5"/>
  <line x1="${x0}" y1="${yBase}" x2="${x0}" y2="${yTop - 14}" stroke="#64748b" stroke-width="1.5"/>
  <text x="${x1 - 8}" y="${yBase + 22}" text-anchor="end" font-size="12" fill="#64748b">n</text>
  ${hold}
  <path d="${path(f, 2, nMax)}" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <path d="${path(lo, 2, nMax)}" fill="none" stroke="#059669" stroke-width="1.6" stroke-dasharray="6 4"/>
  <path d="${path(hi, 2, nMax)}" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="6 4"/>
  <line x1="${px(22)}" y1="${yTop - 8}" x2="${px(22)}" y2="${yBase}" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="3 3"/>
  <text x="${px(22)}" y="${yTop - 14}" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">n₀ = 22 (the verified witness)</text>
  <text x="${px(12)}" y="${yBase + 22}" text-anchor="middle" font-size="11.5" fill="#64748b">12</text>
  <text x="${px(30)}" y="${py(f(30)) - 10}" text-anchor="start" font-size="12.5" font-weight="700" fill="#2563eb">f(n) = ½n² − 3n</text>
  <text x="${px(48)}" y="${py(lo(48)) + 16}" text-anchor="start" font-size="12" font-weight="700" fill="#059669">c₁g = ¼n²</text>
  <text x="${px(42)}" y="${py(hi(42)) - 10}" text-anchor="start" font-size="12" font-weight="700" fill="#dc2626">c₂g = ½n²</text>
  <circle cx="${px(10)}" cy="${py(f(10))}" r="4.5" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/>
  <text x="${px(10) - 10}" y="${py(f(10)) + 24}" text-anchor="start" font-size="11.5" fill="#dc2626">n = 10: f = 20 &lt; 25 = ¼n² — the naive n₀ fails</text>
</svg>`
}

/* Body figure — the three bands: O, Omega and Theta as three labelled
   regions over the same pair of curves, one panel per notation. */
function alg22ThreeBandsSvg(): string {
  const panel = (cx: number, title: string, region: string, color: string, draw: 'O' | 'OMEGA' | 'THETA'): string => {
    const gx = cx - 130, gy = 110, gw = 260, gh = 150
    const px = (n: number): number => gx + (n / 20) * gw
    const py = (v: number): number => gy + gh - (v / 220) * gh
    let art = ''
    if (draw === 'O' || draw === 'THETA') {
      let band = ''
      for (let n = 10; n <= 20; n += 1) {
        band += `<rect x="${px(n)}" y="${py(6 * n)}" width="${px(n + 1) - px(n)}" height="${py(0) - py(6 * n)}" fill="${color}" opacity="0.10"/>`
      }
      art += band
      art += `<path d="M ${px(2)} ${py(200)} L ${px(6)} ${py(70)} L ${px(10)} ${py(30)} L ${px(20)} ${py(6)}" fill="none" stroke="#2563eb" stroke-width="1.8"/>`
      art += `<path d="M ${px(0)} ${py(6)} L ${px(20)} ${py(198)}" fill="none" stroke="${color}" stroke-width="1.5" stroke-dasharray="5 4"/>`
      art += `<line x1="${px(10)}" y1="${gy + gh}" x2="${px(10)}" y2="${gy}" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>`
    }
    if (draw === 'OMEGA' || draw === 'THETA') {
      let band = ''
      for (let n = 10; n <= 20; n += 1) {
        band += `<rect x="${px(n)}" y="${py(3 * n)}" width="${px(n + 1) - px(n)}" height="${py(0) - py(3 * n)}" fill="#059669" opacity="0.10"/>`
      }
      art += band
      art += `<path d="M ${px(2)} ${py(190)} L ${px(6)} ${py(66)} L ${px(10)} ${py(28)} L ${px(20)} ${py(4)}" fill="none" stroke="#2563eb" stroke-width="1.8"/>`
      art += `<path d="M ${px(0)} ${py(3)} L ${px(20)} ${py(99)}" fill="none" stroke="#059669" stroke-width="1.5" stroke-dasharray="5 4"/>`
      if (draw === 'OMEGA') {
        art += `<line x1="${px(10)}" y1="${gy + gh}" x2="${px(10)}" y2="${gy}" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>`
      }
    }
    if (draw === 'THETA') {
      art += `<path d="M ${px(2)} ${py(195)} L ${px(6)} ${py(68)} L ${px(10)} ${py(29)} L ${px(20)} ${py(5)}" fill="none" stroke="#2563eb" stroke-width="1.8"/>`
    }
    return `<g>
      <text x="${cx}" y="${gy - 40}" text-anchor="middle" font-size="13.5" font-weight="700" fill="${color}">${title}</text>
      <text x="${cx}" y="${gy - 20}" text-anchor="middle" font-size="11.5" fill="#64748b">${region}</text>
      <rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="none" stroke="#94a3b8" stroke-width="1.2"/>
      <line x1="${gx}" y1="${gy + gh}" x2="${gx + gw}" y2="${gy + gh}" stroke="#64748b" stroke-width="1.2"/>
      ${art}
      <text x="${gx + gw - 4}" y="${gy + gh + 16}" text-anchor="end" font-size="11.5" fill="#64748b">n →</text>
      <text x="${px(10.4)}" y="${gy + gh + 16}" text-anchor="start" font-size="11.5" fill="#64748b">n₀</text>
    </g>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 340" role="img" aria-label="The three bands of asymptotic notation as three panels over one pair of curves. Big-Oh: past n zero the curve f stays at or below a constant multiple c times g — the upper band. Big-Omega: past n zero the curve f stays at or above a constant multiple c times g — the lower band. Big-Theta: past n zero the curve f stays between c one times g and c two times g — both bands at once, the tight sandwich." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE THREE BANDS — one pair of curves, three honest claims</text>
  <text x="470" y="46" text-anchor="middle" font-size="12" fill="#64748b">every claim holds only past its n₀ — “eventually”, never “everywhere”</text>
  ${panel(165, 'O — the upper band', 'f stays at or below c·g', '#dc2626', 'O')}
  ${panel(470, 'Ω — the lower band', 'f stays at or above c·g', '#059669', 'OMEGA')}
  ${panel(775, 'Θ — both bands at once', 'c₁g ≤ f ≤ c₂g', '#2563eb', 'THETA')}
</svg>`
}

export const blocks22a: Block[] = [
  {
    kind: 'heading',
    text: 'From step counts to growth classes: why three symbols',
  },
  {
    kind: 'para',
    text: 'The previous lesson ended with a law waiting for its name: the reversed register prices the while line at $n(n-1)/2$ tests — fifteen at six keys — and that quadratic spine is the whole reason one method loses to another. But a claim like "about $n^2$ steps, eventually, up to a constant factor" is doing three jobs at once, and a careful discipline refuses to let one symbol carry three meanings. *About* is a two-sided claim: no better and no worse. *Eventually* admits the claim may be false on small inputs and demands a threshold after which it holds. *Up to a constant factor* forgives the coefficient and the lower-order terms. Each of the three half-truths on its own — the ceiling, the floor, the tight sandwich — is useful enough to deserve its own name, and this lesson prices all three honestly.',
  },
  {
    kind: 'para',
    text: 'The three names are Big-Oh, Big-Omega and Big-Theta, written $O$, $\\Omega$, $\\Theta$, and the census you should carry from the start is the exam bench\'s own three-liner: **$O$ bounds from above, $\\Omega$ bounds from below, $\\Theta$ pins from both sides**. Before the definitions arrive, notice what each is *for*. The worst case of the insertion walk is a ceiling claim — no input of size $n$ costs more than $n(n-1)/2$ tests, and the sorted register\'s $n-1$ tests are a floor claim — no input of size $n$ can cost less. When the two claims meet on the same shape, the class is tight, and that meeting is the sandwich this lesson draws.',
  },
  {
    kind: 'heading',
    text: 'O priced: the upper bound with its two constants',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The O census (the set definition, banked)',
    text: 'For a given function $g(n)$, $O(g(n))$ is the **set** of functions $f(n)$ for which there exist **positive constants $c$ and $n_0$** such that $0 \\le f(n) \\le c \\cdot g(n)$ **for all $n \\ge n_0$**. Read it as a promise with two dials: choose a multiple $c$ of $g$, and a threshold $n_0$; past the threshold, $f$ never again rises above the multiple. The claim is *eventual* — nothing is said about small $n$ — and it is *up to a constant* — the coefficient of $g$ is forgiven.',
  },
  {
    kind: 'para',
    text: 'Two readings of the same set are worth pricing immediately, because exams ask both. As a bound on a **function**: $n^2 + 10n = O(n^2)$, since past $n_0 = 10$ the $10n$ rider never again reaches the leading $n^2$, and a single multiple — $c = 2$, say — covers the whole pair. As a bound on an **algorithm**: "insertion sort\'s worst case is $O(n^2)$" means some function of that shape bounds every input\'s cost from above — the blanket of the previous lesson, now with its constants on the table. Both readings survive the same audit: exhibit the constants, verify the inequality past the threshold. No constants, no proof — the numbers are part of the claim, not decoration.',
  },
  {
    kind: 'para',
    text: 'A small census table holds the three claims side by side, with the witnesses this book will actually price. Read each row as a full sentence with blanks filled: *such-and-such a function makes the such-and-such claim, with these constants, past this threshold*. The witnesses are all ours: the second exhibit of this lesson, the sorted register of the previous one, and the sandwich exhibit that opened this seat.',
  },
  {
    kind: 'table',
    caption: 'The three notations at a glance — the claim each makes, the shape of its definition, and the witness this chapter prices for each.',
    head: ['notation', 'the honest claim', 'the definition’s shape', 'our witness'],
    rows: [
      ['O', 'at most, eventually — the ceiling', '0 ≤ f(n) ≤ c·g(n) for all n ≥ n₀', '2n² + 3n + 1 ≤ 4n² from n₀ = 4'],
      ['Ω', 'at least, eventually — the floor', '0 ≤ c·g(n) ≤ f(n) for all n ≥ n₀', 'the sorted bill n − 1 ≥ ½n from n₀ = 2'],
      ['Θ', 'trapped between multiples — the tight sandwich', '0 ≤ c₁g(n) ≤ f(n) ≤ c₂g(n) for all n ≥ n₀', '½n² − 3n between ¼n² and ½n² from n₀ = 22'],
    ],
  },
  {
    kind: 'para',
    text: 'One habit the table should install before the definitions deepen: when you write any bound sentence, write it *with its witnesses in reach*. The three-liner of the exam bench — O above, Ω below, Θ tight — is not three facts to memorise but three *audits* to be able to perform, and every audit ends at the same place: a constant or two, a threshold, and a check that the inequality holds past it. The rest of the lesson is that audit performed honestly four times, twice with a naive witness that fails and gets repaired.',
  },
  {
    kind: 'heading',
    text: 'Ω priced: the lower-bound mirror',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The Ω census (the set definition, banked)',
    text: 'For a given function $g(n)$, $\\Omega(g(n))$ is the **set** of functions $f(n)$ for which there exist **positive constants $c$ and $n_0$** such that $0 \\le c \\cdot g(n) \\le f(n)$ **for all $n \\ge n_0$**. The mirror image of $O$: past the threshold, $f$ never again dips *below* the chosen multiple of $g$. Lower bounds are the honesty devices of the discipline — they are what stop a "fast" claim from being wishful — and the classic one is already banked: the sorted register\'s $n - 1$ tests say the walk\'s best case is $\\Omega(n)$, because no method that must look at every key can do better than constant work per key.',
  },
  {
    kind: 'para',
    text: 'There is a second, subtler Ω-sentence hiding inside that banked floor, and it deserves daylight because the exam bench loves it. The best case is the *friendliest* input\'s bill — but a lower bound on the best case is automatically a lower bound on **every** input, since every input costs at least what the friendliest one costs. So the sentence "the walk\'s best case is $\\Omega(n)$" immediately upgrades to "the walk\'s running time — no case named, the blanket over all inputs — is $\\Omega(n)$". Upper bounds flow from the worst case downward over all inputs; lower bounds flow from the best case upward over all inputs; and the walk\'s honest two-sided dossier therefore reads: every input costs at most $O(n^2)$ tests, every input costs at least $\\Omega(n)$ tests, and neither sentence alone says what a *typical* input costs — that gap, between the blanket ceiling and the blanket floor, is exactly where the three-case discipline of the previous lesson lives.',
  },
  {
    kind: 'heading',
    text: 'Θ priced: the sandwich, and why it is the honest "about"',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The Θ census (the set definition, banked)',
    text: 'For a given function $g(n)$, $\\Theta(g(n))$ is the **set** of functions $f(n)$ for which there exist **positive constants $c_1$, $c_2$ and $n_0$** such that $0 \\le c_1 \\cdot g(n) \\le f(n) \\le c_2 \\cdot g(n)$ **for all $n \\ge n_0$**. The curve is *sandwiched*: past the threshold it stays between a lower multiple and an upper multiple of the same shape $g$. This is what "about $g$" honestly means — not approximately equal, not eventually equal, but eventually trapped between constant multiples, forever.',
  },
  {
    kind: 'figure',
    caption: 'The sandwich drawn on our own exhibit: f(n) = ½n² − 3n held between c₁g = ¼n² and c₂g = ½n² past the verified witness n₀ = 22. Left of the witness the curve dips below the lower dashed line — the naive n₀ = 10 fails because ¼·100 = 25 exceeds f(10) = 20.',
    svg: alg22SandwichSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. The sandwich priced on our own exhibit',
    steps: [
      'Take our own curve $f(n) = \\tfrac{1}{2}n^2 - 3n$ — a quadratic with a subtracting rider, exactly the shape of the insertion walk\'s worst bill $n(n-1)/2 = \\tfrac{1}{2}n^2 - \\tfrac{1}{2}n$, minus a heavier fee.',
      'So, try the sandwich with the leading-coefficient pair: $c_2 = \\tfrac{1}{2}$ on top and $c_1 = \\tfrac{1}{4}$ beneath, both against $g(n) = n^2$.',
      'Now, verify the two sides at an honest witness: at $n_0 = 22$ the curve reads $\\tfrac{1}{2}(484) - 66 = 176$, the lower multiple reads $\\tfrac{1}{4}(484) = 121$, and the upper multiple reads $\\tfrac{1}{2}(484) = 242$ — and $121 \\le 176 \\le 242$ holds.',
      'Check the failure that taught the witness its value: the naive $n_0 = 10$ attempt fails on the lower side, because $\\tfrac{1}{4}(100) = 25$ while $f(10) = 20$ — the curve is still *below* its lower band at ten, the $-3n$ rider still dragging.',
      'Hence $\\tfrac{1}{2}n^2 - 3n \\in \\Theta(n^2)$ with the constants $c_1 = \\tfrac{1}{4}$, $c_2 = \\tfrac{1}{2}$, $n_0 = 22$ — engine-verified for every $n \\ge 22$ — and the exhibit\'s moral: the constants and the threshold are part of the proof, chosen, checked, and reported, never waved at.',
    ],
  },
  {
    kind: 'para',
    text: 'One subtlety of the exhibit is worth a second look, because it recurs in every sandwich you will ever verify. The upper side needed no patience at all: $f(n) = \\tfrac{1}{2}n^2 - 3n \\le \\tfrac{1}{2}n^2$ for every positive $n$, since the subtracting rider only ever lowers the curve — the upper multiple can sit exactly at the leading coefficient, $c_2 = \\tfrac{1}{2}$, from $n_0$ small. All the patience was spent on the *lower* side, where the same subtracting rider pulls the curve under small multiples of $n^2$ until $n$ grows enough for the $n^2$ term to assert itself. Sandwiches with heavy subtracting riders have honest ceilings quickly and honest floors only eventually — which is precisely why the definition demands both constants *and* the threshold.',
  },
  {
    kind: 'figure',
    caption: 'The three bands over one pair of curves: O keeps f at or below c·g past n₀, Ω keeps f at or above c·g past n₀, and Θ keeps f between c₁g and c₂g — the two bands at once, the tight sandwich.',
    svg: alg22ThreeBandsSvg(),
  },
  {
    kind: 'para',
    text: 'The three panels close the lesson\'s first arc, and the census they draw is worth saying in one breath: $O$ is the ceiling, $\\Omega$ is the floor, $\\Theta$ is the room between them. Notice, too, what every panel shares and every definition demands: the vertical line at $n_0$. None of the three claims is a promise about all $n$ — each is a promise about *eventually* — and the discipline of drawing the threshold on every picture is what keeps "eventually" honest instead of decorative. The next third prices the second exhibit — the upper bound whose naive threshold *fails*, and the honest recompute that repairs it — then the theorem that ties the sandwich to the two one-sided bounds, and the mirror rule examiners love to ask in either direction.',
  },
]

// ---------------------------------------------------------------------------
// seat 22 part part-alg22-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 67 · algorithms ch.2 · seat 2.2 — part B: the exhibit-two   */
/*  SVG builder (DLD slate palette) + the middle third of the lesson  */
/*  blocks (the naive-witness exhibit priced, the sandwich theorem,   */
/*  the duality mirror, the property census, the abuse of notation).  */
/* ------------------------------------------------------------------ */

/* Body figure — the second exhibit drawn: 2n² + 3n + 1 against 4n²,
   the naive n₀ = 1 failing at n = 1 (6 > 4), the honest witness
   n₀ = 4 holding (45 ≤ 64), the band past the witness. */
function alg22ExhibitTwoSvg(): string {
  const x0 = 90, x1 = 880, yBase = 250, yTop = 70
  const nMax = 20, valMax = 1600
  const px = (n: number): number => x0 + (n / nMax) * (x1 - x0)
  const py = (v: number): number => yBase - (v / valMax) * (yBase - yTop)
  const path = (f: (n: number) => number, from: number, to: number): string => {
    let d = ''
    for (let n = from; n <= to; n += 0.5) {
      d += `${n === from ? 'M' : ' L'} ${px(n).toFixed(1)} ${py(f(n)).toFixed(1)}`
    }
    return d
  }
  const f = (n: number): number => 2 * n * n + 3 * n + 1
  const cg = (n: number): number => 4 * n * n
  let hold = ''
  for (let n = 4; n <= nMax; n += 0.5) {
    hold += `<rect x="${px(n)}" y="${py(cg(n))}" width="${px(n + 0.5) - px(n)}" height="${py(0) - py(cg(n))}" fill="#059669" opacity="0.08"/>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 330" role="img" aria-label="The second exhibit: the curve 2n squared plus 3n plus 1 drawn against the multiple 4n squared. At n equal to 1 the curve reads 6 and the multiple only 4 — the naive threshold n zero equals 1 fails, 6 greater than 4. The honest witness n zero equals 4 holds: the curve reads 45 and the multiple 64, and past the witness the curve stays under the multiple forever, the band shaded light." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE NAIVE WITNESS FAILS — 2n² + 3n + 1 = O(n²) priced honestly</text>
  <line x1="${x0}" y1="${yBase}" x2="${x1}" y2="${yBase}" stroke="#64748b" stroke-width="1.5"/>
  <line x1="${x0}" y1="${yBase}" x2="${x0}" y2="${yTop - 14}" stroke="#64748b" stroke-width="1.5"/>
  <text x="${x1 - 8}" y="${yBase + 22}" text-anchor="end" font-size="12" fill="#64748b">n</text>
  ${hold}
  <path d="${path(f, 1, nMax)}" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <path d="${path(cg, 0, nMax)}" fill="none" stroke="#059669" stroke-width="1.6" stroke-dasharray="6 4"/>
  <line x1="${px(4)}" y1="${yTop - 8}" x2="${px(4)}" y2="${yBase}" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="3 3"/>
  <text x="${px(4)}" y="${yTop - 14}" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">n₀ = 4 — the honest witness</text>
  <circle cx="${px(1)}" cy="${py(f(1))}" r="4.5" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/>
  <text x="${px(1) + 12}" y="${py(f(1)) - 12}" text-anchor="start" font-size="11.5" font-weight="700" fill="#dc2626">n = 1: 6 &gt; 4 — the naive n₀ = 1 fails here</text>
  <circle cx="${px(4)}" cy="${py(f(4))}" r="4.5" fill="#e2e8f0" stroke="#059669" stroke-width="1.6"/>
  <text x="${px(4) + 12}" y="${py(f(4)) + 4}" text-anchor="start" font-size="11.5" font-weight="700" fill="#059669">n = 4: 45 ≤ 64 — the witness holds</text>
  <text x="${px(13)}" y="${py(f(13)) + 22}" text-anchor="start" font-size="12.5" font-weight="700" fill="#2563eb">f(n) = 2n² + 3n + 1</text>
  <text x="${px(15)}" y="${py(cg(15)) - 12}" text-anchor="start" font-size="12.5" font-weight="700" fill="#059669">c·g = 4n², c = 4</text>
</svg>`
}

export const blocks22b: Block[] = [
  {
    kind: 'heading',
    text: 'The second exhibit: a naive witness, caught failing',
  },
  {
    kind: 'para',
    text: 'The first exhibit taught that constants are part of the proof; the second teaches that the *threshold* is part of the proof too, and it does so by being caught in the act. The claim is the classical one — $2n^2 + 3n + 1 = O(n^2)$ — and the tempting shortcut is to say "the leading term is $2n^2$, which is at most a constant times $n^2$, so done". The shortcut hides a decision: *which* constant, and *from where*. Price it honestly and the hiding stops.',
  },
  {
    kind: 'para',
    text: 'Try the lazy witness first: $c = 4$, $n_0 = 1$. The verification asks one question — does $2n^2 + 3n + 1 \\le 4n^2$ hold for **every** $n \\ge 1$? At $n = 1$ the claim reads $2 + 3 + 1 \\le 4$, that is, $6 \\le 4$ — **false**. The naive witness fails at the very first point it was supposed to cover: the riders $3n + 1$, exactly the terms the growth-class language promises to forgive, are still heavier than the gap between $2n^2$ and $4n^2$ when $n$ is small. The definition does not forgive early misbehaviour; it only promises that misbehaviour *ends*. So the honest repair: keep $c = 4$ and move the threshold to $n_0 = 4$, where the claim reads $2(16) + 12 + 1 = 45 \\le 64 = 4(16)$ — true — and the engine confirms the inequality holds for **every** $n \\ge 4$. The two dials do their work together: with this pair, the curve never again rises above the multiple; past the witness, the shaded band of the figure below is the claim.',
  },
  {
    kind: 'figure',
    caption: 'The second exhibit: 2n² + 3n + 1 against 4n². The naive n₀ = 1 fails at its first covered point — 6 > 4 — while the honest witness n₀ = 4 holds (45 ≤ 64) and the band past it is the claim, held forever.',
    svg: alg22ExhibitTwoSvg(),
  },
  {
    kind: 'para',
    text: 'Two morals, both banked. First: a growth-class claim is a *verifiable* claim — a sceptic may demand your constants and your threshold, and at every point past the threshold the inequality must hold, not merely at a few sampled points. Second: the riders are forgiven only *eventually*. Between $n = 1$ and $n = 4$ the curve rides above $\\tfrac{1}{4}$ of nothing and breaks through ceilings; the analysis does not deny this, it declines to care, because the whole technology argument — the fifty-thousand-times gaps of the previous lesson — lives in what happens for large $n$, and for large $n$ the riders are noise. "Eventually" is not a hand-wave; it is a line on the graph, with its number on it.',
  },
  {
    kind: 'heading',
    text: 'The sandwich theorem: Θ is O and Ω together',
  },
  {
    kind: 'derivation',
    title: 'The Θ theorem derived (both directions)',
    statement: 'Show that $f(n) = \\Theta(g(n))$ if and only if $f(n) = O(g(n))$ and $f(n) = \\Omega(g(n))$.',
    steps: [
      {
        label: 'The sandwich direction',
        explanation: 'Suppose $f = \\Theta(g)$: there are $c_1, c_2, n_0$ with $c_1 g \\le f \\le c_2 g$ for all $n \\ge n_0$. The right half of the sandwich, $f \\le c_2 g$, is *already* an $O$-claim with constants $c_2, n_0$. The left half, $c_1 g \\le f$, is *already* an $\\Omega$-claim with constants $c_1, n_0$. Both one-sided memberships fall out of the sandwich with zero further work.',
      },
      {
        label: 'The assembly direction',
        explanation: 'Suppose $f = O(g)$ with constants $c_2, n_2$ and $f = \\Omega(g)$ with constants $c_1, n_1$. Set $n_0 = \\max(n_1, n_2)$: past the larger threshold, *both* one-sided inequalities hold at once, so $c_1 g \\le f \\le c_2 g$ for all $n \\ge n_0$ — the sandwich is assembled from the two halves, with the patience of the two thresholds combined.',
      },
      {
        label: 'Why the max matters',
        explanation: 'The two one-sided claims may turn honest at different thresholds — the second exhibit\'s upper claim needed $n_0 = 4$ while a lower claim on the same curve might settle earlier or later. The sandwich inherits the *later* of the two: a claim is only as eventual as its slowest half.',
      },
    ],
    result: '$f = \\Theta(g)$ exactly when the ceiling and the floor agree on the shape — the sandwich $c_1 g \\le f \\le c_2 g$ is the two one-sided bounds welded at $n_0 = \\max(n_1, n_2)$.',
  },
  {
    kind: 'para',
    text: 'The theorem is the working analyst\'s favourite shortcut, used in whichever direction is cheaper. Most often the two one-sided claims are easy — an upper bound by eyeballing a loop, a lower bound by exhibiting one expensive input — and the theorem welds them into the tight class without ever drawing the sandwich\'s two constants directly. The first exhibit now closes cleanly both ways: the ceiling holds with $c_2 = \\tfrac{1}{2}$ from the start (the subtracting rider only lowers), the floor holds with $c_1 = \\tfrac{1}{4}$ once $n \\ge 22$, and the theorem converts the pair into $\\tfrac{1}{2}n^2 - 3n = \\Theta(n^2)$ — the same verdict the sandwich verified directly.',
  },
  {
    kind: 'para',
    text: 'The same weld closes the dossier this chapter opened on the walk itself, and it is worth watching it close because the pattern repeats in every algorithm chapter to come. The worst bill $T(n) = n(n-1)/2 = \\tfrac{1}{2}n^2 - \\tfrac{1}{2}n$ has the exact architecture of the first exhibit: a leading quadratic, a lighter subtracting rider. The ceiling side is free — the rider only subtracts, so $T(n) \\le \\tfrac{1}{2}n^2$ from the start. The floor side needs one rearrangement — $\\tfrac{1}{4}n^2 \\le T(n)$ exactly when $n \\ge 2$. The theorem welds the pair: the walk\'s **worst case is $\\Theta(n^2)$**, and the exercises price the sandwich fully. Notice what the language just bought us: chapter 1 needed two laptops and a trillion steps to *say* the quadratic method loses; this lesson can now say it in three symbols, carry the proof in two constants, and hand the whole claim to the sorting chapter as a banked fact.',
  },
  {
    kind: 'heading',
    text: 'The duality theorem: read the mirror',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The duality census (banked, CLRS theorem 3.1)',
    text: 'For any two functions $f(n)$ and $g(n)$: $f(n) = O(g(n))$ **if and only if** $g(n) = \\Omega(f(n))$. The proof is one reflection: $f \\le c \\cdot g$ for all $n \\ge n_0$ rearranges, term for term, into $\\tfrac{1}{c} f \\le g$ — an $\\Omega$-claim about $g$ against $f$, with constant $\\tfrac{1}{c}$ and the same threshold. Upper bounds and lower bounds are the same information, read from opposite ends of the inequality.',
  },
  {
    kind: 'para',
    text: 'The mirror earns its keep whenever one direction is easier to see than the other. Saying "every input costs at most $n(n-1)/2$ tests" (an $O$-claim about the walk) is, by duality, the same sentence as "$n^2$ is $\\Omega$ of the walk\'s cost" — and examiners happily ask the question from either end, expecting you to recognise its reflection. A working habit follows: when a bound question feels stuck, flip it through the mirror and see whether the flipped sentence is one you have already banked.',
  },
  {
    kind: 'heading',
    text: 'The property census and the abuse of notation',
  },
  {
    kind: 'para',
    text: 'The three notations carry a small census of algebraic properties, and the census repays learning because objective papers sample it directly. $O$ is **transitive** — $f = O(g)$ and $g = O(h)$ imply $f = O(h)$, the constants multiplying through — and **reflexive** — $f = O(f)$ with $c = 1$ — but **not symmetric**: $n = O(n^2)$ is true while $n^2 = O(n)$ is false, so $O$ cannot be an equivalence. $\\Theta$, holding from both sides, *is* an equivalence relation: reflexive, symmetric and transitive — the partition of the growth world into honest "same shape" classes. And the mirror of duality reads as **transpose symmetry**: $f = O(g)$ exactly when $g = \\Omega(f)$ — the one property that relates two different notations rather than one notation to itself.',
  },
  {
    kind: 'table',
    caption: 'The property census — which relations each notation carries, and the one property that bridges two of them.',
    head: ['property', 'O', 'Ω', 'Θ'],
    rows: [
      ['reflexive — f R f holds', 'yes, c = 1', 'yes, c = 1', 'yes, c₁ = c₂ = 1'],
      ['symmetric — f R g implies g R f', 'no — n = O(n²) but not the reverse', 'no — the same mirror failure', 'yes — the sandwich flips'],
      ['transitive — f R g and g R h give f R h', 'yes — constants multiply through', 'yes — constants multiply through', 'yes — both sides chain'],
      ['an equivalence relation', 'no — symmetry fails', 'no — symmetry fails', 'yes — the partition of same-shape classes'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the census honestly and it tells you what each notation is *for*. Transitivity makes $O$ the working tool for stacking claims — a bound on a loop body composes with a bound on the loop count into a bound on the whole program, and the composition is legal precisely because the constants multiply through. Reflexivity is the sanity check that no function is a stranger to its own class. Symmetry — or its failure — is the classification question: only $\\Theta$ sorts functions into same-shape families, which is why the tight verdict, never the one-sided one, is what the bench asks for when it asks for "the" complexity. And the transpose bridge is the translator\'s tool: it converts a sentence you have into a sentence you need, at the cost of one division.',
  },
  {
    kind: 'para',
    text: 'One confession closes the middle third. Writing $f(n) = O(g(n))$ is, strictly, an abuse of notation: $O(g(n))$ is a *set*, the equal sign points the wrong way, and the honest full form is membership — $f(n) \\in O(g(n))$, exactly as this lesson has been quietly writing. The community keeps the equal sign anyway, because it is lighter on the page and unambiguous in context; but the exam bench knows the trap hiding inside it: the "=" is one-way. From $2n^2 + 3n + 1 = O(n^2)$ you may not "subtract" to conclude anything about $O(n^2) - 2n^2$ — the set-membership reading forbids the algebra the equal sign appears to license. Know the convention, keep it, and never let it write a cheque the definitions will not cash.',
  },
]

// ---------------------------------------------------------------------------
// seat 22 part part-alg22-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 67 · algorithms ch.2 · seat 2.2 — part C: the three part-C  */
/*  SVG builders (DLD slate palette) + the last third of the lesson   */
/*  blocks (the exam census and the trap, the close, the terms, the   */
/*  pinned quiz, and the thirteen exercises with solution figures).   */
/* ------------------------------------------------------------------ */

/* Solution figure — the two verification panels of the second exhibit:
   the naive n₀ = 1 failing at its first point (6 > 4) against the
   honest witness n₀ = 4 holding (45 ≤ 64). */
function alg22ExhibitVerifySvg(): string {
  const bar = (x: number, y: number, w: number, h: number, color: string, label: string, val: string): string =>
    `<rect x="${x}" y="${y + 46 - h}" width="${w}" height="${h}" fill="${color}" opacity="0.16"/>` +
    `<rect x="${x}" y="${y + 46 - h}" width="${w}" height="3" fill="${color}"/>` +
    `<text x="${x + w / 2}" y="${y + 46 - h - 8}" text-anchor="middle" font-size="12" font-weight="700" fill="${color}">${val}</text>` +
    `<text x="${x + w / 2}" y="${y + 62}" text-anchor="middle" font-size="11.5" fill="#64748b">${label}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 300" role="img" aria-label="The two verification panels of the second exhibit. Left, the naive witness n zero equals 1: the curve 2n squared plus 3n plus 1 reads 6 at n equal to 1 while the multiple 4n squared reads only 4 — 6 greater than 4, the claim fails at its first covered point. Right, the honest witness n zero equals 4: the curve reads 45 and the multiple 64 — 45 at most 64, the claim holds, and the engine confirms it for every n at least 4." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">VERIFYING THE WITNESS — the second exhibit, both panels</text>
  <text x="250" y="56" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">n₀ = 1 — the naive witness FAILS</text>
  <text x="710" y="56" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">n₀ = 4 — the honest witness HOLDS</text>
  <line x1="90" y1="146" x2="440" y2="146" stroke="#64748b" stroke-width="1.5"/>
  <line x1="510" y1="146" x2="860" y2="146" stroke="#64748b" stroke-width="1.5"/>
  ${bar(140, 100, 90, 60, '#2563eb', 'f(1) = 2+3+1', '6')}
  ${bar(270, 100, 90, 40, '#dc2626', '4·1² = c·g(1)', '4')}
  ${bar(560, 100, 90, 45, '#2563eb', 'f(4) = 32+12+1', '45')}
  ${bar(690, 100, 90, 64, '#059669', '4·4² = c·g(4)', '64')}
  <text x="250" y="216" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">6 &gt; 4 — false at the very first point</text>
  <text x="710" y="216" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">45 ≤ 64 — true, and true forever past</text>
  <text x="470" y="262" text-anchor="middle" font-size="12" fill="#64748b">the two dials work together: keep c = 4, move the threshold to n₀ = 4 —</text>
  <text x="470" y="280" text-anchor="middle" font-size="12" fill="#64748b">the riders are forgiven eventually, never everywhere</text>
</svg>`
}

/* Solution figure — the sandwich verified as bars: the naive n₀ = 10
   failing on the lower side (25 > 20) against the witness n₀ = 22
   holding (121 ≤ 176 ≤ 242). */
function alg22SandwichVerifySvg(): string {
  const bar = (x: number, w: number, h: number, color: string, name: string, val: string): string =>
    `<rect x="${x}" y="${206 - h}" width="${w}" height="${h}" fill="${color}" opacity="0.16"/>` +
    `<rect x="${x}" y="${206 - h}" width="${w}" height="3" fill="${color}"/>` +
    `<text x="${x + w / 2}" y="${206 - h - 8}" text-anchor="middle" font-size="12" font-weight="700" fill="${color}">${val}</text>` +
    `<text x="${x + w / 2}" y="226" text-anchor="middle" font-size="11.5" fill="#64748b">${name}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 320" role="img" aria-label="The sandwich exhibit verified as value bars. Left, the naive threshold n zero equals 10: the lower multiple one quarter of 100 makes 25 while the curve f of 10 makes only 20 — 25 greater than 20, the lower band is violated. Right, the witness n zero equals 22: the lower multiple 121, the curve 176, the upper multiple 242 — 121 at most 176 at most 242, the sandwich holds." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE SANDWICH VERIFIED — both thresholds, value by value</text>
  <text x="255" y="56" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">n₀ = 10 — the lower band FAILS</text>
  <text x="700" y="56" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">n₀ = 22 — the sandwich HOLDS</text>
  <line x1="70" y1="206" x2="470" y2="206" stroke="#64748b" stroke-width="1.5"/>
  <line x1="520" y1="206" x2="890" y2="206" stroke="#64748b" stroke-width="1.5"/>
  ${bar(100, 90, 62, '#059669', '¼·10² = 25', '25')}
  ${bar(230, 90, 50, '#2563eb', 'f(10) = 50−30', '20')}
  ${bar(560, 70, 121, '#059669', 'c₁g: ¼·22²', '121')}
  ${bar(665, 70, 176, '#2563eb', 'f(22) = 242−66', '176')}
  ${bar(770, 70, 242, '#dc2626', 'c₂g: ½·22²', '242')}
  <text x="255" y="272" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">25 &gt; 20 — the curve dips under its lower band</text>
  <text x="700" y="272" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">121 ≤ 176 ≤ 242 — engine-verified for every n ≥ 22</text>
</svg>`
}

/* Solution figure — the duality mirror: one inequality reflected across
   the central mirror line, O on one face, Omega on the other. */
function alg22DualityMirrorSvg(): string {
  const face = (cx: number, title: string, formula: string, color: string): string => {
    const gx = cx - 140, gy = 110, gw = 280, gh = 120
    const px = (n: number): number => gx + (n / 12) * gw
    const py = (v: number): number => gy + gh - (v / 130) * gh
    let art = ''
    art += `<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="none" stroke="#94a3b8" stroke-width="1.2"/>`
    art += `<line x1="${gx}" y1="${gy + gh}" x2="${gx + gw}" y2="${gy + gh}" stroke="#64748b" stroke-width="1.2"/>`
    art += `<path d="M ${px(1)} ${py(12)} L ${px(3)} ${py(40)} L ${px(6)} ${py(105)} L ${px(9)} ${py(126)}" fill="none" stroke="#2563eb" stroke-width="1.8"/>`
    art += `<path d="M ${px(0)} ${py(2)} L ${px(11)} ${py(118)}" fill="none" stroke="${color}" stroke-width="1.5" stroke-dasharray="5 4"/>`
    art += `<line x1="${px(7)}" y1="${gy + gh}" x2="${px(7)}" y2="${gy}" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>`
    art += `<text x="${px(7.4)}" y="${gy + gh + 14}" text-anchor="start" font-size="11" fill="#64748b">n₀</text>`
    return `<g>
      <text x="${cx}" y="${gy - 26}" text-anchor="middle" font-size="13" font-weight="700" fill="${color}">${title}</text>
      <text x="${cx}" y="${gy - 8}" text-anchor="middle" font-size="11.5" fill="#64748b">${formula}</text>
      ${art}
    </g>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 330" role="img" aria-label="The duality mirror: on one face the inequality f at most c times g reads as f is Big-Oh of g — the curve under the dashed multiple past n zero. Reflected across the central mirror line, the same inequality reads one over c times f at most g — g is Big-Omega of f — the very same drawing read from the other end. One inequality, two honest sentences." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE DUALITY MIRROR — one inequality, two honest sentences</text>
  ${face(235, 'f = O(g)', 'f(n) ≤ c · g(n) for all n ≥ n₀', '#dc2626')}
  <line x1="470" y1="78" x2="470" y2="262" stroke="#7c3aed" stroke-width="2"/>
  <text x="470" y="288" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">the mirror — divide through by c: (1/c)·f ≤ g, the same threshold</text>
  ${face(705, 'g = Ω(f)', '(1/c) · f(n) ≤ g(n) for all n ≥ n₀', '#059669')}
  <text x="470" y="312" text-anchor="middle" font-size="12" fill="#64748b">f = O(g) if and only if g = Ω(f) — bound one end, and you have bounded both</text>
</svg>`
}

export const blocks22c: Block[] = [
  {
    kind: 'heading',
    text: 'The exam census: the three-liner and the trap',
  },
  {
    kind: 'para',
    text: 'Objective papers price this lesson through two standing questions. The first is the three-liner, asked cold: state the bound each notation gives. The bench answer, worth memorising as three lines: **Big-Oh gives the upper bound; Big-Omega gives the lower bound; Big-Theta gives the tight bound** — with the set definitions behind each line ready if the paper turns verbal. The second is the trap, and it catches the hasty every year: *"$O$" is not the tight bound*. Saying "this algorithm is $O(n^2)$" makes no promise that $n^2$ is its shape — it only says some constant multiple of $n^2$ eventually dominates it, which would still be true if the algorithm were in fact linear. A linear method is honestly $O(n^2)$; it is also honestly $O(n)$; the tight verdict is exactly one of those, and only $\\Theta$ pins it. When a paper asks "which of these is the tightest true bound", it is asking for the $\\Theta$, and the distractors are the true-but-loose $O$-claims.',
  },
  {
    kind: 'para',
    text: 'The same trap read from the algorithm side: our insertion walk is $O(n^2)$ — true, and tight *as a worst-case claim*, because the reversed register genuinely costs $n(n-1)/2$. But the walk is also $O(n^3)$ — equally true, and uselessly loose — and the sorted register shows the walk\'s *best* case is $\\Theta(n)$, a different tight class on a different case. A running-time sentence is honest only when all three are named: the case, the notation, and the witness. The bench version of that discipline is the lesson\'s close: **case, notation, shape** — say which input you price, which bound you claim, and exhibit the constants when asked.',
  },
  {
    kind: 'heading',
    text: 'The language honest, the table next',
  },
  {
    kind: 'para',
    text: 'The calculus now has its grammar. The previous lesson minted the unit — one tick under the RAM census, counted by frequency — and this lesson minted the sentence: a bound, read honestly, with its constants and its threshold on the table. Between them they cover *how to count* and *how to claim*. What is still missing is the vocabulary the claims are made in — the actual growth families, from the constant to the factorial, each priced at real input sizes so that "quadratic" and "linearithmic" call actual numbers to mind. The next lesson builds that table and trains it: the census of growth rates, the doubling test that reveals a class from two timings, and the one-second census that turns a class into a job-size estimate. The step counts of chapter 1 and the symbols of this lesson meet their arithmetic there.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'O-notation', def: 'The upper-bound set: f ∈ O(g) when positive constants c and n₀ make 0 ≤ f(n) ≤ c·g(n) for all n ≥ n₀ — the ceiling claim, eventually, up to a constant.' },
      { term: 'Ω-notation', def: 'The lower-bound set: f ∈ Ω(g) when positive constants c and n₀ make 0 ≤ c·g(n) ≤ f(n) for all n ≥ n₀ — the floor claim, the mirror of O.' },
      { term: 'Θ-notation', def: 'The tight sandwich: f ∈ Θ(g) when positive constants c₁, c₂ and n₀ make 0 ≤ c₁g(n) ≤ f(n) ≤ c₂g(n) for all n ≥ n₀ — what “about g” honestly means.' },
      { term: 'witness constants', def: 'The exhibited pair c and n₀ (or triple c₁, c₂, n₀) that a bound claim must carry — chosen, verified at their threshold, and reportable on demand.' },
      { term: 'the Θ theorem', def: 'f = Θ(g) if and only if f = O(g) and f = Ω(g) — the sandwich welds from the two one-sided bounds at the max of their thresholds.' },
      { term: 'duality (transpose symmetry)', def: 'f = O(g) if and only if g = Ω(f) — one inequality reflected: upper and lower bounds are the same information read from opposite ends.' },
      { term: 'transitivity', def: 'The property f = O(g) and g = O(h) implying f = O(h); holds for O, Ω and Θ — constants multiply through the chain.' },
      { term: 'Θ as an equivalence relation', def: 'Θ is reflexive, symmetric and transitive — it partitions functions into same-shape classes; O and Ω are reflexive and transitive but not symmetric.' },
      { term: 'the abuse of notation', def: 'Writing f = O(g) for the honest membership f ∈ O(g) — kept for lightness, but one-way: the equal sign licenses no set algebra.' },
      { term: 'the O-trap', def: 'The exam fallacy that an O-bound pins the running time — an O-claim can be true and loose; only the Θ-class is the tight verdict.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Which statement is the honest definition of O(g(n))?',
        options: [
          'The set of f(n) for which positive constants c and n₀ exist with 0 ≤ f(n) ≤ c·g(n) for all n ≥ n₀.',
          'The set of f(n) for which positive constants c and n₀ exist with 0 ≤ c·g(n) ≤ f(n) for all n ≥ n₀.',
          'The set of f(n) equal to g(n) up to a rounding error for all n.',
          'The set of f(n) bounded by g(n) for every n without exception, constants forbidden.',
          'The set of f(n) whose limit as n grows is exactly the limit of g(n).',
        ],
        answer: 0,
        explain: 'The O census is the upper-bound set with exactly two dials: a multiple $c$ and a threshold $n_0$, past which $0 \\le f \\le c \\cdot g$ — option A. B is the Ω census read back to front — that is the lower-bound mirror, not the ceiling. C invents an "equal up to rounding" reading the definition never states — Θ is closer in spirit but even Θ says nothing about equality, only about being sandwiched between multiples. D forbids the constants and the threshold — but without $n_0$ no interesting bound survives its small-$n$ misbehaviour, and without $c$ the definition could not forgive coefficients. E appeals to limits the definition never needs — the sandwich cares about being trapped, not about converging.',
      },
      {
        q: 'The sandwich theorem ties the three notations. Which statement of it is honest?',
        options: [
          'f = Θ(g) if and only if f = O(g) or f = Ω(g) — one side suffices.',
          'f = Θ(g) if and only if f = O(g) and f = Ω(g) — with n₀ the max of the two thresholds.',
          'f = O(g) if and only if f = Θ(g) and f = Ω(g).',
          'f = Θ(g) whenever f = O(g), the Ω side following for free.',
          'f = Θ(g) whenever f = O(g²) — the leading term always supplies the floor.',
        ],
        answer: 1,
        explain: 'The sandwich is both bands at once: $f = \\Theta(g)$ exactly when the ceiling holds ($f = O(g)$, constants $c_2, n_2$) and the floor holds ($f = \\Omega(g)$, constants $c_1, n_1$), and the honest threshold is the *later* of the two, $n_0 = \\max(n_1, n_2)$ — option B. A weakens the weld to an “or”, which would let any one-sided claim masquerade as tight. C reverses the dependency — $O$ is the weakest of the three and cannot sponsor the sandwich. D forgets that the floor needs its own patience: the first exhibit\'s ceiling held from the start while its floor needed $n_0 = 22$. E is doubly wrong — $O(g^2)$ is merely an upper claim, and floors are never “supplied” by leading terms but exhibited.',
      },
      {
        q: 'The exhibit 2n² + 3n + 1 = O(n²) is verified with c = 4 and the threshold moved from a naive n₀ = 1 to n₀ = 4. What does the failed naive witness teach?',
        options: [
          'That the claim 2n² + 3n + 1 = O(n²) is false.',
          'That the threshold is part of the proof: the inequality must hold at every n ≥ n₀, and the riders can beat the gap while n is small.',
          'That c = 4 was the wrong multiple and a larger c would need no threshold.',
          'That lower-order terms must be deleted from the function before any bound is attempted.',
          'That O-claims are checked by sampling a few large values of n.',
        ],
        answer: 1,
        explain: 'The naive $n_0 = 1$ fails at its first covered point — $6 \\le 4$ is false at $n = 1$ — and the lesson is that the threshold is a load-bearing part of the claim: past it the inequality must hold at *every* point, while inside it the riders $3n + 1$ may still outweigh the gap between $2n^2$ and $4n^2$ — option B. A overstates the failure — the claim is true with the honest witness $n_0 = 4$. C hides the real discipline — a larger $c$ could indeed move the threshold, but that is choosing different constants, not erasing the need for one; the lesson keeps $c = 4$ and repairs $n_0$. D invents a deletion rule — the riders are *forgiven*, never deleted, and they still exist at $n = 1$ to break naive thresholds. E is the anti-method — verification is for all $n \\ge n_0$, not a sample; the engine-checked exhibit is the standard.',
      },
      {
        q: 'A paper states: “the algorithm is O(n²).” Which conclusion is honest?',
        options: [
          'The algorithm’s running time is exactly quadratic — no faster class is possible.',
          'The algorithm’s worst case is quadratic.',
          'The algorithm is not O(n³).',
          'Nothing about tightness: an O-claim can be true and loose — only a Θ-claim pins the tight class.',
          'The algorithm’s best case is also quadratic.',
        ],
        answer: 3,
        explain: 'The O-trap, priced: an upper bound says only that some constant multiple of $n^2$ eventually dominates the cost — which would be equally true of a linear method — so the sentence pins nothing about tightness, and only $\\Theta$ does — option D. A is the classic over-read the trap exists to catch. B smuggles a case claim inside a notation claim — the case must be named separately; on our own walk the worst case is indeed $\\Theta(n^2)$, but that is extra knowledge, not content of the $O$-sentence. C inverts the monotone truth — any $O(n^2)$ method is *also* honestly $O(n^3)$; upper bounds stack upward. E has it backwards on our own witness — the sorted register prices the walk\'s best case linear.',
      },
      {
        q: 'The duality census reads: f = O(g) if and only if —',
        options: [
          'g = O(f).',
          'f = Θ(g).',
          'g = Ω(f), with the constant reflected to 1/c and the same threshold.',
          'f = Ω(g).',
          'g = Θ(f).',
        ],
        answer: 2,
        explain: 'The mirror theorem: $f \\le c \\cdot g$ past $n_0$ reflects term for term into $(1/c) \\cdot f \\le g$ past the same $n_0$ — so $f = O(g)$ exactly when $g = \\Omega(f)$, option C. A states a symmetry that fails — $O$ is not symmetric, as $n = O(n^2)$ true against $n^2 = O(n)$ false shows. B upgrades the reflection to a tight sandwich the theorem never claims — duality relates two one-sided bounds, not one-sided to tight. D is the same sentence written on the same side — it claims $f$ bounds itself below, which is reflexivity at best, not duality. E makes both functions tight against each other — a stronger claim than any reflection gives.',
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
            q: 'Verify the second exhibit completely: show why c = 4 with n₀ = 1 fails, and why c = 4 with n₀ = 4 holds. Write the full honest claim.',
            solution: [
              'Take the claim with the naive witness: $c = 4$, $n_0 = 1$ asks whether $2n^2 + 3n + 1 \\le 4n^2$ for every $n \\ge 1$.',
              'So, check the very first covered point: at $n = 1$ the left side is $2 + 3 + 1 = 6$ and the right side is $4$ — and $6 \\le 4$ is false.',
              'Now, repair the threshold: at $n = 4$ the left side is $2(16) + 12 + 1 = 45$ and the right side is $4(16) = 64$, and $45 \\le 64$ holds.',
              'Check the rest of the promise: the engine verifies the inequality for every $n \\ge 4$ — the shaded band of the exhibit is the claim.',
              'Hence the honest claim reads $2n^2 + 3n + 1 = O(n^2)$ with constants $c = 4$ and $n_0 = 4$ — the threshold is part of the proof, as the figure below shows panel by panel.',
            ],
            answer: 'Naive: 6 > 4 at n = 1, fails. Honest: c = 4, n₀ = 4 — 45 ≤ 64, and holds for every n ≥ 4.',
            figures: [
              {
                caption: 'The two verification panels: the naive n₀ = 1 failing at its first covered point (6 > 4) against the honest witness n₀ = 4 holding (45 ≤ 64) — the threshold is part of the proof.',
                svg: alg22ExhibitVerifySvg(),
              },
            ],
          },
          {
            q: 'Verify the first exhibit\'s sandwich at its witness: c₁ = ¼, c₂ = ½, n₀ = 22 against f(n) = ½n² − 3n. Then show why the naive n₀ = 10 fails.',
            solution: [
              'Take the witness first: at $n = 22$ the curve reads $\\tfrac{1}{2}(484) - 66 = 176$, the lower band $\\tfrac{1}{4}(484) = 121$, the upper band $\\tfrac{1}{2}(484) = 242$.',
              'So, the sandwich check is $121 \\le 176 \\le 242$ — holds, and the engine confirms it for every $n \\ge 22$.',
              'Now, try the naive threshold: at $n = 10$ the curve reads $\\tfrac{1}{2}(100) - 30 = 20$ while the lower band reads $\\tfrac{1}{4}(100) = 25$.',
              'Check the violation: $25 \\le 20$ is false — the curve dips *under* its lower band at ten, the $-3n$ rider still dragging it down.',
              'Hence the sandwich claim needs its patience: $c_1 = \\tfrac{1}{4}$, $c_2 = \\tfrac{1}{2}$, $n_0 = 22$ — the bars below draw both thresholds value by value.',
            ],
            answer: 'At n₀ = 22: 121 ≤ 176 ≤ 242, engine-checked for all n ≥ 22. At n = 10: 25 > 20 — the naive lower band fails.',
            figures: [
              {
                caption: 'The sandwich verified as bars: the naive n₀ = 10 failing on the lower side (25 > 20) against the witness n₀ = 22 holding (121 ≤ 176 ≤ 242).',
                svg: alg22SandwichVerifySvg(),
              },
            ],
          },
          {
            q: 'Recite the three set definitions with their full quantifier chains — O, Ω and Θ — and say which two claims Θ welds together.',
            solution: [
              'Take the ceiling first: $O(g(n))$ is the set of $f$ with positive $c$ and $n_0$ such that $0 \\le f(n) \\le c \\cdot g(n)$ for all $n \\ge n_0$.',
              'So, the floor: $\\Omega(g(n))$ is the set of $f$ with positive $c$ and $n_0$ such that $0 \\le c \\cdot g(n) \\le f(n)$ for all $n \\ge n_0$.',
              'Now, the sandwich: $\\Theta(g(n))$ is the set of $f$ with positive $c_1, c_2$ and $n_0$ such that $0 \\le c_1 g(n) \\le f(n) \\le c_2 g(n)$ for all $n \\ge n_0$.',
              'Check the weld: by the sandwich theorem, $f = \\Theta(g)$ exactly when $f = O(g)$ and $f = \\Omega(g)$, at $n_0 = \\max$ of the two thresholds.',
              'Hence the three-liner the bench prices: O bounds above, Ω bounds below, Θ pins both sides at once.',
            ],
            answer: 'O: 0 ≤ f ≤ cg past n₀; Ω: 0 ≤ cg ≤ f past n₀; Θ: 0 ≤ c₁g ≤ f ≤ c₂g past n₀ — Θ welds the O-claim and the Ω-claim.',
          },
          {
            q: 'On the first exhibit, show that the upper band needs no threshold at all: f(n) = ½n² − 3n ≤ ½n² for every positive n. Then explain why the same argument cannot lower c₂ any further.',
            solution: [
              'Take the claim: $f(n) = \\tfrac{1}{2}n^2 - 3n \\le \\tfrac{1}{2}n^2$ — subtract $\\tfrac{1}{2}n^2$ from both sides and it reads $-3n \\le 0$.',
              'So, the inequality holds for every positive $n$ — the subtracting rider never raises the curve above its own leading term, and $c_2 = \\tfrac{1}{2}$ is honest from $n_0$ small.',
              'Now, try to squeeze below: a smaller $c_2$, say $\\tfrac{1}{4}$, would need $\\tfrac{1}{2}n^2 - 3n \\le \\tfrac{1}{4}n^2$, that is $\\tfrac{1}{4}n^2 \\le 3n$, that is $n \\le 12$ — true only on a bounded stretch, false eventually.',
              'Check the verdict: no multiple below the leading coefficient can dominate the curve forever, because the leading term decides the race at large $n$.',
              'Hence the upper band is exactly as wide as the leading term makes it — $c_2 = \\tfrac{1}{2}$ needs no patience, and no smaller $c_2$ survives at all.',
            ],
            answer: '−3n ≤ 0 gives the upper band with c₂ = ½ for every positive n; any c₂ < ½ fails eventually because the leading term wins the race.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The sorted register pays the walk n − 1 tests. Exhibit constants showing this bill is Ω(n), and say which duality-mirror sentence you have thereby also proved.',
            solution: [
              'Take the claim: $(n-1) \\in \\Omega(n)$ — we must exhibit a constant $c$ and threshold $n_0$ with $c \\cdot n \\le n - 1$ past the threshold.',
              'So, try $c = \\tfrac{1}{2}$: the claim reads $\\tfrac{1}{2}n \\le n - 1$, which rearranges to $1 \\le \\tfrac{1}{2}n$, that is $n \\ge 2$.',
              'Now, set the witness: $c = \\tfrac{1}{2}$, $n_0 = 2$ — at $n = 2$ the bill is $1$ test and $\\tfrac{1}{2}(2) = 1$ — equality — and past it the half-multiple stays below the bill forever.',
              'Check the mirror: by duality, the same inequality says $n = O(n - 1)$ — the linear shape never exceeds a constant times the sorted bill — the same sentence read from the other end.',
              'Hence the sorted floor is honestly linear from below — no method that must see every key can beat it — and the duality mirror hands us the matching upper sentence for free.',
            ],
            answer: 'c = ½, n₀ = 2 (½n ≤ n − 1 for all n ≥ 2); by the mirror, n = O(n − 1) is the same sentence.',
          },
          {
            q: 'Show n = O(n²) is true while n² = O(n) is false, and say what this asymmetry forbids O from being.',
            solution: [
              'Take the first claim with constants: $n \\le 1 \\cdot n^2$ for every $n \\ge 1$ — witnesses $c = 1$, $n_0 = 1$, true outright.',
              'So, $n = O(n^2)$ holds: the linear function is eventually under the quadratic one, with room to spare.',
              'Now, test the reverse: $n^2 = O(n)$ would need $n^2 \\le c \\cdot n$ for all $n \\ge n_0$, which rearranges to $n \\le c$ for all $n \\ge n_0$.',
              'Check the rearrangement: no constant bounds $n$ from above — for any candidate $c$, choose $n$ beyond it and the claim breaks; the inequality fails eventually, always.',
              'Hence $n^2 \\notin O(n)$, and the asymmetry — $f = O(g)$ true while $g = O(f)$ false — forbids $O$ from being symmetric, so it cannot be an equivalence relation; that honour belongs to Θ alone.',
            ],
            answer: 'n ≤ n² from n₀ = 1 gives n = O(n²); n² ≤ cn would need n ≤ c forever, impossible — O is not symmetric, hence not an equivalence.',
          },
          {
            q: 'Chain the census: the banked exhibit gives ½n² − 3n = O(n²) with c = ½, n₀ = 22; and n² = O(n³) outright. State the composite claim and its constants, naming the property you used.',
            solution: [
              'Take the two links: $\\tfrac{1}{2}n^2 - 3n \\le \\tfrac{1}{2}n^2$ for all $n \\ge 22$ (the subtracting-rider argument), and $n^2 \\le 1 \\cdot n^3$ for every $n \\ge 1$.',
              'So, chain them: past $n_0 = 22$, the curve is at most $\\tfrac{1}{2}n^2$, and $\\tfrac{1}{2}n^2 \\le \\tfrac{1}{2}n^3$ — the composite reads $\\tfrac{1}{2}n^2 - 3n \\le \\tfrac{1}{2}n^3$.',
              'Now, read it as a claim: $\\tfrac{1}{2}n^2 - 3n = O(n^3)$ with witnesses $c = \\tfrac{1}{2}$ and $n_0 = 22$.',
              'Check the property used: this is transitivity — $f = O(g)$ and $g = O(h)$ implying $f = O(h)$, the constants multiplying through the chain.',
              'Hence the composite is honest but deliberately loose — the tight class of the curve remains $\\Theta(n^2)$; transitivity stacks upper bounds upward, never downward to tightness.',
            ],
            answer: '½n² − 3n = O(n³) with c = ½, n₀ = 22 — by transitivity; true and loose, the tight class stays Θ(n²).',
          },
          {
            q: 'Write the three-line exam answer for f(n) = 2n² + 3n + 1 — the O-side, the Ω-side, and the Θ verdict — each line with its constants.',
            solution: [
              'Take the O-side first: $2n^2 + 3n + 1 = O(n^2)$ with $c = 4$, $n_0 = 4$ — the banked exhibit, verified panel by panel.',
              'So, the Ω-side: $2n^2 + 3n + 1 \\ge 2n^2$ for every $n \\ge 1$, since the riders are positive — witnesses $c = 2$, $n_0 = 1$.',
              'Now, the Θ verdict by the sandwich theorem: both one-sided claims hold on the same shape, so the weld takes $n_0 = \\max(4, 1) = 4$.',
              'Check the assembled sandwich: for all $n \\ge 4$, $2n^2 \\le 2n^2 + 3n + 1 \\le 4n^2$ — the curve trapped between its leading term and four times it.',
              'Hence the three-liner closes: $O(n^2)$ with $c = 4, n_0 = 4$; $\\Omega(n^2)$ with $c = 2, n_0 = 1$; and $\\Theta(n^2)$ — the tight verdict the bench asks for.',
            ],
            answer: 'O(n²) c = 4, n₀ = 4; Ω(n²) c = 2, n₀ = 1 (the riders are positive); Θ(n²) — the weld at n₀ = 4.',
          },
          {
            q: 'Explain why Θ partitions the growth world into classes while O cannot, and give the two-element witness (n and n²) that demonstrates the difference.',
            solution: [
              'Take the definition of a partition: classes that are reflexive, symmetric and transitive — an equivalence relation — so that every function has exactly one honest “same shape” class.',
              'So, Θ carries all three: every $f$ is $\\Theta(f)$; $f = \\Theta(g)$ hands back $g = \\Theta(f)$; and chains of same-shape weld through.',
              'Now, the failure for O: symmetry. The two-element witness is $n$ and $n^2$ — $n = O(n^2)$ holds, but $n^2 = O(n)$ fails, as the previous exercise proved by the impossible rearrangement $n \\le c$.',
              'Check the consequence: with symmetry broken, O-“classes” would overlap and chain in one direction only — a method could be “O-related” to two functions that are not related to each other, so no partition exists.',
              'Hence the discipline keeps O for claims and Θ for classification: bounds stack upward through transitivity, but the honest “same class” census belongs to the sandwich alone.',
            ],
            answer: 'Θ is reflexive, symmetric and transitive — an equivalence relation, so it partitions; O lacks symmetry (n = O(n²) true, n² = O(n) false), so it cannot classify.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Prove the duality theorem in both directions from the definitions, then use it: state the mirror sentence of “the sorted register\'s bill is Ω(n)”.',
            solution: [
              'Take the forward direction: $f = O(g)$ gives $f(n) \\le c \\cdot g(n)$ for all $n \\ge n_0$ — divide every side by the positive $c$ and the inequality survives as $(1/c) f(n) \\le g(n)$, still for all $n \\ge n_0$.',
              'So, the divided sentence *is* the Ω-definition of $g$ against $f$, with constant $1/c$ and the same threshold — the mirror claim $g = \\Omega(f)$.',
              'Now, the backward direction: $g = \\Omega(f)$ gives $(1/c) f \\le g$ past some threshold — multiply through by $c$ and it reads $f \\le c \\cdot g$, the O-claim, again with the same threshold.',
              'Check the reflection both ways costs nothing but arithmetic — the same inequality, divided or multiplied, is the whole proof; nothing about the functions themselves was used.',
              'Hence the mirror sentence of the sorted floor: “the sorted bill is $\\Omega(n)$” reflects to “$n = O(\\text{sorted bill})$” — the linear shape is bounded above by a constant times the bill — one fact, two sentences, drawn in the mirror figure below.',
            ],
            answer: 'Dividing f ≤ cg by c gives (1/c)f ≤ g — the Ω-claim with the reflected constant and the same n₀; and multiplying back reverses it. Mirror: n = O(n − 1).',
            figures: [
              {
                caption: 'The duality mirror: f ≤ c·g on one face, (1/c)·f ≤ g on the other — one inequality, two honest sentences, the threshold shared.',
                svg: alg22DualityMirrorSvg(),
              },
            ],
          },
          {
            q: 'The walk\'s worst bill is T(n) = n(n−1)/2. Derive sandwich constants showing T = Θ(n²) — mirroring the first exhibit\'s method — and explain why the ceiling needs no patience while the floor does.',
            solution: [
              'Take the shape first: $T(n) = \\tfrac{1}{2}n^2 - \\tfrac{1}{2}n$ — the same architecture as the first exhibit, with the lighter rider $-\\tfrac{1}{2}n$.',
              'So, the ceiling: $T(n) \\le \\tfrac{1}{2}n^2$ for every positive $n$, because the rider $-\\tfrac{1}{2}n$ only subtracts — $c_2 = \\tfrac{1}{2}$ is honest from the start, exactly as in the exhibit.',
              'Now, the floor with $c_1 = \\tfrac{1}{4}$: the claim $\\tfrac{1}{4}n^2 \\le \\tfrac{1}{2}n^2 - \\tfrac{1}{2}n$ rearranges to $\\tfrac{1}{4}n^2 \\ge \\tfrac{1}{2}n$, that is $n \\ge 2$.',
              'Check the witness: at $n = 2$ the bill is $1$ test and the band is $\\tfrac{1}{4}(4) = 1$ — equality — and past it the quarter-multiple stays below forever.',
              'Hence $T = \\Theta(n^2)$ with $c_1 = \\tfrac{1}{4}$, $c_2 = \\tfrac{1}{2}$, $n_0 = 2$ — and the lesson of the exhibit repeats: subtracting riders give honest ceilings instantly and honest floors only eventually.',
            ],
            answer: 'T = ½n² − ½n: c₂ = ½ needs no threshold (the rider subtracts); c₁ = ¼ needs n ≥ 2 — T = Θ(n²).',
          },
          {
            q: 'A colleague proves T(n) = O(n³) for the worst bill and calls it “the running time of insertion sort”. Price exactly what is true, what is missing, and what the tight verdict is.',
            solution: [
              'Take the claim itself: $n(n-1)/2 \\le n^3$ for every $n \\ge 1$ — true by one line, and so the $O(n^3)$ sentence is not false.',
              'So, what is missing is tightness: the previous exercise pinned $T = \\Theta(n^2)$, and a method that is $\\Theta(n^2)$ is automatically $O(n^3)$ — upper bounds stack upward through transitivity.',
              'Now, price the looseness: between $n^2$ and $n^3$ sits a factor of $n$ — at the million-key register the loose sentence is a million times too pessimistic, and the two-laptops census prices what such gaps do to decisions.',
              'Check the honest sentence: “the worst case of the insertion walk is $\\Theta(n^2)$” — case, notation, shape, with the reversed register as the witness that makes the ceiling tight.',
              'Hence the verdict: the colleague\'s claim is true and useless — the tight verdict is Θ(n²), and “the running time” without a case and without tightness is not a claim an analysis can act on.',
            ],
            answer: 'True but loose: T ≤ n³ holds for n ≥ 1, yet T = Θ(n²); only the Θ-class pins, and the case must be named.',
          },
          {
            q: 'Given f(n) = ½n² − 3n, answer the exam three-liner cold: the O-side with its constants, the Ω-side with its constants, and the Θ weld — naming where each constant came from.',
            solution: [
              'Take the O-side: $f \\le \\tfrac{1}{2}n^2$ for every positive $n$ — the subtracting-rider argument — witnesses $c = \\tfrac{1}{2}$, $n_0 = 1$.',
              'So, the Ω-side: the banked exhibit verified $\\tfrac{1}{4}n^2 \\le f$ only past the patient witness $n_0 = 22$ — witnesses $c = \\tfrac{1}{4}$, $n_0 = 22$, the naive $n_0 = 10$ having failed at $25 > 20$.',
              'Now, the weld: the sandwich theorem takes $n_0 = \\max(1, 22) = 22$, and the assembled sandwich $\\tfrac{1}{4}n^2 \\le \\tfrac{1}{2}n^2 - 3n \\le \\tfrac{1}{2}n^2$ holds for all $n \\ge 22$.',
              'Check where each constant came from: the ceiling from the leading term plus a subtracting rider; the floor from the engine-verified witness after an honest failure taught the threshold.',
              'Hence the three-liner: $O(n^2)$ with $c = \\tfrac{1}{2}$; $\\Omega(n^2)$ with $c = \\tfrac{1}{4}$, $n_0 = 22$; $\\Theta(n^2)$ — the tight verdict, constants on the table.',
            ],
            answer: 'O(n²) c = ½ from n₀ = 1; Ω(n²) c = ¼ from the verified n₀ = 22; Θ(n²) — the weld at n₀ = 22.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 23 part part-alg23-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 67 · algorithms ch.2 · seat 2.3 ‘Growth Rates: the Census    */
/*  Table’ — part A: the two part-A SVG builders (DLD slate palette)   */
/*  + the first third of the lesson blocks (the opening, the census    */
/*  table priced digit for digit, and the doubling census as the      */
/*  practitioner's field test).                                        */
/* ------------------------------------------------------------------ */

/* Body figure — the census table drawn: the six families as rows
   against the six input sizes, the lg and n lg n rows carrying the
   pinned rounded digits, the exponential row leaving the table. */
function alg23CensusTableSvg(): string {
  const cols = ['n = 10', '100', '1,000', '10⁴', '10⁵', '10⁶']
  const rows = [
    { name: 'lg n', vals: ['3', '7', '10', '13', '17', '20'], color: '#7c3aed' },
    { name: '√n', vals: ['3', '10', '32', '100', '316', '1,000'], color: '#059669' },
    { name: 'n', vals: ['10', '100', '1,000', '10,000', '100,000', '1,000,000'], color: '#2563eb' },
    { name: 'n lg n', vals: ['33', '664', '9,966', '132,877', '1,660,964', '19,931,569'], color: '#d97706' },
    { name: 'n²', vals: ['100', '10⁴', '10⁶', '10⁸', '10¹⁰', '10¹²'], color: '#dc2626' },
    { name: 'n³', vals: ['1,000', '10⁶', '10⁹', '10¹²', '10¹⁵', '10¹⁸'], color: '#dc2626' },
    { name: '2ⁿ', vals: ['1,024', 'past the table', '—', '—', '—', '—'], color: '#64748b' },
  ]
  const x0 = 118, cw = 132, rh = 30, y0 = 96
  let grid = ''
  for (let c = 0; c < 6; c++) {
    grid += `<text x="${x0 + c * cw + cw / 2}" y="${y0 - 10}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">${cols[c]}</text>`
  }
  for (let r = 0; r < rows.length; r++) {
    const y = y0 + r * rh
    grid += `<rect x="14" y="${y}" width="112" height="${rh}" fill="#e2e8f0"/>`
    grid += `<text x="70" y="${y + 20}" text-anchor="middle" font-size="12" font-weight="700" fill="${rows[r].color}">${rows[r].name}</text>`
    for (let c = 0; c < 6; c++) {
      grid += `<rect x="${x0 + c * cw}" y="${y}" width="${cw}" height="${rh}" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>`
      grid += `<text x="${x0 + c * cw + cw / 2}" y="${y + 20}" text-anchor="middle" font-size="11.5" fill="#334155">${rows[r].vals[c]}</text>`
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 360" role="img" aria-label="The census table: the six growth families priced at n equal 10, 100, 1,000, 10,000, 100,000 and 1,000,000. The lg row reads 3, 7, 10, 13, 17, 20 rounded; the square root row floors to 3, 10, 32, 100, 316, 1,000; the n row is the column itself; the n lg n row reads 33, 664, 9,966, 132,877, 1,660,964, 19,931,569 rounded; the n squared row runs from 100 to a trillion; the n cubed row from 1,000 to a quintillion; and the exponential row reads 1,024 at ten and leaves the table after — every family but the exponential and the factorial stays on the printed page." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE CENSUS TABLE — six families, six input sizes, every cell computed</text>
  <text x="470" y="48" text-anchor="middle" font-size="12" fill="#64748b">the lg and n lg n rows rounded; the √n row floored; the exponential already gone at n = 100</text>
  ${grid}
  <text x="470" y="338" text-anchor="middle" font-size="12" fill="#64748b">the factorial column never even reaches the page — it leaves the table after n = 20</text>
</svg>`
}

/* Body figure — the doubling panel: one input axis, the work multiplied
   per family when n doubles — the practitioner's field test. */
function alg23DoublingPanelSvg(): string {
  const fams = [
    { name: 'lg n', mult: '+ 1', bar: 34, note: 'one extra look', color: '#7c3aed' },
    { name: 'n', mult: '× 2', bar: 74, note: 'doubles with the input', color: '#2563eb' },
    { name: 'n lg n', mult: '× 2.2', bar: 84, note: '22,528 / 10,240 at n = 2¹⁰', color: '#d97706' },
    { name: 'n²', mult: '× 4', bar: 158, note: 'quadruples', color: '#dc2626' },
    { name: 'n³', mult: '× 8', bar: 300, note: 'octuples', color: '#dc2626' },
  ]
  let rows = ''
  for (let i = 0; i < fams.length; i++) {
    const y = 92 + i * 42
    rows += `<text x="86" y="${y + 18}" font-size="12.5" font-weight="700" fill="${fams[i].color}">${fams[i].name}</text>`
    rows += `<rect x="160" y="${y}" width="${fams[i].bar}" height="26" rx="4" fill="${fams[i].color}" opacity="0.16"/>`
    rows += `<rect x="160" y="${y}" width="${fams[i].bar}" height="26" rx="4" fill="none" stroke="${fams[i].color}" stroke-width="1.3"/>`
    rows += `<text x="${168 + fams[i].bar}" y="${y + 18}" font-size="12.5" font-weight="700" fill="${fams[i].color}">${fams[i].mult}</text>`
    rows += `<text x="640" y="${y + 18}" font-size="11.5" fill="#64748b">${fams[i].note}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 350" role="img" aria-label="The doubling panel: when the input doubles, the logarithm gains one; the linear work doubles; the n lg n work multiplies by 2.2 — exactly 22,528 over 10,240 at n equal 1,024; the quadratic work quadruples; the cubic octuples; and the exponential squares itself. Two timings and this panel identify a growth family from field data." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE DOUBLING PANEL — double the input, read the multiplier</text>
  <text x="470" y="48" text-anchor="middle" font-size="12" fill="#64748b">the practitioner's field test: two timings at n and 2n name the family</text>
  ${rows}
  <rect x="160" y="312" width="300" height="26" rx="4" fill="#64748b" opacity="0.14"/>
  <rect x="160" y="312" width="300" height="26" rx="4" fill="none" stroke="#64748b" stroke-width="1.3" stroke-dasharray="5 4"/>
  <text x="168" y="330" font-size="12.5" font-weight="700" fill="#64748b">2ⁿ — squared, every doubling</text>
  <text x="500" y="330" font-size="11.5" fill="#64748b">the bar cannot be drawn to scale — it leaves the page</text>
</svg>`
}

export const blocks23a: Block[] = [
  {
    kind: 'heading',
    text: 'The classes need a census',
  },
  {
    kind: 'para',
    text: 'The previous lesson minted the language — $O$ above, $\\Omega$ below, $\\Theta$ tight — but a language without vocabulary names nothing. The vocabulary of growth is a short list of families: the constant, the logarithmic, the linear, the linearithmic, the quadratic, the cubic, the exponential, the factorial. Between them they cover nearly every honest sentence this book will ever make about cost, and the exam bench expects more than their names — it expects their *arithmetic*, cold: which family a method belongs to, what each family costs at real input sizes, and how the costs behave when the input doubles. This lesson builds that census the only way it deserves to be built: every cell computed, every row quoted digit for digit.',
  },
  {
    kind: 'para',
    text: 'Two conventions keep the census honest, and both are pinned by the engine. The input sizes are the six powers of ten from $n = 10$ to $n = 10^6$ — the range a real register, a real roster, a real city grid actually lives in. And the rounding is named on every cell: the $\\lg$ row is rounded to the nearest integer, the $\\sqrt{n}$ row floored, the $n \\lg n$ row rounded — so that when this book quotes *nineteen million, nine hundred thirty-one thousand, five hundred sixty-nine*, you know it is a rounded verdict the engine stands behind, not a decoration.',
  },
  {
    kind: 'table',
    caption: 'The census table — every cell computed at the six input sizes; lg rounded, √n floored, n lg n rounded; the exponential and factorial families leave the table early.',
    head: ['family', 'n = 10', '100', '1,000', '10⁴', '10⁵', '10⁶'],
    rows: [
      ['lg n', '3', '7', '10', '13', '17', '20'],
      ['√n', '3', '10', '32', '100', '316', '1,000'],
      ['n', '10', '100', '1,000', '10,000', '100,000', '1,000,000'],
      ['n lg n', '33', '664', '9,966', '132,877', '1,660,964', '19,931,569'],
      ['n²', '100', '10⁴', '10⁶', '10⁸', '10¹⁰', '10¹²'],
      ['n³', '1,000', '10⁶', '10⁹', '10¹²', '10¹⁵', '10¹⁸'],
      ['2ⁿ', '1,024', '≈10³⁰ — gone', '—', '—', '—', '—'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The census table drawn: the six families against the six input sizes — the lg row 3 through 20, the n lg n row 33 through 19,931,569, the quadratic row reaching a trillion, the exponential already past the page at n = 100.',
    svg: alg23CensusTableSvg(),
  },
  {
    kind: 'para',
    text: 'Read the table by rows first, and let three verdicts land. The $\\lg$ row is almost stationary — from three looks at ten items to twenty looks at a *million* items, a sixfold input explosion buying seventeen extra looks. The $n \\lg n$ row is the workhorse of this book — 19,931,569 steps at the million-key register is the number chapter 1\'s better method rounded to nineteen million and raced to victory. And the polynomial rows scale by their own degree: the quadratic column hits a *trillion* at the million register — the exact bill of chapter 1\'s losing method — while the cubic row would need a quintillion, a number no laptop of any speed pays for. The exponential row needs one honest sentence and then leaves: at $n = 10$ it is still readable ($2^{10} = 1{,}024$), and by $n = 100$ the handy conversion $2^{10} \\approx 10^3$ prices it near $10^{30}$ — past any table, past any machine, past the census itself.',
  },
  {
    kind: 'para',
    text: 'Then read the table *by columns*, because the vertical read is the one decisions use. Pick the column your problem actually lives in — say the thousand register, a school\'s roster or a small warehouse — and the column prices every candidate at once: logarithmic work there is a handful of looks, linear work is a thousand steps, linearithmic work is 9,966, quadratic work is a million, and cubic work is a *billion* — the whole ladder of method choice standing on one column\'s worth of arithmetic. Between any two adjacent families in that column sits a factor of roughly a hundred: the linearithmic run could execute a hundred times inside the quadratic one, and the quadratic a thousand times inside the cubic. The column read is why the census is a decision instrument and not merely a reference — the row read tells you what a family *is*; the column read tells you what it *costs you*, where you live.',
  },
  {
    kind: 'para',
    text: 'Two quiet entries deserve a word before the exercises. The square-root row sits *between* the logarithmic and linear rows — at the million register it bills only a thousand — because a root halves an exponent\'s weight, and the census keeps it for the algorithms of later chapters whose bills carry such roots inside them. And the census\'s first member, the constant family $\\Theta(1)$, appears in no column at all — that is its defining property: the constant family\'s bill does not depend on $n$, so every column would print the same number. When this book says a hash lookup or an array read is constant time, the census row is a flat line — one step at ten items, one step at a million — and the flat line is why the constant family anchors the bottom of every comparison the table ever makes.',
  },
  {
    kind: 'para',
    text: 'The exponential row\'s exit deserves its own arithmetic, because it is the census\'s starkest cliff. At $n = 10$ the row is still a citizen: $2^{10} = 1{,}024$, smaller than the cubic cell at the same column. At $n = 100$ it is gone, and the census can say exactly how far gone: the handy conversion $2^{10} \\approx 10^3$ prices $2^{100} = (2^{10})^{10} \\approx (10^3)^{10} = 10^{30}$ — a number with thirty digits, in a column whose other families print at most seven. No machine pays a thirty-digit bill: at $10^8$ operations per second, $10^{30}$ steps is $10^{22}$ seconds — a run time no calendar in this book can honestly express. The exponential family does not leave the table because the table ran out of columns; it leaves because no waiting finishes it.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why every cell is computed, never transcribed',
    text: 'A census you copied is a census you cannot defend. Every digit in the table — the twenty at the top right, the 19,931,569 beneath it, the 316 under the square root — was computed and cross-checked by the engine before this book printed it, and the exercises re-derive the load-bearing cells by hand. The habit matters more than the table: when an exam numerical asks "the largest input a $10^8$-step-per-second machine finishes in a second", the answer is a census row you *own*, because you can rebuild it — not a number you half-remember.',
  },
  {
    kind: 'heading',
    text: 'The doubling census: the practitioner\'s field test',
  },
  {
    kind: 'para',
    text: 'The table\'s twin is a test you can run on live code with a stopwatch and no algebra: *double the input, read what the work multiplies by*. Each family answers in its own voice, and the voices are far enough apart that two timings identify the family with near certainty. Doubling the input adds **one** to the $\\lg$ work — a single extra look. It doubles the linear work. It multiplies the $n \\lg n$ work by slightly more than two — at $n = 2^{10} = 1{,}024$ the verdict is exact: doubling to $2^{11}$ takes the work from $1{,}024 \\times 10 = 10{,}240$ to $2{,}048 \\times 11 = 22{,}528$, and $22{,}528 / 10{,}240 = 2.2$. It quadruples the quadratic work, octuples the cubic work — and the exponential does the one thing no multiplier panel can draw: it **squares**. These six verdicts are the field test; the exercises train them on data.',
  },
  {
    kind: 'figure',
    caption: 'The doubling panel: one input axis, the work multiplier per family under doubling — +1, ×2, the pinned ×2.2 (22,528/10,240 at n = 2¹⁰), ×4, ×8 — and the exponential squaring itself off the page.',
    svg: alg23DoublingPanelSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. The field test on two timings',
    steps: [
      'Take a method whose bill is hidden inside a library you cannot read, and two counted timings: at $n = 2^{10} = 1{,}024$ it runs a counted $1{,}024 \\times 10 = 10{,}240$ charged operations; at $n = 2^{11} = 2{,}048$ the count is $2{,}048 \\times 11 = 22{,}528$.',
      'So, form the multiplier: $22{,}528 / 10{,}240 = 2.2$ — close to two, slightly over.',
      'Now, consult the panel: exactly two is linear; slightly over two is the linearithmic signature — $n \\lg n$ multiplies by just over two on doubling, the pinned 2.2 voice.',
      'Check against the census row: at $n = 1{,}000$ the $n \\lg n$ family bills 9,966 rounded, and at $n = 1{,}024$ the first timing sits right beside it at 10,240 — the same family, one step up the input ladder.',
      'Hence the field test\'s verdict: the hidden method is $\\Theta(n \\lg n)$ — two timings, one multiplier, the family named.',
    ],
  },
  {
    kind: 'para',
    text: 'The doubling test deserves its place in the working toolkit for one more reason: it is *robust to the cost model*. Stopwatch noise, a compiler\'s constant-factor tricks, even a machine ten times slower — all of it multiplies both timings by the same constant and cancels in the ratio. The census table needs the model\'s step counts; the doubling test needs only that the work be honest and the input truly doubled. When chapter 4 meets a new sorting method, the first question asked of it will be exactly this one, asked with a stopwatch.',
  },
  {
    kind: 'para',
    text: 'The field test has two honest limits, and naming them keeps the tool sharp. First, doubling says nothing about *constants* — a method whose bill is $100n$ and one whose bill is $2n$ both answer “×2” — so the test separates families, never implementations within a family. Second, the test must be run at a register large enough to be past the small-$n$ noise: on a register of six keys, every family\'s bill is small and the multipliers are dominated by the riders — the census lesson of the previous seat\'s naive witnesses, repeating at the level of measurements. Run the test where your data lives, not where it is easiest to test.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The census read row by row, on one register',
    steps: [
      'Take Sara\'s library at the exam-season peak — a million titles on the sorted shelf — and read the census column at $n = 10^6$ one family at a time, as a bill the shelf must pay.',
      'So, the logarithmic bill: twenty looks, the halving hunt\'s worst case at this shelf size — a clerk could pay it before the next patron clears the desk.',
      'Now, the linearithmic bill: 19,931,569 steps of work — the census row this book\'s better methods stand on; a second or two on the field laptop at $10^8$ operations per second.',
      'Check the two polynomial bills at the same shelf: the quadratic trillion — a thousand seconds, seventeen minutes, on the *fast* laptop — and the cubic quintillion, which no census row of this machine pays at all.',
      'Hence the row-by-row read on one register: twenty looks, nineteen million steps, a thousand seconds, never — the census column is the entire method-choice conversation, held in four numbers.',
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 23 part part-alg23-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 67 · algorithms ch.2 · seat 2.3 — part B: the one-second    */
/*  census SVG builder (DLD slate palette) + the middle third of the  */
/*  lesson blocks (the one-second census as the estimation craft,    */
/*  the technology revisit priced exactly, and the monotonicity      */
/*  census).                                                            */
/* ------------------------------------------------------------------ */

/* Body figure — the one-second census: four labelled capacity bars
   on a log scale — the largest input each family finishes in one
   second on a 10⁸-ops/s machine. */
function alg23OneSecondSvg(): string {
  const rows = [
    { name: 'linear (n)', cap: '100,000,000', logLen: 8.0, note: 'one hundred million', color: '#2563eb' },
    { name: 'n lg n', cap: '≈ 4.5 million', logLen: 6.65, note: 'between 4.4 and 4.6 million', color: '#d97706' },
    { name: 'quadratic (n²)', cap: '10,000', logLen: 4.0, note: 'ten thousand', color: '#dc2626' },
    { name: 'cubic (n³)', cap: '464', logLen: 2.67, note: '464³ = 99,897,344 ≤ 10⁸', color: '#dc2626' },
  ]
  const x0 = 170, unit = 78, y0 = 92
  let bars = ''
  for (let i = 0; i < rows.length; i++) {
    const y = y0 + i * 52
    const w = rows[i].logLen * unit
    bars += `<text x="160" y="${y + 19}" text-anchor="end" font-size="12.5" font-weight="700" fill="${rows[i].color}">${rows[i].name}</text>`
    bars += `<rect x="${x0}" y="${y}" width="${w}" height="34" rx="5" fill="${rows[i].color}" opacity="0.14"/>`
    bars += `<rect x="${x0}" y="${y}" width="${w}" height="34" rx="5" fill="none" stroke="${rows[i].color}" stroke-width="1.4"/>`
    bars += `<text x="${x0 + w + 12}" y="${y + 16}" font-size="12.5" font-weight="700" fill="#1e293b">${rows[i].cap}</text>`
    bars += `<text x="${x0 + w + 12}" y="${y + 32}" font-size="11" fill="#64748b">${rows[i].note}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 350" role="img" aria-label="The one-second census on a hundred-million-operations-per-second machine: linear work finishes a hundred million items in a second; n lg n work about four and a half million; quadratic work ten thousand; cubic work 464, because 464 cubed is 99,897,344, just under the hundred million, while 465 cubed already exceeds it. The bars are drawn on a log scale — each grid unit is one power of ten." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE ONE-SECOND CENSUS — what fits in a second at 10⁸ operations per second</text>
  <text x="470" y="48" text-anchor="middle" font-size="12" fill="#64748b">the largest n each family finishes: bars on a log scale, one grid unit = one power of ten</text>
  ${bars}
  <line x1="${x0}" y1="316" x2="${x0 + 8 * unit}" y2="316" stroke="#64748b" stroke-width="1.4"/>
  ${[0, 2, 4, 6, 8].map((k) => `<line x1="${x0 + k * unit}" y1="312" x2="${x0 + k * unit}" y2="320" stroke="#64748b" stroke-width="1.4"/><text x="${x0 + k * unit}" y="334" text-anchor="middle" font-size="11" fill="#64748b">10${['⁰', '', '²', '', '⁴', '', '⁶', '', '⁸'][k]}</text>`).join('')}
  <text x="920" y="308" text-anchor="end" font-size="11.5" fill="#64748b">items per second, log scale</text>
</svg>`
}

export const blocks23b: Block[] = [
  {
    kind: 'heading',
    text: 'The one-second census: estimation as an exam skill',
  },
  {
    kind: 'para',
    text: 'The census table becomes a working skill the moment you attach it to a machine. Take the honest field laptop of chapter 1, running $10^8$ charged operations per second — and ask the question every examiner and every engineer asks: *what is the largest input the method finishes in one second?* The answer, family by family, is the one-second census, and it is the single most transferable table in this chapter: four numbers that turn a growth class into a job size.',
  },
  {
    kind: 'table',
    caption: 'The one-second census at 10⁸ operations per second — the largest input each family finishes in one second, each cell with its one-line derivation.',
    head: ['family', 'the one-second input', 'the derivation'],
    rows: [
      ['linear', '100,000,000', '10⁸ items at one operation each'],
      ['n lg n', 'about 4.5 million', 'n lg n = 10⁸ first breaks the budget between n = 4.4 and 4.6 million'],
      ['quadratic', '10,000', '10⁴ squared is exactly 10⁸'],
      ['cubic', '464', '464³ = 99,897,344 ≤ 10⁸ < 465³'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The one-second census drawn: four capacity bars on a log scale — the linear method finishing a hundred million items, the n lg n method about four and a half million, the quadratic method ten thousand, the cubic method 464 (with 465³ already past the line).',
    svg: alg23OneSecondSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 3. The census as a hiring decision',
    steps: [
      'Take a million-record job landing on the field laptop — the $10^8$-operations-per-second machine — and three candidate methods whose families the census knows: a linear scan, a linearithmic index build, and a quadratic all-pairs pass.',
      'So, price the scan: a million steps at $10^8$ per second is a hundredth of a second — the job is done before the progress bar could draw itself.',
      'Now, price the index build: 19,931,569 steps — the census row itself — is about two-tenths of a second on the same machine: still instant, and worth building if the scan will be run many times over.',
      'Check the quadratic pass: $10^{12}$ steps at $10^8$ per second is ten thousand seconds — nearly three hours — a census verdict the all-pairs design cannot appeal.',
      'Hence the census is a hiring decision in four divisions: the linear and linearithmic candidates are hired on the spot, the quadratic candidate is fired by arithmetic — and no benchmark on a small test file ever needed to run.',
    ],
  },
  {
    kind: 'para',
    text: 'Each cell deserves its one-line derivation, because the derivations are the skill. The linear cell is the rate itself: a hundred million operations buys a hundred million items. The quadratic cell is one square root: $\\sqrt{10^8} = 10^4$. The cubic cell is honest to the digit: $464^3 = 99{,}897{,}344$, which fits — while $465^3 = 100{,}544{,}625$, which does not; the census does not round up, because the machine will not either. And the linearithmic cell teaches a different lesson: $n \\lg n = 10^8$ has no closed-form answer, so the census *squeezes* it — the solution sits between $n = 4.4$ and $4.6$ million, and the quoted "about four and a half million" carries that squeeze in three words. Two of the four cells are exact, one is a square root, one is a bracket — the estimation craft in miniature.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The census as the numerical answer',
    text: 'GATE numerical-answer questions price exactly this skill: *“on a machine running 10⁸ operations per second, what is the largest input a quadratic method finishes in one second?”* The move is one census step — one second buys $10^8$ operations, the quadratic family bills $n^2$ of them, and $\\sqrt{10^8} = 10^4$, so the answer is 10,000, the census row itself. The cubic version prices the same skill at the digit: $464^3 = 99{,}897{,}344$ fits inside the second and $465^3 = 100{,}544{,}625$ does not — the machine does not round up, and neither does the census. Every such question is the family named, the row pulled, one root or one division taken; the habit is to name the family first and let the census do the arithmetic.',
  },
  {
    kind: 'para',
    text: 'Cross-check the two tables once, because they are the same arithmetic wearing different units. The quadratic one-second cell, 10,000, is exactly the census table\'s $n^2$ row at the $10^4$ column: one second at $10^8$ operations per second is $10^8$ steps, and the register whose square is $10^8$ is $10^4$ — the two tables agree by construction. The cubic cell\'s home is between census columns: $464^3$ just fits the second while $1{,}000^3$ is a thousand seconds — the cubic cell lives between the $10^2$ and $10^3$ columns of the big table. When the two tables disagree, suspect your arithmetic, not the census: they are one instrument, read endwise.',
  },
  {
    kind: 'para',
    text: 'The one-second census has one honest limit, inherited straight from the RAM honesty band of the first lesson: its cells are *step* budgets, and real seconds drift around them — a cache that holds the working set makes a real run faster than its step count suggests, and a register that spills out of cache makes it slower. The census is calibrated for the decision that matters: *between families*, where the factors run to the thousands, every cache on earth is a rounding error. Inside one family, between two implementations differing by a constant, the census says nothing — that comparison belongs to the stopwatch, and the next section\'s field test is the right instrument for it. Instruments again: the census for families, the stopwatch for constants.',
  },
  {
    kind: 'heading',
    text: 'The technology revisit: fifty thousand times, priced',
  },
  {
    kind: 'para',
    text: 'Chapter 1 priced the two methods at the million-key register and gasped: the quadratic bill is a trillion steps, the $n \\lg n$ bill is 19,931,569, "a factor of about fifty thousand". The census now pays that debt to the digit. The division is $1{,}000{,}000{,}000{,}000 / 19{,}931{,}569 = 50{,}171.7$ — fifty *thousand* times, with the decimal now on the table. Better still, the census explains why the factor takes the shape it does: the quadratic bill at the million register is $n^2$, the linearithmic bill is $n \\lg n$, and their ratio is exactly $n / \\lg n$ — the input size divided by its own logarithm, $10^6 / 19.93 = 50{,}171.7$. The gap between the methods is not a mystery number; it is the input size itself, paid back at the discount of its own halving count.',
  },
  {
    kind: 'para',
    text: 'The same identity prices the gap at every register size, and watching it shrink teaches the second lesson of the census. At $n = 1{,}000$ the quadratic method bills $10^6$ steps against the linearithmic 9,966 — a ratio of $1{,}000 / 9.966 \\approx 100$. At $n = 10^6$ the ratio is 50,171.7. The *better* method is worth a hundred times at the thousand register and fifty thousand times at the million — the advantage of the better family *grows with the input*, exactly because the ratio is $n / \\lg n$ and $n$ outgrows its own log without limit. Method choice is not a constant-factor preference; it is a bet that gets better the larger your data grows — the technology argument, now with its arithmetic on the table.',
  },
  {
    kind: 'heading',
    text: 'The monotonicity census: why “for all n ≥ n₀” works at all',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The monotonicity census (banked, CLRS 3.2)',
    text: 'A function $f$ is **monotonically increasing** if $m \\le n$ implies $f(m) \\le f(n)$; **strictly increasing** if $m < n$ implies $f(m) < f(n)$. Every family in the growth census is eventually monotonically increasing — past a small start, each one only ever grows — and this is *why* the sandwich definitions can talk about “for all $n \\ge n_0$” at all: a promise made past a threshold is only keepable by a function that never turns around and breaks it.',
  },
  {
    kind: 'para',
    text: 'There is a quiet assumption beneath every threshold sentence this chapter has written, and honesty demands it be named. The definitions of $O$, $\\Omega$ and $\\Theta$ all promise an inequality *for all $n \\ge n_0$* — past the threshold, forever. That promise is only meaningful because the census families are eventually monotone. A function that oscillated forever — large at a million, small at two million, large again at three — would make a mockery of every threshold claim: no single $n_0$ could stand behind an inequality the function keeps breaking. The census families hold none of these pathologies; each one, past its small-$n$ wiggles, only ever grows, and *strictly*: $m < n$ implies $f(m) < f(n)$. That is why the sandwich of the previous lesson could be verified once past $n_0 = 22$ and trusted for all larger $n$ — monotonicity is the licence the "forever" cashes.',
  },
  {
    kind: 'para',
    text: 'The monotonicity census closes the chapter\'s engine room: the unit (one tick), the sentence (a bound with witnesses), and now the guarantee that the sentence, once true past its threshold, stays true. What remains is the census\'s own slowest-growing star — the $\\lg$ row that went from three to twenty while its input went from ten to a million — and that star deserves a lesson of its own: the logarithm, its laws, its base-change identity, and the halving census that makes it the honest price of every divide-and-discard method in this book.',
  },
]

// ---------------------------------------------------------------------------
// seat 23 part part-alg23-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 67 · algorithms ch.2 · seat 2.3 — part C: the three part-C  */
/*  SVG builders (DLD slate palette) + the last third of the lesson   */
/*  blocks (the close, the terms census, the pinned quiz, and the      */
/*  thirteen exercises with solution figures).                         */
/* ------------------------------------------------------------------ */

/* Solution figure — the census cross-over strip: n lg n never passes
   n², and 2ⁿ passes n³ near n = 10, the decisive panel at n = 16
   where 65,536 dwarfs 4,096. */
function alg23CrossoverStripSvg(): string {
  const bar = (y: number, label: string, w: number, color: string, val: string): string =>
    `<text x="86" y="${y + 17}" text-anchor="end" font-size="12" font-weight="700" fill="${color}">${label}</text>` +
    `<rect x="100" y="${y}" width="${w}" height="26" rx="4" fill="${color}" opacity="0.14"/>` +
    `<rect x="100" y="${y}" width="${w}" height="26" rx="4" fill="none" stroke="${color}" stroke-width="1.3"/>` +
    `<text x="${106 + w}" y="${y + 18}" font-size="12" font-weight="700" fill="${color}">${val}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 380" role="img" aria-label="The cross-over strip. At n equal 1,000: the n lg n bar 9,966 sits far below the n squared bar 1,000,000 — n lg n never passes n squared at any size. At n equal 10 the exponential 2 to the tenth is 1,024 against the cubic 1,000 — the crossover sits right there. At n equal 16 the decisive panel: 65,536 against 4,096, the exponential sixteen times past the cubic and pulling away forever." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE CROSS-OVER STRIP — who passes whom, and who never will</text>
  <text x="470" y="62" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">at n = 1,000 — n lg n against n²: never, at any size</text>
  ${bar(78, 'n lg n', 44, '#d97706', '9,966')}
  ${bar(112, 'n²', 300, '#dc2626', '1,000,000')}
  <text x="470" y="180" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">at n = 10 — 2ⁿ meets n³: the crossover sits right here</text>
  ${bar(196, 'n³', 132, '#dc2626', '1,000')}
  ${bar(230, '2ⁿ', 136, '#64748b', '1,024 — already past')}
  <text x="470" y="298" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">at n = 16 — the decisive panel: 2ⁿ sixteen times past n³</text>
  ${bar(314, 'n³', 66, '#dc2626', '4,096')}
  ${bar(348, '2ⁿ', 300, '#64748b', '65,536 — and pulling away forever')}
</svg>`
}

/* Solution figure — the gap narrowing: the methods' ratio n/lg n at
   the thousand register (~100) against the million register
   (50,171.7) — the better method's advantage growing with the input. */
function alg23GapNarrowingSvg(): string {
  const bar = (y: number, label: string, w: number, color: string, val: string, sub: string): string =>
    `<text x="96" y="${y + 17}" text-anchor="end" font-size="12" font-weight="700" fill="${color}">${label}</text>` +
    `<rect x="110" y="${y}" width="${w}" height="30" rx="5" fill="${color}" opacity="0.14"/>` +
    `<rect x="110" y="${y}" width="${w}" height="30" rx="5" fill="none" stroke="${color}" stroke-width="1.4"/>` +
    `<text x="${118 + w}" y="${y + 20}" font-size="12.5" font-weight="700" fill="#1e293b">${val}</text>` +
    `<text x="700" y="${y + 20}" font-size="11.5" fill="#64748b">${sub}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 300" role="img" aria-label="The gap between the two methods of chapter 1, growing with the input. At the thousand register the quadratic bill 1,000,000 against the n lg n bill 9,966 — a ratio of about one hundred. At the million register the trillion against 19,931,569 — the ratio 50,171.7. The ratio is the input size divided by its own log, so the better method's advantage grows without limit as the input grows." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE GAP GROWS — the methods priced at two register sizes</text>
  <text x="470" y="46" text-anchor="middle" font-size="12" fill="#64748b">the ratio is n / lg n — the input size divided by its own halving count</text>
  ${bar(74, 'n = 1,000', 62, '#d97706', '≈ 100×', '1,000,000 / 9,966')}
  ${bar(140, 'n = 10⁶', 300, '#dc2626', '50,171.7×', '1,000,000,000,000 / 19,931,569')}
  <line x1="110" y1="228" x2="880" y2="228" stroke="#64748b" stroke-width="1.3"/>
  <text x="470" y="256" text-anchor="middle" font-size="12" fill="#64748b">method choice is not a constant-factor preference — the advantage of the better family</text>
  <text x="470" y="274" text-anchor="middle" font-size="12" fill="#64748b">grows with the input, because n outgrows its own logarithm without limit</text>
</svg>`
}

/* Solution figure — the field-test panel: the five doubling verdicts
   as one identification card, each family's multiplier voice. */
function alg23FieldTestSvg(): string {
  const verdicts = [
    { heard: 'the work gains +1', family: 'logarithmic — lg n', color: '#7c3aed' },
    { heard: 'the work doubles', family: 'linear — n', color: '#2563eb' },
    { heard: 'the work ×2.2', family: 'linearithmic — n lg n', color: '#d97706' },
    { heard: 'the work quadruples', family: 'quadratic — n²', color: '#dc2626' },
    { heard: 'the work octuples', family: 'cubic — n³', color: '#dc2626' },
  ]
  let rows = ''
  for (let i = 0; i < verdicts.length; i++) {
    const y = 84 + i * 44
    rows += `<rect x="70" y="${y}" width="320" height="34" rx="6" fill="#e2e8f0"/>`
    rows += `<text x="230" y="${y + 22}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${verdicts[i].heard}</text>`
    rows += `<path d="M 398 ${y + 17} L 452 ${y + 17}" stroke="#64748b" stroke-width="1.5"/>`
    rows += `<path d="M 452 ${y + 12} L 462 ${y + 17} L 452 ${y + 22} Z" fill="#64748b"/>`
    rows += `<rect x="472" y="${y}" width="398" height="34" rx="6" fill="${verdicts[i].color}" opacity="0.14"/>`
    rows += `<rect x="472" y="${y}" width="398" height="34" rx="6" fill="none" stroke="${verdicts[i].color}" stroke-width="1.4"/>`
    rows += `<text x="671" y="${y + 22}" text-anchor="middle" font-size="12.5" font-weight="700" fill="${verdicts[i].color}">${verdicts[i].family}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 340" role="img" aria-label="The field-test identification card: hearing that the work gains one under doubling names the logarithmic family; hearing doubles names linear; hearing the multiplier 2.2 names linearithmic; hearing quadruples names quadratic; hearing octuples names cubic. Two timings and the card name the family." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE FIELD-TEST CARD — what you hear, what it names</text>
  <text x="470" y="48" text-anchor="middle" font-size="12" fill="#64748b">double the input, read the multiplier, name the family</text>
  ${rows}
</svg>`
}

export const blocks23c: Block[] = [
  {
    kind: 'heading',
    text: 'The census in hand',
  },
  {
    kind: 'para',
    text: 'Take stock of the four instruments this lesson built. The **census table**: six families priced at six real input sizes, every cell computed — with the $\\lg$ and $n \\lg n$ rows quoted digit for digit, because those rows carry this book\'s methods. The **doubling census**: the field test that names a family from two timings, robust to machines, compilers and noise. The **one-second census**: four capacity numbers that turn a family into a job size at $10^8$ operations per second. And the **monotonicity census**: the quiet guarantee that makes every "for all $n \\ge n_0$" promise cashable. Together they convert the previous lesson\'s symbols into arithmetic you can carry.',
  },
  {
    kind: 'para',
    text: 'The census also sharpens the chapter\'s honest warning. The exponential row left the table at $n = 100$, and the factorial column never reached the page — those families are not "slow" in the way the quadratic family is slow; they are *a different kind of object*, methods whose bills cannot be paid at any meaningful size at all. When later chapters meet a proposed method whose bill is exponential, the census is the verdict: at the thousand register the bill already needs three hundred digits. The lesson\'s close hands its slowest-growing star — the $\\lg$ row, three to twenty while the input grew a hundred-thousandfold — to the next seat, which prices the logarithm\'s laws, its base-change identity, and the halving census that makes it the honest cost of every divide-and-discard method in the book.',
  },
  {
    kind: 'para',
    text: 'And the doorstep to the next seat is already drawn inside the table. Every halving hunt this book has priced — sixteen titles in five looks, a million titles in twenty — walked the same ladder, and the ladder\'s rung count is the $\\lg$ row itself: floor(lg n) + 1, the exact worst-case census of any method that halves and discards. The next lesson owns that row outright: the three laws of logarithms priced on worked numbers, the base-change identity that makes the base invisible inside $\\Theta$, the halving census doubled and doubled again, and the exponential asymmetry that keeps the factorial honest. The star of this census — the slowest-growing useful function in computing — gets the seat of honour.',
  },
  {
    kind: 'para',
    text: 'For the bench, the census is the single most-quoted object in the whole subject: growth-order identification questions are direct marks on GATE CSE and UGC NET every year, and nearly all of them resolve to *a row, a cell, or a doubling verdict* from this table. The five-line working kit below compresses the lesson to what an objective paper actually prices.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'The two load-bearing rows, digit for digit: lg n = 3, 7, 10, 13, 17, 20 and n lg n = 33, 664, 9,966, 132,877, 1,660,964, 19,931,569 across the six sizes.',
      'The one-second quartet at 10⁸ operations per second: 100,000,000 / about 4.5 million / 10,000 / 464 — with 465³ already over the line.',
      'The doubling voices: +1, ×2, ×2.2, ×4, ×8 — and the exponential answering “squared”, the one bar no panel can draw.',
      'The technology ratio: n / lg n — about 100 at the thousand register, 50,171.7 at the million, growing without limit.',
      'The monotonicity licence: the families only ever grow past a start, which is what lets every “for all n ≥ n₀” promise stand.',
    ],
  },
  {
    kind: 'terms',
    items: [
      { term: 'the growth census', def: 'The six families priced at n = 10 through 10⁶: lg n rounds to 3, 7, 10, 13, 17, 20; √n floors to 3, 10, 32, 100, 316, 1,000; n lg n rounds to 33, 664, 9,966, 132,877, 1,660,964, 19,931,569; the polynomial rows scale by their degree; the exponential and factorial families leave the table early.' },
      { term: 'the doubling census', def: 'The field test: doubling the input adds one to lg work, doubles linear work, multiplies n lg n work by just over two (exactly 2.2 at n = 2¹⁰: 22,528/10,240), quadruples quadratic work, octuples cubic work — and squares the exponential.' },
      { term: 'the one-second census', def: 'On a 10⁸-operations-per-second machine, one second buys: linear work on 100,000,000 items, n lg n work on about 4.5 million, quadratic work on 10,000, cubic work on 464 — 464³ = 99,897,344 fits and 465³ does not.' },
      { term: 'the technology ratio', def: 'The methods’ gap at the million register: 10¹² / 19,931,569 = 50,171.7 — exactly n / lg n, the input size divided by its own halving count, growing without limit as n grows.' },
      { term: 'monotonically increasing', def: 'A function f with m ≤ n implying f(m) ≤ f(n); strictly increasing when m < n implies f(m) < f(n) — the eventual property of every census family that lets threshold claims promise “for all n ≥ n₀”.' },
      { term: 'eventually monotone', def: 'The honest phrase for functions that may wiggle at small n but only grow past a start — the licence behind every n₀-based bound.' },
      { term: 'the estimation craft', def: 'Naming the family, pulling the census row, taking one root or one division — the skill GATE numerical questions price.' },
      { term: 'linearithmic', def: 'The n lg n family — the workhorse of this book\'s better methods, doubling to a little more than twice the work under input doubling.' },
      { term: 'the cross-over strip', def: 'The census\'s passing verdicts: n lg n never passes n² at any size; 2ⁿ passes n³ near n = 10 and dwarfs it by n = 16 (65,536 against 4,096).' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'At n = 1,000,000, the rounded census prices the n lg n family at —',
        options: [
          '19,931,569 charged operations.',
          '1,660,964 charged operations.',
          '132,877 charged operations.',
          '1,000,000 charged operations.',
          '20 charged operations.',
        ],
        answer: 0,
        explain: 'The census row, digit for digit: at the million-key register the $n \\lg n$ bill rounds to 19,931,569 — option A, the number chapter 1 rounded to nineteen million and raced to victory. B is the census cell one column left — the $10^5$ register\'s bill of 1,660,964. C is two columns left, the thousand register\'s 9,966\'s neighbour 132,877 at $10^4$. D is the linear bill — the input itself, the family that copies the column heading. E is the $\\lg$ row\'s cell — the halving count at the million register, not the $n \\lg n$ bill.',
      },
      {
        q: 'The practitioner\'s field test doubles the input from n = 2¹⁰ to 2¹¹ and re-times a method. The work multiplies by exactly 2.2. Which family?',
        options: [
          'The linear family — n.',
          'The linearithmic family — n lg n.',
          'The quadratic family — n².',
          'The logarithmic family — lg n.',
          'The cubic family — n³.',
        ],
        answer: 1,
        explain: 'The pinned verdict: at $n = 2^{10} = 1{,}024$ the $n \\lg n$ bill is $1{,}024 \\times 10 = 10{,}240$; at $2^{11} = 2{,}048$ it is $2{,}048 \\times 11 = 22{,}528$; and $22{,}528 / 10{,}240 = 2.2$ — the linearithmic signature, option B. A would answer exactly 2, the linear voice. C answers 4 and E answers 8, the polynomial voices of their degrees. D answers "+1", not a multiplier at all — the logarithm gains a single look under doubling, the quietest voice on the panel.',
      },
      {
        q: 'On the 10⁸-operations-per-second machine, the largest input a cubic method finishes in one second is —',
        options: [
          '100,000,000.',
          '10,000.',
          '1,000.',
          '464.',
          '465.',
        ],
        answer: 3,
        explain: 'One second buys $10^8$ operations; the cubic family bills $n^3$ of them; the largest $n$ with $n^3 \\le 10^8$ is 464, because $464^3 = 99{,}897{,}344$ fits and $465^3 = 100{,}544{,}625$ does not — option D. A is the *linear* one-second census — a hundred million items at one operation each. B is the quadratic cell: $\\sqrt{10^8} = 10^4$. C is a cube root taken to the nearest thousand — too crude by half; the census does not round up, and 1,000³ is a thousand times past the second. E is the trap one unit up: the machine does not accept 465\'s bill, and neither does the census.',
      },
      {
        q: 'Chapter 1\'s two methods at the million-key register — the trillion-step quadratic bill against the 19,931,569-step n lg n bill. The gap, priced exactly, is —',
        options: [
          'about 50 times.',
          'about 500 times.',
          'about 5,000 times.',
          'about 500,000 times.',
          '50,171.7 times.',
        ],
        answer: 4,
        explain: 'The division, to the digit: $1{,}000{,}000{,}000{,}000 / 19{,}931{,}569 = 50{,}171.7$ — option E, and the identity $n / \\lg n = 10^6 / 19.93$ explains the shape. A is "about fifty" — the right order of magnitude for the *thousands* word but a thousandfold short of the actual gap. B and C each miss by the next power of ten. D overshoots by a factor of ten. The census moral: the gap is the input size discounted by its own halving count — and it grows without limit as the register grows.',
      },
      {
        q: 'A hidden method\'s work quadruples every time the input doubles. The census names its family —',
        options: [
          'quadratic — n².',
          'linear — n.',
          'logarithmic — lg n.',
          'linearithmic — n lg n.',
          'cubic — n³.',
        ],
        answer: 0,
        explain: 'Doubling the input multiplies $n^2$ by four — $(2n)^2 = 4n^2$ — the quadratic voice, option A. B doubles under doubling, the linear voice. C gains a single unit — the quietest voice on the panel. D answers 2.2, slightly over two, the pinned linearithmic signature. E octuples — $(2n)^3 = 8n^3$ — the cubic voice, twice the multiplier this question heard.',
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
            q: 'Recite the census table\'s two load-bearing rows digit for digit — the lg row and the n lg n row — at all six input sizes.',
            solution: [
              'Take the lg row first, rounded to the nearest integer: $3, 7, 10, 13, 17, 20$ at $n = 10, 100, 1{,}000, 10^4, 10^5, 10^6$.',
              'So, the halving count at the million register is twenty — the input grew a hundred-thousandfold, the look count grew seventeen.',
              'Now, the n lg n row, rounded: $33, 664, 9{,}966, 132{,}877, 1{,}660{,}964, 19{,}931{,}569$ at the same six sizes.',
              'Check the two anchors the chapter quotes most: 9,966 at the thousand register — the doubling illustration\'s neighbour — and 19,931,569 at the million — the better method\'s exact bill.',
              'Now, name the rounding honestly: the floored twins of the two rows read [3, 6, 9, 13, 16, 19] and [33, 664, 9,965, 132,877, 1,660,964, 19,931,568] — the census keeps both conventions on record, because the exercises sometimes ask for the last register a bill *fits under*, and fitting is a floor question, not a rounding one.',
              'Hence the two rows the exams price: twenty looks at a million keys; nineteen million, nine hundred thirty-one thousand, five hundred sixty-nine steps of work at the same register.',
            ],
            answer: 'lg: 3, 7, 10, 13, 17, 20. n lg n: 33, 664, 9,966, 132,877, 1,660,964, 19,931,569.',
          },
          {
            q: 'Verify the linearithmic doubling verdict from its raw counts: at n = 2¹⁰ = 1,024 the bill is 10,240; at n = 2¹¹ = 2,048 it is 22,528. Compute the multiplier and say what the census generalises it to.',
            solution: [
              'Take the two bills as given: $1{,}024 \\times 10 = 10{,}240$ and $2{,}048 \\times 11 = 22{,}528$ — the halving count moved from 10 to 11 while the register doubled.',
              'So, form the ratio: $22{,}528 / 10{,}240 = 2.2$ exactly — the multiplier this family answers the field test with.',
              'Now, generalise: the halving count climbs by exactly one per doubling, so the multiplier is $2(k+1)/k$ at $n = 2^k$ — here $2 \\times 11/10 = 2.2$.',
              'Check the limit: as $k$ grows the multiplier slides toward 2 — the family is "a little over linear" under doubling, and the overshoot shrinks as the register grows.',
              'Check the census tie: the multiplier $2(k+1)/k$ is the linearithmic family\'s fingerprint precisely because the halving count rises by one per doubling — the same law that keeps the census row within a factor of the linear row while the register explodes.',
              'Hence the census verdict: the $n \\lg n$ work slightly more than doubles on doubling — 2.2 at the thousand-scale register — and that signature names the family in the field.',
            ],
            answer: '22,528 / 10,240 = 2.2 exactly; the multiplier 2(k+1)/k slides toward 2 as k grows.',
          },
          {
            q: 'Verify the cubic one-second census at the digit: show 464 fits and 465 does not, then state the quadratic and linear cells of the same census.',
            solution: [
              'Take the cubic family at the machine\'s one-second budget of $10^8$ operations: the question is the largest $n$ with $n^3 \\le 10^8$.',
              'So, price 464: $464^3 = 99{,}897{,}344 \\le 100{,}000{,}000$ — fits, with 102,656 operations to spare.',
              'Now, price 465: $465^3 = 100{,}544{,}625 > 10^8$ — over the budget by more than half a million operations; the census does not round up.',
              'Check the other cells: the quadratic one-second input is $\\sqrt{10^8} = 10{,}000$, and the linear cell is the rate itself, $100{,}000{,}000$ items.',
              'Hence the census quartet — 100,000,000 / about 4.5 million / 10,000 / 464 — with the cubic cell honest to the digit and the linearithmic cell an honest bracket.',
            ],
            answer: '464³ = 99,897,344 ≤ 10⁸; 465³ = 100,544,625 > 10⁸. Quadratic: 10,000. Linear: 100,000,000.',
          },
          {
            q: 'The √n row is floored, not rounded. Verify the first three cells by bounding each between consecutive squares, and say why the census floors this row.',
            solution: [
              'Take the first cell: $3^2 = 9 \\le 10 < 16 = 4^2$, so the true $\\sqrt{10}$ sits between 3 and 4 and the floored value is 3.',
              'So, the second cell: $10^2 = 100 \\le 100 < 121 = 11^2$ — an exact hit, the floor and the value agree at 10.',
              'Now, the third: $31^2 = 961 \\le 1{,}000 < 1{,}024 = 32^2$, so the floored cell is 32 — the last register size whose square fits.',
              'Check the census\'s next cells the same way: 100 at $10^4$ exactly, 316 at $10^5$ ($316^2 = 99{,}856 \\le 10^5 < 317^2$), 1,000 at $10^6$ exactly.',
              'Hence the row reads $3, 10, 32, 100, 316, 1{,}000$ — floored because the square root of a power of ten is exact only on every second column, and an honest census prints what the family actually attains, never a rounded-up promise.',
            ],
            answer: '3² = 9 ≤ 10 < 16; 10² = 100 ≤ 100 < 121; 31² = 961 ≤ 1,000 < 32² = 1,024 — the row: 3, 10, 32, 100, 316, 1,000.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Chapter 1\'s losing method cost 100,000,000 steps at n = 10,000 and 1,000,000,000,000 at n = 1,000,000. Price the family from these two bills, showing the census read that names it.',
            solution: [
              'Take the two bills and the two sizes: the input grew a hundredfold, from $10^4$ to $10^6$.',
              'So, form the bill ratio: $10^{12} / 10^8 = 10{,}000$ — the work grew ten-thousandfold on a hundredfold input.',
              'Now, read the census: a hundredfold input multiplying the work ten-thousandfold is exactly $100^2$ — the quadratic voice, $(100n)^2 = 10{,}000 \\cdot n^2$.',
              'Check against the census row: the quadratic family bills $10^8$ at $n = 10^4$ and $10^{12}$ at $n = 10^6$ — both bills sit on the row to the digit.',
              'Hence the family is quadratic — named from two bills and one ratio, the census read of the field test.',
            ],
            answer: 'The ratio 10¹² / 10⁸ = 10,000 = 100² on a 100× input — the quadratic family, confirmed on the census row at both sizes.',
          },
          {
            q: 'Show that the n lg n family never passes n² at any census size — and beyond the table, at any size at all — using one inequality the whole book banks.',
            solution: [
              'Take the two bills at any column: $n \\lg n$ against $n^2$ — and factor the comparison: $n \\lg n < n^2$ exactly when $\\lg n < n$.',
              'So, the census rows already vouch for the table\'s sizes: 3 < 10, 7 < 100, 10 < 1,000, through 20 < 1,000,000 — every column agrees.',
              'Now, beyond the table: $\\lg n < n$ holds for every positive $n$ — the halving count of any register is smaller than the register itself, the fact the halving ladder keeps proving.',
              'Check the moral for families: multiplying by $n$ preserves the order, so $n \\lg n$ stays under $n^2$ wherever $\\lg n$ stays under $n$ — which is everywhere.',
              'Now, price the method-choice consequence: the strip says the linearithmic family is not merely cheaper than the quadratic — it is cheaper by a factor that grows without bound, so no constant-factor tuning of a quadratic method ever catches an honest $n \\lg n$ one.',
              'Hence the strip\'s first verdict: $n \\lg n$ passes $n^2$ never — at no census size, and at no size at all.',
            ],
            answer: 'n lg n < n² exactly when lg n < n — true at every census column and at every size; the linearithmic family never passes the quadratic.',
          },
          {
            q: 'The one-second census quotes the n lg n cell as “about 4.5 million”. Why does this cell have no exact value, and how does the census bracket it honestly?',
            solution: [
              'Take the equation the cell must satisfy: the largest $n$ with $n \\lg n \\le 10^8$ — unlike $n^2 = 10^8$ or $n^3 = 10^8$, this one has no closed form to solve.',
              'So, the honest method is the squeeze: try $n = 4.4$ million — its bill is $4{,}400{,}000 \\times \\lg(4{,}400{,}000)$, and with $\\lg \\approx 22.07$ the product is about 97.1 million — still under the budget.',
              'Now, try $n = 4.6$ million: $\\lg \\approx 22.13$, and the product is about 101.8 million — over the budget; the solution sits between 4.4 and 4.6 million, and the census quotes "about four and a half million" as the honest bracket.',
              'Check the census\'s wording discipline: the linear cell is exact, the quadratic is one square root, the cubic is pinned to the digit at 464 — and the linearithmic cell is the one honest bracket, because the arithmetic cannot be closed.',
              'Hence the estimation craft\'s honesty rule: when you cannot solve exactly, squeeze between two adjacent values and *say so* — the bracket is the answer.',
            ],
            answer: 'n lg n = 10⁸ has no closed-form solution; the census squeezes it between 4.4 and 4.6 million and quotes the bracket honestly.',
          },
          {
            q: 'The technology ratio at the million register is n / lg n = 50,171.7. Price the same ratio at the thousand register, and explain what the two numbers together teach about method choice.',
            solution: [
              'Take the identity first: the quadratic bill over the linearithmic bill is $n^2 / (n \\lg n) = n / \\lg n$ — the input size discounted by its own halving count.',
              'So, at the thousand register: $1{,}000 / 9.966 \\approx 100$ — or by the raw bills, $1{,}000{,}000 / 9{,}966 \\approx 100$.',
              'Now, place the two ratios side by side: about one hundred at the thousand register, 50,171.7 at the million.',
              'Check the lesson: the better method\'s advantage *grows with the input* — fifty times more valuable at the million register than at the thousand — because $n$ outgrows $\\lg n$ without limit.',
              'Hence method choice is a growing bet, not a preference — the two-register gap panel below draws the pair of bars.',
            ],
            answer: 'About 100× at the thousand register against 50,171.7× at the million — the advantage grows with the input, without limit.',
            figures: [
              {
                caption: 'The gap grows: the methods\' ratio about 100 at the thousand register against 50,171.7 at the million — the ratio is n / lg n, so the better family\'s advantage grows without limit.',
                svg: alg23GapNarrowingSvg(),
              },
            ],
          },
          {
            q: 'A hidden method answers the doubling test with these five voices in order: +1, ×2, ×2.2, ×4, ×8. Name each family, and say which voice no multiplier panel can draw at all.',
            solution: [
              'Take the card one voice at a time, as the field test hears it when the input doubles.',
              'So, the quiet voice: the work gains exactly one — the logarithmic family, one extra look per doubling.',
              'Now, the middle voices: exactly two — linear; slightly over two, the pinned 2.2 — linearithmic; four — quadratic; eight — cubic.',
              'Check the voice the panel cannot draw: the exponential answers "squared" — its bill under doubling is the old bill times itself, a multiplier that itself grows without bound, which is why the doubling panel\'s last bar runs off the page.',
              'Check the one voice that hides its family: ×2.2 answers both "a little over linear" and "an implementation of linear with poor constants" — the census separates it by running the doubling at a larger register, where the true $n \\lg n$ multiplier slides toward 2 while a constant-heavy linear method stays pinned at exactly 2.',
              'Hence the identification card — +1, ×2, ×2.2, ×4, ×8, and "squared" — is the census\'s field voice, drawn below.',
            ],
            answer: '+1 logarithmic; ×2 linear; ×2.2 linearithmic; ×4 quadratic; ×8 cubic — and the exponential answers “squared”, which no multiplier bar can draw.',
            figures: [
              {
                caption: 'The field-test card: what you hear under input doubling, and the family each voice names — with the exponential\'s “squared” running off every panel.',
                svg: alg23FieldTestSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Prove the census inequality lg n < n for every positive n by the doubling argument, and use it to conclude that the n lg n family never passes n².',
            solution: [
              'Take the base case: at $n = 1$, $\\lg 1 = 0 < 1$ — the claim holds at the smallest register.',
              'So, take the inductive step through doubling: if $\\lg n < n$ at some $n \\ge 1$, then $\\lg (2n) = \\lg n + 1 < n + 1 \\le 2n$ — the log gains one while the register doubles, so the gap only widens.',
              'Now, run the ladder: every positive register is reached from 1 by a chain of doublings and the inequality survives each rung — $\\lg n < n$ everywhere.',
              'Check the conclusion: $n \\lg n < n \\cdot n = n^2$ — multiplying the honest inequality by $n$ preserves it, so the linearithmic bill stays under the quadratic bill at every size.',
              'Check the base case against a banked witness: the sixteen-title shelf of chapter 1 needed at most five looks — $\\lg 16 = 4$, plus the one look that examines the survivor — and $4 < 16$ is the inequality doing its work at the smallest register the book ever priced.',
              'Hence the cross-over strip\'s first verdict is a theorem, not an observation: $n \\lg n$ passes $n^2$ never, at any register on earth.',
            ],
            answer: 'lg 1 = 0 < 1; doubling adds 1 to the log and doubles n, so lg n < n survives every rung; multiplying by n gives n lg n < n² everywhere.',
          },
          {
            q: 'A census machine runs at 5 × 10⁷ operations per second — half the chapter\'s laptop. Re-derive the one-second census quartet for this slower machine, showing one honest step per cell.',
            solution: [
              'Take the new budget: one second now buys $5 \\times 10^7 = 50{,}000{,}000$ operations — half the original.',
              'So, the linear cell halves with the rate: $50{,}000{,}000$ items.',
              'Now, the quadratic cell: $n^2 = 5 \\times 10^7$ gives $n = \\sqrt{5 \\times 10^7} \\approx 7{,}071$ — the square root halves the input only by the factor $\\sqrt{2} \\approx 1.41$, not by two.',
              'Check the cubic cell: the largest $n$ with $n^3 \\le 5 \\times 10^7$ is 368 — $368^3 = 49{,}836{,}032 \\le 5 \\times 10^7$ while $369^3$ crosses past it — the cube root shrinks the input only by about $\\sqrt[3]{2} \\approx 1.26$.',
              'Now, name the law the two cells obey: halving the budget scales the quadratic input by $1/\\sqrt{2} \\approx 0.707$ and the cubic input by $1/\\sqrt[3]{2} \\approx 0.794$ — the roots of the halving factor, which is why 7,071 is about 71% of 10,000 and 368 about 79% of 464.',
              'Hence the craft\'s punchline: halving the machine does not halve any polynomial job — the slower laptop loses about 29% of the quadratic input and 21% of the cubic, never half — the roots, not the rates, decide.',
            ],
            answer: 'Linear 50,000,000; quadratic ≈ 7,071 (√(5×10⁷)); cubic 368 (368³ = 49,836,032 ≤ 5×10⁷); the n lg n cell re-squeezes near 2.2 million — halving the machine never halves a polynomial job.',
          },
          {
            q: 'The exponential 2ⁿ meets the cubic n³ near n = 10, and the panel at n = 16 is decisive. Price both meetings from the engine\'s numbers, and explain why the strip draws n = 16 as the decisive panel.',
            solution: [
              'Take the meeting at $n = 10$: $2^{10} = 1{,}024$ against $10^3 = 1{,}000$ — the exponential is already past the cubic, by 24 steps, the crossing sitting right at the register\'s edge.',
              'So, the meeting is honest but narrow: 1,024 against 1,000 is a 2.4% lead — visible on the strip, but hardly decisive.',
              'Now, price the decisive panel at $n = 16$: $2^{16} = 65{,}536$ against $16^3 = 4{,}096$ — the exponential is sixteen times past the cubic, and the multiple itself doubles at every further doubling of $n$.',
              'Check why the strip draws this panel: near the crossing the two families are indistinguishable to the eye, but by $n = 16$ the ratio 65,536 / 4,096 = 16 is a verdict no chart can argue with — and it compounds.',
              'Hence the strip\'s lesson in two panels: the exponential family is *catchable* only at the smallest registers, and within one doubling it is gone for good — the census\'s whole warning about that row, priced.',
            ],
            answer: 'At n = 10: 1,024 vs 1,000 — past by 2.4%. At n = 16: 65,536 vs 4,096 — sixteen times past, compounding at every further doubling.',
            figures: [
              {
                caption: 'The cross-over strip: n lg n never passing n²; 2ⁿ meeting n³ at n = 10 (1,024 against 1,000); the decisive panel at n = 16 (65,536 against 4,096) — and pulling away forever.',
                svg: alg23CrossoverStripSvg(),
              },
            ],
          },
          {
            q: 'The two-laptops census priced the quadratic method at 1,000 s (the 10⁹-steps/s machine) against the n lg n method at 0.0199 s, both at the million register. Show the census identity that makes the *ratio* of the two methods machine-independent, and price it.',
            solution: [
              'Take the two bills as step counts first: $10^{12}$ against $19{,}931{,}569$ — the census rows, not the stopwatch.',
              'So, divide the bills before any machine enters: $10^{12} / 19{,}931{,}569 = 50{,}171.7$ — and the same division is exactly $n / \\lg n = 10^6 / 19.93$.',
              'Now, bring the machines in: each machine multiplies *both* run times by the same reciprocal rate, so the ratio of run times equals the ratio of bills — machine-independent by construction.',
              'Check against the priced seconds: $1{,}000 / 0.0199 \\approx 50{,}251$ — the census division again, to within rounding of the three-significant-figure seconds.',
              'Hence the census identity: the methods\' gap is $n / \\lg n$, a property of the *families*, not of any machine — the technology argument\'s final form, immune to hardware races.',
            ],
            answer: 'The ratio is n / lg n = 50,171.7 — both machines multiply the two run times by the same constant, so the gap is machine-independent: the families decide.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 24 part part-alg24-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 67 · algorithms ch.2 · seat 2.4 ‘Logarithms: the Slow      */
/*  Miracle’ — part A: the two part-A SVG builders (DLD slate          */
/*  palette) + the first third of the lesson blocks (the opening, the  */
/*  three laws priced on worked numbers, the halving census and the    */
/*  slow miracle).                                                     */
/* ------------------------------------------------------------------ */

/* Body figure — the three laws strip: three small panels — product
   to sum, quotient to difference, power out front — each priced on
   worked numbers from the register. */
function alg24ThreeLawsSvg(): string {
  const panel = (cx: number, title: string, formula: string, worked: string[], color: string): string => {
    let art = ''
    for (let i = 0; i < worked.length; i++) {
      art += `<text x="${cx}" y="${128 + i * 26}" text-anchor="middle" font-size="12" fill="#334155">${worked[i]}</text>`
    }
    return `<g>
      <text x="${cx}" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="${color}">${title}</text>
      <text x="${cx}" y="90" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${formula}</text>
      <line x1="${cx - 130}" y1="102" x2="${cx + 130}" y2="102" stroke="#94a3b8" stroke-width="1"/>
      ${art}
    </g>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 300" role="img" aria-label="The three laws of logarithms as three panels, each priced on worked numbers. Products to sums: the log of a product is the sum of the logs. Quotients to differences: the log of a quotient is the difference of the logs. Powers out front: the log of a power carries its exponent out front. Together they turn multiplication into addition, division into subtraction, and exponentiation into multiplication." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE THREE LAWS — the exponent rules, turned inside out</text>
  <text x="470" y="46" text-anchor="middle" font-size="12" fill="#64748b">each panel priced on the register the book already banks</text>
  ${panel(165, 'PRODUCTS → SUMS', 'lg(a · c) = lg(a) + lg(c)', ['lg 16 + lg 8 = 4 + 3 = 7 = lg 128'], '#2563eb')}
  ${panel(470, 'QUOTIENTS → DIFFERENCES', 'lg(a / c) = lg(a) − lg(c)', ['lg 128 − lg 8 = 7 − 3 = 4 = lg 16'], '#059669')}
  ${panel(775, 'POWERS OUT FRONT', 'lg(aˣ) = x · lg(a)', ['lg 8⁵ = 5 · lg 8 = 5 × 3 = 15'], '#7c3aed')}
</svg>`
}

/* Body figure — the billion-title shelf walked: the halving ladder from
   10⁹ titles down to one, closing at 30 looks, with the doubling
   arrow adding a single rung (30 → 31). */
function alg24BillionShelfSvg(): string {
  const rungs = [
    { n: '1,000,000,000', k: 1 }, { n: '500,000,000', k: 2 }, { n: '250,000,000', k: 3 },
    { n: '…', k: -1 }, { n: '1,024', k: 10 }, { n: '512', k: 11 }, { n: '256', k: 12 },
  ]
  let art = ''
  for (const r of rungs) {
    const y = 78 + (r.k === -1 ? 3 : r.k) * 24 - 24
    if (r.k === -1) {
      art += `<text x="330" y="${y + 6}" text-anchor="middle" font-size="16" font-weight="700" fill="#94a3b8">⋮</text>`
      art += `<text x="452" y="${y + 2}" font-size="11.5" fill="#64748b">the rungs from look 4 to look 9 — each halves the live range again</text>`
    } else {
      art += `<rect x="60" y="${y - 14}" width="230" height="20" rx="4" fill="#e2e8f0"/>`
      art += `<text x="175" y="${y}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">${r.n}</text>`
      art += `<text x="310" y="${y}" font-size="11.5" fill="#64748b">look ${r.k} leaves ${(r.k === 1 ? '500,000,000' : r.k === 2 ? '250,000,000' : r.k === 3 ? '125,000,000' : r.k === 10 ? '512' : r.k === 11 ? '256' : '128')} titles live</text>`
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 360" role="img" aria-label="The billion-title shelf walked: halving from a billion titles, each look halves the live range — a billion to 500 million to 250 million, down through the powers of two, until look 30 examines the one surviving title. The doubling arrow to the right shows the slow miracle: a shelf of two billion titles needs only one more look, thirty-one, not double the work." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE BILLION-TITLE SHELF WALKED — 30 looks, floor(lg 10⁹) + 1</text>
  ${art}
  <text x="620" y="150" font-size="12.5" font-weight="700" fill="#2563eb">the slow miracle:</text>
  <text x="620" y="170" font-size="12" fill="#334155">a shelf of TWO billion titles</text>
  <text x="620" y="188" font-size="12" fill="#334155">needs one more look — 31 —</text>
  <text x="620" y="206" font-size="12" fill="#334155">not double the clerk\'s day.</text>
  <rect x="620" y="222" width="150" height="34" rx="6" fill="#2563eb" opacity="0.14"/>
  <rect x="620" y="222" width="150" height="34" rx="6" fill="none" stroke="#2563eb" stroke-width="1.4"/>
  <text x="695" y="244" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">30 → 31 looks</text>
  <text x="620" y="288" font-size="11.5" fill="#64748b">the only functions in the census that behave</text>
  <text x="620" y="304" font-size="11.5" fill="#64748b">this way are logarithms — which is why every</text>
  <text x="620" y="320" font-size="11.5" fill="#64748b">halving-and-discard method in the book pays here</text>
</svg>`
}

export const blocks24a: Block[] = [
  {
    kind: 'heading',
    text: 'The census\'s most surprising row',
  },
  {
    kind: 'para',
    text: 'Sit with the census table one more time and find its strangest entry. The input grew a hundred-thousandfold — ten to a million — and the $\\lg$ row grew from three to twenty. No other row behaves like this: the linear row tracked the input step for step, the quadratic row exploded past the page, and this one barely noticed. The logarithm is the **slowest-growing useful function in computing**, and that adjective *useful* is the whole story: there are slower functions, but none of them prices a method anyone runs. The logarithm does — every halving hunt, every balanced tree, every divide-and-discard scheme in this book pays exactly this bill — and this lesson prices the miracle properly: its three laws, its base-change identity, its halving census, and the exponential asymmetry it lives inside.',
  },
  {
    kind: 'para',
    text: 'The miracle has a one-sentence preview, banked since chapter 1: *doubling the shelf adds one look*. Sixteen titles cost at most five looks; a million titles cost at most twenty; a *billion* titles cost at most thirty. Compare that to the linear hunt, whose bill doubles when the shelf doubles, and you have the entire technological case for the halving methods — but the sentence deserves arithmetic, and the arithmetic deserves laws.',
  },
  {
    kind: 'para',
    text: 'Why do *halving* methods pay the logarithm and nothing else? Because a halving method buys its progress in factors of two. One look halves the live range; a second look halves the remainder; after $k$ looks the method has covered $2^k$ candidates — the coverage *doubles* per look, so the look count needed to cover $n$ candidates is exactly the exponent that doubles up to $n$: the logarithm. This is the structure behind every method that will charge this bill in later chapters — binary search on the sorted shelf, the balanced trees of the Data Structures book, the divide-and-conquer recurrences of chapter 3 — and it is why the census row is *useful*, not merely quiet: any method whose coverage doubles per step pays base-two logarithms, and no other bill — the coverage argument pins the base as firmly as it pins the class.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The log is the price of structure',
    text: 'The halving hunt only pays its twenty looks because the shelf is **sorted** — the sortedness is what lets one comparison discard half the candidates lawfully. An unsorted shelf cannot halve: every look leaves every candidate possible, and the hunt degrades to the linear family. This is the first appearance of a pattern the whole book rides: **structure buys speed**. Sortedness buys the logarithm; balanced-ness will buy it again for insertion; the hashing chapter will buy constant time with a different structure entirely. Whenever a method claims a census row faster than linear, the honest question is — what structure is it spending?',
  },
  {
    kind: 'heading',
    text: 'The three laws, priced on worked numbers',
  },
  {
    kind: 'para',
    text: 'The logarithm is the exponent rule turned inside out. Where exponents turn sums into products — $2^4 \\cdot 2^3 = 2^7$ — the logarithm turns products back into sums, and the three laws are exactly the three operations the census uses, translated. The **product law**: $\\lg(a \\cdot c) = \\lg(a) + \\lg(c)$ — multiplication inside becomes addition outside; priced on the register: $\\lg 16 + \\lg 8 = 4 + 3 = 7$, and $2^7 = 128$ confirms the verdict from the other side. The **quotient law**: $\\lg(a / c) = \\lg(a) - \\lg(c)$ — division inside becomes subtraction outside; priced: $\\lg 128 - \\lg 8 = 7 - 3 = 4 = \\lg 16$. The **power law**: $\\lg(a^x) = x \\cdot \\lg(a)$ — the exponent comes out front; priced: $\\lg 8^5 = 5 \\cdot \\lg 8 = 5 \\times 3 = 15$. Each law is one honest step from $2^4 \\cdot 2^3 = 2^{4+3}$, read backwards.',
  },
  {
    kind: 'figure',
    caption: 'The three laws as three panels: products to sums (lg 16 + lg 8 = 7 = lg 128), quotients to differences (lg 128 − lg 8 = 4 = lg 16), and powers out front (lg 8⁵ = 5 × 3 = 15) — the exponent rules turned inside out.',
    svg: alg24ThreeLawsSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. The three laws priced on the register',
    steps: [
      'Take the product law on the register\'s own values: $\\lg 16 + \\lg 8 = 4 + 3 = 7$, and the exponent side confirms — $2^4 \\cdot 2^3 = 2^7 = 128$, so the verdict reads $\\lg 128$.',
      'So, the quotient law: $\\lg 128 - \\lg 8 = 7 - 3 = 4$, and $128 / 8 = 16 = 2^4$ — the difference of the logs is the log of the quotient.',
      'Now, the power law: $\\lg 8^5 = 5 \\cdot \\lg 8 = 5 \\times 3 = 15$, and $8^5 = 2^{15} = 32{,}768$ — the exponent rides out front and multiplies.',
      'Check the unity beneath the three: each law is $2^a \\cdot 2^b = 2^{a+b}$ (or its quotient and power siblings) read backwards — one exponent rule, three log laws, zero new facts.',
      'Hence the working kit for every log computation this book will ever price: multiply outside means add inside; divide outside means subtract inside; power outside means multiply out front.',
    ],
  },
  {
    kind: 'para',
    text: 'One worked number deserves the full honesty treatment, because it is the law\'s most common exam appearance. What is $\\lg 1{,}000$? The exact answer is $9.9658\\ldots$ — not a clean integer, because 1,000 is not a power of two: $2^9 = 512$ and $2^{10} = 1{,}024$ bracket it, and the true exponent sits between nine and ten, much closer to ten. The census quotes the honest 10 *after rounding*, and the distinction is load-bearing: when a halving count needs an integer answer, the *floor* is what the law actually pays — nine full halvings from 1,000, plus the one look that examines the survivor — and the rounding is a reporting choice the census names, never hides.',
  },
  {
    kind: 'derivation',
    title: 'Where the decimal 9.9658 comes from',
    statement: 'Price $\\lg 1{,}000$ exactly enough to see why it is not an integer.',
    steps: [
      {
        label: 'Bracket the register',
        explanation: 'The powers of two bracket it: $2^9 = 512$ and $2^{10} = 1{,}024$ — one below, one above $1{,}000$, so $\\lg 1{,}000$ lies strictly between 9 and 10.',
      },
      {
        label: 'Locate it inside the bracket',
        explanation: 'The register sits far closer to the top: $1{,}024$ misses $1{,}000$ by only $24$ titles, while $512$ misses it by $488$ — so the true exponent sits near $10$, at the pinned $9.9658$.',
      },
      {
        label: 'Read the two honest forms',
        explanation: 'Rounded to the nearest integer the verdict is $10$ — the census row\'s quote; floored it is $9$ — the count of *full* halvings, which is what the halving census pays before its final examining look.',
      },
    ],
    result: '$\\lg 1{,}000 = 9.9658\\ldots$ — rounded to the census row\'s $10$, floored to the halving count\'s $9$, with the $+1$ look examined separately.',
  },
  {
    kind: 'heading',
    text: 'The halving census: floor(lg n) + 1',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The halving census (engine-pinned)',
    text: 'Halving a live range from $n$ down to one takes **at most $\\lfloor \\lg n \\rfloor + 1$ looks**. The pinned quartet: $n = 16$ gives $\\lfloor \\lg 16 \\rfloor + 1 = 4 + 1 = 5$ looks (the banked shelf of chapter 1); $n = 1{,}000$ gives $\\lfloor 9.9658 \\rfloor + 1 = 10$; $n = 10^6$ gives $\\lfloor 19.93 \\rfloor + 1 = 20$; $n = 10^9$ gives $\\lfloor 29.90 \\rfloor + 1 = 30$. The floor exists because a *whole number of looks* must cover the real-valued bound — and the $+1$ exists because after the last halving there is still one surviving title to examine.',
  },
  {
    kind: 'figure',
    caption: 'The billion-title shelf walked: each look halves the live range — a billion to 500 million to 250 million, down through the powers of two to look 30 — and the doubling arrow shows the slow miracle: two billion titles need only 31 looks.',
    svg: alg24BillionShelfSvg(),
  },
  {
    kind: 'para',
    text: 'Now read the census\'s two census-words carefully, because each is doing legal work. **Doubling adds exactly one**: from a million titles to two million, the worst case grows from 20 looks to 21 — from a *billion* to two billion, from 30 to 31. No other family in the census behaves this way under doubling, and that is the whole reason "log" is the honest price of every halving-and-discard method in the book. **The +1 is not decoration**: the floor alone counts the halvings, and the halvings only reduce the range to one — the final surviving title still has to be looked at, or the clerk cannot report it. A method that stops at the floor is one look short of honest.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The sixteen-title ladder walked, rung by rung',
    steps: [
      'Take the banked shelf of chapter 1 and walk it: look 1 at the middle leaves $8$ candidates; look 2 leaves $4$; look 3 leaves $2$; look 4 leaves $1$ — and look 5 examines that survivor.',
      'So, the ladder reads $16 \\to 8 \\to 4 \\to 2 \\to 1 \\to$ found — five looks, and $\\lfloor \\lg 16 \\rfloor + 1 = 4 + 1 = 5$ prices it in closed form.',
      'Now, check the exact power: $16$ is a power of two, so the halvings land *exactly* on one survivor — four halvings, then the fifth look does the examining.',
      'Check the non-power contrast: at $1{,}000$ titles the halvings fall from $1.95$ to $0.98$ across the tenth look — no exact landing, and the same $+1$ covers the crossing.',
      'Hence the census quartet\'s first entry walked in full — the formula, the ladder, and the survivor\'s examining look, all in one register the book already owns.',
    ],
  },
  {
    kind: 'para',
    text: 'The two census-words together price the miracle in perspective. Between the sixteen-title shelf of chapter 1 and a shelf holding every book a great library system owns — a billion titles — the worst-case bill grew from five looks to thirty: the shelf grew by a factor of sixty-two and a half million, the bill by a factor of six. The next lesson\'s divide-and-conquer methods will lean on exactly this ladder, and the one after that\'s balanced trees will charge it for every insertion — the logarithm is not one row of the census, it is the working budget of half the book.',
  },
]

// ---------------------------------------------------------------------------
// seat 24 part part-alg24-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 67 · algorithms ch.2 · seat 2.4 — part B: the base-change  */
/*  SVG builder (DLD slate palette) + the middle third of the lesson  */
/*  blocks (the base-irrelevance law, the handy conversion and its     */
/*  honesty, and the floor/ceiling census).                            */
/* ------------------------------------------------------------------ */

/* Body figure — the base-change ladder: lg and log₁₀ of the same
   billion register as two bars of different length — with the constant
   multiple that links them priced between the bars (lg 10 = 29.90/9
   = 3.32), the same Θ class. */
function alg24BaseChangeSvg(): string {
  const x0 = 210, unit = 20, y0 = 100
  const bar = (y: number, name: string, val: string, len: number, color: string, note: string): string =>
    `<text x="200" y="${y + 19}" text-anchor="end" font-size="12.5" font-weight="700" fill="${color}">${name}</text>` +
    `<rect x="${x0}" y="${y}" width="${len * unit}" height="34" rx="5" fill="${color}" opacity="0.14"/>` +
    `<rect x="${x0}" y="${y}" width="${len * unit}" height="34" rx="5" fill="none" stroke="${color}" stroke-width="1.4"/>` +
    `<text x="${x0 + len * unit + 10}" y="${y + 22}" font-size="13" font-weight="700" fill="#1e293b">${val}</text>` +
    `<text x="700" y="${y + 22}" font-size="11.5" fill="#64748b">${note}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 330" role="img" aria-label="The base-change ladder on the billion-title register: the base-2 logarithm reads 29.90 and the base-10 logarithm reads 9 — two bars of different length joined by a constant multiple, since lg of n equals log base 10 of n times lg of 10, and lg of 10 prices at 29.90 divided by 9, which is 3.32. Changing the base multiplies by a constant: inside Big-Theta the base of a logarithm is invisible." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE BASE-CHANGE LADDER — one register, two units, one Θ class</text>
  <text x="470" y="48" text-anchor="middle" font-size="12" fill="#64748b">log₁₀(n) = lg(n) / lg(10) — and lg(10) is a constant, priced below</text>
  ${bar(78, 'lg 10⁹ — base 2', '29.90', 29.9, '#2563eb', 'the halving unit')}
  ${bar(158, 'log₁₀ 10⁹ — base 10', '9', 9, '#059669', 'the decimal unit')}
  <rect x="210" y="218" width="598" height="56" rx="8" fill="#e2e8f0"/>
  <text x="509" y="242" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed">the constant that links them: lg(10) = 29.90 / 9 = 3.32</text>
  <text x="509" y="262" text-anchor="middle" font-size="11.5" fill="#64748b">so lg n = 3.32 × log₁₀ n at every register — a constant factor, invisible inside Θ</text>
</svg>`
}

export const blocks24b: Block[] = [
  {
    kind: 'heading',
    text: 'The base-irrelevance law: one class, any base',
  },
  {
    kind: 'para',
    text: 'A fair question now arrives, and it arrives in every classroom: logarithms *of what base*? Base two, base ten, base $e$ — the numbers differ, so which one does the census mean? The honest answer is the most useful identity in the lesson: **changing the base multiplies by a constant**. The base-change identity reads $\\log_b(n) = \\lg(n) / \\lg(b)$, and $\\lg(b)$ is a constant — it depends on the two bases, not on $n$ — so every logarithm on $n$ is a constant multiple of every other. The bar figure prices it on the billion register: $\\lg 10^9 = 29.90$ while $\\log_{10} 10^9 = 9$ — and the constant linking them is itself one step from the pair, $\\lg 10 = 29.90 / 9 = 3.32$, so $\\lg n = 3.32 \\times \\log_{10} n$ at every register. The natural logarithm joins the same family with its own constant — every base reads the same curve in its own unit, forever.',
  },
  {
    kind: 'derivation',
    title: 'The base-change identity derived from the power law',
    statement: 'Show that $\\log_{10}(n) = \\lg(n) / \\lg(10)$, and price the constant.',
    steps: [
      {
        label: 'Name the unknown',
        formula: '\\lg 10 = ?',
        explanation: 'Write the base-ten unit as the unknown: the power law prices any power of ten as a multiple of it — $\\lg 10^9 = 9 \\cdot \\lg 10$, whatever the constant is.',
      },
      {
        label: 'Pin it from the billion register',
        formula: '\\lg 10 = 29.90 / 9 = 3.32',
        explanation: 'The census holds $\\lg 10^9 = 29.90$, so $9 \\cdot \\lg 10 = 29.90$ and the constant prices at $3.32$ — one division, no tables, no memorisation.',
      },
      {
        label: 'Generalise to any base',
        formula: '\\log_b(n) = \\lg(n) / \\lg(b)',
        explanation: 'The same argument runs for any base $b$: the power law turns $\\lg b^k$ into $k \\cdot \\lg b$, so measuring in base $b$ instead of base 2 divides by the constant $\\lg b$ — the identity, derived rather than declared.',
      },
    ],
    result: 'Every base is every other base times a constant — $\\log_b(n) = \\lg(n)/\\lg(b)$ — and the constant itself prices from one pinned register: $\\lg 10 = 3.32$.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The identity priced at the million register',
    steps: [
      'Take the million register and its decimal unit: $\\log_{10} 10^6 = 6$ — the exponent itself, priced definitionally.',
      'So, apply the identity: $\\lg 10^6 = 6 \\times 3.32 = 19.93$ — and the census row pins exactly $19.93$, the derived and the banked agreeing to the hundredth.',
      'Now, run the same move at the billion register: $\\log_{10} 10^9 = 9$, so $\\lg 10^9 = 9 \\times 3.32 = 29.90$ — the pin again.',
      'Check the meaning: a base is a *unit*, not a shape — measuring the same register in halves, decades or natural units changes the number and never the growth class.',
      'Hence the identity is a conversion rate, and the conversion rate is itself one honest division away whenever two registers are banked.',
    ],
  },
  {
    kind: 'para',
    text: 'Inside the growth-class language of the previous lesson, the consequence is immediate and is the reason this book writes "log" inside $O(\\cdot)$ without ever naming a base: constant multiples are exactly what $\\Theta$ forgives, so $\\lg n$, $\\ln n$ and $\\log_{10} n$ all sit in the **same class** $\\Theta(\\log n)$ — the base is invisible. The house conventions keep the symbols tidy anyway: **lg** means base two (the halving convention — every divide-and-discard method in the book pays base-two logs naturally), **ln** means base $e$ (the calculus pole), and a bare **log** means "any base — the claim is base-free". When an exam answer names a base inside a growth claim, the base is either a mistake or a distractor; the class does not care.',
  },
  {
    kind: 'para',
    text: 'The house conventions earn their keep by matching the pole each part of the discipline lives in. **lg**, base two, is the analysis convention — halving is what divide-and-conquer does, so the exponent the methods actually walk is base two, and every census row of this chapter is priced in it. **ln**, base $e$, is the calculus pole — continuous growth, compound interest, and the mathematics of the continuous limit that Stirling\'s honesty rides. **log**, no base named, is the base-free claim — it appears inside $O(\\cdot)$ and $\\Theta(\\cdot)$ precisely because the class forgives the constant. An exam answer that pins a base inside a growth claim is answering a question the class never asked; an answer that *needs* a base — a halving count, a tree height — should say lg and say why.',
  },
  {
    kind: 'figure',
    caption: 'The base-change ladder on the billion register: lg = 29.90 and log₁₀ = 9, joined by the constant lg(10) = 29.90/9 = 3.32 — any base, one Θ(log n) class.',
    svg: alg24BaseChangeSvg(),
  },
  {
    kind: 'heading',
    text: 'The handy conversion, and its honesty',
  },
  {
    kind: 'para',
    text: 'One field tool deserves its licence and its limits in the same breath. Because $2^{10} = 1{,}024 \\approx 10^3$, every factor of a thousand in $n$ costs about ten halvings, so $\\lg(n) \\approx 3 \\cdot \\log_{10}(n)$ — a conversion you can run in your head at a whiteboard. Priced on the billion register: the handy form gives $\\lg 10^9 \\approx 3 \\times 9 = 27$, while the true value is $29.90$. The estimate is **a field tool** — right to within ten percent, free of all computation — and the exact value is **the pin**: when a census row, a halving count, or a numerical answer is on the line, the 29.90 is what you write. The honest habit is to mark which one you are using: "about twenty-seven by the handy conversion" against "29.90 exactly" — two different tools, both named, neither wearing the other\'s badge.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The rounding trap in the handy conversion',
    text: 'The handy conversion\'s small error compounds as $n$ grows: each additional factor of ten in $n$ adds a true $\\lg 10 \\approx 3.32$ halvings but the handy form only credits $3$. At $n = 10^9$ the drift is already $29.90 - 27 = 2.9$ looks; at $n = 10^{12}$ it is nearly $4$. Never let the handy form inside a floor: $\\lfloor 27 \\rfloor + 1 = 28$ *understates* the billion-register halving count, which is honestly 30 — an estimator that rounds a bound downward is a bug wearing a shortcut\'s clothes.',
  },
  {
    kind: 'heading',
    text: 'The floor/ceiling census: the notation the chapter owes',
  },
  {
    kind: 'para',
    text: 'The halving census has been writing $\\lfloor \\lg n \\rfloor + 1$ since the first section, and the brackets deserve their own census — they appear in nearly every chapter of this book, and objective papers sample them cold. The **floor** $\\lfloor x \\rfloor$ is the greatest integer at or below $x$; the **ceiling** $\\lceil x \\rceil$ is the least integer at or above $x$. Priced on the worked pairs: $\\lfloor 2.7 \\rfloor = 2$ and $\\lceil 2.1 \\rceil = 3$ — the ordinary direction — and the negative pairs where every error lives: $\\lfloor -2.7 \\rfloor = -3$ (down, not to $-2$) and $\\lceil -2.1 \\rceil = -2$ (up, not to $-3$). The floor answers "how many whole units fit"; the ceiling answers "how many whole units cover".',
  },
  {
    kind: 'para',
    text: 'Two census facts make the brackets safe to use. First, the halving count uses the floor *plus one* for a structural reason, not a taste: $\\lg n$ halvings is a real-valued bound, but a clerk performs a whole number of looks — an integral count must **cover** the real bound, and "how many whole looks cover $\\lg n$ halvings plus the survivor" is exactly $\\lfloor \\lg n \\rfloor + 1$. Second, the brackets do not commute with arithmetic, and the honest inequality chain pins their non-commutativity: $\\lfloor x \\rfloor + \\lfloor y \\rfloor \\le \\lfloor x + y \\rfloor \\le \\lceil x + y \\rceil \\le \\lceil x \\rceil + \\lceil y \\rceil$. Priced: $\\lfloor 2.7 \\rfloor + \\lfloor 2.7 \\rfloor = 4$ while $\\lfloor 5.4 \\rfloor = 5$ — the floor of a sum can exceed the sum of the floors, and the exam bench loves precisely this trap.',
  },
  {
    kind: 'para',
    text: 'A working discipline keeps the brackets where they belong: **floor early only when the remainder cannot recombine**. The halving census floors the whole bound, never each look separately; the mod census floors the whole quotient; the bracket chain is the standing warning that flooring two quantities and adding can overstate a bill by one whole unit — the drift that cost nothing at $\\lfloor 2.7 \\rfloor$ alone but a full look at $\\lfloor 2.7 \\rfloor + \\lfloor 2.7 \\rfloor$. In every later chapter the rule repeats verbatim: total first, brackets once, and any arithmetic between totals done outside the brackets.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. The negative trap, priced',
    steps: [
      'Take the four worked pairs in the census order: $\\lfloor 2.7 \\rfloor = 2$ — down; $\\lceil 2.1 \\rceil = 3$ — up; and then the two where every error lives.',
      'So, price the negative floor: $\\lfloor -2.7 \\rfloor$ goes *down* to $-3$, not up to $-2$ — the floor is the greatest integer at or *below*, and $-3 \\le -2.7$ while $-2 > -2.7$.',
      'Now, price the negative ceiling: $\\lceil -2.1 \\rceil$ goes *up* to $-2$, not down to $-3$ — the ceiling is the least integer at or *above*, and $-2 \\ge -2.1$ while $-3 < -2.1$.',
      'Check the memory rule that survives the trap: the floor never rises and the ceiling never falls, whatever the sign — the names describe the *direction of travel from the value*, not the sign of the answer.',
      'Hence the four pairs 2 / 3 / $-3$ / $-2$ — and the bracket chain of the next paragraph is the law that keeps them honest in arithmetic.',
    ],
  },
  {
    kind: 'para',
    text: 'One more reading of the $+1$, because it recurs in every chapter that counts. The halving count is a *cover* question — how many whole looks cover a real-valued bound — and cover questions belong to the ceiling family, not the floor family alone. On registers that are not powers of two the two languages agree: $\\lceil \\lg 1{,}000 \\rceil = \\lceil 9.9658 \\rceil = 10 = \\lfloor 9.9658 \\rfloor + 1$. On exact powers of two the ceiling reads one lower — $\\lceil \\lg 16 \\rceil = 4$ — and the census\'s $+1$ pays the survivor\'s examining look the ceiling alone would skip. The formula $\\lfloor \\lg n \\rfloor + 1$ is the honest merge of both readings: floor the bound, then cover the remainder and the survivor with one explicit look.',
  },
  {
    kind: 'para',
    text: 'With the brackets owned, the halving census closes cleanly at every register this book prices: sixteen titles pay at most $\\lfloor 4 \\rfloor + 1 = 5$ looks; a thousand pay $\\lfloor 9.9658 \\rfloor + 1 = 10$; a million pay $\\lfloor 19.93 \\rfloor + 1 = 20$; a billion pay $\\lfloor 29.90 \\rfloor + 1 = 30$ — and the next doubling adds exactly one, forever. The slow miracle is now a formula with its notation priced. What remains is the lesson\'s last and deepest census: the asymmetry between this quiet row and the exponential that mirrors it — and the factorial, whose logarithm already outruns the linear row while the function itself outruns everything.',
  },
]

// ---------------------------------------------------------------------------
// seat 24 part part-alg24-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 67 · algorithms ch.2 · seat 2.4 — part C: the three part-C  */
/*  SVG builders (DLD slate palette) + the last third of the lesson   */
/*  blocks (the exponential asymmetry and lg(n!), the mod tie-in,     */
/*  the close, the terms, the pinned quiz, and the thirteen           */
/*  exercises with solution figures).                                  */
/* ------------------------------------------------------------------ */

/* Solution figure — the factorial-log climb: lg(n!) against n lg n
   at the three pinned registers, the ratio labelled at each point
   (0.656 / 0.79 / 0.856) climbing toward 1 — Stirling's honesty. */
function alg24FactorialLogSvg(): string {
  const pts = [
    { n: 'n = 10', f: '21.79', g: '33.22', r: 'ratio 0.656' },
    { n: 'n = 100', f: '524.76', g: '664.39', r: 'ratio 0.79' },
    { n: 'n = 1,000', f: '8,529.4', g: '9,965.8', r: 'ratio 0.856' },
  ]
  const x0 = 110, unit = 78, yBase = 240
  let art = ''
  for (let i = 0; i < pts.length; i++) {
    const cx = x0 + 160 + i * 270
    const h1 = Math.log10(parseFloat(pts[i].g.replace(',', ''))) * 34
    const h2 = Math.log10(parseFloat(pts[i].f.replace(',', ''))) * 34
    art += `<text x="${cx - 108}" y="${yBase - 8}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${pts[i].n}</text>`
    art += `<rect x="${cx - 100}" y="${yBase - h1}" width="72" height="${h1}" fill="#2563eb" opacity="0.16"/>`
    art += `<rect x="${cx - 100}" y="${yBase - h1}" width="72" height="${h1}" fill="none" stroke="#2563eb" stroke-width="1.3"/>`
    art += `<text x="${cx - 64}" y="${yBase - h1 - 8}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">${pts[i].g}</text>`
    art += `<rect x="${cx - 12}" y="${yBase - h2}" width="72" height="${h2}" fill="#d97706" opacity="0.16"/>`
    art += `<rect x="${cx - 12}" y="${yBase - h2}" width="72" height="${h2}" fill="none" stroke="#d97706" stroke-width="1.3"/>`
    art += `<text x="${cx + 24}" y="${yBase - h2 - 8}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#d97706">${pts[i].f}</text>`
    art += `<text x="${cx - 18}" y="${yBase + 22}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed">${pts[i].r}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 310" role="img" aria-label="The factorial-log climb: at n equal 10, the log of ten factorial reads 21.79 against n lg n at 33.22, ratio 0.656; at n equal 100, 524.76 against 664.39, ratio 0.79; at n equal 1,000, 8,529.4 against 9,965.8, ratio 0.856. The ratio climbs toward one — Stirling's honesty — so lg of n factorial is Theta of n lg n: the factorial's logarithm already outruns linear work." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE FACTORIAL-LOG CLIMB — lg(n!) chasing n lg n toward 1</text>
  <text x="470" y="48" text-anchor="middle" font-size="12" fill="#64748b">bars on a log-of-log scale; the blue bar is n lg n, the amber bar lg(n!)</text>
  <line x1="${x0}" y1="${yBase}" x2="880" y2="${yBase}" stroke="#64748b" stroke-width="1.4"/>
  ${art}
  <text x="470" y="292" text-anchor="middle" font-size="12" fill="#64748b">Stirling's honesty: lg(n!) ≈ n lg n − 1.44n, so the ratio climbs to 1 and lg(n!) = Θ(n lg n)</text>
</svg>`
}

/* Solution figure — the interval ladder: the halving census derived at
   the thousand register — the live interval's width after each look,
   from 1,000 down past 1 at look 10. */
function alg24HalvingDeriveSvg(): string {
  const steps = [
    { k: 1, w: '500' }, { k: 2, w: '250' }, { k: 3, w: '125' },
    { k: 4, w: '62.5' }, { k: 5, w: '31.25' }, { k: 6, w: '15.6' },
    { k: 7, w: '7.8' }, { k: 8, w: '3.9' }, { k: 9, w: '1.95' }, { k: 10, w: '0.98' },
  ]
  let art = ''
  const x0 = 120, y0 = 96, dw = 72
  for (const s of steps) {
    const x = x0 + (s.k - 1) * dw
    const hot = s.k >= 9
    art += `<rect x="${x}" y="${y0}" width="60" height="40" rx="5" fill="#ffffff" stroke="${hot ? '#2563eb' : '#94a3b8'}" stroke-width="${hot ? 1.8 : 1.2}"/>`
    art += `<text x="${x + 30}" y="${y0 + 18}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">look ${s.k}</text>`
    art += `<text x="${x + 30}" y="${y0 + 34}" text-anchor="middle" font-size="11" fill="${hot ? '#2563eb' : '#64748b'}">${s.w}</text>`
    if (s.k < 10) {
      art += `<path d="M ${x + 62} ${y0 + 20} L ${x + dw - 2} ${y0 + 20}" stroke="#94a3b8" stroke-width="1.2"/>`
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 300" role="img" aria-label="The interval ladder at the thousand register: the live interval after each look — 500, 250, 125, 62.5, 31.25, 15.6, 7.8, 3.9, 1.95, then 0.98 at look ten. The interval drops below one title only at the tenth look, which is exactly floor of the log of 1000 plus one — the halving census derived interval by interval." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE INTERVAL LADDER — the thousand register, width by width</text>
  <text x="470" y="48" text-anchor="middle" font-size="12" fill="#64748b">after k looks the live interval is n / 2ᵏ titles wide — the hunt is guaranteed once the width drops below 1</text>
  ${art}
  <rect x="576" y="168" width="328" height="72" rx="8" fill="#e2e8f0"/>
  <text x="740" y="192" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">look 9 leaves 1.95 titles — not yet one</text>
  <text x="740" y="210" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">look 10 leaves 0.98 — below one, hunt done</text>
  <text x="740" y="230" text-anchor="middle" font-size="11.5" fill="#64748b">⌊lg 1,000⌋ + 1 = 9 + 1 = 10 — the census, derived</text>
</svg>`
}

/* Solution figure — the handy-conversion drift: the field estimate
   against the true lg at two registers, the gap widening. */
function alg24DriftSvg(): string {
  const pair = (y: number, label: string, handy: string, trueV: string, hLen: number, tLen: number): string =>
    `<text x="90" y="${y + 20}" font-size="12.5" font-weight="700" fill="#1e293b">${label}</text>` +
    `<rect x="200" y="${y}" width="${hLen}" height="28" rx="4" fill="#7c3aed" opacity="0.14"/>` +
    `<rect x="200" y="${y}" width="${hLen}" height="28" rx="4" fill="none" stroke="#7c3aed" stroke-width="1.3"/>` +
    `<text x="${208 + hLen}" y="${y + 19}" font-size="12" font-weight="700" fill="#7c3aed">${handy} — handy</text>` +
    `<rect x="200" y="${y + 34}" width="${tLen}" height="28" rx="4" fill="#2563eb" opacity="0.14"/>` +
    `<rect x="200" y="${y + 34}" width="${tLen}" height="28" rx="4" fill="none" stroke="#2563eb" stroke-width="1.3"/>` +
    `<text x="${208 + tLen}" y="${y + 53}" font-size="12" font-weight="700" fill="#2563eb">${trueV} — true lg</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 320" role="img" aria-label="The handy-conversion drift. At the billion register the field estimate gives 27 against the true 29.90 — a drift of 2.9 looks. At the trillion register the estimate gives 36 against about 39.9 — the drift near 4. Each factor of ten adds a true 3.32 halvings but the handy form only credits 3, so the gap widens by about a third of a look per decade." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE HANDY CONVERSION\'S DRIFT — estimate against exact, two registers</text>
  <text x="470" y="48" text-anchor="middle" font-size="12" fill="#64748b">each factor of ten adds a true lg 10 = 3.32 halvings; the handy form credits 3</text>
  ${pair(84, 'n = 10⁹', '27', '29.90', 27 * 20, 29.9 * 20)}
  ${pair(178, 'n = 10¹²', '36', '≈ 39.9', 36 * 20, 39.9 * 20)}
  <text x="470" y="286" text-anchor="middle" font-size="12" fill="#64748b">the estimate stays within about ten percent — a field tool — but never let it inside a floor:</text>
  <text x="470" y="304" text-anchor="middle" font-size="12" fill="#64748b">rounding a halving count downward understates the census, and the census does not forgive it</text>
</svg>`
}

export const blocks24c: Block[] = [
  {
    kind: 'heading',
    text: 'The exponential asymmetry, and the factorial\'s logarithm',
  },
  {
    kind: 'para',
    text: 'The census\'s quietest row and its loudest row are mirror images, and naming the mirror finishes the chapter. The logarithm asks: *how many doublings reach $n$?* The exponential asks: *how big is $n$ doublings?* — and the census\'s verdict on the second question is total: **every polynomial is $O(a^n)$ for any $a > 1$**. The exponential row of the census table is not merely faster than the polynomial rows; it is faster than *all of them at once*, which is why the chapter\'s one exponential warning is so absolute. The mirror has teeth in both directions: the logarithm is slower than every polynomial — $\\lg n = O(n^b)$ for any positive $b$ — so the halving methods are cheaper than every polynomial family, all at once.',
  },
  {
    kind: 'para',
    text: 'The deepest line of the census sits between the mirror\'s faces, and it prices the *factorial* — the register of all $n!$ orderings that chapter 1\'s courier walked for $n = 6$ (120 tours, banked). The factorial itself is beyond every row of the table, exponential-in-spirit and worse; but its **logarithm** is honest work: $\\lg(n!) = \\lg 1 + \\lg 2 + \\cdots + \\lg n$ — a sum of $n$ logged terms. The census pins its class with three engine-computed witnesses: $\\lg(10!) = \\lg 3{,}628{,}800 = 21.79$ against $n \\lg n = 33.22$ — ratio 0.656; $\\lg(100!) = 524.76$ against $664.39$ — ratio 0.79; $\\lg(1{,}000!) = 8{,}529.4$ against $9{,}965.8$ — ratio 0.856. The ratios climb toward one — Stirling\'s honesty, $\\lg(n!) \\approx n \\lg n - 1.44n$ — and the verdict lands: $\\lg(n!) = \\Theta(n \\lg n)$. Even the factorial\'s *logarithm* already outruns linear work: the factorial row of the census is exponential in its own logarithm.',
  },
  {
    kind: 'para',
    text: 'The verdict deserves its register-level meaning, because the factorial is not exotic — it is the courier\'s tour count. Chapter 1\'s courier walked six stops and the engine brute-forced all $6! = 120$ orderings; a seventh stop would pay $7! = 840$ tours, a tenth would pay $10! = 3{,}628{,}800$ — the pinned witness itself. So the class $\\lg(n!) = \\Theta(n \\lg n)$ is a verdict about *searching by exhaustion*: the log of the brute-force bill grows exactly as fast as the linearithmic census row, meaning the brute-force method pays an *exponential-looking* price whose exponent grows like $n \\lg n$ — which is precisely why exhaustive search dies at a few dozen items, and why every later chapter of this book is a scheme to walk fewer than all the orderings.',
  },
  {
    kind: 'figure',
    caption: 'The factorial-log climb: lg(n!) against n lg n at the three pinned registers — ratios 0.656, 0.79, 0.856 climbing toward 1 — Stirling\'s honesty, and the Θ(n lg n) verdict.',
    svg: alg24FactorialLogSvg(),
  },
  {
    kind: 'heading',
    text: 'The mod tie-in: the census\'s discrete floor',
  },
  {
    kind: 'para',
    text: 'One banked witness closes the floor\'s story with a number this book already owns. Chapter 1 audited $30{,}031$ against its prime factors: $30{,}031 = 59 \\times 509$, verified by $30{,}031 \\bmod 59 = 0$ and $30{,}031 \\bmod 509 = 0$. The remainder census is floor arithmetic in disguise: $a \\bmod n = a - \\lfloor a/n \\rfloor \\cdot n$ — the remainder is what the floor leaves behind after taking whole quotients. Priced on the witness: $\\lfloor 30{,}031 / 59 \\rfloor = 509$, and $30{,}031 - 509 \\times 59 = 0$; the division identity and the remainder verdict are the same sentence read with and without the floor. This is the discrete ground the hashing chapter of Data Structures rides — every hash bucket index is a floor-taken remainder — and it is why the floor census of this lesson, not just the logarithm, is a repeat mark.',
  },
  {
    kind: 'para',
    text: 'The chapter now closes as a single instrument. The unit (one tick), the language (bounds with witnesses), the census (families priced), and now the star row (the logarithm, its laws, its base-change, its halving census, its floor discipline, its mirror) — analysis is assembled. The doorstep is chapter 3, where the halving census becomes the level count of a recurrence tree: a method that splits its problem in half and pays linear work per level bills exactly $n \\lg n$ — the census row, deriving itself. The logarithm stops being a table entry there and becomes the architecture of half the book\'s methods.',
  },
  {
    kind: 'para',
    text: 'For the bench, the repeat marks of this lesson are pinned and short: the three laws priced on worked numbers; the base-change identity with its constant; the handy conversion against the true 29.90; the halving quartet 5 / 10 / 20 / 30 with the doubling rule; the four floor/ceiling pairs with the negative trap; and the factorial-log verdict with its climbing ratios. GATE asks the laws and the quartet outright; UGC NET samples the floor trap; Cambridge 9618 rides the halving count inside its search-and-sort questions. Six censuses, all engine-pinned, all priced on registers this book already owns.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'the three log laws', def: 'Products to sums: lg(a·c) = lg(a) + lg(c); quotients to differences: lg(a/c) = lg(a) − lg(c); powers out front: lg(aˣ) = x·lg(a) — the exponent rules read backwards.' },
      { term: 'base-change identity', def: 'log_b(n) = lg(n) / lg(b) — changing the base multiplies by a constant, so every logarithm on n is a constant multiple of every other.' },
      { term: 'base irrelevance', def: 'Inside Θ, the base of a logarithm is invisible: lg n, ln n and log₁₀ n are all Θ(log n) — constant multiples are exactly what Θ forgives.' },
      { term: 'the handy conversion', def: '2¹⁰ ≈ 10³, so lg(n) ≈ 3·log₁₀(n) — a head-field estimate within about ten percent; the exact value (lg 10⁹ = 29.90 against the estimate 27) remains the pin.' },
      { term: 'the halving census', def: 'Halving from n to one takes at most ⌊lg n⌋ + 1 looks: 16 → 5, 1,000 → 10, 10⁶ → 20, 10⁹ → 30 — and doubling the register adds exactly one.' },
      { term: 'floor and ceiling', def: '⌊x⌋ is the greatest integer at or below x; ⌈x⌉ the least at or above — with the negative pairs (⌊−2.7⌋ = −3, ⌈−2.1⌉ = −2) where every error lives.' },
      { term: 'the bracket chain', def: '⌊x⌋ + ⌊y⌋ ≤ ⌊x + y⌋ ≤ ⌈x + y⌉ ≤ ⌈x⌉ + ⌈y⌉ — brackets do not commute with arithmetic; the floor of a sum can exceed the sum of the floors.' },
      { term: 'the exponential asymmetry', def: 'Every polynomial is O(aⁿ) for a > 1, and lg n is O(n raised to any positive power) — the log is slower than every polynomial, the exponential faster than every polynomial, all at once.' },
      { term: 'the factorial-log verdict', def: 'lg(n!) = Θ(n lg n) — the ratios 0.656 / 0.79 / 0.856 at n = 10 / 100 / 1,000 climb toward 1 (Stirling: lg(n!) ≈ n lg n − 1.44n).' },
      { term: 'the mod census', def: 'a mod n = a − ⌊a/n⌋·n — the remainder as the floor\'s leavings; the banked witness 30,031 = 59 × 509 prices it twice.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Price the product law on the register: lg 16 + lg 8 equals —',
        options: [
          '7 — which is lg 128.',
          '12 — the product 16 × 8 = 128 is the answer.',
          '4 + 3 = 7, but the base must match first, so no single answer exists.',
          'lg 24 — the arguments add.',
          '2 — the logarithm of the sum lg 16 + lg 8 = lg 24.',
        ],
        answer: 0,
        explain: 'Products to sums: $\\lg 16 + \\lg 8 = \\lg(16 \\times 8) = \\lg 128$, and $128 = 2^7$, so the verdict is 7 — option A, whose second clause is the law\'s own confirmation. B conflates the argument with the answer — 128 is *what the log is taken of*, not the log itself. C invents a base problem the law does not have: the law needs only one base, used consistently. D and E make the classic sign error — the law turns products into sums *of logs*, not sums into sums; $\\lg 24$ prices the product $16 + 8$\'s... no — it prices the sum of the arguments, which no law permits.',
      },
      {
        q: 'The handy conversion prices lg(10⁹) ≈ 27. What is the true value the census pins?',
        options: [
          '27 — the conversion is exact on powers of ten.',
          '30 — the count of digits.',
          '29.90 — the estimate drifts by 2.9 looks.',
          '9 — the base-ten exponent.',
          '19.93 — the million-register value carried up.',
        ],
        answer: 2,
        explain: 'The pin: $\\lg 10^9 = 29.90$ — option C — because each factor of ten costs a true $\\lg 10 = 3.32$ halvings while the handy form credits only 3: nine decades give $9 \\times 3.32 = 29.90$ against the estimate\'s $9 \\times 3 = 27$, the drift 2.9. A over-trusts a tool the lesson explicitly licenses only as an estimate. B counts decimal digits — a base-ten fact wearing a base-two badge. D is $\\log_{10} 10^9$, the wrong base entirely. E is the *million* register\'s true value; the billion register carries it ten halvings higher.',
      },
      {
        q: 'The halving hunt runs on a sorted shelf of one million titles. Its worst case, by the census, is —',
        options: [
          '1,000,000 looks — one per title.',
          '20 looks — ⌊lg 10⁶⌋ + 1.',
          '19 looks — ⌊lg 10⁶⌋.',
          '5 looks — the sixteen-title ladder carried up.',
          '100 looks — the square root of the shelf.',
        ],
        answer: 1,
        explain: 'The census quartet pins it: $\\lfloor \\lg 10^6 \\rfloor + 1 = \\lfloor 19.93 \\rfloor + 1 = 19 + 1 = 20$ looks — option B. A is the linear hunt\'s worst case — the method the halving hunt exists to retire. C forgets the survivor: nineteen halvings leave the live interval just above one title, and the twentieth look must examine it — the $+1$ is not decoration. D freezes the smallest banked ladder at its own shelf size. E prices a method no lesson in this book has ever charged — the square root is a family from the census table, not a halving count.',
      },
      {
        q: 'Which pair is priced correctly?',
        options: [
          '⌊2.7⌋ = 2 and ⌊−2.7⌋ = −2.',
          '⌊2.7⌋ = 3 and ⌈2.1⌉ = 3.',
          '⌊−2.7⌋ = −3 and ⌈−2.1⌉ = −2.',
          '⌊−2.7⌋ = −2 and ⌈−2.1⌉ = −3.',
          '⌈2.1⌉ = 2 and ⌊5.4⌋ = 4 = ⌊2.7⌋ + ⌊2.7⌋.',
        ],
        answer: 3,
        explain: 'The floor goes *down* always — $\\lfloor -2.7 \\rfloor = -3$, not $-2$ — and the ceiling goes *up* always — $\\lceil -2.1 \\rceil = -2$, not $-3$: option C is the honest pair. A gets the positive floor right but rounds the negative floor *up* — the classic error the census exists to catch. B rounds 2.7 up — the floor is 2, not 3. D reverses both negative directions at once. E fails twice: the ceiling of 2.1 is 3, and the bracket chain says $\\lfloor 2.7 \\rfloor + \\lfloor 2.7 \\rfloor = 4 \\le \\lfloor 5.4 \\rfloor = 5$ — equality is the mistake, the chain\'s inequality is the truth.',
      },
      {
        q: 'The factorial\'s logarithm, priced at n = 10, 100 and 1,000, gives ratios 0.656, 0.79, 0.856 against n lg n. The verdict the census pins is —',
        options: [
          'lg(n!) = Θ(n) — the factorial\'s log is linear.',
          'lg(n!) = Θ(n lg n) — the ratios climb toward 1.',
          'lg(n!) = Θ(n²) — the factorial is quadratic in its log.',
          'lg(n!) = Θ(lg n) — the log of a product is the product of logs.',
          'No Θ verdict exists — the ratios never settle.',
        ],
        answer: 1,
        explain: 'The climb is the proof: ratios 0.656, 0.79, 0.856 marching toward 1 means $\\lg(n!)$ tracks $n \\lg n$ ever more closely — Stirling\'s honesty, $\\lg(n!) \\approx n \\lg n - 1.44n$ — so the tight class is $\\Theta(n \\lg n)$, option B. A undersells by a factor of $\\lg n$ — the sum of $n$ logged terms is far past linear. C oversells — the ratios *fall* away from any quadratic comparison. D misapplies the product law across the sum — logs add, they do not multiply. E reads a limit as a mystery — the ratios settle by climbing, and the engine pins the class.',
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
            q: 'Price the three laws on the register, one worked number each: lg 16 + lg 8; lg 128 − lg 8; lg 8⁵.',
            solution: [
              'Take the product law: $\\lg 16 + \\lg 8 = 4 + 3 = 7$, and confirm from the exponent side — $2^7 = 128 = 16 \\times 8$.',
              'So, the quotient law: $\\lg 128 - \\lg 8 = 7 - 3 = 4$, and $2^4 = 16 = 128 / 8$ confirms it.',
              'Now, the power law: $\\lg 8^5 = 5 \\cdot \\lg 8 = 5 \\times 3 = 15$, and $2^{15} = 32{,}768 = 8^5$ closes it.',
              'Check the pattern: each law is $2^a \\cdot 2^b = 2^{a+b}$ (or its quotient or power sibling) read backwards — the exponent rules, turned inside out.',
              'Now, check the laws working together on one last register value: $\\lg 32 + \\lg 32 = 5 + 5 = 10$, and $32 \\times 32 = 1{,}024 = 2^{10}$ — the product law again, at the power of two the handy conversion rides.',
              'Hence the three panels of the law strip, each priced to the digit on the register the book already banks.',
            ],
            answer: 'lg 16 + lg 8 = 7 = lg 128; lg 128 − lg 8 = 4 = lg 16; lg 8⁵ = 15.',
          },
          {
            q: 'Recite the halving census quartet — the worst-case look count at n = 16, 1,000, 10⁶ and 10⁹ — and say what doubling the register does to the count at each size.',
            solution: [
              'Take the formula first: at most $\\lfloor \\lg n \\rfloor + 1$ looks on any sorted register of $n$ titles.',
              'So, the quartet: $\\lfloor \\lg 16 \\rfloor + 1 = 5$; $\\lfloor 9.9658 \\rfloor + 1 = 10$; $\\lfloor 19.93 \\rfloor + 1 = 20$; $\\lfloor 29.90 \\rfloor + 1 = 30$.',
              'Now, the doubling rule: doubling the register adds exactly one look — the million-to-two-million shelf grows $20 \\to 21$, the billion-to-two-billion shelf $30 \\to 31$.',
              'Check the sixteen-title shelf for symmetry: $16 \\to 32$ grows the count $5 \\to 6$ — the ladder of chapter 1 grew one rung, as banked.',
              'Hence the census quartet 5 / 10 / 20 / 30 with the doubling rule riding it — the slow miracle in one line of arithmetic.',
            ],
            answer: '5 / 10 / 20 / 30 looks; doubling adds exactly one at every size — 20 → 21 and 30 → 31 included.',
          },
          {
            q: 'Use the base-change identity to price lg(10⁶), starting from lg(10⁹) = 29.90 and log₁₀(10⁹) = 9.',
            solution: [
              'Take the identity: $\\log_{10}(n) = \\lg(n) / \\lg(10)$ — so the constant $\\lg(10)$ prices from the billion register as $29.90 / 9 = 3.32$.',
              'So, at the million register: $\\log_{10} 10^6 = 6$, and $\\lg 10^6 = 6 \\times 3.32 = 19.93$.',
              'Now, check against the pin: the census holds $\\lg 10^6 = 19.93$ — the derived value lands on the pinned digit.',
              'Check the structure: each factor of ten costs the same constant $\\lg 10$ halvings — nine decades cost $9 \\times 3.32 = 29.90$, six decades cost $6 \\times 3.32 = 19.93$ — one law, every register.',
              'Check the reverse unit once: the decimal unit of the million register reads $\\log_{10} 10^6 = 6$, and $19.93 / 3.32 = 6.0$ — the identity run backwards recovers the exponent itself, the definition confirming the derivation.',
              'Hence the base-change identity is not a convention but a price list: every base is every other base times a constant, and the constants are one division apart.',
            ],
            answer: 'lg(10) = 29.90/9 = 3.32; lg(10⁶) = 6 × 3.32 = 19.93 — landing on the pinned census digit.',
          },
          {
            q: 'Price all four floor/ceiling pairs: ⌊2.7⌋, ⌈2.1⌉, ⌊−2.7⌋, ⌈−2.1⌉ — and state the inequality chain that keeps the brackets honest.',
            solution: [
              'Take the positive pair first: $\\lfloor 2.7 \\rfloor = 2$ — down to the integer below; $\\lceil 2.1 \\rceil = 3$ — up to the integer above.',
              'So, the negative pair, where every error lives: $\\lfloor -2.7 \\rfloor = -3$ — the floor goes *down*, past $-2.7$ to $-3$; $\\lceil -2.1 \\rceil = -2$ — the ceiling goes *up*, to $-2$.',
              'Now, the chain: $\\lfloor x \\rfloor + \\lfloor y \\rfloor \\le \\lfloor x + y \\rfloor \\le \\lceil x + y \\rceil \\le \\lceil x \\rceil + \\lceil y \\rceil$ — brackets do not commute with arithmetic.',
              'Check the chain on the worked numbers: $\\lfloor 2.7 \\rfloor + \\lfloor 2.7 \\rfloor = 4 \\le \\lfloor 5.4 \\rfloor = 5$ — the floor of the sum exceeds the sum of the floors by the very drift the chain allows.',
              'Hence the four pairs 2 / 3 / −3 / −2 and the chain that prices their non-commutativity — the census every numerical answer rides.',
            ],
            answer: '⌊2.7⌋ = 2, ⌈2.1⌉ = 3, ⌊−2.7⌋ = −3, ⌈−2.1⌉ = −2; the chain: ⌊x⌋+⌊y⌋ ≤ ⌊x+y⌋ ≤ ⌈x+y⌉ ≤ ⌈x⌉+⌈y⌉.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The handy conversion gives lg(10⁹) ≈ 27 and lg(10¹²) ≈ 36. Price both true values, name each drift, and say when the handy form may be used and when it may not.',
            solution: [
              'Take the true constants: each factor of ten costs $\\lg 10 = 3.32$ halvings, so $\\lg 10^9 = 9 \\times 3.32 = 29.90$ — the pinned value.',
              'So, at the trillion register: $\\lg 10^{12} = 12 \\times 3.32 = 39.9$ — call it about 39.9, against the handy 36.',
              'Now, the drifts: $29.90 - 27 = 2.9$ looks at the billion register, and $39.9 - 36 = 3.9$ at the trillion — each decade adds about a third of a look of drift.',
              'Check the licence: the handy form is a *field tool* for estimates — right within ten percent, free of computation — and the exact value is the pin whenever a census row, a floor, or a numerical answer is on the line.',
              'Hence the rule the drift panel draws: never let the handy form inside a floor — $\\lfloor 27 \\rfloor + 1 = 28$ *understates* the billion register\'s honest 30, and an estimator that rounds a bound downward is a bug.',
            ],
            answer: 'True values 29.90 and ≈39.9; drifts 2.9 and 3.9 looks. Estimates at a whiteboard, exact pins on the census — never inside a floor.',
            figures: [
              {
                caption: 'The handy-conversion drift: 27 against 29.90 at the billion register, 36 against about 39.9 at the trillion — the gap widening by about a third of a look per decade.',
                svg: alg24DriftSvg(),
              },
            ],
          },
          {
            q: 'A shelf of two million titles replaces the million-title shelf, and the clerk asks whether to expect twice the work. Price the halving worst case on both shelves and answer the clerk honestly.',
            solution: [
              'Take the census on the million shelf: $\\lfloor \\lg 10^6 \\rfloor + 1 = 20$ looks at most — the pinned quartet\'s third entry.',
              'So, the doubled shelf: the doubling rule adds exactly one — $\\lfloor \\lg (2 \\times 10^6) \\rfloor + 1 = 21$ looks at most.',
              'Now, answer the clerk: no, the halving hunt\'s worst case grows by a single look — from 20 to 21 — not to 40.',
              'Check the contrast the clerk is really asking about: the *linear* hunt would double, 1,000,000 to 2,000,000 looks — the two families\' doubling behaviours are the whole census story.',
              'Check the pattern upward through the quartet: sixteen to thirty-two titles grows the count $5 \\to 6$, a thousand to two thousand grows it $10 \\to 11$, a million to two million $20 \\to 21$ — every register, the same single extra look.',
              'Hence the honest answer: expect one extra look — the slow miracle is a labour law, not a slogan, and the billion-shelf ladder draws the same +1 at every scale.',
            ],
            answer: '20 → 21 looks — one more, not double; only the logarithmic family answers a doubled register this way.',
          },
          {
            q: 'Show that the bracket chain\'s middle inequality can be strict, using the pair x = y = 2.7 — and explain what the strictness means for adding two halving counts.',
            solution: [
              'Take the left side of the chain: $\\lfloor 2.7 \\rfloor + \\lfloor 2.7 \\rfloor = 2 + 2 = 4$.',
              'So, the middle: $\\lfloor 2.7 + 2.7 \\rfloor = \\lfloor 5.4 \\rfloor = 5$ — one more than the sum of the separate floors.',
              'Now, read the strictness: each floor throws away its fractional part — $0.7$ and $0.7$ — and the two fractions add to $1.4$, enough to make one whole extra unit survive inside the combined floor.',
              'Check the halving interpretation: two hunts whose real-valued bounds each carry a fraction can *share* the fractions — the count of whole looks that covers both bounds may be one less than the sum of the two separately-covered counts.',
              'Hence the chain\'s lesson: brackets are honest only when applied to the total — flooring early and adding afterwards can overstate the bill by one.',
            ],
            answer: '⌊2.7⌋ + ⌊2.7⌋ = 4 < 5 = ⌊5.4⌋ — the discarded fractions can recombine; floor the total, never the parts.',
          },
          {
            q: 'The census pins lg(10!) = 21.79 against n lg n = 33.22 at n = 10. Verify the ratio, then price the same ratio at n = 100 and n = 1,000, and name the theorem the climb witnesses.',
            solution: [
              'Take the first ratio: $21.79 / 33.22 = 0.656$ — the pinned witness at $n = 10$.',
              'So, the second: $\\lg(100!) = 524.76$ against $100 \\lg 100 = 664.39$ — the ratio $0.79$.',
              'Now, the third: $\\lg(1{,}000!) = 8{,}529.4$ against $9{,}965.8$ — the ratio $0.856$.',
              'Check the climb: 0.656, then 0.79, then 0.856 — each decade of $n$ closes the gap toward 1, never overshooting.',
              'Check the discount\'s shape across the climb: at $n = 10$ the gap is $33.22 - 21.79 = 11.43$, and $1.44 \\times 10 = 14.4$ — close already; at $n = 1{,}000$ the gap is $9{,}965.8 - 8{,}529.4 = 1{,}436.4$, and $1.44 \\times 1{,}000 = 1{,}440$ — within four units of the linear discount itself.',
              'Hence the theorem the climb witnesses: $\\lg(n!) = \\Theta(n \\lg n)$ — Stirling\'s honesty, $\\lg(n!) \\approx n \\lg n - 1.44n$, says the gap is a *linear* discount on a linearithmic bill, so the ratio must climb to 1 — and the census pins all three witnesses on the way.',
            ],
            answer: '0.656, 0.79, 0.856 — climbing toward 1; the climb witnesses lg(n!) = Θ(n lg n) (Stirling: ≈ n lg n − 1.44n).',
          },
          {
            q: 'The banked composite 30,031 = 59 × 509 prices the mod census twice. Show both remainder verdicts from the floor form a mod n = a − ⌊a/n⌋·n.',
            solution: [
              'Take the first divisor: $\\lfloor 30{,}031 / 59 \\rfloor = \\lfloor 509 \\rfloor = 509$ — the quotient is exact.',
              'So, the remainder form: $30{,}031 \\bmod 59 = 30{,}031 - 509 \\times 59 = 30{,}031 - 30{,}031 = 0$ — a clean division verdict.',
              'Now, the second divisor: $\\lfloor 30{,}031 / 509 \\rfloor = 59$, and $30{,}031 \\bmod 509 = 30{,}031 - 59 \\times 509 = 0$ again — the mirror verdict.',
              'Check what the floors did: each division took the *whole* quotient the floor certified, and the remainder is precisely the leavings — here zero, because the factorisation is exact.',
              'Hence the mod census is floor arithmetic in disguise — the same brackets the halving census uses — and the hashing chapter\'s bucket indices ride exactly this form.',
            ],
            answer: '⌊30,031/59⌋ = 509, so 30,031 mod 59 = 0; ⌊30,031/509⌋ = 59, so 30,031 mod 509 = 0 — the remainder as the floor\'s leavings.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Prove the exponential asymmetry with the doubling census: show that doubling n multiplies n³ by 8 but squares 2ⁿ, and conclude that no polynomial family ever catches an exponential one.',
            solution: [
              'Take the two bills under doubling: $(2n)^3 = 8n^3$ — the cubic work octuples; $2^{2n} = (2^n)^2$ — the exponential work *squares*.',
              'So, form the ratio after one doubling: $\\frac{2^{2n}}{(2n)^3} = \\frac{2^n}{n^3} \\times \\frac{2^n}{8}$ — the old ratio times $2^n / 8$.',
              'Now, the verdict on the multiplier: for every $n \\ge 4$, $2^n \\ge 16 > 8$, so the multiplier exceeds $2$ — each doubling *more than doubles* the exponential\'s lead over the cubic.',
              'Check the census witnesses: at $n = 16$, $2^{16} = 65{,}536$ against $16^3 = 4{,}096$ — already sixteen times past, and every further doubling multiplies the lead by at least $2^{16}/8 = 8{,}192$.',
              'Hence no polynomial catches an exponential: the same argument runs for any fixed power (doubling multiplies $n^b$ by the constant $2^b$, while $2^n$ squares), and the census\'s exponential warning is a theorem with the doubling census as its engine.',
            ],
            answer: 'Doubling: (2n)³ = 8n³ but 2²ⁿ = (2ⁿ)². The ratio multiplies by 2ⁿ/8 ≥ 2 for n ≥ 4 — the lead compounds; no fixed power catches it.',
          },
          {
            q: 'Derive the halving census at the thousand register interval by interval — the live width after each look — and verify the formula ⌊lg 1,000⌋ + 1 = 10 against your ladder.',
            solution: [
              'Take the model: after $k$ looks the live interval is $n / 2^k$ titles wide — each look halves what remains possible.',
              'So, walk the ladder: $1{,}000 \\to 500 \\to 250 \\to 125 \\to 62.5 \\to 31.25 \\to 15.6 \\to 7.8 \\to 3.9 \\to 1.95 \\to 0.98$ — the width after looks 1 through 10.',
              'Now, find the crossing: look 9 leaves 1.95 titles — still more than one candidate alive; look 10 leaves 0.98 — below one, the hunt guaranteed.',
              'Check the formula: $\\lfloor \\lg 1{,}000 \\rfloor + 1 = \\lfloor 9.9658 \\rfloor + 1 = 9 + 1 = 10$ — the interval ladder and the closed form agree, as the figure draws.',
              'Hence the census derived, not asserted: the smallest $k$ with $n / 2^k \\le 1$ is $k = \\lceil \\lg n \\rceil$, which equals $\\lfloor \\lg n \\rfloor + 1$ except on exact powers of two — where one further look examines the single survivor, and the formula\'s $+1$ pays it.',
            ],
            answer: 'The widths 500, 250, 125, 62.5, 31.25, 15.6, 7.8, 3.9, 1.95, 0.98 cross below 1 at look 10 = ⌊lg 1,000⌋ + 1 — derived and verified.',
            figures: [
              {
                caption: 'The interval ladder at the thousand register: the live width after each look, crossing below one at look 10 — the halving census derived interval by interval.',
                svg: alg24HalvingDeriveSvg(),
              },
            ],
          },
          {
            q: 'Chapter 3\'s doorstep: a method splits its n-item problem into two halves, pays n charged operations to split and combine, and recurses on one half. Price the total bill using the halving census, and name the census row the method lands on.',
            solution: [
              'Take the level structure: the problem of size $n$ becomes one of size $n/2$, then $n/4$, and so on — the halving census counts the levels.',
              'So, the levels: the recursion runs until the size drops below one — $\\lfloor \\lg n \\rfloor + 1$ levels at most, the census quartet\'s ladder itself.',
              'Now, the per-level bill: each level pays at most $n$ charged operations — the split-and-combine work is priced against the *whole* register, not the shrinking half.',
              'Check the total: $n$ work per level across about $\\lg n$ levels prices the whole method at about $n \\lg n$ — the linearithmic row of the census.',
              'Check the row\'s arithmetic one level deeper: the halving census at the million register reads twenty levels, and twenty levels at a million charged operations each prices the method at $20 \\times 10^6$ steps — within a rounding of the census row\'s 19,931,569, the gap being exactly the level-by-level shrink the full analysis of chapter 3 will price.',
              'Hence the doorstep: at $n = 10^6$ the bill is the census row\'s 19,931,569 — the same digit-for-digit pin chapter 1 raced to victory — and chapter 3\'s recurrence trees are this arithmetic drawn upside down.',
            ],
            answer: '⌊lg n⌋ + 1 levels at n work each — the bill is about n lg n, the census row (19,931,569 at the million register).',
          },
          {
            q: 'The exam bench asks the two-sided asymmetry cold: (a) name the family slower than every polynomial; (b) name the family faster than every polynomial; (c) state where the factorial\'s logarithm sits. Answer all three with one Θ-sentence each.',
            solution: [
              'Take (a): the logarithm — $\\lg n = O(n^b)$ for every positive $b$ — slower than every polynomial, all at once.',
              'So, (b): the exponential — $n^b = O(a^n)$ for every $b$ and every $a > 1$ — faster than every polynomial, all at once.',
              'Now, (c): the factorial\'s logarithm sits in the linearithmic class — $\\lg(n!) = \\Theta(n \\lg n)$, the ratios 0.656 / 0.79 / 0.856 climbing to 1.',
              'Check the three sentences together: they bracket the whole census — the log below every polynomial, the exponential above every polynomial, and the factorial\'s log holding the workhorse row in between.',
              'Hence the bench answer, three lines: $\\Theta(\\log n)$ under everything; $a^n$ over everything; $\\lg(n!) = \\Theta(n \\lg n)$ — the chapter\'s mirror, in one breath.',
            ],
            answer: '(a) Θ(log n) — slower than every polynomial; (b) aⁿ (a > 1) — faster than every polynomial; (c) lg(n!) = Θ(n lg n) — the linearithmic row.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 2.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson21: Lesson = {
  id: 'alg-ram-model-counting',
  number: '2.1',
  title: 'The RAM Model and What We Count',
  concepts: [
    'The unit of the calculus: one step under the random-access machine contract — one instruction at a time, no concurrency, each a constant tick',
    'The honest instruction set: arithmetic, data movement, control — and the honesty band named (caches, unequal prices, compiler rewrites) rather than hidden',
    'Running time = the number of primitive operations executed — counted, never timed in seconds',
    'The input-size census: a register by length, a polynomial by degree, a graph by |V| and |E| jointly',
    'The worst/average/best trichotomy with the worst case as the usual contract — bounding from above for any input',
    'The insertion walk priced line by line on the witness [47, 33, 91, 28, 55, 12]: 15 · 15 worst, 12 · 10 ours, 5 · 0 best — the inner sum n(n−1)/2 derived by the pairing argument',
    'The cost model: name the charged operation, count its frequency, let the leading term carry the story — the triple hunt\'s 56-test guard on eight values',
  ],
  objectives: [
    'recite the three-clause RAM contract and its three instruction families',
    'define running time as a count of primitive operations and name the input-size measure per problem family',
    'price the insertion walk\'s three cases on the six-key witness with the inner sum derived',
    'read a line-by-line cost table and derive its worst-case sum',
    'name the charged operation of a method and state its frequency class',
    'state the trichotomy and defend the worst case as the default contract',
  ],
  prerequisites: [
  ],
  sources: [
    'cs-alg-clrs3e-ch3',
    'cs-alg-sedgewick4e-ch14',
  ],
  blocks: [...blocks21a, ...blocks21b, ...blocks21c],
}

// ---------------------------------------------------------------------------
// Lesson 2.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson22: Lesson = {
  id: 'alg-asymptotic-notation-priced',
  number: '2.2',
  title: 'Asymptotic Notation: Big-Oh Honestly, Definitions Priced',
  concepts: [
    'Why "about n², eventually, up to a constant" needs three symbols, not one',
    'O priced: the set definition with the constants c and n₀ — the upper bound, eventually, up to a constant',
    'Ω priced: the lower-bound mirror — and the blanket Ω(n) every input of the insertion walk inherits from its sorted floor',
    'Θ priced: the sandwich c₁g ≤ f ≤ c₂g — our exhibit ½n² − 3n held between ¼n² and ½n² from the verified n₀ = 22, the naive n₀ = 10 having failed at 25 > 20',
    'The second exhibit caught failing: 2n² + 3n + 1 = O(n²) with c = 4 — the naive n₀ = 1 fails at 6 > 4, repaired at n₀ = 4 with 45 ≤ 64',
    'The Θ theorem: f = Θ(g) iff f = O(g) and f = Ω(g), welded at n₀ = max',
    'The duality mirror: f = O(g) iff g = Ω(f) — one inequality, two honest sentences',
    'The property census: O and Ω transitive and reflexive but not symmetric; Θ the equivalence relation; transpose symmetry the bridge',
    'The abuse of notation — f = O(g) as one-way membership over a set — and the exam trap: O is not the tight bound; only Θ pins',
  ],
  objectives: [
    'recite the three set definitions with their quantifier chains',
    'verify a bound claim by exhibiting constants and checking the threshold — including catching a naive witness that fails',
    'prove the sandwich theorem in both directions and use it to weld one-sided bounds',
    'apply the duality mirror to flip a bound claim and read it from the other end',
    'recite the property census and say why only Θ classifies',
    'answer the exam three-liner with constants and name the O-trap',
  ],
  prerequisites: [
    'alg-ram-model-counting',
  ],
  sources: [
    'cs-alg-clrs3e-ch3',
    'cs-alg-sedgewick4e-ch14',
  ],
  blocks: [...blocks22a, ...blocks22b, ...blocks22c],
}

// ---------------------------------------------------------------------------
// Lesson 2.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson23: Lesson = {
  id: 'alg-growth-rates-census',
  number: '2.3',
  title: 'Growth Rates: the Census Table',
  concepts: [
    'The census table: six families priced at n = 10 through 10⁶ — lg [3, 7, 10, 13, 17, 20], √n [3, 10, 32, 100, 316, 1,000], n lg n [33, 664, 9,966, 132,877, 1,660,964, 19,931,569], the polynomial rows scaling by degree, the exponential leaving at 10³⁰',
    'The row read and the column read — what each family is, and what it costs where you live',
    'The constant family Θ(1) with no column, and the square-root row between log and linear',
    'The doubling census: +1, ×2, ×2.2 (22,528/10,240 at n = 2¹⁰), ×4, ×8 — and the exponential squaring itself off every panel',
    'The one-second census at 10⁸ ops/s: 100,000,000 / about 4.5 million / 10,000 / 464 — with 465³ already over the line',
    'The technology revisit: 10¹² / 19,931,569 = 50,171.7 = n / lg n — machine-independent, growing without limit',
    'The monotonicity census: eventually monotone families are why every "for all n ≥ n₀" promise stands',
    'The estimation craft: name the family, pull the row, take one root or one division',
  ],
  objectives: [
    'recite the census table\'s lg and n lg n rows digit for digit',
    'identify a family from two timings via the doubling test',
    'derive each one-second census cell with its one-line argument',
    'price the technology gap exactly and explain the n/lg n identity',
    'prove lg n < n by the doubling argument and conclude n lg n < n²',
    'state the monotonicity census and the licence it grants threshold claims',
  ],
  prerequisites: [
    'alg-asymptotic-notation-priced',
  ],
  sources: [
    'cs-alg-clrs3e-ch3',
    'cs-alg-sedgewick4e-ch14',
  ],
  blocks: [...blocks23a, ...blocks23b, ...blocks23c],
}

// ---------------------------------------------------------------------------
// Lesson 2.4 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson24: Lesson = {
  id: 'alg-logarithms-slow-miracle',
  number: '2.4',
  title: 'Logarithms: the Slow Miracle',
  concepts: [
    'The slowest-growing useful function: coverage doubling per look is why halving methods pay lg',
    'The three laws priced on worked numbers — products to sums, quotients to differences, powers out front — with lg 1000 = 9.9658 bracketed between 2⁹ and 2¹⁰',
    'The base-irrelevance law: log_b(n) = lg(n)/lg(b), the constant priced as lg 10 = 29.90/9 = 3.32 — one Θ class, any base',
    'The handy conversion lg(n) ≈ 3·log₁₀(n) and its honesty: 27 against the true 29.90 — a field tool, never a pin',
    'The halving census: ⌊lg n⌋ + 1 — the quartet 16 → 5, 1,000 → 10, 10⁶ → 20, 10⁹ → 30 — with doubling adding exactly one look, forever',
    'The floor/ceiling census: the four worked pairs with the negative trap, and the bracket chain that keeps brackets honest in arithmetic',
    'The exponential asymmetry: every polynomial O(aⁿ), every lg n under every polynomial — proved by the doubling census',
    'The factorial\'s logarithm: lg(n!) = Θ(n lg n) — ratios 0.656 / 0.79 / 0.856 climbing to 1 (Stirling) — and the courier\'s 6! = 120 tours',
    'The mod census: a mod n = a − ⌊a/n⌋·n priced on the banked 30,031 = 59 × 509',
  ],
  objectives: [
    'price the three log laws on register numbers in both directions',
    'apply the base-change identity and price its constant from banked registers',
    'distinguish the handy estimate from the exact pin and never let it inside a floor',
    'recite and derive the halving census quartet with the +1 examined look',
    'price all four floor/ceiling pairs including the negatives, and apply the bracket chain',
    'state the exponential asymmetry and the factorial-log verdict with their witnesses',
  ],
  prerequisites: [
    'alg-growth-rates-census',
  ],
  sources: [
    'cs-alg-clrs3e-ch3',
    'cs-alg-sedgewick4e-ch14',
  ],
  blocks: [...blocks24a, ...blocks24b, ...blocks24c],
}

// ---------------------------------------------------------------------------
// Chapter 2 export
// ---------------------------------------------------------------------------

export const chapter2: Chapter = {
  number: 2,
  slug: 'analysis',
  title: 'Analysis',
  summary: 'The random-access machine and what we count (the three-clause contract, the input-size census, the insertion walk priced line by line at 15 · 15 / 12 · 10 / 5 · 0), asymptotic notation honestly — Big-Oh, Big-Omega and Big-Theta defined as sets with their constants, the naive witnesses caught failing and repaired, the sandwich theorem and the duality mirror — the growth census table priced digit for digit with the doubling test and the one-second census, and the logarithm as the slow miracle: the three laws, the base-change identity, the halving census ⌊lg n⌋ + 1, the floor/ceiling discipline, the exponential asymmetry and lg(n!) = Θ(n lg n).',
  status: 'complete',
  lessons: [
  lesson21,
  lesson22,
  lesson23,
  lesson24,
  ],
  plannedLessons: [],
}
