import type { Block } from '../../../src/data/library/types'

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
    text: 'Lesson 1.1 asked what an algorithm owes the person who runs it, and the answer came in two halves. First, a halt — on every input instance, with the correct output. Second, a cost worth paying, which 1.1 priced with its technology argument: a fast machine turns a hundred million steps into a tenth of a second, so the method you choose matters more than the machine you own. The halves are not equal partners. A fast wrong answer is still a wrong answer, and an algorithm that hangs on some inputs is a liability rather than a tool. This lesson writes the receipt for the first half: the proof.',
  },
  {
    kind: 'para',
    text: 'A proof is a demonstration that a claim follows from facts you have agreed to accept. The claim may be small — the sum of the first eight positive integers is 36 — or large — insertion sort returns a sorted array on every input — but the receipt has the same slots every time. First, a precise statement of what is being proven: a vague claim cannot be proven, only felt. Second, a set of assumptions taken as true, which the argument may use freely. Third, a chain of reasoning that carries the assumptions to the statement, one justified step at a time. Fourth, a completion marker that tells the reader the demonstration is finished and the debt is paid.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'What a proper proof contains',
    text: 'Four parts, always: (1) a precise statement of what is being proven; (2) a set of assumptions taken as true; (3) a chain of reasoning from the assumptions to the statement; and (4) the tombstone or QED marker that closes the argument. A proof is useful only when it is an honest, crisp argument — and correctness is a property that must be carefully demonstrated, because reasonable-looking algorithms can easily be incorrect.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'The statement — the precise claim, written before any argument: what exactly is being proven, and over which inputs.',
      'The assumptions — the facts taken as true: the problem’s input rules and the meaning of each computational step.',
      'The chain of reasoning — the sequence of small, justified moves that carries the assumptions to the statement.',
      'The QED marker — the tombstone that declares the demonstration complete and the claim discharged.',
    ],
  },
  {
    kind: 'para',
    text: 'It is worth being equally clear about what a proof is not. A hundred passing tests are not a proof, because the next input may be the one that breaks the method; a trace table, the audit tool of seat 1.5, records one run of one instance, while a proof must cover every instance at once. Nor is confident prose a proof: an argument that cannot say which fact it used at each step is a hope, not a receipt. Lesson 1.1 made the honest exception explicit — an incorrect algorithm with a controlled error rate can still be useful, as the primality preview there conceded — but you must first know that the algorithm is incorrect, and knowing is exactly what this lesson’s tools deliver.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The tombstone',
    text: 'The little square at the end of a proof is called the tombstone, and the initials QED stand for the Latin quod erat demonstrandum — ‘thus it is demonstrated’. Both mark the same quiet fact: the writer claims the chain of reasoning is complete, and the reader may now check every link of it, from assumption to statement.',
  },
  {
    kind: 'figure',
    caption: 'The anatomy of a proof — four slots on one receipt: the precise statement, the assumptions taken as true, the chain of reasoning that connects them, and the QED marker. The insertion-sort correctness claim of the next section fills each slot in turn.',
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
    text: 'Sorting is this book’s running example because so many programs use it as an intermediate step; the full sorting census belongs to chapter 4, and here we need only its gentlest member. Insertion sort works the way a librarian shelves a cart of returns: the front of the shelf already holds a sorted run, and each new return is compared with the run from right to left, sliding larger titles one slot over, until the return drops into its place. Our own witness array is the six-key shelf [47, 33, 91, 28, 55, 12] — the values being sorted are called keys, and every number printed in this lesson’s walk comes from this exact array.',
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
    text: 'Read the loop the way the machine does. The for header visits the keys $j = 2, 3, 4, 5, 6$ of our six-key array; at the top of each pass, A[1 .. j−1] is the sorted run and A[j .. 6] is the unsorted cart. The while loop compares the key with the run’s right end and shifts every larger element one slot to the right, in place — no second array is ever needed. When the while stops — either because it met a run element no larger than the key, or because the index ran off the run’s left edge — line 8 drops the key into the gap the shifts opened.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The loop invariant of insertion sort',
    text: 'At the start of each iteration of the for loop, the subarray A[1 .. j−1] consists of the elements originally in A[1 .. j−1], but in sorted order. The sentence carries two claims at once: the run holds exactly the original front elements — a permutation, nothing lost, nothing duplicated — and those elements are in sorted order. Prove that both claims survive every iteration, and correctness follows the moment the loop ends.',
  },
  {
    kind: 'para',
    text: 'Why bother writing such a sentence at all? Because a loop has no memory: it executes the same lines with different values, and the program’s text alone cannot tell you what is true ‘so far’. The invariant is the honest answer — a property that is true at one fixed point of every iteration, namely the top of the for loop. It is the bridge between testing and proving. A test run says the run was sorted on Thursday’s input; the invariant, once proved, says the run is sorted on every input, every day. The discipline for proving it has exactly three steps, and the GATE examination asks for them by name.',
  },
  {
    kind: 'para',
    text: '**Initialization — the invariant holds before the first iteration.** The first pass begins with $j = 2$, so the run A[1 .. 1] holds a single element, the original 47. A one-element array is sorted, trivially — there is no pair inside it that could be out of order — and it certainly consists of the original first element. The invariant is true before the loop ever runs. This trivial-looking step is the foundation of the whole argument, and skipping it is how incorrect proofs begin.',
  },
  {
    kind: 'para',
    text: '**Maintenance — each iteration preserves the invariant.** Suppose the invariant holds at the top of a pass: the front run is the original front elements, sorted. The pass lifts the key A[j], and the while loop slides every run element larger than the key one slot to the right. Those shifts move run elements within A[1 .. j] only, so nothing is lost; and when line 8 drops the key into the gap, the enlarged run A[1 .. j] is sorted — the key sits after every smaller element and before every larger one. Incrementing $j$ for the next pass restores the invariant’s exact wording.',
  },
  {
    kind: 'para',
    text: '**Termination — the loop ends, and the invariant becomes the claim.** The for header runs $j = 2$ to A.length, so when the loop ends, $j = n + 1$ — for our six keys, $j = 7$. Substitute $n + 1$ for $j$ in the invariant: the subarray A[1 .. n] consists of the elements originally in A[1 .. n], in sorted order. That subarray is the entire array, and a fully sorted permutation of the input is exactly what the sorting problem asked for. The invariant plus the termination condition yields correctness — this is the step that converts a loop-time fact into an output-time guarantee.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The while loop has its own fine print',
    text: 'A fully formal proof would state and prove a second invariant for the while loop of lines 5–7 — something like: the elements above position i are the key’s larger run-mates, already shifted right, and everything below position i is untouched. At this stage the book argues that inner loop informally, but the honest bookkeeping is worth stating now. Each iteration of the while loop costs one comparison and one shift together; an insertion that stops in the interior of the run ends on one failing comparison with no shift; an insertion that runs off the left edge of the run adds no failing comparison at all. The census table below prices the whole walk with exactly this rule.',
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
    text: 'The engine that generated this lesson’s pins also counted the walk’s costs, and the honest totals are 12 comparisons and 10 element shifts. The bookkeeping is worth internalizing, because it is the seed of chapter 2’s analysis. Each iteration of the while loop costs one comparison and one shift together — and there were exactly 10 such iterations. Two insertions stopped in the interior of the run — the key 91 on its very first test, the key 55 on its second — and each interior stop ends on one failing comparison with no accompanying shift: those two failing tests are the missing comparisons that bring the count to 12. The other three insertions, the keys 33, 28 and 12, ran the index off the left edge and stopped on the edge itself, adding no failing comparison.',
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
    text: 'Two lessons ride this table. The first is forward-looking: chapter 2 will grow such counted steps into full running-time analysis, chapter 4 returns to this very algorithm with the whole sorting census, and the trace tables of seat 1.5 record exactly such per-pass numbers by hand — which is why that seat calls its audit trail the food of invariant proofs. The second lesson is structural. The argument that produced the table has a shape — a trivial start, a step that repeats with a justification, and a close that cashes the accumulation out. That shape has a name, it is older than computers by centuries, and it is the subject of the next section.',
  },
]
