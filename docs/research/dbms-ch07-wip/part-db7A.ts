import type { Lesson } from '../../../src/data/library/types'

/* ==================================================================
 * Database Management Systems — chapter 7 "Query Processing and
 * Optimization", lesson 7.1 "The Operator Cost Census"
 * (EXAM-GAP LANE RUN 64, job 555249 — SEAT A, ORCHESTRATOR
 * DIRECT-WRITE after two empty gateway waves; the run-56..63
 * precedent).
 *
 * Every number below is recomputed by the seat engine
 * docs/research/dbms-ch07-wip/v-db7A.ts (61 numeric checks + the
 * section-K part audit) on the ch.6 archive world pinned by
 * pin_check_db7.py (107/107 GREEN pre-prose): fee 10,000 rows on
 * 79 pages, member 400 rows on 4 pages, page 4096 B usable 4072 B,
 * pool M = 64, random read 8 ms, sequential 0.041 ms/page, hash on
 * mid 64 buckets, tree on slip height 2. Quiz key pinned
 * [2, 4, 0, 2, 3], probed FREE vs the live 1,216-key census.
 *
 * STUDY-NEVER-REPRODUCE: the cost formulas follow the standard
 * register (SKS 7e ch.12 arc, corroborated live by the Georgia Tech
 * CS-4420 join/query slides and the official GATE 2026 CSE syllabus
 * Section 9 line) — every register, world and number is OUR OWN.
 * ================================================================== */

const c7A = {
  ink: '#1e293b', mid: '#64748b', slate: '#334155', sep: '#94a3b8',
  panel: '#e2e8f0', teal: '#059669', blue: '#2563eb', violet: '#7c3aed',
  amber: '#d97706', red: '#dc2626', white: '#ffffff',
}

const db7ATxt = (x: number, y: number, s: string, size = 12, fill = c7A.ink, weight = '400', anchor = 'start'): string =>
  `<text x="${x}" y="${y}" font-family="ui-sans-serif, system-ui" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" stroke="#ffffff" stroke-width="3" paint-order="stroke">${s}</text>`

