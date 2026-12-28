import type { Block } from '../../../src/data/library/types'

/* ================================================================== */
/* 7.2 FROM RECURSION TO TABLES — PART B (the discipline: naive 2ⁿ     */
/* vs bottom-up 55 loops vs memo Θ(n); fill order; s-table walk;       */
/* formulas). All numbers come from SEAT 7.2\'s pinned register.        */
/* ================================================================== */

/* Body figure — the doubling call ladder T(1)..T(10), pinned census. */
function rod72bCallLadderSvg(): string {
  const T: number[] = [2, 4, 8, 16, 32, 64, 128, 256, 512, 1024]
  let s = '<svg viewBox="0 0 880 492" role="img" aria-label="The doubling call ladder for the naive rod cutter: ten rows, one per rod length. Row 1 holds 2 calls, row 2 holds 4, row 3 holds 8, row 4 holds 16, row 5 holds 32, row 6 holds 64, row 7 holds 128, row 8 holds 256, row 9 holds 512 and row 10 holds 1024 calls. Between the rows sit times-two arrows, because every extra inch doubles the census." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="864" height="476" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="40" y="44" font-size="12.5" font-weight="700" fill="#334155">naive calls T(n), one row per inch — the pill doubles as the census doubles</text>'
  T.forEach((v: number, i: number) => {
    const y = 62 + i * 40
    const w = 110 + Math.round((v / 1024) * 470)
    s += '<text x="40" y="' + (y + 21) + '" font-size="12" font-weight="700" fill="#1e293b">n = ' + (i + 1) + '</text>'
    s += '<rect x="110" y="' + y + '" width="' + w + '" height="30" rx="15" fill="#2563eb"/>'
    s += '<text x="126" y="' + (y + 20) + '" font-size="12.5" font-weight="700" fill="#ffffff">T(' + (i + 1) + ') = ' + v + '</text>'
    if (i < 9) {
      s += '<line x1="' + (126 + w) + '" y1="' + (y + 30) + '" x2="' + (126 + w) + '" y2="' + (y + 36) + '" stroke="#dc2626" stroke-width="1.6"/>'
      s += '<polygon points="' + (126 + w) + ',' + (y + 40) + ' ' + (121 + w) + ',' + (y + 32) + ' ' + (131 + w) + ',' + (y + 32) + '" fill="#dc2626"/>'
      s += '<text x="' + (140 + w) + '" y="' + (y + 38) + '" font-size="11" font-weight="700" fill="#dc2626">×2</text>'
    }
  })
  s += '<text x="40" y="470" font-size="11.5" font-weight="700" fill="#334155">the pinned census reads 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 — one extra inch, twice the calls</text>'
  s += '</svg>'
  return s
}

