import type { Block } from '../../../src/data/library/types'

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
    text: 'Recursion is a method calling itself on a smaller version of the same problem. The shape is always two-part: a base case, the smallest version the method answers directly, and a recursive case, which shrinks the problem by one step and hands the shrunken version to a fresh call of the same method. The definition sounds circular until you notice it is a countdown — every call lands one step closer to the base case — and the countdown is what keeps the circle from closing. Java needs no special syntax for it: an ordinary method whose body contains its own name is already a recursion.',
  },
  {
    kind: 'para',
    text: 'The club’s total — the 1,520 km the for loop of lesson 2.4 accumulated — is the natural first recursion, because an array sum has a beautifully self-similar shape. The sum of the whole ledger is Asha’s 412 plus the sum of the four-cell tail {265, 388, 154, 301}; that tail’s sum is 265 plus the sum of {388, 154, 301}; and so on down to a single cell, whose sum is simply its own value. The sum of many cells is defined in terms of the sum of fewer cells — exactly one fewer each time — until the definition lands on the base case and stops shrinking.',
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
    text: 'Run sum(km, 0) and the calls stack up, five of them. The first call takes the whole ledger and cannot answer yet — it needs sum(km, 1) first — so it waits, holding 412 aside. The second call takes the four-cell view and likewise waits on sum(km, 2), holding 265 aside; the third holds 388 aside and waits on sum(km, 3); the fourth holds 154 aside and waits on sum(km, 4). The fifth call opens on a one-cell view — Esha’s 301 — and this is the base case: it answers 301 immediately, calling nothing. Five calls deep, and the descent is over.',
  },
  {
    kind: 'figure',
    caption:
      'The recursive sum as a call stack. Left — the five frames of sum, each waiting on the call below it; the bottom frame is the base case, one cell left, which answers 301 on its own. Right — the unwind: the base case’s 301 rises, and each waiting frame completes its deferred addition — 154 + 301 = 455, then 388 + 455 = 843, then 265 + 843 = 1,108 — until the top frame closes the computation with 412 + 1,108 = 1,520. Five calls, four additions.',
    svg: jav25StackSvg(),
  },
  {
    kind: 'para',
    text: 'The answers then climb back up — the unwind. The base case’s 301 returns to the fourth call, which completes its waiting addition: 154 + 301 = 455. That 455 returns to the third call: 388 + 455 = 843. Up again: 265 + 843 = 1,108. And the topmost call finally closes the ledger: 412 + 1,108 = 1,520 — the same total the loop computed, arriving from the bottom instead of the top. What makes all this possible is the call stack, the JVM’s stack of frames: one frame per call, each holding its own return address and its own waiting values, exactly the machinery chapter 1 promised the runtime would provide. The stack is why recursion works — and, as this section’s warning will show, the stack is also recursion’s budget.',
  },
  {
    kind: 'para',
    text: 'The same shape, minus the array, is the factorial — the product of a countdown. Mathematicians write it 5!, read aloud as five factorial, and its value is 5 × 4 × 3 × 2 × 1 = 120. As a recursion it is the sum’s twin: the factorial of 5 needs the factorial of 4, which needs the factorial of 3, and so on down to the factorial of 1, which the base case answers directly as 1. Then the products climb back up the stack — 2 × 1 = 2, then 3 × 2 = 6, then 4 × 6 = 24, then 5 × 24 = 120 — five frames, four multiplications, one answer.',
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
    text: 'Factorials climb fast, and honesty about that climb is part of the craft. The countdown from 5 is toy-sized, but every extra factor multiplies the product by the next integer, and the product races toward the int range pinned in lesson 2.1 — the same 32-bit ceiling that wraps at its extremes. The Core Java ground itself makes the move a working programmer makes: when a probability computation needs factorials that dwarf int, it reaches for BigInteger, the arbitrary-length integer class, where multiplication is a method call rather than the * operator. The lesson is the one the wraparound circle taught back then: know your type’s ceiling before you trust your loop — or your recursion.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The base-case law — every descent needs a floor',
    text: 'Delete the base case and the method never stops calling. fact would sail past 1, past 0, into negative arguments forever — except the JVM does not have forever: every call parks a frame on the call stack, frames are not free, and the pile dies as StackOverflowError, the pinned fate of floorless recursion. Esha’s ladder is the metaphor to keep: every step down needs a ground to land on, and the base case is that ground. Before you write any recursive method, write the line that stops it.',
  },
  {
    kind: 'para',
    text: 'The most famous recursion is also the most instructive trap. The Fibonacci recurrence defines each value as the sum of the two before it — fib(5) is fib(4) plus fib(3), all the way down to base cases — and fib(5) = 5 lands correctly by the countdown. The trouble is the shape of the call tree: fib(5) needs fib(4) and fib(3), but fib(4) also needs fib(3), and fib(3) appears again beneath both — the naive tree recomputes fib(2) three times before the arithmetic is done. Work repeats, calls multiply, and the cost grows explosively — the exponential honesty the Algorithms shelf quantifies and then repairs with the memoization idea. The Java lesson stands on its own: two recursive calls per frame is a tree, not a chain, and trees of calls must be counted before they are trusted.',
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
    text: 'None of this says recursion is the better tool for the ledger. The sum, the maximum, the count — the chapter’s flat walks — are cleaner as loops, and Java’s for-each makes them nearly self-writing. Recursion earns its keep where the problem itself is nested: a tree of trails inside trails, a folder of folders, the divide-and-conquer shapes — merge sort among them — where each call genuinely handles a smaller, independent piece. The working discipline is to know both roads to every repeated computation: the loop that accumulates across the array, and the recursion that hands the tail to itself. The exam registers, true to form, will ask you to trace both.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'recursion', def: 'a method calling itself on a smaller version of the same problem — always two parts, a base case answered directly and a recursive case that shrinks by one step.' },
      { term: 'base case', def: 'the smallest version a recursive method answers without calling itself — the floor of the descent: the sum’s one-cell view, the factorial’s n ≤ 1.' },
      { term: 'call stack', def: 'the JVM’s stack of frames — one frame per method call, each holding its return address and its own local values; the machinery that makes recursion work.' },
      { term: 'frame', def: 'one call’s slot on the call stack — created at the call, held while the callee runs, discarded when the call returns.' },
      { term: 'unwind', def: 'the rising half of a recursion — the base case’s answer returning through the waiting frames, each completing its deferred work: 455, then 843, then 1,108, then 1,520.' },
      { term: 'StackOverflowError', def: 'the error thrown when the call stack’s frame budget is spent — the fate of every recursion that forgets its base case.' },
    ],
  },
  { kind: 'heading', text: 'The Three Disciplines' },
  {
    kind: 'para',
    text: 'This lesson carried three disciplines, and all three are exam shapes as much as engineering habits. First, the sorted precondition: binary search is honest only on ordered data, and the duty to order it belongs to the caller. Second, the base case: every recursion needs its floor, and the two questions that catch floorless code early are what is the smallest version, and who answers it. Third, the cost census: the probe counts, the pass counts, the swap counts — the honest arithmetic that separates a lucky trace from a guaranteed one. The Algorithms shelf hands you the proofs; the AP CS A recursion unit and the OCA/OCP predict-the-output questions hand you exactly these traces.',
  },
  {
    kind: 'para',
    text: 'With this lesson the chapter’s data arc closes. Lesson 2.1 pinned the types, 2.2 the control flow that walks them, 2.3 the strings that name the trails, 2.4 the arrays that hold the ledger — and 2.5 the algorithms that search it, order it and recompute it: the linear 3-comparison find, the binary 1-probe mid hit, the selection sort’s 4 passes and 3 swaps, the recursive 5-call sum. Six lessons — five seats and the review — form the whole, the spine reading types → control flow → strings → arrays → algorithms → census. The AP CS A unit list is now fully walked too: types, boolean logic, selection, loops, arrays including the two-dimensional trips matrix, and exactly this seat’s searching, sorting and recursion.',
  },
  {
    kind: 'para',
    text: 'One step remains before the club’s programs stop being paperwork and start being a system. Every array so far has held primitives or strings; chapter 3 gives the ledger classes of its own — Trail objects with a name, a height and a trip count, Member objects with a tier and a fee — and the arrays of references from lesson 2.4 become arrays of objects, sortable by any field the class exposes. The searching and sorting of this lesson will not change shape: order will still be a precondition, the base case will still be a floor, and the probe counts will still be counted one comparison at a time. The structures stay fundamental — that is the chapter’s promise and its title.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The raw ledger {412, 265, 388, 154, 301} is handed to findLinear with Divya’s 154 as the target. How many comparisons does the walk make, and at which index does it return?',
        options: [
          '1 comparison, returning index 3 — the smallest value is always found first.',
          '3 comparisons, returning index 2 — the walk mirrors the Chetan trace.',
          '4 comparisons, returning index 4 — the walk visits every cell once.',
          '5 comparisons, returning index 3 — a five-cell array always costs five comparisons.',
          '4 comparisons, returning index 3 — the walk clears 412, 265 and 388 before reading the hit at index 3.',
        ],
        answer: 4,
        explain:
          'The walk compares cell by cell from index 0: 412 is not 154, 265 is not 154, 388 is not 154 — three misses — and the fourth comparison reads a[3] = 154, so the loop returns 3 immediately, never touching index 4. Option 0 confuses value with position: the smallest value sits at index 3, and only the lucky 412 at index 0 yields a 1-comparison find. Option 1 pastes Chetan’s 388 trace — found at index 2 with 3 comparisons — onto the wrong target. Option 2 gets the count but not the index: the walk stops on the hit, and the hit is at index 3; index 4 holds Esha’s 301 and is never read. Option 3 forgets the early return — five comparisons happen only when the target sits in the last cell or is absent, and here the hit stops the walk at four.',
      },
      {
        q: 'On the sorted ledger {154, 265, 301, 388, 412}, findBinary hunts for 301. What exactly do the probes do?',
        options: [
          'It probes index 0 first, because the window’s low end starts at 0.',
          'Two probes: mid 2 reads 301, then the search restarts linearly from index 0 to be sure.',
          'Three probes: mid 2, then mid 1, then mid 0, walking down to the target.',
          'Five probes — binary search must inspect every cell before it can answer.',
          'One probe: mid = (0 + 4) / 2 = 2, a[2] is exactly 301, and the method returns 2 on the spot.',
        ],
        answer: 4,
        explain:
          'The window opens full, low 0 to high 4; the midpoint is (0 + 4) / 2 = 2 in int arithmetic; a[2] = 301 equals the target, so the search returns 2 after a single comparison — the lucky one-probe case pinned on this array. Option 0 mistakes the window’s edge for its middle. Option 1 invents a linear fallback no binary search performs — and the honest two-probe story belongs to the 154 trace. Option 2 walks down the array as if probing could continue after a hit: the first probe already answered, and the worst case on five cells is 3 probes (the 412 hunt), not this one. Option 3 discards the entire point of halving — binary search never inspects every cell, and a million sorted entries cost at most 20 probes.',
      },
      {
        q: 'Selection sort runs on the raw ledger {412, 265, 388, 154, 301}. How many passes does it complete, and how many swaps does it perform?',
        options: [
          '4 passes and 3 swaps.',
          '5 passes and 4 swaps.',
          '4 passes and 4 swaps.',
          '3 passes and 2 swaps.',
          '5 passes and 5 swaps.',
        ],
        answer: 0,
        explain:
          'Each pass grows the sorted prefix by one cell, and the last cell lands for free, so five cells need 4 passes — a.length - 1 in the loop. Pass 1 trades 154 with 412, pass 3 trades 301 with 388, pass 4 trades 388 with 412, and pass 2 finds 265 already minimal, so the honest count is 3 swaps. Option 1 adds a useless fifth pass and miscounts pass 2 as a trade. Option 2 keeps the right pass count but forgets that pass 2 is a self-swap that moves nothing. Option 3 stops early — after 3 passes the array still reads {154, 265, 301, 412, 388}, and 388 must yet trade with 412 — and it undercounts the swaps. Option 4 double-errors: the fifth pass would scan a one-cell region, and most passes trade at most once, never all of them.',
      },
      {
        q: 'The recursive sum computes 1,520 over the ledger with a one-element base case. How many calls to sum does the computation take?',
        options: [
          '4 calls — one per element after the first, since the first element is added outside.',
          '6 calls — the five elements plus one more call on the empty tail.',
          '10 calls — every pair of neighbors needs its own call.',
          '5 calls — the descent opens windows of size 5, 4, 3, 2 and 1, the last being the base case, and four unwinds add the waiting values.',
          '1 call — the method loops internally and never really recurses.',
        ],
        answer: 3,
        explain:
          'The descent is sum(km, 0) through sum(km, 4): five frames, one per element, because each call holds one cell’s value aside, and the fifth call opens on a one-cell view — the base case, returning 301 directly; then four unwinds climb: 154 + 301 = 455, 388 + 455 = 843, 265 + 843 = 1,108, 412 + 1,108 = 1,520. Option 0 would leave the last element unvisited — every element needs its frame. Option 1 honestly describes the other classic formulation, an empty-tail base case that returns 0 on an empty window; that version does take 6 calls, but this lesson pinned the one-element floor. Option 2 invents pairwise calls — nothing in the method works on pairs. Option 4 denies the mechanism: each call is a separate frame with its own return address, the opposite of an internal loop.',
      },
      {
        q: 'A club member hands findBinary an UNSORTED copy of the ledger by mistake and searches for a value that is present. What happens?',
        options: [
          'The compiler rejects the call — javac proves the argument array is unsorted.',
          'The program compiles and runs, but the halving can discard the half that holds the target, so the search may report -1 for a value that is present.',
          'The JVM throws ArrayIndexOutOfBoundsException on the first probe.',
          'The method quietly sorts the array before probing.',
          'The loop never terminates — the missing order traps it forever.',
        ],
        answer: 1,
        explain:
          'The sorted precondition is a duty of the caller, checked by no one: javac checks types, not order, so the call is perfectly legal — option 0 is wrong. The probes stay in bounds, because mid is always between low and high, so nothing crashes — option 2 is wrong. The failure is an answer-shaped lie instead of an exception: a middle value that means nothing can send the window away from the target, and the loop ends with an empty window and -1 reported for a value that is there. Option 3 invents a sort that findBinary, which only reads, never performs. Option 4 is wrong about termination: every iteration either returns or shrinks the window by at least one cell, so low eventually passes high. The discipline stands: sort first, then halve.',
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
            q: 'Trace findLinear on the raw ledger for Esha’s 301. List every comparison the walk makes in order, name the index it returns, and state the comparison count. Why is this the worst case for a five-cell array?',
            solution: [
              'Take the raw ledger {412, 265, 388, 154, 301}: the walk starts at index 0 and moves right one cell per comparison, stopping only on a hit.',
              'So, the walk compares a[0] = 412 with 301 — no match; then a[1] = 265 — no; then a[2] = 388 — no; then a[3] = 154 — no.',
              'Now, a[4] = 301 equals the target, so the loop returns 4 immediately; there is no fifth cell to visit after it.',
              'Check the tally: the comparisons were 412, 265, 388, 154, 301 — five of them, one per cell from index 0 to 4.',
              'Hence the walk makes 5 comparisons and returns 4 — the worst case, cost n on n cells, because the target sits in the very last cell and every earlier cell must clear first; contrast the pinned 388 trace (3 comparisons, index 2) and Divya’s 154 (4 comparisons, index 3).',
            ],
            answer: 'Found at index 4 with 5 comparisons — the worst case for a five-cell walk: one comparison per cell, the target last.',
          },
          {
            q: 'Selection sort, mid-flight. After two passes the ledger reads {154, 265, 388, 412, 301}. Trace pass 3 completely: the scan range, the minimum it finds, the trade it performs, and the array after the pass.',
            solution: [
              'Take the state after pass 2: the sorted prefix covers cells 0 and 1, so pass 3 scans cells 2 through 4 — the values 388, 412 and 301.',
              'So, the scan walks right looking for the minimum: 388 is champion at first, 412 loses to it, and 301 wins — the minimum is 301 at index 4.',
              'Now, the trade exchanges cells 2 and 4: 388 and 301 swap places, giving {154, 265, 301, 412, 388}.',
              'Check the invariant: the prefix {154, 265, 301} is sorted, and every cell beyond it holds a value greater than or equal to 301 — the pass kept the promise.',
              'Hence pass 3 performs the sort’s second real swap; after pass 4 (388 trades with 412) the ledger closes at {154, 265, 301, 388, 412} — 4 passes, 3 swaps in all.',
            ],
            answer: 'Pass 3 scans cells 2 to 4, finds the minimum 301 at index 4, trades it with 388 at cell 2, and leaves {154, 265, 301, 412, 388} — the sort’s second real swap.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Trace findBinary on the sorted ledger {154, 265, 301, 388, 412} for Asha’s 412. Show low, high and mid for every probe, count the comparisons, and place the count inside the honest 2-to-3 probe band.',
            solution: [
              'Take the sorted ledger and the full window: low 0, high 4; the target 412 is the largest value in the ledger, the far end of the sorted order.',
              'So, probe 1 computes mid = (0 + 4) / 2 = 2 and reads a[2] = 301; since 301 is smaller than 412, low rises to mid + 1 = 3 — the left half is gone.',
              'Now, probe 2 computes mid = (3 + 4) / 2 = 3 — integer division, 7 / 2 = 3, the truncation lesson 2.1 pinned — and reads a[3] = 388; still smaller, so low rises to 4.',
              'Then probe 3 computes mid = (4 + 4) / 2 = 4 and reads a[4] = 412 — the hit; the method returns 4.',
              'Check the window sizes across the hunt: 5 cells, then 2, then 1 — the halving held every step.',
              'Hence 412 costs 3 comparisons, the ceiling of the honest band — $\\log_2 5 \\approx 2.32$ means 2 to 3 probes for any target on this array; 301 lands the 1-probe lucky case and 154 the 2-probe walk.',
            ],
            answer: '412 is found at index 4 after 3 probes — mid 2 reads 301, mid 3 reads 388, mid 4 reads 412 — the band’s ceiling.',
          },
          {
            q: 'Trace the recursive factorial: fact(5) with the base case fact(1) = 1. Draw the descent as a chain and the unwind as a chain of products, and land the final value.',
            solution: [
              'Take fact(5): it cannot answer yet, because its value is 5 multiplied by whatever fact(4) returns — so the calls descend, fact(5) → fact(4) → fact(3) → fact(2) → fact(1).',
              'So, fact(1) is the floor: the base case returns 1 without calling anything, and five frames now sit on the stack, the bottom one holding the seed of the answer.',
              'Now, the unwind multiplies on the way up: fact(2) completes as 2 × 1 = 2; fact(3) completes as 3 × 2 = 6; fact(4) completes as 4 × 6 = 24.',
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
            q: 'The club upgrades to a sorted ledger of 1,000,000 trail-log entries. Argue the 20-probe bound: why does binary search need at most 20 probes there, and what could linear search cost in the worst case?',
            solution: [
              'Take the sorted million and the halving law: each probe either hits or discards half of the remaining window — one comparison removes half the candidates.',
              'So, after probe 1 at most 500,000 cells can still hold the target; after probe 2, at most 250,000; every probe divides the survivors by 2.',
              'Now, after k probes at most $1{,}000{,}000 \\div 2^{k}$ cells remain in the window — the window is down to one cell when $2^{k}$ has climbed to the full million.',
              'Check the arithmetic: $\\log_2(1{,}000{,}000) \\approx 19.93$ — pinned — so after 19 halvings a sliver more than one cell survives, and the 20th probe closes the case: at most 20 probes.',
              'Hence binary search answers over the million in at most 20 probes — $O(\\log n)$ — while a linear walk could need all 1,000,000 comparisons in the worst case, the $O(n)$ census the Algorithms shelf proves and this seat borrows with its receipt.',
            ],
            answer: 'At most 20 probes, because each probe halves the window and the base-2 logarithm of 1,000,000 is about 19.93; linear search could need all 1,000,000 comparisons.',
            figures: [
              {
                caption:
                  'The halving ladder: the million-cell window halves to 500,000, then 250,000, then 125,000 — every probe dividing the survivors — until one cell remains and the bound rung reads log2 of one million ≈ 19.93, so 20 probes at most.',
                svg: jav25LadderSvg(),
              },
            ],
          },
          {
            q: 'A club member writes factorial with the base case forgotten: the method always returns n multiplied by fact(n - 1). What does the JVM do, in order, and what error ends the run? Name the one-line fix.',
            solution: [
              'Take the floorless method: fact(5) calls fact(4), fact(4) calls fact(3) — and the countdown sails past fact(1), past fact(0), into fact(-1) and beyond, nothing in the body saying stop.',
              'So, every call must be remembered: the JVM parks each caller’s return address in a frame on the call stack, and no frame can be discarded until its callee answers — which none ever will.',
              'Now, the frames pile — one per call, deeper and deeper — until the stack’s fixed budget of frames is spent.',
              'Check the ending: the run dies with StackOverflowError — the pinned fate of every floorless recursion, the frame budget spent rather than an arithmetic failure.',
              'Hence the fix is one line — answer 1 the moment n reaches 1, the floor that fact(1) is waiting for — Esha’s ladder needs a ground, and every step down must land on one.',
            ],
            answer: 'The countdown runs past 1 and 0 into the negatives, frames pile until the budget is spent, and StackOverflowError ends the run; the fix is the base case — return 1 when n reaches 1.',
            figures: [
              {
                caption:
                  'The floorless fall: frames fact(5), fact(4), fact(3) descend past the dashed emerald floor that should have caught fact(1), continue through fact(0) and fact(-1), and end at the red StackOverflowError band — the frame budget spent.',
                svg: jav25FallSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
