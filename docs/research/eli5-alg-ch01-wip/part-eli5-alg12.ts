
// ---------------------------------------------------------------------------
// seat 12 part part-alg12-a.ts
// ---------------------------------------------------------------------------

export function alg12InvariantWalkSvg(): string {
  const rows = [
    { label: 'start', cells: [47, 33, 91, 28, 55, 12], run: 1, ring: -1, note: 'the trivial basis' },
    { label: 'key 33', cells: [33, 47, 91, 28, 55, 12], run: 2, ring: 0, note: '1 comparison · 1 shift' },
    { label: 'key 91', cells: [33, 47, 91, 28, 55, 12], run: 3, ring: 2, note: '1 comparison · 0 shifts' },
    { label: 'key 28', cells: [28, 33, 47, 91, 55, 12], run: 4, ring: 0, note: '3 comparisons · 3 shifts' },
    { label: 'key 55', cells: [28, 33, 47, 55, 91, 12], run: 5, ring: 3, note: '2 comparisons · 1 shift' },
    { label: 'key 12', cells: [12, 28, 33, 47, 55, 91], run: 6, ring: 0, note: '5 comparisons · 5 shifts' },
  ]
  const cellX = (i: number) => 78 + i * 50
  const rowY = (r: number) => 48 + r * 52
  let body = ''
  rows.forEach((row, r) => {
    body += `<text x="10" y="${rowY(r) + 23}" font-size="12" font-weight="600" fill="#334155">${row.label}</text>`
    row.cells.forEach((v, i) => {
      const inRun = i < row.run
      const fill = inRun ? '#059669' : '#e2e8f0'
      const stroke = inRun ? '#059669' : '#94a3b8'
      const textColor = inRun ? '#ffffff' : '#1e293b'
      body += `<rect x="${cellX(i)}" y="${rowY(r)}" width="46" height="36" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="1"/>`
      body += `<text x="${cellX(i) + 23}" y="${rowY(r) + 23}" font-size="13" text-anchor="middle" fill="${textColor}">${v}</text>`
    })
    if (row.ring >= 0) {
      body += `<rect x="${cellX(row.ring) - 2}" y="${rowY(r) - 2}" width="50" height="40" rx="6" fill="none" stroke="#d97706" stroke-width="2"/>`
    }
    body += `<text x="392" y="${rowY(r) + 23}" font-size="12" fill="#64748b">${row.note}</text>`
  })
  return `<svg viewBox="0 0 580 426" role="img" aria-label="Six array states of insertion sort on 47 33 91 28 55 12, the sorted run growing from one element to six, with per-key comparison and shift counts and a total of 12 comparisons and 10 shifts">
  <text x="290" y="18" font-size="13" font-weight="600" text-anchor="middle" fill="#1e293b">The invariant walk on [47, 33, 91, 28, 55, 12] — the sorted run grows</text>
  <text x="78" y="36" font-size="12" fill="#64748b">array state</text>
  <text x="392" y="36" font-size="12" fill="#64748b">per-key census</text>
  ${body}
  <rect x="78" y="356" width="14" height="14" rx="3" fill="#059669"/>
  <text x="98" y="368" font-size="12" fill="#334155">sorted run</text>
  <rect x="190" y="356" width="14" height="14" rx="3" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
  <text x="210" y="368" font-size="12" fill="#334155">waiting keys</text>
  <rect x="310" y="356" width="14" height="14" rx="3" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>
  <text x="330" y="368" font-size="12" fill="#334155">key just placed</text>
  <rect x="78" y="388" width="470" height="30" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
  <text x="313" y="408" font-size="13" font-weight="600" text-anchor="middle" fill="#1e293b">engine census for the whole walk — 12 comparisons · 10 element shifts</text>
</svg>`
}

export function alg12ProofAnatomySvg(): string {
  const boxes = [
    { n: '1', label: 'STATEMENT', desc: 'a precise claim: every input comes back sorted', dark: false },
    { n: '2', label: 'ASSUMPTIONS', desc: 'the facts taken as true — the input rules, the step semantics', dark: false },
    { n: '3', label: 'CHAIN OF REASONING', desc: 'initialization · maintenance · termination, step by honest step', dark: false },
    { n: '4', label: 'THE QED MARKER', desc: 'the tombstone: thus it is demonstrated', dark: true },
  ]
  let body = ''
  boxes.forEach((b, i) => {
    const y = 40 + i * 78
    const fill = b.dark ? '#059669' : '#e2e8f0'
    const stroke = b.dark ? '#059669' : '#94a3b8'
    const labelColor = b.dark ? '#ffffff' : '#1e293b'
    const descColor = b.dark ? '#ffffff' : '#334155'
    body += `<rect x="70" y="${y}" width="434" height="52" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="1"/>`
    body += `<circle cx="46" cy="${y + 26}" r="11" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>`
    body += `<text x="46" y="${y + 30}" font-size="12" font-weight="600" text-anchor="middle" fill="#1e293b">${b.n}</text>`
    body += `<text x="88" y="${y + 22}" font-size="13" font-weight="700" fill="${labelColor}">${b.label}</text>`
    body += `<text x="88" y="${y + 41}" font-size="12" fill="${descColor}">${b.desc}</text>`
    if (i < 3) {
      const gy = y + 52
      body += `<line x1="280" y1="${gy + 5}" x2="280" y2="${gy + 17}" stroke="#64748b" stroke-width="1.5"/>`
      body += `<polygon points="280,${gy + 23} 275,${gy + 14} 285,${gy + 14}" fill="#64748b"/>`
    }
  })
  return `<svg viewBox="0 0 560 350" role="img" aria-label="A vertical flow of the four parts of a proof: the precise statement, the assumptions taken as true, the chain of reasoning from assumptions to statement, and the QED marker">
  <text x="280" y="20" font-size="13" font-weight="600" text-anchor="middle" fill="#1e293b">The anatomy of a proof — four slots on one receipt</text>
  ${body}
</svg>`
}