/* Body figure — the fill-order dependency witness for row 4. */
function rod72bFillOrderSvg(): string {
  const centers: number[] = [0, 1, 2, 3, 4, 5, 6].map((k) => 105 + k * 115)
  const yTop = 210
  let s = '<svg viewBox="0 0 880 424" role="img" aria-label="The fill-order witness for row 4 of the rod table. Seven cells sit in a row: r of 0 through r of 6. Cells r of 0, 1, 2 and 3 are finished and shaded, cell r of 4 is being filled and outlined in blue, and cells r of 5 and 6 are dashed and empty. Four blue arrows run from cell r of 4 back to the finished cells, labelled p1 plus r3, p2 plus r2, p3 plus r1 and p4 plus r0 — row 4 reads only strictly smaller, already-finished rows." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="864" height="408" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="40" y="44" font-size="12.5" font-weight="700" fill="#334155">the fill-order law: row j may only read strictly smaller rows</text>'
  const arrows: [number, string][] = [[3, 'p1 + r(3)'], [2, 'p2 + r(2)'], [1, 'p3 + r(1)'], [0, 'p4 + r(0)']]
  arrows.forEach(([k, label], a) => {
    const x1 = centers[4]
    const x2 = centers[k]
    const lift = 60 + a * 26
    s += '<path d="M ' + x1 + ' ' + (yTop - 26) + ' C ' + x1 + ' ' + (yTop - lift - 30) + ', ' + x2 + ' ' + (yTop - lift - 24) + ', ' + x2 + ' ' + (yTop - 26) + '" fill="none" stroke="#2563eb" stroke-width="1.6" opacity="0.85"/>'
    s += '<polygon points="' + x2 + ',' + (yTop - 22) + ' ' + (x2 - 5) + ',' + (yTop - 32) + ' ' + (x2 + 5) + ',' + (yTop - 32) + '" fill="#2563eb"/>'
    s += '<text x="' + ((x1 + x2) / 2) + '" y="' + (yTop - lift - 16) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563eb">' + label + '</text>'
  })
  const status = ['done', 'done', 'done', 'done', 'filling', 'waiting', 'waiting']
  status.forEach((st: string, k: number) => {
    const cx = centers[k]
    const done = st === 'done'
    const filling = st === 'filling'
    s += '<rect x="' + (cx - 45) + '" y="' + yTop + '" width="90" height="56" rx="9" fill="' + (done ? '#e2e8f0' : '#ffffff') + '" stroke="' + (filling ? '#2563eb' : done ? '#334155' : '#94a3b8') + '" stroke-width="' + (filling ? 2.2 : 1.5) + '"' + (st === 'waiting' ? ' stroke-dasharray="5,4"' : '') + '/>'
    s += '<text x="' + cx + '" y="' + (yTop + 26) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">r(' + k + ')</text>'
    s += '<text x="' + cx + '" y="' + (yTop + 44) + '" text-anchor="middle" font-size="10.5" fill="' + (filling ? '#2563eb' : done ? '#059669' : '#94a3b8') + '">' + st + '</text>'
  })
  const vals: string[] = ['0', '1', '5', '8', '10', '?', '?']
  vals.forEach((v: string, k: number) => {
    const cx = centers[k]
    s += '<text x="' + cx + '" y="' + (yTop + 84) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + (v === '?' ? '#94a3b8' : '#059669') + '">money ' + v + '</text>'
  })
  s += '<text x="40" y="330" font-size="11.5" fill="#334155">fill order: r(0) = 0 first, then r(1), r(2), r(3), r(4), r(5), r(6) — smaller rows are always finished first.</text>'
  s += '<text x="40" y="354" font-size="11.5" fill="#64748b">no arrow ever reaches a dashed cell. touching an empty cell is the one bug that breaks the whole sheet.</text>'
  s += '<text x="40" y="382" font-size="12" font-weight="700" fill="#059669">winner of row 4: p2 + r(2) = 5 + 5 = 10 — so r(4) = 10 and the first piece is 2 inches.</text>'
  s += '</svg>'
  return s
}

/* Body figure — the bottom-up inner-loop census bars. */
function rod72bLoopCensusSvg(): string {
  const C: number[] = [1, 3, 6, 10, 15, 21, 28, 36, 45, 55]
  const x0 = 70
  const base = 268
  const H = 190
  const maxV = 55
  const Y = (v: number) => base - (v / maxV) * H
  let s = '<svg viewBox="0 0 880 330" role="img" aria-label="The bottom-up inner-loop census as ten bars: filling row 1 costs 1 comparison, row 2 costs 3, row 3 costs 6, row 4 costs 10, row 5 costs 15, row 6 costs 21, row 7 costs 28, row 8 costs 36, row 9 costs 45 and row 10 costs 55. The bar for row 10 is green, marking the pinned total of 55 comparisons for a 10-inch rod." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="864" height="314" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="40" y="42" font-size="12.5" font-weight="700" fill="#334155">comparisons needed to finish row j, for j = 1 through 10</text>'
  for (const g of [0, 15, 30, 45, 55]) {
    s += '<line x1="52" y1="' + Y(g) + '" x2="846" y2="' + Y(g) + '" stroke="#e2e8f0" stroke-width="1"/>'
    s += '<text x="46" y="' + (Y(g) + 4) + '" text-anchor="end" font-size="10.5" fill="#64748b">' + g + '</text>'
  }
  C.forEach((v: number, i: number) => {
    const x = x0 + i * 78
    const y = Y(v)
    const last = i === 9
    s += '<rect x="' + x + '" y="' + y + '" width="54" height="' + (base - y) + '" rx="4" fill="' + (last ? '#059669' : '#7c3aed') + '"/>'
    s += '<text x="' + (x + 27) + '" y="' + (y - 8) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + v + '</text>'
    s += '<text x="' + (x + 27) + '" y="' + (base + 20) + '" text-anchor="middle" font-size="11.5" fill="#64748b">' + (i + 1) + '</text>'
  })
  s += '<line x1="52" y1="' + base + '" x2="846" y2="' + base + '" stroke="#334155" stroke-width="1.5"/>'
  s += '<text x="40" y="' + (base + 46) + '" font-size="11.5" fill="#64748b">row length j</text>'
  s += '<text x="240" y="' + (base + 46) + '" font-size="11.5" font-weight="700" fill="#059669">green total: 1+2+3+4+5+6+7+8+9+10 = 55 comparisons for the whole 10-inch sheet</text>'
  s += '</svg>'
  return s
}

