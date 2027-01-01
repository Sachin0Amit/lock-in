import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Algorithms — chapter 10 "The Synthesis and the Doorstep" (CLOSED COMPLETE
 * 3 of 3 by the CS RUN 80 swarm, 2027-01-02, the scheduled 01:05 IST Sat
 * fire, under the 2027-01-01 WHOLE-BOOK LAW — this chapter COMPLETES the
 * book). The 3-seat opus wave: 10.3 landed first-try, 10.2 on relaunch,
 * 10.1 on its third launch after two empty gateway deaths — 3-for-3
 * shipped, the maximum-model law on every seat. Keys [0,2,1,4,4] /
 * [0,2,4,2,3] / [0,3,0,1,4] seated FREE vs the live bank by
 * pin_check_alg10.py 47/47 ALL GREEN (pairwise Hamming >= 3).
 *
 * PROVENANCE (SOURCE_LOG cs-alg-ch10-ground): the map census recomputes
 * this book's own chapters 2-9 registers (pin_check_alg10.py, 47/47
 * before any prose; the engine caught 5 census slips pre-prose) + Skiena
 * 3e ch.9 and the TSP catalog entry (Drive cs-27, extracts in
 * docs/research/algo-ch09-wip/) + CLRS 3e ch.34/35 extracts (Drive
 * cs-22). STUDY-NEVER-REPRODUCE: every register below is OUR OWN engine
 * output or this book's own recomputed census; no Skiena text, war
 * story, catalog entry or exercise is reproduced.
 *
 * SEAT 10.1 pinned: mergesort comparisons 17 (n=8), 49 (n=16), 129
 * (n=32); decision-tree floors 16 (8 items) and 29 (12 items); LCS 72
 * cells, knapsack 55 cells; Huffman 2720 = 90+140+200+290+390+610+1000;
 * Dijkstra 9 relaxations / 15 touches; amortized 3, 31 total at 16
 * inserts; KMP pi length 8; h("26") = 26; Euclid 3 steps to 21; 3^100 in
 * 10 ops vs 99; hull 4 vertices area 10; FFT 102.4x at n=1024; the map
 * carries 11 family rows and 11 cost cells.
 *
 * SEAT 10.2 pinned: earliest-finish greedy 4 = optimum; the 51 vs 57
 * family split; 32 subsets; matching 2 -> cover 4 vs optimum 3; FFT
 * 102.4x; Bloom FP 0.017637 (m=100 k=3 n=10); amortized 3; 1024 keys ->
 * 10 probes; 12! = 479,001,600; gcd(89,55) = 1 in 9 steps; 3 segments ->
 * 2 crossings + 1 endpoint touch; set cover 2 of 4; square TSP ratio
 * 1.5; the catalog carries 12 witness problems.
 *
 * SEAT 10.3 pinned: 2^10 = 1024; 2^20 = 1,048,576; 2^64 ~ 584.5 years at
 * 1 op/ns; 30 checks (10 clauses x 3 literals); Cook-Levin 1971; Karp
 * 1972 with 21 problems; the hand-off map (ToC the limits, ML the
 * data-bearing cousins); the book closes at 44 lessons over 10 chapters
 * (34 + 7 + 3); the four poles kept whole.
 */


let blocks11a: Block[]
{ // seat 11 part a (CS RUN 80 swarm)

/* ================================================================== */
/* 10.1 THE ALGORITHM MAP WITH COSTS — CS RUN 80, seat alg11, part A.  */
/* Born-ELI5 per protocol amendment 17 (COMMON_SPEC). Every number in  */
/* this file was recomputed from the book's own pinned registers:      */
/* mergesort comparisons 17 at n=8, 49 at n=16, 129 at n=32 via the    */
/* recurrence (n−1) + T(a) + T(b); decision-tree floors 16 at 8 items  */
/* and 29 at 12 items (ceil of log₂ of the factorial); LCS 72 cells,   */
/* knapsack 55 cells; Huffman 2720 = 90+140+200+290+390+610+1000;      */
/* Dijkstra 9 relaxations and 15 touches; amortized 3, 31 total at 16  */
/* inserts; KMP pi length 8; RK h("26") = 26; Euclid 3 steps to 21;    */
/* 3¹⁰⁰ in 10 ops vs 99 naive; hull 4 vertices area 10; FFT 102.4x at  */
/* n=1024; the map carries 11 family rows and 11 cost cells.           */
/* SVG law: sanctioned palette only, every svg aria-labelled, Unicode  */
/* superscripts only inside svg text, no caret anywhere, no unescaped  */
/* '<' in svg text, chip widths computed from labels, white text only  */
/* on dark shapes.                                                     */
/* ================================================================== */

/* palette */
const INK = '#1e293b'
const DARK = '#334155'
const MID = '#64748b'
const LIGHT = '#94a3b8'
const PALE = '#e2e8f0'
const BLUE = '#2563eb'
const GREEN = '#059669'
const PURPLE = '#7c3aed'
const RED = '#dc2626'
const GREEN_T = '#dcfce7'
const DEEP_GREEN = '#047857'
const GRAY_T = '#cbd5e1'
const RED_T = '#fee2e2'
const BLUE_T = '#dbeafe'
const YELLOW_T = '#fef9c3'

/* a small pill whose width grows with its label (never a fixed box). */
function pill11a(x: number, y: number, label: string, fill: string, ink: string, stroke: string): string {
  const w = Math.round(label.length * 6.2 + 16)
  return `<rect x="${x}" y="${y}" width="${w}" height="24" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/><text x="${x + w / 2}" y="${y + 16.5}" font-size="10.5" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

function txt11a(x: number, y: number, s: string, size: number, fill: string, anchor = 'middle', weight = '400'): string {
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}">${s}</text>`
}

/* ------------------------------------------------------------------ */
/* Body figure 1 — the one-page map itself: 11 family rows, each with  */
/* its representative register and its honest cost cell.               */
/* ------------------------------------------------------------------ */
function mapFigure11a(): string {
  const W = 680
  const rowH = 38
  const top = 58
  const rows: { fam: string; reg: string; cost: string }[] = [
    { fam: 'divide-and-conquer', reg: 'FFT race at n = 1024: 10,240 butterflies vs 1,048,576 school moves', cost: 'n log n' },
    { fam: 'sorting and selection', reg: 'mergesort comparisons: 17 at n = 8, 49 at n = 16, 129 at n = 32', cost: 'n log n' },
    { fam: 'searching structures', reg: 'binary search on 1,024 sorted keys: 10 probes', cost: 'log n' },
    { fam: 'dynamic programming', reg: 'LCS table 72 cells (8 × 9) · knapsack table 55 cells (5 × 11)', cost: 'nk' },
    { fam: 'greedy with proofs', reg: 'Huffman merges 90+140+200+290+390+610+1000 = 2720', cost: 'n log n + proofs' },
    { fam: 'graphs', reg: 'Dijkstra on 6 nodes, 9 edges: 9 relaxations, 15 touches', cost: 'V + E' },
    { fam: 'amortized', reg: 'dynamic table: 31 total for 16 inserts, promise 3 per insert', cost: 'amortized 3' },
    { fam: 'randomized', reg: 'rolling hash windows: expected small checks per window', cost: 'expected' },
    { fam: 'string matching', reg: 'KMP pi(abababca) length 8 · RK h("26") = 26', cost: 'n + m' },
    { fam: 'number theory', reg: 'Euclid: 3 steps to gcd(1071, 462) = 21 · 3¹⁰⁰ in 10 ops vs 99', cost: 'polylog' },
    { fam: 'geometry', reg: 'hull of the 8-point witness: 4 vertices, area 10', cost: 'n log n' },
  ]
  const H = top + rows.length * rowH + 46
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt11a(W / 2, 24, 'the one-page map: eleven family rows, one register each, one honest cost', 12.5, INK, 'middle', '700')
  out += txt11a(150, 46, 'THE FAMILY', 9.5, MID, 'start', '700')
  out += txt11a(170, 46, 'THE REPRESENTATIVE REGISTER (FROM THIS BOOK, CH. 2–9)', 9.5, MID, 'start', '700')
  out += txt11a(W - 16, 46, 'THE COST CELL', 9.5, MID, 'end', '700')
  rows.forEach((r, i) => {
    const y = top + i * rowH
    const band = i % 2 === 0 ? '#ffffff' : PALE
    out += `<rect x="10" y="${y}" width="${W - 20}" height="${rowH - 6}" rx="8" fill="${band}" stroke="${GRAY_T}" stroke-width="1"/>`
    out += txt11a(20, y + 20, r.fam, 10.5, i % 2 === 0 ? BLUE : PURPLE, 'start', '700')
    out += txt11a(172, y + 20, r.reg, 10, DARK, 'start')
    out += pill11a(W - 20 - (r.cost.length * 6.2 + 16), y + 1, r.cost, YELLOW_T, INK, RED)
  })
  out += txt11a(W / 2, H - 26, 'eleven shelves, eleven witnesses, eleven cost cells — the whole book on one card', 10.5, DEEP_GREEN, 'middle', '700')
  out += txt11a(W / 2, H - 10, 'a cost cell is a promise shape, not a stopwatch reading', 10, MID)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The one-page algorithm map with eleven family rows. Divide-and-conquer with the FFT race at n equals 1024, 10,240 butterflies versus 1,048,576 school moves, cost n log n. Sorting and selection with mergesort comparisons 17 at n 8, 49 at n 16, 129 at n 32, cost n log n. Searching structures with binary search taking 10 probes on 1,024 sorted keys, cost log n. Dynamic programming with the LCS table of 72 cells at 8 by 9 and the knapsack table of 55 cells at 5 by 11, cost nk. Greedy with proofs with Huffman merges 90 plus 140 plus 200 plus 290 plus 390 plus 610 plus 1000 equals 2720, cost n log n plus proofs. Graphs with Dijkstra on 6 nodes and 9 edges giving 9 relaxations and 15 touches, cost V plus E. Amortized with the dynamic table at 31 total for 16 inserts and a promise of 3 per insert, cost amortized 3. Randomized with expected small checks per rolling-hash window, cost expected. String matching with KMP pi of abababca of length 8 and RK h of 26 equals 26, cost n plus m. Number theory with Euclid taking 3 steps to gcd of 1071 and 462 equals 21 and 3 to the 100 in 10 ops versus 99, cost polylog. Geometry with the hull of the 8-point witness having 4 vertices and area 10, cost n log n. Footer: eleven shelves, eleven witnesses, eleven cost cells; a cost cell is a promise shape, not a stopwatch reading.">${out}</svg>`
}

/* ------------------------------------------------------------------ */
/* Body figure 2 — the cost-shape legend: the seven shapes that fill   */
/* the map's cost cells, drawn to scale at n = 32.                     */
/* ------------------------------------------------------------------ */
function shapeLegend11a(): string {
  const W = 660
  const rowH = 34
  const top = 56
  const shapes: { name: string; at: string; val: number }[] = [
    { name: 'log n', at: 'log₂ 32 = 5', val: 5 },
    { name: 'n', at: 'n = 32', val: 32 },
    { name: 'n log n', at: '32 × 5 = 160', val: 160 },
    { name: 'nk', at: '32 × 5 = 160', val: 160 },
    { name: 'n + m', at: '32 + 32 = 64', val: 64 },
    { name: 'amortized', at: '3 per insert, a constant', val: 3 },
    { name: 'polylog', at: '(log n)² = 25', val: 25 },
  ]
  const scale = 1.3
  const H = top + shapes.length * rowH + 52
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt11a(W / 2, 24, 'the cost-shape legend: seven shapes, drawn to scale at n = 32', 12.5, INK, 'middle', '700')
  shapes.forEach((s, i) => {
    const y = top + i * rowH
    const colors = [PURPLE, BLUE, GREEN, RED, DEEP_GREEN, DARK, MID]
    const w = Math.max(10, Math.round(s.val * scale))
    out += pill11a(16, y, s.name, i === 5 ? YELLOW_T : BLUE_T, INK, colors[i])
    out += `<rect x="150" y="${y + 3}" width="${w}" height="18" rx="4" fill="${colors[i]}"/>`
    out += txt11a(160 + w, y + 17, s.at, 10, DARK, 'start', '700')
  })
  out += txt11a(W / 2, H - 34, 'each bar is honest to scale against n log n = 160 — the ladder is steep', 10.5, DARK, 'middle', '700')
  out += txt11a(W / 2, H - 16, 'doubling n moves a log n bar one notch, an n bar one lane, an n² bar a whole page', 10, MID)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The cost-shape legend drawn to scale at n equals 32. Log n is 5. Plain n is 32. n log n is 160. nk with k 5 is 160. n plus m is 64. Amortized is a constant 3 per insert. Polylog, log n squared, is 25. Bars are drawn to scale against n log n at 160, and doubling n moves a log n bar one notch, an n bar one lane, and an n squared bar a whole page.">${out}</svg>`
}

/* ------------------------------------------------------------------ */
/* Body figure 3 — the mergesort comparison recurrence tree with the   */
/* pinned census 17, 49, 129.                                          */
/* ------------------------------------------------------------------ */
function mergeTree11a(): string {
  const W = 680
  const H = 372
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="m11a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${DARK}"/></marker></defs>`
  out += txt11a(W / 2, 24, 'the merge tree: every merge of n items pays n − 1 comparisons', 12.5, INK, 'middle', '700')
  const node = (x: number, y: number, label: string, cost: string, c: string, fill: string) => {
    out += `<rect x="${x - 42}" y="${y - 16}" width="84" height="32" rx="8" fill="${fill}" stroke="${c}" stroke-width="1.8"/>`
    out += txt11a(x, y - 3, label, 10.5, INK, 'middle', '700')
    out += txt11a(x, y + 11, cost, 9.5, c, 'middle', '700')
  }
  /* level 0: 8 items */
  node(170, 70, '8 items', 'merge pays 7', BLUE, BLUE_T)
  /* level 1: 4 + 4 */
  node(110, 134, '4 items', 'merge pays 3', GREEN, GREEN_T)
  node(230, 134, '4 items', 'merge pays 3', GREEN, GREEN_T)
  /* level 2: 2 × 4 */
  const two = [50, 110, 170, 230]
  two.forEach((x) => node(x, 198, '2 items', 'pays 1', PURPLE, '#ffffff'))
  /* leaves */
  const leaves = [26, 62, 98, 134, 170, 206, 242, 278]
  leaves.forEach((x) => node(x, 262, '1', '0', LIGHT, '#ffffff'))
  /* connectors */
  const line = (x1: number, y1: number, x2: number, y2: number) =>
    `<path d="M${x1},${y1} C${x1},${(y1 + y2) / 2} ${x2},${(y1 + y2) / 2} ${x2},${y2}" fill="none" stroke="${DARK}" stroke-width="1.4" marker-end="url(#m11a)"/>`
  line(140, 86, 110, 116)
  line(200, 86, 230, 116)
  line(96, 150, 50, 180)
  line(124, 150, 110, 180)
  line(216, 150, 170, 180)
  line(244, 150, 230, 180)
  for (let i = 0; i < 8; i++) line(two[Math.floor(i / 2)] + (i % 2 === 0 ? -28 : 28), 214, leaves[i], 244)
  out += txt11a(170, 296, '7 + 3 + 3 + 1 + 1 + 1 + 1 = 17 comparisons at n = 8', 11, DEEP_GREEN, 'middle', '700')
  /* right panel: the census ladder */
  out += `<rect x="420" y="56" width="248" height="256" rx="10" fill="#ffffff" stroke="${GRAY_T}" stroke-width="1.4"/>`
  out += txt11a(544, 80, 'the same tree, bigger inputs', 11, INK, 'middle', '700')
  const rungs: { n: string; sum: string; total: string }[] = [
    { n: 'n = 8', sum: '7 + 5 + 5', total: '17' },
    { n: 'n = 16', sum: '15 + 17 + 17', total: '49' },
    { n: 'n = 32', sum: '31 + 49 + 49', total: '129' },
  ]
  rungs.forEach((r, i) => {
    const y = 104 + i * 66
    out += pill11a(438, y, r.n, YELLOW_T, INK, RED)
    out += txt11a(544, y + 24, r.sum, 11, DARK, 'middle', '700')
    out += txt11a(544, y + 42, `= ${r.total} comparisons`, 12, DEEP_GREEN, 'middle', '700')
    if (i < 2) out += `<line x1="544" y1="${y + 52}" x2="544" y2="${y + 62}" stroke="${LIGHT}" stroke-width="1.4" marker-end="url(#m11a)"/>`
  })
  out += txt11a(W / 2, H - 14, 'the shape of the ladder is n log n — 17, 49, 129 are its first honest rungs', 10.5, MID)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The mergesort comparison tree. Eight items split into two fours, then four twos, then eight singles. Each merge of n items pays n minus 1 comparisons: the top merge pays 7, the two merges of four pay 3 each, the four merges of two pay 1 each, the singles pay nothing. The sum 7 plus 3 plus 3 plus 1 plus 1 plus 1 plus 1 equals 17 comparisons at n equals 8. The right panel shows the census ladder: n equals 8 gives 7 plus 5 plus 5 equals 17; n equals 16 gives 15 plus 17 plus 17 equals 49; n equals 32 gives 31 plus 49 plus 49 equals 129. The shape of the ladder is n log n.">${out}</svg>`
}

/* ------------------------------------------------------------------ */
/* Body figure 4 — the decision-tree floors 16 and 29 beside what a    */
/* real sorter spends, and beside the naive n − 1 guess.               */
/* ------------------------------------------------------------------ */
function floorBars11a(): string {
  const W = 660
  const H = 316
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt11a(W / 2, 24, 'the decision-tree floor: no comparison sort can live under it', 12.5, INK, 'middle', '700')
  const bar = (x: number, y: number, val: number, label: string, c: string, fill: string) => {
    const w = val * 7
    out += txt11a(x, y + 14, label, 10, DARK, 'start', '700')
    out += `<rect x="${x + 118}" y="${y}" width="${w}" height="22" rx="5" fill="${fill}" stroke="${c}" stroke-width="1.6"/>`
    out += txt11a(x + 128 + w, y + 15, String(val), 11, INK, 'start', '700')
    return y + 40
  }
  out += txt11a(24, 52, 'panel one · 8 items', 11, BLUE, 'start', '700')
  let y = 66
  y = bar(24, y, 7, 'naive guess n − 1', RED, RED_T)
  y = bar(24, y, 16, 'the floor ⌈log₂ 8!⌉', PURPLE, '#ffffff')
  y = bar(24, y, 17, 'mergesort achieved', GREEN, GREEN_T)
  out += txt11a(24, y + 2, '8! = 40,320 orders → log₂ 40,320 = 15.3 → floor 16; mergesort pays 17, one over', 10, MID, 'start')
  out += txt11a(24, 202, 'panel two · 12 items', 11, PURPLE, 'start', '700')
  y = 216
  y = bar(24, y, 11, 'naive guess n − 1', RED, RED_T)
  y = bar(24, y, 29, 'the floor ⌈log₂ 12!⌉', PURPLE, '#ffffff')
  out += txt11a(24, y + 2, '12! = 479,001,600 orders → log₂ = 28.8 → floor 29; any sorter must pay 29 or more', 10, MID, 'start')
  out += txt11a(W / 2, H - 12, 'the floor is a promise about every sorter, not a stopwatch about one', 10.5, DEEP_GREEN, 'middle', '700')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The decision-tree floor figure. Panel one, eight items: the naive guess of n minus 1 is 7, the floor is the ceiling of log 2 of 8 factorial which is 16, and mergesort achieved 17, one over the floor. Panel two, twelve items: the naive guess is 11, the floor is the ceiling of log 2 of 12 factorial which is 29, because 12 factorial is 479,001,600 orders. Any comparison sorter must pay 29 or more. The floor is a promise about every sorter, not a stopwatch about one.">${out}</svg>`
}

/* ================================================================== */
/* PART A BLOCKS                                                       */
/* ================================================================== */

blocks11a = [
  { kind: 'para', text: 'The trip is over. You and your family empty the backpack on the kitchen table. Bus tickets, boat tickets, one cable-car ticket, a museum stub. You lay them in a long line, oldest first. Now the whole trip fits on one table. You can point at any ticket and tell its story. You can see which day cost the most.' },
  { kind: 'para', text: 'This book just finished a trip too. Ten chapters of walks: sorting walks, graph walks, string walks, number walks. This lesson is the kitchen table. We lay every walk side by side. Each walk keeps **one witness** — one small problem with an exact, counted answer — and **one honest cost** — the shape of its bill.' },
  { kind: 'heading', text: 'A Map Of The Whole Trip' },
  { kind: 'para', text: 'What is a family of algorithms? Imagine a toy shop with eleven shelves. Every toy on one shelf is built the same way. The shelf called *divide-and-conquer* keeps toys that split a big job into small jobs. The shelf called *greedy* keeps toys that grab the best thing now and never look back. Eleven shelves in all.' },
  { kind: 'para', text: 'Each shelf keeps one **representative register**. That is a fancy name for a simple thing: one small worked example with real numbers, counted by hand, that shows the shelf\'s machine working. Not a story. A receipt. Seventeen comparisons. Seventy-two table cells. Ten folded operations. Numbers you can check yourself.' },
  { kind: 'para', text: 'And each shelf hangs one **cost cell** on its door. The cost cell is the shape of the bill when the input grows. Log n. n log n. nk. n + m. Eleven cost cells for eleven shelves — and the map carries exactly 11 family rows and 11 cost cells.' },
  { kind: 'callout', tone: 'insight', title: 'Why one page beats ten chapters of notes', text: 'A map with costs does three jobs at once. It reminds you *where* a tool lives, so you can find it again. It reminds you *what the tool costs*, so you can predict the bill before you run it. And it reminds you *how the bill was earned*, because every row keeps a counted witness you can recompute on paper. When a new problem knocks, you do not start from zero: you walk the map, match the shape of the problem to a shelf, and borrow the shelf\'s cost cell as your first prediction. That is what working algorithmists actually do, and it is what this lesson trains.' },
  { kind: 'terms', items: [
    { term: 'algorithm map', def: 'The one-page card that lists every family from this book, one representative register per family, and one honest cost cell per family. Eleven rows here.' },
    { term: 'family (or paradigm)', def: 'A shelf of algorithms built the same way: divide-and-conquer, dynamic programming, greedy with proofs, graphs, and so on.' },
    { term: 'representative register', def: 'One small counted witness for a family — mergesort\'s 17 comparisons at n = 8, the LCS table\'s 72 cells — recomputed from this book\'s own chapters.' },
    { term: 'cost cell', def: 'The shape of a family\'s bill, written in n: log n, n log n, nk, n + m, V + E, amortized 3, expected, polylog.' },
    { term: 'decision-tree floor', def: 'The fewest comparisons ANY comparison sorter must pay: the ceiling of log₂ of n factorial. 16 at 8 items, 29 at 12 items.' },
    { term: 'amortized cost', def: 'A promise paid evenly: a few expensive operations are smoothed so every operation can be charged the same small price, like saving 3 coins per week for a big trip.' },
  ] },
  { kind: 'callout', tone: 'definition', title: 'What "cost" is said to be', text: 'An algorithm is said to run in time $f(n)$ if, on every input of size $n$, the number of basic steps it performs is at most $c \\cdot f(n)$ for some constant $c$ that does not depend on $n$. In five-year-old words: the cost cell is a promise about the *shape* of the bill, not the number of seconds. If the bill grows like $n \\log n$, then doubling the items a little more than doubles the work, forever, on any fair machine. The constant $c$ is your computer\'s business; the shape $f(n)$ is the algorithm\'s business. The map only prints shapes.' },
  { kind: 'figure', caption: 'The one-page map itself: 11 family rows, each with its representative register recomputed from this book\'s chapters 2–9, and its honest cost cell. Read it top to bottom like tickets on a table.', svg: mapFigure11a() },
  { kind: 'heading', text: 'Reading A Row: Shape Before Speed' },
  { kind: 'para', text: 'Take the row for *sorting and selection*. Its register is mergesort\'s comparison census: 17 comparisons at n = 8, then 49 at n = 16, then 129 at n = 32. Its cost cell is n log n. The register is the receipt; the cost cell is the shape the receipts follow.' },
  { kind: 'para', text: 'Why do we print shapes and not seconds? Because seconds lie. The same mergesort runs at different speeds on a phone and a laptop. But the *shape* — how the bill grows when n grows — is the same everywhere. Shapes are the honest part.' },
  { kind: 'para', text: 'The seven shapes that fill the cost cells deserve their own look. Some grow slowly, some fast, and one — amortized — is a promise about *many* operations bundled together rather than about one operation. Draw them to scale once and you never confuse them again.' },
  { kind: 'figure', caption: 'The cost-shape legend. Seven shapes drawn to scale at n = 32: log n is 5, plain n is 32, n log n is 160, nk (with k = 5) is 160, n + m is 64, amortized 3 is a constant, polylog (log n)² is 25. Doubling n moves a log n bar one notch but an n² bar a whole page.', svg: shapeLegend11a() },
  { kind: 'para', text: 'Now earn the map\'s most famous register. Mergesort splits the pile, sorts both halves, and merges them. Merging two sorted piles of $a$ and $b$ items takes $a + b - 1$ comparisons in the worst case — you compare the two front cards, one goes home, repeat, until one pile empties.' },
  { kind: 'derivation', title: 'The comparison recurrence, from merge to census', statement: 'Count the worst-case comparisons mergesort makes on $n$ items, and check the census 17, 49, 129.', steps: [
    { label: 'Now, write the merge bill', formula: 'T(n) = (n-1) + T(\\lfloor n/2 \\rfloor) + T(\\lceil n/2 \\rceil)', explanation: 'One merge of $n$ items costs $n - 1$ comparisons, plus whatever both halves cost. Splitting $n = 8$ gives halves $4$ and $4$.' },
    { label: 'So, climb up from the bottom', formula: 'T(2) = 1,\\quad T(4) = 3 + 1 + 1 = 5,\\quad T(8) = 7 + 5 + 5 = 17', explanation: 'A merge of 2 pays 1. A merge of 4 pays 3 and holds two merges of 2. A merge of 8 pays 7 and holds two merges of 4. The census at $n = 8$ lands on 17.' },
    { label: 'Now, double the pile', formula: 'T(16) = 15 + 17 + 17 = 49,\\qquad T(32) = 31 + 49 + 49 = 129', explanation: 'Each doubling adds one more level of merge work. The register says 49 at $n = 16$ and 129 at $n = 32$, and the recurrence lands on both exactly.' },
  ], result: 'Hence the census 17, 49, 129 is just the recurrence $(n-1) + T(a) + T(b)$ counted out, and its shape is n log n.' },
  { kind: 'figure', caption: 'The merge tree. The top merge of 8 items pays 7, the two merges of 4 pay 3 each, the four merges of 2 pay 1 each: 7 + 3 + 3 + 1 + 1 + 1 + 1 = 17. The ladder repeats: 15 + 17 + 17 = 49 at n = 16, then 31 + 49 + 49 = 129 at n = 32.', svg: mergeTree11a() },
  { kind: 'para', text: 'Can any sorter do better than that shape? Not by comparing only. Stack every possible order of the items as a leaf of a big tree. Each comparison is a question with two answers, so the tree must reach $n!$ leaves before it knows the order. That counting argument sets a floor under every comparison sorter at once.' },
  { kind: 'callout', tone: 'theorem', title: 'The decision-tree floor', text: 'Every sorting algorithm that only compares items must make at least $\\lceil \\log_2 n! \\rceil$ comparisons in the worst case. In five-year-old words: $n$ items can arrive in $n!$ different orders, and each yes-or-no comparison can split the remaining guesses into two piles, so you need at least enough questions to peel $n!$ guesses down to one. For $n = 8$: $\\log_2 40320 = 15.3$, so the floor is 16. For $n = 12$: $\\log_2 479001600 = 28.8$, so the floor is 29. Mergesort\'s 17 at $n = 8$ sits exactly one step above its floor.' },
  { kind: 'figure', caption: 'The floors against the achieved. At 8 items the floor is 16 and mergesort pays 17; at 12 items the floor jumps to 29 while the naive n − 1 guess of 11 is far under — which is exactly why the naive guess cannot sort by comparisons alone.', svg: floorBars11a() },
  { kind: 'para', text: 'Notice what the floor is not. It is not a stopwatch. It does not say your laptop will take some number of microseconds. It says: *no comparison sorter, however clever, ever written or never yet invented, can beat 16 comparisons on 8 items in the worst case.* A floor is a promise about every machine forever. That is a much stronger kind of sentence.' },
  { kind: 'callout', tone: 'warn', title: 'The two classic map-reading mistakes', text: 'Mistake one: reading a cost cell as a stopwatch. "$n \\log n$" does not mean "fast" in seconds; it names a growth shape. A slow $n \\log n$ routine can beat a fast n² routine only when $n$ is big enough — and the crossover point depends on the machine. Mistake two: reading a floor as an achieved cost. The floor at 12 items is 29, but no sorter we built in this book is *at* that floor; floors tell you where nobody can go, not where you will land. Keep the two columns apart: floors are walls, cost cells are shapes, registers are receipts.' },
  { kind: 'para', text: 'With the two sorting registers earned — 17 at n = 8 and the floor 16 — the map is no longer a poster. It is a card you can audit. The next part walks the remaining shelves: the counting grids, the greedy proofs, the graph walk, the piggy bank, the string watchers, the number tricks, the rubber band, and the FFT race. Bring a pencil. Every shelf lets you.' },
]
}