const db7ARect = (x: number, y: number, w: number, h: number, stroke: string, fill = 'none', rx = 4, sw = 1.4): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const db7ALine = (x1: number, y1: number, x2: number, y2: number, stroke: string, sw = 1.4, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const db7AArrow = (x1: number, y1: number, x2: number, y2: number, stroke: string, sw = 1.6): string => {
  const bx = x2 - 8
  const ty1 = y2 - 4
  const ty2 = y2 + 4
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"/><path d="M ${x2} ${y2} L ${bx} ${ty1} L ${bx} ${ty2} Z" fill="${stroke}"/>`
}

const db7ASvg = (w: number, h: number, label: string, body: string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}">${body.join('')}</svg>`

/* body figure 1 — the operator pipeline */
const db7AFig1 = (): string => {
  const box = (x: number, y: number, t: string, sub: string, stroke: string): string[] => [
    db7ARect(x, y, 128, 44, stroke, c7A.panel, 6, 1.6),
    db7ATxt(x + 64, y + 19, t, 13, c7A.ink, '600', 'middle'),
    db7ATxt(x + 64, y + 34, sub, 11, c7A.slate, '400', 'middle'),
  ]
  const body: string[] = [
    db7ATxt(348, 24, 'The query pipeline, priced in page reads', 14, c7A.ink, '700', 'middle'),
    ...box(24, 60, 'scan fee', '79 pages', c7A.teal),
    db7AArrow(156, 82, 192, 82, c7A.slate),
    ...box(196, 60, 'select', 'amount > 200', c7A.blue),
    db7AArrow(328, 82, 364, 82, c7A.slate),
    ...box(368, 60, 'join', 'member', c7A.violet),
    db7AArrow(500, 82, 536, 82, c7A.slate),
    ...box(540, 60, 'project', 'mname', c7A.amber),
    db7ATxt(348, 130, 'lesson 7.2 prices the join box', 11, c7A.mid, '400', 'middle'),
    db7ALine(24, 148, 672, 148, c7A.sep, 1.2),
    db7ATxt(24, 170, 'currency: page reads. one random read = 8 ms; one sequential page = 0.041 ms.', 12, c7A.ink),
    db7ATxt(24, 190, 'the scan alone: 8 + 79 × 0.041 = 11.24 ms. every box downstream pays more.', 12, c7A.slate),
  ]
  return db7ASvg(696, 206, 'The query pipeline: scan, select, join, project, priced in page reads', body)
}

/* body figure 2 — external merge sort run diagram */
const db7AFig2 = (): string => {
  const body: string[] = [
    db7ATxt(392, 24, 'External merge sort of the fee file on mid (b = 79 pages, M = 64)', 14, c7A.ink, '700', 'middle'),
    db7ARect(24, 46, 120, 40, c7A.teal, c7A.panel, 6, 1.6),
    db7ATxt(84, 62, 'fee file', 12, c7A.ink, '600', 'middle'),
    db7ATxt(84, 77, '79 pages', 11, c7A.slate, '400', 'middle'),
    db7AArrow(148, 66, 184, 66, c7A.slate),
    db7ATxt(150, 56, 'read', 11, c7A.mid),
    db7ARect(188, 40, 150, 30, c7A.blue, c7A.panel, 6, 1.6),
    db7ATxt(263, 54, 'run 1: 64 pages', 12, c7A.ink, '600', 'middle'),
    db7ARect(188, 76, 150, 30, c7A.blue, c7A.panel, 6, 1.6),
    db7ATxt(263, 90, 'run 2: 15 pages', 12, c7A.ink, '600', 'middle'),
    db7ATxt(400, 60, 'phase 1: read 79 + write 79', 11, c7A.slate),
    db7ATxt(400, 76, 'runs sorted in memory', 11, c7A.mid),
    db7AArrow(342, 52, 426, 100, c7A.slate),
    db7AArrow(342, 91, 426, 110, c7A.slate),
    db7ARect(430, 92, 170, 34, c7A.amber, c7A.panel, 6, 1.6),
    db7ATxt(515, 108, 'one merge pass', 12, c7A.ink, '600', 'middle'),
    db7ATxt(515, 122, '2 runs fit (63 slots)', 11, c7A.slate, '400', 'middle'),
    db7AArrow(604, 109, 640, 109, c7A.slate),
    db7ARect(644, 92, 96, 34, c7A.teal, c7A.panel, 6, 1.6),
    db7ATxt(692, 108, 'sorted', 12, c7A.ink, '600', 'middle'),
    db7ATxt(692, 122, '79 pages', 11, c7A.slate, '400', 'middle'),
    db7ALine(24, 146, 760, 146, c7A.sep, 1.2),
    db7ATxt(24, 168, 'phase 1: 79 read + 79 write. phase 2: 79 read + 79 write. total 316 I/Os.', 12, c7A.ink),
    db7ATxt(24, 188, 'all sequential: 316 × 0.041 = 12.96 ms. the formula: 2b × (merge passes + 1).', 12, c7A.slate),
  ]
  return db7ASvg(784, 206, 'External merge sort: 79 pages become 2 runs, one merge pass, 316 I/Os total', body)
}

/* body figure 3 — the three aggregations */
const db7AFig3 = (): string => {
  const rows: Array<[string, number, string, string]> = [
    ['sort-based', 316, c7A.blue, '316 I/Os'],
    ['hash-based', 237, c7A.violet, '237 I/Os'],
    ['pool-aware census', 79, c7A.teal, '79 I/Os'],
  ]
  const body: string[] = [
    db7ATxt(280, 24, 'SUM(amount) GROUP BY mid, three ways (I/Os)', 14, c7A.ink, '700', 'middle'),
  ]
  rows.forEach(([s, v, f, vs], i) => {
    const y = 48 + i * 36
    body.push(db7ATxt(16, y + 14, s, 12, c7A.ink, '600'))
    body.push(db7ARect(150, y, Math.round((v / 316) * 260), 22, f, c7A.panel, 4, 1.6))
    body.push(db7ATxt(150 + Math.round((v / 316) * 260) + 10, y + 15, vs, 12, f, '700'))
  })
  body.push(db7ALine(16, 164, 540, 164, c7A.sep, 1.2))
  body.push(db7ATxt(16, 186, 'the counters (400 × 12 B = 4.8 KB) fit the pool: one scan answers it.', 12, c7A.ink))
  body.push(db7ATxt(16, 206, 'the textbook first-cuts pay 237 or 316; the engine pays 79.', 12, c7A.slate))
  return db7ASvg(560, 222, 'Three aggregation plans: 316, 237 and 79 I/Os as three bars', body)
}

/* body figure 4 — materialization vs pipelining */
const db7AFig4 = (): string => {
  const body: string[] = [
    db7ATxt(426, 24, 'Materialization vs pipelining (the join output of 10,000 rows)', 14, c7A.ink, '700', 'middle'),
    db7ARect(24, 44, 150, 34, c7A.blue, c7A.panel, 6, 1.6),
    db7ATxt(99, 60, 'join', 12, c7A.ink, '600', 'middle'),
    db7ATxt(99, 72, '87 I/Os', 11, c7A.slate, '400', 'middle'),
    db7AArrow(178, 60, 220, 60, c7A.red),
    db7ARect(224, 44, 170, 34, c7A.red, c7A.panel, 6, 1.6),
    db7ATxt(309, 60, 'write 79 pages', 12, c7A.ink, '600', 'middle'),
    db7ATxt(309, 72, 'tax +79', 11, c7A.red, '600', 'middle'),
    db7AArrow(398, 60, 440, 60, c7A.red),
    db7ARect(444, 44, 170, 34, c7A.red, c7A.panel, 6, 1.6),
    db7ATxt(529, 60, 'read 79 pages', 12, c7A.ink, '600', 'middle'),
    db7ATxt(529, 72, 'tax +79', 11, c7A.red, '600', 'middle'),
    db7AArrow(618, 60, 656, 60, c7A.slate),
    db7ARect(660, 44, 130, 34, c7A.violet, c7A.panel, 6, 1.6),
    db7ATxt(725, 60, 'select', 12, c7A.ink, '600', 'middle'),
    db7ATxt(725, 72, '0 I/Os', 11, c7A.slate, '400', 'middle'),
    db7ALine(24, 100, 840, 100, c7A.sep, 1.2),
    db7ARect(24, 116, 150, 34, c7A.blue, c7A.panel, 6, 1.6),
    db7ATxt(99, 132, 'join', 12, c7A.ink, '600', 'middle'),
    db7ATxt(99, 144, '87 I/Os', 11, c7A.slate, '400', 'middle'),
    db7AArrow(178, 132, 256, 132, c7A.teal),
    db7ATxt(212, 122, 'pipe', 11, c7A.teal, '600'),
    db7ARect(260, 116, 130, 34, c7A.violet, c7A.panel, 6, 1.6),
    db7ATxt(325, 132, 'select', 12, c7A.ink, '600', 'middle'),
    db7ATxt(325, 144, '0 I/Os', 11, c7A.slate, '400', 'middle'),
    db7ATxt(24, 170, 'materialized: 245 I/Os. pipelined: 87 I/Os. the tax is the middle lane.', 12, c7A.ink),
    db7ATxt(24, 190, 'a projection shrinks rows to 24 B: 169 per page, 60 pages, tax 120 (saves 38).', 12, c7A.slate),
  ]
  return db7ASvg(856, 206, 'Materialization adds a write and read tax of 158 I/Os; pipelining pays zero', body)
}

/* solution figures */
const db7AS1 = (): string => {
  const body: string[] = [
    db7ARect(24, 40, 110, 34, c7A.blue, c7A.panel, 6, 1.6),
    db7ATxt(79, 56, 'root', 12, c7A.ink, '600'),
    db7ATxt(79, 68, '509 fanout', 10, c7A.slate),
    db7AArrow(134, 57, 170, 57, c7A.slate),
    db7ARect(170, 40, 110, 34, c7A.blue, c7A.panel, 6, 1.6),
    db7ATxt(225, 56, 'leaf', 12, c7A.ink, '600'),
    db7ATxt(225, 68, '127 rows', 10, c7A.slate),
    db7AArrow(280, 57, 316, 57, c7A.slate),
    db7ARect(316, 40, 110, 34, c7A.teal, c7A.panel, 6, 1.6),
    db7ATxt(371, 56, 'the row', 12, c7A.ink, '600'),
    db7ATxt(371, 68, 'clustered', 10, c7A.slate),
    db7ATxt(24, 100, 'height 2: root + leaf = 2 reads for any slip.', 12, c7A.ink),
  ]
  return db7ASvg(440, 116, 'A height-2 B+ tree lookup: root then leaf, two reads', body)
}

const db7AS2 = (): string => {
  const body: string[] = [
    db7ARect(24, 36, 140, 30, c7A.blue, c7A.panel, 6, 1.6),
    db7ATxt(94, 52, 'run 1: 64 pages', 12, c7A.ink, '600'),
    db7ARect(24, 72, 140, 30, c7A.blue, c7A.panel, 6, 1.6),
    db7ATxt(94, 88, 'run 2: 15 pages', 12, c7A.ink, '600'),
    db7AArrow(164, 52, 214, 66, c7A.slate),
    db7AArrow(164, 87, 214, 74, c7A.slate),
    db7ARect(214, 58, 130, 30, c7A.teal, c7A.panel, 6, 1.6),
    db7ATxt(279, 74, 'merged output', 12, c7A.ink, '600'),
    db7ATxt(24, 116, 'both runs stream through 63 free pool slots in one pass.', 12, c7A.ink),
  ]
  return db7ASvg(360, 132, 'Two sorted runs merge in one pass through the free pool slots', body)
}

const db7AS3 = (): string => {
  const bars: string[] = []
  const data: Array<[string, number, string]> = [
    ['scan', 79, c7A.teal], ['tree path', 2229, c7A.red],
  ]
  data.forEach(([s, v, f], i) => {
    const w = Math.max(12, Math.round((Math.log10(v) / Math.log10(2229)) * 260))
    bars.push(db7ARect(130, 40 + i * 40, w, 26, f, c7A.panel, 4, 1.6))
    bars.push(db7ATxt(120, 58 + i * 40, s, 12, c7A.ink, '600'))
    bars.push(db7ATxt(130 + w + 8, 58 + i * 40, String(v), 12, c7A.slate))
  })
  const body: string[] = [
    db7ATxt(18, 24, 'reads for amount > 200 (log scale bar lengths)', 12, c7A.ink, '700'),
    ...bars,
    db7ATxt(18, 136, 'the scan bar is short because 79 is small; the tree bar carries', 11, c7A.mid),
    db7ATxt(18, 152, '2,220 scattered row fetches on top of 9 index reads.', 11, c7A.mid),
  ]
  return db7ASvg(420, 168, 'Scan 79 reads versus the tree path 2,229 reads for the audit predicate', body)
}

export const lessonDb7A: Lesson = {
  id: 'db-operator-cost-census',
  number: '7.1',
  title: 'The Operator Cost Census',
  concepts: [
    'query cost',
    'page reads',
    'linear scan',
    'binary search',
    'external merge sort',
    'materialization',
    'pipelining',
  ],
  objectives: [
    'by the end you can price any archive operator in page reads and translate that into milliseconds',
    'by the end you can pick the right access path for a point, equality and range predicate, and say why',
    'by the end you can compute an external merge sort cost from the pool size and spot when a second merge pass appears',
    'by the end you can price aggregation three ways and prove which one wins on the archive',
    'by the end you can explain what a materialization tax is and how projection pushdown shrinks it',
  ],
  prerequisites: ['db-ordered-vs-hashed', 'db-relations-tuples-keys'],
  sources: ['cs-db-sks7e-ch9-10', 'cs-db-gate-s9', 'cs-db-ch07-ground'],
  blocks: [
    { kind: 'para', text: 'The counter never stops asking. “Give me member m200’s season slips.” “How much did the club collect above 200 this season?” Every question is a little machine you must run over the archive. Chapter 6 bought the machine’s parts: pages, a tree, a hash. This chapter asks the question a careful owner asks before every purchase: **what does each part cost to use?**' },
    { kind: 'para', text: 'Here is the whole lesson in one breath. A query is a **pipeline of operators** — scan, select, join, project. Each operator reads pages. The cost of a query is the sum of its operators’ page reads. Learn each operator’s price once, and you can price any query. That price list is the **operator cost census**, and it is the ground the optimizer stands on in lesson 7.3.' },
    { kind: 'para', text: 'Think of it like a grocery run. The store is the archive. Every aisle you walk costs time. Some questions let you walk straight to one shelf (a tree lookup). Some make you walk every aisle (a scan). And some tricks — like sorting first — cost effort now to save effort later, ten times over. By the end you will price every one of these walks in a unit the disk understands: **page reads**.' },
    { kind: 'figure', caption: 'The query pipeline priced in page reads: the scan of the fee file, the selection, the join (priced next lesson) and the projection, with the two speeds of the currency marked.', svg: db7AFig1() },

    { kind: 'heading', text: 'The Currency: Page Reads' },
    { kind: 'para', text: 'The DBMS measures cost in **page reads** — the number of 4096-byte pages it must pull from disk. One page read is one coin. Why pages and not rows? Because the disk does not deliver rows. It delivers whole pages, always. Reading one row of a page costs the same coin as reading all 127 rows of it. So the smart query is the one that touches **few pages**, not the one that touches few rows.' },
    { kind: 'callout', tone: 'definition', title: 'The cost model', text: 'A query’s cost is said to be the total number of page transfers it performs, counted over every operator of its plan; CPU work is ignored in the first approximation. **In five-year-old words:** every trip to the disk costs one coin per page. The best query is the one that spends the fewest coins, because every coin is time you wait.' },
    { kind: 'para', text: 'Not all coins are equal, though. Lesson 6.1 pinned the two speeds. A **random read** — the arm swings to a new spot — costs **8 ms** (seek 5 + rotation 2.4 + transfer 0.6). A **sequential page** — the next page on the same track — costs just **0.041 ms** at 100 MB/s. That is a **195-fold** gap. One coin can be a penny or a pound, and the query’s shape decides which.' },
    { kind: 'para', text: 'The buffer pool from lesson 6.1 rides along too. It holds 64 pages of recently used data. A read that hits the pool is free — no coin at all. So the census counts **logical reads**, and the pool law tells you how many become real trips. Keep all three ideas in your pocket: pages are coins, random coins are heavy, and pooled coins are free.' },
    { kind: 'para', text: 'One honest note before the census begins: this model is a first approximation, and it is the SAME approximation every textbook and every exam uses. It ignores CPU time, network hops, and the cost of deciding the plan itself. That is not laziness — it is the model’s power. Because the currency is simple, plans can be priced in a line of arithmetic, and the arithmetic can be checked by hand in an exam hall. The census keeps the model honest by always carrying its two speeds and its pool law beside it.' },

    { kind: 'heading', text: 'The Scan, Priced' },
    { kind: 'para', text: 'The simplest operator is the **linear scan** — walk every page of the file, check each row. The fee file holds **79 pages** (10,000 rows at 32 bytes, 127 to a page). So a scan is **79 reads**. Walking them sequentially: the first read pays the 8 ms settle-in, then 79 pages flow at 0.041 ms each. That is 8 + 79 × 0.041 = **11.24 ms**. Eleven milliseconds to touch ten thousand rows — the dense archive makes the scan cheap.' },
    { kind: 'para', text: 'Now price the same walk as if the pages were scattered. 79 random reads × 8 ms = **632 ms**. Same 79 coins, but every coin the heavy kind. That is the 56.2× lesson from 6.1 again: **sequential order is a superpower**. It is why the DBMS hugs the file layout, and why the join algorithms in the next lesson fight so hard over which pages they read in order.' },
    { kind: 'para', text: 'The fee file has a second trick. Ch.5 sorted it on `slip` and ch.6 kept it that way — the tree on slip is **clustered**, meaning the rows really do lie on disk in slip order. On sorted data you may skip with **binary search**: check the middle page, halve, repeat. The page count is ⌈log₂(b + 1)⌉ with b = 79 pages: ⌈log₂ 80⌉ = **7 reads**. Ch.6 priced this exactly — seven arm swings instead of seventy-nine.' },
    { kind: 'para', text: 'Sorted data also serves the quiet operators for free. DISTINCT slip streams the file once and drops consecutive duplicates: 79 reads, no sort needed — the sort already happened. ORDER BY slip is free too: the file IS the answer, in order, as it streams. The lesson is one of the census’s deepest: **an interesting order, once paid for, keeps paying**. Lesson 7.2 will exploit exactly this — a merge join is cheap when its inputs are already ordered, and the sort we price below is often already paid for by someone upstream.' },
    { kind: 'example', title: 'The season opener: find slip 3761, three ways', steps: [
      'Sol. The archive holds 10,000 fee rows on 79 pages, sorted on slip, with a height-2 B+ tree on slip (lesson 6.2).',
      'Now, the scan route: 79 reads, all sequential — 8 + 79 × 0.041 = 11.24 ms.',
      'So, the binary-search route: ⌈log₂ 80⌉ = 7 reads — but each lands wherever the key sends it, so 7 × 8 = 56 ms of arm time.',
      'Now, the tree route: descend the root, then the leaf — 2 reads × 8 ms = 16 ms, and the row is IN the leaf (clustered).',
      'Hence the tree wins on reads (2 against 79) and on wall clock (16 ms against 11.24… almost — the scan is sequential!).',
      'Hence the honest verdict at archive scale: reads 2 against 79 is the 39.5× win ch.6 recorded; the wall clock is close because the scan reads in order. At federation scale (1,575 pages), the scan’s 72 ms loses to the tree’s 16 ms outright — **cost depends on scale, and the census prices both**.',
    ], answer: 'The tree answers slip 3761 in 2 reads (16 ms); the scan needs 79 (11.24 ms sequential, 632 ms random) — the point predicate is the tree’s home turf.' },

    { kind: 'heading', text: 'Three Questions, Three Access Paths' },
    { kind: 'para', text: 'Selection operators come in three shapes on the archive, and each shape has its own cheapest path. The **point predicate** (`slip = 3761`) loves the tree: 2 reads. The **equality predicate** on a non-key (`mid = m200`) loves the hash: the bucket page holds every rid for that mid, so 1 read finds the pointers. The **range predicate** (`amount > 200`) is the trap — let us price all three honestly.' },
    { kind: 'para', text: 'First, equality. Every member owns exactly **25 slips** (10,000 rows ÷ 400 members — the season ledger is perfectly even). The hash on mid spreads 10,000 entries over 64 buckets, ~156 to a bucket; the entries for m200 ride in that one bucket page. So: 1 read for the bucket, then 25 row fetches. The fee rows are clustered on slip, NOT on mid — m200’s slips lie scattered across the file. Total: 1 + 25 = **26 reads**, and the fetches are random: 26 × 8 = **208 ms**. Compare the scan: 79 reads but 11.24 ms. On reads the hash wins 3×; on wall clock the scan fights back. The pool law of 6.1 whispers why: a scan touches each page once, in order, and never pays twice.' },
    { kind: 'para', text: 'Second, the range. The amount histogram (lesson 6.3) is perfectly even: 27 multiples of 10 from 0 to 260, **370 rows each**, plus 380 at zero. “Amount > 200” covers 6 values — 210 through 260 — so **6 × 370 = 2,220 rows**, a **selectivity of 0.222**. The scan answers in 79 reads, 11.24 ms, as always. What about the unclustered tree on amount from lesson 6.3? Descend: 2 reads. The range touches ⌈2220 ÷ 339⌉ = **7 leaf pages** (the tree holds 339 entries per leaf, 30 leaves total). So 9 index reads — then the killer: **2,220 scattered row fetches**. Total 2,229 reads ≈ **17,832 ms** of arm time.' },
    { kind: 'para', text: 'Set them side by side. The tree path spends 17,832 ms. The scan spends 11.24 ms. The scan wins by a factor of about **1,586**. This is the price of clustering: an unclustered index gives you POINTERS, and chasing pointers one row at a time is the most expensive walk on disk. Lesson 6.3 priced this trap at 2,370× for the [40,120] audit range; at > 200 the census says 1,586×. Same trap, different range.' },
    { kind: 'para', text: 'Flip the predicate’s size and the verdict flips with it. Ask for one value — amount = 260 — and the tree path carries 2 index reads plus 370 fetches: 372 reads, about 2,976 ms, against the same 11.24 ms scan. Ask for a rarer value still — slip lookups — and the tree wins outright, as the season opener showed: 2 reads against 79. The crossover sits where (rows fetched × 8 ms) exceeds (the scan’s 11.24 ms): roughly 2 rows for a random-heavy index path. The census therefore never says “indexes are fast” — it says **count the fetches, then decide**.' },
    { kind: 'figure', caption: 'The three predicate shapes and their cheapest paths: point (2 reads), equality (26), range (79 scan vs the 2,229-read tree trap). Bar lengths are log-scaled so both ends fit.', svg: db7AFig3() },
    { kind: 'callout', tone: 'warn', title: 'An index is not automatically faster', text: 'The audit range has a perfectly good tree on amount — and the optimizer must still choose the scan. The tree path costs 2,229 reads (17,832 ms); the scan costs 79 (11.24 ms). An unclustered index pays one random fetch per matching row, and 2,220 fetches drown 9 index reads. The optimizer in lesson 7.3 will re-learn this lesson and price every candidate before it commits. **In five-year-old words:** the index is a treasure map with 2,220 X marks, each in a different corner of the island. Walking all corners slowly is worse than one calm stroll down every street.' },

    { kind: 'heading', text: 'Sorting Without Dying' },
    { kind: 'para', text: 'Many operators want their input sorted: merge joins (lesson 7.2), GROUP BY, DISTINCT, ORDER BY. The file rarely comes sorted the way you need it — the fee file is sorted on slip, but the join wants it on mid. The DBMS’s answer is **external merge sort**: a two-phase machine that sorts a file far bigger than memory, and it is priced in I/Os like everything else.' },
    { kind: 'para', text: 'Phase 1 builds **runs**: read M = 64 pages into the pool, sort them, write them back as one sorted run. The fee file is 79 pages, so phase 1 reads 79 and writes 79 (158 I/Os) and leaves **⌈79 ÷ 63⌉ = 2 runs** — run 1 of 64 pages, run 2 of 15. Wait, why 63 and not 64? One pool slot stays reserved as the output buffer while the run is written. Phase 2 **merges** the runs: with 2 runs and 63 free slots, one merge pass suffices — read all 79 pages, write 79. Total: 158 + 158 = **316 I/Os**.' },
    { kind: 'para', text: 'The general formula is worth a card. With b pages and pool M, the cost is **2b × (⌈log<sub>M−1</sub>(b/M)⌉ + 1)** I/Os — the “+1” is phase 1, the log term counts the merge passes. On the archive: 2 × 79 × (⌈log₆₃(1.23)⌉ + 1) = 2 × 79 × 2 = 316. All of it sequential traffic: 316 × 0.041 = **12.96 ms**. Sorting the whole fee file costs less than ONE random read-and-fetch excursion for a mid-sized range. That is the power of sequential I/O.' },
    { kind: 'para', text: 'Where does the sort’s output live? In temporary pages the engine owns for the query’s lifetime — the census counts their writes exactly like table writes. That is why the sort’s cost is symmetric (b read, b written, every pass): a sorted copy must exist SOMEWHERE, and the disk is the only somewhere big enough when the file outgrows the pool. Real engines layer one refinement on top: they keep the runs on the same disk arm’s path so the merge streams sequentially — the census’s 0.041 ms per page already assumes it. When an exam quotes a sort cost, check the pool size first: the whole formula swings on M.' },
    { kind: 'derivation', title: 'The merge-sort cost formula', statement: 'Price external merge sort of a b-page file with pool M, in I/Os, and compute the archive’s number.', steps: [
      { label: 'Run generation', formula: '2b \\text{ I/Os}', explanation: 'Phase 1 reads every page once and writes every sorted run once: b reads plus b writes. The pool sorts M−1 pages at a time, so the file becomes ceil(b/(M−1)) runs.' },
      { label: 'Merge passes', formula: 'p = \\left\\lceil \\log_{M-1}(b/M) \\right\\rceil', explanation: 'Each merge pass can blend up to M−1 runs at once (one slot per run, one for output). If the phase-1 run count fits under M−1, p = 1 and one pass finishes.' },
      { label: 'Each pass costs', formula: '2b', explanation: 'A merge pass reads all b pages and writes all b pages back — there is no way to sort without touching every page in and out.' },
      { label: 'Total', formula: 'C_{sort} = 2b\\,(p + 1) = 2 \\times 79 \\times 2 = 316', explanation: 'The archive: b = 79, M = 64, so b/M = 1.23, log₆₃ of it is under 1, p = 1. One generation pass plus one merge pass, 158 I/Os each.' },
    ], result: '$C_{sort} = 316$ I/Os, all sequential — $316 \\times 0.041 = 12.96$ ms' },
    { kind: 'figure', caption: 'Phase 1 turns 79 pages into 2 sorted runs; phase 2 merges them in a single pass through the 63 free slots. 316 I/Os, about 13 ms.', svg: db7AFig2() },
    { kind: 'para', text: 'Read the figure with the pool in mind. The merge pass needs one slot per run plus one output slot — 3 slots against 63 available — so the archive’s sort is relaxed: it could blend 63 runs at once if phase 1 produced them. That headroom is exactly the bound from the next paragraph. A tight pool (say M = 8) would make the same file need ceil(79 ÷ 7) = 12 runs and a second pass; the formula swings on M, and the exam knows it.' },
    { kind: 'para', text: 'Scale the archive to the federation (lesson 6.2’s 20-club horizon): 200,000 slips on **1,575 pages**. Phase 1: ⌈1575 ÷ 63⌉ = **25 runs** — still under 63, so ONE merge pass still suffices: 2 × 1575 × 2 = **6,300 I/Os**. Recursion — a second merge pass — first appears when the run count itself exceeds 63, that is, when **b > M × (M−1) = 4,032 pages**. A 4,200-page file needs 67 runs and two merge passes: 2 × 4200 × 3 = 25,200 I/Os. The bound is a nice exam fact: **merge passes double the cost, and they are rare**.' },
    { kind: 'callout', tone: 'insight', title: 'Sort once, harvest often', text: 'The 316-I/O sort looks expensive next to the 79-read scan — until you notice what it buys. A file sorted on mid answers GROUP BY mid, ORDER BY mid, DISTINCT mid and the merge join of lesson 7.2, all at merge speed, forever after. One payment, many withdrawals: that is why real engines keep “interesting orders” alive across plan steps. **In five-year-old words:** tidying the whole toy shelf takes one long afternoon. But after the tidy, finding ANY toy takes a second.' },

    { kind: 'heading', text: 'Counting Without Sorting' },
    { kind: 'para', text: 'Aggregation is the quiet workhorse: “total fees per member”, “fees above 200 per season”. Formally: SUM(amount) **GROUP BY mid**. The textbook gives three plans, and pricing them is a beautiful little census because each plan is cheaper than the last — until a pool trick beats them all.' },
    { kind: 'para', text: 'Plan one, **sort-based**: sort the fee file on mid (316 I/Os, the machine above), then one merge pass counts each mid’s run of rows as it streams past. Cost: 316. Plan two, **hash-based**: partition the fee rows on h(mid) — read all 79, write them to 63 buckets (158 I/Os), then read each bucket and count (79). All rows of a member land in the same bucket, so the counts are easy. Cost: 79 + 79 + 79 = **237 I/Os**. Cheaper than sorting because hashing keeps no order you must maintain.' },
    { kind: 'para', text: 'Plan three is the engine’s actual trick. The aggregation needs only **400 counters** — one per member. Each counter holds a mid (4 B) and a running sum (8 B): 400 × 12 = **4,800 B ≈ 4.8 KB**, a rounding error against a 64-page (256 KiB) pool. So the engine scans the fee file ONCE (79 reads) and updates counters in memory as rows fly by. Cost: **79 I/Os**. The hash plan must pay to materialize partitions; the census keeps its tiny table live and never writes a byte. 79 against 237 against 316 — the pool law beats the textbook first-cuts.' },
    { kind: 'table', head: ['plan', 'reads', 'writes', 'total I/Os', 'note'], rows: [
      ['sort-based', '158', '158', '316', 'needs the sort; buys mid order for later operators'],
      ['hash-based', '158', '79', '237', 'partitions written once, read once to count'],
      ['pool-aware census', '79', '0', '79', '400 counters of 12 B ride the scan in memory'],
    ] },
    { kind: 'para', text: 'The census has an honest floor, and it is worth naming. Every aggregation MUST read every fee row at least once — otherwise a row might change the answer. That is 79 reads, minimum. The pool-aware plan hits the floor exactly; it is **I/O-optimal**. No plan can do better, only worse. Exercises 12 and 14 ask you to defend this floor against the hash and sort plans, and to extend it when the group table itself would outgrow the pool.' },
    { kind: 'para', text: 'One skew note keeps the census honest. The census plan’s counters live in memory, so its cost is 79 ONLY while the group count stays small — 400 members today, 4,800 B forever. A skewed world (the champion renter of lesson 6.3) does not hurt this plan: a counter is a counter, whether it counts 25 slips or 2,000. What hurts it is a world of MANY groups — aggregate per (member, film) and the table grows toward 400 × 120 pairs. The engine watches the table, and when it would outgrow the pool it falls back to the hash plan with its partitions. The census is a price list for THIS world; the optimizer re-prices for every world.' },

    { kind: 'heading', text: 'The Pipeline Tax' },
    { kind: 'para', text: 'A query is several operators holding hands. The join makes 10,000 result rows; the selection filters them; the projection trims them. How do the rows travel between operators? Two regimes. **Materialization**: each operator writes its whole output back to temporary pages, and the next operator reads them. **Pipelining**: rows flow from one operator to the next as they are made — a conveyor belt, no warehouse in between.' },
    { kind: 'para', text: 'Materialization is honest but heavy. The join’s 10,000 output rows at 32 B fill ⌈10000 × 32 ÷ 4072⌉ = **79 pages**. Writing them costs 79 I/Os; the next operator reads them back for another 79. That **158-I/O tax** is pure overhead — no row changed, no row lost, just a warehouse round trip. Pipelining pays **zero**: the selection consumes each result row the instant the join produces it. When an operator can stream (selections and projections almost always can), pipelining is free money.' },
    { kind: 'figure', caption: 'Materialized: the join’s output takes a write-then-read round trip (the 158-I/O tax). Pipelined: rows hand off directly and the tax vanishes. Total: 245 vs 87 I/Os.', svg: db7AFig4() },
    { kind: 'para', text: 'There is one more lever on the tax: make the rows smaller. A projection that keeps only `mid`, `mname` and `amount` shrinks the intermediate row from 32 B to **24 B** — and 4072 ÷ 24 = 169 rows per page, so the intermediate fits in ⌈10000 ÷ 169⌉ = **60 pages**. The tax drops from 158 to **120 I/Os** — a **38-I/O** saving from nothing but restraint about which columns travel. Lesson 7.3 will turn this lever into a rule with a name: projection pushdown.' },
    { kind: 'para', text: 'Pipelining has a boundary, and the census marks it. Some operators CANNOT stream — they must see everything before emitting anything. A sort is the classic: the last row can change the first output position. A hash join’s build phase is another: the hash table must be complete before probing starts. Such **blocking operators** force a materialization no matter what the planner wishes. The pipeline of this lesson’s example streams cleanly because selection and projection are per-row operators — but when lesson 7.2’s merge join wants sorted input, the sort block sits in the middle of the pipe, and its tax returns. Reading a plan honestly means spotting the blocks.' },
    { kind: 'example', title: 'Price the audit pipeline two ways', steps: [
      'Sol. The plan: join fee to member (lesson 7.2’s pool-aware block loop, 87 reads — member leads), then select amount > 200, then project mname.',
      'Now, materialized: the join writes its 10,000 rows (79 pages) and the selection reads them back: 87 + 79 + 79 = 245 I/Os.',
      'So, pipelined: the selection rides the join’s output stream: 87 + 0 = 87 I/Os — the tax vanishes.',
      'Now, with the projection pushed into the join too, the materialized tax shrinks to 60 pages each way: 87 + 60 + 60 = 207 I/Os.',
      'Hence pipelining beats even the projection-shrunk materialization by 120 I/Os, and beats the naive materialization by 158.',
    ], answer: 'Materialized 245 I/Os, projection-shrunk 207, pipelined 87 — the conveyor belt wins on this plan.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'GATE CSE prices every idea in this lesson inside its Section 9 databases unit (the official 2026 syllabus carries “File organization, indexing (e.g., B and B+ trees)” — the cost questions ride those lines): sort cost formulas with a given pool, aggregation plan comparisons, binary-search read counts, and the materialization-versus-pipelining delta. UGC-NET and university papers ask the same census with different world sizes. The skill the exams reward: write the formula, substitute the world’s numbers, keep units honest.' },

    { kind: 'heading', text: 'The Census, Assembled' },
    { kind: 'para', text: 'Assemble the lesson’s price list and read it as one table — this is the census the optimizer inherits in lesson 7.3. A scan is b reads. A tree lookup is 2. A hash equality is 1 bucket plus its row fetches. A sort is 2b(p + 1). An aggregation is 316, 237 or 79 depending on how much of the pool you exploit. A materialization hop is two pages per page of intermediate. And every price has a scale at which it flips — the tree beats the scan at federation scale, the scan beats the tree at archive scale.' },
    { kind: 'para', text: 'The cost model’s standing properties, to carry forward — the census compresses to five laws:' },
    { kind: 'list', marker: 'roman', items: [
      '(i) cost is counted in page transfers; CPU is priced at zero in the first approximation;',
      '(ii) a page read is 8 ms if random, 0.041 ms if sequential — a 195-fold gap that the plan’s shape decides;',
      '(iii) pool hits are free; the pool law of 6.1 says which re-references they are;',
      '(iv) every operator has a formula, and every formula has a world where it loses — the census is a price LIST, not a ranking;',
      '(v) the floor is honest: a correct query touches every row it could need at least once — 79 reads for the fee file.',
    ] },
    { kind: 'para', text: 'One lesson remains before the optimizer can think. The pipeline’s middle box — the join — is the most expensive operator the census has, and it has FOUR families of algorithms, each with its own formula, each winning at its own scale. The next lesson prices them all on the same archive join and hands the optimizer its hardest price list yet.' },
    { kind: 'para', text: 'And keep the census alive after this chapter ends. Every subject that touches a database leans on it: the backend engineer reading an EXPLAIN row, the analytics student pricing a warehouse scan, the exam candidate turning a formula into a number in ninety seconds. The archive’s numbers — 79 pages, 8 ms, 0.041 ms, 316 I/Os, a 158-I/O tax — are small enough to hold in your head and honest enough to trust. That was the design: a world you can price from memory, so the pricing habit follows you out of the archive into every system you will ever tune.' },
    { kind: 'terms', items: [
      { term: 'query cost', def: 'the total number of page transfers a plan performs; the DBMS’s first-approximation currency for comparing plans.' },
      { term: 'linear scan', def: 'reading every page of a file in order; b reads for a b-page file, cheapest when the predicate matches many rows.' },
      { term: 'binary search', def: 'halving the search space each probe on a sorted file: ceil(log2(b + 1)) reads for b pages.' },
      { term: 'external merge sort', def: 'the two-phase sort that handles files bigger than the pool: build runs, then merge them, cost 2b(p + 1) I/Os.' },
      { term: 'run', def: 'a sorted sub-file produced by phase 1; the merge phase blends up to M−1 runs per pass.' },
      { term: 'materialization', def: 'writing an operator’s whole output to temporary pages for the next operator to read; costs two I/Os per intermediate page.' },
      { term: 'pipelining', def: 'streaming rows between operators as they are produced; pays no materialization tax when the consumer can keep up.' },
    ] },
    { kind: 'equation', latex: 'C_{sort} = 2b\\left(\\left\\lceil \\log_{M-1}\\tfrac{b}{M} \\right\\rceil + 1\\right)', note: 'external merge sort of a b-page file with pool M — the archive’s 79-page fee file prices at 316 I/Os with M = 64' },
    { kind: 'formula', name: 'Scan cost', latex: 'C_{scan} = b', note: 'a b-page file scans for b page reads; the fee file: 79' },
    { kind: 'formula', name: 'Binary search reads', latex: 'C_{bin} = \\lceil \\log_2 (b + 1) \\rceil', note: 'sorted file, one probe target; the archive: ceil(log2 80) = 7' },
    { kind: 'formula', name: 'Hash equality reads', latex: 'C_{hash} = 1 + f', note: 'one bucket page plus f scattered row fetches; m200: 1 + 25 = 26' },
    { kind: 'formula', name: 'Materialization tax', latex: 'C_{mat} = 2 \\left\\lceil \\tfrac{n \\cdot r}{4072} \\right\\rceil', note: 'write plus read of an n-row, r-byte intermediate; 10,000 × 32 B = 79 pages = 158 I/Os' },
    { kind: 'quiz', items: [
      { q: 'The DBMS prices query cost first in what unit?', options: ['CPU instructions', 'bytes transmitted on the network', 'page transfers from disk', 'rows returned to the user', 'seconds of wall clock, always'], answer: 2, explain: 'The first-approximation cost model counts page transfers — every operator is priced in reads and writes of 4096-byte pages. CPU is ignored at this stage, and wall clock is derived, not primary: random reads cost 8 ms while sequential pages cost 0.041 ms, so raw seconds hide the shape of the plan. Rows returned measure output size, not the work to produce it.' },
      { q: 'A sequential scan of the 79-page fee file costs how long, following the census?', options: ['632 ms', '12.96 ms', '79 ms', '11.24 ms', '0.041 ms'], answer: 4, explain: 'The scan walks 79 pages sequentially: 8 ms to settle on the file, then 79 × 0.041 = 3.24 ms of transfer — 11.24 ms total. 632 ms is the SAME walk done as 79 random reads; 12.96 ms is the merge-sort cost, a different operator; 79 ms invents a 1 ms per page rate; 0.041 ms is one page, not the file.' },
      { q: 'Fetching every fee row of member m200 through the mid hash costs how many reads?', options: ['26', '1', '79', '64', '2,220'], answer: 0, explain: 'The hash bucket page (1 read) holds the rids, then 25 scattered row fetches — 10,000 rows ÷ 400 members = 25 each — total 1 + 25 = 26. One read alone finds only the pointers, not the rows; 79 is the scan; 64 is the bucket count; 2,220 is the amount > 200 row count, a different predicate entirely.' },
      { q: 'External merge sort of the 79-page fee file with pool M = 64 costs how many I/Os?', options: ['158', '632', '316', '237', '6,300'], answer: 2, explain: 'Phase 1 reads and writes 79 pages each way (158 I/Os) leaving ceil(79/63) = 2 runs; phase 2 merges both in one pass (another 158). Total 2 × 79 × (1 + 1) = 316. 158 is one phase alone; 632 is 79 random reads; 237 is the hash aggregation; 6,300 is the federation-scale sort (1,575 pages) — right formula, wrong world.' },
      { q: 'Materializing the join’s 10,000-row output before the selection adds what tax?', options: ['79 I/Os', '120 I/Os', '245 I/Os', '158 I/Os', 'zero'], answer: 3, explain: 'The intermediate is 10,000 × 32 B = 79 pages; writing it costs 79 and reading it back costs another 79 — 158 total. 79 is only the write half; 120 is the tax after projection pushdown shrinks rows to 24 B (60 pages); 245 is the WHOLE materialized plan (87 join + 158 tax), not the tax itself; zero is pipelining, the alternative that avoids the tax.' },
    ] },
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'How many page reads does a full linear scan of the fee file cost, and how long does it take if the pages are read sequentially?', solution: [
          'Sol. The fee file holds 10,000 rows of 32 B on ⌈320000 ÷ 4072⌉ = 79 pages.',
          'So, the scan reads every page once: 79 reads.',
          'Now, sequential timing: 8 ms to settle + 79 × 0.041 ms of transfer = 11.24 ms.',
        ], answer: '79 reads, about 11.24 ms sequential.' },
        { q: 'A B+ tree lookup on the archive’s fee index (slip) costs how many page reads, and why does the answer not depend on which slip you want?', solution: [
          'Sol. Lesson 6.2 built the tree with fanout 509 and 79 leaf pages, so level-1 holds ceil(79 ÷ 509) = 1 node: height 2.',
          'Now, any lookup descends one root and one leaf: 2 reads.',
          'So, the answer is height-determined, not key-determined — every slip lives exactly two levels deep.',
        ], answer: '2 reads — the tree’s height.' },
      ] },
      { level: 'L2', questions: [
        { q: 'The fee file is sorted on slip. How many reads does binary search need to find one slip, and how does that compare with the scan’s read count?', solution: [
          'Sol. Binary search halves the page range each probe: the count is ⌈log₂(b + 1)⌉ for b pages.',
          'Now, substitute: ⌈log₂ 80⌉ = 7 reads.',
          'So, the scan needs 79 reads; binary search touches 7 — but each is a random read at 8 ms.',
        ], answer: '7 reads against the scan’s 79.' },
        { q: 'How many fee rows belong to one member in this archive, and which pinned census fact guarantees the number is exact?', solution: [
          'Sol. The archive carries 10,000 fee rows and 400 members.',
          'Now, the season ledger is perfectly even — 10 seasons × 1,000 slips, and every member holds exactly 25.',
          'So, 10,000 ÷ 400 = 25, exact by the uniform ledger, not an average.',
        ], answer: 'Exactly 25 slips per member.' },
        { q: 'You have read m200’s bucket page from the mid hash. How many more reads bring all of m200’s fee rows into memory, and why is the count what it is?', solution: [
          'Sol. The bucket gives 25 rids (one per slip of m200).',
          'Now, the fee file is clustered on slip, not mid — the 25 rows lie scattered, so each needs its own random read.',
          'So, 25 fetches, plus the 1 already spent: 26 reads total, about 208 ms of arm time.',
        ], answer: '25 more (26 total) — the rows are scattered because the file is clustered on slip.' },
      ] },
      { level: 'L3', questions: [
        { q: 'How many fee rows carry amount > 200, and what is the predicate’s selectivity?', solution: [
          'Sol. The amount histogram has 27 multiples of 10 in [0, 260]; values above 200 are 210, 220, 230, 240, 250, 260 — six values.',
          'Now, each carries 370 rows: 6 × 370 = 2,220.',
          'So, selectivity = 2,220 ÷ 10,000 = 0.222.',
        ], answer: '2,220 rows, selectivity 0.222.' },
        { q: 'Using the unclustered tree on amount, how many index reads reach the leaf pages holding the amount > 200 entries?', solution: [
          'Sol. The tree holds 339 entries per leaf; the range covers 2,220 rows.',
          'Now, leaf pages touched: ⌈2220 ÷ 339⌉ = ⌈6.55⌉ = 7.',
          'So, descend the root (2 reads) plus 7 range leaves: 9 index reads.',
          'Now, the entries hold rids only — the rows themselves still need fetching.',
        ], answer: '9 index reads (2 to descend + 7 range leaves).', figures: [{ caption: 'The height-2 amount tree: descend the root, then sweep the 7 leaves that hold the range entries.', svg: db7AS1() }] },
        { q: 'Exam-style. Sort the 79-page fee file on mid with a pool of M = 64 pages. Give the run count, the merge-pass count and the total I/O cost.', solution: [
          'Sol. Phase 1 fills the pool minus one output slot: 63 pages per run.',
          'Now, runs: ⌈79 ÷ 63⌉ = 2 — run 1 of 64 pages, run 2 of 15.',
          'So, merge passes: 2 runs ≤ 63 slots, so p = 1.',
          'Now, cost: 2b(p + 1) = 2 × 79 × 2 = 316 I/Os — 79 read + 79 write in each phase.',
        ], answer: '2 runs, 1 merge pass, 316 I/Os (12.96 ms sequential).', figures: [{ caption: 'Phase 1 writes two runs; phase 2 streams both through the free slots in a single merge pass.', svg: db7AS2() }] },
      ] },
      { level: 'L4', questions: [
        { q: 'Exam-style. The federation archive holds 200,000 slips on 1,575 pages. Compute its external merge sort cost with the same pool of 64, and state how close the file is to forcing a second merge pass.', solution: [
          'Sol. Phase-1 runs: ⌈1575 ÷ 63⌉ = 25 runs.',
          'Now, 25 ≤ 63, so one merge pass still suffices: cost 2 × 1575 × (1 + 1) = 6,300 I/Os.',
          'So, the second pass appears when runs exceed 63 — b > M(M − 1) = 64 × 63 = 4,032 pages.',
          'Now, 1,575 is well under the bound: the archive could grow 2.56× before the sort recurses.',
        ], answer: '6,300 I/Os; recursion starts past 4,032 pages — 2.56× of headroom remains.' },
        { q: 'Materializing a 10,000-row join output costs how many extra I/Os? If a projection first shrinks the rows to 24 B, what does the tax become and how much did the projection save?', solution: [
          'Sol. Full rows: 10,000 × 32 B = 320,000 B → ⌈320000 ÷ 4072⌉ = 79 pages.',
          'Now, write + read = 158 I/Os of tax.',
          'So, projected rows: 4072 ÷ 24 = 169 per page → ⌈10000 ÷ 169⌉ = 60 pages.',
          'Now, projected tax: 60 + 60 = 120 I/Os; the saving is 158 − 120 = 38.',
        ], answer: 'Tax 158 I/Os; projected 120; the projection saves 38.' },
        { q: 'Exam-style. Price SUM(amount) GROUP BY mid three ways — sort-based, hash-based, pool-aware — and name which is I/O-optimal with proof.', solution: [
          'Sol. Sort-based: sort on mid (316 I/Os), then count during the merge: 316 total.',
          'Now, hash-based: partition (79 read + 79 write), then count per bucket (79 read): 237 total.',
          'So, pool-aware: 400 counters × 12 B = 4,800 B ≈ 4.8 KB rides one scan of 79 reads: 79 total.',
          'Now, the floor: a correct aggregation must read every fee row at least once, so 79 is optimal — the census plan achieves the floor.',
        ], answer: '316, 237, 79 — the pool-aware census is I/O-optimal because every row must be read at least once.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Exam-style. The optimizer must fetch every row with amount > 200. It holds both a scan and the unclustered amount tree. Which does it pick, justified with wall clocks and read counts?', solution: [
          'Sol. Scan: 79 sequential reads, 8 + 79 × 0.041 = 11.24 ms.',
          'Now, tree path: descend 2 + range leaves ⌈2220 ÷ 339⌉ = 7, so 9 index reads — then 2,220 scattered row fetches at 8 ms each: 17,832 ms.',
          'So, the scan wins by 17,832 ÷ 11.24 ≈ 1,586×.',
          'Now, the reason: the tree is UNCLUSTERED — it yields pointers, and pointer-chasing at 8 ms a row cannot survive 2,220 of them.',
        ], answer: 'The scan (11.24 ms) — the tree path costs 2,229 reads ≈ 17,832 ms, a 1,586× loss.', figures: [{ caption: 'The two candidates on a log scale: the scan’s 79 reads against the tree path’s 2,229 (9 index + 2,220 fetches).', svg: db7AS3() }] },
        { q: 'When does external merge sort need a SECOND merge pass, and what does the second pass do to the cost of sorting a 4,200-page file?', solution: [
          'Sol. Phase 1 leaves ceil(b ÷ (M − 1)) runs; the merge can blend at most M − 1 = 63 at once.',
          'Now, a second pass is needed exactly when the run count exceeds 63: b > M(M − 1) = 4,032 pages.',
          'So, for b = 4,200: runs = ⌈4200 ÷ 63⌉ = 67 > 63 → p = 2 merge passes.',
          'Now, cost: 2 × 4200 × (2 + 1) = 25,200 I/Os — the extra pass adds a full read-and-write of the file.',
        ], answer: 'Past b = 4,032 pages (M(M−1) with M = 64); 4,200 pages sorts for 25,200 I/Os.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Exam-style. Prove from the cost model that no aggregation plan for SUM(amount) GROUP BY mid can beat 79 I/Os on this archive, and then exhibit a world where the pool-aware plan itself must change.', solution: [
          'Sol. Lower bound: the answer depends on EVERY fee row — skipping any row could change a sum — so every correct plan reads all 79 pages at least once.',
          'Now, the pool-aware plan reads exactly 79 and writes nothing: it meets the lower bound, so it is optimal.',
          'So, the hash plan pays 237 because partitioning must WRITE (79) before it reads buckets (79) on top of the first read (79); the sort plan pays 316 for two full round trips.',
          'Now, the census plan’s secret is the group table’s size: 400 × 12 B = 4.8 KB against a 256 KiB pool.',
          'Hence the world that breaks it: group counts beyond pool capacity — e.g. aggregating per (mid, paid_on) at 400 × 10 = 4,000 groups × 12 B = 48 KB still fits, but per-slip census (10,000 groups × 12 B = 120 KB) still fits, while a per-row counter (10,000 × 100 B = 1 MB) would not — then the plan must spill, and the hash structure returns.',
        ], answer: '79 is the information-theoretic floor and the census plan meets it; the plan must spill when the group table itself exceeds the pool.' },
        { q: 'Exam-style. The DBMS must answer “how many fee rows per member AND the distinct paid_on values of member m200” in one pass. Design the plan, price it, and prove its optimality given the pool.', solution: [
          'Sol. Both answers read the same 79 fee pages: a single scan can maintain the 400 per-member counters AND, for m200’s 25 rows, collect their paid_on values on the fly.',
          'Now, price: 79 reads, 0 writes — the same floor as the plain census.',
          'So, the distinct values need a tiny per-visit structure: m200’s paid_on set is at most 25 entries, trivially in memory.',
          'Now, optimality: the lower bound is still 79 (every row matters to the counts), and the plan touches each page exactly once, sequentially.',
          'Hence combining predicates on one scan is FREE at the plan level — the reason real optimizers fuse selections and aggregations into single pass plans whenever the state fits the pool.',
        ], answer: 'One 79-read scan carries both answers; optimality holds because every row must be read at least once.' },
      ] },
    ] },
  ],
}
