import type { Block } from '../../../src/data/library/types'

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