let blocks11b: Block[]
{ // seat 11 part b (CS RUN 80 swarm)

/* ================================================================== */
/* 10.1 THE ALGORITHM MAP WITH COSTS — CS RUN 80, seat alg11, part B.  */
/* Theory part 2: walking every remaining shelf of the map, the map    */
/* table (11 family rows, 11 cost cells), the 5x5 quiz with pinned key */
/* [0,2,1,4,4], and the formula cards. Registers recomputed from the   */
/* book's own chapters: LCS 72 cells (8x9), knapsack 55 cells (5x11),  */
/* Huffman 2720 = 90+140+200+290+390+610+1000, Dijkstra 9 relaxations  */
/* / 15 touches, amortized 3 / 31 total at 16 inserts, KMP pi length   */
/* 8, RK h("26") = 26, Euclid 3 steps to 21, 3¹⁰⁰ in 10 ops vs 99 naive; */
/* SVG law: sanctioned palette only, aria-labels everywhere, Unicode   */
/* superscripts inside svg text, chip widths computed from labels.     */
/* ================================================================== */

const INK = '#1e293b'
const DARK = '#334155'
const MID = '#64748b'
const LIGHT = '#94a3b8'
const PALE = '#e2e8f0'
const BLUE = '#2563eb'
const GREEN = '#059669'
const PURPLE = '#7c3aed'
const RED = '#dc2626'
const GREEN_T = '#dcfce7'
const DEEP_GREEN = '#047857'
const GRAY_T = '#cbd5e1'
const RED_T = '#fee2e2'
const BLUE_T = '#dbeafe'
const YELLOW_T = '#fef9c3'

function pill11b(x: number, y: number, label: string, fill: string, ink: string, stroke: string, w?: number): string {
  const width = w ?? Math.round(label.length * 6.2 + 16)
  return `<rect x="${x}" y="${y}" width="${width}" height="24" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/><text x="${x + width / 2}" y="${y + 16.5}" font-size="10.5" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

function txt11b(x: number, y: number, s: string, size: number, fill: string, anchor = 'middle', weight = '400'): string {
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}">${s}</text>`
}

/* Body figure 5 — the DP cell census: the LCS grid 8 × 9 = 72 and the */
/* knapsack grid 5 × 11 = 55.                                          */
function dpCensus11b(): string {
  const W = 660
  const H = 316
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt11b(W / 2, 24, 'the counting shelves: bills you can count cell by cell', 12.5, INK, 'middle', '700')
  /* left: LCS grid 8 cols x 9 rows */
  const gx = 60
  const gy = 70
  const c = 16
  for (let r = 0; r < 9; r++) {
    for (let col = 0; col < 8; col++) {
      out += `<rect x="${gx + col * c}" y="${gy + r * c}" width="${c - 1}" height="${c - 1}" fill="${(r + col) % 2 === 0 ? BLUE_T : '#ffffff'}" stroke="${BLUE}" stroke-width="0.8"/>`
    }
  }
  out += txt11b(gx + 4 * c, gy - 10, 'LCS: inputs of length 8 and 9', 10.5, DARK, 'middle', '700')
  out += txt11b(gx + 4 * c, gy + 9 * c + 18, '8 × 9 = 72 cells', 11.5, DEEP_GREEN, 'middle', '700')
  /* right: knapsack grid 11 cols x 5 rows */
  const kx = 360
  const ky = 96
  for (let r = 0; r < 5; r++) {
    for (let col = 0; col < 11; col++) {
      out += `<rect x="${kx + col * c}" y="${ky + r * c}" width="${c - 1}" height="${c - 1}" fill="${(r + col) % 2 === 0 ? GREEN_T : '#ffffff'}" stroke="${GREEN}" stroke-width="0.8"/>`
    }
  }
  out += txt11b(kx + 5.5 * c, ky - 10, 'knapsack: 4 items, capacity 10', 10.5, DARK, 'middle', '700')
  out += txt11b(kx + 5.5 * c, ky + 5 * c + 18, '5 × 11 = 55 cells', 11.5, DEEP_GREEN, 'middle', '700')
  out += txt11b(W / 2, H - 34, 'the knapsack keeps a zero row (no items) and a zero column (no capacity left)', 10, MID)
  out += txt11b(W / 2, H - 16, 'the bill is the grid: nk cells for k little purses — count it, do not guess it', 10.5, DEEP_GREEN, 'middle', '700')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The dynamic programming cell census. Left panel: the LCS table for inputs of length 8 and 9 is a grid of 8 columns by 9 rows, 72 cells in all, drawn as a blue checkerboard. Right panel: the zero-one knapsack table for 4 items and capacity 10 is a grid of 5 rows by 11 columns, 55 cells in all, drawn as a green checkerboard; the extra row is the zero-items row and the extra column is the zero-capacity column. The bill is the grid: nk cells for k little purses.">${out}</svg>`
}

/* Body figure 6 — the Huffman merge ladder: seven merges, cost 2720.  */
function huffmanLadder11b(): string {
  const W = 660
  const H = 316
  const merges = [90, 140, 200, 290, 390, 610, 1000]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt11b(W / 2, 24, 'the greedy shelf: Huffman merges two smallest piles, every time', 12.5, INK, 'middle', '700')
  const scale = 0.27
  merges.forEach((m, i) => {
    const y = 52 + i * 30
    const w = Math.max(14, Math.round(m * scale))
    out += txt11b(24, y + 15, `merge ${i + 1}`, 10, DARK, 'start', '700')
    out += `<rect x="110" y="${y}" width="${w}" height="22" rx="5" fill="${i === merges.length - 1 ? RED : GREEN}" opacity="${0.55 + 0.45 * (i / merges.length)}"/>`
    out += txt11b(120 + w, y + 15, String(m), 11, INK, 'start', '700')
    const run = merges.slice(0, i + 1).reduce((a, b) => a + b, 0)
    out += txt11b(W - 20, y + 15, `running total ${run}`, 9.5, MID, 'end')
  })
  out += pill11b(110, 266, '90 + 140 + 200 + 290 + 390 + 610 + 1000 = 2720', YELLOW_T, INK, RED)
  out += txt11b(W / 2, H - 10, 'each merge cost is paid once per item inside it — that is the identity', 10.5, DEEP_GREEN, 'middle', '700')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The Huffman merge ladder. Seven bars grow left to right: merge 1 costs 90, merge 2 costs 140, merge 3 costs 200, merge 4 costs 290, merge 5 costs 390, merge 6 costs 610, merge 7 costs 1000. Running totals rise 90, 230, 430, 720, 1110, 1720, 2720. The cost identity reads 90 plus 140 plus 200 plus 290 plus 390 plus 610 plus 1000 equals 2720. Each merge cost is paid once per item inside it.">${out}</svg>`
}

/* Body figure 7 — the graph-pole touch census: 6 nodes, 9 edges,      */
/* 9 relaxations, 6 + 9 = 15 touches.                                  */
function graphCensus11b(): string {
  const W = 680
  const H = 356
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt11b(W / 2, 24, 'the graph shelf: touch every vertex, relax every edge, count honestly', 12.5, INK, 'middle', '700')
  const nodes: { id: string; x: number; y: number; t: number }[] = [
    { id: 'A', x: 190, y: 86, t: 1 },
    { id: 'B', x: 360, y: 66, t: 2 },
    { id: 'C', x: 500, y: 150, t: 3 },
    { id: 'D', x: 440, y: 272, t: 4 },
    { id: 'E', x: 250, y: 292, t: 5 },
    { id: 'F', x: 110, y: 206, t: 6 },
  ]
  const edges: [number, number, string][] = [
    [0, 1, '1'], [1, 2, '2'], [2, 3, '3'], [3, 4, '4'], [4, 5, '5'], [5, 0, '6'], [0, 3, '7'], [1, 4, '8'], [2, 5, '9'],
  ]
  const P = (i: number) => nodes[i]
  edges.forEach(([a, b, n]) => {
    const p1 = P(a)
    const p2 = P(b)
    out += `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="${MID}" stroke-width="2"/>`
    const mx = (p1.x + p2.x) / 2
    const my = (p1.y + p2.y) / 2
    out += `<circle cx="${mx}" cy="${my}" r="10" fill="${YELLOW_T}" stroke="${RED}" stroke-width="1.3"/>`
    out += txt11b(mx, my + 3.5, n, 10, INK, 'middle', '700')
  })
  nodes.forEach((nd) => {
    out += `<circle cx="${nd.x}" cy="${nd.y}" r="15" fill="${BLUE}" stroke="${INK}" stroke-width="1.6"/>`
    out += txt11b(nd.x, nd.y + 4, nd.id, 11.5, '#ffffff', 'middle', '700')
    out += `<circle cx="${nd.x + 20}" cy="${nd.y - 16}" r="10" fill="${GREEN_T}" stroke="${DEEP_GREEN}" stroke-width="1.3"/>`
    out += txt11b(nd.x + 20, nd.y - 12.5, String(nd.t), 10, INK, 'middle', '700')
  })
  out += pill11b(24, 312, 'one relaxation per edge = 9', BLUE_T, INK, BLUE)
  out += pill11b(230, 312, '6 vertex touches + 9 edge touches = 15', GREEN_T, INK, DEEP_GREEN)
  out += txt11b(W / 2, H - 10, 'yellow badges are the 9 relaxations; green badges are the 6 vertex touches', 10.5, DEEP_GREEN, 'middle', '700')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The graph touch census on the 6-node, 9-edge graph. Nodes A through F sit on a ring; nine edges join them, including three chords. Each edge carries a yellow relaxation badge numbered 1 to 9, so there are 9 relaxations, one per edge. Each node carries a green touch badge numbered 1 to 6, so the walk touches 6 vertices and 9 edges, 15 touches in all. Footer: one relaxation per edge equals 9; six vertex touches plus nine edge touches equals 15.">${out}</svg>`
}

/* Body figure 8 — the amortized pole: 16 inserts, spikes, total 31.  */
function amortLadder11b(): string {
  const W = 660
  const H = 300
  const costs = [1, 2, 3, 1, 5, 1, 1, 1, 9, 1, 1, 1, 1, 1, 1, 1]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt11b(W / 2, 24, 'the piggy bank shelf: 16 inserts, four copy spikes, 31 coins in all', 12.5, INK, 'middle', '700')
  const bw = 30
  const gap = 7
  costs.forEach((cost, i) => {
    const x = 30 + i * (bw + gap)
    const h = cost * 12
    const spike = cost > 1
    out += `<rect x="${x}" y="${240 - h}" width="${bw}" height="${h}" rx="4" fill="${spike ? RED : GREEN_T}" stroke="${spike ? RED : GREEN}" stroke-width="1.4"/>`
    out += txt11b(x + bw / 2, 254, String(i + 1), 9.5, DARK, 'middle', '700')
    out += txt11b(x + bw / 2, 240 - h - 5, String(cost), 10, spike ? RED : DEEP_GREEN, 'middle', '700')
  })
  out += txt11b(30, 274, '16 plain inserts (green) + copies 1 + 2 + 4 + 8 = 15 (red spikes) → total 31', 10.5, DARK, 'start', '700')
  out += pill11b(392, 264, 'promise: charge 3 per insert', YELLOW_T, INK, RED)
  out += txt11b(W / 2, H - 8, '3 × 16 = 48 budgeted against 31 actually spent — the piggy bank absorbs the spikes', 10, MID)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The amortized ladder for 16 inserts into a doubling table. Sixteen bars stand for inserts 1 to 16. Most bars are short green cells costing 1. Red spikes rise at insert 2 costing 2, insert 3 costing 3, insert 5 costing 5, and insert 9 costing 9, when the table doubles and copies everything. Sixteen plain inserts plus copy spikes 1 plus 2 plus 4 plus 8 equals 15, giving total 31. The amortized promise charges 3 per insert: 3 times 16 equals 48 budgeted against 31 spent.">${out}</svg>`
}

/* Body figure 9 — the string-matching pole: KMP pi length 8 and       */
/* RK h("26") = 26.                                                    */
function stringCensus11b(): string {
  const W = 680
  const H = 232
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt11b(W / 2, 24, 'the string shelf: a memory table and a fingerprint, both tiny', 12.5, INK, 'middle', '700')
  /* KMP panel */
  out += txt11b(190, 52, 'KMP prefix table: pi(abababca)', 11, DARK, 'middle', '700')
  const pat = ['a', 'b', 'a', 'b', 'a', 'b', 'c', 'a']
  const pi = [0, 0, 1, 2, 3, 4, 0, 1]
  pat.forEach((ch, i) => {
    const x = 70 + i * 30
    out += `<rect x="${x}" y="62" width="28" height="28" rx="6" fill="${BLUE_T}" stroke="${BLUE}" stroke-width="1.4"/>`
    out += txt11b(x + 14, 81, ch, 12, INK, 'middle', '700')
    out += `<rect x="${x}" y="94" width="28" height="22" rx="6" fill="#ffffff" stroke="${PURPLE}" stroke-width="1.4"/>`
    out += txt11b(x + 14, 109.5, String(pi[i]), 10.5, PURPLE, 'middle', '700')
  })
  out += pill11b(70, 128, 'pi length 8', '#ffffff', INK, PURPLE)
  out += txt11b(190, 172, 'read the pattern once; the table remembers where to re-anchor', 9.5, MID)
  /* RK panel */
  out += txt11b(500, 52, 'RK fingerprint: h("26"), base 10, mod 101', 11, DARK, 'middle', '700')
  const digits = ['2', '6']
  digits.forEach((d, i) => {
    const x = 440 + i * 40
    out += `<rect x="${x}" y="62" width="34" height="28" rx="6" fill="${GREEN_T}" stroke="${GREEN}" stroke-width="1.4"/>`
    out += txt11b(x + 17, 81, d, 12, INK, 'middle', '700')
  })
  out += pill11b(418, 100, 'h = 2 × 10 + 6 = 26', '#ffffff', INK, DEEP_GREEN)
  out += pill11b(452, 128, 'h("26") = 26', YELLOW_T, INK, RED)
  out += txt11b(500, 172, 'slide the window; roll the fingerprint; expect few checks', 9.5, MID)
  out += txt11b(W / 2, H - 10, 'cost cell n + m: read the haystack once, read the needle once', 10.5, DEEP_GREEN, 'middle', '700')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The string matching census. Left: the KMP prefix table for the pattern a b a b a b c a shows pi values 0, 0, 1, 2, 3, 4, 0, 1 in eight purple cells; pi length 8. Right: the Rabin-Karp fingerprint of the window 26 with base 10 and modulus 101 is h equals 2 times 10 plus 6 equals 26, so h of 26 is 26. The cost cell is n plus m: read the haystack once and the needle once.">${out}</svg>`
}

/* Body figure 10 — the number-theory pole: Euclid 3 steps and the     */
/* folded power 10 ops vs 99 naive.                                    */
function numTheory11b(): string {
  const W = 680
  const H = 250
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt11b(W / 2, 24, 'the number shelf: big questions, small bills', 12.5, INK, 'middle', '700')
  /* Euclid chain */
  out += txt11b(180, 52, 'Euclid on (1071, 462)', 11, DARK, 'middle', '700')
  const chain = ['(1071, 462)', '(462, 147)', '(147, 21)', '(21, 0)']
  chain.forEach((s, i) => {
    const x = 30 + i * 88
    out += pill11b(x, 62, s, i === chain.length - 1 ? GREEN_T : BLUE_T, INK, i === chain.length - 1 ? DEEP_GREEN : BLUE)
    if (i < chain.length - 1) {
      out += `<line x1="${x + 88 + 6}" y1="74" x2="${x + 82 + 16}" y2="74" stroke="${DARK}" stroke-width="1.6"/>`
    }
  })
  out += txt11b(180, 106, '1071 = 2 × 462 + 147 · 462 = 3 × 147 + 21 · 147 = 7 × 21 + 0', 10, MID)
  out += pill11b(96, 118, '3 division steps → gcd = 21', YELLOW_T, INK, RED)
  /* power folding */
  out += txt11b(500, 52, '3¹⁰⁰ by folding', 11, DARK, 'middle', '700')
  const bar = (y: number, w: number, label: string, val: string, c: string, fill: string) => {
    out += txt11b(388, y + 14, label, 10, DARK, 'start', '700')
    out += `<rect x="478" y="${y}" width="${w}" height="22" rx="5" fill="${fill}" stroke="${c}" stroke-width="1.6"/>`
    out += txt11b(488 + w, y + 15, val, 11, INK, 'start', '700')
  }
  bar(66, 40, 'folded: 3 + 7', '10 ops', GREEN, GREEN_T)
  bar(96, 160, 'naive: 99 multiplies', '99 ops', RED, RED_T)
  out += txt11b(500, 140, '7 squarings + 3 multiplies, instead of 99 multiplies', 9.5, MID)
  out += txt11b(W / 2, H - 10, 'polylog: the bill grows with the number of digits, not the size of the number', 10.5, DEEP_GREEN, 'middle', '700')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The number theory census. Left: Euclid on the pair 1071 and 462 walks (1071, 462), then (462, 147), then (147, 21), then (21, 0), in 3 division steps, giving gcd 21. Right: computing 3 to the 100 by folding costs 3 plus 7 equals 10 ops, against 99 naive multiplies. Polylog: the bill grows with the number of digits, not the size of the number.">${out}</svg>`
}

/* Body figure 11 — the geometry pole: 8 nails, 4 hull vertices,       */
/* area 10.                                                            */
function hullFigure11b(): string {
  const W = 660
  const H = 340
  const X = (u: number) => 90 + u * 70
  const Y = (v: number) => 300 - v * 55
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt11b(W / 2, 24, 'the geometry shelf: stretch a rubber band around the nails', 12.5, INK, 'middle', '700')
  const hull: [number, number][] = [[0, 0], [3, 1], [4, 4], [0, 3]]
  const poly = hull.map((p) => `${X(p[0])},${Y(p[1])}`).join(' ')
  out += `<polygon points="${poly}" fill="${BLUE_T}" stroke="${BLUE}" stroke-width="2.2"/>`
  const inner: [number, number][] = [[1, 1], [2, 1], [1, 2], [2, 2]]
  inner.forEach((p) => {
    out += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="4.5" fill="${GRAY_T}" stroke="${MID}" stroke-width="1.2"/>`
  })
  hull.forEach((p) => {
    out += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="6.5" fill="${GREEN}" stroke="${INK}" stroke-width="1.6"/>`
  })
  out += txt11b(X(0) - 18, Y(0) + 16, '(0, 0)', 9.5, DARK, 'middle', '700')
  out += txt11b(X(3) + 24, Y(1) + 14, '(3, 1)', 9.5, DARK, 'middle', '700')
  out += txt11b(X(4) + 20, Y(4) - 4, '(4, 4)', 9.5, DARK, 'middle', '700')
  out += txt11b(X(0) - 26, Y(3), '(0, 3)', 9.5, DARK, 'middle', '700')
  out += pill11b(430, 80, '4 hull vertices', GREEN_T, INK, DEEP_GREEN)
  out += pill11b(430, 112, 'area 10 (shoelace 20 ÷ 2)', YELLOW_T, INK, RED)
  out += txt11b(430, 150, 'gray nails: 4 interior points', 10, MID, 'start')
  out += txt11b(430, 168, 'the band never dips: only corners count', 10, MID, 'start')
  out += txt11b(W / 2, H - 34, '8 nails in, 4 corners kept — the sweep-line and the scan pay n log n to sort first', 10.5, DEEP_GREEN, 'middle', '700')
  out += txt11b(W / 2, H - 14, 'then one clean walk around the survivors', 10, MID)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The convex hull of the 8-point witness. Eight nails are plotted; the rubber band wraps 4 of them, the green hull vertices at (0, 0), (3, 1), (4, 4) and (0, 3), drawn as a blue polygon. Four gray interior nails sit inside and never touch the band. The enclosed area is 10, the shoelace sum 20 divided by 2. The scan pays n log n to sort, then one clean walk around the survivors.">${out}</svg>`
}

/* Body figure 12 — the FFT race: 10,240 butterflies vs 1,048,576.    */
function fftRace11b(): string {
  const W = 660
  const H = 216
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt11b(W / 2, 24, 'the divide-and-conquer shelf: the FFT race at n = 1024', 12.5, INK, 'middle', '700')
  /* naive bar to scale: 600 px for 1,048,576 */
  out += txt11b(24, 56, 'school multiplication', 10, DARK, 'start', '700')
  out += `<rect x="24" y="64" width="600" height="26" rx="6" fill="${RED_T}" stroke="${RED}" stroke-width="1.6"/>`
  out += txt11b(36, 82, '1,048,576 school moves (n² = 1024²)', 10.5, INK, 'start', '700')
  /* FFT bar: 10240/1048576 × 600 = 5.9 px, drawn honestly tiny with a call-out */
  out += txt11b(24, 124, 'FFT butterflies', 10, DARK, 'start', '700')
  out += `<rect x="24" y="132" width="6" height="26" rx="3" fill="${GREEN}" stroke="${DEEP_GREEN}" stroke-width="1.4"/>`
  out += txt11b(38, 150, '10,240 butterflies (n log₂ n = 1024 × 10) — the honest bar is 6 px wide', 10.5, DEEP_GREEN, 'start', '700')
  out += pill11b(24, 168, 'ratio = 1,048,576 ÷ 10,240 = 102.4x', YELLOW_T, INK, RED)
  out += txt11b(W / 2, H - 12, 'same job, same machine — only the shape changed, and the shape is the whole prize', 10.5, DEEP_GREEN, 'middle', '700')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The FFT race at n equals 1024. The school multiplication bar spans the full width: 1,048,576 school moves, n squared at 1024 squared. The FFT bar is an honest 6 pixels wide: 10,240 butterflies, n log 2 n at 1024 times 10. The ratio is 1,048,576 divided by 10,240 equals 102.4x. Same job, same machine; only the shape changed, and the shape is the whole prize.">${out}</svg>`
}

/* ================================================================== */
/* PART B BLOCKS                                                       */
/* ================================================================== */

blocks11b = [
  { kind: 'heading', text: 'The Counting Shelves: Cells You Can Touch' },
  { kind: 'para', text: 'Open the dynamic-programming shelf. Its toys are grids. Imagine a cookie tray: one little cup for every small question. To answer the big question, you fill every cup, once, in order. The bill is simply the number of cups.' },
  { kind: 'para', text: 'The shelf keeps two receipts. The first is the *longest common subsequence* table for two inputs of length 8 and 9: a grid of 8 × 9 = **72 cells**. The second is the *0/1 knapsack* table for 4 items with capacity 10: 5 rows (zero to four items) times 11 columns (zero to ten capacity) = **55 cells**.' },
  { kind: 'derivation', title: 'Counting the DP grids', statement: 'Turn item counts into cell counts for the two counting shelves.', steps: [
    { label: 'Now, count the LCS cups', formula: '8 \\times 9 = 72', explanation: 'One row per prefix of the first word (8 of them) and one column per prefix of the second (9 of them). Every cup is filled once.' },
    { label: 'Now, count the knapsack cups', formula: '(4 + 1) \\times (10 + 1) = 5 \\times 11 = 55', explanation: 'The knapsack keeps a zero row for "no items yet" and a zero column for "no capacity left". Four items give 5 rows; capacity 10 gives 11 columns.' },
    { label: 'So, read the shape', formula: '\\text{cells} = nk', explanation: 'The knapsack grid is items × capacities — the $nk$ cell on the map. Double the items or the capacity and the tray doubles too. Honest, predictable, fillable.' },
  ], result: 'Hence the counting shelves carry 72 cells and 55 cells, and their shared cost cell reads nk.' },
  { kind: 'figure', caption: 'The DP cell census. Left: the LCS grid for inputs of length 8 and 9 holds 8 × 9 = 72 cells. Right: the knapsack grid for 4 items and capacity 10 holds 5 × 11 = 55 cells — the spare row is "no items", the spare column is "no capacity".', svg: dpCensus11b() },
  { kind: 'heading', text: 'The Greedy Shelf: Grab, Merge, Prove' },
  { kind: 'para', text: 'The greedy shelf\'s machine is Huffman\'s code builder. Picture piles of candy, one pile per letter, each pile as tall as the letter\'s frequency. The recipe: find the two *smallest* piles, merge them into one, write the merge cost on a ticket, repeat until one pile is left.' },
  { kind: 'para', text: 'This shelf\'s register is the stack of tickets: the seven merges cost 90, 140, 200, 290, 390, 610 and 1000. Add the stack: **90 + 140 + 200 + 290 + 390 + 610 + 1000 = 2720**. That total is the code\'s cost — every ticket is paid once per item inside it, so the stack of tickets equals the total code length.' },
  { kind: 'callout', tone: 'historical', title: 'Huffman, 1952', text: 'David A. Huffman was a graduate student at MIT in 1952 when a term-paper problem — instead of a final exam — led him to the merge-the-two-smallest-piles recipe. His paper, "A Method for the Construction of Minimum-Redundancy Codes", appeared in 1952, and the greedy step has carried his name ever since. The map\'s "greedy with proofs" row exists because the recipe is cheap to state and still needs a real argument to prove it best.' },
  { kind: 'figure', caption: 'The Huffman merge ladder. Seven merges cost 90, 140, 200, 290, 390, 610, 1000; the running total climbs 90, 230, 430, 720, 1110, 1720, 2720. The cost identity 90+140+200+290+390+610+1000 = 2720 is this shelf\'s pinned register.', svg: huffmanLadder11b() },
  { kind: 'heading', text: 'The Graph Shelf: Touches And Relaxations' },
  { kind: 'para', text: 'Graphs are hallways and doors. Dijkstra walks hallways always through the cheapest open door first, and each time a shortcut beats a known distance, it *relaxes* that door\'s record. The census graph is small on purpose: 6 nodes and 9 edges, countable by hand.' },
  { kind: 'para', text: 'Its register: **9 relaxations** — exactly one per edge, because every edge gets its chance to offer a shortcut — and **15 touches**: 6 vertex touches plus 9 edge touches. The same count is the graph family\'s cost cell, V + E: a bill that grows with halls plus doors, and nothing else.' },
  { kind: 'derivation', title: 'The touch census on the 6-node, 9-edge graph', statement: 'Where do 9 relaxations and 15 touches come from?', steps: [
    { label: 'Now, count the edges', formula: 'E = 9', explanation: 'The census graph has six ring edges and three chords. Each edge may be relaxed once — a shortcut offer — so the relaxation census is 9.' },
    { label: 'So, count the touches', formula: 'V + E = 6 + 9 = 15', explanation: 'A tidy walk touches each vertex once (6) and each edge once (9). Six plus nine is 15 touches — the register, and the family\'s cost cell $V + E$.' },
    { label: 'Hence, trust the shape', formula: '\\text{bill} \\sim V + E', explanation: 'Double the map\'s halls and doors and the bill roughly doubles. No hidden V × V trap hides in this shelf\'s honest machines.' },
  ], result: 'Hence 9 relaxations and 6 + 9 = 15 touches: the graph shelf\'s receipt, and its cost cell V + E.' },
  { kind: 'figure', caption: 'The graph-pole touch census on the 6-node, 9-edge graph. Yellow badges number the 9 edge relaxations, one per edge; green badges number the 6 vertex touches. Together: 6 + 9 = 15 touches.', svg: graphCensus11b() },
  { kind: 'heading', text: 'The Piggy Bank Shelf: Amortized Promises' },
  { kind: 'para', text: 'The amortized shelf is a piggy bank. Most weeks you slip in one coin. Once in a while comes a big expense — the toy table doubles and must copy everything it owns. The shelf\'s promise: if you charge **3 coins per insert**, the bank never runs dry.' },
  { kind: 'example', title: 'Sixteen inserts into a doubling table', steps: [
    'Sol. The table starts at size 1 and doubles whenever it is full; count 16 plain inserts plus the copying spikes.',
    'Now, the doublings land at inserts 2, 3, 5 and 9: they copy 1, then 2, then 4, then 8 items, so those inserts cost 2, 3, 5 and 9.',
    'So, add the whole week: 16 plain coins for the inserts plus 1 + 2 + 4 + 8 = 15 coins of copying gives 31 coins in all.',
    'Hence the register: 31 total for 16 inserts, while the amortized promise of 3 per insert budgets 3 × 16 = 48 — the bank absorbs every spike and never overdrafts.',
  ], answer: 'Hence 16 inserts cost 31 in all, and the amortized promise is 3 per insert.' },
  { kind: 'figure', caption: 'The amortized ladder. Sixteen green bars cost 1 each; red spikes at inserts 2, 3, 5 and 9 cost 2, 3, 5 and 9 when the table doubles and copies 1, 2, 4 and 8 items. Total 31; the promise charges 3 per insert (3 × 16 = 48 ≥ 31).', svg: amortLadder11b() },
  { kind: 'heading', text: 'The String And Randomized Shelves' },
  { kind: 'para', text: 'Two shelves watch strings. The *string matching* shelf keeps KMP\'s little memory table: for the pattern "abababca" the prefix table pi reads 0, 0, 1, 2, 3, 4, 0, 1 — **pi length 8**, one entry per pattern letter. The table remembers how far to slide after a mismatch, so the haystack is read once.' },
  { kind: 'para', text: 'Beside it, the *randomized* shelf keeps the rolling hash. Take the window "26", base 10, mod 101: the fingerprint is 2 × 10 + 6 = **26**, so h("26") = 26. Slide the window and the fingerprint rolls forward in one small step. Dice decide where the rare checks happen — that is why this shelf\'s cost cell says *expected*.' },
  { kind: 'figure', caption: 'The string-matching pole. Left: KMP\'s prefix table for "abababca" holds 8 entries (pi length 8). Right: the Rabin-Karp fingerprint h("26") = 26 with base 10 and mod 101. Both shelves read their inputs once: the cost cell n + m.', svg: stringCensus11b() },
  { kind: 'heading', text: 'The Number And Geometry Shelves' },
  { kind: 'para', text: 'The *number theory* shelf works on digits, not on the whole giant number. Euclid chops a pair down: (1071, 462) → (462, 147) → (147, 21) → (21, 0). Three division steps, and the last nonzero value is gcd = 21. Folding powers works the same way: 3¹⁰⁰ needs 7 squarings and 3 multiplies — **10 ops** — against 99 naive multiplies.' },
  { kind: 'para', text: 'The *geometry* shelf stretches a rubber band around 8 nails. The band snaps onto only **4 vertices**, and the enclosed **area 10** comes from the shoelace sum 20 divided by 2. The scan pays n log n to sort the nails first, then takes one clean walk.' },
  { kind: 'figure', caption: 'The number-theory pole. Left: Euclid reaches gcd(1071, 462) = 21 in 3 division steps. Right: 3¹⁰⁰ by folding costs 3 + 7 = 10 ops against 99 naive multiplies. Polylog: the bill grows with the digit count.', svg: numTheory11b() },
  { kind: 'figure', caption: 'The geometry pole. The rubber band around the 8-point witness touches 4 nails — the hull vertices (0, 0), (3, 1), (4, 4), (0, 3) — and the shoelace gives area 10. Four interior nails never touch the band.', svg: hullFigure11b() },
  { kind: 'heading', text: 'The Race That Pays For The Map' },
  { kind: 'para', text: 'Why does the divide-and-conquer shelf sit at the top of the map? Because changing the shape can win a race outright. Multiply two size-1024 polynomials the school way and you pay n² = 1,048,576 moves. Run the FFT and you pay n log₂ n = 1024 × 10 = **10,240 butterflies**. The ratio is 1,048,576 ÷ 10,240 = **102.4x** at n = 1024.' },
  { kind: 'figure', caption: 'The FFT race at n = 1024. The school bar spans 1,048,576 moves; the honest FFT bar is 6 pixels wide — 10,240 butterflies. Ratio 102.4x. Same job, same machine; only the shape changed.', svg: fftRace11b() },
  { kind: 'heading', text: 'The Map Table, All Eleven Rows' },
  { kind: 'para', text: 'Here is the whole trip on one card — the table version of the map you met at the start, now with every register explained in the prose you have just walked. Eleven family rows, eleven representative registers, eleven cost cells.' },
  { kind: 'table', caption: 'The algorithm map with costs: 11 family rows, one representative register each (recomputed from this book\'s chapters 2–9), and the honest cost cell.', head: ['The Family', 'The Representative Register', 'The Cost Cell'], rows: [
    ['divide-and-conquer', 'FFT race at n = 1024: 10,240 butterflies vs 1,048,576 school moves', 'n log n'],
    ['sorting and selection', 'mergesort comparisons 17 at n = 8, 49 at n = 16, 129 at n = 32; floor 16 at 8 items, 29 at 12', 'n log n'],
    ['searching structures', 'binary search on 1,024 sorted keys: 10 probes', 'log n'],
    ['dynamic programming', 'LCS table 72 cells (8 × 9); knapsack table 55 cells (5 × 11)', 'nk'],
    ['greedy with proofs', 'Huffman merges 90+140+200+290+390+610+1000 = 2720', 'n log n + proofs'],
    ['graphs', 'Dijkstra on 6 nodes, 9 edges: 9 relaxations, 15 touches', 'V + E'],
    ['amortized', 'dynamic table: 31 total for 16 inserts, promise 3 per insert', 'amortized 3'],
    ['randomized', 'rolling hash h("26") = 26; expected few checks per window', 'expected'],
    ['string matching', 'KMP pi(abababca) length 8; read haystack and needle once', 'n + m'],
    ['number theory', 'Euclid 3 steps to gcd(1071, 462) = 21; 3¹⁰⁰ in 10 ops vs 99', 'polylog'],
    ['geometry', 'hull of the 8-point witness: 4 vertices, area 10', 'n log n'],
  ] },
  { kind: 'list', items: [
    'Read a row left to right: the family names the shelf, the register is the receipt you can recompute, the cost cell is the shape of the bill.',
    'Match a new problem to a row by its shape: a grid of small questions points at nk; hallway-and-door puzzles point at V + E; "grab best now" with a correctness demand points at the proofs row.',
    'Treat the register as a promise to be audited: every number on this map is small enough to check on paper with a pencil.',
  ], marker: 'roman' },
  { kind: 'callout', tone: 'warn', title: 'Floors are walls, registers are receipts, cells are shapes', text: 'Three different animals live on this map and people swap them constantly. The floor at 12 items is 29 — a wall nobody can dig under. Mergesort\'s 129 at n = 32 is a receipt — what one honest machine actually paid. The cell "n log n" is a shape — how the bill grows as n grows. Saying "mergesort is 129" is as wrong as saying "the floor is the speed limit": the 129 belongs to one input size, the shape belongs to every input size, and the wall belongs to every algorithm forever.' },
  { kind: 'quiz', title: 'Check your map-reading (answers hide the pinned key [0,2,1,4,4])', items: [
    { q: 'Mergesort\'s worst-case comparisons at n = 8, by the recurrence (n − 1) + T(a) + T(b), come to —', options: ['17', '24', '21', '15', '29'], answer: 0, explain: 'At n = 8 the merge pays 7 and both halves of 4 pay 5 each, so 7 + 5 + 5 = 17 — the pinned register. 24 is the naive level-sum guess that forgets a merge pays n − 1 and not n; 21 confuses n = 8 with the n − 1 count of a different size; 15 is the raw log₂ 8! value before its ceiling lifts it to the floor 16; 29 is the decision-tree floor of a different size (12 items).' },
    { q: 'The decision-tree floor for sorting 12 items by comparisons is —', options: ['16', '24', '29', '12', '36'], answer: 2, explain: '12 items can arrive in 12! = 479,001,600 orders and log₂ of that is 28.8, whose ceiling is 29 — the pinned floor. 16 is the floor of the smaller census size (8 items); 24 has no counting argument behind it; 12 is just n, the naive guess the floor crushes; 36 would belong to a larger factorial, not to 12!.' },
    { q: 'The 0/1 knapsack DP table for 4 items with capacity 10 holds —', options: ['44 cells', '55 cells', '72 cells', '40 cells', '60 cells'], answer: 1, explain: 'The tray keeps a zero row for "no items" and a zero column for "no capacity", so (4 + 1) × (10 + 1) = 5 × 11 = 55 — the pinned register. 44 is the tempting 4 × 11 that forgets the zero row; 72 is the LCS census (8 × 9), a different shelf\'s receipt; 40 drops the zero column too; 60 invents an extra row.' },
    { q: 'On the 6-node, 9-edge census graph, Dijkstra\'s relaxation count and the walk\'s touch count are —', options: ['6 and 9', '9 and 12', '12 and 15', '15 and 15', '9 relaxations and 15 touches'], answer: 4, explain: 'One relaxation per edge gives 9, and one touch per vertex plus one per edge gives 6 + 9 = 15 — the pinned pair. 6 and 9 swaps the vertex count with the edge count; 9 and 12 invents extra touches; 12 and 15 inflates the relaxations beyond the edge count; 15 and 15 confuses the touch census with the relaxation census.' },
    { q: 'At n = 1024 the FFT race against school multiplication runs at —', options: ['10.24x', '512x', '1024x', '10x', '102.4x'], answer: 4, explain: 'FFT pays n log₂ n = 1024 × 10 = 10,240 butterflies while school pays n² = 1,048,576, and 1,048,576 ÷ 10,240 = 102.4x — the pinned ratio. 10.24x drops one factor of ten; 1024x would need the school cost to be a million times bigger; 512x and 10x are half and a tenth of the honest ratio, mixed up with log₂ n = 10.' },
  ] },
  { kind: 'formula', name: 'Merge census (worst-case comparisons)', latex: 'T(n) = (n-1) + T(\\lfloor n/2 \\rfloor) + T(\\lceil n/2 \\rceil)', note: '17 at n = 8, 49 at n = 16, 129 at n = 32; shape n log n.' },
  { kind: 'formula', name: 'Decision-tree floor', latex: '\\left\\lceil \\log_2 n! \\right\\rceil', note: '16 at 8 items (log₂ 8! = 15.3), 29 at 12 items (log₂ 12! = 28.8).' },
  { kind: 'formula', name: 'DP cell census', latex: '\\text{LCS: } m \\times n, \\qquad \\text{knapsack: } (k+1)(C+1)', note: '72 cells (8 × 9) and 55 cells (5 × 11); shape nk.' },
  { kind: 'formula', name: 'Huffman cost identity', latex: '90+140+200+290+390+610+1000 = 2720', note: 'Seven merge tickets; each paid once per item inside it.' },
  { kind: 'formula', name: 'Graph touch census', latex: 'V + E = 6 + 9 = 15', note: 'One relaxation per edge = 9 on the census graph.' },
  { kind: 'formula', name: 'FFT race ratio', latex: '\\frac{n \\log_2 n}{n \\times n} = \\frac{\\log_2 n}{n}', note: '10,240 vs 1,048,576 at n = 1024 → 102.4x.' },
  { kind: 'callout', tone: 'exam', title: 'How this map shows up in examinations', text: 'Examiners love map arithmetic because it is checkable without a computer, so expect GATE-style numericals of exactly the kinds this lesson drills: count a recurrence\'s value (merge comparisons 17 at n = 8, 49 at n = 16, 129 at n = 32), lift a log₂ n! value to its ceiling (15.3 → 16 at 8 items, 28.8 → 29 at 12 items), count DP cells (72 for 8 × 9, 55 for 5 × 11), sum merge costs (2720), count graph touches (6 + 9 = 15), or rank growth shapes (log n, n log n, nk, n + m, polylog). Nothing here claims a specific past paper; the claim is honest and modest: these are the standard question shapes for a synthesis lesson, and every answer above is recomputable by hand in under a minute.' },
  { kind: 'para', text: 'One last reading rule, the one the whole map exists to teach. **A cost is a promise shape, not a stopwatch.** The register tells you what one machine paid on one day. The cost cell tells you how that bill grows forever. The floor tells you what nobody can ever escape. Keep the three apart, and every algorithm you meet next — in this book or out of it — arrives with a price tag you can actually read.' },
]
}