export const blocks12a: Block[] = [
  {
    kind: 'heading',
    text: 'The Receipt an Algorithm Owes',
  },
  {
    kind: 'para',
    text: 'The last lesson asked a big question. What does an algorithm owe you? The answer came in two halves. First, it must halt — on every input, with the correct output. Second, it must cost something worth paying. Lesson 1.1 priced that cost with its technology argument: a fast machine turns a hundred million steps into a tenth of a second, so the method you pick matters more than the machine you own. Are the two halves equal partners? No. A fast wrong answer is still a wrong answer. An algorithm that hangs on some inputs is a liability, not a tool. This lesson writes the receipt for the first half. That receipt is called the **proof**.',
  },
  {
    kind: 'para',
    text: 'Try a tiny game. A friend says: the sum of the first eight positive integers is 36. You check it — 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 = 36. Done. Now a bigger claim: this sorting recipe works on every array, ever. You cannot check that with one try. You need a **proof**. A proof is a demonstration that a claim follows from facts you have agreed to accept. The claim may be small — the sum of the first eight positive integers is 36 — or large — insertion sort returns a sorted array on every input — but the receipt has the same slots every time. First, a precise statement of what is being proven: a vague claim cannot be proven, only felt. Second, a set of assumptions taken as true, which the argument may use freely. Third, a chain of reasoning that carries the assumptions to the statement, one justified step at a time. Fourth, a completion marker that tells the reader the demonstration is finished and the debt is paid.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'What a proper proof contains',
    text: 'Four parts, always: (1) a precise statement of what is being proven; (2) a set of assumptions taken as true; (3) a chain of reasoning from the assumptions to the statement; and (4) the tombstone or QED marker that closes the argument. A proof is useful only when it is an honest, crisp argument — and correctness is a property that must be carefully demonstrated, because reasonable-looking algorithms can easily be incorrect. In five-year-old words: a proof is a receipt with four boxes. Box one: write exactly what you promise. Box two: list what you may borrow. Box three: show every little step from the borrowings to the promise. Box four: stamp it done.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'The statement — the claim you must prove, written down first: what exactly is being proven, and over which inputs.',
      'The assumptions — the facts taken as true: the problem’s input rules and the meaning of each step.',
      'The chain of reasoning — small, justified moves, one after another, carrying the assumptions to the statement.',
      'The QED marker — the tombstone that says: the demonstration is complete, and the claim is discharged.',
    ],
  },
  {
    kind: 'para',
    text: 'Now be equally clear about what a proof is NOT. A hundred passing tests are not a proof — the next input may be the one that breaks the method. A trace table, the audit tool of seat 1.5, records one run of one instance. A proof must cover every instance at once. Confident prose is not a proof either. An argument that cannot say which fact it used at each step is a hope, not a receipt. Lesson 1.1 made one honest exception explicit — an incorrect algorithm with a controlled error rate can still be useful, as the primality preview there conceded. But you must first KNOW that the algorithm is incorrect. Knowing is exactly what this lesson’s tools deliver.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The tombstone',
    text: 'The little square at the end of a proof is called the tombstone, and the initials QED stand for the Latin quod erat demonstrandum — ‘thus it is demonstrated’. Both mark the same quiet fact: the writer claims the chain of reasoning is complete, and the reader may now check every link of it, from assumption to statement. In five-year-old words: QED is the sticker at the bottom of the receipt. It says: I am done. Now you may check my work.',
  },
  {
    kind: 'figure',
    caption: 'The anatomy of a proof — four slots on one receipt: the precise statement, the assumptions taken as true, the chain of reasoning that connects them, and the QED marker. Watch the insertion-sort claim of the next section fill each slot in turn.',
    svg: alg12ProofAnatomySvg(),
  },
  {
    kind: 'terms',
    items: [
      { term: 'proof', def: 'a written demonstration that a precise statement follows from agreed assumptions, closed by the QED marker.' },
      { term: 'statement', def: 'the precise claim being proven — the inputs it covers and the output behaviour it promises.' },
      { term: 'assumption', def: 'a fact taken as true for the purposes of the proof, such as the problem’s input rules.' },
      { term: 'QED marker', def: 'the tombstone that declares the chain of reasoning complete — quod erat demonstrandum, thus it is demonstrated.' },
      { term: 'insertion sort', def: 'the algorithm that builds a sorted array key by key, sliding each new key left into the sorted run at the front.' },
      { term: 'key', def: 'one of the values being sorted — the six keys of this lesson’s witness array.' },
      { term: 'loop invariant', def: 'a property that holds at the start of every iteration of a loop, proved by initialization, maintenance and termination.' },
      { term: 'initialization', def: 'the first property of the invariant discipline: the invariant holds before the very first iteration.' },
      { term: 'maintenance', def: 'the second property of the discipline: if the invariant holds before an iteration, it holds before the next one.' },
      { term: 'termination', def: 'the third property of the discipline: when the loop ends, the invariant plus the stopping condition yield the correctness claim.' },
      { term: 'induction', def: 'proving a property for every count by a basis case and an inductive step.' },
      { term: 'counterexample', def: 'a small input instance on which a pretender algorithm gives a demonstrably wrong answer.' },
    ],
  },
  {
    kind: 'heading',
    text: 'The Loop Invariant Walk',
  },
  {
    kind: 'para',
    text: 'Sorting is this book’s running example. Many programs sort things first, so the skill pays rent everywhere. The full sorting census belongs to chapter 4; here we need only its gentlest member. Insertion sort works the way a librarian shelves a cart of returns. The front of the shelf already holds a sorted run. Each new return is compared with the run from right to left. Larger titles slide one slot over. Then the return drops into its place. Our own witness array is the six-key shelf [47, 33, 91, 28, 55, 12]. The values being sorted are called keys. Every number printed in this lesson’s walk comes from this exact array.',
  },
  {
    kind: 'algorithm',
    title: 'INSERTION-SORT(A) — the front run grows key by key',
    lines: [
      { code: 'for j = 2 to A.length', note: 'visit every key after the first; A[1 .. j-1] is the sorted run' },
      { code: '  key = A[j]', note: 'lift the next return off the cart' },
      { code: '  // Insert A[j] into the sorted run A[1 .. j-1].' },
      { code: '  i = j - 1', note: 'start comparing from the run’s right end' },
      { code: '  while i > 0 and A[i] > key', note: 'one comparison per test — slide while the run element is larger' },
      { code: '    A[i + 1] = A[i]', note: 'one shift: the larger element moves one slot right' },
      { code: '    i = i - 1' },
      { code: '  A[i + 1] = key', note: 'drop the key into the gap the shifts opened' },
    ],
    note: 'The correctness argument rides the for loop: at the top of every iteration the front run is sorted — the invariant stated below. The engine’s census for this exact array on this exact code: 12 comparisons, 10 element shifts.',
  },
  {
    kind: 'para',
    text: 'Read the loop the way the machine does. The for header visits the keys $j = 2, 3, 4, 5, 6$ of our six-key array. At the top of each pass, A[1 .. j−1] is the sorted run. A[j .. 6] is the unsorted cart. The while loop compares the key with the run’s right end. Every larger element shifts one slot to the right, in place — no second array is ever needed. When the while stops — it met a run element no larger than the key, or the index ran off the run’s left edge — line 8 drops the key into the gap the shifts opened.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The loop invariant of insertion sort',
    text: 'At the start of each iteration of the for loop, the subarray A[1 .. j−1] consists of the elements originally in A[1 .. j−1], but in sorted order. The sentence carries two claims at once: the run holds exactly the original front elements — a permutation, nothing lost, nothing duplicated — and those elements are in sorted order. Prove that both claims survive every iteration, and correctness follows the moment the loop ends. In five-year-old words: at the top of every pass, the front of the shelf is a neatly sorted little row — the very same books that started there — and we prove it stays true after every single pass.',
  },
  {
    kind: 'para',
    text: 'Why write such a sentence at all? Because a loop has no memory. It runs the same lines with different values. The program’s text alone cannot tell you what is true ‘so far’. The invariant is the honest answer — a property true at one fixed point of EVERY iteration, the top of the for loop. It is the bridge between testing and proving. A test run says: the run was sorted on Thursday’s input. The invariant, once proved, says: the run is sorted on every input, every day. The discipline for proving it has exactly three steps, and the GATE examination asks for them by name.',
  },
  {
    kind: 'para',
    text: '**Initialization — the invariant holds before the first iteration.** The first pass begins with $j = 2$, so the run A[1 .. 1] holds a single element, the original 47. A one-element array is sorted — trivially. There is no pair inside it that could be out of order. And it certainly consists of the original first element. So the invariant is true before the loop ever runs. This tiny step is the foundation of the whole argument. Skipping it is how incorrect proofs begin.',
  },
  {
    kind: 'para',
    text: '**Maintenance — each iteration preserves the invariant.** Suppose the invariant holds at the top of a pass: the front run is the original front elements, sorted. The pass lifts the key A[j]. The while loop slides every run element larger than the key one slot to the right. Those shifts move run elements within A[1 .. j] only — nothing is lost. When line 8 drops the key into the gap, the enlarged run A[1 .. j] is sorted: the key sits after every smaller element and before every larger one. Incrementing $j$ for the next pass restores the invariant’s exact wording.',
  },
  {
    kind: 'para',
    text: '**Termination — the loop ends, and the invariant becomes the claim.** The for header runs $j = 2$ to A.length, so when the loop ends, $j = n + 1$ — for our six keys, $j = 7$. Substitute $n + 1$ for $j$ in the invariant. It reads: the subarray A[1 .. n] consists of the elements originally in A[1 .. n], in sorted order. That subarray is the ENTIRE array. A fully sorted permutation of the input is exactly what the sorting problem asked for. The invariant plus the termination condition yields correctness. This is the step that turns a loop-time fact into an output-time guarantee.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The while loop has its own fine print',
    text: 'A fully formal proof would state and prove a second invariant for the while loop of lines 5–7 — something like: the elements above position i are the key’s larger run-mates, already shifted right, and everything below position i is untouched. At this stage the book argues that inner loop informally, but the honest bookkeeping is worth stating now. Each iteration of the while loop costs one comparison and one shift together. An insertion that stops in the interior of the run ends on one failing comparison with no shift. An insertion that runs off the left edge of the run adds no failing comparison at all. The census table below prices the whole walk with exactly this rule.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The invariant walked on our own shelf',
    steps: [
      'Take the witness array [47, 33, 91, 28, 55, 12], and check initialization first: before the first pass $j = 2$, and the run [47] is a one-element array — trivially sorted, so the invariant holds.',
      'So, insert the key 33: the while test compares 47 > 33 — true — and shifts 47 one slot right; the index then runs off the run’s left edge, and 33 drops at the front: [33, 47, 91, 28, 55, 12].',
      'So, insert the key 91: the while test compares 47 > 91 — false on the very first try — so nothing shifts and the key drops where it stood: [33, 47, 91, 28, 55, 12], unchanged, but the run has grown to three keys.',
      'Now, insert the key 28: it beats 91, 47 and 33 in turn — three comparisons, three shifts — and falls off the left edge: [28, 33, 47, 91, 55, 12].',
      'Now, insert the key 55: the test 91 > 55 is true — one shift — but the test 47 > 55 is false, so the while stops in the interior of the run on a failing comparison: [28, 33, 47, 55, 91, 12].',
      'Now, insert the key 12: it beats 91, 55, 47, 33 and 28 in turn — five comparisons, five shifts — and lands at the front: [12, 28, 33, 47, 55, 91].',
      'Check the invariant at every top-of-loop moment: before each pass, the front run holds exactly the original front elements in sorted order — every state drawn in the diagram satisfies the sentence.',
      'Hence, by termination: the loop ends at $j = n + 1 = 7$, the invariant then reads ‘A[1 .. 6] is sorted’, and A[1 .. 6] is the entire array — the walk’s receipt is complete, QED.',
    ],
    answer: 'Final array [12, 28, 33, 47, 55, 91] — the invariant held at every pass and was cashed out at termination.',
    figures: [
      {
        caption: 'The six states of the witness shelf as the sorted run grows from one key to six, with the engine’s per-key census of comparisons and shifts riding each row.',
        svg: alg12InvariantWalkSvg(),
      },
    ],
  },
  {
    kind: 'para',
    text: 'The engine that generated this lesson’s pins also counted the walk’s costs, and the honest totals are 12 comparisons and 10 element shifts. The bookkeeping is worth learning by heart — it is the seed of chapter 2’s analysis. Each while-loop iteration costs one comparison and one shift together, and there were exactly 10 such iterations. Two insertions stopped in the interior of the run — the key 91 on its very first test, the key 55 on its second. Each interior stop ends on one failing comparison with no accompanying shift. Those two failing tests are the missing comparisons that bring the count to 12. The other three insertions — the keys 33, 28 and 12 — ran the index off the left edge and stopped on the edge itself, adding no failing comparison.',
  },
  {
    kind: 'table',
    caption: 'The engine’s honest census of the insertion walk on [47, 33, 91, 28, 55, 12]',
    head: ['Key', 'Comparisons', 'Shifts', 'How the insertion stopped', 'Array after the pass'],
    rows: [
      ['33', '1', '1', 'ran off the run’s left edge', '[33, 47, 91, 28, 55, 12]'],
      ['91', '1', '0', 'stopped interior — one failing comparison', '[33, 47, 91, 28, 55, 12] (unchanged)'],
      ['28', '3', '3', 'ran off the run’s left edge', '[28, 33, 47, 91, 55, 12]'],
      ['55', '2', '1', 'stopped interior — one failing comparison', '[28, 33, 47, 55, 91, 12]'],
      ['12', '5', '5', 'ran off the run’s left edge', '[12, 28, 33, 47, 55, 91]'],
      ['total', '12', '10', '—', 'sorted: [12, 28, 33, 47, 55, 91]'],
    ],
  },
  {
    kind: 'para',
    text: 'Two lessons ride this table. The first looks forward. Chapter 2 will grow such counted steps into full running-time analysis. Chapter 4 returns to this very algorithm with the whole sorting census. And the trace tables of seat 1.5 record exactly such per-pass numbers by hand — which is why that seat calls its audit trail the food of invariant proofs. The second lesson is structural. The argument that produced the table has a shape: a trivial start, a step that repeats with a justification, and a close that cashes the accumulation out. That shape is older than computers by centuries. It has a name. It is the subject of the next section.',
  },
]

