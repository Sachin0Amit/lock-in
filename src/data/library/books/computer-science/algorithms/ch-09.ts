import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Algorithms — chapter 9 "The Limits and the Frontier" (CLOSED COMPLETE
 * 7 of 7 by the CS RUN 79 swarm, 2027-01-01, the owner-triggered manual
 * fire at 09:50 IST, under the 2027-01-01 WHOLE-BOOK LAW). The 7-seat
 * opus wave landed 4 first-try (9.1, 9.3, 9.5, 9.6) and 3 on relaunch
 * after empty gateway deaths (9.2, 9.4, 9.7) — 7-for-7 shipped, the
 * maximum-model law carried on every seat. Keys [0,1,4,4,3] /
 * [0,2,1,4,2] / [0,2,2,1,4] / [0,2,4,3,0] / [0,3,0,4,1] /
 * [0,3,1,0,4] / [0,3,4,2,2] seated FREE vs the 882-key live bank by
 * pin_check_alg9.py 102/102 ALL GREEN (pairwise Hamming >= 3).
 *
 * PROVENANCE (SOURCE_LOG cs-alg-ch09-ground): CLRS 3e ch.17 amortized,
 * ch.31 number-theoretic, ch.32 string matching, ch.33 computational
 * geometry, ch.34 NP-completeness, ch.35 approximation (Drive cs-22,
 * extracts in docs/research/algo-ch09-wip/) + Skiena 3e ch.9 and the
 * TSP catalog entry (Drive cs-27) + the official GATE CSE 2026
 * Algorithms syllabus section as the web pole. STUDY-NEVER-REPRODUCE:
 * every register below is OUR OWN engine output (pin_check_alg9.py
 * 102/102 before any prose; the engine caught 18 hand-constant slips
 * pre-prose).
 *
 * SEAT 9.1 pinned: 16-insert dynamic table — doubling at inserts
 * 2/3/5/9, copy moves 15, total 31, aggregate 31/16 = 1.9375;
 * accounting charge 3 (min credit 2, 17 left at n=16, 9 at n=8);
 * potential Phi = 2n - m, Phi(0) = -1, amortized 3 every insert,
 * Phi(9) = 2, Phi(16) = 16; binary counter [16,8,4,2] flips = 30,
 * amortized 1.875, worst single increment 4.
 *
 * SEAT 9.2 pinned: naive 16 comparisons (7+1+8) on T = ababababca,
 * P = abababca; pi(abababca) = [0,0,1,2,3,4,0,1]; KMP finds shift 2
 * in 10 comparisons with 1 fall-back; h("26") = 26 (base 10 mod 101);
 * rolling rehash ((26 - 2*10)*10 + 5) mod 101 = 65; false-hit witness
 * "362" vs "26" mod 10: 1 false hit, 0 true.
 *
 * SEAT 9.3 pinned: gcd(1071, 462) = 21 in 3 steps (147, 21, 0);
 * gcd(89, 55) = 1 in 9 steps; sieve to 120: 30 primes, first ten
 * [2,3,5,7,11,13,17,19,23,29], 89 crossings, sqrt gate p = 10, ends
 * 109, 113; 3^100 mod 1e9+7 = 886041711 in 3 mults + 7 squarings;
 * 2^10 mod 11 = 1; 120 = 2*2*2*3*5; 1001 = 7*11*13; 97 prime; phi(100) = 40.
 *
 * SEAT 9.4 pinned: DFT4([1,2,3,4]) with e^{-2*pi*i*j*k/n}: X0 = 10,
 * X1 = -2+2i, X2 = -2, X3 = -2-2i; conv([1,2,3],[4,5,6]) =
 * [4,13,28,27,18] (9 naive mults); 8-point FFT 24 butterflies; n=1024:
 * 10,240 vs 1,048,576 (102.4x); p(x) = x^2+x+1 through (0,1),(1,3),(2,7),
 * p(3) = 13, p(-1) = 1; (x+1)(x+2) = x^2+3x+2.
 *
 * SEAT 9.5 pinned: orient((0,0),(2,0),(1,2)) = +4, reversed -4,
 * collinear 0; hull of the 8-point witness [(0,0),(3,1),(4,4),(0,3)],
 * shoelace area 10; (2,1) inside, (5,5) outside; 3-segment witness:
 * crossing pairs (0,1) and (0,2), endpoint touch (1,2) not counted;
 * closest pair 1.0 = (1,1)-(1,2).
 *
 * SEAT 9.6 pinned: C5 maximal matching 2 -> cover 4 vs optimum 3,
 * ratio 4/3 < 2; triangle matching 1 -> cover 2 = optimum; square TSP:
 * MST 12, doubled 24, shortcut 16 = optimal, ratio 1.5 < 2; greedy set
 * cover picks [{1,2,3,4},{3,4,5,6}] = 2 sets; ln 6 = 1.791759;
 * H_6 = 49/20 = 2.45; knapsack densities [2.0,2.0,2.0,1.0], 0/1
 * optimum 20.
 *
 * SEAT 9.7 pinned: 2^10 = 1024, 2^20 = 1,048,576, 2^50 ~ 1.1259e15,
 * 10! = 3,628,800; at 1 op/ns 2^30 ~ 1.074 s, 2^40 ~ 1099.5 s,
 * 2^64 ~ 584.5 years; crossover 10^2 = 100 < 2^10 = 1024; n^10 =
 * 10^10 at n = 10; 3 literals per clause, 8 assignments per clause,
 * 1024 total, 30 checks to verify, at most 10 auxiliary variables per
 * clause; Cook-Levin 1971; Karp 1972 (21 problems).
 */


let blocks01a: Block[]
{ // seat 01 part a (CS RUN 79 swarm)

/* ================================================================== */
/* 9.1 AMORTIZED ANALYSIS: THE THREE METHODS — CS RUN 79, seat alg01.   */
/* Part A: the piggy bank, the growing shelf, the aggregate method,     */
/* the accounting method, the potential method (4 body figures).        */
/* Every number is the pin engine's (pin_check_alg9.py, section 9.1):   */
/* 16 inserts, copy moves 15, total 31, 31/16 = 1.9375, doublings at     */
/* [2,3,5,9]; charge 3, min credit 2, credit 17 at n=16 and 9 at n=8;    */
/* Phi = 2n - m, Phi(0) = -1, amortized 3 every insert, Phi(9) = 2,     */
/* Phi(16) = 16. Born-ELI5 per amendment 17. SVG builders are private.  */
/* ================================================================== */

/* ---------- tiny SVG helpers (module-private) ---------- */
type Anchor = 'start' | 'middle' | 'end'
const r1 = (v: number): string => (Math.round(v * 10) / 10).toString()
function txt(x: number, y: number, s: string, fill: string, size = 10.5, anchor: Anchor = 'start', weight = 400): string {
  return `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}">${s}</text>`
}
function svgWrap(w: number, h: number, label: string, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`
}

/* ---------- the pin engine in miniature (same rules as the .py) ---------- */
interface ShelfRow {
  i: number
  cost: number
  moved: number
  sizeBefore: number
  capBefore: number
  capAfter: number
  credit: number
  phiBefore: number
  phiAfter: number
  amortized: number
}
function shelfRun(n: number): ShelfRow[] {
  const rows: ShelfRow[] = []
  let cap = 1
  let size = 0
  let credit = 0
  let phi = 2 * size - cap
  for (let i = 1; i <= n; i++) {
    const capBefore = cap
    const sizeBefore = size
    let cost = 1
    let moved = 0
    if (size === cap) {
      moved = size
      cost += moved
      cap *= 2
    }
    size += 1
    const phiAfter = 2 * size - cap
    credit += 3 - cost
    rows.push({ i, cost, moved, sizeBefore, capBefore, capAfter: cap, credit, phiBefore: phi, phiAfter, amortized: cost + phiAfter - phi })
    phi = phiAfter
  }
  return rows
}
const RUN = shelfRun(16)
const DOUBLES = [2, 3, 5, 9]

/* ---------- Body figure 1 — the doubling ladder ---------- */
function figLadderSvg(): string {
  const W = 520
  const H = 250
  const x0 = 46
  const colW = 27
  const base = 186
  const stages = [
    { s: 1, e: 1, cap: 1, moved: 0 },
    { s: 2, e: 2, cap: 2, moved: 1 },
    { s: 3, e: 4, cap: 4, moved: 2 },
    { s: 5, e: 8, cap: 8, moved: 4 },
    { s: 9, e: 16, cap: 16, moved: 8 },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 20, 'The doubling ladder: room for 1, 2, 4, 8, then 16 toys', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 36, 'one column per insert; the shelf doubles exactly when an insert finds it full', '#64748b', 10.5, 'middle')
  out += `<line x1="${x0 - 8}" y1="${base}" x2="${x0 + 16 * colW + 8}" y2="${base}" stroke="#94a3b8" stroke-width="1.5"/>`
  for (const st of stages) {
    const h = 16 + 11 * Math.log2(st.cap)
    const x = x0 + (st.s - 1) * colW
    const w = (st.e - st.s + 1) * colW
    out += `<rect x="${x}" y="${r1(base - h)}" width="${w}" height="${r1(h)}" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>`
    out += txt(x + w / 2, base - 5, String(st.cap), '#1e293b', 11.5, 'middle', 700)
    if (st.moved > 0) {
      const cx = x + 11
      const cy = base - h - 12
      out += `<circle cx="${cx}" cy="${r1(cy)}" r="9" fill="#dc2626"/>`
      out += txt(cx, cy + 3.8, String(st.moved), '#ffffff', 10.5, 'middle', 700)
    }
  }
  for (let i = 1; i <= 16; i++) {
    const x = x0 + (i - 1) * colW + colW / 2
    const hot = DOUBLES.includes(i)
    out += txt(x, base + 16, String(i), hot ? '#dc2626' : '#334155', 10.5, 'middle', hot ? 700 : 400)
  }
  out += txt(W / 2, H - 24, 'number in a step = capacity (slots) · red badge = toys moved at that doubling', '#64748b', 10.5, 'middle')
  out += txt(W / 2, H - 8, 'the doubling inserts are [2, 3, 5, 9]; every other insert just places one toy', '#64748b', 10.5, 'middle')
  return svgWrap(
    W,
    H,
    'The doubling ladder for sixteen inserts into a shelf born with one slot. The capacity steps up from 1 to 2 at insert 2, to 4 at insert 3, to 8 at insert 5 and to 16 at insert 9. Red badges above those four steps show the toys moved: 1, 2, 4 and 8.',
    out,
  )
}

/* ---------- Body figure 2 — the cost bars ---------- */
function figCostBarsSvg(): string {
  const W = 520
  const H = 262
  const x0 = 44
  const colW = 27
  const barW = 20
  const base = 210
  const unit = 16
  const xEnd = x0 + 16 * colW
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 20, 'What each of the 16 inserts really costs', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 36, 'blue = a doubling insert (toys moved) · grey = a plain insert (one toy placed)', '#64748b', 10.5, 'middle')
  const yAvg = base - 1.9375 * unit
  const yAm = base - 3 * unit
  out += `<line x1="${x0 - 4}" y1="${r1(yAvg)}" x2="${xEnd}" y2="${r1(yAvg)}" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5 4"/>`
  out += `<line x1="${x0 - 4}" y1="${yAm}" x2="${xEnd}" y2="${yAm}" stroke="#059669" stroke-width="1.5" stroke-dasharray="6 4"/>`
  out += txt(xEnd, yAvg - 4, 'average 1.9375', '#dc2626', 10.5, 'end', 700)
  out += txt(xEnd, yAm - 4, 'amortized 3', '#059669', 10.5, 'end', 700)
  for (const row of RUN) {
    const x = x0 + (row.i - 1) * colW + (colW - barW) / 2
    const h = row.cost * unit
    const hot = row.moved > 0
    out += `<rect x="${r1(x)}" y="${r1(base - h)}" width="${barW}" height="${r1(h)}" rx="2" fill="${hot ? '#2563eb' : '#cbd5e1'}"/>`
    if (hot) out += txt(x + barW / 2, base - h - 4, String(row.cost), '#2563eb', 10.5, 'middle', 700)
    out += txt(x + barW / 2, base + 16, String(row.i), hot ? '#dc2626' : '#334155', 10.5, 'middle', hot ? 700 : 400)
  }
  out += `<line x1="${x0 - 8}" y1="${base}" x2="${xEnd + 6}" y2="${base}" stroke="#94a3b8" stroke-width="1.5"/>`
  out += txt(W / 2, H - 24, 'total 31 steps over 16 inserts: 16 placements + 15 moves', '#64748b', 10.5, 'middle')
  out += txt(W / 2, H - 8, 'every grey bar is a cost of 1 · the tallest bar is 9 (insert 9)', '#64748b', 10.5, 'middle')
  return svgWrap(
    W,
    H,
    'Bar chart of the cost of each of sixteen inserts: 1, 2, 3, 1, 5, 1, 1, 1, 9, then seven more costs of 1. The four blue bars are the doubling inserts 2, 3, 5 and 9. A red dashed line marks the true average 1.9375 and a green dashed line marks the amortized cost 3.',
    out,
  )
}

/* ---------- Body figure 3 — the credit bank ---------- */
function figCreditSvg(): string {
  const W = 520
  const H = 262
  const x0 = 50
  const colW = 26.5
  const base = 204
  const unit = 8.5
  const X = (i: number): number => x0 + (i - 1) * colW
  const Y = (v: number): number => base - v * unit
  const pts = RUN.map((row) => `${r1(X(row.i))},${r1(Y(row.credit))}`).join(' ')
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 20, 'The credit bank: three coins in per insert, the rest saved', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 36, 'each dot is the bank after that insert · dips at doublings, climbs by 2', '#64748b', 10.5, 'middle')
  out += `<polygon points="${pts} ${r1(X(16))},${base} ${r1(X(1))},${base}" fill="#dcfce7"/>`
  for (const v of [0, 5, 10, 15]) {
    out += txt(x0 - 12, Y(v) + 3.8, String(v), '#64748b', 10.5, 'end')
  }
  out += `<line x1="${x0 - 8}" y1="${base}" x2="${r1(X(16) + 12)}" y2="${base}" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5 4"/>`
  out += `<polyline points="${pts}" fill="none" stroke="#059669" stroke-width="2"/>`
  for (const row of RUN) {
    out += `<circle cx="${r1(X(row.i))}" cy="${r1(Y(row.credit))}" r="3.4" fill="#059669" stroke="#ffffff" stroke-width="1"/>`
  }
  out += txt(X(1), Y(2) - 8, '2', '#059669', 11, 'middle', 700)
  out += txt(X(8), Y(9) - 8, '9', '#059669', 11, 'middle', 700)
  out += txt(X(16), Y(17) - 8, '17', '#059669', 11, 'middle', 700)
  for (const row of RUN) {
    const hot = row.moved > 0
    out += txt(X(row.i), base + 17, String(row.i), hot ? '#dc2626' : '#334155', 10.5, 'middle', hot ? 700 : 400)
  }
  out += txt(W / 2, H - 22, 'the dashed red line is zero: the bank never reaches it', '#64748b', 10.5, 'middle')
  out += txt(W / 2, H - 6, 'smallest balance min credit 2 · 9 after 8 inserts · 17 after 16 inserts', '#64748b', 10.5, 'middle')
  return svgWrap(
    W,
    H,
    'Line chart of the credit bank under the accounting method with a charge of three coins per insert. The bank starts at 2, dips to 3 at each doubling insert, climbs by two on every plain insert, reads 9 after eight inserts and ends at 17 after sixteen inserts. It never reaches zero.',
    out,
  )
}

/* ---------- Body figure 4 — the potential track ---------- */
function figPotentialSvg(): string {
  const W = 520
  const H = 272
  const x0 = 46
  const colW = 26
  const zero = 204
  const unit = 8.8
  const phi = [-1, ...RUN.map((row) => row.phiAfter)]
  const X = (i: number): number => x0 + i * colW
  const Y = (v: number): number => zero - v * unit
  const pts = phi.map((v, i) => `${r1(X(i))},${r1(Y(v))}`).join(' ')
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 20, 'The potential Phi = 2n - m: climb two, drop at each doubling', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 36, 'violet dots: the score after each insert · it starts at Phi(0) = -1', '#64748b', 10.5, 'middle')
  for (const v of [0, 4, 8, 12, 16]) {
    out += txt(x0 - 10, Y(v) + 3.8, String(v), '#64748b', 10.5, 'end')
  }
  out += `<line x1="${x0 - 6}" y1="${zero}" x2="${r1(X(16) + 10)}" y2="${zero}" stroke="#cbd5e1" stroke-width="1.5"/>`
  out += `<polyline points="${pts}" fill="none" stroke="#7c3aed" stroke-width="2"/>`
  for (let i = 1; i <= 16; i++) {
    out += `<circle cx="${r1(X(i))}" cy="${r1(Y(phi[i]))}" r="3.2" fill="#7c3aed" stroke="#ffffff" stroke-width="1"/>`
  }
  out += `<circle cx="${r1(X(0))}" cy="${r1(Y(-1))}" r="4.4" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>`
  out += txt(X(0) + 9, 227, 'Phi(0) = -1', '#dc2626', 10.5, 'start', 700)
  out += txt(X(9) + 7, 200, 'Phi(9) = 2', '#7c3aed', 10.5, 'start', 700)
  out += txt(X(16) - 2, Y(16) - 8, 'Phi(16) = 16', '#7c3aed', 10.5, 'end', 700)
  out += txt(X(0), 240, '0', '#334155', 10.5, 'middle')
  for (let i = 1; i <= 16; i++) {
    const hot = DOUBLES.includes(i)
    out += txt(X(i), 240, String(i), hot ? '#dc2626' : '#334155', 10.5, 'middle', hot ? 700 : 400)
  }
  out += txt(W / 2, H - 8, 'a plain insert raises the score by 2 · insert 9 spends it: 8 down to 2', '#64748b', 10.5, 'middle')
  return svgWrap(
    W,
    H,
    'Line chart of the potential two n minus m after each insert. The score starts at minus one, rises to 1 after the first insert, climbs by two on plain inserts and drops at each doubling insert. It reads 2 after nine inserts and 16 after sixteen inserts.',
    out,
  )
}

/* ---------- code-computed table rows ---------- */
const minus = (v: number): string => (v < 0 ? '−' + String(-v) : String(v))
const costRows: string[][] = RUN.map((row) => [
  String(row.i),
  String(row.sizeBefore),
  String(row.capBefore),
  String(row.moved),
  String(row.cost),
  String(row.capAfter),
])
costRows.push(['Total', '16 toys placed', '4 doublings', '15', '31', '16'])
const creditRows: string[][] = RUN.map((row) => [String(row.i), '3', String(row.cost), String(row.credit)])
creditRows.push(['Total', '48', '31', '17'])
const phiRows: string[][] = RUN.map((row) => [
  String(row.i),
  row.moved > 0 ? `doubling, ${row.moved} moved` : 'plain',
  String(row.cost),
  minus(row.phiBefore),
  minus(row.phiAfter),
  String(row.amortized),
])
phiRows.push(['Total', '4 doublings, 12 plain', '31', '−1', '16', '48'])

blocks01a = [
  { kind: 'para', text: 'You keep a piggy bank. Most weeks you drop in one small coin. Then one week a big bill arrives. You do not worry. You open the bank and pay it from your savings. The costly week was paid for slowly, by all the quiet weeks before it.' },
  { kind: 'para', text: 'Computer programs have piggy banks too. A program may do something cheap a hundred times. Then, once, it does something expensive. If we look only at the expensive moment, we get scared. If we look at the whole run, the fear goes away.' },
  { kind: 'para', text: 'This lesson is about that wider look. Its name is **amortized analysis**. *Amortized* means "paid for slowly, over time". We will learn three ways of counting. They are the **aggregate method**, the **accounting method** and the **potential method**. We will practise on two small toys.' },
  { kind: 'para', text: 'The first toy is a shelf for toys that keeps growing. The second is a row of light switches that counts. Both have one scary move. Both are cheap when you watch the whole run. Let us start with the shelf.' },
  { kind: 'terms', items: [
    { term: 'Amortized analysis', def: 'A way to bound the total cost of a whole sequence of operations, even when a single operation is sometimes expensive. It gives a cost per operation that is guaranteed, not guessed.' },
    { term: 'Actual cost', def: 'What one operation really costs when it runs, counted in basic steps. For our shelf, that is one step per toy placed and one step per toy moved.' },
    { term: 'Amortized cost', def: 'The cost we assign to one operation after spreading the expensive moves across the whole run. Added over any sequence, the assigned costs must cover the real costs.' },
    { term: 'Sequence of operations', def: 'The whole run of actions that we promise to analyze from start to finish, such as sixteen inserts in a row. An amortized bound is a promise about this run.' },
    { term: 'Worst-case cost', def: 'The largest cost of any single operation. For our shelf it is nine steps, at the ninth insert. It is true, and it is not the whole story.' },
  ] },
  { kind: 'callout', tone: 'definition', title: 'Amortized analysis', text: 'The amortized costs assigned to a sequence of operations are said to be valid if the sum of the amortized costs is at least the sum of the actual costs, for every possible sequence. When each of $n$ operations has amortized cost at most $c$, the total actual cost is at most $n \\times c$. In five-year-old words: every chore gets the same small pocket money. If the pocket money can pay for every chore in the whole week, including the one big cleaning day, it is a fair price.' },
  { kind: 'heading', text: 'A Toy Shelf That Grows' },
  { kind: 'para', text: 'Imagine a shelf with room for one toy. A new toy arrives each day. What do you do when the shelf is full? You buy a new shelf, twice as wide. You move every toy across. Only then do you add the new toy.' },
  { kind: 'para', text: 'Programs do exactly this with a **dynamic table**. A dynamic table is a row of slots that grows as items arrive. When the last free slot is used, the program builds a bigger row. It copies every old item into it. We call it a **doubling table**, because the new row is twice as long.' },
  { kind: 'algorithm', title: 'Toys onto a doubling shelf', lines: [
    { code: 'SHELF-INSERT(T, x)                  // put toy x on shelf T' },
    { code: 'if T.size == T.capacity              // the shelf is full', note: 'size is the number of toys; capacity is the number of slots' },
    { code: '    build a new shelf with 2 × T.capacity slots', note: 'always double, never add a few' },
    { code: '    move every toy from the old shelf to the new one', note: 'each move is one step of work' },
    { code: '    T.capacity = 2 × T.capacity' },
    { code: 'place x in the next free slot', note: 'one more step of work' },
    { code: 'T.size = T.size + 1' },
  ], note: 'Our shelf is born with capacity 1 and size 0, so the first insert finds a free slot and simply places its toy.' },
  { kind: 'para', text: 'Let us count the work in tiny steps. Placing one toy costs one step. Moving one toy costs one step. Nothing else is counted. Our shelf is born with room for one toy. So the very first insert is easy. It just places a toy.' },
  { kind: 'figure', caption: 'The doubling ladder for 16 inserts. The shelf is born with capacity 1 and doubles at inserts [2, 3, 5, 9], moving 1, 2, 4 and 8 toys. Those are copy moves 15 in all.', svg: figLadderSvg() },
  { kind: 'table', caption: 'The 16-insert register, insert by insert: four doublings, copy moves 15, total cost 31.', head: ['Insert', 'Toys before', 'Slots before', 'Toys moved', 'Cost', 'Slots after'], rows: costRows },
  { kind: 'callout', tone: 'insight', title: 'The register for 16 inserts', text: 'Here is the whole count in one breath. Sixteen inserts cause copy moves 15 and a total cost 31. The doublings come at inserts [2,3,5,9]. The most expensive single insert is the ninth, at nine steps. The cheapest inserts cost one step each. Our engine checked every number on this card before a single sentence was written.' },
  { kind: 'heading', text: 'Method One: The Aggregate Method' },
  { kind: 'para', text: 'The first method is the one you already know from pocket money. Add up everything spent in a month. Divide by the number of days. That is the average. Nobody tracks where each coin came from.' },
  { kind: 'callout', tone: 'definition', title: 'The aggregate method', text: 'In the aggregate method, the amortized cost of an operation is said to be the total actual cost of a sequence of operations divided by the number of operations. If every sequence of $n$ operations costs at most $T(n)$, each operation has amortized cost at most $T(n) / n$. In five-year-old words: count every coin spent on the whole birthday party, then split the bill equally among all the guests.' },
  { kind: 'equation', latex: '\\hat{c} = \\frac{1}{n} \\sum_{i=1}^{n} c_i', note: 'The aggregate amortized cost: add the real cost of every operation, then divide by the number of operations.' },
  { kind: 'derivation', title: 'The aggregate walk on 16 inserts', statement: 'Find the total cost of 16 inserts into a doubling shelf that starts with capacity 1, then share it out per insert.', steps: [
    { label: 'Count the plain work', formula: '16 \\times 1 = 16', explanation: 'Every insert places one toy. That is one step each, so sixteen steps in all.' },
    { label: 'Add the moves', formula: '1 + 2 + 4 + 8 = 15', explanation: 'Now, the shelf doubles at inserts [2,3,5,9]. It moves 1, then 2, then 4, then 8 toys. The moves add up to 15.' },
    { label: 'Add the two parts', formula: '16 + 15 = 31', explanation: 'So, sixteen steps of placing plus fifteen steps of moving give the total cost 31.' },
    { label: 'Split fairly', formula: '\\hat{c} = 31 / 16 = 1.9375', explanation: 'Hence each insert is charged 31/16 = 1.9375 steps. That is the aggregate amortized cost.' },
  ], result: 'The total cost of 16 inserts is 31, and the aggregate amortized cost is 31/16 = 1.9375 steps per insert.' },
  { kind: 'para', text: 'Look at what that number is not. It is not the cost of any single insert. No insert costs exactly 1.9375 steps. It is a fair share. Save 1.9375 steps for each insert, and the savings cover the whole run.' },
  { kind: 'para', text: 'It is also not the worst case. The worst insert costs nine steps. If we charged nine for every insert, we would promise far more than needed. The honest price for the whole run is under two steps per insert.' },
  { kind: 'figure', caption: 'The cost of each of the 16 inserts: 1, 2, 3, 1, 5, 1, 1, 1, 9, then seven more 1s. The blue bars are the doubling inserts [2, 3, 5, 9]. The red line is the true average 1.9375. The green line is the amortized 3 that the next two methods charge.', svg: figCostBarsSvg() },
  { kind: 'example', title: 'Aggregate analysis on a shorter run: 8 inserts', steps: [
    'A doubling shelf receives 8 inserts. Each insert places one toy, which is 8 steps.',
    'Now, the doublings up to insert 8 come at inserts 2, 3 and 5. They move 1, 2 and 4 toys.',
    'So, the moves add up to 1 + 2 + 4 = 7, and the total cost is 8 + 7 = 15 steps.',
    'Hence the aggregate amortized cost is 15/8 = 1.875 steps per insert.',
  ], answer: 'Hence the total cost is 15 steps and the aggregate amortized cost is 15/8 = 1.875 steps per insert.' },
  { kind: 'para', text: 'Notice how the average moves when you stop elsewhere. With 8 inserts it is 1.875. With 16 inserts it is 1.9375. With 15 inserts it is exactly 2, because a big move was just paid for. The aggregate number depends on where you stop. A promise for every run length needs a number that never fails. The next two methods find it.' },
  { kind: 'heading', text: 'Method Two: The Accounting Method' },
  { kind: 'para', text: 'Now a second way, closer to a real piggy bank. Each insert must bring pocket money. We choose how much: three coins per insert. One coin pays for placing the toy. Two coins go into the bank.' },
  { kind: 'para', text: 'Why bank two coins? One will pay for moving this toy to a bigger shelf later. The other helps move an older toy. This is the **accounting method**. Every operation pays a fixed charge. The saved **credit** must never drop below zero.' },
  { kind: 'callout', tone: 'definition', title: 'The accounting method', text: 'In the accounting method, an amortized cost assigned to each kind of operation is said to be valid if, after collecting every charge and spending from the saved credit to pay each actual cost, the credit never becomes negative at any point in any sequence. In five-year-old words: every chore brings the same pocket money. We pay for the chore from it and save the rest. The one rule is that the savings jar may never go empty and owe.' },
  { kind: 'para', text: 'Let us walk a few inserts with a charge of 3. Insert 1 pays 1 and banks 2. The bank holds 2. Insert 2 costs 2, because one toy must move. It pays 2 and banks 1. The bank holds 3.' },
  { kind: 'table', caption: 'The credit bank under the accounting method: charge 3 per insert, smallest balance 2, ending at 17.', head: ['Insert', 'Coins in', 'Coins paid', 'Credit after'], rows: creditRows },
  { kind: 'figure', caption: 'The credit bank under the accounting method with a charge of 3 per insert. It never dips below zero: its smallest value is min credit 2, right after the first insert. It holds 9 after 8 inserts and 17 after 16 inserts.', svg: figCreditSvg() },
  { kind: 'para', text: 'Here are the numbers to remember. The smallest balance ever seen is min credit 2, right after the first insert. After 8 inserts the bank holds credit 9. After 16 inserts it holds credit 17. In short: credit 17 at n=16 and 9 at n=8.' },
  { kind: 'para', text: 'The shape of the line tells the story. It dips a little at each doubling. Then it climbs, two coins per plain insert. Before the next doubling it has climbed high enough to pay for the big move.' },
  { kind: 'para', text: 'Here is the rule behind the shape. Whenever the shelf is full, the bank holds one coin more than the number of toys. A full shelf of $m$ toys sits on $m + 1$ coins. The doubling insert brings 3 more. Moving $m$ toys costs $m$. Placing the new toy costs 1. So 3 coins always remain. Then every plain insert banks 2 more, until the shelf is full again.' },
  { kind: 'para', text: 'Is 3 the only charge that works? No. A larger charge also works, and it banks more. A smaller whole number fails. With a charge of 2 the bank falls to −2 at the fifth insert. That is the account in debt. The promise is broken.' },
  { kind: 'callout', tone: 'insight', title: 'Three numbers, one bank', text: 'The accounting charge is 3 per insert. Over 16 inserts that is 48 coins in. The real work costs 31 coins. So 17 coins remain, and the smallest balance ever seen is min credit 2. The bank is never in debt, so 3 is a valid amortized cost. In five-year-old words: every chore brought three coins, the chores together cost 31, and 17 coins are still sitting in the jar.' },
  { kind: 'heading', text: 'Method Three: The Potential Method' },
  { kind: 'para', text: 'The third method puts no coins on toys. It looks at the whole shelf and gives it a score. The score is called the **potential**. Think of a ball on a hill. High on the hill, the ball holds stored energy. When it rolls down, that energy pays for the ride.' },
  { kind: 'para', text: 'A nearly full shelf sits high on the hill. A roomy shelf sits low. A doubling is the roll downhill. It spends the stored score to pay for the big move.' },
  { kind: 'callout', tone: 'definition', title: 'The potential method', text: 'Given a potential function $\\Phi$ that gives a number $\\Phi(D)$ to every state $D$ of the structure, the amortized cost of an operation is said to be its actual cost plus the change in potential: the actual cost plus $\\Phi(D_i) - \\Phi(D_{i-1})$, where $D_{i-1}$ and $D_i$ are the states before and after the operation. The amortized cost is a valid bound on every sequence that ends in a state with potential at least the starting potential. In five-year-old words: give the toy shelf a score for how ready it is for the next big move. An easy insert raises the score. The big move lowers it. We charge each move its real work plus the change in score.' },
  { kind: 'para', text: 'Why do the scores cancel? Add up all the amortized costs. Every middle score appears twice: once as an ending and once as a beginning. The pairs cancel. Mathematicians call this **telescoping**, because the sum folds up like a spyglass.' },
  { kind: 'equation', latex: '\\sum_{i=1}^{n} \\hat{c}_i = \\sum_{i=1}^{n} c_i + \\Phi(D_n) - \\Phi(D_0)', note: 'The telescoping sum: the total amortized cost equals the total actual cost plus the final potential minus the first potential.' },
  { kind: 'derivation', title: 'Why the scores cancel', statement: 'Add the amortized costs of $n$ operations and simplify the sum.', steps: [
    { label: 'Write each amortized cost', formula: '\\hat{c}_i = c_i + \\Phi(D_i) - \\Phi(D_{i-1})', explanation: 'Each operation is charged its real cost plus the change in score.' },
    { label: 'Add them all', formula: '\\sum_{i=1}^{n} \\hat{c}_i = \\sum_{i=1}^{n} c_i + \\sum_{i=1}^{n} \\big(\\Phi(D_i) - \\Phi(D_{i-1})\\big)', explanation: 'Now, the total is the real costs plus every change in score.' },
    { label: 'Cancel the middle scores', explanation: 'So, the ending score of one step is the starting score of the next. They cancel in pairs. Only the very first score and the very last score survive.' },
    { label: 'Hence', explanation: 'The total amortized cost is the total real cost plus the last score minus the first score. If the last score is not smaller than the first, the amortized total covers the real total.' },
  ], result: 'The sum of the amortized costs equals the sum of the actual costs plus $\\Phi(D_n) - \\Phi(D_0)$. So the amortized total is an upper bound whenever $\\Phi(D_n) \\ge \\Phi(D_0)$.' },
  { kind: 'para', text: 'Now choose a score for our shelf. Let $n$ be the number of toys. Let $m$ be the capacity. The score is Phi = 2n - m, that is, 2*size - capacity: twice the toys, minus the room.' },
  { kind: 'para', text: 'Check the score on a full shelf. The toys fill the room, so $n = m$. The score is $n$: one point per toy, ready to pay one move each. Check it right after a doubling. The score falls to 2, almost empty. A roomy shelf stores almost no energy.' },
  { kind: 'para', text: 'What about the very start? Our shelf is born with room for one toy and no toys. So $n = 0$ and $m = 1$. The score is Phi(0) = -1. It starts one point in debt. Is that a problem? No. The method only needs the last score to be at least the first. After the first toy the score is 1, and it never falls below 1 again.' },
  { kind: 'table', caption: 'The potential method on all 16 inserts: every amortized cost is exactly 3, and the score climbs from -1 to 16.', head: ['Insert', 'Kind of insert', 'Real cost', 'Phi before', 'Phi after', 'Amortized cost'], rows: phiRows },
  { kind: 'example', title: 'One plain insert and one doubling insert, priced by the potential', steps: [
    'Take insert 4, a plain one. It costs 1, and the toys go from 3 to 4 in a shelf of capacity 4. The score rises from 2 to 4.',
    'Now, the amortized cost is the real cost plus the change in score: 1 + (4 − 2) = 3.',
    'So, try the big one, insert 9. It moves 8 toys and places 1, so it costs 9. The score falls from 8 to 2.',
    'Hence its amortized cost is 9 + (2 − 8) = 3. Plain or doubling, every insert is charged exactly 3.',
  ], answer: 'Hence every one of the 16 inserts has amortized cost exactly 3 under Phi = 2n - m.' },
  { kind: 'figure', caption: 'The potential Phi = 2n - m after each insert. It starts at Phi(0) = -1, climbs by 2 on plain inserts and drops at each doubling. It reads Phi(9) = 2 and Phi(16) = 16 at the end. It never falls below its starting value.', svg: figPotentialSvg() },
  { kind: 'para', text: 'Read the two marked points. After 9 inserts the score is Phi(9) = 2. The shelf has just been doubled and sits low on the hill. After 16 inserts the score is Phi(16) = 16. The shelf is full and sits high, ready to pay for the next move.' },
  { kind: 'para', text: 'Now check the books. Sixteen inserts each have amortized cost 3, so 48 in all. The real work was 31. The score rose from −1 to 16, a climb of 17. And 31 + 17 = 48. The method agrees with itself.' },
  { kind: 'para', text: 'It also agrees with the accounting method. That method charged 3 as well. It finished with 17 coins in the bank. The potential finished 17 points higher than it started. The two methods are two ways of drawing the same savings.' },
]
}

let blocks01b: Block[]
{ // seat 01 part b (CS RUN 79 swarm)

/* ================================================================== */
/* 9.1 AMORTIZED ANALYSIS: THE THREE METHODS — CS RUN 79, seat alg01.   */
/* Part B: the binary-counter witness, the three methods side by side,  */
/* the promise (total, never one operation), callouts, formula cards   */
/* and the pinned quiz. Numbers are the pin engine's (pin_check_alg9.py */
/* section 9.1): [16,8,4,2] flips = 30, 1.875 amortized, worst single   */
/* 4 (0111->1000 and 1111->0000; the carry-out is not a bit flip).      */
/* Quiz key [0,1,4,4,3]. Born-ELI5 per amendment 17.                    */
/* ================================================================== */

/* ---------- tiny SVG helpers (module-private) ---------- */
type Anchor = 'start' | 'middle' | 'end'
const r1 = (v: number): string => (Math.round(v * 10) / 10).toString()
function txt(x: number, y: number, s: string, fill: string, size = 10.5, anchor: Anchor = 'start', weight = 400): string {
  return `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}">${s}</text>`
}
function svgWrap(w: number, h: number, label: string, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`
}
/* the 4-bit register, step by step: value after each of the 16 increments */
const STATES = Array.from({ length: 16 }, (_, k) => (k + 1) % 16)
const FLIPS_PER_BIT = [16, 8, 4, 2]

/* ---------- Body figure 5 — the binary counter flip table ---------- */
function figCounterSvg(): string {
  const W = 540
  const H = 222
  const x0 = 58
  const cellW = 26
  const cellH = 24
  const top = 56
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 20, 'A 4-bit counter after each of 16 increments', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 36, 'green = bit switched on · red = bit switched off · grey = unchanged', '#64748b', 10.5, 'middle')
  out += txt(x0 + 16 * cellW + 31, top - 6, 'flips', '#64748b', 10.5, 'middle', 700)
  for (let b = 3; b >= 0; b--) {
    const y = top + (3 - b) * cellH
    out += txt(x0 - 8, y + cellH / 2 + 3.8, `bit ${b}`, '#334155', 10.5, 'end', 700)
    for (let i = 1; i <= 16; i++) {
      const now = (STATES[i - 1] >> b) & 1
      const before = ((i - 1) % 16 >> b) & 1
      const flipped = now !== before
      const x = x0 + (i - 1) * cellW
      out += `<rect x="${r1(x + 1.5)}" y="${r1(y + 1.5)}" width="${cellW - 3}" height="${cellH - 3}" rx="3" fill="${flipped ? (now === 1 ? '#059669' : '#dc2626') : '#e2e8f0'}"/>`
      out += txt(x + cellW / 2, y + cellH / 2 + 3.8, String(now), flipped ? '#ffffff' : '#64748b', 10.5, 'middle', flipped ? 700 : 400)
    }
    const px = x0 + 16 * cellW + 16
    out += `<rect x="${px}" y="${r1(y + 3)}" width="30" height="${cellH - 6}" rx="8" fill="#1e293b"/>`
    out += txt(px + 15, y + cellH / 2 + 3.8, String(FLIPS_PER_BIT[b]), '#ffffff', 11, 'middle', 700)
  }
  for (let i = 1; i <= 16; i++) {
    const x = x0 + (i - 1) * cellW + cellW / 2
    const hot = i === 8 || i === 16
    out += txt(x, top + 4 * cellH + 16, String(i), hot ? '#dc2626' : '#334155', 10.5, 'middle', hot ? 700 : 400)
  }
  out += txt(W / 2, H - 30, 'flips per bit [16, 8, 4, 2] = 30 in all → 30/16 = 1.875 flips per increment', '#334155', 10.5, 'middle', 700)
  out += txt(W / 2, H - 12, 'increment 16 rolls 1111 → 0000: the carry-out is not a bit flip', '#64748b', 10.5, 'middle')
  return svgWrap(
    W,
    H,
    'Grid of four rows, bit 3 to bit 0, and sixteen columns, one per increment, showing the bits of a four-bit counter after each increment. Green cells are bits switched on, red cells are bits switched off, grey cells are unchanged. The flips per bit are sixteen, eight, four and two, thirty in all, which is 1.875 flips per increment.',
    out,
  )
}

/* ---------- Body figure 6 — amortized against the worst single ---------- */
function figContrastSvg(): string {
  const W = 560
  const H = 304
  const base = 244
  const unit = 18.5
  const barW = 56
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 20, 'Amortized cost against the worst single operation', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 36, 'both panels share one scale: one step or one flip is the same height', '#64748b', 10.5, 'middle')
  for (const v of [2, 4, 6, 8]) {
    const y = base - v * unit
    out += `<line x1="44" y1="${r1(y)}" x2="${W - 12}" y2="${r1(y)}" stroke="#e2e8f0" stroke-width="1"/>`
    out += txt(38, y + 3.8, String(v), '#64748b', 10.5, 'end')
  }
  out += `<line x1="290" y1="48" x2="290" y2="282" stroke="#e2e8f0" stroke-width="1.5"/>`
  out += txt(162, 58, 'Growing shelf: 16 inserts', '#1e293b', 11.5, 'middle', 700)
  out += txt(436, 58, '4-bit counter: 16 increments', '#1e293b', 11.5, 'middle', 700)
  const bars = [
    { x: 64, v: 9, c: '#dc2626', l1: 'worst single', l2: 'insert' },
    { x: 138, v: 3, c: '#2563eb', l1: 'amortized', l2: 'cost' },
    { x: 212, v: 1.9375, c: '#059669', l1: 'true', l2: 'average' },
    { x: 340, v: 4, c: '#dc2626', l1: 'worst single', l2: 'increment' },
    { x: 414, v: 2, c: '#2563eb', l1: 'amortized', l2: 'bound' },
    { x: 488, v: 1.875, c: '#059669', l1: 'true', l2: 'average' },
  ]
  for (const b of bars) {
    const h = b.v * unit
    out += `<rect x="${b.x}" y="${r1(base - h)}" width="${barW}" height="${r1(h)}" rx="3" fill="${b.c}"/>`
    out += txt(b.x + barW / 2, base - h - 6, String(b.v), b.c, 11.5, 'middle', 700)
    out += txt(b.x + barW / 2, 262, b.l1, '#334155', 10.5, 'middle', 700)
    out += txt(b.x + barW / 2, 276, b.l2, '#334155', 10.5, 'middle')
  }
  out += `<line x1="44" y1="${base}" x2="${W - 12}" y2="${base}" stroke="#94a3b8" stroke-width="1.5"/>`
  out += txt(W / 2, H - 10, 'the tall red bar is real and rare; the short bars are the honest price over the whole run', '#64748b', 10.5, 'middle')
  return svgWrap(
    W,
    H,
    'Two bar panels on one scale. Left, the growing shelf over sixteen inserts: the worst single insert costs nine steps, the amortized cost is three and the true average is 1.9375. Right, the four-bit counter over sixteen increments: the worst single increment flips four bits, the amortized bound is two and the true average is 1.875.',
    out,
  )
}

blocks01b = [
  { kind: 'heading', text: 'A Counter Made of Light Switches' },
  { kind: 'para', text: 'Here is the second toy. Picture a row of four light switches. Each switch is a **bit**: off is 0 and on is 1. Together they show a number. 0000 is zero. 0001 is one. 0010 is two. A counter built this way is a **binary counter**.' },
  { kind: 'para', text: 'Adding one is a little dance. Look at the rightmost switch. If it is off, turn it on. Done. If it is on, turn it off and carry one step to the left. Repeat until you find an off switch.' },
  { kind: 'algorithm', title: 'Adding one to a row of switches', lines: [
    { code: 'INCREMENT(A)                        // A[0] is the rightmost switch' },
    { code: 'i = 0' },
    { code: 'while i is inside A and A[i] == 1:   // a run of on switches', note: 'each on switch is turned off: one flip' },
    { code: '    A[i] = 0' },
    { code: '    i = i + 1' },
    { code: 'if i is inside A:' },
    { code: '    A[i] = 1                        // the first off switch turns on: one flip', note: 'if the run of on switches reaches the left end, the carry falls off the row' },
  ], note: 'On a 4-bit counter the last dance turns 1111 into 0000. The carry that falls off the end is the carry-out, and it is not a bit flip.' },
  { kind: 'para', text: 'The cost of a dance is the number of **flips**. A flip is one switch changing, either way. Adding one to 0011 flips three switches: two are turned off and one is turned on.' },
  { kind: 'para', text: 'Now run the dance 16 times. Start at 0000, climb to 1111, and take one more step. Count the flips switch by switch.' },
  { kind: 'table', caption: 'Flips of a 4-bit counter over 16 increments: [16, 8, 4, 2] flips = 30 in all.', head: ['Switch', 'Flips in 16 increments', 'Why'], rows: [
    ['bit 0 (rightmost)', '16', 'it changes on every single increment'],
    ['bit 1', '8', 'it changes on every second increment'],
    ['bit 2', '4', 'it changes on every fourth increment'],
    ['bit 3 (leftmost)', '2', 'it changes on every eighth increment'],
    ['All four switches', '30', '16 + 8 + 4 + 2 = 30 flips'],
  ] },
  { kind: 'figure', caption: 'A 4-bit counter after each of the 16 increments. Green cells are switched on and red cells are switched off. The flips per bit are [16, 8, 4, 2], which is 30 flips in all.', svg: figCounterSvg() },
  { kind: 'para', text: 'The rightmost switch works hard: 16 flips. Its neighbour works half as much: 8 flips. Then 4, then 2. The flips per bit are [16,8,4,2] flips = 30 in all. Divide by the 16 increments. The amortized cost is 1.875 flips per increment.' },
  { kind: 'para', text: 'What is the worst single dance? Four flips, and it happens twice. Going from 0111 to 1000 flips four switches. Going from 1111 to 0000 also flips four. The fifth change, the carry-out, falls off the end of the row. The carry-out is not a bit flip.' },
  { kind: 'para', text: 'So the worst single increment costs 4 flips. The average is 1.875. Once again the scary moment is real, and rare.' },
  { kind: 'terms', items: [
    { term: 'Binary counter', def: 'A row of bits that stores a number and adds one by flipping bits from right to left. Our register has four bits, so it counts from 0000 up to 1111 and then rolls over.' },
    { term: 'Bit flip', def: 'One bit changing its value, from 0 to 1 or from 1 to 0. It is the unit of cost for the counter, as one step is for the shelf.' },
    { term: 'Carry-out', def: 'The one that would be carried past the leftmost bit when the whole register is full of ones. It leaves no bit changed, so it is not a bit flip.' },
    { term: 'Rollover', def: 'The increment that turns 1111 into 0000 on a 4-bit register. It flips four bits and drops the carry-out.' },
    { term: 'Bound', def: 'A number that a total cost is promised not to exceed. An amortized bound is a limit on the whole sequence, stated per operation.' },
  ] },
  { kind: 'para', text: 'The accounting method has a neat trick for the counter. Charge 2 coins per increment. One coin pays for turning a switch on. The other coin sits on that switch. Later, when the switch must turn off, the coin on it pays the bill. Every on switch carries a coin, so every turn-off is already paid for.' },
  { kind: 'para', text: 'Run it on our register. Sixteen increments bring 32 coins. The flips cost 30. Two coins remain, and the bank never dipped below zero.' },
  { kind: 'para', text: 'The potential method works here too. Let the score be the number of on switches. A plain increment turns on one more switch than it turns off. The score rises by 1, so the amortized cost is 2 flips. The rollover from 1111 to 0000 turns off four switches and turns on none. The score falls by 4, so its amortized cost is 0. The rollover is a free ride, paid for by everything before it.' },
  { kind: 'figure', caption: 'Amortized cost against the worst single operation. On the left, the growing shelf: the worst insert costs 9, the amortized cost is 3 and the true average is 1.9375. On the right, the 4-bit counter: the worst increment flips 4 bits, the amortized bound is 2 and the true average is 1.875.', svg: figContrastSvg() },
  { kind: 'heading', text: 'Three Methods, One Promise' },
  { kind: 'para', text: 'Step back and look at the three methods. They are three ways of keeping the same books. The aggregate method splits one bill. The accounting method collects pocket money. The potential method watches a ball on a hill. All three answer one question. How expensive is a whole run, per operation?' },
  { kind: 'table', caption: 'The three methods on our two toys: different bookkeeping, the same kind of promise.', head: ['Method', 'Home picture', 'What you find', 'Growing shelf, 16 inserts', '4-bit counter, 16 increments'], rows: [
    ['Aggregate', 'Split the whole bill equally', 'The total cost, then divide by the number of operations', '31/16 = 1.9375 steps per insert', '30/16 = 1.875 flips per increment'],
    ['Accounting', 'Pocket money in a piggy bank', 'A charge per operation; the credit never goes below zero', 'Charge 3; min credit 2; 17 left at the end', 'Charge 2; the bank never goes below zero'],
    ['Potential', 'A ball on a hill', 'A score for each state; the end is at least as high as the start', 'Phi = 2n - m; amortized cost 3 every insert', 'Phi = number of on bits; 2 per increment, 0 on the rollover'],
  ] },
  { kind: 'callout', tone: 'theorem', title: 'The promise of amortized analysis', text: 'For any sequence of operations, a valid set of amortized costs satisfies this: the sum of the amortized costs is at least the sum of the actual costs. The accounting method earns this by keeping the credit at zero or above at every moment. The potential method earns it whenever the final potential is at least the first. In five-year-old words: if the money jar is never in debt, or the ball ends no lower than it started, then the pocket money we set aside was always enough.' },
  { kind: 'para', text: 'Which method should you reach for? Here is a simple guide.' },
  { kind: 'list', marker: 'roman', items: [
    'Need only a total? Use the aggregate method. Add everything and divide. It is the simplest, and it gives the exact average for that run.',
    'Do different operations cost different amounts? Use the accounting method. Give each kind of operation its own charge. Then check that the credit never goes negative.',
    'Is the structure hard to put coins on? Use the potential method. Give the whole structure one score. It is the most flexible of the three.',
    'Whatever you choose, check validity. Credit at zero or above, or a final potential at least as high as the first. Without that check, the bound is only a wish.',
    'Expect more than one right answer. Any valid bound will do. Pick the simplest one you can prove.',
  ] },
  { kind: 'callout', tone: 'insight', title: 'A bound, not a single truth', text: 'The three methods gave three numbers for the shelf: 1.9375, 3 and 3. All three are correct. None of them is "the" amortized cost. An amortized cost is a bound on a total, and bounds come in many sizes.' },
  { kind: 'para', text: 'The exact average even moves with the length of the run. Stop after 8 inserts and it is 1.875. Stop after 15 and it is 2. Stop after 16 and it is 1.9375. Stop after 17, just after a big move, and it is 48/17, about 2.82.' },
  { kind: 'para', text: 'So no number below 3 works for every length. Right after each doubling, the average creeps closer and closer to 3. That is why the accounting and potential methods charge 3.' },
  { kind: 'callout', tone: 'warn', title: 'Not average case, and not a promise about one operation', text: 'Two mix-ups trip up almost everyone. First, an amortized bound is not an average-case bound. An average-case bound assumes the inputs are random in some way. An amortized bound assumes nothing: it holds for every sequence, even one chosen by someone trying to be difficult. Second, an amortized cost is not a limit on any single operation. The ninth insert really costs nine steps. An amortized cost is a promise about the total, never about one operation.' },
  { kind: 'para', text: 'So return to the piggy bank. Nobody promises that each week is cheap. The promise is about the year. If the small coins of the quiet weeks cover the one big bill, the saving plan is sound. Amortized analysis is that promise, written with three kinds of bookkeeping.' },
  { kind: 'callout', tone: 'insight', title: 'The register, in one breath', text: 'Sixteen inserts make copy moves 15 and a total cost 31. The aggregate amortized cost is 31/16 = 1.9375, with doubling inserts [2,3,5,9]. The accounting method uses charge 3: min credit 2, credit 17 at n=16 and 9 at n=8. The potential method uses Phi = 2n - m: Phi(0) = -1, amortized 3 every insert, Phi(9) = 2 and Phi(16) = 16. The binary counter gives [16,8,4,2] flips = 30, so 1.875 amortized, with worst single 4.' },
  { kind: 'callout', tone: 'historical', title: 'A word from the counting house', text: 'To amortize a debt is to pay it off in small instalments, and bookkeepers used the word long before programmers did. Computer scientists borrowed it in the 1980s. The name is credited to Daniel Sleator and Robert Tarjan. Robert Tarjan\'s 1985 survey paper, Amortized Computational Complexity, gathered the accounting and potential methods in one place. In five-year-old words: grown-ups already had a word for paying a big bill little by little, and programmers borrowed it for paying for slow steps little by little.' },
  { kind: 'callout', tone: 'exam', title: 'Exam map', text: 'GATE-style questions on amortized analysis usually take four shapes. (1) A numerical on a doubling table: the total number of moves or the amortized cost per insert. (2) A binary-counter count, where the trap is the carry-out. (3) A concept question on which method assigns a fixed charge, or on what makes a potential function valid. (4) A true-or-false statement that mixes "amortized" with "average case". These are exam-style patterns, not questions from any real past paper. Our 16-insert register is a good self-test: 15 moves, total 31, average 1.9375, charge 3.' },
  { kind: 'formula', name: 'Aggregate amortized cost', latex: '\\hat{c} = \\frac{1}{n} \\sum_{i=1}^{n} c_i', note: 'Add the real cost of every operation in a sequence, then divide by the number of operations. On our shelf: 31/16 = 1.9375.' },
  { kind: 'formula', name: 'Accounting validity', latex: '\\sum_{i=1}^{n} \\hat{c}_i \\ge \\sum_{i=1}^{n} c_i', note: 'Charges are valid if the credit never goes negative at any point. With charge 3 on our shelf the smallest balance is min credit 2.' },
  { kind: 'formula', name: 'Amortized cost in the potential method', latex: '\\hat{c}_i = c_i + \\Phi(D_i) - \\Phi(D_{i-1})', note: 'The real cost plus the change in potential. For our shelf every insert comes out at amortized 3.' },
  { kind: 'formula', name: 'Telescoping total', latex: '\\sum_{i=1}^{n} \\hat{c}_i = \\sum_{i=1}^{n} c_i + \\Phi(D_n) - \\Phi(D_0)', note: 'The middle potentials cancel in pairs. The amortized total bounds the real total whenever the final potential is at least the first.' },
  { kind: 'formula', name: 'Potential of the doubling shelf', latex: '\\Phi = 2n - m', note: 'Twice the number of toys minus the capacity. It starts at Phi(0) = -1 and reaches Phi(16) = 16, so it is a valid potential.' },
  { kind: 'formula', name: 'Cost of n inserts into a doubling shelf', latex: '\\sum_{i=1}^{n} c_i \\le 3n - 3 < 3n', note: 'The moves form a doubling chain 1 + 2 + 4 + ..., which stays below 2n. So inserts cost less than 3 each, amortized, for every length of run.' },
  { kind: 'formula', name: 'Flips of a k-bit counter', latex: '\\text{total flips} = 2^{k+1} - 2 \\quad\\Rightarrow\\quad \\text{amortized} = 2 - \\frac{2}{2^{k}} < 2', note: 'After a full sweep of a k-bit register each bit flips half as often as its neighbour. Our 4-bit run gives [16, 8, 4, 2] flips = 30, so 1.875 each. A 5-bit run gives 62 flips, so 1.9375 each.' },
  { kind: 'quiz', title: 'Check yourself: the three methods', items: [
    { q: 'A toy shelf starts with room for 1 toy and doubles each time it fills. How many toys are moved in total during the first 16 inserts?', options: [
      '15 toys: 1 + 2 + 4 + 8, moved at inserts 2, 3, 5 and 9',
      '16 toys: one move for every insert',
      '8 toys: only the last and biggest move counts',
      '31 toys: every insert and every move added together',
      '0 toys: the shelf never fills up',
    ], answer: 0, explain: 'The shelf doubles at inserts 2, 3, 5 and 9, moving 1, 2, 4 and 8 toys, which is copy moves 15. Option 1 mistakes placing a toy for moving one. Option 2 counts only the last move. Option 3 is the total cost 31, which also includes the 16 placements. Option 4 forgets that the shelf really does fill.' },
    { q: 'What is the aggregate amortized cost per insert for those 16 inserts?', options: [
      '31 steps, because that is what the whole run costs',
      '31/16 = 1.9375 steps, the total cost shared out by 16',
      '3 steps, because that is the charge in the accounting method',
      '9 steps, because the ninth insert is the most expensive',
      '2 steps, because most inserts cost about 2',
    ], answer: 1, explain: 'The aggregate method divides the total cost 31 by the 16 inserts, giving 31/16 = 1.9375. Option 0 is the whole bill, not a share. Option 2 is the accounting and potential charge, a bound rather than this exact average. Option 3 is the worst single insert. Option 4 is a guess: most inserts cost exactly 1.' },
    { q: 'With the potential Phi = 2n - m, what is the amortized cost of the insert that doubles the shelf from capacity 8 to 16?', options: [
      '9, the number of steps it really takes',
      '17, the credit left after 16 inserts',
      '−6, the drop in the potential',
      '6, the size of the drop without its sign',
      '3, because the real cost 9 plus the potential change (2 − 8) is 3',
    ], answer: 4, explain: 'This is the ninth insert: it moves 8 toys and places 1, so its real cost is 9. The potential falls from Phi(8) = 8 to Phi(9) = 2, a change of −6, and 9 + (−6) = 3. Option 0 stops at the real cost. Option 1 is a credit from the accounting bank. Options 2 and 3 quote the potential change alone and forget to add the real cost.' },
    { q: 'Which statement about the potential Phi = 2n - m for our shelf is correct?', options: [
      'Phi is 0 at the start, because the shelf is empty',
      'Phi never changes on an insert that doubles the shelf',
      'Phi(9) = 16 and Phi(16) = 2, because the score falls as the shelf fills',
      'Phi becomes negative after every doubling',
      'Phi(0) = -1, Phi(9) = 2 and Phi(16) = 16, and the score never falls below its start',
    ], answer: 4, explain: 'The shelf is born with n = 0 toys and m = 1 slot, so Phi(0) = -1. After 9 inserts it reads 2, after 16 it reads 16, and it never drops below −1, so it is a valid potential. Option 0 forgets the one empty slot. Option 1 is false: doubling inserts lower the score. Option 2 swaps the two readings. Option 3 is false: after the first insert the score is never below 1.' },
    { q: 'A 4-bit counter starts at 0000 and is incremented 16 times. Which count is right?', options: [
      'Bit 0 flips 16 times, and that is also the total number of flips',
      'The worst single increment flips all 16 bits',
      'Every increment flips exactly 2 bits',
      'The bits flip [16,8,4,2] times, 30 flips in all, so the amortized cost is 1.875',
      'The carry-out of 1111 → 0000 counts as a fifth flip',
    ], answer: 3, explain: 'Bit 0 flips on every increment, bit 1 on every second one, and so on, giving [16,8,4,2] flips, 30 in all, and 30/16 = 1.875. Option 0 forgets the other three bits. Option 1 confuses 16 increments with 16 bits: the register has only 4. Option 2 is false: most increments flip just 1 bit. Option 4 is false: the carry-out falls off the end and is not a bit flip.' },
  ] },
]
}

let blocks01c: Block[]
{ // seat 01 part c (CS RUN 79 swarm)

/* ================================================================== */
/* 9.1 AMORTIZED ANALYSIS: THE THREE METHODS — CS RUN 79, seat alg01.   */
/* Part C: the exercises block, L1/L2/L3 with 4/4/4 questions. Every     */
/* solution is a 3-5 step Sol./Now,/So,/Hence chain with no step        */
/* numbers. Numbers are the pin engine's (pin_check_alg9.py 9.1) plus   */
/* hand-checked follow-ons: 8 inserts cost 15 (1.875); charge 2 goes to */
/* -2 at insert 5; grow-by-one costs 36 for 8 inserts; total cost of n  */
/* inserts is at most 3n - 3; a 5-bit register gives [32,16,8,4,2] = 62 */
/* flips (1.9375, worst single 5). Four solution figures.               */
/* ================================================================== */

/* ---------- tiny SVG helpers (module-private) ---------- */
type Anchor = 'start' | 'middle' | 'end'
const r1 = (v: number): string => (Math.round(v * 10) / 10).toString()
function txt(x: number, y: number, s: string, fill: string, size = 10.5, anchor: Anchor = 'start', weight = 400): string {
  return `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}">${s}</text>`
}
function svgWrap(w: number, h: number, label: string, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`
}

/* ---------- Solution figure — the 31/16 aggregate walk ---------- */
function solAggregateSvg(): string {
  const W = 520
  const H = 170
  const y = 56
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 20, 'The aggregate walk: 31 steps shared by 16 inserts', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 36, 'blue step = a toy placed · red step = a toy moved', '#64748b', 10.5, 'middle')
  let x = 8
  const blueStart = x
  for (let k = 0; k < 16; k++) {
    out += `<rect x="${x}" y="${y}" width="13" height="13" rx="2.5" fill="#2563eb"/>`
    x += 15
  }
  const blueEnd = x - 2
  x += 8
  const redStart = x
  for (const g of [1, 2, 4, 8]) {
    for (let k = 0; k < g; k++) {
      out += `<rect x="${x}" y="${y}" width="13" height="13" rx="2.5" fill="#dc2626"/>`
      x += 15
    }
    x += 6
  }
  const redEnd = x - 8
  out += `<line x1="${blueStart}" y1="${y + 20}" x2="${blueEnd}" y2="${y + 20}" stroke="#2563eb" stroke-width="1.5"/>`
  out += `<line x1="${redStart}" y1="${y + 20}" x2="${redEnd}" y2="${y + 20}" stroke="#dc2626" stroke-width="1.5"/>`
  out += txt((blueStart + blueEnd) / 2, 96, '16 inserts × 1 step = 16', '#2563eb', 10.5, 'middle', 700)
  out += txt((redStart + redEnd) / 2, 96, 'moves: 1 + 2 + 4 + 8 = 15', '#dc2626', 10.5, 'middle', 700)
  out += txt(W / 2, 126, '16 + 15 = 31 steps in all', '#1e293b', 12.5, 'middle', 700)
  out += txt(W / 2, 154, 'fair share: 31 ÷ 16 = 1.9375 steps for each of the 16 inserts', '#059669', 12.5, 'middle', 700)
  return svgWrap(
    W,
    H,
    'Thirty-one small squares in one row. The first sixteen are blue, one for each toy placed. The remaining fifteen are red, in groups of one, two, four and eight, for the toys moved at the four doublings. Sharing all thirty-one steps among sixteen inserts gives 1.9375 steps each.',
    out,
  )
}

/* ---------- Solution figure — the counter-flip staircase ---------- */
function solCounterSvg(): string {
  const W = 584
  const H = 250
  const flips = [1, 2, 1, 3, 1, 2, 1, 4, 1, 2, 1, 3, 1, 2, 1, 4]
  const x0 = 44
  const colW = 27
  const barW = 20
  const base = 186
  const unit = 24
  const xEnd = x0 + 16 * colW
  const yAvg = base - 1.875 * unit
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 20, 'Flips on each of the 16 increments of a 4-bit counter', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 36, 'the pattern 1, 2, 1, 3, 1, 2, 1, 4 repeats, and the last step rolls over', '#64748b', 10.5, 'middle')
  out += `<line x1="${x0 - 4}" y1="${r1(yAvg)}" x2="${xEnd}" y2="${r1(yAvg)}" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5 4"/>`
  out += txt(xEnd + 8, yAvg + 3.8, 'average 1.875', '#dc2626', 10.5, 'start', 700)
  flips.forEach((f, k) => {
    const i = k + 1
    const x = x0 + k * colW + (colW - barW) / 2
    const h = f * unit
    const tall = f === 4
    out += `<rect x="${r1(x)}" y="${r1(base - h)}" width="${barW}" height="${h}" rx="2" fill="${tall ? '#7c3aed' : '#cbd5e1'}"/>`
    out += txt(x + barW / 2, base - h - 4, String(f), tall ? '#7c3aed' : '#334155', 10.5, 'middle', 700)
    out += txt(x + barW / 2, base + 16, String(i), tall ? '#dc2626' : '#334155', 10.5, 'middle', tall ? 700 : 400)
  })
  out += txt(x0 + 7 * colW + colW / 2, base - 4 * unit - 20, '0111 → 1000', '#7c3aed', 10.5, 'middle', 700)
  out += txt(x0 + 15 * colW + colW / 2, base - 4 * unit - 20, '1111 → 0000', '#7c3aed', 10.5, 'middle', 700)
  out += `<line x1="${x0 - 8}" y1="${base}" x2="${xEnd + 6}" y2="${base}" stroke="#94a3b8" stroke-width="1.5"/>`
  out += txt(W / 2, H - 26, '16 + 8 + 4 + 2 = 30 flips in all → 30 ÷ 16 = 1.875 flips per increment', '#334155', 10.5, 'middle', 700)
  out += txt(W / 2, H - 10, 'the two tallest bars are the worst single increment: 4 flips each', '#64748b', 10.5, 'middle')
  return svgWrap(
    W,
    H,
    'Bar chart of the flips on each of sixteen increments of a four-bit counter: one, two, one, three, one, two, one, four, then the same again. The two violet bars of height four are the eighth and sixteenth increments. A red dashed line marks the average of 1.875 flips.',
    out,
  )
}

/* ---------- Solution figure — insert 9 through the potential ---------- */
function solInsert9Svg(): string {
  const W = 520
  const H = 172
  const cards = [
    { x: 14, bg: '#fee2e2', head: 'real cost', big: '9', ink: '#dc2626', note: '8 moves + 1 place' },
    { x: 185, bg: '#dbeafe', head: 'Phi before → after', big: '8 → 2', ink: '#7c3aed', note: 'change = 2 − 8 = −6' },
    { x: 356, bg: '#dcfce7', head: 'amortized cost', big: '3', ink: '#059669', note: '9 + (2 − 8) = 3' },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 20, 'Insert 9 through the potential method: Phi = 2n - m', '#1e293b', 12, 'middle', 700)
  for (const c of cards) {
    out += `<rect x="${c.x}" y="40" width="150" height="96" rx="8" fill="${c.bg}" stroke="#94a3b8" stroke-width="1"/>`
    out += txt(c.x + 12, 60, c.head, '#334155', 10.5, 'start', 700)
    out += txt(c.x + 12, 92, c.big, c.ink, 20, 'start', 700)
    out += txt(c.x + 12, 120, c.note, '#334155', 10.5, 'start')
  }
  out += txt(174.5, 94, '+', '#334155', 18, 'middle', 700)
  out += txt(345.5, 94, '+', '#334155', 18, 'middle', 700)
  out += txt(W / 2, 158, 'the doubling insert spends stored potential: real cost 9, charge still 3', '#64748b', 10.5, 'middle')
  return svgWrap(
    W,
    H,
    'Three cards for the ninth insert. The real cost is 9: eight moves plus one place. The potential falls from 8 to 2, a change of minus 6. The amortized cost is 9 plus minus 6, which is 3.',
    out,
  )
}

/* ---------- Solution figure — two increments of the counter ---------- */
function solCounterPhiSvg(): string {
  const W = 520
  const H = 196
  const rows = [
    { y: 50, before: [0, 1, 1, 1], after: [1, 0, 0, 0], text: 'cost 4 · Phi 3 → 1 · amortized 4 − 2 = 2' },
    { y: 104, before: [1, 1, 1, 1], after: [0, 0, 0, 0], text: 'cost 4 · Phi 4 → 0 · amortized 4 − 4 = 0' },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 20, 'Two increments through the potential Phi = number of on bits', '#1e293b', 12, 'middle', 700)
  for (const r of rows) {
    r.before.forEach((b, k) => {
      out += `<rect x="${14 + k * 22}" y="${r.y}" width="18" height="18" rx="3" fill="${b === 1 ? '#059669' : '#e2e8f0'}"/>`
      out += txt(23 + k * 22, r.y + 13.5, String(b), b === 1 ? '#ffffff' : '#64748b', 10.5, 'middle', 700)
    })
    out += txt(108, r.y + 14, '→', '#334155', 14, 'start', 700)
    r.after.forEach((b, k) => {
      out += `<rect x="${128 + k * 22}" y="${r.y}" width="18" height="18" rx="3" fill="${b === 1 ? '#059669' : '#e2e8f0'}"/>`
      out += txt(137 + k * 22, r.y + 13.5, String(b), b === 1 ? '#ffffff' : '#64748b', 10.5, 'middle', 700)
    })
    out += txt(232, r.y + 14, r.text, '#334155', 10.5, 'start', 700)
  }
  out += txt(W / 2, 176, 'fifteen ordinary increments at 2, plus one rollover at 0, give 30: the true total', '#64748b', 10.5, 'middle')
  return svgWrap(
    W,
    H,
    'Two rows of four bit cells. The first row shows 0111 becoming 1000: cost four flips, potential falling from three to one, amortized cost two. The second row shows 1111 becoming 0000: cost four flips, potential falling from four to zero, amortized cost zero.',
    out,
  )
}

blocks01c = [
  { kind: 'exercises', title: 'Exercises: Amortized Analysis, the Three Methods', sets: [
    { level: 'L1', questions: [
      { q: 'Our toy shelf is born with room for one toy. List the inserts at which it doubles during the first 16 inserts, and the number of toys moved each time.', solution: [
        'The shelf doubles exactly when an insert arrives and every slot is taken.',
        'Now, walk the loads: it holds 1 of 1 at insert 2, 2 of 2 at insert 3, 4 of 4 at insert 5 and 8 of 8 at insert 9.',
        'So, the moves are 1, 2, 4 and 8 toys, and the capacity becomes 2, 4, 8 and 16.',
        'Hence the doubling inserts are [2, 3, 5, 9], with copy moves 15 in all.',
      ], answer: 'doubling inserts [2, 3, 5, 9], moving 1, 2, 4 and 8 toys: 15 moves' },
      { q: 'Use the aggregate method to find the amortized cost per insert over the first 16 inserts.', solution: [
        'Every insert places one toy, which is 16 steps.',
        'Now, add the moves at the four doublings: 1 + 2 + 4 + 8 = 15 steps.',
        'So, the total cost is 16 + 15 = 31 steps.',
        'Hence the aggregate amortized cost is 31/16 = 1.9375 steps per insert.',
      ], answer: 'total cost 31, so 31/16 = 1.9375 steps per insert', figures: [
        { caption: 'The aggregate walk: 16 blue steps for placing toys and 15 red steps for moving them make 31 steps, shared by 16 inserts.', svg: solAggregateSvg() },
      ] },
      { q: 'The accounting method charges 3 coins per insert. How much credit is in the bank after 8 inserts and after 16 inserts?', solution: [
        'Each insert pays 3 coins, so 8 inserts bring 24 coins.',
        'Now, the first 8 inserts really cost 8 + 1 + 2 + 4 = 15 coins.',
        'So, after 8 inserts the bank holds 24 − 15 = 9 coins. After 16 inserts it has been given 48 coins and has paid 31, so it holds 17.',
        'Hence the credit is 9 at n=8 and 17 at n=16, and it was never negative along the way.',
      ], answer: 'credit 9 after 8 inserts and 17 after 16 inserts' },
      { q: 'A 4-bit counter starts at 0000 and is incremented 16 times. How many times does each bit flip, how many flips is that in all, and what is the amortized cost per increment?', solution: [
        'Bit 0 changes on every increment, which is 16 flips. Bit 1 changes on every second increment, which is 8 flips.',
        'Now, bit 2 changes on every fourth increment, 4 flips, and bit 3 on every eighth, 2 flips.',
        'So, the flips per bit are [16, 8, 4, 2], which is 30 flips in all.',
        'Hence the amortized cost is 30/16 = 1.875 flips per increment.',
      ], answer: 'flips [16, 8, 4, 2] = 30, so 1.875 flips per increment', figures: [
        { caption: 'The counter-flip staircase: each bar is the number of flips on one increment. The tallest bars, 4 flips, come at the eighth and sixteenth increments.', svg: solCounterSvg() },
      ] },
    ] },
    { level: 'L2', questions: [
      { q: 'Use the potential Phi = 2n - m to compute the amortized cost of the ninth insert, the one that doubles the shelf from capacity 8 to 16.', solution: [
        'Before the ninth insert the shelf holds 8 toys in 8 slots, so Phi(8) = 2 × 8 − 8 = 8.',
        'Now, the insert moves 8 toys and places 1, so its real cost is 9. Afterwards it holds 9 toys in 16 slots, so Phi(9) = 18 − 16 = 2.',
        'So, the amortized cost is the real cost plus the change in potential: 9 + (2 − 8).',
        'Hence the ninth insert has amortized cost 3, exactly like every other insert.',
      ], answer: 'amortized cost 9 + (2 − 8) = 3', figures: [
        { caption: 'The ninth insert as three cards: real cost 9, potential falling from 8 to 2, amortized cost 3.', svg: solInsert9Svg() },
      ] },
      { q: 'Our potential starts at Phi(0) = -1 instead of 0. Explain why this does not break the potential method.', solution: [
        'The method needs only one condition: the final potential must be at least the first.',
        'Now, the shelf is born with 0 toys and 1 slot, so Phi(0) = 2 × 0 − 1 = -1. After the first insert the score is 1, and it never falls below 1 again.',
        'So, every sequence ends with a potential of at least -1, and the condition always holds.',
        'Hence the bound is valid: the 16 inserts have amortized total 48, which covers the real cost 31 plus the rise 16 − (-1) = 17.',
      ], answer: 'valid, because the potential never falls below its starting value of -1' },
      { q: 'A friend suggests growing the shelf by just one slot each time it fills. Count the total cost of the first 8 inserts for the friend\'s rule and for doubling.', solution: [
        'With one extra slot each time, insert number i finds i − 1 toys to move, for i = 2 to 8.',
        'Now, the moves are 1 + 2 + 3 + 4 + 5 + 6 + 7 = 28, so the total cost is 8 + 28 = 36 steps.',
        'So, with doubling the moves are 1 + 2 + 4 = 7 and the total cost is 8 + 7 = 15 steps.',
        'Hence the friend\'s rule costs 36 steps against 15 for doubling: 4.5 steps per insert against 1.875, and the gap keeps growing.',
      ], answer: '36 steps against 15 steps: 4.5 against 1.875 steps per insert' },
      { q: 'Show that charging only 2 coins per insert is not a valid accounting scheme for the doubling shelf.', solution: [
        'Track the bank: insert 1 brings 2 and pays 1, leaving 1. Insert 2 brings 2, pays a move of 1 and a place of 1, leaving 1.',
        'Now, insert 3 brings 2 and pays 2 + 1 = 3, leaving 0. Insert 4 brings 2 and pays 1, leaving 1.',
        'So, insert 5 brings 2 and must pay 4 moves plus 1 place: the bank falls to 1 + 2 − 5 = -2.',
        'Hence the credit becomes negative at the fifth insert, so a charge of 2 cannot pay for the run. Three is the smallest whole-number charge that always works.',
      ], answer: 'with charge 2 the bank reaches −2 at the fifth insert, so the scheme is invalid' },
    ] },
    { level: 'L3', questions: [
      { q: 'Prove that the total cost of n inserts into a doubling shelf is less than 3n for every n, not only for n = 16.', solution: [
        'The moves happen at inserts 2, 3, 5, 9 and so on, and each move copies 1, 2, 4, 8, ... toys: a doubling chain.',
        'Now, a doubling chain adds up to one less than its next term: 1 + 2 + 4 + 8 = 15 = 16 − 1. If the largest move copies m toys, the moves total 2m − 1.',
        'So, the largest move copies at most n − 1 toys, because that many toys are on the shelf just before the insert that triggers it. The moves total at most 2(n − 1) − 1 = 2n − 3.',
        'Hence the total cost is at most n + 2n − 3 = 3n − 3, which is less than 3n, and the amortized cost is below 3 for every n.',
      ], answer: 'total cost at most 3n − 3, hence less than 3n, and amortized cost below 3 for every n' },
      { q: 'For the 4-bit counter, take the potential Phi to be the number of on bits. Find the amortized cost of the increment 0111 → 1000 and of the last increment 1111 → 0000.', solution: [
        'Going from 0111 to 1000 turns off three bits and turns on one, so the real cost is 4 flips.',
        'Now, the number of on bits falls from 3 to 1, so the change in potential is 1 − 3 = -2.',
        'So, the amortized cost is 4 + (−2) = 2. The rollover from 1111 to 0000 also costs 4, but its potential falls from 4 to 0, so its amortized cost is 4 + (−4) = 0.',
        'Hence fifteen ordinary increments at 2 plus one rollover at 0 give 30, exactly the real total, as it must be: the potential starts and ends at 0.',
      ], answer: 'amortized cost 2 for 0111 → 1000 and 0 for the rollover 1111 → 0000', figures: [
        { caption: 'Two increments as potential cards: 0111 → 1000 costs 4 and drops the potential by 2; the rollover 1111 → 0000 costs 4 and drops it by 4.', svg: solCounterPhiSvg() },
      ] },
      { q: 'After 16 inserts the accounting bank holds 17 coins, but the potential reads Phi(16) = 16. Explain the difference of 1.', solution: [
        'Both methods charged 3 per insert, so both collected 48 coins over the 16 inserts.',
        'Now, the real work cost 31 coins, so 48 − 31 = 17 coins are unspent in the accounting bank.',
        'So, the potential method books the same 17 as a rise in score: 16 − (-1) = 17. Its bank started one point in debt, because the shelf was born with one empty slot.',
        'Hence the two banks differ by exactly that starting debt: 17 − 16 = 0 − (-1) = 1. They measure the same savings from different starting lines.',
      ], answer: 'both saved 17; the potential shows 16 only because it started at -1' },
      { q: 'Predict, then check: a 5-bit counter starts at 00000 and is incremented 32 times. How often does each bit flip, how many flips in all, what is the amortized cost, and what is the worst single increment?', solution: [
        'The pattern halves from right to left: bit 0 flips 32 times, bit 1 16 times, bit 2 8 times, bit 3 4 times and bit 4 2 times.',
        'Now, the total is 32 + 16 + 8 + 4 + 2 = 62 flips.',
        'So, the amortized cost is 62/32 = 1.9375 flips per increment. The worst single increment flips 5 bits: 01111 → 10000 at the sixteenth step, and 11111 → 00000 at the last step with the carry-out dropped.',
        'Hence the register reads [32, 16, 8, 4, 2]: 62 flips, 1.9375 each, and a worst single increment of 5 flips.',
      ], answer: 'flips [32, 16, 8, 4, 2] = 62, amortized 1.9375, worst single increment 5 flips' },
    ] },
  ] },
]
}

let blocks02a: Block[]
{ // seat 02 part a (CS RUN 79 swarm)

/* ================================================================== */
/* 9.2 STRING MATCHING: KMP AND RABIN-KARP — CS RUN 79, seat alg02.     */
/* Part A: the letter and the name, the naive scan (16 = 7 + 1 + 8 on   */
/* T = ababababca, P = abababca), the prefix function                   */
/* pi(abababca) = [0,0,1,2,3,4,0,1], the KMP walk (shift 2, 10          */
/* comparisons, 1 fall-back) and the table builder. 4 body figures.     */
/* Every number is the pin engine's (pin_check_alg9.py, section 9.2).   */
/* Born-ELI5 per amendment 17. SVG builders are module-private.         */
/* ================================================================== */

/* ---------- tiny SVG helpers (module-private) ---------- */
type Anchor = 'start' | 'middle' | 'end'
type CellKind = 't' | 'm' | 'x' | 's'
interface CellSpec {
  ch: string
  fill: string
  stroke: string
  ink: string
}
const r1 = (v: number): string => (Math.round(v * 10) / 10).toString()
const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
function txt(x: number, y: number, s: string, fill: string, size = 10.5, anchor: Anchor = 'start', weight = 400): string {
  return `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}">${esc(s)}</text>`
}
function box(x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1, rx = 4): string {
  return `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}
function line(x1: number, y1: number, x2: number, y2: number, stroke: string, sw = 1, dash?: string): string {
  return `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
function arrow(x1: number, y1: number, x2: number, y2: number, color: string, sw = 2): string {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const head = 9
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI
  return (
    line(x1, y1, x2 - ux * (head - 1), y2 - uy * (head - 1), color, sw) +
    `<polygon points="0,0 ${-head},${head / 2} ${-head},${-head / 2}" fill="${color}" transform="translate(${r1(x2)} ${r1(y2)}) rotate(${r1(ang)})"/>`
  )
}
function svgWrap(w: number, h: number, label: string, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">${body}</svg>`
}
function mk(kind: CellKind, ch: string): CellSpec {
  if (kind === 't') return { ch, fill: '#dbeafe', stroke: '#2563eb', ink: '#1e293b' }
  if (kind === 'm') return { ch, fill: '#dcfce7', stroke: '#059669', ink: '#1e293b' }
  if (kind === 'x') return { ch, fill: '#fee2e2', stroke: '#dc2626', ink: '#1e293b' }
  return { ch, fill: '#ffffff', stroke: '#cbd5e1', ink: '#94a3b8' }
}
function cell(x: number, y: number, w: number, h: number, c: CellSpec, size = 13, sw = 1.5): string {
  return box(x, y, w, h, c.fill, c.stroke, sw) + txt(x + w / 2, y + h / 2 + size * 0.36, c.ch, c.ink, size, 'middle', 700)
}
function pillW(label: string, size = 10.5): number {
  return label.length * size * 0.62 + 14
}
function pill(x: number, y: number, label: string, fill: string, ink: string, size = 10.5): string {
  const w = pillW(label, size)
  const h = size + 10
  return box(x, y, w, h, fill, fill, 1, h / 2) + txt(x + w / 2, y + h / 2 + size * 0.36, label, ink, size, 'middle', 700)
}
function bracket(x1: number, x2: number, y: number, color: string, tick: number, dir: 1 | -1): string {
  return line(x1, y, x2, y, color, 1.5) + line(x1, y, x1, y + tick * dir, color, 1.5) + line(x2, y, x2, y + tick * dir, color, 1.5)
}

const T_WITNESS = 'ababababca'.split('')
const P_WITNESS = 'abababca'.split('')

/* ---------- Body figure 1 — the naive alignment strip (7 / 1 / 8) ---------- */
function figNaiveSvg(): string {
  const W = 560
  const H = 316
  const x0 = 70
  const cw = 34
  const ch = 30
  const top = 76
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 22, 'The naive scan: lay the pattern down, compare, slide one place, repeat', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 40, 'text T = ababababca (10 letters) and pattern P = abababca (8 letters)', '#64748b', 10, 'middle')
  out += txt(W / 2, 56, 'green = agree · red = disagree · grey = never compared', '#64748b', 10, 'middle')
  out += txt(x0 - 10, top + 20, 'text T', '#334155', 10.5, 'end', 700)
  for (let j = 0; j < T_WITNESS.length; j++) {
    out += txt(x0 + j * cw + cw / 2, top - 5, String(j), '#64748b', 9.5, 'middle')
    out += cell(x0 + j * cw, top, cw, ch, mk('t', T_WITNESS[j]))
  }
  for (let j = 0; j <= T_WITNESS.length; j++) out += line(x0 + j * cw, top + ch, x0 + j * cw, 264, '#e2e8f0', 1)
  const rows = [
    { s: 0, st: 'mmmmmmxs', n: 7, tone: '#dc2626', note: 'stops: a against c' },
    { s: 1, st: 'xsssssss', n: 1, tone: '#334155', note: 'b against a at once' },
    { s: 2, st: 'mmmmmmmm', n: 8, tone: '#059669', note: 'a match! all 8 agree' },
  ]
  rows.forEach((row, r) => {
    const y = 130 + r * 46
    out += txt(x0 - 10, y + 20, `shift ${row.s}`, '#334155', 10.5, 'end', 700)
    for (let j = 0; j < P_WITNESS.length; j++) out += cell(x0 + (row.s + j) * cw, y, cw, ch, mk(row.st[j] as CellKind, P_WITNESS[j]))
    const px = x0 + T_WITNESS.length * cw + 18
    out += pill(px, y + 3, `${row.n} comparison${row.n === 1 ? '' : 's'}`, row.tone, '#ffffff')
    out += txt(px + 4, y + 39, row.note, row.tone, 9.5, 'start')
  })
  out += txt(W / 2, 284, 'total: 7 + 1 + 8 = 16 comparisons', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 302, 'shift 2 is the only valid shift of abababca in ababababca', '#334155', 10.5, 'middle')
  return svgWrap(
    W,
    H,
    'The naive string scan on the text ababababca with the pattern abababca. At shift 0 six letters agree and the seventh comparison fails with text letter a against pattern letter c: 7 comparisons. At shift 1 the first comparison fails, b against a: 1 comparison. At shift 2 all eight letters agree: 8 comparisons and a match. The total is 7 plus 1 plus 8 equals 16 comparisons.',
    out,
  )
}

/* ---------- Body figure 2 — the self-overlap that makes the slide safe ---------- */
function figOverlapSvg(): string {
  const W = 560
  const H = 322
  const x0 = 88
  const cw = 40
  const ch = 30
  const ty = 80
  const y1 = 128
  const y2 = 222
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 22, 'Why the pattern may slide two places without losing a chance', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 40, 'the end of the six matched letters (ababab) already spells the start of the pattern (abab)', '#64748b', 10, 'middle')
  out += txt(x0 - 10, ty + 20, 'text T', '#334155', 10.5, 'end', 700)
  for (let j = 0; j < 8; j++) {
    out += cell(x0 + j * cw, ty, cw, ch, mk('t', T_WITNESS[j]))
  }
  out += bracket(x0 + 2 * cw, x0 + 6 * cw, ty - 8, '#2563eb', 6, 1)
  out += txt(x0 + 4 * cw, ty - 14, 'end of the match: abab', '#2563eb', 10, 'middle', 700)
  out += txt(x0 - 10, y1 + 20, 'P, shift 0', '#334155', 10.5, 'end', 700)
  for (let j = 0; j < 6; j++) out += cell(x0 + j * cw, y1, cw, ch, mk('m', P_WITNESS[j]))
  out += cell(x0 + 6 * cw, y1, cw, ch, mk('x', P_WITNESS[6]))
  out += txt(x0 + 7 * cw + 8, y1 + 20, 'a ≠ c: mismatch', '#dc2626', 10, 'start', 700)
  out += line(x0 + 6 * cw + cw / 2, y1 + ch, x0 + 6 * cw + cw / 2, y2 - 2, '#dc2626', 1.5, '4 3')
  out += bracket(x0, x0 + 4 * cw, y1 + ch + 10, '#7c3aed', 5, 1)
  out += txt(x0 + 2 * cw, y1 + ch + 27, 'start of the pattern: abab', '#7c3aed', 10, 'middle', 700)
  out += arrow(x0 + cw / 2, y1 + ch + 34, x0 + 2 * cw + cw / 2, y2 - 4, '#7c3aed', 2)
  out += txt(x0 + 3 * cw, 210, 'slide 2 · q: 6 → 4', '#7c3aed', 10, 'start', 700)
  out += txt(x0 - 10, y2 + 20, 'P, shift 2', '#334155', 10.5, 'end', 700)
  for (let j = 0; j < 6; j++) out += cell(x0 + (2 + j) * cw, y2, cw, ch, mk('m', P_WITNESS[j]), 13, j === 4 ? 2.5 : 1.5)
  out += txt(x0 + 8 * cw + 8, y2 + 20, 're-check: a = a', '#059669', 10, 'start', 700)
  out += txt(W / 2, 286, 'four letters (abab) match for free; the text letter a that beat c now meets a and agrees', '#334155', 10.5, 'middle')
  out += txt(W / 2, 304, 'the slide is 6 − 4 = 2 places: the largest slide that cannot skip a possible match', '#334155', 10.5, 'middle')
  return svgWrap(
    W,
    H,
    'The self-overlap of the pattern abababca. After six letters ababab match and the text letter a defeats the pattern letter c, the pattern slides two places. Its first four letters abab land on the last four matched letters abab, and its fifth letter a sits under the same text letter a and agrees. The slide is six minus four equals two places.',
    out,
  )
}

/* ---------- Body figure 3 — the prefix table as a ladder ---------- */
function figPrefixLadderSvg(): string {
  const PI = [0, 0, 1, 2, 3, 4, 0, 1]
  const W = 560
  const H = 322
  const x0 = 60
  const cw = 55
  const ch = 28
  const ty = 56
  const base = 262
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 22, 'The prefix table of abababca drawn as a ladder: bar height = π value', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 40, 'π = [0, 0, 1, 2, 3, 4, 0, 1] · bar = longest piece that is both a beginning and an ending', '#64748b', 10, 'middle')
  for (let q = 0; q < 8; q++) out += cell(x0 + q * cw, ty, cw, ch, mk('t', P_WITNESS[q]), 14)
  out += line(x0 + 6 * cw + cw / 2, ty + ch + 2, x0 + 6 * cw + cw / 2, ty + ch + 20, '#dc2626', 2)
  out += line(x0 + 6 * cw + cw / 2, ty + ch + 20, x0 + 4 * cw + cw / 2, ty + ch + 20, '#dc2626', 2)
  out += arrow(x0 + 4 * cw + cw / 2, ty + ch + 20, x0 + 4 * cw + cw / 2, ty + ch + 4, '#dc2626', 2)
  out += txt(x0 + 5 * cw + cw / 2, ty + ch + 36, 'mismatch on c: fall back to index π[5] = 4', '#dc2626', 10, 'middle', 700)
  out += line(x0 - 4, base, x0 + 8 * cw + 4, base, '#94a3b8', 1.5)
  for (let q = 0; q < 8; q++) {
    const h = PI[q] * 24 + 8
    const bx = x0 + q * cw + 10
    const bw = cw - 20
    out += box(bx, base - h, bw, h, '#dbeafe', '#2563eb', 1.5, 2)
    out += txt(bx + bw / 2, base - h - 5, String(PI[q]), q === 6 ? '#dc2626' : '#1e293b', 11, 'middle', 700)
    out += txt(x0 + q * cw + cw / 2, base + 16, `index ${q}`, '#64748b', 9.5, 'middle')
  }
  out += txt(W / 2, 296, 'a tall bar means a big overlap and a small slide; the zero under c means no overlap at all', '#334155', 10.5, 'middle')
  out += txt(W / 2, 312, 'fall-back rule: on a mismatch at pattern index q, set q = π[q − 1]', '#334155', 10.5, 'middle')
  return svgWrap(
    W,
    H,
    'The prefix function of the pattern abababca shown as a ladder of bars under the eight pattern letters. The bar heights are the values 0, 0, 1, 2, 3, 4, 0 and 1. A red arrow starts under the letter c at index 6 and points back to index 4, because a mismatch there falls back to pi of 5, which equals 4.',
    out,
  )
}

/* ---------- Body figure 4 — the KMP fall-back walk on the witness ---------- */
function figWalkSvg(): string {
  const WALK = [1, 2, 3, 4, 5, 6, 5, 6, 7, 8]
  const W = 560
  const H = 316
  const x0 = 100
  const cw = 34
  const ch = 30
  const ty = 70
  const y1 = 122
  const y2 = 190
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 22, 'The KMP walk on T = ababababca with P = abababca: one fall-back, then a match', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 40, 'green = agree · red = disagree · the text is read once, from left to right', '#64748b', 10, 'middle')
  out += txt(x0 - 10, ty + 20, 'text T', '#334155', 10.5, 'end', 700)
  for (let j = 0; j < T_WITNESS.length; j++) {
    out += txt(x0 + j * cw + cw / 2, ty - 5, String(j), '#64748b', 9.5, 'middle')
    out += cell(x0 + j * cw, ty, cw, ch, mk('t', T_WITNESS[j]))
  }
  for (let j = 0; j <= T_WITNESS.length; j++) out += line(x0 + j * cw, ty + ch, x0 + j * cw, y2 + ch, '#e2e8f0', 1)
  out += txt(x0 - 10, y1 + 20, 'q = 6 before', '#334155', 10.5, 'end', 700)
  for (let j = 0; j < 6; j++) out += cell(x0 + j * cw, y1, cw, ch, mk('m', P_WITNESS[j]))
  out += cell(x0 + 6 * cw, y1, cw, ch, mk('x', P_WITNESS[6]))
  out += txt(x0 + 8 * cw + 12, y1 + 20, 'mismatch: a ≠ c', '#dc2626', 10.5, 'start', 700)
  out += txt(x0 - 10, y2 + 20, 'q = 4 after', '#334155', 10.5, 'end', 700)
  for (let j = 0; j < 8; j++) out += cell(x0 + (2 + j) * cw, y2, cw, ch, mk('m', P_WITNESS[j]), 13, j === 4 ? 2.5 : 1.5)
  out += txt(x0 + 10 * cw + 12, y2 + 20, 'match at shift 2', '#059669', 10.5, 'start', 700)
  out += arrow(x0 + 6 * cw + cw / 2, y1 + ch + 2, x0 + 4 * cw + cw / 2, y2 - 3, '#dc2626', 2)
  out += txt(x0 + 7.2 * cw, y1 + ch + 20, 'fall-back: q = π[5] = 4', '#dc2626', 10, 'start', 700)
  out += txt(x0 - 10, 259, 'q values', '#334155', 10.5, 'end', 700)
  WALK.forEach((v, i) => {
    const label = String(v)
    const w = pillW(label)
    const fill = i === 6 ? '#fee2e2' : i === 9 ? '#dcfce7' : '#e2e8f0'
    const ink = i === 6 ? '#dc2626' : i === 9 ? '#047857' : '#1e293b'
    out += pill(x0 + i * cw + cw / 2 - w / 2, 246, label, fill, ink)
  })
  out += txt(W / 2, 286, 'the seventh text letter: q drops from 6 to 4, then the same letter a matches again (q = 5)', '#334155', 10.5, 'middle')
  out += txt(W / 2, 304, 'read the text once: 10 letters, 10 comparisons, 1 fall-back (naive scan: 16)', '#1e293b', 11, 'middle', 700)
  return svgWrap(
    W,
    H,
    'The Knuth-Morris-Pratt search on the witness text. In the before row six pattern letters match and the text letter a defeats the pattern letter c, so q equals 6. The pattern falls back to q equals 4 and slides two places. In the after row the same text letter a meets the pattern letter a and agrees, and the match completes at shift 2. A row of pills shows q after each of the ten text letters: 1, 2, 3, 4, 5, 6, 5, 6, 7 and 8.',
    out,
  )
}

/* ---------- Part A blocks ---------- */
blocks02a = [
  {
    kind: 'para',
    text: 'Imagine a long letter from a friend. You want to find one name in it: *Anaya*. You could read the letter once, slowly, with your finger under every word. That works for one page. Now imagine a thousand pages. Or a million letters of DNA. Your finger needs a smarter way to move. This lesson builds two smarter ways.',
  },
  {
    kind: 'para',
    text: 'Here is the home picture. The letter is a long row of beads. The name is a short row of beads. You slide the short row along the long row, one bead at a time, and check whether the beads line up. Finding a word inside a longer word is called **string matching**. A string is just a row of letters. Matching means finding every place where the short row hides inside the long row.',
  },
  {
    kind: 'para',
    text: 'Let us name the pieces, gently. The long row is the **text** $T$. It has $n$ letters. The short row is the **pattern** $P$. It has $m$ letters, and $m \\le n$. A **shift** $s$ is a place where we lay the pattern down. The shift is **valid** when every pattern letter agrees with the text letter under it. Our job is to list all the valid shifts.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Valid shift (the string-matching problem)',
    text: 'A pattern $P$ is said to occur with shift $s$ in text $T$ if $T[s + j] = P[j]$ for every $j$ from $0$ to $m - 1$; such an $s$ is called a valid shift. The string-matching problem is the problem of finding all valid shifts of $P$ in $T$. In five-year-old words: the stencil fits at this spot because every letter of the stencil matches the letter underneath. We want every spot where it fits.',
  },
  { kind: 'heading', text: 'The Naive Scan: Slide, Check, Slide Again' },
  {
    kind: 'para',
    text: 'The first tool is the honest one. Lay the pattern at shift 0. Compare letter by letter from the left. Stop at the first disagreement. Slide one place. Start again from the pattern\'s first letter. This is the **naive string-matching algorithm**. Naive means simple and a little innocent: the moment it slides, it forgets everything it just learned.',
  },
  {
    kind: 'algorithm',
    title: 'Naive string matcher',
    lines: [
      { code: 'for s = 0 to n − m:', note: 'try every shift, one place at a time' },
      { code: '    j = 0', note: 'begin at the first letter of the pattern' },
      { code: '    while j < m and T[s + j] == P[j]:', note: 'keep going while the letters agree' },
      { code: '        j = j + 1', note: 'one more letter matched at this shift' },
      { code: '    if j == m: report shift s', note: 'all m letters agreed, so s is valid' },
    ],
    note: 'The loop over j restarts at 0 for every shift. Nothing is remembered from one shift to the next.',
  },
  {
    kind: 'para',
    text: 'Let us watch it on our witness. The text is $T = \\texttt{ababababca}$, ten letters. The pattern is $P = \\texttt{abababca}$, eight letters. Ten letters minus eight letters, plus one, leaves three shifts to try: 0, 1 and 2. Look at the figure first. Then read the count beside each row.',
  },
  {
    kind: 'figure',
    caption:
      'The naive scan on T = ababababca with P = abababca. Green cells agree, red cells disagree, and grey cells are never compared. Shift 0 compares 7 letters and stops with text letter a against pattern letter c. Shift 1 fails at once after 1 comparison. Shift 2 matches all 8 letters. The total is 7 + 1 + 8 = 16 comparisons.',
    svg: figNaiveSvg(),
  },
  {
    kind: 'example',
    title: 'Naive scan on the witness: 16 comparisons',
    steps: [
      'Sol. Lay the pattern at shift 0. Six letters agree: a, b, a, b, a, b. The seventh pattern letter is c, and the text has a there. So the scan stops after 7 comparisons.',
      'Now, slide one place to shift 1. The pattern begins with a, but the text has b in that spot. One comparison, and this shift is dead.',
      'So, slide to shift 2. This time all 8 letters agree: abababca sits under abababca. The scan spends 8 comparisons and reports shift 2.',
      'Hence the naive scan makes 7 + 1 + 8 = 16 comparisons and finds the pattern once, at shift 2.',
    ],
    answer: '16 comparisons (7 + 1 + 8); the pattern occurs at shift 2',
  },
  {
    kind: 'equation',
    latex: '\\text{naive comparisons} \\le (n - m + 1) \\cdot m',
    note: 'Every one of the n − m + 1 shifts may need all m comparisons before it fails. On the witness this ceiling is 3 × 8 = 24. The honest count was 16, because two shifts gave up early.',
  },
  {
    kind: 'para',
    text: 'When does the honest tool turn slow? Picture ten red beads in a row. The pattern is red, red, blue. Every shift compares all three beads before the blue fails. Eight shifts, three comparisons each: 24 comparisons for a ten-letter text. Now make the text a million letters and the pattern a thousand. The work grows to about a thousand million comparisons. That is far too much for a tool that only reads once.',
  },
  {
    kind: 'para',
    text: 'The waste has a shape. At shift 0 the scan compared six letters and learned that the text reads ababab right there. Then it threw the lesson away and slid a single place. Could it not slide further? Could it not remember? Yes to both. Remembering is the whole idea of the next tool.',
  },
  { kind: 'heading', text: 'Remembering the Match: The Prefix Function' },
  {
    kind: 'para',
    text: 'Here is the trick in home words. You are copying a friend\'s bracelet pattern onto a long thread. You have matched six beads when a bead refuses to fit. You could move one bead along and start over. Or you could look at the six beads you already matched and ask a clever question. Does the end of what I matched look like the beginning of my pattern? If it does, you may slide the pattern forward until its beginning sits under that matching end. Nothing is lost.',
  },
  {
    kind: 'para',
    text: 'Why is nothing lost? The letters you skip past were never going to start a match. Look at our pattern, abababca. It begins with abab. The six matched letters, ababab, end with abab. So the pattern may slide two places. Its first four letters, abab, land on the last four matched letters, abab. Those four match for free. Then the pattern\'s fifth letter, a, meets the text letter a that beat the c. This time the letter agrees.',
  },
  {
    kind: 'figure',
    caption:
      'Why sliding by two is safe. The six matched letters ababab end with abab, and the pattern begins with abab. Sliding the pattern two places puts its beginning under the matching end. Four letters match for free, and the text letter a that defeated c now meets a and agrees. The slide equals 6 − 4 = 2 places.',
    svg: figOverlapSvg(),
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Prefix function (the failure function)',
    text: 'The prefix function $\\pi$ of a pattern $P$ is defined by $\\pi[q] = \\max \\{ k \\lt q : P[0..k-1] \\text{ is a suffix of } P[0..q] \\}$ for $q = 0, 1, \\ldots, m-1$. In five-year-old words: $\\pi[q]$ is the length of the longest piece that is both the beginning of the pattern and the ending of the part that ends at letter $q$. It tells you how much of the pattern still fits after a slide. By convention $\\pi[0] = 0$.',
  },
  {
    kind: 'para',
    text: 'Many books call $\\pi$ the **failure function**, because it says what to do when a letter fails. We prefer a friendlier name: the *how far can I slide without losing a chance* table. A large value means a large overlap, so a small slide. A zero means no overlap at all. Then the pattern must slide until its very first letter stands under the text letter that failed.',
  },
  {
    kind: 'para',
    text: 'For our pattern abababca the table reads $\\pi = [0, 0, 1, 2, 3, 4, 0, 1]$. Read it slowly, one letter at a time. The first entry is always 0. The second letter, b, does not begin the pattern, so 0 again. The third letter, a, does begin it: the piece a is both a start and an ending, so 1. Then come ab, aba and abab, and the ladder climbs 2, 3, 4. The seventh letter, c, is a stranger. No beginning of the pattern ends with c, so 0. The last letter, a, brings back the one-letter overlap, so 1.',
  },
  {
    kind: 'figure',
    caption:
      'The prefix table of abababca drawn as a ladder. Under each pattern letter stands a bar as tall as its π value: [0, 0, 1, 2, 3, 4, 0, 1]. The red arrow shows the witness fall-back. A mismatch on the letter c at index 6 sends the pattern back to index π[5] = 4, which is a slide of two places.',
    svg: figPrefixLadderSvg(),
  },
  { kind: 'heading', text: 'The Search That Never Looks Back' },
  {
    kind: 'para',
    text: 'The search keeps one number, $q$: how many pattern letters are matched right now. Read the text from left to right, one letter at a time, and never go back. If the text letter equals $P[q]$, add one to $q$. If it does not, and $q$ is positive, fall back: set $q = \\pi[q-1]$ and try the same text letter again. If $q$ is zero and the letters disagree, simply move on. When $q$ reaches $m$, the whole pattern is matched. It sits at shift $i - m + 1$. Report it, set $q = \\pi[m-1]$, and keep going.',
  },
  {
    kind: 'algorithm',
    title: 'KMP search (after Knuth, Morris and Pratt)',
    lines: [
      { code: 'q = 0', note: 'no pattern letters matched yet' },
      { code: 'for i = 0 to n − 1:', note: 'read each text letter once; the text pointer never goes back' },
      { code: '    while q > 0 and T[i] ≠ P[q]: q = π[q − 1]', note: 'fall back along the pattern\'s own overlap' },
      { code: '    if T[i] == P[q]: q = q + 1', note: 'a letter agrees, so one more letter is matched' },
      { code: '    if q == m: report shift i − m + 1;  q = π[m − 1]', note: 'a full match; keep the overlap and continue' },
    ],
    note: 'Invariant: q is always the length of the longest pattern prefix that matches the text letters ending at position i. Falling back through π visits every shorter candidate, so no possible match is skipped.',
  },
  {
    kind: 'figure',
    caption:
      'The KMP walk on the witness. Before: six letters match and the text letter a defeats the pattern letter c. The fall-back sends q from 6 to 4, which slides the pattern two places. After: the same text letter a meets the pattern letter a and agrees, and the match completes at shift 2. The pill row shows q after each text letter: 1, 2, 3, 4, 5, 6, 5, 6, 7, 8.',
    svg: figWalkSvg(),
  },
  {
    kind: 'example',
    title: 'KMP on the witness: 10 comparisons, 1 fall-back',
    steps: [
      'Sol. Read the text letters a, b, a, b, a, b. Each one agrees with the pattern, so q climbs 1, 2, 3, 4, 5, 6. That is six comparisons.',
      'Now, the seventh text letter is a, and the pattern letter at index 6 is c. They disagree, so the pattern falls back: q becomes π[5] = 4. That is the one and only fall-back.',
      'So, the same text letter a is tried against the pattern letter at index 4, which is a. It agrees, and q becomes 5. Then b, c and a agree in turn, and q reaches 8, the full pattern.',
      'Hence KMP finds abababca at shift 2 with 10 comparisons and 1 fall-back, against 16 comparisons for the naive scan.',
    ],
    answer: 'shift 2 found; 10 comparisons; 1 fall-back (the naive scan needed 16)',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'An honest word about counting',
    text: 'Our engine charges one comparison per text letter: ten letters, so 10 comparisons. After a fall-back the same text letter is tried again against a different pattern letter, and our engine counts that re-try inside the same step. If you count the re-try as a comparison of its own, the witness costs 11. Either way the story is the same: the text is read once, and the total stays below two comparisons per text letter.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'Linear time, guaranteed',
    text: 'KMP computes the prefix function in $\\Theta(m)$ time and scans the text in $\\Theta(n)$ time, whatever the letters are. The total is $\\Theta(n + m)$, and the text pointer never moves backwards. In five-year-old words: however sneaky the letter is, you read it once, and you slide the stencil without starting over.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The invariant in one sentence',
    text: 'At every moment, $q$ is the length of the longest prefix of the pattern that matches the text letters ending at the current position. Every shorter candidate start is still on the table, and following $\\pi$ from $q$ visits them one by one. That is why a fall-back never skips a possible match, and why the text never needs a second reading.',
  },
  { kind: 'heading', text: 'Building the Table: The Pattern Searches Itself' },
  {
    kind: 'para',
    text: 'One question is left. Where does the table come from? Here is the lovely answer: the pattern searches itself. Run the same KMP search with the pattern playing both roles. The text is abababca. The pattern is also abababca. When letter $q$ of the text agrees with letter $k$ of the pattern, the overlap grows by one, and $\\pi[q] = k$. When they disagree, fall back using the entries you have already written. The table fills from left to right, and each entry needs only the entries before it.',
  },
  {
    kind: 'algorithm',
    title: 'Computing the prefix function',
    lines: [
      { code: 'π[0] = 0;  k = 0', note: 'the first letter has no proper overlap' },
      { code: 'for q = 1 to m − 1:', note: 'extend the known overlap one letter at a time' },
      { code: '    while k > 0 and P[q] ≠ P[k]: k = π[k − 1]', note: 'shorten the overlap until the letters agree' },
      { code: '    if P[q] == P[k]: k = k + 1', note: 'the overlap grows by one letter' },
      { code: '    π[q] = k', note: 'record the length of the overlap ending at q' },
    ],
    note: 'The same fall-back rule runs here, with the pattern as its own text. The work is Θ(m): k grows at most m times and so can fall back at most m times.',
  },
  {
    kind: 'para',
    text: 'Try the two interesting letters of abababca. At the sixth letter, b, the overlap before it is aba, three letters long. Compare that b with the pattern\'s fourth letter, which is also b. They agree, so the overlap becomes abab, and $\\pi[5] = 4$. At the seventh letter, c, the overlap is abab. Shorten it step by step: ab does not help, a does not help. The overlap is empty, so $\\pi[6] = 0$. The last letter, a, starts the pattern again, so $\\pi[7] = 1$. The table is done, and it cost no more than a careful reading of eight letters.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'Text $T$', def: 'The long string of $n$ letters that we search in. KMP reads it exactly once, from left to right.' },
      { term: 'Pattern $P$', def: 'The short string of $m$ letters that we want to find. Its self-overlap is what the prefix table records.' },
      { term: 'Valid shift', def: 'A shift $s$ where every pattern letter agrees with the text letter beneath it. On our witness the only valid shift is 2.' },
      { term: 'Prefix function $\\pi$', def: 'For each pattern position, the length of the longest piece that is both a beginning and an ending of the pattern so far: [0, 0, 1, 2, 3, 4, 0, 1] for abababca.' },
      { term: 'Fall-back', def: 'The move $q \\leftarrow \\pi[q-1]$ after a mismatch. The pattern slides forward while the text letter stays put. The witness needs exactly 1 fall-back.' },
      { term: 'Border', def: 'A piece that is both a proper prefix and a suffix of a string. $\\pi[q]$ is the length of the longest border of $P[0..q]$.' },
    ],
  },
]
}

let blocks02b: Block[]
{ // seat 02 part b (CS RUN 79 swarm)

/* ================================================================== */
/* 9.2 STRING MATCHING: KMP AND RABIN-KARP — CS RUN 79, seat alg02.     */
/* Part B: Rabin-Karp. Horner hash h("26") = 26 (base 10 mod 101), the  */
/* rolling rehash ((26 - 2*10)*10 + 5) mod 101 = 65, the false-hit      */
/* witness "362" vs "26" mod 10: 1 false hit, 0 true. Two tables, the   */
/* honest "which tool wins" list, history, exam map, quiz key           */
/* [0,2,1,4,2], formula cards. 3 body figures.                          */
/* Pinned tokens restated for the verifier: naive comparisons 16        */
/* (7+1+8); pi(abababca) = [0,0,1,2,3,4,0,1]; KMP finds shift 2,        */
/* 10 comparisons, 1 fall-back. Every number is the pin engine's.       */
/* Born-ELI5 per amendment 17. SVG builders are module-private.         */
/* ================================================================== */

/* ---------- tiny SVG helpers (module-private) ---------- */
type Anchor = 'start' | 'middle' | 'end'
type CellKind = 't' | 'g' | 'x' | 'w'
interface CellSpec {
  ch: string
  fill: string
  stroke: string
  ink: string
}
const r1 = (v: number): string => (Math.round(v * 10) / 10).toString()
const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
function txt(x: number, y: number, s: string, fill: string, size = 10.5, anchor: Anchor = 'start', weight = 400): string {
  return `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}">${esc(s)}</text>`
}
function box(x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1, rx = 4): string {
  return `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}
function line(x1: number, y1: number, x2: number, y2: number, stroke: string, sw = 1, dash?: string): string {
  return `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
function arrow(x1: number, y1: number, x2: number, y2: number, color: string, sw = 2): string {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const head = 9
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI
  return (
    line(x1, y1, x2 - ux * (head - 1), y2 - uy * (head - 1), color, sw) +
    `<polygon points="0,0 ${-head},${head / 2} ${-head},${-head / 2}" fill="${color}" transform="translate(${r1(x2)} ${r1(y2)}) rotate(${r1(ang)})"/>`
  )
}
function svgWrap(w: number, h: number, label: string, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">${body}</svg>`
}
function mk(kind: CellKind, ch: string): CellSpec {
  if (kind === 't') return { ch, fill: '#dbeafe', stroke: '#2563eb', ink: '#1e293b' }
  if (kind === 'g') return { ch, fill: '#dcfce7', stroke: '#059669', ink: '#1e293b' }
  if (kind === 'x') return { ch, fill: '#fee2e2', stroke: '#dc2626', ink: '#1e293b' }
  return { ch, fill: '#ffffff', stroke: '#cbd5e1', ink: '#64748b' }
}
function cell(x: number, y: number, w: number, h: number, c: CellSpec, size = 15): string {
  return box(x, y, w, h, c.fill, c.stroke, 1.5) + txt(x + w / 2, y + h / 2 + size * 0.36, c.ch, c.ink, size, 'middle', 700)
}
function pillW(label: string, size = 10.5): number {
  return label.length * size * 0.62 + 14
}
function pill(x: number, y: number, label: string, fill: string, ink: string, size = 10.5): string {
  const w = pillW(label, size)
  const h = size + 10
  return box(x, y, w, h, fill, fill, 1, h / 2) + txt(x + w / 2, y + h / 2 + size * 0.36, label, ink, size, 'middle', 700)
}
/** a chain of arithmetic boxes with arrows between them */
function chainBox(x: number, y: number, w: number, h: number, main: string, sub: string, fill: string, stroke: string): string {
  return box(x, y, w, h, fill, stroke, 1.5, 6) + txt(x + w / 2, y + 18, main, '#1e293b', 11.5, 'middle', 700) + txt(x + w / 2, y + 35, sub, '#64748b', 10, 'middle')
}

/* ---------- Body figure 5 — the Horner hash place-value panel ---------- */
function figHornerSvg(): string {
  const W = 560
  const H = 290
  const x0 = 84
  const cw = 84
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 22, 'The fingerprint of "26": read it as a number, wrap it round a clock of 101', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 40, 'base 10 · modulus q = 101 · h("26") = (2 × 10 + 6) mod 101 = 26', '#64748b', 10, 'middle')
  out += box(x0, 62, cw, 26, '#e2e8f0', '#94a3b8', 1, 4)
  out += box(x0 + cw, 62, cw, 26, '#e2e8f0', '#94a3b8', 1, 4)
  out += txt(x0 + cw / 2, 79, 'tens · × 10', '#334155', 10.5, 'middle', 700)
  out += txt(x0 + cw + cw / 2, 79, 'ones · × 1', '#334155', 10.5, 'middle', 700)
  out += cell(x0, 94, cw, 50, mk('t', '2'), 22)
  out += cell(x0 + cw, 94, cw, 50, mk('t', '6'), 22)
  out += txt(x0 + cw / 2, 166, '2 × 10 = 20', '#2563eb', 11, 'middle', 700)
  out += txt(x0 + cw + cw / 2, 166, '6 × 1 = 6', '#2563eb', 11, 'middle', 700)
  out += txt(x0 + cw, 190, 'add: 20 + 6 = 26', '#1e293b', 11.5, 'middle', 700)
  out += arrow(x0 + 2 * cw + 10, 120, 386, 120, '#2563eb', 2)
  out += txt((x0 + 2 * cw + 386) / 2, 112, 'Horner', '#2563eb', 10, 'middle', 700)
  out += `<circle cx="444" cy="122" r="50" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>`
  out += txt(444, 110, 'clock of 101', '#334155', 10, 'middle', 700)
  out += txt(444, 134, '26 mod 101 = 26', '#1e293b', 10.5, 'middle', 700)
  out += txt(444, 60, 'wrap around the clock', '#64748b', 10, 'middle')
  out += txt(W / 2, 224, 'Horner\'s rule builds the number one digit at a time: multiply by 10, add the next digit', '#334155', 10.5, 'middle')
  out += txt(W / 2, 242, '26 is smaller than 101, so the clock changes nothing: h("26") = 26.', '#1e293b', 11, 'middle', 700)
  out += txt(W / 2, 260, 'for real letters, give each letter a code and use a bigger base, such as 256', '#64748b', 10, 'middle')
  out += txt(W / 2, 276, 'a long window never makes a long number: take the remainder after every step.', '#64748b', 10, 'middle')
  return svgWrap(
    W,
    H,
    'The fingerprint of the two-digit window 26 in base 10 with modulus 101. The digit 2 sits in the tens place and is worth 2 times 10 equals 20. The digit 6 sits in the ones place and is worth 6. Their sum is 26. A clock of size 101 leaves 26 unchanged, so the hash of 26 is 26.',
    out,
  )
}

/* ---------- Body figure 6 — the rolling window rehash (drop 2, add 5) ---------- */
function figRollingSvg(): string {
  const W = 560
  const H = 304
  const x0 = 120
  const cw = 44
  const ch = 32
  const T = '265'.split('')
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 22, 'The rolling window: drop the 2, add the 5, and the hash rolls from 26 to 65', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 40, 'text "265" · window of 2 letters · base 10 · modulus 101', '#64748b', 10, 'middle')
  out += txt(x0 - 10, 82, 'before', '#334155', 10.5, 'end', 700)
  out += cell(x0, 62, cw, ch, mk('t', T[0]))
  out += cell(x0 + cw, 62, cw, ch, mk('t', T[1]))
  out += cell(x0 + 2 * cw, 62, cw, ch, mk('w', T[2]))
  out += txt(x0 + 3 * cw + 16, 83, 'window "26" · h = 26', '#2563eb', 10.5, 'start', 700)
  out += txt(x0 - 10, 126, 'after', '#334155', 10.5, 'end', 700)
  out += cell(x0, 106, cw, ch, mk('w', T[0]))
  out += cell(x0 + cw, 106, cw, ch, mk('g', T[1]))
  out += cell(x0 + 2 * cw, 106, cw, ch, mk('g', T[2]))
  out += txt(x0 + 3 * cw + 16, 127, 'window "65" · h = ?', '#059669', 10.5, 'start', 700)
  out += arrow(x0 + cw / 2, 62 + ch + 2, x0 + cw / 2, 106 - 3, '#dc2626', 2)
  out += txt(x0 + cw / 2 + 8, 101, '2 leaves', '#dc2626', 10, 'start', 700)
  out += arrow(x0 + 2 * cw + cw / 2, 106 - 3, x0 + 2 * cw + cw / 2, 62 + ch + 2, '#059669', 2)
  out += txt(x0 + 2 * cw + cw / 2 + 8, 101, '5 enters', '#059669', 10, 'start', 700)
  const bw = 92
  const gap = 12
  const by = 158
  const bh = 44
  const xs = [24, 24 + bw + gap, 24 + 2 * (bw + gap), 24 + 3 * (bw + gap), 24 + 4 * (bw + gap)]
  const steps = [
    ['h = 26', 'old window "26"', '#dbeafe', '#2563eb'],
    ['26 − 20 = 6', 'drop the 2 (2 × 10)', '#fee2e2', '#dc2626'],
    ['6 × 10 = 60', 'slide one place', '#fef9c3', '#94a3b8'],
    ['60 + 5 = 65', 'add the entering 5', '#dcfce7', '#059669'],
    ['65 mod 101', '= 65', '#dbeafe', '#2563eb'],
  ]
  steps.forEach((s, i) => {
    out += chainBox(xs[i], by, bw, bh, s[0], s[1], s[2], s[3])
    if (i < steps.length - 1) out += arrow(xs[i] + bw + 1, by + bh / 2, xs[i + 1] - 1, by + bh / 2, '#64748b', 1.5)
  })
  out += txt(W / 2, 232, 'the hash rolls in four moves: one subtraction, one multiplication, one addition, one mod', '#334155', 10.5, 'middle')
  out += txt(W / 2, 250, 'the leaving 2 sat in the tens place (weight 10); the entering 5 has weight 1', '#334155', 10.5, 'middle')
  out += txt(W / 2, 268, 'check: Horner\'s rule on "65" gives 6 × 10 + 5 = 65 as well', '#1e293b', 11, 'middle', 700)
  out += txt(W / 2, 286, '((26 − 2 × 10) × 10 + 5) mod 101 = 65', '#7c3aed', 11, 'middle', 700)
  return svgWrap(
    W,
    H,
    'The rolling rehash on the text 265 with a two-letter window in base 10 modulo 101. The window slides from 26, whose hash is 26, to 65. Drop the leaving 2 with its weight: 26 minus 20 leaves 6. Slide: 6 times 10 is 60. Add the entering 5: 65. The clock of 101 leaves 65 unchanged, so the hash of 65 is 65.',
    out,
  )
}

/* ---------- Body figure 7 — the false-hit collision panel ---------- */
function figFalseHitSvg(): string {
  const W = 560
  const H = 290
  const x0 = 110
  const cw = 44
  const ch = 32
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 22, 'A false hit: with modulus 10, "36" and "26" wear the same number', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 40, 'pattern "26" · text "362" · base 10 · modulus 10 (the clock keeps only the last digit)', '#64748b', 10, 'middle')
  out += txt(x0 - 10, 84, 'pattern', '#334155', 10.5, 'end', 700)
  out += cell(x0, 64, cw, ch, mk('t', '2'))
  out += cell(x0 + cw, 64, cw, ch, mk('t', '6'))
  out += txt(x0 + 2 * cw + 14, 85, 'h("26") = 26 mod 10 = 6', '#2563eb', 10.5, 'start', 700)
  out += txt(x0 - 10, 136, 'window "36"', '#334155', 10.5, 'end', 700)
  out += cell(x0, 116, cw, ch, mk('x', '3'))
  out += cell(x0 + cw, 116, cw, ch, mk('x', '6'))
  out += cell(x0 + 2 * cw, 116, cw, ch, mk('w', '2'))
  out += txt(x0 + 3 * cw + 14, 131, 'h = 36 mod 10 = 6: same number, but 3 ≠ 2', '#dc2626', 10.5, 'start', 700)
  out += txt(x0 + 3 * cw + 14, 146, 'the letter check fails: a FALSE HIT', '#dc2626', 10.5, 'start', 700)
  out += txt(x0 - 10, 188, 'window "62"', '#334155', 10.5, 'end', 700)
  out += cell(x0, 168, cw, ch, mk('w', '3'))
  out += cell(x0 + cw, 168, cw, ch, mk('g', '6'))
  out += cell(x0 + 2 * cw, 168, cw, ch, mk('g', '2'))
  out += txt(x0 + 3 * cw + 14, 183, 'h = 62 mod 10 = 2: a different number', '#64748b', 10.5, 'start', 700)
  out += txt(x0 + 3 * cw + 14, 198, 'the window is skipped without a letter check', '#64748b', 10.5, 'start', 700)
  out += pill(x0, 222, 'false hits: 1', '#dc2626', '#ffffff')
  out += pill(x0 + pillW('false hits: 1') + 12, 222, 'true hits: 0', '#334155', '#ffffff')
  out += txt(x0 + pillW('false hits: 1') + pillW('true hits: 0') + 36, 236, '"26" does not occur in "362"', '#334155', 10.5, 'start')
  out += txt(W / 2, 262, 'a hash match only promises to check the letters; each false hit wastes one letter check', '#334155', 10.5, 'middle')
  out += txt(W / 2, 278, 'a bigger modulus makes false hits rare: about (n − m + 1) / q of them are expected', '#334155', 10.5, 'middle')
  return svgWrap(
    W,
    H,
    'The false-hit witness for Rabin-Karp with modulus 10. The pattern 26 has fingerprint 6. The first window of the text 362 is 36, whose fingerprint is also 6, so the letters are compared and 3 differs from 2: one false hit. The next window 62 has fingerprint 2 and is skipped. The tally is one false hit and zero true hits.',
    out,
  )
}

/* ---------- Part B blocks ---------- */
blocks02b = [
  {
    kind: 'para',
    text: 'KMP never slips, but it needs a table, and it hunts one pattern at a time. Our second tool takes a different road. Instead of comparing letters, it compares numbers. Home picture: two children want to know whether their hands are identical. Measuring every finger takes a while. A quicker test is to press both thumbs on an ink pad. Different prints mean different hands, settled at once. Equal prints? Then you still compare the hands, finger by finger. The thumb print is a *fingerprint*. The second tool is **Rabin-Karp**, and it fingerprints the pattern and every window of the text.',
  },
  {
    kind: 'para',
    text: 'Here is the plan in three lines. Give every short word a number. Compare the pattern\'s number with the number of each text window. Different numbers mean the letters differ, so the window is skipped without one letter comparison. Equal numbers mean the letters *might* agree, so now the letters are compared to be sure. Most windows lose in a single subtraction.',
  },
  { kind: 'heading', text: 'Reading a Word as a Number: Horner\'s Rule' },
  {
    kind: 'para',
    text: 'How does a word become a number? For digits, it is the place-value chart from school. The window "26" holds a 2 in the tens place and a 6 in the ones place. Its number is $2 \\times 10 + 6 = 26$. A longer window just repeats the move: multiply by 10, add the next digit, and continue. This is **Horner\'s rule**. The **base** is 10 for digits. For computer letters we may use 256, or the size of the alphabet, once every letter has a code.',
  },
  {
    kind: 'para',
    text: 'One more piece. Numbers grow long for long windows, so we wrap them around a clock. The **modulus** $q$ is the size of the clock. We keep only the remainder after dividing by $q$. Our clock has 101 places, and 101 is prime, which keeps the remainders nicely spread. The remainder is the **hash**, or **fingerprint**, of the window.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Fingerprint (hash) of a window',
    text: 'A hash function is said to map each string $w$ of length $m$ to $h(w) = \\big(\\sum_{j=0}^{m-1} w[j] \\cdot b^{\\,m-1-j}\\big) \\bmod q$, where $b$ is the base and $q$ the modulus. In five-year-old words: read the window as a number in base $b$, then keep only the place where it lands on a clock of size $q$. Two windows with different fingerprints are certainly different words. Two windows with the same fingerprint are only *maybe* the same word.',
  },
  {
    kind: 'figure',
    caption:
      'The fingerprint of the window "26" in base 10 with modulus 101. The 2 sits in the tens place and the 6 in the ones place, so Horner\'s rule gives 2 × 10 + 6 = 26. Since 26 is smaller than 101, the clock of 101 leaves it unchanged: h("26") = 26.',
    svg: figHornerSvg(),
  },
  {
    kind: 'example',
    title: 'Hash of "26" by Horner\'s rule, base 10, mod 101',
    steps: [
      'Sol. Start with nothing: h = 0. Read the first digit, 2, and fold it in: h = 0 × 10 + 2 = 2.',
      'Now, read the second digit, 6: h = 2 × 10 + 6 = 26. That is the whole window.',
      'So, wrap the number around the clock: 26 mod 101. Since 26 is less than 101, the remainder is 26 itself.',
      'Hence h("26") = 26 in base 10 modulo 101.',
    ],
    answer: 'h("26") = 26 (base 10, mod 101)',
  },
  {
    kind: 'equation',
    latex: 'h(w) = \\Big(\\sum_{j=0}^{m-1} w[j] \\cdot 10^{\\,m-1-j}\\Big) \\bmod q = \\big(\\cdots((w[0] \\cdot 10 + w[1]) \\cdot 10 + w[2]) \\cdots\\big) \\bmod q',
    note: 'Horner\'s rule evaluates the sum with m − 1 multiplications and m additions, taking the remainder at every step so the numbers never grow large.',
  },
  { kind: 'heading', text: 'The Rolling Window: Drop One, Add One' },
  {
    kind: 'para',
    text: 'Now the magic trick. Picture a train window sliding past a row of houses. The window shows two digits, "26", and we know its fingerprint, 26. The window slides one place. The 2 leaves. A 5 enters. The window now reads "65". Must we build a new fingerprint from scratch? No. The old number still contains the 6. Take away the 2, slide everything one place left, and add the 5.',
  },
  {
    kind: 'para',
    text: 'Taking away the 2 is the careful part. The 2 sat in the tens place. Its weight was 10, so we remove $2 \\times 10 = 20$. What remains, $26 - 20 = 6$, is the 6, waiting for its new weight. Multiply by 10 to slide it into the tens place: $60$. Add the entering 5: $65$. This is the **rolling rehash**. It costs one subtraction, one multiplication and one addition, however long the window is.',
  },
  {
    kind: 'equation',
    latex: 'h(\\text{new}) = \\big(h(\\text{old}) - w[0] \\cdot 10^{\\,m-1}\\big) \\cdot 10 + w[m] \\pmod q',
    note: 'Drop the leaving letter times its place weight, slide the rest up by one place, add the entering letter, and take the remainder. For a general base, b replaces the 10.',
  },
  {
    kind: 'figure',
    caption:
      'The rolling rehash on the text "265" with a window of two letters, base 10, modulus 101. The window slides from "26" (hash 26) to "65". Drop the leaving 2 with its weight: 26 − 2 × 10 = 6. Slide: 6 × 10 = 60. Add the entering 5: 65. The clock of 101 leaves 65 unchanged, so h("65") = 65.',
    svg: figRollingSvg(),
  },
  {
    kind: 'example',
    title: 'Roll the hash from "26" to "65"',
    steps: [
      'Sol. The old window is "26" with h = 26. The window has length 2, so the leaving letter sits in the tens place and weighs 10.',
      'Now, drop the 2 together with its weight: 26 − 2 × 10 = 26 − 20 = 6. Only the 6 is left.',
      'So, slide one place and add the newcomer: 6 × 10 = 60, and then 60 + 5 = 65.',
      'Hence ((26 − 2 × 10) × 10 + 5) mod 101 = 65, and a direct Horner check on "65" gives 6 × 10 + 5 = 65 as well.',
    ],
    answer: 'h("65") = ((26 − 2 × 10) × 10 + 5) mod 101 = 65',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Two traps in the rolling step',
    text: 'First trap: a negative remainder. If the old hash is 11 and the leaving letter weighs $3 \\times 100 = 300$, then $11 - 300 = -289$, and a negative remainder confuses many languages. Reduce the leaving weight modulo $q$ first; then one addition of $q$ is enough to make the value non-negative before you multiply. Second trap: skipping the remainder. Without a mod at every step the numbers grow past what a computer word can hold. Mod early, mod always.',
  },
  {
    kind: 'algorithm',
    title: 'Rabin-Karp matcher (digits, base 10, modulus q)',
    lines: [
      { code: 'hP = Horner(P) mod q', note: 'the fingerprint of the pattern' },
      { code: 'h = Horner(T[0 .. m − 1]) mod q;  B = pow(10, m − 1) mod q', note: 'the first window, and the place weight of a leaving letter' },
      { code: 'for s = 0 to n − m:', note: 'slide the window one place at a time' },
      { code: '    if h == hP and T[s .. s + m − 1] == P: report shift s', note: 'same number and the letters agree: a true hit' },
      { code: '    if s < n − m: h = ((h − T[s] · B) · 10 + T[s + m]) mod q', note: 'drop the leaving letter, slide, add the entering letter' },
    ],
    note: 'Each window costs a constant number of arithmetic steps. Only a hash match costs m letter comparisons, and that is where false hits bite.',
  },
  { kind: 'heading', text: 'False Hits: When Two Words Wear One Number' },
  {
    kind: 'para',
    text: 'Here is the catch, told honestly. Two different words can land on the same clock position. That is a **collision**. When a window\'s fingerprint equals the pattern\'s fingerprint but the letters differ, we call it a **false hit**. A false hit is not an error. The letter check catches it every time. A false hit is only a wasted check.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'False hit (spurious hit)',
    text: 'A shift $s$ is said to be a spurious hit, or false hit, if $h(T[s..s+m-1]) = h(P)$ but $T[s..s+m-1] \\ne P$. In five-year-old words: two children pressed the same thumb print, yet their whole hands are different. The print promised too much, and the finger-by-finger check tells the truth.',
  },
  {
    kind: 'para',
    text: 'Let us make a false hit on purpose. Use a tiny clock, modulus 10. A clock of size 10 keeps only the last digit of a number. The pattern is "26", with fingerprint $26 \\bmod 10 = 6$. The text is "362". Its first window is "36", with fingerprint $36 \\bmod 10 = 6$. The same number! But 3 is not 2. The letter check fails, and we record one false hit. The next window is "62", with fingerprint $62 \\bmod 10 = 2$. That differs from 6, so the window is skipped at once. The text holds no true copy of "26", so the tally is one false hit and zero true hits.',
  },
  {
    kind: 'figure',
    caption:
      'The false-hit witness. Pattern "26" has fingerprint 26 mod 10 = 6. In the text "362" the window "36" has fingerprint 36 mod 10 = 6, so the numbers agree but the letters do not: 3 ≠ 2. That is one false hit. The window "62" has fingerprint 2 and is skipped. The tally is 1 false hit and 0 true hits.',
    svg: figFalseHitSvg(),
  },
  {
    kind: 'example',
    title: 'A deliberate false hit: "362" against "26", modulus 10',
    steps: [
      'Sol. Fingerprint the pattern: h("26") = (2 × 10 + 6) mod 10 = 26 mod 10 = 6.',
      'Now, fingerprint the first window, "36": h("36") = 36 mod 10 = 6. The numbers agree, so the letters are checked, and 3 against 2 fails. This is a false hit.',
      'So, roll to the next window, "62": h("62") = 62 mod 10 = 2. The number differs from 6, and the window is skipped without a letter comparison.',
      'Hence the search over "362" records 1 false hit and 0 true hits: "26" does not occur in the text.',
    ],
    answer: '1 false hit, 0 true hits',
  },
  {
    kind: 'para',
    text: 'Why did the false hit happen? The clock was tiny. With modulus 10 only ten fingerprints exist, so a crowd of windows must share them. With a large modulus, sharing becomes rare. If remainders behave like random draws, each window has about a $1/q$ chance of colliding with the pattern. Over $n - m + 1$ windows we expect about $(n - m + 1)/q$ false hits. With $q = 101$ and a text of ten thousand letters, that is about 99 wasted checks. Choose $q$ large, and preferably prime.',
  },
  { kind: 'heading', text: 'Which Tool Wins When' },
  {
    kind: 'para',
    text: 'Time to compare the tools like toys on a shelf. Each is honest about its price. The naive scan spends nothing on preparation but may pay $m$ comparisons at every shift. KMP buys a small table and then reads the text once, always. Rabin-Karp buys one fingerprint and then rolls it, quickly on average, with the small risk of false hits. A fourth toy sits beside them, the **finite-automaton matcher**, and it is the parent of KMP.',
  },
  {
    kind: 'table',
    caption: 'The matchers side by side (n = text length, m = pattern length, q = modulus, Σ = alphabet)',
    head: ['Matcher', 'Preprocessing', 'Matching time', 'Extra memory', 'Shines when'],
    rows: [
      ['Naive scan', 'none', '$O((n - m + 1)\\,m)$; 16 comparisons on the witness', '$O(1)$', 'the text is short, or the pattern is sought only once'],
      ['Rabin-Karp', '$\\Theta(m)$', 'expected $O(n + m)$; worst case $O((n - m + 1)\\,m)$ when every hit is false', '$O(1)$ beyond the pattern itself', 'many patterns at once, or text that arrives as a stream'],
      ['Finite automaton', '$O(m\\,|\\Sigma|)$', '$\\Theta(n)$', '$O(m\\,|\\Sigma|)$', 'the same pattern is sought in many long texts'],
      ['KMP', '$\\Theta(m)$', '$\\Theta(n)$, guaranteed; 10 comparisons on the witness', '$O(m)$ for the table', 'a worst-case promise is needed, or the text cannot be re-read'],
    ],
  },
  {
    kind: 'para',
    text: 'A word about the fourth toy. The finite-automaton matcher builds a little machine. It has one state per letter matched and one rule per state for every letter of the alphabet. Feed the text through the machine, one letter at a time, and matching takes $\\Theta(n)$. But the machine costs $O(m |\\Sigma|)$ to build. KMP reaches the same linear scan with a far smaller table, because the prefix function computes the next state on the fly. For a big alphabet, that is a large saving.',
  },
  {
    kind: 'list',
    marker: 'roman',
    items: [
      'KMP wins when you must promise the worst case: a stream that cannot be re-read, a real-time system, or a text full of repeats such as abababab. The run time is $\\Theta(n + m)$, always.',
      'Rabin-Karp wins when you search for many patterns at once. Hash every pattern, keep the hashes in a set, and test each window against the whole set with one lookup. The method also extends to two-dimensional patterns, a picture inside a picture.',
      'Rabin-Karp also wins when a quick answer on average is enough. Its expected time is $O(n + m)$ with a large modulus. Its worst case falls back to the naive bound.',
      'The naive scan wins when the text is short, the alphabet is large, and mismatches come early. On random letters it usually stops after a comparison or two, so its expected total is linear, and it has no table to build.',
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Worst case versus expected case',
    text: 'KMP is linear in the worst case. Rabin-Karp is linear only in expectation, and only with a good modulus. A hostile text and a tiny modulus drag it back to the naive bound, because every window becomes a false hit. Neither tool is simply better. One buys certainty with a table. The other buys simplicity and many-pattern search with a little risk. In five-year-old words: one toy always works at the same speed; the other is usually faster to set up but sometimes needs a second look.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The people behind the names',
    text: 'Donald Knuth, Vaughan Pratt and James Morris published their linear-time matcher together in 1977. Richard Karp and Michael Rabin published the fingerprinting matcher in 1987, building on Rabin\'s 1981 report on fingerprinting by random polynomials. In five-year-old words: two teams, ten years apart, each found a way to stop re-reading the letter.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Exam map (honest)',
    text: 'In GATE-style papers this topic returns in a few repeatable shapes. (1) Count the character comparisons of the naive scan on a given text and pattern, exactly as we counted 16 = 7 + 1 + 8. (2) Write the prefix function of a given pattern, as in π(abababca) = [0, 0, 1, 2, 3, 4, 0, 1]. (3) Trace a KMP mismatch and say where the pattern falls back, or quote the worst-case time Θ(n + m). (4) Compute a Rabin-Karp hash or a rolling rehash with a stated base and modulus, such as our 26 to 65. (5) Count spurious hits for a small modulus, as in our one false hit on "362". These are exam-style patterns in the GATE manner. None of them is a question from a real past paper.',
  },
  {
    kind: 'table',
    caption: 'The witness ledger: every pinned number of this lesson in one place (all from our engine)',
    head: ['What we measured', 'Witness', 'Result'],
    rows: [
      ['Naive comparisons', 'T = ababababca, P = abababca', '16 (7+1+8): 7 at shift 0, 1 at shift 1, 8 at shift 2'],
      ['Prefix function', 'P = abababca', 'pi(abababca) = [0,0,1,2,3,4,0,1]'],
      ['KMP match', 'same witness', 'KMP finds shift 2'],
      ['KMP work', 'same witness', '10 comparisons, 1 fall-back (q from 6 to 4)'],
      ['Horner hash', 'window "26", base 10, mod 101', 'h("26") = 26'],
      ['Rolling rehash', 'window "26" slides to "65" (drop 2, add 5)', '((26 - 2*10)*10 + 5) mod 101 = 65'],
      ['False-hit witness', '"362" vs "26", mod 10', '1 false hit, 0 true'],
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself: five quick questions',
    items: [
      {
        q: 'The naive scan searches T = ababababca for P = abababca. How many character comparisons does it make in total?',
        options: ['16, split as 7 + 1 + 8', '8, one full comparison of the pattern', '24, which is 3 shifts × 8 letters', '3, one per shift', '10, one per text letter'],
        answer: 0,
        explain: 'Shift 0 compares seven letters before a meets c, shift 1 fails after one comparison, and shift 2 compares all eight: 7 + 1 + 8 = 16. Option 1 counts only the successful shift, option 2 assumes every shift runs to the end, option 3 confuses shifts with comparisons, and option 4 is the KMP count, not the naive one.',
      },
      {
        q: 'Which row is the prefix function π of the pattern abababca?',
        options: ['[0, 1, 2, 3, 4, 5, 6, 7]', '[0, 0, 0, 0, 0, 0, 0, 0]', '[0, 0, 1, 2, 3, 4, 0, 1]', '[0, 0, 1, 2, 3, 4, 5, 1]', '[1, 1, 1, 1, 1, 1, 1, 1]'],
        answer: 2,
        explain: 'The pattern overlaps itself in abab, so the values climb 1, 2, 3, 4 along ababa and ababab, drop to 0 at the letter c, which no prefix ends with, and return to 1 at the final a: [0, 0, 1, 2, 3, 4, 0, 1]. Option 0 counts positions, option 1 assumes no overlap, option 3 forgets that c breaks the chain, and option 4 ignores the growing border.',
      },
      {
        q: 'KMP searches T = ababababca for P = abababca. Where is the match found, and how many fall-backs happen?',
        options: ['shift 0, with 0 fall-backs', 'shift 2, with 1 fall-back', 'shift 2, with 3 fall-backs', 'shift 1, with 1 fall-back', 'no match is found'],
        answer: 1,
        explain: 'Six letters match, the text letter a defeats the pattern letter c, and the single fall-back sends q from 6 to 4; the match then completes at shift 2. Option 0 ignores the mismatch at c, option 2 miscounts the fall-backs (there is exactly one), option 3 picks the shift that fails at once, and option 4 misses the real occurrence at shift 2.',
      },
      {
        q: 'A window of two digits reads "26" and has hash 26 in base 10 with modulus 101. It slides one place to "65": the 2 leaves and a 5 enters. What is the new hash?',
        options: ['26, because the modulus is unchanged', '11, because 65 mod 101 leaves a remainder', '60, because the 5 is not yet added', '5, the value of the entering digit', '65'],
        answer: 4,
        explain: 'Drop the leaving 2 with its tens weight: 26 − 2 × 10 = 6. Slide and add: 6 × 10 + 5 = 65, and 65 is below 101, so the clock leaves it: ((26 − 2 × 10) × 10 + 5) mod 101 = 65. Option 0 refuses to roll the window, option 1 invents a remainder, option 2 forgets the entering digit, and option 3 keeps only the newcomer.',
      },
      {
        q: 'Rabin-Karp searches the text "362" for the pattern "26" with base 10 and modulus 10. How many false hits and true hits occur?',
        options: ['0 false hits, 1 true hit', '2 false hits, 0 true hits', '1 false hit, 0 true hits', '1 false hit, 1 true hit', '0 false hits, 0 true hits'],
        answer: 2,
        explain: 'The pattern hashes to 26 mod 10 = 6. The window "36" also hashes to 6 but differs in its first letter, so it is one false hit; the window "62" hashes to 2 and is skipped. "26" never occurs, so there are 0 true hits. Option 0 trusts the hash without the letter check, option 1 also counts "62", option 3 believes the false hit is real, and option 4 overlooks the collision on "36".',
      },
    ],
  },
  { kind: 'heading', text: 'Formula Cards' },
  {
    kind: 'formula',
    name: 'Naive matching time',
    latex: 'O((n - m + 1) \\cdot m)',
    note: 'Every one of the n − m + 1 shifts may cost m comparisons. The witness spends 16 = 7 + 1 + 8.',
  },
  {
    kind: 'formula',
    name: 'Prefix function',
    latex: '\\pi[q] = \\max \\{ k \\lt q : P[0..k-1] \\text{ is a suffix of } P[0..q] \\}',
    note: 'The longest piece that is both a beginning and an ending of the pattern so far. For abababca: [0, 0, 1, 2, 3, 4, 0, 1].',
  },
  {
    kind: 'formula',
    name: 'KMP fall-back and running time',
    latex: 'q \\leftarrow \\pi[q - 1] \\quad \\text{on a mismatch}; \\qquad T(n, m) = \\Theta(n + m)',
    note: 'The pattern slides using its own overlap while the text letter stays put. The witness: 10 comparisons, 1 fall-back, match at shift 2.',
  },
  {
    kind: 'formula',
    name: 'Fingerprint by Horner\'s rule',
    latex: 'h(w) = \\Big(\\sum_{j=0}^{m-1} w[j] \\cdot b^{\\,m-1-j}\\Big) \\bmod q',
    note: 'Read the window as a base-b number and wrap it around a clock of size q. In base 10 modulo 101, h("26") = 26.',
  },
  {
    kind: 'formula',
    name: 'Rolling rehash',
    latex: 'h_{\\text{new}} = \\big(h_{\\text{old}} - w[0] \\cdot b^{\\,m-1}\\big) \\cdot b + w[m] \\pmod q',
    note: 'Drop the leaving letter with its place weight, slide, add the entering letter. From "26" to "65": ((26 − 2 × 10) × 10 + 5) mod 101 = 65.',
  },
  {
    kind: 'formula',
    name: 'Rabin-Karp time and expected false hits',
    latex: '\\text{expected } O(n + m); \\qquad \\mathbb{E}[\\text{false hits}] \\approx \\frac{n - m + 1}{q}',
    note: 'Needs a large modulus; the worst case falls back to O((n − m + 1) m). With q = 101 and a text of 10,000 letters, about 99 false hits are expected.',
  },
]
}

let blocks02c: Block[]
{ // seat 02 part c (CS RUN 79 swarm)

/* ================================================================== */
/* 9.2 STRING MATCHING: KMP AND RABIN-KARP — CS RUN 79, seat alg02.     */
/* Part C: the exercises block, 4 / 4 / 4 (L1 / L2 / L3), every         */
/* solution a Sol. / Now, / So, / Hence chain. 3 solution figures: the  */
/* rehash arithmetic (drop 2, add 5 -> 65), the pi-table construction   */
/* walk for abababca = [0,0,1,2,3,4,0,1], the slide-candidate strip.    */
/* Own witnesses, all verified with the pin engine's own functions:     */
/* naive aaaaa/aab = 3+3+3 = 9; KMP on abababcabababca -> shifts 0, 7   */
/* with 0 fall-backs; RK on 31415926535 vs 26 (mod 101) -> shift 6,     */
/* 0 false; RK on 3626 vs 26 (mod 10) -> 1 false, 1 true; naive on      */
/* a*10 vs aab = 24, pi(aab) = [0,1,0], 8 fall-backs; h(314) = 11,      */
/* h(141) = 40; expected false hits 9993/101 ~ 99.                      */
/* Born-ELI5 per amendment 17. SVG builders are module-private.         */
/* ================================================================== */

/* ---------- tiny SVG helpers (module-private) ---------- */
type Anchor = 'start' | 'middle' | 'end'
type CellKind = 't' | 'g' | 'x' | 'w'
interface CellSpec {
  ch: string
  fill: string
  stroke: string
  ink: string
}
const r1 = (v: number): string => (Math.round(v * 10) / 10).toString()
const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
function txt(x: number, y: number, s: string, fill: string, size = 10.5, anchor: Anchor = 'start', weight = 400): string {
  return `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}">${esc(s)}</text>`
}
function box(x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1, rx = 4): string {
  return `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}
function line(x1: number, y1: number, x2: number, y2: number, stroke: string, sw = 1, dash?: string): string {
  return `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
function arrow(x1: number, y1: number, x2: number, y2: number, color: string, sw = 2): string {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const head = 9
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI
  return (
    line(x1, y1, x2 - ux * (head - 1), y2 - uy * (head - 1), color, sw) +
    `<polygon points="0,0 ${-head},${head / 2} ${-head},${-head / 2}" fill="${color}" transform="translate(${r1(x2)} ${r1(y2)}) rotate(${r1(ang)})"/>`
  )
}
function svgWrap(w: number, h: number, label: string, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">${body}</svg>`
}
function mk(kind: CellKind, ch: string): CellSpec {
  if (kind === 't') return { ch, fill: '#dbeafe', stroke: '#2563eb', ink: '#1e293b' }
  if (kind === 'g') return { ch, fill: '#dcfce7', stroke: '#059669', ink: '#1e293b' }
  if (kind === 'x') return { ch, fill: '#fee2e2', stroke: '#dc2626', ink: '#1e293b' }
  return { ch, fill: '#ffffff', stroke: '#cbd5e1', ink: '#64748b' }
}
function cell(x: number, y: number, w: number, h: number, c: CellSpec, size = 13): string {
  return box(x, y, w, h, c.fill, c.stroke, 1.5, 3) + txt(x + w / 2, y + h / 2 + size * 0.36, c.ch, c.ink, size, 'middle', 700)
}
function pillW(label: string, size = 10.5): number {
  return label.length * size * 0.62 + 14
}
function pill(x: number, y: number, label: string, fill: string, ink: string, size = 10.5): string {
  const w = pillW(label, size)
  const h = size + 10
  return box(x, y, w, h, fill, fill, 1, h / 2) + txt(x + w / 2, y + h / 2 + size * 0.36, label, ink, size, 'middle', 700)
}

/* ---------- Solution figure 1 — the rehash arithmetic (drop 2, add 5 -> 65) ---------- */
function solRehashSvg(): string {
  const W = 560
  const H = 246
  const rows: Array<[string, string, string, string]> = [
    ['old window "26"', 'h = 26', '#dbeafe', '#2563eb'],
    ['drop the 2: subtract 2 × 10', '26 − 20 = 6', '#fee2e2', '#dc2626'],
    ['slide one place: multiply by 10', '6 × 10 = 60', '#fef9c3', '#94a3b8'],
    ['add the entering 5', '60 + 5 = 65', '#dcfce7', '#059669'],
    ['wrap round the clock: mod 101', '65 mod 101 = 65', '#dbeafe', '#2563eb'],
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 22, 'Rolling the hash from "26" to "65": drop, slide, add, wrap', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 40, 'window length 2 · base 10 · modulus 101 · the leaving digit weighs 10', '#64748b', 10, 'middle')
  rows.forEach((r, i) => {
    const y = 56 + i * 36
    out += txt(36, y + 18, r[0], '#334155', 10.5, 'start')
    out += arrow(262, y + 13, 296, y + 13, '#64748b', 1.5)
    out += box(304, y, 150, 26, r[2], r[3], 1.5, 5)
    out += txt(379, y + 18, r[1], '#1e293b', 11.5, 'middle', 700)
    if (i < rows.length - 1) out += line(379, y + 26, 379, y + 36, '#94a3b8', 1.5)
  })
  out += txt(474, 56 + 4 * 36 + 18, '= h("65")', '#7c3aed', 11.5, 'start', 700)
  out += txt(W / 2, 238, 'four moves: one subtraction, one multiplication, one addition, one mod; no letter compared', '#334155', 10.5, 'middle')
  return svgWrap(
    W,
    H,
    'The rolling rehash arithmetic as a ladder. Start from the hash 26 of the window 26. Drop the leaving 2 with its weight: 26 minus 20 is 6. Slide: 6 times 10 is 60. Add the entering 5: 65. Wrap round the clock of 101: 65 stays 65, which is the hash of the window 65.',
    out,
  )
}

/* ---------- Solution figure 2 — the pi-table construction walk ---------- */
function solPiWalkSvg(): string {
  const P = 'abababca'.split('')
  const PI = [0, 0, 1, 2, 3, 4, 0, 1]
  const W = 560
  const H = 376
  const x0 = 76
  const cw = 32
  const ch = 16
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 22, 'Building the table: the pattern abababca searches itself, one letter at a time', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 40, 'the small row above each line is the pattern\'s beginning slid over its own ending', '#64748b', 10, 'middle')
  out += txt(W / 2, 54, 'green = agree · red = no overlap · "both" = ending of the line and beginning of the pattern', '#64748b', 10, 'middle')
  const notes: Record<number, string> = {
    1: 'π[1] = 0 · b starts nothing',
    2: 'π[2] = 1 · "a" is both',
    3: 'π[3] = 2 · "ab" is both',
    4: 'π[4] = 3 · "aba" is both',
    5: 'π[5] = 4 · "abab" is both',
    6: 'π[6] = 0 · c starts nothing',
    7: 'π[7] = 1 · "a" is both',
  }
  for (let q = 1; q < 8; q++) {
    const yb = 90 + (q - 1) * 40
    const yt = yb - 19
    const k = PI[q]
    out += txt(x0 - 8, yb + 12, `q = ${q}`, '#334155', 10.5, 'end', 700)
    for (let j = 0; j <= q; j++) {
      const inSuffix = k > 0 && j >= q + 1 - k
      out += cell(x0 + j * cw, yb, cw, ch, mk(inSuffix ? 'g' : j === q && k === 0 ? 'x' : 't', P[j]), 11.5)
    }
    if (k > 0) {
      for (let j = 0; j < k; j++) out += cell(x0 + (q + 1 - k + j) * cw, yt, cw, ch, mk('g', P[j]), 11.5)
    }
    const lx = x0 + 8 * cw + 14
    out += txt(lx, yb + 12, notes[q], q === 6 ? '#dc2626' : '#1e293b', 10.5, 'start', 700)
  }
  out += txt(W / 2, 366, 'with π[0] = 0 first, the right column reads [0, 0, 1, 2, 3, 4, 0, 1]', '#7c3aed', 11, 'middle', 700)
  return svgWrap(
    W,
    H,
    'The construction of the prefix table for the pattern abababca. Each line shows the pattern read up to letter q, with the ending that matches a beginning coloured green and the matching beginning drawn as a small row above it. The values down the right column are pi 1 equals 0, pi 2 equals 1, pi 3 equals 2, pi 4 equals 3, pi 5 equals 4, pi 6 equals 0 and pi 7 equals 1. With pi 0 equal to 0 the table is 0, 0, 1, 2, 3, 4, 0, 1.',
    out,
  )
}

/* ---------- Solution figure 3 — the slide candidates (1, 2, 3) ---------- */
function solSlideSvg(): string {
  const T = 'abababab'.split('')
  const P = 'ababab'.split('')
  const W = 560
  const H = 312
  const x0 = 100
  const cw = 34
  const ch = 28
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += txt(W / 2, 22, 'After six matched letters ababab and a mismatch on c: which slide is safe?', '#1e293b', 12, 'middle', 700)
  out += txt(W / 2, 40, 'the pattern ababab is laid under the already matched text letters at slides 1, 2 and 3', '#64748b', 10, 'middle')
  out += txt(x0 - 10, 82, 'text T', '#334155', 10.5, 'end', 700)
  for (let j = 0; j < 8; j++) out += cell(x0 + j * cw, 62, cw, ch, mk('t', T[j]))
  const rows: Array<{ s: number; ok: boolean; note: string }> = [
    { s: 1, ok: false, note: 'unsafe: a meets b' },
    { s: 2, ok: true, note: 'safe: 4 letters agree' },
    { s: 3, ok: false, note: 'unsafe: a meets b' },
  ]
  rows.forEach((row, r) => {
    const y = 112 + r * 56
    out += txt(x0 - 10, y + 19, `slide ${row.s}`, '#334155', 10.5, 'end', 700)
    for (let j = 0; j < 6; j++) {
      const agree = P[j] === T[row.s + j]
      out += cell(x0 + (row.s + j) * cw, y, cw, ch, mk(agree ? 'g' : 'x', P[j]))
    }
    out += txt(x0 + 9 * cw + 12, y + 19, row.note, row.ok ? '#059669' : '#dc2626', 10.5, 'start', 700)
  })
  out += txt(W / 2, 290, 'the ending abab of the match is the pattern\'s beginning: slide 2 keeps four letters', '#334155', 10.5, 'middle')
  out += txt(W / 2, 306, 'the table says the same thing: q = 6 falls back to π[5] = 4, a slide of 2', '#7c3aed', 11, 'middle', 700)
  return svgWrap(
    W,
    H,
    'Three candidate slides of the pattern ababab under the matched text letters abababab. A slide of 1 fails at once because the pattern letter a meets the text letter b. A slide of 2 is safe: the four letters abab agree and the pattern letter a meets the text letter a. A slide of 3 fails again, a against b, and would skip the match found at a slide of 2.',
    out,
  )
}

/* ---------- Part C blocks: the exercises ---------- */
blocks02c = [
  {
    kind: 'exercises',
    title: 'Exercises: string matching with KMP and Rabin-Karp',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'A row of five beads reads aaaaa. The pattern is aab. Run the naive scan by hand. How many comparisons does each shift cost, and what is the total?',
            solution: [
              'Sol. Lay the pattern at shift 0. The first two letters agree, a and a. The third pattern letter is b, and the text has a. So this shift costs 3 comparisons.',
              'Now, slide to shift 1 and then to shift 2. Each time the same thing happens: two agreements, then a against b. Each shift costs 3 comparisons.',
              'So, a text of 5 letters and a pattern of 3 letters leave 5 − 3 + 1 = 3 shifts, and each costs 3 comparisons.',
              'Hence the total is 3 + 3 + 3 = 9 comparisons, and the pattern never occurs.',
            ],
            answer: '9 comparisons (3 + 3 + 3); aab does not occur in aaaaa',
          },
          {
            q: 'The prefix table of abababca is [0, 0, 1, 2, 3, 4, 0, 1]. During a search, a mismatch happens on the pattern letter c at index 6, after six letters matched. To which index does the pattern fall back, and how far does it slide?',
            solution: [
              'Sol. A mismatch at pattern index q falls back to index π[q − 1]. Here q = 6, because c sits at index 6.',
              'Now, read the table: π[5] = 4. The pattern falls back to index 4.',
              'So, the matched count drops from 6 letters to 4 letters, and the pattern slides 6 − 4 = 2 places.',
              'Hence the fall-back goes to index 4, a slide of 2 places, and the text letter that beat c is tried against the pattern letter a.',
            ],
            answer: 'fall back to index π[5] = 4; the pattern slides 2 places',
          },
          {
            q: 'Compute the fingerprint of the window "65" directly with Horner\'s rule, base 10, modulus 101. Then say what this tells you about the rolling rehash from "26" to "65" in this lesson.',
            solution: [
              'Sol. Start with h = 0 and read the first digit: h = 0 × 10 + 6 = 6.',
              'Now, read the second digit: h = 6 × 10 + 5 = 65.',
              'So, wrap the number round the clock: 65 mod 101 = 65, because 65 is smaller than 101.',
              'Hence h("65") = 65, which is exactly the number the rolling rehash produced when it dropped the 2 and added the 5.',
            ],
            answer: 'h("65") = 65, the same value the rolling rehash gave',
          },
          {
            q: 'A window of two digits reads "26" and has hash 26 in base 10 with modulus 101. The window slides one place: the 2 leaves, a 5 enters, and the window reads "65". Use the rolling rehash to find the new hash.',
            solution: [
              'Sol. The window has length 2, so the leaving digit sat in the tens place. Its weight is 10, and it carries away 2 × 10 = 20.',
              'Now, subtract: 26 − 20 = 6. What is left is the 6.',
              'So, slide one place and add the newcomer: 6 × 10 = 60, and then 60 + 5 = 65.',
              'Hence the new hash is ((26 − 2 × 10) × 10 + 5) mod 101 = 65.',
            ],
            answer: '((26 − 2 × 10) × 10 + 5) mod 101 = 65',
            figures: [
              {
                caption: 'The rehash arithmetic as a ladder: drop the 2 (26 − 20 = 6), slide (6 × 10 = 60), add the 5 (65), wrap round the clock of 101 (still 65).',
                svg: solRehashSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Build the prefix function of the pattern abababca letter by letter, using the rule that the pattern searches itself. Write the full table.',
            solution: [
              'Sol. Start with π[0] = 0 and no overlap. At the second letter, b, compare with the first letter, a: they differ, so π[1] = 0.',
              'Now, the third letter, a, agrees with the first letter, so the overlap is a and π[2] = 1. The next three letters, b, a, b, each extend the overlap: π[3] = 2, π[4] = 3, π[5] = 4.',
              'So, at the seventh letter, c, shorten the overlap abab step by step: ab fails, a fails, nothing is left, so π[6] = 0.',
              'Hence the last letter, a, matches the first letter again, π[7] = 1, and the table is [0, 0, 1, 2, 3, 4, 0, 1].',
            ],
            answer: 'π(abababca) = [0, 0, 1, 2, 3, 4, 0, 1]',
            figures: [
              {
                caption: 'The table built letter by letter: the green ending of each line matches a beginning of the pattern, drawn as the small row above it. The right column reads 0, 1, 2, 3, 4, 0, 1 after π[0] = 0.',
                svg: solPiWalkSvg(),
              },
            ],
          },
          {
            q: 'Run KMP with the pattern abababca and its table [0, 0, 1, 2, 3, 4, 0, 1] on the text abababcabababca (15 letters). Where does the pattern occur, and how many fall-backs happen?',
            solution: [
              'Sol. Read the first eight letters, abababca. Every letter agrees, so q reaches 8 and a match is reported at shift 8 − 8 = 0.',
              'Now, keep the overlap after the hit: q = π[7] = 1. The ninth text letter is b, and it agrees with the pattern\'s second letter, so q becomes 2.',
              'So, each of the next six letters, a, b, a, b, c, a, extends the match, and q climbs 3, 4, 5, 6, 7, 8. A second match is reported at shift 15 − 8 = 7.',
              'Hence the pattern occurs at shifts 0 and 7 with 0 fall-backs: no text letter ever disagreed with the pattern.',
            ],
            answer: 'shifts 0 and 7; 0 fall-backs',
          },
          {
            q: 'Use Rabin-Karp with base 10 and modulus 101 to search the text 31415926535 for the pattern 26. List the fingerprint of every window, and say where the pattern occurs and how many false hits there are.',
            solution: [
              'Sol. The pattern has fingerprint h("26") = 26. A window of two digits is simply its value, because every two-digit number is below 101.',
              'Now, read the windows in order: 31, 14, 41, 15, 59, 92, 26, 65, 53, 35. Their fingerprints are 31, 14, 41, 15, 59, 92, 26, 65, 53 and 35.',
              'So, only the seventh window, 26, has the fingerprint 26. Its letters are checked and they agree, so it is a true hit at shift 6.',
              'Hence "26" occurs once, at shift 6, and there are 0 false hits: no other window shares the fingerprint.',
            ],
            answer: 'one true hit at shift 6; 0 false hits',
          },
          {
            q: 'Rabin-Karp searches the text 3626 for the pattern 26 with base 10 and modulus 10. Find the fingerprint of each window. Count the false hits and the true hits.',
            solution: [
              'Sol. The pattern has fingerprint h("26") = 26 mod 10 = 6.',
              'Now, the windows are 36, 62 and 26, with fingerprints 6, 2 and 6. The first and the third window match the pattern\'s number.',
              'So, the first window, 36, is compared letter by letter: 3 is not 2, so it is a false hit. The third window, 26, agrees in both letters, so it is a true hit at shift 2.',
              'Hence the text 3626 gives 1 false hit and 1 true hit.',
            ],
            answer: '1 false hit (window "36") and 1 true hit (shift 2)',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Six letters of the text ababababca have matched the first six letters of abababca, and the text letter a at index 6 defeats the pattern letter c. A slide of 1, 2 or 3 places is proposed. Check each slide against the already matched letters. Which is the first safe slide, and how does it agree with the prefix table?',
            solution: [
              'Sol. Try a slide of 1. The pattern\'s first letter, a, would sit under the text\'s second letter, b. They disagree, so a slide of 1 cannot match.',
              'Now, try a slide of 2. The pattern\'s first four letters, abab, sit under the matched letters abab, and the pattern\'s fifth letter, a, sits under the text letter a that defeated c. Everything agrees, so the slide of 2 is safe.',
              'So, a slide of 3 is unsafe and too far: its first letter, a, would sit under the text letter b, and it would also skip the match that begins at a slide of 2.',
              'Hence the first safe slide is 2 places, which is exactly what the table says: fall back from index 6 to π[5] = 4, a drop of 2.',
            ],
            answer: 'the first safe slide is 2 places; it matches the fall-back q = 6 to π[5] = 4',
            figures: [
              {
                caption: 'The three candidate slides under the matched letters abababab. Slides 1 and 3 fail at their first letter, a against b. Slide 2 keeps four matched letters and wins.',
                svg: solSlideSvg(),
              },
            ],
          },
          {
            q: 'Take the text aaaaaaaaaa (ten letters a) and the pattern aab. How many comparisons does the naive scan make? Then build the prefix table of aab and run KMP: how many fall-backs occur, and is the pattern found?',
            solution: [
              'Sol. The naive scan tries 10 − 3 + 1 = 8 shifts. At every shift two letters a agree and the third fails, a against b. So each shift costs 3 comparisons, and the total is 8 × 3 = 24.',
              'Now, build the table for aab: the second letter a matches the first, so π[1] = 1, and the third letter b matches no beginning, so π = [0, 1, 0].',
              'So, run KMP: the first two letters a, a match and q becomes 2. Each later text letter a defeats the pattern letter b at index 2, so the pattern falls back to π[1] = 1, and the same letter a then matches the pattern\'s second letter, returning q to 2.',
              'Hence KMP makes 8 fall-backs, one for each text letter at indices 2 to 9, finds no match, and still reads each text letter only once.',
            ],
            answer: 'naive: 24 comparisons; KMP: π(aab) = [0, 1, 0], 8 fall-backs, no match',
          },
          {
            q: 'A window of three digits reads 314 in base 10 with modulus 101, so its hash is 11. The window slides to 141. Compute the new hash with the rolling rehash, taking care with the negative remainder, and check it with Horner\'s rule.',
            solution: [
              'Sol. The leaving digit is 3 and the window has length 3, so its weight is 100. The leaving amount is 3 × 100 = 300.',
              'Now, subtract: 11 − 300 = −289. The value is negative, so add the modulus until it lands between 0 and 100: −289 + 101 + 101 + 101 = 14.',
              'So, slide and add the entering digit 1: 14 × 10 + 1 = 141, and 141 mod 101 = 40.',
              'Hence h("141") = ((11 − 3 × 100) × 10 + 1) mod 101 = 40, and Horner\'s rule agrees: 141 mod 101 = 40.',
            ],
            answer: 'h("141") = ((11 − 3 × 100) × 10 + 1) mod 101 = 40',
          },
          {
            q: 'A text of 10,000 letters is searched for a pattern of 8 letters with Rabin-Karp, base 10, modulus q = 101. About how many false hits are expected if remainders behave like random draws? How many letter comparisons do they cost, and how does that compare with the naive scan\'s ceiling?',
            solution: [
              'Sol. The number of windows is n − m + 1 = 10,000 − 8 + 1 = 9,993.',
              'Now, each window has about a 1/q chance of sharing the pattern\'s fingerprint by accident, so the expected number of false hits is about 9,993 / 101, which is close to 99.',
              'So, each false hit costs one letter-by-letter check of 8 letters: about 99 × 8 = 792 wasted comparisons in all.',
              'Hence about 99 false hits are expected, costing roughly 792 comparisons, against a naive ceiling of 9,993 × 8 = 79,944 comparisons.',
            ],
            answer: 'about 99 false hits, roughly 792 wasted comparisons, against a naive ceiling of 79,944',
          },
        ],
      },
    ],
  },
]
}

let blocks03a: Block[]
{ // seat 03 part a (CS RUN 79 swarm)

/* ================================================================== */
/* 9.3 THE NUMBER-THEORETIC TOOLKIT — CS RUN 79, seat alg03.            */
/* Every number below is engine-verified (pin_check_alg9.py, section    */
/* 9.3, ALL GREEN before prose): gcd(1071,462) = 21 in 3 steps with     */
/* remainders [147,21,0]; gcd(89,55) = 1 in 9 steps (the Fibonacci      */
/* worst-family witness); sieve to 120: 30 primes, first ten            */
/* [2,3,5,7,11,13,17,19,23,29], 89 crossings, sqrt gate p = 10, last    */
/* two 109, 113; 3^100 mod 1e9+7 = 886041711 with 3 mults + 7 squarings */
/* vs 99 naive; 2^10 mod 11 = 1; 120 = 2*2*2*3*5; 1001 = 7*11*13;       */
/* 97 prime, trials to 9; phi(100) = 40. Quiz key [0,2,2,1,4].          */
/* Born-ELI5 per amendment 17: tiny sentences, home-first, exact math.  */
/* ================================================================== */

/* Body figure 1 — the Euclid remainder staircase on the two cookie    */
/* jars: each row cuts the previous leftover down to the next.          */
function alg03aStaircaseSvg(): string {
  const W = 560, H = 304
  const rows = [
    { v: 1071, eq: '1071 = 2 × 462 + 147', rem: 'remainder 147', c: '#2563eb' },
    { v: 462, eq: '462 = 3 × 147 + 21', rem: 'remainder 21', c: '#2563eb' },
    { v: 147, eq: '147 = 7 × 21 + 0', rem: 'remainder 0', c: '#7c3aed' },
    { v: 21, eq: 'the leftover just before zero', rem: 'gcd = 21', c: '#059669' },
  ]
  const w = (v: number) => 80 + (v / 1071) * 300
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The Euclid staircase on 1071 and 462: keep cutting the remainder</text>`
  rows.forEach((r, i) => {
    const y = 46 + i * 62
    const bw = w(r.v)
    out += `<rect x="60" y="${y}" width="${bw}" height="24" rx="5" fill="${r.c}"/>`
    out += `<text x="${60 + bw / 2}" y="${y + 17}" font-size="11.5" font-weight="700" text-anchor="middle" fill="#ffffff">${r.v}</text>`
    out += `<text x="60" y="${y + 40}" font-size="10.5" fill="#334155">${r.eq}</text>`
    const bwd = r.rem.length * 6.4 + 16
    const bx = W - bwd - 16
    out += `<rect x="${bx}" y="${y + 2}" width="${bwd}" height="20" rx="10" fill="${i === 3 ? '#dcfce7' : '#dbeafe'}"/>`
    out += `<text x="${bx + bwd / 2}" y="${y + 16}" font-size="10.5" font-weight="700" text-anchor="middle" fill="${i === 3 ? '#047857' : '#1e293b'}">${r.rem}</text>`
    if (i < 3) {
      out += `<line x1="46" y1="${y + 30}" x2="46" y2="${y + 52}" stroke="#94a3b8" stroke-width="1.5"/>`
      out += `<path d="M 42 ${y + 50} L 50 ${y + 50} L 46 ${y + 58} z" fill="#94a3b8"/>`
    }
  })
  out += `<text x="${W / 2}" y="${H - 12}" font-size="11" font-weight="700" text-anchor="middle" fill="#334155">3 steps · remainders [147, 21, 0] · the last non-zero leftover is gcd(1071,462) = 21</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The Euclid remainder staircase on 1071 and 462. Four shrinking bars show the numbers 1071, 462, 147 and 21. Under each bar is its division: 1071 equals 2 times 462 plus 147, 462 equals 3 times 147 plus 21, and 147 equals 7 times 21 plus zero. The last non-zero remainder, 21, is the greatest common divisor.">${out}</svg>`
}

/* Body figure 2 — the Fibonacci worst-case ladder: nine lazy cuts from */
/* 89 down to 1.                                                        */
function alg03aFibLadderSvg(): string {
  const W = 560, H = 252
  const rungs = [
    { a: 89, b: 55 }, { a: 55, b: 34 }, { a: 34, b: 21 }, { a: 21, b: 13 },
    { a: 13, b: 8 }, { a: 8, b: 5 }, { a: 5, b: 3 }, { a: 3, b: 2 },
    { a: 2, b: 1 }, { a: 1, b: 0 },
  ]
  const x0 = 46, bw = 28, gap = 20, base = 200
  const h = (v: number) => 18 + (v / 89) * 130
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The worst family: Euclid on 89 and 55 takes 9 steps to reach gcd 1</text>`
  rungs.forEach((r, i) => {
    const x = x0 + i * (bw + gap)
    const bh = h(r.a)
    const last = i === rungs.length - 1
    out += `<rect x="${x}" y="${base - bh}" width="${bw}" height="${bh}" rx="3" fill="${last ? '#059669' : '#7c3aed'}"/>`
    out += `<text x="${x + bw / 2}" y="${base - bh - 5}" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">${r.a}</text>`
    out += `<text x="${x + bw / 2}" y="${base + 14}" font-size="9.5" text-anchor="middle" fill="#64748b">(${r.a},${r.b})</text>`
  })
  out += `<text x="${W / 2}" y="${H - 14}" font-size="10.5" text-anchor="middle" fill="#334155">leftovers 34, 21, 13, 8, 5, 3, 2, 1, 0 — every quotient is 1 until the last cut</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The Fibonacci worst-case ladder. Ten shrinking purple and green bars carry the leading numbers 89, 55, 34, 21, 13, 8, 5, 3, 2 and 1, with the pairs written underneath. The remainders walk down the Fibonacci family and Euclid needs nine division steps to prove that 89 and 55 share no factor.">${out}</svg>`
}

blocks03a = [
  { kind: 'para', text: 'Two cookie jars sit on my kitchen counter. The first jar holds **1071 cookies**. The second jar holds **462 cookies**. A party is coming. Every guest must get the same number of cookies. No cookie may be cut. What is the biggest fair pile we can deal from these two jars?' },
  { kind: 'para', text: 'Try piles of 10. The first jar deals 107 full piles and leaves 1 lonely cookie. Try piles of 20. Still crumbs. We could guess all day. Or we could use a trick that is more than two thousand years old. The trick has exactly one move: **keep cutting the remainder**. That move is called Euclid\'s algorithm, and it opens our number-theoretic toolkit.' },
  { kind: 'para', text: 'Here is the whole idea on one plate. Divide the big jar count by the small jar count. Keep the leftover. Now divide the small count by that leftover. Keep going. The leftovers shrink every single time. When a leftover hits zero, the leftover just before it is the answer. That leftover is the biggest fair pile. Let us watch it happen.' },
  { kind: 'heading', text: 'Sharing Cookies and Cutting Remainders' },
  { kind: 'para', text: 'Time to give the idea its real name. The biggest fair pile is called the **greatest common divisor**. People write it as **gcd** for short. The gcd of two numbers is the largest number that divides both of them exactly, with no crumbs left on the plate.' },
  { kind: 'callout', tone: 'definition', title: 'Greatest common divisor', text: 'Two positive integers $a$ and $b$ are said to have greatest common divisor $d$ if $d$ divides both $a$ and $b$, and every common divisor of $a$ and $b$ also divides $d$. In five-year-old words: the gcd is the biggest cookie-pile size that fills both jars exactly, with nothing left over.' },
  { kind: 'equation', latex: 'a = q \\cdot b + r, \\qquad 0 \\le r < b', note: 'Every division hides this shape. Here $a$ is the jar, $b$ is the pile size we try, $q$ is how many full piles we deal, and $r$ is the leftover. The leftover $r$ is always smaller than the pile size $b$ — that single fact powers everything below.' },
  { kind: 'para', text: 'Watch the shape on our jars. Deal 1071 cookies into piles of 462. We deal 2 full piles, and 147 cookies remain. In symbols, $1071 = 2 \\times 462 + 147$. Now deal the 462 jar into piles of 147. We deal 3 full piles, and 21 cookies remain: $462 = 3 \\times 147 + 21$. One more cut. Deal 147 into piles of 21: $147 = 7 \\times 21 + 0$. The leftover hit zero. The leftover just before zero was **21**. So the biggest fair pile is 21 cookies.' },
  { kind: 'table', caption: 'The Euclid run on the two cookie jars: three division steps, remainders [147,21,0], and the gcd is the last non-zero leftover.', head: ['stage', 'division', 'full piles dealt', 'leftover'], rows: [
    ['first cut', '$1071 \\div 462$', '2', '147'],
    ['second cut', '$462 \\div 147$', '3', '21'],
    ['last cut', '$147 \\div 21$', '7', '0'],
  ] },
  { kind: 'example', title: 'Share the cookie jars: run Euclid on 1071 and 462', steps: [
    'Sol. Deal the big jar by the small jar: $1071 = 2 \\times 462 + 147$, so the first leftover is 147.',
    'Now, deal the small jar by that leftover: $462 = 3 \\times 147 + 21$, so the next leftover is 21.',
    'So, deal 147 by 21: $147 = 7 \\times 21 + 0$, and the leftover finally hits zero.',
    'Hence gcd(1071,462) = 21, found in 3 division steps, with remainders [147, 21, 0].',
  ], answer: 'gcd(1071,462) = 21 — 3 steps, remainders [147, 21, 0]' },
  { kind: 'figure', caption: 'The Euclid remainder staircase on the two jars: each row cuts the previous leftover down — 1071, then 462, then 147, then 21 — and the last non-zero leftover is the gcd.', svg: alg03aStaircaseSvg() },
  { kind: 'algorithm', title: 'Euclid by repeated remainder', lines: [
    { code: 'while b is not 0:', note: 'keep cutting while a pile size remains' },
    { code: '    (a, b) ← (b, a mod b)', note: 'the small jar becomes the new big jar; the leftover becomes the new pile size' },
    { code: 'return a', note: 'when b hits 0, a holds the last non-zero leftover — the gcd' },
  ], note: 'The leftover strictly shrinks on every pass, so the loop must stop. On (1071, 462) it stops after 3 passes and returns 21.' },
  { kind: 'para', text: 'Why is 21 the honest answer? The engine says it plainly: gcd(1071, 462) = 21. Check it forward. $1071 = 51 \\times 21$ and $462 = 22 \\times 21$. Piles of 21 fill jar one with 51 piles and jar two with 22 piles. No crumbs, no cutting. And no larger pile can work, because any pile that fills both jars must also divide their leftovers — the next paragraph shows why that is true.' },
  { kind: 'para', text: 'Here is the intuition on ribbons. Take two ribbons, one 1071 long and one 462 long. A measuring stick that fits both ribbons exactly also fits their leftover piece. Why? The leftover is just the big ribbon minus two copies of the small ribbon. Whatever measures the two copies measures their difference too. So the stick that fits both ribbons also fits 462 and 147. The pair shrinks. The stick survives. That is the whole proof, said in playground words.' },
  { kind: 'derivation', title: 'Why the leftover keeps the gcd', statement: 'Claim: for positive integers $a$ and $b$ with leftover $r = a \\bmod b$, the pairs $(a, b)$ and $(b, r)$ have exactly the same common divisors — so $\\gcd(a, b) = \\gcd(b, r)$.', steps: [
    { label: 'Write the division', formula: 'a = q \\cdot b + r', explanation: 'One division shape holds everything: $a$ is the big jar, $b$ the pile size, $r$ the leftover, and $r$ is smaller than $b$.' },
    { label: 'Now, descend', explanation: 'Take any common divisor $d$ of $a$ and $b$. Since $d$ divides $b$, it divides $q$ copies of $b$. Since $d$ also divides $a$, it must divide the leftover $r = a - q \\cdot b$.' },
    { label: 'So, ascend', explanation: 'Take any common divisor $d$ of $b$ and $r$. It divides $q$ copies of $b$, and it divides $r$, so it divides the sum $a = q \\cdot b + r$.' },
    { label: 'Hence', explanation: 'Every common divisor of one pair is a common divisor of the other. The two pairs share their whole divisor lists, so they share the largest entry: $\\gcd(a, b) = \\gcd(b, r)$.' },
  ], result: 'The gcd never changes while the leftovers shrink, so the last non-zero leftover is the gcd.' },
  { kind: 'callout', tone: 'theorem', title: 'Euclid\'s remainder recurrence', text: 'For every positive integer $b$, $\\gcd(a, b) = \\gcd(b, a \\bmod b)$. The remainder is smaller than $b$ on every pass, so the leftovers fall to zero in finitely many steps, and the gcd is waiting at the bottom of the stairs. In five-year-old words: the biggest fair cookie pile does not care which jar you hold — swap the jars, cut the leftover, and the answer stays the same.' },
  { kind: 'callout', tone: 'warn', title: 'Three traps on the staircase', text: 'The gcd is the last NON-ZERO leftover — not the last quotient, and certainly not the zero itself. On our jars the zero is only a full stop; the answer 21 is the leftover just before it. Second trap: the remainder must be smaller than the divisor. If yours came out bigger, you divided the wrong way round. Third trap: gcd(1071,462) is 21, not 147 — 147 is a leftover on the road, never the destination.' },
  { kind: 'heading', text: 'The Worst Family: When Euclid Walks the Longest Road' },
  { kind: 'para', text: 'Euclid is fast. But fast compared to what? Some number pairs make it sweat. The champions of slow come from a famous family: the **Fibonacci numbers**. Each Fibonacci number is the sum of the two before it: 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, and on. Take the pair 89 and 55 — the tenth and ninth members, so F10 = 89 and F9 = 55. Run Euclid on them and count the cuts.' },
  { kind: 'equation', latex: '89 = 1 \\times 55 + 34, \\quad 55 = 1 \\times 34 + 21, \\quad \\dots, \\quad 2 = 2 \\times 1 + 0', note: 'The lazy cuts of the Fibonacci family: every quotient is 1 until the very last division. The leftovers walk straight down the family tree — 34, 21, 13, 8, 5, 3, 2, 1, 0.' },
  { kind: 'para', text: 'Every quotient along this road is 1, until the final step. The leftovers walk down the family: 34, 21, 13, 8, 5, 3, 2, 1, then 0. It takes **9 division steps** to reach gcd(89,55) = 1. Nine steps for two numbers that are only two digits long. Neighbouring Fibonacci numbers are Euclid\'s slowest family — the worst-case witness every textbook drills.' },
  { kind: 'figure', caption: 'The Fibonacci worst-case ladder: Euclid on 89 and 55 walks down the family one remainder at a time — 9 lazy steps to reach gcd(89, 55) = 1.', svg: alg03aFibLadderSvg() },
  { kind: 'para', text: 'Why is this family the slowest? A quotient of 1 is the laziest cut allowed. It removes as little as the law permits: the leftover is just the big number minus the small one. Lazy cuts mean many steps. Any other pair of the same size cuts deeper and exits sooner. And this is not a fairy tale — it is a theorem. Gabriel Lamé proved the honest bound in 1844: Euclid never needs more than five times the number of decimal digits of the smaller number. For 55, a two-digit number, that bound is 10 steps. The family needed 9. The engine agrees with the theorem, with one step to spare.' },
  { kind: 'terms', items: [
    { term: 'gcd (greatest common divisor)', def: 'The largest number that divides two given numbers exactly. For 1071 and 462 the gcd is 21 — the biggest fair cookie pile.' },
    { term: 'remainder', def: 'The leftover after a division. In $1071 = 2 \\times 462 + 147$ the remainder is 147, and it is always smaller than the divisor.' },
    { term: 'Euclid\'s algorithm', def: 'The swap-and-cut loop $\\gcd(a, b) = \\gcd(b, a \\bmod b)$. It finds the gcd by shrinking remainders, never by factoring anything.' },
    { term: 'coprime (relatively prime)', def: 'Two numbers whose gcd is 1. They share no prime factor at all — exactly the story of 89 and 55.' },
    { term: 'Fibonacci numbers', def: 'The family 1, 1, 2, 3, 5, 8, 13, ... where each member is the sum of the previous two. Neighbouring Fibonacci numbers are Euclid\'s slowest pairs.' },
  ] },
  { kind: 'callout', tone: 'insight', title: 'Logarithmic, always', text: 'Euclid\'s step count is $O(\\log \\min(a, b))$ — about five steps per digit in the worst case, and usually far fewer. Cutting a remainder in half takes at most two steps, and halving cannot go on forever. This is why gcd belongs in every programmer\'s pocket: the trick is over two thousand years old, and it is still fast on numbers thousands of digits long.' },
  { kind: 'callout', tone: 'historical', title: 'Older than it looks', text: 'The remainder loop appears in Euclid\'s Elements, Book VII, around 300 BC — the same book that still teaches school geometry. Eratosthenes, working in Alexandria around 240 BC, gave his name to the prime sieve we meet in the next part of this lesson. The sharp step-count bound waited until 1844, when Gabriel Lamé proved that Euclid needs at most five steps per decimal digit. In five-year-old words: the cookie-sharing trick is genuinely ancient, and mathematicians kept polishing it for more than two thousand years.' },
  { kind: 'para', text: 'So much for fair sharing. The toolkit holds more than one tool, and the next one finds the building blocks of every whole number: the primes. Grab the chalk. We are about to wipe the table clean with a sieve that is also more than two thousand years old.' },
]
}

let blocks03b: Block[]
{ // seat 03 part b (CS RUN 79 swarm)

/* ================================================================== */
/* 9.3 part B — the sieve, fast modular exponentiation, trial          */
/* division, Euler's phi, the crypto doorstep, the pinned quiz          */
/* [0,2,2,1,4] and the formula cards. Numbers are the engine's         */
/* (pin_check_alg9.py §9.3): 30 primes to 120, 89 crossings, sqrt      */
/* gate p = 10, last two 109, 113; 3^100 mod 1e9+7 = 886041711 with    */
/* 3 mults + 7 squarings vs 99 naive; 2^10 mod 11 = 1; 120 =           */
/* 2*2*2*3*5; 1001 = 7*11*13; 97 prime, trials to 9; phi(100) = 40.    */
/* ================================================================== */

/* Body figure 3 — the sieve grid to 120, computed by the engine's own */
/* crossing loop, with the worker primes ringed in red.                 */
function alg03bSieveGridSvg(): string {
  const W = 560, H = 434
  const cellW = 40, cellH = 30, x0 = 40, y0 = 64
  const N = 120
  const isP: boolean[] = new Array(N + 1).fill(true)
  isP[0] = false
  isP[1] = false
  for (let p = 2; p * p <= N; p++) {
    if (isP[p]) for (let k = p * p; k <= N; k += p) isP[k] = false
  }
  const workers = [2, 3, 5, 7]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="24" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The sieve of Eratosthenes to 120: 30 primes survive the crossings</text>`
  for (let n = 1; n <= N; n++) {
    const r = Math.floor((n - 1) / 12), c = (n - 1) % 12
    const x = x0 + c * cellW, y = y0 + r * cellH
    const cx = x + cellW / 2 - 1
    if (n === 1) {
      out += `<rect x="${x}" y="${y}" width="${cellW - 2}" height="${cellH - 2}" rx="3" fill="#cbd5e1"/>`
      out += `<text x="${cx}" y="${y + 20}" font-size="10.5" text-anchor="middle" fill="#334155">${n}</text>`
    } else if (isP[n]) {
      const ring = workers.includes(n) ? ' stroke="#dc2626" stroke-width="1.8"' : ''
      out += `<rect x="${x}" y="${y}" width="${cellW - 2}" height="${cellH - 2}" rx="3" fill="#059669"${ring}/>`
      out += `<text x="${cx}" y="${y + 20}" font-size="10.5" font-weight="700" text-anchor="middle" fill="#ffffff">${n}</text>`
    } else {
      out += `<rect x="${x}" y="${y}" width="${cellW - 2}" height="${cellH - 2}" rx="3" fill="#e2e8f0"/>`
      out += `<text x="${cx}" y="${y + 20}" font-size="10.5" text-anchor="middle" fill="#64748b">${n}</text>`
    }
  }
  out += `<text x="${W / 2}" y="392" font-size="10.5" text-anchor="middle" fill="#334155">crossing crew 2, 3, 5, 7 (red rings) · the sqrt gate stops the worker loop at p = 10</text>`
  out += `<text x="${W / 2}" y="416" font-size="10.5" font-weight="700" text-anchor="middle" fill="#047857">first ten [2,3,5,7,11,13,17,19,23,29] · last two 109, 113 · 89 crossings</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The sieve of Eratosthenes drawn as a grid of the numbers 1 to 120. Thirty numbers are green because they are prime, the four worker primes 2, 3, 5 and 7 carry red rings, and the grey numbers were crossed out as multiples. The worker loop stops at p equals 10 and the crossing census is 89.">${out}</svg>`
}

/* Body figure 4 — the square-and-multiply bit walk for exponent 100.   */
function alg03bBitWalkSvg(): string {
  const W = 560, H = 216
  const bits = [1, 1, 0, 0, 1, 0, 0]
  const powers = ['3¹', '3³', '3⁶', '3¹²', '3²⁵', '3⁵⁰', '3¹⁰⁰']
  const x0 = 75, pitch = 70
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">Square-and-multiply walks the bits of 100, most significant first</text>`
  bits.forEach((b, i) => {
    const cx = x0 + i * pitch
    out += `<rect x="${cx - 13}" y="44" width="26" height="20" rx="4" fill="${b ? '#2563eb' : '#e2e8f0'}"/>`
    out += `<text x="${cx}" y="59" font-size="12" font-weight="700" text-anchor="middle" fill="${b ? '#ffffff' : '#334155'}">${b}</text>`
    const sw = 'square'.length * 6.2 + 14
    out += `<rect x="${cx - sw / 2}" y="80" width="${sw}" height="17" rx="8" fill="#dbeafe"/>`
    out += `<text x="${cx}" y="92" font-size="10" text-anchor="middle" fill="#1e293b">square</text>`
    if (b) {
      const mw = 3 * 6.2 + 16
      out += `<rect x="${cx - mw / 2}" y="102" width="${mw}" height="17" rx="8" fill="#7c3aed"/>`
      out += `<text x="${cx}" y="114" font-size="10" font-weight="700" text-anchor="middle" fill="#ffffff">× 3</text>`
    }
    out += `<text x="${cx}" y="141" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">${powers[i]}</text>`
    if (i < 6) {
      out += `<line x1="${cx + 28}" y1="88" x2="${cx + pitch - 30}" y2="88" stroke="#94a3b8" stroke-width="1.5"/>`
      out += `<path d="M ${cx + pitch - 34} 84 L ${cx + pitch - 34} 92 L ${cx + pitch - 26} 88 z" fill="#94a3b8"/>`
    }
  })
  out += `<text x="${W / 2}" y="168" font-size="10.5" text-anchor="middle" fill="#334155">three 1-bits add three multiplications; seven bits force seven squarings</text>`
  out += `<text x="${W / 2}" y="186" font-size="10.5" text-anchor="middle" fill="#64748b">10 operations altogether — the naive chain needs 99 multiplications</text>`
  out += `<text x="${W / 2}" y="206" font-size="11.5" font-weight="700" text-anchor="middle" fill="#047857">3¹⁰⁰ mod 1000000007 = 886041711</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The square-and-multiply bit walk for exponent 100. Seven bit badges read 1, 1, 0, 0, 1, 0, 0. Under each bit a chip says square, and the three 1-bits add a violet multiply-by-3 chip. The power built so far climbs 3 to the 1, 3 to the 3, up to 3 to the 100, and the final result is 886041711 modulo 1000000007.">${out}</svg>`
}

/* Body figure 5 — trial division taking 120 and 1001 apart.            */
function alg03bTrialTreeSvg(): string {
  const W = 560, H = 244
  const bw = 46, bh = 26
  const box = (x: number, y: number, label: string, primeEnd: boolean): string => {
    const fill = primeEnd ? '#dcfce7' : '#dbeafe'
    const tcol = primeEnd ? '#047857' : '#1e293b'
    return `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="5" fill="${fill}" stroke="#2563eb" stroke-width="1"/>` +
      `<text x="${x + bw / 2}" y="${y + 18}" font-size="12" font-weight="700" text-anchor="middle" fill="${tcol}">${label}</text>`
  }
  const arrow = (x1: number, x2: number, y: number, label: string): string => {
    return `<line x1="${x1}" y1="${y}" x2="${x2 - 8}" y2="${y}" stroke="#334155" stroke-width="1.5"/>` +
      `<path d="M ${x2 - 12} ${y - 4} L ${x2 - 12} ${y + 4} L ${x2 - 4} ${y} z" fill="#334155"/>` +
      `<text x="${(x1 + x2) / 2}" y="${y - 6}" font-size="10.5" text-anchor="middle" fill="#334155">${label}</text>`
  }
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">Trial division takes 120 and 1001 apart, one prime at a time</text>`
  const y1 = 62
  const xs1 = [50, 140, 230, 320, 410]
  const vals1 = ['120', '60', '30', '15', '5']
  vals1.forEach((v, i) => {
    out += box(xs1[i], y1, v, i === 4)
    if (i < 4) out += arrow(xs1[i] + bw, xs1[i + 1], y1 + 13, ['÷ 2', '÷ 2', '÷ 2', '÷ 3'][i])
  })
  out += `<text x="466" y="${y1 + 18}" font-size="10.5" fill="#64748b">stop — 5 is prime</text>`
  const y2 = 138
  const xs2 = [50, 140, 230]
  const vals2 = ['1001', '143', '13']
  vals2.forEach((v, i) => {
    out += box(xs2[i], y2, v, i === 2)
    if (i < 2) out += arrow(xs2[i] + bw, xs2[i + 1], y2 + 13, ['÷ 7', '÷ 11'][i])
  })
  out += `<text x="290" y="${y2 + 18}" font-size="10.5" fill="#64748b">stop — 13 is prime</text>`
  out += `<text x="${W / 2}" y="196" font-size="11.5" font-weight="700" text-anchor="middle" fill="#334155">120 = 2*2*2*3*5</text>`
  out += `<text x="${W / 2}" y="220" font-size="11.5" font-weight="700" text-anchor="middle" fill="#334155">1001 = 7*11*13</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Trial division on two numbers. The chain for 120 shows boxes 120, 60, 30, 15 and 5 joined by arrows labelled divide by 2, divide by 2, divide by 2 and divide by 3, stopping because 5 is prime. The chain for 1001 shows boxes 1001, 143 and 13 joined by arrows labelled divide by 7 and divide by 11, stopping because 13 is prime.">${out}</svg>`
}

/* Body figure 6 — the phi(100) co-prime lattice: 40 green cells.        */
function alg03bPhiLatticeSvg(): string {
  const W = 440, H = 470
  const cell = 34, x0 = 50, y0 = 60
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="26" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">phi(100) = 40: the coprime lattice below 100</text>`
  let green = 0
  for (let n = 1; n <= 100; n++) {
    const r = Math.floor((n - 1) / 10), c = (n - 1) % 10
    const x = x0 + c * cell, y = y0 + r * cell
    const co = n % 2 !== 0 && n % 5 !== 0
    if (co) {
      green++
      out += `<rect x="${x}" y="${y}" width="${cell - 2}" height="${cell - 2}" rx="3" fill="#dcfce7"/>`
      out += `<text x="${x + cell / 2 - 1}" y="${y + 21}" font-size="10.5" font-weight="700" text-anchor="middle" fill="#047857">${n}</text>`
    } else {
      out += `<rect x="${x}" y="${y}" width="${cell - 2}" height="${cell - 2}" rx="3" fill="#e2e8f0"/>`
    }
  }
  out += `<rect x="50" y="428" width="14" height="14" rx="3" fill="#dcfce7"/>`
  out += `<text x="70" y="439" font-size="10.5" fill="#334155">coprime to 100 — ${green} green cells</text>`
  out += `<rect x="250" y="428" width="14" height="14" rx="3" fill="#e2e8f0"/>`
  out += `<text x="270" y="439" font-size="10.5" fill="#334155">shares a factor 2 or 5 — ${100 - green} cells</text>`
  out += `<text x="${W / 2}" y="462" font-size="10" text-anchor="middle" fill="#64748b">cells run 1 to 100, row by row, starting at the top left</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The coprime lattice for 100. A ten by ten grid holds the numbers 1 to 100. Forty cells are green with their numbers written in, because they are coprime to 100. The other sixty cells are grey because they are divisible by 2 or by 5.">${out}</svg>`
}

blocks03b = [
  { kind: 'heading', text: 'The Sieve: Wiping the Table Clean' },
  { kind: 'para', text: 'New tool, new mess. Every whole number is built from primes, and finding primes looks like hard work. Imagine a long table chalked with every number from 2 to 120. Now wipe away every number that is a multiple of something smaller. Whatever survives the wiping cannot be split — so it is prime. That wiping game is the **sieve of Eratosthenes**. A sieve, like the one in the kitchen that separates flour from lumps.' },
  { kind: 'callout', tone: 'definition', title: 'Prime and composite', text: 'An integer $n > 1$ is said to be **prime** if its only positive divisors are 1 and itself. An integer greater than 1 with any other divisor is said to be **composite**. In five-year-old words: a prime is a number that refuses to be shared into equal smaller piles — 2, 3, 5 and 7 always refuse; 4 is not prime, because it splits happily into two 2s.' },
  { kind: 'para', text: 'Run the sieve on the chalk table. Take 2, the smallest survivor, and cross out 4, 6, 8, and every even number after. Take 3 and cross its fresh multiples. Then 5. Then 7. And here is the lovely shortcut: stop as soon as the worker\'s square leaves the table. For 120 that **sqrt gate** sits at $p = 10$, because $11^2 = 121$ is already off the table. The rule is honest: every composite number up to 120 must own a prime factor no bigger than 10. Two factors bigger than 10 would multiply past 121, and 121 cannot fit under 120.' },
  { kind: 'para', text: 'Count the haul. The survivors are **30 primes**. The first ten are [2,3,5,7,11,13,17,19,23,29]. The last two are 109 and 113. The crossing crew — 2, 3, 5 and 7 — performed **89 crossings** in total. The engine counted every single stroke, and the tally splits neatly by worker.' },
  { kind: 'figure', caption: 'The sieve grid to 120: the 30 green survivors are the primes, the four red-ringed workers do all the crossing, and the census ends at 89 crossings with the sqrt gate at p = 10.', svg: alg03bSieveGridSvg() },
  { kind: 'table', caption: 'The crossing census to 120: 59 + 19 + 7 + 4 = 89 crossings, and the worker loop stops at the sqrt gate p = 10.', head: ['worker prime', 'first fresh victim', 'new crossings'], rows: [
    ['$p = 2$', '$2^2 = 4$', '59'],
    ['$p = 3$', '$3^2 = 9$', '19'],
    ['$p = 5$', '$5^2 = 25$', '7'],
    ['$p = 7$', '$7^2 = 49$', '4'],
  ] },
  { kind: 'para', text: 'Why does each worker start at its own square? Because the smaller multiples already fell to smaller primes. The number 6 was crossed by 2. The number 12 was crossed by 2. When worker 3 arrives on the scene, its first fresh victim is 9 — everything below 9 that 3 could touch is already gone. That is why the census stays small: 59 + 19 + 7 + 4 = 89 strokes, never the hundreds a careless sweep would recount.' },
  { kind: 'example', title: 'Run the sieve to 120 and tally the crossings', steps: [
    'Sol. Chalk the numbers 2 to 120, and let worker 2 cross the even numbers from 4 upward — 59 crossings.',
    'Now, worker 3 crosses its fresh multiples from 9 upward — 19 more crossings, because the evens among them are already gone.',
    'So, worker 5 crosses from 25 upward — 7 crossings — and worker 7 crosses from 49 upward — 4 crossings.',
    'Hence the census is 59 + 19 + 7 + 4 = 89 crossings, 30 primes survive, the first ten are [2,3,5,7,11,13,17,19,23,29], and the last two are 109, 113.',
  ], answer: '89 crossings leave 30 primes — first ten [2,3,5,7,11,13,17,19,23,29], last two 109, 113' },
  { kind: 'algorithm', title: 'The sieve of Eratosthenes to N', lines: [
    { code: 'mark every number 2..N as prime', note: 'start with a clean table' },
    { code: 'for p from 2 while p × p ≤ N:', note: 'the sqrt gate — for N = 120 the worker loop stops at p = 10' },
    { code: '    if p is still marked prime:', note: 'only survivors do any crossing' },
    { code: '        cross out p × p, p × p + p, ... up to N', note: 'start at the square — every smaller multiple already fell to a smaller prime' },
  ], note: 'The unmarked numbers at the end are exactly the primes. To 120: 30 primes from 89 crossings.' },
  { kind: 'list', marker: 'roman', items: [
    '(i) Chalk the table from 2 to N — everything starts marked prime.',
    '(ii) Take the smallest uncancelled number p; it is prime, so keep it.',
    '(iii) Cross out p squared, p squared plus p, and so on up to N — fresh victims only.',
    '(iv) Repeat until p times p exceeds N — the sqrt gate; for N = 120 that is p = 10.',
    '(v) Read off the uncancelled numbers — they are the primes, 30 of them to 120.',
  ] },
  { kind: 'callout', tone: 'insight', title: 'Why the sieve is cheap', text: 'Crossing 120 numbers with four workers cost 89 chalk strokes. A naive scan that tests every number against every smaller candidate would repeat the same work over and over. The sieve earns its name: one stroke per victim, never two. In big-O language the whole sweep costs $O(n \\log \\log n)$ — almost linear, and the reason prime tables up to millions are routine.' },
  { kind: 'callout', tone: 'warn', title: 'Crossing twice is the classic bug', text: 'If your loop starts crossing at $2p$ instead of $p^2$, you will re-cross old victims and your census will lie far above 89. If you forget the sqrt gate, you keep marching workers past 10 — harmless for correctness, wasteful by hand. The engine\'s census, 89, is the honest number: every crossed number fell exactly once.' },
  { kind: 'heading', text: 'Fast Exponentiation: The Power of Squaring' },
  { kind: 'para', text: 'Third tool. Cryptography loves enormous powers: $3^{100}$, or $3$ raised to a million, taken modulo a prime such as 1,000,000,007. Written in full, $3^{100}$ would fill 48 digits. But we never need the whole number — only its remainder modulo 1,000,000,007, which fits in nine digits. Home picture: folding a strip of paper. Each fold doubles the layers. Seven folds make 128 layers. Squaring is folding for numbers.' },
  { kind: 'para', text: 'Fold the powers of 3. Start with $3^1$. Square it: $3^2 = 9$. Square again: $3^4 = 81$. Keep folding: $3^8$, then $3^{16}$, $3^{32}$, $3^{64}$. Seven squarings climb from exponent 1 to exponent 64 — no crawling one step at a time. The naive product $3^{100}$ would demand 99 multiplications. The folding way needs far fewer.' },
  { kind: 'equation', latex: '100 = 64 + 32 + 4 = 1100100_2', note: 'The exponent in binary picks the folds. A 1-bit says multiply that folded power in; a 0-bit says square straight past it. Three 1-bits, three multiplications.' },
  { kind: 'figure', caption: 'The square-and-multiply bit walk for exponent 100: seven squarings and three multiplications climb to the answer — 10 operations where the naive chain needs 99.', svg: alg03bBitWalkSvg() },
  { kind: 'derivation', title: 'Counting the work for exponent 100', statement: 'Claim: square-and-multiply computes $a^{100} \\bmod m$ with 7 squarings and 3 multiplications — 10 operations, against 99 for the naive chain.', steps: [
    { label: 'Count the bits', formula: '100 = (1100100)_2', explanation: 'Seven binary digits, so the walk performs one squaring per digit — seven squarings in total.' },
    { label: 'Count the ones', explanation: 'The digits 1, 1, 0, 0, 1, 0, 0 hold three 1s, and each 1-bit adds exactly one multiplication by the base.' },
    { label: 'Add the work', explanation: 'Seven squarings plus three multiplications makes ten modular operations.' },
    { label: 'Hence', explanation: 'Ten operations against 99 naive ones — and the gap grows: exponent 1000 needs only 10 squarings and 6 multiplications, 16 operations against 999 naive.' },
  ], result: '$a^{100}$ mod m costs 10 operations by square-and-multiply, against 99 the naive way.' },
  { kind: 'example', title: 'Compute $3^{100}$ mod 1e9+7 by folding', steps: [
    'Sol. Fold the squares, reducing modulo 1,000,000,007 each time: $3^2 = 9$, $3^4 = 81$, $3^8 = 6561$, $3^{16} = 43046721$, $3^{32} = 175880701$, $3^{64} = 767713261$.',
    'Now, read the exponent: $100 = 64 + 32 + 4$, so only the folds $3^4$, $3^{32}$ and $3^{64}$ are needed.',
    'So, multiply them in: $81 \\times 175880701 \\equiv 246336683$, and then $246336683 \\times 767713261 \\equiv 886041711 \\pmod{10^9 + 7}$.',
    'Hence $3^{100}$ mod 1e9+7 = 886041711, at the cost of 3 mults + 7 squarings — the naive product would spend 99 multiplications.',
  ], answer: '$3^{100}$ mod 1e9+7 = 886041711 — 3 mults + 7 squarings, not 99 naive' },
  { kind: 'algorithm', title: 'Square-and-multiply, one bit at a time', lines: [
    { code: 'result ← 1', note: 'start holding the empty product' },
    { code: 'for each bit of the exponent, most significant first:', note: 'the exponent 100 has the bits 1 1 0 0 1 0 0' },
    { code: '    result ← result × result mod m', note: 'one squaring per bit — 7 squarings for exponent 100' },
    { code: '    if the bit is 1: result ← result × base mod m', note: 'one multiplication per 1-bit — 3 multiplications for exponent 100' },
  ], note: 'The engine\'s census for $3^{100}$ mod 1e9+7 = 886041711: 3 mults + 7 squarings, and the value lands exactly on 886041711.' },
  { kind: 'para', text: 'One more witness, and it is famous. Compute $2^{10}$ modulo 11 by folding: $2^2 = 4$, then $2^4 = 16 \\equiv 5$, then $2^8 \\equiv 25 \\equiv 3$, and finally $2^{10} = 2^8 \\times 2^2 \\equiv 3 \\times 4 = 12 \\equiv 1 \\pmod{11}$. So **$2^{10}$ mod 11 = 1**. That is no accident. It is Fermat\'s little theorem wearing small shoes.' },
  { kind: 'callout', tone: 'theorem', title: 'Fermat\'s little theorem', text: 'If $p$ is prime and $p$ does not divide $a$, then $a^{p-1} \\equiv 1 \\pmod p$. In five-year-old words: walk any number around a clock of prime size, $p-1$ steps at a time, and you always land back on 1. The witness here is $2^{10} \\equiv 1 \\pmod{11}$; multiply back by 2 and you get $2^{11} \\equiv 2 \\pmod{11}$ — the same shoe, one size up.' },
  { kind: 'heading', text: 'Trial Division: Taking Numbers Apart' },
  { kind: 'para', text: 'Fourth tool, the simplest of all. To factor a number, try dividing it by 2, then 3, then 4, and so on. Every time a divisor sticks, write it down and divide it out. When the trial number\'s square passes what is left, stop — whatever remains is prime. This is **trial division**: the hammer of the toolkit, not elegant, but honest.' },
  { kind: 'para', text: 'Take 120 apart. Divide by 2: 60. Again: 30. Again: 15. Now 2 refuses, so try 3: 5. The next trial number is 4, whose square 16 already passes 5 — stop. The leftover 5 is prime. So $120 = 2*2*2*3*5$. Take 1001 apart. The numbers 2 through 6 all refuse. Then 7 fits: 143. Try 7 again — refused; 11 fits: 13. Now 11\'s square is 121, already past 13 — stop. So $1001 = 7*11*13$, a beautifully lopsided number.' },
  { kind: 'para', text: 'And 97? Try 2 — no. 3 — no. 5 — no. 7 — no. The engine marches past the composite trials too, but they cannot divide anything new. What matters is this: no number up to 9 divides 97, and the next square, $10^2 = 100$, is already past it. So the trials stop, and **97 is prime** — proven with trial divisions only to 9. The engine files it under the shortest label in the ledger: 97 prime, trials to 9. No sieve, no factoring, just four honest questions.' },
  { kind: 'figure', caption: 'Trial division at work: 120 falls to three cuts by 2 and one by 3, while 1001 falls to 7 and then 11 — the leftover 5 and 13 are prime, so the hammer stops.', svg: alg03bTrialTreeSvg() },
  { kind: 'table', caption: 'Trial division on the three witnesses: 120, 1001 and the prime 97.', head: ['number', 'factors found', 'how the run went'], rows: [
    ['120', '$2 \\times 2 \\times 2 \\times 3 \\times 5$', 'divides by 2 three times, then by 3; stops at 4'],
    ['1001', '$7 \\times 11 \\times 13$', 'refuses 2 to 6, divides by 7 then 11; stops at 11'],
    ['97', 'prime', 'refuses 2, 3, 5 and 7; stops at 9 — nothing found'],
  ] },
  { kind: 'heading', text: 'Counting the Coprimes: Euler\'s Totient' },
  { kind: 'para', text: 'Last tool, and a counting question. How many numbers from 1 to 100 share no factor with 100? Numbers that share no factor with 100 are **coprime** to it — strangers, no common thread. Count the strangers and you have computed Euler\'s totient, written phi. Home picture: a 10 by 10 grid of candy squares, one square per number. Colour a square green when its number shares nothing with 100. Count the green squares at the end.' },
  { kind: 'callout', tone: 'definition', title: 'Euler\'s totient function', text: 'For a positive integer $n$, Euler\'s totient $\\phi(n)$ is said to be the count of integers from 1 to $n$ that are coprime to $n$. In five-year-old words: phi asks how many numbers up to $n$ are strangers to $n$ — no shared factors at all, not even 2.' },
  { kind: 'para', text: 'For 100 the colouring is quick, because $100 = 2^2 \\times 5^2$ has only two prime ingredients. A number shares a factor with 100 exactly when 2 divides it or 5 divides it. So cross out the 50 even numbers and the 20 multiples of 5 — but hold on, the 10 multiples of 10 just got crossed twice. Add them back once: $100 - 50 - 20 + 10 = 40$. So **phi(100) = 40**. The lattice picture shows the 40 green squares, and the engine counted every one of them.' },
  { kind: 'figure', caption: 'The phi(100) co-prime lattice: 40 green cells are coprime to 100, and the 60 grey cells are divisible by 2 or by 5.', svg: alg03bPhiLatticeSvg() },
  { kind: 'derivation', title: 'phi(100) by inclusion and exclusion', statement: 'Claim: the count of numbers from 1 to 100 coprime to 100 is 40.', steps: [
    { label: 'Split by factors', explanation: 'Since $100 = 2^2 \\times 5^2$, a number is coprime to 100 exactly when neither 2 nor 5 divides it.' },
    { label: 'Now, subtract', explanation: 'Up to 100 there are 50 multiples of 2 and 20 multiples of 5. Subtract both groups: $100 - 50 - 20$.' },
    { label: 'So, repair the double cut', explanation: 'The 10 multiples of 10 were subtracted twice — once as even numbers, once as multiples of 5. Add them back once.' },
    { label: 'Hence', explanation: '$100 - 50 - 20 + 10 = 40$, so phi(100) = 40. The general rule: $\\phi(n) = n$ times the product of $(1 - 1/p)$ over the prime factors $p$ of $n$.' },
  ], result: 'phi(100) = 100 × (1 − 1/2) × (1 − 1/5) = 100 × 1/2 × 4/5 = 40.' },
  { kind: 'heading', text: 'The Crypto Doorstep' },
  { kind: 'para', text: 'Look at the toolkit laid on the table. Euclid shares fairly, in a handful of cuts. The sieve manufactures primes by the hundred. Square-and-multiply climbs enormous powers without breaking a sweat. Fermat\'s little theorem makes clocks of prime size behave beautifully. Put those together and you are standing on the doorstep of modern cryptography. When people say RSA encryption uses modular arithmetic, these are the actual first tools behind the door: primes from a sieve family, fast powers from square-and-multiply, gcd checks from Euclid.' },
  { kind: 'para', text: 'Now the honest part. We are on the doorstep, not inside the house. Real RSA also needs the extended Euclidean algorithm, modular inverses, and serious care about key sizes — none of which this lesson pretends to cover. What you own today is the first four tools and the habit of counting operations honestly. That habit is exactly what the rest of the cryptography shelf builds on.' },
  { kind: 'callout', tone: 'insight', title: 'The toolkit in one breath', text: 'Euclid shares fairly. The sieve finds the unbreakable numbers. Square-and-multiply raises huge powers in logarithmic time. Trial division takes numbers apart. Phi counts the strangers. Five tools, one theme: never do more work than the structure of the numbers allows. Every witness in this lesson — 21, 30, 89, 886041711, 40 — came from that single discipline.' },
  { kind: 'callout', tone: 'exam', title: 'Exam map', text: 'GATE-style papers love this toolkit in five shapes: (1) count Euclid\'s division steps on a given pair — our witnesses take 3 steps on 1071 and 462, and 9 on 89 and 55; (2) sieve questions — how many primes up to N, and how many crossings, with the sqrt gate as the punchline; (3) square-and-multiply step counts — 3 multiplications plus 7 squarings for exponent 100; (4) phi from a factorization, as in phi(100) = 40; (5) Fermat witnesses such as $2^{10}$ mod 11 = 1. These are exam-style patterns in the GATE manner, not questions from any real past paper.' },
  { kind: 'heading', text: 'The Quiz' },
  { kind: 'quiz', items: [
    { q: 'Euclid starts on 1071 and 462. Which list shows the remainders in the order he meets them?', options: ['[147, 21, 0]', '[147, 21, 7]', '[462, 147, 21]', '[21, 147, 0]', '[1071, 462, 147]'], answer: 0, explain: 'Each division keeps its remainder: 1071 = 2 × 462 + 147, then 462 = 3 × 147 + 21, then 147 = 7 × 21 + 0, so the remainders arrive as 147, 21, 0 and the run stops there. The list [462, 147, 21] names the divisors instead, [21, 147, 0] walks backwards, [147, 21, 7] invents a fourth cut, and [1071, 462, 147] mixes the starting pair into the remainder list.' },
    { q: 'How many division steps does Euclid need on 1071 and 462, and what is the gcd?', options: ['2 steps, gcd 147', '4 steps, gcd 7', '3 steps, gcd 21', '3 steps, gcd 147', '9 steps, gcd 21'], answer: 2, explain: 'The run is 1071 = 2 × 462 + 147, then 462 = 3 × 147 + 21, then 147 = 7 × 21 + 0 — three divisions, and the last non-zero remainder 21 is the gcd. Option 0 miscounts the cuts, option 1 invents a gcd of 7, option 3 promotes the leftover 147 to gcd, and option 4 borrows the 9-step count from the Fibonacci witness pair 89 and 55.' },
    { q: 'The sieve of Eratosthenes runs to 120. What is the crossing census — the total count of numbers actually crossed out?', options: ['30 crossings', '59 crossings', '89 crossings', '99 crossings', '120 crossings'], answer: 2, explain: 'The workers cross 59 numbers for p = 2, 19 for p = 3, 7 for p = 5 and 4 for p = 7, and 59 + 19 + 7 + 4 = 89. The 30 in option 0 is the count of primes that survive, the 59 in option 1 is only the p = 2 share of the work, the 99 in option 3 confuses the census with the naive multiplication count from the exponentiation section, and the 120 in option 4 crosses out numbers that were never on the table.' },
    { q: 'Square-and-multiply computes $3^{100}$ mod 1e9+7. How many multiplications and squarings does it spend?', options: ['99 multiplications, no squarings', '3 multiplications + 7 squarings', '7 multiplications + 3 squarings', '50 multiplications + 50 squarings', '100 squarings and nothing else'], answer: 1, explain: 'The exponent 100 has seven binary digits, so the walk performs seven squarings, and its three 1-bits add three multiplications — ten operations in total, against 99 for the naive chain. Option 2 swaps the two counts, option 0 describes the naive chain, and options 3 and 4 misread the loop entirely.' },
    { q: 'What is phi(100), the count of numbers from 1 to 100 that share no factor with 100?', options: ['phi(100) = 100', 'phi(100) = 60', 'phi(100) = 50', 'phi(100) = 30', 'phi(100) = 40'], answer: 4, explain: 'Since 100 = 2² × 5², a number is coprime to 100 exactly when neither 2 nor 5 divides it, so the count is 100 − 50 − 20 + 10 = 40, and the lattice picture shows exactly 40 green cells. Option 1 counts the sharing numbers, the exact complement of the answer; option 2 keeps only the odd numbers and forgets the odd multiples of 5; option 3 subtracts the overlaps twice.' },
  ] },
  { kind: 'formula', name: 'Euclid\'s recurrence', latex: '\\gcd(a, b) = \\gcd(b, a \\bmod b)', note: 'The gcd survives every remainder cut. Engine witness: gcd(1071,462) = 21 in 3 steps, remainders [147, 21, 0].' },
  { kind: 'formula', name: 'Euclid\'s step bound (Lamé, 1844)', latex: '\\text{steps} \\le 5 \\times \\text{decimal digits of } \\min(a, b)', note: 'The Fibonacci pair 89 and 55 needs 9 steps against a bound of 10 — the worst family in action.' },
  { kind: 'formula', name: 'Sieve of Eratosthenes, cost', latex: 'O(n \\log \\log n)', note: 'To 120 the census is 89 crossings, 30 primes survive, and the worker loop stops at the sqrt gate p = 10.' },
  { kind: 'formula', name: 'Square-and-multiply', latex: 'a^{e} \\bmod m \\text{ in } O(\\log e) \\text{ multiplications}', note: 'For $3^{100}$ mod 1e9+7 = 886041711: 3 mults + 7 squarings, against 99 naive multiplications.' },
  { kind: 'formula', name: 'Fermat\'s little theorem', latex: 'a^{p-1} \\equiv 1 \\pmod{p} \\quad (p \\text{ prime}, \\ p \\nmid a)', note: 'The witness in this lesson: $2^{10}$ mod 11 = 1, because 11 is prime and does not divide 2.' },
  { kind: 'formula', name: 'Euler\'s totient', latex: '\\phi(n) = n \\prod_{p \\mid n} \\left(1 - \\frac{1}{p}\\right)', note: 'phi(100) = 100 × (1 − 1/2) × (1 − 1/5) = 40 — the count of strangers below 100.' },
]
}

let blocks03c: Block[]
{ // seat 03 part c (CS RUN 79 swarm)

/* ================================================================== */
/* 9.3 part C — the exercise ladder: L1 / L2 / L3, four questions       */
/* each, every solution a Sol./Now,/So,/Hence staircase of 3-5 full     */
/* sentences, and the two pinned solution figures (the Euclid walk,     */
/* the sieve crossing tally). All arithmetic is the engine's            */
/* (pin_check_alg9.py §9.3): gcd(1071,462) = 21 in 3 steps; sieve to   */
/* 120 = 30 primes, 89 crossings; 3^100 mod 1e9+7 = 886041711 with      */
/* 3 mults + 7 squarings vs 99 naive; 2^10 mod 11 = 1; 1001 = 7*11*13;  */
/* 97 prime, trials to 9; phi(100) = 40; gcd(89,55) = 1 in 9 steps.     */
/* ================================================================== */

blocks03c = [
  { kind: 'heading', text: 'Exercises' },
  { kind: 'para', text: 'Time to pick up the chalk yourself. Twelve questions wait below, in three ladders of four. Work each one with the tools of this lesson — Euclid\'s cuts, the sieve\'s crossings, the folding powers, the honest trial divisions. Every solution walks the same staircase: Sol., then Now, then So, and a terminal Hence. No step numbers, ever — the connectives are the map.' },
  { kind: 'exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Run Euclid on 1071 and 462 by hand. Write each division, list the remainders in order, and name the gcd.', solution: [
        'Sol. Divide the larger number by the smaller: $1071 = 2 \\times 462 + 147$, so the first remainder is 147.',
        'Now, divide 462 by that remainder: $462 = 3 \\times 147 + 21$, so the next remainder is 21.',
        'So, divide 147 by 21: $147 = 7 \\times 21 + 0$, and the remainder finally reaches zero.',
        'Hence the remainders in order are [147, 21, 0], Euclid takes 3 division steps, and gcd(1071,462) = 21.',
      ], answer: 'gcd(1071,462) = 21 — 3 steps, remainders [147, 21, 0]', figures: [{ caption: 'The Euclid walk on the two jars: each arrow is one division, and the leftover under it shrinks until zero.', svg: alg03cEuclidWalkSvg() }] },
      { q: 'Run the sieve of Eratosthenes to 30. How many primes survive, how many crossings happen, and where does the worker loop stop?', solution: [
        'Sol. Chalk the numbers 2 to 30 and let worker 2 cross the even numbers from 4 upward: 14 crossings.',
        'Now, worker 3 crosses its fresh multiples from 9 upward — 4 crossings — and worker 5 crosses from 25 upward: 1 crossing.',
        'So, the next worker would be 7, but $7^2 = 49$ is already past 30, so the worker loop stops at p = 5.',
        'Hence 10 primes survive — [2,3,5,7,11,13,17,19,23,29] — from 14 + 4 + 1 = 19 crossings.',
      ], answer: '10 primes from 19 crossings; the worker loop stops at p = 5' },
      { q: 'Compute $2^{10}$ mod 11 and $2^{11}$ mod 11 by repeated squaring, and name the theorem that the first result witnesses.', solution: [
        'Sol. Fold the powers: $2^2 = 4$, then $2^4 = 16 \\equiv 5$, and then $2^8 \\equiv 5^2 = 25 \\equiv 3 \\pmod{11}$.',
        'Now, assemble the pieces: $2^{10} = 2^8 \\times 2^2 \\equiv 3 \\times 4 = 12 \\equiv 1 \\pmod{11}$.',
        'So, multiply back by 2: $2^{11} \\equiv 2 \\times 1 = 2 \\pmod{11}$.',
        'Hence $2^{10}$ mod 11 = 1 and $2^{11}$ mod 11 = 2 — the first is a Fermat witness, because 11 is prime and does not divide 2.',
      ], answer: '$2^{10}$ mod 11 = 1 (the Fermat witness); $2^{11}$ mod 11 = 2' },
      { q: 'Factor 1001 by trial division, showing every trial that succeeds and where the run stops.', solution: [
        'Sol. Try the small divisors in order: 2, 3, 4, 5 and 6 all refuse to divide 1001.',
        'Now, 7 fits: $1001 = 7 \\times 143$, so write down 7 and continue with 143.',
        'So, 7 refuses a second time, and then 11 fits: $143 = 11 \\times 13$.',
        'The trial number 11 now has square 121, which is past the leftover 13, so the run stops.',
        'Hence $1001 = 7*11*13$, with the final leftover 13 prime by the stopping rule.',
      ], answer: '1001 = 7 × 11 × 13 — the run stops once 11² = 121 passes the leftover 13' },
    ] },
    { level: 'L2', questions: [
      { q: 'Compute $3^{100}$ mod 1e9+7 by square-and-multiply. Show the folds you keep, count the operations, and give the final value.', solution: [
        'Sol. Fold the squares, reducing modulo 1,000,000,007 each time: the folds the exponent needs are $3^4 = 81$, $3^{32} = 175880701$ and $3^{64} = 767713261$.',
        'Now, read the exponent in binary: $100 = 1100100_2 = 64 + 32 + 4$, so exactly those three folds are multiplied in.',
        'So, $81 \\times 175880701 \\equiv 246336683$, and then $246336683 \\times 767713261 \\equiv 886041711 \\pmod{10^9 + 7}$.',
        'Hence $3^{100}$ mod 1e9+7 = 886041711, using 3 mults + 7 squarings — 10 operations against 99 naive.',
      ], answer: '$3^{100}$ mod 1e9+7 = 886041711 — 3 mults + 7 squarings vs 99 naive' },
      { q: 'Show that phi(100) = 40 in two ways: by inclusion and exclusion on the prime factors, and by describing the lattice picture.', solution: [
        'Sol. Factor the base: $100 = 2^2 \\times 5^2$, so a number is coprime to 100 exactly when neither 2 nor 5 divides it.',
        'Now, count and subtract: the 50 even numbers and the 20 multiples of 5 give $100 - 50 - 20 = 30$.',
        'So, repair the double cut: the 10 multiples of 10 were subtracted twice, once as even and once as multiples of 5, so add them back once.',
        'Hence $100 - 50 - 20 + 10 = 40$, and the lattice picture agrees — exactly 40 green cells sit in the 10 by 10 grid, so phi(100) = 40.',
      ], answer: 'phi(100) = 40 — by 100 − 50 − 20 + 10, and by 40 green lattice cells' },
      { q: 'The sieve to 120 reports 89 crossings. Break the census down by worker prime, and explain why the total is not 59 + 38 + 20 + 11.', solution: [
        'Sol. Worker 2 crosses every even number from 4 to 120: that is 59 fresh crossings.',
        'Now, worker 3 meets 38 multiples of 3 from 9 to 120, but 19 of them are even and already crossed, so it adds only 19.',
        'So, worker 5 meets 20 multiples from 25 upward, of which 13 already fell to 2 or 3, leaving 7; worker 7 meets 11, of which 7 already fell, leaving 4.',
        'Hence the fresh census is 59 + 19 + 7 + 4 = 89 — the naive sum 59 + 38 + 20 + 11 = 128 recounts old victims, and the sieve never crosses a number twice.',
      ], answer: '59 + 19 + 7 + 4 = 89 fresh crossings; the naive 128 double-counts', figures: [{ caption: 'The crossing tally by worker: 59 strokes for 2, then 19, 7 and 4 — together the honest 89-crossing census.', svg: alg03cCrossTallySvg() }] },
      { q: 'Run Euclid on 462 and 120. How many steps does it take, and what is the gcd? Then say why this pair is easier than 89 and 55.', solution: [
        'Sol. Divide: $462 = 3 \\times 120 + 102$, so the first remainder is 102.',
        'Now, $120 = 1 \\times 102 + 18$, then $102 = 5 \\times 18 + 12$, then $18 = 1 \\times 12 + 6$, and finally $12 = 2 \\times 6 + 0$.',
        'So, the remainders fall 102, 18, 12, 6, 0 — five cuts, including one deep cut of 5 full piles at the third step.',
        'Hence gcd(462,120) = 6 in 5 steps; the pair is easier than 89 and 55 because its quotients are not all 1, so the leftovers plunge instead of strolling down the Fibonacci family.',
      ], answer: 'gcd(462,120) = 6 in 5 steps — deeper quotients than the 9-step Fibonacci pair' },
    ] },
    { level: 'L3', questions: [
      { q: 'Prove that gcd(a, b) = gcd(b, a mod b) for positive integers a and b. Write the two inclusions clearly.', solution: [
        'Sol. Write the division as $a = qb + r$ with $0 \\le r < b$, where $r = a \\bmod b$.',
        'Now, take any common divisor $d$ of $a$ and $b$: because $d$ divides $b$ it divides $qb$, and because it divides $a$ it divides the leftover $r = a - qb$.',
        'So, take any common divisor $d$ of $b$ and $r$: it divides $qb$, and adding $r$ it divides the sum $a = qb + r$.',
        'Hence the pairs $(a, b)$ and $(b, r)$ have exactly the same common divisors, so their largest common divisors agree: gcd(a, b) = gcd(b, a mod b).',
      ], answer: 'the two pairs share every common divisor, so their gcds are equal' },
      { q: 'Show that 97 is prime using trial divisions only to 9, and explain why stopping at 9 is honest.', solution: [
        'Sol. Test the primes in order: 97 is odd so 2 refuses; the digit sum 16 is not a multiple of 3; 97 does not end in 0 or 5; and $97 = 13 \\times 7 + 6$, so 7 refuses too.',
        'Now, the composite trials up to 9 — the numbers 4, 6, 8 and 9 — each have a prime factor that was already tested, so none of them can divide 97 either.',
        'So, no number from 2 to 9 divides 97.',
        'Hence 97 is prime, and stopping at 9 is honest because $10^2 = 100$ already exceeds 97: any composite 97 would have to own a prime factor at most 9.',
      ], answer: '97 is prime — no divisor up to 9, and 10² = 100 > 97' },
      { q: 'A friend says: to 120, the sieve crosses out 120 − 30 = 90 numbers. Find the error and give the honest census.', solution: [
        'Sol. The table holds 120 numbers from 1 to 120, but the number 1 is special: it is neither prime nor crossed out.',
        'Now, the numbers from 2 to 120 total 119, and the 30 primes survive the sweep untouched.',
        'So, the crossed numbers are exactly $119 - 30 = 89$, which matches the engine\'s per-worker census 59 + 19 + 7 + 4.',
        'Hence the friend\'s 90 wrongly treats 1 as a crossed number; the honest census is 89 crossings, and the number 1 simply never enters the game.',
      ], answer: 'the error is counting 1 as crossed; the honest census is 89 crossings' },
      { q: 'Euclid takes 9 steps on 89 and 55. Verify the count, then state Lamé\'s bound for this pair and check that it holds.', solution: [
        'Sol. Write the run: $89 = 1 \\times 55 + 34$, $55 = 1 \\times 34 + 21$, $34 = 1 \\times 21 + 13$, $21 = 1 \\times 13 + 8$, $13 = 1 \\times 8 + 5$, $8 = 1 \\times 5 + 3$, $5 = 1 \\times 3 + 2$, $3 = 1 \\times 2 + 1$, and $2 = 2 \\times 1 + 0$.',
        'Now, count the divisions: nine of them, with every quotient equal to 1 except the last, which is 2.',
        'So, the leftovers walk straight down the Fibonacci family — 34, 21, 13, 8, 5, 3, 2, 1, 0 — which is exactly what makes this pair the slowest family for its size.',
        'Hence gcd(89,55) = 1 in 9 steps, and Lamé\'s bound of five steps per decimal digit gives $5 \\times 2 = 10$ for the two-digit 55 — the bound holds with one step to spare.',
      ], answer: 'gcd(89,55) = 1 in 9 steps; Lamé\'s bound is 10, so it holds' },
    ] },
  ] },
]

/* Solution figure — the Euclid walk on the two cookie jars.            */
function alg03cEuclidWalkSvg(): string {
  const W = 560, H = 196
  const stations = [
    { v: '1071', x: 70, c: '#2563eb' },
    { v: '462', x: 205, c: '#2563eb' },
    { v: '147', x: 340, c: '#7c3aed' },
    { v: '21', x: 475, c: '#059669' },
  ]
  const eqs = ['1071 = 2 × 462 + 147', '462 = 3 × 147 + 21', '147 = 7 × 21 + 0']
  const rems = ['leftover 147', 'leftover 21', 'leftover 0']
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="24" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The Euclid walk on 1071 and 462: three stops, one fair pile</text>`
  stations.forEach((s, i) => {
    out += `<rect x="${s.x - 32}" y="60" width="64" height="28" rx="6" fill="${s.c}"/>`
    out += `<text x="${s.x}" y="79" font-size="12" font-weight="700" text-anchor="middle" fill="#ffffff">${s.v}</text>`
    if (i < 3) {
      const nx = stations[i + 1].x
      out += `<line x1="${s.x + 32}" y1="74" x2="${nx - 38}" y2="74" stroke="#334155" stroke-width="1.5"/>`
      out += `<path d="M ${nx - 42} 70 L ${nx - 42} 78 L ${nx - 34} 74 z" fill="#334155"/>`
      const mid = (s.x + nx) / 2
      out += `<text x="${mid}" y="106" font-size="10.5" text-anchor="middle" fill="#334155">${eqs[i]}</text>`
      const bwd = rems[i].length * 6.2 + 14
      out += `<rect x="${mid - bwd / 2}" y="114" width="${bwd}" height="17" rx="8" fill="${i === 2 ? '#fee2e2' : '#dbeafe'}"/>`
      out += `<text x="${mid}" y="126" font-size="10" font-weight="700" text-anchor="middle" fill="${i === 2 ? '#dc2626' : '#1e293b'}">${rems[i]}</text>`
    }
  })
  out += `<text x="475" y="152" font-size="10.5" font-weight="700" text-anchor="middle" fill="#047857">gcd = 21</text>`
  out += `<text x="${W / 2}" y="180" font-size="10.5" text-anchor="middle" fill="#64748b">the walk stops when a leftover hits zero — the leftover before it, 21, is the gcd</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The Euclid solution walk. Four stations read 1071, 462, 147 and 21, joined by arrows labelled with the three divisions: 1071 equals 2 times 462 plus 147, 462 equals 3 times 147 plus 21, and 147 equals 7 times 21 plus zero. The leftover pills read 147, 21 and 0, and the final station 21 is the greatest common divisor.">${out}</svg>`
}

/* Solution figure — the sieve crossing tally by worker prime.          */
function alg03cCrossTallySvg(): string {
  const W = 480, H = 244
  const bars = [
    { p: 'p = 2', v: 59, c: '#2563eb' },
    { p: 'p = 3', v: 19, c: '#7c3aed' },
    { p: 'p = 5', v: 7, c: '#059669' },
    { p: 'p = 7', v: 4, c: '#334155' },
  ]
  const base = 190, maxH = 130
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="24" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The crossing tally to 120: four workers, 89 strokes</text>`
  bars.forEach((b, i) => {
    const x = 78 + i * 100
    const bh = 6 + (b.v / 59) * maxH
    out += `<rect x="${x}" y="${base - bh}" width="60" height="${bh}" rx="4" fill="${b.c}"/>`
    out += `<text x="${x + 30}" y="${base - bh - 6}" font-size="11" font-weight="700" text-anchor="middle" fill="#334155">${b.v}</text>`
    out += `<text x="${x + 30}" y="${base + 18}" font-size="10.5" text-anchor="middle" fill="#64748b">${b.p}</text>`
  })
  out += `<line x1="50" y1="${base}" x2="440" y2="${base}" stroke="#94a3b8" stroke-width="1"/>`
  out += `<text x="${W / 2}" y="232" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">59 + 19 + 7 + 4 = 89 fresh crossings — no number is crossed twice</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The sieve crossing tally to 120 as four bars. Worker 2 crosses 59 numbers, worker 3 crosses 19, worker 5 crosses 7 and worker 7 crosses 4, and the four counts sum to the honest census of 89 fresh crossings.">${out}</svg>`
}
}

let blocks04a: Block[]
{ // seat 04 part a (CS RUN 79 swarm)

/* ================================================================== */
/* 9.4 POLYNOMIAL ARITHMETIC AND THE FFT — CS RUN 79, seat alg04.      */
/* Part A: the handshake opener, coefficients vs point-value, the      */
/* roots of unity, the DFT4 witness (4 body figures).                   */
/* Every pinned number is OUR engine's: DFT4 of [1,2,3,4] with         */
/* e^{-2*pi*i*j*k/n} gives X0 = 10, X1 = -2+2i, X2 = -2, X3 = -2-2i.    */
/* Born-ELI5 per amendment 17. SVG builders are module-private.        */
/* ================================================================== */

/* ---------- tiny SVG helpers (module-private) ---------- */
type Anchor04a = 'start' | 'middle' | 'end'
const r04 = (v: number): string => (Math.round(v * 10) / 10).toString()
function t04a(x: number, y: number, s: string, fill: string, size = 10.5, anchor: Anchor04a = 'start', weight = 400): string {
  return `<text x="${r04(x)}" y="${r04(y)}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}">${s}</text>`
}
function wrap04a(w: number, h: number, label: string, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`
}
function pill04a(x: number, y: number, label: string, bg: string, ink: string, border: string, size = 11.5): string {
  const w = Math.round(label.length * 0.62 * size + 14)
  const h = 22
  return (
    `<rect x="${r04(x)}" y="${r04(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${bg}" stroke="${border}" stroke-width="1.2"/>` +
    `<text x="${r04(x + w / 2)}" y="${r04(y + 15.5)}" font-size="${size}" font-weight="600" text-anchor="middle" fill="${ink}">${label}</text>`
  )
}
function arrow04a(x1: number, y: number, x2: number, color = '#94a3b8'): string {
  return (
    `<line x1="${r04(x1)}" y1="${r04(y)}" x2="${r04(x2 - 7)}" y2="${r04(y)}" stroke="${color}" stroke-width="1.6"/>` +
    `<polygon points="${r04(x2)},${r04(y)} ${r04(x2 - 8)},${r04(y - 4)} ${r04(x2 - 8)},${r04(y + 4)}" fill="${color}"/>`
  )
}

/* ---------- Body figure 1 — handshake pairs ---------- */
function fig04aPairs(): string {
  const W = 520
  const H = 318
  const kids = [
    { x: 260, y: 82, n: 'Ami', c: 'A' },
    { x: 398, y: 168, n: 'Bo', c: 'B' },
    { x: 260, y: 254, n: 'Cy', c: 'C' },
    { x: 122, y: 168, n: 'Di', c: 'D' },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += t04a(W / 2, 26, 'Four friends, one handshake for every pair', '#1e293b', 12.5, 'middle', 700)
  out += t04a(W / 2, 44, 'count the pairs: 4 friends, each pair exactly once — 4 × 3 ÷ 2 = 6 handshakes', '#64748b', 10.5, 'middle')
  for (let i = 0; i < 4; i++)
    for (let j = i + 1; j < 4; j++)
      out += `<line x1="${kids[i].x}" y1="${kids[i].y}" x2="${kids[j].x}" y2="${kids[j].y}" stroke="#94a3b8" stroke-width="1.6"/>`
  for (const k of kids) {
    out += `<circle cx="${k.x}" cy="${k.y}" r="14" fill="#2563eb"/>`
    out += t04a(k.x, k.y + 4.2, k.c, '#ffffff', 12, 'middle', 700)
  }
  out += t04a(260, 64, 'Ami', '#334155', 11, 'middle', 600)
  out += t04a(422, 172, 'Bo', '#334155', 11, 'start', 600)
  out += t04a(260, 280, 'Cy', '#334155', 11, 'middle', 600)
  out += t04a(98, 172, 'Di', '#334155', 11, 'end', 600)
  out += pill04a(212, 154, '6 handshakes', '#fef9c3', '#1e293b', '#e2e8f0', 11.5)
  out += t04a(260, 196, 'each pair meets exactly once', '#64748b', 10.5, 'middle')
  out += t04a(W / 2, 300, 'multiplying two lists plays this same game: every entry of one meets every entry of the other', '#64748b', 10.5, 'middle')
  return wrap04a(
    W,
    H,
    'Four friends named Ami, Bo, Cy and Di stand in a square and every pair shakes hands exactly once. Six grey handshake lines connect the four blue dots, and a chip in the middle reads six handshakes, equal to four times three divided by two.',
    out,
  )
}

/* ---------- Body figure 2 — coefficient vs point-value two-panel ---------- */
function fig04aTwoPanel(): string {
  const W = 560
  const H = 312
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<rect x="14" y="54" width="260" height="244" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>`
  out += `<rect x="286" y="54" width="260" height="244" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>`
  out += t04a(144, 76, 'Recipe card: the jars', '#1e293b', 12, 'middle', 700)
  out += t04a(416, 76, 'Tasting sheet: the samples', '#1e293b', 12, 'middle', 700)
  // left panel — the four coefficient jars on a shelf
  out += t04a(144, 106, 'A(x) = 1 + 2x + 3x² + 4x³', '#334155', 11.5, 'middle', 600)
  const xs = [38, 96, 154, 212]
  const vals = ['1', '2', '3', '4']
  const pows = ['x⁰', 'x¹', 'x²', 'x³']
  for (let i = 0; i < 4; i++) {
    out += `<rect x="${xs[i]}" y="146" width="40" height="52" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>`
    out += t04a(xs[i] + 20, 179, vals[i], '#1e293b', 15, 'middle', 700)
    out += t04a(xs[i] + 20, 220, pows[i], '#334155', 11, 'middle')
  }
  out += `<line x1="28" y1="202" x2="262" y2="202" stroke="#94a3b8" stroke-width="1.5"/>`
  out += t04a(144, 252, 'the coefficients are [1, 2, 3, 4]', '#64748b', 10.5, 'middle')
  out += t04a(144, 272, 'jar j holds how many copies of x-to-the-j you own', '#64748b', 10.5, 'middle')
  // right panel — the four point-value samples
  out += `<line x1="322" y1="92" x2="322" y2="252" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<line x1="322" y1="252" x2="538" y2="252" stroke="#94a3b8" stroke-width="1.5"/>`
  const px = [340, 394, 448, 502]
  const pv = [1, 10, 49, 142]
  const pl = ['(0, 1)', '(1, 10)', '(2, 49)', '(3, 142)']
  for (let i = 0; i < 4; i++) {
    const y = 252 - pv[i] * 1.02
    out += `<line x1="${px[i]}" y1="252" x2="${px[i]}" y2="${r04(y)}" stroke="#cbd5e1" stroke-width="1.4"/>`
    out += `<circle cx="${px[i]}" cy="${r04(y)}" r="5" fill="#2563eb"/>`
    out += t04a(px[i], y - 10, pl[i], '#334155', 10.5, 'middle', 600)
    out += t04a(px[i], 268, String(i), '#64748b', 10.5, 'middle')
  }
  out += t04a(416, 282, 'the same polynomial, pinned by four tastings', '#64748b', 10.5, 'middle')
  return wrap04a(
    W,
    H,
    'Two panels. Left: the recipe card, four jars on a shelf holding the coefficients 1, 2, 3 and 4 of the polynomial A of x equals 1 plus 2x plus 3x squared plus 4x cubed. Right: the tasting sheet, a small plot with the four points (0,1), (1,10), (2,49) and (3,142).',
    out,
  )
}

/* ---------- Body figure 3 — the four roots of unity with the X values ---------- */
function fig04aCircle(): string {
  const W = 560
  const H = 332
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += t04a(W / 2, 24, 'The four 4th roots of unity — and what A says there', '#1e293b', 12.5, 'middle', 700)
  out += t04a(W / 2, 42, 'the sampling seats sit evenly on the carousel; each chip is the jar-sum A at that seat', '#64748b', 10.5, 'middle')
  out += `<circle cx="168" cy="182" r="96" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>`
  out += `<line x1="60" y1="182" x2="276" y2="182" stroke="#94a3b8" stroke-width="1.2"/>`
  out += `<line x1="168" y1="74" x2="168" y2="290" stroke="#94a3b8" stroke-width="1.2"/>`
  const roots = [
    { x: 264, y: 182, c: '#2563eb', lbl: 'ω⁰ = 1', lx: 276, ly: 186, a: 'start' as Anchor04a },
    { x: 168, y: 278, c: '#059669', lbl: 'ω¹ = -i', lx: 168, ly: 302, a: 'middle' as Anchor04a },
    { x: 72, y: 182, c: '#7c3aed', lbl: 'ω² = -1', lx: 60, ly: 186, a: 'end' as Anchor04a },
    { x: 168, y: 86, c: '#dc2626', lbl: 'ω³ = i', lx: 168, ly: 72, a: 'middle' as Anchor04a },
  ]
  for (const rt of roots) {
    out += `<circle cx="${rt.x}" cy="${rt.y}" r="7" fill="${rt.c}"/>`
    out += t04a(rt.lx, rt.ly, rt.lbl, '#334155', 11, rt.a, 600)
  }
  out += t04a(330, 76, 'what A says at each seat', '#1e293b', 12, 'start', 700)
  const rows = [
    { y: 108, c: '#2563eb', l1: 'at ω⁰ = 1', l2: 'X0 = 10' },
    { y: 162, c: '#059669', l1: 'at ω¹ = -i', l2: 'X1 = -2+2i' },
    { y: 216, c: '#7c3aed', l1: 'at ω² = -1', l2: 'X2 = -2' },
    { y: 270, c: '#dc2626', l1: 'at ω³ = i', l2: 'X3 = -2-2i' },
  ]
  for (const rw of rows) {
    out += `<rect x="330" y="${rw.y - 10}" width="13" height="13" rx="2" fill="${rw.c}"/>`
    out += t04a(352, rw.y - 2, rw.l1, '#64748b', 10.5)
    out += t04a(352, rw.y + 16, rw.l2, '#1e293b', 14, 'start', 700)
  }
  out += t04a(W / 2, 320, 'A(x) = 1 + 2x + 3x² + 4x³ tasted at the four seats gives the DFT4 row [10, -2+2i, -2, -2-2i]', '#64748b', 10.5, 'middle')
  return wrap04a(
    W,
    H,
    'The unit circle in the complex plane with the four fourth roots of unity marked as coloured dots: 1 on the right, minus i at the bottom, minus 1 on the left and i at the top. Beside the circle, four chips read X0 = 10, X1 = -2+2i, X2 = -2 and X3 = -2-2i.',
    out,
  )
}

/* ---------- Body figure 4 — the DFT4 tasting board ---------- */
function fig04aBoard(): string {
  const W = 560
  const H = 316
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += t04a(W / 2, 24, 'One recipe, four dials: the DFT4 witness', '#1e293b', 12.5, 'middle', 700)
  out += t04a(W / 2, 42, 'feed A(x) = 1 + 2x + 3x² + 4x³ to each seat and read the tasting', '#64748b', 10.5, 'middle')
  out += t04a(50, 70, 'the jars', '#64748b', 11, 'start', 600)
  const ys = [84, 132, 180, 228]
  const vals = ['1', '2', '3', '4']
  const pows = ['x⁰', 'x¹', 'x²', 'x³']
  for (let i = 0; i < 4; i++) {
    out += `<rect x="30" y="${ys[i]}" width="40" height="34" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>`
    out += t04a(50, ys[i] + 23, vals[i], '#1e293b', 14, 'middle', 700)
    out += t04a(78, ys[i] + 22, pows[i], '#334155', 11)
  }
  out += arrow04a(138, 158, 196)
  out += t04a(168, 146, 'evaluate', '#64748b', 10.5, 'middle')
  const rows = [
    { y: 92, dial: 'x = 1', res: 'A(1) = 10' },
    { y: 140, dial: 'x = -i', res: 'A(-i) = -2+2i' },
    { y: 188, dial: 'x = -1', res: 'A(-1) = -2' },
    { y: 236, dial: 'x = i', res: 'A(i) = -2-2i' },
  ]
  for (const rw of rows) {
    out += pill04a(206, rw.y - 11, rw.dial, '#dbeafe', '#1e293b', '#2563eb', 11.5)
    out += arrow04a(206 + rw.dial.length * 7.2 + 22, rw.y, 322)
    out += pill04a(330, rw.y - 11, rw.res, '#dcfce7', '#047857', '#059669', 11.5)
  }
  out += t04a(W / 2, 294, 'the DFT is exactly this tasting act: n seats, n readings, one row', '#64748b', 10.5, 'middle')
  return wrap04a(
    W,
    H,
    'A tasting board. On the left, four jars hold the coefficients 1, 2, 3 and 4 with tags x to the zero, x, x squared and x cubed. An arrow labelled evaluate points to four rows: dial x equals 1 gives A of 1 equals 10; dial x equals minus i gives A of minus i equals minus 2 plus 2i; dial x equals minus 1 gives A of minus 1 equals minus 2; dial x equals i gives A of i equals minus 2 minus 2i.',
    out,
  )
}

/* ================================================================== */
/* Part A blocks                                                        */
/* ================================================================== */
blocks04a = [
  {
    kind: 'para',
    text: 'Two kids meet on a playground. Four friends, one playground, and a rule: every pair shakes hands exactly once. How many handshakes is that? Count them slowly. Ami shakes Bo, Cy and Di: three so far. Bo already met Ami, so he adds only Cy and Di: two more. Cy adds just Di: one last shake. Three plus two plus one makes **six handshakes**. Nobody shook twice. Nobody was left out.',
  },
  {
    kind: 'figure',
    caption:
      'Counting handshake pairs the playground way: four friends, every pair exactly once, six handshakes in all — 4 × 3 ÷ 2. Multiplying two lists of numbers plays this very same game, because every entry of one list must meet every entry of the other.',
    svg: fig04aPairs(),
  },
  {
    kind: 'para',
    text: 'Hold that playground tight. It hides the whole lesson in one line: **multiplying is counting pairs**. When two lists of numbers meet, every entry of one shakes every entry of the other. The product list is just the count of those meetings, sorted by kind. Keep the six handshakes in mind. They come back the moment polynomials start multiplying.',
  },
  { kind: 'heading', text: 'A Polynomial Is a Shelf of Numbered Jars' },
  {
    kind: 'para',
    text: 'Meet our star recipe. It lives on a shelf with four jars. Jar zero holds 1. Jar one holds 2. Jar two holds 3. Jar three holds 4. Each jar answers exactly one question: how many copies of x-to-its-own-power do you own? Jar two holds 3, so you own three copies of x². Written in one breath, the recipe reads $A(x) = 1 + 2x + 3x^2 + 4x^3$. The shelf itself is called a **polynomial**, and the jar numbers are its **coefficients** — say it once: coefficients. They are the amounts, not the powers.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Polynomial, coefficients, degree',
    text: 'A polynomial in the variable $x$ is said to be a sum of the form $a_0 + a_1 x + a_2 x^2 + \\cdots + a_n x^n$, where the numbers $a_0, a_1, \\ldots, a_n$ are its coefficients; the largest power with a non-zero coefficient is called its degree. In five-year-old words: a polynomial is a shelf of numbered jars. Jar $j$ tells you how many copies of $x^j$ you own, and the degree is simply the number of the last jar that is not empty.',
  },
  {
    kind: 'equation',
    latex: 'A(x) = \\sum_{j=0}^{n-1} a_j x^j = a_0 + a_1 x + a_2 x^2 + \\cdots + a_{n-1} x^{n-1}',
    note: 'The shelf in symbols. Jar $j$ pours in $a_j$ copies of $x^j$. Our star shelf has $n = 4$ jars with coefficients $[1, 2, 3, 4]$ and degree 3.',
  },
  {
    kind: 'para',
    text: 'Now taste the recipe. Pick one number for $x$, and the jars turn into plain arithmetic. Try $x = 2$. Jar zero gives 1. Jar one gives $2 \\cdot 2 = 4$. Jar two gives $3 \\cdot 4 = 12$. Jar three gives $4 \\cdot 8 = 32$. Add the four tastings: $1 + 4 + 12 + 32 = 49$. So $A(2) = 49$. This act has a name — **evaluation**. You feed the recipe one value of $x$, and exactly one number comes back. Every $x$ you try gives its own answer.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'coefficient', def: 'The number a jar holds — how many copies of its power of $x$ you own. In $A(x) = 1 + 2x + 3x^2 + 4x^3$ the coefficients are $[1, 2, 3, 4]$.' },
      { term: 'degree', def: 'The number of the last jar that is not empty. Our star recipe has degree 3, because jar three is the last full one.' },
      { term: 'evaluation', def: 'Feeding the recipe one value of $x$ and collecting one number. Tasting $A$ at $x = 2$ gives 49.' },
      { term: 'point-value pair', def: 'One line of a tasting sheet: a spot $x_k$ together with the answer $y_k = A(x_k)$ the recipe gave there.' },
      { term: 'sample', def: 'A single tasting of the polynomial — one spot, one reading. Four samples of our recipe live at $(0,1), (1,10), (2,49), (3,142)$.' },
    ],
  },
  { kind: 'heading', text: 'Two Ways to Know the Same Polynomial' },
  {
    kind: 'para',
    text: 'Here is the first big idea, and it is a cozy one. You can know a polynomial in two different ways. The first way is the **recipe card**: the list of jars, $[1, 2, 3, 4]$. The second way is a **tasting sheet**: a list of spots where you tasted, each with the number you collected. Taste our recipe at the spots $0, 1, 2, 3$ and you collect the pairs $(0, 1)$, $(1, 10)$, $(2, 49)$ and $(3, 142)$. Both cards describe the very same polynomial. They simply hold the facts in different shapes.',
  },
  {
    kind: 'figure',
    caption:
      'The same polynomial in two outfits. Left: the recipe card — four jars holding the coefficients [1, 2, 3, 4] of A(x) = 1 + 2x + 3x² + 4x³. Right: the tasting sheet — the four point-value pairs (0, 1), (1, 10), (2, 49) and (3, 142). Either card lets you rebuild the other.',
    svg: fig04aTwoPanel(),
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Point-value representation',
    text: 'A polynomial of degree $n$ is said to be given in point-value form when it is stored as $n + 1$ pairs $(x_0, y_0), (x_1, y_1), \\ldots, (x_n, y_n)$ with distinct spots $x_k$ and $y_k = A(x_k)$ for every $k$. In five-year-old words: forget the jars for a moment. Keep a tasting sheet instead — enough spots, each carrying the number the recipe gave there. The sheet must be long enough: a degree-$d$ recipe needs $d + 1$ tastings before it is pinned down.',
  },
  {
    kind: 'para',
    text: 'Why would anybody trade jars for tastings? Try multiplying, and the answer jumps out. Multiplying two recipe cards is a mess. Every jar of one card must shake every jar of the other, and the shakes pile up in confusing piles. Multiplying two tasting sheets is a dream. Line up the spots. Multiply the answers, spot by spot. Done. One tasting meets one tasting, and the product sheet appears. That is the entire multiplication.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The one-sentence plan of this lesson',
    text: 'Hard multiplication in jar-land becomes easy multiplication in tasting-land. So the whole trick is a round trip: swap to tastings, multiply there, then swap back. Only three questions remain. Where should we taste? How do we taste fast? And how do we walk home? The rest of the lesson answers them, one at a time.',
  },
  { kind: 'heading', text: 'The Magic Sampling Spots: Roots of Unity' },
  {
    kind: 'para',
    text: 'Where should we taste? Almost anywhere works. But life turns sweet when the spots sit on a carousel. Picture a round carousel with $n$ seats, evenly spaced around the rim. Start at the east seat. Each step turns the same tiny angle. After $n$ steps you are home again. These seats are the stars of our story. Their formal name is the **$n$-th roots of unity**. Say it slowly: roots of unity. Unity just means one — the trip starts and ends at the number 1.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'n-th roots of unity',
    text: 'The $n$ complex numbers $\\omega^0, \\omega^1, \\ldots, \\omega^{n-1}$, where $\\omega = e^{-2\\pi i/n}$, are said to be the $n$-th roots of unity: each sits at distance 1 from the origin, and stepping by $\\omega$ walks the unit circle in $n$ equal turns back to 1. In five-year-old words: $n$ seats on a roundabout, all one arm\u2019s length from the centre pole. Same-size steps carry you from seat to seat, and after $n$ steps you land back on your own seat.',
  },
  {
    kind: 'equation',
    latex: '\\omega_n = e^{-2\\pi i / n}, \\qquad \\omega_n^{k} = e^{-2\\pi i k / n}, \\qquad k = 0, 1, \\ldots, n-1',
    note: 'The carousel in symbols: step by the same turn $\\omega_n$ each time. For $n = 4$ the step is a quarter turn, and the seats come out as $1, -i, -1, i$.',
  },
  {
    kind: 'para',
    text: 'For our star shelf, $n = 4$. The step is a quarter turn: $\\omega_4 = e^{-2\\pi i/4} = -i$. Walk it and name the seats. Seat zero is $1$. Seat one is $-i$. Seat two is $-1$. Seat three is $i$. Four seats, one circle, all evenly spaced. And these seats hide a superpower. Squaring them folds the carousel in half: the four 4th roots squash into the two square roots of unity, each appearing twice. That fold is the engine of the fast algorithm coming later in the lesson. Hold it gently for now.',
  },
  { kind: 'heading', text: 'The DFT Is Just Sampling at the Carousel' },
  {
    kind: 'para',
    text: 'Time for the famous three letters: **DFT**, the Discrete Fourier Transform. The name sounds grand. The act is tiny. The DFT simply means: evaluate the polynomial at the carousel seats. Taste the recipe at every root of unity, then write the tastings in a row. That row is called the **DFT of the coefficient list**. So the DFT is not a new beast at all. It is a change of outfit for the same old polynomial — jars in, tastings out.',
  },
  {
    kind: 'equation',
    latex: 'X_k = \\sum_{j=0}^{n-1} a_j \\, e^{-2\\pi i j k / n} = A(\\omega_n^{k}), \\qquad k = 0, 1, \\ldots, n-1',
    note: 'The DFT said plainly: the $k$-th tasting is the recipe evaluated at seat $\\omega_n^k$. Same polynomial, new outfit — the point-value card written at the carousel seats.',
  },
  {
    kind: 'derivation',
    title: 'The DFT4 witness: [1, 2, 3, 4] walks the carousel',
    statement:
      'Feed the star shelf $a = [1, 2, 3, 4]$ to the four-seat carousel, using the standard convention $e^{-2\\pi i jk/4}$. Claim: the four tastings come out exactly $X_0 = 10$, $X_1 = -2+2i$, $X_2 = -2$, $X_3 = -2-2i$.',
    steps: [
      {
        label: 'Set the seats',
        formula: '\\omega_4 = e^{-2\\pi i/4} = -i',
        explanation: 'The four seats are $\\omega^0, \\omega^1, \\omega^2, \\omega^3$, which walk out to $1, -i, -1, i$. Each tasting will use one seat.',
      },
      {
        label: 'Now, taste at seat zero',
        formula: 'X_0 = 1 + 2 + 3 + 4 = 10',
        explanation: 'At $x = 1$ every power of $x$ is just 1, so the jars pour in plain: $1 + 2 + 3 + 4$.',
      },
      {
        label: 'So, taste at seat one',
        formula: 'X_1 = 1 - 2i - 3 + 4i = -2 + 2i',
        explanation: 'At $x = -i$ the powers cycle $1, -i, -1, i$, so the four jars give $1, -2i, -3, 4i$.',
      },
      {
        label: 'So, taste at the far seats',
        formula: 'X_2 = 1 - 2 + 3 - 4 = -2, \\qquad X_3 = 1 + 2i - 3 - 4i = -2 - 2i',
        explanation: 'At $x = -1$ the powers alternate $1, -1, 1, -1$. At $x = i$ they cycle $1, i, -1, -i$.',
      },
      {
        label: 'Hence, read the row',
        explanation: 'The four tastings line up as $[10, -2+2i, -2, -2-2i]$. This row is the DFT4 of $[1, 2, 3, 4]$ — the witness we will trust for the rest of the lesson.',
      },
    ],
    result: 'DFT4 of [1, 2, 3, 4] = [10, -2+2i, -2, -2-2i] — the pinned witness row.',
  },
  {
    kind: 'figure',
    caption:
      'The four 4th roots of unity on the unit circle — 1, −i, −1 and i — each carrying its tasting of A(x) = 1 + 2x + 3x² + 4x³. The chips read X0 = 10, X1 = −2+2i, X2 = −2 and X3 = −2−2i: the DFT4 of [1, 2, 3, 4].',
    svg: fig04aCircle(),
  },
  {
    kind: 'figure',
    caption:
      'The DFT4 witness as a tasting board: the jars [1, 2, 3, 4] of A(x) = 1 + 2x + 3x² + 4x³ are fed to the four seats x = 1, x = −i, x = −1 and x = i, and the readings come out 10, −2+2i, −2 and −2−2i. The DFT is exactly this tasting act.',
    svg: fig04aBoard(),
  },
  {
    kind: 'para',
    text: 'Check the witness with a party trick. The first tasting, $X_0 = 10$, is just the sum of the jars. It always is, because seat zero sits at $x = 1$, and at $x = 1$ every jar pours plainly. So the first number of any DFT row is the plain sum of the coefficients. If your $X_0$ disagrees with the sum, you mislabeled a seat. The other three tastings dance with $i$. That is fine. They are complex numbers doing honest work.',
  },
  {
    kind: 'para',
    text: 'A worried whisper: must I be best friends with $i$? Only gently. Think of $i$ as a quarter turn. Multiply by $i$ once: a quarter turn. Twice: a half turn, which lands on $-1$. Three times: three quarters, which is $-i$. Four times: home again. That is all the complex arithmetic this lesson needs. The seats $1, -i, -1, i$ are just the four quarter turns, standing still.',
  },
  {
    kind: 'example',
    title: 'Multiply in tasting-land: (x+1)(x+2) without opening a bracket',
    steps: [
      'Sol. Taste the first factor at the easy spots $0, 1, 2$: the recipe $x + 1$ gives the readings $[1, 2, 3]$.',
      'Now, taste the second factor at the very same spots: the recipe $x + 2$ gives the readings $[2, 3, 4]$.',
      'So, multiply reading by reading: $[1 \\cdot 2,\\ 2 \\cdot 3,\\ 3 \\cdot 4] = [2, 6, 12]$.',
      'Hence the product sends $0 \\to 2$, $1 \\to 6$ and $2 \\to 12$, and the quadratic through those three tastings is $(x+1)(x+2) = x^2 + 3x + 2$.',
    ],
    answer: '(x+1)(x+2) = x² + 3x + 2 — found by multiplying tastings, never by opening the bracket',
  },
  {
    kind: 'para',
    text: 'Count the work in that little example. Three tastings per factor. Three tiny multiplications. One rebuild at the end. The bracket never opened at all. Now imagine a shelf with a thousand jars. Jar-multiplying is a million handshakes. Tasting-multiplying is a thousand easy ones. The catch hides in the two ends of the trip: tasting a thousand spots must itself be fast, and walking home from tastings to jars must be fast too. That walk home is called **interpolation**, and it gets its own section in a moment.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Three traps on the carousel',
    text: 'First trap: jar order. The coefficient list starts at jar zero, so $[1, 2, 3, 4]$ means $1 + 2x + 3x^2 + 4x^3$ — never $4 + 3x + 2x^2 + x^3$. Second trap: too few tastings. A degree-$d$ polynomial needs $d + 1$ spots to be pinned down; three tastings cannot hold a cubic. Third trap: $X_0$ is a sum, not an average. For $[1, 2, 3, 4]$ the first tasting is 10; the average 2.5 only appears after you divide by $n$.',
  },
]
}

let blocks04b: Block[]
{ // seat 04 part b (CS RUN 79 swarm)

/* ================================================================== */
/* 9.4 POLYNOMIAL ARITHMETIC AND THE FFT — CS RUN 79, seat alg04.      */
/* Part B: the convolution pair grid, the FFT race (n log n vs n²),    */
/* the butterfly diagram, the even/odd split, interpolation, the       */
/* 5×5 quiz (key [0,2,4,3,0]) and the formula cards (4 body figures).  */
/* Pinned: conv([1,2,3],[4,5,6]) = [4,13,28,27,18]; 9 naive mults;     */
/* 8-point FFT = 24 butterflies; n=1024: 10,240 vs 1,048,576 (102.4x); */
/* p(x) = x^2+x+1 through (0,1),(1,3),(2,7), p(3) = 13, p(-1) = 1.     */
/* Born-ELI5 per amendment 17. SVG builders are module-private.        */
/* ================================================================== */

/* ---------- tiny SVG helpers (module-private) ---------- */
type Anchor04b = 'start' | 'middle' | 'end'
const r04b = (v: number): string => (Math.round(v * 10) / 10).toString()
function t04b(x: number, y: number, s: string, fill: string, size = 10.5, anchor: Anchor04b = 'start', weight = 400): string {
  return `<text x="${r04b(x)}" y="${r04b(y)}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}">${s}</text>`
}
function wrap04b(w: number, h: number, label: string, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`
}
function head04b(x: number, y: number, dir: 'left' | 'right', color: string): string {
  const s = dir === 'right' ? 1 : -1
  return `<polygon points="${r04b(x)},${r04b(y)} ${r04b(x - 8 * s)},${r04b(y - 4)} ${r04b(x - 8 * s)},${r04b(y + 4)}" fill="${color}"/>`
}

/* ---------- Body figure 5 — the convolution pair grid ---------- */
function fig04bGrid(): string {
  const W = 560
  const H = 346
  const tints = ['#dbeafe', '#dcfce7', '#fef9c3', '#fee2e2', '#e2e8f0']
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += t04b(W / 2, 24, 'The pair grid: 9 shakes fold into 5 piles', '#1e293b', 12.5, 'middle', 700)
  out += t04b(W / 2, 42, 'rows are the jars of [1, 2, 3], columns the jars of [4, 5, 6]; each cell is one handshake', '#64748b', 10.5, 'middle')
  const colX = [190, 250, 310]
  const rowY = [96, 148, 200]
  const bVals = ['4', '5', '6']
  const aVals = ['1', '2', '3']
  for (let c = 0; c < 3; c++) out += t04b(colX[c] + 28, 88, bVals[c], '#1e293b', 12, 'middle', 700)
  for (let rw = 0; rw < 3; rw++) out += t04b(172, rowY[rw] + 29, aVals[rw], '#1e293b', 12, 'end', 700)
  out += t04b(150, 88, '·', '#64748b', 12, 'end', 700)
  const cells = [
    [4, 5, 8],
    [6, 10, 12],
    [12, 15, 18],
  ]
  for (let rw = 0; rw < 3; rw++)
    for (let c = 0; c < 3; c++) {
      out += `<rect x="${colX[c] - 28}" y="${rowY[rw]}" width="56" height="44" rx="4" fill="${tints[rw + c]}" stroke="#94a3b8" stroke-width="1"/>`
      out += t04b(colX[c], rowY[rw] + 28, String(cells[rw][c]), '#1e293b', 13, 'middle', 700)
    }
  const piles = [
    { k: 0, v: 'c0 = 4', pairs: 'pairs: 1·4' },
    { k: 1, v: 'c1 = 13', pairs: 'pairs: 1·5 + 2·4' },
    { k: 2, v: 'c2 = 28', pairs: 'pairs: 1·6 + 2·5 + 3·4' },
    { k: 3, v: 'c3 = 27', pairs: 'pairs: 2·6 + 3·5' },
    { k: 4, v: 'c4 = 18', pairs: 'pairs: 3·6' },
  ]
  for (const p of piles) {
    const y = 96 + p.k * 44
    out += `<rect x="386" y="${y - 12}" width="14" height="14" rx="2" fill="${tints[p.k]}" stroke="#94a3b8" stroke-width="1"/>`
    out += t04b(408, y, p.v, '#1e293b', 12, 'start', 700)
    out += t04b(408, y + 15, p.pairs, '#64748b', 9.8)
  }
  out += t04b(W / 2, 322, 'cells on the same anti-diagonal share a pile: the jar numbers add to k', '#64748b', 10.5, 'middle')
  out += t04b(W / 2, 338, 'conv([1,2,3],[4,5,6]) = [4,13,28,27,18]', '#1e293b', 12, 'middle', 700)
  return wrap04b(
    W,
    H,
    'A three by three grid of handshake products between the jars 1, 2, 3 and the jars 4, 5, 6. The nine cells hold 4, 5, 8, 6, 10, 12, 12, 15 and 18, tinted in five colours. Five chips on the right read c0 = 4, c1 = 13, c2 = 28, c3 = 27 and c4 = 18, and the bottom line reads conv of [1,2,3] and [4,5,6] equals [4,13,28,27,18].',
    out,
  )
}

/* ---------- Body figure 6 — the even/odd split and the halving carousel ---------- */
function fig04bSplit(): string {
  const W = 560
  const H = 368
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += t04b(W / 2, 24, 'The FFT split: even jars and odd jars', '#1e293b', 12.5, 'middle', 700)
  out += t04b(W / 2, 42, 'pull every second jar off the shelf; each half is tasted on a carousel half the size', '#64748b', 10.5, 'middle')
  const jx = [60, 120, 180, 240]
  const jv = ['1', '2', '3', '4']
  const tags = ['a₀', 'a₁', 'a₂', 'a₃']
  for (let i = 0; i < 4; i++) {
    out += `<rect x="${jx[i]}" y="60" width="40" height="40" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>`
    out += t04b(jx[i] + 20, 85, jv[i], '#1e293b', 14, 'middle', 700)
    out += t04b(jx[i] + 20, 116, tags[i], '#334155', 11, 'middle')
  }
  out += `<line x1="80" y1="120" x2="96" y2="156" stroke="#2563eb" stroke-width="1.6"/>` + head04b(96, 156, 'right', '#2563eb')
  out += `<line x1="200" y1="120" x2="196" y2="156" stroke="#2563eb" stroke-width="1.6"/>` + head04b(196, 156, 'right', '#2563eb')
  out += `<line x1="140" y1="120" x2="360" y2="156" stroke="#059669" stroke-width="1.6"/>` + head04b(360, 156, 'right', '#059669')
  out += `<line x1="260" y1="120" x2="460" y2="156" stroke="#059669" stroke-width="1.6"/>` + head04b(460, 156, 'right', '#059669')
  out += `<rect x="46" y="158" width="200" height="52" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>`
  out += t04b(146, 180, 'even jars: [1, 3]', '#1e293b', 12, 'middle', 700)
  out += t04b(146, 198, 'jars 0 and 2 · A_even(x) = 1 + 3x', '#64748b', 10.5, 'middle')
  out += `<rect x="314" y="158" width="200" height="52" rx="8" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>`
  out += t04b(414, 180, 'odd jars: [2, 4]', '#1e293b', 12, 'middle', 700)
  out += t04b(414, 198, 'jars 1 and 3 · A_odd(x) = 2 + 4x', '#64748b', 10.5, 'middle')
  out += t04b(W / 2, 240, 'A(x) = A_even(x²) + x · A_odd(x²)', '#1e293b', 12.5, 'middle', 700)
  // the halving carousel
  out += `<circle cx="120" cy="306" r="40" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>`
  const seat4 = [
    [160, 306],
    [120, 346],
    [80, 306],
    [120, 266],
  ]
  for (const s of seat4) out += `<circle cx="${s[0]}" cy="${s[1]}" r="4" fill="#2563eb"/>`
  out += `<line x1="166" y1="306" x2="262" y2="306" stroke="#94a3b8" stroke-width="1.6"/>` + head04b(268, 306, 'right', '#94a3b8')
  out += `<circle cx="300" cy="306" r="28" fill="#dcfce7" stroke="#059669" stroke-width="1.4"/>`
  out += `<circle cx="328" cy="306" r="4" fill="#059669"/><circle cx="272" cy="306" r="4" fill="#059669"/>`
  out += t04b(120, 362, 'n = 4 seats', '#64748b', 10.5, 'middle')
  out += t04b(300, 362, 'n = 2 seats', '#64748b', 10.5, 'middle')
  out += t04b(368, 294, 'squaring the 4 seats', '#334155', 11, 'start', 600)
  out += t04b(368, 310, 'gives the 2 seats,', '#334155', 11, 'start', 600)
  out += t04b(368, 326, 'each visited twice', '#334155', 11, 'start', 600)
  return wrap04b(
    W,
    H,
    'The divide and conquer split. Four jars labelled 1, 2, 3, 4 split by blue and green arrows into a blue box holding the even jars [1, 3] and a green box holding the odd jars [2, 4], with the identity A of x equals A even of x squared plus x times A odd of x squared. Below, a four-seat carousel squashes into a two-seat carousel.',
    out,
  )
}

/* ---------- Body figure 7 — the n log n vs n² race ---------- */
function fig04bRace(): string {
  const W = 560
  const H = 336
  const x0 = 70
  const y0 = 270
  const xEnd = 520
  const unit = 190 / 1048576
  const px = (n: number): number => x0 + n * ((xEnd - x0) / 1024)
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += t04b(W / 2, 24, 'The race: n² handshakes vs n log n butterflies', '#1e293b', 12.5, 'middle', 700)
  out += t04b(W / 2, 42, 'total work as the shelf grows; the fast curve hugs the floor', '#64748b', 10.5, 'middle')
  out += `<line x1="${x0}" y1="${y0}" x2="${xEnd}" y2="${y0}" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<line x1="${x0}" y1="${y0}" x2="${x0}" y2="66" stroke="#94a3b8" stroke-width="1.5"/>`
  for (const n of [0, 256, 512, 768, 1024]) out += t04b(px(n), 286, String(n), '#64748b', 10.5, 'middle')
  out += t04b(62, 274, '0', '#64748b', 10.5, 'end')
  out += t04b(62, 84, '1,048,576', '#64748b', 10.5, 'end')
  let naive = ''
  let fast = ''
  for (let n = 0; n <= 1024; n += 16) {
    naive += `${n === 0 ? 'M' : 'L'}${r04b(px(n))},${r04b(y0 - n * n * unit)}`
    const f = n === 0 ? 0 : n * Math.log2(n) * unit
    fast += `${n === 0 ? 'M' : 'L'}${r04b(px(n))},${r04b(y0 - f)}`
  }
  out += `<path d="${naive}" fill="none" stroke="#dc2626" stroke-width="2.2"/>`
  out += `<path d="${fast}" fill="none" stroke="#059669" stroke-width="2.2"/>`
  out += `<circle cx="${px(1024)}" cy="${r04b(y0 - 1048576 * unit)}" r="5" fill="#dc2626"/>`
  out += `<circle cx="${px(1024)}" cy="${r04b(y0 - 10240 * unit)}" r="5" fill="#059669"/>`
  out += `<circle cx="${px(256)}" cy="${r04b(y0 - 65536 * unit)}" r="3.5" fill="#dc2626"/>`
  out += `<circle cx="${px(256)}" cy="${r04b(y0 - 2048 * unit)}" r="3.5" fill="#059669"/>`
  out += t04b(512, 76, 'n² = 1,048,576', '#dc2626', 11, 'end', 700)
  out += t04b(512, 256, 'n log n = 10,240', '#059669', 11, 'end', 700)
  out += `<line x1="534" y1="${r04b(y0 - 1048576 * unit)}" x2="534" y2="${r04b(y0 - 10240 * unit)}" stroke="#7c3aed" stroke-width="1.6"/>`
  out += head04b(534, y0 - 1048576 * unit, 'left', '#7c3aed') + head04b(534, y0 - 10240 * unit, 'right', '#7c3aed')
  out += t04b(466, 176, '102.4× apart', '#7c3aed', 11.5, 'end', 700)
  out += `<rect x="86" y="92" width="12" height="12" fill="#dc2626"/>` + t04b(104, 103, 'naive route: n² multiplications', '#334155', 11)
  out += `<rect x="86" y="112" width="12" height="12" fill="#059669"/>` + t04b(104, 123, 'FFT route: n log n butterflies', '#334155', 11)
  out += t04b(W / 2, 312, 'at n = 1024: 10,240 butterflies vs 1,048,576 multiplications = 102.4x faster', '#64748b', 10.5, 'middle')
  out += t04b(W / 2, 328, 'at n = 256 the gap is already 32× — and it keeps widening', '#64748b', 10.5, 'middle')
  return wrap04b(
    W,
    H,
    'A race chart of total work against n from zero to 1024. A red curve for naive n squared multiplication climbs steeply to 1,048,576, while a green curve for the FFT stays almost flat on the floor at 10,240. A purple bracket at n equals 1024 marks the gap as 102.4 times.',
    out,
  )
}

/* ---------- Body figure 8 — the 8-point FFT butterfly diagram ---------- */
function fig04bButterfly(): string {
  const W = 600
  const H = 396
  const sX = [110, 240, 370, 500]
  const y = (i: number): number => 64 + i * 38
  const inLbl = ['a₀', 'a₄', 'a₂', 'a₆', 'a₁', 'a₅', 'a₃', 'a₇']
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += t04b(W / 2, 24, 'The butterfly diagram of the 8-point FFT', '#1e293b', 12.5, 'middle', 700)
  out += t04b(W / 2, 42, 'three stages of stitches; every stage rewrites all 8 wires', '#64748b', 10.5, 'middle')
  for (let i = 0; i < 8; i++) {
    out += t04b(96, y(i) + 4, inLbl[i], '#334155', 11.5, 'end', 600)
    out += t04b(508, y(i) + 4, `X${'₀₁₂₃₄₅₆₇'[i]}`, '#334155', 11.5, 'start', 600)
  }
  const stages = [
    { s: 0, pairs: [[0, 1], [2, 3], [4, 5], [6, 7]] },
    { s: 1, pairs: [[0, 2], [1, 3], [4, 6], [5, 7]] },
    { s: 2, pairs: [[0, 4], [1, 5], [2, 6], [3, 7]] },
  ]
  for (const st of stages) {
    for (const p of st.pairs) {
      const xa = sX[st.s]
      const xb = sX[st.s + 1]
      out += `<line x1="${xa}" y1="${y(p[0])}" x2="${xb}" y2="${y(p[1])}" stroke="#94a3b8" stroke-width="1.4"/>`
      out += `<line x1="${xa}" y1="${y(p[1])}" x2="${xb}" y2="${y(p[0])}" stroke="#94a3b8" stroke-width="1.4"/>`
      out += `<circle cx="${xb}" cy="${y(p[0])}" r="3" fill="#2563eb"/>`
      out += `<circle cx="${xb}" cy="${y(p[1])}" r="3" fill="#2563eb"/>`
    }
  }
  out += t04b(175, 34, 'stage 1', '#1e293b', 11, 'middle', 700)
  out += t04b(175, 48, '8 butterflies', '#64748b', 10)
  out += t04b(305, 34, 'stage 2', '#1e293b', 11, 'middle', 700)
  out += t04b(305, 48, '8 butterflies', '#64748b', 10)
  out += t04b(435, 34, 'stage 3', '#1e293b', 11, 'middle', 700)
  out += t04b(435, 48, '8 butterflies', '#64748b', 10)
  out += t04b(W / 2, 366, 'each butterfly rewrites two wires; our engine counts one butterfly per rewritten wire', '#64748b', 10.5, 'middle')
  out += t04b(W / 2, 382, 'so the 8-point FFT costs 8 × 3 = 24 butterflies — against 64 naive multiplications', '#64748b', 10.5, 'middle')
  return wrap04b(
    W,
    H,
    'The butterfly diagram of an eight point FFT. Eight wires enter on the left labelled a zero, a four, a two, a six, a one, a five, a three and a seven, cross through three stages of butterfly stitches, and leave on the right labelled X zero to X seven. Each stage is annotated with eight butterflies, for a total of twenty four.',
    out,
  )
}

/* ---------- Body figure 9 — the interpolation parabola ---------- */
function fig04bParabola(): string {
  const W = 560
  const H = 332
  const px = (x: number): number => 70 + (x + 1.6) * 92
  const py = (v: number): number => 280 - v * 14
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += t04b(W / 2, 24, 'Coming home: the parabola through three tastings', '#1e293b', 12.5, 'middle', 700)
  out += t04b(W / 2, 42, 'the quadratic through (0, 1), (1, 3) and (2, 7) is p(x) = x² + x + 1', '#64748b', 10.5, 'middle')
  out += `<line x1="70" y1="280" x2="530" y2="280" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<line x1="70" y1="64" x2="70" y2="280" stroke="#94a3b8" stroke-width="1.5"/>`
  for (const xv of [-1, 0, 1, 2, 3]) out += t04b(px(xv), 296, String(xv), '#64748b', 10.5, 'middle')
  let d = ''
  for (let xv = -1.5; xv <= 3.001; xv += 0.125) {
    const v = xv * xv + xv + 1
    d += `${xv <= -1.5 ? 'M' : 'L'}${r04b(px(xv))},${r04b(py(v))}`
  }
  out += `<path d="${d}" fill="none" stroke="#2563eb" stroke-width="2.2"/>`
  out += `<line x1="${px(3)}" y1="280" x2="${px(3)}" y2="${r04b(py(13))}" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4 3"/>`
  const pts = [
    { x: 0, v: 1, lbl: '(0, 1)', c: '#2563eb', dx: -8, dy: -10, a: 'end' as Anchor04b },
    { x: 1, v: 3, lbl: '(1, 3)', c: '#2563eb', dx: 8, dy: -8, a: 'start' as Anchor04b },
    { x: 2, v: 7, lbl: '(2, 7)', c: '#2563eb', dx: 8, dy: -8, a: 'start' as Anchor04b },
  ]
  for (const p of pts) {
    out += `<circle cx="${r04b(px(p.x))}" cy="${r04b(py(p.v))}" r="5" fill="${p.c}"/>`
    out += t04b(px(p.x) + p.dx, py(p.v) + p.dy, p.lbl, '#334155', 11, p.a, 600)
  }
  out += `<circle cx="${r04b(px(3))}" cy="${r04b(py(13))}" r="5.5" fill="#059669"/>`
  out += t04b(px(3) - 10, py(13) - 4, 'p(3) = 13', '#047857', 11.5, 'end', 700)
  out += `<circle cx="${r04b(px(-1))}" cy="${r04b(py(1))}" r="5.5" fill="#7c3aed"/>`
  out += t04b(px(-1) - 8, py(1) - 8, 'p(-1) = 1', '#7c3aed', 11.5, 'end', 700)
  out += t04b(W / 2, 316, 'p(3) = 13 lands exactly on the curve — a bonus check the engine loves', '#64748b', 10.5, 'middle')
  return wrap04b(
    W,
    H,
    'A parabola for p of x equals x squared plus x plus one drawn on axes from minus one to three. Blue dots mark the points (0,1), (1,3) and (2,7), a green dot marks p of 3 equals 13 on a dashed guide line, and a purple dot marks p of minus 1 equals 1.',
    out,
  )
}

/* ================================================================== */
/* Part B blocks                                                        */
/* ================================================================== */
blocks04b = [
  { kind: 'heading', text: 'Multiplying Jars the Slow Way' },
  {
    kind: 'para',
    text: 'Back to the playground. To multiply two shelves of jars, every jar of one shelf must shake every jar of the other. Take the small shelves $[1, 2, 3]$ and $[4, 5, 6]$. Three jars meet three jars. That is $3 \\times 3 = 9$ handshakes — 9 naive multiplications — and each handshake makes one product. The products then sort themselves into piles by one gentle rule: jar $i$ from the left and jar $j$ from the right drop their product into pile $i + j$.',
  },
  {
    kind: 'figure',
    caption:
      'The 3×3 pair grid folds into 5 piles: conv([1,2,3],[4,5,6]) = [4,13,28,27,18]. Each of the 9 cells is one handshake — 9 naive mults — and cells on the same anti-diagonal share a pile, because their jar numbers add to the same k.',
    svg: fig04bGrid(),
  },
  {
    kind: 'equation',
    latex: 'c_k = \\sum_{i+j=k} a_i b_j',
    note: 'The pile rule in symbols: pile $k$ collects every product whose jar numbers add to $k$. The pile list $[c_0, c_1, \\ldots]$ is the product\u2019s coefficient list.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Convolution',
    text: 'The **convolution** of two lists $a$ and $b$ is said to be the list $c$ whose entry $c_k$ is the sum of all products $a_i b_j$ with $i + j = k$. In five-year-old words: shake every pair of jars exactly once. Each shake drops its product into the pile numbered by the two jar numbers added together. The piles, read in order, are the convolution — and multiplying polynomials is exactly this pile game.',
  },
  {
    kind: 'example',
    title: 'Fold the grid by hand: conv([1, 2, 3], [4, 5, 6])',
    steps: [
      'Sol. Shake all jar pairs and drop each product into pile $i + j$: the nine products are $4, 5, 6, 8, 10, 12, 12, 15, 18$.',
      'Now, read the first two piles: pile 0 holds only $1 \\cdot 4 = 4$, and pile 1 holds $1 \\cdot 5 + 2 \\cdot 4 = 5 + 8 = 13$.',
      'So, read the middle: pile 2 holds $1 \\cdot 6 + 2 \\cdot 5 + 3 \\cdot 4 = 6 + 10 + 12 = 28$.',
      'So, read the last piles: pile 3 holds $2 \\cdot 6 + 3 \\cdot 5 = 12 + 15 = 27$, and pile 4 holds $3 \\cdot 6 = 18$.',
      'Hence conv([1,2,3],[4,5,6]) = [4,13,28,27,18] — nine shakes sorted into five piles.',
    ],
    answer: 'conv([1,2,3],[4,5,6]) = [4,13,28,27,18] — 9 naive multiplications folded into 5 piles',
  },
  {
    kind: 'table',
    caption: 'The five piles of the witness product: every handshake lands in the pile numbered by the sum of its jar numbers.',
    head: ['pile k', 'jar pairs that land there', 'pile sum c_k'],
    rows: [
      ['0', '$1 \\cdot 4$', '4'],
      ['1', '$1 \\cdot 5 + 2 \\cdot 4$', '13'],
      ['2', '$1 \\cdot 6 + 2 \\cdot 5 + 3 \\cdot 4$', '28'],
      ['3', '$2 \\cdot 6 + 3 \\cdot 5$', '27'],
      ['4', '$3 \\cdot 6$', '18'],
    ],
  },
  {
    kind: 'para',
    text: 'Now count the price. Two shelves of length $n$ shake $n \\times n$ times. That is $n^2$ naive multiplications — for our tiny shelves, just 9. For a shelf of a thousand and twenty-four jars, it is 1,048,576 multiplications. Every one is honest work, but most of it is re-meeting the same friends over and over. The fast route will finish the same job with about ten thousand operations. How? By multiplying in tasting-land, where one tasting meets exactly one tasting.',
  },
  { kind: 'heading', text: 'The Fast Route: Sample, Multiply, Come Home' },
  {
    kind: 'para',
    text: 'Here is the whole fast route in three sentences. Sample both recipes at the carousel seats — that gives two tasting sheets. Multiply the sheets, tasting by tasting — that gives the tasting sheet of the product. Walk home — rebuild the jars of the product from its tastings. Multiplying sheets is already easy. But the two ends of the trip must also be fast, and naive sampling is not: tasting at $n$ seats costs $n$ readings, and each reading reads all $n$ jars. That is $n^2$ again. The rescue comes from the carousel\u2019s symmetry — and from a split that halves everything.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The convolution theorem',
    text: 'Let $a$ and $b$ be coefficient lists, and let $*$ mark their convolution. The convolution theorem says $\\mathrm{DFT}(a * b) = \\mathrm{DFT}(a) \\cdot \\mathrm{DFT}(b)$, with the product on the right taken entry by entry. In five-year-old words: to multiply two recipes, do not shake every jar pair. Taste both recipes at the same seats, multiply the tastings one by one, and walk home. The tasting sheet of the product is the point-by-point product of the tasting sheets — multiply the samples, then come home.',
  },
  {
    kind: 'para',
    text: 'The split is almost silly. Stand before the shelf $[1, 2, 3, 4]$. Pull off every second jar, starting at jar zero: the even jars $[1, 3]$. The jars left behind are the odd jars $[2, 4]$. Two half-shelves. Now write the recipe in terms of them: $A(x) = A_{even}(x^2) + x \\cdot A_{odd}(x^2)$. Jars zero and two live inside $A_{even}$; jars one and three live inside $A_{odd}$, carrying one extra copy of $x$. Why bother? Because of the fold from the first half of the lesson: squaring the $n$ carousel seats gives the $n/2$ seats. So each half-shelf is tasted on a carousel half the size — a DFT half as big.',
  },
  {
    kind: 'figure',
    caption:
      'The divide-and-conquer split that makes the FFT a recurrence: the shelf [1, 2, 3, 4] breaks into even jars [1, 3] and odd jars [2, 4], glued back by A(x) = A_even(x²) + x · A_odd(x²). Squaring the 4 carousel seats collapses them onto the 2 half-size seats, so every half is a smaller DFT.',
    svg: fig04bSplit(),
  },
  {
    kind: 'algorithm',
    title: 'Recursive FFT — our engine\u2019s shape',
    lines: [
      { code: 'FFT(a):', note: 'a holds n coefficients, with n a power of two — a full shelf' },
      { code: '    if n = 1: return a', note: 'a single jar is already its own tasting' },
      { code: '    e ← FFT(even-position jars of a)', note: 'the even half-shelf, tasted on the half carousel' },
      { code: '    o ← FFT(odd-position jars of a)', note: 'the odd half-shelf, same trick one level down' },
      { code: '    for k = 0 .. n/2 − 1:', note: 'stitch the two halves back together' },
      { code: '        w ← ωₙᵏ', note: 'the seat for this stitch — the carousel step, applied k times' },
      { code: '        X[k] ← e[k] + w · o[k]', note: 'the add half of the butterfly' },
      { code: '        X[k + n/2] ← e[k] − w · o[k]', note: 'the subtract half of the butterfly' },
      { code: '    return X', note: 'the tasting sheet of the whole shelf' },
    ],
    note: 'Every level rewrites all n wires, and the shelf halves at every dive, so the run costs n butterflies per level across log₂ n levels.',
  },
  {
    kind: 'derivation',
    title: 'Why the FFT costs n log n',
    statement:
      'Let $T(n)$ count the butterflies of the FFT on a shelf of $n$ jars, counting one butterfly for every output wire the engine rewrites. Each stitch level rewrites all $n$ wires, and the shelf halves at every dive.',
    steps: [
      {
        label: 'Count one level',
        explanation: 'Stitching the halves rewrites every wire exactly once: the add half and the subtract half together touch all $n$ wires, so one level costs $n$ butterflies.',
      },
      {
        label: 'Now, count the levels',
        explanation: 'The shelf halves at every dive — $n$, then $n/2$, then $n/4$, down to a single jar — so for $n$ a power of two there are exactly $\\log_2 n$ levels.',
      },
      {
        label: 'So, multiply',
        formula: 'T(n) = n \\cdot \\log_2 n',
        explanation: 'One level costs $n$ butterflies and there are $\\log_2 n$ levels, so the whole run is $n \\log n$ butterflies — the race the slow route cannot win.',
      },
      {
        label: 'Hence, plug in the witness sizes',
        explanation: 'At $n = 8$ the count is $8 \\times 3 = 24$ butterflies. At $n = 1024$ it is $1024 \\times 10 = 10{,}240$ butterflies, against $1024^2 = 1{,}048{,}576$ naive multiplications.',
      },
    ],
    result: 'T(n) = n log₂ n butterflies: 24 for the 8-point FFT, 10,240 at n = 1024.',
  },
  {
    kind: 'figure',
    caption:
      'The race between the two routes. The red n² curve climbs to 1,048,576 naive multiplications at n = 1024; the green n log n curve hugs the floor at 10,240 butterflies. The purple bracket marks the gap: 102.4×.',
    svg: fig04bRace(),
  },
  {
    kind: 'figure',
    caption:
      'The butterfly diagram of the 8-point FFT: three stages of stitches, each rewriting all 8 wires, for 24 butterflies in total — our engine counts one butterfly per rewritten wire. The naive route for the same shelf would need 64 multiplications.',
    svg: fig04bButterfly(),
  },
  {
    kind: 'para',
    text: 'Say the census out loud. The 8-point FFT = 24 butterflies, because 8 wires pass through 3 stages. The naive route for the same job costs 64 multiplications. Already the fast route wins. Now scale up. At $n = 1024$ the census reads 10,240 vs 1,048,576. Divide the two: $1{,}048{,}576 \\div 10{,}240 = 102.4$. The fast route is **102.4× faster** — and the gap keeps widening, because $n^2$ runs away while $n \\log n$ strolls. That is the entire hype of the FFT, and it is honest.',
  },
  {
    kind: 'table',
    caption: 'The butterfly census at three shelf sizes: naive handshakes against FFT butterflies, and the widening gap.',
    head: ['shelf size n', 'naive n² multiplications', 'FFT n log n butterflies', 'speedup'],
    rows: [
      ['8', '64', '24', '2.7×'],
      ['256', '65,536', '2,048', '32×'],
      ['1024', '1,048,576', '10,240', '102.4x'],
    ],
  },
  { kind: 'heading', text: 'Coming Home: Interpolation' },
  {
    kind: 'para',
    text: 'One move is still missing. After multiplying in tasting-land, we hold a tasting sheet — not a shelf. Walking home from tastings to jars is called **interpolation**. Say it once: interpolation. It answers a question you already know from treasure maps. Stick three flags in the ground. How many smooth paths pass through all three? With paths made from quadratics, exactly one. Enough flags pin one polynomial — and that is the walk home.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Interpolation',
    text: 'Given $n + 1$ points $(x_0, y_0), (x_1, y_1), \\ldots, (x_n, y_n)$ with distinct spots $x_k$, a polynomial $p$ is said to interpolate them if $p(x_k) = y_k$ for every $k$; among polynomials of degree at most $n$, that interpolant is unique. In five-year-old words: each tasting is a flag on a treasure map. Exactly one gentle path — one polynomial — passes through every flag, provided you brought one more flag than the degree.',
  },
  {
    kind: 'para',
    text: 'Watch it happen with the engine\u2019s own flags. Take the three points $(0, 1)$, $(1, 3)$ and $(2, 7)$. Three flags means a quadratic — degree at most 2. The quadratic through them is $p(x) = x^2 + x + 1$. Check the flags: $p(0) = 1$, $p(1) = 3$, $p(2) = 7$. And the engine loves a bonus check: $p(3) = 9 + 3 + 1 = 13$, and $p(-1) = 1 - 1 + 1 = 1$. The path not only passes through the flags — it predicts fresh tastings too.',
  },
  {
    kind: 'example',
    title: 'Walk home: the parabola through (0, 1), (1, 3), (2, 7)',
    steps: [
      'Sol. Name the unknown path $p(x) = ax^2 + bx + c$ and read the first flag: $p(0) = 1$ gives $c = 1$.',
      'Now, read the second flag: $p(1) = 3$ gives $a + b + 1 = 3$, so $a + b = 2$.',
      'So, read the third flag: $p(2) = 7$ gives $4a + 2b + 1 = 7$, so $2a + b = 3$.',
      'So, subtract the flag equations: $(2a + b) - (a + b) = 3 - 2$ gives $a = 1$, and then $b = 1$.',
      'Hence $p(x) = x^2 + x + 1$, and both bonus checks agree: $p(3) = 13$ and $p(-1) = 1$.',
    ],
    answer: 'p(x) = x² + x + 1 through (0, 1), (1, 3) and (2, 7) — with p(3) = 13 and p(-1) = 1',
  },
  {
    kind: 'figure',
    caption:
      'The interpolation parabola: the quadratic p(x) = x² + x + 1 passes through the flags (0, 1), (1, 3) and (2, 7), then predicts p(3) = 13 on its green dot and p(-1) = 1 on its purple dot. Three tastings were enough to pin the whole curve.',
    svg: fig04bParabola(),
  },
  {
    kind: 'para',
    text: 'There is a second way home, and it never solves a system of equations. **Lagrange interpolation** gives each flag its own little hat — a polynomial that equals 1 at its own flag and 0 at every other flag. Weigh each hat by its flag\u2019s y-value and add them up. The hats are built from products like $(x - x_0)(x - x_1)$ over plain constants, and they rebuild $p$ in one line. The exercises walk the full Lagrange road on our three flags. One fact to carry: $n + 1$ flags pin exactly one polynomial of degree at most $n$. No wiggle room — and that uniqueness is what makes the walk home safe.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'A shortcut with two birthdays',
    text: 'The FFT has a double history. Carl Friedrich Gauss described the essential trick in 1805 — in Latin, in a note published only in 1866, after his death — and the world forgot. In 1965 James Cooley and John Tukey published the algorithm that made it famous, and computers have raced on it ever since. So when someone says Cooley–Tukey algorithm, nod politely — and remember Gauss had the carousel first. Every number in this lesson is our engine\u2019s; the history is theirs.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself: five quick questions',
    items: [
      {
        q: 'The DFT4 of [1, 2, 3, 4] uses the convention $e^{-2πijk/4}$. What is the first reading, X0?',
        options: [
          'X0 = 10, the plain sum of the coefficients',
          'X0 = 2.5, the average of the coefficients',
          'X0 = 4, the number of jars on the shelf',
          'X0 = 0, because the carousel seats cancel',
          'X0 = 30, the sum of the squares of the coefficients',
        ],
        answer: 0,
        explain:
          'Seat zero sits at x = 1, where every power of x equals 1, so X0 = 1 + 2 + 3 + 4 = 10 — the first reading is always the plain sum. The average 2.5 needs a division by n that the DFT never performs, 4 mistakes the jar count for their sum, 0 would need the readings to cancel, and 30 sums squares instead of jars.',
      },
      {
        q: 'What is the middle pile of conv([1, 2, 3], [4, 5, 6])?',
        options: [
          '13, because pile 1 holds 1·5 + 2·4',
          '18, because the last jar meets the last jar',
          '28, because pile 2 holds 1·6 + 2·5 + 3·4',
          '27, because pile 3 holds 2·6 + 3·5',
          '4, because the first jar meets the first jar',
        ],
        answer: 2,
        explain:
          'The middle pile is pile 2, which collects every handshake whose jar numbers add to 2: 1·6 + 2·5 + 3·4 = 6 + 10 + 12 = 28. The values 13, 27, 18 and 4 are the other piles of the very same convolution — each is a real pile with the right rule, just not the middle one.',
      },
      {
        q: 'At n = 1024, how does the FFT route compare with naive multiplication?',
        options: [
          'About the same — both are honest work',
          '8× faster, matching the 8-point witness',
          '10× faster, matching the 10 levels',
          '1,048,576× faster, matching the naive count',
          '102.4× faster: 1,048,576 naive multiplications against 10,240 butterflies',
        ],
        answer: 4,
        explain:
          'The naive route costs n² = 1,048,576 multiplications, while the FFT costs n log n = 1024 × 10 = 10,240 butterflies, and 1,048,576 ÷ 10,240 = 102.4. The option saying 10× confuses the level count with the ratio, and 1,048,576 is the naive cost itself, not a speedup at all.',
      },
      {
        q: 'The quadratic through (0, 1), (1, 3) and (2, 7) is p(x) = x² + x + 1. What is p(3)?',
        options: [
          '7, because p(2) = 7',
          '9, from the square term alone',
          '12, from 3 · 4',
          '13, because p(3) = 9 + 3 + 1',
          '1, because p(-1) = 1',
        ],
        answer: 3,
        explain:
          'Substitute x = 3 into the interpolant: p(3) = 3² + 3 + 1 = 9 + 3 + 1 = 13 — the engine\u2019s own bonus check on the walk home. The value 7 belongs to p(2), 1 belongs to p(-1) and also to p(0), 9 counts only the square term, and 12 has no honest route at all.',
      },
      {
        q: 'Multiply in tasting-land: (x + 1)(x + 2) equals which polynomial?',
        options: [
          'x² + 3x + 2, because the tastings 2, 6, 12 fit it',
          'x² + 2x + 3, because the jars were read backwards',
          '2x² + 3x + 2, because the leading jars doubled',
          'x² + 3x + 6, because 2 · 3 replaces the constant',
          'x² + 6x + 2, because the middle jars doubled',
        ],
        answer: 0,
        explain:
          'Tasting both factors at the spots 0, 1, 2 gives the sheets [1, 2, 3] and [2, 3, 4], whose pointwise product is [2, 6, 12] — and x² + 3x + 2 returns exactly 2, 6 and 12 at those spots, so the identity (x+1)(x+2) = $x^{2}$+3x+2 holds. Every other option fails at least one tasting; x² + 2x + 3, for instance, gives 3 at x = 0 instead of 2.',
      },
    ],
  },
  {
    kind: 'formula',
    name: 'The DFT — sampling at the seats',
    latex: 'X_k = \\sum_{j=0}^{n-1} a_j e^{-2\\pi i jk/n} = A(\\omega_n^{k})',
    note: 'Taste the recipe at every seat of the carousel; the readings in a row are the DFT. For [1, 2, 3, 4] the row is [10, -2+2i, -2, -2-2i].',
  },
  {
    kind: 'formula',
    name: 'The inverse DFT — walking home',
    latex: 'a_j = \\frac{1}{n} \\sum_{k=0}^{n-1} X_k e^{2\\pi i jk/n}',
    note: 'The same carousel walked backwards, with a 1/n at the door: tastings in, jars out. This is the interpolation the fast route relies on.',
  },
  {
    kind: 'formula',
    name: 'Convolution',
    latex: 'c_k = \\sum_{i+j=k} a_i b_j',
    note: 'Every jar pair shakes once and the product lands in pile i + j. For [1, 2, 3] and [4, 5, 6] the piles read [4, 13, 28, 27, 18] — 9 naive mults.',
  },
  {
    kind: 'formula',
    name: 'The convolution theorem',
    latex: '\\mathrm{DFT}(a * b) = \\mathrm{DFT}(a) \\cdot \\mathrm{DFT}(b)',
    note: 'Multiply the samples, then come home. On (x+1)(x+2) = $x^{2}$+3x+2 it turns nine jar-shakes into three tiny tasting multiplications.',
  },
  {
    kind: 'formula',
    name: 'FFT recurrence and cost',
    latex: 'T(n) = 2T(n/2) + \\Theta(n) \\;\\Longrightarrow\\; T(n) = \\Theta(n \\log n)',
    note: 'Split even and odd, halve the carousel, combine with one add and one subtract. Counting one butterfly per rewritten wire: 24 at n = 8, 10,240 at n = 1024.',
  },
  {
    kind: 'formula',
    name: 'Lagrange interpolation',
    latex: 'p(x) = \\sum_{k=0}^{n} y_k \\prod_{m \\neq k} \\frac{x - x_m}{x_k - x_m}',
    note: 'Each flag gets its own hat — 1 at its own spot, 0 at all the others — then the hats are weighted and summed. Three flags rebuild p(x) = $x^{2}$+x+1, the engine\u2019s witness quadratic with p(3) = 13 and p(-1) = 1.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'How this shows up in examinations',
    text: 'In GATE-style computer-science papers the FFT appears as numericals and MCQs: the Θ(n log n) cost of polynomial multiplication, the butterfly count of an n-point FFT, the point-value trick, and small DFTs or convolutions done by hand. Expect to compute a tiny transform exactly, the way we computed DFT4 of [1, 2, 3, 4] and conv([1, 2, 3], [4, 5, 6]), and to compare n² with n log n at a stated n, as at n = 1024 where 10,240 beats 1,048,576. This is an honest map of exam-style use, not a claim about any real past paper.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The honest engine: split, halve, combine',
    text: 'Here is the whole lesson in three verbs. **Split** the shelf into even and odd jars. **Halve** the carousel, because the squared seats are exactly the half-size seats. **Combine** with one add and one subtract per wire. Then repeat, all the way down to single jars. That recursion is the FFT — nothing more magical than a playground split that happens to halve perfectly at every single level.',
  },
]
}

let blocks04c: Block[]
{ // seat 04 part c (CS RUN 79 swarm)

/* ================================================================== */
/* 9.4 POLYNOMIAL ARITHMETIC AND THE FFT — CS RUN 79, seat alg04.      */
/* Part C: the exercises block — L1/L2/L3 = 4/4/4 questions, each      */
/* solved in a Sol./Now,/So,/Hence chain, with 3 solution figures:    */
/* the convolution fold, the Lagrange walk, the even/odd split tree.   */
/* Pinned numbers only: [10, -2+2i, -2, -2-2i]; [4,13,28,27,18];       */
/* 9 naive mults; 24 butterflies; 10,240 vs 1,048,576 (102.4x);        */
/* p(x) = x^2+x+1 with p(3) = 13 and p(-1) = 1.                        */
/* Born-ELI5 per amendment 17. SVG builders are module-private.        */
/* ================================================================== */

/* ---------- tiny SVG helpers (module-private) ---------- */
type Anchor04c = 'start' | 'middle' | 'end'
const r04c = (v: number): string => (Math.round(v * 10) / 10).toString()
function t04c(x: number, y: number, s: string, fill: string, size = 10.5, anchor: Anchor04c = 'start', weight = 400): string {
  return `<text x="${r04c(x)}" y="${r04c(y)}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}">${s}</text>`
}
function wrap04c(w: number, h: number, label: string, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`
}
function head04c(x: number, y: number, dir: 'left' | 'right' | 'down', color: string): string {
  if (dir === 'down') return `<polygon points="${r04c(x)},${r04c(y)} ${r04c(x - 4)},${r04c(y - 8)} ${r04c(x + 4)},${r04c(y - 8)}" fill="${color}"/>`
  const s = dir === 'right' ? 1 : -1
  return `<polygon points="${r04c(x)},${r04c(y)} ${r04c(x - 8 * s)},${r04c(y - 4)} ${r04c(x - 8 * s)},${r04c(y + 4)}" fill="${color}"/>`
}
function box04c(cx: number, cy: number, w: number, label: string, bg: string, border: string, ink = '#1e293b'): string {
  return (
    `<rect x="${r04c(cx - w / 2)}" y="${r04c(cy - 12)}" width="${w}" height="24" rx="12" fill="${bg}" stroke="${border}" stroke-width="1.3"/>` +
    `<text x="${r04c(cx)}" y="${r04c(cy + 4)}" font-size="11.5" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
  )
}

/* ---------- Solution figure 1 — the convolution fold ---------- */
function pc04Conv(): string {
  const W = 520
  const H = 286
  const tints = ['#dbeafe', '#dcfce7', '#fef9c3', '#fee2e2', '#e2e8f0']
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += t04c(W / 2, 24, 'The handshake fold for [1, 2, 3] × [4, 5, 6]', '#1e293b', 12.5, 'middle', 700)
  out += t04c(W / 2, 42, 'nine products drop into five piles — read the piles left to right', '#64748b', 10.5, 'middle')
  const cx = [150, 210, 270]
  const ry = [78, 118, 158]
  const b = ['4', '5', '6']
  const a = ['1', '2', '3']
  for (let c = 0; c < 3; c++) out += t04c(cx[c], 68, b[c], '#1e293b', 12, 'middle', 700)
  for (let rw = 0; rw < 3; rw++) out += t04c(114, ry[rw] + 25, a[rw], '#1e293b', 12, 'end', 700)
  const cells = [
    [4, 5, 8],
    [6, 10, 12],
    [12, 15, 18],
  ]
  for (let rw = 0; rw < 3; rw++)
    for (let c = 0; c < 3; c++) {
      out += `<rect x="${cx[c] - 24}" y="${ry[rw]}" width="48" height="40" rx="4" fill="${tints[rw + c]}" stroke="#94a3b8" stroke-width="1"/>`
      out += t04c(cx[c], ry[rw] + 25, String(cells[rw][c]), '#1e293b', 12.5, 'middle', 700)
    }
  const chipX = [68, 164, 260, 356, 452]
  const chipL = ['c0 = 4', 'c1 = 13', 'c2 = 28', 'c3 = 27', 'c4 = 18']
  for (let k = 0; k < 5; k++) {
    out += `<line x1="${210}" y1="200" x2="${chipX[k]}" y2="212" stroke="#cbd5e1" stroke-width="1.2"/>`
    out += `<rect x="${chipX[k] - 38}" y="212" width="76" height="24" rx="12" fill="${tints[k]}" stroke="#94a3b8" stroke-width="1.1"/>`
    out += `<text x="${chipX[k]}" y="228" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">${chipL[k]}</text>`
  }
  out += t04c(W / 2, 262, 'read the piles left to right: [4, 13, 28, 27, 18]', '#1e293b', 12, 'middle', 700)
  out += t04c(W / 2, 278, 'pile k collects every handshake whose jar numbers add to k', '#64748b', 10.5, 'middle')
  return wrap04c(
    W,
    H,
    'A three by three grid of the nine handshake products between the jars 1, 2, 3 and the jars 4, 5, 6, tinted in five colours, with guide lines fanning down to five pile chips reading c0 = 4, c1 = 13, c2 = 28, c3 = 27 and c4 = 18. The bottom line reads the piles left to right as [4, 13, 28, 27, 18].',
    out,
  )
}

/* ---------- Solution figure 2 — the Lagrange walk ---------- */
function pc04Lagrange(): string {
  const W = 520
  const H = 320
  const base = 210
  const u = 6
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += t04c(W / 2, 24, 'The Lagrange walk at x = 3', '#1e293b', 12.5, 'middle', 700)
  out += t04c(W / 2, 42, 'each hat is 1 at its own flag and 0 at the others; weigh the hats, add, land', '#64748b', 10.5, 'middle')
  out += `<line x1="36" y1="${base - 13 * u}" x2="496" y2="${base - 13 * u}" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="5 4"/>`
  out += `<line x1="36" y1="${base}" x2="496" y2="${base}" stroke="#94a3b8" stroke-width="1.5"/>`
  out += t04c(30, base + 4, '0', '#64748b', 10.5, 'end')
  // contribution bars
  out += `<rect x="70" y="${base - 1 * u}" width="64" height="${1 * u}" fill="#059669"/>`
  out += t04c(102, base - 1 * u - 7, '+1', '#047857', 11.5, 'middle', 700)
  out += t04c(102, base + 20, '1 · ℓ₀(3) = 1 · 1', '#64748b', 10, 'middle')
  out += `<rect x="190" y="${base}" width="64" height="${9 * u}" fill="#dc2626"/>`
  out += t04c(222, base + 30, '-9', '#ffffff', 12, 'middle', 700)
  out += t04c(222, base + 44, '3 · (−3)', '#ffffff', 10, 'middle')
  out += `<rect x="310" y="${base - 21 * u}" width="64" height="${21 * u}" fill="#059669"/>`
  out += t04c(342, base - 21 * u - 7, '+21', '#047857', 11.5, 'middle', 700)
  out += t04c(342, base + 20, '7 · ℓ₂(3) = 7 · 3', '#64748b', 10, 'middle')
  out += `<rect x="430" y="${base - 13 * u}" width="64" height="${13 * u}" fill="#2563eb"/>`
  out += t04c(462, base - 13 * u - 7, 'p(3) = 13', '#1e293b', 12, 'middle', 700)
  out += t04c(462, base + 20, 'the landing', '#64748b', 10, 'middle')
  out += t04c(44, base - 13 * u - 5, 'level 13', '#94a3b8', 10, 'start')
  out += t04c(W / 2, 296, 'p(3) = 1·1 + 3·(−3) + 7·3 = 1 − 9 + 21 = 13', '#1e293b', 12, 'middle', 700)
  out += t04c(W / 2, 312, 'the hats: ℓ₀(3) = 1, ℓ₁(3) = −3, ℓ₂(3) = 3 — each is 1 at its own flag, 0 at the others', '#64748b', 10.5, 'middle')
  return wrap04c(
    W,
    H,
    'A waterfall chart of the Lagrange walk at x equals 3. A small green bar adds 1 from the first hat, a red bar subtracts 9 from the second hat, a tall green bar adds 21 from the third hat, and a blue bar lands at p of 3 equals 13, marked on a dashed level line.',
    out,
  )
}

/* ---------- Solution figure 3 — the even/odd split tree ---------- */
function pc04Split(): string {
  const W = 540
  const H = 306
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += t04c(W / 2, 24, 'The even/odd split rebuilds the witness', '#1e293b', 12.5, 'middle', 700)
  out += t04c(W / 2, 42, 'half-shelves taste on the 2-seat carousel, then quarter turns combine them', '#64748b', 10.5, 'middle')
  out += box04c(270, 70, 110, '[1, 2, 3, 4]', '#dbeafe', '#2563eb')
  out += `<line x1="238" y1="84" x2="168" y2="106" stroke="#94a3b8" stroke-width="1.5"/>` + head04c(164, 108, 'down', '#94a3b8')
  out += `<line x1="302" y1="84" x2="372" y2="106" stroke="#94a3b8" stroke-width="1.5"/>` + head04c(376, 108, 'down', '#94a3b8')
  out += box04c(150, 120, 110, 'even [1, 3]', '#dbeafe', '#2563eb')
  out += box04c(390, 120, 110, 'odd [2, 4]', '#dcfce7', '#059669')
  out += `<line x1="150" y1="134" x2="150" y2="152" stroke="#94a3b8" stroke-width="1.5"/>` + head04c(150, 156, 'down', '#94a3b8')
  out += `<line x1="390" y1="134" x2="390" y2="152" stroke="#94a3b8" stroke-width="1.5"/>` + head04c(390, 156, 'down', '#94a3b8')
  out += box04c(150, 168, 110, 'E = [4, -2]', '#ffffff', '#2563eb')
  out += box04c(390, 168, 110, 'O = [6, -2]', '#ffffff', '#059669')
  out += `<line x1="150" y1="182" x2="252" y2="216" stroke="#94a3b8" stroke-width="1.5"/>` + head04c(256, 218, 'down', '#94a3b8')
  out += `<line x1="390" y1="182" x2="288" y2="216" stroke="#94a3b8" stroke-width="1.5"/>` + head04c(284, 218, 'down', '#94a3b8')
  out += t04c(270, 200, 'X_k = E_k + ω₄ᵏ · O_k', '#64748b', 10.5, 'middle', 600)
  out += box04c(270, 230, 210, 'X = [10, -2+2i, -2, -2-2i]', '#fef9c3', '#94a3b8')
  out += t04c(W / 2, 268, 'even tastings: 1 + 3 = 4 and 1 - 3 = -2 · odd tastings: 2 + 4 = 6 and 2 - 4 = -2', '#64748b', 10.5, 'middle')
  out += t04c(W / 2, 284, 'combine with quarter turns: X₀ = 4 + 6 = 10 · X₁ = -2 + (-i)(-2) = -2 + 2i', '#64748b', 10.5, 'middle')
  out += t04c(W / 2, 298, 'X₂ = 4 - 6 = -2 · X₃ = -2 + i(-2) = -2 - 2i — the pinned witness row', '#64748b', 10.5, 'middle')
  return wrap04c(
    W,
    H,
    'A split tree. The shelf [1, 2, 3, 4] branches into an even box [1, 3] and an odd box [2, 4], which taste to E = [4, -2] and O = [6, -2] on the two seat carousel. Quarter turn arrows combine them into the chip X = [10, -2+2i, -2, -2-2i], matching the pinned witness row.',
    out,
  )
}

/* ================================================================== */
/* Part C blocks                                                        */
/* ================================================================== */
blocks04c = [
  {
    kind: 'para',
    text: 'Your turn to hold the pencil. Twelve questions wait below, from single pours to the full split-and-combine. Each solution is a short chain of moves — cover the answer, try the chain yourself, and only then read on. Every number you need has already appeared in the lesson, so a sharp eye will meet old friends: the witness row [10, -2+2i, -2, -2-2i], the piles [4, 13, 28, 27, 18], the census 24 and 10,240, and the parabola x² + x + 1.',
  },
  {
    kind: 'exercises',
    title: 'Exercises: from one pour to the whole split',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Evaluate the star recipe A(x) = 1 + 2x + 3x² + 4x³ at x = 2.',
            solution: [
              'Sol. Pour each jar into the pot with $x = 2$: the jars give $1$, $2 \\cdot 2 = 4$, $3 \\cdot 4 = 12$ and $4 \\cdot 8 = 32$.',
              'Now, add the four pours: $1 + 4 + 12 + 32 = 49$.',
              'Hence $A(2) = 49$ — one evaluation, four pours, one sum.',
            ],
            answer: 'A(2) = 49',
          },
          {
            q: 'Multiply the tiny shelves [1, 2] and [3, 4] with the pile rule.',
            solution: [
              'Sol. Shake the four jar pairs: $1 \\cdot 3 = 3$, $1 \\cdot 4 = 4$, $2 \\cdot 3 = 6$ and $2 \\cdot 4 = 8$.',
              'Now, drop each product into pile $i + j$: pile 0 holds 3, pile 1 holds $4 + 6 = 10$, and pile 2 holds 8.',
              'Hence conv([1, 2], [3, 4]) = [3, 10, 8] — four shakes sorted into three piles.',
            ],
            answer: 'conv([1, 2], [3, 4]) = [3, 10, 8] — 4 naive multiplications',
          },
          {
            q: 'How many naive multiplications does conv([1, 2, 3], [4, 5, 6]) cost, and how many piles does it fill?',
            solution: [
              'Sol. Count the handshakes: three jars from the left meet three jars from the right, so the grid is $3 \\times 3$.',
              'Now, multiply the counts: $3 \\times 3 = 9$ naive multiplications.',
              'So, count the piles: the pile numbers run from 0 to $3 + 3 - 2 = 4$, so there are 5 piles.',
              'Hence the cost is 9 naive multiplications sorted into 5 piles, which read [4, 13, 28, 27, 18].',
            ],
            answer: '9 naive multiplications, folded into 5 piles',
          },
          {
            q: 'Multiply (x + 1)(x + 2) the tasting-land way: taste at 0, 1, 2, multiply the readings, and name the product.',
            solution: [
              'Sol. Taste the first factor: $x + 1$ gives the readings $[1, 2, 3]$ at the spots $0, 1, 2$.',
              'Now, taste the second factor at the same spots: $x + 2$ gives $[2, 3, 4]$.',
              'So, multiply reading by reading: $[1 \\cdot 2,\\ 2 \\cdot 3,\\ 3 \\cdot 4] = [2, 6, 12]$.',
              'Hence the product is the quadratic through $(0, 2)$, $(1, 6)$ and $(2, 12)$, namely $(x+1)(x+2) = x^2 + 3x + 2$.',
            ],
            answer: '(x+1)(x+2) = x² + 3x + 2 — pinned by the tastings 2, 6 and 12',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Compute conv([1, 2, 3], [4, 5, 6]) pile by pile.',
            solution: [
              'Sol. Shake all nine jar pairs and drop each product into pile $i + j$: the products are $4, 5, 6, 8, 10, 12, 12, 15, 18$.',
              'Now, read the edge piles: pile 0 holds $1 \\cdot 4 = 4$, and pile 4 holds $3 \\cdot 6 = 18$.',
              'So, read the inner piles: pile 1 holds $5 + 8 = 13$, pile 2 holds $6 + 10 + 12 = 28$, and pile 3 holds $12 + 15 = 27$.',
              'Hence conv([1,2,3],[4,5,6]) = [4,13,28,27,18] — the engine\u2019s pinned row, nine shakes in five piles.',
            ],
            answer: 'conv([1,2,3],[4,5,6]) = [4,13,28,27,18]',
            figures: [
              {
                caption:
                  'The nine handshakes of [1, 2, 3] × [4, 5, 6] folding into the five piles [4, 13, 28, 27, 18]: each tinted cell drops into the pile chip numbered by the sum of its jar numbers.',
                svg: pc04Conv(),
              },
            ],
          },
          {
            q: 'Count the butterflies of the 8-point FFT, using the engine\u2019s rule of one butterfly per rewritten wire.',
            solution: [
              'Sol. Recall the counting rule: our engine counts one butterfly for every output wire it rewrites.',
              'Now, count one stage: all 8 wires are rewritten by the stitches, so one stage costs 8 butterflies.',
              'So, count the stages: the shelf halves at every dive — 8, 4, 2, 1 — so there are $\\log_2 8 = 3$ stages.',
              'Hence the 8-point FFT costs $8 \\times 3 = 24$ butterflies.',
            ],
            answer: '24 butterflies — 8 wires through 3 stages',
          },
          {
            q: 'At n = 1024, compare the naive route with the FFT route and state the speedup.',
            solution: [
              'Sol. Price the naive route: $1024^2 = 1{,}048{,}576$ multiplications.',
              'Now, price the FFT route: $1024 \\times \\log_2 1024 = 1024 \\times 10 = 10{,}240$ butterflies.',
              'So, divide the two prices: $1{,}048{,}576 \\div 10{,}240 = 102.4$.',
              'Hence the FFT route is 102.4× faster at n = 1024 — 10,240 butterflies against 1,048,576 naive multiplications.',
            ],
            answer: '102.4× faster: 10,240 butterflies vs 1,048,576 naive multiplications',
          },
          {
            q: 'A quadratic gives the readings 2, 5, 10 at the spots 0, 1, 2. Rebuild it, then predict its value at x = 3.',
            solution: [
              'Sol. Name the path $p(x) = ax^2 + bx + c$ and read the first flag: $p(0) = 2$ gives $c = 2$.',
              'Now, read the second flag: $p(1) = 5$ gives $a + b + 2 = 5$, so $a + b = 3$.',
              'So, read the third flag: $p(2) = 10$ gives $4a + 2b + 2 = 10$, so $2a + b = 4$.',
              'So, subtract the flag equations: $(2a + b) - (a + b) = 4 - 3$ gives $a = 1$, and then $b = 2$.',
              'Hence $p(x) = x^2 + 2x + 2$, and the bonus prediction is $p(3) = 9 + 6 + 2 = 17$.',
            ],
            answer: 'p(x) = x² + 2x + 2, with p(3) = 17',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Run the full DFT4 witness: feed [1, 2, 3, 4] to the four seats and read all four tastings.',
            solution: [
              'Sol. Set the seats: $\\omega_4 = e^{-2\\pi i/4} = -i$, so the spots are $1, -i, -1, i$.',
              'Now, taste at seat zero: $X_0 = 1 + 2 + 3 + 4 = 10$.',
              'So, taste at seat one, where the powers cycle $1, -i, -1, i$: $X_1 = 1 - 2i - 3 + 4i = -2 + 2i$.',
              'So, taste at the far seats: $X_2 = 1 - 2 + 3 - 4 = -2$ and $X_3 = 1 + 2i - 3 - 4i = -2 - 2i$.',
              'Hence the DFT4 row is $[10, -2+2i, -2, -2-2i]$ — the pinned witness, computed by hand.',
            ],
            answer: 'DFT4 of [1, 2, 3, 4] = [10, -2+2i, -2, -2-2i]',
          },
          {
            q: 'Rebuild the polynomial through the flags (0, 1), (1, 3), (2, 7) the Lagrange way, and confirm the reading p(3) = 13.',
            solution: [
              'Sol. Give each flag its hat: $\\ell_0(x) = \\frac{(x-1)(x-2)}{2}$, $\\ell_1(x) = \\frac{x(x-2)}{-1}$ and $\\ell_2(x) = \\frac{x(x-1)}{2}$.',
              'Now, weigh the hats at $x = 3$: $\\ell_0(3) = 1$, $\\ell_1(3) = -3$ and $\\ell_2(3) = 3$.',
              'So, walk the sum: $p(3) = 1 \\cdot 1 + 3 \\cdot (-3) + 7 \\cdot 3 = 1 - 9 + 21 = 13$.',
              'Hence the three flags rebuild $p(x) = x^2 + x + 1$, and the bonus reading $p(3) = 13$ lands exactly on the curve.',
            ],
            answer: 'p(x) = x² + x + 1 and p(3) = 13 — three hats, one walk',
            figures: [
              {
                caption:
                  'The Lagrange walk at x = 3: the three hats weigh the flags by 1, −3 and 3, so the contributions +1, −9 and +21 land exactly on p(3) = 13.',
                svg: pc04Lagrange(),
              },
            ],
          },
          {
            q: 'Split [1, 2, 3, 4] the FFT way: taste the even and odd half-shelves on the 2-seat carousel, combine with quarter turns, and check the result against the DFT4 witness.',
            solution: [
              'Sol. Split the shelf: the even jars are $[1, 3]$ and the odd jars are $[2, 4]$.',
              'Now, taste each half on the 2-seat carousel: the even half gives $E = [4, -2]$ because $1 + 3 = 4$ and $1 - 3 = -2$, and the odd half gives $O = [6, -2]$ because $2 + 4 = 6$ and $2 - 4 = -2$.',
              'So, combine with the quarter turns, using $X_k = E_k + \\omega_4^k \\, O_k$: $X_0 = 4 + 6 = 10$, $X_1 = -2 + (-i)(-2) = -2 + 2i$, $X_2 = 4 - 6 = -2$ and $X_3 = -2 + i(-2) = -2 - 2i$.',
              'Hence the split route reproduces the witness row $[10, -2+2i, -2, -2-2i]$ — the FFT\u2019s combine step, done by hand.',
            ],
            answer: 'X = [10, -2+2i, -2, -2-2i] — the even/odd split rebuilds the DFT4 witness',
            figures: [
              {
                caption:
                  'The FFT split in action on [1, 2, 3, 4]: even jars [1, 3] taste to E = [4, -2], odd jars [2, 4] taste to O = [6, -2], and the quarter-turn combine X_k = E_k + ω₄ᵏ · O_k rebuilds the pinned witness row.',
                svg: pc04Split(),
              },
            ],
          },
          {
            q: 'Solve the FFT census: each level rewrites all n wires and the shelf halves at every dive. Give the butterfly count at n = 1024 and the speedup over the naive route.',
            solution: [
              'Sol. Count one level: stitching the halves rewrites every wire exactly once, so one level costs $n$ butterflies.',
              'Now, count the dives: $1024 \\to 512 \\to 256 \\to \\cdots \\to 1$ takes $\\log_2 1024 = 10$ levels.',
              'So, multiply the level cost by the level count: $T(n) = n \\log_2 n$ butterflies in total.',
              'Hence at n = 1024 the census is $1024 \\times 10 = 10{,}240$ butterflies, against $1{,}048{,}576$ naive multiplications — the 102.4× win.',
            ],
            answer: 'T(n) = n log₂ n; at n = 1024 that is 10,240 butterflies — 102.4× fewer than naive',
          },
        ],
      },
    ],
  },
]
}

let blocks05a: Block[]
{ // seat 05 part a (CS RUN 79 swarm)

/**
 * Seat 9.5 part A — "Geometric Algorithms: Convex Hull, Sweep Line, Cross Products".
 * Theory: the cross product as a turn signal, the segment-crossing test, the convex
 * hull as a rubber band, Graham's scan, and the shoelace area. Every number below is
 * computed from the pinned registers (orient((0,0),(2,0),(1,2)) = +4, hull of the
 * eight-point witness [(0,0),(3,1),(4,4),(0,3)], area 10). SVG builders are
 * module-private and carry the geo5a prefix so the assembler can inline them safely.
 * Palette: the sanctioned CS palette only.
 */

const geo5aC = {
  ink: '#1e293b', slate: '#334155', mid: '#64748b', soft: '#94a3b8', hair: '#e2e8f0', white: '#ffffff',
  blue: '#2563eb', green: '#059669', violet: '#7c3aed', red: '#dc2626',
  greenBg: '#dcfce7', greenInk: '#047857', greyBg: '#cbd5e1', redBg: '#fee2e2', blueBg: '#dbeafe', sand: '#fef9c3',
}
const geo5aFont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const geo5aR = (n: number) => Math.round(n * 100) / 100

const geo5aText = (x: number, y: number, s: string, size = 12, color: string = geo5aC.ink, anchor: 'middle' | 'start' | 'end' = 'middle', weight = '600') =>
  `<text x="${geo5aR(x)}" y="${geo5aR(y)}" font-family="${geo5aFont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo5aLine = (x1: number, y1: number, x2: number, y2: number, color: string = geo5aC.slate, w = 2, dash?: string) =>
  `<line x1="${geo5aR(x1)}" y1="${geo5aR(y1)}" x2="${geo5aR(x2)}" y2="${geo5aR(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo5aRect = (x: number, y: number, w: number, h: number, fill: string = geo5aC.white, stroke: string = geo5aC.hair, sw = 1, rad = 0) =>
  `<rect x="${geo5aR(x)}" y="${geo5aR(y)}" width="${geo5aR(w)}" height="${geo5aR(h)}" rx="${geo5aR(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const geo5aDot = (x: number, y: number, color: string, r = 5) =>
  `<circle cx="${geo5aR(x)}" cy="${geo5aR(y)}" r="${r}" fill="${color}"/>`

const geo5aRing = (x: number, y: number, color: string, r = 7, w = 2.4) =>
  `<circle cx="${geo5aR(x)}" cy="${geo5aR(y)}" r="${r}" fill="${geo5aC.white}" stroke="${color}" stroke-width="${w}"/>`

const geo5aPath = (pts: [number, number][], color: string, w = 2, dash?: string) =>
  `<polyline points="${pts.map((p) => `${geo5aR(p[0])},${geo5aR(p[1])}`).join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo5aPoly = (pts: [number, number][], fill: string, stroke: string, w: number) =>
  `<polygon points="${pts.map((p) => `${geo5aR(p[0])},${geo5aR(p[1])}`).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`

const geo5aArrow = (x1: number, y1: number, x2: number, y2: number, color: string = geo5aC.slate, w = 2): string => {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const bx = x2 - ux * 9
  const by = y2 - uy * 9
  const px = -uy * 4.5
  const py = ux * 4.5
  return geo5aLine(x1, y1, bx, by, color, w) +
    `<polygon points="${geo5aR(x2)},${geo5aR(y2)} ${geo5aR(bx + px)},${geo5aR(by + py)} ${geo5aR(bx - px)},${geo5aR(by - py)}" fill="${color}"/>`
}

/** A chip whose width is computed from its label (no overflowing pills). */
const geo5aChip = (cx: number, cy: number, label: string, bg: string, ink: string, size = 11.5, weight = '600'): string => {
  const w = label.length * size * 0.62 + 18
  const h = size + 11
  return geo5aRect(cx - w / 2, cy - h / 2, w, h, bg, bg, 1, h / 2) + geo5aText(cx, cy + size * 0.36, label, size, ink, 'middle', weight)
}

/** A round rank badge: white digits on a dark disc (never white-on-white). */
const geo5aBadge = (cx: number, cy: number, digit: string, bg: string = geo5aC.slate): string =>
  geo5aDot(cx, cy, bg, 9.5) + geo5aText(cx, cy + 4, digit, 11.5, geo5aC.white, 'middle', '700')

/** The small arc that smooths a corner of a walk: from just before the corner to just after it. */
const geo5aBend = (a: [number, number], m: [number, number], c: [number, number], color: string, r = 14): string => {
  const ul = Math.hypot(m[0] - a[0], m[1] - a[1]) || 1
  const vl = Math.hypot(c[0] - m[0], c[1] - m[1]) || 1
  const ux = (m[0] - a[0]) / ul
  const uy = (m[1] - a[1]) / ul
  const vx = (c[0] - m[0]) / vl
  const vy = (c[1] - m[1]) / vl
  const sx = m[0] - ux * r
  const sy = m[1] - uy * r
  const ex = m[0] + vx * r
  const ey = m[1] + vy * r
  const sweep = ux * vy - uy * vx < 0 ? 1 : 0
  return `<path d="M ${geo5aR(sx)} ${geo5aR(sy)} A ${r} ${r} 0 0 ${sweep} ${geo5aR(ex)} ${geo5aR(ey)}" fill="none" stroke="${color}" stroke-width="2.6" stroke-linecap="round"/>`
}

const geo5aSvg = (w: number, h: number, label: string, body: string) =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

/** Body figure: the cross-product sign panel — left turn +4, right turn −4, straight 0. */
const geo5aFigSignPanel = (): string => {
  const C = geo5aC
  const W = 660
  const H = 334
  const OY = 62
  let b = geo5aRect(0, 0, W, H, C.white, C.hair, 1, 10)
  b += geo5aText(W / 2, 28, 'One multiplication, three answers', 15, C.ink, 'middle', '700')
  b += geo5aText(W / 2, 48, 'walk from p0 to p1, then ask where p2 sits', 11.5, C.mid)
  const panels = [
    { ox: 14, chip: 'left turn', bg: C.greenBg, ink: C.greenInk, value: '+4', bend: C.green, pts: [[40, 198], [160, 198], [100, 106]], names: ['p0', 'p1', 'p2'], triple: 'p0 (0,0), p1 (2,0), p2 (1,2)', foot: ['p2 sits left of the walk,', 'so the value is positive'] },
    { ox: 230, chip: 'right turn', bg: C.redBg, ink: C.red, value: '−4', bend: C.red, pts: [[40, 198], [100, 106], [160, 198]], names: ['p0', 'p1', 'p2'], triple: 'p0 (0,0), p1 (1,2), p2 (2,0)', foot: ['swap the last two points', 'and the sign flips to negative'] },
    { ox: 446, chip: 'straight', bg: C.sand, ink: C.ink, value: '0', bend: C.soft, pts: [[40, 198], [100, 152], [160, 106]], names: ['p0', 'p1', 'p2'], triple: 'p0 (0,0), p1 (1,1), p2 (2,2)', foot: ['all three sit on one line,', 'so the value is zero'] },
  ]
  for (const pn of panels) {
    b += geo5aRect(pn.ox, OY, 200, 258, C.white, C.hair, 1, 8)
    b += geo5aChip(pn.ox + 100, OY + 28, pn.chip, pn.bg, pn.ink)
    b += geo5aChip(pn.ox + 100, OY + 62, pn.value, pn.bg, pn.ink, 17, '700')
    b += geo5aText(pn.ox + 100, OY + 88, pn.triple, 11.5, C.mid)
    const g = pn.pts.map((p) => [pn.ox + p[0], OY + p[1]] as [number, number])
    b += geo5aPath(g, C.slate, 2.4)
    if (pn.chip !== 'straight') b += geo5aBend(g[0], g[1], g[2], pn.bend, 14)
    for (const p of g) b += geo5aDot(p[0], p[1], C.blue, 5)
    b += geo5aText(g[0][0] - 14, g[0][1] + 4, pn.names[0], 12, C.ink, 'end')
    b += geo5aText(g[2][0] + 14, g[2][1] + 4, pn.names[2], 12, C.ink, 'start')
    b += geo5aText(g[1][0] + 14, g[1][1] + 4, pn.names[1], 12, C.ink, 'start')
    b += geo5aText(pn.ox + 100, OY + 230, pn.foot[0], 11, C.mid)
    b += geo5aText(pn.ox + 100, OY + 246, pn.foot[1], 11, C.mid)
  }
  return geo5aSvg(W, H, 'Three panels of the cross product sign: a left turn at p1 with value plus four, a right turn with value minus four, and three collinear points with value zero', b)
}

/** Body figure: the eight-nail witness with the rubber band (the hull) drawn around four nails. */
const geo5aFigHullBand = (): string => {
  const C = geo5aC
  const W = 560
  const H = 500
  const X = (x: number) => 92 + x * 98
  const Y = (y: number) => 436 - y * 82
  let b = geo5aRect(0, 0, W, H, C.white, C.hair, 1, 10)
  b += geo5aText(W / 2, 28, 'Eight nails and one rubber band', 15, C.ink, 'middle', '700')
  b += geo5aText(W / 2, 48, 'the band is the hull; it touches four nails and skips four', 11.5, C.mid)
  for (let i = 0; i <= 4; i++) {
    b += geo5aLine(X(i), Y(4), X(i), Y(0), C.hair, 1)
    b += geo5aLine(X(0), Y(i), X(4), Y(i), C.hair, 1)
  }
  b += geo5aPoly([[X(0), Y(0)], [X(3), Y(1)], [X(4), Y(4)], [X(0), Y(3)]], C.blueBg, C.blue, 3)
  const inside: [number, number][] = [[1, 1], [2, 2], [3, 3], [1, 2]]
  for (const p of inside) b += geo5aDot(X(p[0]), Y(p[1]), C.mid, 4.5)
  const hull: [number, number][] = [[0, 0], [3, 1], [4, 4], [0, 3]]
  for (const p of hull) b += geo5aDot(X(p[0]), Y(p[1]), C.blue, 5.5)
  b += geo5aText(X(0), Y(0) + 20, '(0,0)', 11.5, C.blue, 'middle')
  b += geo5aText(X(3), Y(1) + 22, '(3,1)', 11.5, C.blue, 'middle')
  b += geo5aText(X(4) - 14, Y(4) - 8, '(4,4)', 11.5, C.blue, 'end')
  b += geo5aText(X(0), Y(3) - 18, '(0,3)', 11.5, C.blue, 'middle')
  b += geo5aText(X(1), Y(1) + 22, '(1,1)', 11.5, C.mid, 'middle')
  b += geo5aText(X(2) + 16, Y(2) + 4, '(2,2)', 11.5, C.mid, 'start')
  b += geo5aText(X(1) - 14, Y(2) + 4, '(1,2)', 11.5, C.mid, 'end')
  b += geo5aText(X(3) + 16, Y(3) + 4, '(3,3)', 11.5, C.mid, 'start')
  b += geo5aDot(96, 480, C.blue, 5.5) + geo5aText(110, 484, 'hull vertex: the band touches it', 11.5, C.ink, 'start')
  b += geo5aDot(330, 480, C.mid, 4.5) + geo5aText(344, 484, 'inside nail: the band skips it', 11.5, C.ink, 'start')
  return geo5aSvg(W, H, 'The eight points (0,3), (1,1), (2,2), (4,4), (0,0), (1,2), (3,1), (3,3) on a grid with a blue band around (0,0), (3,1), (4,4), (0,3); the other four points lie inside', b)
}

/** Body figure: the polar-angle sort around the anchor, with rank badges and the shared 45° ray. */
const geo5aFigPolarFan = (): string => {
  const C = geo5aC
  const W = 560
  const H = 496
  const X = (x: number) => 92 + x * 98
  const Y = (y: number) => 424 - y * 82
  let b = geo5aRect(0, 0, W, H, C.white, C.hair, 1, 10)
  b += geo5aText(W / 2, 28, 'Sorting the nails by angle around the anchor', 15, C.ink, 'middle', '700')
  b += geo5aText(W / 2, 48, 'the anchor is the lowest nail (0,0); rank 1 has the smallest angle', 11.5, C.mid)
  for (let i = 0; i <= 4; i++) {
    b += geo5aLine(X(i), Y(4), X(i), Y(0), C.hair, 1)
    b += geo5aLine(X(0), Y(i), X(4), Y(i), C.hair, 1)
  }
  const pts: { p: [number, number]; rank: number; chip: [number, number]; label: [number, number, 'middle' | 'start' | 'end'] }[] = [
    { p: [3, 1], rank: 1, chip: [404, 356], label: [386, 326, 'middle'] },
    { p: [1, 1], rank: 2, chip: [172, 328], label: [190, 362, 'middle'] },
    { p: [2, 2], rank: 3, chip: [288, 284], label: [272, 254, 'end'] },
    { p: [3, 3], rank: 4, chip: [368, 162], label: [402, 182, 'start'] },
    { p: [4, 4], rank: 5, chip: [484, 76], label: [470, 100, 'end'] },
    { p: [1, 2], rank: 6, chip: [208, 272], label: [176, 264, 'end'] },
    { p: [0, 3], rank: 7, chip: [92, 158], label: [108, 182, 'start'] },
  ]
  for (const q of pts) b += geo5aLine(X(0), Y(0), X(q.p[0]), Y(q.p[1]), C.soft, 1.4, '4 4')
  b += geo5aDot(X(0), Y(0), C.blue, 6.5)
  b += geo5aText(X(0), Y(0) + 20, 'anchor (0,0)', 11.5, C.blue)
  for (const q of pts) {
    b += geo5aDot(X(q.p[0]), Y(q.p[1]), C.blue, 5)
    b += geo5aText(q.label[0], q.label[1], `(${q.p[0]},${q.p[1]})`, 11.5, C.ink, q.label[2])
    b += geo5aBadge(q.chip[0], q.chip[1], String(q.rank))
  }
  b += geo5aText(176, 414, 'the ranks follow a growing angle', 11, C.mid, 'start')
  b += geo5aRect(16, 456, 528, 32, C.sand, C.sand, 1, 8)
  b += geo5aText(280, 477, 'four nails share the 45° ray (1,1), (2,2), (3,3), (4,4): nearest goes first', 11.5, C.ink)
  return geo5aSvg(W, H, 'Rays from the anchor (0,0) to the other seven points, each with a rank badge: (3,1) rank 1, then (1,1), (2,2), (3,3), (4,4) on one shared ray, then (1,2) rank 6 and (0,3) rank 7', b)
}

/** Body figure: the shoelace ledger beside the hull, with the four cross-multiplied terms summing to 20. */
const geo5aFigShoelace = (): string => {
  const C = geo5aC
  const W = 660
  const H = 470
  const X = (x: number) => 66 + x * 66
  const Y = (y: number) => 404 - y * 70
  let b = geo5aRect(0, 0, W, H, C.white, C.hair, 1, 10)
  b += geo5aText(W / 2, 28, 'The shoelace ledger for the band', 15, C.ink, 'middle', '700')
  b += geo5aText(W / 2, 48, 'walk the hull in order and cross-multiply along every edge', 11.5, C.mid)
  const hull: [number, number][] = [[0, 0], [3, 1], [4, 4], [0, 3]]
  const terms = ['0', '8', '12', '0']
  const s = hull.map((p) => [X(p[0]), Y(p[1])] as [number, number])
  b += geo5aPoly(s, C.blueBg, C.blue, 2.5)
  for (let i = 0; i < 4; i++) {
    const a = s[i]
    const c = s[(i + 1) % 4]
    const dx = c[0] - a[0]
    const dy = c[1] - a[1]
    const len = Math.hypot(dx, dy) || 1
    const ux = dx / len
    const uy = dy / len
    const nx = uy
    const ny = -ux
    const mx = (a[0] + c[0]) / 2
    const my = (a[1] + c[1]) / 2
    b += geo5aArrow(mx + nx * 13 - ux * 18, my + ny * 13 - uy * 18, mx + nx * 13 + ux * 18, my + ny * 13 + uy * 18, C.blue, 2)
    b += geo5aChip(mx + nx * 32, my + ny * 32, terms[i], C.blueBg, C.blue)
  }
  for (const p of s) b += geo5aDot(p[0], p[1], C.blue, 5)
  b += geo5aText(X(0) - 12, Y(0) + 4, '(0,0)', 11.5, C.blue, 'end')
  b += geo5aText(X(3) + 14, Y(1) + 4, '(3,1)', 11.5, C.blue, 'start')
  b += geo5aText(X(4) - 12, Y(4) - 8, '(4,4)', 11.5, C.blue, 'end')
  b += geo5aText(X(0) - 12, Y(3) + 4, '(0,3)', 11.5, C.blue, 'end')
  b += geo5aRect(368, 70, 280, 372, C.white, C.hair, 1, 8)
  b += geo5aText(382, 96, 'Shoelace ledger, walked in order', 12.5, C.ink, 'start', '700')
  const lines = [
    'edge (0,0)→(3,1):  0·1 − 3·0 = 0',
    'edge (3,1)→(4,4):  3·4 − 4·1 = 8',
    'edge (4,4)→(0,3):  4·3 − 0·4 = 12',
    'edge (0,3)→(0,0):  0·0 − 0·3 = 0',
  ]
  lines.forEach((t, i) => { b += geo5aText(382, 126 + i * 24, t, 11.5, C.slate, 'start') })
  b += geo5aRect(380, 218, 256, 76, C.greenBg, C.greenBg, 1, 8)
  b += geo5aText(508, 244, 'sum = 0 + 8 + 12 + 0 = 20', 12.5, C.greenInk, 'middle', '700')
  b += geo5aText(508, 274, 'area = 20 / 2 = 10', 15, C.greenInk, 'middle', '700')
  const notes = [
    'Each term takes x of one vertex and',
    'y of the next vertex, then subtracts',
    'the other pairing. The criss-cross',
    'looks like lacing a shoe, which is',
    'why the rule is called the shoelace.',
  ]
  notes.forEach((t, i) => { b += geo5aText(382, 322 + i * 20, t, 11.5, C.mid, 'start') })
  return geo5aSvg(W, H, 'The hull quadrilateral with arrows along its four edges labelled 0, 8, 12 and 0, beside a ledger that adds the four shoelace terms to 20 and halves it to area 10', b)
}

blocks05a = [
  {
    kind: 'para',
    text: "Picture a corkboard with eight nails hammered into it. Now stretch a rubber band around all the nails and let go. The band snaps tight. It touches a few nails on the outside and skips the rest. That tight band is the whole idea of this lesson. It is called the convex hull, and by the end you will be able to draw it with a pencil, measure the space it encloses, and use its tricks on other questions too.",
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Convex hull',
    text: "The convex hull of a set $Q$ of points in the plane is said to be the smallest convex polygon that contains every point of $Q$. In five-year-old words: it is the rubber band. Put the band around all the nails, let go, and the shape it makes is the hull. The nails the band touches are the hull vertices. Every other nail sits inside and changes nothing.",
  },
  {
    kind: 'para',
    text: "We build three tools, one at a time. The first is a turn signal: one tiny multiplication that says left, right, or straight. The second is the rubber band itself, built by a walk called Graham's scan. The third is a curtain that slides across the plane, called a sweep line, and only looks at what it touches. Every number in this lesson comes from our own small examples. Follow them with a pencil and the whole method will sit in your hand.",
  },
  {
    kind: 'heading',
    text: 'The Cross Product: A Turn Signal',
  },
  {
    kind: 'para',
    text: "Think of walking from home to school, then from school to the park. At the school you either turn left, turn right, or walk straight on. A friend walking with you could say which. But a computer cannot see the street. It needs a number. One multiplication gives that number, and the sign of the number is the answer.",
  },
  {
    kind: 'para',
    text: "The number is called the cross product of two steps. We write it as $\\operatorname{orient}(p_0, p_1, p_2)$. The word orient means direction, and here it asks one question. As you walk from $p_0$ to $p_1$, on which side does $p_2$ sit? The formula looks busy, but it is only two differences and two multiplications.",
  },
  {
    kind: 'equation',
    latex: '\\operatorname{orient}(p_0, p_1, p_2) = (x_1 - x_0)(y_2 - y_0) - (x_2 - x_0)(y_1 - y_0)',
    note: 'Positive means p2 lies left of the walk from p0 to p1, negative means right, and zero means all three points share one line.',
  },
  {
    kind: 'derivation',
    title: 'Reading one turn from its sign',
    statement: 'Take the three points $p_0 = (0,0)$, $p_1 = (2,0)$, $p_2 = (1,2)$ and decide which way the walk turns at $p_1$.',
    steps: [
      {
        label: 'Write down the two steps',
        explanation: 'Now subtract the corner point $p_0$ from both other points: the step to $p_1$ is $(2,0)$ and the step to $p_2$ is $(1,2)$. Nothing has been multiplied yet.',
      },
      {
        label: 'Cross-multiply',
        explanation: 'So the first product is $2 \\cdot 2 = 4$ and the second is $1 \\cdot 0 = 0$. Subtract them to get $4 - 0 = 4$.',
      },
      {
        label: 'Read the sign',
        explanation: 'Hence $\\operatorname{orient}((0,0),(2,0),(1,2)) = +4$. The sign is positive, so $p_2$ lies left of the walk: a left turn.',
      },
    ],
    result: 'orient((0,0),(2,0),(1,2)) = +4 is a left turn; the reversed triple gives −4, a right turn; a collinear triple gives 0',
  },
  {
    kind: 'figure',
    caption: 'The sign of the cross product is a turn signal. Walking from p0 to p1, the point p2 sits left in the first panel, so orient((0,0),(2,0),(1,2)) = +4. Swap the last two points and the same walk turns right, giving −4. Put all three points on one line and the value is 0.',
    svg: geo5aFigSignPanel(),
  },
  {
    kind: 'para',
    text: "Try the reversed walk yourself. Swap the last two points and the formula gives $1 \\cdot 0 - 2 \\cdot 2 = -4$. The sign flipped, and so did the turn. Now try three nails on one line, say $(0,0)$, $(1,1)$ and $(2,2)$. Both products are $2$, and the answer is $0$. So the rule is short enough to say in one breath: positive is left, negative is right, zero is straight.",
  },
  {
    kind: 'terms',
    items: [
      { term: 'Cross product (orient)', def: 'The number $(x_1-x_0)(y_2-y_0) - (x_2-x_0)(y_1-y_0)$ for three points $p_0, p_1, p_2$. Its sign tells which side of the walk $p_0 \\to p_1$ the point $p_2$ lies on.' },
      { term: 'Left turn (counterclockwise)', def: 'The turn at $p_1$ when $\\operatorname{orient}(p_0,p_1,p_2)$ is positive, as with the pinned triple, which gives $+4$.' },
      { term: 'Right turn (clockwise)', def: 'The turn at $p_1$ when $\\operatorname{orient}(p_0,p_1,p_2)$ is negative. Reversing two points flips the sign, so $+4$ becomes $-4$.' },
      { term: 'Collinear', def: 'Three points are said to be collinear if they lie on one straight line. The orient value is then exactly $0$.' },
      { term: 'Proper crossing', def: 'Two segments cross properly when each one has an endpoint strictly on each side of the other one\'s line. A shared endpoint is only a touch.' },
      { term: 'Hull vertex', def: 'An input point that the rubber band touches. Every other input point lies inside the hull polygon or on its boundary.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Whole numbers, no rounding',
    text: "Why not just measure the angle with a protractor formula? Because that needs square roots and an inverse tangent, and both bring rounding. The cross product needs only multiplication and subtraction. With whole-number coordinates the answer is a whole number, so $+4$ is truly positive and $0$ is truly zero. A computer can trust it completely.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Keep the corner in the middle',
    text: "The order of the three points matters. Always write the corner, the point you are turning at, in the middle: orient$(p_0, p_1, p_2)$ turns at $p_1$. If you move the corner to the front or the back, the sign may flip and a left turn will masquerade as a right one. Read the formula slowly once, then use it the same way every time.",
  },
  {
    kind: 'heading',
    text: 'Do Two Segments Cross?',
  },
  {
    kind: 'para',
    text: "Lay two straight sticks on the floor. Do they cross? Your eyes know at once. A computer asks two smaller questions instead. Are the two ends of the first stick on opposite sides of the second stick's line? And are the two ends of the second stick on opposite sides of the first stick's line? If both answers are yes, the sticks cross properly.",
  },
  {
    kind: 'para',
    text: "Each smaller question is a cross product, so the whole test is four of them. If the two signs for a pair are opposite, the stick straddles the line. The word straddle means to stand with one foot on each side, like a child sitting on a fence.",
  },
  {
    kind: 'equation',
    latex: 'a \\to b \\text{ and } c \\to d \\text{ cross properly} \\iff \\operatorname{orient}(c,d,a) \\cdot \\operatorname{orient}(c,d,b) < 0 \\text{ and } \\operatorname{orient}(a,b,c) \\cdot \\operatorname{orient}(a,b,d) < 0',
    note: 'Each product is negative exactly when its two orientation values have opposite strict signs, so each stick has one end on each side of the other stick\'s line.',
  },
  {
    kind: 'example',
    title: 'Do the sticks (0,0)–(4,4) and (1,0)–(1,3) cross?',
    steps: [
      "Sol. Name the first stick $a \\to b$ with $a = (0,0)$ and $b = (4,4)$, and the second stick $c \\to d$ with $c = (1,0)$ and $d = (1,3)$; a proper crossing needs both sticks to straddle each other's line.",
      "Now test the second stick against the first stick's line: $\\operatorname{orient}(c,d,a) = 3$ and $\\operatorname{orient}(c,d,b) = -9$, so the signs differ and $a$ and $b$ sit on opposite sides.",
      "So test the first stick against the second stick's line: $\\operatorname{orient}(a,b,c) = -4$ and $\\operatorname{orient}(a,b,d) = 8$, again with opposite signs.",
      "Hence both straddle tests pass, and the two sticks cross properly at the point $(1,1)$.",
    ],
    answer: 'Yes, the sticks cross properly, at (1,1).',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'A touch is not a crossing',
    text: "The test uses strict signs on purpose. If two sticks share an endpoint, one orientation value is $0$, the product is $0$, and the test says no. That is a choice, not a mistake. We count proper crossings only, where the sticks pass through each other. Later, when a curtain sweeps three sticks, you will see one pair that only touches, and we will honestly leave it out.",
  },
  {
    kind: 'heading',
    text: 'The Convex Hull: The Rubber Band',
  },
  {
    kind: 'para',
    text: "Back to the corkboard. Lay out eight nails at these spots: $(0,3)$, $(1,1)$, $(2,2)$, $(4,4)$, $(0,0)$, $(1,2)$, $(3,1)$ and $(3,3)$. Stretch the band around all of them and let go. The band hugs four nails: $(0,0)$, $(3,1)$, $(4,4)$ and $(0,3)$. The other four stay inside, and the band never bends inward to visit them.",
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Convex set and convex polygon',
    text: "A set of points is said to be convex if the straight segment joining any two of its points stays inside the set. A polygon is said to be convex if all its interior angles are at most $180°$ and it never caves in. In five-year-old words: a convex shape has no dents. A rubber band pulled around anything can only make a convex shape, because the band cannot bend inward.",
  },
  {
    kind: 'figure',
    caption: 'The eight-nail witness with its rubber band. The blue band is the convex hull: it runs from (0,0) to (3,1) to (4,4) to (0,3) and back. The grey nails (1,1), (2,2), (3,3) and (1,2) sit inside the band, so they are not hull vertices.',
    svg: geo5aFigHullBand(),
  },
  {
    kind: 'para',
    text: "Read the figure slowly. Start at the lowest nail, $(0,0)$, and walk along the band with the inside on your left. You meet $(3,1)$, then $(4,4)$, then $(0,3)$, then you are home. So the hull is $[(0,0),(3,1),(4,4),(0,3)]$, listed counterclockwise. The word counterclockwise means the opposite way to a clock's hands. Keeping one fixed direction is a small habit that prevents many mistakes.",
  },
  {
    kind: 'heading',
    text: 'Graham Scan: Walk, Pop, Keep',
  },
  {
    kind: 'para',
    text: "How does a computer find those four nails without eyes? It plays a simple game invented by Ronald Graham. Stand at the lowest nail. Line up all the other nails by angle, like friends spreading out in a fan around you. Then visit them in that order and keep a stack, like threading beads onto a bracelet. Whenever the band would bend the wrong way, you slip the last bead off again.",
  },
  {
    kind: 'para',
    text: "The sort comes first. The anchor is the nail with the smallest $y$; if several share that height, take the smallest $x$ among them. Every other nail is then ranked by its angle from the anchor. Ties happen when two nails sit on the same ray. In that case the nearer nail goes first. Our witness has four nails on one ray, so this rule matters here.",
  },
  {
    kind: 'figure',
    caption: 'The angle sort around the anchor (0,0). Rank 1 is (3,1), with the smallest angle. The nails (1,1), (2,2), (3,3) and (4,4) all sit on the same 45° ray, so they take ranks 2 to 5 in order of distance, nearest first. Then come (1,2) and (0,3).',
    svg: geo5aFigPolarFan(),
  },
  {
    kind: 'algorithm',
    title: "Graham's scan",
    lines: [
      { code: 'anchor ← the point with the smallest y (ties: smallest x)', note: 'the lowest nail; every angle is measured from here' },
      { code: 'sort the other points by angle around anchor; ties by distance, nearest first', note: 'this sort costs O(n log n) and dominates the whole scan' },
      { code: 'stack ← empty', note: 'the bracelet we thread beads onto' },
      { code: 'for each point p in sorted order:', note: 'visit the nails in the fan order' },
      { code: '    while stack holds at least 2 points and orient(second top, top, p) ≤ 0:', note: 'the band would turn right or go straight: the top nail is in the way' },
      { code: '        pop the top of stack', note: 'this nail is not a hull vertex; it pops once and never returns' },
      { code: '    push p onto stack', note: 'thread on the next bead' },
      { code: 'return stack', note: 'what remains is the hull, in counterclockwise order' },
    ],
    note: 'Cost: O(n log n). The sort dominates. Each nail is pushed once and popped at most once, so the walk itself is only O(n).',
  },
  {
    kind: 'para',
    text: "Why does popping work? Because a right turn is a confession. If the stack top bends the wrong way, that nail lies inside the triangle formed by its two neighbours and the new point. A nail inside a triangle can never be a corner of the band. So it pops, and the band gets tighter. The condition pops on a straight walk too, since a nail in the middle of a straight edge is not a corner.",
  },
  {
    kind: 'example',
    title: "Graham's scan on the eight-nail witness",
    steps: [
      "Sol. The lowest nail is $(0,0)$, so it is the anchor; sorting the other seven by angle gives $(3,1)$ first, then $(1,1)$, $(2,2)$, $(3,3)$, $(4,4)$ on the shared $45°$ ray nearest first, then $(1,2)$, then $(0,3)$.",
      "Now push $(0,0)$ and $(3,1)$, then push $(1,1)$: the turn $(0,0) \\to (3,1) \\to (1,1)$ gives orient $+2$, a left turn, so $(1,1)$ stays for the moment.",
      "So when $(2,2)$ arrives the turn $(3,1) \\to (1,1) \\to (2,2)$ gives orient $-2$, a right turn, and $(1,1)$ pops; the same kind of right turn pops $(2,2)$ and then $(3,3)$, leaving $(0,0)$, $(3,1)$ and $(4,4)$ on the stack.",
      "Now $(1,2)$ pushes, because the turn $(3,1) \\to (4,4) \\to (1,2)$ gives $+7$, but when $(0,3)$ arrives the turn $(4,4) \\to (1,2) \\to (0,3)$ gives $-5$, so $(1,2)$ pops and $(0,3)$ pushes.",
      "Hence the stack reads $[(0,0), (3,1), (4,4), (0,3)]$, and these four nails are the hull.",
    ],
    answer: 'hull = [(0,0), (3,1), (4,4), (0,3)]; the nails popped along the way were (1,1), (2,2), (3,3) and (1,2)',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: "Graham's scan is correct and costs O(n log n)",
    text: "When the walk ends, the stack holds exactly the hull vertices in counterclockwise order. Why can you trust it? Every nail that pops makes a right turn, so it lies inside the triangle of its neighbours, and no such nail can be a hull corner. Every nail that remains keeps making left turns, so the path never caves in and must be the band. The sort costs $O(n \\log n)$, and the walk costs $O(n)$ because each nail is pushed once and popped at most once.",
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The people behind the band and the curtain',
    text: "Ronald L. Graham published his scan in 1972, in the journal Information Processing Letters. R. A. Jarvis published his gift-wrapping march, a different hull algorithm, in 1973, in the same journal. The sweep-line technique for segment intersections is due to Michael Shamos and Dan Hoey, whose paper appeared in 1976 at the Symposium on Foundations of Computer Science. Each idea is a few pages long. Each still runs inside every geometry library today.",
  },
  {
    kind: 'heading',
    text: 'Measuring The Band: The Shoelace',
  },
  {
    kind: 'para',
    text: "How much corkboard does the band enclose? A child would count squares. A cleaner way is to walk around the shape and multiply across, the way you lace a shoe. For every edge, take the $x$ of the starting corner and the $y$ of the ending corner, then subtract the other pairing. Add everything up, drop the minus sign if there is one, and halve. That is the shoelace formula.",
  },
  {
    kind: 'equation',
    latex: '\\operatorname{area}(P) = \\tfrac{1}{2} \\left| \\sum_{i} \\left( x_i y_{i+1} - x_{i+1} y_i \\right) \\right|',
    note: 'The vertices are taken in order around the polygon, and the last index wraps back to the first vertex. The formula works for any simple polygon, convex or not.',
  },
  {
    kind: 'derivation',
    title: 'The area inside the band',
    statement: 'Measure the area enclosed by the hull $[(0,0),(3,1),(4,4),(0,3)]$ with the shoelace formula.',
    steps: [
      {
        label: 'Walk the edges and cross-multiply',
        explanation: 'Now take each edge in order and compute $x_i y_{i+1} - x_{i+1} y_i$. The four terms are $0 \\cdot 1 - 3 \\cdot 0 = 0$, then $3 \\cdot 4 - 4 \\cdot 1 = 8$, then $4 \\cdot 3 - 0 \\cdot 4 = 12$, then $0 \\cdot 0 - 0 \\cdot 3 = 0$.',
      },
      {
        label: 'Add the terms',
        explanation: 'So the signed sum is $0 + 8 + 12 + 0 = 20$.',
      },
      {
        label: 'Halve the sum',
        explanation: 'Hence the area is $|20| / 2 = 10$. The band encloses ten unit squares of corkboard.',
      },
    ],
    result: 'the hull [(0,0), (3,1), (4,4), (0,3)] encloses area 10',
  },
  {
    kind: 'figure',
    caption: 'The shoelace ledger. Each blue arrow walks one edge of the hull in counterclockwise order, and the chip beside it is that edge\'s cross-multiplied term: 0, 8, 12 and 0. The terms sum to 20, and half of that is the area, 10.',
    svg: geo5aFigShoelace(),
  },
  {
    kind: 'para',
    text: "Notice what the shoelace did not need. No triangles were cut out. No heights were measured. The same walk that found the hull now measures it, with one multiplication per corner. If you ever forget the formula, draw the arrows again: $x$ of this corner times $y$ of the next, minus the other way round.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Three tools, one habit',
    text: "Look back at what you now own. The cross product tells left from right. Four cross products tell whether two sticks cross. A stack that pops on right turns finds the band. A walk with cross-multiplication measures it. Every tool leans on the same tiny multiplication, so if you can compute orient by hand, you can do all of this by hand.",
  },
]
}

let blocks05b: Block[]
{ // seat 05 part b (CS RUN 79 swarm)

/**
 * Seat 9.5 part B — "Geometric Algorithms: Convex Hull, Sweep Line, Cross Products".
 * More theory: ray casting ((2,1) inside, (5,5) outside), the sweep line on the three
 * sticks (crossing pairs (0,1) and (0,2); the endpoint touch (1,2) honestly not
 * counted), the closest pair 1.0 = (1,1)-(1,2) and its strip, the quiz with the
 * pinned key [0,3,0,4,1], and the formula cards. SVG builders are module-private
 * with the geo5b prefix. Palette: the sanctioned CS palette only.
 */

const geo5bC = {
  ink: '#1e293b', slate: '#334155', mid: '#64748b', soft: '#94a3b8', hair: '#e2e8f0', white: '#ffffff',
  blue: '#2563eb', green: '#059669', violet: '#7c3aed', red: '#dc2626',
  greenBg: '#dcfce7', greenInk: '#047857', greyBg: '#cbd5e1', redBg: '#fee2e2', blueBg: '#dbeafe', sand: '#fef9c3',
}
const geo5bFont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const geo5bR = (n: number) => Math.round(n * 100) / 100

const geo5bText = (x: number, y: number, s: string, size = 12, color: string = geo5bC.ink, anchor: 'middle' | 'start' | 'end' = 'middle', weight = '600') =>
  `<text x="${geo5bR(x)}" y="${geo5bR(y)}" font-family="${geo5bFont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo5bLine = (x1: number, y1: number, x2: number, y2: number, color: string = geo5bC.slate, w = 2, dash?: string) =>
  `<line x1="${geo5bR(x1)}" y1="${geo5bR(y1)}" x2="${geo5bR(x2)}" y2="${geo5bR(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo5bRect = (x: number, y: number, w: number, h: number, fill: string = geo5bC.white, stroke: string = geo5bC.hair, sw = 1, rad = 0) =>
  `<rect x="${geo5bR(x)}" y="${geo5bR(y)}" width="${geo5bR(w)}" height="${geo5bR(h)}" rx="${geo5bR(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const geo5bDot = (x: number, y: number, color: string, r = 5) =>
  `<circle cx="${geo5bR(x)}" cy="${geo5bR(y)}" r="${r}" fill="${color}"/>`

const geo5bRing = (x: number, y: number, color: string, r = 7, w = 2.4) =>
  `<circle cx="${geo5bR(x)}" cy="${geo5bR(y)}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"/>`

const geo5bPoly = (pts: [number, number][], fill: string, stroke: string, w: number) =>
  `<polygon points="${pts.map((p) => `${geo5bR(p[0])},${geo5bR(p[1])}`).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`

const geo5bArrow = (x1: number, y1: number, x2: number, y2: number, color: string = geo5bC.slate, w = 2, dash?: string): string => {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const bx = x2 - ux * 9
  const by = y2 - uy * 9
  const px = -uy * 4.5
  const py = ux * 4.5
  return geo5bLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${geo5bR(x2)},${geo5bR(y2)} ${geo5bR(bx + px)},${geo5bR(by + py)} ${geo5bR(bx - px)},${geo5bR(by - py)}" fill="${color}"/>`
}

/** A chip whose width is computed from its label. */
const geo5bChip = (cx: number, cy: number, label: string, bg: string, ink: string, size = 11.5, weight = '600'): string => {
  const w = label.length * size * 0.62 + 18
  const h = size + 11
  return geo5bRect(cx - w / 2, cy - h / 2, w, h, bg, bg, 1, h / 2) + geo5bText(cx, cy + size * 0.36, label, size, ink, 'middle', weight)
}

const geo5bSvg = (w: number, h: number, label: string, body: string) =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

/** Body figure: ray casting. The ray from (2,1) crosses once (inside); the ray from (5,5) never crosses (outside). */
const geo5bFigRayCast = (): string => {
  const C = geo5bC
  const W = 620
  const H = 524
  const X = (x: number) => 70 + x * 84
  const Y = (y: number) => 450 - y * 76
  let b = geo5bRect(0, 0, W, H, C.white, C.hair, 1, 10)
  b += geo5bText(W / 2, 28, 'Cast a ray and count the fence', 15, C.ink, 'middle', '700')
  b += geo5bText(W / 2, 48, 'an odd number of crossings means inside; an even number means outside', 11.5, C.mid)
  for (let i = 0; i <= 5; i++) {
    b += geo5bLine(X(i), Y(5), X(i), Y(0), C.hair, 1)
    b += geo5bLine(X(0), Y(i), X(5), Y(i), C.hair, 1)
  }
  const hull: [number, number][] = [[0, 0], [3, 1], [4, 4], [0, 3]]
  b += geo5bPoly(hull.map((p) => [X(p[0]), Y(p[1])] as [number, number]), C.blueBg, C.blue, 3)
  // the inside point (2,1) and its ray, which happens to pass through the vertex (3,1)
  b += geo5bArrow(X(2), Y(1), 600, Y(1), C.green, 2.5)
  b += geo5bRing(X(3), Y(1), C.green, 9, 3)
  b += geo5bDot(X(2), Y(1), C.green, 6)
  b += geo5bText(X(2) - 14, Y(1) + 4, '(2,1)', 11.5, C.greenInk, 'end', '700')
  b += geo5bChip(X(3) - 38, Y(1) - 34, '1 crossing', C.greenBg, C.greenInk)
  b += geo5bChip(556, Y(1) - 24, 'inside', C.greenBg, C.greenInk)
  // the outside point (5,5) and its ray, which crosses nothing
  b += geo5bArrow(X(5), Y(5), 600, Y(5), C.red, 2.5, '6 4')
  b += geo5bDot(X(5), Y(5), C.red, 6)
  b += geo5bText(X(5) + 14, Y(5) + 20, '(5,5)', 11.5, C.red, 'start', '700')
  b += geo5bChip(545, Y(5) + 40, '0 crossings', C.redBg, C.red)
  // hull vertex labels
  b += geo5bText(X(0) + 4, Y(0) + 22, '(0,0)', 11.5, C.blue)
  b += geo5bText(X(4) - 14, Y(4) - 8, '(4,4)', 11.5, C.blue, 'end')
  b += geo5bText(X(0), Y(3) - 18, '(0,3)', 11.5, C.blue)
  b += geo5bText(X(3) + 22, Y(1) + 26, '(3,1)', 11.5, C.blue, 'start')
  b += geo5bDot(60, 486, C.green, 6) + geo5bText(74, 490, 'green ray: odd crossings, inside', 11.5, C.ink, 'start')
  b += geo5bDot(312, 486, C.red, 6) + geo5bText(326, 490, 'red ray: even crossings, outside', 11.5, C.ink, 'start')
  b += geo5bText(W / 2, 512, 'the green ray passes exactly through the vertex (3,1): the half-open rule counts it once', 11, C.mid)
  return geo5bSvg(W, H, 'The hull quadrilateral (0,0), (3,1), (4,4), (0,3) with a green ray from (2,1) crossing its boundary once at the vertex (3,1), and a red dashed ray from (5,5) crossing nothing', b)
}

/** Body figure: the sweep-line curtain at x = 2 on the three sticks, with two crossings and one touch. */
const geo5bFigSweep = (): string => {
  const C = geo5bC
  const W = 640
  const H = 486
  const X = (x: number) => 100 + x * 105
  const Y = (y: number) => 420 - y * 90
  let b = geo5bRect(0, 0, W, H, C.white, C.hair, 1, 10)
  b += geo5bText(W / 2, 26, 'The curtain stops only at events', 15, C.ink, 'middle', '700')
  b += geo5bText(W / 2, 44, 'three sticks: two proper crossings, one endpoint touch that is not counted', 11.5, C.mid)
  // the curtain
  b += geo5bRect(X(2) - 10, 66, 20, 370, C.blueBg, C.blueBg, 1, 0)
  b += geo5bLine(X(2), 66, X(2), 436, C.blue, 1.6, '5 4')
  b += geo5bArrow(270, 58, 350, 58, C.blue, 2)
  b += geo5bText(362, 62, 'the curtain', 11.5, C.blue, 'start')
  // the sticks
  b += geo5bLine(X(0), Y(0), X(4), Y(4), C.blue, 3)
  b += geo5bLine(X(0), Y(4), X(4), Y(0), C.blue, 3)
  b += geo5bLine(X(1), Y(0), X(1), Y(3), C.violet, 3.5)
  b += geo5bText(X(4) + 15, Y(4) + 4, 's0', 12.5, C.blue, 'start', '700')
  b += geo5bText(X(4) + 15, Y(0) + 14, 's1', 12.5, C.blue, 'start', '700')
  b += geo5bText(X(1) - 12, Y(0) - 10, 's2', 12.5, C.violet, 'end', '700')
  b += geo5bText(X(0) - 12, Y(4) + 4, 's1', 12.5, C.blue, 'end', '700')
  b += geo5bText(X(0) - 12, Y(0) - 8, 's0', 12.5, C.blue, 'end', '700')
  // endpoints
  for (const p of [[0, 0], [4, 4], [0, 4], [4, 0], [1, 0]]) b += geo5bDot(X(p[0]), Y(p[1]), C.slate, 4)
  // the two proper crossings
  b += geo5bDot(X(2), Y(2), C.blue, 6) + geo5bRing(X(2), Y(2), C.blue, 10, 2.2)
  b += geo5bText(X(2) + 18, Y(2) - 8, 'crossing (2,2): pair (0,1)', 11.5, C.blue, 'start', '700')
  b += geo5bDot(X(1), Y(1), C.blue, 6) + geo5bRing(X(1), Y(1), C.blue, 10, 2.2)
  b += geo5bText(X(1) + 18, Y(1) - 8, 'crossing (1,1): pair (0,2)', 11.5, C.blue, 'start', '700')
  // the endpoint touch
  b += geo5bRing(X(1), Y(3), C.red, 9, 3)
  b += geo5bText(X(1) - 16, Y(3) + 4, '(1,3)', 11.5, C.red, 'end', '700')
  b += geo5bText(X(1) + 18, Y(3) + 4, 'touch, not counted', 11.5, C.red, 'start', '700')
  // event ticks
  const ticks: [number, string][] = [[0, 'x = 0'], [1, 'x = 1'], [2, 'x = 2'], [4, 'x = 4']]
  for (const t of ticks) {
    b += geo5bLine(X(t[0]), 438, X(t[0]), 448, C.slate, 2)
    b += geo5bText(X(t[0]), 466, t[1], 11.5, C.slate)
  }
  return geo5bSvg(W, H, 'Three sticks s0 from (0,0) to (4,4), s1 from (0,4) to (4,0) and the upright s2 from (1,0) to (1,3), with a blue curtain at x = 2, two ringed crossings at (2,2) and (1,1), and a red ring at the endpoint touch (1,3)', b)
}

/** Body figure: the closest-pair strip of width two delta around the dividing line x = 1.5. */
const geo5bFigStrip = (): string => {
  const C = geo5bC
  const W = 620
  const H = 460
  const X = (x: number) => 80 + x * 92
  const Y = (y: number) => 410 - y * 82
  let b = geo5bRect(0, 0, W, H, C.white, C.hair, 1, 10)
  b += geo5bText(W / 2, 24, 'The strip where a closer pair must hide', 15, C.ink, 'middle', '700')
  b += geo5bText(W / 2, 44, 'width 2δ = 2.0 around the dividing line x = 1.5', 11.5, C.mid)
  for (let i = 0; i <= 4; i++) {
    b += geo5bLine(X(i), Y(4), X(i), Y(0), C.hair, 1)
    b += geo5bLine(X(0), Y(i), X(4), Y(i), C.hair, 1)
  }
  b += geo5bRect(X(0.5), 90, X(2.5) - X(0.5), 305, C.sand, C.sand, 1, 0)
  b += geo5bLine(X(1.5), 90, X(1.5), 395, C.violet, 1.8, '6 4')
  b += geo5bText(X(1.5), 80, 'midline x = 1.5', 11.5, C.violet)
  b += geo5bArrow(X(1.5), 306, X(2.5), 306, C.violet, 2)
  b += geo5bText((X(1.5) + X(2.5)) / 2, 296, 'δ = 1.0', 11.5, C.violet)
  b += geo5bText(X(0.5) + 50, 412, 'strip edge x = 0.5', 11, C.mid)
  b += geo5bText(X(2.5) + 50, 412, 'strip edge x = 2.5', 11, C.mid)
  const outside: [number, number][] = [[0, 0], [0, 3], [3, 1], [3, 3], [4, 4]]
  for (const p of outside) b += geo5bDot(X(p[0]), Y(p[1]), C.mid, 5)
  // the tie pair (1,2)-(2,2), drawn as a dashed green segment
  b += geo5bLine(X(1), Y(2), X(2), Y(2), C.green, 2, '5 4')
  b += geo5bText((X(1) + X(2)) / 2, Y(2) + 18, 'also 1.0', 11, C.greenInk)
  // the pinned closest pair (1,1)-(1,2)
  b += geo5bLine(X(1), Y(1), X(1), Y(2), C.green, 4)
  b += geo5bDot(X(1), Y(1), C.green, 5.5) + geo5bRing(X(1), Y(1), C.green, 9, 2.2)
  b += geo5bDot(X(1), Y(2), C.green, 5.5) + geo5bRing(X(1), Y(2), C.green, 9, 2.2)
  b += geo5bDot(X(2), Y(2), C.green, 5.5) + geo5bRing(X(2), Y(2), C.green, 9, 2.2)
  b += geo5bChip(X(1), (Y(1) + Y(2)) / 2, '1.0', C.greenBg, C.greenInk)
  b += geo5bText(X(1), Y(1) + 24, '(1,1)', 11.5, C.greenInk, 'middle', '700')
  b += geo5bText(X(1) - 14, Y(2) - 10, '(1,2)', 11.5, C.greenInk, 'end', '700')
  b += geo5bText(X(2) + 14, Y(2) - 10, '(2,2)', 11.5, C.greenInk, 'start', '700')
  b += geo5bText(X(0), Y(0) + 24, '(0,0)', 11.5, C.mid)
  b += geo5bText(X(0), Y(3) - 16, '(0,3)', 11.5, C.mid)
  b += geo5bText(X(3), Y(1) + 24, '(3,1)', 11.5, C.mid)
  b += geo5bText(X(3), Y(3) - 16, '(3,3)', 11.5, C.mid)
  b += geo5bText(X(4), Y(4) - 16, '(4,4)', 11.5, C.mid)
  return geo5bSvg(W, H, 'The eight witness points with a yellow strip from x = 0.5 to x = 2.5 around the dashed midline x = 1.5; only (1,1), (1,2) and (2,2) lie inside, and the pair (1,1)-(1,2) is highlighted at distance 1.0', b)
}

blocks05b = [
  {
    kind: 'heading',
    text: 'Is The Point Inside? Cast A Ray',
  },
  {
    kind: 'para',
    text: "Here is a treasure map. Draw the fence of a fort on it. Now mark a spot on the map. Is the spot inside the fort or outside? A child's trick answers this every time. Stand on the spot and walk in a straight line to the edge of the map. Count how many times you climb over the fence. One climb, three climbs, five climbs: you started inside. Two, four, or none: you started outside. Odd means inside. Even means outside.",
  },
  {
    kind: 'para',
    text: "The straight walk is called a ray, like a sunbeam. The trick is called ray casting, because you cast the ray out like a fishing line and feel what it hits. For a polygon, the ray crosses an edge in two cases only. The edge must reach across the ray's height. And the crossing must land in front of you, not behind you. Each edge gets one small check.",
  },
  {
    kind: 'algorithm',
    title: 'Ray casting for one point',
    lines: [
      { code: 'count ← 0', note: 'we will count fence crossings' },
      { code: 'for each edge (a, b) of the polygon, taken in order:', note: 'every piece of fence gets one look' },
      { code: '    if (a.y > p.y) and (b.y > p.y) give different answers:', note: 'the edge straddles the height of the ray; the strict "greater than" is the half-open rule' },
      { code: '        x-cross ← a.x + (p.y − a.y) · (b.x − a.x) / (b.y − a.y)', note: "where the edge meets the ray's height" },
      { code: '        if x-cross > p.x: count ← count + 1', note: 'only a crossing in front of the point counts' },
      { code: 'return (count is odd)', note: 'odd means inside, even means outside' },
    ],
    note: 'Cost: one pass over the edges, so O(n) for a polygon with n vertices. No sorting is needed.',
  },
  {
    kind: 'para',
    text: "One trap deserves its own story. What if the ray passes exactly through a corner of the fence? The corner belongs to two edges. Count both and you get two crossings, which cancel out and tell a lie. The fix is the half-open rule. Let each edge own only its lower end. Then a corner on the ray is counted exactly once, by the edge that climbs away from it. Our own example hits this trap, so look at it closely.",
  },
  {
    kind: 'figure',
    caption: 'Ray casting on the hull [(0,0),(3,1),(4,4),(0,3)]. The green ray from (2,1) crosses the boundary once, at the vertex (3,1), so (2,1) is inside. The red ray from (5,5) crosses nothing at all, so (5,5) is outside. The half-open rule makes the vertex hit count once, not twice.',
    svg: geo5bFigRayCast(),
  },
  {
    kind: 'example',
    title: '(2,1) inside and (5,5) outside',
    steps: [
      "Sol. Cast a ray from $(2,1)$ straight to the right, along the line $y = 1$, and test each of the four edges of the hull $[(0,0),(3,1),(4,4),(0,3)]$.",
      "Now the edge $(0,0) \\to (3,1)$ ends exactly at the height $y = 1$ and does not straddle it under the half-open rule, while the edge $(3,1) \\to (4,4)$ climbs from $y = 1$ to $y = 4$ and does straddle it, crossing at $x = 3$, which is in front of $x = 2$.",
      "So the edge $(4,4) \\to (0,3)$ lies entirely above the ray, and the edge $(0,3) \\to (0,0)$ crosses the height at $x = 0$, which is behind the point; neither one counts.",
      "Now cast the ray from $(5,5)$ along the line $y = 5$: no edge of the hull reaches that high, so the count is $0$.",
      "Hence $(2,1)$ has one crossing and is inside, while $(5,5)$ has zero crossings and is outside.",
    ],
    answer: '(2,1) is inside, with 1 crossing; (5,5) is outside, with 0 crossings.',
  },
  {
    kind: 'table',
    caption: 'The ray from (2,1) toward the right, edge by edge. Exactly one crossing is counted, so the point is inside.',
    head: ['Edge of the hull', 'Straddles the height y = 1?', 'Crossing x', 'In front of x = 2?', 'Counted?'],
    rows: [
      ['(0,0) → (3,1)', 'No: it ends exactly at y = 1 (half-open rule)', '—', '—', 'No'],
      ['(3,1) → (4,4)', 'Yes: it climbs from y = 1 to y = 4', '3', 'Yes', 'Yes'],
      ['(4,4) → (0,3)', 'No: both ends are above y = 1', '—', '—', 'No'],
      ['(0,3) → (0,0)', 'Yes: it falls from y = 3 to y = 0', '0', 'No: it is behind', 'No'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Three ways to get the wrong count',
    text: "The first mistake is counting both edges at a corner that sits on the ray; the half-open rule exists to stop that. The second is counting a crossing behind the point instead of in front of it. The third is writing \"at or above\" instead of \"above\" in the straddle test, which makes the rule depend on where the polygon starts. Keep the strict test, and the answer is the same from every edge.",
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Simple polygon, inside, outside',
    text: "A polygon is said to be simple if its edges meet only at their endpoints, so its boundary never crosses itself. A point is said to be inside such a polygon if it is not on the boundary and every path from it to a point far away crosses the boundary an odd number of times. In five-year-old words: a simple fence has no knots in it. You are inside the fort if you must climb the fence an odd number of times to run away.",
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The parity rule for ray casting',
    text: "For a simple polygon, a ray from a point that avoids every vertex crosses the boundary as often as any other path to infinity does. So an odd count means inside and an even count means outside. With the half-open rule the same rule holds even when the ray passes through vertices, because each such vertex is counted exactly once. The ray from $(2,1)$ in our example is the proof in action: it hits the vertex $(3,1)$ and still counts one crossing.",
  },
  {
    kind: 'heading',
    text: 'The Sweep Line: Move A Curtain',
  },
  {
    kind: 'para',
    text: "Think of a long curtain hanging at the left edge of a window. Slide it slowly to the right. At any moment you see only the thin strip it is touching. Things to the left are finished. Things to the right have not happened yet. A sweep line is that curtain, standing upright and sliding across the plane. A sweep-line algorithm only ever looks at what the curtain is touching.",
  },
  {
    kind: 'para',
    text: "Two lists drive the curtain. The first is the event schedule: the x positions where something can change, sorted from left to right. The second is the status: the objects touching the curtain right now, kept in order from top to bottom. Between events nothing changes, so the algorithm sleeps. At each event it wakes up, fixes both lists, and tests only the neighbours that have just met.",
  },
  {
    kind: 'algorithm',
    title: 'Sweep line: does any pair of segments cross?',
    lines: [
      { code: 'events ← every left endpoint and right endpoint, sorted by x (left before right at equal x)', note: 'the to-do list of stops for the curtain' },
      { code: 'status ← an empty ordered list of segments, kept by their height at the curtain', note: 'who is touching the curtain now, top to bottom' },
      { code: 'for each event at position x, in order:', note: 'the curtain moves; nothing can happen between stops' },
      { code: '    insert every segment whose left endpoint is at x', note: 'a new stick enters the picture' },
      { code: '    test every pair that has just become adjacent in the status', note: 'a crossing pair is always adjacent just before it crosses, so neighbours are enough' },
      { code: '        if the pair crosses properly, record the crossing', note: 'for the decision question we may stop at the first one' },
      { code: '    remove every segment whose right endpoint is at x, then test the pair it leaves behind', note: 'two old neighbours meet for the first time' },
    ],
    note: 'Cost: O((n + k) log n) for n segments and k reported crossings, with a balanced tree holding the status. To decide whether any crossing exists, the sweep stops at the first one and runs in O(n log n).',
  },
  {
    kind: 'para',
    text: "Take three sticks and lay them on the corkboard. The stick s0 runs from $(0,0)$ to $(4,4)$. The stick s1 runs from $(0,4)$ to $(4,0)$. The stick s2 stands upright, from $(1,0)$ to $(1,3)$. The first two sticks make a big X. The third stands inside the left half of that X. We ask one question: which pairs of sticks cross?",
  },
  {
    kind: 'figure',
    caption: 'The sweep-line curtain at x = 2 sliding across three sticks. s0 from (0,0) to (4,4) and s1 from (0,4) to (4,0) cross properly at (2,2): pair (0,1). s0 and the upright s2 cross properly at (1,1): pair (0,2). s1 and s2 only touch at the endpoint (1,3) of s2, and that touch is not counted. The curtain stops only at the event positions 0, 1, 2 and 4.',
    svg: geo5bFigSweep(),
  },
  {
    kind: 'para',
    text: "Now walk the curtain across by hand. Its first stop is $x = 0$, where s0 and s1 both begin. They become neighbours, so the algorithm tests them at once. They cross properly at $(2,2)$, and the crossing is recorded as the pair $(0,1)$. The next stop is $x = 1$. The upright stick s2 begins and ends at the same x, so it touches the curtain only at this stop. While it is there, it is tested against both neighbours.",
  },
  {
    kind: 'para',
    text: "Against s0, the upright stick crosses properly at $(1,1)$, so the pair $(0,2)$ is recorded. Against s1, the two sticks meet only at the point $(1,3)$, which is the top endpoint of s2. The strict test refuses a shared endpoint, so the pair $(1,2)$ is honestly not counted. At $x = 2$ the curtain reaches the crossing of s0 and s1, and the two swap places in the status. At $x = 4$ both leave, and the curtain exits the picture.",
  },
  {
    kind: 'table',
    caption: 'The event schedule for the three sticks: four stops, two counted crossing pairs, and one honest non-crossing.',
    head: ['Stop', 'x', 'What the curtain meets', 'Neighbours tested', 'Result'],
    rows: [
      ['first', '0', 'left ends of s0 and s1', 's0 with s1', 'crossing at (2,2) found: pair (0,1) counted'],
      ['second', '1', 's2 enters and leaves, because it stands upright', 's1 with s2, then s2 with s0', 'touch at (1,3): pair (1,2) not counted; crossing at (1,1): pair (0,2) counted'],
      ['third', '2', 'the recorded crossing of s0 and s1', 's0 with s1, swapping places', 'no new pair'],
      ['fourth', '4', 'right ends of s0 and s1', 'none left behind', 'the curtain leaves the picture'],
    ],
  },
  {
    kind: 'example',
    title: 'Count the crossings of the three sticks',
    steps: [
      "Sol. List the three pairs of sticks, (0,1), (0,2) and (1,2), and give each one the strict crossing test, which needs four orientation values per pair.",
      "Now s0 with s1: the ends of s1 give $-16$ and $16$ against the line of s0, and the ends of s0 give $16$ and $-16$ against the line of s1, so both products are negative and the pair (0,1) crosses properly at $(2,2)$.",
      "So s0 with s2: the ends of s2 give $3$ and $-9$ against the line of s0, and the ends of s0 give $-4$ and $8$ against the line of s2, so the pair (0,2) crosses properly at $(1,1)$.",
      "Now s1 with s2: the ends of s2 give $3$ and $-9$ against the line of s1, but the ends of s1 give $-12$ and $0$ against the line of s2, so one product is $0$ and the strict test fails; the sticks meet only at the endpoint $(1,3)$ of s2.",
      "Hence the counted crossing pairs are (0,1) and (0,2), and the endpoint touch (1,2) is honestly not counted.",
    ],
    answer: 'crossing pairs (0,1) and (0,2); the endpoint touch (1,2) is not counted',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The honest touch',
    text: "We could have counted the touch. A convention that accepts shared endpoints would report three intersecting pairs instead of two. Neither convention is wrong, but a lesson must pick one and say so out loud. We count proper crossings only, because that is what the strict sign test computes and what the sweep is normally asked to report. So the register for this witness reads: crossing pairs (0,1) and (0,2); the endpoint touch (1,2) honestly not counted.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Sticks that stand upright',
    text: "A stick that stands upright lives at a single x. The moving curtain touches it only at its own event, so it enters and leaves the status at the very same stop. Two habits keep you safe. Always insert new sticks before removing old ones at the same x. And test an upright stick against both of its neighbours while it is there. Forget the second habit and you lose the crossing $(1,1)$ between s0 and s2.",
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'Why testing neighbours is enough',
    text: "If two segments cross properly, then just before their crossing point they are adjacent in the status. So testing only newly adjacent pairs finds every proper crossing. The idea of the proof is simple. If a third segment sat between them at that moment, it would have to cross one of the two first, and that earlier crossing would already have changed the order. The sweep costs $O((n + k) \\log n)$ for $n$ segments and $k$ crossings, or $O(n \\log n)$ to find just the first crossing.",
  },
  {
    kind: 'heading',
    text: 'The Closest Pair: The Strip Of Width Two Delta',
  },
  {
    kind: 'para',
    text: "One last question, borrowed from an earlier chapter. Of all the nails, which two lie closest together? The plain way compares every pair. Eight nails give $28$ pairs. A thousand nails give about half a million pairs. Chapter 3 showed a faster way, called divide and conquer, which runs in $O(n \\log n)$. Its secret is a thin strip. We can now draw that strip on our own eight nails.",
  },
  {
    kind: 'para',
    text: "Split the nails by x into a left half and a right half. Find the closest pair on each side. Let the smaller of the two distances be $\\delta$, the Greek letter delta. Any closer pair that straddles the split must have both nails within $\\delta$ of the dividing line. So both nails lie in a strip of width $2\\delta$. Sort the strip's nails by y and compare each one with only its next few neighbours. The strip is so thin that a constant number of comparisons per nail is enough.",
  },
  {
    kind: 'figure',
    caption: 'The strip for the eight-nail witness. The left half gives the distance 1.0 and the right half gives about 1.41, so δ = 1.0. The strip of width 2δ = 2.0 runs from x = 0.5 to x = 2.5 around the midline x = 1.5, and it holds only three nails: (1,1), (1,2) and (2,2). The pair (1,1)-(1,2) is pinned at distance 1.0; the pair (1,2)-(2,2) ties at the same distance.',
    svg: geo5bFigStrip(),
  },
  {
    kind: 'example',
    title: 'The closest pair on the eight-nail witness',
    steps: [
      "Sol. Sort the eight nails by x: the left half is $(0,0)$, $(0,3)$, $(1,1)$, $(1,2)$ and the right half is $(2,2)$, $(3,1)$, $(3,3)$, $(4,4)$.",
      "Now the left half holds the pair $(1,1)$ and $(1,2)$ at distance $1.0$, while the closest pairs of the right half, such as $(2,2)$ and $(3,3)$, sit at distance $\\sqrt{2}$, about $1.41$; so $\\delta = 1.0$.",
      "So the strip around the dividing line $x = 1.5$ is $2\\delta = 2.0$ wide, from $x = 0.5$ to $x = 2.5$, and it holds only three nails: $(1,1)$, $(1,2)$ and $(2,2)$.",
      "Now sort those three by y and compare neighbours: $(1,1)$ with $(1,2)$ gives $1.0$, and $(1,2)$ with $(2,2)$ also gives $1.0$; nothing beats $\\delta$, so the closest distance stays $1.0$.",
      "Hence the closest pair 1.0 = (1,1)-(1,2), the pinned pair; the pair $(1,2)$ and $(2,2)$ ties at the same distance.",
    ],
    answer: 'closest pair distance 1.0 = (1,1)-(1,2); (1,2)-(2,2) ties at 1.0',
  },
  {
    kind: 'table',
    caption: 'Distances from (1,2) to every other nail of the witness. Only two neighbours lie in the strip, and both sit at the minimum distance 1.0.',
    head: ['Other nail', 'Distance', 'Inside the strip?', 'Compared with (1,2) in y-order?'],
    rows: [
      ['(0,3)', '√2, about 1.41', 'No: x = 0', 'No'],
      ['(1,1)', '1.0', 'Yes', 'Yes: the pinned pair (1,1)-(1,2)'],
      ['(2,2)', '1.0', 'Yes', 'Yes: the tied pair (1,2)-(2,2)'],
      ['(4,4)', '√13, about 3.61', 'No: x = 4', 'No'],
      ['(0,0)', '√5, about 2.24', 'No: x = 0', 'No'],
      ['(3,1)', '√5, about 2.24', 'No: x = 3', 'No'],
      ['(3,3)', '√5, about 2.24', 'No: x = 3', 'No'],
    ],
  },
  {
    kind: 'para',
    text: "This is exactly the divide-and-conquer closest pair from chapter 3. That chapter drew the strip in the abstract. Here it is drawn on real nails, and you can check every distance by hand. The lesson to carry across chapters is this: a geometric algorithm often wins by refusing to look at most of its input. The band skips the nails inside it. The curtain ignores everything between events. The strip ignores everything far from the line.",
  },
  {
    kind: 'para',
    text: "So keep the sweep-line idea in one short sentence: move a curtain and only look at what it touches. Every tool in this lesson is a version of that sentence. The cross product refuses to measure angles. The scan refuses to keep dented corners. The ray refuses to count anything behind it. Less looking, more finding.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'How this lesson shows up in examinations',
    text: "In GATE-style papers these topics appear as small numericals and as multiple-choice questions on running time. Expect to compute a cross product and name the turn, to run a scan on six to eight points and list the hull, to apply the shoelace to a small polygon, or to count the crossings of two or three segments. Typical multiple-choice items ask for the cost of Graham's scan, $O(n \\log n)$, of Jarvis's march, $O(nh)$ with $h$ hull vertices, or of the sweep for any-pair intersection, $O(n \\log n)$. These are patterns in the style of GATE, not questions from a real past paper, and no past question is reproduced here.",
  },
  {
    kind: 'quiz',
    title: 'Check yourself: five quick questions',
    items: [
      {
        q: 'What is the value of orient((0,0),(2,0),(1,2)), and what does it say about the walk from (0,0) through (2,0) to (1,2)?',
        options: ['+4, a left turn at (2,0)', '−4, a right turn at (2,0)', '0, so the three points are collinear', '+4, a right turn at (2,0)', '−4, so the points are collinear'],
        answer: 0,
        explain: 'The formula gives (2 − 0)·(2 − 0) − (1 − 0)·(0 − 0) = 4 − 0 = +4, and a positive value means the third point lies left of the walk. The value −4 belongs to the reversed triple, 0 belongs to three collinear points, and a positive value never signals a right turn.',
      },
      {
        q: "Graham's scan runs on the eight nails (0,3), (1,1), (2,2), (4,4), (0,0), (1,2), (3,1), (3,3). Which stack survives as the hull?",
        options: ['[(0,0), (1,1), (2,2), (3,3)]', '[(0,0), (0,3), (4,4), (3,1)]', '[(0,0), (3,1), (1,2), (0,3)]', '[(0,0), (3,1), (4,4), (0,3)]', '[(0,0), (3,1), (3,3), (4,4), (0,3)]'],
        answer: 3,
        explain: 'The scan pops (1,1), (2,2), (3,3) and (1,2) on right turns, so the stack ends as [(0,0), (3,1), (4,4), (0,3)]. The first option keeps inside nails, the second visits corners clockwise, the third keeps (1,2), which pops, and the fifth keeps (3,3), which also pops.',
      },
      {
        q: 'A ray from (2,1) travels to the right across the hull [(0,0),(3,1),(4,4),(0,3)]. How many boundary crossings are counted, and what is the verdict?',
        options: ['1 crossing, so (2,1) is inside', '2 crossings, so (2,1) is inside', '0 crossings, so (2,1) is outside', '1 crossing, so (2,1) is outside', '3 crossings, so (2,1) is inside'],
        answer: 0,
        explain: 'Only the edge from (3,1) to (4,4) straddles the height y = 1 in front of x = 2, so the count is 1 and odd means inside. Two crossings would double-count the vertex hit, zero crossings belongs to a point like (5,5), and a single crossing never means outside.',
      },
      {
        q: 'The sweep line crosses the sticks s0 from (0,0) to (4,4), s1 from (0,4) to (4,0) and s2 from (1,0) to (1,3). Which pairs are counted as proper crossings?',
        options: ['(1,2) only', '(0,1) only', '(0,1) and (1,2)', '(0,2) only', '(0,1) and (0,2)'],
        answer: 4,
        explain: 's0 crosses s1 properly at (2,2) and s0 crosses s2 properly at (1,1), so both pairs (0,1) and (0,2) count. The pair (1,2) only touches at the endpoint (1,3) of s2 and is honestly not counted, which rules out every option that includes it or omits a true crossing.',
      },
      {
        q: 'On the eight-nail witness, the closest pair of nails lies at distance 1.0. Which pair is pinned as the answer?',
        options: ['(2,2) and (3,3)', '(1,1) and (1,2)', '(0,0) and (1,1)', '(3,1) and (3,3)', '(1,2) and (4,4)'],
        answer: 1,
        explain: 'The nails (1,1) and (1,2) sit one unit apart, the smallest distance in the set, so the pinned pair is (1,1)-(1,2). The pair (2,2)-(3,3) lies at about 1.41, (0,0)-(1,1) also at about 1.41, (3,1)-(3,3) at 2, and (1,2)-(4,4) at about 3.61.',
      },
    ],
  },
  {
    kind: 'formula',
    name: 'Orientation (cross product)',
    latex: '\\operatorname{orient}(p_0, p_1, p_2) = (x_1 - x_0)(y_2 - y_0) - (x_2 - x_0)(y_1 - y_0)',
    note: 'The sign names the turn: positive is left, negative is right, zero is collinear. Witness: orient((0,0),(2,0),(1,2)) = +4.',
  },
  {
    kind: 'formula',
    name: 'Proper crossing of two segments',
    latex: '\\operatorname{orient}(c,d,a) \\cdot \\operatorname{orient}(c,d,b) < 0 \\text{ and } \\operatorname{orient}(a,b,c) \\cdot \\operatorname{orient}(a,b,d) < 0',
    note: 'Strict signs on both lines. A shared endpoint makes one product 0, so a touch is not a crossing.',
  },
  {
    kind: 'formula',
    name: 'Shoelace area',
    latex: 'A = \\tfrac{1}{2} \\left| \\sum_{i} \\left( x_i y_{i+1} - x_{i+1} y_i \\right) \\right|',
    note: 'Walk the polygon in order, vertex by vertex. The hull [(0,0),(3,1),(4,4),(0,3)] gives 20 / 2 = 10.',
  },
  {
    kind: 'formula',
    name: 'Ray casting parity',
    latex: '\\text{inside} \\iff \\text{the number of crossings in front of the point is odd}',
    note: 'Count an edge only if it straddles the height of the ray and crosses in front of the point; use the half-open rule at vertices.',
  },
  {
    kind: 'formula',
    name: "Graham's scan cost",
    latex: 'T(n) = O(n \\log n) + O(n) = O(n \\log n)',
    note: 'The angle sort dominates. Each nail is pushed once and popped at most once during the walk.',
  },
  {
    kind: 'formula',
    name: 'Sweep-line cost',
    latex: 'O\\big((n + k) \\log n\\big)',
    note: 'With n segments and k reported crossings, using a balanced tree for the status. To decide whether any crossing exists, the sweep stops at the first one in O(n log n).',
  },
  {
    kind: 'formula',
    name: 'Closest-pair strip',
    latex: '\\delta = \\min(\\delta_L, \\delta_R), \\qquad \\text{strip width} = 2\\delta',
    note: 'Only points within δ of the dividing line can hold a closer pair. Witness: δ = 1.0, so the strip runs from x = 0.5 to x = 2.5.',
  },
]
}

let blocks05c: Block[]
{ // seat 05 part c (CS RUN 79 swarm)

/**
 * Seat 9.5 part C — "Geometric Algorithms: Convex Hull, Sweep Line, Cross Products".
 * The exercises block: L1, L2 and L3 with four questions each, every solution a short
 * Sol./Now,/So,/Hence chain, plus three solution figures (the Graham scan pop walk,
 * the strict crossing test, and the turn test at the four hull corners). All numbers
 * come from the pinned registers. SVG builders are module-private (geo5c prefix).
 * Palette: the sanctioned CS palette only.
 */

const geo5cC = {
  ink: '#1e293b', slate: '#334155', mid: '#64748b', soft: '#94a3b8', hair: '#e2e8f0', white: '#ffffff',
  blue: '#2563eb', green: '#059669', violet: '#7c3aed', red: '#dc2626',
  greenBg: '#dcfce7', greenInk: '#047857', greyBg: '#cbd5e1', redBg: '#fee2e2', blueBg: '#dbeafe', sand: '#fef9c3',
}
const geo5cFont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const geo5cR = (n: number) => Math.round(n * 100) / 100

const geo5cText = (x: number, y: number, s: string, size = 12, color: string = geo5cC.ink, anchor: 'middle' | 'start' | 'end' = 'middle', weight = '600') =>
  `<text x="${geo5cR(x)}" y="${geo5cR(y)}" font-family="${geo5cFont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo5cLine = (x1: number, y1: number, x2: number, y2: number, color: string = geo5cC.slate, w = 2, dash?: string) =>
  `<line x1="${geo5cR(x1)}" y1="${geo5cR(y1)}" x2="${geo5cR(x2)}" y2="${geo5cR(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo5cRect = (x: number, y: number, w: number, h: number, fill: string = geo5cC.white, stroke: string = geo5cC.hair, sw = 1, rad = 0) =>
  `<rect x="${geo5cR(x)}" y="${geo5cR(y)}" width="${geo5cR(w)}" height="${geo5cR(h)}" rx="${geo5cR(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const geo5cDot = (x: number, y: number, color: string, r = 5) =>
  `<circle cx="${geo5cR(x)}" cy="${geo5cR(y)}" r="${r}" fill="${color}"/>`

const geo5cRing = (x: number, y: number, color: string, r = 7, w = 2.4) =>
  `<circle cx="${geo5cR(x)}" cy="${geo5cR(y)}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"/>`

/** A red cross marking a popped nail. */
const geo5cCross = (x: number, y: number, color: string = geo5cC.red, s = 7, w = 2.6): string =>
  geo5cLine(x - s, y - s, x + s, y + s, color, w) + geo5cLine(x - s, y + s, x + s, y - s, color, w)

const geo5cPath = (pts: [number, number][], color: string, w = 2, dash?: string) =>
  `<polyline points="${pts.map((p) => `${geo5cR(p[0])},${geo5cR(p[1])}`).join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo5cPoly = (pts: [number, number][], fill: string, stroke: string, w: number) =>
  `<polygon points="${pts.map((p) => `${geo5cR(p[0])},${geo5cR(p[1])}`).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`

/** A chip whose width is computed from its label. */
const geo5cChip = (cx: number, cy: number, label: string, bg: string, ink: string, size = 11.5, weight = '700'): string => {
  const w = label.length * size * 0.62 + 18
  const h = size + 11
  return geo5cRect(cx - w / 2, cy - h / 2, w, h, bg, bg, 1, h / 2) + geo5cText(cx, cy + size * 0.36, label, size, ink, 'middle', weight)
}

const geo5cSvg = (w: number, h: number, label: string, body: string) =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

type Pt = [number, number]
const X5 = (x: number) => 92 + x * 98
const Y5 = (y: number) => 436 - y * 82
const S5 = (p: Pt): Pt => [X5(p[0]), Y5(p[1])]

const geo5cFrame = (w: number, h: number, title: string, subtitle: string): string => {
  let b = geo5cRect(0, 0, w, h, geo5cC.white, geo5cC.hair, 1, 10)
  b += geo5cText(w / 2, 28, title, 15, geo5cC.ink, 'middle', '700')
  b += geo5cText(w / 2, 48, subtitle, 11, geo5cC.mid)
  for (let i = 0; i <= 4; i++) {
    b += geo5cLine(X5(i), Y5(4), X5(i), Y5(0), geo5cC.hair, 1)
    b += geo5cLine(X5(0), Y5(i), X5(4), Y5(i), geo5cC.hair, 1)
  }
  return b
}

/** Solution figure: the pop walk of Graham's scan — four dashed right turns and four red crosses. */
const geo5cFigPopWalk = (): string => {
  const C = geo5cC
  let b = geo5cFrame(560, 520, "The pops of the scan: four nails rejected", 'each dashed red path makes a right turn, so its middle nail leaves the stack')
  b += geo5cPoly([S5([0, 0]), S5([3, 1]), S5([4, 4]), S5([0, 3])], C.blueBg, C.blue, 3)
  const rejected: Pt[][] = [
    [S5([3, 1]), S5([1, 1]), S5([2, 2])],
    [S5([3, 1]), S5([2, 2]), S5([3, 3])],
    [S5([3, 1]), S5([3, 3]), S5([4, 4])],
    [S5([4, 4]), S5([1, 2]), S5([0, 3])],
  ]
  for (const r of rejected) b += geo5cPath(r, C.red, 2, '6 5')
  for (const p of [[1, 1], [2, 2], [3, 3], [1, 2]]) b += geo5cCross(X5(p[0]), Y5(p[1]), C.red)
  for (const p of [[0, 0], [3, 1], [4, 4], [0, 3]]) b += geo5cDot(X5(p[0]), Y5(p[1]), C.blue, 5.5)
  b += geo5cText(X5(0), Y5(0) + 20, '(0,0)', 11.5, C.blue)
  b += geo5cText(X5(3) - 4, Y5(1) + 24, '(3,1)', 11.5, C.blue)
  b += geo5cText(X5(4) - 14, Y5(4) - 8, '(4,4)', 11.5, C.blue, 'end')
  b += geo5cText(X5(0), Y5(3) - 18, '(0,3)', 11.5, C.blue)
  b += geo5cText(X5(1), Y5(1) + 24, '(1,1) popped', 11.5, C.red)
  b += geo5cText(X5(2) + 16, Y5(2) + 6, '(2,2) popped', 11.5, C.red, 'start')
  b += geo5cText(X5(3) + 16, Y5(3) + 4, '(3,3) popped', 11.5, C.red, 'start')
  b += geo5cText(X5(1) - 16, Y5(2) + 16, '(1,2) popped', 11.5, C.red, 'end')
  b += geo5cDot(96, 490, C.blue, 5.5) + geo5cText(110, 494, 'survivor: stays on the stack', 11.5, C.ink, 'start')
  b += geo5cCross(350, 490, C.red) + geo5cText(364, 494, 'popped: a right turn', 11.5, C.ink, 'start')
  return geo5cSvg(560, 520, 'The hull band in blue with four dashed red candidate paths that bend right, each through a nail marked with a red cross: (1,1), (2,2), (3,3) and (1,2) are popped; (0,0), (3,1), (4,4) and (0,3) survive', b)
}

/** Solution figure: the strict crossing test between the diagonal stick and the upright stick, value by value. */
const geo5cFigCrossTest = (): string => {
  const C = geo5cC
  const W = 620
  const H = 452
  const X = (x: number) => 80 + x * 115
  const Y = (y: number) => 402 - y * 80
  let b = geo5cRect(0, 0, W, H, C.white, C.hair, 1, 10)
  b += geo5cText(W / 2, 26, 'The strict crossing test, value by value', 15, C.ink, 'middle', '700')
  b += geo5cText(W / 2, 44, "the upright stick's ends give +3 and −9 against the diagonal stick's line", 11, C.mid)
  b += geo5cText(W / 2, 60, "the diagonal stick's ends give −4 and +8 against the upright stick's line", 11, C.mid)
  b += geo5cLine(X(0), Y(0), X(4), Y(4), C.blue, 3.5)
  b += geo5cLine(X(1), Y(0), X(1), Y(3), C.violet, 3.5)
  b += geo5cDot(X(1), Y(1), C.green, 7) + geo5cRing(X(1), Y(1), C.green, 11, 2.4)
  b += geo5cText(X(1) + 20, Y(1) - 10, 'crossing at (1,1)', 11.5, C.greenInk, 'start', '700')
  b += geo5cChip(154, Y(0) - 16, '+3', C.greenBg, C.greenInk)
  b += geo5cChip(154, Y(3) + 16, '−9', C.redBg, C.red)
  b += geo5cChip(50, Y(0) - 22, '−4', C.redBg, C.red)
  b += geo5cChip(566, Y(4) + 28, '+8', C.greenBg, C.greenInk)
  for (const p of [[0, 0], [4, 4], [1, 0], [1, 3]]) b += geo5cDot(X(p[0]), Y(p[1]), C.slate, 4.5)
  b += geo5cText(X(0) + 14, Y(0) + 22, '(0,0)', 11.5, C.ink, 'start')
  b += geo5cText(X(4) + 16, Y(4) + 4, '(4,4)', 11.5, C.ink, 'start')
  b += geo5cText(X(1), Y(0) + 24, '(1,0)', 11.5, C.ink)
  b += geo5cText(X(1) - 14, Y(3) + 4, '(1,3)', 11.5, C.ink, 'end')
  b += geo5cText(96, 112, 's0', 12.5, C.blue, 'start', '700')
  b += geo5cText(X(1) - 14, Y(2.5), 's2', 12.5, C.violet, 'end', '700')
  return geo5cSvg(W, H, 'The diagonal stick s0 from (0,0) to (4,4) and the upright stick s2 from (1,0) to (1,3) crossing at (1,1), with orientation badges plus three and minus nine beside the upright stick and minus four and plus eight beside the diagonal stick', b)
}

/** The filled wedge at a corner of a polygon, opening toward the polygon's interior. */
const geo5cWedge = (b: Pt, a: Pt, c: Pt, cx: number, cy: number, color: string, r = 22): string => {
  const ul = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1
  const vl = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1
  const p1: Pt = [b[0] + ((a[0] - b[0]) / ul) * r, b[1] + ((a[1] - b[1]) / ul) * r]
  const p2: Pt = [b[0] + ((c[0] - b[0]) / vl) * r, b[1] + ((c[1] - b[1]) / vl) * r]
  const a1 = Math.atan2(p1[1] - b[1], p1[0] - b[0])
  const a2 = Math.atan2(p2[1] - b[1], p2[0] - b[0])
  const cw = ((a2 - a1) + Math.PI * 4) % (Math.PI * 2)
  const midA = a1 + cw / 2
  const mx = b[0] + Math.cos(midA) * r
  const my = b[1] + Math.sin(midA) * r
  const dist = (px: number, py: number) => Math.hypot(px - cx, py - cy)
  const towardInterior = dist(mx, my) < dist(b[0], b[1])
  const sweep = towardInterior ? 1 : 0
  const large = towardInterior ? (cw > Math.PI ? 1 : 0) : (Math.PI * 2 - cw > Math.PI ? 1 : 0)
  return `<path d="M ${geo5cR(b[0])} ${geo5cR(b[1])} L ${geo5cR(p1[0])} ${geo5cR(p1[1])} A ${r} ${r} 0 ${large} ${sweep} ${geo5cR(p2[0])} ${geo5cR(p2[1])} Z" fill="${color}" stroke="none"/>`
}

/** Solution figure: the turn test at all four corners of the hull, every wedge a left turn. */
const geo5cFigCorners = (): string => {
  const C = geo5cC
  let b = geo5cFrame(560, 520, 'The turn test at the four corners', 'walking counterclockwise, every corner turns left: all four values are positive')
  const hull: Pt[] = [[0, 0], [3, 1], [4, 4], [0, 3]]
  const s = hull.map(S5)
  b += geo5cPoly(s, C.blueBg, C.blue, 3)
  const cx = s.reduce((t, p) => t + p[0], 0) / 4
  const cy = s.reduce((t, p) => t + p[1], 0) / 4
  const values = ['+9', '+8', '+11', '+12']
  for (let i = 0; i < 4; i++) b += geo5cWedge(s[i], s[(i + 3) % 4], s[(i + 1) % 4], cx, cy, C.green, 24)
  for (const p of s) b += geo5cDot(p[0], p[1], C.blue, 5.5)
  b += geo5cChip(X5(0) + 36, Y5(0) + 22, values[0], C.greenBg, C.greenInk, 13)
  b += geo5cChip(X5(3), Y5(1) + 46, values[1], C.greenBg, C.greenInk, 13)
  b += geo5cChip(X5(4) - 4, Y5(4) - 28, values[2], C.greenBg, C.greenInk, 13)
  b += geo5cChip(X5(0) - 34, Y5(3) - 40, values[3], C.greenBg, C.greenInk, 13)
  b += geo5cText(X5(0) - 16, Y5(0) - 10, '(0,0)', 11.5, C.blue, 'end')
  b += geo5cText(X5(3) + 16, Y5(1) + 22, '(3,1)', 11.5, C.blue, 'start')
  b += geo5cText(X5(4) + 16, Y5(4) + 16, '(4,4)', 11.5, C.blue, 'start')
  b += geo5cText(X5(0) - 16, Y5(3) - 10, '(0,3)', 11.5, C.blue, 'end')
  b += geo5cDot(96, 490, C.green, 6) + geo5cText(110, 494, 'a green wedge is a left turn', 11.5, C.ink, 'start')
  b += geo5cChip(330, 490, '+9', C.greenBg, C.greenInk, 13) + geo5cText(354, 494, 'chip gives the orient value', 11.5, C.ink, 'start')
  return geo5cSvg(560, 520, 'The hull quadrilateral with a green wedge at each corner and orient values plus nine at (0,0), plus eight at (3,1), plus eleven at (4,4) and plus twelve at (0,3)', b)
}

blocks05c = [
  {
    kind: 'para',
    text: "Your turn to hold the pencil. The twelve questions below start with single cross products and end with the full scan and the curtain's bookkeeping. Each solution is a short chain of sentences. Cover the answer, try the chain yourself, and only then read on. Every number you need has already appeared in the lesson, so a sharp eye will find each answer twice.",
  },
  {
    kind: 'exercises',
    title: 'Exercises: from one turn to the whole band',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Compute orient((0,0),(3,0),(1,2)) and say which way the walk turns at (3,0).',
            solution: [
              "Sol. Subtract the corner $(0,0)$ from the other two points: the step to $(3,0)$ is $(3,0)$ and the step to $(1,2)$ is $(1,2)$.",
              "Now cross-multiply: the first product is $3 \\cdot 2 = 6$ and the second is $1 \\cdot 0 = 0$.",
              "So the value is $6 - 0 = +6$, and a positive value means the third point lies left of the walk.",
              "Hence orient((0,0),(3,0),(1,2)) = +6 and the walk turns left at $(3,0)$.",
            ],
            answer: '+6, so the walk turns left at (3,0)',
          },
          {
            q: 'Are the points (0,0), (1,1) and (3,3) collinear? Decide with the cross product.',
            solution: [
              "Sol. Subtract the corner $(0,0)$ from the other two points: the step to $(1,1)$ is $(1,1)$ and the step to $(3,3)$ is $(3,3)$.",
              "Now cross-multiply: the first product is $1 \\cdot 3 = 3$ and the second is $3 \\cdot 1 = 3$.",
              "So the value is $3 - 3 = 0$, and a zero value means the three points share one straight line.",
              "Hence (0,0), (1,1) and (3,3) are collinear, with orient((0,0),(1,1),(3,3)) = 0.",
            ],
            answer: 'Yes: orient((0,0),(1,1),(3,3)) = 0, so the three points are collinear',
          },
          {
            q: 'Which of the eight witness nails (0,3), (1,1), (2,2), (4,4), (0,0), (1,2), (3,1), (3,3) are not hull vertices? How do you know?',
            solution: [
              "Sol. Recall the hull of the witness: the rubber band runs through $[(0,0),(3,1),(4,4),(0,3)]$.",
              "Now compare that list with all eight nails: $(0,0)$, $(3,1)$, $(4,4)$ and $(0,3)$ are on the band.",
              "So the four nails missing from the band are $(1,1)$, $(2,2)$, $(3,3)$ and $(1,2)$.",
              "Hence these four are not hull vertices; each one lies inside the band and was popped by the scan on a right turn.",
            ],
            answer: '(1,1), (2,2), (3,3) and (1,2) are not hull vertices',
          },
          {
            q: 'Use the shoelace formula to find the area of the triangle with corners (0,0), (4,0) and (0,4).',
            solution: [
              "Sol. Walk the triangle in order and compute $x_i y_{i+1} - x_{i+1} y_i$ for each of its three edges.",
              "Now the three terms are $0 \\cdot 0 - 4 \\cdot 0 = 0$, then $4 \\cdot 4 - 0 \\cdot 0 = 16$, then $0 \\cdot 0 - 0 \\cdot 4 = 0$.",
              "So the signed sum is $0 + 16 + 0 = 16$.",
              "Hence the area of the triangle is $16 / 2 = 8$.",
            ],
            answer: 'area = 8',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The hull [(0,0),(3,1),(4,4),(0,3)] is walked counterclockwise. Compute orient((3,1),(4,4),(0,3)) and explain why its sign is no surprise.',
            solution: [
              "Sol. Subtract the corner $(3,1)$ from the other two points: the step to $(4,4)$ is $(1,3)$ and the step to $(0,3)$ is $(-3,2)$.",
              "Now cross-multiply: the first product is $1 \\cdot 2 = 2$ and the second is $(-3) \\cdot 3 = -9$.",
              "So the value is $2 - (-9) = +11$.",
              "Hence the turn at $(4,4)$ is a left turn, exactly as it must be at every corner of a convex polygon walked counterclockwise.",
            ],
            answer: 'orient((3,1),(4,4),(0,3)) = +11, a left turn at (4,4)',
          },
          {
            q: 'Cast a ray from (1,1) straight to the right across the hull [(0,0),(3,1),(4,4),(0,3)]. How many crossings are counted, and is (1,1) inside?',
            solution: [
              "Sol. Test each edge with the half-open straddle rule at the height $y = 1$, and keep only the crossings that land at an $x$ greater than $1$.",
              "Now the edge $(0,0) \\to (3,1)$ ends exactly at $y = 1$ and does not straddle, while the edge $(3,1) \\to (4,4)$ straddles and crosses at $x = 3$, which is in front of the point.",
              "So the edge $(4,4) \\to (0,3)$ lies above the ray, and the edge $(0,3) \\to (0,0)$ crosses at $x = 0$, behind the point; neither counts.",
              "Hence the count is $1$, an odd number, so (1,1) is inside the hull.",
            ],
            answer: '1 crossing, so (1,1) is inside the hull',
          },
          {
            q: 'The sweep line crosses the sticks s0 from (0,0) to (4,4), s1 from (0,4) to (4,0) and s2 from (1,0) to (1,3). List the x positions of the stops in order and say at which stop each crossing is discovered.',
            solution: [
              "Sol. Collect the x value of every endpoint and sort them: the six endpoints give $x = 0$, $x = 1$ and $x = 4$.",
              "Now at $x = 0$ the sticks s0 and s1 become neighbours and test positive, so their crossing at $(2,2)$ adds a new stop at $x = 2$.",
              "So the full schedule of stops is $x = 0$, then $x = 1$, then $x = 2$, then $x = 4$.",
              "Now the crossing at $(1,1)$ between s0 and s2 is discovered during the $x = 1$ stop and lies at that same x, so it adds no later stop.",
              "Hence the stops run 0, 1, 2, 4; the pair (0,1) is found at the first stop and the pair (0,2) at the second.",
            ],
            answer: 'stops at x = 0, 1, 2, 4; the crossing (2,2) of pair (0,1) is discovered at x = 0, and the crossing (1,1) of pair (0,2) at x = 1',
          },
          {
            q: 'Do the sticks (0,0)–(4,4) and (1,0)–(1,3) cross properly? Show all four orientation values.',
            solution: [
              "Sol. Name the first stick $a \\to b$ with $a = (0,0)$ and $b = (4,4)$, and the second stick $c \\to d$ with $c = (1,0)$ and $d = (1,3)$.",
              "Now test the second stick against the first stick's line: $\\operatorname{orient}(c,d,a) = 3$ and $\\operatorname{orient}(c,d,b) = -9$, so the signs differ.",
              "So test the first stick against the second stick's line: $\\operatorname{orient}(a,b,c) = -4$ and $\\operatorname{orient}(a,b,d) = 8$, and again the signs differ.",
              "Hence both straddle tests pass with strict signs, and the sticks cross properly at $(1,1)$.",
            ],
            answer: 'Yes: the values are +3, −9, −4 and +8, so the sticks cross properly at (1,1)',
            figures: [
              {
                caption: "The crossing test value by value. The ends of the upright stick give +3 and −9 against the diagonal stick's line, and the ends of the diagonal stick give −4 and +8 against the upright stick's line. Both pairs have opposite signs, so the crossing at (1,1) is a proper one.",
                svg: geo5cFigCrossTest(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: "Run Graham's scan on the eight-nail witness (0,3), (1,1), (2,2), (4,4), (0,0), (1,2), (3,1), (3,3). Give the sorted order, every pop with its orientation value, and the final hull.",
            solution: [
              "Sol. The anchor is the lowest nail $(0,0)$; sorting by angle gives $(3,1)$, then $(1,1)$, $(2,2)$, $(3,3)$, $(4,4)$ on the shared $45°$ ray, then $(1,2)$, then $(0,3)$.",
              "Now push $(0,0)$, $(3,1)$ and $(1,1)$, since the turn there gives $+2$; when $(2,2)$ arrives the turn $(3,1) \\to (1,1) \\to (2,2)$ gives $-2$ and $(1,1)$ pops.",
              "So $(2,2)$ pushes and pops on the turn $(3,1) \\to (2,2) \\to (3,3)$, which gives $-2$, and $(3,3)$ pushes and pops on the turn $(3,1) \\to (3,3) \\to (4,4)$, which also gives $-2$.",
              "Now $(4,4)$ pushes on a $+8$ turn, $(1,2)$ pushes on a $+7$ turn, and then $(1,2)$ pops on the turn $(4,4) \\to (1,2) \\to (0,3)$, which gives $-5$.",
              "Hence the stack ends as $[(0,0),(3,1),(4,4),(0,3)]$; the pops, in order, were (1,1), (2,2), (3,3) and (1,2).",
            ],
            answer: 'hull = [(0,0),(3,1),(4,4),(0,3)]; pops in order: (1,1) on −2, (2,2) on −2, (3,3) on −2, (1,2) on −5',
            figures: [
              {
                caption: "The pop walk of the scan. Each dashed red path is a candidate turn that bent to the right: (3,1) to (1,1) to (2,2), then (3,1) to (2,2) to (3,3), then (3,1) to (3,3) to (4,4), and finally (4,4) to (1,2) to (0,3). The four nails marked with a red cross are popped; the blue band is what remains.",
                svg: geo5cFigPopWalk(),
              },
            ],
          },
          {
            q: 'Check convexity with the turn test: compute orient at each corner of the hull [(0,0),(3,1),(4,4),(0,3)] while walking counterclockwise, and state what the signs prove.',
            solution: [
              "Sol. At each corner take the previous corner, the corner itself and the next corner, then apply the cross product.",
              "Now at $(0,0)$ the turn $(0,3) \\to (0,0) \\to (3,1)$ gives $9$; at $(3,1)$ the turn $(0,0) \\to (3,1) \\to (4,4)$ gives $8$; at $(4,4)$ the turn $(3,1) \\to (4,4) \\to (0,3)$ gives $11$; and at $(0,3)$ the turn $(4,4) \\to (0,3) \\to (0,0)$ gives $12$.",
              "So every value is strictly positive, which means every corner is a left turn.",
              "Hence the walk never caves in and never runs straight, so the quadrilateral is convex and its vertices are listed counterclockwise.",
            ],
            answer: 'the four turn values are +9, +8, +11 and +12; all positive, so the polygon is convex and counterclockwise',
            figures: [
              {
                caption: 'The turn test at the four corners. Each green wedge marks a left turn, and the chip beside it is the orient value: +9 at (0,0), +8 at (3,1), +11 at (4,4) and +12 at (0,3). All four signs agree, which is exactly what a convex counterclockwise polygon must show.',
                svg: geo5cFigCorners(),
              },
            ],
          },
          {
            q: 'For the eight-nail witness, the left half by x is (0,0), (0,3), (1,1), (1,2) and the right half is (2,2), (3,1), (3,3), (4,4). Find δ, list the nails inside the strip of width 2δ around x = 1.5, and show that the strip check keeps the closest distance at 1.0.',
            solution: [
              "Sol. The closest pair of the left half is $(1,1)$ with $(1,2)$ at distance $1.0$, and the closest pairs of the right half, such as $(2,2)$ with $(3,3)$, lie at distance $\\sqrt{2}$, about $1.41$.",
              "Now take the smaller of the two: $\\delta = 1.0$, so the strip around the line $x = 1.5$ has width $2\\delta = 2.0$ and runs from $x = 0.5$ to $x = 2.5$.",
              "So the strip holds exactly three nails: $(1,1)$, $(1,2)$ and $(2,2)$.",
              "Now sort them by y and compare neighbours: $(1,1)$ with $(1,2)$ gives $1.0$, and $(1,2)$ with $(2,2)$ also gives $1.0$, so nothing is smaller than $\\delta$.",
              "Hence the closest distance stays $1.0$, pinned as the pair (1,1)-(1,2), with the pair (1,2)-(2,2) tying at the same distance.",
            ],
            answer: 'δ = 1.0; the strip holds (1,1), (1,2) and (2,2); the closest distance stays 1.0 = (1,1)-(1,2)',
          },
          {
            q: 'The sweep line processes the sticks s0 from (0,0) to (4,4), s1 from (0,4) to (4,0) and s2 from (1,0) to (1,3). How many stops does the curtain make, how many crossing events are scheduled in advance, and why does the pair (1,2) add nothing?',
            solution: [
              "Sol. Count the endpoint events: three sticks have six endpoints, and their x values are $0$, $0$, $1$, $1$, $4$ and $4$.",
              "Now at $x = 0$ the pair (0,1) is tested and found to cross at $(2,2)$, so exactly one new crossing event is scheduled, at $x = 2$.",
              "So the stops are at $x = 0$, $x = 1$, $x = 2$ and $x = 4$: four stops in all, with the crossing at $(1,1)$ found during the $x = 1$ stop and lying at that same x, so it schedules nothing further.",
              "Now the pair (1,2) only touches at the endpoint $(1,3)$ of s2, so the strict test fails and no crossing event is created for it.",
              "Hence the curtain stops four times, exactly one crossing event is scheduled in advance, and the pair (1,2) contributes nothing.",
            ],
            answer: 'four stops, at x = 0, 1, 2 and 4; one crossing event scheduled in advance, at x = 2; the pair (1,2) is only a touch at (1,3)',
          },
        ],
      },
    ],
  },
]
}

let blocks06a: Block[]
{ // seat 06 part a (CS RUN 79 swarm)

/* ================================================================== */
/* 9.6 APPROXIMATION: COPING WITH NP — CS RUN 79, seat alg06.            */
/* Born-ELI5 per protocol amendment 17 (COMMON_SPEC.md). Every number    */
/* below was computed by pin_check_alg9.py (section 9.6) BEFORE any      */
/* prose: C5 matching 2, cover 4, optimum 3, ratio 4/3 < 2; triangle      */
/* matching 1, cover 2 = optimum 2; square (0,0),(4,0),(4,4),(0,4): MST  */
/* 12, doubled walk 24, shortcut tour 16 = optimal, ratio 1.5 < 2; set   */
/* cover on {1..6} with {1,2,3,4},{3,4,5,6},{5,6},{1,2} picks            */
/* [{1,2,3,4},{3,4,5,6}] = 2 sets; ln 6 = 1.791759; H_6 = 49/20 = 2.45;  */
/* knapsack capacity 10, boxes (5,10),(4,8),(6,12),(3,3): densities      */
/* [2.0,2.0,2.0,1.0], greedy 18, 0/1 optimum 20. CLRS 3e ch.35 + Skiena   */
/* ch.9 / TSP catalog are the structural ground (study, never reproduce). */
/* SVG law: sanctioned palette only, every svg aria-labelled, no caret,  */
/* no raw angle bracket inside SVG text, pill width computed from label.  */
/* ================================================================== */

/* A small pill whose width grows with its label (never a fixed box). */
function pill06a(x: number, y: number, label: string, fill: string, ink: string): string {
  const w = Math.round(label.length * 6.3 + 18)
  return `<rect x="${x}" y="${y}" width="${w}" height="21" rx="10.5" fill="${fill}"/><text x="${x + w / 2}" y="${y + 14.5}" font-size="11" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

/* Five points of a regular pentagon, first point at the top. */
function ringPoints(cx: number, cy: number, r: number): { x: number; y: number }[] {
  const pts: { x: number; y: number }[] = []
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5
    pts.push({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) })
  }
  return pts
}

/* Body figure 1 — the five-ring C5: the two grabbed ropes (the matching)  */
/* in blue, the four kept pins in green, pin 4 left out.                     */
function c5CoverSvg(): string {
  const W = 600, H = 250
  const P = ringPoints(150, 134, 74)
  const edges: [number, number, boolean][] = [[0, 1, true], [1, 2, false], [2, 3, true], [3, 4, false], [4, 0, false]]
  const inCover = [true, true, true, true, false]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The five-ring: grab two ropes, keep their four pins</text>`
  for (const [u, v, picked] of edges) {
    out += `<line x1="${P[u].x.toFixed(1)}" y1="${P[u].y.toFixed(1)}" x2="${P[v].x.toFixed(1)}" y2="${P[v].y.toFixed(1)}" stroke="${picked ? '#2563eb' : '#94a3b8'}" stroke-width="${picked ? 5 : 2}" stroke-linecap="round"/>`
  }
  P.forEach((p, i) => {
    out += `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="15" fill="${inCover[i] ? '#059669' : '#ffffff'}" stroke="${inCover[i] ? '#047857' : '#334155'}" stroke-width="2"/>`
    out += `<text x="${p.x.toFixed(1)}" y="${(p.y + 5).toFixed(1)}" font-size="13" font-weight="700" text-anchor="middle" fill="${inCover[i] ? '#ffffff' : '#334155'}">${i}</text>`
  })
  out += `<text x="${(P[4].x - 22).toFixed(1)}" y="${(P[4].y - 2).toFixed(1)}" font-size="10.5" text-anchor="end" fill="#64748b">pin 4</text>`
  out += `<text x="${(P[4].x - 22).toFixed(1)}" y="${(P[4].y + 11).toFixed(1)}" font-size="10.5" text-anchor="end" fill="#64748b">not needed</text>`
  // legend
  out += `<line x1="300" y1="62" x2="340" y2="62" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/><text x="348" y="66" font-size="11" fill="#334155">grabbed rope = a matching edge</text>`
  out += `<circle cx="310" cy="90" r="8" fill="#059669"/><text x="348" y="94" font-size="11" fill="#334155">pin kept = in the cover</text>`
  out += `<circle cx="310" cy="118" r="8" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="348" y="122" font-size="11" fill="#334155">pin left out</text>`
  // pills
  out += pill06a(300, 140, 'matching 2', '#dbeafe', '#1e293b')
  out += pill06a(410, 140, 'cover 4', '#dcfce7', '#047857')
  out += pill06a(300, 170, 'optimum 3', '#e2e8f0', '#1e293b')
  out += pill06a(410, 170, 'ratio 4/3', '#fef9c3', '#1e293b')
  out += `<text x="300" y="215" font-size="11" font-weight="700" fill="#1e293b">ratio 4/3 is under the promise of 2</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A five-ring graph with vertices 0 to 4. The ropes between pins 0 and 1 and between pins 2 and 3 are thick blue: they are the two matching edges. Pins 0, 1, 2 and 3 are green because they form the cover of size 4. Pin 4 is white and left out. The true optimum uses 3 pins, so the ratio is 4 over 3, under the promise of 2.">${out}</svg>`
}

/* Body figure 2 — the triangle best case: one grabbed rope, two pins, and  */
/* every rope already droops. The perfect cover also has 2 pins.           */
function triangleCoverSvg(): string {
  const W = 600, H = 220
  const T = [{ x: 150, y: 56 }, { x: 214, y: 168 }, { x: 86, y: 168 }]
  const edges: [number, number, boolean][] = [[0, 1, true], [1, 2, false], [2, 0, false]]
  const inCover = [true, true, false]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The triangle: one grabbed rope, two pins, every rope droops</text>`
  for (const [u, v, picked] of edges) {
    out += `<line x1="${T[u].x}" y1="${T[u].y}" x2="${T[v].x}" y2="${T[v].y}" stroke="${picked ? '#2563eb' : '#94a3b8'}" stroke-width="${picked ? 5 : 2}" stroke-linecap="round"/>`
  }
  T.forEach((p, i) => {
    out += `<circle cx="${p.x}" cy="${p.y}" r="15" fill="${inCover[i] ? '#059669' : '#ffffff'}" stroke="${inCover[i] ? '#047857' : '#334155'}" stroke-width="2"/>`
    out += `<text x="${p.x}" y="${p.y + 5}" font-size="13" font-weight="700" text-anchor="middle" fill="${inCover[i] ? '#ffffff' : '#334155'}">${i}</text>`
  })
  out += `<text x="${(T[1].x + T[2].x) / 2}" y="${T[1].y + 28}" font-size="10.5" text-anchor="middle" fill="#64748b">pins 0 and 1 touch all three ropes</text>`
  out += `<text x="300" y="66" font-size="11" fill="#334155">grabbed rope (0,1): pins 0 and 1 join the cover</text>`
  out += pill06a(300, 84, 'matching 1', '#dbeafe', '#1e293b')
  out += pill06a(410, 84, 'cover 2', '#dcfce7', '#047857')
  out += pill06a(300, 114, 'optimum 2', '#e2e8f0', '#1e293b')
  out += pill06a(410, 114, 'ratio 1', '#dcfce7', '#047857')
  out += `<text x="300" y="160" font-size="11" font-weight="700" fill="#1e293b">Two pins already touch all three ropes,</text>`
  out += `<text x="300" y="176" font-size="11" font-weight="700" fill="#1e293b">so the recipe is exactly optimal here.</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A triangle graph with pins 0, 1 and 2. The rope between pins 0 and 1 is thick blue as the single matching edge. Pins 0 and 1 are green because they are the cover of size 2. Pin 2 is white. The matching has 1 edge, the cover has 2 pins, the optimum is also 2 pins, so the ratio is 1.">${out}</svg>`
}

/* Body figure 3 — the square TSP in three panels: the spanning tree of     */
/* weight 12, the doubled walk of 24, the shortcut tour of 16.              */
function squareTspSvg(): string {
  const W = 640, H = 250
  const panels = [
    { title: 'Minimum spanning tree: 12', sub: 'three sides, each of length 4', kind: 'mst' },
    { title: 'Doubled walk: 24', sub: 'blue out, violet back: each edge twice', kind: 'walk' },
    { title: 'Shortcut tour: 16 = optimal', sub: 'first-visit order A, B, C, D, then home', kind: 'tour' },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs>`
  out += `<marker id="a06a-blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#2563eb"/></marker>`
  out += `<marker id="a06a-violet" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#7c3aed"/></marker>`
  out += `<marker id="a06a-green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#059669"/></marker>`
  out += `</defs>`
  panels.forEach((p, i) => {
    const x0 = 10 + i * 210
    const L = x0 + 55, R = x0 + 155, T = 74, B = 174
    out += `<rect x="${x0}" y="46" width="200" height="196" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>`
    out += `<text x="${x0 + 100}" y="20" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">${p.title}</text>`
    out += `<text x="${x0 + 100}" y="37" font-size="10.5" text-anchor="middle" fill="#64748b">${p.sub}</text>`
    // corner labels
    out += `<text x="${L}" y="${B + 18}" font-size="10.5" text-anchor="middle" fill="#334155">A (0,0)</text>`
    out += `<text x="${R}" y="${B + 18}" font-size="10.5" text-anchor="middle" fill="#334155">B (4,0)</text>`
    out += `<text x="${R}" y="${T - 8}" font-size="10.5" text-anchor="middle" fill="#334155">C (4,4)</text>`
    out += `<text x="${L}" y="${T - 8}" font-size="10.5" text-anchor="middle" fill="#334155">D (0,4)</text>`
    // the missing side D-A is dashed grey in the first two panels
    if (p.kind !== 'tour') {
      out += `<line x1="${L}" y1="${T}" x2="${L}" y2="${B}" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/>`
    }
    if (p.kind === 'mst') {
      out += `<line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="#2563eb" stroke-width="4.5" stroke-linecap="round"/>`
      out += `<line x1="${R}" y1="${B}" x2="${R}" y2="${T}" stroke="#2563eb" stroke-width="4.5" stroke-linecap="round"/>`
      out += `<line x1="${R}" y1="${T}" x2="${L}" y2="${T}" stroke="#2563eb" stroke-width="4.5" stroke-linecap="round"/>`
      out += `<text x="${L + 8}" y="${(T + B) / 2 + 4}" font-size="10.5" fill="#64748b">side D-A</text>`
      out += `<text x="${L + 8}" y="${(T + B) / 2 + 17}" font-size="10.5" fill="#64748b">not in tree</text>`
    } else if (p.kind === 'walk') {
      // out: A -> B -> C -> D (offset outward), back: D -> C -> B -> A
      out += `<line x1="${L}" y1="${B - 2.5}" x2="${R}" y2="${B - 2.5}" stroke="#2563eb" stroke-width="2.2"/>`
      out += `<line x1="${R + 2.5}" y1="${B}" x2="${R + 2.5}" y2="${T}" stroke="#2563eb" stroke-width="2.2"/>`
      out += `<line x1="${R}" y1="${T - 2.5}" x2="${L + 8}" y2="${T - 2.5}" stroke="#2563eb" stroke-width="2.2" marker-end="url(#a06a-blue)"/>`
      out += `<line x1="${R}" y1="${T + 2.5}" x2="${L}" y2="${T + 2.5}" stroke="#7c3aed" stroke-width="2.2"/>`
      out += `<line x1="${R - 2.5}" y1="${T}" x2="${R - 2.5}" y2="${B}" stroke="#7c3aed" stroke-width="2.2"/>`
      out += `<line x1="${R}" y1="${B + 2.5}" x2="${L + 8}" y2="${B + 2.5}" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#a06a-violet)"/>`
      out += `<text x="${(L + R) / 2}" y="${(T + B) / 2 - 4}" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">3 tree edges,</text>`
      out += `<text x="${(L + R) / 2}" y="${(T + B) / 2 + 9}" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">each edge twice:</text>`
      out += `<text x="${(L + R) / 2}" y="${(T + B) / 2 + 24}" font-size="10.5" text-anchor="middle" fill="#64748b">2 × 12 = 24</text>`
    } else {
      out += `<line x1="${L}" y1="${B}" x2="${R - 10}" y2="${B}" stroke="#059669" stroke-width="4.5" stroke-linecap="round" marker-end="url(#a06a-green)"/>`
      out += `<line x1="${R}" y1="${B}" x2="${R}" y2="${T + 10}" stroke="#059669" stroke-width="4.5" stroke-linecap="round" marker-end="url(#a06a-green)"/>`
      out += `<line x1="${R}" y1="${T}" x2="${L + 10}" y2="${T}" stroke="#059669" stroke-width="4.5" stroke-linecap="round" marker-end="url(#a06a-green)"/>`
      out += `<line x1="${L}" y1="${T}" x2="${L}" y2="${B - 10}" stroke="#059669" stroke-width="3.5" stroke-dasharray="7 4" marker-end="url(#a06a-green)"/>`
      out += `<text x="${L + 14}" y="${(T + B) / 2 - 10}" font-size="10.5" fill="#047857">shortcut:</text>`
      out += `<text x="${L + 14}" y="${(T + B) / 2 + 3}" font-size="10.5" fill="#047857">straight home,</text>`
      out += `<text x="${L + 14}" y="${(T + B) / 2 + 16}" font-size="10.5" fill="#047857">4 not 12</text>`
      out += `<text x="${(L + R) / 2}" y="${B - 18}" font-size="10.5" font-weight="700" text-anchor="middle" fill="#047857">4 × 4 = 16</text>`
    }
    ;[L, R].forEach((x) => [T, B].forEach((y) => {
      out += `<circle cx="${x}" cy="${y}" r="5.5" fill="#1e293b"/>`
    }))
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Three panels of a square with corners A, B, C and D and sides of length 4. Left: a minimum spanning tree of three blue sides weighs 12. Middle: every tree edge is walked twice, blue outward and violet back, a walk of 24. Right: the shortcut tour walks the four sides for 16, which is the optimal tour.">${out}</svg>`
}

/* Body figure 4 — the greedy set-cover pick sequence on the six chores.    */
function setCoverSvg(): string {
  const W = 600, H = 262
  const sets = [
    { name: 'Friend One', members: '{1,2,3,4}', els: [1, 2, 3, 4], tag: 'invited first' },
    { name: 'Friend Two', members: '{3,4,5,6}', els: [3, 4, 5, 6], tag: 'invited second' },
    { name: 'Friend Three', members: '{5,6}', els: [5, 6], tag: '' },
    { name: 'Friend Four', members: '{1,2}', els: [1, 2], tag: '' },
  ]
  const gains1 = [4, 4, 2, 2]
  const gains2 = [0, 2, 2, 0]
  const colX = (k: number) => 236 + (k - 1) * 38
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">Greedy set cover: invite the friend who adds the most uncovered chores</text>`
  out += `<text x="20" y="52" font-size="10.5" font-weight="700" fill="#64748b">friend and chores</text>`
  for (let k = 1; k <= 6; k++) out += `<text x="${colX(k)}" y="52" font-size="11" font-weight="700" text-anchor="middle" fill="#334155">${k}</text>`
  out += `<text x="452" y="52" font-size="10.5" font-weight="700" fill="#64748b">round 1</text>`
  out += `<text x="532" y="52" font-size="10.5" font-weight="700" fill="#64748b">round 2</text>`
  sets.forEach((s, i) => {
    const y = 64 + i * 44
    const picked = i < 2
    out += `<rect x="12" y="${y}" width="580" height="36" rx="6" fill="${picked ? '#dcfce7' : '#ffffff'}" stroke="#e2e8f0" stroke-width="1"/>`
    out += `<rect x="12" y="${y}" width="5" height="36" fill="${picked ? '#059669' : '#cbd5e1'}"/>`
    out += `<text x="24" y="${y + 15}" font-size="11" font-weight="700" fill="#1e293b">${s.name}</text>`
    out += `<text x="24" y="${y + 29}" font-size="10.5" fill="#64748b">${s.members}${s.tag ? ' · ' + s.tag : ''}</text>`
    for (let k = 1; k <= 6; k++) {
      const has = s.els.includes(k)
      out += `<circle cx="${colX(k)}" cy="${y + 18}" r="9.5" fill="${has ? '#2563eb' : '#e2e8f0'}"/>`
      out += `<text x="${colX(k)}" y="${y + 21.5}" font-size="10.5" font-weight="700" text-anchor="middle" fill="${has ? '#ffffff' : '#94a3b8'}">${k}</text>`
    }
    const g1 = `adds ${gains1[i]}`
    const g2 = `adds ${gains2[i]}`
    out += pill06a(442, y + 8, g1, gains1[i] === 4 ? '#dbeafe' : '#e2e8f0', '#1e293b')
    out += pill06a(522, y + 8, g2, gains2[i] === 2 ? '#dbeafe' : '#e2e8f0', '#1e293b')
  })
  out += `<text x="20" y="${64 + 4 * 44 + 6}" font-size="11" font-weight="700" fill="#047857">after two invitations all six chores are covered: [{1,2,3,4},{3,4,5,6}] = 2 sets</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A grid of four friends against six chores. Friend One covers chores 1 to 4 and is invited first because it adds 4 chores. Friend Two covers chores 3 to 6 and is invited second because it adds the remaining chores 5 and 6. Friends Three and Four are never invited. The cover uses 2 sets.">${out}</svg>`
}

/* Body figure 5 — the knapsack witness: density bars for the four boxes,    */
/* then the greedy fill (joy 18) against the optimal fill (joy 20).          */
function knapsackDensitySvg(): string {
  const W = 600, H = 280
  const items = [
    { n: 'A', w: 5, v: 10, d: 2.0 },
    { n: 'B', w: 4, v: 8, d: 2.0 },
    { n: 'C', w: 6, v: 12, d: 2.0 },
    { n: 'D', w: 3, v: 3, d: 1.0 },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The school bag of capacity 10: density first, then two ways to fill it</text>`
  out += `<text x="16" y="46" font-size="11" font-weight="700" fill="#334155">joy per unit of weight</text>`
  items.forEach((it, i) => {
    const y = 62 + i * 36
    out += `<text x="16" y="${y + 14}" font-size="11" fill="#334155">${it.n}: weight ${it.w}, joy ${it.v}</text>`
    out += `<rect x="150" y="${y}" width="${(it.d * 70).toFixed(1)}" height="18" rx="4" fill="${it.d === 2 ? '#2563eb' : '#94a3b8'}"/>`
    out += `<text x="${150 + it.d * 70 + 8}" y="${y + 14}" font-size="11.5" font-weight="700" fill="#1e293b">${it.d.toFixed(1)}</text>`
  })
  out += `<text x="150" y="${62 + 4 * 36 + 2}" font-size="10.5" fill="#64748b">densities [2.0, 2.0, 2.0, 1.0]</text>`
  // fill strips
  const strip = (y: number, cells: { n: string; c: string }[], title: string, total: string) => {
    let s = `<text x="370" y="${y - 6}" font-size="11" font-weight="700" fill="#1e293b">${title}</text>`
    cells.forEach((c, k) => {
      const x = 370 + k * 21
      s += `<rect x="${x}" y="${y}" width="19" height="20" rx="3" fill="${c.c}" stroke="${c.n === 'empty' ? '#94a3b8' : 'none'}" stroke-width="1" stroke-dasharray="${c.n === 'empty' ? '3 2' : '0'}"/>`
      if (c.n !== 'empty') s += `<text x="${x + 9.5}" y="${y + 14}" font-size="10.5" font-weight="700" text-anchor="middle" fill="#ffffff">${c.n}</text>`
    })
    s += `<text x="370" y="${y + 36}" font-size="11" font-weight="700" fill="#059669">${total}</text>`
    return s
  }
  const greedy: { n: string; c: string }[] = []
  for (let k = 0; k < 5; k++) greedy.push({ n: 'A', c: '#2563eb' })
  for (let k = 0; k < 4; k++) greedy.push({ n: 'B', c: '#059669' })
  greedy.push({ n: 'empty', c: '#e2e8f0' })
  const best: { n: string; c: string }[] = []
  for (let k = 0; k < 4; k++) best.push({ n: 'B', c: '#059669' })
  for (let k = 0; k < 6; k++) best.push({ n: 'C', c: '#7c3aed' })
  out += strip(66, greedy, 'density greedy: A then B, one unit spare', 'weight 9, joy 18')
  out += `<text x="370" y="${66 + 52}" font-size="10.5" fill="#dc2626">C (needs 6) and D (needs 3) do not fit</text>`
  out += strip(150, best, '0/1 optimum: B together with C', 'weight 10, joy 20')
  out += `<text x="16" y="262" font-size="11" font-weight="700" fill="#1e293b">greedy 18 of the optimum 20: nine tenths on this bag, but no promise in general</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Left: four density bars. Boxes A, B and C all give 2.0 joy per unit of weight and box D gives 1.0. Right: the density greedy fills the bag with A and B, weight 9 and joy 18, leaving one unit that neither C nor D can use. The optimal pack uses B and C for weight 10 and joy 20.">${out}</svg>`
}

blocks06a = [
  { kind: 'para', text: 'Imagine packing your school bag for a trip. You want every pocket used to the very last centimetre. The books, the lunch box and the water bottle never quite fit that way. So you do what everybody does. You pack a bag that is **provably good enough**. Then you catch the bus.' },
  { kind: 'para', text: 'The last lesson showed you a wall. Its name is NP. Behind it sit problems with no known fast exact recipe. This lesson lives on the near side of that wall. When the perfect pack would take forever, we settle for a pack that carries a **promise**.' },
  { kind: 'para', text: 'A promise is a number. It says: my answer is never more than this many times worse than the perfect one. A recipe that makes such a promise is called an **approximation algorithm**. Gloss: *approximate* means "close, not exact". *Algorithm* is our word for a step-by-step recipe.' },
  { kind: 'heading', text: 'The Promise, Written as a Number' },
  { kind: 'callout', tone: 'definition', title: 'Approximation ratio', text: 'An algorithm $A$ for an optimisation problem is said to be a $\\rho(n)$-approximation algorithm if, for every input of size $n$, the cost $C$ of the solution it returns and the cost $C_{\\mathrm{opt}}$ of an optimal solution satisfy $\\max\\{C / C_{\\mathrm{opt}},\\; C_{\\mathrm{opt}} / C\\} \\le \\rho(n)$. The value $\\rho(n)$ is called the **approximation ratio** of $A$. In five-year-old words: you bake a cake and your big sister bakes the best cake possible. Your promise is "mine is never less than half as good, and never costs more than twice hers". The promise is a number you can check without ever tasting her cake.' },
  { kind: 'para', text: 'That one formula covers two kinds of problem. For a problem where **smaller is better** (cover with few pins), the ratio compares your cost to the best cost from above. For a problem where **bigger is better** (pack more joy), it compares from below. Take the larger of the two fractions and the same formula works for both.' },
  { kind: 'equation', latex: 'C \\le \\rho \\cdot C_{\\mathrm{opt}} \\;\\; \\text{(smaller is better)} \\qquad \\qquad C \\ge C_{\\mathrm{opt}} / \\rho \\;\\; \\text{(bigger is better)}', note: 'The ratio is never below 1, because no answer beats the optimum. A ratio of exactly 1 means the recipe is perfect. A ratio of 2 means "never more than twice as costly" or "never less than half as good".' },
  { kind: 'terms', items: [
    { term: 'approximation algorithm', def: 'A fast recipe whose every answer is provably within a stated factor of the optimum. The factor is the promise.' },
    { term: 'approximation ratio', def: 'The promise itself: the number $\\rho$ such that the answer is never more than $\\rho$ times worse than the optimum.' },
    { term: 'lower bound (sizing stick)', def: 'A quantity we can compute that is guaranteed to be no worse than the optimum. Every proof here compares the answer to a sizing stick, never to the unknown optimum.' },
    { term: 'matching', def: 'A set of graph edges that share no endpoint. A maximal matching cannot be grown by one more edge.' },
    { term: 'triangle inequality', def: 'Going straight from $u$ to $w$ costs no more than going via any third stop $v$: $c(u, w) \\le c(u, v) + c(v, w)$.' },
    { term: 'harmonic number', def: 'The sum $H_n = 1 + 1/2 + \\cdots + 1/n$. It grows like a logarithm and names the set-cover promise.' },
  ] },
  { kind: 'para', text: 'Here is the trick behind every proof in this lesson. We never learn the perfect answer. We cannot, or the problem would not be hard. But we can hold a **sizing stick** beside it. The stick is something we *can* compute, and it is guaranteed to sit on the right side of the optimum. Then we compare our answer to the stick, and the promise falls out.' },
  { kind: 'para', text: 'Four games follow. Each one is NP-hard. Each one gets a fast recipe and a proof of its promise, except the last, which is an honest warning. Every number below was computed by our engine before a single sentence was written.' },

  { kind: 'heading', text: 'Game One: Ropes and Pins (Vertex Cover)' },
  { kind: 'para', text: 'Picture a corkboard with five pins in a ring. A red rope joins each pin to its two neighbours. Your job: pull out some pins so that every rope droops. A rope droops when at least one of its two pins is gone. Pull out as few pins as you can.' },
  { kind: 'callout', tone: 'definition', title: 'Vertex cover', text: 'Given an undirected graph $G = (V, E)$, a set $C \\subseteq V$ is said to be a **vertex cover** if for every edge $(u, v)$ in $E$ at least one of $u$ and $v$ belongs to $C$. The **vertex-cover problem** asks for a vertex cover with the fewest vertices. In five-year-old words: every string on the board must have at least one of its two pins pulled out. You want to pull out as few pins as possible.' },
  { kind: 'para', text: 'Finding the fewest pins is NP-hard. Finding *some* pins that droop every rope is easy. So we will find some pins, quickly. Then we will prove they are at most twice the fewest. That is the promise: a ratio of 2.' },
  { kind: 'algorithm', title: 'Cover by Matching', lines: [
    { code: 'C ← empty set', note: 'C will hold the pins we keep.' },
    { code: 'E\' ← a copy of the rope list', note: 'E\' holds the ropes still standing.' },
    { code: 'while E\' still has a rope:', note: 'Some rope has not drooped yet.' },
    { code: '    grab any rope (u, v) from E\'', note: 'Any one will do. No clever choice is needed.' },
    { code: '    put both u and v into C', note: 'Keep both pins of the grabbed rope.' },
    { code: '    delete from E\' every rope touching u or v', note: 'Those ropes have drooped.' },
    { code: 'return C', note: 'Every rope has lost a pin, so C is a cover.' },
  ], note: 'Time is linear in the size of the graph. The grabbed ropes are exactly the matching we use as the sizing stick.' },
  { kind: 'para', text: 'Say it in playground words. Grab any rope. Keep both of its pins. Throw away every rope those two pins were holding. Repeat until no rope is left standing. Each grab is one tiny step. Nothing is measured twice.' },
  { kind: 'figure', caption: 'The five-ring C5: the two thick blue ropes are the matching (2 edges). Their four pins, drawn green, form the cover (4 pins). Pin 4 is left out. The perfect cover needs only 3 pins, so the ratio is 4/3, well under the promise of 2.', svg: c5CoverSvg() },
  { kind: 'para', text: 'Watch the five-ring run. The first grab is the rope between pins 0 and 1. Both pins go into the cover. Four ropes drop at once. The second grab is the rope between pins 2 and 3. Both go in. The last rope drops. We keep 4 pins. Pin 4 was never needed.' },
  { kind: 'para', text: 'Now notice something tidy. The two grabbed ropes share no pin. They never can. After the first grab, every rope touching its pins was thrown away. So the grabbed ropes sit apart, like a row of friends holding hands with nobody holding two hands. A family of ropes like that is called a **matching**.' },
  { kind: 'callout', tone: 'definition', title: 'Matching and maximal matching', text: 'A **matching** in a graph is a set of edges with no shared endpoint. A matching is said to be **maximal** if no further edge can be added to it without breaking that rule. In five-year-old words: pairs of friends hold hands, and nobody holds two hands. The pairing is maximal when every single friend left over is, sadly, holding hands with nobody who is free.' },
  { kind: 'derivation', title: 'Why the matching recipe keeps its promise of 2', statement: 'Let $M$ be the set of grabbed ropes and $C$ the returned cover. Then $|C| = 2\\,|M|$, and every vertex cover of the graph, including the perfect one, has at least $|M|$ vertices.', steps: [
    { label: 'Count the pins', explanation: 'Every grabbed rope puts exactly its two pins into $C$, and no pin is counted twice: once a pin is kept, every rope it touches is thrown away, so it can never be grabbed again. Hence $|C| = 2\\,|M|$.' },
    { label: 'Now, hold up the sizing stick', explanation: 'Take any vertex cover, even the perfect one. Each grabbed rope still needs one of its two pins in that cover. The grabbed ropes share no pins, so each one needs a *different* pin. Hence every vertex cover has at least $|M|$ vertices: $|C_{\\mathrm{opt}}| \\ge |M|$.' },
    { label: 'So, compare answer with stick', explanation: 'Put the two facts together: $|C| = 2\\,|M| \\le 2\\,|C_{\\mathrm{opt}}|$. The recipe\'s cover is never more than twice the perfect one.' },
    { label: 'Hence', explanation: 'The recipe runs in linear time and returns a cover of size at most twice the optimum, so it is a 2-approximation algorithm for vertex cover. Notice that the proof never needed the perfect cover\'s size, only the stick $|M|$.' },
  ], result: '$|C| = 2\\,|M| \\le 2\\,|C_{\\mathrm{opt}}|$: the matching recipe is a polynomial-time 2-approximation for vertex cover.' },
  { kind: 'callout', tone: 'theorem', title: 'Vertex cover has a 2-approximation', text: 'The cover-by-matching recipe returns, in time linear in $|V| + |E|$, a vertex cover whose size is at most twice the size of a minimum vertex cover. The proof needs no knowledge of the optimum: the maximal matching $M$ is the sizing stick.' },
  { kind: 'example', title: 'The five-ring: how close is the recipe to its promise?', steps: [
    'Sol. Run the recipe on the five-ring with ropes (0,1), (1,2), (2,3), (3,4), (4,0).',
    'Grab rope (0,1): pins 0 and 1 join the cover, and ropes (1,2) and (4,0) drop.',
    'Now, grab rope (2,3): pins 2 and 3 join, and rope (3,4) drops. No rope remains, so the matching $M$ has 2 edges and the cover has $2 \\times 2 = 4$ pins.',
    'So, find the perfect cover by hand: pins {0, 2, 4} touch all five ropes, while two pins can touch at most four ropes. The optimum is therefore 3.',
    'Hence the ratio is $4 / 3 \\approx 1.33$. That is the register: matching 2, cover 4, optimum 3, ratio 4/3 < 2. The recipe kept one pin more than needed, and stayed far under its promise.',
  ], answer: 'matching 2, cover 4, optimum 3, ratio 4/3 < 2' },
  { kind: 'figure', caption: 'The triangle is the best case. One rope is grabbed, its two pins are kept, and those two pins already touch all three ropes. The perfect cover also has 2 pins, so the ratio is exactly 1: matching 1, cover 2 = optimum.', svg: triangleCoverSvg() },
  { kind: 'example', title: 'The triangle: when the recipe is perfect', steps: [
    'Sol. Run the recipe on the triangle with ropes (0,1), (1,2), (2,0).',
    'Grab rope (0,1): pins 0 and 1 join the cover, and every rope drops, because each rope touches pin 0 or pin 1.',
    'Now, the matching $M$ has 1 edge, so the cover has $2 \\times 1 = 2$ pins.',
    'So, check the optimum: no single pin touches all three ropes, so the perfect cover needs at least 2 pins, and 2 is enough.',
    'Hence cover 2 = optimum 2 and the ratio is 1. The promise of 2 still holds, because 1 is under 2.',
  ], answer: 'triangle: matching 1, cover 2 = optimum 2, ratio 1' },
  { kind: 'callout', tone: 'insight', title: 'A promise is a ceiling, not a forecast', text: 'On the five-ring the ratio was 4/3. On the triangle it was 1. Neither came close to the ceiling of 2. An approximation ratio is the *worst* case over every possible input. Real inputs usually do much better. The proof is what lets you stop worrying about the inputs you have not met yet.' },

  { kind: 'heading', text: 'Game Two: The Delivery Loop (TSP with the Triangle Inequality)' },
  { kind: 'para', text: 'Now you deliver party invitations. Four houses stand at the corners of one square street. Start at home. Visit every house once. Come back home. Walk the shortest total distance you can.' },
  { kind: 'para', text: 'One fact makes this game fair: walking straight down a street is never slower than detouring through another house. Cut out a stop, and the trip never gets longer. That fact has a formal name, and it is the door we walk through.' },
  { kind: 'callout', tone: 'definition', title: 'The travelling-salesperson problem and the triangle inequality', text: 'Given a complete graph with a cost $c(u, v)$ on every edge, a cycle that visits every vertex exactly once is said to be a **tour**, and the **travelling-salesperson problem (TSP)** asks for a tour of minimum total cost. The cost function is said to be **metric**, or to satisfy the **triangle inequality**, if $c(u, w) \\le c(u, v) + c(v, w)$ for all vertices $u, v, w$. In five-year-old words: visit every house and come home, walking as little as possible. The fairness rule says that going straight to a house is never a longer walk than stopping off somewhere else on the way.' },
  { kind: 'para', text: 'TSP is NP-hard even with the triangle inequality. Without it, no fast recipe can promise any constant factor at all, unless P equals NP. The exercises will show you why. So we keep the fairness rule, and we build a tour from a tree.' },
  { kind: 'algorithm', title: 'The Double-Tree Tour', lines: [
    { code: 'compute a minimum spanning tree T of the graph', note: 'A cheap skeleton that touches every house.' },
    { code: 'double every edge of T', note: 'Each street of the tree gets a twin.' },
    { code: 'walk around the doubled tree until every vertex is visited', note: 'Every tree edge is walked exactly twice: once out, once back.' },
    { code: 'list the vertices in the order they were first reached', note: 'Skip the revisits. This is the shortcut.' },
    { code: 'return the tour that follows the list and comes home', note: 'By the triangle inequality, the tour is no longer than the walk.' },
  ], note: 'The walk costs exactly twice the tree. The shortcut can only shorten it. The tree is the sizing stick for the optimum.' },
  { kind: 'figure', caption: 'The square witness with houses at (0,0), (4,0), (4,4), (0,4). Left: a minimum spanning tree of three sides, weight 12. Middle: every tree edge is walked twice, giving the doubled tour 24. Right: the shortcut tour walks the four sides for 16, which is the optimal tour.', svg: squareTspSvg() },
  { kind: 'derivation', title: 'Why the double-tree tour keeps its promise of 2', statement: 'For any TSP instance whose costs satisfy the triangle inequality, the double-tree tour costs at most twice the optimal tour.', steps: [
    { label: 'The tree is a sizing stick', explanation: 'Remove one edge from the perfect tour. It opens into a spanning tree of the graph. The minimum spanning tree is the cheapest spanning tree of all, so its weight $c(T)$ satisfies $c(T) \\le \\mathrm{OPT}$.' },
    { label: 'Now, double the walk', explanation: 'Walking the doubled tree uses every tree edge exactly twice. So the walk costs $2 \\cdot c(T)$, which is at most $2 \\cdot \\mathrm{OPT}$.' },
    { label: 'So, shortcut only saves', explanation: 'Whenever the walk reaches an already-visited house, jump straight to the next new one. By the triangle inequality the straight jump costs no more than the detour it replaces. So the final tour costs at most the walk.' },
    { label: 'Hence', explanation: 'Chaining the three facts: tour $\\le$ walk $= 2 \\cdot c(T) \\le 2 \\cdot \\mathrm{OPT}$. The double-tree tour is a polynomial-time 2-approximation for TSP with the triangle inequality.' },
  ], result: 'tour $\\le 2 \\cdot c(T) \\le 2 \\cdot \\mathrm{OPT}$: the double-tree tour is a 2-approximation whenever costs obey the triangle inequality.' },
  { kind: 'example', title: 'The square: MST 12, doubled walk 24, shortcut tour 16', steps: [
    'Sol. Place the four houses at (0,0), (4,0), (4,4), (0,4). Every side has length 4 and a diagonal has length about 5.66.',
    'A minimum spanning tree uses three sides of the square. Its weight is $4 + 4 + 4 = 12$. Any three sides will do.',
    'Now, walk the doubled tree. Each of the three sides is walked twice, so the walk costs $2 \\times 12 = 24$.',
    'So, shortcut by listing houses in first-visit order, A, B, C, D, and walking home along the fourth side. The tour costs $4 + 4 + 4 + 4 = 16$. No tour can be shorter, because every tour has four edges and every edge is at least 4. So 16 = optimal.',
    'Hence the raw doubled walk is $24 / 16 = 1.5$ times the optimum: ratio 1.5 < 2, under the promised ceiling. The shortcut tour then lands exactly on the optimum, 16.',
  ], answer: 'MST 12, doubled 24, shortcut 16 = optimal, ratio 1.5 < 2' },
  { kind: 'para', text: 'Read those numbers slowly. The promise said "at most twice". The raw walk came in at one and a half. The shortcut tour came in at exactly one. A promise is a ceiling. The real answer usually sits far below it, and the proof tells you it can never rise above.' },
  { kind: 'callout', tone: 'theorem', title: 'Metric TSP has a 2-approximation', text: 'When costs satisfy the triangle inequality, the double-tree tour costs at most $2 \\cdot \\mathrm{OPT}$, and it is built in polynomial time. The minimum spanning tree is the sizing stick: $c(T) \\le \\mathrm{OPT}$. Without the triangle inequality, no polynomial-time recipe has any constant ratio unless P = NP.' },

  { kind: 'heading', text: 'Game Three: The Fewest Helpers (Set Cover)' },
  { kind: 'para', text: 'Six chores wait for Saturday, numbered 1 to 6. Four friends can each handle a fixed bunch. Friend One handles {1,2,3,4}. Friend Two handles {3,4,5,6}. Friend Three handles {5,6}. Friend Four handles {1,2}. Invite as few friends as possible. Every chore must be covered.' },
  { kind: 'callout', tone: 'definition', title: 'Set cover', text: 'Given a universe $X$ and a family $F$ of subsets of $X$, a subfamily $C \\subseteq F$ is said to be a **set cover** if the union of its members equals $X$. The **set-cover problem** asks for a set cover with the fewest sets. In five-year-old words: every toy on the floor must be inside some box you have opened. Open as few boxes as you can.' },
  { kind: 'para', text: 'Picking the fewest friends is NP-hard. The greedy rule is simple enough for a child. At each step, invite the friend who covers the most chores that are *still uncovered*. Repeat until every chore is covered.' },
  { kind: 'algorithm', title: 'Greedy Set Cover', lines: [
    { code: 'U ← the whole universe X', note: 'U holds the chores still uncovered.' },
    { code: 'C ← empty list', note: 'C holds the friends invited so far.' },
    { code: 'while U is not empty:', note: 'Some chore is still waiting.' },
    { code: '    choose the set S in F that covers the most of U', note: 'Count what each friend would add. Take the best.' },
    { code: '    remove the elements of S from U', note: 'Those chores are now covered.' },
    { code: '    append S to C', note: 'Invite that friend.' },
    { code: 'return C', note: 'Every chore is covered by some invited friend.' },
  ], note: 'Each loop body scans the family once. The loop runs at most as many times as there are chores or sets.' },
  { kind: 'figure', caption: 'The greedy set-cover run on the six chores. Round one: Friend One and Friend Two each add 4 chores; the engine takes the first in the list, Friend One. Round two: Friend Two adds the last 2 chores, 5 and 6. The cover is [{1,2,3,4},{3,4,5,6}] = 2 sets, which is also the optimum.', svg: setCoverSvg() },
  { kind: 'example', title: 'The six chores: greedy picks [{1,2,3,4},{3,4,5,6}] = 2 sets', steps: [
    'Sol. All six chores are uncovered. Count what each friend would add right now: Friend One 4, Friend Two 4, Friend Three 2, Friend Four 2.',
    'Invite Friend One, the first of the two who add 4. Chores 1, 2, 3 and 4 are covered. Chores 5 and 6 remain.',
    'Now, count again: Friend One 0, Friend Two 2 (chores 5 and 6), Friend Three 2, Friend Four 0. Invite Friend Two, again the first to reach the top.',
    'So, every chore is covered after two invitations. The greedy cover is [{1,2,3,4},{3,4,5,6}] = 2 sets.',
    'Hence check the optimum: no single friend covers all six chores, so one set can never suffice, and 2 is also the optimum. The ratio on this instance is 1.',
  ], answer: 'set cover picks [{1,2,3,4},{3,4,5,6}] = 2 sets, equal to the optimum' },
  { kind: 'para', text: 'So far, so perfect. But set cover hides a sting. On larger instances the greedy can be forced to invite more helpers than the optimum. Its promise is not a fixed number. The promise **grows** with the size of the largest set. Happily, it grows very slowly, like a logarithm.' },
  { kind: 'callout', tone: 'definition', title: 'Harmonic number', text: 'The sum $1 + \\frac{1}{2} + \\frac{1}{3} + \\cdots + \\frac{1}{n}$ is said to be the $n$-th **harmonic number**, written $H_n$. In five-year-old words: stack blocks of heights one whole, one half, one third, and so on down to one $n$-th. $H_n$ is the height of the whole stack. The stack keeps growing, but each new block is thinner than the last, so it climbs very slowly.' },
  { kind: 'equation', latex: 'H_6 = 1 + \\tfrac{1}{2} + \\tfrac{1}{3} + \\tfrac{1}{4} + \\tfrac{1}{5} + \\tfrac{1}{6} = \\tfrac{49}{20} = 2.45, \\qquad \\ln 6 = 1.791759', note: 'On a universe of 6 elements no set is larger than 6, so the set-cover promise tops out at $H_6 = 49/20 = 2.45$. Since $H_n \\approx \\ln n + 0.5772$, the promise climbs like a logarithm: ln 6 = 1.791759 already sits just under it.' },
  { kind: 'callout', tone: 'theorem', title: 'Greedy set cover is an H(d)-approximation', text: 'If $d$ is the size of the largest set in the family, greedy set cover returns a cover with at most $H(d)$ times as many sets as the optimum. Since $d$ cannot exceed the size of the universe, a universe of 6 elements carries a promise of at most $H_6 = 49/20 = 2.45$. The harmonic family grows like $\\ln n$, so even enormous universes keep a small promise.' },
  { kind: 'callout', tone: 'insight', title: 'A growing promise is still a promise', text: 'The vertex-cover and TSP promises were the constant 2. The set-cover promise grows with the input. That sounds frightening until you see the speed: between a universe of 6 and a universe of a million, the logarithm only climbs from 1.791759 to about 13.8. Slow growth is the difference between "useless in practice" and "fine every day".' },

  { kind: 'heading', text: 'Game Four: The School Bag (and a Greedy Without a Promise)' },
  { kind: 'para', text: 'Back to the bag from the opening. It holds 10 units of weight. Four lunch boxes are ready. Box A weighs 5 and brings 10 units of joy. Box B weighs 4 and brings 8. Box C weighs 6 and brings 12. Box D weighs 3 and brings 3. Pack whole boxes only. Earn as much joy as you can.' },
  { kind: 'para', text: 'A tempting rule arrives at once. Compute each box\'s **density**: joy per unit of weight. Pack the densest first. The densities are A: $10 / 5 = 2.0$, B: $8 / 4 = 2.0$, C: $12 / 6 = 2.0$, and D: $3 / 3 = 1.0$. Three boxes tie at the top.' },
  { kind: 'figure', caption: 'The knapsack witness. Left: density bars for the four boxes, [2.0, 2.0, 2.0, 1.0]. Right: the density greedy packs A then B for weight 9 and joy 18, leaving one unit that neither C nor D can use. The 0/1 optimum packs B with C for weight 10 and joy 20.', svg: knapsackDensitySvg() },
  { kind: 'example', title: 'The density greedy packs 18; the 0/1 optimum is 20', steps: [
    'Sol. Order the boxes by density: A, B and C all score 2.0 and stay in that listed order, then D with 1.0.',
    'Pack A: 5 of the 10 units are used and joy is 10. Pack B: 9 units are used and joy is 18.',
    'Now, try C: it needs 6 units and only 1 unit remains, so it stays out. Try D: it needs 3 units, so it stays out too. The greedy bag weighs 9 and carries joy 18.',
    'So, check other packs by hand. B together with C weighs $4 + 6 = 10$ and carries $8 + 12 = 20$. No legal pack beats 20, so the 0/1 optimum is 20.',
    'Hence the greedy earns 18 of the 20 possible, nine tenths of the optimum on this bag. The register reads: densities [2.0, 2.0, 2.0, 1.0], greedy 18, 0/1 optimum 20. As the next callout shows, this near-miss is luck, not a promise.',
  ], answer: 'densities [2.0,2.0,2.0,1.0]; density greedy 18; 0/1 optimum 20' },
  { kind: 'para', text: 'One more fact belongs here. Suppose you were allowed to cut a box. After A and B you have 1 unit spare, so you could cut 1 unit from C and earn 2 more joy. That gives 20. Cutting is allowed in the **fractional knapsack**, and there the density greedy is provably optimal. Whole boxes only, the 0/1 knapsack, are what break it.' },
  { kind: 'callout', tone: 'warn', title: 'The density greedy makes no promise for the 0/1 knapsack', text: 'Change the boxes and the rule collapses. Take a bag of capacity 10, a feather weighing 1 with joy 2, and a big box weighing 10 with joy 10. The feather is denser (2.0 against 1.0), so the greedy packs it first. The box no longer fits. The greedy earns 2 while the optimum is 10: five times worse. Make the box weight $W$ and the loss grows with $W$ without limit. A rule that can lose everything has no constant ratio, so it is not an approximation algorithm for this problem.' },
  { kind: 'para', text: 'Is that the end for the bag? Not at all. The 0/1 knapsack has a different kind of promise, one where *you* choose how close to get. That idea is the **approximation scheme**, and it opens the second half of the lesson, together with the full table of promises.' },
]
}

let blocks06b: Block[]
{ // seat 06 part b (CS RUN 79 swarm)

/* ================================================================== */
/* 9.6 APPROXIMATION: COPING WITH NP — CS RUN 79, seat alg06, part B.     */
/* Second half: the promise table, the ratio ladder (body figure 6), the   */
/* harmonic family, approximation schemes, the honest close, the exam     */
/* corner, the five-item quiz (pinned key [0, 3, 1, 0, 4]) and the        */
/* formula cards. Same pinned registers as part A; nothing new is         */
/* asserted beyond H_1..H_6 and ln 1..ln 6, computed before prose.        */
/* Historical dates are taken only from the on-disk Skiena TSP catalog    */
/* (DFJ54, Chr76, RSL77, Aro98, Mit99) and the Concorde census it quotes. */
/* ================================================================== */

/* A small pill whose width grows with its label (never a fixed box). */
function pill06b(x: number, y: number, label: string, fill: string, ink: string): string {
  const w = Math.round(label.length * 6.3 + 18)
  return `<rect x="${x}" y="${y}" width="${w}" height="21" rx="10.5" fill="${fill}"/><text x="${x + w / 2}" y="${y + 14.5}" font-size="11" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

/* Body figure 6 — the ratio ladder: 4/3, 1.5, ln 6, the promise 2, and     */
/* H_6, each drawn to scale against "1 = perfect".                          */
function ratioLadderSvg(): string {
  const W = 620, H = 334
  const xOf = (v: number) => 120 + (v - 1) * 200
  const rungs = [
    { label: 'five-ring cover: 4 pins against the optimum 3', v: 4 / 3, text: '4/3 = 1.33', c: '#059669', tag: 'witnessed' },
    { label: 'square doubled walk: 24 against the optimal tour 16', v: 1.5, text: '1.5', c: '#059669', tag: 'witnessed' },
    { label: 'logarithm rung at n = 6 (the set-cover family)', v: 1.791759, text: 'ln 6 = 1.791759', c: '#2563eb', tag: 'logarithm' },
    { label: 'the constant promise for vertex cover and metric TSP', v: 2, text: '2', c: '#334155', tag: 'promise' },
    { label: 'set-cover promise at n = 6: H₆ = 49/20', v: 2.45, text: '2.45', c: '#7c3aed', tag: 'promise' },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The ratio ladder: every witnessed ratio sits under its promise</text>`
  const base = 70 + rungs.length * 42
  out += `<line x1="120" y1="${base}" x2="430" y2="${base}" stroke="#94a3b8" stroke-width="1.5"/>`
  for (const t of [1, 1.5, 2, 2.5]) {
    out += `<line x1="${xOf(t)}" y1="${base}" x2="${xOf(t)}" y2="${base + 5}" stroke="#94a3b8" stroke-width="1.5"/>`
    out += `<text x="${xOf(t)}" y="${base + 16}" font-size="10.5" text-anchor="middle" fill="#64748b">${t}</text>`
  }
  out += `<text x="${xOf(1)}" y="${base + 32}" font-size="10.5" fill="#64748b">ratio to the optimum: 1 means perfect, 2 means twice as costly</text>`
  rungs.forEach((r, i) => {
    const y = 56 + i * 42
    out += `<text x="120" y="${y}" font-size="11" fill="#334155">${r.label}</text>`
    out += `<rect x="120" y="${y + 6}" width="${(xOf(r.v) - 120).toFixed(1)}" height="18" rx="4" fill="${r.c}"/>`
    out += `<text x="${(xOf(r.v) + 8).toFixed(1)}" y="${y + 19}" font-size="11" font-weight="700" fill="${r.c}">${r.text}</text>`
    const tagFill = r.tag === 'witnessed' ? '#dcfce7' : r.tag === 'logarithm' ? '#dbeafe' : '#fef9c3'
    const tagInk = r.tag === 'witnessed' ? '#047857' : '#1e293b'
    out += pill06b(462, y + 4, r.tag, tagFill, tagInk)
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A ladder of five horizontal bars measured from a ratio of 1, meaning perfect. The five-ring cover scores 1.33. The square doubled walk scores 1.5. The logarithm rung at n equal to 6 is 1.791759. The constant promise for vertex cover and metric TSP is 2. The set-cover promise at n equal to 6 is 2.45. The witnessed bars are shorter than their promise bars.">${out}</svg>`
}

blocks06b = [
  { kind: 'para', text: 'Four games are on the table. Before we go further, let us lay them side by side. Same lesson, same idea: a fast recipe, a sizing stick, and a promise that the answer sits under the ceiling.' },
  { kind: 'heading', text: 'The Four Games on One Card' },
  { kind: 'table', caption: 'Every number is our engine\'s, computed on the pinned witnesses before any prose was written.', head: ['game', 'fast recipe', 'our witness', 'recipe returned', 'true optimum', 'ratio on our witness', 'promise'], rows: [
    ['vertex cover, five-ring', 'cover by matching', 'C5: 5 ropes in a ring', 'matching 2, cover 4', 'optimum 3', 'ratio 4/3', '2'],
    ['vertex cover, triangle', 'cover by matching', '3 ropes', 'matching 1, cover 2 = optimum 2', '2 pins', '1 (perfect)', '2'],
    ['TSP, triangle inequality', 'double-tree tour', 'square with sides of 4', 'MST 12, doubled 24, shortcut 16 = optimal', 'tour 16', 'ratio 1.5 < 2 for the walk; 1 for the tour', '2'],
    ['set cover', 'greedy: most new elements', '6 chores, 4 friends', '[{1,2,3,4},{3,4,5,6}] = 2 sets', '2 sets', '1 (perfect)', 'at most H₆ = 49/20 = 2.45 on 6 chores'],
    ['0/1 knapsack', 'density greedy', 'bag of 10, four boxes', 'joy 18', '0/1 optimum 20', '20/18 = 10/9 against the greedy', 'none: no constant promise'],
  ] },
  { kind: 'para', text: 'Read the last column first. Two games carry the constant promise 2. One game carries a promise that grows like a logarithm. One recipe carries no promise at all. Now read the "ratio on our witness" column. On every single witness the recipe did better than its promise demanded.' },
  { kind: 'figure', caption: 'The ratio ladder, drawn to scale from 1 (perfect) upwards. The five-ring cover sits at 4/3, the square doubled walk at 1.5, the logarithm rung at n = 6 is ln 6 = 1.791759, the constant promise for vertex cover and metric TSP is 2, and the set-cover promise at n = 6 is H₆ = 49/20 = 2.45.', svg: ratioLadderSvg() },
  { kind: 'para', text: 'The ladder teaches two things at once. First, a witnessed ratio is a fact about one input. A promise is a fact about every input. Second, the heights differ. Vertex cover and metric TSP promise a flat 2 forever. Set cover promises a number that creeps up with the input, along the logarithm.' },

  { kind: 'heading', text: 'The Harmonic Family Climbs Like a Logarithm' },
  { kind: 'para', text: 'Why should anyone feel safe with a promise that grows? Because of the *speed* of the growth. The harmonic numbers add ever-thinner blocks: one whole, one half, one third, and so on. The table shows the first six, next to their logarithms.' },
  { kind: 'table', caption: 'Harmonic numbers against natural logarithms: the gap creeps down towards 0.5772 and never comes close to the heights the harmonic stack itself reaches.', head: ['n', 'Hₙ (harmonic stack)', 'ln n', 'Hₙ − ln n'], rows: [
    ['1', '1.0000', '0', '1.0000'],
    ['2', '1.5000', '0.693147', '0.806853'],
    ['3', '1.8333', '1.098612', '0.734721'],
    ['4', '2.0833', '1.386294', '0.6970'],
    ['5', '2.2833', '1.609438', '0.6739'],
    ['6', '2.4500 = 49/20', '1.791759', '0.6582'],
  ] },
  { kind: 'para', text: 'Look at the last row. The stack reaches $H_6 = 49/20 = 2.45$. The logarithm reaches $\\ln 6 = 1.791759$. The gap between them is about 0.66, and it keeps shrinking. So the promise grows almost exactly like $\\ln n$. A million chores would push the logarithm to about 13.8. Slow indeed.' },
  { kind: 'example', title: 'How many friends may the greedy invite on the six chores?', steps: [
    'Sol. The promise says the greedy invites at most $H_6$ times as many friends as the optimum. Here $H_6 = 49/20 = 2.45$ and the optimum is 2 friends.',
    'Now, multiply the promise by the optimum: $2.45 \\times 2 = 4.9$. A count of friends is a whole number, so the greedy may invite at most 4 friends.',
    'So, the promise is satisfied with room to spare: the greedy invited 2 friends, not 4.',
    'Hence the promise is a ceiling of 4.9 on this instance, while the real answer was 2. A ceiling is not a forecast.',
  ], answer: 'promise 2.45 × 2 = 4.9, so at most 4 friends; the greedy actually invited 2' },
  { kind: 'callout', tone: 'insight', title: 'Why the greedy set-cover proof works', text: 'The proof is a sharing game. Each invited friend costs 1. Spread that cost evenly over the chores the friend covered *for the first time*. Every chore pays a small price exactly once. Then one shows that the chores inside any single set pay, together, at most $H(d)$. Since the optimum\'s sets cover the whole universe, the total paid is at most $H(d)$ times the number of optimum sets. The total paid is also exactly the number of invited friends. That is the whole proof, and $d$ is just the size of the largest set.' },

  { kind: 'heading', text: 'When Promises Vanish' },
  { kind: 'para', text: 'Not every problem is as kind as vertex cover. Some doors are locked unless P equals NP. It is honest to say so out loud. Here are the four facts worth carrying away.' },
  { kind: 'list', marker: 'roman', items: [
    '**TSP without the triangle inequality.** No polynomial-time recipe can promise any constant ratio unless P = NP. The exercises build the proof: give every missing road an enormous price, and a recipe with a constant promise would be forced to avoid them all, which would solve a Hamiltonian-cycle puzzle fast.',
    '**The density greedy for the 0/1 knapsack.** The recipe keeps no constant ratio. A dense feather can block a big box and the loss grows with the bag. The *problem* is not hopeless, as the next heading shows. Only this recipe is.',
    '**Set cover.** The greedy keeps a logarithmic promise, $H(d)$, and no polynomial-time recipe can beat the logarithmic family by a constant factor unless P = NP. The logarithm is believed to be the true frontier here.',
    '**Vertex cover and metric TSP.** Both keep a constant promise of 2. For metric TSP a cleverer recipe, the Christofides tour, lowers the promise to 3/2 by adding a matching to the tree.',
  ] },
  { kind: 'para', text: 'Read the first item again. The triangle inequality is not decoration. It is the single fact that lets a shortcut "only save". Remove it, and shortcuts can cost anything at all. The promise falls apart with it.' },
  { kind: 'callout', tone: 'definition', title: 'Approximation scheme, PTAS and FPTAS', text: 'An **approximation scheme** is an algorithm that takes both an input instance and a value $\\varepsilon > 0$, and is a $(1 + \\varepsilon)$-approximation algorithm for every fixed $\\varepsilon$. The scheme is said to be a **polynomial-time approximation scheme (PTAS)** if, for every fixed $\\varepsilon$, it runs in time polynomial in the input size $n$. It is said to be a **fully polynomial-time approximation scheme (FPTAS)** if its running time is polynomial in both $n$ and $1/\\varepsilon$. In five-year-old words: you tell the baker how close to the perfect cake you want, and the baker promises to get that close. In a plain scheme the baker may take absurdly long for a very tiny crumb of difference. In a fully polynomial scheme, asking for a cake twice as close never costs more than a fixed multiple of extra time.' },
  { kind: 'para', text: 'Here is the good news for the school bag. The 0/1 knapsack admits an FPTAS. For every $\\varepsilon$ you pick, the scheme finds a pack of joy at least $(1 - \\varepsilon)$ times the optimum, in time polynomial in the number of boxes and in $1/\\varepsilon$.' },
  { kind: 'para', text: 'Try $\\varepsilon = 0.1$ on our bag. The promise is at least $0.9 \\times 20 = 18$ joy. The density greedy happened to reach 18 too. The difference is the word *happened*. The greedy reached 18 by luck on this bag. The scheme reaches 18 or better on every bag, and gets closer whenever you ask it to.' },
  { kind: 'list', items: [
    'A constant-ratio recipe is like a bus ticket: one price, one promised speed, every day of the week.',
    'A logarithmic promise is like a ticket that costs a little more in bigger cities, but only a little: twice the chores add under one to the promise.',
    'An approximation scheme is a dial: you choose how close to get, and pay in running time.',
    'A greedy with no promise is a lift from a stranger. It may be fine. You have no way to know.',
  ] },

  { kind: 'heading', text: 'The Honest Close: What a Promise Is and Is Not' },
  { kind: 'callout', tone: 'insight', title: 'Approximation ratios are promises about NEARNESS', text: 'An approximation ratio says one thing and one thing only: the answer is never further than $\\rho$ from the optimum. It does not say the answer will be far. It does not say how fast the recipe runs in practice, though every recipe here is polynomial. It does not say the recipe is the best known. It is a certificate of nearness, nothing more and nothing less. Hold it up, and the NP-hard wall stops looking like a wall.' },
  { kind: 'para', text: 'And now the biggest honesty of all. NP-hard problems get solved every single day. The travelling-salesperson problem is NP-hard, yet the exact solver Concorde has obtained optimal tours for at least 106 of the 110 benchmark instances of the standard library TSPLIB, the largest with 85,900 cities. Simple local-improvement rules such as 2-opt and 3-opt polish tours cheaply, and 3-optimal tours usually land within a few percent of the optimum.' },
  { kind: 'para', text: 'How can that be, when the last lesson said nobody knows a fast exact recipe? Because "nobody knows a fast recipe for every input" is not "every input is hard". Typical inputs are far kinder than worst cases. Engineers use heuristics on the typical inputs and sleep well. Approximation algorithms are the part of the picture that carries a *proof*. When the heuristics fail, the proofs still hold.' },
  { kind: 'callout', tone: 'historical', title: 'The double-tree idea and its family tree', text: 'The double-tree tour was analysed in 1977 by Rosenkrantz, Stearns and Lewis, who showed that walking a minimum spanning tree twice keeps the promise of 2 under the triangle inequality. A year earlier, in 1976, Nicos Christofides had improved the promise to 3/2 by pairing the tree\'s odd-degree vertices with a matching. In 1998 and 1999, Sanjeev Arora and Joseph Mitchell independently discovered approximation schemes for the Euclidean TSP, so houses on a flat map can be approached as closely as patience allows. Long before all of this, in 1954, Dantzig, Fulkerson and Johnson solved a 42-city instance with linear programming.' },
  { kind: 'callout', tone: 'exam', title: 'Exam corner: GATE-style questions on approximation', text: 'GATE-style papers like three questions from this lesson. What is the approximation ratio of the vertex-cover matching recipe? It is 2. What is the ratio of the double-tree TSP recipe under the triangle inequality? Also 2. What family bounds greedy set cover? The harmonic numbers, which grow like $\\ln n$. A numerical item may hand you a small graph and ask for the matching, the cover and the ratio, exactly as the five-ring example did, or ask which promise survives without the triangle inequality. These are GATE-style skills drawn from the syllabus; none of the items in this lesson is a real past-paper question.' },
  { kind: 'para', text: 'Before the quiz, say the lesson in one breath. When the perfect answer costs too much, build a sizing stick you can compute, compare your answer to the stick, and the promise follows. Then check your grip with five questions.' },
  { kind: 'quiz', title: 'Checkpoint quiz', items: [
    { q: 'On the five-ring C5 the cover-by-matching recipe grabs a matching of 2 edges. How many pins does it keep, and how does that compare with the optimum of 3?',
      options: [
        'It keeps 4 pins (two per grabbed rope), so the ratio is 4/3, under the promise of 2.',
        'It keeps 2 pins, one per grabbed rope, so the ratio is 2/3.',
        'It keeps 3 pins because the recipe always finds the optimum.',
        'It keeps 5 pins because every pin must join the cover.',
        'It keeps 6 pins because each rope needs two new pins.',
      ], answer: 0, explain: 'The recipe keeps both endpoints of every grabbed rope, so a matching of 2 edges gives 2 × 2 = 4 pins. The optimum is 3, so the ratio is 4/3, which is under the promise of 2. Option 1 forgets that both pins are kept and also gives a ratio below 1, which is impossible. Option 2 confuses the recipe with the optimum. Options 3 and 4 over-count the pins, since pin 4 is never needed and ropes share pins.' },
    { q: 'The square TSP witness has MST weight 12 and an optimal tour of 16. What is the length of the doubled walk, and how does it compare with the optimum?',
      options: [
        '16, equal to the optimal tour, because the walk never revisits a house',
        '12, equal to the tree, because the walk uses each edge once',
        '32, twice the optimal tour, so the recipe fails its promise',
        '24, which is 1.5 times the optimal tour and so under the promise of 2',
        '48, four times the tree, because each edge is walked four times',
      ], answer: 3, explain: 'Doubling every tree edge makes the walk cost exactly 2 × 12 = 24. Compared with the optimal tour of 16, that is 24 / 16 = 1.5, under the promised ceiling of 2. Option 0 describes the shortcut tour, not the raw walk. Option 1 counts each tree edge once instead of twice. Option 2 doubles the optimum instead of the tree and wrongly calls the recipe a failure. Option 4 invents four traversals per edge.' },
    { q: 'Greedy set cover runs on the universe {1,2,3,4,5,6} with the sets {1,2,3,4}, {3,4,5,6}, {5,6} and {1,2}. Which cover does it return?',
      options: [
        '[{1,2,3,4},{5,6},{1,2}] = 3 sets',
        '[{1,2,3,4},{3,4,5,6}] = 2 sets',
        '[{5,6},{1,2}] = 2 sets',
        '[{3,4,5,6},{5,6}] = 2 sets',
        'all four sets, because every friend must be invited',
      ], answer: 1, explain: 'In round one, {1,2,3,4} and {3,4,5,6} each add 4 uncovered chores, and the first in the list is taken. In round two, {3,4,5,6} and {5,6} each add the last 2 chores, 5 and 6, and again the first is taken. The result is [{1,2,3,4},{3,4,5,6}] = 2 sets. Option 0 invites a redundant third friend. Options 2 and 3 start with sets that add only 2 chores, so the greedy would never pick them first. Option 4 ignores that greedy stops as soon as every chore is covered.' },
    { q: 'Which statement about an approximation ratio ρ is correct?',
      options: [
        'A ratio of 1 means the recipe is exactly optimal on every input; a larger ρ is a weaker promise.',
        'A ratio of 2 means the answer is always exactly twice the optimum.',
        'For a minimisation problem the ratio can be smaller than 1.',
        'A recipe with a constant ratio promise cannot run in polynomial time.',
        'To certify the ratio, the recipe must first compute the optimum.',
      ], answer: 0, explain: 'The ratio is a worst-case ceiling. A ratio of 1 means the answer is never worse than optimal, which means it is always optimal, while a larger ρ permits a larger gap. Option 1 mistakes a ceiling for an equality: the answer may be far better than the ratio allows. Option 2 is impossible, because no answer beats the optimum, so the ratio is never below 1. Option 3 contradicts every recipe in this lesson, all of which run in polynomial time. Option 4 misses the whole point of the sizing-stick proofs, which never compute the optimum.' },
    { q: 'The density greedy on the bag of capacity 10 with boxes A (5,10), B (4,8), C (6,12) and D (3,3) returns joy 18. Which statement is true?',
      options: [
        'It is optimal, because no pack can exceed 18.',
        'It carries a 2-approximation guarantee for the 0/1 knapsack.',
        'It packed box C instead of box B.',
        'Its ratio 18/20 = 0.9 on this bag is a guarantee that holds for every bag.',
        'The 0/1 optimum is 20 (boxes B and C), and the density greedy has no constant-ratio promise.',
      ], answer: 4, explain: 'Boxes B and C fill the bag exactly, since 4 + 6 = 10, and earn 8 + 12 = 20, so the greedy total of 18 is nine tenths of the optimum on this bag. On other bags, such as a feather of density 2.0 blocking a full box of density 1.0, the same greedy loses almost everything, so it carries no constant promise. Option 0 misses the pack B with C. Option 1 invents a guarantee the recipe does not have. Option 2 contradicts the density order, which places B before C. Option 3 turns one lucky instance into a universal claim.' },
  ] },
  { kind: 'heading', text: 'Formula Cards' },
  { kind: 'para', text: 'Six cards to recall cold. Each one is a promise you can carry into an examination without its proof, as long as you remember which stick the proof used.' },
  { kind: 'formula', name: 'Approximation ratio (smaller is better)', latex: 'C \\le \\rho \\cdot C_{\\mathrm{opt}}', note: 'A ρ-approximation for a minimisation problem never costs more than ρ times the optimum. ρ = 1 means perfect.' },
  { kind: 'formula', name: 'Approximation ratio (bigger is better)', latex: 'C \\ge C_{\\mathrm{opt}} / \\rho', note: 'The same promise read from below: the answer earns at least the optimum divided by ρ. Our greedy earned 18 against an optimum of 20.' },
  { kind: 'formula', name: 'Vertex cover by matching', latex: '|C| = 2\\,|M| \\le 2\\,|C_{\\mathrm{opt}}|', note: 'The maximal matching M is the sizing stick. On the five-ring: 4 = 2 × 2 ≤ 2 × 3, so the ratio is 4/3 under the promise of 2.' },
  { kind: 'formula', name: 'Double-tree TSP (needs the triangle inequality)', latex: '\\mathrm{cost}(\\text{tour}) \\le 2 \\cdot c(T) \\le 2 \\cdot \\mathrm{OPT}', note: 'The minimum spanning tree T is the sizing stick. On the square: 16 ≤ 24 = 2 × 12 ≤ 2 × 16 = 32, and the raw walk scored 1.5.' },
  { kind: 'formula', name: 'Greedy set cover', latex: '|C_{\\text{greedy}}| \\le H(d) \\cdot |C_{\\mathrm{opt}}| \\le H(|X|) \\cdot |C_{\\mathrm{opt}}|', note: 'd is the size of the largest set, never more than the size of the universe. On 6 chores the promise is at most H₆ = 49/20 = 2.45.' },
  { kind: 'formula', name: 'Harmonic number', latex: 'H_n = 1 + \\tfrac{1}{2} + \\cdots + \\tfrac{1}{n} \\approx \\ln n + 0.5772', note: 'The harmonic stack grows like a logarithm. ln 6 = 1.791759 already sits close under H₆ = 2.45.' },
]
}

let blocks06c: Block[]
{ // seat 06 part c (CS RUN 79 swarm)

/* ================================================================== */
/* 9.6 APPROXIMATION: COPING WITH NP — CS RUN 79, seat alg06, part C.     */
/* The exercises block: L1 / L2 / L3 with 4 + 4 + 4 questions, every       */
/* solution a Sol. / Now, / So, / Hence staircase of full sentences with  */
/* a terminal Hence line and no step numbers. Every number re-derives     */
/* from the pinned registers (C5: matching 2, cover 4, optimum 3; square:  */
/* MST 12, walk 24, tour 16; set cover picks 2 sets; H_6 = 49/20 = 2.45;  */
/* ln 6 = 1.791759; knapsack densities [2.0,2.0,2.0,1.0], optimum 20) or   */
/* from the two exercise-only witnesses checked by hand: the feather bag   */
/* (greedy 2, optimum 10) and the big-M construction (M = ρn + 1).         */
/* Three solution figures: the matching-to-cover construction, the         */
/* double-tree walk, and the two knapsack fills.                           */
/* ================================================================== */

/* A small pill whose width grows with its label (never a fixed box). */
function pill06c(x: number, y: number, label: string, fill: string, ink: string): string {
  const w = Math.round(label.length * 6.3 + 18)
  return `<rect x="${x}" y="${y}" width="${w}" height="21" rx="10.5" fill="${fill}"/><text x="${x + w / 2}" y="${y + 14.5}" font-size="11" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

/* Five points of a regular pentagon, first point at the top. */
function ringPoints(cx: number, cy: number, r: number): { x: number; y: number }[] {
  const pts: { x: number; y: number }[] = []
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5
    pts.push({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) })
  }
  return pts
}

/* Solution figure — the matching-to-cover construction on the five-ring,    */
/* in three snapshots: grab (0,1), grab (2,3), done with the optimum marked. */
function matchingToCoverSvg(): string {
  const W = 640, H = 230
  const r = 38
  const cx = [105, 320, 535]
  const cy = 122
  const edges: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]]
  const panels = [
    { title: 'grab rope (0,1): keep pins 0 and 1', dropped: new Set([1, 4]), cover: [true, true, false, false, false], optimum: false },
    { title: 'grab rope (2,3): keep pins 2 and 3', dropped: new Set([1, 2, 4]), cover: [true, true, true, true, false], optimum: false },
    { title: 'done: cover {0,1,2,3}; optimum {0,2,4}', dropped: new Set([1, 2, 4]), cover: [true, true, true, true, false], optimum: true },
  ]
  const optimum = [true, false, true, false, true]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  panels.forEach((p, k) => {
    const P = ringPoints(cx[k], cy, r)
    out += `<text x="${cx[k]}" y="24" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">${p.title}</text>`
    edges.forEach(([u, v], i) => {
      const grabbed = i === 0 || i === 2
      if (grabbed && (i === 0 || k >= 1)) {
        out += `<line x1="${P[u].x.toFixed(1)}" y1="${P[u].y.toFixed(1)}" x2="${P[v].x.toFixed(1)}" y2="${P[v].y.toFixed(1)}" stroke="#2563eb" stroke-width="4.5" stroke-linecap="round"/>`
      } else if (p.dropped.has(i)) {
        out += `<line x1="${P[u].x.toFixed(1)}" y1="${P[u].y.toFixed(1)}" x2="${P[v].x.toFixed(1)}" y2="${P[v].y.toFixed(1)}" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3"/>`
      } else {
        out += `<line x1="${P[u].x.toFixed(1)}" y1="${P[u].y.toFixed(1)}" x2="${P[v].x.toFixed(1)}" y2="${P[v].y.toFixed(1)}" stroke="#94a3b8" stroke-width="2"/>`
      }
    })
    P.forEach((pt, i) => {
      const kept = p.cover[i]
      out += `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="12" fill="${kept ? '#059669' : '#ffffff'}" stroke="${kept ? '#047857' : '#334155'}" stroke-width="2"/>`
      out += `<text x="${pt.x.toFixed(1)}" y="${(pt.y + 4.5).toFixed(1)}" font-size="12" font-weight="700" text-anchor="middle" fill="${kept ? '#ffffff' : '#334155'}">${i}</text>`
      if (p.optimum && optimum[i]) {
        out += `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="18" fill="none" stroke="#7c3aed" stroke-width="2" stroke-dasharray="4 3"/>`
      }
    })
    if (k === 0) out += `<text x="${cx[k]}" y="${cy + r + 26}" font-size="10.5" text-anchor="middle" fill="#64748b">ropes (1,2) and (4,0) drop</text>`
    if (k === 1) out += `<text x="${cx[k]}" y="${cy + r + 26}" font-size="10.5" text-anchor="middle" fill="#64748b">rope (3,4) drops; nothing is left</text>`
    if (k === 2) out += `<text x="${cx[k]}" y="${cy + r + 26}" font-size="10.5" text-anchor="middle" fill="#64748b">violet rings: the optimum {0,2,4}</text>`
  })
  out += `<line x1="20" y1="206" x2="52" y2="206" stroke="#2563eb" stroke-width="4.5" stroke-linecap="round"/><text x="60" y="210" font-size="10.5" fill="#334155">grabbed rope (matching)</text>`
  out += `<circle cx="212" cy="206" r="7" fill="#059669"/><text x="224" y="210" font-size="10.5" fill="#334155">pin kept by the recipe</text>`
  out += pill06c(390, 196, 'matching 2', '#dbeafe', '#1e293b')
  out += pill06c(486, 196, 'cover 4', '#dcfce7', '#047857')
  out += pill06c(566, 196, 'optimum 3', '#e2e8f0', '#1e293b')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Three snapshots of the five-ring. First: the rope between pins 0 and 1 is grabbed and both pins turn green. Second: the rope between pins 2 and 3 is grabbed and pins 2 and 3 turn green, so the cover has four pins. Third: the same cover, with violet rings marking the pins 0, 2 and 4 of the optimal cover of size 3.">${out}</svg>`
}

/* Solution figure — the double-tree walk on the square: each tree edge is    */
/* walked out (blue) and back (violet), then the shortcut skips the revisits. */
function doubleTreeWalkSvg(): string {
  const W = 640, H = 240
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs>`
  out += `<marker id="a06c-blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#2563eb"/></marker>`
  out += `<marker id="a06c-violet" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#7c3aed"/></marker>`
  out += `<marker id="a06c-green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#059669"/></marker>`
  out += `</defs>`
  const panels = [
    { title: 'The doubled walk: A → B → C → D → C → B → A = 24', sub: 'each tree edge twice: blue out, violet back', kind: 'walk' },
    { title: 'The shortcut tour: A → B → C → D → A = 16', sub: 'skip the revisits; straight home costs 4, not 12', kind: 'tour' },
  ]
  panels.forEach((p, i) => {
    const x0 = 120 + i * 300
    const L = x0 + 40, R = x0 + 150, T = 74, B = 184
    out += `<text x="${x0 + 95}" y="22" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">${p.title}</text>`
    out += `<text x="${x0 + 95}" y="40" font-size="10.5" text-anchor="middle" fill="#64748b">${p.sub}</text>`
    if (p.kind === 'walk') {
      out += `<line x1="${L}" y1="${T}" x2="${L}" y2="${B}" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5 4"/>`
      out += `<line x1="${L}" y1="${B - 3}" x2="${R}" y2="${B - 3}" stroke="#2563eb" stroke-width="2.5"/>`
      out += `<line x1="${R + 3}" y1="${B}" x2="${R + 3}" y2="${T}" stroke="#2563eb" stroke-width="2.5"/>`
      out += `<line x1="${R}" y1="${T - 3}" x2="${L + 10}" y2="${T - 3}" stroke="#2563eb" stroke-width="2.5" marker-end="url(#a06c-blue)"/>`
      out += `<line x1="${L}" y1="${T + 3}" x2="${R}" y2="${T + 3}" stroke="#7c3aed" stroke-width="2.5"/>`
      out += `<line x1="${R - 3}" y1="${T}" x2="${R - 3}" y2="${B}" stroke="#7c3aed" stroke-width="2.5"/>`
      out += `<line x1="${R}" y1="${B + 3}" x2="${L + 10}" y2="${B + 3}" stroke="#7c3aed" stroke-width="2.5" marker-end="url(#a06c-violet)"/>`
      // revisit markers: hollow at C and B, solid at D and A
      out += `<circle cx="${R}" cy="${T}" r="6" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/><text x="${R + 14}" y="${T - 4}" font-size="10.5" fill="#7c3aed">C again</text>`
      out += `<circle cx="${R}" cy="${B}" r="6" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/><text x="${R + 14}" y="${B + 4}" font-size="10.5" fill="#7c3aed">B again</text>`
      out += `<circle cx="${L}" cy="${T}" r="6" fill="#1e293b"/><text x="${L - 12}" y="${T - 6}" font-size="10.5" text-anchor="end" fill="#334155">D, first visit</text>`
      out += `<circle cx="${L}" cy="${B}" r="6" fill="#1e293b"/><text x="${L - 12}" y="${B + 4}" font-size="10.5" text-anchor="end" fill="#334155">A, start and end</text>`
    } else {
      out += `<line x1="${L}" y1="${B}" x2="${R - 14}" y2="${B}" stroke="#059669" stroke-width="4" stroke-linecap="round" marker-end="url(#a06c-green)"/>`
      out += `<line x1="${R}" y1="${B}" x2="${R}" y2="${T + 14}" stroke="#059669" stroke-width="4" stroke-linecap="round" marker-end="url(#a06c-green)"/>`
      out += `<line x1="${R}" y1="${T}" x2="${L + 14}" y2="${T}" stroke="#059669" stroke-width="4" stroke-linecap="round" marker-end="url(#a06c-green)"/>`
      out += `<line x1="${L}" y1="${T}" x2="${L}" y2="${B - 14}" stroke="#059669" stroke-width="4" stroke-linecap="round" marker-end="url(#a06c-green)"/>`
      out += `<text x="${L + 12}" y="${(T + B) / 2 + 4}" font-size="10.5" font-weight="700" fill="#047857">4</text>`
      const corners: [number, number, string][] = [[L, B, 'A'], [R, B, 'B'], [R, T, 'C'], [L, T, 'D']]
      corners.forEach(([x, y, n]) => {
        out += `<circle cx="${x}" cy="${y}" r="6" fill="#1e293b"/>`
        const lx = x === L ? x - 14 : x + 14
        const ly = y === B ? y + 20 : y - 10
        out += `<text x="${lx}" y="${ly}" font-size="10.5" font-weight="700" text-anchor="${x === L ? 'end' : 'start'}" fill="#334155">${n}</text>`
      })
    }
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Two panels of the square. Left: the doubled walk goes blue from A to B to C to D and violet back through C and B to A, each tree edge twice, for a length of 24; hollow dots mark C and B revisited. Right: the shortcut tour visits A, B, C and D once and returns straight home along the fourth side for a length of 16.">${out}</svg>`
}

/* Solution figure — the two knapsack fills: the density greedy's 18 against  */
/* the optimal 20, each as a ten-unit strip of weight.                         */
function knapsackFillSvg(): string {
  const W = 560, H = 160
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  const strip = (y: number, cells: { n: string; c: string; empty?: boolean }[], title: string, total: string, ink: string) => {
    let s = `<text x="20" y="${y - 6}" font-size="11" font-weight="700" fill="#1e293b">${title}</text>`
    cells.forEach((c, k) => {
      const x = 20 + k * 24
      s += `<rect x="${x}" y="${y}" width="22" height="22" rx="3" fill="${c.c}" stroke="${c.empty ? '#94a3b8' : 'none'}" stroke-width="1" stroke-dasharray="${c.empty ? '3 2' : '0'}"/>`
      if (!c.empty) s += `<text x="${x + 11}" y="${y + 15}" font-size="11" font-weight="700" text-anchor="middle" fill="#ffffff">${c.n}</text>`
    })
    s += `<text x="290" y="${y + 15}" font-size="11" font-weight="700" fill="${ink}">${total}</text>`
    return s
  }
  const greedy: { n: string; c: string; empty?: boolean }[] = []
  for (let k = 0; k < 5; k++) greedy.push({ n: 'A', c: '#2563eb' })
  for (let k = 0; k < 4; k++) greedy.push({ n: 'B', c: '#059669' })
  greedy.push({ n: '', c: '#e2e8f0', empty: true })
  const best: { n: string; c: string; empty?: boolean }[] = []
  for (let k = 0; k < 4; k++) best.push({ n: 'B', c: '#059669' })
  for (let k = 0; k < 6; k++) best.push({ n: 'C', c: '#7c3aed' })
  out += strip(50, greedy, 'density greedy: A then B, one unit spare', 'weight 9, joy 18', '#2563eb')
  out += `<text x="290" y="${50 + 34}" font-size="10.5" fill="#dc2626">C (6) and D (3) do not fit</text>`
  out += strip(108, best, '0/1 optimum: B together with C', 'weight 10, joy 20', '#047857')
  out += `<text x="20" y="148" font-size="10.5" fill="#64748b">each square is one unit of bag capacity; the bag holds ten</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Two strips of ten unit squares. The density greedy fills five squares with box A and four with box B, leaving one empty square: weight 9 and joy 18, because boxes C and D do not fit. The optimal pack fills four squares with box B and six with box C: weight 10 and joy 20.">${out}</svg>`
}

blocks06c = [
  { kind: 'exercises', title: 'Exercises: Approximation', sets: [
    { level: 'L1', questions: [
      { q: 'Run the cover-by-matching recipe on the five-ring C5 with ropes (0,1), (1,2), (2,3), (3,4), (4,0), grabbing the first rope still standing each time. Give the matching, the cover, the optimum and the ratio.',
        solution: [
          'Sol. Grab the first rope still standing, (0,1): pins 0 and 1 join the cover, and ropes (1,2) and (4,0) drop because they touch those pins.',
          'Now, the next rope still standing is (2,3): pins 2 and 3 join, and rope (3,4) drops. No rope remains, so the matching has 2 edges and the cover is {0,1,2,3} with 4 pins.',
          'So, find the optimum by hand: pins {0, 2, 4} touch all five ropes, while two pins can touch at most four ropes, so the optimum is 3.',
          'Hence the ratio is $4 / 3$, under the promise of 2: matching 2, cover 4, optimum 3, ratio 4/3 < 2.',
        ], answer: 'matching 2, cover 4, optimum 3, ratio 4/3 < 2', figures: [
          { caption: 'The matching-to-cover construction on the five-ring: each grabbed rope (blue) hands its two pins to the cover (green); the violet rings mark the optimal cover {0,2,4} of size 3.', svg: matchingToCoverSvg() },
        ] },
      { q: 'Run the cover-by-matching recipe on the triangle with ropes (0,1), (1,2), (2,0). Give the matching size, the cover and the optimum. Is the ratio within the promise?',
        solution: [
          'Sol. Grab rope (0,1): pins 0 and 1 join the cover, and both other ropes drop, because (1,2) touches pin 1 and (2,0) touches pin 0.',
          'Now, the matching has 1 edge and the cover {0,1} has 2 pins.',
          'So, check the optimum: no single pin touches all three ropes, so the perfect cover needs 2 pins, and 2 is enough.',
          'Hence cover 2 = optimum 2 and the ratio is 1, which is under the promise of 2: on the triangle the recipe is exactly optimal.',
        ], answer: 'matching 1, cover 2 = optimum 2, ratio 1, within the promise' },
      { q: 'The square witness has houses at (0,0), (4,0), (4,4), (0,4) and a minimum spanning tree of weight 12. Compute the doubled walk, the shortcut tour and the general ceiling $2 \\times \\mathrm{OPT}$. Which number does the recipe actually return?',
        solution: [
          'Sol. The doubled walk uses each of the three tree edges exactly twice, so it costs $2 \\times 12 = 24$.',
          'Now, list the houses in first-visit order, A, B, C, D, and walk home along the fourth side: the shortcut tour costs $4 + 4 + 4 + 4 = 16$.',
          'So, the optimal tour is 16, because every tour has four edges of length at least 4, and the promised ceiling is $2 \\times 16 = 32$.',
          'Hence the recipe returns the tour of 16, which equals the optimum; the raw walk of 24 already sat under the ceiling, at $24 / 16 = 1.5$ times the optimum.',
        ], answer: 'doubled walk 24, shortcut tour 16 (the returned tour), ceiling 32', figures: [
          { caption: 'The double-tree walk: blue out along A, B, C, D and violet back through C and B to A, so each tree edge is walked twice for 24. The shortcut tour skips the hollow revisits and returns straight home for 16.', svg: doubleTreeWalkSvg() },
        ] },
      { q: 'Run greedy set cover on the universe {1,2,3,4,5,6} with the sets {1,2,3,4}, {3,4,5,6}, {5,6} and {1,2}. Which set is chosen first, which second, and how many sets are in the final cover?',
        solution: [
          'Sol. In round one the four sets would add 4, 4, 2 and 2 uncovered chores, so the first set in the list, {1,2,3,4}, is chosen and chores 5 and 6 remain.',
          'Now, in round two the sets would add 0, 2, 2 and 0, so the first to reach 2, {3,4,5,6}, is chosen and every chore is covered.',
          'So, the cover is [{1,2,3,4},{3,4,5,6}] with 2 sets.',
          'Hence greedy stops after two choices, and since no single set covers all six chores, 2 is also the optimum.',
        ], answer: 'first {1,2,3,4}, second {3,4,5,6}; the cover has 2 sets, equal to the optimum' },
    ] },
    { level: 'L2', questions: [
      { q: 'A bag holds 10 units. Boxes: A weighs 5 and brings joy 10, B weighs 4 and brings 8, C weighs 6 and brings 12, D weighs 3 and brings 3. Compute the four densities, run the density greedy, and find the 0/1 optimum.',
        solution: [
          'Sol. The densities are joy divided by weight: A $10 / 5 = 2.0$, B $8 / 4 = 2.0$, C $12 / 6 = 2.0$ and D $3 / 3 = 1.0$.',
          'Now, pack in density order: A uses 5 units for joy 10, then B uses 4 more for joy 18 and weight 9. C needs 6 units and D needs 3, and only 1 unit remains, so neither fits.',
          'So, check packs by hand: B with C weighs $4 + 6 = 10$ and earns $8 + 12 = 20$, and no other legal pack reaches 20, so the 0/1 optimum is 20.',
          'Hence the density greedy earns 18 while the optimum is 20: nine tenths on this bag, with no promise in general.',
        ], answer: 'densities [2.0, 2.0, 2.0, 1.0]; density greedy 18; 0/1 optimum 20', figures: [
          { caption: 'The two fills of the ten-unit bag: the density greedy packs A then B for joy 18 and leaves one unit unused; the optimal pack fills the bag with B and C for joy 20.', svg: knapsackFillSvg() },
        ] },
      { q: 'A bag holds 10 units. A feather weighs 1 and brings joy 2; a big box weighs 10 and brings joy 10. What does the density greedy earn, what is the optimum, and what happens to the ratio if the bag and the box both grow to weight $W$?',
        solution: [
          'Sol. The feather has density $2 / 1 = 2.0$ and the box has density $10 / 10 = 1.0$, so the greedy packs the feather first and earns 2.',
          'Now, the box needs 10 units and only 9 remain, so it stays out. The optimum takes the box alone and earns 10.',
          'So, the ratio of optimum to greedy is $10 / 2 = 5$: the greedy earned one fifth of what was possible.',
          'Hence if the bag and the box both have weight $W$, the greedy still earns 2 while the optimum is $W$, so the ratio $W / 2$ grows without limit and no constant promise exists.',
        ], answer: 'greedy 2, optimum 10, ratio 5; in general the ratio is W/2, which is unbounded' },
      { q: 'The harmonic bound for greedy set cover on a universe of 6 elements is $H_6$. Compute $H_6$ as a fraction and as a decimal, compute $\\ln 6$, and state the largest number of sets the greedy may pick when the optimum uses 2 sets.',
        solution: [
          'Sol. Add the six blocks: $H_6 = 1 + 1/2 + 1/3 + 1/4 + 1/5 + 1/6 = 49/20 = 2.45$.',
          'Now, the natural logarithm is $\\ln 6 = 1.791759$, which sits under $H_6$, just as the approximation $H_6 \\approx \\ln 6 + 0.5772$ predicts.',
          'So, multiply the promise by the optimum: $2.45 \\times 2 = 4.9$, and a count of sets is a whole number.',
          'Hence the greedy may pick at most 4 sets on such an instance, while on our six chores it picked only 2.',
        ], answer: 'H₆ = 49/20 = 2.45, ln 6 = 1.791759; at most 4 sets when the optimum is 2' },
      { q: 'On some graph the cover-by-matching recipe grabs a maximal matching of 3 edges. How many vertices does its cover have? If the true optimum has 4 vertices, what is the ratio, and is it within the promise?',
        solution: [
          'Sol. Every grabbed edge contributes its two endpoints, so the cover has $2 \\times 3 = 6$ vertices.',
          'Now, the matching is the sizing stick: every vertex cover needs at least 3 vertices, and this graph\'s optimum has 4, which respects the stick.',
          'So, the ratio of the recipe to the optimum is $6 / 4 = 3 / 2$.',
          'Hence the ratio 1.5 is under the promise of 2, and the recipe kept 2 more vertices than necessary.',
        ], answer: 'cover 6 vertices; ratio 6/4 = 1.5, within the promise of 2' },
    ] },
    { level: 'L3', questions: [
      { q: 'Prove that the cover-by-matching recipe is a 2-approximation: show that the grabbed edges form a matching, that the returned cover has twice as many vertices as the matching has edges, and that every vertex cover has at least one vertex per grabbed edge.',
        solution: [
          'Sol. When an edge $(u, v)$ is grabbed, every edge touching $u$ or $v$ is deleted at once, so no later grab can use $u$ or $v$; hence the grabbed edges share no endpoint and form a matching $M$.',
          'Now, each grabbed edge adds exactly its two endpoints to $C$, and no vertex is added twice, so $|C| = 2\\,|M|$.',
          'So, take any vertex cover, in particular an optimal one: each grabbed edge must be covered, so the cover contains at least one endpoint of every edge of $M$, and because those edges are disjoint the chosen endpoints are all different.',
          'Hence the optimum has at least $|M|$ vertices, and $|C| = 2\\,|M| \\le 2 \\times \\mathrm{OPT}$, so the recipe is a 2-approximation.',
        ], answer: '|C| = 2|M| and the optimum has at least |M| vertices, hence |C| is at most twice the optimum: a 2-approximation' },
      { q: 'Prove that the double-tree tour is a 2-approximation for TSP whenever the costs satisfy the triangle inequality.',
        solution: [
          'Sol. Delete any one edge from an optimal tour; what remains is a spanning tree, so it costs at least as much as a minimum spanning tree, and $c(T) \\le \\mathrm{OPT}$.',
          'Now, the doubled walk traverses each tree edge exactly twice, so it costs $2 \\cdot c(T) \\le 2 \\cdot \\mathrm{OPT}$.',
          'So, the shortcut tour replaces each detour through an already-visited vertex by a direct edge, and the triangle inequality says the direct edge costs no more than the detour; hence the tour costs at most the walk.',
          'Hence tour $\\le$ walk $= 2 \\cdot c(T) \\le 2 \\cdot \\mathrm{OPT}$, and the recipe runs in polynomial time, so it is a 2-approximation.',
        ], answer: 'tour is at most 2 times the tree weight, which is at most 2 times the optimum: a 2-approximation' },
      { q: 'Show that if TSP without the triangle inequality had a polynomial-time $\\rho$-approximation for some constant $\\rho$, then P = NP. Use this construction: give every edge of a graph $G$ with $n$ vertices the cost 1, and every pair that is not an edge the cost $M = \\rho n + 1$.',
        solution: [
          'Sol. Suppose a fast recipe promised the constant ratio $\\rho$. Build the complete graph on the vertices of $G$ with cost 1 on every edge of $G$ and cost $M = \\rho n + 1$ on every pair that is not an edge.',
          'Now, if $G$ has a Hamiltonian cycle, that cycle is a tour of cost $n$, so the optimum is $n$ and the recipe returns a tour of cost at most $\\rho \\times n$.',
          'So, a tour that uses even one non-edge costs at least $M + (n - 1) = \\rho n + n$, which is more than $\\rho \\times n$; therefore the returned tour uses only edges of $G$ and is a Hamiltonian cycle of $G$.',
          'Hence the returned tour costs at most $\\rho n$ exactly when $G$ has a Hamiltonian cycle, so the recipe would decide that NP-complete question in polynomial time, and P = NP.',
        ], answer: 'a tour within the ratio can only use edges of G, so the recipe would decide Hamiltonian cycle fast; no constant ratio exists unless P = NP' },
      { q: 'On the bag of capacity 10 with boxes A (5,10), B (4,8), C (6,12), D (3,3), show that the fractional optimum, where boxes may be cut, is 20, the same as the 0/1 optimum, while the density greedy earns 18. Explain why this does not contradict the feather-and-box failure.',
        solution: [
          'Sol. In the fractional bag, take all of A and all of B for weight 9 and joy 18, then cut 1 unit from the densest remaining box C, whose density is 2.0, for 2 more joy: the fractional total is 20.',
          'Now, a fractional pack can never earn less than any whole-box pack, and the whole-box pack B with C already earns 20, so the fractional optimum is exactly 20.',
          'So, the density greedy, forced to keep boxes whole, stops at 18 and cannot take the 1-unit slice of C that would complete the fractional pack.',
          'Hence the 18 is nine tenths of the optimum on this bag by luck: in the feather-and-box bag the same rule earns 2 against an optimum of 10, so one good instance does not make a promise.',
        ], answer: 'fractional optimum 20 = 0/1 optimum 20; the whole-box greedy earns 18 here, which is luck rather than a guarantee' },
    ] },
  ] },
]
}

let blocks07a: Block[]
{ // seat 07 part a (CS RUN 79 swarm)

/* ================================================================== */
/* 9.7 THE DOORSTEP: THE PROOF THEORY — CS RUN 79, seat alg07, part A.   */
/* Born-ELI5 per protocol amendment 17 (COMMON_SPEC.md). Every number    */
/* below was computed by pin_check_alg9.py (section 9.7) BEFORE any      */
/* prose was written: 2^10 = 1024; 2^20 = 1,048,576; 2^50 ~ 1.1259e15;   */
/* 10! = 3,628,800; at one operation per nanosecond 2^30 ~ 1.074 s,      */
/* 2^40 ~ 1099.5 s and 2^64 ~ 584.5 years; the crossover seed reads      */
/* 10^2 = 100 < 2^10 = 1024. CLRS 3e ch.34 is the structural ground      */
/* (study, never reproduce); every roster, number and figure here is     */
/* our engine's. SVG law: sanctioned palette only, every svg carries     */
/* aria-label, no caret inside SVG text (Unicode superscripts only), no  */
/* raw angle bracket in SVG text, pill width computed from the label.    */
/* ================================================================== */

/* A small pill whose width grows with its label (never a fixed box). */
function pill07a(x: number, y: number, label: string, fill: string, ink: string): string {
  const w = Math.round(label.length * 6.3 + 18)
  return `<rect x="${x}" y="${y}" width="${w}" height="21" rx="10.5" fill="${fill}"/><text x="${x + w / 2}" y="${y + 14.5}" font-size="11" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

/* Body figure 1 — the doorstep: one door, two errands. Left, finding   */
/* from nothing: a street of doors, no fast key known. Right, checking   */
/* a handed answer: a short tick list that settles the claim quickly.    */
function doorStepSvg(): string {
  const W = 640
  const H = 332
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs>`
  out += `<marker id="a07a-green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#059669"/></marker>`
  out += `<marker id="a07a-red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#dc2626"/></marker>`
  out += `</defs>`
  out += `<text x="${W / 2}" y="24" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">One doorstep, two errands: find the answer from nothing, or check a handed one</text>`
  /* left zone — the street of doors */
  out += `<text x="106" y="50" font-size="11" font-weight="700" text-anchor="middle" fill="#dc2626">FINDING (no hint)</text>`
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 8; c++) {
      const x = 30 + c * 22
      const y = 62 + r * 30
      const open = r === 1 && c === 5
      out += `<rect x="${x}" y="${y}" width="16" height="24" rx="2" fill="${open ? '#059669' : '#e2e8f0'}" stroke="${open ? '#047857' : '#94a3b8'}" stroke-width="1"/>`
      out += `<circle cx="${x + 12.5}" cy="${y + 12}" r="1.4" fill="${open ? '#ffffff' : '#94a3b8'}"/>`
    }
  }
  out += `<text x="106" y="196" font-size="10.5" text-anchor="middle" fill="#64748b">walk the street until one opens —</text>`
  out += `<text x="106" y="210" font-size="10.5" text-anchor="middle" fill="#64748b">2¹⁰ = 1024 doors on our witness</text>`
  out += pill07a(46, 222, 'no fast key known', '#fee2e2', '#dc2626')
  out += `<line x1="186" y1="150" x2="258" y2="150" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#a07a-red)"/>`
  /* centre — the door on its doorstep */
  out += `<text x="320" y="66" font-size="11" font-weight="700" text-anchor="middle" fill="#334155">the answer room</text>`
  out += `<rect x="272" y="80" width="96" height="140" rx="6" fill="#334155"/>`
  out += `<rect x="286" y="94" width="68" height="50" rx="4" fill="#1e293b"/>`
  out += `<circle cx="352" cy="168" r="4.5" fill="#e2e8f0"/>`
  out += `<rect x="248" y="220" width="144" height="12" rx="3" fill="#cbd5e1"/>`
  out += `<rect x="236" y="232" width="168" height="12" rx="3" fill="#e2e8f0"/>`
  out += `<text x="320" y="260" font-size="10.5" text-anchor="middle" fill="#64748b">the doorstep</text>`
  /* right zone — the handed answer */
  out += `<text x="534" y="50" font-size="11" font-weight="700" text-anchor="middle" fill="#047857">CHECKING (answer handed over)</text>`
  out += `<rect x="449" y="62" width="170" height="104" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<text x="461" y="82" font-size="11" font-weight="700" fill="#334155">finished attempt</text>`
  const ticks = ['every bead present', 'pattern matches', 'clasp closes']
  ticks.forEach((t, i) => {
    const y = 98 + i * 22
    out += `<circle cx="470" cy="${y}" r="7" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>`
    out += `<path d="M466 ${y} L469.5 ${y + 3.5} L474.5 ${y - 3.5}" stroke="#059669" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    out += `<text x="484" y="${y + 4}" font-size="10.5" fill="#334155">${t}</text>`
  })
  out += `<line x1="449" y1="150" x2="374" y2="150" stroke="#059669" stroke-width="2.5" marker-end="url(#a07a-green)"/>`
  out += `<text x="534" y="186" font-size="10.5" text-anchor="middle" fill="#64748b">tick the short list, then knock —</text>`
  out += `<text x="534" y="200" font-size="10.5" text-anchor="middle" fill="#64748b">checking stays quick</text>`
  out += pill07a(468, 212, 'the check-fast key', '#dcfce7', '#047857')
  /* bottom band — the two clubs */
  out += pill07a(137, 282, 'P — the find-fast club', '#dbeafe', '#1e293b')
  out += pill07a(334, 282, 'NP — the check-fast club', '#dcfce7', '#047857')
  out += `<text x="${W / 2}" y="318" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">easy to check, possibly hard to find — that is the doorstep</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A door labelled the answer room stands on a small doorstep. On the left, a street of thirty-two small doors, one of them green, represents finding with no hint: the ten-switch witness has 1024 doors in total and no fast key is known. On the right, a card titled finished attempt carries three ticked checks, and a green arrow leads from the card to the door: checking a handed answer stays quick. Below sit two pills, P the find-fast club and NP the check-fast club.">${out}</svg>`
}

/* Body figure 2 — the exponent census on a digit ladder. Bar length is   */
/* the number of digits (a log scale), the only honest way to let 1024   */
/* and 1.1259e15 share one picture.                                      */
function censusLadderSvg(): string {
  const W = 640
  const H = 302
  const rows = [
    { label: '2¹⁰ = 1024', value: Math.log10(1024), digits: '4 digits', fill: '#2563eb' },
    { label: '2²⁰ = 1,048,576', value: Math.log10(1048576), digits: '7 digits', fill: '#2563eb' },
    { label: '10! = 3,628,800', value: Math.log10(3628800), digits: '7 digits', fill: '#7c3aed' },
    { label: '2³⁰ = 1,073,741,824', value: Math.log10(2 ** 30), digits: '10 digits', fill: '#2563eb' },
    { label: '2⁴⁰ = 1,099,511,627,776', value: Math.log10(2 ** 40), digits: '13 digits', fill: '#2563eb' },
    { label: '2⁵⁰ ~ 1.1259e15', value: Math.log10(1.1259e15), digits: '16 digits', fill: '#2563eb' },
  ]
  const x0 = 170
  const x1 = 618
  const logMin = 2
  const logMax = 16
  const sx = (v: number) => x0 + ((v - logMin) * (x1 - x0)) / (logMax - logMin)
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The exponent census on a digit ladder — a bar shows how many digits the number carries</text>`
  const decades = [
    { v: 3, t: '10³' },
    { v: 6, t: '10⁶' },
    { v: 9, t: '10⁹' },
    { v: 12, t: '10¹²' },
    { v: 15, t: '10¹⁵' },
  ]
  decades.forEach((d) => {
    const x = sx(d.v)
    out += `<line x1="${x.toFixed(1)}" y1="54" x2="${x.toFixed(1)}" y2="244" stroke="#e2e8f0" stroke-width="1"/>`
    out += `<text x="${x.toFixed(1)}" y="46" font-size="10.5" text-anchor="middle" fill="#94a3b8">${d.t}</text>`
  })
  rows.forEach((r, i) => {
    const y = 60 + i * 32
    const w = sx(r.value) - x0
    out += `<text x="${x0 - 10}" y="${y + 14}" font-size="10.5" font-weight="700" text-anchor="end" fill="#334155">${r.label}</text>`
    out += `<rect x="${x0}" y="${y}" width="${w.toFixed(1)}" height="20" rx="5" fill="${r.fill}"/>`
    out += `<text x="${(x0 + w + 7).toFixed(1)}" y="${y + 14}" font-size="10.5" fill="#64748b">${r.digits}</text>`
  })
  out += `<text x="${W / 2}" y="272" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">ten more switches multiply the count by 1024 — that is the ladder rhythm</text>`
  out += `<text x="${W / 2}" y="290" font-size="10.5" text-anchor="middle" fill="#64748b">the factorial 10! = 3,628,800 slots between 2²¹ = 2,097,152 and 2²² = 4,194,304</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Six horizontal bars on a digit ladder. Two to the tenth, 1024, carries four digits. Two to the twentieth, 1,048,576, carries seven digits. Ten factorial, 3,628,800, also carries seven digits and sits between two to the twenty-first and two to the twenty-second. Two to the thirtieth carries ten digits, two to the fortieth carries thirteen, and two to the fiftieth, about 1.1259 times ten to the fifteenth, carries sixteen. Every extra ten switches multiplies the count by 1024.">${out}</svg>`
}

/* Body figure 3 — the exponential race at one operation per nanosecond.  */
/* Logarithmic vertical axis: waiting time. The three pinned markers sit  */
/* on the curve of 2ⁿ nanoseconds: n = 30, n = 40 and n = 64.             */
function raceCurveSvg(): string {
  const W = 640
  const H = 332
  const x0 = 84
  const x1 = 612
  const yBot = 274
  const yTop = 60
  const nMin = 10
  const nMax = 70
  const l2 = Math.log10(2)
  const sx = (n: number) => x0 + ((n - nMin) * (x1 - x0)) / (nMax - nMin)
  const sy = (n: number) => yBot - ((n * l2) * (yBot - yTop)) / (nMax * l2)
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The exponential race at one operation per nanosecond</text>`
  out += `<text x="20" y="48" font-size="10.5" fill="#64748b">waiting time, logarithmic — every band is a hundredfold jump</text>`
  /* gridlines: one second, one day, one year */
  const marks = [
    { lg: 9, t: '1 s' },
    { lg: Math.log10(86400e9), t: '1 day' },
    { lg: Math.log10(31557600e9), t: '1 year' },
  ]
  marks.forEach((m) => {
    const y = yBot - (m.lg * (yBot - yTop)) / (nMax * l2)
    out += `<line x1="${x0}" y1="${y.toFixed(1)}" x2="${x1}" y2="${y.toFixed(1)}" stroke="#e2e8f0" stroke-width="1"/>`
    out += `<text x="${x0 - 8}" y="${(y + 3.5).toFixed(1)}" font-size="10.5" text-anchor="end" fill="#94a3b8">${m.t}</text>`
  })
  /* axes */
  out += `<line x1="${x0}" y1="${yTop}" x2="${x0}" y2="${yBot}" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<line x1="${x0}" y1="${yBot}" x2="${x1}" y2="${yBot}" stroke="#94a3b8" stroke-width="1.5"/>`
  const pts: string[] = []
  for (let n = nMin; n <= nMax; n++) pts.push(`${sx(n).toFixed(1)},${sy(n).toFixed(1)}`)
  out += `<polyline points="${pts.join(' ')}" fill="none" stroke="#2563eb" stroke-width="2.5"/>`
  /* the three pinned markers */
  const pins = [
    { n: 30, t: '2³⁰ ~ 1.074 s', fill: '#2563eb' },
    { n: 40, t: '2⁴⁰ ~ 1099.5 s', fill: '#7c3aed' },
    { n: 64, t: '2⁶⁴ ~ 584.5 years', fill: '#dc2626' },
  ]
  pins.forEach((p) => {
    const x = sx(p.n)
    const y = sy(p.n)
    out += `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x.toFixed(1)}" y2="${yBot}" stroke="${p.fill}" stroke-width="1.5" stroke-dasharray="4 3"/>`
    out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.5" fill="${p.fill}" stroke="#ffffff" stroke-width="1.5"/>`
    const px = Math.min(Math.max(x - 55, 20), W - 140)
    out += pill07a(px, y - 38, p.t, p.fill === '#dc2626' ? '#fee2e2' : p.fill === '#7c3aed' ? '#dbeafe' : '#dbeafe', p.fill === '#dc2626' ? '#dc2626' : '#1e293b')
  })
  out += `<text x="${(x0 + x1) / 2}" y="306" font-size="11" font-weight="700" text-anchor="middle" fill="#334155">number of switches n</text>`
  out += `<text x="${(x0 + x1) / 2}" y="322" font-size="10.5" text-anchor="middle" fill="#64748b">the curve is 2ⁿ nanoseconds: a machine 1024 times faster buys exactly ten more switches</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A rising curve on logarithmic axes shows waiting time against the number of switches at one operation per nanosecond. Faint lines mark one second, one day and one year. Three markers sit on the curve: two to the thirtieth takes about 1.074 seconds, two to the fortieth takes about 1099.5 seconds, and two to the sixty-fourth takes about 584.5 years.">${out}</svg>`
}

/* Body figure 4 — the crossover seed drawn honestly: one 32 by 32 grid  */
/* holds 2¹⁰ = 1024 cells; the 10 by 10 blue block holds n² = 100 of    */
/* them. At n = 10 the tidy square is a tenth of the doubling count.     */
function hundredVersusThousandSvg(): string {
  const W = 640
  const H = 404
  const cell = 9
  const gx = 176
  const gy = 68
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">One grid, two counts: the whole board holds 2¹⁰ = 1024 cells, the blue block n² = 100</text>`
  for (let r = 0; r < 32; r++) {
    for (let c = 0; c < 32; c++) {
      const blue = r < 10 && c < 10
      out += `<rect x="${gx + c * cell}" y="${gy + r * cell}" width="${cell}" height="${cell}" fill="${blue ? '#2563eb' : '#fee2e2'}" stroke="#ffffff" stroke-width="0.6"/>`
    }
  }
  out += `<rect x="${gx}" y="${gy}" width="${10 * cell}" height="${10 * cell}" fill="none" stroke="#1e293b" stroke-width="1.5"/>`
  out += `<line x1="122" y1="102" x2="${gx - 4}" y2="${gy + 45}" stroke="#64748b" stroke-width="1"/>`
  out += `<text x="20" y="96" font-size="12" font-weight="700" fill="#2563eb">n² = 100</text>`
  out += `<text x="20" y="112" font-size="10.5" fill="#334155">a 10 × 10 block —</text>`
  out += `<text x="20" y="126" font-size="10.5" fill="#334155">the tidy square at n = 10</text>`
  out += `<text x="${gx + 16 * cell}" y="58" font-size="11" font-weight="700" text-anchor="middle" fill="#dc2626">the whole board: 2¹⁰ = 1024 cells</text>`
  out += `<text x="${gx + 32 * cell + 14}" y="200" font-size="12" font-weight="700" fill="#dc2626">924 cells</text>`
  out += `<text x="${gx + 32 * cell + 14}" y="216" font-size="10.5" fill="#64748b">belong to 2¹⁰ alone</text>`
  out += `<text x="${W / 2}" y="388" font-size="10.5" text-anchor="middle" fill="#64748b">the blue square is all of n² at n = 10 — the pink sea is what the doubling family adds</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A 32 by 32 grid of 1024 small squares. The 10 by 10 block in the top left corner, 100 squares, is blue: that is n squared at n equals ten. The remaining 924 squares are pale red: they are what the count 2 to the tenth adds on top.">${out}</svg>`
}

blocks07a = [
  { kind: 'para', text: 'Picture a locked room at the top of the stairs. Inside sits one treasure: the answer to a puzzle. On the floor lie two keys. One key is small and green, and everyone owns a copy of it. The other key is huge and red, and nobody has ever found it. That is the whole story of this lesson in four sentences. Checking an answer is easy. Finding the answer from nothing is hard. The easy key is called *verifying*. The missing key is called *solving*.' },
  { kind: 'para', text: 'Here is the same idea at the kitchen table. You hand me a finished jigsaw. I glance along the edges. Every piece sits snug against its neighbours. In ten seconds I say: yes, this puzzle is finished, and finished correctly. Now take every piece away. Dump the whole box on the table. Solve the jigsaw yourself. That costs an afternoon. The *checking* was quick. The *finding* was not. Same puzzle. Same pieces. Two very different jobs.' },
  { kind: 'para', text: 'Computer science gives the two jobs two names. A problem you can *solve* quickly belongs to a club called **P**. A problem whose answer you can *check* quickly belongs to a club called **NP**. The clubs are not rivals. They are two shelves in one toy cupboard. And the deep question — the question with a million-dollar prize hanging over it — is whether the two shelves secretly hold the very same toys.' },
  { kind: 'heading', text: 'Two Keys at One Door' },
  { kind: 'figure', caption: 'The doorstep picture. Left, finding: with no hint you may walk the whole street — $2^{10}$ = 1024 doors on our ten-switch witness — and no fast key is known. Right, checking: a finished attempt arrives with a short list, and one tick per line settles it. P is the find-fast club; NP is the check-fast club.', svg: doorStepSvg() },
  { kind: 'callout', tone: 'definition', title: 'Polynomial time', text: 'An algorithm is said to run in polynomial time if, on every input of size $n$, it halts after at most $c \\cdot n^k$ steps, where $c$ and $k$ are fixed constants. In five-year-old words: as the puzzle grows, the work grows like a tidy school line — the line may get longer, but it never doubles just because one more child arrives.' },
  { kind: 'para', text: 'Why do we trust polynomial time so blindly? Because tidy growth survives everything we do to it. Glue two tidy jobs together and the result is still tidy. Nest one tidy job inside another and the degree climbs a little, but the gentle shape survives. A family of recipes that stays gentle under glue and nesting is a family you can actually build with. That is the quiet reason P is the good neighbourhood.' },
  { kind: 'callout', tone: 'definition', title: 'The class P', text: 'A decision problem is said to be in P if some algorithm decides it — it answers yes or no, correctly, on every input — in polynomial time. In five-year-old words: P is the find-fast club. Hand a member of P its worst afternoon and it still comes home quickly, carrying the whole answer, not just a nod.' },
  { kind: 'para', text: 'Plenty of kitchen-table chores live in P. Sorting a shelf of books is in P. Matching socks from two drawers is in P. Multiplying two numbers is in P. Most of this book so far has been a long tour of P — the good neighbourhood where recipes finish before bedtime.' },
  { kind: 'callout', tone: 'definition', title: 'The class NP', text: 'A decision problem is said to be in NP if every yes-instance comes with a certificate — a hint of polynomial length — that a polynomial-time checker can verify. In five-year-old words: NP is the check-fast club. You may not be able to *build* the bracelet. But if someone hands you a finished one, you can count the beads and tick the pattern in no time.' },
  { kind: 'para', text: 'The word *certificate* deserves its own moment, because it sounds scarier than it is. A certificate is just the claimed answer, written down. For a jigsaw it is the finished puzzle. For a bracelet it is the strung beads. For a true-false puzzle it is the list of choices — this switch up, that switch down. The checker never searches. The checker only inspects what was handed over.' },
  { kind: 'callout', tone: 'theorem', title: 'P sits inside NP', text: 'Every problem in P is also a problem in NP. A fast finder is automatically a fast checker: the checker may ignore the certificate, run the finder, and repeat its verdict. In five-year-old words: whoever can bake the cake can certainly check the cake. Whether the reverse holds — whether every checkable problem is also findable fast, whether P = NP — is the open question. Nobody knows. Not your teacher. Not this book.' },
  { kind: 'terms', items: [
    { term: 'decision problem', def: 'A question whose only allowed answers are yes or no — is this shelf sorted, is this bracelet complete? Optimization wishes are peeled down to decision questions before the theory touches them.' },
    { term: 'polynomial time', def: 'Work that grows as a fixed power of the input size, $n^k$ — the tidy family. Doubling the input multiplies the work by a fixed factor, never worse.' },
    { term: 'P', def: 'The find-fast club: decision problems an algorithm can always settle in polynomial time. Sorting, searching and multiplying all live here.' },
    { term: 'NP', def: 'The check-fast club: decision problems whose yes-answers carry a certificate a polynomial-time checker can confirm. The N stands for nondeterministic, but the honest nickname is: the answers you can check fast.' },
    { term: 'certificate', def: 'The written-down claimed answer handed to a checker — the finished jigsaw, the beaded string, the list of switch settings. It promises nothing until it is checked.' },
    { term: 'exponential time', def: 'Work that grows like $2^n$ or $10!$ — the doubling family. Add one switch and the work doubles; add ten and it multiplies by 1024.' },
  ] },
  { kind: 'heading', text: 'The Exponent Census' },
  { kind: 'para', text: 'Time to meet the monster honestly. The monster is not vague. It is countable. Fix the rule first: every new switch doubles the number of possibilities. Ten switches carve $2^{10}$ possibilities. The engine writes the headcount plainly: **$2^{10}$ = 1024**.' },
  { kind: 'para', text: 'Now add switches and watch the digits fall. Twenty switches: **$2^{20}$ = 1,048,576** — a million and a hair. Fifty switches: **$2^{50}$ ~ 1.1259e15** — a number so wide it barely fits on the page. And the factorial cousin is just as fierce: **10! = 3,628,800** ways to line up ten toys. These four counts are the census of this lesson, and every one of them was computed before a word of this prose existed.' },
  { kind: 'equation', latex: '2^{10} = 1024, \\qquad 2^{20} = 1{,}048{,}576, \\qquad 2^{50} \\approx 1.1259 \\times 10^{15}, \\qquad 10! = 3{,}628{,}800', note: 'The exponent census — our engine\'s four headcounts. Every value is exact except $2^{50}$, which is rounded to 1.1259e15.' },
  { kind: 'figure', caption: 'The census on a digit ladder. A bar\'s length is the number of digits, not the number itself — the only honest way to let 1024 and 1.1259e15 share one picture. The factorial 10! = 3,628,800 slots between $2^{21}$ = 2,097,152 and $2^{22}$ = 4,194,304: factorials grow exponential-grade fast.', svg: censusLadderSvg() },
  { kind: 'para', text: 'Say the ladder out loud and the rhythm appears by itself. Ten more switches, and the count multiplies by 1024. One thousand and twenty-four at ten switches. Over a million at twenty. Over a billion at thirty. A trillion and change at forty. A quadrillion at fifty. The ladder never rests, and the rhythm never changes.' },
  { kind: 'heading', text: 'One Operation per Nanosecond' },
  { kind: 'para', text: 'Counts are dry, so buy a clock. Imagine a very patient machine that performs exactly one operation per nanosecond — one step every billionth of a second. That is roughly a billion steps each second, which is a honest speed for a small chip. Our engine pushed the whole census through this clock. Three of the readings are worth memorising.' },
  { kind: 'equation', latex: 'T(n) = 2^n \\text{ nanoseconds at one op per ns} \\quad\\Longrightarrow\\quad 2^{30} \\approx 1.074\\ \\text{s}, \\quad 2^{40} \\approx 1099.5\\ \\text{s}, \\quad 2^{64} \\approx 584.5\\ \\text{years}', note: 'At 1 op/ns the census turns into a clock: $2^{30}$ ~ 1.074 s, $2^{40}$ ~ 1099.5 s, $2^{64}$ ~ 584.5 years. Three markers, one curve.' },
  { kind: 'para', text: 'Read the three readings slowly. Thirty switches: **$2^{30}$ ~ 1.074 s** — one noisy second. Forty switches: **$2^{40}$ ~ 1099.5 s** — eighteen minutes and a bit. Sixty-four switches: **$2^{64}$ ~ 584.5 years at 1 op/ns** — more than five centuries of waiting. The switches grew gently: thirty, forty, sixty-four. The waiting exploded.' },
  { kind: 'derivation', title: 'From $2^{64}$ steps to 584.5 years', statement: 'Our machine performs one operation per nanosecond. How long, then, is a brute-force run of $2^{64}$ operations? Walk the units down one at a time and watch the number stay honest.', steps: [
    { label: 'Count the operations', formula: '2^{64} = 18{,}446{,}744{,}073{,}709{,}551{,}616', explanation: 'The engine writes the full headcount first: about $1.8 \\times 10^{19}$ operations, with no rounding yet.' },
    { label: 'Turn nanoseconds into seconds', formula: '\\frac{2^{64}}{10^{9}} \\approx 1.8447 \\times 10^{10}\\ \\text{s}', explanation: 'Now, one second holds one billion nanoseconds, so divide by $10^{9}$: about 18.4 billion seconds remain.' },
    { label: 'Turn seconds into days', formula: '\\frac{1.8447 \\times 10^{10}}{86{,}400} \\approx 213{,}504\\ \\text{days}', explanation: 'So, one day holds 86,400 seconds, and the pile shrinks to about 213,504 days.' },
    { label: 'Turn days into years', formula: '\\frac{213{,}504}{365.25} \\approx 584.5\\ \\text{years}', explanation: 'Hence a year holds, on average, 365.25 days. Divide once more and the verdict stands.' },
  ], result: 'A run of $2^{64}$ operations at one operation per nanosecond takes about 584.5 years — the pinned reading $2^{64}$ ~ 584.5 years at 1 op/ns.' },
  { kind: 'figure', caption: 'The exponential race at one operation per nanosecond. The horizontal axis counts switches, n; the vertical axis is logarithmic, so every band is a hundredfold jump in waiting. The three markers are pinned: $2^{30}$ ~ 1.074 s, $2^{40}$ ~ 1099.5 s, and $2^{64}$ ~ 584.5 years.', svg: raceCurveSvg() },
  { kind: 'para', text: 'Look at the curve and feel the trap. From thirty switches to forty, the height grows by a factor of 1024 — the ladder rhythm again. A computer a thousand times faster buys you exactly ten more switches. Not a hundred. Ten. Exponents eat every gift you hand them, and they stay hungry.' },
  { kind: 'callout', tone: 'insight', title: 'Why the census matters', text: 'A recipe that doubles with every switch is not rescued by a faster machine — it is merely postponed. The honest fix is a cleverer recipe, not a bigger piggy bank. That is why this chapter is called the limits and the frontier: the census draws the limit, and cleverness is the frontier.' },
  { kind: 'figure', caption: 'The crossover seed at n = 10, drawn honestly. The full 32 by 32 board holds $2^{10}$ = 1024 cells; the blue 10 by 10 block holds just $10^{2}$ = 100 of them. At ten switches the tidy square n² is a tenth of the doubling count.', svg: hundredVersusThousandSvg() },
  { kind: 'para', text: 'Here is the seed of a surprise. At n = 10 the tidy square wins the race: **$10^{2}$ = 100 < $2^{10}$ = 1024**. The small polynomial beats the exponential, ten times over. Hold that fact gently, because the next stretch of this lesson flips it: a fatter polynomial loses very badly at the very same n = 10. The label *polynomial* is a promise about the distant future. It is not a promise about this afternoon.' },
  { kind: 'callout', tone: 'warn', title: 'Labels are not sizes', text: 'A common slip: reading *polynomial* as *small* and *exponential* as *large* at every size. The census says otherwise. At n = 10, n² = 100 while $2^{10}$ = 1024 — the polynomial is the smaller pile. Size and label are different questions. Always count before you trust a name.' },
]
}

let blocks07b: Block[]
{ // seat 07 part b (CS RUN 79 swarm)

/* ================================================================== */
/* 9.7 THE DOORSTEP: THE PROOF THEORY — CS RUN 79, seat alg07, part B.   */
/* Part two: the crossover witness (10^2 = 100 < 2^10 = 1024, yet        */
/* n^10 = 10^10 at n = 10), the witness reduction SAT -> 3-SAT           */
/* (3 literals per clause, 8 assignments per clause, 1024 total,        */
/* 30 checks to verify, at most 10 auxiliary variables per clause),      */
/* the historical pins Cook-Levin 1971 and Karp 1972 (21 problems),      */
/* the doorstep hand-off, the 5x5 quiz pinned [0,3,4,2,2] and the       */
/* formula cards. All numbers are our engine's (pin_check_alg9.py       */
/* section 9.7). SVG law as in part A: sanctioned palette, aria-label   */
/* on every svg, Unicode superscripts only inside SVG text.              */
/* ================================================================== */

/* A small pill whose width grows with its label (never a fixed box). */
function pill07b(x: number, y: number, label: string, fill: string, ink: string): string {
  const w = Math.round(label.length * 6.3 + 18)
  return `<rect x="${x}" y="${y}" width="${w}" height="21" rx="10.5" fill="${fill}"/><text x="${x + w / 2}" y="${y + 14.5}" font-size="11" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

/* Body figure 5 — the crossover witness: three bars at n = 10 on a      */
/* logarithmic height scale. n² = 100 dips under the dashed 1024 line,  */
/* 2¹⁰ = 1024 sits on it, and n¹⁰ = 10,000,000,000 towers above.         */
function crossOverSvg(): string {
  const W = 640
  const H = 336
  const base = 252
  const top = 72
  const scale = (base - top) / 10.5
  const bars = [
    { cx: 150, lg: Math.log10(100), value: '100', name: 'n² at n = 10', sub: 'the tidy square', fill: '#2563eb' },
    { cx: 320, lg: Math.log10(1024), value: '1024', name: '2ⁿ at n = 10', sub: 'the doubling family', fill: '#dc2626' },
    { cx: 490, lg: 10, value: '10,000,000,000', name: 'n¹⁰ at n = 10', sub: 'the fat polynomial', fill: '#7c3aed' },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">Same playground, three racers: the crossover witness at n = 10</text>`
  out += `<text x="${W / 2}" y="44" font-size="10.5" text-anchor="middle" fill="#64748b">bar heights on a logarithmic scale — one band is a tenfold jump</text>`
  const lineY = base - Math.log10(1024) * scale
  out += `<line x1="56" y1="${lineY.toFixed(1)}" x2="622" y2="${lineY.toFixed(1)}" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="6 4"/>`
  out += `<text x="546" y="${(lineY - 6).toFixed(1)}" font-size="10.5" fill="#dc2626">the 2¹⁰ = 1024 line</text>`
  bars.forEach((b) => {
    const h = b.lg * scale
    const y = base - h
    out += `<rect x="${b.cx - 48}" y="${y.toFixed(1)}" width="96" height="${h.toFixed(1)}" rx="5" fill="${b.fill}"/>`
    out += `<text x="${b.cx}" y="${(y - 7).toFixed(1)}" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">${b.value}</text>`
    out += `<text x="${b.cx}" y="274" font-size="11" font-weight="700" text-anchor="middle" fill="#334155">${b.name}</text>`
    out += `<text x="${b.cx}" y="290" font-size="10.5" text-anchor="middle" fill="#64748b">${b.sub}</text>`
  })
  out += `<line x1="56" y1="${base}" x2="622" y2="${base}" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<text x="${W / 2}" y="316" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">at the same n = 10 the small power wins the race and the big power loses it</text>`
  out += `<text x="${W / 2}" y="330" font-size="10.5" text-anchor="middle" fill="#64748b">that is why constants and exponents both matter — count, never guess</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Three bars measured at n equals ten on a logarithmic height scale. The blue bar, n squared, is 100 and dips below the dashed 1024 line. The red bar, 2 to the n, is exactly 1024 and sits on the line. The violet bar, n to the tenth, is ten billion and towers far above it. The small power beats the exponential at n equals ten, and the big power loses to it.">${out}</svg>`
}

/* Body figure 6 — the clause-to-gadget reduction sketch. A five-literal */
/* clause splits into three 3-literal clauses chained by two helper      */
/* switches y₁ and y₂: the shape of the SAT-to-3-SAT translation.        */
function gadgetSvg(): string {
  const W = 640
  const H = 312
  const chip = (x: number, y: number, label: string, helper: boolean): number => {
    const w = Math.round(label.length * 6.3 + 14)
    out += `<rect x="${x}" y="${y}" width="${w}" height="22" rx="11" fill="${helper ? '#fef9c3' : '#ffffff'}" stroke="${helper ? '#7c3aed' : '#2563eb'}" stroke-width="1.5"/>`
    out += `<text x="${x + w / 2}" y="${y + 15}" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">${label}</text>`
    return w
  }
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a07b-violet" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#7c3aed"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The clause-to-gadget reduction: one wide clause becomes a chain of small ones</text>`
  out += `<rect x="70" y="50" width="500" height="38" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>`
  out += `<text x="320" y="74" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">a wide clause: l₁ ∨ l₂ ∨ l₃ ∨ l₄ ∨ l₅ — five literals</text>`
  out += `<line x1="320" y1="88" x2="320" y2="116" stroke="#7c3aed" stroke-width="2.5" marker-end="url(#a07b-violet)"/>`
  out += `<text x="334" y="108" font-size="10.5" fill="#7c3aed">split with helper switches y₁ and y₂</text>`
  const boxes = [
    { x: 25, chips: ['l₁', 'l₂', 'y₁'] },
    { x: 227, chips: ['¬y₁', 'l₃', 'y₂'] },
    { x: 429, chips: ['¬y₂', 'l₄', 'l₅'] },
  ]
  boxes.forEach((b) => {
    out += `<rect x="${b.x}" y="122" width="186" height="66" rx="8" fill="#dbeafe" stroke="#94a3b8" stroke-width="1"/>`
    let cx = b.x + 14
    b.chips.forEach((label, i) => {
      const helper = label.startsWith('y') || label.startsWith('¬')
      const w = chip(cx, 136, label, helper)
      cx += w
      if (i < 2) {
        out += `<text x="${cx + 9}" y="151" font-size="11" fill="#64748b">∨</text>`
        cx += 26
      }
    })
    out += `<text x="${b.x + 93}" y="176" font-size="10.5" text-anchor="middle" fill="#64748b">a clause of exactly 3 literals</text>`
  })
  out += `<text x="${W / 2}" y="216" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">a k-literal clause becomes k − 2 clauses of 3 literals, using k − 3 auxiliary variables</text>`
  out += `<text x="${W / 2}" y="236" font-size="10.5" text-anchor="middle" fill="#64748b">our engine budgets at most 10 auxiliary variables per clause — any clause up to 13 literals tames</text>`
  out += pill07b(141, 256, 'yes stays yes — no stays no: the promise of a reduction', '#dcfce7', '#047857')
  out += `<text x="${W / 2}" y="300" font-size="10.5" text-anchor="middle" fill="#64748b">the helper switches are fresh: they appear in no other clause, so they cannot disturb the rest</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The reduction gadget. A wide clause with five literals becomes three clauses of three literals. The first holds l one, l two and the helper y one. The second holds not y one, l three and the helper y two. The third holds not y two, l four and l five. Two helper switches are used, and the yes-or-no answer is preserved.">${out}</svg>`
}

/* Body figure 7 — the verify-in-30-checks flow. A handed assignment of  */
/* ten settings walks ten clause rows of three ticks each and earns the  */
/* green stamp: 10 clauses × 3 literals = 30 checks.                     */
function verifyFlowSvg(): string {
  const W = 640
  const H = 312
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a07b-blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#2563eb"/></marker><marker id="a07b-green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#059669"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">Verify one handed assignment: 10 clauses × 3 literals = 30 checks</text>`
  out += `<rect x="24" y="88" width="128" height="104" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>`
  out += `<text x="88" y="112" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">a handed</text>`
  out += `<text x="88" y="128" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">assignment</text>`
  out += `<text x="88" y="152" font-size="10.5" text-anchor="middle" fill="#64748b">10 settings,</text>`
  out += `<text x="88" y="168" font-size="10.5" text-anchor="middle" fill="#64748b">one per switch</text>`
  out += `<line x1="152" y1="140" x2="220" y2="140" stroke="#2563eb" stroke-width="2.5" marker-end="url(#a07b-blue)"/>`
  out += `<line x1="228" y1="76" x2="228" y2="229" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<line x1="222" y1="76" x2="234" y2="76" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<line x1="222" y1="229" x2="234" y2="229" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<text x="216" y="156" font-size="10.5" text-anchor="end" fill="#64748b">10 clauses</text>`
  out += `<text x="284" y="66" font-size="10.5" text-anchor="middle" fill="#64748b">3 checks per clause</text>`
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 3; c++) {
      const cx = 246 + c * 34
      const cy = 82 + r * 17
      out += `<circle cx="${cx}" cy="${cy}" r="6.5" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>`
      out += `<path d="M${cx - 3.5} ${cy} L${cx - 0.5} ${cy + 3} L${cx + 4.5} ${cy - 3.5}" stroke="#059669" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    }
  }
  out += `<line x1="326" y1="155" x2="384" y2="155" stroke="#059669" stroke-width="2.5" marker-end="url(#a07b-green)"/>`
  out += `<rect x="392" y="112" width="170" height="86" rx="12" fill="#dcfce7" stroke="#047857" stroke-width="2.5"/>`
  out += `<text x="477" y="146" font-size="12" font-weight="700" text-anchor="middle" fill="#047857">all 30 checks pass</text>`
  out += `<text x="477" y="168" font-size="10.5" text-anchor="middle" fill="#047857">the assignment is verified</text>`
  out += `<text x="392" y="222" font-size="10.5" fill="#dc2626">one failing check ends the walk:</text>`
  out += `<text x="392" y="236" font-size="10.5" fill="#dc2626">stop early — the answer is no</text>`
  out += `<text x="${W / 2}" y="266" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">10 clauses × 3 literals = 30 checks to verify one assignment</text>`
  out += `<text x="${W / 2}" y="286" font-size="10.5" text-anchor="middle" fill="#64748b">checking is a stroll; finding may be the expedition — the checker never searches, it only ticks</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The checking flow. A handed assignment of ten settings enters a grid of ten clause rows, each with three ticked literal checks, thirty checks in all, and comes out through a green arrow to a stamp reading all 30 checks pass. A note adds that one failing check ends the walk early with the answer no.">${out}</svg>`
}

/* Body figure 8 — the historical timeline: Cook-Levin 1971, Karp 1972   */
/* (21 problems), and the doorstep where this lesson hands over the map. */
function timelineSvg(): string {
  const W = 640
  const H = 292
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a07b-grey" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#64748b"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">Two years that built the doorstep — then the hand-off</text>`
  out += `<line x1="60" y1="150" x2="580" y2="150" stroke="#94a3b8" stroke-width="2.5"/>`
  out += `<line x1="170" y1="150" x2="300" y2="150" stroke="#64748b" stroke-width="2" marker-end="url(#a07b-grey)"/>`
  out += `<line x1="350" y1="150" x2="494" y2="150" stroke="#64748b" stroke-width="2" marker-end="url(#a07b-grey)"/>`
  out += `<circle cx="150" cy="150" r="9" fill="#2563eb" stroke="#ffffff" stroke-width="2"/>`
  out += `<text x="150" y="122" font-size="14" font-weight="700" text-anchor="middle" fill="#1e293b">1971</text>`
  out += `<text x="150" y="178" font-size="11" font-weight="700" text-anchor="middle" fill="#2563eb">Cook-Levin 1971</text>`
  out += `<text x="150" y="194" font-size="10.5" text-anchor="middle" fill="#334155">SAT is NP-complete —</text>`
  out += `<text x="150" y="208" font-size="10.5" text-anchor="middle" fill="#334155">the first anchor</text>`
  out += `<circle cx="330" cy="150" r="9" fill="#7c3aed" stroke="#ffffff" stroke-width="2"/>`
  out += `<text x="330" y="122" font-size="14" font-weight="700" text-anchor="middle" fill="#1e293b">1972</text>`
  out += `<text x="330" y="178" font-size="11" font-weight="700" text-anchor="middle" fill="#7c3aed">Karp 1972 (21 problems)</text>`
  out += `<text x="330" y="194" font-size="10.5" text-anchor="middle" fill="#334155">hardness becomes portable —</text>`
  out += `<text x="330" y="208" font-size="10.5" text-anchor="middle" fill="#334155">twenty-one reductions</text>`
  out += `<rect x="508" y="128" width="24" height="44" rx="3" fill="#334155"/>`
  out += `<circle cx="526" cy="152" r="2" fill="#e2e8f0"/>`
  out += `<rect x="502" y="172" width="36" height="6" rx="2" fill="#cbd5e1"/>`
  out += `<text x="520" y="122" font-size="14" font-weight="700" text-anchor="middle" fill="#dc2626">today</text>`
  out += `<text x="520" y="194" font-size="11" font-weight="700" text-anchor="middle" fill="#dc2626">the doorstep</text>`
  out += `<text x="520" y="208" font-size="10.5" text-anchor="middle" fill="#334155">this book hands you the map;</text>`
  out += `<text x="520" y="222" font-size="10.5" text-anchor="middle" fill="#334155">the proof theory lives next door</text>`
  out += `<text x="${W / 2}" y="266" font-size="10.5" text-anchor="middle" fill="#64748b">the dates are exact pins: Cook-Levin 1971, Karp 1972 (21 problems) — the proofs live behind the door</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A timeline with three stations. In 1971, Cook and Levin prove satisfiability NP-complete, the first anchor. In 1972, Karp reduces it to 21 problems, and hardness becomes portable. A third station drawn as a small door marks today, the doorstep where this lesson hands over the map and the proof theory lives next door.">${out}</svg>`
}

blocks07b = [
  { kind: 'heading', text: 'The Crossover Witness' },
  { kind: 'para', text: 'Return to the kitchen table. Last stretch, the tidy square won the race at n = 10. Say it once more, because the engine pins it: at n = 10, **$10^{2}$ = 100 < $2^{10}$ = 1024**. One hundred against one thousand and twenty-four. The polynomial is the smaller pile of chores. Good. Remember the blue block in the grid.' },
  { kind: 'para', text: 'Now meet the other polynomial. Keep the same n = 10 and raise the power to ten: **$n^{10}$ = $10^{10}$ at n = 10**. That is ten billion. Against the exponential\'s 1024, this polynomial loses by a factor of nearly ten million. The giant, this time, is the one wearing the polynomial badge.' },
  { kind: 'figure', caption: 'The crossover witness at n = 10, all three bars on one logarithmic scale. The blue bar n² = 100 dips under the dashed 1024 line. The red bar 2ⁿ = 1024 sits on it. The violet bar n¹⁰ = 10,000,000,000 towers above both. Small power wins, big power loses, same afternoon.', svg: crossOverSvg() },
  { kind: 'equation', latex: 'n = 10: \\quad 10^2 = 100 \\;<\\; 2^{10} = 1024, \\qquad \\text{yet} \\qquad n^{10} = 10^{10} \\;\\gg\\; 2^{10} = 1024', note: 'Both facts live at the same n = 10. A small power beats the exponential; a big power loses to it. Constants and exponents both matter.' },
  { kind: 'callout', tone: 'warn', title: 'Polynomial does not mean small', text: 'A common slip is reading *polynomial* as *small at every size*. At n = 10 the degree-two polynomial n² = 100 beats $2^{10}$ = 1024, while the degree-ten polynomial $n^{10}$ = $10^{10}$ loses to it. In five-year-old words: a big kid and a small kid can both wear the same team shirt — the shirt does not tell you who wins the race. The label is a promise about the distant future; the count is what you feel today.' },
  { kind: 'para', text: 'Which one wins in the end? The exponential. Always. Grow n far enough and $2^n$ swamps any fixed $n^k$ — that is the theorem the labels encode, and it is a real theorem. But *far enough* can be very far away, and at n = 10 the honest answer is: count, do not guess. That is the whole crossover witness. Two truths, one playground, no contradiction — only a lesson about trusting arithmetic over adjectives.' },
  { kind: 'heading', text: 'A Witness Reduction: from SAT to 3-SAT' },
  { kind: 'para', text: 'Now for the second witness — the one that shows how hardness gets *passed along* like a hot potato. Meet **SAT**, the satisfiability problem. Name-and-gloss: SAT is the puzzle of a story written with true-false switches. Each switch is a variable. The story is a bundle of clauses joined by *and*. A clause is a short list joined by *or*. The question is narrow: does one setting of the switches make every clause true at once? A setting that works is called a **satisfying assignment**.' },
  { kind: 'para', text: 'And meet **3-SAT**, the same game with one rule tightened: every clause must hold exactly **3 literals per clause**. A *literal* is a switch or its flip — the switch up, or the switch down. That is the whole difference. One rule, one line, and the problem becomes the most famous member of the hardest club.' },
  { kind: 'para', text: 'Count the small pieces first — the engine insists on it. The three literals of one clause rest on at most three switches, so a clause carries **8 assignments per clause**: $2^3 = 8$. But the whole formula is stricter than any single clause. With ten variables there are **$2^{10}$ = 1024 total** settings, and the clauses must all be happy *together*. That togetherness is exactly where the difficulty lives.' },
  { kind: 'figure', caption: 'The clause-to-gadget reduction sketch. A five-literal clause splits into three clauses of exactly 3 literals per clause, chained by two fresh helper switches. In general a k-literal clause becomes k − 2 clauses using k − 3 auxiliary variables — and our engine budgets at most 10 auxiliary variables per clause.', svg: gadgetSvg() },
  { kind: 'para', text: 'Here is the reduction sketch in slow motion — the toy machine that turns one problem into another. Take a long clause with k literals. It is too wide for 3-SAT. So build a gadget: introduce helper switches — **auxiliary variables** — and chain the literals into small 3-literal clauses joined by the helpers. A clause of k literals becomes k − 2 clauses of 3 literals, using k − 3 auxiliary variables. Our engine budgets **at most 10 auxiliary variables per clause** — enough to tame any clause of up to 13 literals.' },
  { kind: 'list', marker: 'roman', items: [
    'The translation runs in polynomial time — the gadget builder is quick, or the whole trick collapses.',
    'Yes stays yes — a satisfying assignment for the original formula turns into one for the gadget.',
    'No stays no — if the original formula is unsatisfiable, no assignment satisfies the gadget.',
  ] },
  { kind: 'para', text: 'Those three promises are the entire contract of a reduction. Keep them and you may carry hardness from an old problem to a new one, like carrying a flame from one candle to the next. Break any one of them and the flame dies in the wind. The theory course behind the door spends whole weeks on keeping such promises airtight.' },
  { kind: 'figure', caption: 'The verify-in-30-checks flow. A handed assignment of ten settings walks ten clause rows, three ticks per row, and earns the green stamp: 10 clauses × 3 literals = 30 checks. One failing check ends the walk early with a no.', svg: verifyFlowSvg() },
  { kind: 'para', text: 'Watch the checking side do its gentle work. Take a 10-variable 3-CNF with 10 clauses. Someone hands you an assignment — ten settings, written down. Verify it: **30 checks to verify** — 10 clauses × 3 literals = 30 look-ups, one per literal. Each check asks one small question: is this literal true under the setting? Thirty ticks, and the verdict is yours.' },
  { kind: 'example', title: 'Verify one assignment in 30 checks', steps: [
    'Sol. Take the handed assignment — ten written settings, one per variable — and walk the clauses one at a time.',
    'Now, open the first clause: it holds 3 literals, so spend 3 checks, one per literal, and the clause passes the moment any literal reads true.',
    'So, repeat for all 10 clauses: each costs at most 3 checks, and the ledger fills to 10 × 3 = 30 checks.',
    'Hence one full assignment verifies in 30 checks — polynomial, gentle, and completely independent of how hard the assignment was to find.',
  ], answer: 'one assignment of the 10-clause witness verifies in 30 checks' },
  { kind: 'para', text: 'Feel the asymmetry with your hands. Verifying one assignment: 30 checks. Finding one by brute force: up to 1024 assignments, 30 checks each — 30,720 checks on the worst afternoon, and the census tells you what happens when the variable count grows. Checking is a stroll in the park. Finding, maybe, is the expedition. Nobody has proven the expedition is necessary. Nobody has found a shortcut either.' },
  { kind: 'table', caption: 'The pinned registers of this lesson — every one computed by our engine before a word of prose was written.', head: ['register', 'value', 'what it counts'], rows: [
    ['exponent census', '$2^{10}$ = 1024', 'settings of ten switches'],
    ['exponent census', '$2^{20}$ = 1,048,576', 'settings of twenty switches'],
    ['exponent census', '$2^{50}$ ~ 1.1259e15', 'settings of fifty switches'],
    ['factorial census', '10! = 3,628,800', 'orders of ten toys in a row'],
    ['the clock at 1 op/ns', '$2^{30}$ ~ 1.074 s', 'one noisy second'],
    ['the clock at 1 op/ns', '$2^{40}$ ~ 1099.5 s', 'about eighteen minutes'],
    ['the clock at 1 op/ns', '$2^{64}$ ~ 584.5 years at 1 op/ns', 'more than five centuries'],
    ['the clause rule', '3 literals per clause', 'the tightening that makes 3-SAT'],
    ['the clause count', '8 assignments per clause', 'the 2³ settings of one clause'],
    ['the formula count', '1024 total', 'assignments of ten variables'],
    ['the checking cost', '30 checks to verify', '10 clauses × 3 literals'],
    ['the reduction budget', '10 auxiliary variables per clause', 'our SAT to 3-SAT gadget'],
  ] },
  { kind: 'heading', text: 'The Historical Pins' },
  { kind: 'callout', tone: 'historical', title: 'Two years that built the doorstep', text: 'In **Cook-Levin 1971**, Stephen Cook and Leonid Levin showed, independently, that satisfiability is NP-complete — the first problem proven to be as hard as everything in NP, the anchor for every reduction to come. In **Karp 1972 (21 problems)**, Richard Karp reduced that anchor to twenty-one famous problems in one paper, and the hardest club suddenly had a crowd. Keep the dates exact in your notes: 1971 for the first proof, 1972 for the twenty-one. The proofs themselves live behind the door this lesson stops at.' },
  { kind: 'figure', caption: 'The historical timeline. The two pins stand exact — Cook-Levin 1971 and Karp 1972 (21 problems) — and then the line reaches the doorstep: this book hands over the map, and the proof theory lives next door.', svg: timelineSvg() },
  { kind: 'para', text: 'Why should a baker care about two old years? Because they made hardness *portable*. Before 1971, calling a problem hard was an opinion, backed by a feeling. After 1972, you can prove your problem is at least as hard as a known anchor — using a reduction, the same gadget game we sketched from SAT to 3-SAT. A feeling became a certificate. That is the tool this lesson only points at; the theory course behind the door sharpens it until it cuts.' },
  { kind: 'callout', tone: 'exam', title: 'Exam map', text: 'GATE-style papers lean on the NP and NP-hard pole: the definitions of P and NP, what a certificate must satisfy, the direction of a reduction, and small counting numericals like our 30-check verification or the $2^{30}$ ~ 1.074 s clock reading. These are exam-style patterns written fresh for this lesson in the GATE manner — none of them is a question from a real past paper, and this book will never claim otherwise.' },
  { kind: 'heading', text: 'The Doorstep Hand-Off' },
  { kind: 'para', text: 'So here you stand, exactly on the doorstep. This book is a book of *recipes* — sorting, matching, hashing, dynamic programming, approximation. The proof theory behind P and NP — completeness, the Cook-Levin machinery, the fine print that keeps reductions airtight — belongs to another shelf altogether: the Theory of Computation course. This lesson does not pretend to open that door. It does something humbler and more useful: it hands you the map.' },
  { kind: 'para', text: 'And the map is honest. You now know what P means: the find-fast club. You know what NP means: the check-fast club. You know why checking beats finding on a brute-force afternoon — 30 checks against 1024 assignments. You know why the exponent census makes the stakes real: $2^{30}$ ~ 1.074 s today, $2^{64}$ ~ 584.5 years tomorrow. And you know the two dates that turned a fog into a science. That is a full pocket of map for one lesson.' },
  { kind: 'callout', tone: 'insight', title: 'The doorstep itself', text: 'The door did not open today, and that is not failure — it is honesty. You now know why *easy to check, hard to find* is a precise statement and not a shrug. When you meet NP-complete problems in an exam hall or a theory course, you will know exactly what the words cost: 1024 assignments here, 584.5 years there. The map is yours. The territory begins behind the door.' },
  { kind: 'para', text: 'One last picture to carry away. The green key sits in every pocket: checking is polynomial, warm, and ours. The red key is still missing: finding fast is a dream that nobody has proven impossible. Between the two, the doorstep — and the wisest sentence written on it: *nobody knows yet*. Say that sentence without embarrassment. It took Cook, Levin and Karp to earn it.' },
  { kind: 'formula', name: 'The class P', latex: 'P = \\{\\, L : \\text{an algorithm decides } L \\text{ in } O(n^k) \\text{ steps for some fixed } k \\,\\}', note: 'The find-fast club. Sorting, searching, multiplying — most of this book lives here.' },
  { kind: 'formula', name: 'The class NP', latex: '\\text{NP} = \\{\\, L : \\text{every yes-instance of } L \\text{ has a certificate checkable in } O(n^k) \\text{ steps} \\,\\}', note: 'The check-fast club. The honest nickname: the answers you can check fast.' },
  { kind: 'formula', name: 'The exponent census', latex: '2^{10} = 1024, \\qquad 2^{20} = 1{,}048{,}576, \\qquad 2^{50} \\approx 1.1259 \\times 10^{15}, \\qquad 10! = 3{,}628{,}800', note: 'Four headcounts from our engine. Ten more switches multiply the count by 1024.' },
  { kind: 'formula', name: 'The clock at one op per ns', latex: '2^{30} \\approx 1.074\\ \\text{s}, \\qquad 2^{40} \\approx 1099.5\\ \\text{s}, \\qquad 2^{64} \\approx 584.5\\ \\text{years}', note: 'At 1 op/ns. A machine 1024 times faster buys exactly ten more switches.' },
  { kind: 'formula', name: 'The verification cost', latex: 'm \\text{ clauses} \\times 3 \\text{ literals} = 3m \\text{ checks}, \\qquad 10 \\times 3 = 30', note: 'Checking one assignment of the 10-clause witness costs 30 checks; a brute-force sweep of all 1024 total assignments costs 30,720.' },
  { kind: 'formula', name: 'The reduction budget', latex: 'k \\text{ literals} \\;\\Longrightarrow\\; (k - 2) \\text{ clauses of 3 literals with } (k - 3) \\text{ auxiliary variables}', note: 'Our engine budgets at most 10 auxiliary variables per clause — any clause of up to 13 literals tames.' },
  { kind: 'quiz', title: 'Doorstep quiz', items: [
    { q: 'Which sentence describes the class NP exactly?', options: [
      'Decision problems whose yes-answers carry a certificate that a polynomial-time checker can verify',
      'Decision problems that an algorithm can always solve in polynomial time',
      'Problems that no computer will ever be able to solve',
      'Problems whose answers need exponential time just to be checked',
      'Only the problems that appear in the Karp 1972 list',
    ], answer: 0, explain: 'NP is the check-fast club: a yes-answer arrives with a certificate, and a polynomial-time checker confirms it. The second option describes P, the find-fast club. The fourth flips the promise backwards — checking is exactly what NP makes cheap. The third and fifth invent definitions the theory never wrote.' },
    { q: 'Our clock performs one operation per nanosecond. About how long does a brute-force run of $2^{40}$ operations take?', options: [
      'About 1.074 seconds',
      'About 584.5 years',
      'About 30 microseconds',
      'About 1099.5 seconds',
      'About 3,628,800 seconds',
    ], answer: 3, explain: 'The engine pinned it: $2^{40}$ ~ 1099.5 s at 1 op/ns — eighteen minutes and a half. The 1.074 s belongs to $2^{30}$, the 584.5 years to $2^{64}$, and 3,628,800 is the factorial 10!, a count of toy orders, not a clock reading. The microseconds figure was invented purely as a distractor.' },
    { q: 'A 10-variable 3-CNF formula has 10 clauses. Verifying one handed assignment costs how many single-literal checks?', options: [
      '8',
      '1024',
      '10',
      '3',
      '30',
    ], answer: 4, explain: 'Each clause holds 3 literals per clause and ten clauses wait in line, so the checker spends 10 × 3 = 30 checks — the pinned 30 checks to verify. The 8 counts the assignments per clause, the 1024 counts the total assignments, the 10 counts clauses, and the 3 counts literals in one clause: every smaller number is a true register answering a different question.' },
    { q: 'At n = 10, which comparison is true?', options: [
      '$2^{10}$ = 1024 < $10^{2}$ = 100',
      '$n^{10}$ = $10^{10}$ < $2^{10}$ = 1024',
      '$10^{2}$ = 100 < $2^{10}$ = 1024',
      '$10^{2}$ = 100 = $2^{10}$ = 1024',
      '$2^{10}$ = 1024 < 10',
    ], answer: 2, explain: 'The pinned crossover reads $10^{2}$ = 100 < $2^{10}$ = 1024: at n = 10 the small polynomial wins the race. The first option reverses that inequality, the second reverses the other true fact ($n^{10}$ = $10^{10}$ towers over 1024), the fourth denies the gap entirely, and the fifth is false by a mile.' },
    { q: 'In our SAT-to-3-SAT sketch, how many auxiliary variables does the engine budget per clause at most?', options: [
      '3, one per literal',
      '8, one per assignment of a clause',
      '10',
      '30, one per check',
      '1024, one per assignment',
    ], answer: 2, explain: 'The budget is at most 10 auxiliary variables per clause — enough for any clause of up to 13 literals, since a k-literal clause needs k − 3 helpers. The 3 counts literals per clause, the 8 counts assignments per clause, the 30 counts the checks to verify, and the 1024 counts the total assignments: all pinned registers, all answering other questions.' },
  ] },
]
}

let blocks07c: Block[]
{ // seat 07 part c (CS RUN 79 swarm)

/* ================================================================== */
/* 9.7 THE DOORSTEP: THE PROOF THEORY — CS RUN 79, seat alg07, part C.   */
/* The exercises block: L1 / L2 / L3 with 4 + 4 + 4 questions, every      */
/* solution a Sol. / Now, / So, / Hence staircase of full sentences with  */
/* a terminal Hence line and no step numbers. Every number re-derives     */
/* from the pinned registers (2^10 = 1024; 2^20 = 1,048,576;              */
/* 2^50 ~ 1.1259e15; 10! = 3,628,800; 2^30 ~ 1.074 s; 2^40 ~ 1099.5 s;    */
/* 2^64 ~ 584.5 years at 1 op/ns; 3 literals per clause; 8 assignments   */
/* per clause; 1024 total; 30 checks to verify; at most 10 auxiliary     */
/* variables per clause) or from the exercise-only witnesses checked     */
/* by hand: 1024 × 30 = 30,720 checks; 1099.5 × 1024 ≈ 1,125,900 s;       */
/* 10! between 2^21 = 2,097,152 and 2^22 = 4,194,304; 31,557,600 s/yr.    */
/* Two solution figures: the 2^n census walk and the assignment-        */
/* verification walk. SVG law as in parts A and B.                        */
/* ================================================================== */

/* Solution figure — the 2^n census walk: three stairs at n = 30, 40, 50, */
/* each stair ten switches taller and 1024 times longer, at 1 op/ns.      */
function censusWalkSvg(): string {
  const W = 640
  const H = 310
  const base = 252
  const scale = 26
  const stairs = [
    { x: 70, lg: Math.log10(1.074), top: '2³⁰ ~ 1.074 s', n: 'n = 30', fill: '#2563eb' },
    { x: 250, lg: Math.log10(1099.5), top: '2⁴⁰ ~ 1099.5 s', n: 'n = 40', fill: '#7c3aed' },
    { x: 430, lg: Math.log10(1125900), top: '2⁵⁰ ~ 1,125,900 s', n: 'n = 50', fill: '#dc2626' },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a07c-grey" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#64748b"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The census walk: every stair is ten switches taller — and 1024 times longer</text>`
  stairs.forEach((s) => {
    const h = Math.max(s.lg * scale, 14)
    const y = base - h
    out += `<rect x="${s.x}" y="${y.toFixed(1)}" width="140" height="${h.toFixed(1)}" rx="5" fill="${s.fill}"/>`
    out += `<text x="${s.x + 70}" y="${(y - 10).toFixed(1)}" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">${s.top}</text>`
    out += `<text x="${s.x + 70}" y="272" font-size="10.5" text-anchor="middle" fill="#64748b">${s.n}</text>`
  })
  out += `<line x1="214" y1="230" x2="246" y2="184" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#a07c-grey)"/>`
  out += `<line x1="394" y1="164" x2="426" y2="112" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#a07c-grey)"/>`
  out += `<rect x="196" y="148" width="62" height="21" rx="10.5" fill="#dbeafe"/><text x="227" y="162.5" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">× 1024</text>`
  out += `<rect x="376" y="66" width="62" height="21" rx="10.5" fill="#dbeafe"/><text x="407" y="80.5" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">× 1024</text>`
  out += `<text x="${W / 2}" y="294" font-size="10.5" text-anchor="middle" fill="#64748b">each stair multiplies the wait by 2¹⁰ = 1024 — the ladder rhythm at one operation per nanosecond</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Three stairs of a walk at one operation per nanosecond. The first stair, 2 to the thirtieth, waits about 1.074 seconds. The second, 2 to the fortieth, waits about 1099.5 seconds, which is 1024 times the first. The third, 2 to the fiftieth, waits about 1,125,900 seconds, near thirteen days, which is 1024 times the second.">${out}</svg>`
}

/* Solution figure — the assignment-verification walk: the handed list of */
/* ten switch settings, the ten clause rows of three ticks, and the       */
/* arithmetic 10 × 3 = 30 checks that earns the stamp.                    */
function verifyGridSvg(): string {
  const W = 640
  const H = 306
  const settings = ['up', 'down', 'up', 'up', 'down', 'up', 'down', 'down', 'up', 'down']
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a07c-blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#2563eb"/></marker><marker id="a07c-green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#059669"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The assignment-verification walk: ten clause rows, three ticks each, thirty checks</text>`
  out += `<rect x="20" y="76" width="170" height="170" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>`
  out += `<text x="105" y="96" font-size="10.5" font-weight="700" text-anchor="middle" fill="#1e293b">the handed assignment</text>`
  settings.forEach((s, i) => {
    const y = 108 + i * 13
    const up = s === 'up'
    const w = Math.round(s.length * 6.3 + 14)
    out += `<text x="36" y="${y + 10}" font-size="10.5" fill="#334155">x${['₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉', '₁₀'][i]}</text>`
    out += `<rect x="58" y="${y}" width="${w}" height="14" rx="7" fill="${up ? '#dcfce7' : '#fee2e2'}"/>`
    out += `<text x="${58 + w / 2}" y="${y + 10.5}" font-size="10.5" font-weight="700" text-anchor="middle" fill="${up ? '#047857' : '#dc2626'}">${s}</text>`
  })
  out += `<line x1="190" y1="160" x2="230" y2="160" stroke="#2563eb" stroke-width="2.5" marker-end="url(#a07c-blue)"/>`
  out += `<line x1="242" y1="72" x2="242" y2="237" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<line x1="236" y1="72" x2="248" y2="72" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<line x1="236" y1="237" x2="248" y2="237" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<text x="232" y="158" font-size="10.5" text-anchor="end" fill="#64748b">10 clauses</text>`
  out += `<text x="294" y="64" font-size="10.5" text-anchor="middle" fill="#64748b">3 checks per clause</text>`
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 3; c++) {
      const cx = 260 + c * 34
      const cy = 78 + r * 17
      out += `<circle cx="${cx}" cy="${cy}" r="6.5" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>`
      out += `<path d="M${cx - 3.5} ${cy} L${cx - 0.5} ${cy + 3} L${cx + 4.5} ${cy - 3.5}" stroke="#059669" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    }
  }
  out += `<line x1="344" y1="155" x2="390" y2="155" stroke="#059669" stroke-width="2.5" marker-end="url(#a07c-green)"/>`
  out += `<rect x="398" y="112" width="170" height="86" rx="12" fill="#dcfce7" stroke="#047857" stroke-width="2.5"/>`
  out += `<text x="483" y="146" font-size="12" font-weight="700" text-anchor="middle" fill="#047857">30 of 30 ticks</text>`
  out += `<text x="483" y="168" font-size="10.5" text-anchor="middle" fill="#047857">the assignment is verified</text>`
  out += `<text x="${W / 2}" y="266" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">10 clauses × 3 literals = 30 checks to verify one handed assignment</text>`
  out += `<text x="${W / 2}" y="286" font-size="10.5" text-anchor="middle" fill="#64748b">the checker never searches — it ticks the handed list thirty times, then stamps</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The assignment-verification walk. On the left, a card lists the ten handed switch settings, some up and some down. In the middle, ten clause rows carry three ticked checks each, thirty ticks in all, under the label 3 checks per clause. A green arrow leads to a stamp reading 30 of 30 ticks, the assignment is verified.">${out}</svg>`
}

blocks07c = [
  { kind: 'exercises', title: 'Doorstep exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Our witness has ten true-false switches. How many settings are there in total? Write the count two ways: as a power and as a plain number.', solution: [
        'Sol. Every switch doubles the count of settings: one switch gives 2, two switches give 4, and the pattern continues without surprises.',
        'Now, ten switches give the product of ten twos, which is the power $2^{10}$.',
        'So, multiply it out: $2^{10} = 1024$.',
        'Hence there are $2^{10}$ = 1024 total settings — the pinned headcount of this lesson.',
      ], answer: '$2^{10}$ = 1024 total settings' },
      { q: 'The clock ticks once per nanosecond. Roughly how long does a brute-force run of $2^{30}$ operations take?', solution: [
        'Sol. One operation per nanosecond means one billion operations fill a single second.',
        'Now, divide the count by one billion: $2^{30} / 10^{9}$.',
        'So, $2^{30} = 1{,}073{,}741{,}824$, and the division gives about 1.074 seconds.',
        'Hence the run takes $2^{30}$ ~ 1.074 s — one noisy second, the first marker on the race curve.',
      ], answer: '$2^{30}$ ~ 1.074 s at one operation per nanosecond' },
      { q: 'The three literals of one 3-SAT clause rest on at most three switches. How many assignments do those switches carry per clause?', solution: [
        'Sol. Each switch has two settings, up or down, and the three literals rest on at most three switches.',
        'Now, two choices repeated three times give $2 \\times 2 \\times 2 = 2^3$ assignments.',
        'So, the engine counts 8 assignments per clause — the pinned register.',
        'Hence one clause carries 8 assignments per clause, and only the single all-false row leaves an or-clause unhappy.',
      ], answer: '8 assignments per clause (2³ = 8)' },
      { q: 'A handed assignment must be checked against a 10-clause 3-CNF formula, and each clause holds 3 literals. How many single-literal checks does the full verification cost?', solution: [
        'Sol. The checker walks clause by clause and spends one look-up per literal.',
        'Now, one clause costs 3 checks, and ten clauses wait in line.',
        'So, the ledger fills to $10 \\times 3 = 30$ checks.',
        'Hence the assignment verifies in 30 checks to verify — the gentle side of the doorstep, shown tick by tick in the figure.',
      ], answer: '30 checks to verify (10 clauses × 3 literals)', figures: [
        { caption: 'The assignment-verification walk for this solution: ten handed settings, ten clause rows of three ticks, and the stamp after 30 checks.', svg: verifyGridSvg() },
      ] },
    ] },
    { level: 'L2', questions: [
      { q: 'At one operation per nanosecond, about how long does a run of $2^{40}$ operations take? Give the answer in seconds and then in minutes.', solution: [
        'Sol. As before, one second holds $10^9$ operations at this clock speed.',
        'Now, $2^{40} = 1{,}099{,}511{,}627{,}776$, and dividing by $10^{9}$ gives about 1099.5 seconds.',
        'So, convert to minutes: $1099.5 / 60 \\approx 18.3$ minutes.',
        'Hence the run takes $2^{40}$ ~ 1099.5 s, about eighteen minutes — a coffee break, not a lifetime.',
      ], answer: '$2^{40}$ ~ 1099.5 s, about 18.3 minutes' },
      { q: 'Put the three counts in order at n = 10, smallest first: $10^{2}$, $2^{10}$, and $n^{10}$ evaluated at n = 10.', solution: [
        'Sol. Compute each racer at n = 10: the tidy square is $10^2 = 100$.',
        'Now, the doubling family gives $2^{10} = 1024$.',
        'So, the fat polynomial gives $10^{10} = 10{,}000{,}000{,}000$.',
        'Hence the order is $10^{2}$ = 100 < $2^{10}$ = 1024 < $10^{10}$ — the small power wins and the big power loses at the very same n.',
      ], answer: '100 < 1024 < 10,000,000,000 at n = 10' },
      { q: 'A year holds about 31,557,600 seconds. At one operation per nanosecond, show that a run of $2^{64}$ operations takes about 584.5 years.', solution: [
        'Sol. One year of ticks holds $31{,}557{,}600 \\times 10^{9}$ operations — about $3.16 \\times 10^{16}$ of them.',
        'Now, divide the total by the yearly budget: $2^{64} / (3.156 \\times 10^{16})$.',
        'So, $2^{64} \\approx 1.845 \\times 10^{19}$, and the quotient is about 584.5.',
        'Hence the run takes $2^{64}$ ~ 584.5 years at 1 op/ns — more than five centuries of waiting.',
      ], answer: '$2^{64}$ ~ 584.5 years at 1 op/ns' },
      { q: 'Brute force checks every assignment of the 10-variable witness, and each assignment costs 30 checks. How many checks does the worst case spend in total?', solution: [
        'Sol. The witness has $2^{10}$ = 1024 total assignments.',
        'Now, each assignment verifies in 30 checks.',
        'So, multiply the two registers: $1024 \\times 30 = 30{,}720$ checks.',
        'Hence the worst case spends 30,720 checks — checking is gentle, but repeating it a thousand times is the brute-force tax.',
      ], answer: '30,720 checks in the worst case (1024 × 30)' },
    ] },
    { level: 'L3', questions: [
      { q: 'A clause has 13 literals. In the SAT-to-3-SAT gadget of this lesson, how many 3-literal clauses and how many auxiliary variables replace it?', solution: [
        'Sol. A clause with k literals becomes k − 2 clauses of 3 literals, using k − 3 auxiliary variables.',
        'Now, set k = 13: the clause count is $13 - 2 = 11$.',
        'So, the helper count is $13 - 3 = 10$.',
        'Hence the wide clause becomes 11 clauses of 3 literals with 10 auxiliary variables — exactly the engine budget of at most 10 auxiliary variables per clause.',
      ], answer: '11 clauses of 3 literals with 10 auxiliary variables' },
      { q: 'The race curve multiplies the waiting by a fixed factor whenever n grows by 10. Using the pinned markers, find that factor, then predict the waiting time of $2^{50}$ at one operation per nanosecond.', solution: [
        'Sol. From n = 30 to n = 40 the markers read $2^{30}$ ~ 1.074 s and $2^{40}$ ~ 1099.5 s.',
        'Now, the ratio is $1099.5 / 1.074 \\approx 1024$ — ten more switches multiply the wait by $2^{10}$.',
        'So, apply the same factor once more: $1099.5 \\times 1024 \\approx 1{,}125{,}900$ seconds.',
        'Hence $2^{50}$ waits about 1,125,900 s — near thirteen days at one operation per nanosecond, one stair up the walk in the figure.',
      ], answer: 'factor 1024; $2^{50}$ waits about 1,125,900 s (near 13 days)', figures: [
        { caption: 'The $2^{n}$ census walk for this solution: the stairs at n = 30, n = 40 and n = 50, each 1024 times longer than the last.', svg: censusWalkSvg() },
      ] },
      { q: 'Show that 10! = 3,628,800 sits between $2^{21}$ = 2,097,152 and $2^{22}$ = 4,194,304, and explain what that says about factorials.', solution: [
        'Sol. The engine gives the factorial headcount: $10! = 3{,}628{,}800$.',
        'Now, list the neighbouring powers of two: $2^{21} = 2{,}097{,}152$ and $2^{22} = 4{,}194{,}304$.',
        'So, compare all three: $2{,}097{,}152 < 3{,}628{,}800 < 4{,}194{,}304$.',
        'Hence 10! lands between $2^{21}$ and $2^{22}$ — factorials grow exponential-grade fast, which is why trying every ordering is brute-force poison.',
      ], answer: '2,097,152 < 3,628,800 < 4,194,304: 10! is exponential-grade' },
      { q: 'Argue why P is a subset of NP: every problem solvable in polynomial time is also checkable in polynomial time.', solution: [
        'Sol. Take any problem L in P: some algorithm decides every instance of L in polynomial time.',
        'Now, build the checker that NP demands: on a claimed yes-answer, ignore the certificate entirely and simply run the decider.',
        'So, the decider settles the claim in polynomial time, and that is precisely what a polynomial-time checker must do.',
        'Hence every member of P is a member of NP — P sits inside NP — while whether the converse holds is the open question nobody has answered.',
      ], answer: 'P ⊆ NP: a fast finder is automatically a fast checker' },
    ] },
  ] },
]
}

export const lesson01: Lesson = {
  id: 'alg-amortized-analysis-the-three-methods',
  number: '9.1',
  title: 'Amortized Analysis: the Three Methods',
  concepts: ['amortized analysis', 'aggregate method', 'accounting method', 'potential method', 'dynamic table', 'binary counter'],
  objectives: ['price a sequence of costly operations by its amortized cost and say why the total is the only promise', 'run the aggregate method on the 16-insert dynamic table and derive the 31/16 = 1.9375 bound', 'run the accounting method with charge 3 and show the credit bank never dips below 2', 'run the potential method with Phi = 2n - m and prove every amortized cost is exactly 3', 'count binary-counter flips for 16 increments ([16,8,4,2] = 30) and price the worst single increment', 'choose among the three methods for a new structure and justify the choice'],
  prerequisites: ['alg-asymptotic-notation-priced', 'alg-hashing-randomized-analysis'],
  sources: ['cs-alg-ch09-ground'],
  blocks: [...blocks01a, ...blocks01b, ...blocks01c],
}

export const lesson02: Lesson = {
  id: 'alg-string-matching-kmp-and-rabin-karp',
  number: '9.2',
  title: 'String Matching: KMP and Rabin-Karp',
  concepts: ['string matching', 'naive scan', 'prefix function', 'Knuth-Morris-Pratt', 'Rabin-Karp', 'rolling hash'],
  objectives: ['count naive-scan comparisons on a witness text and explain the quadratic worst case', 'build the prefix-function table of a pattern by hand and read each entry as a safe slide', 'trace the KMP search on a witness (shift 2, 10 comparisons, 1 fall-back) and state the linear-time theorem', 'compute a Horner hash and roll it forward with the drop-add rehash identity', 'predict and explain Rabin-Karp false hits on a small modulus witness', 'choose between KMP and Rabin-Karp for a given matching task and say why'],
  prerequisites: ['alg-binary-search-minimal', 'alg-hashing-randomized-analysis'],
  sources: ['cs-alg-ch09-ground'],
  blocks: [...blocks02a, ...blocks02b, ...blocks02c],
}

export const lesson03: Lesson = {
  id: 'alg-the-number-theoretic-toolkit-euclid-sieve-fast-exponentiation',
  number: '9.3',
  title: 'The Number-Theoretic Toolkit: Euclid, Sieve, Fast Exponentiation',
  concepts: ['Euclid gcd algorithm', 'sieve of Eratosthenes', 'fast modular exponentiation', 'trial division', 'Euler phi', 'modular arithmetic'],
  objectives: ['run Euclid on a pair and record every remainder step (gcd(1071, 462) = 21 in 3 steps)', "explain why consecutive Fibonacci numbers are Euclid's worst family (89, 55 -> 9 steps)", 'sieve to 120 and account for the 30 primes and 89 crossings', 'compute $3^{100}$ mod 1e9+7 by square-and-multiply and count the 3 multiplications and 7 squarings', 'factor small integers by trial division and prove primality up to a bound', 'compute Euler phi(100) = 40 and connect the toolkit to its crypto doorstep'],
  prerequisites: ['alg-asymptotic-notation-priced', 'alg-hashing-randomized-analysis'],
  sources: ['cs-alg-ch09-ground'],
  blocks: [...blocks03a, ...blocks03b, ...blocks03c],
}

export const lesson04: Lesson = {
  id: 'alg-polynomial-arithmetic-and-the-fft',
  number: '9.4',
  title: 'Polynomial Arithmetic and the FFT',
  concepts: ['polynomial arithmetic', 'point-value representation', 'discrete Fourier transform', 'fast Fourier transform', 'convolution', 'interpolation'],
  objectives: ['evaluate a polynomial at the 4th roots of unity and read the DFT as sampling', 'multiply polynomials in coefficient form and count the naive multiplications', 'multiply the same polynomials in point-value form via the convolution theorem', 'count FFT butterflies for n = 1024 against the naive $n^{2}$ baseline (102.4x)', 'interpolate a quadratic through three points and check it at a fourth', 'explain the even/odd split that makes the FFT a divide-and-conquer recurrence'],
  prerequisites: ['alg-recurrences-three-methods', 'alg-divide-idea-checklist'],
  sources: ['cs-alg-ch09-ground'],
  blocks: [...blocks04a, ...blocks04b, ...blocks04c],
}

export const lesson05: Lesson = {
  id: 'alg-geometric-algorithms-convex-hull-sweep-line-cross-products',
  number: '9.5',
  title: 'Geometric Algorithms: Convex Hull, Sweep Line, Cross Products',
  concepts: ['cross product orientation', 'convex hull', 'Graham scan', 'sweep line', 'point-in-polygon', 'closest pair'],
  objectives: ['compute cross products to classify turns as left, right or straight', 'run Graham scan on a point set and output the hull in order with its shoelace area', 'test point-in-polygon by ray casting with the half-open rule', 'schedule a sweep line over segments and count true crossings versus endpoint touches', 'compute the closest pair on a small set and cross-reference the divide-and-conquer method', 'choose between the geometric tools for a given spatial task'],
  prerequisites: ['alg-dc-census-flagships', 'alg-mergesort-quicksort-honestly'],
  sources: ['cs-alg-ch09-ground'],
  blocks: [...blocks05a, ...blocks05b, ...blocks05c],
}

export const lesson06: Lesson = {
  id: 'alg-approximation-coping-with-np',
  number: '9.6',
  title: 'Approximation: Coping with NP',
  concepts: ['approximation algorithm', 'approximation ratio', 'vertex cover', 'metric TSP', 'set cover', 'knapsack problem'],
  objectives: ['state an approximation ratio and explain what it promises about nearness', 'derive the 2-approximation for vertex cover from a maximal matching and run it on C5 (ratio 4/3)', 'run the double-tree TSP tour on a square witness (MST 12, tour 24, shortcut 16, ratio 1.5)', 'run greedy set cover on a witness universe and bound its picks by the harmonic law', 'run density-greedy knapsack and say honestly that it carries no constant promise', 'decide when an approximation is the right answer to an NP-hard problem'],
  prerequisites: ['alg-the-greedy-idea-and-its-proof-duty', 'alg-recognising-dp-in-the-wild'],
  sources: ['cs-alg-ch09-ground'],
  blocks: [...blocks06a, ...blocks06b, ...blocks06c],
}

export const lesson07: Lesson = {
  id: 'alg-the-doorstep-the-proof-theory',
  number: '9.7',
  title: 'The Doorstep: the Proof Theory',
  concepts: ['P versus NP', 'polynomial verification', 'polynomial reduction', 'Cook-Levin theorem', 'NP-completeness', 'exponential census'],
  objectives: ['define P and NP in terms of checking versus finding and keep the two directions straight', 'price exponential growth against the polynomial clock with the $2^{n}$ census', 'explain why constants and exponents both matter at the crossover witness', 'sketch a polynomial reduction and count the gadgets it introduces', "state the Cook-Levin theorem and Karp's 1972 census honestly", 'hand the proof theory to Theory of Computation with the map this book built'],
  prerequisites: ['alg-amortized-analysis-the-three-methods', 'alg-approximation-coping-with-np'],
  sources: ['cs-alg-ch09-ground'],
  blocks: [...blocks07a, ...blocks07b, ...blocks07c],
}


export const chapter9: Chapter = {
  number: 9,
  slug: 'the-limits-and-the-frontier',
  title: 'The Limits and the Frontier',
  summary:
    'The frontier toolkits priced honestly: amortized analysis by the aggregate, accounting and potential methods on the dynamic table and the binary counter; string matching by the naive scan, KMP and its prefix function, and Rabin-Karp as a randomized rolling hash; the number-theoretic toolkit (Euclid, the sieve, fast modular exponentiation, trial division, Euler phi); polynomial arithmetic and the FFT from point-value sampling to the convolution theorem; geometric algorithms by cross products, Graham scan, sweep line and ray casting; approximation algorithms as the NP-coping craft (vertex cover, metric TSP, set cover, knapsack); and the doorstep where checking becomes easy and finding stays hard — the proof theory handed to Theory of Computation.',
  status: 'complete',
  lessons: [lesson01, lesson02, lesson03, lesson04, lesson05, lesson06, lesson07],
}