let blocks11c: Block[]
{ // seat 11 part c (CS RUN 80 swarm)

/* ================================================================== */
/* 10.1 THE ALGORITHM MAP WITH COSTS — CS RUN 80, seat alg11, part C.  */
/* The exercises block: 12 questions, L1/L2/L3 = 4/4/4, every solution */
/* a 3-5 step Sol./Now,/So,/Hence chain, two questions carrying        */
/* solution figures. All registers are the book's own pinned numbers:  */
/* 17 at n=8, 49 at n=16, 129 at n=32; floors 16 and 29; LCS 72 cells; */
/* knapsack 55 cells; Huffman 2720; Dijkstra 9 relaxations / 15        */
/* touches; amortized 3 / 31 at 16 inserts; pi length 8; h("26") = 26; */
/* Euclid 3 steps to 21; 3¹⁰⁰ in 10 ops vs 99; hull 4 vertices area    */
/* 10; FFT 102.4x at n = 1024.                                         */
/* ================================================================== */

const INK = '#1e293b'
const DARK = '#334155'
const MID = '#64748b'
const LIGHT = '#94a3b8'
const PALE = '#e2e8f0'
const BLUE = '#2563eb'
const GREEN = '#059669'
const PURPLE = '#7c3aed'
const RED = '#dc2626'
const GREEN_T = '#dcfce7'
const DEEP_GREEN = '#047857'
const GRAY_T = '#cbd5e1'
const RED_T = '#fee2e2'
const BLUE_T = '#dbeafe'
const YELLOW_T = '#fef9c3'

function txt11c(x: number, y: number, s: string, size: number, fill: string, anchor = 'middle', weight = '400'): string {
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}">${s}</text>`
}

/* Solution figure 1 — the comparison ladder 17 → 49 → 129, used in   */
/* the L2 mergesort solution.                                          */
function solLadder11c(): string {
  const W = 560
  const H = 210
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt11c(W / 2, 22, 'the comparison ladder: T(8) = 17, then double each time', 12, INK, 'middle', '700')
  const rungs: { n: string; sum: string; total: string }[] = [
    { n: 'n = 8', sum: '7 + 5 + 5', total: '17' },
    { n: 'n = 16', sum: '15 + 17 + 17', total: '49' },
    { n: 'n = 32', sum: '31 + 49 + 49', total: '129' },
  ]
  rungs.forEach((r, i) => {
    const y = 44 + i * 52
    out += `<rect x="40" y="${y}" width="480" height="40" rx="8" fill="${i === 1 ? GREEN_T : '#ffffff'}" stroke="${i === 1 ? DEEP_GREEN : GRAY_T}" stroke-width="1.4"/>`
    out += txt11c(64, y + 25, r.n, 11, DARK, 'start', '700')
    out += txt11c(190, y + 25, r.sum, 11.5, DARK, 'start', '700')
    out += txt11c(470, y + 25, `= ${r.total}`, 12, DEEP_GREEN, 'end', '700')
  })
  out += txt11c(W / 2, H - 12, 'each rung: the top merge pays n − 1, plus both children\'s census', 10, MID)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The comparison ladder used in the solution. Rung one: n equals 8, sum 7 plus 5 plus 5, equals 17. Rung two, highlighted green: n equals 16, sum 15 plus 17 plus 17, equals 49. Rung three: n equals 32, sum 31 plus 49 plus 49, equals 129. Each rung is the top merge paying n minus 1 plus both children's census.">${out}</svg>`
}

/* Solution figure 2 — the floor-vs-achieved panel for the L2 floor   */
/* question: floors 16 and 29 against mergesort 17 and the naive 11.  */
function solFloors11c(): string {
  const W = 560
  const H = 230
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt11c(W / 2, 22, 'floor versus achieved: 8 items and 12 items', 12, INK, 'middle', '700')
  const bar = (x: number, y: number, val: number, label: string, c: string, fill: string) => {
    const w = val * 5.2
    out += txt11c(x, y + 14, label, 10, DARK, 'start', '700')
    out += `<rect x="${x + 130}" y="${y}" width="${w}" height="20" rx="4" fill="${fill}" stroke="${c}" stroke-width="1.5"/>`
    out += txt11c(x + 138 + w, y + 14, String(val), 11, INK, 'start', '700')
    return y + 34
  }
  out += txt11c(24, 44, '8 items', 10.5, BLUE, 'start', '700')
  let y = 56
  y = bar(24, y, 16, 'floor ⌈log₂ 8!⌉', PURPLE, '#ffffff')
  y = bar(24, y, 17, 'mergesort paid', GREEN, GREEN_T)
  out += txt11c(24, 154, '12 items', 10.5, PURPLE, 'start', '700')
  y = 166
  y = bar(24, y, 11, 'naive guess n − 1', RED, RED_T)
  y = bar(24, y, 29, 'floor ⌈log₂ 12!⌉', PURPLE, '#ffffff')
  out += txt11c(W / 2, H - 12, 'the wall at 29 stands above every guess; mergesort at 8 sits one step over its floor', 10, MID)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The floor versus achieved panel. Eight items: the decision-tree floor is the ceiling of log 2 of 8 factorial, 16, and mergesort paid 17, one step over. Twelve items: the naive guess n minus 1 is 11, far under the floor, the ceiling of log 2 of 12 factorial, 29. The wall at 29 stands above every guess.">${out}</svg>`
}

/* ================================================================== */
/* PART C BLOCKS                                                       */
/* ================================================================== */

blocks11c = [
  { kind: 'heading', text: 'Map-Reading Practice' },
  { kind: 'para', text: 'Twelve walks over the map, four at each level. Every solution is a short staircase you can follow with a pencil, and every number comes from the map\'s own registers. Check each receipt yourself — that is the reading discipline this lesson exists to teach: a cost is a promise shape, not a stopwatch, and a receipt you have not recomputed is a rumor.' },
  { kind: 'exercises', title: 'Reading The Algorithm Map With Costs', sets: [
    { level: 'L1', questions: [
      { q: 'The searching-structures row promises log n. Binary search inspects 1,024 sorted keys: how many probes does it spend, and why is that the log n cell made real?',
        solution: [
          'Take the halving promise: each probe throws away half of the keys that are still in play.',
          'Now, halving 1,024 down to 1 takes 1,024 → 512 → 256 → 128 → 64 → 32 → 16 → 8 → 4 → 2 → 1, which is 10 halvings.',
          'So, the probe count is the exponent: 2¹⁰ = 1,024, so 10 probes suffice in the worst case.',
          'Hence binary search spends 10 probes on 1,024 keys — the log₂ n bill with the log n cost cell pinned to the map.',
        ], answer: '10 probes; log₂ 1024 = 10' },
      { q: 'The dynamic-programming shelf fills its LCS tray for two inputs of length 8 and 9. How many cells does the tray hold?',
        solution: [
          'Take the tray rule: one cup for every pair of prefixes, one row per prefix of the first word.',
          'Now, the first word has 8 prefixes and the second has 9, so the tray is a grid of 8 × 9.',
          'So, multiply: 8 × 9 = 72 cells, every cell filled exactly once.',
          'Hence the LCS table holds 72 cells — the pinned register behind the nk cost cell.',
        ], answer: '72 cells (8 × 9)' },
      { q: 'The randomized shelf rolls a fingerprint with base 10 and modulus 101. Compute h("26") and confirm the string-shelf register.',
        solution: [
          'Take the roll rule: read the window\'s digits left to right, multiply the running fingerprint by the base, add the digit.',
          'Now, the window "26" starts empty: bring in 2, so the fingerprint is 2.',
          'So, roll once more: 2 × 10 + 6 = 26, and 26 mod 101 = 26.',
          'Hence h("26") = 26 — the pinned register, and a bill of one small step per slide.',
        ], answer: 'h("26") = 26' },
      { q: 'The knapsack tray serves 4 items with capacity 10. How many cells does it keep, counting the spare row and column?',
        solution: [
          'Take the tray rule for knapsacks: one row per item count from 0 up to 4, one column per capacity from 0 up to 10.',
          'Now, that is 4 + 1 = 5 rows and 10 + 1 = 11 columns.',
          'So, multiply: 5 × 11 = 55 cells.',
          'Hence the knapsack table holds 55 cells — the zero row and zero column are work, not decoration.',
        ], answer: '55 cells (5 × 11)' },
    ] },
    { level: 'L2', questions: [
      { q: 'Use the merge recurrence (n − 1) + T(a) + T(b) to show mergesort\'s worst-case comparisons at n = 16, and name the two neighbors on the ladder.',
        solution: [
          'Take the recurrence: a merge of n items pays n − 1 comparisons, plus both halves\' full census.',
          'Now, split 16 into 8 and 8: the top merge pays 15, and each half is the known census T(8) = 17.',
          'So, add: T(16) = 15 + 17 + 17 = 49 comparisons.',
          'Now, check the ladder shape: the rung below is 17 at n = 8 and the rung above is 31 + 49 + 49 = 129 at n = 32.',
          'Hence mergesort pays 49 comparisons at n = 16, one rung between 17 and 129.',
        ], answer: '49 comparisons (15 + 17 + 17)',
        figures: [{ caption: 'The comparison ladder this solution climbs: 17 at n = 8, then 15 + 17 + 17 = 49 at n = 16, then 31 + 49 + 49 = 129 at n = 32.', svg: solLadder11c() }] },
      { q: 'The greedy shelf\'s merge stack reads 90, 140, 200, 290, 390, 610, 1000. Show that the stack\'s total is the Huffman register 2720.',
        solution: [
          'Take the stack rule: the code\'s cost is the sum of the merge costs, each paid once per item inside it.',
          'Now, add the small tickets first: 90 + 140 + 200 + 290 gives 720.',
          'So, add the big tickets: 390 + 610 gives 1000, and 1000 + 1000 gives 2000, plus the first stack\'s 720 lands at 2720.',
          'Now, sanity-check the climb: the running totals go 90, 230, 430, 720, 1110, 1720, 2720, rising every step.',
          'Hence the seven merges sum to 2720 — the pinned cost identity of the greedy shelf.',
        ], answer: '2720 = 90+140+200+290+390+610+1000' },
      { q: 'Dijkstra runs on the census graph with 6 nodes and 9 edges. Count its relaxations and the tidy walk\'s touches, and write the two registers.',
        solution: [
          'Take the edge rule: every edge gets one chance to offer a shortcut, so relaxations are counted per edge.',
          'Now, the census graph has 9 edges, so the relaxation register is 9.',
          'So, take the touch rule: a tidy walk touches each vertex once and each edge once.',
          'Now, add: 6 + 9 = 15 touches in all.',
          'Hence the registers are 9 relaxations and 15 touches — the V + E cost cell made small and countable.',
        ], answer: '9 relaxations; 6 + 9 = 15 touches' },
      { q: 'Any comparison sorter faces 8 items. Compute the decision-tree floor, and say where mergesort\'s 17 stands against it.',
        solution: [
          'Take the leaf rule: the tree must tell apart all 8! orders, and each comparison splits the remaining orders in two.',
          'Now, 8! = 40,320, and log₂ 40,320 = 15.3.',
          'So, lift to the ceiling: the floor is ⌈15.3⌉ = 16 comparisons.',
          'Now, place the receipt: mergesort\'s census at n = 8 is 17, exactly one step above the wall.',
          'Hence the floor is 16 at 8 items and mergesort\'s 17 sits just over it — wall and receipt, kept apart.',
        ], answer: 'floor 16; mergesort achieved 17',
        figures: [{ caption: 'The floor-versus-achieved panel for this solution: the wall ⌈log₂ 8!⌉ = 16 with mergesort\'s 17 one step over; at 12 items the wall jumps to 29 while the naive n − 1 guess of 11 is far under.', svg: solFloors11c() }] },
    ] },
    { level: 'L3', questions: [
      { q: 'A doubling table takes 16 inserts. Locate the four copy spikes, sum the honest total, and show the amortized promise of 3 per insert covers it.',
        solution: [
          'Take the doubling rule: the table copies everything it owns whenever it grows, so spikes land at the growth inserts.',
          'Now, growth happens from sizes 1 → 2 → 4 → 8 → 16, so spikes fall on inserts 2, 3, 5 and 9, copying 1, 2, 4 and 8 items.',
          'So, those inserts cost 2, 3, 5 and 9; the other twelve inserts cost 1 each.',
          'Now, total: 16 plain coins plus 1 + 2 + 4 + 8 = 15 copy coins gives 31 coins spent.',
          'Hence 16 inserts cost 31 in all, and charging 3 per insert budgets 3 × 16 = 48, a piggy bank that absorbs every spike.',
        ], answer: '31 total for 16 inserts; promise 3 per insert (3 × 16 = 48)' },
      { q: 'Run Euclid on (1071, 462). Count the division steps and name the gcd, matching the number-theory register.',
        solution: [
          'Take the chop rule: divide the bigger number by the smaller, keep the remainder, and continue with the new pair.',
          'Now, 1071 = 2 × 462 + 147, so the pair becomes (462, 147).',
          'So, 462 = 3 × 147 + 21, so the pair becomes (147, 21).',
          'Now, 147 = 7 × 21 + 0, the remainder hits zero, and the last nonzero value is 21; three division steps were spent.',
          'Hence Euclid reaches gcd(1071, 462) = 21 in 3 division steps — the pinned register behind the polylog cell.',
        ], answer: '3 division steps; gcd(1071, 462) = 21' },
      { q: 'Compute 3¹⁰⁰ by folding: count the squarings and the multiplies, and compare against the naive 99-multiplies route.',
        solution: [
          'Take the fold rule: build the power by squaring what you have and multiplying in the bits of the exponent 100.',
          'Now, the exponent needs 7 squarings to climb its doubling ladder, and the bits of 100 call for 3 extra multiplies.',
          'So, the folded bill is 3 + 7 = 10 operations.',
          'Now, the naive route multiplies 3 by itself 100 − 1 = 99 times.',
          'Hence 3¹⁰⁰ costs 10 folded ops against 99 naive ones — the polylog promise: the bill tracks the exponent\'s digits, not its size.',
        ], answer: '3 + 7 = 10 ops vs 99 naive multiplies' },
      { q: 'The FFT races school multiplication on polynomials of size n = 1024. Count both bills and compute the race ratio 102.4x.',
        solution: [
          'Take the shape rule: the FFT pays n log₂ n butterflies, while school multiplication pays n² moves.',
          'Now, at n = 1024, log₂ 1024 = 10, so the FFT bill is 1024 × 10 = 10,240 butterflies.',
          'So, the school bill is 1024² = 1,048,576 moves.',
          'Now, divide: 1,048,576 ÷ 10,240 = 102.4, so the FFT finishes 102.4 times sooner.',
          'Hence the race ratio is 102.4x at n = 1024 — the divide-and-conquer cell earning its place at the top of the map.',
        ], answer: '10,240 vs 1,048,576 → 102.4x' },
    ] },
  ] },
  { kind: 'para', text: 'Walk the ladder one last time and the map is yours: eleven shelves, eleven receipts you have now recomputed at least once, eleven cost cells whose shapes you can name. When the next problem arrives, do what this chapter did — point at the map, match the shape, and only then reach for the toolbox.' },
]
}