// ---------------------------------------------------------------------------
// seat 12 part part-alg12-b.ts
// ---------------------------------------------------------------------------

export function alg12InductionLadderSvg(): string {
  let stair = ''
  for (let r = 1; r <= 8; r++) {
    for (let c = 0; c < r; c++) {
      stair += `<rect x="${26 + c * 20}" y="${52 + (r - 1) * 21}" width="17" height="17" rx="2" fill="#2563eb"/>`
    }
  }
  const rungY = (k: number) => 50 + (8 - k) * 27
  let rungs = ''
  for (let k = 1; k <= 8; k++) {
    const strong = k === 1 || k === 8
    const fill = strong ? '#059669' : '#e2e8f0'
    const stroke = strong ? '#059669' : '#94a3b8'
    rungs += `<rect x="380" y="${rungY(k) - 3.5}" width="130" height="7" rx="3.5" fill="${fill}" stroke="${stroke}" stroke-width="1"/>`
  }
  let arrows = ''
  for (let k = 2; k <= 8; k++) {
    const y = rungY(k)
    arrows += `<line x1="445" y1="${y - 6}" x2="445" y2="${y - 12}" stroke="#7c3aed" stroke-width="1.5"/>`
    arrows += `<polygon points="445,${y - 17} 441,${y - 10} 449,${y - 10}" fill="#7c3aed"/>`
  }
  let midLabels = ''
  for (let k = 2; k <= 7; k++) {
    midLabels += `<text x="368" y="${rungY(k) + 4}" font-size="12" text-anchor="end" fill="#64748b">k = ${k}</text>`
  }
  return `<svg viewBox="0 0 640 310" role="img" aria-label="The sum 1 + 2 up to 8 drawn as a staircase of 36 blue cells, beside an induction ladder: the basis rung k = 1 and the destination rung k = 8 are green, and one purple arrow between each pair of rungs marks the single proved inductive step">
  <text x="320" y="20" font-size="13" font-weight="600" text-anchor="middle" fill="#1e293b">The sum formula as a staircase — and the induction ladder that climbs it</text>
  ${stair}
  <text x="105" y="240" font-size="12" text-anchor="middle" fill="#64748b">the staircase — 36 cells in all</text>
  <line x1="380" y1="40" x2="380" y2="248" stroke="#94a3b8" stroke-width="1.5"/>
  <line x1="510" y1="40" x2="510" y2="248" stroke="#94a3b8" stroke-width="1.5"/>
  ${rungs}
  ${arrows}
  <text x="368" y="243" font-size="12" font-weight="600" text-anchor="end" fill="#1e293b">k = 1 — the basis: 1 = 1 × 2 / 2</text>
  <text x="368" y="54" font-size="12" font-weight="600" text-anchor="end" fill="#1e293b">k = 8 — 1 + 2 + … + 8 = 36 = 8 × 9 / 2</text>
  ${midLabels}
  <text x="445" y="268" font-size="12" text-anchor="middle" fill="#334155">every arrow is the same step — proved once for all k</text>
  <text x="320" y="294" font-size="12.5" font-weight="600" text-anchor="middle" fill="#1e293b">basis holds rung 1 · the step lifts every rung · so the formula holds on every rung up to k = 8</text>
</svg>`
}

