import type { Block, Lesson } from '../../src/data/library/types'
export const blocks25a: Block[] = [
  { kind: 'heading', text: 'Three Questions, Three Loops, in Java' },
  {
    kind: 'para',
    text: 'The Sahyadri Trek Club keeps its numbers in one int array. You met it in lesson 2.4. Five logged distances, one cell per member: {412, 265, 388, 154, 301}. So far the club has only walked through it — summing it to 1,520 km, averaging it to the mean 304.0, picking out the maximum 412 and the minimum 154. Now this lesson asks the three questions that turn a pile of numbers into a working tool. Where exactly does a given value sit? How do we put the whole array in order? And what happens when a method solves a big problem by handing a smaller piece of it to itself? Each question has a classic Java answer. Each answer is a loop shape you can trace by hand.',
  },
  {
    kind: 'para',
    text: 'That last question needs one honest note first, because a division of labor governs the whole subject. The Algorithms shelf on the same bookcase owns the theory — the formal proofs that selection sort really sorts, the merge argument, the growth-rate census that **O notation** (the big-O shorthand for how a cost grows as the input grows) pins down. This chapter owns the Java of it: the loops, the index arithmetic, the int division, and the **frames** on the **call stack** — one frame is one call’s own slot, and the call stack is the JVM’s tray-pile of them — the machinery that makes the algorithms run on a real array inside a real method. When this lesson says the fast halving — binary search, which arrives two sections down — needs at most 20 **probes** (a probe is one comparison, one peek at one cell) on a million sorted entries, the Algorithms shelf owes you the proof. What you get here is the honest walk on the club’s five cells, plus the Java idioms that scale up to the million. The two cross-reference each other on purpose. Nothing is proved twice, and nothing is said without a home.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Two shelves, one contract',
    text: 'The division of labor is a contract, not a courtesy. The Algorithms shelf proves the theory — the O notation, the merge invariant, the halving bound. This chapter owns the Java — the loop shapes, the (low + high) / 2 midpoint arithmetic, the call stack a self-calling method climbs (that self-calling trick is recursion, the last section of this lesson). An exam that asks you to count probes or passes is asking for this seat’s craft. An exam that asks you to prove a growth rate is asking for that shelf’s. Keep the two receipts separate. Then you will never double-count your knowledge — and never mistake a trace for a proof.',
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
    text: 'The chapter carries this array in two states. The raw state is the join order {412, 265, 388, 154, 301}: Asha’s cell first, Esha’s last. That is the state a plain walk must face. The sorted state is {154, 265, 301, 388, 412}. The sorting algorithms build it later in this lesson, and binary search demands it before it will run honestly. How far a value travels between those two states — that is the whole story of the sorting section. The probes that find values inside either state — that is the story of the next section.',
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
    text: 'The club’s first algorithmic question is the humblest one. Where does Chetan’s 388 actually sit? The question looks trivial — you can see the value in the third cell. But a program cannot see. A program can only compare. So searching is the craft of answering where-questions with nothing but comparisons. Java has exactly two classic shapes for it on arrays. One is the linear walk: it works on any array whatsoever. The other is the binary halving: it works only on a sorted one. Both are loops. The difference is what the loop is allowed to know when it starts.',
  },
  { kind: 'heading', text: 'Searching: The Walk and the Halving' },
  {
    kind: 'para',
    text: 'Picture looking for your favourite marble in a row of pockets. You check the first pocket. Not there. The second. Not there. You keep going until you find it. **Linear search** — the textbooks also call it sequential search — is exactly that walk: start at index 0, compare the cell’s value against the target, return the index on a match, step right otherwise, and report failure once the last cell has said no. Why the word linear? It is arithmetic, not decoration. In the worst case the walk visits all n cells, one comparison each, so the cost grows in a straight line with the array’s length. Nothing about the data is assumed — no order, no preparation, no structure. That is exactly why the walk is always available, and rarely the last word. The code is one loop, the same shape you have traced since lesson 2.2.',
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
    text: 'Run findLinear(km, 388) and the walk makes exactly three comparisons. Can you see why before you read on? The first reads a[0], Asha’s 412 — not 388 — so the loop steps on. The second reads a[1], Bala’s 265 — still not 388 — and steps on again. The third reads a[2], Chetan’s 388. Now the equality finally holds, and the method returns 2 on the spot. Found at index 2 with 3 comparisons. And the cells holding 154 and 301 are never even glanced at.',
  },
  {
    kind: 'para',
    text: 'The same walk on other targets lays out the luck spectrum. The Algorithms shelf will later name its two ends the **best case** and the **worst case** — the luckiest and unluckiest inputs for a fixed algorithm. Hunting Asha’s 412 is the best case here: the very first cell matches, one comparison, done. Hunting Divya’s 154 is a longer walk — 412, 265, 388, 154 — four comparisons, because 154 lives at index 3 and every cell in front of it must clear first. And the worst walk on this array belongs to Esha’s 301 in the last cell: five comparisons, one per cell. You can only get there by stepping past all four earlier cells. One small law falls out of the census: a linear search’s cost is the target’s index plus one, and position is the whole story.',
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
    text: 'Read the comparison column top to bottom. The pattern is unmistakable: the count is always the index plus one. Why? Because the walk cannot reach index i without first clearing the i cells in front of it. That is the honesty of linear search — the cost tracks position. It is also the ceiling on its usefulness. Suppose the ledger held a million members, and the one you needed sat last. The walk would make a million comparisons, sorted or not. Order changes nothing for a walk. Order changes everything for the halving that follows.',
  },
  {
    kind: 'figure',
    caption:
      'The two search shapes on the club’s ledger. Left — the linear walk for 388: three numbered probes step left to right, miss on 412 and 265, and hit 388 at index 2; cells 3 and 4 are never even visited. Right — the binary halving for 154 on the sorted ledger: probe 1 lights the middle cell 301, the window halves from five cells to two, then probe 2 lights the middle cell 154, and the window collapses to one cell — two probes in all.',
    svg: jav25ProbesSvg(),
  },
  {
    kind: 'para',
    text: 'Now the fast one. Have you played the guess-my-number game? A friend thinks of a number from 1 to 100. You guess 50. The friend says higher — and in one guess you have thrown away fifty numbers. **Binary search** — the halving — earns its speed exactly that way: by refusing to look at most of the array. It keeps a **window** — a low index and a high index, the stretch of cells where the answer may still live. At every step it compares the target with the middle cell of that window. One comparison closes the case three ways. A match ends the search. A middle value too small discards the left half. A middle value too large discards the right half. The window halves at every step. That is why a million sorted entries cost at most 20 probes — a bound the Algorithms shelf proves, and this lesson borrows with its receipt attached.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The precondition: binary search demands order',
    text: 'Binary search is only correct on a sorted array. In five-year-old words: the halving only plays fair when the row is already in order, smallest to largest — like a phone book, or a shelf of books lined up by height. The moment the window halves, the method is betting on one promise. Every cell left of the middle is smaller than or equal to the middle value. Every cell right of it is larger. On an unsorted array that promise is false. The halving can then discard the very half that holds the target, and the search can report a present value as absent — a lie told by accident. And nobody polices this promise: no compiler checks it, and no runtime does either. It is a duty the caller owes the method — **the sorted precondition**. Sort first. Then halve.',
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
    text: 'Two pieces of Java honesty live inside that loop. Both of them decide probe counts. First, the midpoint is computed with int division: (low + high) / 2 truncates toward zero — the same 7 / 2 = 3 behavior lesson 2.1 pinned — so a two-cell window hands the probe its left cell. Second, the window edges move past the middle, to mid + 1 and mid - 1. Never merely to mid. Why not? The probe has already established that the middle cell is not the target, so keeping it in the window would be a wasted revisit. Every probe count this lesson reports follows from those two lines. That is exactly why the exams keep asking about them.',
  },
  {
    kind: 'formula',
    name: 'the binary-search midpoint',
    latex: 'mid = (low + high) / 2',
    note: 'Integer division cuts the tail off: the middle of a two-cell window is its left cell — (0 + 1) / 2 = 0 in int arithmetic.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Count the binary-search probes on the sorted ledger',
    steps: [
      'Take the sorted ledger {154, 265, 301, 388, 412}. Two targets from the roster: Esha’s 301 and Divya’s 154.',
      'So, hunt 301 first. The window opens full, low 0 to high 4. The first probe computes mid = (0 + 4) / 2 = 2 and reads a[2] = 301 — the hit arrives at once, and the method returns 2 after 1 comparison.',
      'Now, hunt 154. The same first probe lands on mid 2 and reads 301. Since 301 > 154, the right half is discarded and high drops to mid - 1 = 1, leaving a two-cell window over indices 0 and 1.',
      'Check the second probe: mid = (0 + 1) / 2 = 0 — int division truncates 1 / 2 to 0 — and a[0] = 154. So the method returns 0 after 2 comparisons.',
      'Hence the probe census on this array: 301 costs 1 probe, 154 costs 2, and no target can cost more than 3, because $\\log_2 5 \\approx 2.32$ puts the honest worst-case band at 2 to 3 probes.',
    ],
    answer: '301: found at mid 2 with 1 comparison; 154: found at mid 0 with 2 comparisons — the window halved 5 cells → 2 → 1.',
  },
  {
    kind: 'para',
    text: 'The cost census deserves one small breath of summary. Linear search is O(n): the walk may touch every cell. On five cells that is a bargain. On a million it is a pilgrimage. Binary search is O(log n): each probe halves the window, and the halving ladder over 1,000,000 sorted entries bottoms out after at most 20 probes, since the base-2 logarithm of 1,000,000 is about 19.93. And the O notation itself — what it promises, what it deliberately ignores, how such claims are proved — is the Algorithms shelf’s property. What Java contributes is the loop shape that earns the claim. Borrowed results wear their borrowed label. That is how the chapters stay honest with each other.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Count the probes — a standing exam shape',
    text: 'The AP CS A course and the OCA/OCP registers both love search questions in one form. Given the array and the target: count the probes. The discipline is mechanical, but the traps are real. Write the window down. Compute the midpoint with int division. Decide which half survives. Number every probe. And stop counting the instant one hits. Watch for the sorted precondition quietly missing from the setup — that is the trap, not the answer. And remember: the count the exam wants is comparisons, not cells merely glanced at.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'linear search', def: 'the walk: peek into each cell from index 0 onward, one by one. Return the index on a match, -1 after the last cell says no. Correct on any array at all, worst case n comparisons.' },
      { term: 'probe', def: 'one comparison inside a search — one cell read against the target. It is the unit the exams love to count.' },
      { term: 'binary search', def: 'the halving: compare the target with the middle cell of a window, throw away half, repeat. Correct only on a sorted array — no exceptions.' },
      { term: 'the sorted precondition', def: 'the caller’s duty to hand binary search ordered data. Nobody checks it — not javac, not the JVM. A false promise makes the halving discard the very half that holds the target.' },
      { term: 'best case, worst case', def: 'the luckiest and the unluckiest inputs for a fixed algorithm. On this ledger: 1 comparison for the walk finding 412 at index 0, n for a target in the last cell or absent.' },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 25 part part-jav25-b.ts
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// seat 25 · lesson 2.5 Searching, Sorting and Recursion in Java
// part B — the selection-sort passes figure + the sorting section
// ---------------------------------------------------------------------------

function jav25PassesSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 780 392" role="img" aria-label="Selection sort’s four passes on the ledger, drawn as four panels. Each panel shows the array before the pass — green cells the sorted prefix, the amber cell the minimum the scan found — and the array after the pass below it, with a purple arc marking the swap. Pass 1 trades 154 with 412; pass 2 finds 265 already minimal and swaps nothing; pass 3 trades 301 with 388; pass 4 trades 388 with 412; the final row is all green — sorted.">`)
  const ff = `font-family="ui-sans-serif, system-ui, sans-serif"`
  parts.push(`<text x="24" y="20" ${ff} font-size="12" fill="#64748b">green = sorted prefix · amber = the scan’s minimum · purple arc = the swap</text>`)

  // one 5-cell row; returns nothing, pushes cells
  const row = (x0: number, y: number, vals: number[], prefix: number, minIdx: number, dim: boolean[]) => {
    for (let i = 0; i < 5; i++) {
      const x = x0 + 50 * i
      let fill = '#e2e8f0'
      let stroke = '#94a3b8'
      let color = '#1e293b'
      if (i < prefix) {
        fill = '#059669'
        stroke = ''
        color = '#ffffff'
      } else if (i === minIdx) {
        fill = '#d97706'
        stroke = ''
        color = '#ffffff'
      }
      if (dim[i] && fill === '#e2e8f0') {
        stroke = ''
        color = '#64748b'
      }
      parts.push(`<rect x="${x}" y="${y}" width="46" height="30" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="1.5"` : ''}/>`)
      parts.push(`<text x="${x + 23}" y="${y + 20}" text-anchor="middle" ${ff} font-size="13" font-weight="600" fill="${color}">${vals[i]}</text>`)
    }
  }
  const swapArc = (xa: number, xb: number, yCells: number) => {
    const y = yCells - 4
    const yc = y - 22
    parts.push(`<path d="M ${xa} ${y} Q ${(xa + xb) / 2} ${yc} ${xb} ${y}" fill="none" stroke="#7c3aed" stroke-width="1.5"/>`)
    parts.push(`<polygon points="${xa - 6},${y - 4} ${xa + 6},${y - 4} ${xa},${y + 4}" fill="#7c3aed"/>`)
    parts.push(`<polygon points="${xb - 6},${y - 4} ${xb + 6},${y - 4} ${xb},${y + 4}" fill="#7c3aed"/>`)
  }
  const bracket = (x0: number, k: number, y: number, label: string, color: string) => {
    const w = 50 * (k - 1) + 46
    parts.push(`<path d="M ${x0} ${y - 4} L ${x0} ${y + 2} L ${x0 + w} ${y + 2} L ${x0 + w} ${y - 4}" fill="none" stroke="${color}" stroke-width="2"/>`)
    parts.push(`<text x="${x0 + w / 2}" y="${y + 18}" text-anchor="middle" ${ff} font-size="12" font-weight="600" fill="${color}">${label}</text>`)
  }
  const sideLabel = (x: number, y: number, t: string) => {
    parts.push(`<text x="${x}" y="${y}" ${ff} font-size="12" fill="#64748b">${t}</text>`)
  }

  // ---- panel 1: pass 1 (top-left) ----
  parts.push(`<text x="24" y="48" ${ff} font-size="13" font-weight="600" fill="#1e293b">Pass 1 — scan cells 0 to 4, minimum 154</text>`)
  row(24, 80, [412, 265, 388, 154, 301], 0, 3, [false, false, false, false, false])
  swapArc(47, 197, 80)
  sideLabel(280, 98, 'before')
  for (let i = 0; i < 5; i++) {
    parts.push(`<text x="${47 + 50 * i}" y="124" text-anchor="middle" ${ff} font-size="12" fill="#64748b">${i}</text>`)
  }
  row(24, 136, [154, 265, 388, 412, 301], 1, -1, [false, false, false, false, false])
  sideLabel(280, 154, 'after')
  bracket(24, 1, 176, 'sorted: 1', '#059669')

  // ---- panel 2: pass 2 (top-right) ----
  parts.push(`<text x="402" y="48" ${ff} font-size="13" font-weight="600" fill="#1e293b">Pass 2 — scan cells 1 to 4, minimum 265</text>`)
  row(402, 80, [154, 265, 388, 412, 301], 1, 1, [false, false, false, false, false])
  parts.push(`<text x="402" y="124" ${ff} font-size="12" fill="#64748b">no swap — 265 already sits at the front of the scan</text>`)
  sideLabel(658, 98, 'before')
  row(402, 136, [154, 265, 388, 412, 301], 2, -1, [false, false, false, false, false])
  sideLabel(658, 154, 'after')
  bracket(402, 2, 176, 'sorted: 2', '#059669')

  // ---- panel 3: pass 3 (bottom-left) ----
  parts.push(`<text x="24" y="232" ${ff} font-size="13" font-weight="600" fill="#1e293b">Pass 3 — scan cells 2 to 4, minimum 301</text>`)
  row(24, 264, [154, 265, 388, 412, 301], 2, 4, [false, false, false, false, false])
  swapArc(147, 247, 264)
  sideLabel(280, 282, 'before')
  row(24, 320, [154, 265, 301, 412, 388], 3, -1, [false, false, false, false, false])
  sideLabel(280, 338, 'after')
  bracket(24, 3, 360, 'sorted: 3', '#059669')

  // ---- panel 4: pass 4 (bottom-right) ----
  parts.push(`<text x="402" y="232" ${ff} font-size="13" font-weight="600" fill="#1e293b">Pass 4 — scan cells 3 to 4, minimum 388</text>`)
  row(402, 264, [154, 265, 301, 412, 388], 3, 4, [false, false, false, false, false])
  swapArc(575, 625, 264)
  sideLabel(658, 282, 'before')
  row(402, 320, [154, 265, 301, 388, 412], 5, -1, [false, false, false, false, false])
  sideLabel(658, 338, 'after')
  bracket(402, 5, 360, 'sorted: all 5 — 4 passes, 3 swaps', '#059669')

  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks25b: Block[] = [
  { kind: 'heading', text: 'Sorting: Four Passes to Order' },
  {
    kind: 'para',
    text: 'Why sort at all? Because order is something you buy — and what it buys is the halving. Think of a phone book: you find a name fast only because the book is already in order. Binary search’s 20-probe promise on a million entries is available only to arranged data. The sorted array is the ticket. Sorting is the price of the ticket. The club has its own reasons too. A ranked ledger answers who logged the most, with no special maximum walk. It reads the season in one glance, lightest training load to heaviest. And it lets the distance file line up row by row with the city records. This lesson builds the order twice by hand. Once by hunting the smallest value again and again. Once by sliding each new value into its place, like a card into your hand. Then it shows the one-line industrial call the platform ships for the job.',
  },
  {
    kind: 'para',
    text: 'Here is the first picture. Line five friends up by height. Find the shortest friend, and walk them to the far left. Now find the shortest of who is left, and walk them to the next spot. Keep going. That is **selection sort**: it grows a **sorted prefix** — the left-hand cells already in final order, like the finished edge of a jigsaw — from the left edge of the array. An **invariant** — a statement that stays true at every step — carries the whole argument: after **pass** k (one round of the sort), the first k cells hold the k smallest ledger values, in order. Each pass scans the unsorted region to the right of the prefix, finds its minimum, and swaps that minimum into position k. The prefix grows by exactly one cell. For an array of n cells the work is n - 1 passes. Why not n? Because when one cell remains unsorted, it must already be the largest — there is nowhere larger left to stand. So the club’s five cells need 4 passes. And the honest surprise of this algorithm is how few of those passes actually move anything.',
  },
  {
    kind: 'algorithm',
    title: 'selectionSort — the prefix grows, in Java',
    lines: [
      { code: 'static void selectionSort(int[] a) {' },
      { code: '    for (int i = 0; i < a.length - 1; i++) {', note: 'passes 0 through a.length - 2 — the last cell lands sorted for free' },
      { code: '        int min = i; // the champion so far' },
      { code: '        for (int j = i + 1; j < a.length; j++) {', note: 'the scan — every unsorted cell challenges the champion' },
      { code: '            if (a[j] < a[min]) {' },
      { code: '                min = j; // a smaller value claims the crown' },
      { code: '            }' },
      { code: '        }' },
      { code: '        int swap = a[i];' },
      { code: '        a[i] = a[min];' },
      { code: '        a[min] = swap;', note: 'the trade — a self-swap when min == i, which moves nothing' },
      { code: '    }' },
      { code: '}' },
    ],
    note: 'The scan shrinks by one cell every pass; the swap is at most one per pass — the census this lesson counts is 4 passes and 3 real swaps on the ledger.',
  },
  {
    kind: 'para',
    text: 'Watch the ledger pass by pass. Pass 1 scans all five cells for the minimum. It finds Divya’s 154 at index 3, and trades it with the 412 at index 0. The array becomes {154, 265, 388, 412, 301}, and the sorted prefix is one cell old. Pass 2 scans indices 1 through 4. The minimum it finds is 265 — already sitting at index 1. Nothing moves. The code’s swap is a self-swap, a trade with itself, and the honest count records zero swaps for this pass. Pass 3 scans indices 2 through 4. It finds 301 at index 4, and trades it with the 388 at index 2, giving {154, 265, 301, 412, 388}. Pass 4 scans the last two cells. It finds 388 at index 4, and trades it with 412. The ledger arrives at {154, 265, 301, 388, 412}. Four passes in all — and only 3 of them moved anything.',
  },
  {
    kind: 'para',
    text: 'Notice what each pass does not do. It never re-examines the prefix. Once 154 sits in cell 0, no later pass reads that cell again. The invariant guarantees it is finished, and the scan starts at i + 1 precisely to honor that guarantee. This is the first algorithm in the chapter whose loop bounds are not 0 to a.length - 1. The inner scan’s job shrinks as the outer loop succeeds. Read the two loops together — the growing i, the shrinking j — and you are reading the algorithm. The figure below draws all four passes, with the prefix in green and each pass’s chosen minimum in amber.',
  },
  {
    kind: 'figure',
    caption:
      'Selection sort’s four passes on the ledger. In each panel the top row is the array before the pass — green cells are the finished sorted prefix, the amber cell is the minimum the scan found — and the purple arc marks the swap. The bottom row is the array after the pass, with the grown prefix bracketed. Pass 1 trades 154 into cell 0. Pass 2 finds 265 already minimal and swaps nothing. Pass 3 trades 301 with 388. Pass 4 trades 388 with 412. Four passes, 3 real swaps — and the ledger is sorted.',
    svg: jav25PassesSvg(),
  },
  {
    kind: 'table',
    caption: 'The pass census for selection sort on the ledger',
    head: ['Pass', 'Scan range', 'Minimum found', 'Action', 'Array after the pass'],
    rows: [
      ['1', 'cells 0 to 4', '154 at index 3', '154 trades with 412', '{154, 265, 388, 412, 301}'],
      ['2', 'cells 1 to 4', '265 at index 1', 'none — already in place', '{154, 265, 388, 412, 301}'],
      ['3', 'cells 2 to 4', '301 at index 4', '301 trades with 388', '{154, 265, 301, 412, 388}'],
      ['4', 'cells 3 to 4', '388 at index 4', '388 trades with 412', '{154, 265, 301, 388, 412}'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 2. Count the selection-sort swaps, pass by pass',
    steps: [
      'Take the raw ledger {412, 265, 388, 154, 301}. The pass rule is short: scan the unsorted region, then trade its minimum to the region’s left edge.',
      'So, pass 1 scans cells 0 to 4. The champion starts at 412. It drops to 265. It drops again to 154 — the minimum lives at index 3. The trade exchanges cells 0 and 3, leaving {154, 265, 388, 412, 301}. That is swap number 1.',
      'Now, pass 2 scans cells 1 to 4, and 265 already fronts that region. 388 loses to 265. 412 loses. 301 loses. The minimum is 265 at index 1, the trade is a self-swap, and the honest count records nothing.',
      'Check pass 3: the region over cells 2 to 4 holds 388, 412 and 301. The minimum is 301 at index 4. Cells 2 and 4 trade — swap number 2 — and the array becomes {154, 265, 301, 412, 388}.',
      'Then pass 4 scans cells 3 and 4. It finds 388 at index 4, and trades it with 412 — swap number 3. The ledger closes at {154, 265, 301, 388, 412}.',
      'Hence: 4 passes and 3 swaps, and the pass census confirms that only pass 2 sat still.',
    ],
    answer: '4 passes, 3 swaps — pass 2 trades nothing; passes 1, 3 and 4 each trade exactly one pair; the final array is {154, 265, 301, 388, 412}.',
  },
  {
    kind: 'para',
    text: 'Now the card player’s way. You hold a few cards in order. You pick up a new one. You slide it left past the bigger cards, one slot at a time, until it fits. That is **insertion sort** — the card player’s algorithm — and it walks the same road in the opposite shoe. Where selection sort scans ahead and trades the minimum backward, insertion sort takes the next unsorted value — call it the key, the one card in your hand right now — and walks it leftward past larger values. It stops when it meets a smaller one, or the wall at index 0. Written with adjacent swaps, each leftward step is a trade between neighbors: the key slides left one cell at a time. The sorted prefix still grows one cell per pass. But the passes now do different amounts of work, because how far the key travels depends on how disordered the ledger happens to be at that spot. A nearly sorted array barely makes it work at all.',
  },
  {
    kind: 'algorithm',
    title: 'insertionSort — the swap-adjacent walk, in Java',
    lines: [
      { code: 'static void insertionSort(int[] a) {' },
      { code: '    for (int i = 1; i < a.length; i++) {', note: 'pass i takes cell i’s value as the key' },
      { code: '        int j = i;' },
      { code: '        while (j > 0 && a[j - 1] > a[j]) {', note: 'the wall test: stop at index 0 or at a smaller neighbor — && short-circuits, as lesson 2.2 pinned' },
      { code: '            int swap = a[j - 1];' },
      { code: '            a[j - 1] = a[j];' },
      { code: '            a[j] = swap; // trade with the left neighbor' },
      { code: '            j--;' },
      { code: '        }' },
      { code: '    }' },
      { code: '}' },
    ],
    note: 'Every pass ends with the prefix one cell longer and still in order — the same invariant selection sort maintains, reached by neighbor-sized steps.',
  },
  {
    kind: 'para',
    text: 'The same ledger under insertion sort tells a different counting story — with the same ending. Pass 1 takes the key 265 and trades it left past 412: one adjacent swap, leaving {265, 412, 388, 154, 301}. Pass 2 takes the key 388, trades it past 412, and stops at the wall of 265 — one swap again, leaving {265, 388, 412, 154, 301}. Pass 3 takes the key 154 and walks it all the way home: past 412, past 388, past 265 — three swaps — leaving {154, 265, 388, 412, 301}. Pass 4 takes the key 301, trades it past 412 and past 388, and stops behind 265 — two swaps. The final array is the familiar {154, 265, 301, 388, 412}, reached in 4 passes and 7 adjacent swaps. More trades than selection sort’s 3 — but every one of them a tiny neighbor-sized step.',
  },
  {
    kind: 'table',
    caption: 'The pass census for insertion sort on the ledger',
    head: ['Pass', 'Key', 'Adjacent swaps', 'Array after the pass'],
    rows: [
      ['1', '265', '1 — past 412', '{265, 412, 388, 154, 301}'],
      ['2', '388', '1 — past 412', '{265, 388, 412, 154, 301}'],
      ['3', '154', '3 — past 412, 388, 265', '{154, 265, 388, 412, 301}'],
      ['4', '301', '2 — past 412, 388', '{154, 265, 301, 388, 412}'],
    ],
  },
  {
    kind: 'para',
    text: 'Put the two censuses side by side, and the lesson’s honest arithmetic stands out. Both algorithms made 4 passes. Both arrived at {154, 265, 301, 388, 412}. Yet selection sort spent 3 swaps while insertion sort spent 7. Neither number is a verdict. Why not? A swap is a different unit in the two programs — a long-range trade in one, a neighbor-step in the other. And the real cost census — which shape wins as arrays grow, and by how much — is the Algorithms shelf’s to prove. What this chapter owns is the trace: the pass you can number, the swap you can point at, the invariant you can check after every line. And that trace is exactly what the exam registers will ask you to produce.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Merge sort, named — and left to its owning shelf',
    text: 'The third classic sort deserves its name here: **merge sort**. Picture a deck of cards. Split it in half. Sort each small pile. Then zip the two piles together, always taking the smaller front card. That is the whole idea: split the array in half, sort each half, and interleave the two sorted halves by repeatedly taking the smaller front value. On the club’s five cells the split census is pinned: 5 splits as 2 + 3, the 3 splits again as 1 + 2, and everything bottoms out at single cells after 3 levels of splitting — the base-2 logarithm of 5 is about 2.32, and the ceiling gives 3. Why does the interleaving always yield one fully sorted array? That question — the invariant the merge step preserves — is a proof, and proofs of that shape live on the Algorithms shelf. This chapter names the algorithm, counts its splits, and honors the border. The Java you would write for it is two loops you already own, plus the recursion that is the next section of this very lesson.',
  },
  {
    kind: 'para',
    text: 'When the club actually needs the ledger sorted, the honest everyday Java move is the bench the platform ships: **Arrays.sort**. It takes the array and rearranges it in place — the same array object, its cells reassigned — which makes it an **in-place sort**: a sort that rearranges the given array’s own cells rather than building a new array. Under the hood it uses an industrial-strength quicksort variant tuned for primitive arrays. One caution rides along, straight from lesson 2.4’s two-worlds honesty. In place means the original order is gone. And since the join order is itself information — who arrived first — the careful move is to sort a copy and keep the original untouched. The Arrays utility bench holds the printer too: Arrays.toString renders an array as one bracketed, comma-separated line. That is how every trace in this lesson would look on a console.',
  },
  {
    kind: 'algorithm',
    title: 'The industrial bench — Arrays.sort and its printer',
    lines: [
      { code: 'int[] ranking = Arrays.copyOf(km, km.length);', note: 'a copy — the join order survives the sort' },
      { code: 'Arrays.sort(ranking);', note: 'in place: ranking’s own cells are reassigned into order' },
      { code: 'System.out.println(Arrays.toString(ranking));', note: 'the printer — one line, brackets, commas' },
    ],
    note: 'The console line reads [154, 265, 301, 388, 412] — the sorted state, produced without a hand-written loop.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Count-the-passes — the free-response habit',
    text: 'AP CS A and the OCA/OCP registers ask sorting questions in one shape. Given this array and this algorithm: what does the array look like after pass k? And how many swaps happen in total? The habit that scores is the one this section drilled. Draw the row of cells. Mark the sorted prefix. Scan the rest for the minimum — or walk the key left. Write the array after each pass. Only then count. Students lose points guessing the count. Nobody loses points drawing five boxes. Draw first. Count second.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'selection sort', def: 'grow a sorted prefix by scanning the unsorted region for its minimum and trading it to the region’s left edge. It needs n - 1 passes, and only the passes whose minimum was not already in place trade.' },
      { term: 'pass', def: 'one round of a sorting algorithm. In selection sort: one scan-and-trade that grows the prefix by one cell. In insertion sort: one key’s walk leftward.' },
      { term: 'sorted prefix', def: 'the left-hand cells already in final order. It is the invariant both hand sorts maintain, and it grows by exactly one cell per pass.' },
      { term: 'insertion sort', def: 'take each key and trade it left past larger neighbors until it lands. On the ledger: 4 passes and 7 adjacent swaps — the same sorted result as selection sort.' },
      { term: 'in-place sort', def: 'a sort that rearranges the given array’s own cells rather than building a new array. The original order is not preserved — so sort a copy when the order matters.' },
      { term: 'merge sort', def: 'split, sort each half, interleave the sorted halves. On 5 cells the split census is 5 → 2 + 3 → singles over 3 levels — the proof lives on the Algorithms shelf.' },
    ],
  },
  {
    kind: 'para',
    text: 'There is one more way to repeat work in Java. It does not use a loop keyword at all. Imagine passing five heavy bags down a line of friends: each friend keeps one and hands the rest on. A method can do that with itself — call itself, handing a smaller piece of the problem to a fresh copy of its own code. The technique is **recursion**, and it is the backbone of half the algorithms on the Algorithms shelf, merge sort included. It is also where the call stack — the tray-pile of frames you met at the top of this lesson, quietly working since chapter 1 — finally steps into the light. The ledger’s sum, the one the for loop computed as 1,520 in lesson 2.4, is about to be computed again. This time from the inside out.',
  },
]

// ---------------------------------------------------------------------------
// seat 25 part part-jav25-c.ts
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// seat 25 · lesson 2.5 Searching, Sorting and Recursion in Java
// part C — the recursion-stack figure, the solution figures, the close,
//          the quiz and the exercises
// ---------------------------------------------------------------------------

function jav25StackSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 780 380" role="img" aria-label="The recursive sum as a call stack. Left: five frames, sum(km,0) through sum(km,4), stacked top to bottom, each waiting on the call below it; the bottom frame is the base case — one cell left — returning 301. Right: the unwind rail — 154 plus 301 is 455, 388 plus 455 is 843, 265 plus 843 is 1,108, and 412 plus 1,108 is 1,520 — with up arrows showing answers climbing back to the top frame.">`)
  const ff = `font-family="ui-sans-serif, system-ui, sans-serif"`
  parts.push(`<text x="24" y="26" ${ff} font-size="13" font-weight="600" fill="#1e293b">The recursive sum — five calls, then four additions</text>`)
  // ---- left column: the frames ----
  const frame = (y: number, l1: string, l2: string, base: boolean) => {
    const fill = base ? '#059669' : '#e2e8f0'
    const stroke = base ? '#059669' : '#94a3b8'
    parts.push(`<rect x="24" y="${y}" width="330" height="42" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`)
    parts.push(`<text x="40" y="${y + 18}" ${ff} font-size="13" font-weight="600" fill="${base ? '#ffffff' : '#1e293b'}">${l1}</text>`)
    parts.push(`<text x="40" y="${y + 34}" ${ff} font-size="12" fill="${base ? '#ffffff' : '#334155'}">${l2}</text>`)
  }
  frame(50, 'sum(km, 0)', 'waiting on 412 + sum(km, 1)', false)
  frame(112, 'sum(km, 1)', 'waiting on 265 + sum(km, 2)', false)
  frame(174, 'sum(km, 2)', 'waiting on 388 + sum(km, 3)', false)
  frame(236, 'sum(km, 3)', 'waiting on 154 + sum(km, 4)', false)
  frame(298, 'sum(km, 4)', 'base case: one cell left — returns 301', true)
  // call arrows in the gaps between frames
  const gaps = [92, 154, 216, 278]
  for (const g of gaps) {
    parts.push(`<line x1="36" y1="${g + 4}" x2="36" y2="${g + 10}" stroke="#2563eb" stroke-width="1.5"/><polygon points="31,${g + 10} 41,${g + 10} 36,${g + 16}" fill="#2563eb"/>`)
    parts.push(`<text x="48" y="${g + 14}" ${ff} font-size="12" fill="#2563eb">call</text>`)
  }
  parts.push(`<text x="24" y="364" ${ff} font-size="12" fill="#64748b">the stack grows downward — the base case is the floor</text>`)
  // ---- right column: the unwind rail ----
  parts.push(`<text x="400" y="40" ${ff} font-size="13" font-weight="600" fill="#1e293b">the unwind — answers climb back up</text>`)
  const chip = (y: number, text: string, final: boolean) => {
    const fill = final ? '#059669' : '#e2e8f0'
    const stroke = final ? '#059669' : '#94a3b8'
    parts.push(`<rect x="400" y="${y}" width="336" height="42" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`)
    parts.push(`<text x="568" y="${y + 26}" text-anchor="middle" ${ff} font-size="13" font-weight="600" fill="${final ? '#ffffff' : '#1e293b'}">${text}</text>`)
  }
  chip(236, 'sum(km, 3) completes: 154 + 301 = 455', false)
  chip(174, 'sum(km, 2) completes: 388 + 455 = 843', false)
  chip(112, 'sum(km, 1) completes: 265 + 843 = 1,108', false)
  chip(50, 'sum(km, 0) completes: 412 + 1,108 = 1,520', true)
  // up arrows between chips
  for (const g of [92, 154, 216]) {
    parts.push(`<line x1="748" y1="${g + 16}" x2="748" y2="${g + 8}" stroke="#059669" stroke-width="1.5"/><polygon points="743,${g + 10} 753,${g + 10} 748,${g + 4}" fill="#059669"/>`)
  }
  // the long rise from the base case to the lowest chip
  parts.push(`<line x1="748" y1="334" x2="748" y2="290" stroke="#059669" stroke-width="1.5"/><polygon points="743,292 753,292 748,286" fill="#059669"/>`)
  parts.push(`<text x="740" y="336" text-anchor="end" ${ff} font-size="12" fill="#059669">301 rises</text>`)
  parts.push(`<text x="400" y="298" ${ff} font-size="12" fill="#64748b">the base case answers first — its 301 rises</text>`)
  parts.push(`<text x="400" y="318" ${ff} font-size="12" fill="#64748b">four additions later, the top frame returns 1,520</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

function jav25LadderSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 760 316" role="img" aria-label="The halving ladder for one million sorted entries. The start rung holds one million cells; probe 1 halves it to 500,000; probe 2 to 250,000; probe 3 to 125,000; an ellipsis rung shows every probe halving the survivors; after k probes the window is halved k times over; the window reaches one cell — 20 probes at most; and the bound rung reads log2 of one million is about 19.93, so at most 20 probes. A note contrasts the linear walk that could need all one million cells.">`)
  const ff = `font-family="ui-sans-serif, system-ui, sans-serif"`
  parts.push(`<text x="24" y="26" ${ff} font-size="13" font-weight="600" fill="#1e293b">The halving ladder — one million sorted entries</text>`)
  parts.push(`<line x1="64" y1="44" x2="64" y2="272" stroke="#94a3b8" stroke-width="2"/>`)
  parts.push(`<line x1="304" y1="44" x2="304" y2="272" stroke="#94a3b8" stroke-width="2"/>`)
  const rung = (y: number, fill: string, inner: string, right: string, color: string, bold: boolean) => {
    parts.push(`<rect x="64" y="${y}" width="240" height="18" rx="3" fill="${fill}"/>`)
    parts.push(`<text x="184" y="${y + 13}" text-anchor="middle" ${ff} font-size="12" font-weight="600" fill="#ffffff">${inner}</text>`)
    parts.push(`<text x="320" y="${y + 13}" ${ff} font-size="12"${bold ? ' font-weight="600"' : ''} fill="${color}">${right}</text>`)
  }
  rung(52, '#334155', 'start', '1,000,000 cells — the full sorted window', '#334155', false)
  rung(80, '#64748b', 'probe 1', 'halves it — 500,000 cells left', '#334155', false)
  rung(108, '#64748b', 'probe 2', '250,000 cells left', '#334155', false)
  rung(136, '#64748b', 'probe 3', '125,000 cells left', '#334155', false)
  parts.push(`<text x="184" y="170" text-anchor="middle" ${ff} font-size="14" fill="#64748b">…</text>`)
  parts.push(`<text x="320" y="170" ${ff} font-size="12" fill="#64748b">every probe halves the survivors — the ladder keeps going</text>`)
  rung(192, '#64748b', 'probe k', 'after k probes the window is halved k times over', '#334155', false)
  rung(220, '#059669', 'one cell', 'the window is down to 1 cell — 20 probes at most', '#059669', true)
  rung(248, '#d97706', 'the bound', 'log2(1,000,000) ≈ 19.93 → at most 20 probes', '#d97706', true)
  parts.push(`<text x="24" y="296" ${ff} font-size="12" fill="#334155">linear search could need all 1,000,000 cells — the O(n) walk beside the O(log n) halving</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

function jav25FallSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 760 340" role="img" aria-label="Factorial with the base case deleted. Left column: frames fact(5), fact(4), fact(3), an ellipsis, fact(1) marked with a dashed emerald outline as the missing floor, then fact(0) and fact(-1), each wanting the next call; a red band at the bottom reads StackOverflowError — the frame budget is spent. Right column: the reasons — each caller parks a return address, no frame can be discarded, the fix is returning 1 when n reaches 1, and past the floor the countdown sails into the negatives with no ground.">`)
  const ff = `font-family="ui-sans-serif, system-ui, sans-serif"`
  parts.push(`<text x="24" y="26" ${ff} font-size="13" font-weight="600" fill="#1e293b">The floorless fall — factorial with no base case</text>`)
  const frame = (y: number, stroke: string, dash: string, label: string, labelColor: string) => {
    parts.push(`<rect x="24" y="${y}" width="300" height="28" rx="4" fill="#e2e8f0"${dash ? ` stroke="${stroke}" stroke-width="1.5" stroke-dasharray="5 3"` : ` stroke="${stroke}" stroke-width="1.5"`}/>`)
    parts.push(`<text x="40" y="${y + 18}" ${ff} font-size="12" font-weight="600" fill="${labelColor}">${label}</text>`)
  }
  frame(48, '#94a3b8', '', 'fact(5) — wants 5 × fact(4)', '#1e293b')
  frame(84, '#94a3b8', '', 'fact(4) — wants 4 × fact(3)', '#1e293b')
  frame(120, '#94a3b8', '', 'fact(3) — wants 3 × fact(2)', '#1e293b')
  parts.push(`<rect x="24" y="156" width="300" height="28" rx="4" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>`)
  parts.push(`<text x="174" y="174" text-anchor="middle" ${ff} font-size="12" fill="#64748b">… the descent continues …</text>`)
  frame(192, '#059669', 'dash', 'fact(1) — the floor belongs here', '#1e293b')
  frame(228, '#d97706', '', 'fact(0) — wants 0 × fact(-1)', '#1e293b')
  frame(264, '#dc2626', '', 'fact(-1) — still falling, no ground', '#1e293b')
  parts.push(`<text x="344" y="42" ${ff} font-size="13" font-weight="600" fill="#1e293b">why it cannot stop</text>`)
  parts.push(`<text x="344" y="66" ${ff} font-size="12" fill="#334155">fact(5) cannot answer until fact(4) does</text>`)
  parts.push(`<text x="344" y="102" ${ff} font-size="12" fill="#334155">every caller parks a return address</text>`)
  parts.push(`<text x="344" y="138" ${ff} font-size="12" fill="#334155">the JVM keeps every frame — none discarded</text>`)
  parts.push(`<text x="344" y="174" ${ff} font-size="12" fill="#64748b">the descent repeats — no line says stop</text>`)
  parts.push(`<text x="344" y="210" ${ff} font-size="12" font-weight="600" fill="#059669">the fix: return 1 the moment n reaches 1</text>`)
  parts.push(`<text x="344" y="246" ${ff} font-size="12" fill="#d97706">past the floor, the countdown sails on</text>`)
  parts.push(`<text x="344" y="282" ${ff} font-size="12" fill="#dc2626">into the negatives — Esha’s ladder, no ground</text>`)
  parts.push(`<rect x="24" y="302" width="712" height="26" rx="4" fill="#dc2626"/>`)
  parts.push(`<text x="380" y="320" text-anchor="middle" ${ff} font-size="13" font-weight="600" fill="#ffffff">StackOverflowError — the frame budget is spent</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks25c: Block[] = [
  { kind: 'heading', text: 'Recursion: The Method That Calls Itself' },
  {
    kind: 'para',
    text: 'Home picture first: a row of Russian dolls. Open the big doll — inside is a smaller doll. Open that one — a smaller doll again. The tiniest doll does not open. It is solid. Recursion is a method calling itself on a smaller version of the same problem, and the shape is always two-part. A **base case** — the solid tiniest doll, the smallest version, which the method answers directly. And a **recursive case**, which shrinks the problem by one step and hands the shrunken version to a fresh call of the same method. The definition sounds circular, doesn’t it? It stops sounding circular when you notice it is a countdown. Every call lands one step closer to the base case, and the countdown is what keeps the circle from closing. Java needs no special syntax for it. An ordinary method whose body contains its own name is already a recursion.',
  },
  {
    kind: 'para',
    text: 'The club’s total — the 1,520 km the for loop of lesson 2.4 accumulated — is the natural first recursion. Why? An array sum has a beautifully self-similar shape. The sum of the whole ledger is Asha’s 412 plus the sum of the four-cell tail {265, 388, 154, 301}. That tail’s sum is 265 plus the sum of {388, 154, 301}. And so on, down to a single cell, whose sum is simply its own value. Do you see the repeating shape? The sum of many cells is defined in terms of the sum of fewer cells — exactly one fewer each time — until the definition lands on the base case and stops shrinking.',
  },
  {
    kind: 'algorithm',
    title: 'The recursive sum — five calls, four additions',
    lines: [
      { code: 'static int sum(int[] a, int start) {' },
      { code: '    if (start == a.length - 1) {' },
      { code: '        return a[start]; // the base case: one cell left', note: 'the floor — a one-cell view sums to itself, no call needed' },
      { code: '    }' },
      { code: '    return a[start] + sum(a, start + 1); // shrink by one', note: 'the recursive case: hold a[start], trust the tail to the next call' },
      { code: '}' },
    ],
    note: 'sum(km, 0) computes 1,520 — the same total the loop produced, by a different road.',
  },
  {
    kind: 'para',
    text: 'Run sum(km, 0) and the calls stack up — five of them. The first call takes the whole ledger. It cannot answer yet, because it needs sum(km, 1) first. So it waits, holding 412 aside. The second call takes the four-cell view and likewise waits on sum(km, 2), holding 265 aside. The third holds 388 aside and waits on sum(km, 3). The fourth holds 154 aside and waits on sum(km, 4). Then the fifth call opens on a one-cell view — Esha’s 301. This is the base case: it answers 301 immediately, calling nothing. Five calls deep, and the descent is over.',
  },
  {
    kind: 'figure',
    caption:
      'The recursive sum as a call stack. Left — the five frames of sum, each one waiting on the call below it; the bottom frame is the base case, one cell left, which answers 301 all by itself. Right — the unwind: the base case’s 301 rises, and each waiting frame completes its deferred addition — 154 + 301 = 455, then 388 + 455 = 843, then 265 + 843 = 1,108 — until the top frame closes the computation with 412 + 1,108 = 1,520. Five calls, four additions.',
    svg: jav25StackSvg(),
  },
  {
    kind: 'para',
    text: 'Then the answers climb back up — the **unwind**, the rising half of a recursion, when the base case’s answer returns through the waiting frames and each one finishes its paused work. The base case’s 301 returns to the fourth call, which completes its waiting addition: 154 + 301 = 455. That 455 returns to the third call: 388 + 455 = 843. Up again: 265 + 843 = 1,108. And the topmost call finally closes the ledger: 412 + 1,108 = 1,520. The same total the loop computed — arriving from the bottom instead of the top. What makes all this possible is the call stack, the JVM’s stack of frames: one frame per call, each holding its own return address and its own waiting values. Exactly the machinery chapter 1 promised the runtime would provide. The stack is why recursion works. And — as this section’s warning will show — the stack is also recursion’s budget.',
  },
  {
    kind: 'para',
    text: 'Now take away the array and keep the countdown. You get the **factorial** — the product of a countdown. Mathematicians write it 5!, read aloud as five factorial, and its value is 5 × 4 × 3 × 2 × 1 = 120. As a recursion it is the sum’s twin. The factorial of 5 needs the factorial of 4. The factorial of 4 needs the factorial of 3. And so on, down to the factorial of 1, which the base case answers directly as 1. Then the products climb back up the stack — 2 × 1 = 2, then 3 × 2 = 6, then 4 × 6 = 24, then 5 × 24 = 120. Five frames, four multiplications, one answer.',
  },
  {
    kind: 'algorithm',
    title: 'The recursive factorial — the countdown',
    lines: [
      { code: 'static int fact(int n) {' },
      { code: '    if (n <= 1) {' },
      { code: '        return 1; // the floor — the countdown lands', note: 'the base case: fact(1) answers 1 and calls nothing' },
      { code: '    }' },
      { code: '    return n * fact(n - 1); // shrink by one', note: 'hold n, trust the smaller countdown to the next call' },
      { code: '}' },
    ],
    note: 'fact(5) computes 120: the frames fact(5), fact(4), fact(3), fact(2), fact(1) — the last one the base case.',
  },
  {
    kind: 'para',
    text: 'Factorials climb fast, and honesty about that climb is part of the craft. The countdown from 5 is toy-sized. But every extra factor multiplies the product by the next integer, and the product races toward the int range pinned in lesson 2.1 — the same 32-bit ceiling that wraps at its extremes. What does a working programmer do? The Core Java ground itself shows the move: when a probability computation needs factorials too big for int, it reaches for BigInteger, the arbitrary-length integer class, where multiplication is a method call rather than the * operator. The lesson is the one the wraparound circle taught back then. Know your type’s ceiling before you trust your loop — or your recursion.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The base-case law — every descent needs a floor',
    text: 'Delete the base case and the method never stops calling. Try to picture it. fact would sail past 1, past 0, into negative arguments forever — except the JVM does not have forever. Every call parks a frame on the call stack. Frames are not free. And the pile dies as **StackOverflowError** — the error the JVM throws when the frame budget is spent, the pinned fate of floorless recursion. Esha’s ladder is the picture to keep: every step down needs a ground to land on, and the base case is that ground. So here is the rule. Before you write any recursive method, write the line that stops it.',
  },
  {
    kind: 'para',
    text: 'The most famous recursion is also the most instructive trap. The Fibonacci recurrence defines each value as the sum of the two before it — fib(5) is fib(4) plus fib(3), all the way down to base cases — and fib(5) = 5 lands correctly by the countdown. So where is the trap? Look at the shape of the call tree. fib(5) needs fib(4) and fib(3). But fib(4) also needs fib(3). And fib(3) appears again beneath both. The naive tree recomputes fib(2) three times before the arithmetic is done. Work repeats. Calls multiply. The cost grows explosively — the exponential honesty the Algorithms shelf quantifies, then repairs with **memoization**, the notebook idea: keep a little list of answers already computed, and never compute one twice. The Java lesson stands on its own. Two recursive calls per frame is a tree, not a chain. And trees of calls must be counted before they are trusted.',
  },
  {
    kind: 'algorithm',
    title: 'The naive Fibonacci — the caution',
    lines: [
      { code: 'static int fib(int n) {' },
      { code: '    if (n <= 1) {' },
      { code: '        return n; // the base cases: fib(0) = 0, fib(1) = 1' },
      { code: '    }' },
      { code: '    return fib(n - 1) + fib(n - 2); // two calls — a tree, not a chain', note: 'each frame spawns two more — the recomputation census is the Algorithms shelf’s' },
      { code: '}' },
    ],
    note: 'fib(5) returns 5, correctly, while silently recomputing fib(2) three times inside its call tree.',
  },
  {
    kind: 'para',
    text: 'None of this says recursion is the better tool for the ledger. The sum, the maximum, the count — the chapter’s flat walks — are cleaner as loops, and Java’s for-each makes them nearly self-writing. Recursion earns its keep where the problem itself is nested: a tree of trails inside trails, a folder of folders, the divide-and-conquer shapes — merge sort among them — where each call genuinely handles a smaller, independent piece. The working discipline is to know both roads to every repeated computation. The loop that accumulates across the array. The recursion that hands the tail to itself. The exam registers, true to form, will ask you to trace both.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'recursion', def: 'a method calling itself on a smaller version of the same problem. Always two parts: a base case answered directly, and a recursive case that shrinks by one step.' },
      { term: 'base case', def: 'the smallest version a recursive method answers without calling itself — the floor of the descent. Two floors from this lesson: the sum’s one-cell view, the factorial’s n ≤ 1.' },
      { term: 'call stack', def: 'the JVM’s tray-pile of frames — one frame per method call, each holding its return address and its own local values. The machinery that makes recursion work.' },
      { term: 'frame', def: 'one call’s slot on the call stack. It is created at the call, held while the callee runs, and discarded when the call returns.' },
      { term: 'unwind', def: 'the rising half of a recursion — the base case’s answer returning through the waiting frames, each one completing its paused work: 455, then 843, then 1,108, then 1,520.' },
      { term: 'StackOverflowError', def: 'the error the JVM throws when the call stack’s frame budget is spent — the fate of every recursion that forgets its base case.' },
    ],
  },
  { kind: 'heading', text: 'The Three Rules to Keep' },
  {
    kind: 'para',
    text: 'This lesson carried three rules, and all three are exam shapes as much as engineering habits. First, the sorted precondition: binary search is honest only on ordered data, and the duty to order it belongs to the caller. Second, the base case: every recursion needs its floor, and the two questions that catch floorless code early are, what is the smallest version, and who answers it? Third, the cost census: the probe counts, the pass counts, the swap counts — the honest arithmetic that separates a lucky trace from a guaranteed one. The Algorithms shelf hands you the proofs. The AP CS A recursion unit and the OCA/OCP predict-the-output questions hand you exactly these traces.',
  },
  {
    kind: 'para',
    text: 'With this lesson the chapter’s data arc closes. Lesson 2.1 pinned the types. Lesson 2.2 pinned the control flow that walks them. Lesson 2.3, the strings that name the trails. Lesson 2.4, the arrays that hold the ledger. And lesson 2.5, the algorithms that search it, order it and recompute it: the linear 3-comparison find, the binary 1-probe mid hit, the selection sort’s 4 passes and 3 swaps, the recursive 5-call sum. Six lessons — five seats and the review — form the whole. The spine reads types → control flow → strings → arrays → algorithms → census. The AP CS A unit list is now fully walked too: types, boolean logic, selection, loops, arrays including the two-dimensional trips matrix, and exactly this seat’s searching, sorting and recursion.',
  },
  {
    kind: 'para',
    text: 'One step remains before the club’s programs stop being paperwork and start being a system. Every array so far has held primitives or strings. Chapter 3 gives the ledger classes of its own — Trail objects with a name, a height and a trip count; Member objects with a tier and a fee. The arrays of references from lesson 2.4 become arrays of objects, sortable by any field the class exposes. And here is the quiet promise: the searching and sorting of this lesson will not change shape. Order will still be a precondition. The base case will still be a floor. The probe counts will still be counted one comparison at a time. The structures stay fundamental — that is the chapter’s promise and its title.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The raw ledger {412, 265, 388, 154, 301} goes to findLinear. The target is Divya’s 154. How many comparisons does the walk make — and at which index does it return?',
        options: [
          '1 comparison, returning index 3 — the smallest value always gets found first.',
          '3 comparisons, returning index 2 — the walk copies the Chetan trace.',
          '4 comparisons, returning index 4 — the walk visits every cell once.',
          '5 comparisons, returning index 3 — a five-cell array always costs five comparisons.',
          '4 comparisons, returning index 3 — the walk clears 412, 265 and 388 before it reads the hit at index 3.',
        ],
        answer: 4,
        explain:
          'The walk compares cell by cell from index 0. 412 is not 154. 265 is not 154. 388 is not 154 — three misses. The fourth comparison reads a[3] = 154, so the loop returns 3 on the spot, never touching index 4. Option 0 confuses value with position: the smallest value sits at index 3, and only the lucky 412 at index 0 gives a 1-comparison find. Option 1 pastes Chetan’s 388 trace — found at index 2 with 3 comparisons — onto the wrong target. Option 2 gets the count right but not the index: the walk stops on the hit, the hit is at index 3, and index 4 holds Esha’s 301, never read. Option 3 forgets the early return — five comparisons happen only when the target sits in the last cell or is absent, and here the hit stops the walk at four.',
      },
      {
        q: 'On the sorted ledger {154, 265, 301, 388, 412}, findBinary goes hunting for 301. What exactly do the probes do?',
        options: [
          'It probes index 0 first, because the window’s low end starts at 0.',
          'Two probes: mid 2 reads 301, then the search starts over linearly from index 0, just to be sure.',
          'Three probes: mid 2, then mid 1, then mid 0, walking down to the target.',
          'Five probes — binary search must look at every cell before it can answer.',
          'One probe: mid = (0 + 4) / 2 = 2, a[2] is exactly 301, and the method returns 2 right there.',
        ],
        answer: 4,
        explain:
          'The window opens full, low 0 to high 4. The midpoint is (0 + 4) / 2 = 2 in int arithmetic. a[2] = 301 equals the target, so the search returns 2 after a single comparison — the lucky one-probe case pinned on this array. Option 0 mistakes the window’s edge for its middle. Option 1 invents a linear fallback that no binary search performs — and the honest two-probe story belongs to the 154 trace. Option 2 walks down the array as if probing could continue after a hit: the first probe already answered, and the worst case on five cells is 3 probes (the 412 hunt), not this one. Option 3 throws away the whole point of halving — binary search never inspects every cell, and a million sorted entries cost at most 20 probes.',
      },
      {
        q: 'Selection sort runs on the raw ledger {412, 265, 388, 154, 301}. How many passes does it finish, and how many swaps does it make?',
        options: [
          '4 passes and 3 swaps.',
          '5 passes and 4 swaps.',
          '4 passes and 4 swaps.',
          '3 passes and 2 swaps.',
          '5 passes and 5 swaps.',
        ],
        answer: 0,
        explain:
          'Each pass grows the sorted prefix by one cell. The last cell lands for free, so five cells need 4 passes — a.length - 1 in the loop. Pass 1 trades 154 with 412. Pass 3 trades 301 with 388. Pass 4 trades 388 with 412. Pass 2 finds 265 already minimal, so the honest count is 3 swaps. Option 1 adds a useless fifth pass and miscounts pass 2 as a trade. Option 2 keeps the right pass count but forgets that pass 2 is a self-swap that moves nothing. Option 3 stops early — after 3 passes the array still reads {154, 265, 301, 412, 388}, and 388 must yet trade with 412 — and it undercounts the swaps. Option 4 double-errors: the fifth pass would scan a one-cell region, and most passes trade at most once, never all of them.',
      },
      {
        q: 'The recursive sum computes 1,520 over the ledger, with a one-element base case. How many calls to sum does the computation take?',
        options: [
          '4 calls — one per element after the first, because the first element is added outside.',
          '6 calls — the five elements plus one more call on the empty tail.',
          '10 calls — every pair of neighbors needs its own call.',
          '5 calls — the descent opens windows of size 5, 4, 3, 2 and 1, the last one the base case, and four unwinds add the waiting values.',
          '1 call — the method loops internally and never really recurses.',
        ],
        answer: 3,
        explain:
          'The descent is sum(km, 0) through sum(km, 4): five frames, one per element, because each call holds one cell’s value aside. The fifth call opens on a one-cell view — the base case, returning 301 directly. Then four unwinds climb: 154 + 301 = 455, 388 + 455 = 843, 265 + 843 = 1,108, 412 + 1,108 = 1,520. Option 0 would leave the last element unvisited — every element needs its frame. Option 1 honestly describes the other classic formulation, an empty-tail base case that returns 0 on an empty window; that version does take 6 calls, but this lesson pinned the one-element floor. Option 2 invents pairwise calls — nothing in the method works on pairs. Option 4 denies the mechanism: each call is a separate frame with its own return address, the opposite of an internal loop.',
      },
      {
        q: 'A club member hands findBinary an UNSORTED copy of the ledger by mistake, then searches for a value that is present. What happens?',
        options: [
          'The compiler rejects the call — javac proves the argument array is unsorted.',
          'The program compiles and runs, but the halving can throw away the half that holds the target, so the search may report -1 for a value that is present.',
          'The JVM throws ArrayIndexOutOfBoundsException on the first probe.',
          'The method quietly sorts the array before probing.',
          'The loop never terminates — the missing order traps it forever.',
        ],
        answer: 1,
        explain:
          'The sorted precondition is a duty of the caller, checked by no one. javac checks types, not order, so the call is perfectly legal — option 0 is wrong. The probes stay in bounds, because mid is always between low and high, so nothing crashes — option 2 is wrong. The failure is an answer-shaped lie, not an exception: a middle value that means nothing can send the window away from the target, and the loop ends with an empty window and -1 reported for a value that is there. Option 3 invents a sort that findBinary — which only reads — never performs. Option 4 is wrong about termination: every iteration either returns or shrinks the window by at least one cell, so low eventually passes high. The discipline stands: sort first, then halve.',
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
            q: 'Trace findLinear on the raw ledger for Esha’s 301. List every comparison the walk makes in order. Name the index it returns. State the comparison count. Why is this the worst case for a five-cell array?',
            solution: [
              'Take the raw ledger {412, 265, 388, 154, 301}. The walk starts at index 0 and moves right one cell per comparison, stopping only on a hit.',
              'So, the walk compares a[0] = 412 with 301 — no match. Then a[1] = 265 — no. Then a[2] = 388 — no. Then a[3] = 154 — no.',
              'Now, a[4] = 301 equals the target, so the loop returns 4 at once. There is no fifth cell to visit after it.',
              'Check the tally: the comparisons were 412, 265, 388, 154, 301 — five of them, one per cell from index 0 to 4.',
              'Hence the walk makes 5 comparisons and returns 4 — the worst case, cost n on n cells, because the target sits in the very last cell and every earlier cell must clear first. Contrast the pinned 388 trace (3 comparisons, index 2) and Divya’s 154 (4 comparisons, index 3).',
            ],
            answer: 'Found at index 4 with 5 comparisons — the worst case for a five-cell walk: one comparison per cell, the target last.',
          },
          {
            q: 'Selection sort, mid-flight. After two passes the ledger reads {154, 265, 388, 412, 301}. Trace pass 3 completely: the scan range, the minimum it finds, the trade it makes, and the array after the pass.',
            solution: [
              'Take the state after pass 2. The sorted prefix covers cells 0 and 1, so pass 3 scans cells 2 through 4 — the values 388, 412 and 301.',
              'So, the scan walks right, hunting the minimum. 388 is champion at first. 412 loses to it. 301 wins — the minimum is 301 at index 4.',
              'Now, the trade exchanges cells 2 and 4: 388 and 301 swap places, giving {154, 265, 301, 412, 388}.',
              'Check the invariant: the prefix {154, 265, 301} is sorted, and every cell beyond it holds a value of 301 or more — the pass kept the promise.',
              'Hence pass 3 performs the sort’s second real swap. After pass 4 (388 trades with 412) the ledger closes at {154, 265, 301, 388, 412} — 4 passes, 3 swaps in all.',
            ],
            answer: 'Pass 3 scans cells 2 to 4, finds the minimum 301 at index 4, trades it with 388 at cell 2, and leaves {154, 265, 301, 412, 388} — the sort’s second real swap.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Trace findBinary on the sorted ledger {154, 265, 301, 388, 412} for Asha’s 412. Show low, high and mid for every probe. Count the comparisons. Then place the count inside the honest 2-to-3 probe band.',
            solution: [
              'Take the sorted ledger and the full window: low 0, high 4. The target 412 is the largest value in the ledger, the far end of the sorted order.',
              'So, probe 1 computes mid = (0 + 4) / 2 = 2 and reads a[2] = 301. Since 301 is smaller than 412, low rises to mid + 1 = 3 — the left half is gone.',
              'Now, probe 2 computes mid = (3 + 4) / 2 = 3 — integer division, 7 / 2 = 3, the truncation lesson 2.1 pinned — and reads a[3] = 388. Still smaller, so low rises to 4.',
              'Then probe 3 computes mid = (4 + 4) / 2 = 4 and reads a[4] = 412 — the hit. The method returns 4.',
              'Check the window sizes across the hunt: 5 cells, then 2, then 1 — the halving held at every step.',
              'Hence 412 costs 3 comparisons, the ceiling of the honest band — $\\log_2 5 \\approx 2.32$ means 2 to 3 probes for any target on this array. 301 lands the 1-probe lucky case, and 154 the 2-probe walk.',
            ],
            answer: '412 is found at index 4 after 3 probes — mid 2 reads 301, mid 3 reads 388, mid 4 reads 412 — the band’s ceiling.',
          },
          {
            q: 'Trace the recursive factorial: fact(5), with the base case fact(1) = 1. Draw the descent as a chain and the unwind as a chain of products. Then land the final value.',
            solution: [
              'Take fact(5). It cannot answer yet, because its value is 5 multiplied by whatever fact(4) returns. So the calls descend: fact(5) → fact(4) → fact(3) → fact(2) → fact(1).',
              'So, fact(1) is the floor: the base case returns 1 without calling anything. Five frames now sit on the stack, the bottom one holding the seed of the answer.',
              'Now, the unwind multiplies on the way up: fact(2) completes as 2 × 1 = 2. fact(3) completes as 3 × 2 = 6. fact(4) completes as 4 × 6 = 24.',
              'Then fact(5) closes the countdown as 5 × 24 = 120 — the pinned product 5 × 4 × 3 × 2 × 1.',
              'Check the census: 5 frames, 4 unwinding multiplications — the same shape as the recursive sum’s 5 calls and 4 unwinds.',
              'Hence 5! = 120, with the descent and the unwind mirroring the ledger-sum walk exactly.',
            ],
            answer: '5! = 120 — five frames down (fact(5) to fact(1), the base case) and four products up (2, 6, 24, 120).',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The club upgrades to a sorted ledger of 1,000,000 trail-log entries. Argue the 20-probe bound: why does binary search need at most 20 probes there? And what could linear search cost in the worst case?',
            solution: [
              'Take the sorted million and the halving law. Each probe either hits or discards half of the remaining window — one comparison removes half the candidates.',
              'So, after probe 1 at most 500,000 cells can still hold the target. After probe 2, at most 250,000. Every probe divides the survivors by 2.',
              'Now, after k probes at most $1{,}000{,}000 \\div 2^{k}$ cells remain in the window. The window is down to one cell when $2^{k}$ has climbed to the full million.',
              'Check the arithmetic: $\\log_2(1{,}000{,}000) \\approx 19.93$ — pinned. So after 19 halvings a sliver more than one cell survives, and the 20th probe closes the case: at most 20 probes.',
              'Hence binary search answers over the million in at most 20 probes — $O(\\log n)$ — while a linear walk could need all 1,000,000 comparisons in the worst case: the $O(n)$ census the Algorithms shelf proves and this seat borrows with its receipt.',
            ],
            answer: 'At most 20 probes, because each probe halves the window and the base-2 logarithm of 1,000,000 is about 19.93; linear search could need all 1,000,000 comparisons.',
            figures: [
              {
                caption:
                  'The halving ladder: the million-cell window halves to 500,000, then 250,000, then 125,000 — every probe dividing the survivors by two — until one cell remains, and the bound rung reads log2 of one million ≈ 19.93, so 20 probes at most.',
                svg: jav25LadderSvg(),
              },
            ],
          },
          {
            q: 'A club member writes factorial with the base case forgotten: the method always returns n multiplied by fact(n - 1). What does the JVM do, in order? What error ends the run? Name the one-line fix.',
            solution: [
              'Take the floorless method. fact(5) calls fact(4). fact(4) calls fact(3). And the countdown sails past fact(1), past fact(0), into fact(-1) and beyond — nothing in the body says stop.',
              'So, every call must be remembered. The JVM parks each caller’s return address in a frame on the call stack. No frame can be discarded until its callee answers — which none ever will.',
              'Now, the frames pile up — one per call, deeper and deeper — until the stack’s fixed budget of frames is spent.',
              'Check the ending: the run dies with StackOverflowError — the pinned fate of every floorless recursion. The frame budget is spent; this is not an arithmetic failure.',
              'Hence the fix is one line — answer 1 the moment n reaches 1, the floor that fact(1) is waiting for. Esha’s ladder needs a ground, and every step down must land on one.',
            ],
            answer: 'The countdown runs past 1 and 0 into the negatives, frames pile until the budget is spent, and StackOverflowError ends the run; the fix is the base case — return 1 when n reaches 1.',
            figures: [
              {
                caption:
                  'The floorless fall: the frames fact(5), fact(4), fact(3) fall past the dashed emerald floor that should have caught fact(1). They keep going through fact(0) and fact(-1), and end at the red StackOverflowError band — the frame budget spent.',
                svg: jav25FallSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 2R part part-jav2R-a.ts
// ---------------------------------------------------------------------------

function jav2RMapSvg(): string {
  const stations = [
    {
      chip: '2.1', title: 'Types',
      law1: 'value vs reference', law2: 'the heap holds objects',
      w1: '8 primitive types', w2: 'max 2,147,483,647'
    },
    {
      chip: '2.2', title: 'Control flow',
      law1: 'decide, then repeat', law2: 'the &amp;&amp; and || gates',
      w1: '5 selections · 4 loops', w2: 'fee sum 10,400'
    },
    {
      chip: '2.3', title: 'Strings',
      law1: 'strings never change', law2: 'methods return new',
      w1: 'lengths 8 · 6 · 16', w2: 'one interned object'
    },
    {
      chip: '2.4', title: 'Arrays',
      law1: '0-based, fixed length', law2: 'values or references',
      w1: 'sum 1,520 · mean 304.0', w2: 'grid grand total 23'
    },
    {
      chip: '2.5', title: 'Algorithms',
      law1: 'loops on the arrays', law2: 'search · sort · recurse',
      w1: 'linear 3 · binary 1', w2: '3 swaps · 5 calls'
    }
  ]
  const xs = [36, 244, 452, 660, 868]
  let s = '<svg viewBox="0 0 1092 216" role="img" aria-label="Unit 2 concept map: five stations on one trail. Station 2.1 Types: value versus reference, 8 primitive types, int max 2,147,483,647. Station 2.2 Control flow: 5 selections, 4 loops, fee sum 10,400. Station 2.3 Strings: immutable strings, lengths 8, 6 and 16, one interned object. Station 2.4 Arrays: 0-based fixed length, sum 1,520, mean 304.0, grid grand total 23. Station 2.5 Algorithms: linear 3 comparisons, binary 1 probe, 3 swaps, 5 calls. The trail continues to chapter 3.">'
  s += '<defs><marker id="j2rMapArr" markerWidth="9" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#64748b"/></marker></defs>'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<text x="36" y="52" font-size="12" fill="#64748b">the unit spine</text>'
  s += '<text x="1040" y="111" font-size="12" fill="#64748b">to ch.3</text>'
  s += '<line x1="16" y1="125" x2="30" y2="125" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<circle cx="24" cy="125" r="3" fill="#94a3b8"/>'
  s += '<line x1="1036" y1="125" x2="1062" y2="125" stroke="#64748b" stroke-width="1.5" marker-end="url(#j2rMapArr)"/>'
  for (let i = 0; i < 4; i++) {
    const x1 = xs[i] + 168 + 3
    const x2 = xs[i + 1] - 4
    s += `<line x1="${x1}" y1="125" x2="${x2}" y2="125" stroke="#64748b" stroke-width="1.5" marker-end="url(#j2rMapArr)"/>`
  }
  xs.forEach((x, i) => {
    const st = stations[i]
    s += `<rect x="${x}" y="70" width="168" height="110" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`
    s += `<rect x="${x + 10}" y="78" width="44" height="18" rx="5" fill="#2563eb"/>`
    s += `<text x="${x + 32}" y="91" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">${st.chip}</text>`
    s += `<text x="${x + 62}" y="92" font-size="13" fill="#1e293b" font-weight="700">${st.title}</text>`
    s += `<text x="${x + 10}" y="116" font-size="12" fill="#334155">${st.law1}</text>`
    s += `<text x="${x + 10}" y="133" font-size="12" fill="#334155">${st.law2}</text>`
    s += `<line x1="${x + 10}" y1="142" x2="${x + 158}" y2="142" stroke="#94a3b8" stroke-width="1"/>`
    s += `<text x="${x + 10}" y="158" font-size="12" fill="#2563eb">${st.w1}</text>`
    s += `<text x="${x + 10}" y="173" font-size="12" fill="#059669">${st.w2}</text>`
  })
  s += '</g></svg>'
  return s
}

/* __ELI5_JAV_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 2.5 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson25: Lesson = {
  id: 'jav-search-sort-recursion',
  number: '2.5',
  title: 'Searching, Sorting and Recursion in Java',
  concepts: [
    'the standing division of labor: the Algorithms shelf owns the theory (the O proofs, the merge proof); this seat owns the JAVA of the loops on the km array',
    'linear search: 388 found at index 2 after 3 comparisons; 154 at index 3 after 4; 412 the best case at 1; O(n)',
    'binary search on the sorted ledger: 301 found at mid 2 with 1 comparison, 154 in 2 probes; O(log n) — on 1,000,000 sorted entries at most 20 probes; the sorted precondition as the law',
    'the sorting census: selection sort on {412, 265, 388, 154, 301} in 4 passes with 3 swaps → {154, 265, 301, 388, 412}; insertion sort the swap-adjacent walk to the same result; merge sort named with its split census (5 → 2 + 3 → singles, 3 levels) with the proof left to Algorithms; Arrays.sort the industrial answer',
    'recursion: the 5-call sum (412 + 265 + 388 + 154 + 301 = 1,520 with the base case + 4 unwinds) drawn as a call stack; 5! = 120 down the ladder',
    'the base-case law: without a floor, StackOverflowError; the Fibonacci caution (the naive tree recomputes fib(2) three times — the exponential honesty)',
  ],
  objectives: [
    'trace a linear and a binary search probe by probe, and count the comparisons honestly',
    'walk selection sort pass by pass, and count the real swaps',
    'draw the recursion stack for the array sum, then unwind it frame by frame',
    'state the sorted precondition and the base-case law, and say what breaks when each is missing',
    'say where the O proofs live, and what this chapter owns instead',
  ],
  prerequisites: [
    'jav-arrays-io-census',
  ],
  sources: [
    'cs-jav-cj12e',
    'cs-jav-ap-csa',
  ],
  blocks: [...blocks25a, ...blocks25b, ...blocks25c],
}

