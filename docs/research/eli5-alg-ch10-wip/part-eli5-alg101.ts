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