/* Body figure — the s-table reconstruction walk for n = 9. */
function rod72bReconWalkSvg(): string {
  let s = '<svg viewBox="0 0 880 248" role="img" aria-label="The s-table walk for a 9-inch rod: start at j equals 9 and read s of 9 equals 3, so sell a 3-inch piece worth 8 dollars and shrink the rod to 6. Read s of 6 equals 6, so sell the whole 6-inch piece worth 17 dollars and shrink the rod to 0. Stop and pocket 25 dollars — pieces 3 and 6, exactly the pinned reconstruction." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="864" height="232" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="40" y="44" font-size="12.5" font-weight="700" fill="#334155">reading the s-table backwards: shrink until you reach zero</text>'
  const boxes = [
    { cx: 150, big: 'j = 9', sub: 'read s[9] = 3', tone: '#2563eb' },
    { cx: 440, big: 'j = 6', sub: 'read s[6] = 6', tone: '#2563eb' },
    { cx: 730, big: 'j = 0', sub: 'stop — pocket $25', tone: '#059669' },
  ]
  boxes.forEach((b) => {
    s += '<rect x="' + (b.cx - 100) + '" y="84" width="200" height="72" rx="12" fill="#e2e8f0" stroke="' + b.tone + '" stroke-width="2"/>'
    s += '<text x="' + b.cx + '" y="116" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">' + b.big + '</text>'
    s += '<text x="' + b.cx + '" y="140" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + b.tone + '">' + b.sub + '</text>'
  })
  s += '<line x1="256" y1="120" x2="326" y2="120" stroke="#334155" stroke-width="1.8"/>'
  s += '<polygon points="334,120 322,114 322,126" fill="#334155"/>'
  s += '<text x="295" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">sell 3 in — $8</text>'
  s += '<line x1="546" y1="120" x2="616" y2="120" stroke="#334155" stroke-width="1.8"/>'
  s += '<polygon points="624,120 612,114 612,126" fill="#334155"/>'
  s += '<text x="585" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">sell 6 in — $17</text>'
  s += '<rect x="170" y="182" width="80" height="28" rx="14" fill="#2563eb"/>'
  s += '<text x="210" y="201" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">3 in</text>'
  s += '<rect x="460" y="182" width="80" height="28" rx="14" fill="#059669"/>'
  s += '<text x="500" y="201" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">6 in</text>'
  s += '<text x="600" y="201" font-size="12.5" font-weight="700" fill="#1e293b">check: $8 + $17 = $25 = r(9) — the walk never lies</text>'
  s += '</svg>'
  return s
}

