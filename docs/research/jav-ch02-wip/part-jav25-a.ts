import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// seat 25 · lesson 2.5 Searching, Sorting and Recursion in Java
// part A — the search-probes figure + the opening and the searching sections
// ---------------------------------------------------------------------------

function jav25ProbesSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 760 320" role="img" aria-label="Two search shapes on the five-cell ledger. Left panel, linear search for 388: three probe arrows step across the cells 412, 265 and 388, the first two gray misses, the third an emerald hit at index 2, while the cells 154 and 301 are never visited. Right panel, binary search for 154 on the sorted ledger 154, 265, 301, 388, 412: probe one lights the middle cell 301 amber, the window halves from five cells to two, probe two lights the middle cell 154 in emerald, and the window collapses to one cell — two probes in all.">`)
  // shared text style constant
  const ff = `font-family="ui-sans-serif, system-ui, sans-serif"`
  // ---- divider ----
  parts.push(`<line x1="372" y1="16" x2="372" y2="300" stroke="#e2e8f0" stroke-width="1"/>`)
  // ---- panel A: linear search ----
  parts.push(`<text x="24" y="30" ${ff} font-size="13" font-weight="600" fill="#1e293b">Linear search — find 388 (Chetan)</text>`)
  // probe numbers above cells 0..2
  parts.push(`<text x="52" y="56" text-anchor="middle" ${ff} font-size="12" fill="#64748b">1</text>`)
  parts.push(`<text x="114" y="56" text-anchor="middle" ${ff} font-size="12" fill="#64748b">2</text>`)
  parts.push(`<text x="176" y="56" text-anchor="middle" ${ff} font-size="12" font-weight="600" fill="#059669">3</text>`)
  // probe arrows down to cells 0..2
  parts.push(`<line x1="52" y1="60" x2="52" y2="70" stroke="#64748b" stroke-width="1.5"/><polygon points="47,68 57,68 52,74" fill="#64748b"/>`)
  parts.push(`<line x1="114" y1="60" x2="114" y2="70" stroke="#64748b" stroke-width="1.5"/><polygon points="109,68 119,68 114,74" fill="#64748b"/>`)
  parts.push(`<line x1="176" y1="60" x2="176" y2="70" stroke="#059669" stroke-width="1.5"/><polygon points="171,68 181,68 176,74" fill="#059669"/>`)
  // cells: 0,1 probed-miss · 2 hit · 3,4 untouched
  const cellA = (x: number, fill: string, stroke: string, label: string, color: string) => {
    parts.push(`<rect x="${x}" y="76" width="56" height="34" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="1.5"` : ''}/>`)
    parts.push(`<text x="${x + 28}" y="98" text-anchor="middle" ${ff} font-size="13" font-weight="600" fill="${color}">${label}</text>`)
  }
  cellA(24, '#94a3b8', '', '412', '#ffffff')
  cellA(86, '#94a3b8', '', '265', '#ffffff')
  cellA(148, '#059669', '', '388', '#ffffff')
  cellA(210, '#e2e8f0', '#94a3b8', '154', '#1e293b')
  cellA(272, '#e2e8f0', '#94a3b8', '301', '#1e293b')
  // index labels
  for (let i = 0; i <= 4; i++) {
    parts.push(`<text x="${52 + 62 * i}" y="126" text-anchor="middle" ${ff} font-size="12" fill="#64748b">${i}</text>`)
  }
  // annotations
  parts.push(`<text x="24" y="154" ${ff} font-size="12" fill="#334155">probes 1 and 2 miss: 412, then 265</text>`)
  parts.push(`<text x="24" y="174" ${ff} font-size="12" font-weight="600" fill="#059669">probe 3 hits 388 at index 2 — 3 comparisons</text>`)
  parts.push(`<text x="24" y="194" ${ff} font-size="12" fill="#334155">best case 412 at index 0: 1 comparison</text>`)
  parts.push(`<text x="24" y="214" ${ff} font-size="12" fill="#334155">worst case 154 at index 3: 4 comparisons</text>`)
  parts.push(`<text x="24" y="234" ${ff} font-size="12" fill="#334155">worst of all — target last or absent: 5</text>`)
  parts.push(`<text x="24" y="254" ${ff} font-size="12" fill="#64748b">the walk needs no sorted input</text>`)
  // ---- panel B: binary search ----
  parts.push(`<text x="392" y="30" ${ff} font-size="13" font-weight="600" fill="#1e293b">Binary search — find 154 (Divya), sorted</text>`)
  const cellB = (x: number, y: number, fill: string, stroke: string, label: string, color: string) => {
    parts.push(`<rect x="${x}" y="${y}" width="56" height="34" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="1.5"` : ''}/>`)
    parts.push(`<text x="${x + 28}" y="${y + 22}" text-anchor="middle" ${ff} font-size="13" font-weight="600" fill="${color}">${label}</text>`)
  }
  // row 1: the full sorted array, mid 2 probed (amber), discarded tail dimmed
  cellB(392, 60, '#e2e8f0', '#64748b', '154', '#1e293b')
  cellB(454, 60, '#e2e8f0', '#64748b', '265', '#1e293b')
  cellB(516, 60, '#d97706', '', '301', '#ffffff')
  cellB(578, 60, '#e2e8f0', '', '388', '#64748b')
  cellB(640, 60, '#e2e8f0', '', '412', '#64748b')
  for (let i = 0; i <= 4; i++) {
    parts.push(`<text x="${420 + 62 * i}" y="110" text-anchor="middle" ${ff} font-size="12" fill="#64748b">${i}</text>`)
  }
  parts.push(`<text x="392" y="130" ${ff} font-size="12" fill="#334155">probe 1: mid 2 = 301 — 301 > 154, keep the left half</text>`)
  // row 2: the surviving two-cell window, mid 0 probed (hit)
  cellB(392, 148, '#059669', '', '154', '#ffffff')
  cellB(454, 148, '#e2e8f0', '#94a3b8', '265', '#1e293b')
  parts.push(`<text x="524" y="169" ${ff} font-size="12" fill="#64748b">window: cells 0 and 1</text>`)
  parts.push(`<text x="392" y="200" ${ff} font-size="12" font-weight="600" fill="#059669">probe 2: mid 0 = 154 — found at index 0</text>`)
  // row 3: the collapsed single cell
  cellB(392, 218, '#059669', '', '154', '#ffffff')
  parts.push(`<text x="462" y="239" ${ff} font-size="12" fill="#334155">window 5 cells → 2 → 1 — two probes in all</text>`)
  parts.push(`<text x="392" y="270" ${ff} font-size="12" fill="#64748b">the sorted precondition makes the halving honest</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks25a: Block[] = [
  { kind: 'heading', text: 'The Algorithmic Spine, in Java' },
  {
    kind: 'para',
    text: 'The Sahyadri Trek Club’s ledger has lived in one int array since lesson 2.4: five logged distances, {412, 265, 388, 154, 301}, one cell per member. So far the club has only walked it — summing it to 1,520 km, averaging it to the mean 304.0, picking out the maximum 412 and the minimum 154. This lesson asks the three questions that turn a pile of numbers into a working tool: where exactly does a given value sit, how do we put the whole array in order, and what happens when a method solves a big problem by handing a smaller piece of it to itself. Each question has a classic Java answer, and each answer is a loop shape you can trace by hand.',
  },
  {
    kind: 'para',
    text: 'That last clause is the discipline of this seat, because a division of labor governs the whole subject. The Algorithms shelf on the same bookcase owns the theory — the formal proofs that selection sort really sorts, the merge argument, the growth-rate census that O notation pins down. This chapter owns the Java of it: the loops, the index arithmetic, the int division, the frames on the call stack — the machinery that makes the algorithms run on a real array inside a real method. When this lesson says binary search needs at most 20 probes on a million sorted entries, the Algorithms shelf owes you the proof; what you get here is the honest walk on the club’s five cells plus the Java idioms that scale up to the million. The two cross-reference each other on purpose, so nothing is proved twice and nothing is asserted without a home.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Two shelves, one contract',
    text: 'The division of labor is a contract, not a courtesy. The Algorithms shelf proves the theory — the O notation, the merge invariant, the halving bound. This chapter owns the Java — the loop shapes, the (low + high) / 2 midpoint arithmetic, the call stack a recursion climbs. An exam that asks you to count probes or passes is asking for this seat’s craft; an exam that asks you to prove a growth rate is asking for that shelf’s. Keep the receipts separate and you will never double-count your knowledge — or mistake a trace for a proof.',
  },
  {
    kind: 'table',
    caption: 'The standing ledger — the season’s logged kilometres, one cell per member (the chapter’s pinned roster)',
    head: ['Member', 'City', 'Tier', 'Age', 'Fee', 'km logged'],
    rows: [
      ['Asha', 'Pune', 'G', '34', '2,400', '412'],
      ['Bala', 'Nashik', 'T', '28', '1,800', '265'],
      ['Chetan', 'Pune', 'M', '41', '2,000', '388'],
      ['Divya', 'Delhi', 'T', '25', '1,800', '154'],
      ['Esha', 'Delhi', 'G', '31', '2,400', '301'],
    ],
  },
  {
    kind: 'para',
    text: 'The chapter carries this array in two states. The raw state, the join order {412, 265, 388, 154, 301}, has Asha’s cell first and Esha’s last, and it is the state a plain walk must face. The sorted state, {154, 265, 301, 388, 412}, is the one the sorting algorithms build later in this lesson, and it is the state binary search demands before it will run honestly. The distance a value travels between those two states is the whole story of the section on sorting; the probes that find values inside either state are the story of the next section.',
  },
  {
    kind: 'algorithm',
    title: 'The ledger in both states, as Java holds it',
    lines: [
      { code: 'int[] km = {412, 265, 388, 154, 301};', note: 'the raw ledger — join order, five cells, length fixed at creation' },
      { code: 'int[] sorted = {154, 265, 301, 388, 412};', note: 'the sorted state — Divya first, Asha last' },
      { code: 'int n = km.length; // 5', note: 'the honest size law of lesson 2.4 — length is decided once' },
    ],
    note: 'Two int arrays, five cells each — the same numbers in two orders, and every algorithm in this lesson runs on one of them.',
  },
  {
    kind: 'para',
    text: 'The club’s first algorithmic question is the humblest: where does Chetan’s 388 actually sit? The question looks trivial — you can see the value in the third cell — but a program cannot see; a program can only compare. Searching is the craft of answering where-questions with nothing but comparisons, and Java has exactly two classic shapes for it on arrays: the linear walk, which works on any array whatsoever, and the binary halving, which works only on a sorted one. Both are loops. The difference is what the loop is allowed to know when it starts.',
  },
  { kind: 'heading', text: 'Searching: The Walk and the Halving' },
  {
    kind: 'para',
    text: 'Linear search — the sequential search of the textbooks — is the walk: start at index 0, compare the cell’s value against the target, return the index on a match, step right otherwise, and report failure once the last cell has said no. The word linear is arithmetic, not decoration: in the worst case the walk visits all n cells, one comparison each, so the cost grows in a straight line with the array’s length. Nothing about the data is assumed — no order, no preparation, no structure — which is exactly why the walk is always available and rarely the last word. The code is one loop, the same shape you have traced since lesson 2.2.',
  },
  {
    kind: 'algorithm',
    title: 'findLinear — the walk, in Java',
    lines: [
      { code: 'static int findLinear(int[] a, int target) {' },
      { code: '    for (int i = 0; i < a.length; i++) {', note: 'one cell per iteration — the walk itself' },
      { code: '        if (a[i] == target) {' },
      { code: '            return i; // the walk stops on the hit', note: 'the moment of the hit: the loop exits with the index in hand' },
      { code: '        }' },
      { code: '    }' },
      { code: '    return -1; // every cell visited — absent', note: 'the not-found sentinel: -1 is not a legal index, so it can never be confused with a real answer' },
      { code: '}' },
    ],
    note: 'findLinear(km, 388) returns 2; findLinear(km, 999) would return -1 — the sentinel for a value the ledger never logged.',
  },
  {
    kind: 'para',
    text: 'Run findLinear(km, 388) and the walk makes exactly three comparisons. The first reads a[0], Asha’s 412 — not 388 — so the loop steps on. The second reads a[1], Bala’s 265 — still not 388 — and steps on again. The third reads a[2], Chetan’s 388; the equality finally holds; the method returns 2 on the spot. Found at index 2 with 3 comparisons, and the cells holding 154 and 301 are never even glanced at.',
  },
  {
    kind: 'para',
    text: 'The same walk on other targets lays out the cost spectrum the Algorithms shelf will later name the best case and the worst case. Hunting Asha’s 412 is the best case: the very first cell matches, one comparison, done. Hunting Divya’s 154 is a longer walk — 412, 265, 388, 154 — four comparisons, because 154 lives at index 3 and every cell in front of it must clear first. And the worst walk on this array belongs to Esha’s 301 in the last cell: five comparisons, one per cell, reachable only by stepping past all four earlier cells. One law falls out of the census: a linear search’s cost is the target’s index plus one, and position is the whole story.',
  },
  {
    kind: 'table',
    caption: 'The comparison census for findLinear on the raw ledger',
    head: ['Target', 'Cells compared, in walk order', 'Index found', 'Comparisons'],
    rows: [
      ['412 (Asha)', '412', '0', '1'],
      ['388 (Chetan)', '412, 265, 388', '2', '3'],
      ['154 (Divya)', '412, 265, 388, 154', '3', '4'],
      ['301 (Esha)', '412, 265, 388, 154, 301', '4', '5'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the comparison column top to bottom and the arithmetic is unmistakable: the count is always the index plus one, because the walk cannot reach index i without first clearing the i cells in front of it. That is the honesty of linear search — the cost tracks position — and it is also the ceiling on its usefulness. If the ledger held a million members and the one you needed sat last, the walk would make a million comparisons, sorted or not. Order changes nothing for a walk; order changes everything for the halving that follows.',
  },
  {
    kind: 'figure',
    caption:
      'The two search shapes on the club’s ledger. Left — the linear walk for 388: three numbered probes step left to right, miss on 412 and 265, and hit 388 at index 2; cells 3 and 4 are never visited. Right — the binary halving for 154 on the sorted ledger: probe 1 lights the middle cell 301, the window halves from five cells to two, probe 2 lights the middle cell 154, and the window collapses to one cell — two probes in all.',
    svg: jav25ProbesSvg(),
  },
  {
    kind: 'para',
    text: 'Binary search earns its speed by refusing to look at most of the array. It maintains a window — a low index and a high index, the stretch of cells where the answer may still live — and at every step it compares the target with the middle cell of that window. One comparison closes the case three ways: a match ends the search, a middle value too small discards the left half, a middle value too large discards the right half. The window halves at every step, which is why a million sorted entries cost at most 20 probes — a bound the Algorithms shelf proves and this lesson borrows with its receipt attached.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The precondition: binary search demands order',
    text: 'Binary search is only correct on a sorted array. The moment the window halves, the method is betting on one promise: every cell left of the middle is smaller than or equal to the middle value, and every cell right of it is larger. On an unsorted array that promise is false; the halving can discard the very half that holds the target, and the search can report a present value as absent. No compiler checks this precondition and no runtime does either — it is a duty the caller owes the method. Sort first; then halve.',
  },
  {
    kind: 'algorithm',
    title: 'findBinary — the halving, in Java',
    lines: [
      { code: 'static int findBinary(int[] a, int target) {' },
      { code: '    int low = 0;', note: 'the window opens on the whole array' },
      { code: '    int high = a.length - 1;' },
      { code: '    while (low <= high) {', note: 'an empty window — low past high — ends the hunt' },
      { code: '        int mid = (low + high) / 2; // int division truncates', note: 'the probe: the window’s middle cell' },
      { code: '        if (a[mid] == target) {' },
      { code: '            return mid; // the hit' },
      { code: '        } else if (a[mid] < target) {' },
      { code: '            low = mid + 1; // discard the left half', note: 'the middle is too small — the target, if present, lives right' },
      { code: '        } else {' },
      { code: '            high = mid - 1; // discard the right half', note: 'the middle is too large — the target, if present, lives left' },
      { code: '        }' },
      { code: '    }' },
      { code: '    return -1; // the window emptied — absent' },
      { code: '}' },
    ],
    note: 'The window shrinks every iteration, so the loop terminates; on the sorted ledger findBinary(sorted, 154) returns 0 and findBinary(sorted, 412) returns 4.',
  },
  {
    kind: 'para',
    text: 'Two pieces of Java honesty live inside that loop, and both of them decide probe counts. First, the midpoint is computed with int division: (low + high) / 2 truncates toward zero — the same 7 / 2 = 3 behavior lesson 2.1 pinned — so a two-cell window hands the probe its left cell. Second, the window edges move past the middle, to mid + 1 and mid - 1, never merely to mid: the probe has already established that the middle cell is not the target, so keeping it in the window would be a wasted revisit. Every probe count this lesson reports is a consequence of those two lines, which is exactly why the exams keep asking about them.',
  },
  {
    kind: 'formula',
    name: 'the binary-search midpoint',
    latex: 'mid = (low + high) / 2',
    note: 'Integer division truncates: the middle of a two-cell window is its left cell — (0 + 1) / 2 = 0 in int arithmetic.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Trace the binary-search probes on the sorted ledger',
    steps: [
      'Take the sorted ledger {154, 265, 301, 388, 412} and two targets from the roster: Esha’s 301 and Divya’s 154.',
      'So, hunt 301 first: the window opens full, low 0 to high 4, and the first probe computes mid = (0 + 4) / 2 = 2 and reads a[2] = 301 — the hit arrives immediately, and the method returns 2 after 1 comparison.',
      'Now, hunt 154: the same first probe lands on mid 2 and reads 301; since 301 > 154, the right half is discarded and high drops to mid - 1 = 1, leaving a two-cell window over indices 0 and 1.',
      'Check the second probe: mid = (0 + 1) / 2 = 0 — int division truncates 1 / 2 to 0 — and a[0] = 154, so the method returns 0 after 2 comparisons.',
      'Hence the probe census on this array: 301 costs 1 probe, 154 costs 2, and no target can cost more than 3, because $\\log_2 5 \\approx 2.32$ puts the honest worst-case band at 2 to 3 probes.',
    ],
    answer: '301: found at mid 2 with 1 comparison; 154: found at mid 0 with 2 comparisons — the window halved 5 cells → 2 → 1.',
  },
  {
    kind: 'para',
    text: 'The cost census deserves one breath of summary. Linear search is O(n): the walk may touch every cell, and on five cells that is a bargain — on a million it is a pilgrimage. Binary search is O(log n): each probe halves the window, and the halving ladder over 1,000,000 sorted entries bottoms out after at most 20 probes, since the base-2 logarithm of 1,000,000 is about 19.93. The O notation itself — what it promises, what it deliberately ignores, and how such claims are proved — is the Algorithms shelf’s property; what Java contributes is the loop shape that earns the claim. Borrowed results are labelled borrowed; that is how the chapters stay honest with each other.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Count the probes — a standing exam shape',
    text: 'The AP CS A course and the OCA/OCP registers both love search questions in one form: given the array and the target, count the probes. The discipline is mechanical but the traps are real. Write the window down, compute the midpoint with int division, decide which half survives, number every probe — and stop counting the instant one hits. Watch for the sorted precondition quietly missing from the setup, and remember the count the exam wants is comparisons, not cells merely glanced at.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'linear search', def: 'the walk — compare each cell from index 0 onward, return the index on a match, -1 after the last cell; correct on any array, worst case n comparisons.' },
      { term: 'probe', def: 'one comparison inside a search — one cell read against the target; the unit the exams count.' },
      { term: 'binary search', def: 'the halving — compare the target with the middle of a window, discard half, repeat; correct only on a sorted array.' },
      { term: 'the sorted precondition', def: 'the caller’s duty to hand binary search ordered data — unchecked by javac and by the JVM; a false promise makes the halving discard the half that holds the target.' },
      { term: 'best case, worst case', def: 'the luckiest and unluckiest inputs for a fixed algorithm — 1 comparison for the linear walk finding 412 at index 0, n for a target in the last cell or absent.' },
    ],
  },
]