let blocks12a: Block[]
{ // seat 12 part a (CS RUN 80 swarm)

/* ================================================================== */
/* 10.2 THE CATALOG CRAFT: RECOGNISING THE FAMILY — CS RUN 80, seat    */
/* alg12, part A. Born-ELI5 per protocol amendment 17 (COMMON_SPEC).   */
/* Every number below was verified by the pre-flight engine BEFORE any */
/* prose was written, from the book's own pinned registers: the 5-act  */
/* roster A[0,10), B[1,2), C[3,4), D[5,6), E[7,8) with earliest-finish */
/* greedy 4 = optimum (brute force over the 2⁵ = 32 pick-sets); the    */
/* bag capacity 10 with A w5 v30, B w3 v21, C w8 v24 — fractional      */
/* greedy 57 vs 0/1 optimum 51, the family split; subsets 32 for five  */
/* keepsakes; shortest paths polytime, longest simple paths NP-hard.   */
/* SVG law: sanctioned palette only, every svg carries aria-label,     */
/* Unicode superscripts only inside SVG text (no caret anywhere in     */
/* plain text), no unescaped '<' in svg text, pill width computed from */
/* the label, white text only on dark shapes, badge digits >= 10.5.    */
/* ================================================================== */

/* A small chip whose width grows with its label (never a fixed box). */
function chip12a(x: number, y: number, label: string, fill: string, ink: string, stroke: string): string {
  const w = Math.round(label.length * 6.1 + 16)
  return `<rect x="${x}" y="${y}" width="${w}" height="24" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/><text x="${x + w / 2}" y="${y + 16.5}" font-size="10.5" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

/* Body figure 1 — the recognition flowchart: shape -> family ->       */
/* technique -> cost, with two example chip-trails under it.           */
function flowchart12a(): string {
  const W = 640
  const H = 356
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a12a-g" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#334155"/></marker></defs>`
  out += `<text x="${W / 2}" y="24" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">the recognition flowchart: four questions, left to right</text>`
  const stages = [
    { x: 24, t: 'the SHAPE', q: 'what does the puzzle hand you?', c: '#2563eb' },
    { x: 186, t: 'the FAMILY', q: 'which shelf does it live on?', c: '#7c3aed' },
    { x: 348, t: 'the TECHNIQUE', q: 'which tool does the shelf keep?', c: '#059669' },
    { x: 510, t: 'the COST', q: 'what bill will the tool pay?', c: '#dc2626' },
  ]
  stages.forEach((s) => {
    out += `<rect x="${s.x}" y="46" width="118" height="78" rx="10" fill="#ffffff" stroke="${s.c}" stroke-width="2.2"/>`
    out += `<text x="${s.x + 59}" y="76" font-size="11.5" font-weight="700" text-anchor="middle" fill="${s.c}">${s.t}</text>`
    out += `<text x="${s.x + 59}" y="96" font-size="9.5" text-anchor="middle" fill="#64748b">${s.q}</text>`
    out += `<text x="${s.x + 59}" y="112" font-size="9.5" text-anchor="middle" fill="#94a3b8">ask this first</text>`
  })
  for (const ax of [142, 304, 466]) {
    out += `<line x1="${ax}" y1="85" x2="${ax + 40}" y2="85" stroke="#334155" stroke-width="2" marker-end="url(#a12a-g)"/>`
  }
  /* example trail one: the roster */
  out += `<text x="24" y="160" font-size="10.5" font-weight="700" fill="#334155">trail one</text>`
  out += chip12a(24, 170, 'a roster of acts', '#dbeafe', '#1e293b', '#2563eb')
  out += `<line x1="146" y1="182" x2="176" y2="182" stroke="#334155" stroke-width="1.6" marker-end="url(#a12a-g)"/>`
  out += chip12a(180, 170, 'greedy', '#fef9c3', '#1e293b', '#dc2626')
  out += `<line x1="266" y1="182" x2="296" y2="182" stroke="#334155" stroke-width="1.6" marker-end="url(#a12a-g)"/>`
  out += chip12a(300, 170, 'earliest finish', '#dcfce7', '#1e293b', '#059669')
  out += `<line x1="422" y1="182" x2="452" y2="182" stroke="#334155" stroke-width="1.6" marker-end="url(#a12a-g)"/>`
  out += chip12a(456, 170, 'n log n + a proof', '#fee2e2', '#334155', '#dc2626')
  /* example trail two: the bag */
  out += `<text x="24" y="228" font-size="10.5" font-weight="700" fill="#334155">trail two</text>`
  out += chip12a(24, 238, 'whole items, weight cap', '#dbeafe', '#1e293b', '#2563eb')
  out += `<line x1="204" y1="250" x2="234" y2="250" stroke="#334155" stroke-width="1.6" marker-end="url(#a12a-g)"/>`
  out += chip12a(238, 238, 'dynamic programming', '#fef9c3', '#1e293b', '#dc2626')
  out += `<line x1="412" y1="250" x2="442" y2="250" stroke="#334155" stroke-width="1.6" marker-end="url(#a12a-g)"/>`
  out += chip12a(446, 238, 'a table over weights', '#dcfce7', '#1e293b', '#059669')
  out += `<text x="${W / 2}" y="296" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">name the family before you open the toolbox — the toolbox choice is downstream</text>`
  out += `<text x="${W / 2}" y="316" font-size="10.5" text-anchor="middle" fill="#64748b">if no family fits, the shape question was asked too softly: sharpen it and walk again</text>`
  out += `<text x="${W / 2}" y="336" font-size="10.5" text-anchor="middle" fill="#94a3b8">recognition first; cleverness second</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The recognition flowchart. Four stage boxes left to right: the shape, what does the puzzle hand you; the family, which shelf does it live on; the technique, which tool does the shelf keep; the cost, what bill will the tool pay. Arrows connect the stages. Below, two example chip trails: a roster of acts leads to greedy, then earliest finish, then n log n plus a proof; whole items with a weight cap leads to dynamic programming, then a table over weights. The footer says name the family before you open the toolbox, and if no family fits, sharpen the shape question and walk again.">${out}</svg>`
}

/* Body figure 2 — the 5-act roster timeline with the greedy picks.    */
function roster12a(): string {
  const W = 640
  const H = 312
  const x0 = 96
  const unit = (600 - x0) / 10
  const X = (t: number) => x0 + t * unit
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="24" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">the 5-act roster: four cartoons and one long film</text>`
  /* time axis */
  out += `<line x1="${x0}" y1="252" x2="600" y2="252" stroke="#94a3b8" stroke-width="1.5"/>`
  for (let t = 0; t <= 10; t += 2) {
    out += `<line x1="${X(t)}" y1="248" x2="${X(t)}" y2="256" stroke="#94a3b8" stroke-width="1.5"/>`
    out += `<text x="${X(t)}" y="270" font-size="10" text-anchor="middle" fill="#64748b">${t}</text>`
  }
  out += `<text x="614" y="270" font-size="10" text-anchor="middle" fill="#94a3b8">min</text>`
  const rows = [
    { n: 'A', s: 0, f: 10, fill: '#fee2e2', st: '#dc2626', tag: 'the long film — skipped' },
    { n: 'B', s: 1, f: 2, fill: '#dcfce7', st: '#059669', tag: 'picked 1st' },
    { n: 'C', s: 3, f: 4, fill: '#dcfce7', st: '#059669', tag: 'picked 2nd' },
    { n: 'D', s: 5, f: 6, fill: '#dcfce7', st: '#059669', tag: 'picked 3rd' },
    { n: 'E', s: 7, f: 8, fill: '#dcfce7', st: '#059669', tag: 'picked 4th' },
  ]
  rows.forEach((r, i) => {
    const y = 56 + i * 36
    out += `<text x="${x0 - 12}" y="${y + 16}" font-size="11.5" font-weight="700" text-anchor="end" fill="#334155">${r.n}</text>`
    out += `<rect x="${X(r.s)}" y="${y}" width="${((r.f - r.s) * unit).toFixed(1)}" height="24" rx="6" fill="${r.fill}" stroke="${r.st}" stroke-width="1.8"/>`
    out += `<text x="${(X(r.s) + X(r.f)) / 2}" y="${y + 16}" font-size="10" font-weight="700" text-anchor="middle" fill="${r.st === '#dc2626' ? '#dc2626' : '#047857'}">${r.s} to ${r.f}</text>`
    out += `<text x="${X(r.f) + 12}" y="${y + 16}" font-size="10" fill="${r.st === '#dc2626' ? '#dc2626' : '#047857'}" font-weight="${r.st === '#dc2626' ? '700' : '400'}">${r.tag}</text>`
  })
  out += `<rect x="418" y="252" width="182" height="26" rx="13" fill="#dcfce7" stroke="#047857" stroke-width="2"/>`
  out += `<text x="509" y="270" font-size="12" font-weight="700" text-anchor="middle" fill="#047857">greedy books 4 = optimum</text>`
  out += `<text x="${W / 2}" y="298" font-size="10.5" text-anchor="middle" fill="#64748b">brute force over all 2⁵ = 32 pick-sets agrees: the unique best set is {B, C, D, E}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A timeline from minute 0 to 10 with five act bars. Act A, the long film from 0 to 10, is drawn red and skipped. Acts B from 1 to 2, C from 3 to 4, D from 5 to 6 and E from 7 to 8 are drawn green and tagged picked first through picked fourth. A green stamp reads greedy books 4 equals optimum, and the footer notes that brute force over all 32 pick-sets agrees the unique best set is B, C, D and E.">${out}</svg>`
}

/* Body figure 3 — the 51 vs 57 family split, two shelves.             */
function split12a(): string {
  const W = 640
  const H = 330
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="24" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">same three treasures, two families, two answers</text>`
  /* left panel: fractional family */
  out += `<rect x="24" y="44" width="286" height="196" rx="10" fill="#ffffff" stroke="#059669" stroke-width="2.2"/>`
  out += `<text x="167" y="68" font-size="11.5" font-weight="700" text-anchor="middle" fill="#047857">the fractional family</text>`
  out += `<text x="167" y="84" font-size="9.5" text-anchor="middle" fill="#64748b">cutting allowed — greedy has a proof</text>`
  out += chip12a(44, 100, 'B: 3 kg, 21 joy', '#dcfce7', '#1e293b', '#059669')
  out += chip12a(44, 132, 'A: 5 kg, 30 joy', '#dcfce7', '#1e293b', '#059669')
  out += chip12a(44, 164, '2 kg of C: 6 joy', '#fef9c3', '#334155', '#dc2626')
  out += `<text x="300" y="148" font-size="9.5" text-anchor="end" fill="#64748b">cut 2 of C's 8 kg</text>`
  out += `<rect x="120" y="196" width="120" height="30" rx="15" fill="#059669"/>`
  out += `<text x="180" y="216" font-size="14" font-weight="700" text-anchor="middle" fill="#ffffff">57</text>`
  /* right panel: whole-item family */
  out += `<rect x="330" y="44" width="286" height="196" rx="10" fill="#ffffff" stroke="#2563eb" stroke-width="2.2"/>`
  out += `<text x="473" y="68" font-size="11.5" font-weight="700" text-anchor="middle" fill="#2563eb">the whole-item family</text>`
  out += `<text x="473" y="84" font-size="9.5" text-anchor="middle" fill="#64748b">no cutting — dynamic programming's shelf</text>`
  out += chip12a(350, 100, 'A: 5 kg, 30 joy', '#dbeafe', '#1e293b', '#2563eb')
  out += chip12a(350, 132, 'B: 3 kg, 21 joy', '#dbeafe', '#1e293b', '#2563eb')
  out += chip12a(350, 164, 'C alone: too greedy', '#fee2e2', '#334155', '#dc2626')
  out += `<text x="606" y="148" font-size="9.5" text-anchor="end" fill="#64748b">{A, C} weighs 13 — over</text>`
  out += `<rect x="426" y="196" width="120" height="30" rx="15" fill="#2563eb"/>`
  out += `<text x="486" y="216" font-size="14" font-weight="700" text-anchor="middle" fill="#ffffff">51</text>`
  /* the split */
  out += `<line x1="310" y1="142" x2="330" y2="142" stroke="#334155" stroke-width="2" stroke-dasharray="4 3"/>`
  out += `<text x="${W / 2}" y="272" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">the family split: 51 vs 57 — one cutting rule apart, 6 joy apart</text>`
  out += `<text x="${W / 2}" y="292" font-size="10.5" text-anchor="middle" fill="#64748b">densities: B 7.0, A 6.0, C 3.0 — the greedy order is B, then A, then C</text>`
  out += `<text x="${W / 2}" y="312" font-size="10.5" text-anchor="middle" fill="#94a3b8">recognising WHICH family you are in is the whole game</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Two shelves side by side over the same three treasures A weighing 5 worth 30, B weighing 3 worth 21 and C weighing 8 worth 24, with a bag of capacity 10. The fractional family shelf takes B, then A, then cuts 2 kilograms of C for 6 joy, stamped 57 in green. The whole-item family shelf takes A and B for 51, stamped 51 in blue, and marks that the set A and C weighs 13 and does not fit. The footer names the family split 51 versus 57, six joy apart, with densities B 7.0, A 6.0 and C 3.0.">${out}</svg>`
}

/* Body figure 4 — one graph, two fates: shortest vs longest simple.   */
function fates12a(): string {
  const W = 640
  const H = 318
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="24" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">one little graph, two opposite fates</text>`
  /* nodes */
  const nodes = { s: [96, 168], m: [238, 168], a: [238, 76], b: [392, 76], t: [532, 168] }
  const edges: [keyof typeof nodes, keyof typeof nodes][] = [
    ['s', 'm'], ['m', 't'], ['s', 'a'], ['a', 'b'], ['b', 't'],
  ]
  edges.forEach(([u, v]) => {
    out += `<line x1="${nodes[u][0]}" y1="${nodes[u][1]}" x2="${nodes[v][0]}" y2="${nodes[v][1]}" stroke="#cbd5e1" stroke-width="3"/>`
  })
  /* green shortest path s-m-t */
  out += `<line x1="${nodes.s[0]}" y1="${nodes.s[1]}" x2="${nodes.m[0]}" y2="${nodes.m[1]}" stroke="#059669" stroke-width="5"/>`
  out += `<line x1="${nodes.m[0]}" y1="${nodes.m[1]}" x2="${nodes.t[0]}" y2="${nodes.t[1]}" stroke="#059669" stroke-width="5"/>`
  /* red longest path s-a-b-t */
  out += `<line x1="${nodes.s[0]}" y1="${nodes.s[1]}" x2="${nodes.a[0]}" y2="${nodes.a[1]}" stroke="#dc2626" stroke-width="5" stroke-dasharray="9 5"/>`
  out += `<line x1="${nodes.a[0]}" y1="${nodes.a[1]}" x2="${nodes.b[0]}" y2="${nodes.b[1]}" stroke="#dc2626" stroke-width="5" stroke-dasharray="9 5"/>`
  out += `<line x1="${nodes.b[0]}" y1="${nodes.b[1]}" x2="${nodes.t[0]}" y2="${nodes.t[1]}" stroke="#dc2626" stroke-width="5" stroke-dasharray="9 5"/>`
  Object.entries(nodes).forEach(([k, [x, y]]) => {
    out += `<circle cx="${x}" cy="${y}" r="16" fill="#ffffff" stroke="#334155" stroke-width="2.2"/>`
    out += `<text x="${x}" y="${y + 5}" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">${k}</text>`
  })
  /* fate tags */
  out += `<rect x="120" y="216" width="196" height="26" rx="13" fill="#dcfce7" stroke="#047857" stroke-width="1.8"/>`
  out += `<text x="218" y="234" font-size="11" font-weight="700" text-anchor="middle" fill="#047857">shortest: 2 hops — polytime lane</text>`
  out += `<rect x="330" y="216" width="222" height="26" rx="13" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>`
  out += `<text x="441" y="234" font-size="11" font-weight="700" text-anchor="middle" fill="#dc2626">longest simple: 3 hops — NP-hard lane</text>`
  out += `<text x="${W / 2}" y="276" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">same graph, same corners — but the two questions live on different shelves</text>`
  out += `<text x="${W / 2}" y="296" font-size="10.5" text-anchor="middle" fill="#64748b">swap min for max on a DAG and longest path turns easy; on loops it never does</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A small graph with five nodes s, m, a, b and t. The green solid path s to m to t marks the shortest route of 2 hops, tagged as the polytime lane. The red dashed path s to a to b to t marks the longest simple route of 3 hops, tagged as the NP-hard lane. The footer says the same graph carries two opposite fates, and that on a DAG swapping min for max makes longest path easy, while on graphs with loops it never does.">${out}</svg>`
}

/* Body figure 5 — counting versus enumerating the 32 subsets.         */
function subsets12a(): string {
  const W = 640
  const H = 300
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="24" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">five keepsakes, 2⁵ = 32 subsets — one census, two jobs</text>`
  /* left: the counter (DP) */
  out += `<rect x="24" y="44" width="286" height="182" rx="10" fill="#ffffff" stroke="#2563eb" stroke-width="2.2"/>`
  out += `<text x="167" y="68" font-size="11.5" font-weight="700" text-anchor="middle" fill="#2563eb">the counter (dynamic programming)</text>`
  for (let i = 0; i < 5; i++) {
    out += `<circle cx="${64 + i * 42}" cy="100" r="13" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>`
    out += `<text x="${64 + i * 42}" y="105" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">${i + 1}</text>`
  }
  out += `<text x="167" y="140" font-size="13" font-weight="700" text-anchor="middle" fill="#1e293b">2⁵ = 32 subsets</text>`
  out += `<text x="167" y="162" font-size="9.8" text-anchor="middle" fill="#64748b">a table keeps only the best value per weight</text>`
  out += `<text x="167" y="180" font-size="9.8" text-anchor="middle" fill="#64748b">no subset is ever written out</text>`
  out += `<text x="167" y="206" font-size="10" font-weight="700" text-anchor="middle" fill="#2563eb">counting — the cheap job</text>`
  /* right: the enumerator (backtracking) */
  out += `<rect x="330" y="44" width="286" height="182" rx="10" fill="#ffffff" stroke="#dc2626" stroke-width="2.2"/>`
  out += `<text x="473" y="68" font-size="11.5" font-weight="700" text-anchor="middle" fill="#dc2626">the enumerator (backtracking)</text>`
  /* small take/skip tree */
  out += `<line x1="473" y1="88" x2="413" y2="118" stroke="#94a3b8" stroke-width="1.6"/>`
  out += `<line x1="473" y1="88" x2="533" y2="118" stroke="#94a3b8" stroke-width="1.6"/>`
  out += `<line x1="413" y1="124" x2="367" y2="154" stroke="#94a3b8" stroke-width="1.6"/>`
  out += `<line x1="413" y1="124" x2="459" y2="154" stroke="#94a3b8" stroke-width="1.6"/>`
  out += `<line x1="533" y1="124" x2="487" y2="154" stroke="#94a3b8" stroke-width="1.6"/>`
  out += `<line x1="533" y1="124" x2="579" y2="154" stroke="#94a3b8" stroke-width="1.6"/>`
  for (const [tx, ty, lb] of [[473, 92, 'keep 1?'], [413, 120, 'skip'], [533, 120, 'take'], [367, 158, '. . .'], [459, 158, '. . .'], [487, 158, '. . .'], [579, 158, '. . .']] as [number, number, string][]) {
    out += `<circle cx="${tx}" cy="${ty}" r="3.2" fill="#64748b"/>`
    out += `<text x="${tx}" y="${ty + 16}" font-size="9.5" text-anchor="middle" fill="#64748b">${lb}</text>`
  }
  out += `<text x="473" y="188" font-size="10" font-weight="700" text-anchor="middle" fill="#dc2626">all 32 leaves get listed, one by one</text>`
  out += `<text x="473" y="206" font-size="10" font-weight="700" text-anchor="middle" fill="#dc2626">enumerating — the honest, heavy job</text>`
  out += `<text x="${W / 2}" y="256" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">same census, two different families: DP counts, backtracking enumerates</text>`
  out += `<text x="${W / 2}" y="276" font-size="10.5" text-anchor="middle" fill="#64748b">the bag's 3 treasures own 2³ = 8 subsets; five keepsakes own 32 — both brute-forceable, neither scales</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Two panels over the same census of five keepsakes. The left panel, the counter, shows five numbered keepsakes and the count 2 to the fifth equals 32, with a table that keeps only the best value per weight and never writes a subset out, tagged counting, the cheap job. The right panel, the enumerator, shows a small take-or-skip tree whose every one of 32 leaves gets listed one by one, tagged enumerating, the honest heavy job. The footer says the same census belongs to two different families: dynamic programming counts, backtracking enumerates.">${out}</svg>`
}

blocks12a = [
  { kind: 'para', text: 'Picture a bird-watcher on a Saturday morning walk. A small brown bird hops onto the fence. The bird-watcher does not open the big book first. She looks, and she says: house sparrow. Only THEN does she check the page. The book confirms her. The bird was named before the book was opened.' },
  { kind: 'para', text: 'That is a craft, and it has a name: recognition. This lesson is about doing the same thing with algorithm problems. A puzzle hops onto your desk. You look at its shape. You name its family. Only then do you open the toolbox. Nine chapters of this book filled the toolbox. Today we practise the naming that points at the right drawer.' },
  { kind: 'para', text: 'Here is the plan, small and plain. First we learn the reading discipline that the catalog craft teaches. Then we walk the recognition flowchart. Then we meet the archetype witnesses, one per family, each carrying this book\'s own pinned numbers. By the end, twelve witness problems will live in one table, and you will name them the way the bird-watcher names birds.' },
  { kind: 'heading', text: 'The Bird-Watcher Opens the Book' },
  { kind: 'callout', tone: 'definition', title: 'Recognition', text: 'A problem is said to be recognised when its input shape is matched to a known family of problems, so that the family\'s technique and cost promise apply to it. In five-year-old words: recognition is naming the bird before opening the book. The shape tells you which shelf the puzzle lives on, and the shelf tells you which tool to reach for.' },
  { kind: 'para', text: 'Where does a young birder learn the birds? From a field guide. Where does a young algorithm designer learn the families? From a catalog. Steven Skiena\'s handbook carries a catalog of 75 algorithm problems, and its lesson is a lesson of SHAPE, not of any single entry: every entry shares one skeleton, so a reader can flip to the right page fast.' },
  { kind: 'callout', tone: 'historical', title: 'The catalog as a reading discipline', text: 'The Algorithm Design Manual by Steven S. Skiena put its problem catalog at the front of the book\'s second half, with the second edition in 2008 and the third edition in 2020. We study its STRUCTURE only — never its words: each entry states what comes in, what must go out, walks the family of known techniques, and ends with pointers to code and to cousin problems. That skeleton is the discipline: read shape first, then family, then technique, then pointers. Our own witness numbers below recompute this book\'s chapters 2 to 9.' },
  { kind: 'list', marker: 'roman', items: [
    'Input description — what the puzzle hands you, in its own clothes.',
    'Problem description — what must come out, one sentence.',
    'Discussion — the family walk: which techniques apply, which fail, and why.',
    'Implementations and notes — where working code lives, and the small print.',
    'Related problems — the cousins, so one hit leads to the next.',
  ] },
  { kind: 'callout', tone: 'definition', title: 'Family', text: 'A family is said to be the set of problems that share one input shape and yield to one dominant technique with one cost pattern. In five-year-old words: a family is a shelf in the toolbox. Rosters of start-and-finish pairs live on the greedy shelf. Bags with a weight cap live on the dynamic-programming shelf. Naming the shelf is recognition.' },
  { kind: 'heading', text: 'The Recognition Flowchart' },
  { kind: 'para', text: 'Recognition is a walk with four stops. Stop one: the shape — what does the puzzle hand you? Rosters? Bags? Graphs? Segments? Stop two: the family — which shelf fits that shape? Stop three: the technique — which tool does that shelf keep? Stop four: the cost — what bill will the tool pay, and does it carry a proof?' },
  { kind: 'figure', caption: 'The recognition flowchart: shape, then family, then technique, then cost. Two example trails show the walk working: a roster of acts lands on the greedy shelf with earliest finish; whole items under a weight cap land on dynamic programming with a table over weights. Naming the family comes BEFORE opening the toolbox.', svg: flowchart12a() },
  { kind: 'para', text: 'Notice what the flowchart does NOT promise. It does not promise the answer. It promises the right drawer. Every drawer in this book was earned in an earlier chapter — the proofs, the tables, the sweeps, the promises. Recognition just stops you from fishing in the wrong drawer, which is the most expensive mistake in the craft.' },
  { kind: 'terms', items: [
    { term: 'recognition', def: 'Matching a problem\'s shape to a family before choosing any tool — the bird-watcher\'s move, done on puzzles.' },
    { term: 'the catalog', def: 'The book\'s own shelf of witness problems — one per family, each carrying pinned numbers this engine computed first. The catalog carries 12 witness problems.' },
    { term: 'family', def: 'A shelf of problems sharing one shape and one dominant technique, with one cost pattern — greedy, dynamic programming, geometry, and so on.' },
    { term: 'witness problem', def: 'A small worked instance whose numbers are pinned, so the family\'s verdict can be checked by hand and by brute force.' },
    { term: 'technique', def: 'The tool a family keeps: earliest-finish greedy, DP tables, sweep lines, Bloom arrays, doubling tables.' },
    { term: 'cost promise', def: 'The bill the technique pays, with its proof if it has one: n log n plus an exchange argument, nW for a table, amortized 3 per arrival.' },
  ] },
  { kind: 'heading', text: 'Archetype One: the Roster of Acts' },
  { kind: 'para', text: 'First archetype. A school hall rents by the minute. Five shows want the room. Each show has a start and a finish. The question: book the MOST shows the room can honestly hold. Can you see the shape? Pairs of starts and finishes, lining up for the same single room.' },
  { kind: 'para', text: 'You own this roster already — it is the greedy chapter\'s W1. The long film **A** runs from 0 to 10. Four one-minute cartoons tuck inside it: **B** from 1 to 2, **C** from 3 to 4, **D** from 5 to 6, **E** from 7 to 8. The engine brute-forced all 2⁵ = 32 pick-sets. The optimum is 4, and {B, C, D, E} is the unique winner. The earliest-START rule books only A — a 1. The earliest-finish rule books 4.' },
  { kind: 'derivation', title: 'The earliest-finish walk on the 5-act roster', statement: 'Sort the roster by finish time and take every act that fits after the room frees. Watch the picks line up.', steps: [
    { label: 'Sort by finish time', formula: 'B\\ (2),\\ C\\ (4),\\ D\\ (6),\\ E\\ (8),\\ A\\ (10)', explanation: 'Now, the order by earliest finish is B, C, D, E, and the long film A comes last at minute 10.' },
    { label: 'Take the first finisher', formula: '\\text{pick } B,\\ \\text{room frees at } 2', explanation: 'B ends at minute 2, the smallest finish on the whole roster, so the greedy bites first there.' },
    { label: 'March down the row', formula: 'C\\ (3 \\ge 2),\\ D\\ (5 \\ge 4),\\ E\\ (7 \\ge 6)', explanation: 'So, C starts after 2, D starts after 4, E starts after 6 — each cartoon slides in as the room frees.' },
    { label: 'Face the long film', formula: 'A\\ \\text{starts at } 0 < 8', explanation: 'A started before the room was free, so the rule skips it — one skip, no agony.' },
  ], result: 'Earliest-finish greedy 4 = optimum on the 5-act roster — the brute-forced best is the same {B, C, D, E}.' },
  { kind: 'figure', caption: 'The 5-act roster on a timeline. The long film A spans 0 to 10 and is skipped; the four cartoons B, C, D, E are picked in finish order. The verdict stamp: greedy books 4 = optimum, and brute force over all 2⁵ = 32 pick-sets confirms {B, C, D, E} is the unique best set.', svg: roster12a() },
  { kind: 'callout', tone: 'insight', title: 'Why this is an archetype, not just a story', text: 'The archetype is the LINK, not the roster. Whenever a puzzle hands you one resource and a pile of start-finish pairs, the greedy shelf lights up, and the earliest-finish tool comes with a proof (the exchange argument from the greedy chapter). Recognising the shape took one glance; the proof came free with the family. That is the craft paying rent. In five-year-old words: once you know it is a sparrow, you already know it cracks seeds, not worms.' },
  { kind: 'heading', text: 'Archetype Two: the Bag under Weight' },
  { kind: 'para', text: 'Second archetype. You pack a bag that holds 10 kilograms. Three treasures: **A** weighs 5 and is worth 30, **B** weighs 3 and is worth 21, **C** weighs 8 and is worth 24. Same items all lesson long. The shape is a bag with a cap and valuables — and here recognition must sharpen one question before it can name a family: may you CUT a treasure?' },
  { kind: 'para', text: 'The two answers live on two different shelves. If cutting is allowed — the fractional family — the density greedy fills in density order and carries a proof. The densities read: B 7.0, A 6.0, C 3.0. So the fill takes all of B (21), all of A (30), then 2 of C\'s 8 kilograms for 6 more joy: 57 in total, and 57 is provably the fractional best.' },
  { kind: 'para', text: 'If whole items only — the 0/1 family — the greedy order still fills B then A, but the leftover 2 kilograms cannot hold any whole item, and the fill stops at 51. Is 51 the best whole pack? The engine checked every subset: {A} 30, {B} 21, {C} 24, {A, B} 51, {A, C} 54 but weighing 13 — over the cap, {B, C} 45 at 11, everything 75 at 16. The whole-item optimum is 51 from {A, B}.' },
  { kind: 'example', title: 'Price the family split', steps: [
    'Sol. Sort the treasures by density: B earns 7.0 per kilogram, A earns 6.0, C earns 3.0.',
    'Now, in the fractional family the fill is B, then A, then a 2-kilogram slice of C worth 6: the total is 21 + 30 + 6 = 57, and no fractional pack can beat it.',
    'So, in the whole-item family the same order fills B and A for 51, and the leftover 2 kilograms fit nothing whole.',
    'Now, the engine enumerated every whole subset: {A, C} would earn 54 but weighs 13, and {B, C} earns 45 at 11 — both over the cap of 10.',
    'Hence the 0/1 optimum is 51 from {A, B}, and the register reads 51 vs 57 — the family split, 6 joy priced by one cutting rule.',
  ], answer: 'fractional 57, whole-item 51 — the family split is 6' },
  { kind: 'figure', caption: 'The 51-vs-57 family split on the same three treasures. Left: the fractional family cuts 2 kilograms of C and stamps 57. Right: the whole-item family keeps A and B whole and stamps 51, while {A, C} at weight 13 is drawn as too heavy. The split, 6 joy, is the price of the one-word question: may I cut?', svg: split12a() },
  { kind: 'callout', tone: 'warn', title: 'Two wrong ways to read the split', text: 'Wrong reading one: "greedy failed." It did not — the density fill is PROVABLY optimal in the fractional family, where it earned the true best 57. Wrong reading two: "51 is the greedy answer." It is not — 51 is the 0/1 optimum, and it belongs to the dynamic-programming shelf, where the table earns it honestly. The split is not a ranking of rules. It is two families wearing the same items, and recognising WHICH family you were hired into is the actual work.' },
  { kind: 'heading', text: 'Archetype Three: One Graph, Two Fates' },
  { kind: 'para', text: 'Third archetype, and it is the craft\'s sharpest knife. You walk to school by the shortest route — every child does. On summer evenings you sometimes take the LONGEST loop home instead, just to wander. Two questions. Same streets. Do they cost the same to answer?' },
  { kind: 'para', text: 'They do not, and the gap is enormous. The shortest path between two corners of a graph sits on the graphs shelf with fast, proven tools — Dijkstra and friends, polynomial time, chapter-proven. The longest SIMPLE path — visiting no corner twice — sits behind the hard door: the problem is NP-hard, and even a graph with unweighted edges keeps it there. Same picture, opposite fates.' },
  { kind: 'figure', caption: 'The asymmetry witness. In one little graph, the shortest route from s to t is 2 hops (green, solid) — the polytime lane. The longest simple route is 3 hops (red, dashed) — the NP-hard lane. Recognition warning: on a DAG the longest path flips easy (swap min for max), but on graphs with loops it stays hard no matter how small the drawing looks.', svg: fates12a() },
  { kind: 'callout', tone: 'theorem', title: 'The asymmetry, stated once', text: 'Shortest paths are computable in polynomial time on graphs with non-negative weights; the longest simple path problem is NP-hard, and it stays NP-hard on unweighted graphs. In five-year-old words: asking for the cheapest trip and asking for the priciest WANDER are not twins. One grows nicely; the other hides a trap that grows like the subsets do. The only free lunch is on a DAG — a graph with no loops — where longest path becomes a min-flipped cousin of an easy walk.' },
  { kind: 'callout', tone: 'insight', title: 'What recognition buys here', text: 'A client asks for "the longest route that visits each depot once." The unrecognised answer is a week lost hunting a clever polynomial trick that provably cannot exist (unless the hard door opens). The recognised answer is one question: "does your map have loops?" If yes — the problem just changed shelves, and you reach for the approximation or search shelves instead, with honest promises. Recognition did not solve anything. It refused a doomed hunt. That is a solve.' },
  { kind: 'heading', text: 'Archetype Four: Counting versus Enumerating' },
  { kind: 'para', text: 'Fourth archetype, and the subtlest of the quartet. A drawer holds five keepsakes. You ask a small question: how many different lucky fistfuls can you carry? Each keepsake has two futures — taken or left — so the count is 2 × 2 × 2 × 2 × 2 = 2⁵. The engine writes the census plainly: subsets 32.' },
  { kind: 'para', text: 'Now sharpen the question, bird-watcher style. Do you want to COUNT the fistfuls, or LIST them? Counting has a cheap owner: dynamic programming, which keeps a table of best values and never writes a single subset down. Listing all 32 is backtracking\'s honest duty: a take-or-skip tree, every leaf visited, all 32 written out. Same census, two families, two very different bills.' },
  { kind: 'equation', latex: '2^{5} = 32', note: 'The keepsake census — five keepsakes, two futures each, 32 subsets in the drawer. The bag\'s 3 treasures own the smaller census 2³ = 8, which the greedy chapter brute-forced by hand.' },
  { kind: 'figure', caption: 'One census, two families. Left: the counter — dynamic programming answers "how good is the best subset?" from a table, listing nothing. Right: the enumerator — backtracking walks the take-or-skip tree and writes out every one of the 32 leaves. Recognition question: do you need the count, or the list?', svg: subsets12a() },
  { kind: 'callout', tone: 'insight', title: 'The census repeats on purpose', text: 'Meet 32 again and again this lesson: the roster\'s brute force walked 2⁵ = 32 pick-sets; the keepsake drawer owns 32 subsets; the quiz bank will price brute-force poison with factorial cousins of the same doubling. Counted subsets are dynamic programming\'s quiet engine — every DP table is a promise that we will weigh families of subsets without ever listing them. In five-year-old words: you may KNOW there are 32 fistfuls without ever carrying one.' },
  { kind: 'para', text: 'Four archetypes down: the roster, the bag, the two-fate graph, the keepsake census. Four more wait in the next part — matching that buys a cover, the giant product, the fuzzy guest list, the piggy bank shelf — and then the whole catalog lines up in one table, twelve witnesses strong.' },
]
}

