import type { Block } from '../../../src/data/library/types'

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

export const blocks11a: Block[] = [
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