export function alg12EuclidPanelSvg(): string {
  const primes = ['2', '3', '5', '7', '11', '13']
  let chips = ''
  primes.forEach((p, i) => {
    const x = 22 + i * 103
    chips += `<rect x="${x}" y="58" width="58" height="26" rx="13" fill="#2563eb"/>`
    chips += `<text x="${x + 29}" y="76" font-size="13" font-weight="600" text-anchor="middle" fill="#ffffff">${p}</text>`
    chips += `<text x="${x + 29}" y="100" font-size="12" font-weight="600" text-anchor="middle" fill="#1e293b">remainder 1</text>`
  })
  return `<svg viewBox="0 0 640 306" role="img" aria-label="The 30,031 audit: six prime chips 2, 3, 5, 7, 11 and 13, each leaving remainder 1 against 30,031; the composite factorisation 30,031 = 59 × 509 in a green bar; and the honest conclusion in an amber bar — a prime factor lies outside the list, never the claim that N + 1 is itself prime">
  <text x="320" y="20" font-size="13" font-weight="600" text-anchor="middle" fill="#1e293b">The 30,031 audit — six primes, six remainders, one honest wording</text>
  <text x="320" y="44" font-size="12.5" text-anchor="middle" fill="#64748b">N = 2 × 3 × 5 × 7 × 11 × 13 = 30,030, so N + 1 = 30,031</text>
  ${chips}
  <text x="320" y="126" font-size="12.5" text-anchor="middle" fill="#334155">every remainder is 1 — none of the six listed primes divides 30,031</text>
  <rect x="60" y="146" width="520" height="42" rx="8" fill="#059669"/>
  <text x="320" y="172" font-size="13" font-weight="600" text-anchor="middle" fill="#ffffff">30,031 = 59 × 509 — composite, and both 59 and 509 lie outside the list</text>
  <rect x="60" y="202" width="520" height="58" rx="8" fill="#d97706"/>
  <text x="320" y="226" font-size="13" font-weight="600" text-anchor="middle" fill="#ffffff">the honest conclusion: N + 1 has a prime factor outside the list</text>
  <text x="320" y="248" font-size="12.5" text-anchor="middle" fill="#ffffff">never the careless claim that N + 1 is itself prime</text>
  <text x="320" y="286" font-size="12" text-anchor="middle" fill="#64748b">assume the six primes are all of them → 30,031 breaks the assumption → QED</text>
  <rect x="560" y="276" width="11" height="11" fill="#1e293b"/>
</svg>`
}

