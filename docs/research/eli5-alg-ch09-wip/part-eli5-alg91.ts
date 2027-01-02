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