export const blocks72b: Block[] = [
  /* ---------- the naive recursion and its census ---------- */
  { kind: 'heading', text: "The Slow Way: A Recursion With No Memory" },
  { kind: 'para', text: "Part A left us with a formula and a promise. The formula says: try every first piece. The promise says: never miss the best plan. The most honest way to keep both is to let a computer try literally everything. Write a function that takes a rod of length $n$. If the rod is empty, return 0. Otherwise, try every first piece $i$, and ask the *same function* to plan the leftover $n - i$ inches. Keep the biggest total. This is a **recursion**: a function that calls itself on smaller copies of the same question." },
  { kind: 'para', text: "It feels airtight. It is airtight. Every split really does get checked, so the answer really is the best one. The trouble is not correctness. The trouble is the bill. Follow one call closely. Planning 4 inches asks for plans of 3, 2, 1 and 0 inches. Planning 3 inches asks for 2, 1 and 0. Planning 2 asks for 1 and 0. The same small questions get asked over and over, from many different corners. That pattern has a name: **overlapping subproblems** — the same little puzzles, solved again and again by a solver that cannot remember." },
  { kind: 'equation', latex: "r(n) \\;=\\; \\max_{1 \\le i \\le n} \\left( p_i + r(n - i) \\right), \\qquad r(0) = 0", note: "The rule the naive recursion follows literally: try every first piece, then ask a smaller rod for the rest. Correct on every step, wasteful on every repeat." },
  { kind: 'para', text: "Let us count the calls. Name the census $T(n)$: the number of calls the naive function makes for a rod of $n$ inches. One call arrives. It does one scrap of work. Then it spawns one smaller call for every possible first piece, from 1 up to $n$. So $T(n)$ is 1 plus the sum of all its children. Write it down and watch the pattern." },
  { kind: 'derivation', title: "Why the naive census doubles at every inch", statement: "Claim: the census doubles each inch — T(n) = 2ⁿ in this book\'s plain notation — so T(10) = 1024 calls.", steps: [
    { label: "Sol.", formula: "T(0) = 1", explanation: "A call on the empty rod returns 0 and spawns nothing. One call, zero children." },
    { label: "Now,", formula: "T(n) = 1 + \\sum_{1 \\le i \\le n} T(n-i)", explanation: "Every call pays one unit for itself, then spawns one call for each possible first piece." },
    { label: "So,", formula: "T(n-1) = \\sum_{0 \\le i \\le n-1} T(i)", explanation: "Rewrite the census of the next smaller rod: it covers every smaller size at least once." },
    { label: "So,", formula: "T(n) = 2\\,T(n-1)", explanation: "Split the big sum in two halves: 1 plus everything up to n-2 equals T(n-1), and T(n-1) appears again. Each inch doubles the bill." },
    { label: "Hence", formula: "T(10) = 1024", explanation: "Doubling from T(0) = 1 gives 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 — the pinned census, read straight off the ladder." },
  ], result: "The naive census doubles per inch: T(n) = 2ⁿ, so T(10) = 1024 calls for a 10-inch rod." },
  { kind: 'figure', caption: "The doubling ladder, drawn from the pinned census. Each row is one rod length; each pill is the number of naive calls. Every extra inch doubles the pill. Ten inches already cost 1024 calls — more calls than cents in ten dollars.", svg: rod72bCallLadderSvg() },
  { kind: 'table', caption: "The pinned naive census. Doubling is invisible for two rows, annoying by six, and painful by ten.", head: ["Rod length $n$", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], rows: [["Naive calls $T(n)$", "2", "4", "8", "16", "32", "64", "128", "256", "512", "1024"]] },
  { kind: 'para', text: "Read the last row again: 1024 calls for a 10-inch rod. Each call is real work for a real computer. Now stretch the rod. Twenty inches would cost about a million calls. A hundred inches would need more calls than there are grains of sand on every beach on Earth. No faster processor saves you from a census that doubles. We must stop repeating the work, not just run the repeats quicker." },

  /* ---------- the memory trick ---------- */
  { kind: 'heading', text: "The Memory Trick: Write Answers On Sticky Notes" },
  { kind: 'para', text: "Here is the whole fix, and it fits on a sticky note. When the recursion finally answers a question, write the answer down. Before it starts any question, check the notes first. Answer on file? Reuse it for free. Answer missing? Compute it once, then file it. This trick is called **memoization** — the fancy word for keeping a cheat sheet of solved puzzles. The shelf of notes is the **memo**." },
  { kind: 'para', text: "Count what the shelf buys us. There is exactly one question per length: $r(1), r(2), \\ldots, r(n)$. Each gets computed once — one *paid visit* — and every later ask is a free read off the shelf. Our census charges exactly that way: one paid visit per length, cache hits free. So the memoized census is $\Theta(n)$. Say that out loud in five-year-old words: the cost grows in a straight, gentle line with $n$. Double the rod, double the visits. The 1024 calls for ten inches collapse to a count that merely matches the number of inches." },
  { kind: 'para', text: "Notice what did not change. The memoized version still starts at the top, at $r(n)$, and walks downward. It still checks every first piece. It is still, morally, the same honest search. The only new habit is writing answers down. Sometimes that tiny habit is all you need. But there is an even tidier way to run the same search — one with no recursion at all." },
  { kind: 'para', text: "Two styles, one goal. The memo works top-down: start at the big rod, tumble downward, and scribble notes on the way past. The table works bottom-up: start at the empty rod and build upward, one calm row at a time. Kids know both moves. Asking 'what is 9 + 4?' and counting down from 13 is top-down. Building 9, then 10, then 11, one step at a time, is bottom-up. The answers match. The habits differ. Bottom-up wins in practice because loops are cheaper than calls, and the fill order leaves nothing to chance." },

  /* ---------- bottom-up filling ---------- */
  { kind: 'heading', text: "Bottom-Up: Fill The Sheet In Order" },
  { kind: 'para', text: "Flip the direction. Instead of starting at the big rod and calling downward, start at the empty rod and fill upward. Write a little sheet with rows $r(0), r(1), r(2), \\ldots, r(n)$. Row 0 is free: the empty rod earns 0. To fill row $j$, try every first piece $i$ from 1 to $j$: candidate $p_i + r(j - i)$. Every candidate reads a *smaller* row — one you already finished. Keep the biggest candidate. This is the **bottom-up table**, and it is the same computation as the memo, just sorted into a calm fill order." },
  { kind: 'para', text: "The calm order is the discipline. Row $j$ touches only rows $0$ through $j - 1$, never an empty cell, never a bigger row. Fill the rows in increasing order and nothing can go wrong. Skip the order, and the sheet starts reading blanks. The picture below freezes row 4 mid-fill so you can see every arrow pointing backwards — smaller, finished, safe." },
  { kind: 'figure', caption: "The fill-order witness for row 4. Its four candidates are $p_1 + r(3) = 9$, $p_2 + r(2) = 10$, $p_3 + r(1) = 9$ and $p_4 + r(0) = 9$. Every arrow points to a strictly smaller, already-finished row. The winner is $5 + 5 = 10$: so $r(4) = 10$ with first piece 2 inches.", svg: rod72bFillOrderSvg() },
  { kind: 'para', text: "Count the work while the sheet fills. Row $j$ tries $j$ candidates, so row $j$ costs $j$ comparisons. The whole sheet costs $1 + 2 + 3 + \\cdots + n$. Add that staircase up and you get half of $n$ times $n + 1$. For $n = 10$: one plus two, plus three, all the way to ten, lands on exactly 55 inner loops. The full row-by-row census reads 1, 3, 6, 10, 15, 21, 28, 36, 45, 55." },
  { kind: 'derivation', title: "Counting the sheet\'s total work", statement: "Claim: filling rows 1 through $n$ costs $1 + 2 + \\cdots + n = \\frac{n(n+1)}{2}$ comparisons.", steps: [
    { label: "Sol.", formula: "\\text{row } j \\text{ costs } j", explanation: "Row j tries every first piece from 1 to j, so it runs exactly j inner comparisons." },
    { label: "Now,", formula: "\\sum_{1 \\le j \\le n} j", explanation: "The sheet\'s bill is the sum of all the row costs — the staircase 1 through n." },
    { label: "So,", formula: "2 \\sum_{1 \\le j \\le n} j = n(n+1)", explanation: "Pair the staircase with its own reverse: 1+n, 2+(n-1), 3+(n-2). Every pair reads n+1, and there are n pairs." },
    { label: "Hence", formula: "\\sum_{1 \\le j \\le n} j = \\frac{n(n+1)}{2}", explanation: "Halve the doubled sum. For n = 10 that reads 10 times 11 over 2 = 55." },
  ], result: "The bottom-up sheet costs $\\frac{n(n+1)}{2}$ comparisons — 55 inner loops for $n = 10$, against 1024 naive calls." },
  { kind: 'figure', caption: "The inner-loop census, row by row. Each violet bar is one row\'s comparison count; the green bar is row 10, where the running total lands on the pinned 55. Compare that with the 1024-call ladder above: about 18.6 times fewer, with no recursion stack anywhere.", svg: rod72bLoopCensusSvg() },
  { kind: 'example', title: "Filling the first four rows, bottom-up", steps: [
    "Sol. Start at the known home base: $r(0) = 0$. Row 1 has one candidate: $p_1 + r(0) = 1 + 0 = 1$. So $r(1) = 1$ and the first piece is $s(1) = 1$.",
    "Now, row 2 tries $p_1 + r(1) = 1 + 1 = 2$, then $p_2 + r(0) = 5 + 0 = 5$. The bigger total is 5, so $r(2) = 5$ and $s(2) = 2$.",
    "So, row 3 tries $p_1 + r(2) = 1 + 5 = 6$, then $p_2 + r(1) = 5 + 1 = 6$, then $p_3 + r(0) = 8 + 0 = 8$. The winner is 8, so $r(3) = 8$ and $s(3) = 3$.",
    "So, row 4 tries $p_1 + r(3) = 1 + 8 = 9$, then $p_2 + r(2) = 5 + 5 = 10$, then $p_3 + r(1) = 8 + 1 = 9$, then $p_4 + r(0) = 9 + 0 = 9$. The winner is 10, so $r(4) = 10$ and $s(4) = 2$.",
    "Hence the sheet holds $r(1..4) = 1, 5, 8, 10$ and $s(1..4) = 1, 2, 3, 2$ — the pinned values, filled with $1 + 2 + 3 + 4 = 10$ comparisons.",
  ], answer: "Rows 1 through 4: $r = 1, 5, 8, 10$ and $s = 1, 2, 3, 2$, at a cost of 10 comparisons." },
  { kind: 'para', text: "Feel how the example moved. Each row leaned on the rows just above it. No row ever peeked ahead. No row was computed twice. And while filling, we quietly wrote down one extra fact per row: the winning first piece. That extra column looks like clutter now. On the next page it becomes the star of the show, because it lets us replay any best plan for free." },

  /* ---------- the s-table reconstruction ---------- */
  { kind: 'heading', text: "Reading The s-Table Backwards: The Cut List" },
  { kind: 'para', text: "The sheet with two columns has a name. Column one, $r(j)$, holds the best money for $j$ inches. Column two, $s(j)$, holds the *first piece* of a best plan for $j$ inches. The pinned tables, side by side, look like this." },
  { kind: 'table', caption: "The two pinned tables. $r(j)$ is the best total for $j$ inches; $s(j)$ is the first piece of the best plan — the first candidate to reach the maximum, scanning $i = 1$ upward.", head: ["Length $j$ (inches)", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], rows: [["Best revenue $r(j)$ (dollars)", "1", "5", "8", "10", "13", "17", "18", "22", "25", "30"], ["First piece $s(j)$ (inches)", "1", "2", "3", "2", "2", "6", "1", "2", "3", "10"]] },
  { kind: 'para', text: "One honest footnote before we walk. Ties happen. For $j = 5$, the plans 2 + 3 and 3 + 2 both earn 13. Our rule is *first argmax*: scanning $i = 1, 2, 3, \\ldots$, a candidate must be strictly bigger to replace the champion, so the smallest winning $i$ is kept. That is why $s(5) = 2$, not 3. Any tied plan earns the same money, but your cut list must match your table\'s tie rule, or your check will look wrong when it is right." },
  { kind: 'para', text: "Why store one small number per row instead of the whole plan? Space, mostly. A full plan for every length would copy long lists again and again. The s-column stores a single piece length per row — one digit, maybe two — and the walk rebuilds the whole plan from those tiny hints. It is cheaper to remember the first step than the whole staircase. That tiny-column habit shows up all over dynamic programming: store just enough to walk back." },
  { kind: 'para', text: "Now the walk. Start at $j = n$. Read $s(j)$: that is your first piece. Sell it, earn its price, and shrink the rod by $s(j)$. Repeat on the leftover. Stop when you hit zero. The two little columns contain every plan you will ever need, and the walk replays one in a handful of steps." },
  { kind: 'figure', caption: "The pinned walk for $n = 9$. Read $s(9) = 3$: sell a 3-inch piece for $p_3 = 8$, shrink to 6. Read $s(6) = 6$: sell the whole 6-inch piece for $p_6 = 17$, shrink to 0. Stop. Pieces 3 and 6 earn $8 + 17 = 25$, exactly $r(9)$.", svg: rod72bReconWalkSvg() },
  { kind: 'table', caption: "Four pinned reconstructions, read straight off the s-table. Each cut list is the *first-argmax* plan; tied plans would earn the same money.", head: ["Rod length $n$", "Pieces sold", "Money earned"], rows: [["9", "3, 6", "8 + 17 = 25 dollars"], ["8", "2, 6", "5 + 17 = 22 dollars"], ["7", "1, 6", "1 + 17 = 18 dollars"], ["10", "10 (whole rod)", "30 dollars"]] },
  { kind: 'para', text: "Check the last row, because it is the sneaky one. For $n = 10$, $s(10) = 10$: the best plan for the full 10-inch rod is to sell it *whole* for $p_{10} = 30$ dollars. No cuts at all. The table does not force you to cut; it only forces you to be right. A plan with pieces would have to beat 30, and nothing does." },
  { kind: 'para', text: "Step back and admire the shape of the whole trick. The naive recursion drowns at 1024 calls because it cannot remember. The memo remembers, and the census falls to $\Theta(n)$ paid visits. The bottom-up sheet remembers *in advance*, fills in one calm sweep of 55 comparisons, and leaves behind an s-table that replays the winning cut list for free. Same formula, same answers, wildly different bills. That trade — memory for speed — is the engine room of every dynamic program you will ever meet." },

  /* ---------- formula cards ---------- */
  { kind: 'heading', text: "The Four Formula Cards To Keep" },
  { kind: 'formula', name: "Optimal revenue recurrence", latex: "r(n) \\;=\\; \\max_{1 \\le i \\le n} \\left( p_i + r(n-i) \\right), \\qquad r(0) = 0", note: "Every plan is a first piece plus a best plan for the leftover inches. The empty rod earns zero." },
  { kind: 'formula', name: "Naive call census", latex: "T(n) = 1 + \\sum_{1 \\le i \\le n} T(n-i), \\qquad T(0) = 1", note: "The count doubles each inch: T(n) = 2ⁿ, so T(10) = 1024 calls for a 10-inch rod." },
  { kind: 'formula', name: "Bottom-up loop census", latex: "1 + 2 + \\cdots + n \\;=\\; \\frac{n(n+1)}{2}", note: "Row $j$ scans $j$ first pieces. For $n = 10$ the whole sheet costs 55 inner loops." },
  { kind: 'formula', name: "Memoized visit census", latex: "\\text{paid visits} \\in \\Theta(n)", note: "One paid visit per length; cache hits are free. 1024 naive calls collapse to a straight-line count in $n$." },
  { kind: 'formula', name: "Reconstruction rule", latex: "j \\leftarrow j - s[j]", note: "Read $s[j]$, sell that piece, shrink the rod, stop at 0. The s-table replays the best plan for free." },
  { kind: 'para', text: "Carry the cards, but carry the story too. Exams rarely ask for the formula cold. They ask what it *costs*, and why the cost fell. Say it once more, slowly, so it sticks: without memory the same question is paid for again and again, and the bill doubles per inch. With memory, every question is paid for once. The table is just the memory, sorted into an order where nothing is ever read before it is written." },
]