export const blocks12b: Block[] = [
  {
    kind: 'heading',
    text: 'Induction — the Walk Turned into Mathematics',
  },
  {
    kind: 'para',
    text: 'Strip the labels off the three-step discipline and a very old shape appears. Initialization proved the invariant for the smallest case — the very first iteration. Maintenance proved that any one case implies the next. Termination observed that the loop stops, so the accumulated cases cover the whole computation. That is precisely mathematical induction on the iteration count. The basis case is initialization. The inductive step is maintenance. The loop bound is what stops the climbing. Once you see the identity, you can read every invariant proof as an induction proof wearing work clothes — and every induction proof as an invariant argument at rest.',
  },
  {
    kind: 'para',
    text: 'Stated for a property P of the positive integers, induction asks exactly two things. First, the basis case: P holds at 1, or wherever the counting honestly starts. Second, the inductive step: for every $k$, if P holds at $k$, then P holds at $k + 1$. The ‘if’ clause is called the inductive hypothesis. You are granted it — you did not earn it. Your only job is to convert one rung into the next. Nobody proves the infinite directly. You prove the first rung and the shape of every hop. The infinite follows as a consequence.',
  },
  {
    kind: 'derivation',
    title: 'The staircase sum by induction',
    statement: 'For every positive integer k, the sum $1 + 2 + \\cdots + k$ equals $k(k+1)/2$ — in particular $1 + 2 + \\cdots + 8 = 36$.',
    steps: [
      {
        label: 'Basis — k = 1',
        formula: '1 = \\frac{1 \\times 2}{2}',
        explanation: 'The sum over one integer is that integer, and the closed form at $k = 1$ also gives 1 — the first rung holds.',
      },
      {
        label: 'Inductive hypothesis',
        formula: '1 + 2 + \\cdots + k = \\frac{k(k+1)}{2}',
        explanation: 'For some $k \\geq 1$, assume the formula — this is the rung we stand on, granted rather than earned.',
      },
      {
        label: 'Inductive step',
        formula: '\\frac{k(k+1)}{2} + (k+1) = \\frac{(k+1)(k+2)}{2}',
        explanation: 'Add the next integer to both sides; the algebra closes on the same shape at $k + 1$ — the hop to the next rung.',
      },
      {
        label: 'Check at k = 8',
        formula: '1 + 2 + \\cdots + 8 = 36 = \\frac{8 \\times 9}{2}',
        explanation: 'Climb rung by rung from the basis and the pinned total appears — the staircase of this lesson holds exactly 36 cells.',
      },
    ],
    result: 'The formula holds for every positive integer $k$, by basis plus step; at $k = 8$ the sum is $36 = 8 \\times 9 / 2$.',
  },
  {
    kind: 'figure',
    caption: 'The sum formula as a staircase — row r carries r cells, 36 cells in all — and the induction ladder beside it: the basis holds rung k = 1, and the step, proved once, lifts every rung to the next, so the formula holds on every rung up to k = 8.',
    svg: alg12InductionLadderSvg(),
  },
  {
    kind: 'formula',
    name: 'The staircase sum',
    latex: '1 + 2 + \\cdots + n = \\frac{n(n+1)}{2}',
    note: 'Proved by induction — the basis checks 1 = 1 × 2 / 2, and the step closes (k + 1)(k + 2) / 2; at n = 8 the sum is 36 = 8 × 9 / 2.',
  },
  {
    kind: 'para',
    text: 'The same closed form prices the worst-case scan of n items. An insertion key may have to compare its way down the entire sorted run before it. The run grows by one on every pass. So a worst-case insertion walk climbs exactly this staircase — one rung per key. Chapter 2 grows such counted steps into full asymptotic pricing. Chapter 3 meets the counting pattern again from the halving side of divide-and-conquer. Chapter 4 audits the complete sorting census with the walk of this lesson as its warm-up. Keep the staircase in mind as a reflex. Whenever a cost grows by 1, then 2, then 3, the closed form $n(n+1)/2$ is the receipt to reach for.',
  },
  {
    kind: 'para',
    text: '**Recursion** is induction turned inward — the same skeleton with the direction reversed. A recursive algorithm solves a large instance by calling itself on smaller instances of the same problem. It needs exactly two ingredients. Decomposition rules: they break a big case into strictly smaller cases. Basis cases: they are answered outright, because they are too small to decompose. The general condition shrinks the problem. The boundary condition stops the world from spinning for ever. An induction proof climbs UP from the small to the large. A recursive program climbs DOWN from the large to the small. Both stand on the same two legs. Understand either one, and you unlock the other.',
  },
  {
    kind: 'para',
    text: 'Every recursive description you will meet in this book — and in the Data Structures book that rides alongside it — carries its own smallest cases. The census is worth memorizing once:',
  },
  {
    kind: 'list',
    items: [
      'permutations and subsets of zero things: the empty set — there is exactly one way to arrange nothing, and one way to choose nothing;',
      'the smallest interesting tree or graph: a single vertex;',
      'the smallest genuine simple polygon: a triangle;',
      'the empty string: zero characters.',
    ],
  },
  {
    kind: 'para',
    text: 'Miss a basis case and the decomposition rules chase their own tail for ever. That violates the finiteness property of 1.1’s five-property census — a procedure that never halts is not an algorithm at all, only an ambition. This is why experienced designers write the basis cases FIRST, before the elegant recursion that consumes them. The stopping conditions are the load-bearing walls of the whole structure.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Two ways inductive proofs go wrong',
    text: 'Boundary errors: an insertion-sort argument that boldly says ‘the key has a unique spot between two neighbours’ has quietly forgotten the single-element basis, where inserting a new minimum or maximum has no left or right neighbour at all — the edges need their own care. Cavalier extension claims: adding one more item to an instance can change the entire optimal solution, not merely extend it, so ‘the optimum for k items easily becomes the optimum for k + 1 items’ is a claim that must be proved, never assumed. Chapter 8 lives on exactly this cliff.',
  },
  {
    kind: 'heading',
    text: 'Contradiction — Euclid’s Engine and the 30,031 Honesty',
  },
  {
    kind: 'para',
    text: '**Induction** proves that something is true everywhere. **Contradiction** proves that something is false somewhere, by assuming the opposite and wrecking it. The scheme has three moves. Move one: assume the hypothesis — the statement you actually want — is FALSE. Move two: derive consequences of that assumption. Move three: exhibit one consequence that is demonstrably false. The assumption cannot stand, so the hypothesis holds. Two conditions make a contradiction argument convincing: the final consequence must be clearly, ridiculously false — muddy outcomes persuade nobody — and it must genuinely follow from the assumption, not from some side remark smuggled in along the way.',
  },
  {
    kind: 'para',
    text: 'The classic engine is Euclid’s proof that the primes are unbounded. A **prime** is an integer greater than 1 whose only factors are 1 and itself — 2, 3, 5, 7, 11, 13, and so on. Suppose, for contradiction, that the primes are bounded: there are exactly $m$ of them, completely listed as $p_1, p_2, \ldots, p_m$. Build the integer N as the product of the entire list. N is divisible by every listed prime — that is how it was built. Now consider $N + 1$. Dividing $N + 1$ by any listed prime leaves remainder 1. Why? Its predecessor N already took that prime out exactly. So no prime on the list divides $N + 1$.',
  },
  {
    kind: 'para',
    text: 'Here is where generations of students overreach. The careless sentence says: ‘so $N + 1$ is itself prime’ — nothing on the list divides it, so it must have no factors at all. The engine was built to audit exactly that sentence. The audit says: false in general. The integer $N + 1$ certainly has some prime factor — every integer greater than 1 does. And that factor cannot be on the list. Whether $N + 1$ itself is prime or composite depends on the example. The honest conclusion promises only: a prime factor outside the list. Our own six-prime list makes the lesson concrete enough to check by hand.',
  },
  {
    kind: 'table',
    caption: 'The engine’s audit of N + 1 = 30,031 against the six listed primes',
    head: ['Listed prime', 'Division identity', 'Remainder'],
    rows: [
      ['2', '30,031 = 2 × 15,015 + 1', '1'],
      ['3', '30,031 = 3 × 10,010 + 1', '1'],
      ['5', '30,031 = 5 × 6,006 + 1', '1'],
      ['7', '30,031 = 7 × 4,290 + 1', '1'],
      ['11', '30,031 = 11 × 2,730 + 1', '1'],
      ['13', '30,031 = 13 × 2,310 + 1', '1'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 2. The 30,031 audit, run by hand',
    steps: [
      'Take the six primes 2, 3, 5, 7, 11 and 13 as the assumed-complete list.',
      'So, build N as their product: 2 × 3 = 6, then × 5 = 30, then × 7 = 210, then × 11 = 2,310, then × 13 = 30,030.',
      'Now, $N + 1 = 30{,}031$; subtracting 1 gives N again — divisible by every prime on the list — so dividing 30,031 by any of the six leaves remainder 1, exactly as the table and the panel record.',
      'Check the careless sentence directly: 30,031 = 59 × 509, a composite — so $N + 1$ is not prime here, and both 59 and 509 sit well outside the list.',
      'Hence the honest conclusion: $N + 1$ has a prime factor outside the list — 59 and 509 both qualify — so the assumed-complete list was never complete, and the primes are unbounded.',
    ],
    answer: 'N = 30,030 and N + 1 = 30,031 = 59 × 509; every remainder is 1; the honest wording is a prime factor outside the list.',
    figures: [
      {
        caption: 'The 30,031 panel — the six listed primes, the remainder-1 audit against each, the 59 × 509 factorisation, and the honest wording the engine demands.',
        svg: alg12EuclidPanelSvg(),
      },
    ],
  },
  {
    kind: 'para',
    text: 'Both branches of the fork break the assumption. If $N + 1$ were prime, it would itself be a prime missing from the supposedly complete list. As things actually stand here, 30,031 = 59 × 509, and both factors are primes missing from the list. Either way the list was incomplete. The assumption that produced it is demolished. And the negation — the primes are unbounded — follows: contradiction, QED. Notice what the proof never needed: no bound on where the next prime hides, no search for it, no factorization of a general $N + 1$. Only the one-step observation that a remainder of 1 forbids division.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens on this seat',
    text: 'Two repeat marks, each with a direct answer. The three properties of a loop invariant: initialization — the invariant holds before the first iteration, the one-element subarray being trivially sorted; maintenance — if it holds before an iteration, it holds before the next, each key being sorted into the run; termination — the loop ends with j = n + 1, so the sorted subarray is the entire array. Euclid’s argument: assume a finite complete list, form the product N, observe that N + 1 leaves remainder 1 against every listed prime, and conclude that a prime factor lies outside the list — stated carefully, because N + 1 need not itself be prime. UGC NET and the Cambridge 9618 line ask the same census in prose.',
  },
]

// ---------------------------------------------------------------------------
// seat 12 part part-alg12-c.ts
// ---------------------------------------------------------------------------

export function alg12CounterexampleMapSvg(): string {
  const node = (x: number, y: number, name: string, badge: number, depot: boolean): string => {
    const fill = depot ? '#7c3aed' : '#1e293b'
    const badgeCy = y === 98 ? 64 : 248
    return `<circle cx="${x}" cy="${y}" r="13" fill="${fill}"/>
<text x="${x}" y="${y + 4}" font-size="12.5" font-weight="600" text-anchor="middle" fill="#ffffff">${name}</text>
<circle cx="${x}" cy="${badgeCy}" r="11" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>
<text x="${x}" y="${badgeCy + 4}" font-size="12" font-weight="600" text-anchor="middle" fill="#1e293b">${badge}</text>`
  }
  const R = 13
  const edge = (x1: number, y1: number, x2: number, y2: number, color: string): string => {
    const d = Math.hypot(x2 - x1, y2 - y1)
    const ux = (x2 - x1) / d
    const uy = (y2 - y1) / d
    return `<line x1="${x1 + ux * R}" y1="${y1 + uy * R}" x2="${x2 - ux * R}" y2="${y2 - uy * R}" stroke="${color}" stroke-width="2"/>`
  }
  const hop = (x: number, y: number, label: string, color: string): string =>
    `<text x="${x}" y="${y}" font-size="12" font-weight="600" text-anchor="middle" fill="${color}">${label}</text>`
  const green = '#059669'
  const amber = '#d97706'
  const leftEdges =
    edge(30, 98, 134, 98, green) +
    edge(134, 98, 238, 98, green) +
    edge(238, 98, 290, 218, green) +
    edge(290, 218, 186, 218, green) +
    edge(186, 218, 82, 218, green) +
    edge(82, 218, 30, 98, green)
  const leftHops =
    hop(82, 88, '8', green) + hop(186, 88, '8', green) + hop(274, 148, '7', green) + hop(238, 234, '8', green) + hop(134, 234, '8', green) + hop(40, 158, '7', green)
  const rightEdges =
    edge(390, 98, 442, 218, amber) +
    edge(442, 218, 494, 98, amber) +
    edge(494, 98, 546, 218, amber) +
    edge(546, 218, 598, 98, amber) +
    edge(598, 98, 650, 218, amber) +
    edge(650, 218, 390, 98, amber)
  const rightHops =
    hop(398, 146, '7', amber) + hop(484, 152, '7', amber) + hop(528, 124, '7', amber) + hop(578, 168, '7', amber) + hop(632, 146, '7', amber) + hop(598, 204, '23', amber)
  const leftNodes =
    node(30, 98, 'T1', 1, true) + node(134, 98, 'T2', 2, false) + node(238, 98, 'T3', 3, false) + node(82, 218, 'B1', 6, false) + node(186, 218, 'B2', 5, false) + node(290, 218, 'B3', 4, false)
  const rightNodes =
    node(390, 98, 'T1', 1, true) + node(442, 218, 'B1', 2, false) + node(494, 98, 'T2', 3, false) + node(546, 218, 'B2', 4, false) + node(598, 98, 'T3', 5, false) + node(650, 218, 'B3', 6, false)
  return `<svg viewBox="0 0 700 326" role="img" aria-label="Two grid-city courier maps side by side: the optimal 46-block tour T1 T2 T3 B3 B2 B1 T1 in green, and the 58-block nearest-neighbour tour T1 B1 T2 B2 T3 B3 T1 in orange, whose five 7-block diagonals strand the van at B3 and force a 23-block return edge">
  <text x="350" y="20" font-size="13" font-weight="600" text-anchor="middle" fill="#1e293b">The grid-city courier map — both tours priced in Manhattan blocks</text>
  <text x="160" y="42" font-size="13" font-weight="600" text-anchor="middle" fill="#059669">Optimal tour — 46 blocks</text>
  <text x="520" y="42" font-size="13" font-weight="600" text-anchor="middle" fill="#d97706">Nearest neighbour — 58 blocks</text>
  <line x1="360" y1="56" x2="360" y2="262" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>
  ${leftEdges}
  ${leftHops}
  ${leftNodes}
  ${rightEdges}
  ${rightHops}
  ${rightNodes}
  <text x="160" y="282" font-size="12" text-anchor="middle" fill="#334155">T1 → T2 → T3 → B3 → B2 → B1 → T1</text>
  <text x="520" y="282" font-size="12" text-anchor="middle" fill="#334155">T1 → B1 → T2 → B2 → T3 → B3 → T1</text>
  <text x="350" y="308" font-size="12" text-anchor="middle" fill="#64748b">the zigzag’s five 7-block diagonals strand the van at B3 — the return to the depot costs 23 blocks</text>
</svg>`
}

export const blocks12c: Block[] = [
  {
    kind: 'heading',
    text: 'The Counterexample Craft — the Grid-City Map',
  },
  {
    kind: 'para',
    text: 'Proofs build correctness up. Counterexamples knock pretenders down — and knocking is often faster. A **counterexample** is a single input instance on which the algorithm in question gives a demonstrably wrong answer. It is the best tool there is for proving an algorithm incorrect: no rational person defends a method after one has been exhibited. The craft pairs two properties. **Verifiability**: you must be able to compute what the pretender returns on your instance and display a better answer — the failure is checkable, not asserted. **Simplicity**: every detail that does not force the failure is stripped away. The witness has to sit in the reader’s head at a single glance.',
  },
  {
    kind: 'para',
    text: 'Hunting counterexamples is a skill with named moves. The moves are worth rehearsing before you need them under examination pressure:',
  },
  {
    kind: 'list',
    items: [
      'Think small — pretender algorithms usually fail on tiny instances; six stops will break the tour rule below.',
      'Think exhaustively — for the first non-trivial size, enumerate the possible instance shapes by hand.',
      'Hunt for the weakness — an ‘always take the biggest’ rule dies where the big things collide.',
      'Go for a tie — equal sizes leave the rule nothing to base its decision on.',
      'Seek extremes — huge beside tiny, near beside far, exposes rules that quietly lean on averages.',
    ],
  },
  {
    kind: 'para',
    text: 'Here is the pretender. A courier van leaves its depot, must visit five stops around a grid city and return home. The city charges Manhattan road distance — the blocks travelled east or west plus the blocks travelled north or south. That is what a vehicle can actually drive. The proposed rule sounds thrifty: always drive to the nearest unvisited stop. Our own map pins the depot T1 at (0, 0); the top row holds T2 at (8, 0) and T3 at (16, 0); the bottom row holds B1 at (4, 3), B2 at (12, 3) and B3 at (20, 3). Six stops in all — small enough to hold in the head, which is exactly the point.',
  },
  {
    kind: 'figure',
    caption: 'The grid-city courier map: the optimal 46-block tour T1 → T2 → T3 → B3 → B2 → B1 → T1 against the nearest-neighbour 58-block tour T1 → B1 → T2 → B2 → T3 → B3 → T1. The five 7-block diagonals strand the van at B3, forcing the 23-block return.',
    svg: alg12CounterexampleMapSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 3. The counterexample drawn and priced',
    steps: [
      'Take the rule at its word and drive: from the depot T1(0, 0) the nearest unvisited stop is B1(4, 3), at $|0 - 4| + |0 - 3| = 7$ blocks — genuinely nearer than T2 at 8.',
      'So, from B1 the nearest unvisited stop is T2 at 7 blocks; from T2 it is B2 at 7; from B2 it is T3 at 7; from T3 it is B3 at 7.',
      'Now, every stop is visited and the van sits at B3(20, 3) with only the depot left: $|20 - 0| + |3 - 0| = 23$ blocks home.',
      'Check the pretender’s total: five diagonals of 7 blocks plus the return, $5 \\times 7 + 23 = 35 + 23 = 58$ blocks for T1 → B1 → T2 → B2 → T3 → B3 → T1.',
      'So, price the engine’s tour: the brute force walked all 120 orderings of the five stops — $5! = 120$ from the fixed depot — and the cheapest is T1 → T2 → T3 → B3 → B2 → B1 → T1 at $8 + 8 + 7 + 8 + 8 + 7 = 46$ blocks.',
      'Hence the rule overpays by $58 - 46 = 12$ blocks on a six-stop map: the counterexample is decisive, verifiable by Manhattan addition, and small enough to carry in your head.',
    ],
    answer: 'Nearest neighbour 58 blocks versus optimal 46 — the 23-block return is the decisive witness.',
  },
  {
    kind: 'para',
    text: 'Why does the plausible rule fail here, exactly? Hop by hop, the zigzag feels thrifty: every diagonal costs 7 blocks, a bargain next to any 8-block run along a row. But five bargains in a row leave the van at the far corner B3. The city charges 23 blocks to come home — more than three diagonals’ worth of thrift. The optimal tour spends only two diagonals, at the two ends where the rows must be exchanged. In between it runs the cheap 8-block horizontal edges: sweep the top row, drop down once, sweep the bottom row home. Local thrift assembled a global disaster. No amount of per-hop prudence repairs it after the fact. That is the signature of a **greedy** pretender. It is why chapter 8 proves its honest greedy cousins with exchange arguments instead of trusting them.',
  },
  {
    kind: 'para',
    text: 'The map also previews the modelling seat. Six stops from a fixed depot give $5! = 120$ orderings. The engine walked every one of them to certify the 46-block optimum. But the count of orderings grows violently with the number of stops, and at fifty stops no brute force will save you. Lesson 1.4 prices such answer spaces before any algorithm is chosen, and names this one the travelling-salesman problem. Its full census belongs to later books. The counterexample lesson survives the scale-up untouched. Whatever algorithm you eventually trust on such a map, you will want either a proof like this seat’s or a decisive witness like the 23-block return.',
  },
  {
    kind: 'heading',
    text: 'The Four Tools, and Where the Book Takes Them',
  },
  {
    kind: 'para',
    text: 'This seat earned four tools, each on our own pinned data. **Induction**: the staircase sum closed by basis plus step, $1 + 2 + \cdots + 8 = 36 = 8 \times 9 / 2$. The **invariant**: insertion sort’s front run stayed sorted through every pass over [47, 33, 91, 28, 55, 12] and was cashed out at $j = n + 1$ into a fully sorted array — an honest census of 12 comparisons and 10 shifts. **Contradiction**: Euclid’s product-plus-one demolished the complete-list assumption, with the 30,031 = 59 × 509 audit policing the wording. The **counterexample**: the grid-city map broke the nearest-stop rule by 12 blocks — 58 against 46.',
  },
  {
    kind: 'para',
    text: 'Every later chapter assumes you can wield all four. Chapter 2 grows counted steps into asymptotics — the 12-and-10 census becomes a whole pricing theory. Chapter 3’s divide-and-conquer algorithms are the decomposition rules of this lesson running in earnest, with the basis cases doing the stopping. Chapter 4 returns to this very walk with the full sorting census. Chapter 8 proves greedy algorithms correct with exchange arguments — the nearest-neighbour failure you just priced is exactly why that chapter refuses to trust thrift without proof. The Data Structures book proves its structure theorems with these same four tools. And the Theory of Computation book will turn contradiction loose on the limits of computation itself.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The examination lens, one last time',
    text: 'The repeat marks of this seat, each with a direct answer pattern. The loop-invariant discipline — initialization, maintenance, termination — asked by name, with the three answers rehearsed above. Euclid’s contradiction, with the careful ‘prime factor outside the list’ wording. And counterexample questions of the form ‘exhibit an instance that breaks this algorithm’, where a six-stop map and a one-line cost comparison is a full-mark answer. The trace-table line of seat 1.5 feeds this seat’s audits, and the decomposition vocabulary of seat 1.3 names what the three-step discipline does to a loop.',
  },
  {
    kind: 'para',
    text: 'Keep the receipts. When you meet a new algorithm, ask the four questions this lesson has taught you to ask. What exactly is claimed, over which inputs? What sentence is true at the top of every iteration? What would the opposite of correctness assume — and where does that assumption crack? And what is the smallest instance on which the plausible version fails? An algorithm you can defend with those four answers is an algorithm you own. And an algorithm you own is one you can safely hand to a machine.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'In the three-step discipline for proving a loop invariant, what exactly does the MAINTENANCE property establish?',
        options: [
          'That the invariant holds before the very first iteration of the loop',
          'That if the invariant holds before an iteration, it still holds before the next iteration',
          'That the loop terminates after finitely many iterations with a useful property',
          'That the problem decomposes into smaller subproblems of the same kind',
          'That a trace table records the variable values of one run correctly',
        ],
        answer: 1,
        explain:
          'Maintenance is the second property: assuming the invariant at the top of an iteration, the body’s work — for insertion sort, sliding the larger run elements right and dropping the key into the gap — leaves the enlarged run sorted, so the invariant holds again once $j$ is incremented. Option 0 names initialization, the first property, whose whole job is the trivial one-element case before the first pass. Option 2 names termination, the third property, which combines the invariant with the loop’s stopping condition $j = n + 1$. Option 3 describes decomposition, the computational-thinking move of seat 1.3, not a part of the proof discipline. Option 4 describes the audit tool of seat 1.5, which checks one run of one instance — evidence, never proof.',
      },
      {
        q: 'The witness array [47, 33, 91, 28, 55, 12] is being walked key by key. What does the array read immediately after the key 28 is inserted?',
        options: [
          '[28, 33, 47, 91, 55, 12]',
          '[28, 33, 47, 55, 91, 12]',
          '[33, 28, 47, 91, 55, 12]',
          '[12, 28, 33, 47, 55, 91]',
          '[28, 33, 91, 47, 55, 12]',
        ],
        answer: 0,
        explain:
          'Before the pass the run is [33, 47, 91] and the key 28 loses every comparison: 91, 47 and 33 each shift one slot right, the index falls off the run’s left edge, and 28 lands at the front, giving [28, 33, 47, 91, 55, 12]. Option 1 is the state one pass later, after the key 55 is inserted between 47 and 91. Option 2 merely swaps 33 and 28 without shifting the whole run — a state the algorithm never produces, since the sorted run must move as a block when every element is larger than the key. Option 3 is the final sorted array, three passes later. Option 4 moves 91 without moving 47, which shifting one slot at a time cannot do.',
      },
      {
        q: 'The engine’s honest census of the complete insertion-sort walk on [47, 33, 91, 28, 55, 12] reads:',
        options: [
          '6 comparisons and 5 shifts',
          '10 comparisons and 12 shifts',
          '12 comparisons and 10 shifts',
          '15 comparisons and 15 shifts',
          '12 comparisons and 12 shifts',
        ],
        answer: 2,
        explain:
          'Count by the while loop’s bookkeeping: its ten executed iterations cost ten comparisons and ten shifts together — one of each per iteration — and the two insertions that stopped in the interior of the run (the keys 91 and 55) each ended on one extra failing comparison, for 12 comparisons against 10 shifts. Option 0 guesses roughly one comparison and one shift per key. Option 1 swaps the true totals. Option 3 charges every key the full depth of its run — the worst case for an array of this size, which this particular witness does not exercise, since the keys 33 and 91 stop early. Option 4 forgets that a failing comparison stops the while loop without shifting anything, so the two interior stops add comparisons but no shifts.',
      },
      {
        q: 'For the six primes 2, 3, 5, 7, 11 and 13, N is their product and N + 1 = 30,031. What is the honest conclusion the engine’s audit forces?',
        options: [
          'N + 1 must itself be prime, since no listed prime divides it',
          'Every listed prime divides N + 1 exactly once',
          'N + 1 leaves remainder 0 against each listed prime',
          'Euclid’s argument fails on this list, because N + 1 turns out to be composite',
          'N + 1 is composite — 30,031 = 59 × 509 — so the conclusion is that a prime factor lies outside the list',
        ],
        answer: 4,
        explain:
          'The audit shows 30,031 leaves remainder 1 against all six listed primes, so none of them divides it; yet 30,031 = 59 × 509 is composite, and both 59 and 509 are primes missing from the list — which is all Euclid’s engine ever needs. Option 0 is the classic overreach this lesson exists to police: ‘no listed prime divides N + 1’ does not mean ‘no prime divides N + 1’. Option 1 contradicts the remainder-1 audit outright. Option 2 confuses $N + 1$ with N — it is N = 30,030 that every listed prime divides. Option 3 misreads the lesson: the argument does not fail, only the careless wording does — the list still cannot have been complete, since a prime factor lies outside it.',
      },
      {
        q: 'On the grid-city courier map, what does the always-drive-to-the-nearest-unvisited-stop rule actually produce?',
        options: [
          'The zigzag T1 → B1 → T2 → B2 → T3 → B3 → T1, costing 58 blocks — 12 more than the optimal 46',
          'The optimal 46-block tour, because every hop it takes is the cheapest available',
          'A tour costing more than 58 blocks, because the rule also fails to visit B3',
          'A tour costing exactly 23 blocks, the price of the return hop',
          'No tour at all — the van oscillates between T1 and B1 for ever',
        ],
        answer: 0,
        explain:
          'From the depot the nearest stop is B1 at 7 blocks, and every later choice is another 7-block diagonal, until the van is stranded at B3 and pays 23 blocks to return: $5 \\times 7 + 23 = 58$, against the engine’s 46-block optimum — an overpayment of 12 blocks. Option 1 is the pretender’s seduction: every hop is locally cheapest, yet the whole is 12 blocks worse — local thrift, global disaster. Option 2 invents a further failure; the rule does visit every stop, since it always moves to an unvisited one. Option 3 mistakes the single return hop for the tour total. Option 4 invents non-termination; the rule never revisits a stop on this map and does halt.',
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
            q: 'Walk a single key. The array [28, 33, 47, 91, 55, 12] holds the sorted run [28, 33, 47, 91] with the key 55 next in line. Insert 55 by hand: count the comparisons and the shifts, say how the while loop stopped, and give the array after the pass.',
            solution: [
              'Take the key 55 and set the index to the run’s right end: the first test is 91 > 55 — true — so 91 shifts one slot right, and the index steps left.',
              'So, the second test is 47 > 55 — false — and the while loop stops in the interior of the run on a failing comparison, with no shift for this test.',
              'Now, the key drops into the gap the single shift opened: the array reads [28, 33, 47, 55, 91, 12].',
              'Check the invariant’s wording: the front run now holds the original first five elements — 28, 33, 47, 55, 91 — in sorted order, and the key 12 waits untouched.',
              'Hence this single pass cost 2 comparisons and 1 shift, and the invariant is preserved for the next key.',
            ],
            answer: '2 comparisons · 1 shift — the array becomes [28, 33, 47, 55, 91, 12]',
          },
          {
            q: 'Climb the ladder. Prove by induction that $1 + 2 + \\cdots + k = k(k + 1)/2$ for every positive integer k, then evaluate the sum at $k = 8$ and say why the same closed form is the receipt for a worst-case insertion walk.',
            solution: [
              'Take the basis $k = 1$: the sum is 1 and the closed form gives $1 \\times 2 / 2 = 1$ — the first rung holds.',
              'So, assume the inductive hypothesis for some $k \\geq 1$: $1 + 2 + \\cdots + k = k(k + 1)/2$.',
              'Now, add the next integer: $k(k + 1)/2 + (k + 1) = (k + 1)(k/2 + 1) = (k + 1)(k + 2)/2$ — the same shape at $k + 1$, so the step lifts every rung to the next.',
              'Check the destination: at $k = 8$ the sum is $1 + 2 + \\cdots + 8 = 36 = 8 \\times 9 / 2$.',
              'Hence basis plus step prove the formula for every $k$; a worst-case insertion walk climbs exactly this staircase, because each new key may have to compare its way down its entire sorted run before landing.',
            ],
            answer: '$1 + 2 + \\cdots + 8 = 36 = 8 \\times 9 / 2$',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Run the 30,031 audit yourself. For the six primes 2, 3, 5, 7, 11 and 13, compute N, verify the remainder behaviour of N + 1 against every listed prime, factor N + 1, and state the honest conclusion in the exact wording this lesson demands.',
            solution: [
              'Take the product stepwise: 2 × 3 = 6, then 6 × 5 = 30, then 30 × 7 = 210, then 210 × 11 = 2,310, then 2,310 × 13 = 30,030 — so N = 30,030 and $N + 1 = 30{,}031$.',
              'So, test the first listed prime: 30,031 = 2 × 15,015 + 1, so the remainder is 1, not 0.',
              'Now, the same subtract-one argument runs against all six: 30,031 = 3 × 10,010 + 1 = 5 × 6,006 + 1 = 7 × 4,290 + 1 = 11 × 2,730 + 1 = 13 × 2,310 + 1 — every remainder is 1.',
              'Check the factorisation the engine pinned: 30,031 = 59 × 509, a composite, with both 59 and 509 absent from the list.',
              'Hence no listed prime divides $N + 1$, and $N + 1$ is not itself prime either — the honest conclusion is that $N + 1$ has a prime factor outside the list, never the careless claim that $N + 1$ is prime.',
            ],
            answer: 'N = 30,030; N + 1 = 30,031 = 59 × 509; every remainder is 1 — a prime factor outside the list',
          },
          {
            q: 'Price the pretender. On the grid-city map — depot T1(0, 0), top row T2(8, 0) and T3(16, 0), bottom row B1(4, 3), B2(12, 3) and B3(20, 3), Manhattan distances — compute the nearest-neighbour tour hop by hop and its total, then compare it with the engine’s optimal tour.',
            solution: [
              'Take the depot T1(0, 0): the distances to the unvisited stops are 7 to B1, 8 to T2, 15 to B2, 16 to T3 and 23 to B3 — the nearest is B1 at 7 blocks.',
              'So, from B1(4, 3): T2 is 7 away, B2 is 8, T3 is 15 and B3 is 16 — the nearest is T2 at 7; from T2 the nearest is B2 at 7; from B2 it is T3 at 7; from T3 it is B3 at 7.',
              'Now, every stop is visited and the van sits at B3(20, 3): the return to T1(0, 0) costs $|20 - 0| + |3 - 0| = 23$ blocks.',
              'Check the total: 7 + 7 + 7 + 7 + 7 + 23 = 35 + 23 = 58 blocks for T1 → B1 → T2 → B2 → T3 → B3 → T1.',
              'Hence the pretender costs 58 blocks while the engine’s optimal T1 → T2 → T3 → B3 → B2 → B1 → T1 costs $8 + 8 + 7 + 8 + 8 + 7 = 46$ — the rule overpays by 12.',
            ],
            answer: 'Nearest neighbour: 58 blocks, versus the optimal 46 — 12 blocks wasted',
            figures: [
              {
                caption: 'The grid-city map with both tours priced: the optimal 46-block sweep in green, the nearest-neighbour 58-block zigzag in orange with its five 7-block diagonals and the 23-block return.',
                svg: alg12CounterexampleMapSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Assemble the discipline. State the loop invariant of insertion sort precisely, then prove all three properties on an array of n keys — and say exactly what $j$ equals when the for loop ends, and why that finishes the correctness argument.',
            solution: [
              'Take the invariant: at the start of each iteration of the for loop, the subarray A[1 .. j−1] consists of the elements originally in A[1 .. j−1], but in sorted order.',
              'So, initialization: before the first pass $j = 2$, and A[1 .. 1] is a one-element subarray — trivially sorted, and trivially the original element — so the invariant holds.',
              'Now, maintenance: assume the invariant at the top of a pass; the while loop shifts every run element larger than the key one slot right, and line 8 drops the key into the gap, so A[1 .. j] is the original first $j$ elements in sorted order — and incrementing $j$ restores the invariant’s wording.',
              'Check termination: the for header runs $j = 2$ to A.length, so the loop ends with $j = n + 1$ — for the six-key witness, $j = 7$.',
              'Hence, substituting $n + 1$ for $j$: A[1 .. n] is the entire original array in sorted order — the invariant plus the termination condition is the correctness proof, QED.',
            ],
            answer: 'j = n + 1 at the end — the invariant then reads: the entire array is sorted',
          },
          {
            q: 'Craft the witness. A colleague proposes the rule ‘on any courier map, always drive to the nearest unvisited stop — it must be optimal, since every hop is the cheapest available.’ Break the claim on the grid-city map: name both tours with their costs, expose the structural reason the rule fails, and check the two properties a good counterexample must have.',
            solution: [
              'Take the pinned map: depot T1(0, 0), top row T2(8, 0) and T3(16, 0), bottom row B1(4, 3), B2(12, 3) and B3(20, 3), every hop priced in Manhattan blocks.',
              'So, run the rule: it yields the zigzag T1 → B1 → T2 → B2 → T3 → B3 → T1 at $5 \\times 7 + 23 = 58$ blocks, while the engine’s brute force over all 120 orderings certifies T1 → T2 → T3 → B3 → B2 → B1 → T1 at 46 blocks.',
              'Now, expose the structure: the five 7-block diagonals feel thrifty hop by hop, but they consume the whole city and strand the van at B3 — and the forced return costs 23 blocks, more than three diagonals’ worth — a 12-block overpayment assembled entirely from bargains.',
              'Check the two properties: verifiability — both totals are Manhattan additions any reader can confirm; simplicity — six stops, one grid, one decisive 23-block edge, all visible at a single glance on the map.',
              'Hence the pretender is broken by a small, decisive, drawable witness — the exact craft this lesson recommends, and the reason chapter 8 proves its greedy rules instead of trusting them.',
            ],
            answer: '58 versus 46 — the 23-block return is the decisive witness, and the rule is not optimal',
            figures: [
              {
                caption: 'The decisive witness drawn: the optimal 46-block tour against the nearest-neighbour 58-block zigzag, with the 23-block return edge exposed.',
                svg: alg12CounterexampleMapSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