let blocks12b: Block[]
{ // seat 12 part b (CS RUN 80 swarm)

/* ================================================================== */
/* 10.2 THE CATALOG CRAFT: RECOGNISING THE FAMILY — CS RUN 80, seat    */
/* alg12, part B. Born-ELI5 per protocol amendment 17. All numbers     */
/* pre-flight verified against the book's own pins: C5 with maximal    */
/* matching 2 edges, endpoint cover 4, brute-forced optimum cover 3    */
/* (ratio 4/3 under the promise 2); FFT census 10,240 butterflies vs   */
/* 1,048,576 multiplications at n=1024 (102.4x); Bloom m=100 k=3 n=10  */
/* exact FP 0.017637 (0.99³⁰ = 0.739700 dark; e-cousin 0.017411);      */
/* doubling table amortized 3 (true bill 31 for 16 inserts); 1024 keys */
/* -> 10 probes; 12! = 479,001,600; gcd(89,55) = 1 in 9 steps; the     */
/* sweep witness s0 (0,0)-(4,4), s1 (0,4)-(4,0), s2 (1,0)-(1,3): 2     */
/* proper crossings + 1 honest endpoint touch; set cover greedy picks  */
/* {1,2,3,4} then {3,4,5,6} = 2 of 4 on {1..6}; square TSP MST 12,     */
/* doubled 24, shortcut 16 = optimal, ratio 1.5. Quiz key [0,2,4,2,3]. */
/* ================================================================== */

/* chip with computed width (module-private) */
function chip12b(x: number, y: number, label: string, fill: string, ink: string, stroke: string): string {
  const w = Math.round(label.length * 6.1 + 16)
  return `<rect x="${x}" y="${y}" width="${w}" height="24" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/><text x="${x + w / 2}" y="${y + 16.5}" font-size="10.5" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

/* Body figure 6 — the matching-to-cover archetype on C5.              */
function pentagon12b(): string {
  const W = 640
  const H = 360
  const v: Record<number, [number, number]> = {
    1: [320, 65], 2: [419.9, 137.6], 3: [381.7, 254.9], 4: [258.3, 254.9], 5: [220.1, 137.6],
  }
  const cyc: [number, number][] = [[1, 2], [2, 3], [3, 4], [4, 5], [5, 1]]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="24" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">the guard roster on C5: a maximal matching buys a cover</text>`
  cyc.forEach(([a, b]) => {
    out += `<line x1="${v[a][0]}" y1="${v[a][1]}" x2="${v[b][0]}" y2="${v[b][1]}" stroke="#cbd5e1" stroke-width="3"/>`
  })
  /* the two matched edges, thick blue */
  for (const [a, b] of [[1, 2], [3, 4]] as [number, number][]) {
    out += `<line x1="${v[a][0]}" y1="${v[a][1]}" x2="${v[b][0]}" y2="${v[b][1]}" stroke="#2563eb" stroke-width="6"/>`
  }
  /* blue endpoint rings: the 4-vertex cover */
  for (const k of [1, 2, 3, 4]) {
    out += `<circle cx="${v[k][0]}" cy="${v[k][1]}" r="17" fill="none" stroke="#2563eb" stroke-width="2.6"/>`
  }
  /* violet dashed rings: the true best cover {1,3,5} */
  for (const k of [1, 3, 5]) {
    out += `<circle cx="${v[k][0]}" cy="${v[k][1]}" r="25" fill="none" stroke="#7c3aed" stroke-width="2" stroke-dasharray="5 4"/>`
  }
  Object.entries(v).forEach(([k, [x, y]]) => {
    out += `<circle cx="${x}" cy="${y}" r="12" fill="#ffffff" stroke="#334155" stroke-width="2"/>`
    out += `<text x="${x}" y="${y + 4.5}" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">${k}</text>`
  })
  out += chip12b(30, 66, 'matching: 2 edges', '#dbeafe', '#1e293b', '#2563eb')
  out += chip12b(30, 102, 'endpoints = cover of 4', '#dbeafe', '#1e293b', '#2563eb')
  out += chip12b(410, 66, 'best cover {1,3,5} = 3', '#fef9c3', '#334155', '#7c3aed')
  out += chip12b(410, 102, 'promise: cover at most 2 x 2', '#fee2e2', '#334155', '#dc2626')
  out += `<text x="${W / 2}" y="306" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">matching 2 -> cover 4 vs optimum 3 — ratio 4/3, safely under the promise 2</text>`
  out += `<text x="${W / 2}" y="326" font-size="10.5" text-anchor="middle" fill="#64748b">every maximal matching leaves no edge joining two unmatched vertices — that is why the endpoints always cover</text>`
  out += `<text x="${W / 2}" y="344" font-size="10.5" text-anchor="middle" fill="#94a3b8">C5 = five corners in a ring; the blue rings are the bought cover, the violet the true best three</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The five-cycle C5 drawn as a ring of five numbered corners. Two thick blue edges form the maximal matching, pairs 1-2 and 3-4. Blue rings circle the four endpoints 1, 2, 3 and 4, the cover the matching buys. Violet dashed rings circle 1, 3 and 5, the true best cover of size 3. Chips label the matching of 2 edges, the endpoint cover of 4, the best cover of 3, and the promise that the cover is at most twice the matching. The footer states matching 2 gives cover 4 against optimum 3, a ratio of 4 over 3 under the promise 2.">${out}</svg>`
}

/* Body figure 7 — the witness-verdict board: 12 catalog cards.        */
function board12b(): string {
  const W = 640
  const H = 372
  const cards = [
    { n: 'the 5-act roster', v: 'greedy 4 = optimum', f: 'greedy', c: '#059669' },
    { n: 'the bag under weight', v: '51 vs 57', f: 'dynamic programming', c: '#2563eb' },
    { n: 'the path pair', v: '2 hops fast, 3 hard', f: 'graphs', c: '#2563eb' },
    { n: 'the keepsake drawer', v: 'subsets 32', f: 'DP vs backtracking', c: '#2563eb' },
    { n: 'the guard roster (C5)', v: 'cover 4 vs optimum 3', f: 'approximation', c: '#7c3aed' },
    { n: 'the giant product', v: 'FFT 102.4x', f: 'transform', c: '#dc2626' },
    { n: 'the fuzzy guest list', v: 'FP 0.017637', f: 'randomized', c: '#dc2626' },
    { n: 'the piggy bank shelf', v: 'amortized 3', f: 'amortized', c: '#059669' },
    { n: 'the sorted shelf', v: '1024 -> 10 probes', f: 'divide and conquer', c: '#2563eb' },
    { n: 'the tour book', v: '12! = 479,001,600', f: 'exhaustive search', c: '#dc2626' },
    { n: 'the old remnant', v: 'gcd = 1 in 9 steps', f: 'number theory', c: '#7c3aed' },
    { n: 'the street map', v: '2 crossings + 1 touch', f: 'geometry', c: '#059669' },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="24" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">the catalog's verdict board: twelve witnesses, one shelf each</text>`
  cards.forEach((card, i) => {
    const col = i % 4
    const row = Math.floor(i / 4)
    const x = 24 + col * 152
    const y = 46 + row * 88
    out += `<rect x="${x}" y="${y}" width="140" height="76" rx="9" fill="#ffffff" stroke="${card.c}" stroke-width="2"/>`
    out += `<rect x="${x}" y="${y}" width="140" height="10" rx="5" fill="${card.c}"/>`
    out += `<text x="${x + 70}" y="${y + 26}" font-size="10.5" font-weight="700" text-anchor="middle" fill="#1e293b">${card.n}</text>`
    out += `<text x="${x + 70}" y="${y + 44}" font-size="9.8" text-anchor="middle" fill="#334155">${card.v}</text>`
    out += `<text x="${x + 70}" y="${y + 62}" font-size="9.5" text-anchor="middle" fill="#64748b">${card.f}</text>`
  })
  out += chip12b(64, 322, 'repeat guest: set cover 2 of 4', '#fef9c3', '#334155', '#7c3aed')
  out += chip12b(296, 322, 'repeat guest: square TSP ratio 1.5', '#fef9c3', '#334155', '#7c3aed')
  out += `<text x="${W / 2}" y="358" font-size="10.5" text-anchor="middle" fill="#64748b">cover the verdict column with a thumb; name the family aloud; then check — that is the whole drill</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A board of twelve witness cards, three rows of four, each card with a coloured family stripe, the witness name, its pinned verdict and its family. Row one: the 5-act roster, greedy 4 equals optimum; the bag under weight, 51 versus 57; the path pair, 2 hops fast and 3 hops hard; the keepsake drawer, subsets 32. Row two: the guard roster on C5, cover 4 versus optimum 3; the giant product, FFT 102.4x; the fuzzy guest list, FP 0.017637; the piggy bank shelf, amortized 3. Row three: the sorted shelf, 1024 keys give 10 probes; the tour book, 12 factorial equals 479,001,600; the old remnant, gcd 1 in 9 steps; the street map, 2 crossings plus 1 touch. Below sit two yellow repeat-guest chips, set cover 2 of 4 and square TSP ratio 1.5. The footer tells you to cover the verdict column and name the family aloud.">${out}</svg>`
}

blocks12b = [
  { kind: 'heading', text: 'Archetype Five: Matching Buys a Cover' },
  { kind: 'para', text: 'Fifth archetype. A museum has five rooms in a ring, with doors between neighbours. You must post guards so every DOOR is watched by a guard at one of its two ends. Guards cost money. The question: watch all five doors with the fewest guards. Can you see the shape? A graph, and one guard per corner — a vertex cover.' },
  { kind: 'para', text: 'Finding the true fewest is hard on big graphs, so the approximation shelf keeps a recipe anyone can run: find a maximal matching first — pair up neighbouring rooms with no shared partner — then post one guard at BOTH ends of every matched pair. On the five-ring C5, a maximal matching has 2 edges, so the recipe posts 4 guards. The engine checked every corner set: the true best cover is {1, 3, 5} — 3 guards. That is the register: matching 2 -> cover 4 vs optimum 3.' },
  { kind: 'figure', caption: 'The matching-to-cover archetype on C5. The thick blue edges are a maximal matching of 2; their endpoints wear blue rings — a cover of 4. The violet dashed rings mark the true best cover {1, 3, 5} of 3. The ratio is 4/3, under the family\'s promise that the bought cover never exceeds twice the optimum.', svg: pentagon12b() },
  { kind: 'derivation', title: 'Why the matched endpoints always cover', statement: 'Take any maximal matching M and ring both endpoints of every matched edge. Claim: the ringed vertices cover every edge. Walk the two cases.', steps: [
    { label: 'Look at a matched edge', formula: 'e \\in M \\Rightarrow \\text{both endpoints ringed}', explanation: 'Now, an edge inside the matching has both its ends ringed by construction — covered at both ends, twice over.' },
    { label: 'Look at an edge outside M', formula: 'e \\notin M \\Rightarrow \\text{at least one end in some matched pair}', explanation: 'So, suppose some leftover edge had BOTH ends unringed — then it had both ends unmatched, and the matching could simply swallow it. But maximal matching means NO edge can be swallowed. Contradiction.' },
    { label: 'Count the guards', formula: '|\\text{cover}| = 2\\,|M| = 2 \\times 2 = 4', explanation: 'Each matched pair donates exactly 2 ringed corners, so 2 matched edges buy a cover of 4.' },
  ], result: 'Matching 2 -> cover 4 vs optimum 3 on C5 — the recipe pays 4 where the best is 3, and the promise (never worse than twice optimal) holds with room to spare.' },
  { kind: 'callout', tone: 'insight', title: 'Maximal, not maximum — and why that is the point', text: 'The recipe does not ask for the BEST matching; it asks for a maximal one, found greedily and fast. The bought cover can overshoot — here 4 guards where 3 would do — but it NEVER breaks the promise of twice the optimum, because the optimum needs at least one endpoint per matched edge. A guarantee that survives even unlucky luck: that is the approximation shelf\'s whole personality. In five-year-old words: the recipe promises never-terrible, not always-perfect, and it keeps that promise on its worst day.' },
  { kind: 'heading', text: 'Archetype Six: the Giant Product' },
  { kind: 'para', text: 'Sixth archetype. Two giant polynomials need multiplying — think of two very long number-toes being multiplied on paper. The naive way multiplies every pair of coefficients: n × n = n² jobs. The recognition question: does this shape live anywhere else in the book? It does. Polynomial multiplication IS convolution — coefficient i of the product collects sums a·b with i as the total index. And convolution is the FFT shelf\'s home game.' },
  { kind: 'para', text: 'The FFT family multiplies in n log₂ n: a transform, pointwise products, a transform back. At n = 1024 the census reads 10,240 butterflies against 1,048,576 naive multiplications — a factor of 102.4. That is the register: FFT 102.4x at n=1024. The shape that names the family is the word convolution: whenever outputs are sums over ALL pairs with a fixed index total, the transform shelf lights up.' },
  { kind: 'equation', latex: 'n^{2} = 1{,}048{,}576 \\;\\longrightarrow\\; n \\log_{2} n = 10{,}240', note: 'The FFT census at n = 1024: the naive bill and the transform bill, and the ratio 1,048,576 ÷ 10,240 = 102.4. The gap widens as n grows — n² runs away while n log n strolls.' },
  { kind: 'callout', tone: 'insight', title: 'Recognition, not calculation', text: 'Nobody expects you to rebuild the FFT from memory. The craft being taught is the LINK: seeing that a "multiply these two big things" job is secretly a convolution, so the transform family — with its n log n promise — applies. Miss the link and you pay n² forever; make it and you pay n log n. One recognised word, 102.4x at n = 1024.' },
  { kind: 'heading', text: 'Archetype Seven: Membership at Scale' },
  { kind: 'para', text: 'Seventh archetype. A guest list is too big to store, but you must still answer "have you been here before?" — fast, and mostly right. The probabilistic shelf keeps the tool: the Bloom filter, a row of m = 100 light switches and k = 3 hash functions. Every arriving guest flips their 3 switches. A newcomer\'s 3 switches all lit means "probably came"; any switch dark means "definitely never here." After n = 10 guests, how often does the filter lie?' },
  { kind: 'para', text: 'Count the rolls: 3 hashes × 10 guests = 30 flips at a given switch, each missing it with probability 0.99. The chance the switch survives all 30 dark is 0.99³⁰ = 0.739700. So a switch is lit with probability 0.260300, and the filter lies exactly when all 3 of the newcomer\'s switches are lit: 0.2603³ = 0.017637. That is the register: Bloom FP 0.017637 (m=100 k=3 n=10) — about one lie in fifty-seven lookups, and NEVER a false "absent" for a guest who truly came.' },
  { kind: 'callout', tone: 'theorem', title: 'The Bloom pricing kit', text: 'For n keys hashed into m bits by k independent hashes, the exact false-positive rate is $\\left(1 - (1 - 1/m)^{kn}\\right)^{k}$, which the classic approximation reads as $\\left(1 - e^{-kn/m}\\right)^{k}$; here the exact count is 0.017637 and the e-cousin is 0.017411 — within about 2% of each other. In five-year-old words: thirty coin-flips of missing a switch, then three lit-switches-in-a-row luck — multiply the misses, cube the lit chance, and you have priced the lie. Zero false negatives is structural, not lucky: inserting only flips switches ON.' },
  { kind: 'heading', text: 'Archetype Eight: the Doubling Table' },
  { kind: 'para', text: 'Eighth archetype, the piggy bank shelf. A toy shelf doubles whenever it fills. Most arrivals pay a tiny price — one coin to seat the toy. But on doubling days the whole shelf must be copied: a big bill, arriving rarely. The recognition question: is this a slow structure? The amortized family answers no — and pays for the answer with a piggy bank.' },
  { kind: 'para', text: 'Charge every arrival 3 coins: one to seat it, two into the jar. Over 16 arrivals the jar collects 48, while the true bill is only 31 — the 16 seatings plus 15 copied toys from the doublings at sizes 1, 2, 4 and 8. The jar never goes negative, so the charge is safe, and the register reads: amortized 3 per arrival. One expensive day, paid smoothly by many cheap ones.' },
  { kind: 'derivation', title: 'The piggy bank ledger for 16 arrivals', statement: 'Show that a 3-coin charge per arrival covers every doubling bill the shelf will ever hand over.', steps: [
    { label: 'Collect the charges', formula: '3 \\times 16 = 48 \\text{ coins collected}', explanation: 'Now, 16 arrivals each pay 3 coins: one spends itself at once, two drop into the jar.' },
    { label: 'Tally the true bill', formula: '16 + (1 + 2 + 4 + 8) = 31 \\text{ true coins}', explanation: 'So, seating costs 16, and the doublings copy 1 + 2 + 4 + 8 = 15 toys — 31 in all.' },
    { label: 'Check the jar', formula: '48 - 31 = 17 \\ge 0', explanation: 'The jar holds 17 coins at the end and never dipped below zero on the way — every doubling was pre-paid by earlier arrivals.' },
  ], result: 'Amortized 3 per arrival holds for all 16 inserts — the rare big bills ride on the many small charges.' },
  { kind: 'callout', tone: 'insight', title: 'The shape that rings the amortized bell', text: 'Whenever a structure is CHEAP almost always and OCCASIONALLY costly, and the costly events arrive on a schedule that the cheap events can pre-pay, the amortized shelf applies. Doubling tables, binary counters flipping bits, dynamic arrays: same bell. Recognising it stops you from banning a structure for its one expensive day. In five-year-old words: do not judge the piggy bank by its biggest single day; judge it by its average day, and the average here is 3.' },
  { kind: 'heading', text: 'The Catalog Itself' },
  { kind: 'para', text: 'Eight archetypes walked, four from part one and four from part two. Add the four quick witnesses that open the quiz bank below — the sorted shelf, the tour book, the old remnant, the street map — and count the seats: eight plus four is twelve, so the catalog carries 12 witness problems, one per family, each with this book\'s own pinned numbers. And the approximation shelf sends two REPEAT guests to the quiz bank — set cover and the square TSP, faces you met in 9.6 — to audit the craft. Guests quiz you; they do not add seats.' },
  { kind: 'table', caption: 'The archetype table: 12 witness problems, the shape that names each one, its family, and the pinned verdict. Cover the verdict column and quiz yourself — that drill IS the lesson.', head: ['Witness problem', 'The shape you see', 'The family', 'The pinned verdict'], rows: [
    ['the 5-act roster', 'start and finish pairs, one room', 'greedy with proofs', 'earliest-finish greedy 4 = optimum'],
    ['the bag under weight', 'whole items and a weight cap', 'dynamic programming', '51 vs 57 (the family split)'],
    ['the path pair', 'one graph, cheapest trip vs longest wander', 'graphs', 'same graph, opposite fates'],
    ['the keepsake drawer', 'count the fistfuls, or list them', 'DP vs backtracking', 'subsets 32'],
    ['the guard roster', 'a maximal matching on the ring C5', 'approximation', 'matching 2 -> cover 4 vs optimum 3'],
    ['the giant product', 'two polynomials, one convolution', 'transform (FFT)', 'FFT 102.4x at n=1024'],
    ['the fuzzy guest list', 'membership at scale, tiny memory', 'randomized', 'Bloom FP 0.017637 (m=100 k=3 n=10)'],
    ['the piggy bank shelf', 'cheap almost always, costly on doubling days', 'amortized', 'amortized 3 per arrival'],
    ['the sorted shelf', '1024 sorted keys, one hunt', 'divide and conquer', '1024 keys -> 10 probes'],
    ['the tour book', '12 cities, every possible order', 'exhaustive search', '12! = 479,001,600'],
    ['the old remnant', 'two numbers, one common root', 'number theory', 'gcd(89,55) = 1 in 9 steps'],
    ['the street map', '3 segments, do any truly cross?', 'geometry (sweep line)', '3 segments -> 2 crossings + 1 endpoint touch'],
  ] },
  { kind: 'figure', caption: 'The witness-verdict board: all 12 catalog cards at a glance, each with its family stripe and pinned verdict, plus the two yellow repeat guests auditing the approximation shelf. Read a card top-down: name, verdict, family — then cover two of the three lines and rebuild them from memory.', svg: board12b() },
  { kind: 'heading', text: 'The Recognition Quiz Bank' },
  { kind: 'para', text: 'Six quick drills, run like flashcards: the shape arrives, you name the family and the verdict, then check. Four are catalog witnesses; two are the repeat guests. Each drill\'s numbers are pinned, so every check is honest.' },
  { kind: 'derivation', title: 'Drill one: the sorted shelf', statement: '1024 keys sit sorted, and you hunt one of them by binary search. How many probes does the worst case cost?', steps: [
    { label: 'Open the ladder', formula: '1024 \\to 512 \\to 256 \\to 128 \\to 64 \\to 32', explanation: 'Now, each probe examines one middle key and halves the window — six halvings take 1024 down to 32.' },
    { label: 'Finish the ladder', formula: '32 \\to 16 \\to 8 \\to 4 \\to 2 \\to 1', explanation: 'So, four more halvings leave a single candidate: ten halvings from start to finish.' },
  ], result: '1024 keys -> 10 probes — the divide-and-conquer shelf, priced by halvings rather than by looks.' },
  { kind: 'example', title: 'Drill two: the tour book', steps: [
    'Sol. Twelve cities want a round trip, and the brute-force bookkeeper agrees to try every order.',
    'Now, the first city can be chosen 12 ways, the next 11, then 10, and so on: the count is 12! = 479,001,600 orderings.',
    'So, even at one order judged per nanosecond, the bookkeeper works for nearly eight minutes — and twenty cities would wait about 77 years.',
    'Hence 12! = 479,001,600 orderings is brute-force poison: the shape names the exhaustive-search shelf, and the honest verdict is to seek a smarter family.',
  ], answer: '12! = 479,001,600 — brute-force poison; name the family before you drown' },
  { kind: 'example', title: 'Drill three: the old remnant', steps: [
    'Sol. Two numbers, 89 and 55, walk into Euclid\'s division shop.',
    'Now, the remainders fall in a chain: 34, 21, 13, 8, 5, 3, 2, 1, then 0 — nine division steps in all.',
    'So, the last nonzero remainder is 1: gcd(89,55) = 1, and the two numbers are neighbours in the Fibonacci family, Euclid\'s slowest customers.',
    'Hence gcd(89,55) = 1 in 9 steps — the number-theory shelf, where even the worst case is priced gently.',
  ], answer: 'gcd(89,55) = 1 in 9 steps — the number-theory family' },
  { kind: 'example', title: 'Drill four: the street map', steps: [
    'Sol. Three segments stand on the map: s0 from (0,0) to (4,4), s1 from (0,4) to (4,0), and the upright s2 from (1,0) to (1,3).',
    'Now, the curtain stops at x = 0, 1, 2 and 4. At x = 0 the pair s0, s1 becomes neighbours and schedules its crossing at (2,2); at x = 1 the upright s2 meets s0, crossing properly at (1,1), and meets s1 only at the endpoint (1,3) — one orientation value is 0, so the strict test honestly refuses to count a touch.',
    'So, the census is two proper crossings and one honest touch, and the pair (1,2) is the touch.',
    'Hence 3 segments -> 2 crossings + 1 endpoint touch — the geometry shelf, where a shared endpoint is a touch and never a crossing.',
  ], answer: '2 proper crossings at (2,2) and (1,1); the touch at (1,3) is not counted' },
  { kind: 'example', title: 'Guest drill five: set cover', steps: [
    'Sol. The stamp album needs every stamp 1 to 6, and four pages offer: {1,2,3,4}, {3,4,5,6}, {5,6}, {1,2}.',
    'Now, the greedy rule grabs the biggest page first: {1,2,3,4}, covering four stamps.',
    'So, two stamps remain — 5 and 6 — and the best leftover page is {3,4,5,6}, grabbing both: the album closes.',
    'Hence greedy set cover picks 2 of 4 sets on {1..6}, and since no single page holds all six stamps, 2 is also the true optimum on this album.',
  ], answer: 'set cover 2 of 4 — picks {1,2,3,4} then {3,4,5,6}, and 2 is optimal here' },
  { kind: 'example', title: 'Guest drill six: the square TSP', steps: [
    'Sol. Four cities sit at the corners of a square with sides of 4: (0,0), (4,0), (4,4), (0,4).',
    'Now, the smallest tree joining them uses three sides: MST 12, and the double-tree walk copies every tree edge for 24.',
    'So, the true best tour goes around the perimeter for 16, and the raw doubled walk sits at 24/16 = 1.5 times it — while Christofides\' 1976 recipe promises at most 1.5 on square-distance maps.',
    'Hence the square TSP ratio 1.5 names the approximation family: promises about NEARNESS, kept even on unlucky days.',
  ], answer: 'square TSP ratio 1.5 — doubled walk 24 vs optimum 16, the promise kept' },
  { kind: 'quiz', title: 'Recognition check: five cards from the bank', items: [
    { q: 'A puzzle hands you one hall, five start-finish pairs, and asks for the most showings. Which family greets it?', options: ['greedy — interval scheduling by earliest finish', 'dynamic programming over a weight axis', 'the sweep line, hunting crossings', 'a Bloom filter, pricing membership', 'amortized doubling, spreading a big bill'], answer: 0, explain: 'Start-finish pairs over one shared resource is the interval-scheduling shape: earliest-finish greedy books 4 = optimum on the 5-act roster and brings the exchange-argument proof with it. A weight axis is the bag\'s shape, not a roster\'s; the sweep line hunts segment crossings; Bloom prices membership lies; amortized spreads occasional costs — none of those shapes matches pairs over one room.' },
    { q: 'Whole items only, capacity 10, treasures A w5 v30, B w3 v21, C w8 v24: what does the 0/1 family earn, and how?', options: ['57 — the density greedy fills best', '54 — {A, C} is the heavy runner-up', '51 — the DP optimum from {A, B}', '75 — take every treasure', '30 — A alone, the cautious pack'], answer: 2, explain: 'The 0/1 optimum is 51 from {A, B} at weight 8 — earned by the DP table or by the honest 8-subset enumeration. 57 is the FRACTIONAL family\'s prize and needs a 2-kilogram cut of C; 54 for {A, C} weighs 13 and bursts the bag; 75 weighs 16; 30 forgets that B fits beside A. The whole-items rule is what names the shelf.' },
    { q: '1024 sorted keys, one binary-search hunt: the worst-case bill is…', options: ['9 probes', '11 probes', '512 probes', '20 probes', '10 probes'], answer: 4, explain: 'Each probe halves the window: 1024, 512, 256, 128, 64, 32, 16, 8, 4, 2, 1 — ten halvings, so the register reads 1024 keys -> 10 probes. Nine stops one halving short of the final candidate; 11 adds a phantom step; 512 is the size of the first leftover window, not a probe count; 20 confuses the hunt with a linear scan\'s chatter.' },
    { q: 'In the Bloom witness m=100, k=3, n=10, the exact false-positive rate is…', options: ['0.739700 — the whole filter lies', '0.260300 — the lie rate itself', '0.017637 — the exact FP', '0.017411 — the honest count', '0.405 — the dark triple'], answer: 2, explain: 'Thirty hash-rolls leave one bit dark with probability 0.99³⁰ = 0.739700; a bit is lit with probability 0.260300; the lie needs all 3 asked bits lit, and the exact coin-flip form gives 0.2603³ = 0.017637 — Bloom FP 0.017637 (m=100 k=3 n=10). 0.017411 is the e-approximation cousin, close but not exact; 0.405 is the chance all three asked bits are dark; the first two options are ingredients, not the rate.' },
    { q: 'The street map: s0 from (0,0) to (4,4), s1 from (0,4) to (4,0), s2 upright from (1,0) to (1,3). What does the sweep line honestly report?', options: ['3 proper crossings', '1 crossing and 2 touches', '2 crossings and 2 touches', '2 crossings + 1 endpoint touch', '0 crossings — the strict test refuses everything'], answer: 3, explain: 's0 and s1 cross properly at (2,2); s0 crosses the upright s2 properly at (1,1). s1 and s2 share only the endpoint (1,3) of s2 — one orientation value is 0 — so the strict test refuses it: 3 segments -> 2 crossings + 1 endpoint touch. Counting the touch as a crossing gives the wrong 3; the zero answer mistakes a touch for a refusal of the whole map; the touch counts were never two.' },
  ] },
  { kind: 'formula', name: 'The 0/1 knapsack table cell', latex: 'DP[i][w] = \\max\\big(DP[i-1][w],\\; v_i + DP[i-1][w - w_i]\\big)', note: 'The whole-item family\'s engine: skip the treasure, or take it and pay its weight. This cell earns the 51 without ever listing a subset.' },
  { kind: 'formula', name: 'The family split law', latex: '\\text{fractional optimum} \\;\\ge\\; \\text{0/1 optimum}', note: 'Cutting can only help: 57 ≥ 51 on the same three treasures. The gap of 6 is the price of wholeness — and the reason the two puzzles live on different shelves.' },
  { kind: 'formula', name: 'The matching-to-cover recipe', latex: '|\\text{cover}| = 2\\,|M|, \\qquad |\\text{cover}| \\le 2\\,|\\text{opt}|', note: 'Both endpoints of every maximal matching edge: matching 2 -> cover 4 vs optimum 3 on C5. The promise is twice the optimum; the ratio here is 4/3.' },
  { kind: 'formula', name: 'The FFT census', latex: 'n^{2} \\;\\longrightarrow\\; n \\log_{2} n', note: 'At n = 1024 the naive bill 1,048,576 becomes 10,240 butterflies — FFT 102.4x at n=1024. Recognition trigger: the word convolution.' },
  { kind: 'formula', name: 'Bloom false positives, exact', latex: 'p = \\Big(1 - (1 - \\tfrac{1}{m})^{kn}\\Big)^{k}', note: '0.99³⁰ = 0.739700 dark, so p = 0.2603³ = 0.017637 at m=100, k=3, n=10; the e-form gives 0.017411. Zero false negatives, always.' },
  { kind: 'formula', name: 'The amortized charge', latex: '3n \\;\\ge\\; \\text{true total}', note: 'One coin to seat the arrival, two to the jar: 3 × 16 = 48 covers the true bill of 31 for 16 inserts — amortized 3, jar never negative.' },
  { kind: 'formula', name: 'Binary-search probes', latex: '\\lceil \\log_{2} n \\rceil \\;\\text{probes}', note: 'Halvings, not looks: 1024 keys -> 10 probes, because the window halves ten times before a single candidate remains.' },
  { kind: 'formula', name: 'The subset census', latex: '2^{n}', note: 'n keepsakes own 2ⁿ subsets — subsets 32 at n = 5. DP counts them without listing; backtracking lists them all; past n = 30 even counting the bill passes a billion.' },
  { kind: 'callout', tone: 'warn', title: 'Three ways recognition fails', text: 'Failure one: forcing your favourite tool on the wrong family — the density greedy on a whole-items bag stops at 51 with no proof, or worse, wanders. Failure two: hearing a keyword and stopping — "path" does not mean easy; the path pair proved shortest and longest live opposite lives. Failure three: trusting a shape seen once — the craft is a HABIT of asking shape, family, technique, cost, in that order, every time. The flowchart is cheap; the wrong-drawer mistake is not.' },
  { kind: 'callout', tone: 'exam', title: 'Exam map (honest, exam-style)', text: 'Exams love this seat\'s skill in GATE-style forms — these are exam-STYLE drills, not claimed past papers. Expect: (1) MCQs matching a problem statement to its family, exactly the quiz you just took; (2) numericals tracing earliest-finish greedy on a fresh roster and counting picks; (3) a small DP table for a 3-item bag, answer 51-style; (4) computing a Bloom FP from given m, k, n — exact form versus the e-approximation; (5) counting sweep-line crossings when one pair only touches; (6) a C5-style item: matching size, endpoint cover size, optimum cover; (7) halving ladders — probes for a given sorted size; (8) stating which of shortest/longest path is polytime and why the other is not. Every answer here recomputes from pinned numbers, so a wrong option is always explainable — that honesty is what makes the drill transfer.' },
  { kind: 'para', text: 'One sentence closes the craft. Naming the family is half the proof: once the shelf is named, the shelf\'s old proof does most of the remaining work — the exchange argument for the roster, the table for the bag, the two-times promise for the cover, the jar for the piggy bank. Recognise first. Then let the family carry you home.' },
]
}

let blocks12c: Block[]
{ // seat 12 part c (CS RUN 80 swarm)

/* ================================================================== */
/* 10.2 THE CATALOG CRAFT: RECOGNISING THE FAMILY — CS RUN 80, seat    */
/* alg12, part C: the exercises block (4/4/4, Cengage Sol./Now,/So,/   */
/* Hence staircase, no step numbers, >= 2 solution figures). Every     */
/* number is pre-flight verified from the book's own pins: fresh roster */
/* F[0,3), G[2,4), H[4,6), I[5,7), J[6,8) -> greedy {F,H,J} = 3 =      */
/* brute-forced optimum; the bag split 51 vs 57; subsets 32; 1024 keys */
/* -> 10 probes; C5 matching 2 -> cover 4 vs optimum 3 (4/3 < 2);      */
/* Bloom FP 0.017637 (m=100 k=3 n=10); sweep: 2 crossings + 1 touch;   */
/* gcd(89,55) = 1 in 9 steps; tour book 12! = 479,001,600; amortized 3 */
/* (31 true for 16 inserts); set cover 2 of 4 on {1..6}; square TSP    */
/* MST 12, doubled 24, shortcut 16 = optimal, ratio 1.5.               */
/* ================================================================== */

/* Solution figure 1 — the recognition walk on problem one (fresh roster). */
function walkRoster12c(): string {
  const W = 640
  const H = 248
  const x0 = 120
  const unit = (590 - x0) / 8
  const X = (t: number) => x0 + t * unit
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">the recognition walk, problem one: the fresh roster</text>`
  /* flow strip */
  const chips = [
    { x: 24, t: 'shape: pairs over one room', f: '#dbeafe', s: '#2563eb' },
    { x: 186, t: 'family: greedy with proofs', f: '#fef9c3', s: '#7c3aed' },
    { x: 352, t: 'technique: earliest finish', f: '#dcfce7', s: '#059669' },
    { x: 512, t: 'verdict: 3 = optimum', f: '#dcfce7', s: '#047857' },
  ]
  chips.forEach((c) => {
    const w = Math.round(c.t.length * 5.6 + 14)
    out += `<rect x="${c.x}" y="40" width="${w}" height="24" rx="12" fill="${c.f}" stroke="${c.s}" stroke-width="1.6"/>`
    out += `<text x="${c.x + w / 2}" y="56.5" font-size="10" font-weight="700" text-anchor="middle" fill="#1e293b">${c.t}</text>`
  })
  out += `<line x1="168" y1="52" x2="182" y2="52" stroke="#334155" stroke-width="1.8"/><line x1="340" y1="52" x2="348" y2="52" stroke="#334155" stroke-width="1.8"/><line x1="502" y1="52" x2="508" y2="52" stroke="#334155" stroke-width="1.8"/>`
  /* mini timeline 0..8 */
  out += `<line x1="${x0}" y1="190" x2="590" y2="190" stroke="#94a3b8" stroke-width="1.4"/>`
  for (let t = 0; t <= 8; t += 2) {
    out += `<line x1="${X(t)}" y1="186" x2="${X(t)}" y2="194" stroke="#94a3b8" stroke-width="1.4"/>`
    out += `<text x="${X(t)}" y="208" font-size="9.8" text-anchor="middle" fill="#64748b">${t}</text>`
  }
  const acts = [
    { n: 'F', s: 0, f: 3, on: true }, { n: 'G', s: 2, f: 4, on: false },
    { n: 'H', s: 4, f: 6, on: true }, { n: 'I', s: 5, f: 7, on: false }, { n: 'J', s: 6, f: 8, on: true },
  ]
  acts.forEach((a, i) => {
    const y = 84 + i * 20
    out += `<text x="${x0 - 10}" y="${y + 12}" font-size="10.5" font-weight="700" text-anchor="end" fill="#334155">${a.n}</text>`
    out += `<rect x="${X(a.s)}" y="${y}" width="${((a.f - a.s) * unit).toFixed(1)}" height="15" rx="4" fill="${a.on ? '#dcfce7' : '#e2e8f0'}" stroke="${a.on ? '#059669' : '#94a3b8'}" stroke-width="1.4"/>`
    out += `<text x="${X(a.f) + 8}" y="${y + 12}" font-size="9.5" fill="${a.on ? '#047857' : '#64748b'}">${a.on ? 'picked' : 'skipped'}</text>`
  })
  out += `<text x="${W / 2}" y="232" font-size="10.5" font-weight="700" text-anchor="middle" fill="#047857">the walk ends at {F, H, J} — and brute force over the 32 pick-sets says 3 is the optimum</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The recognition walk on the fresh roster. A chip strip leads from shape, pairs over one room, to family, greedy with proofs, to technique, earliest finish, to verdict, 3 equals optimum. Below, a mini timeline from 0 to 8 shows acts F from 0 to 3, H from 4 to 6 and J from 6 to 8 picked in green, and acts G from 2 to 4 and I from 5 to 7 skipped in grey. The footer says the walk ends at F, H and J, and brute force over the 32 pick-sets says 3 is the optimum.">${out}</svg>`
}

/* Solution figure 2 — the sweep census strip for the street map. */
function sweepStrip12c(): string {
  const W = 640
  const H = 252
  const X = (x: number) => 90 + x * 100
  const Y = (y: number) => 195 - y * 36
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">the sweep census: two proper crossings, one refused touch</text>`
  /* axes */
  out += `<line x1="70" y1="${Y(0)}" x2="560" y2="${Y(0)}" stroke="#94a3b8" stroke-width="1.4"/>`
  out += `<line x1="80" y1="${Y(-0.2)}" x2="80" y2="30" stroke="#94a3b8" stroke-width="1.4"/>`
  for (let i = 0; i <= 4; i++) {
    out += `<text x="${X(i)}" y="${Y(0) + 16}" font-size="9.8" text-anchor="middle" fill="#64748b">${i}</text>`
    out += `<text x="66" y="${Y(i) + 4}" font-size="9.8" text-anchor="end" fill="#64748b">${i}</text>`
  }
  /* segments */
  out += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(4)}" y2="${Y(4)}" stroke="#2563eb" stroke-width="4"/>`
  out += `<line x1="${X(0)}" y1="${Y(4)}" x2="${X(4)}" y2="${Y(0)}" stroke="#059669" stroke-width="4"/>`
  out += `<line x1="${X(1)}" y1="${Y(0)}" x2="${X(1)}" y2="${Y(3)}" stroke="#7c3aed" stroke-width="4"/>`
  out += `<text x="${X(0) - 4}" y="${Y(0) - 8}" font-size="10" font-weight="700" fill="#2563eb">s0</text>`
  out += `<text x="${X(0) - 4}" y="${Y(4) - 8}" font-size="10" font-weight="700" fill="#047857">s1</text>`
  out += `<text x="${X(1) + 8}" y="${Y(0) - 8}" font-size="10" font-weight="700" fill="#7c3aed">s2</text>`
  /* rings: two proper, one touch */
  out += `<circle cx="${X(2)}" cy="${Y(2)}" r="11" fill="none" stroke="#059669" stroke-width="2.6"/>`
  out += `<circle cx="${X(1)}" cy="${Y(1)}" r="11" fill="none" stroke="#059669" stroke-width="2.6"/>`
  out += `<circle cx="${X(1)}" cy="${Y(3)}" r="11" fill="none" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="4 3"/>`
  out += `<text x="${X(2) + 15}" y="${Y(2) - 6}" font-size="9.8" font-weight="700" fill="#047857">(2,2) proper</text>`
  out += `<text x="${X(1) + 15}" y="${Y(1) - 6}" font-size="9.8" font-weight="700" fill="#047857">(1,1) proper</text>`
  out += `<text x="${X(1) + 15}" y="${Y(3) - 8}" font-size="9.8" font-weight="700" fill="#dc2626">(1,3) touch — not counted</text>`
  out += `<text x="${W / 2}" y="236" font-size="10.5" font-weight="700" text-anchor="middle" fill="#1e293b">3 segments -> 2 crossings + 1 endpoint touch: the strict test refuses the touch, honestly</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A small coordinate plot from 0 to 4 with three segments. The blue segment s0 runs from the origin to (4,4), the green segment s1 runs from (0,4) to (4,0), and the violet upright s2 runs from (1,0) to (1,3). Green rings mark the proper crossings at (2,2) and (1,1), and a red dashed ring marks the endpoint touch at (1,3), labelled not counted. The footer states the census: three segments give two crossings plus one endpoint touch.">${out}</svg>`
}

/* Solution figure 3 — the flowchart traced on the tour-book problem. */
function traced12c(): string {
  const W = 640
  const H = 286
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a12c-g" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#334155"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">the flowchart traced: the tour-book question, walked to its promise</text>`
  const boxes = [
    { x: 24, t: 'the SHAPE', c: '#2563eb' }, { x: 186, t: 'the FAMILY', c: '#7c3aed' },
    { x: 348, t: 'the TECHNIQUE', c: '#059669' }, { x: 510, t: 'the COST', c: '#dc2626' },
  ]
  boxes.forEach((b) => {
    const hot = b.t === 'the FAMILY'
    out += `<rect x="${b.x}" y="40" width="118" height="62" rx="10" fill="#ffffff" stroke="${b.c}" stroke-width="${hot ? 4 : 2.2}"/>`
    out += `<text x="${b.x + 59}" y="76" font-size="11.5" font-weight="700" text-anchor="middle" fill="${b.c}">${b.t}</text>`
  })
  for (const ax of [142, 304, 466]) {
    out += `<line x1="${ax}" y1="71" x2="${ax + 40}" y2="71" stroke="#334155" stroke-width="2" marker-end="url(#a12c-g)"/>`
  }
  out += chip12c(28, 124, 'a tour through 12 cities', '#dbeafe', '#1e293b', '#2563eb')
  out += chip12c(190, 124, 'two shelves beckon', '#fef9c3', '#334155', '#7c3aed')
  out += chip12c(352, 124, 'MST walk, then shortcut', '#dcfce7', '#1e293b', '#059669')
  out += chip12c(514, 124, 'promise: ratio 1.5', '#fee2e2', '#334155', '#dc2626')
  out += `<rect x="190" y="162" width="200" height="26" rx="13" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>`
  out += `<text x="290" y="180" font-size="10.5" font-weight="700" text-anchor="middle" fill="#dc2626">exhaustive shelf: 12! = 479,001,600 — poison</text>`
  out += `<rect x="190" y="196" width="200" height="26" rx="13" fill="#dcfce7" stroke="#047857" stroke-width="1.8"/>`
  out += `<text x="290" y="214" font-size="10.5" font-weight="700" text-anchor="middle" fill="#047857">approximation shelf: square TSP ratio 1.5</text>`
  out += `<line x1="290" y1="150" x2="290" y2="158" stroke="#334155" stroke-width="1.8"/><line x1="290" y1="162" x2="290" y2="192" stroke="#334155" stroke-width="1.8" stroke-dasharray="4 3"/>`
  out += `<text x="${W / 2}" y="252" font-size="10.5" font-weight="700" text-anchor="middle" fill="#1e293b">the trace refuses the poisoned shelf, names the approximation family, and exits with a promise</text>`
  out += `<text x="${W / 2}" y="270" font-size="9.8" text-anchor="middle" fill="#64748b">on the corner square: MST 12, doubled 24, shortcut 16 = optimal — the promise kept with room to spare</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The recognition flowchart traced on the tour-book question. Four stage boxes, with the family box highlighted by a thick violet ring. Chips read: a tour through 12 cities; two shelves beckon; MST walk then shortcut; promise ratio 1.5. Below, a red chip says the exhaustive shelf gives 12 factorial, 479,001,600, poison, and a green chip says the approximation shelf gives the square TSP ratio 1.5. The footer says the trace refuses the poisoned shelf, names the approximation family, and exits with a promise, noting the corner square gives MST 12, doubled 24 and shortcut 16 equals the optimum.">${out}</svg>`
}

function chip12c(x: number, y: number, label: string, fill: string, ink: string, stroke: string): string {
  const w = Math.round(label.length * 5.6 + 14)
  return `<rect x="${x}" y="${y}" width="${w}" height="24" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/><text x="${x + w / 2}" y="${y + 16.5}" font-size="10" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

blocks12c = [
  { kind: 'exercises', title: 'Exercises: walk the craft yourself', sets: [
    { level: 'L1', questions: [
      { q: 'A fresh roster lands: F runs from 0 to 3, G from 2 to 4, H from 4 to 6, I from 5 to 7, J from 6 to 8. Trace the earliest-finish greedy, count its picks, and check the count against brute force.',
        solution: [
          'Sol. Sort the roster by finish time: F ends at 3, then G at 4, H at 6, I at 7, and J last at 8.',
          'Now, the greedy takes F first, and the room frees at minute 3.',
          'So, G starts at 2 and is skipped, while H starts at 4 and is taken, freeing the room at 6.',
          'Now, I starts at 5 and is skipped, and J starts at 6 and is taken — the picks are {F, H, J}, three shows.',
          'Hence the greedy books 3, and the engine\'s brute force over all 2⁵ = 32 pick-sets agrees: 3 is the optimum, with {G, H, J} the only other best set.',
        ], answer: '3 shows — {F, H, J}; 3 = optimum', figures: [
          { caption: 'The recognition walk on the fresh roster: shape to family to technique to verdict, with the picked bars F, H, J in green and the skipped bars G, I in grey.', svg: walkRoster12c() },
        ] },
      { q: 'On the bag of capacity 10 with treasures A (w5, v30), B (w3, v21), C (w8, v24), price BOTH families and name the split.',
        solution: [
          'Sol. Compute densities first: B earns 7.0 per kilogram, A earns 6.0, and C earns 3.0.',
          'Now, the fractional family fills B (21), then A (30), then cuts 2 of C\'s 8 kilograms for 6 joy: the provable fractional optimum is 57.',
          'So, the whole-item family fills B then A for 51 and stops, because the leftover 2 kilograms hold no whole treasure.',
          'Now, the subset check confirms it: {A, C} would earn 54 but weighs 13, and {B, C} earns 45 at 11 — both burst the bag.',
          'Hence the register reads 51 vs 57 — the family split: 6 joy priced by one cutting rule, and the 0/1 optimum belongs to the dynamic-programming shelf.',
        ], answer: 'fractional 57, whole-item 51 — the family split is 6' },
      { q: 'A drawer holds five keepsakes. State the subset census, and say which family counts it cheaply and which family lists it fully.',
        solution: [
          'Sol. Each keepsake has two futures, taken or left, so the census is 2 × 2 × 2 × 2 × 2.',
          'Now, the engine writes it plainly: subsets 32.',
          'So, the counting job belongs to dynamic programming, which keeps a table of best values and never writes one subset down.',
          'Now, the listing job belongs to backtracking, whose take-or-skip tree writes out every one of the 32 leaves.',
          'Hence the drawer\'s census is subsets 32 — counted cheaply by DP, enumerated honestly by backtracking, and the recognition question is always: do you need the count, or the list?',
        ], answer: 'subsets 32 — DP counts, backtracking enumerates' },
      { q: 'A sorted shelf holds 1024 keys and you hunt one by binary search. Price the worst case, and name the family that owns the trick.',
        solution: [
          'Sol. Binary search probes one middle key per step and halves the window each time.',
          'Now, the ladder runs 1024, 512, 256, 128, 64, 32, 16, 8, 4, 2, 1 — ten halvings from start to single candidate.',
          'So, the worst case costs ten probes, and the register reads 1024 keys -> 10 probes.',
          'Hence the family is divide and conquer: the cost is priced in halvings, not in looks, and no linear scan can argue with that ladder.',
        ], answer: '1024 keys -> 10 probes — the divide-and-conquer shelf' },
    ] },
    { level: 'L2', questions: [
      { q: 'On the five-ring C5, take the maximal matching {(1,2), (3,4)}. Build the cover it buys, find the true optimum, and check the promise.',
        solution: [
          'Sol. The recipe rings both endpoints of every matched edge: the cover is {1, 2, 3, 4}, four guards.',
          'Now, it always covers: if some edge joined two unringed corners, that edge would join two unmatched vertices and the matching could swallow it — but a maximal matching cannot be swallowed.',
          'So, the bought cover is 4, and the engine\'s trial over corner sets finds the true best cover {1, 3, 5} of 3.',
          'Now, the ratio is 4/3, and the family\'s promise says the bought cover never exceeds twice the optimum: 4 ≤ 2 × 3 holds with room to spare.',
          'Hence the register stands — matching 2 -> cover 4 vs optimum 3 — and the approximation shelf keeps its promise on an unlucky day.',
        ], answer: 'matching 2 -> cover 4 vs optimum 3; ratio 4/3 under the promise 2' },
      { q: 'In the Bloom witness m=100, k=3, n=10, compute the false-positive rate exactly and say which lie the filter can never tell.',
        solution: [
          'Sol. Count the hash-rolls at one bit: 3 hashes × 10 guests = 30 flips, each missing the bit with probability 0.99.',
          'Now, the bit stays dark with probability 0.99³⁰ = 0.739700, so it is lit with probability 0.260300.',
          'So, the filter lies only when all 3 of a newcomer\'s bits are lit: 0.2603³ = 0.017637.',
          'Hence the register reads Bloom FP 0.017637 (m=100 k=3 n=10) — about one lie in fifty-seven lookups — and the impossible lie is the false "absent," because inserting only ever flips bits ON.',
        ], answer: 'Bloom FP 0.017637 (m=100 k=3 n=10); zero false negatives' },
      { q: 'The street map carries s0 from (0,0) to (4,4), s1 from (0,4) to (4,0), and the upright s2 from (1,0) to (1,3). Run the sweep line and give the honest census.',
        solution: [
          'Sol. The curtain stops where something happens: x = 0, 1, 2 and 4.',
          'Now, at x = 0 the pair s0, s1 becomes neighbours and schedules its crossing at (2,2); at x = 1 the upright s2 crosses s0 properly at (1,1).',
          'So, s2 meets s1 only at the endpoint (1,3) of s2 — one orientation value is 0 — and the strict test refuses to count a touch.',
          'Hence the census reads 3 segments -> 2 crossings + 1 endpoint touch: two proper rings at (2,2) and (1,1), and one honest touch left out.',
        ], answer: '2 proper crossings at (2,2) and (1,1); the touch at (1,3) is not counted', figures: [
          { caption: 'The sweep census strip: the three segments with green rings on the proper crossings at (2,2) and (1,1), and a red dashed ring on the refused touch at (1,3).', svg: sweepStrip12c() },
        ] },
      { q: 'Run Euclid on the pair (89, 55). Count the division steps, name the answer, and say which family the witness belongs to.',
        solution: [
          'Sol. Divide and keep the remainders: 89 leaves 34 over 55; 55 leaves 21 over 34; 34 leaves 13 over 21.',
          'Now, the chain continues: 21 leaves 8 over 13; 13 leaves 5 over 8; 8 leaves 3 over 5; 5 leaves 2 over 3; 3 leaves 1 over 2.',
          'So, the last division 2 = 2 × 1 + 0 stops the shop, and the remainders 34, 21, 13, 8, 5, 3, 2, 1, 0 took nine division steps.',
          'Hence gcd(89,55) = 1 in 9 steps — and 89 and 55 are neighbouring Fibonacci numbers, Euclid\'s slowest family, so the witness names the number-theory shelf.',
        ], answer: 'gcd(89,55) = 1 in 9 steps — the number-theory family' },
    ] },
    { level: 'L3', questions: [
      { q: 'A client asks for the best round trip through 12 cities. Trace the recognition flowchart: name the shape, weigh both shelves, and exit with an honest promise.',
        solution: [
          'Sol. The shape is a tour: every city visited once, returning home, total distance to be as small as possible.',
          'Now, the exhaustive shelf beckons first, and its price is the tour book: 12! = 479,001,600 orderings — brute-force poison, so the trace refuses it.',
          'So, the flowchart walks on to the approximation shelf, where square-distance maps carry a real promise: the square TSP ratio 1.5, from an MST walk of 24 against the corner-square optimum of 16.',
          'Now, the technique is named — build the MST, walk it doubled, shortcut repeated corners — and on the corner square the shortcut lands exactly on the optimum, 16 = optimal.',
          'Hence the trace ends honestly: family approximation, technique MST-based tour, cost promise ratio 1.5 on square maps — naming the family is half the proof, and the shelf\'s old proof does the rest.',
        ], answer: 'family: approximation; technique: MST walk + shortcut; promise: ratio 1.5 on square maps', figures: [
          { caption: 'The flowchart traced: the tour-book question refuses the poisoned exhaustive shelf (12! = 479,001,600) and exits through the approximation shelf with the ratio 1.5 promise.', svg: traced12c() },
        ] },
      { q: 'A doubling table receives 16 arrivals, doubling at sizes 1, 2, 4 and 8. Reconstruct the true bill, show the piggy bank covers it, and read the amortized cost.',
        solution: [
          'Sol. Seat every arrival for one coin: 16 coins of seating.',
          'Now, the doublings copy the whole shelf, copying 1, then 2, then 4, then 8 toys: 15 copied toys in all.',
          'So, the true bill is 16 + 15 = 31 coins for the 16 inserts.',
          'Now, charge each arrival 3 coins — one to seat, two to the jar: the jar collects 3 × 16 = 48 and never dips below zero, ending at 48 − 31 = 17.',
          'Hence the rare big bills ride on the many small charges, and the register reads amortized 3 per arrival — judge the structure by its average day, never by its worst single day.',
        ], answer: 'true bill 31; charge 3 × 16 = 48; jar ends at 17 — amortized 3' },
      { q: 'The stamp album needs stamps 1 to 6; four pages offer {1,2,3,4}, {3,4,5,6}, {5,6} and {1,2}. Trace greedy set cover, prove the pick count optimal HERE, and name the families that claim this problem.',
        solution: [
          'Sol. The greedy rule grabs the biggest page first: {1,2,3,4} covers four stamps.',
          'Now, stamps 5 and 6 remain, and the best leftover page is {3,4,5,6}, grabbing both at once.',
          'So, greedy set cover picks 2 of 4 sets, and no single page holds all six stamps — the largest page covers only 4 — so 2 is also the true optimum on this album.',
          'Hence the album closes in two pages: the greedy-with-proofs shelf owns the pick rule, the approximation shelf owns the promise family for unlucky albums, and this small album happens to keep both promises perfectly.',
        ], answer: 'set cover 2 of 4 — {1,2,3,4} then {3,4,5,6}; 2 is optimal here' },
      { q: 'A client asks for the LONGEST route that visits each depot exactly once, on a map that contains loops. Walk the two-fate archetype and give the craft\'s honest answer.',
        solution: [
          'Sol. Recognise the shape first: this is the longest simple path problem — one walk, no depot twice — the path pair\'s dark twin.',
          'Now, the graphs shelf\'s verdict is hard: longest simple path is NP-hard on graphs with loops, even with all weights equal, so no polynomial trick can be honestly promised.',
          'So, ask the sharpening question the archetype teaches: does the map have loops? Here yes — the DAG flip (swap min for max on a loop-free map) is off the table.',
          'Hence the craft refuses the doomed hunt, names the family aloud, and offers honest shelves instead: exhaustive search for tiny maps, or approximation-style nearness promises for big ones — naming the family is half the proof.',
        ], answer: 'with loops: NP-hard — refuse the polytime hunt; offer exhaustive or approximation honestly' },
    ] },
  ] },
]
}

let blocks13a: Block[]
{ // seat 13 part a (CS RUN 80 swarm)

/* ================================================================== */
/* 10.3 THE DOORSTEPS: LIMITS AND LEARNING — CS RUN 80, seat alg13,     */
/* part A. Born-ELI5 per protocol amendment 17 (COMMON_SPEC.md).        */
/* Every number below was computed by pin_check_alg10.py (section 10.3) */
/* BEFORE any prose was written. The pinned registers, asserted exactly */
/* in prose/tables/figures: 2^10 = 1024; 2^20 = 1,048,576;              */
/* 2^64 ~ 584.5 years (at one op/ns); 30 checks (10 x 3), that is       */
/* 10 clauses x 3 literals = 30 checks to verify one handed assignment; */
/* Cook-Levin 1971; Karp 1972 with 21 problems; the hand-off map reads  */
/* ToC the limits, ML the data-bearing cousins; the book closes at      */
/* 44 lessons over 10 chapters (34 + 7 + 3); the four poles are         */
/* CLRS theory, Skiena catalog craft, Sedgewick implementations and     */
/* the Grokking on-ramp. SVG law: sanctioned palette only, every svg    */
/* carries aria-label, Unicode superscripts only inside SVG text (no    */
/* caret anywhere in plain text), pill width computed from the label,   */
/* white text only on dark shapes.                                       */
/* ================================================================== */

/* A small pill whose width grows with its label (never a fixed box). */
function pill13a(x: number, y: number, label: string, fill: string, ink: string): string {
  const w = Math.round(label.length * 6.3 + 18)
  return `<rect x="${x}" y="${y}" width="${w}" height="21" rx="10.5" fill="${fill}"/><text x="${x + w / 2}" y="${y + 14.5}" font-size="11" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

/* Body figure 1 — the two-door library. Shelves behind, a reader mid-   */
/* aisle, and two doors at the far wall: LIMITS (red) and LEARNING       */
/* (violet). The closing picture the whole lesson walks toward.          */
function twoDoorsSvg(): string {
  const W = 640
  const H = 360
  const bookFills = ['#dbeafe', '#dcfce7', '#fef9c3', '#e2e8f0']
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a13a-red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#dc2626"/></marker><marker id="a13a-vio" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#7c3aed"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The last stop: a library with two doors at the far end</text>`
  /* the shelves behind you */
  out += `<text x="175" y="70" font-size="10.5" font-weight="700" text-anchor="middle" fill="#64748b">nine chapters behind you</text>`
  for (const ux of [40, 185]) {
    out += `<rect x="${ux}" y="80" width="130" height="210" rx="4" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>`
    let k = 0
    for (const ry of [92, 156, 220]) {
      for (let c = 0; c < 8; c++) {
        out += `<rect x="${ux + 10 + c * 14}" y="${ry}" width="11" height="40" rx="1.5" fill="${bookFills[(k + c) % 4]}" stroke="#94a3b8" stroke-width="0.8"/>`
      }
      out += `<rect x="${ux + 6}" y="${ry + 44}" width="118" height="4" fill="#cbd5e1"/>`
      k++
    }
  }
  /* the reader mid-aisle */
  out += `<circle cx="335" cy="248" r="9" fill="#334155"/>`
  out += `<line x1="335" y1="257" x2="335" y2="284" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>`
  out += `<line x1="335" y1="284" x2="326" y2="306" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>`
  out += `<line x1="335" y1="284" x2="344" y2="306" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>`
  out += `<rect x="342" y="262" width="14" height="10" rx="2" fill="#dcfce7" stroke="#047857" stroke-width="1.2"/>`
  out += `<text x="335" y="296" font-size="10" text-anchor="middle" fill="#64748b">you, carrying the map</text>`
  /* the floor */
  out += `<rect x="16" y="312" width="608" height="5" rx="2.5" fill="#cbd5e1"/>`
  /* route arrows to the two doors */
  out += `<line x1="356" y1="252" x2="420" y2="212" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#a13a-red)"/>`
  out += `<line x1="356" y1="256" x2="532" y2="212" stroke="#7c3aed" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#a13a-vio)"/>`
  /* door one: LIMITS */
  out += `<rect x="425" y="100" width="86" height="212" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>`
  out += `<rect x="427" y="74" width="82" height="24" rx="5" fill="#dc2626"/>`
  out += `<text x="468" y="91" font-size="12" font-weight="700" text-anchor="middle" fill="#ffffff">LIMITS</text>`
  out += `<text x="468" y="146" font-size="10" text-anchor="middle" fill="#dc2626">2¹⁰ = 1024</text>`
  out += `<text x="468" y="162" font-size="10" text-anchor="middle" fill="#dc2626">2²⁰ = 1,048,576</text>`
  out += `<text x="468" y="178" font-size="10" text-anchor="middle" fill="#dc2626">2⁶⁴ ~ 584.5</text>`
  out += `<text x="468" y="193" font-size="9.5" text-anchor="middle" fill="#dc2626">years at 1 op/ns</text>`
  out += `<text x="468" y="216" font-size="10" font-weight="700" text-anchor="middle" fill="#334155">30 checks</text>`
  out += `<text x="468" y="231" font-size="10" font-weight="700" text-anchor="middle" fill="#334155">(10 x 3)</text>`
  out += `<text x="468" y="252" font-size="9.5" font-weight="700" text-anchor="middle" fill="#dc2626">Cook-Levin 1971</text>`
  out += `<circle cx="437" cy="270" r="4" fill="#dc2626"/>`
  out += `<text x="468" y="336" font-size="10.5" font-weight="700" text-anchor="middle" fill="#dc2626">the limits door</text>`
  out += `<text x="468" y="350" font-size="10" text-anchor="middle" fill="#64748b">prices the doubling</text>`
  /* door two: LEARNING */
  out += `<rect x="540" y="100" width="86" height="212" rx="6" fill="#dbeafe" stroke="#7c3aed" stroke-width="2.5"/>`
  out += `<rect x="542" y="74" width="82" height="24" rx="5" fill="#7c3aed"/>`
  out += `<text x="583" y="91" font-size="11.5" font-weight="700" text-anchor="middle" fill="#ffffff">LEARNING</text>`
  out += `<text x="583" y="140" font-size="10" text-anchor="middle" fill="#7c3aed">fingerprints</text>`
  out += `<text x="583" y="156" font-size="10" text-anchor="middle" fill="#7c3aed">samplers</text>`
  out += `<text x="583" y="172" font-size="10" text-anchor="middle" fill="#7c3aed">nearness</text>`
  out += `<text x="583" y="196" font-size="9.5" text-anchor="middle" fill="#334155">named, not taught</text>`
  out += `<circle cx="552" cy="270" r="4" fill="#7c3aed"/>`
  out += `<text x="583" y="336" font-size="10.5" font-weight="700" text-anchor="middle" fill="#7c3aed">the learning door</text>`
  out += `<text x="583" y="350" font-size="10" text-anchor="middle" fill="#64748b">hands the cousins on</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A library scene. Two bookshelves labelled nine chapters behind you stand on the left, their spines in soft colours. A small reader walks down the aisle carrying a book. Two dashed arrows lead to two doors at the far wall. The left door, red-framed under a red sign reading LIMITS, lists the census 1024, 1,048,576 and 584.5 years, the thirty-check witness, and Cook-Levin 1971; the right door, violet-framed under a violet sign reading LEARNING, lists fingerprints, samplers and nearness. The red door prices the doubling; the violet door hands the cousins on.">${out}</svg>`
}

/* Body figure 2 — the exponential census on a digit ladder. Bar length  */
/* follows the number of digits, the only honest scale on which 1024 and */
/* a twenty-digit count share one picture. Clock notes ride each bar.    */
function censusLadder13(): string {
  const W = 640
  const H = 330
  const x0 = 150
  const unit = 450 / 20.5
  const rows = [
    { label: '2¹⁰ = 1024', lg: Math.log10(1024), fill: '#2563eb', note: 'a blink at 1 op/ns' },
    { label: '2²⁰ = 1,048,576', lg: Math.log10(1048576), fill: '#2563eb', note: 'about 1.05 ms at 1 op/ns' },
    { label: '2⁶⁴ (the full count)', lg: Math.log10(1.8446744e19), fill: '#dc2626', note: '584.5 years at 1 op/ns' },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The exponential census on a digit ladder</text>`
  const grid = [
    { lg: 4, t: '10⁴' },
    { lg: 8, t: '10⁸' },
    { lg: 12, t: '10¹²' },
    { lg: 16, t: '10¹⁶' },
    { lg: 20, t: '10²⁰' },
  ]
  grid.forEach((g) => {
    const x = (x0 + g.lg * unit).toFixed(1)
    out += `<line x1="${x}" y1="56" x2="${x}" y2="238" stroke="#e2e8f0" stroke-width="1"/>`
    out += `<text x="${x}" y="48" font-size="10" text-anchor="middle" fill="#94a3b8">${g.t}</text>`
  })
  rows.forEach((r, i) => {
    const y = 64 + i * 56
    const w = r.lg * unit
    out += `<text x="${x0 - 10}" y="${y + 15}" font-size="11" font-weight="700" text-anchor="end" fill="#334155">${r.label}</text>`
    out += `<rect x="${x0}" y="${y}" width="${w.toFixed(1)}" height="22" rx="5" fill="${r.fill}"/>`
    const digits = i === 0 ? '4 digits' : i === 1 ? '7 digits' : '20 digits'
    out += `<text x="${(x0 + w - 7).toFixed(1)}" y="${y + 15}" font-size="10.5" font-weight="700" text-anchor="end" fill="#ffffff">${digits}</text>`
    const ink = i === 2 ? '#dc2626' : '#64748b'
    const weight = i === 2 ? '700' : '400'
    out += `<text x="${x0}" y="${y + 38}" font-size="10.5" font-weight="${weight}" fill="${ink}">${r.note}</text>`
  })
  out += `<text x="${W / 2}" y="306" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">bar length is digit count — the only honest way to share one picture</text>`
  out += `<text x="${W / 2}" y="322" font-size="10.5" text-anchor="middle" fill="#64748b">ten more switches multiply any count by 1024, and the last bar buys five centuries of waiting</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Three horizontal bars on a digit ladder. Two to the tenth equals 1024, a bar of four digits, a blink at one operation per nanosecond. Two to the twentieth equals 1,048,576, seven digits, about 1.05 milliseconds on the same clock. Two to the sixty-fourth is the full twenty-digit count, drawn as the longest bar, with the pinned reading about 584.5 years at one operation per nanosecond. Bar length follows the number of digits, and ten more switches multiply any count by 1024.">${out}</svg>`
}

/* Body figure 3 — the 30-check verification flow. A handed setting of   */
/* ten switches walks ten clause rows of three ticks; the ledger closes  */
/* at 30 checks (10 x 3); the stamp lands. Finding never enters.         */
function verifyFlow13(): string {
  const W = 640
  const H = 340
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a13a-grey" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#334155"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The 30-check verification flow</text>`
  /* stage 1 — the handed attempt */
  out += `<rect x="24" y="70" width="170" height="190" rx="10" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>`
  out += `<text x="109" y="92" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">the handed attempt</text>`
  const settings = ['up', 'down', 'up', 'up', 'down', 'down', 'up', 'down', 'up', 'down']
  settings.forEach((s, i) => {
    const col = i % 2
    const row = Math.floor(i / 2)
    const x = 36 + col * 72
    const y = 102 + row * 24
    const up = s === 'up'
    out += `<rect x="${x}" y="${y}" width="62" height="18" rx="9" fill="${up ? '#dcfce7' : '#fee2e2'}"/>`
    out += `<text x="${x + 31}" y="${y + 13}" font-size="10" font-weight="700" text-anchor="middle" fill="${up ? '#047857' : '#dc2626'}">${s}</text>`
  })
  out += `<text x="109" y="248" font-size="10" text-anchor="middle" fill="#64748b">10 switches, set by hand</text>`
  out += `<line x1="198" y1="165" x2="232" y2="165" stroke="#334155" stroke-width="2" marker-end="url(#a13a-grey)"/>`
  /* stage 2 — the clause rows */
  out += `<rect x="236" y="70" width="200" height="190" rx="10" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>`
  out += `<text x="336" y="92" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">10 clauses, read in order</text>`
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 3; c++) {
      const cx = 274 + c * 34
      const cy = 110 + r * 14.5
      out += `<circle cx="${cx}" cy="${cy.toFixed(1)}" r="6" fill="#dcfce7" stroke="#059669" stroke-width="1.4"/>`
      out += `<path d="M${cx - 3} ${cy.toFixed(1)} L${cx - 0.5} ${(cy + 2.8).toFixed(1)} L${cx + 4} ${(cy - 3).toFixed(1)}" stroke="#059669" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    }
  }
  out += `<text x="336" y="250" font-size="10.5" text-anchor="middle" fill="#64748b">3 single-literal checks per clause</text>`
  out += `<line x1="440" y1="165" x2="474" y2="165" stroke="#334155" stroke-width="2" marker-end="url(#a13a-grey)"/>`
  /* stage 3 — the ledger */
  out += `<rect x="478" y="70" width="138" height="190" rx="10" fill="#fef9c3" stroke="#dc2626" stroke-width="2"/>`
  out += `<text x="547" y="92" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">the ledger</text>`
  out += `<text x="547" y="118" font-size="10.5" text-anchor="middle" fill="#334155">3 checks per clause</text>`
  out += `<text x="547" y="138" font-size="10.5" text-anchor="middle" fill="#334155">x 10 clauses</text>`
  out += `<line x1="492" y1="150" x2="602" y2="150" stroke="#94a3b8" stroke-width="1"/>`
  out += `<text x="547" y="176" font-size="17" font-weight="700" text-anchor="middle" fill="#dc2626">30 checks</text>`
  out += `<text x="547" y="196" font-size="11" text-anchor="middle" fill="#334155">(10 x 3)</text>`
  out += `<rect x="496" y="206" width="102" height="34" rx="8" fill="#dcfce7" stroke="#047857" stroke-width="2"/>`
  out += `<text x="547" y="228" font-size="12" font-weight="700" text-anchor="middle" fill="#047857">verified</text>`
  /* footer */
  out += `<text x="${W / 2}" y="300" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">finding would try 2¹⁰ = 1024 settings; checking spends 30 checks (10 x 3)</text>`
  out += `<text x="${W / 2}" y="320" font-size="10.5" text-anchor="middle" fill="#64748b">the checker never searches — it only ticks what it was handed</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A three-stage flow. First, a card holding ten handed switches, some set up and some set down. Second, ten clause rows of the formula, each carrying three ticked literal checks. Third, a ledger totalling three checks per clause across ten clauses: thirty checks, written ten times three, under a green verified stamp. The footer compares finding, which would try 1024 settings, with checking, which spends only thirty checks, and notes that the checker never searches.">${out}</svg>`
}

blocks13a = [
  { kind: 'para', text: 'Picture the biggest library you have ever seen. Walk past every shelf you have ever read. The lamps get quieter. The carpet gets older. And at the very back wall stand two doors, side by side. The left door is painted red and says LIMITS. The right door is painted violet and says LEARNING. This lesson is the last walk of the whole book, and the walk ends exactly here.' },
  { kind: 'para', text: 'Before the doors, sit with me on the steps. You already own two small keys. One key is a habit: count the cost before you trust the speed. The other key is a promise: every number you met in this book was computed before it was written. Today we turn both keys one last time. Then we hand them forward, knock on both doors, and read the map together.' },
  { kind: 'para', text: 'Here is the whole plan in five small sentences. The LIMITS door shows the exponential census one final time. It shows the checker spending its 30 checks (10 x 3). It names the two friends who proved the first hard doors in 1971 and 1972. The LEARNING door names the data-bearing cousins honestly and does not teach them. Then the book counts its own shelves — 44 lessons over 10 chapters (34 + 7 + 3) — folds up its map, and puts the map in your hands.' },
  { kind: 'heading', text: 'Two Doors at the Far End' },
  { kind: 'figure', caption: 'The two-door picture. The shelves behind you hold the nine chapters you already walked; the reader carries the map forward. The LIMITS door shows the census $2^{10}$ = 1024, $2^{20}$ = 1,048,576 and $2^{64}$ ~ 584.5 years beside the 30-check witness and the Cook-Levin 1971 plaque. The LEARNING door lists the data-bearing cousins: fingerprints, samplers, nearness.', svg: twoDoorsSvg() },
  { kind: 'para', text: 'The LIMITS door is a door with a price tag nailed to it. The tag reads: some puzzles double with every extra switch. Add a switch, and the work doubles. Add ten, and it multiplies by 1024. No clever shopper bargains that down by much. The door exists so you recognize the tag before you pay it.' },
  { kind: 'para', text: 'The LEARNING door is different. Nothing behind it is a trap. It is simply not this book. Some cousins of ours eat data instead of proofs. We will name them at the threshold, wave goodbye, and stay honest about who teaches them next. Naming is our job. Teaching is another shelf.' },
  { kind: 'terms', items: [
    { term: 'the exponential census', def: 'The counted family of doubling numbers: 2¹⁰ = 1024 settings at ten switches, 2²⁰ = 1,048,576 at twenty, and 2⁶⁴ ~ 584.5 years at one operation per nanosecond for the sixty-four-switch brute force.' },
    { term: 'the handed attempt', def: 'The claimed answer a checker receives — for a true-false puzzle, one setting for every switch. It promises nothing until it is checked.' },
    { term: 'verification', def: 'The cheap re-check of a handed attempt. Our witness prices it at 10 clauses x 3 literals = 30 checks — the gentle side of the LIMITS door.' },
    { term: 'the data-bearing cousins', def: 'Techniques whose power comes from the data they carry — fingerprints, random samples, nearness promises — the raw material Machine Learning eats for breakfast.' },
    { term: 'the hand-off map', def: 'The closing agreement of this book: ToC the limits, ML the data-bearing cousins. One sentence, two shelves.' },
    { term: 'a register', def: 'A number the prose may assert because the pin engine computed it first. An invented number is not a register; it is a guess in a costume.' },
  ] },
  { kind: 'heading', text: 'The Exponential Census, One Last Time' },
  { kind: 'para', text: 'Pick up the census where we first set it down. One true-false switch offers 2 settings. Two switches offer 4. Ten switches offer $2^{10}$. The engine writes it plainly: **2¹⁰ = 1024**. That is the whole engine of the limit — one doubling per switch, patiently compounded.' },
  { kind: 'para', text: 'Twenty switches: **2²⁰ = 1,048,576**. Thirty: 1,073,741,824. The digits pile up like unwashed dishes. By sixty-four switches the count is 18,446,744,073,709,551,616 — twenty digits long, more than the seconds that have ticked since the universe began. The ladder never rests, and it never apologizes.' },
  { kind: 'equation', latex: '2^{10} = 1024, \\qquad 2^{20} = 1{,}048{,}576, \\qquad 2^{64} = 18{,}446{,}744{,}073{,}709{,}551{,}616', note: 'The exponential census at three stops on the ladder — ten switches, twenty switches, sixty-four switches. Every digit of the last count is exact.' },
  { kind: 'figure', caption: 'The census drawn on a digit ladder. Each bar grows by the number of digits the count carries, which is the only honest way to let 1024 and a twenty-digit number share one picture. The last bar carries its clock reading: $2^{64}$ ~ 584.5 years at 1 op/ns.', svg: censusLadder13() },
  { kind: 'para', text: 'Now hang a clock under the census. Our friendly machine performs one operation per nanosecond — one billion tiny steps every second. A brute-force run of $2^{64}$ operations then waits **2⁶⁴ ~ 584.5 years at 1 op/ns**. Not days. Not months. More than five centuries, for a puzzle small enough to write on a card.' },
  { kind: 'derivation', title: 'From $2^{64}$ operations to 584.5 years', statement: 'Our machine performs one operation per nanosecond. How long does a brute-force run of $2^{64}$ operations wait? Walk the units down, one ladder at a time.', steps: [
    { label: 'Count the operations', formula: '2^{64} = 18{,}446{,}744{,}073{,}709{,}551{,}616', explanation: 'The engine writes the full count first, all twenty digits, with no rounding anywhere.' },
    { label: 'Nanoseconds into seconds', formula: '\\frac{2^{64}}{10^{9}} \\approx 1.8447 \\times 10^{10}\\ \\text{seconds}', explanation: 'Now, one second holds one billion nanoseconds, so one billion operations fill one second, and about 18.4 billion seconds remain.' },
    { label: 'Seconds into days', formula: '\\frac{1.8447 \\times 10^{10}}{86{,}400} \\approx 213{,}504\\ \\text{days}', explanation: 'So, one day holds 86,400 seconds, and the pile becomes about 213,504 days.' },
    { label: 'Days into years', formula: '\\frac{213{,}504}{365.25} \\approx 584.5\\ \\text{years}', explanation: 'Hence a year carries 365.25 days on average, and one more division lands the reading.' },
  ], result: 'A brute-force run of 2⁶⁴ operations waits 2⁶⁴ ~ 584.5 years at 1 op/ns — the pinned reading of the LIMITS door.' },
  { kind: 'para', text: 'Feel what the reading means. Sixty-four switches is a tiny puzzle. You could draw all sixty-four switches on one playing card. The doubling turned a card-sized puzzle into a five-century wait. That is why the door exists: so the price is read before the climb begins.' },
  { kind: 'callout', tone: 'insight', title: 'Why repeat the census on the last day', text: 'Because every trick you learned in chapters two to nine was quietly fighting this census. Recurrences tamed the doubling. Hashing spread the crowd out. Dynamic programming paid storage to buy time. Greedy bought speed with a proof. The census is the opponent the whole book trained against, and today you meet it once more — not as a scare, as a settled score. In five-year-old words: you have already learned every polite way to say no to a very big number.' },
  { kind: 'heading', text: 'The Checker and Its Thirty Ticks' },
  { kind: 'para', text: 'The gentle half of the LIMITS door is a checker. Hand the checker a finished attempt — one setting for every switch. The checker does not hunt for an answer. It only inspects the one it was handed. This inspecting job is called verification, and it is the friendliest job in the whole theory.' },
  { kind: 'para', text: 'Our witness puzzle is a formula with 10 clauses, and each clause is a little or-group of 3 literals. A literal is a switch or its negation — this switch is up, or this switch is down. To verify a handed setting, the checker reads each literal and asks one tiny question: does this literal come out true under the handed setting?' },
  { kind: 'para', text: 'Now count the tiny questions. Each clause holds 3 literals, so one clause costs 3 checks. Ten clauses wait in line. The bill reads **10 clauses x 3 literals = 30 checks**. That is the pinned witness of this door: verification is a two-digit job even when finding is a four-digit one.' },
  { kind: 'equation', latex: 'T_{\\text{verify}} = (\\text{clauses}) \\times (\\text{literals per clause}) = 10 \\times 3 = 30', note: 'The verification ledger — 10 clauses x 3 literals = 30 checks, one look-up per literal, and not one search anywhere.' },
  { kind: 'figure', caption: 'The 30-check verification flow. A handed setting of ten switches walks ten clause rows; each row spends three single-literal checks; the ledger closes at 30 checks (10 x 3) and the stamp lands. The footer keeps the two jobs apart: finding would face $2^{10}$ = 1024 settings, checking spends only thirty ticks.', svg: verifyFlow13() },
  { kind: 'callout', tone: 'definition', title: 'Verifying a 3-CNF assignment', text: 'An assignment of the switches is said to verify against a 3-CNF formula if every clause contains at least one literal that is true under the assignment, confirmed by checking each literal exactly once. In five-year-old words: every little or-group must hold at least one happy member. Tick the three members of each group; if any tick lights up, the group passes. Ten groups, three ticks each, thirty ticks in all.' },
  { kind: 'example', title: 'One full pass over the witness formula', steps: [
    'Sol. Take the witness formula with 10 clauses of 3 literals each, and a handed setting for its 10 switches.',
    'Now, verify clause by clause: each clause costs one look-up per literal, so each row costs 3 checks.',
    'So, the running tally climbs in threes: 3, 6, 9, and up the ten rows it goes.',
    'Now, the last row closes the ledger at $10 \\times 3 = 30$ checks, and every clause has found its happy member.',
    'Hence one verification pass costs 30 checks (10 x 3) — the pinned gentle side of the LIMITS door.',
  ], answer: '30 checks (10 x 3) to verify one handed assignment' },
  { kind: 'callout', tone: 'theorem', title: 'The gentle-side theorem', text: 'Every answer that can be checked quickly can also be found slowly: walk all $2^{10} = 1024$ settings and verify each one at 10 clauses x 3 literals = 30 checks. The finder\'s bill is the search space times the checking bill — slow, correct, and always available. In five-year-old words: there is always a sure way that just tries everything and ticks it. Whether some dramatically faster sure way exists for every such puzzle is the open question the Theory of Computation now owns.' },
  { kind: 'callout', tone: 'warn', title: 'Checking is not finding', text: 'Two numbers share this doorstep and they must never swap seats. Finding from scratch would try all 2¹⁰ = 1024 settings. Checking a handed setting costs 30 checks (10 x 3). If a question asks what verification costs, the answer is 30. If it asks what brute force faces, the answer is 1024. Mixing the two is the classic slip this door was built to catch.' },
  { kind: 'para', text: 'Who first proved that such doors must exist — that some puzzles are hard to find yet easy to check? Two names sit on a small bronze plaque beside the LIMITS door. Read it slowly, because the dates are pinned and the pins hold up the whole frontier.' },
  { kind: 'callout', tone: 'historical', title: 'The bronze plaque: Cook, Levin, Karp', text: 'In 1971, Stephen Cook proved that satisfiability is NP-complete — the first problem shown to be as hard as every checkable problem at once. Leonid Levin, working independently that same year, reached the same doorstep from the other side of the world; together the result is remembered as Cook-Levin 1971. In 1972, Richard Karp published his famous list: 21 everyday-looking problems — clique, knapsack and set cover among them — all carried to the same doorstep by the same proof trick, walked from problem to problem. The plaque reads Cook-Levin 1971; Karp 1972 with 21 problems. Two pins, one doorway.' },
  { kind: 'para', text: 'Notice what the plaque does not say. It does not say fast finding is impossible. Nobody has ever proved that. It says something stranger and stronger: if you promise a fast finder for any one of these problems, you have promised it for all of them. That promise is the biggest open question in computer science. From here it belongs to the Theory of Computation — the next course on your shelf — and this book hands it over with a bow.' },
]
}

let blocks13b: Block[]
{ // seat 13 part b (CS RUN 80 swarm)

/* ================================================================== */
/* 10.3 THE DOORSTEPS: LIMITS AND LEARNING — CS RUN 80, seat alg13,     */
/* part B. The hand-off map (ToC the limits, ML the data-bearing        */
/* cousins), the learning door with its data-bearing cousins named not  */
/* taught, the book's closing arithmetic 44 lessons over 10 chapters    */
/* (34 + 7 + 3), the four poles (CLRS theory, Skiena catalog craft,     */
/* Sedgewick implementations, the Grokking on-ramp), the promise kept   */
/* (every register engine-pinned before its prose, per pin_check_alg10  */
/* .py: 2^10 = 1024; 2^20 = 1,048,576; 2^64 ~ 584.5 years; 30 checks    */
/* (10 x 3); Cook-Levin 1971; Karp 1972 with 21 problems), the 5x5 quiz */
/* pinned to the key [0,3,0,1,4], and the formula cards. SVG law as in  */
/* part A: sanctioned palette, aria-label on every svg, Unicode         */
/* superscripts only inside SVG text, no caret in plain text.           */
/* ================================================================== */

/* A small pill whose width grows with its label (never a fixed box). */
function pill13b(x: number, y: number, label: string, fill: string, ink: string): string {
  const w = Math.round(label.length * 6.3 + 18)
  return `<rect x="${x}" y="${y}" width="${w}" height="21" rx="10.5" fill="${fill}"/><text x="${x + w / 2}" y="${y + 14.5}" font-size="11" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

/* Body figure 4 — the hand-off map. One parcel station in the middle,   */
/* two shelves at the sides: the limits go to ToC, the data-bearing      */
/* cousins go to ML. Both short pills carry the pinned map tokens.       */
function handOffMapSvg(): string {
  const W = 640
  const H = 360
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a13b-red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#dc2626"/></marker><marker id="a13b-vio" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#7c3aed"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The hand-off map: which shelf takes which parcel</text>`
  /* left shelf — ToC */
  out += `<rect x="24" y="64" width="190" height="120" rx="10" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>`
  out += `<rect x="32" y="72" width="174" height="22" rx="5" fill="#dc2626"/>`
  out += `<text x="119" y="87" font-size="9.5" font-weight="700" text-anchor="middle" fill="#ffffff">ToC — Theory of Computation</text>`
  out += `<text x="34" y="112" font-size="10" fill="#334155">the proof theory from here</text>`
  out += `<text x="34" y="129" font-size="10" fill="#334155">hardness proofs and reductions</text>`
  out += `<text x="34" y="146" font-size="10" fill="#334155">complexity classes</text>`
  out += `<text x="34" y="163" font-size="10" fill="#334155">the P versus NP question</text>`
  out += pill13b(30, 194, 'ToC the limits', '#fee2e2', '#dc2626')
  /* right shelf — ML */
  out += `<rect x="426" y="64" width="190" height="120" rx="10" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/>`
  out += `<rect x="434" y="72" width="174" height="22" rx="5" fill="#7c3aed"/>`
  out += `<text x="521" y="87" font-size="9.5" font-weight="700" text-anchor="middle" fill="#ffffff">ML — Machine Learning</text>`
  out += `<text x="436" y="112" font-size="10" fill="#334155">hashing's fingerprinting</text>`
  out += `<text x="436" y="129" font-size="10" fill="#334155">the randomized samplers</text>`
  out += `<text x="436" y="146" font-size="10" fill="#334155">the approximation's</text>`
  out += `<text x="436" y="163" font-size="10" fill="#334155">nearness promises</text>`
  out += pill13b(430, 194, 'ML the data-bearing cousins', '#dbeafe', '#7c3aed')
  /* the parcel station in the middle */
  out += `<rect x="245" y="150" width="150" height="64" rx="10" fill="#1e293b"/>`
  out += `<text x="320" y="178" font-size="11.5" font-weight="700" text-anchor="middle" fill="#ffffff">the algorithm map</text>`
  out += `<text x="320" y="196" font-size="10" text-anchor="middle" fill="#94a3b8">this book, chapters 1-10</text>`
  out += `<line x1="245" y1="182" x2="218" y2="150" stroke="#dc2626" stroke-width="2.2" marker-end="url(#a13b-red)"/>`
  out += `<line x1="395" y1="182" x2="422" y2="150" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#a13b-vio)"/>`
  /* footer */
  out += `<text x="${W / 2}" y="252" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">named here, taught there — no parcel is taught twice</text>`
  out += `<text x="${W / 2}" y="272" font-size="10.5" text-anchor="middle" fill="#64748b">ToC owns the proof theory from here; ML takes the data-bearing cousins</text>`
  out += pill13b(261, 290, 'the hand-off map', '#dcfce7', '#047857')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A map with one parcel station and two shelves. The centre box is the algorithm map, this book, chapters one to ten. An arrow runs left to a shelf headed ToC, Theory of Computation, which takes the proof theory from here, hardness proofs and reductions, complexity classes, and the P versus NP question; its pill reads ToC the limits. An arrow runs right to a shelf headed ML, Machine Learning, which takes hashing fingerprints, the randomized samplers, and the approximation nearness promises; its pill reads ML the data-bearing cousins. The footer reads: named here, taught there, no parcel is taught twice.">${out}</svg>`
}

/* Body figure 5 — the book's own census. Ten chapter spines with their  */
/* true lesson counts (6, then 4 x 7, then 7 and 3), brackets summing    */
/* 34 + 7 + 3, the 44-lesson card, and the four poles under the beam.    */
function bookCensusSvg(): string {
  const W = 640
  const H = 380
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The book's own census: 44 lessons over 10 chapters (34 + 7 + 3)</text>`
  /* the shelf board */
  out += `<rect x="20" y="200" width="600" height="8" rx="3" fill="#cbd5e1"/>`
  /* chapter 1 */
  out += `<rect x="40" y="56" width="34" height="144" rx="3" fill="#dbeafe" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<text x="57" y="48" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">6</text>`
  out += `<text x="57" y="192" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">1</text>`
  /* chapters 2-8 */
  for (let i = 0; i < 7; i++) {
    const x = 84 + i * 34
    out += `<rect x="${x}" y="92" width="30" height="108" rx="3" fill="${i % 2 === 0 ? '#e2e8f0' : '#dbeafe'}" stroke="#94a3b8" stroke-width="1.5"/>`
    out += `<text x="${x + 15}" y="84" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">4</text>`
    out += `<text x="${x + 15}" y="192" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">${i + 2}</text>`
  }
  /* chapter 9 */
  out += `<rect x="326" y="44" width="40" height="156" rx="3" fill="#2563eb" stroke="#1e293b" stroke-width="1.5"/>`
  out += `<text x="346" y="36" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">7</text>`
  out += `<text x="346" y="192" font-size="11" font-weight="700" text-anchor="middle" fill="#ffffff">9</text>`
  /* chapter 10 */
  out += `<rect x="372" y="104" width="40" height="96" rx="3" fill="#7c3aed" stroke="#1e293b" stroke-width="1.5"/>`
  out += `<text x="392" y="96" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">3</text>`
  out += `<text x="392" y="192" font-size="11" font-weight="700" text-anchor="middle" fill="#ffffff">10</text>`
  /* brackets under the shelf */
  out += `<path d="M40,214 L40,224 L318,224 L318,214" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<text x="179" y="242" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">chapters 1-8: 34 lessons together</text>`
  out += `<path d="M326,214 L326,224 L366,224 L366,214" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<text x="343" y="242" font-size="10.5" text-anchor="middle" fill="#334155">ch 9: 7</text>`
  out += `<path d="M372,214 L372,224 L412,224 L412,214" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<text x="397" y="242" font-size="10.5" text-anchor="middle" fill="#334155">ch 10: 3</text>`
  /* the total card */
  out += `<rect x="440" y="70" width="180" height="100" rx="10" fill="#dcfce7" stroke="#047857" stroke-width="2"/>`
  out += `<text x="530" y="104" font-size="24" font-weight="700" text-anchor="middle" fill="#047857">44</text>`
  out += `<text x="530" y="124" font-size="11" text-anchor="middle" fill="#1e293b">lessons over</text>`
  out += `<text x="530" y="140" font-size="11" text-anchor="middle" fill="#1e293b">10 chapters</text>`
  out += `<text x="530" y="158" font-size="11.5" font-weight="700" text-anchor="middle" fill="#047857">34 + 7 + 3</text>`
  /* the four poles under the beam */
  out += `<text x="320" y="266" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">the four poles, kept whole</text>`
  out += `<rect x="20" y="272" width="600" height="8" rx="3" fill="#334155"/>`
  const poles = [
    { x: 30, name: 'CLRS theory', sub: 'definitions + proofs', fill: '#dbeafe', stroke: '#2563eb', ink: '#1e293b' },
    { x: 182, name: 'Skiena catalog craft', sub: 'recognize the family', fill: '#dcfce7', stroke: '#047857', ink: '#047857' },
    { x: 334, name: 'Sedgewick implementations', sub: 'running code, honest', fill: '#fef9c3', stroke: '#94a3b8', ink: '#334155' },
    { x: 486, name: 'Grokking on-ramp', sub: 'pictures before symbols', fill: '#fee2e2', stroke: '#dc2626', ink: '#dc2626' },
  ]
  poles.forEach((p) => {
    out += `<rect x="${p.x}" y="280" width="142" height="72" rx="6" fill="${p.fill}" stroke="${p.stroke}" stroke-width="1.5"/>`
    out += `<text x="${p.x + 71}" y="312" font-size="10" font-weight="700" text-anchor="middle" fill="${p.ink}">${p.name}</text>`
    out += `<text x="${p.x + 71}" y="330" font-size="9.5" text-anchor="middle" fill="#64748b">${p.sub}</text>`
  })
  out += `<rect x="20" y="352" width="600" height="6" rx="3" fill="#cbd5e1"/>`
  out += `<text x="320" y="374" font-size="10.5" text-anchor="middle" fill="#64748b">four poles hold one shelf — drop one and the census sags</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A shelf of ten chapter spines. Chapter one carries six lessons, chapters two to eight carry four each, thirty-four in all; chapter nine carries seven; chapter ten carries three. A green card totals it: 44 lessons over 10 chapters, written 34 + 7 + 3. Below the shelf, a beam rests on four pillars labelled CLRS theory, Skiena catalog craft, Sedgewick implementations, and Grokking on-ramp.">${out}</svg>`
}

/* Body figure 6 — the promise kept: the pin-before-prose loop. Engine    */
/* counts, register pinned, prose asserts, verifier greps, round again.   */
function pinPromiseSvg(): string {
  const W = 640
  const H = 320
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a13b-grey" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#64748b"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The promise kept: every register engine-pinned before its prose</text>`
  /* clockwise loop arrows first, then nodes on top */
  out += `<line x1="392" y1="62" x2="516" y2="144" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#a13b-grey)"/>`
  out += `<line x1="516" y1="196" x2="392" y2="250" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#a13b-grey)"/>`
  out += `<line x1="248" y1="275" x2="124" y2="196" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#a13b-grey)"/>`
  out += `<line x1="124" y1="144" x2="248" y2="66" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#a13b-grey)"/>`
  out += `<rect x="250" y="42" width="140" height="46" rx="10" fill="#2563eb"/>`
  out += `<text x="320" y="70" font-size="11.5" font-weight="700" text-anchor="middle" fill="#ffffff">the engine counts</text>`
  out += `<rect x="470" y="147" width="150" height="46" rx="10" fill="#047857"/>`
  out += `<text x="545" y="175" font-size="11" font-weight="700" text-anchor="middle" fill="#ffffff">the register is pinned</text>`
  out += `<rect x="250" y="252" width="140" height="46" rx="10" fill="#7c3aed"/>`
  out += `<text x="320" y="273" font-size="11.5" font-weight="700" text-anchor="middle" fill="#ffffff">the prose asserts</text>`
  out += `<text x="320" y="289" font-size="9.5" text-anchor="middle" fill="#ffffff">only pinned numbers</text>`
  out += `<rect x="20" y="147" width="150" height="46" rx="10" fill="#dc2626"/>`
  out += `<text x="95" y="175" font-size="11.5" font-weight="700" text-anchor="middle" fill="#ffffff">the verifier greps</text>`
  out += `<text x="95" y="191" font-size="9.5" text-anchor="middle" fill="#ffffff">the pinned token</text>`
  out += `<text x="320" y="162" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">the promise kept</text>`
  out += `<text x="320" y="182" font-size="10.5" text-anchor="middle" fill="#64748b">count first, write second</text>`
  /* pinned token examples floating at the corners */
  out += `<text x="95" y="40" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">30 checks (10 x 3)</text>`
  out += `<text x="545" y="40" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">2¹⁰ = 1024</text>`
  out += `<text x="95" y="310" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">Cook-Levin 1971</text>`
  out += `<text x="545" y="310" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">44 lessons</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A four-node loop drawn clockwise with dashed arrows. The engine counts, the register is pinned, the prose asserts only pinned numbers, the verifier greps the pinned token, and the loop returns to the engine. In the centre: the promise kept, count first, write second. Four example tokens float at the corners: thirty checks, 1024, Cook-Levin 1971, and 44 lessons.">${out}</svg>`
}

blocks13b = [
  { kind: 'heading', text: 'The Hand-Off Map' },
  { kind: 'para', text: 'Every library keeps a forwarding ledger: which shelf takes which topic when one book ends. Ours fits in one sentence. **Theory of Computation owns the proof theory from here. Machine Learning takes the data-bearing cousins.** We even drew it as a map, because maps outlive goodbyes.' },
  { kind: 'para', text: 'The short form of the map reads **ToC the limits, ML the data-bearing cousins**. ToC is the nickname for the Theory of Computation — the subject that owns automata, computability, complexity classes and reductions. ML is the nickname for Machine Learning — the subject that owns programs which improve from data. Both shelves hold real books for another day. Today we only label the parcels.' },
  { kind: 'figure', caption: "The hand-off map. The left shelf receives the limits: the proof theory from here, hardness proofs and reductions, complexity classes, and the P versus NP question — its pill reads ToC the limits. The right shelf receives the data-bearing cousins: hashing's fingerprinting, the randomized samplers, the approximation's nearness promises — its pill reads ML the data-bearing cousins. Named here; taught there.", svg: handOffMapSvg() },
  { kind: 'table', caption: 'The forwarding ledger, parcel by parcel. The first three parcels are limits-side; the last three carry their power in data.', head: ['the parcel', 'the shelf that takes it', 'why it lands there'], rows: [
    ['the proof theory (hardness, reductions, classes)', 'Theory of Computation', 'the limits need proofs, not just prices'],
    ['the exponential census', 'Theory of Computation', 'doubling is the floor the proofs stand on'],
    ['the P versus NP question', 'Theory of Computation', 'the open question belongs with the proof keepers'],
    ["hashing's fingerprinting", 'Machine Learning', 'a fingerprint of a long input is a feature in training clothes'],
    ['the randomized samplers', 'Machine Learning', 'drawing fair samples is how learning meets a wide world'],
    ["the approximation's nearness promises", 'Machine Learning', 'a proved nearness is the guarantee a learned model aspires to'],
  ] },
  { kind: 'para', text: 'Three parcels cross the left threshold, and honesty asks us to name them without teaching them. *Diagonalization* builds an object that differs from every object on a listed page. *Complexity classes* sort problems into clubs beyond P and NP — clubs for little memory, for random bits, for counting. *Reductions* carry hardness from one problem to the next, exactly the walk Karp made in 1972 across his 21 problems. We name them; we do not open them. They are the next course, not this one.' },
  { kind: 'heading', text: 'The Learning Door and Its Cousins' },
  { kind: 'para', text: 'Now the violet door. Machine Learning is the craft of programs that get better as they see more data. This book does not teach that craft — whole shelves elsewhere in the library own it. But three of our cousins carry data the way bees carry pollen, and it would be dishonest to walk past without naming them.' },
  { kind: 'para', text: "The first cousin is **hashing's fingerprinting**. A rolling fingerprint boils a long string into a short stamp that almost never lies, the way our string-matching lesson slid a hash window across a text. A Bloom filter boils a whole set into a row of bits, as the randomized chapter built it. Learning systems eat exactly this: short, faithful stamps of long, messy inputs." },
  { kind: 'para', text: 'The second cousin is **the randomized sampler**. When counting exactly is hopeless, draw fair random items and measure the draw — the birthday surprise, the quicksort pivot, the expected-time sketches. Learning does the same dance: sample the world, train on the sample, trust the estimate. Our birthday arithmetic was the first rung of that ladder.' },
  { kind: 'para', text: "The third cousin is **the approximation's nearness promise**. When the best answer cannot be found in this lifetime, ship a good answer with a proved distance from best — the double-tree tour within 1.5 of optimal, the vertex cover at most twice too big. Learning pipelines keep the same habit: report the answer with a promise beside it." },
  { kind: 'callout', tone: 'definition', title: 'Data-bearing cousin', text: 'A technique is said to be a data-bearing cousin if its power on new problems comes chiefly from the data it carries — a fingerprint of the input, a drawn sample, a measured nearness — rather than from a closed-form recipe. In five-year-old words: some helpers do not finish the puzzle for you. They hand you a tidy snack made from the puzzle, and somebody else learns from the snack.' },
  { kind: 'callout', tone: 'warn', title: 'Named is not taught', text: 'One honest line before the violet door closes. Naming a cousin is not teaching it. No training loops, no loss functions, no models live in this book. If you leave claiming you learned Machine Learning here, the door has been misread. You learned where Machine Learning grabs its groceries — which is a true, small, useful thing to know, and it is all this book promises.' },
  { kind: 'terms', items: [
    { term: 'fingerprint', def: 'A short stamp computed from a long input, built to differ whenever the inputs differ — the rolling hash of the string-matching lesson and the Bloom filter of the randomized lesson are this book\'s exhibits.' },
    { term: 'sampler', def: 'A procedure that draws fair random items and estimates the whole from the drawing — the engine behind expected-time pivots and the birthday surprise.' },
    { term: 'nearness promise', def: 'A proved distance from the best answer, shipped beside a good answer — the approximation family\'s signature move, as in the double-tree tour within 1.5 of optimal.' },
    { term: 'feature', def: 'Machine Learning\'s name for a fingerprint it plans to eat: one measured property of one example, small enough to store and useful enough to learn from.' },
    { term: 'generalization', def: 'Machine Learning\'s goal — doing well on data never seen. The question begins the moment our map ends.' },
    { term: 'diagonalization', def: 'The ToC-side trick of building an object that differs from every object on a listed page — named at the door, taught in the next course.' },
  ] },
  { kind: 'heading', text: 'The Book Closes: 44 Lessons over 10 Chapters' },
  { kind: 'para', text: 'Turn the census inward, one last time, onto the book itself. The book closes at **44 lessons over 10 chapters (34 + 7 + 3)**. Thirty-four lessons built the engines: the idea, the analysis, the divide-and-conquer, the sorting, the searching, the graphs, the dynamic programming, the greedy proof duty. Seven lessons walked the frontier of chapter nine. Three lessons — this one the last — close chapter ten and the whole story.' },
  { kind: 'para', text: 'The sum is small enough to check by hand. $34 + 7 = 41$, and $41 + 3 = 44$. Before chapter ten landed, the registry read 41 lessons over 9 chapters. The final chapter adds exactly 3 — the map with costs, the catalog craft, and these doorsteps. Nothing else moved.' },
  { kind: 'figure', caption: "The book's own census on one shelf. Chapter one stacks 6 lessons, chapters two to eight stack 4 each — 34 together; chapter nine adds 7 frontier lessons; chapter ten closes the cover with 3. The card reads 44 lessons over 10 chapters (34 + 7 + 3), and the whole shelf rests on the four poles.", svg: bookCensusSvg() },
  { kind: 'para', text: 'Under the shelf stand **the four poles** — and they never wobbled once in ten chapters. CLRS theory gave the definitions, the theorems and the proof discipline. Skiena catalog craft gave the war stories and the reading discipline: recognize the family before you reach for a tool. Sedgewick implementations gave running code and engineering honesty. The Grokking on-ramp gave pictures before symbols, so a five-year-old could walk in the front door. Keep all four poles whole and the map stays a map.' },
  { kind: 'table', caption: 'The four-pole arc, pole by pole. Each pole lent the book a different strength, and each appears in every lesson, not just its favourite chapters.', head: ['the pole', 'what it lent this book', 'where you met it'], rows: [
    ['CLRS theory', 'definitions, theorems, proof discipline', 'every definition and theorem box'],
    ['Skiena catalog craft', 'recognize the family first, then reach', 'the catalog craft of chapter ten'],
    ['Sedgewick implementations', 'running code and engineering honesty', 'the algorithm blocks of every lesson'],
    ['the Grokking on-ramp', 'pictures before symbols, always', 'the home-first opening of every lesson'],
  ] },
  { kind: 'callout', tone: 'insight', title: 'A map, not a maze', text: 'Ask what kind of thing this field is, and the four poles answer together: a theory, a catalog, a workshop, and a doorway. Drop any one pole and the shelf sags. Theory without a catalog cannot recognize. A catalog without code cannot run. Code without pictures cannot welcome. This book kept all four standing from the first page to the last — and so should you, in every course you take next.' },
  { kind: 'heading', text: 'The Promise This Book Kept' },
  { kind: 'para', text: 'One promise ran under every chapter, quiet as a floorboard: **every register engine-pinned before its prose**. The pin engine computed each number first — the 1024, the 1,048,576, the 584.5 years, the 30 checks (10 x 3), the 44. Only then did the prose assert them. You never met an invented number in this book. That is rare, and it was on purpose.' },
  { kind: 'figure', caption: 'The promise, drawn as a loop. The engine counts first; the register is pinned as a token; the prose asserts only what was pinned; the verifier greps the token and complains at any drift. Round the loop goes — ten chapters wide, from $2^{10}$ = 1024 all the way to 44 lessons.', svg: pinPromiseSvg() },
  { kind: 'para', text: 'Why should you care about a publishing habit? Because a textbook that invents numbers is a treasure map with fake rivers. Because you will write reports, and the same law will serve you: count first, then claim. The loop in the figure is small enough to carry in your head — the engine counts, the register is pinned, the prose asserts, the verifier greps.' },
  { kind: 'list', items: [
    'Price every new problem you meet: count its switches, its census, its checking bill.',
    'Recite the hand-off when a topic leaves you: ToC the limits, ML the data-bearing cousins.',
    'Recompute before you repeat: $2^{10}$ = 1024, $2^{20}$ = 1,048,576, and 584.5 years are three taps away.',
    'Keep the four poles on your shelf: a theory, a catalog, a workshop, and a doorway.',
    'Write pin-before-prose into your own notes: count first, pin it, claim it, check it.',
  ] },
  { kind: 'callout', tone: 'exam', title: 'Exam map (honest)', text: 'In GATE-style computer-science papers this doorstep appears as numericals and MCQs: compute $2^{10}$ = 1024 and $2^{20}$ = 1,048,576 settings; convert a $2^{64}$-operation brute force at one operation per nanosecond into about 584.5 years; total a verification bill of 10 clauses x 3 literals = 30 checks; recall Cook-Levin 1971 and Karp 1972 with 21 problems; state P versus NP as the open question; and read a hand-off question as a sorting exercise between proof-side and data-side topics. This is an exam-style map written for practice — not a claim about any real past paper.' },
  { kind: 'quiz', title: 'Doorsteps quiz', items: [
    { q: 'Ten true-false switches carve how many settings?', options: [
      '2¹⁰ = 1024',
      '2²⁰ = 1,048,576',
      '30 checks (10 x 3)',
      '584.5 years',
      '44 lessons',
    ], answer: 0, explain: 'Every switch doubles the count, so ten switches give $2^{10}$ = 1024 — the pinned head of the census. Option two is the twenty-switch register 1,048,576, one full ladder rung higher. Option three is the verification bill, a cost rather than a count of settings. Option four is the clock reading for the sixty-four-switch brute force, and option five is the book\'s own closing count — all true registers, all answering different questions.' },
    { q: 'One verification pass over a 10-clause formula with 3 literals per clause spends how many single-literal checks?', options: [
      '10 checks',
      '1024 checks',
      '3 checks',
      '30 checks',
      '1,048,576 checks',
    ], answer: 3, explain: 'The ledger is clauses times literals per clause: 10 clauses x 3 literals = 30 checks, the pinned 30 checks (10 x 3). Option one counts only the clauses, option three prices a single clause, option two is the ten-switch search space that finding would face, and option five is the twenty-switch census — a real number, but from a different ladder.' },
    { q: 'Which pair of history pins is exactly right?', options: [
      'Cook and Levin in 1971; Karp in 1972 with 21 problems',
      'Cook and Levin in 1972; Karp in 1971 with 21 problems',
      'Cook and Levin in 1971; Karp in 1972 with 30 problems',
      'Cook and Levin in 1970; Karp in 1973 with 21 problems',
      'Cook alone in 1972; Levin and Karp together in 1971 with 30 problems',
    ], answer: 0, explain: 'The pinned plaque reads Cook-Levin 1971 for the first NP-completeness proof and Karp 1972 with 21 problems for the walk that spread it. Option two swaps the two years, option three inflates the list with the 30-check register, option four shifts both dates, and option five reshuffles the names while borrowing the wrong count. The honest dates are 1971 and 1972, and the honest list is 21.' },
    { q: 'In the hand-off map, which parcel goes to which new owner?', options: [
      'The proof theory goes to Machine Learning',
      'The data-bearing cousins go to Machine Learning',
      'The exponential census goes to Machine Learning',
      'The P versus NP question goes to Machine Learning',
      'Nothing leaves this book; the map keeps every topic forever',
    ], answer: 1, explain: 'The map reads ToC the limits, ML the data-bearing cousins: fingerprints, samplers and nearness promises cross to Machine Learning, while the census, the proof theory and the open question stay with the Theory of Computation. Options one, three and four ship limits-side parcels to the violet shelf, and option five denies the hand-off that gives this lesson its name.' },
    { q: 'The book closes with how many lessons across how many chapters?', options: [
      '34 lessons over 3 chapters',
      '7 lessons over 10 chapters',
      '44 chapters over 10 lessons',
      '41 lessons over 10 chapters',
      '44 lessons over 10 chapters (34 + 7 + 3)',
    ], answer: 4, explain: 'The engine pins the closing arithmetic: the book closes at 44 lessons over 10 chapters (34 + 7 + 3) — chapters one to eight carry 34 together, chapter nine adds 7, chapter ten closes with 3. Option one keeps only the first summand, option two keeps only the second, option three swaps chapters with lessons, and option four is the honest pre-chapter-ten census of 41 — one final chapter short of the closing number.' },
  ] },
  { kind: 'formula', name: 'The doubling census', latex: '2^{10} = 1024, \\qquad 2^{20} = 1{,}048{,}576', note: 'every new switch doubles the settings: ten switches make 1024, twenty make 1,048,576 — the pinned head and second rung of the exponential census' },
  { kind: 'formula', name: 'The exponential clock', latex: '2^{64} \\approx 1.845 \\times 10^{19} \\text{ ops} \\approx 584.5 \\text{ years at } 10^{9} \\text{ ops/s}', note: 'at one operation per nanosecond the sixty-four-switch brute force waits $2^{64}$ ~ 584.5 years at 1 op/ns — more than five centuries for a card-sized puzzle' },
  { kind: 'formula', name: 'The verification ledger', latex: 'T_{\\text{verify}} = (\\text{clauses}) \\times (\\text{literals per clause}) = 10 \\times 3 = 30', note: 'one look-up per literal: 10 clauses x 3 literals = 30 checks — the gentle side of the doorstep, priced at thirty ticks' },
  { kind: 'formula', name: 'The ladder rhythm', latex: 'n \\rightarrow n + 10 \\implies \\text{settings} \\times 2^{10} = \\text{settings} \\times 1024', note: 'ten more switches multiply the brute-force count by 1024 — the rhythm the census repeats, and the exact size of the gift a 1024-fold faster machine buys' },
  { kind: 'formula', name: 'The closing arithmetic', latex: '34 + 7 + 3 = 44 \\text{ lessons over } 10 \\text{ chapters}', note: 'the book closes at 44 lessons over 10 chapters (34 + 7 + 3): thirty-four engine lessons, seven frontier lessons, three synthesis lessons' },
  { kind: 'formula', name: 'The hand-off map', latex: '\\text{ToC} \\leftarrow \\text{the limits}, \\qquad \\text{ML} \\leftarrow \\text{the data-bearing cousins}', note: 'Theory of Computation owns the proof theory from here; Machine Learning takes the data-bearing cousins — named, not taught, honestly' },
]
}

let blocks13c: Block[]
{ // seat 13 part c (CS RUN 80 swarm)

/* ================================================================== */
/* 10.3 THE DOORSTEPS: LIMITS AND LEARNING — CS RUN 80, seat alg13,     */
/* part C. The exercises block: L1 / L2 / L3 with 4 + 4 + 4 questions,  */
/* every solution a Sol. / Now, / So, / Hence staircase of full         */
/* sentences with a terminal Hence line and no step numbers. Every      */
/* number re-derives from the pinned registers (2^10 = 1024;            */
/* 2^20 = 1,048,576; 2^64 ~ 584.5 years at 1 op/ns; 10 clauses x 3      */
/* literals = 30 checks, the pinned 30 checks (10 x 3); Cook-Levin      */
/* 1971; Karp 1972 with 21 problems; the hand-off map ToC the limits,   */
/* ML the data-bearing cousins; 44 lessons over 10 chapters (34+7+3))   */
/* or from exercise-only witnesses checked by hand: 1024 / 30 ~ 34.1;   */
/* 1,048,576 x 1024 = 1,073,741,824 = 2^30 at about 1.074 s per         */
/* pin_check_alg10.py; 2^8 = 256; 8 x 2 = 16; 256 / 16 = 16.            */
/* Two solution figures: the census walk and the hand-off trace. SVG    */
/* law as in parts A and B: sanctioned palette, aria-label on every     */
/* svg, Unicode superscripts only inside SVG text, no caret there.      */
/* ================================================================== */

/* A small pill whose width grows with its label (never a fixed box). */
function pill13c(x: number, y: number, label: string, fill: string, ink: string): string {
  const w = Math.round(label.length * 6.3 + 18)
  return `<rect x="${x}" y="${y}" width="${w}" height="21" rx="10.5" fill="${fill}"/><text x="${x + w / 2}" y="${y + 14.5}" font-size="11" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

/* Solution figure 1 — the census walk. Three stairs of the doubling     */
/* ladder at n = 10, 20, 64, heights by digit count, with the x 1024     */
/* rhythm arrow, the x 2^44 jump, and the 584.5-year clock reading.      */
function censusWalkSvg13(): string {
  const W = 640
  const H = 340
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a13c-grey" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#64748b"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The census walk: three stairs of the doubling ladder</text>`
  /* stair 1 */
  out += `<rect x="70" y="236" width="140" height="44" rx="4" fill="#2563eb"/>`
  out += `<text x="140" y="228" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">2¹⁰ = 1024</text>`
  /* stair 2 */
  out += `<rect x="270" y="203" width="140" height="77" rx="4" fill="#2563eb"/>`
  out += `<text x="340" y="195" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">2²⁰ = 1,048,576</text>`
  /* stair 3 */
  out += `<rect x="470" y="60" width="140" height="220" rx="4" fill="#dc2626"/>`
  out += `<text x="540" y="52" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">2⁶⁴ (the full count)</text>`
  out += `<text x="540" y="80" font-size="10.5" font-weight="700" text-anchor="middle" fill="#ffffff">20 digits</text>`
  /* rhythm arrows and multiplier pills */
  out += `<line x1="214" y1="226" x2="264" y2="206" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#a13c-grey)"/>`
  out += pill13c(206, 178, 'x 1024', '#dbeafe', '#1e293b')
  out += `<line x1="414" y1="196" x2="464" y2="130" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#a13c-grey)"/>`
  out += pill13c(400, 170, 'x 2⁴⁴', '#dbeafe', '#1e293b')
  /* under-base labels */
  out += `<text x="140" y="296" font-size="10.5" text-anchor="middle" fill="#64748b">n = 10</text>`
  out += `<text x="140" y="312" font-size="10" text-anchor="middle" fill="#64748b">1024 ns — a blink</text>`
  out += `<text x="340" y="296" font-size="10.5" text-anchor="middle" fill="#64748b">n = 20</text>`
  out += `<text x="340" y="312" font-size="10" text-anchor="middle" fill="#64748b">about 1.05 ms</text>`
  out += `<text x="540" y="296" font-size="10.5" text-anchor="middle" fill="#64748b">n = 64</text>`
  out += `<text x="540" y="312" font-size="10.5" font-weight="700" text-anchor="middle" fill="#dc2626">584.5 years at 1 op/ns</text>`
  out += `<text x="${W / 2}" y="332" font-size="10.5" text-anchor="middle" fill="#64748b">the same census read at three sizes — the walk the exercises retrace</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Three stairs of a census walk. The first stair, 2 to the tenth, holds 1024 settings and passes in 1024 nanoseconds. One arrow labelled x 1024 climbs to the second stair, 2 to the twentieth, holding 1,048,576 settings, about 1.05 milliseconds. A second arrow labelled x 2 to the forty-fourth climbs to the third stair, the full twenty-digit count of 2 to the sixty-fourth, whose clock reading at one operation per nanosecond is about 584.5 years.">${out}</svg>`
}

/* Solution figure 2 — the hand-off trace. Three parcels route to two    */
/* shelves: a hardness proof goes to ToC, a fingerprint plan and a       */
/* nearness promise go to ML. The pinned pills ride under each shelf.    */
function handOffTraceSvg13(): string {
  const W = 640
  const H = 340
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a13c-red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#dc2626"/></marker><marker id="a13c-vio" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#7c3aed"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The hand-off trace: three parcels, two shelves</text>`
  out += `<text x="${W / 2}" y="40" font-size="10.5" text-anchor="middle" fill="#64748b">named here, taught there — the trace the exercises re-run</text>`
  /* parcel A */
  out += `<rect x="24" y="56" width="170" height="64" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>`
  out += `<text x="109" y="76" font-size="11" font-weight="700" text-anchor="middle" fill="#dc2626">parcel A</text>`
  out += `<text x="109" y="94" font-size="10" text-anchor="middle" fill="#334155">prove that no fast key</text>`
  out += `<text x="109" y="108" font-size="10" text-anchor="middle" fill="#334155">exists</text>`
  /* parcel B */
  out += `<rect x="24" y="150" width="170" height="64" rx="10" fill="#dbeafe" stroke="#7c3aed" stroke-width="2"/>`
  out += `<text x="109" y="170" font-size="11" font-weight="700" text-anchor="middle" fill="#7c3aed">parcel B</text>`
  out += `<text x="109" y="188" font-size="10" text-anchor="middle" fill="#334155">fingerprint a million</text>`
  out += `<text x="109" y="202" font-size="10" text-anchor="middle" fill="#334155">documents, then learn</text>`
  /* parcel C */
  out += `<rect x="24" y="244" width="170" height="64" rx="10" fill="#dbeafe" stroke="#7c3aed" stroke-width="2"/>`
  out += `<text x="109" y="264" font-size="11" font-weight="700" text-anchor="middle" fill="#7c3aed">parcel C</text>`
  out += `<text x="109" y="282" font-size="10" text-anchor="middle" fill="#334155">ship a tour with a</text>`
  out += `<text x="109" y="296" font-size="10" text-anchor="middle" fill="#334155">proved nearness promise</text>`
  /* routes */
  out += `<line x1="194" y1="88" x2="436" y2="96" stroke="#dc2626" stroke-width="2.2" marker-end="url(#a13c-red)"/>`
  out += `<line x1="194" y1="182" x2="436" y2="244" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#a13c-vio)"/>`
  out += `<line x1="194" y1="276" x2="436" y2="280" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#a13c-vio)"/>`
  /* the ToC shelf */
  out += `<rect x="440" y="56" width="160" height="84" rx="10" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>`
  out += `<rect x="448" y="64" width="144" height="22" rx="5" fill="#dc2626"/>`
  out += `<text x="520" y="79" font-size="11" font-weight="700" text-anchor="middle" fill="#ffffff">ToC shelf</text>`
  out += `<text x="520" y="108" font-size="10.5" text-anchor="middle" fill="#334155">the proof theory</text>`
  out += `<text x="520" y="124" font-size="10.5" text-anchor="middle" fill="#334155">from here</text>`
  out += pill13c(460, 146, 'ToC the limits', '#fee2e2', '#dc2626')
  /* the ML shelf */
  out += `<rect x="440" y="196" width="160" height="110" rx="10" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/>`
  out += `<rect x="448" y="204" width="144" height="22" rx="5" fill="#7c3aed"/>`
  out += `<text x="520" y="219" font-size="11" font-weight="700" text-anchor="middle" fill="#ffffff">ML shelf</text>`
  out += `<text x="520" y="248" font-size="10.5" text-anchor="middle" fill="#334155">the data-bearing</text>`
  out += `<text x="520" y="264" font-size="10.5" text-anchor="middle" fill="#334155">cousins gather here</text>`
  out += pill13c(440, 312, 'ML the data-bearing cousins', '#dbeafe', '#7c3aed')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A routing trace. Parcel A, prove that no fast key exists, routes by a red arrow to the ToC shelf, labelled ToC the limits, where the proof theory lives from here. Parcel B, fingerprint a million documents then learn, and parcel C, ship a tour with a proved nearness promise, both route by violet arrows to the ML shelf, labelled ML the data-bearing cousins. The header reads: named here, taught there.">${out}</svg>`
}

blocks13c = [
  { kind: 'exercises', title: 'Doorsteps exercises', sets: [
    { level: 'L1', questions: [
      { q: 'A true-false puzzle card carries ten switches. How many settings does the whole card offer? Give the count as a power and as a plain number.', solution: [
        'Sol. Every new switch doubles the number of settings, so the total is the product of ten twos.',
        'Now, the product of ten twos is the power $2^{10}$.',
        'So, multiply it out once, carefully: $2^{10} = 1024$.',
        'Hence the card offers $2^{10}$ = 1024 settings — the pinned head of the exponential census.',
      ], answer: '$2^{10}$ = 1024 settings' },
      { q: 'The card grows to twenty switches. Starting from the ten-switch census, how many settings does it offer now, and what multiplier carries you from one census to the other?', solution: [
        'Sol. Ten switches give $2^{10} = 1024$ settings, the pinned first rung.',
        'Now, ten more switches multiply the count by one more factor of $2^{10} = 1024$.',
        'So, the twenty-switch census reads $1024 \\times 1024 = 1{,}048{,}576$, written $2^{20} = 1{,}048{,}576$.',
        'Hence twenty switches offer 2²⁰ = 1,048,576 settings, reached from 1024 by a single x 1024 step — the ladder rhythm itself, shown as the climb in the figure.',
      ], answer: '2²⁰ = 1,048,576 settings; one x 1024 multiplier per ten switches', figures: [
        { caption: 'The census walk for this solution: the 1024 stair climbs by one x 1024 multiplier to the 1,048,576 stair, and the wide 2⁶⁴ stair waits beyond with its 584.5-year clock band.', svg: censusWalkSvg13() },
      ] },
      { q: 'The witness formula has 10 clauses, each an or-group of 3 literals. A checker receives one handed setting for all the switches. How many single-literal checks does one full verification pass cost?', solution: [
        'Sol. The checker verifies by reading literals, one look-up per literal, clause by clause.',
        'Now, one clause holds 3 literals, so one row of the ledger costs $3$ checks.',
        'So, ten clause rows cost $10 \\times 3 = 30$ checks in total.',
        'Hence one full verification pass costs 10 clauses x 3 literals = 30 checks — the pinned 30 checks (10 x 3).',
      ], answer: '30 checks (10 x 3): 10 clauses x 3 literals = 30 checks' },
      { q: 'The patient machine performs one operation per nanosecond. A brute-force run must perform 2⁶⁴ operations. How long does the run wait? Carry the units down step by step.', solution: [
        'Sol. One operation per nanosecond means one billion operations fill one second, since one second holds $10^{9}$ nanoseconds.',
        'Now, $2^{64} = 18{,}446{,}744{,}073{,}709{,}551{,}616$ operations, so divide by one billion: about $1.8447 \\times 10^{10}$ seconds remain.',
        'So, one day holds $86{,}400$ seconds, and the wait becomes about $213{,}504$ days.',
        'Now, one year carries $365.25$ days on average, and one more division lands the reading: about $584.5$ years.',
        'Hence the run waits 2⁶⁴ ~ 584.5 years at 1 op/ns — the pinned clock reading of the LIMITS door.',
      ], answer: '2⁶⁴ ~ 584.5 years at 1 op/ns' },
    ] },
    { level: 'L2', questions: [
      { q: 'The book closes at 44 lessons over 10 chapters. Express the closing arithmetic as a three-part sum, and say what each summand counts.', solution: [
        'Sol. The engine pins the closing arithmetic as three summands: the engine chapters, the frontier chapter, and the synthesis chapter.',
        'Now, read the summands: chapters one to eight carry 34 lessons together, chapter nine adds 7, and chapter ten closes with 3.',
        'So, add once by hand: $34 + 7 = 41$, then $41 + 3 = 44$.',
        'Hence the book closes at 44 lessons over 10 chapters (34 + 7 + 3) — thirty-four engine lessons, seven frontier lessons, three synthesis lessons.',
      ], answer: '44 lessons over 10 chapters (34 + 7 + 3)' },
      { q: 'Sort three parcels through the hand-off map: (a) prove that no fast key exists for a puzzle; (b) fingerprint a million documents before learning from them; (c) ship a tour with a proved nearness promise. Name the shelf that takes each parcel, and why.', solution: [
        'Sol. The map reads ToC the limits, ML the data-bearing cousins, so each parcel is tested for the kind of power it carries.',
        'Now, parcel (a) asks for a proof about all fast algorithms — a limits parcel — so it lands on the Theory of Computation shelf.',
        'So, parcel (b) rides on a fingerprint, which is data a learner will eat, so it crosses the LEARNING door to Machine Learning.',
        'Now, parcel (c) ships a nearness promise, the approximation family\'s data-bearing signature, so it also lands on the Machine Learning shelf.',
        'Hence the trace reads: (a) ToC the limits; (b) ML the data-bearing cousins; (c) ML the data-bearing cousins, exactly as the figure routes them.',
      ], answer: '(a) Theory of Computation; (b) Machine Learning; (c) Machine Learning', figures: [
        { caption: 'The hand-off trace for this solution: parcel A, the hardness proof, ends at the ToC shelf; parcels B and C, the fingerprint plan and the nearness promise, both end at the ML shelf.', svg: handOffTraceSvg13() },
      ] },
      { q: 'On the ten-switch witness, compare the finder with the checker: how many settings does brute force face, how many checks settle one handed setting, and about how many full verifications would the whole brute-force walk be worth?', solution: [
        'Sol. The finder with no hint faces the whole search space, and the census prices it: $2^{10} = 1024$ settings.',
        'Now, the checker prices one handed setting at 10 clauses x 3 literals = 30 checks.',
        'So, compare the two bills honestly: $1024 \\div 30 \\approx 34.1$, so the brute-force walk is worth about thirty-four full verifications.',
        'Hence brute force faces 2¹⁰ = 1024 settings while one verification costs 30 checks (10 x 3) — a finding-to-checking gap of about thirty-four.',
      ], answer: '1024 settings vs 30 checks (10 x 3); the walk is worth about 34 verifications' },
      { q: 'Start at the twenty-switch census 2²⁰ = 1,048,576. Apply the ladder rhythm once. What count results, and how long would that many operations take at one operation per nanosecond?', solution: [
        'Sol. The ladder rhythm says ten more switches multiply the count by $2^{10} = 1024$.',
        'Now, multiply once: $1{,}048{,}576 \\times 1024 = 1{,}073{,}741{,}824$, which is the thirty-switch census $2^{30}$.',
        'So, hang the clock on it: one billion operations fill one second, so $2^{30}$ operations take about $1.074$ seconds.',
        'Hence the rhythm lands at 2³⁰ = 1,073,741,824 settings, about 1.074 seconds at 1 op/ns — one noisy second, thirty switches wide.',
      ], answer: '2³⁰ = 1,073,741,824 settings; about 1.074 seconds at 1 op/ns' },
    ] },
    { level: 'L3', questions: [
      { q: 'A planner card carries 8 on-off switches, and any handed plan is checked in 2 ticks per switch. Price the card both ways: how many settings does brute force face, how many checks settle one handed plan, and is brute force affordable here?', solution: [
        'Sol. Price the search space first: each of the 8 switches doubles the count, so the census reads $2^8 = 256$ settings.',
        'Now, price the gentle side: one handed plan is checked in $8 \\times 2 = 16$ ticks.',
        'So, compare the bills: $256$ settings against $16$ checks, a finding-to-checking gap of $256 \\div 16 = 16$.',
        'Now, both bills are small — a patient child could walk all 256 settings before dinner.',
        'Hence the card prices at 2⁸ = 256 settings against 16 checks, and brute force is affordable here; the same ladder reaches 2⁶⁴ ~ 584.5 years at 1 op/ns soon after, so always price before you climb.',
      ], answer: '2⁸ = 256 settings; 16 checks per verification; affordable here — price before you climb' },
      { q: 'A catalogue card claims: "adding ten switches multiplies the brute-force count by 1024, so a machine 1024 times faster buys exactly ten more switches." Verify the claim, and state what it does not promise.', solution: [
        'Sol. Take the claim piece by piece, starting with the multiplier: ten added switches give one extra factor of $2^{10} = 1024$.',
        'Now, the speed side: a machine 1024 times faster performs 1024 times as many operations in the same wait, and $1024 = 2^{10}$, which is exactly ten doublings.',
        'So, both halves agree: ten switches or a 1024-fold faster machine, either one lifts the affordable brute force by exactly ten switches.',
        'Now, what the claim does not promise: any escape from the ladder. The count still doubles per switch, and ten more switches wait past every gift.',
        'Hence the claim verifies — a 1024-fold faster machine buys exactly ten switches, and it promises nothing beyond that.',
      ], answer: 'the claim verifies: 1024 = 2¹⁰, so the gift is exactly ten switches, with no escape from the ladder' },
      { q: 'A learning card says: "fingerprint the documents first, then learn from the fingerprints." In the honest voice of this book, name the shelf the card belongs to and why; then give one example of a fingerprint and one of a nearness promise from your own walk through these ten chapters.', solution: [
        'Sol. The card rides on data: a fingerprint is a short stamp of a long input, and the learning happens on the stamps.',
        'Now, the hand-off map sends every data-bearing cousin to Machine Learning, so the card crosses the LEARNING door.',
        'So, one honest example of a fingerprint from this book: the rolling hash of the string-matching lesson, which stamped windows of text cheaply enough to search at speed.',
        'Now, one honest example of a nearness promise: the double-tree tour of the approximation lesson, shipped within 1.5 of the optimal circuit.',
        'Hence the card belongs to ML the data-bearing cousins — named here, taught there — with the rolling hash as its fingerprint and the 1.5-near tour as its promise.',
      ], answer: 'the card goes to Machine Learning: rolling-hash fingerprints and the 1.5-near tour are its named cousins' },
      { q: 'The promise audit. This book asserted 2¹⁰ = 1024, 2²⁰ = 1,048,576, 2⁶⁴ ~ 584.5 years at 1 op/ns, 30 checks (10 x 3), Cook-Levin 1971, Karp 1972 with 21 problems, and 44 lessons over 10 chapters (34 + 7 + 3). Recompute the four numeric registers by hand, then say what the promise "every register engine-pinned before its prose" protects you from.', solution: [
        'Sol. Recompute the first register: ten twos multiplied give $2^{10} = 1024$.',
        'Now, recompute the second: $1024 \\times 1024 = 1{,}048{,}576$, which is $2^{20}$.',
        'So, recompute the clock: $2^{64}$ operations at one operation per nanosecond come to about $1.8447 \\times 10^{10}$ seconds, or $213{,}504$ days, or about $584.5$ years.',
        'Now, recompute the ledger: 10 clauses x 3 literals = 30 checks (10 x 3), and the closing sum $34 + 7 + 3 = 44$ lessons.',
        'Hence every numeric register recomputes cleanly — 1024, 1,048,576, about 584.5 years, and 30 checks — and the pin-before-prose promise turns authorship errors into arithmetic errors, which you can always catch.',
      ], answer: '1024; 1,048,576; about 584.5 years; 30 checks (10 x 3) — the promise turns trust into recomputation' },
    ] },
  ] },
]
}

export const lesson11: Lesson = {
  id: 'alg-the-algorithm-map-with-costs',
  number: '10.1',
  title: 'The Algorithm Map with Costs',
  concepts: ['the algorithm map', 'family census', 'cost shape', 'decision-tree floor', 'mergesort recurrence', 'the one-page synthesis'],
  objectives: ['read the one-page map: eleven families, one representative register each, one honest cost cell each', 'recompute the mergesort comparison census 17/49/129 from the (n-1) + T(a) + T(b) recurrence', 'read the decision-tree floors 16 and 29 against the sorting census and say what a floor promises', 'count the DP cell census (72 + 55) and the graph-pole touch census (9 relaxations, 15 touches)', 'place every ch.2-9 register on the map and price it with its cost shape', 'use the map as a synthesis tool: given a new algorithm, locate its row and its cost'],
  prerequisites: ['alg-the-doorstep-the-proof-theory', 'alg-amortized-analysis-the-three-methods'],
  sources: ['cs-alg-ch10-ground'],
  blocks: [...blocks11a, ...blocks11b, ...blocks11c],
}

export const lesson12: Lesson = {
  id: 'alg-the-catalog-craft-recognising-the-family',
  number: '10.2',
  title: 'The Catalog Craft: Recognising the Family',
  concepts: ['the catalog craft', 'recognition archetype', 'family recognition', 'witness problem', 'the recognition flowchart', 'reading discipline'],
  objectives: ['run the recognition flowchart: shape, family, technique, cost', 'match an interval roster to the earliest-finish greedy family and check 4 = the optimum', 'split the bag family honestly: the 0/1 DP optimum 51 versus the fractional greedy 57', 'recognise the matching-to-cover, convolution, Bloom-membership and doubling-table archetypes', 'price the twelve witness problems into their families with brute-forced verdicts', "explain why naming the family is half the proof (Skiena's reading discipline, our witnesses)"],
  prerequisites: ['alg-the-algorithm-map-with-costs', 'alg-recognising-dp-in-the-wild'],
  sources: ['cs-alg-ch10-ground'],
  blocks: [...blocks12a, ...blocks12b, ...blocks12c],
}

export const lesson13: Lesson = {
  id: 'alg-the-doorsteps-limits-and-learning',
  number: '10.3',
  title: 'The Doorsteps: Limits and Learning',
  concepts: ['the limits doorstep', 'the learning doorstep', 'exponential census', 'verification witness', 'hand-off map', 'the four poles'],
  objectives: ['read the exponential census honestly: 1024, 1,048,576 and 584.5 years at one op/ns', 'run the 30-check verification witness and state what checking-fast means', 'place Cook-Levin 1971 and Karp 1972 on the history plaque and say what each proved', 'trace the hand-off map: Theory of Computation takes the limits, Machine Learning the data-bearing cousins', "recite the book's closing census: 44 lessons over 10 chapters and the four poles kept whole", 'leave with the map in hand: price every new problem before you trust it'],
  prerequisites: ['alg-the-catalog-craft-recognising-the-family', 'alg-the-doorstep-the-proof-theory'],
  sources: ['cs-alg-ch10-ground'],
  blocks: [...blocks13a, ...blocks13b, ...blocks13c],
}


export const chapter10: Chapter = {
  number: 10,
  slug: 'the-synthesis-and-the-doorstep',
  title: 'The Synthesis and the Doorstep',
  summary:
    'The book folded into one page: the algorithm map with costs (eleven family rows, one representative register and one honest cost cell each, from the mergesort recurrence 17/49/129 through the FFT race 102.4x), the catalog craft of recognising the family (the shape-family-technique-cost flowchart and twelve brute-forced witness problems), and the two doorsteps — the limits handed to Theory of Computation (the exponential census, the 30-check verification witness, Cook-Levin 1971 and Karp 1972) and the data-bearing cousins named for Machine Learning — with the book\u2019s own closing census: 44 lessons over 10 chapters, the four poles kept whole.',
  status: 'complete',
  lessons: [lesson11, lesson12, lesson13],
}
