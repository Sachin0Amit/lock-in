import type { Chapter, Lesson } from '../../../types'

/**
 * Database Management Systems — chapter 7 — "Query Processing and
 * Optimization" — COMPLETE 3 of 3 (The Operator Cost Census; Join Algorithms Compared; The Optimizer's Transformation Rules).
 * Authored by the EXAM-GAP LANE RUN 64 (2027-01-01, the ALL-SUBJECTS
 * rotation, slot 8 computer-science — ch.1-3 closed by CS RUNs 43-55,
 * ch.4 RUN 26, ch.5 RUN 38, ch.6 RUN 51). The seat parts are INLINED
 * here from docs/research/dbms-ch07-wip/part-db7{A,B,C}.ts (the db7
 * prefix law keeps every helper unique); the engines v-db7A/B/C.ts
 * (104 + 88 + 93 checks green), the orchestrator's chapter verifier
 * scripts/verify-dbms-ch07.ts and pin_check_db7.py (107/107 GREEN
 * pre-prose) carry the gate. Seats A and B were ORCHESTRATOR
 * DIRECT-WRITTEN after two empty gateway waves each (the run-56..63
 * ladder). The quiz keys are library-fresh against the live book
 * census (1,216 lessons / 864 distinct) and pairwise-distinct across
 * the whole book ([2,4,0,2,3] / [1,0,1,4,2] / [0,3,2,4,0]).
 * Ground: SKS 7e banked arc (ch.12-13) + the official GATE 2026 CSE
 * syllabus PDF fetched live (Section 9 verbatim) + the Georgia Tech
 * CS-4420 join slides fetched live — study-never-reproduce absolute,
 * every register OUR OWN on the archive world.
 *
 * Palette: the CS shelf's DLD slate census (blue IS a member here).
 */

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
    { kind: 'para', text: 'Your counter never stops asking. “Give me member m200’s season slips.” “How much did the club collect above 200 this season?” Each question runs a little machine over the archive. You own the machine. Chapter 6 bought its parts for you: pages, a tree, a hash. Now ask the question a careful owner asks before every purchase. **What does each part cost to use?**' },
    { kind: 'para', text: 'Here is the whole lesson in one breath. Picture a factory line. Each station does one job, and every station charges you for the parts it pulls. A query is exactly that line: a **pipeline of operators** — scan, select, join, project. Each operator reads pages. So a query’s cost is its operators’ page reads, added up. Learn each operator’s price once. Then you can price any query. That price list is the **operator cost census** — the census of what every operator charges. It is the ground the optimizer stands on in lesson 7.3.' },
    { kind: 'para', text: 'Think of a grocery run. The store is the archive. Every aisle you walk costs time. Some questions walk you straight to one shelf — a tree lookup. Some make you walk every aisle — a scan. Some tricks, like sorting first, cost effort now to save effort later. Often ten times over. By the end you will price every one of these walks in the unit the disk understands: **page reads**.' },
    { kind: 'figure', caption: 'The query pipeline priced in page reads: the scan of the fee file, the selection, the join (priced next lesson) and the projection, with the two speeds of the currency marked.', svg: db7AFig1() },

    { kind: 'heading', text: 'The Currency: Page Reads' },
    { kind: 'para', text: 'The DBMS measures cost in **page reads** — the number of 4096-byte pages it must pull from disk. One page read is one coin. Why pages, not rows? Because the disk never delivers rows. It delivers whole pages, always. Reading one row of a page costs the same coin as reading all 127 rows of it. So the smart query touches **few pages**. It does not merely touch few rows.' },
    { kind: 'callout', tone: 'definition', title: 'The cost model', text: 'A query’s cost is the total number of page transfers it performs. Count them over every operator of its plan. CPU work is ignored in the first approximation. **In five-year-old words:** every trip to the disk costs one coin per page. The best query spends the fewest coins. Every coin is time you wait.' },
    { kind: 'para', text: 'Not all coins are equal, though. Lesson 6.1 pinned the two speeds. A **random read** — the arm swings to a new spot — costs **8 ms** (seek 5 + rotation 2.4 + transfer 0.6). A **sequential page** — the next page on the same track — costs just **0.041 ms** at 100 MB/s. That is a **195-fold** gap. One coin can be a penny or a pound. The query’s shape decides which.' },
    { kind: 'para', text: 'The buffer pool from lesson 6.1 rides along too. It holds 64 pages of recently used data. A read that hits the pool is free — no coin at all. So the census counts **logical reads**, and the pool law tells you how many become real trips. Keep all three ideas in your pocket: pages are coins, random coins are heavy, and pooled coins are free.' },
    { kind: 'para', text: 'One honest note before the census begins. This model is a first approximation. It is the SAME approximation every textbook and every exam uses. It ignores CPU time, network hops, and the cost of deciding the plan itself. That is not laziness — it is the model’s power. The currency is simple. So plans can be priced in a line of arithmetic, and you can check that arithmetic by hand in an exam hall. The census keeps the model honest. It always carries its two speeds and its pool law beside it.' },

    { kind: 'heading', text: 'The Scan, Priced' },
    { kind: 'para', text: 'The simplest operator is the **linear scan** — walk every page of the file, check each row. The fee file holds **79 pages** (10,000 rows at 32 bytes, 127 to a page). So a scan is **79 reads**. Walk them sequentially and watch the bill. The first read pays the 8 ms settle-in. Then 79 pages flow at 0.041 ms each. That is 8 + 79 × 0.041 = **11.24 ms**. Eleven milliseconds to touch ten thousand rows. The dense archive makes the scan cheap.' },
    { kind: 'para', text: 'Now price the same walk as if the pages were scattered. 79 random reads × 8 ms = **632 ms**. Same 79 coins, but every coin the heavy kind. That is the 56.2× lesson from 6.1 again: **sequential order is a superpower**. It is why the DBMS hugs the file layout. It is why the join algorithms of the next lesson fight so hard to read pages in order.' },
    { kind: 'para', text: 'The fee file has a second trick. Ch.5 sorted it on “slip” and ch.6 kept it that way. The tree on slip is **clustered** — the rows really do lie on disk in slip order. On sorted data you may skip with **binary search**. You already do this at home. Open a phone book in the middle. Too far? Take half of the half. The machine does the same: check the middle page, halve, repeat. The page count is ⌈log₂(b + 1)⌉ with b = 79 pages: ⌈log₂ 80⌉ = **7 reads**. Ch.6 priced this exactly. Seven arm swings instead of seventy-nine.' },
    { kind: 'para', text: 'Sorted data also serves the quiet operators for free. DISTINCT slip streams the file once and drops consecutive duplicates: 79 reads, no sort needed — the sort already happened. ORDER BY slip is free too: the file IS the answer, in order, as it streams. Here is one of the census’s deepest lessons: **an interesting order, once paid for, keeps paying**. Lesson 7.2 will exploit exactly this. A merge join is cheap when its inputs are already ordered. And the sort we price below is often already paid for by someone upstream.' },
    { kind: 'example', title: 'The season opener: find slip 3761, three ways', steps: [
      'Take the scene: the archive holds 10,000 fee rows on 79 pages, sorted on slip, with a height-2 B+ tree on slip (lesson 6.2).',
      'Now, the scan route: 79 reads, all sequential — 8 + 79 × 0.041 = 11.24 ms.',
      'So, the binary-search route: ⌈log₂ 80⌉ = 7 reads — but each lands wherever the key sends it, so 7 × 8 = 56 ms of arm time.',
      'Now, the tree route: descend the root, then the leaf — 2 reads × 8 ms = 16 ms, and the row is IN the leaf (clustered).',
      'Hence the tree wins on reads (2 against 79) and on wall clock (16 ms against 11.24… almost — the scan is sequential!).',
      'Hence the honest verdict at archive scale: reads 2 against 79 is the 39.5× win ch.6 recorded. The wall clock is close because the scan reads in order. At federation scale (1,575 pages), the scan’s 72 ms loses to the tree’s 16 ms outright. **Cost depends on scale, and the census prices both.**',
    ], answer: 'The tree answers slip 3761 in 2 reads (16 ms); the scan needs 79 (11.24 ms sequential, 632 ms random) — the point predicate is the tree’s home turf.' },

    { kind: 'heading', text: 'Three Questions, Three Access Paths' },
    { kind: 'para', text: 'Selection operators come in three shapes on the archive. Each shape has its own cheapest path. The **point predicate** (“slip = 3761”) loves the tree: 2 reads. The **equality predicate** on a non-key (“mid = m200”) loves the hash. The bucket page holds every rid for that mid, so 1 read finds the pointers. The **range predicate** (“amount > 200”) is the trap. Let us price all three honestly.' },
    { kind: 'para', text: 'First, equality. Every member owns exactly **25 slips** (10,000 rows ÷ 400 members — the season ledger is perfectly even). The hash on mid spreads 10,000 entries over 64 buckets, ~156 to a bucket. The entries for m200 ride in that one bucket page. So: 1 read for the bucket, then 25 row fetches. The fee rows are clustered on slip, NOT on mid. m200’s slips lie scattered across the file. Total: 1 + 25 = **26 reads**, and the fetches are random: 26 × 8 = **208 ms**. Now compare the scan: 79 reads but 11.24 ms. On reads the hash wins 3×. On wall clock the scan fights back. The pool law of 6.1 whispers why. A scan touches each page once, in order, and never pays twice.' },
    { kind: 'para', text: 'Second, the range. The amount histogram (lesson 6.3) is perfectly even: 27 multiples of 10 from 0 to 260, **370 rows each**, plus 380 at zero. “Amount > 200” covers 6 values — 210 through 260. That is **6 × 370 = 2,220 rows**, a **selectivity of 0.222**. The scan answers in 79 reads, 11.24 ms, as always. What about the unclustered tree on amount from lesson 6.3? Descend: 2 reads. The range touches ⌈2220 ÷ 339⌉ = **7 leaf pages** (the tree holds 339 entries per leaf, 30 leaves total). So 9 index reads. Then the killer: **2,220 scattered row fetches**. Total 2,229 reads ≈ **17,832 ms** of arm time.' },
    { kind: 'para', text: 'Set them side by side. The tree path spends 17,832 ms. The scan spends 11.24 ms. The scan wins by a factor of about **1,586**. This is the price of clustering. An unclustered index gives you POINTERS. Chasing pointers one row at a time is the most expensive walk on disk. Lesson 6.3 priced this trap at 2,370× for the [40,120] audit range. At > 200 the census says 1,586×. Same trap, different range.' },
    { kind: 'para', text: 'Flip the predicate’s size and the verdict flips with it. Ask for one value — amount = 260 — and the tree path carries 2 index reads plus 370 fetches. That is 372 reads, about 2,976 ms, against the same 11.24 ms scan. Ask for a rarer value still — slip lookups — and the tree wins outright, as the season opener showed: 2 reads against 79. Where is the crossover? Where (rows fetched × 8 ms) exceeds the scan’s 11.24 ms. Roughly 2 rows for a random-heavy index path. The census therefore never says “indexes are fast”. It says **count the fetches, then decide**.' },
    { kind: 'figure', caption: 'The three predicate shapes and their cheapest paths: point (2 reads), equality (26), range (79 scan vs the 2,229-read tree trap). Bar lengths are log-scaled so both ends fit.', svg: db7AFig3() },
    { kind: 'callout', tone: 'warn', title: 'An index is not automatically faster', text: 'The audit range has a perfectly good tree on amount — and the optimizer must still choose the scan. The tree path costs 2,229 reads (17,832 ms); the scan costs 79 (11.24 ms). An unclustered index pays one random fetch per matching row, and 2,220 fetches drown 9 index reads. The optimizer in lesson 7.3 will re-learn this lesson and price every candidate before it commits. **In five-year-old words:** the index is a treasure map with 2,220 X marks, each in a different corner of the island. Walking all corners slowly is worse than one calm stroll down every street.' },

    { kind: 'heading', text: 'Sorting Without Dying' },
    { kind: 'para', text: 'Many operators want their input sorted: merge joins (lesson 7.2), GROUP BY, DISTINCT, ORDER BY. The file rarely comes sorted the way you need it. The fee file is sorted on slip, but the join wants it on mid. Imagine sorting a towering stack of exam papers on your kitchen table. The table is too small for the whole stack. So you sort one armful at a time and keep the tidy piles. Then you merge the piles into one big sorted stack. The DBMS does the same with **external merge sort** — a two-phase machine that sorts a file far bigger than memory. And it is priced in I/Os like everything else.' },
    { kind: 'para', text: 'Phase 1 builds **runs**. A **run** is one tidy, sorted pile. Read M = 64 pages into the pool, sort them, write them back as one sorted run. The fee file is 79 pages, so phase 1 reads 79 and writes 79 (158 I/Os) and leaves **⌈79 ÷ 63⌉ = 2 runs** — run 1 of 64 pages, run 2 of 15. Wait, why 63 and not 64? One pool slot stays reserved as the output buffer while the run is written. Phase 2 **merges** the runs. With 2 runs and 63 free slots, one merge pass suffices: read all 79 pages, write 79. Total: 158 + 158 = **316 I/Os**.' },
    { kind: 'para', text: 'The general formula is worth a card. With b pages and pool M, the cost is **2b × (⌈log<sub>M−1</sub>(b/M)⌉ + 1)** I/Os. The “+1” is phase 1. The log term counts the merge passes. On the archive: 2 × 79 × (⌈log₆₃(1.23)⌉ + 1) = 2 × 79 × 2 = 316. All of it sequential traffic: 316 × 0.041 = **12.96 ms**. Sorting the whole fee file costs less than ONE random read-and-fetch excursion for a mid-sized range. That is the power of sequential I/O.' },
    { kind: 'para', text: 'Where does the sort’s output live? In temporary pages the engine owns for the query’s lifetime. The census counts their writes exactly like table writes. That is why the sort’s cost is symmetric (b read, b written, every pass). A sorted copy must exist SOMEWHERE. And the disk is the only somewhere big enough when the file outgrows the pool. Real engines layer one refinement on top. They keep the runs on the same disk arm’s path, so the merge streams sequentially. The census’s 0.041 ms per page already assumes it. When an exam quotes a sort cost, check the pool size first. The whole formula swings on M.' },
    { kind: 'derivation', title: 'The merge-sort cost formula', statement: 'Price external merge sort of a b-page file with pool M, in I/Os, and compute the archive’s number.', steps: [
      { label: 'Run generation', formula: '2b \\text{ I/Os}', explanation: 'Phase 1 reads every page once and writes every sorted run once: b reads plus b writes. The pool sorts M−1 pages at a time, so the file becomes ceil(b/(M−1)) runs.' },
      { label: 'Merge passes', formula: 'p = \\left\\lceil \\log_{M-1}(b/M) \\right\\rceil', explanation: 'Each merge pass can blend up to M−1 runs at once (one slot per run, one for output). If the phase-1 run count fits under M−1, p = 1 and one pass finishes.' },
      { label: 'Each pass costs', formula: '2b', explanation: 'A merge pass reads all b pages and writes all b pages back — there is no way to sort without touching every page in and out.' },
      { label: 'Total', formula: 'C_{sort} = 2b\\,(p + 1) = 2 \\times 79 \\times 2 = 316', explanation: 'The archive: b = 79, M = 64, so b/M = 1.23, log₆₃ of it is under 1, p = 1. One generation pass plus one merge pass, 158 I/Os each.' },
    ], result: '$C_{sort} = 316$ I/Os, all sequential — $316 \\times 0.041 = 12.96$ ms' },
    { kind: 'figure', caption: 'Phase 1 turns 79 pages into 2 sorted runs; phase 2 merges them in a single pass through the 63 free slots. 316 I/Os, about 13 ms.', svg: db7AFig2() },
    { kind: 'para', text: 'Read the figure with the pool in mind. The merge pass needs one slot per run plus one output slot. That is 3 slots against 63 available. So the archive’s sort is relaxed: it could blend 63 runs at once if phase 1 produced them. That headroom is exactly the bound from the next paragraph. A tight pool (say M = 8) would make the same file need ceil(79 ÷ 7) = 12 runs and a second pass. The formula swings on M, and the exam knows it.' },
    { kind: 'para', text: 'Scale the archive to the federation (lesson 6.2’s 20-club horizon): 200,000 slips on **1,575 pages**. Phase 1: ⌈1575 ÷ 63⌉ = **25 runs** — still under 63, so ONE merge pass still suffices: 2 × 1575 × 2 = **6,300 I/Os**. When does recursion appear — a second merge pass? When the run count itself exceeds 63. That is when **b > M × (M−1) = 4,032 pages**. A 4,200-page file needs 67 runs and two merge passes: 2 × 4200 × 3 = 25,200 I/Os. The bound is a nice exam fact: **merge passes double the cost, and they are rare**.' },
    { kind: 'callout', tone: 'insight', title: 'Sort once, harvest often', text: 'The 316-I/O sort looks expensive next to the 79-read scan — until you notice what it buys. A file sorted on mid answers GROUP BY mid, ORDER BY mid, DISTINCT mid and the merge join of lesson 7.2, all at merge speed, forever after. One payment, many withdrawals: that is why real engines keep “interesting orders” alive across plan steps. **In five-year-old words:** tidying the whole toy shelf takes one long afternoon. But after the tidy, finding ANY toy takes a second.' },

    { kind: 'heading', text: 'Counting Without Sorting' },
    { kind: 'para', text: 'Aggregation is the quiet workhorse. You already do it at home: count a jar of coins into piles, one pile per month, and keep a tally per pile. On the archive it reads “total fees per member” or “fees above 200 per season”. Formally: SUM(amount) **GROUP BY mid**. The textbook gives three plans. Pricing them is a beautiful little census: each plan is cheaper than the last. Then a pool trick beats them all.' },
    { kind: 'para', text: 'Plan one, **sort-based**: sort the fee file on mid (316 I/Os, the machine above), then one merge pass counts each mid’s run of rows as it streams past. Cost: 316. Plan two, **hash-based**: partition the fee rows on h(mid) — read all 79, write them to 63 buckets (158 I/Os), then read each bucket and count (79). All rows of a member land in the same bucket, so the counts are easy. Cost: 79 + 79 + 79 = **237 I/Os**. Why cheaper than sorting? Because hashing keeps no order you must maintain.' },
    { kind: 'para', text: 'Plan three is the engine’s actual trick. The aggregation needs only **400 counters** — one per member. Each counter holds a mid (4 B) and a running sum (8 B): 400 × 12 = **4,800 B ≈ 4.8 KB**. That is a rounding error against a 64-page (256 KiB) pool. So the engine scans the fee file ONCE (79 reads) and updates counters in memory as rows fly by. Cost: **79 I/Os**. The hash plan must pay to materialize partitions. The census keeps its tiny table live and never writes a byte. 79 against 237 against 316 — the pool law beats the textbook first-cuts.' },
    { kind: 'table', head: ['plan', 'reads', 'writes', 'total I/Os', 'note'], rows: [
      ['sort-based', '158', '158', '316', 'needs the sort; buys mid order for later operators'],
      ['hash-based', '158', '79', '237', 'partitions written once, read once to count'],
      ['pool-aware census', '79', '0', '79', '400 counters of 12 B ride the scan in memory'],
    ] },
    { kind: 'para', text: 'The census has an honest floor, and it is worth naming. Every aggregation MUST read every fee row at least once. Otherwise a row might change the answer. That is 79 reads, minimum. The pool-aware plan hits the floor exactly. It is **I/O-optimal** — no plan can do better, only worse. Exercises 12 and 14 ask you to defend this floor against the hash and sort plans, and to extend it when the group table itself would outgrow the pool.' },
    { kind: 'para', text: 'One skew note keeps the census honest. The census plan’s counters live in memory. So its cost is 79 ONLY while the group count stays small — 400 members today, 4,800 B forever. A skewed world (the champion renter of lesson 6.3) does not hurt this plan. A counter is a counter, whether it counts 25 slips or 2,000. What hurts it is a world of MANY groups. Aggregate per (member, film) and the table grows toward 400 × 120 pairs. The engine watches the table. When it would outgrow the pool, it falls back to the hash plan with its partitions. The census is a price list for THIS world. The optimizer re-prices for every world.' },

    { kind: 'heading', text: 'The Pipeline Tax' },
    { kind: 'para', text: 'A query is several operators holding hands. The join makes 10,000 result rows. The selection filters them. The projection trims them. How do the rows travel between operators? Picture two ways to move boxes down a factory line. One sends every crate to a warehouse between stations. One passes crates straight from hand to hand. Two regimes, same choice. **Materialization**: each operator writes its whole output back to temporary pages, and the next operator reads them — a warehouse between stations. **Pipelining**: rows flow from one operator to the next as they are made — a conveyor belt, no warehouse in between.' },
    { kind: 'para', text: 'Materialization is honest but heavy. The join’s 10,000 output rows at 32 B fill ⌈10000 × 32 ÷ 4072⌉ = **79 pages**. Writing them costs 79 I/Os. The next operator reads them back for another 79. That **158-I/O tax** is pure overhead. No row changed. No row lost. Just a warehouse round trip. Pipelining pays **zero**: the selection consumes each result row the instant the join produces it. When an operator can stream, pipelining is free money. Selections and projections almost always can stream.' },
    { kind: 'figure', caption: 'Materialized: the join’s output takes a write-then-read round trip (the 158-I/O tax). Pipelined: rows hand off directly and the tax vanishes. Total: 245 vs 87 I/Os.', svg: db7AFig4() },
    { kind: 'para', text: 'There is one more lever on the tax: make the rows smaller. A projection that keeps only “mid”, “mname” and “amount” shrinks the intermediate row from 32 B to **24 B**. Now 4072 ÷ 24 = 169 rows per page. So the intermediate fits in ⌈10000 ÷ 169⌉ = **60 pages**. The tax drops from 158 to **120 I/Os**. That is a **38-I/O** saving from nothing but restraint about which columns travel. Lesson 7.3 will turn this lever into a rule with a name: projection pushdown.' },
    { kind: 'para', text: 'Pipelining has a boundary, and the census marks it. Some operators CANNOT stream. They must see everything before emitting anything. A sort is the classic: the last row can change the first output position. A hash join’s build phase is another: the hash table must be complete before probing starts. Such **blocking operators** force a materialization no matter what the planner wishes. This lesson’s example streams cleanly, because selection and projection are per-row operators. But lesson 7.2’s merge join wants sorted input. Then the sort block sits in the middle of the pipe, and its tax returns. Reading a plan honestly means spotting the blocks.' },
    { kind: 'example', title: 'Price the audit pipeline two ways', steps: [
      'Take the plan: join fee to member (lesson 7.2’s pool-aware block loop, 87 reads — member leads), then select amount > 200, then project mname.',
      'Now, materialized: the join writes its 10,000 rows (79 pages) and the selection reads them back: 87 + 79 + 79 = 245 I/Os.',
      'So, pipelined: the selection rides the join’s output stream: 87 + 0 = 87 I/Os — the tax vanishes.',
      'Now, with the projection pushed into the join too, the materialized tax shrinks to 60 pages each way: 87 + 60 + 60 = 207 I/Os.',
      'Hence pipelining beats even the projection-shrunk materialization by 120 I/Os, and beats the naive materialization by 158.',
    ], answer: 'Materialized 245 I/Os, projection-shrunk 207, pipelined 87 — the conveyor belt wins on this plan.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'GATE CSE prices every idea in this lesson inside its Section 9 databases unit (the official 2026 syllabus carries “File organization, indexing (e.g., B and B+ trees)” — the cost questions ride those lines): sort cost formulas with a given pool, aggregation plan comparisons, binary-search read counts, and the materialization-versus-pipelining delta. UGC-NET and university papers ask the same census with different world sizes. The skill the exams reward: write the formula, substitute the world’s numbers, keep units honest.' },

    { kind: 'heading', text: 'The Census, Assembled' },
    { kind: 'para', text: 'Assemble the lesson’s price list and read it as one table. This is the census the optimizer inherits in lesson 7.3. A scan is b reads. A tree lookup is 2. A hash equality is 1 bucket plus its row fetches. A sort is 2b(p + 1). An aggregation is 316, 237 or 79, depending on how much of the pool you exploit. A materialization hop is two pages per page of intermediate. And every price has a scale at which it flips. The tree beats the scan at federation scale. The scan beats the tree at archive scale.' },
    { kind: 'para', text: 'The cost model’s standing properties, to carry forward — the census compresses to five laws:' },
    { kind: 'list', marker: 'roman', items: [
      '(i) cost is counted in page transfers; CPU is priced at zero in the first approximation;',
      '(ii) a page read is 8 ms if random, 0.041 ms if sequential — a 195-fold gap that the plan’s shape decides;',
      '(iii) pool hits are free; the pool law of 6.1 says which re-references they are;',
      '(iv) every operator has a formula, and every formula has a world where it loses — the census is a price LIST, not a ranking;',
      '(v) the floor is honest: a correct query touches every row it could need at least once — 79 reads for the fee file.',
    ] },
    { kind: 'para', text: 'One lesson remains before the optimizer can think. The pipeline’s middle box — the join — is the most expensive operator the census has. It has FOUR families of algorithms, each with its own formula, each winning at its own scale. The next lesson prices them all on the same archive join. It hands the optimizer its hardest price list yet.' },
    { kind: 'para', text: 'And keep the census alive after this chapter ends. Every subject that touches a database leans on it. The backend engineer reading an EXPLAIN row. The analytics student pricing a warehouse scan. The exam candidate turning a formula into a number in ninety seconds. The archive’s numbers — 79 pages, 8 ms, 0.041 ms, 316 I/Os, a 158-I/O tax — are small enough to hold in your head and honest enough to trust. That was the design. A world you can price from memory, so the pricing habit follows you out of the archive into every system you will ever tune.' },
    { kind: 'terms', items: [
      { term: 'query cost', def: 'the total number of page transfers a plan performs. The DBMS’s first-approximation currency for comparing plans.' },
      { term: 'linear scan', def: 'reading every page of a file in order. b reads for a b-page file; cheapest when the predicate matches many rows.' },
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
      { q: 'The DBMS prices query cost first in what unit?', options: ['CPU instructions', 'bytes transmitted on the network', 'page transfers from disk', 'rows returned to the user', 'seconds of wall clock, always'], answer: 2, explain: 'The first-approximation cost model counts page transfers. Every operator is priced in reads and writes of 4096-byte pages. CPU is ignored at this stage. Wall clock is derived, not primary: random reads cost 8 ms while sequential pages cost 0.041 ms, so raw seconds hide the shape of the plan. Rows returned measure output size, not the work to produce it.' },
      { q: 'A sequential scan of the 79-page fee file costs how long, following the census?', options: ['632 ms', '12.96 ms', '79 ms', '11.24 ms', '0.041 ms'], answer: 4, explain: 'The scan walks 79 pages sequentially: 8 ms to settle on the file, then 79 × 0.041 = 3.24 ms of transfer — 11.24 ms total. 632 ms is the SAME walk done as 79 random reads. 12.96 ms is the merge-sort cost, a different operator. 79 ms invents a 1 ms per page rate. 0.041 ms is one page, not the file.' },
      { q: 'Fetching every fee row of member m200 through the mid hash costs how many reads?', options: ['26', '1', '79', '64', '2,220'], answer: 0, explain: 'The hash bucket page (1 read) holds the rids, then 25 scattered row fetches — 10,000 rows ÷ 400 members = 25 each — total 1 + 25 = 26. One read alone finds only the pointers, not the rows; 79 is the scan; 64 is the bucket count; 2,220 is the amount > 200 row count, a different predicate entirely.' },
      { q: 'External merge sort of the 79-page fee file with pool M = 64 costs how many I/Os?', options: ['158', '632', '316', '237', '6,300'], answer: 2, explain: 'Phase 1 reads and writes 79 pages each way (158 I/Os) leaving ceil(79/63) = 2 runs; phase 2 merges both in one pass (another 158). Total 2 × 79 × (1 + 1) = 316. 158 is one phase alone; 632 is 79 random reads; 237 is the hash aggregation; 6,300 is the federation-scale sort (1,575 pages) — right formula, wrong world.' },
      { q: 'Materializing the join’s 10,000-row output before the selection adds what tax?', options: ['79 I/Os', '120 I/Os', '245 I/Os', '158 I/Os', 'zero'], answer: 3, explain: 'The intermediate is 10,000 × 32 B = 79 pages; writing it costs 79 and reading it back costs another 79 — 158 total. 79 is only the write half; 120 is the tax after projection pushdown shrinks rows to 24 B (60 pages); 245 is the WHOLE materialized plan (87 join + 158 tax), not the tax itself; zero is pipelining, the alternative that avoids the tax.' },
    ] },
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'How many page reads does a full linear scan of the fee file cost, and how long does it take if the pages are read sequentially?', solution: [
          'Take the setup: the fee file holds 10,000 rows of 32 B on ⌈320000 ÷ 4072⌉ = 79 pages.',
          'So, the scan reads every page once: 79 reads.',
          'Now, sequential timing: 8 ms to settle + 79 × 0.041 ms of transfer = 11.24 ms.',
        ], answer: '79 reads, about 11.24 ms sequential.' },
        { q: 'A B+ tree lookup on the archive’s fee index (slip) costs how many page reads, and why does the answer not depend on which slip you want?', solution: [
          'Take the tree’s shape: lesson 6.2 built it with fanout 509 and 79 leaf pages, so level-1 holds ceil(79 ÷ 509) = 1 node: height 2.',
          'Now, any lookup descends one root and one leaf: 2 reads.',
          'So, the answer is height-determined, not key-determined — every slip lives exactly two levels deep.',
        ], answer: '2 reads — the tree’s height.' },
      ] },
      { level: 'L2', questions: [
        { q: 'The fee file is sorted on slip. How many reads does binary search need to find one slip, and how does that compare with the scan’s read count?', solution: [
          'Take the count: binary search halves the page range each probe — ⌈log₂(b + 1)⌉ for b pages.',
          'Now, substitute: ⌈log₂ 80⌉ = 7 reads.',
          'So, the scan needs 79 reads; binary search touches 7 — but each is a random read at 8 ms.',
        ], answer: '7 reads against the scan’s 79.' },
        { q: 'How many fee rows belong to one member in this archive, and which pinned census fact guarantees the number is exact?', solution: [
          'Take the archive: it carries 10,000 fee rows and 400 members.',
          'Now, the season ledger is perfectly even — 10 seasons × 1,000 slips, and every member holds exactly 25.',
          'So, 10,000 ÷ 400 = 25, exact by the uniform ledger, not an average.',
        ], answer: 'Exactly 25 slips per member.' },
        { q: 'You have read m200’s bucket page from the mid hash. How many more reads bring all of m200’s fee rows into memory, and why is the count what it is?', solution: [
          'Take the bucket: it gives 25 rids (one per slip of m200).',
          'Now, the fee file is clustered on slip, not mid — the 25 rows lie scattered, so each needs its own random read.',
          'So, 25 fetches, plus the 1 already spent: 26 reads total, about 208 ms of arm time.',
        ], answer: '25 more (26 total) — the rows are scattered because the file is clustered on slip.' },
      ] },
      { level: 'L3', questions: [
        { q: 'How many fee rows carry amount > 200, and what is the predicate’s selectivity?', solution: [
          'Take the histogram: 27 multiples of 10 in [0, 260]; values above 200 are 210, 220, 230, 240, 250, 260 — six values.',
          'Now, each carries 370 rows: 6 × 370 = 2,220.',
          'So, selectivity = 2,220 ÷ 10,000 = 0.222.',
        ], answer: '2,220 rows, selectivity 0.222.' },
        { q: 'Using the unclustered tree on amount, how many index reads reach the leaf pages holding the amount > 200 entries?', solution: [
          'Take the tree: it holds 339 entries per leaf, and the range covers 2,220 rows.',
          'Now, leaf pages touched: ⌈2220 ÷ 339⌉ = ⌈6.55⌉ = 7.',
          'So, descend the root (2 reads) plus 7 range leaves: 9 index reads.',
          'Now, the entries hold rids only — the rows themselves still need fetching.',
        ], answer: '9 index reads (2 to descend + 7 range leaves).', figures: [{ caption: 'The height-2 amount tree: descend the root, then sweep the 7 leaves that hold the range entries.', svg: db7AS1() }] },
        { q: 'Exam-style. Sort the 79-page fee file on mid with a pool of M = 64 pages. Give the run count, the merge-pass count and the total I/O cost.', solution: [
          'Take phase 1: it fills the pool minus one output slot, so 63 pages per run.',
          'Now, runs: ⌈79 ÷ 63⌉ = 2 — run 1 of 64 pages, run 2 of 15.',
          'So, merge passes: 2 runs ≤ 63 slots, so p = 1.',
          'Now, cost: 2b(p + 1) = 2 × 79 × 2 = 316 I/Os — 79 read + 79 write in each phase.',
        ], answer: '2 runs, 1 merge pass, 316 I/Os (12.96 ms sequential).', figures: [{ caption: 'Phase 1 writes two runs; phase 2 streams both through the free slots in a single merge pass.', svg: db7AS2() }] },
      ] },
      { level: 'L4', questions: [
        { q: 'Exam-style. The federation archive holds 200,000 slips on 1,575 pages. Compute its external merge sort cost with the same pool of 64, and state how close the file is to forcing a second merge pass.', solution: [
          'Take phase 1: ⌈1575 ÷ 63⌉ = 25 runs.',
          'Now, 25 ≤ 63, so one merge pass still suffices: cost 2 × 1575 × (1 + 1) = 6,300 I/Os.',
          'So, the second pass appears when runs exceed 63 — b > M(M − 1) = 64 × 63 = 4,032 pages.',
          'Now, 1,575 is well under the bound: the archive could grow 2.56× before the sort recurses.',
        ], answer: '6,300 I/Os; recursion starts past 4,032 pages — 2.56× of headroom remains.' },
        { q: 'Materializing a 10,000-row join output costs how many extra I/Os? If a projection first shrinks the rows to 24 B, what does the tax become and how much did the projection save?', solution: [
          'Take the full rows: 10,000 × 32 B = 320,000 B → ⌈320000 ÷ 4072⌉ = 79 pages.',
          'Now, write + read = 158 I/Os of tax.',
          'So, projected rows: 4072 ÷ 24 = 169 per page → ⌈10000 ÷ 169⌉ = 60 pages.',
          'Now, projected tax: 60 + 60 = 120 I/Os; the saving is 158 − 120 = 38.',
        ], answer: 'Tax 158 I/Os; projected 120; the projection saves 38.' },
        { q: 'Exam-style. Price SUM(amount) GROUP BY mid three ways — sort-based, hash-based, pool-aware — and name which is I/O-optimal with proof.', solution: [
          'Take the sort-based plan: sort on mid (316 I/Os), then count during the merge: 316 total.',
          'Now, hash-based: partition (79 read + 79 write), then count per bucket (79 read): 237 total.',
          'So, pool-aware: 400 counters × 12 B = 4,800 B ≈ 4.8 KB rides one scan of 79 reads: 79 total.',
          'Now, the floor: a correct aggregation must read every fee row at least once, so 79 is optimal — the census plan achieves the floor.',
        ], answer: '316, 237, 79 — the pool-aware census is I/O-optimal because every row must be read at least once.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Exam-style. The optimizer must fetch every row with amount > 200. It holds both a scan and the unclustered amount tree. Which does it pick, justified with wall clocks and read counts?', solution: [
          'Take the scan: 79 sequential reads, 8 + 79 × 0.041 = 11.24 ms.',
          'Now, tree path: descend 2 + range leaves ⌈2220 ÷ 339⌉ = 7, so 9 index reads — then 2,220 scattered row fetches at 8 ms each: 17,832 ms.',
          'So, the scan wins by 17,832 ÷ 11.24 ≈ 1,586×.',
          'Now, the reason: the tree is UNCLUSTERED — it yields pointers, and pointer-chasing at 8 ms a row cannot survive 2,220 of them.',
        ], answer: 'The scan (11.24 ms) — the tree path costs 2,229 reads ≈ 17,832 ms, a 1,586× loss.', figures: [{ caption: 'The two candidates on a log scale: the scan’s 79 reads against the tree path’s 2,229 (9 index + 2,220 fetches).', svg: db7AS3() }] },
        { q: 'When does external merge sort need a SECOND merge pass, and what does the second pass do to the cost of sorting a 4,200-page file?', solution: [
          'Take phase 1: it leaves ceil(b ÷ (M − 1)) runs, and the merge can blend at most M − 1 = 63 at once.',
          'Now, a second pass is needed exactly when the run count exceeds 63: b > M(M − 1) = 4,032 pages.',
          'So, for b = 4,200: runs = ⌈4200 ÷ 63⌉ = 67 > 63 → p = 2 merge passes.',
          'Now, cost: 2 × 4200 × (2 + 1) = 25,200 I/Os — the extra pass adds a full read-and-write of the file.',
        ], answer: 'Past b = 4,032 pages (M(M−1) with M = 64); 4,200 pages sorts for 25,200 I/Os.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Exam-style. Prove from the cost model that no aggregation plan for SUM(amount) GROUP BY mid can beat 79 I/Os on this archive, and then exhibit a world where the pool-aware plan itself must change.', solution: [
          'Take the lower bound first. The answer depends on EVERY fee row — skipping any row could change a sum. So every correct plan reads all 79 pages at least once.',
          'Now, the pool-aware plan reads exactly 79 and writes nothing: it meets the lower bound, so it is optimal.',
          'So, the hash plan pays 237 because partitioning must WRITE (79) before it reads buckets (79) on top of the first read (79); the sort plan pays 316 for two full round trips.',
          'Now, the census plan’s secret is the group table’s size: 400 × 12 B = 4.8 KB against a 256 KiB pool.',
          'Hence the world that breaks it: group counts beyond pool capacity — e.g. aggregating per (mid, paid_on) at 400 × 10 = 4,000 groups × 12 B = 48 KB still fits, but per-slip census (10,000 groups × 12 B = 120 KB) still fits, while a per-row counter (10,000 × 100 B = 1 MB) would not — then the plan must spill, and the hash structure returns.',
        ], answer: '79 is the information-theoretic floor and the census plan meets it; the plan must spill when the group table itself exceeds the pool.' },
        { q: 'Exam-style. The DBMS must answer “how many fee rows per member AND the distinct paid_on values of member m200” in one pass. Design the plan, price it, and prove its optimality given the pool.', solution: [
          'Take the setup: both answers read the same 79 fee pages. A single scan can maintain the 400 per-member counters AND, for m200’s 25 rows, collect their paid_on values on the fly.',
          'Now, price: 79 reads, 0 writes — the same floor as the plain census.',
          'So, the distinct values need a tiny per-visit structure: m200’s paid_on set is at most 25 entries, trivially in memory.',
          'Now, optimality: the lower bound is still 79 (every row matters to the counts), and the plan touches each page exactly once, sequentially.',
          'Hence combining predicates on one scan is FREE at the plan level — the reason real optimizers fuse selections and aggregations into single pass plans whenever the state fits the pool.',
        ], answer: 'One 79-read scan carries both answers; optimality holds because every row must be read at least once.' },
      ] },
    ] },
  ],
}

/* ==================================================================
 * Database Management Systems — chapter 7 "Query Processing and
 * Optimization", lesson 7.2 "Join Algorithms Compared"
 * (EXAM-GAP LANE RUN 64, job 555249 — SEAT B, ORCHESTRATOR
 * DIRECT-WRITE after two empty gateway waves; the run-56..63
 * precedent).
 *
 * Every number below is recomputed by the seat engine
 * docs/research/dbms-ch07-wip/v-db7B.ts (45 numeric checks + the
 * section-K part audit) on the ch.6 archive world pinned by
 * pin_check_db7.py (107/107 GREEN): fee 10,000 rows / 79 pages,
 * member 400 rows / 4 pages, pool M = 64. Quiz key pinned
 * [1, 0, 1, 4, 2], probed FREE vs the live 1,216-key census.
 * Cost formulas follow the standard register (SKS 7e ch.12 arc,
 * corroborated live by the Georgia Tech CS-4420 slides: naive
 * M+(m×N), block M+ceil(M/(B−2))×N, index M+(m×C), merge
 * sort+(M+N), hash 3×(M+N)) — every world and number OUR OWN.
 * ================================================================== */

const c7B = {
  ink: '#1e293b', mid: '#64748b', slate: '#334155', sep: '#94a3b8',
  panel: '#e2e8f0', teal: '#059669', blue: '#2563eb', violet: '#7c3aed',
  amber: '#d97706', red: '#dc2626', white: '#ffffff',
}

const db7BTxt = (x: number, y: number, s: string, size = 12, fill = c7B.ink, weight = '400', anchor = 'start'): string =>
  `<text x="${x}" y="${y}" font-family="ui-sans-serif, system-ui" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" stroke="#ffffff" stroke-width="3" paint-order="stroke">${s}</text>`

const db7BRect = (x: number, y: number, w: number, h: number, stroke: string, fill = 'none', rx = 4, sw = 1.4): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const db7BLine = (x1: number, y1: number, x2: number, y2: number, stroke: string, sw = 1.4): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"/>`

const db7BArrow = (x1: number, y1: number, x2: number, y2: number, stroke: string, sw = 1.6): string => {
  const bx = x2 - 8
  const ty1 = y2 - 4
  const ty2 = y2 + 4
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"/><path d="M ${x2} ${y2} L ${bx} ${ty1} L ${bx} ${ty2} Z" fill="${stroke}"/>`
}

const db7BSvg = (w: number, h: number, label: string, body: string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}">${body.join('')}</svg>`

/* body figure 1 — tuple-wise vs page-wise nested loop */
const db7BFig1 = (): string => {
  const body: string[] = [
    db7BTxt(18, 24, 'Nested loop, priced two ways (fee outer, member inner)', 14, c7B.ink, '700'),
    db7BRect(24, 44, 140, 34, c7B.teal, c7B.panel, 6, 1.6),
    db7BTxt(94, 60, 'fee page', 12, c7B.ink, '600'),
    db7BTxt(94, 72, '127 rows', 11, c7B.slate),
    db7BArrow(164, 60, 214, 60, c7B.slate),
    db7BRect(214, 44, 160, 34, c7B.blue, c7B.panel, 6, 1.6),
    db7BTxt(294, 60, 'scan member', 12, c7B.ink, '600'),
    db7BTxt(294, 72, 'once per ROW', 11, c7B.red, '600'),
    db7BTxt(400, 60, 'tuple-wise: 79 + 10,000 × 4 = 40,079 reads', 12, c7B.ink),
    db7BRect(24, 104, 140, 34, c7B.teal, c7B.panel, 6, 1.6),
    db7BTxt(94, 120, 'fee page', 12, c7B.ink, '600'),
    db7BTxt(94, 132, '1 page', 11, c7B.slate),
    db7BArrow(164, 120, 214, 120, c7B.slate),
    db7BRect(214, 104, 160, 34, c7B.blue, c7B.panel, 6, 1.6),
    db7BTxt(294, 120, 'scan member', 12, c7B.ink, '600'),
    db7BTxt(294, 132, 'once per PAGE', 11, c7B.teal, '600'),
    db7BTxt(400, 120, 'page-wise: 79 × 4 + 79 = 395 reads', 12, c7B.ink),
    db7BLine(24, 152, 700, 152, c7B.sep, 1.2),
    db7BTxt(24, 174, 'same loop, different granularity: the inner scan repeats per page, not per row.', 12, c7B.slate),
  ]
  return db7BSvg(716, 190, 'Tuple-wise nested loop repeats the inner scan per row; page-wise repeats it per page', body)
}

/* body figure 2 — the pool chunk diagram */
const db7BFig2 = (): string => {
  const body: string[] = [
    db7BTxt(18, 24, 'The pool-aware block loop (M = 64: 62 work slots + 2 reserved)', 14, c7B.ink, '700'),
    db7BTxt(24, 52, 'member leads: its 4 pages ride the reserved slots while fee streams through the other 62', 11, c7B.mid),
    db7BRect(24, 64, 46, 30, c7B.violet, c7B.panel, 4, 1.6),
    db7BTxt(47, 80, 'm1', 11, c7B.ink, '600'),
    db7BRect(70, 64, 46, 30, c7B.violet, c7B.panel, 4, 1.6),
    db7BTxt(93, 80, 'm2', 11, c7B.ink, '600'),
    db7BRect(116, 64, 46, 30, c7B.violet, c7B.panel, 4, 1.6),
    db7BTxt(139, 80, 'm3', 11, c7B.ink, '600'),
    db7BRect(162, 64, 46, 30, c7B.violet, c7B.panel, 4, 1.6),
    db7BTxt(185, 80, 'm4', 11, c7B.ink, '600'),
    db7BTxt(216, 80, 'reserved (inner)', 11, c7B.slate),
  ]
  for (let i = 0; i < 10; i++) {
    body.push(db7BRect(320 + i * 40, 64, 36, 30, c7B.teal, c7B.panel, 4, 1.4))
  }
  body.push(db7BTxt(410, 80, '62 fee slots stream by (10 of 62 drawn)', 11, c7B.slate))
  body.push(db7BLine(24, 110, 720, 110, c7B.sep, 1.2))
  body.push(db7BTxt(24, 132, 'fee outer: the 79 fee pages need 2 chunks of 62 — member is rescanned once: 79 + 2 × 4 = 87', 12, c7B.ink))
  body.push(db7BTxt(24, 152, 'member outer: 4 pages fit the reserved slots — fee is scanned exactly once: 4 + 79 = 83', 12, c7B.ink))
  body.push(db7BTxt(24, 172, 'the smaller relation leads: 83 reads, the archive’s cheapest join.', 12, c7B.slate))
  return db7BSvg(736, 190, 'The 64-page pool: two reserved slots hold the inner relation while the outer streams', body)
}

/* body figure 3 — sort-merge join */
const db7BFig3 = (): string => {
  const body: string[] = [
    db7BTxt(370, 24, 'Sort-merge join: two sorted streams, one pass', 14, c7B.ink, '700', 'middle'),
    db7BRect(24, 44, 200, 34, c7B.blue, c7B.panel, 6, 1.6),
    db7BTxt(124, 60, 'fee sorted on mid', 12, c7B.ink, '600', 'middle'),
    db7BTxt(124, 72, '79 pages (sort: 316)', 11, c7B.slate, '400', 'middle'),
    db7BRect(24, 88, 200, 34, c7B.violet, c7B.panel, 6, 1.6),
    db7BTxt(124, 104, 'member in mid order', 12, c7B.ink, '600', 'middle'),
    db7BTxt(124, 116, '4 pages (already sorted)', 11, c7B.slate, '400', 'middle'),
    db7BArrow(228, 60, 276, 78, c7B.slate),
    db7BArrow(228, 104, 276, 90, c7B.slate),
    db7BRect(276, 68, 190, 36, c7B.teal, c7B.panel, 6, 1.6),
    db7BTxt(371, 84, 'one merge pass', 12, c7B.ink, '600', 'middle'),
    db7BTxt(371, 98, '79 + 4 = 83 reads', 11, c7B.slate, '400', 'middle'),
    db7BArrow(470, 86, 508, 86, c7B.slate),
    db7BRect(512, 68, 190, 36, c7B.amber, c7B.panel, 6, 1.6),
    db7BTxt(607, 84, '10,000 result rows', 12, c7B.ink, '600', 'middle'),
    db7BTxt(607, 98, 'in mid order, free', 11, c7B.slate, '400', 'middle'),
    db7BLine(24, 130, 710, 130, c7B.sep, 1.2),
    db7BTxt(24, 152, 'unsorted: 316 + 83 = 399. pre-sorted (the loader loaded in mid order): 83.', 12, c7B.ink),
    db7BTxt(24, 172, 'the sort is a sunk cost when the data arrives sorted: pay once, harvest every join.', 12, c7B.slate),
  ]
  return db7BSvg(726, 190, 'Sort-merge join streams two sorted inputs through one merge pass of 83 reads', body)
}

/* body figure 4 — hash join partitions */
const db7BFig4 = (): string => {
  const body: string[] = [
    db7BTxt(18, 24, 'Hash join: partition both sides on h(mid), then probe (63 buckets)', 14, c7B.ink, '700'),
    db7BRect(24, 44, 150, 34, c7B.teal, c7B.panel, 6, 1.6),
    db7BTxt(99, 60, 'fee 79 pages', 12, c7B.ink, '600', 'middle'),
    db7BTxt(99, 72, 'read + write', 11, c7B.slate, '400', 'middle'),
    db7BRect(24, 88, 150, 34, c7B.violet, c7B.panel, 6, 1.6),
    db7BTxt(99, 104, 'member 4 pages', 12, c7B.ink, '600', 'middle'),
    db7BTxt(99, 116, 'read + write', 11, c7B.slate, '400', 'middle'),
    db7BArrow(178, 60, 222, 66, c7B.slate),
    db7BArrow(178, 104, 222, 100, c7B.slate),
    db7BRect(226, 52, 40, 76, c7B.slate, c7B.panel, 4, 1.6),
    db7BTxt(246, 80, 'h( )', 13, c7B.ink, '700', 'middle'),
    db7BTxt(246, 96, '63', 11, c7B.slate, '400', 'middle'),
    db7BArrow(270, 84, 320, 84, c7B.slate),
  ]
  for (let i = 0; i < 6; i++) {
    body.push(db7BRect(324 + (i % 3) * 62, 44 + Math.floor(i / 3) * 44, 54, 36, i < 3 ? c7B.amber : c7B.blue, c7B.panel, 4, 1.4))
    body.push(db7BTxt(351 + (i % 3) * 62, 66 + Math.floor(i / 3) * 44, 'b' + String(i + 1), 11, c7B.ink, '600', 'middle'))
  }
  body.push(db7BTxt(520, 56, 'build: member buckets', 11, c7B.slate))
  body.push(db7BTxt(520, 72, 'probe: fee buckets stream', 11, c7B.slate))
  body.push(db7BTxt(520, 88, 'fee per bucket: 2 pages', 11, c7B.slate))
  body.push(db7BTxt(520, 104, 'no overflow, no recursion', 11, c7B.slate))
  body.push(db7BLine(24, 140, 700, 140, c7B.sep, 1.2))
  body.push(db7BTxt(24, 162, 'phase 1: read 79 + 4, write 79 + 4 (166). phase 2: read both partition sets (83).', 12, c7B.ink))
  body.push(db7BTxt(24, 182, 'total 3 × 83 = 249. no bucket overflows the 62 slots — the archive stays one pass.', 12, c7B.slate))
  return db7BSvg(716, 198, 'Hash join partitions both inputs into 63 buckets, builds on member, probes with fee', body)
}

/* solution figures */
const db7BS1 = (): string => {
  const body: string[] = [
    db7BTxt(18, 22, 'member outer: the 4 pages never leave the pool', 12, c7B.ink, '700'),
    db7BRect(24, 36, 200, 30, c7B.violet, c7B.panel, 4, 1.6),
    db7BTxt(124, 56, 'member: 4 pages pinned', 11, c7B.ink, '600'),
    db7BArrow(224, 51, 268, 51, c7B.slate),
    db7BRect(268, 36, 190, 30, c7B.teal, c7B.panel, 4, 1.6),
    db7BTxt(363, 56, 'fee: 79 pages, one scan', 11, c7B.ink, '600'),
    db7BTxt(24, 92, 'cost = 4 + 79 = 83 reads.  the special case b_outer + b_inner.', 12, c7B.ink),
  ]
  return db7BSvg(476, 108, 'Member leads: its four pages stay pinned while fee streams once', body)
}

const db7BS2 = (): string => {
  const body: string[] = [
    db7BTxt(18, 22, '63 buckets, member built, fee probing', 12, c7B.ink, '700'),
    db7BRect(24, 34, 90, 28, c7B.violet, c7B.panel, 4, 1.6),
    db7BTxt(69, 53, 'build', 11, c7B.ink, '600'),
    db7BRect(124, 34, 90, 28, c7B.teal, c7B.panel, 4, 1.6),
    db7BTxt(169, 53, 'probe', 11, c7B.ink, '600'),
    db7BArrow(214, 48, 252, 48, c7B.slate),
    db7BRect(252, 34, 120, 28, c7B.amber, c7B.panel, 4, 1.6),
    db7BTxt(312, 53, '63 buckets', 11, c7B.ink, '600'),
    db7BTxt(24, 88, 'fee per bucket = ceil(79 / 63) = 2 pages — well under the 62-slot cap.', 12, c7B.ink),
    db7BTxt(24, 106, 'cost = 3 × (79 + 4) = 249 I/Os.', 12, c7B.ink),
  ]
  return db7BSvg(390, 122, 'The hash join buckets: two pages of fee per bucket, no overflow, no recursion', body)
}

const db7BS3 = (): string => {
  const rows: string[] = []
  const data: Array<[string, number, string]> = [
    ['tuple loop', 40079, c7B.red],
    ['indexed', 20079, c7B.amber],
    ['sort-merge', 399, c7B.blue],
    ['hash', 249, c7B.violet],
    ['pool loop', 87, c7B.teal],
    ['member leads', 83, c7B.teal],
  ]
  data.forEach(([s, v, f], i) => {
    const w = Math.max(10, Math.round((Math.log10(v) / Math.log10(40079)) * 240))
    rows.push(db7BRect(120, 36 + i * 30, w, 20, f, c7B.panel, 3, 1.4))
    rows.push(db7BTxt(112, 51 + i * 30, s, 11, c7B.ink, '600'))
    rows.push(db7BTxt(120 + w + 6, 51 + i * 30, String(v), 11, c7B.slate))
  })
  const body: string[] = [
    db7BTxt(18, 22, 'the verdict ladder (reads, log scale)', 12, c7B.ink, '700'),
    ...rows,
    db7BTxt(18, 226, 'six algorithms, one winner: the pool-aware block loop at 83 reads.', 12, c7B.ink),
  ]
  return db7BSvg(400, 240, 'The six join algorithms on the archive join, from 40,079 reads down to 83', body)
}

export const lessonDb7B: Lesson = {
  id: 'db-join-algorithms-compared',
  number: '7.2',
  title: 'Join Algorithms Compared',
  concepts: [
    'nested-loop join',
    'block nested loop',
    'indexed nested loop',
    'sort-merge join',
    'hash join',
    'join cost',
  ],
  objectives: [
    'by the end you can price tuple-wise, page-wise and pool-aware nested-loop joins straight from the buffer size',
    'by the end you can derive the pool formula b outer + ceil(b outer / (M − 2)) × b inner and say, in one breath, why the smaller relation leads',
    'by the end you can price indexed, sort-merge and hash joins, and state the scale where each one wins',
    'by the end you can read a verdict table and pick the cheapest algorithm for any join world you meet',
    'by the end you can explain what recursive partitioning is and prove the archive never needs it',
  ],
  prerequisites: ['db-operator-cost-census', 'db-page-discipline'],
  sources: ['cs-db-sks7e-ch9-10', 'cs-db-gate-s9', 'cs-db-ch07-ground'],
  blocks: [
    { kind: 'para', text: 'The season audit is due. The club wants every fee slip next to its member’s name. Picture the sock game: two laundry piles, and you match socks one by one. That slow sock game has a database name. It is a **join** — the job of pairing every row on one side with its row on the other. The fee table holds 10,000 rows on 79 pages. The member table holds 400 rows on 4 pages. The pairing key is mid, the member id printed on each slip. Lesson 7.1 priced the small operators. This is the big one. It has FOUR families of algorithms. Each family carries its own formula. Each wins at its own scale. And the **optimizer** (the engine part that picks the cheapest plan) starts its hardest price list here.' },
    { kind: 'para', text: 'Why four families at all? Because “pair every fee with its member” can be organized three ways. SEARCH: keep trying pairs until every card has found its friend (loop and probe). ORDER: line both piles up sorted, then zip down the two lines together (sort and zip). GROUPING: play a name-tag game — bucket the rows by tag, then match bucket to bucket (hash and match). Every join algorithm ever shipped is one of these three ideas, refined. The refinements matter: the pool pin, the sunk sort, the partition census. But the ideas are stable. Learn the ideas first. Then the formulas stop being trivia. Each one becomes the idea’s price tag.' },
    { kind: 'para', text: 'One fact settles the output size before any algorithm runs. Every fee row names exactly one member. The foreign key from ch.5 proved that rule total — a foreign key is a pointer from one table to another, and here every pointer lands. And every member exists. So the join emits **10,000 rows** — one per slip. The algorithms below differ ONLY in how they find each slip’s member. Same answer. Wildly different bills. The ladder runs from 40,079 reads down to 83. Which rung is cheapest? Let us climb down it honestly and see.' },
    { kind: 'callout', tone: 'definition', title: 'The join operator', text: 'A join of relations R and S on a predicate is said to be the relation of all combined tuples (r, s) with r from R, s from S, satisfying the predicate; a join ALGORITHM is any procedure that computes it, and the DBMS may choose freely because all correct algorithms return the same rows. **In five-year-old words:** two boxes of cards, each card in box one wants its friend in box two. Any method that pairs every card with its friend is right — the only question is how many steps the method takes.' },

    { kind: 'heading', text: 'Nested Loop, Priced Two Ways' },
    { kind: 'para', text: 'Time to name the first family. Here is the home picture: matching socks one by one. You pick a sock from your pile. Then you search the whole drawer for its pair. Then the next sock. Then the whole drawer again. The database version is the **nested-loop join** — for each row of the outer relation, scan the whole inner relation and keep the matches. (Outer: the pile you hold. Inner: the drawer you search.) Price it with fee as the outer. The outer scan is 79 reads. Then for EACH of the 10,000 fee rows we scan member’s 4 pages. Cost: 79 + 10,000 × 4 = **40,079 reads**. At the census’s 8 ms random read, that is 320,632 ms — **5.3 minutes** for one audit. The club would close before the answer printed. Ouch.' },
    { kind: 'para', text: 'The fix is free, and you already know it from the sock drawer. A fee PAGE holds 127 rows. And the inner scan does not care which row sent it. So scan member once per OUTER PAGE, not once per row. That is 79 outer pages × 4 inner pages, plus the one outer scan: 79 × 4 + 79 = **395 reads**. Moving one loop just bought a 101× improvement. Check the other side too. With member as the outer (the tuple-wise form): 4 + 400 × 79 = **31,604 reads**. Fewer sweeps than fee-outer. Still millions of page trips. The page-level member-outer twin: 4 × 79 + 4 = **320 reads**. The granularity lesson is short: **loop at the page level, always**.' },
    { kind: 'figure', caption: 'The two sock games side by side: tuple-wise repeats the inner scan per row (40,079 reads); page-wise repeats it per page (395 reads, fee outer). Same loop, different granularity.', svg: db7BFig1() },
    { kind: 'para', text: 'Both numbers still assume the inner pages come FRESH from disk every sweep. That is like re-walking to the drawer for every single sock. But lesson 6.1 bought a buffer pool of M = 64 pages, and member is only 4 pages. So a clever engine pins the small relation in the pool and streams the big one past it. Hold the small box in your lap. Carry the big pile past it, bit by bit. That trick is the pool-aware block nested loop. It is the next section, and it is the archive’s winner.' },
    { kind: 'callout', tone: 'warn', title: 'The row-level loop is a trap, not a straw man', text: 'You may be tempted to shrug the 40,079-read loop off. Nobody would really write it, right? Real engines DID ship it. And real students still derive it first on exams. Why? The natural English (“for each fee, find its member”) prices the inner per row. The census’s job is to catch exactly this. Write the formula. Count the sweeps. Only then let the loop exist. **In five-year-old words:** before you run laps, count how many laps the plan wants. Forty thousand laps is not exercise. It is a mistake.' },

    { kind: 'heading', text: 'The Pool Law: Block Nested Loop' },
    { kind: 'para', text: 'Now for the pool itself. Picture the pool as the work table, with exactly M = 64 places on it. Reserve the places like this: one slot per outer chunk, the inner relation’s pages, and one slot for output. With M = 64 and the inner fully resident, **M − 2 = 62** slots stream the outer. (A relation is resident when its pages stay on the table, so you never re-fetch them.) So the cost formula reads: **b_outer + ⌈b_outer ÷ (M − 2)⌉ × b_inner**. That is the outer scan, plus one inner sweep per outer chunk that does not fit the streaming slots.' },
    { kind: 'para', text: 'Now price both orders. Fee outer: 79 + ⌈79 ÷ 62⌉ × 4 = 79 + 2 × 4 = **87 reads**. Member outer: 4 + ⌈4 ÷ 62⌉ × 79 = 4 + 1 × 79 = **83 reads**. Why so cheap? Member’s 4 pages fit the reserved slots entirely. So fee is scanned EXACTLY once. That is the special case where the cost collapses to b_outer + b_inner. Member leads by 4 reads, and the general law is now visible: **the smaller relation leads**. The smaller inner turns the sweep count to one. And one sweep is the cheapest sweep there is.' },
    { kind: 'derivation', title: 'The pool formula, derived from the buffer model', statement: 'Derive the pool-aware block nested loop’s cost from what the buffer pool can hold. Then compute both orders on the archive.', steps: [
      { label: 'What the pool must hold', formula: 'M = s_{outer} + s_{inner} + 1', explanation: 'Three jobs share the table: the outer chunk in flight, the cached inner, and the row being assembled. One slot each, counted in pages. So the outer stream gets M − 2 slots once the inner is resident.' },
      { label: 'Inner sweeps', formula: '\\left\\lceil b_{outer} / (M - 2) \\right\\rceil', explanation: 'The outer file flows through its slots in chunks of M − 2 pages. Each new chunk re-uses the same inner pages. But only if those pages never left. When the inner does NOT fit, every chunk must re-sweep it from disk. The ceiling counts those sweeps.' },
      { label: 'Cost', formula: 'C = b_{outer} + \\left\\lceil b_{outer}/(M-2) \\right\\rceil \\cdot b_{inner}', explanation: 'The outer is read once. That is b_outer. Each sweep then costs the inner’s page count, b_inner.' },
      { label: 'Archive, fee outer', formula: '79 + \\lceil 79/62 \\rceil \\times 4 = 79 + 8 = 87', explanation: 'Two chunks of 62 cover 79 pages. The second chunk re-sweeps member’s 4 pages once.' },
      { label: 'Archive, member outer', formula: '4 + \\lceil 4/62 \\rceil \\times 79 = 4 + 79 = 83', explanation: 'One chunk, because the whole outer fits. So the inner is scanned exactly once. This is the b_outer + b_inner special case. And 83 < 87: the smaller relation leads.' },
    ], result: '$C = b_{outer} + \\lceil b_{outer}/(M-2) \\rceil \\, b_{inner}$ — 87 fee-outer, 83 member-outer' },
    { kind: 'figure', caption: 'The pool at M = 64: two reserved slots pin the inner while 62 slots stream the outer. Fee outer needs 2 chunks (87 reads); member outer needs 1 (83). One chunk is the cheap one.', svg: db7BFig2() },
    { kind: 'callout', tone: 'theorem', title: 'The smaller relation leads', text: 'When the inner relation fits the pool’s reserved slots (b_inner ≤ M − 2), the pool-aware block nested loop costs exactly b_outer + b_inner reads. And the smaller relation should lead, so the outer is the one that streams. **In five-year-old words:** hold the small box of crayons in your lap. Carry the big coloring book past you, page by page. Carry the coloring book in your lap and walk the crayons past? Same pages, more trips.' },

    { kind: 'heading', text: 'The Index Route' },
    { kind: 'para', text: 'The third family: the **indexed nested loop**. Home picture first: a name-tag game. Instead of searching the whole drawer for each sock, you look the name up in a neat little book, and the book tells you the shelf. That book is the **B+ tree** — a sorted index, built (or reused) on the INNER’s join key. For each outer row you probe the tree instead of scanning. Lesson 7.1 priced the probes. Member’s tree on mid holds 400 entries at 203 per leaf. That makes 2 leaves, height 2, so each probe costs c = **2 reads**. Cost: b_outer + n_outer × c = 79 + 10,000 × 2 = **20,079 reads**.' },
    { kind: 'para', text: 'Twenty thousand against eighty-three. On THIS world the tree loses badly. Why? The pool trick is cheaper here, because member is tiny and the tree’s per-row probes add up. The honest framing is the scale. The index variant wins when the inner is TOO BIG to pin (b_inner > M − 2) and the probe count is small. High selectivity means few outer rows, or an additional selection already applied. The exams love this comparison, because the winner flips with the world. Formulas first. Loyalty never.' },
    { kind: 'para', text: 'There is a second honest caveat on the index route. The tree must EXIST. And its build price is not free. A mid tree over member costs the same merge-sort-plus-build arithmetic as any index. Lesson 6.2’s census counts it: entries, leaves, levels. An existing index is free infrastructure for the optimizer. It was built once, long before this query. But an index built just for this join must pay its own construction. And 400 rows sorted and treeified cost more than the 4-page pin. So the formulas carry a quiet assumption, and it is worth naming. Reuse beats construction. The optimizer only prices what already stands.' },
    { kind: 'example', title: 'A tree that does win: the selective probe', steps: [
      'Sol. Change the world. The audit wants only slips above 200. That is 2,220 fee rows (lesson 7.1’s census). Join them to member — now a 20,000-row table on 289 pages. No pool of 64 can pin that.',
      'Now, block loop without the pool trick: 79 + ⌈79 ÷ 62⌉ × 289 = 79 + 2 × 289 = 657 reads for ALL outer pages. But wait — the selection first cuts the outer to 2,220 rows.',
      'So, indexed nested loop: the outer scan is 79 (riding the amount selection from 7.1). Then 2,220 probes × 2 reads. Total: 79 + 4,440 = 4,519.',
      'Now, the honest pair: 657 (page-level, all 79 pages must stream anyway) vs 4,519. The page-level loop still wins at this selectivity.',
      'Hence the index wins only when the outer row count is SMALL. Probe the tree for 25 rows (the one-member audit). The tree’s 79 + 25 × 2 = 129 beats streaming 79 pages + 2 sweeps of 289 (657).',
    ], answer: 'The indexed route wins when the probe count is small (129 for a 25-row outer) — high selectivity is the tree’s home turf, and 20,079 against 83 is the low-selectivity trap.' },
    { kind: 'example', title: 'The one-member audit: the tree’s home turf', steps: [
      'Sol. The door desk asks for one member’s slips. That is m200’s 25 fee rows, joined to their member rows. The outer after selection is 25 rows, not 10,000.',
      'Now, the access paths. A fee scan finds the 25 rows in 79 reads (lesson 7.1). Or the mid hash does it in 26 (1 bucket + 25 fetches).',
      'So, join those 25 rows to member. The block loop adds member’s 4 pages, pinned. Effectively free on top of either path.',
      'Now, look at federation scale (member = 71 pages, fee = 1,575). The hash route reads 1 + 50 fetches = 51. Then it pins member for 71. About 122 reads. Streaming instead? 1,575 pages plus sweeps of 71 (3,221).',
      'Hence the same join that priced 40,079 tuple-wise prices 51 + 71 when the predicate is selective first. Selection before join is the optimizer’s opening move. Lesson 7.3 makes it a rule.',
    ], answer: 'A selective outer (25 rows) joins for about 122 reads at federation scale — push the selection first, then the cheap join path appears.' },

    { kind: 'heading', text: 'Sort-Merge and the Sunk Sort' },
    { kind: 'para', text: 'The fourth family: the **sort-merge join**. Home picture: two sorted sticker books, side by side. Turn one page in each book, together. Whenever the two pages meet, you have a pair. That is a merge. So: sort BOTH inputs on the join key, then merge them in one pass. The merge itself is the cheapest thing in this chapter. Both streams flow sequentially. Cost: b_fee + b_mem = 79 + 4 = **83 reads**. But the catch sits before the merge. The fee file is clustered on SLIP, not mid. Sorting it on mid costs the 316 I/Os lesson 7.1 computed. Total: 316 + 83 = **399 I/Os**.' },
    { kind: 'para', text: 'One honest wrinkle in the merge: duplicate keys. Several fee rows can share a mid. Here they do — 25 each. When the merge head reaches a run of equal mids on both sides, it must remember where the second stream’s run started. Then it re-walks that run for each matching row of the first. Two sticker books that repeat a page number work the same way. You re-check every matching page, but you never step backwards. The cost model absorbs this in CPU (zero, in our approximation). The page reads stay b_r + b_s, because both streams still advance monotonically. That is the merge’s quiet guarantee: duplicates make it think harder, never re-read.' },
    { kind: 'para', text: 'Now the dividend. Suppose the season loader had loaded fee in mid order. Then the file arrives sorted. The sort is ALREADY PAID. The join costs **83 reads** — the cheapest number in this lesson, tied with member-led block loop. And the merge hands you the output in mid order for free. A GROUP BY mid or ORDER BY mid downstream costs nothing extra. Lesson 7.1 named this “interesting orders keep paying”. The merge join is where the payment cashes out. Paid once. It keeps paying.' },
    { kind: 'figure', caption: 'Sort-merge: two sorted sticker books, one merge pass (83 reads). Unsorted, add the 316-I/O sort; pre-sorted, the join is 83 — the cheapest of all.', svg: db7BFig3() },
    { kind: 'callout', tone: 'insight', title: 'When sorting first pays', text: 'On the archive, sorting first (399) loses to the pool loop (83). But the verdict is world-shaped, not universal. Sort-merge wins when the inputs are already sorted (83). It wins when the join output must be sorted anyway — the sort serves two masters. It wins at scales where NO pool trick applies, because the inner is huge and unindexed. The exam question is never “which algorithm is best”. It is “which is best HERE, and what does it cost”. **In five-year-old words:** two children each hold a sorted stack of cards. Walking both stacks together finds every pair in one trip. But only if the stacks were sorted first.' },

    { kind: 'heading', text: 'Hash Join: the Partition Machine' },
    { kind: 'para', text: 'The last family: the **hash join**. Home picture: the name-tag game again. Every row gets a name tag from h(mid), and rows with the same tag go into the same bucket. Partition BOTH inputs into M − 1 = **63 buckets**. Same mid, same bucket, on both sides. That matching rule does the pairing for you. Phase 1: read both files and write the buckets (79 + 4 reads, 79 + 4 writes = 166 I/Os). Phase 2: build an in-memory hash table on the SMALL side’s buckets (member: 4 pages). Then stream the big side’s buckets (fee: 79 pages) and probe. Phase 2 reads both partition sets: 83 I/Os. Total: **3 × 83 = 249 I/Os**.' },
    { kind: 'para', text: 'Notice what the hash join never needs: order. It works on heap files, on clustered files, on freshly-loaded partitions. No sorted input. No index. No assumptions about layout. That layout-independence is its superpower, and it is why ETL systems everywhere run on hash joins. (ETL: the pipelines that move and reshape data between systems.) Data lands however it lands. The hash still pairs it. The price is the three-pass structure. Every byte crosses the disk interface three times. That is exactly what the pool loop avoids when one side fits memory. Nothing is free. The census prices the trade.' },
    { kind: 'para', text: 'The fine print is the overflow rule. Each fee bucket holds ⌈79 ÷ 63⌉ = **2 pages**. That is far under the 62 build slots. So every bucket’s build side fits memory, and NO recursive partitioning is needed. Recursion is the hash join’s failure mode. When one bucket would not fit, the engine partitions THAT bucket again. And again, if needed. Each level adds another read-write of the offending data. The archive never recurses. The exam often asks you to PROVE it. Exercise 8 does exactly that.' },
    { kind: 'para', text: 'Hash joins have a second sensitivity: skew. (Skew: when the buckets are NOT even — one bucket bulges.) The bucket census assumed h(mid) spreads rows evenly. True here, because 25 slips per member is the ledger’s law. Now imagine the champion renter who bought 2,000 slips. Their bucket holds 2,000 rids. The probe side does 2,000 matches for that one bucket. Mostly CPU work. But a badly skewed bucket can also outgrow memory in the build phase, if the BUILD side is the skewed one. Lesson 6.3 already priced skew as a HASH-DEPTH fact. Here it returns as a BUILD-SIZE fact. The honest census: uniform worlds are the hash join’s best case. Skew makes the engine fall back to sampling, re-partitioning, or a different algorithm entirely.' },
    { kind: 'figure', caption: 'Hash join: the name-tag game with 63 buckets. Both sides partitioned (166 I/Os), member built, fee probed (83) — 249 total. Fee per bucket is 2 pages, so the archive never recurses.', svg: db7BFig4() },

    { kind: 'para', text: 'The federation echo is worth one more slow read. It teaches the meta-lesson. The archive crowned the pool trick. The federation crowns the pre-sorted merge. Nothing about the ALGORITHMS changed. Only the world’s numbers did. That is why the optimizer runs formulas instead of memorizing winners. The same join, one scale apart, crowns different champions. When an exam hands you page counts and a pool size, it is handing you a fresh crowning. Compute. Do not recall.' },

    { kind: 'heading', text: 'The Federation Echo' },
    { kind: 'para', text: 'Scale the world once, and the ladder reshuffles. The federation archive (lesson 6.2’s 20-club horizon) joins 200,000 slips on 1,575 pages against 8,000 members. That is 8,000 × 36 B = 288,000 B, on **71 pages**. The pool is still 64. But the crayon box grew: 71 pages, and only 62 lap slots. Member-led block loop: 71 + ⌈71 ÷ 62⌉ × 1575 = 71 + 2 × 1575 = **3,221 reads**. Member no longer fits the reserved slots, so fee is swept TWICE. Fee-led: 1575 + ⌈1575 ÷ 62⌉ × 71 = 1575 + 26 × 71 = 3,421.' },
    { kind: 'para', text: 'Hash join at federation scale: 3 × (1575 + 71) = 3 × 1646 = **4,938 I/Os**. Sort-merge pre-sorted: 1,575 + 71 = **1,646**. Now the CHEAPEST. The block loop lost its pool trick, and the merge kept its streaming. Sort-merge from scratch: 6,300 (the sort, 7.1) + 284 (member’s sort: 2 × 71 × 2) + 1,646 = **8,230**. Read the lesson in the shuffle. The block loop won the archive because ONE relation fit the pool. At federation scale the pool trick weakens, and the streaming algorithms catch up. Every algorithm has its scale. The formulas are how you find it.' },
    { kind: 'table', head: ['algorithm', 'archive (fee ⋈ member)', 'federation (200k slips)', 'the scale where it wins'], rows: [
      ['tuple-wise nested loop', '40,079', '—', 'never (it is the teaching baseline)'],
      ['page-wise nested loop', '395', '—', 'tiny pools, nothing to pin'],
      ['pool-aware block loop', '87 / 83 (member leads)', '3,221 / 3,421', 'the inner fits M − 2 slots'],
      ['indexed nested loop', '20,079', '—', 'huge inner, only a few probes'],
      ['sort-merge', '399 (83 pre-sorted)', '8,230 (1,646 pre-sorted)', 'inputs sorted already, or a sorted output wanted'],
      ['hash join', '249', '4,938', 'no order needed, no index, a big pool'],
    ] },
    { kind: 'para', text: 'The table is the lesson’s verdict. It deserves a slow read. Same join, same output, six algorithms. A 483-fold spread between the best and the worst on the archive (40,079 vs 83). Next lesson, the optimizer’s job is to run this table automatically. Price the candidates with these formulas. Keep the winner. Your job is to be able to price any row of it by hand. The exam asks for exactly that.' },
    { kind: 'para', text: 'A closing word on how the exam presents this census. GATE gives you b_r, b_s, n_r, M and sometimes an index height. Then it asks for THE cost of one named algorithm. That is a 90-second substitution. The harder variant names two algorithms and asks which wins. Then you price both and compare. Watch for the outer-fits special case and the sort-already-paid clause. The hardest variant gives a plan fragment (a sort feeding a merge feeding a select) and asks for the whole pipeline. That is lesson 7.1’s materialization tax stacked on this lesson’s formulas. Practice all three shapes. The archive’s numbers make every one of them checkable in your head.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'GATE CSE has asked the block-nested-loop formula, the hash-join 3(b_r + b_s), and the sort-merge sort+merge decomposition again and again inside its Section 9 databases unit. The official 2026 syllabus carries “File organization, indexing”. Join costs ride the file-organization line. UGC-NET and university papers repeat the same census with different world sizes. The pattern to master is small. Identify outer and inner. Check whether the inner fits M − 2. Write the formula. Substitute. Six algorithms, three formulas, one substitution discipline.' },

    { kind: 'heading', text: 'The Craft, Distilled' },
    { kind: 'para', text: 'Six algorithms, three price families. Count them on your fingers. The nested-loop family costs b_outer + (sweeps × b_inner). The only difference is how the sweeps are counted: per row (n_outer), per page (b_outer), or per pool chunk (⌈b_outer ÷ (M − 2)⌉). The sort-merge family costs sort + (b_r + b_s). It lives or dies by whether the sort is already paid. The hash family costs 3 × (b_r + b_s) plus any recursion. And it recurses only when a bucket outgrows the build slots. Three families. That is the whole shelf.' },
    { kind: 'para', text: 'And the output, always, is the same 10,000 rows. That is the quiet beauty of the census. Correctness is free. Every algorithm returns identical results. So ALL the intelligence goes into price. The optimizer that lesson 7.3 builds is nothing more than this lesson’s table, automated. Enumerate the algorithms. Price them with these formulas on the world’s real numbers. Keep the cheapest. When you can price the table by hand, you can predict the optimizer. You can even argue with it when its statistics lie.' },
    { kind: 'para', text: 'The craft generalizes beyond this chapter’s shelf. Big-data engines re-derive the same census for distributed joins. Shuffle bytes instead of page reads. Network instead of seek. And the SAME three families survive: broadcast (a block loop where one side ships to every worker), shuffle-hash, and sort-merge on the shuffle output. A student who can price the archive join can read a Spark plan’s shuffle counts the way they read these formulas. The archive is small on purpose. Every law here scales. Only the currency units change.' },
    { kind: 'para', text: 'One final calibration before the exercises: trust the formulas over the folklore. Folklore is the “everybody knows” voice. The formulas are the count. The folklore says “indexes make joins fast”. The census says 20,079 against 83. The folklore says “hash joins are the modern way”. The census says 249 against 83 on a pool that fits. The folklore says “sorts are expensive”. The census says a 79-page sort costs 12.96 ms sequential, less than two random fetches. Every piece of folklore is a formula with the numbers removed. The archive’s world makes the numbers small enough to carry, and the exercises below make them stick. That is the whole craft: three families, six formulas, one habit. Count the pages. Then believe the count. When the folklore and the count disagree, the count wins. That discipline, more than any single formula, is what separates the engineer from the parrot.' },
    { kind: 'para', text: 'The five laws and the folklore audit close the algorithm census. What remains is the machine that applies it. It looks at a query. It enumerates these algorithms AND the algebraic rewrites of lesson 7.1’s pipeline. It prices every candidate. It hands the cheapest plan to the executor. That machine is the optimizer, and it is the chapter’s last lesson. After it, the club’s questions never wait longer than the census demands.' },
    { kind: 'para', text: 'The join craft compresses to five standing laws. Carry them into every exam. Carry them into every EXPLAIN row you ever read:' },
    { kind: 'list', marker: 'roman', items: [
      '(i) loop at the page level, never the row level — the 101× is free;',
      '(ii) check the pool first: if the inner fits M − 2 slots, pin it and let the smaller relation lead (b_outer + b_inner);',
      '(iii) an index on the inner pays only when the outer probes are few — count the probes before you trust it;',
      '(iv) sort-merge costs a sort unless the order is already there — interesting orders are sunk costs that keep paying;',
      '(v) hash costs three passes over both inputs and recurses only on overflow — prove the buckets fit and the price is fixed.',
    ] },
    { kind: 'terms', items: [
      { term: 'nested-loop join', def: 'the sock-drawer joiner: for each outer row (or page), scan the inner relation for matches; cost b_outer + sweeps × b_inner.' },
      { term: 'block nested loop', def: 'the page-level variant: pin the inner in the pool, then stream the outer in chunks of M − 2 pages.' },
      { term: 'indexed nested loop', def: 'the name-tag-book variant: probe a B+ tree on the inner key once per outer row; cost b_outer + n_outer × c.' },
      { term: 'sort-merge join', def: 'the two sticker books: sort both inputs on the key, then merge sequentially; cost sort + b_r + b_s, and the output arrives sorted.' },
      { term: 'hash join', def: 'the name-tag game at scale: partition both inputs into M − 1 buckets, build on the small side, probe with the big side; cost 3(b_r + b_s).' },
      { term: 'recursive partitioning', def: 're-partitioning an oversized bucket until it fits the build slots; each level adds a full read-write of that bucket.' },
      { term: 'build side', def: 'the smaller input of a hash join, held in memory as a hash table while the larger side streams past.' },
    ] },
    { kind: 'equation', latex: 'C_{block} = b_{outer} + \\left\\lceil \\frac{b_{outer}}{M-2} \\right\\rceil b_{inner}', note: 'the pool-aware block nested loop — 87 fee-outer and 83 member-outer on the archive with M = 64' },
    { kind: 'formula', name: 'Tuple-wise nested loop', latex: 'C = b_{outer} + n_{outer}\\, b_{inner}', note: 'fee outer on the archive: 79 + 10,000 × 4 = 40,079 reads' },
    { kind: 'formula', name: 'Pool-aware block loop', latex: 'C = b_{outer} + \\lceil b_{outer}/(M-2) \\rceil\\, b_{inner}', note: '79 + 2 × 4 = 87 (fee outer); 4 + 1 × 79 = 83 (member outer)' },
    { kind: 'formula', name: 'Sort-merge join', latex: 'C = C_{sort} + b_r + b_s', note: '316 + 83 = 399 unsorted; 83 when both sides arrive sorted' },
    { kind: 'formula', name: 'Hash join', latex: 'C = 3\\,(b_r + b_s)', note: '3 × 83 = 249 on the archive; recurses only when a bucket exceeds M − 2 pages' },
    { kind: 'quiz', items: [
      { q: 'The pool-aware block nested loop costs what, with pool M and inner relation b_inner pages?', options: ['b_outer × b_inner always', 'b_outer + ceil(b_outer / (M − 2)) × b_inner', 'b_outer + n_outer × b_inner', '3 × (b_outer + b_inner)', 'ceil(b_outer / M) × b_inner only'], answer: 1, explain: 'The formula reads the outer once. Then it sweeps the inner once per outer chunk of M − 2 streaming slots: b_outer + ceil(b_outer/(M−2)) × b_inner. On the archive that is 87 fee-outer, 83 member-outer. Option a is the tuple-wise product. Option c forgets the pool and scans per row. Option d is the hash join’s 3-pass form. Option e uses M not M − 2 and ignores the outer scan term.' },
      { q: 'The season audit joins fee (10,000 rows) to member (400 rows) on mid. How many rows does the result carry?', options: ['10,000', '400', '10,400', '400 × 10,000', 'depends on the algorithm'], answer: 0, explain: 'Every fee row names exactly one member, and every member exists. The foreign key is total. So each of the 10,000 slips matches exactly once. The output is 10,000 rows, whatever algorithm you pick. The algorithms differ only in cost, never in output. Correctness is free. Price is everything.' },
      { q: 'On the archive join with pool M = 64, which pricing is the cheapest?', options: ['sort-merge after sorting fee on mid', 'hash join with 63 buckets', 'indexed nested loop on member', 'pool-aware block loop with member leading', 'tuple-wise nested loop with fee leading'], answer: 1, explain: 'Member-led block loop costs 4 + 79 = 83. That is the outer-fits special case. The hash join costs 249. Sort-merge from scratch costs 399 (its 83 assumes the sort already paid). Indexed costs 20,079. Tuple-wise costs 40,079. The 83 wins because member’s 4 pages fit the pool’s reserved slots. That turns the inner sweep count to one.' },
      { q: 'The hash join of fee (79 pages) and member (4 pages) with pool 64 costs how many I/Os, and why does it not recurse?', options: ['83 — buckets fit', '399 — one recursion level', '166 — build only', '4,938 — federation scale', '249 — fee buckets hold 2 pages each, under the cap'], answer: 4, explain: 'Partition reads 79 + 4 and writes 79 + 4: that is 166. Probe adds 83. Total: 3 × 83 = 249. Recursion needs an oversized bucket. Here ceil(79 ÷ 63) = 2 pages per fee bucket, far under the 62 build slots. No overflow, no recursion. Option 83 is the merge cost alone. Option 399 adds a sort. Option 4,938 is the federation world. Option 166 skips the probe phase.' },
      { q: 'An indexed nested loop using member’s B+ tree (c = 2 per probe) prices the full audit at what cost?', options: ['83 reads', '395 reads', '20,079 reads', '249 reads', '2,229 reads'], answer: 2, explain: 'The outer scan is 79. Then one probe per fee row: 10,000 × 2 = 20,000. Total: 20,079. The tree loses here because the pool trick (83) is cheaper when the inner fits, and 10,000 probes pile up. Option 2,229 is 7.1’s amount-tree path, a different operator entirely. Option 395 is the page-wise loop without pool accounting.' },
    ] },
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Price the tuple-wise nested loop for the audit join, with fee as the outer relation.', solution: [
          'Sol. Tuple-wise: scan the outer once. Then scan the inner (4 pages) once per OUTER ROW (10,000 of them).',
          'Now, cost = b_outer + n_outer × b_inner = 79 + 10,000 × 4.',
          'So, 79 + 40,000 = 40,079 reads. About 5.3 minutes at 8 ms each.',
          'So, the wall clock at the census’s 8 ms random read: 40,079 × 8 = 320,632 ms. About 5.3 minutes for one audit.',
        ], answer: '40,079 reads.' },
        { q: 'How many rows does fee ⋈ member produce, and which pinned fact guarantees it?', solution: [
          'Sol. Every fee row names exactly one member. The ch.5 foreign key is total.',
          'Now, all 400 members exist. So every slip matches exactly once.',
          'So, the output is 10,000 rows. One per slip, for every algorithm.',
          'Now, the algorithms never change the output. Correctness is free. Price is everything.',
        ], answer: '10,000 rows — the total foreign key.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Price the page-wise (no pool accounting) nested loop with member as the outer relation.', solution: [
          'Sol. Page-wise: scan member (4 pages). For each of its 4 pages, sweep fee (79 pages).',
          'Now, cost = b_outer × b_inner + b_outer = 4 × 79 + 4.',
          'So, 316 + 4 = 320 reads.',
          'So, the page-wise fee-outer twin is 79 × 4 + 79 = 395. Leading with the SMALLER outer is cheaper at page level too.',
        ], answer: '320 reads — and leading with the smaller outer is cheaper here too.' },
        { q: 'For the pool-aware block loop with fee outer, compute the chunk count and the total cost with M = 64.', solution: [
          'Sol. The streaming slots are M − 2 = 62 (the resident inner, plus one output slot).',
          'Now, chunks of the 79-page outer: ceil(79 ÷ 62) = 2.',
          'So, cost = 79 + 2 × 4 = 87 reads. The second chunk re-sweeps member once.',
          'Now, wall clock: 87 reads are 79 sequential outer pages (3.24 ms) plus two 4-page member sweeps. The pool loop is roughly 75 ms of real work — minutes faster than the tuple-wise cousin.',
        ], answer: '2 chunks, 87 reads.' },
        { q: 'Show that member-outer block loop hits the outer-fits special case, and state the cost.', solution: [
          'Sol. Member is 4 pages. The streaming slots are 62. The whole outer fits in ONE chunk.',
          'Now, ceil(4 ÷ 62) = 1. So the inner (fee) is swept exactly once.',
          'So, cost = 4 + 1 × 79 = 83. That is the b_outer + b_inner special case.',
        ], answer: 'One chunk, 83 reads.', figures: [{ caption: 'Member’s four pages stay pinned while fee streams once: the b_outer + b_inner special case.', svg: db7BS1() }] },
      ] },
      { level: 'L3', questions: [
        { q: 'Price the indexed nested loop for the full audit using member’s tree on mid (c = 2 per probe), and explain in one sentence why it loses to the pool loop here.', solution: [
          'Sol. Cost = b_outer + n_outer × c = 79 + 10,000 × 2.',
          'Now, 79 + 20,000 = 20,079 reads.',
          'So, it loses because the pool trick prices the inner at ZERO per sweep (83 total). The tree pays 2 reads for EACH of 10,000 rows.',
        ], answer: '20,079 reads — 10,000 probes drown the pool trick’s 83.' },
        { q: 'Compute the sort-merge join cost for the audit if fee must be sorted on mid first, and give the pre-sorted cost.', solution: [
          'Sol. Sort fee on mid: 2 × 79 × (1 + 1) = 316 I/Os (lesson 7.1).',
          'Now, merge: both streams flow sequentially. 79 + 4 = 83 reads.',
          'So, unsorted: 316 + 83 = 399. Pre-sorted (the loader loaded in mid order): 83.',
        ], answer: '399 unsorted, 83 pre-sorted.' },
        { q: 'Exam-style. Price the hash join of the audit, state the bucket count and the per-bucket page count, and prove no recursion is needed.', solution: [
          'Sol. Buckets: M − 1 = 63. Phase 1: read 79 + 4, write 79 + 4 = 166 I/Os.',
          'Now, fee per bucket: ceil(79 ÷ 63) = 2 pages. Member per bucket: ceil(4 ÷ 63) = 1.',
          'So, both fit the build slots (62). Phase 2 reads both partition sets: 83 I/Os.',
          'Now, total: 3 × 83 = 249 I/Os. No recursion — no bucket ever exceeds the cap.',
        ], answer: '249 I/Os across 63 buckets of at most 2 pages — no recursion.', figures: [{ caption: 'The partition census: 63 buckets, fee 2 pages each, member 1. Every build side fits, so the price is fixed at 249.', svg: db7BS2() }] },
      ] },
      { level: 'L4', questions: [
        { q: 'Exam-style. The federation joins 200,000 slips (1,575 pages) against 8,000 members (71 pages) with pool 64. Price the member-led block loop and compare with fee-led.', solution: [
          'Sol. Member-led: 71 + ceil(71 ÷ 62) × 1575 = 71 + 2 × 1575 = 3,221 reads.',
          'Now, fee-led: 1575 + ceil(1575 ÷ 62) × 71 = 1575 + 26 × 71 = 3,421 reads.',
          'So, member still leads (3,221 < 3,421). But the inner no longer fits: 71 > 62, so fee is swept TWICE.',
          'Now, the lead narrows from 4 reads to 200. The pool trick weakens as the inner outgrows the slots.',
        ], answer: '3,221 member-led vs 3,421 fee-led — two fee sweeps either way.' },
        { q: 'Exam-style. Price the federation hash join and the pre-sorted federation merge, and name the new winner.', solution: [
          'Sol. Hash: 3 × (1575 + 71) = 3 × 1,646 = 4,938 I/Os.',
          'Now, pre-sorted merge: both sides already in mid order. 1575 + 71 = 1,646 I/Os.',
          'So, the merge wins (1,646 < 3,221 < 4,938).',
          'Now, from scratch: sort fee 6,300 + sort member 2 × 71 × 2 = 284 + merge 1,646 = 8,230. The worst.',
        ], answer: 'Hash 4,938; pre-sorted merge 1,646 — the merge is the new champion.' },
        { q: 'Member’s B+ tree on mid holds 400 entries. Compute the leaf count and the per-probe cost c, then the indexed-loop price for a 25-row outer probe (the one-member audit).', solution: [
          'Sol. Entries per leaf: floor(4072 ÷ 20) = 203 (key 16 B + rid 4 B).',
          'Now, leaves: ceil(400 ÷ 203) = 2. Height 2, so c = 2 reads per probe.',
          'So, a 25-row outer: 79 (the scan that finds them) + 25 × 2 = 129 reads.',
          'Now, against streaming: 79 + ceil(79 ÷ 62) × 4 = 87 for ALL 10,000 rows. The tree wins only when probes are FEW and the inner is huge.',
        ], answer: '2 leaves, c = 2; the 25-row probe costs 129 — selective outers are the tree’s home turf.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Exam-style. Assemble the verdict: which algorithm joins the archive cheapest, and what is the full ladder of costs from worst to best?', solution: [
          'Sol. The ladder: tuple-wise 40,079; indexed 20,079; page-wise 395; sort-merge 399; hash 249; pool block loop 87 (fee outer) and 83 (member outer).',
          'Now, ordered worst to best: 40,079, 20,079, 399, 395, 249, 87, 83.',
          'So, the winner is the member-led pool-aware block loop at 83 reads.',
          'Now, the margin: a 483-fold spread between worst and best on the SAME join with the SAME output.',
        ], answer: '83 (member-led block loop); the ladder runs 40,079 → 20,079 → 399 → 395 → 249 → 87 → 83.', figures: [{ caption: 'The verdict ladder on a log scale: six algorithms, one winner, a 483-fold spread.', svg: db7BS3() }] },
        { q: 'The pool trick fails when the inner outgrows the streaming slots. Take pool 64 and an inner of 100 pages with a 1,575-page outer: price the block loop and state the sweep count.', solution: [
          'Sol. Slots: M − 2 = 62. The inner (100 pages) no longer fits the reserved slots.',
          'Now, sweeps of the inner: ceil(1575 ÷ 62) = 26.',
          'So, cost = 1575 + 26 × 100 = 1,575 + 2,600 = 4,175 reads.',
          'Now, compare alternatives: hash 3 × (1575 + 100) = 5,025. The block loop still wins, but the margin closed. At inner 300 pages the hash (5,625) beats block (1575 + 26 × 300 = 9,375).',
        ], answer: '26 sweeps, 4,175 reads — and past an inner of roughly 200 pages the hash join takes the lead.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Exam-style. Derive the block-loop formula from the buffer model, including why TWO slots are subtracted, and prove that member-leading is optimal whenever b_inner ≤ M − 2.', solution: [
          'Sol. The pool must hold three roles: outer pages in flight, the cached inner, and the output being assembled. So M = s_outer + b_inner + 1, and the outer streams through s_outer = M − 2 slots.',
          'Now, each chunk of M − 2 outer pages can be matched against the resident inner without re-reading it. Beyond the first chunk the engine must decide whether the inner survived. Pinning it (b_inner ≤ M − 2 … wait, pinning needs b_inner + output + at least 1 outer slot) means the inner NEVER leaves, so sweeps stay at ceil(b_outer ÷ (M − 2)).',
          'So, cost = b_outer + ceil(b_outer ÷ (M − 2)) × b_inner. When b_outer ≤ M − 2 the ceiling is 1, and the cost collapses to b_outer + b_inner.',
          'Now, optimality: with the inner resident, the outer is read once and the inner never again. The lower bound is b_outer + b_inner (every page of both inputs must be read at least once). So leading with the smaller relation ACHIEVES the bound whenever it fits.',
          'Hence the smaller-relation-leads law. It minimizes the streaming side’s chunk count and can hit the information-theoretic floor.',
        ], answer: 'C = b_outer + ceil(b_outer/(M−2)) × b_inner; when the outer fits one chunk the floor b_outer + b_inner is achieved.' },
        { q: 'Exam-style. Prove the archive hash join never recurses, then exhibit the smallest fee-page count W that WOULD force one level of recursion, and price the recursed join at that W.', solution: [
          'Sol. Recursion triggers when any bucket’s build side exceeds the M − 2 = 62 build slots.',
          'Now, fee buckets: ceil(79 ÷ 63) = 2 pages per bucket, 30× under the cap. Member buckets: ceil(4 ÷ 63) = 1. No overflow anywhere.',
          'So, the price is fixed at 3 × 83 = 249 I/Os.',
          'Now, the breaking size: buckets exceed 62 pages when b_fee > 63 × 62 = 3,906 pages. Ceil check: b_fee = 3,907 gives ceil(3907 ÷ 63) = 63 > 62 — wait, ceil(3907/63) = ceil(62.0…) = 62, equal, still fits. Try b_fee = 3,973 → ceil(3973/63) = ceil(63.06) = 63 > 62 — recursion.',
          'Hence at W = 3,973 pages one bucket holds 63 pages. That bucket re-partitions into 63 sub-buckets, adding a read-write of itself. The price grows by 2 × 63 = 126 I/Os to 3 × (3973 + 4) = 11,931 + the recursion tax. The lesson: recursion is real, but it lives three orders of magnitude above the archive.',
        ], answer: 'No recursion (2 ≤ 62); a 3,973-page fee file forces one recursive level, adding a full re-partition of the oversized bucket.' },
      ] },
    ] },
  ],
}

/* ==================================================================
 * Database Management Systems — chapter 7 "Query Processing and
 * Optimization", lesson 7.3 "The Optimizer’s Transformation Rules"
 * (EXAM-GAP LANE RUN 64, job 555249 — SEAT C, wave 2 retry).
 *
 * The chapter arc closes here. Lesson 7.1 priced every operator.
 * Lesson 7.2 priced the join. This lesson names the piece that
 * ASSEMBLES the plan: the query optimizer. It rewrites the algebra
 * with equivalence rules, prices the rewritten plans with the 7.1/7.2
 * cost formulas, and keeps the cheapest.
 *
 * Every number below is recomputed by the seat-C engine
 * docs/research/dbms-ch07-wip/v-db7C.ts (65 numeric checks + section K
 * part audits) from the pinned census: fee 10,000 rows / 79 pages on
 * 32-B records clustered on slip; member 400 rows / 4 pages on 36-B
 * records in mid order; page 4096 B with 4072 usable; buffer pool
 * M = 64 pages; the amount histogram 27 bars of 370 with 380 at 0;
 * amount > 200 selects 6 × 370 = 2,220 rows (selectivity 0.222); the
 * city census Pune 120 / Delhi 110 / Nashik 90 / Mumbai 80.
 *
 * The four priced plans of the spine query
 * pi_mname(sigma_amount>200(fee join member)):
 *   P0 join-first materialized 87 + 158 = 245 (pipelined 87);
 *   P1 selection pushdown, pipelined tuple-wise 79 + 2,220×4 = 8,959
 *      (4.47x over the unpushed 40,079 — a rule is not a discount);
 *   P2 the amount tree path 9 index reads + 2,220 fetches = 2,229,
 *      priced and REJECTED (the 79-read scan wins);
 *   P3 projection pushdown materialized 87 + 120 = 207 (the tax cut
 *      158 → 120 at 24-B rows, 169/page, 60 pages).
 * The Pune variant: sigma_mcity='Pune' keeps 120 of 400 (0.3); the
 * mcity tree (203 entries/leaf, 2 leaves, Pune on 1 leaf) costs
 * 2 + 1 + 120 = 123 reads, so the optimizer keeps the 4-page scan.
 * The estimate law: n1×n2/max(V1,V2) = 10,000×400/400 = 10,000 —
 * exact on the uniform census. Plan space: 6 left-deep orders and
 * 12 join trees for 3 relations (3! × Catalan(2)). Historical anchor:
 * Selinger et al. 1979, System R. Quiz key pinned [0, 3, 2, 4, 0].
 *
 * STUDY-NEVER-REPRODUCE: every paragraph, figure, quiz item and
 * exercise below is OUR OWN; the SKS 7e query-processing ground is
 * absorbed, not copied (provenance: cs-db-sks7e-ch9-10,
 * cs-db-gate-s9, cs-db-ch07-ground).
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat C palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const c7C = {
  ink: '#1e293b',
  mid: '#64748b',
  slate: '#334155',
  sep: '#94a3b8',
  panel: '#e2e8f0',
  teal: '#059669',
  blue: '#2563eb',
  violet: '#7c3aed',
  amber: '#d97706',
  red: '#dc2626',
  white: '#ffffff',
}
const f7C = 'ui-sans-serif, system-ui, sans-serif'
const r7C = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* db7C SVG helpers (plain text only — no $, minus is U+2212)          */
/* ------------------------------------------------------------------ */
const db7CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c7C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${c7C.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r7C(x)}" y="${r7C(y)}" font-family="${f7C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const db7CFill = (
  x: number, y: number, s: string,
  size = 12.5, anchor = 'middle', weight = '700',
): string =>
  `<text x="${r7C(x)}" y="${r7C(y)}" font-family="${f7C}" font-size="${size}" fill="${c7C.white}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const db7CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c7C.ink, w = 2, dash = '',
): string =>
  `<line x1="${r7C(x1)}" y1="${r7C(y1)}" x2="${r7C(x2)}" y2="${r7C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const db7CRect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, dash = '',
): string =>
  `<rect x="${r7C(x)}" y="${r7C(y)}" width="${r7C(w)}" height="${r7C(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const db7CCircle = (cx: number, cy: number, r: number, fill: string): string =>
  `<circle cx="${r7C(cx)}" cy="${r7C(cy)}" r="${r}" fill="${fill}" stroke="${c7C.slate}" stroke-width="1.5"/>`

const db7CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* a small plan-tree node: white box with a label */
const db7CNode = (x: number, y: number, w: number, h: number, s: string, stroke = c7C.slate): string[] => [
  db7CRect(x, y, w, h, c7C.white, stroke, 1.5),
  db7CTxt(x + w / 2, y + h / 2 + 4.5, s, 12, c7C.ink, 'middle', '600'),
]

/* ================================================================== */
/* body figures                                                        */
/* ================================================================== */

/* Fig 1 — selection pushdown: the plan tree before and after */
const db7CFig1 = (): string => {
  const p: string[] = []
  p.push(db7CTxt(430, 26, 'PUSHDOWN: THE SAME ANSWER, A SMALLER JOIN', 14, c7C.slate, 'middle', '700'))
  /* left panel — before */
  p.push(db7CRect(30, 66, 380, 400, c7C.panel, c7C.sep, 1.5))
  p.push(db7CTxt(220, 58, 'BEFORE — join first, filter later', 12.5, c7C.mid, 'middle', '700'))
  p.push(...db7CNode(160, 90, 120, 40, 'π mname'))
  p.push(...db7CNode(160, 170, 120, 40, 'σ amount > 200'))
  p.push(...db7CNode(190, 250, 60, 40, '⋈'))
  p.push(...db7CNode(120, 340, 90, 40, 'fee'))
  p.push(...db7CNode(230, 340, 90, 40, 'member'))
  p.push(db7CLine(220, 130, 220, 170, c7C.slate, 2))
  p.push(db7CLine(220, 210, 220, 250, c7C.slate, 2))
  p.push(db7CLine(220, 290, 165, 340, c7C.slate, 2))
  p.push(db7CLine(220, 290, 275, 340, c7C.slate, 2))
  p.push(db7CTxt(220, 440, 'the join reads all 10,000 fee rows', 11.5, c7C.red, 'middle', '700'))
  p.push(db7CTxt(220, 456, 'then throws 7,780 of them away', 11.5, c7C.red, 'middle', '600'))
  /* arrow between panels */
  p.push(db7CTxt(440, 275, '→', 20, c7C.teal, 'middle', '700'))
  p.push(db7CTxt(440, 300, 'rule iii', 11, c7C.mid, 'middle', '600'))
  /* right panel — after */
  p.push(db7CRect(470, 66, 380, 400, c7C.panel, c7C.sep, 1.5))
  p.push(db7CTxt(660, 58, 'AFTER — the filter rides its own scan', 12.5, c7C.teal, 'middle', '700'))
  p.push(...db7CNode(600, 90, 120, 40, 'π mname'))
  p.push(...db7CNode(630, 170, 60, 40, '⋈'))
  p.push(...db7CNode(540, 260, 120, 40, 'σ amount > 200'))
  p.push(...db7CNode(510, 350, 90, 40, 'fee'))
  p.push(...db7CNode(720, 350, 90, 40, 'member'))
  p.push(db7CLine(660, 130, 660, 170, c7C.slate, 2))
  p.push(db7CLine(660, 210, 600, 260, c7C.slate, 2))
  p.push(db7CLine(660, 210, 765, 350, c7C.slate, 2))
  p.push(db7CLine(600, 300, 555, 350, c7C.slate, 2))
  p.push(db7CTxt(555, 440, '2,220 rows reach the join', 11.5, c7C.teal, 'middle', '700'))
  p.push(db7CTxt(765, 440, '400 rows, as always', 11.5, c7C.mid, 'middle', '600'))
  /* bottom strip */
  p.push(db7CTxt(430, 505, 'the selection cites only fee’s own columns, so it may slide down the tree to sit on the fee scan', 12, c7C.ink, 'middle', '600'))
  p.push(db7CTxt(430, 528, 'same answer either way — the prices are for this lesson’s ladder', 11.5, c7C.mid, 'middle', '600'))
  return db7CSvg(860, 552, 'Selection pushdown before and after: on the left the filter sits above the join, which reads all ten thousand fee rows; on the right the filter sits directly on the fee scan, so only 2,220 rows reach the join', p)
}

/* Fig 2 — the six left-deep orders (the plan space) */
const db7CFig2 = (): string => {
  const p: string[] = []
  p.push(db7CTxt(430, 26, 'THE SIX LEFT-DEEP ORDERS FOR THREE RELATIONS', 14, c7C.slate, 'middle', '700'))
  const orders: Array<[string, string, string]> = [
    ['fee', 'member', 'film'],
    ['fee', 'film', 'member'],
    ['member', 'fee', 'film'],
    ['member', 'film', 'fee'],
    ['film', 'fee', 'member'],
    ['film', 'member', 'fee'],
  ]
  const colX = [160, 430, 700]
  const leafCol: Record<string, string> = { fee: c7C.teal, member: c7C.violet, film: c7C.blue }
  for (let i = 0; i < 6; i++) {
    const [a, b, c] = orders[i]
    const cx = colX[i % 3]
    const y0 = i < 3 ? 100 : 320
    /* root join, inner join, three leaves */
    p.push(db7CCircle(cx, y0, 17, c7C.white))
    p.push(db7CTxt(cx, y0 + 4.5, '⋈', 13.5, c7C.ink, 'middle', '700'))
    p.push(db7CCircle(cx - 38, y0 + 55, 15, c7C.white))
    p.push(db7CTxt(cx - 38, y0 + 59, '⋈', 12.5, c7C.ink, 'middle', '700'))
    p.push(db7CCircle(cx + 55, y0, 13, c7C.panel))
    p.push(db7CCircle(cx - 68, y0 + 105, 13, c7C.panel))
    p.push(db7CCircle(cx - 10, y0 + 105, 13, c7C.panel))
    /* edges trimmed at the circle rims so they never run under a node glyph */
    p.push(db7CLine(cx - 11.4, y0 + 16.5, cx - 27.8, y0 + 40.2, c7C.slate, 1.5))
    p.push(db7CLine(cx + 20, y0, cx + 39, y0, c7C.slate, 1.5))
    p.push(db7CLine(cx - 47.3, y0 + 70.4, cx - 59.8, y0 + 91.3, c7C.slate, 1.5))
    p.push(db7CLine(cx - 29.2, y0 + 70.7, cx - 17.8, y0 + 91.0, c7C.slate, 1.5))
    p.push(db7CTxt(cx + 55, y0 + 30, c, 11, leafCol[c], 'middle', '700'))
    p.push(db7CTxt(cx - 68, y0 + 133, a, 11, leafCol[a], 'middle', '700'))
    p.push(db7CTxt(cx - 10, y0 + 133, b, 11, leafCol[b], 'middle', '700'))
    p.push(db7CTxt(cx, y0 + 165, `order ${i + 1}: ${a}, then ${b}, then ${c}`, 11.5, c7C.slate, 'middle', '600'))
  }
  p.push(db7CTxt(430, 508, '3 × 2 × 1 = 6 orders · each order carries 2 parenthesis shapes → 12 join trees in all', 12.5, c7C.ink, 'middle', '700'))
  return db7CSvg(860, 528, 'Six small left-deep join trees over fee, member and film: any of the three tables may join first, then either of the two remaining, then the last — three times two times one equals six', p)
}

/* Fig 3 — the price ladder: 87 floor, then 207 / 245 / 2,229 / 8,959 */
const db7CFig3 = (): string => {
  const p: string[] = []
  p.push(db7CTxt(430, 26, 'THE PRICE LADDER: FIVE PRICES, ONE FLOOR', 14, c7C.slate, 'middle', '700'))
  const rows: Array<[string, number, string, string, string]> = [
    // label, price, color, value text, note
    ['P0 pipelined', 87, c7C.teal, '87', 'pipelining erases the tax'],
    ['P3 projection pushdown', 207, c7C.blue, '207', 'cheapest materialized plan'],
    ['P0 materialized', 245, c7C.slate, '245', '87 + the 158 tax'],
    ['P2 tree path', 2229, c7C.amber, '2,229', 'priced and rejected — the 79 scan wins'],
    ['P1 pushdown + tuple-wise', 8959, c7C.red, '8,959', 'a rule is not a discount'],
  ]
  const x0 = 250
  const barH = 44
  for (let i = 0; i < rows.length; i++) {
    const [label, price, col, value, note] = rows[i]
    const y = 62 + i * 62
    const w = Math.round(Math.sqrt(price) * 5.6)
    p.push(db7CTxt(x0 - 12, y + barH / 2 + 4, label, 11.5, c7C.ink, 'end', '600'))
    p.push(db7CRect(x0, y, w, barH, col, c7C.slate, 1.5))
    if (w >= 120) {
      p.push(db7CFill(x0 + w - 14, y + barH / 2 + 4.5, value, 12.5, 'end', '700'))
    } else {
      p.push(db7CTxt(x0 + w + 10, y + barH / 2 + 4, value, 12.5, col, 'start', '700'))
    }
    if (i === 4) {
      p.push(db7CTxt(x0, y + barH + 16, note, 11.5, col, 'start', '600'))
    } else if (w >= 120) {
      p.push(db7CTxt(x0 + w + 12, y + barH / 2 + 4, note, 11.5, col, 'start', '600'))
    } else {
      p.push(db7CTxt(x0 + w + 52, y + barH / 2 + 4, note, 11.5, col, 'start', '600'))
    }
  }
  p.push(db7CTxt(430, 392, 'bar length on a square-root scale so the 87 floor stays visible · prices in page reads', 11.5, c7C.mid, 'middle', '600'))
  p.push(db7CTxt(430, 416, 'the spine query π_mname(σ_amount>200(fee ⋈ member)) — every price recomputed in this lesson', 11.5, c7C.mid, 'middle', '600'))
  return db7CSvg(860, 440, 'The price ladder for the spine query: 87 pipelined, 207 projection pushdown, 245 materialized, 2,229 rejected tree path, and 8,959 for the pushed but tuple-wise plan', p)
}

/* Fig 4 — the amount histogram: 27 bars × 370, the > 200 bars shaded */
const db7CFig4 = (): string => {
  const p: string[] = []
  p.push(db7CTxt(430, 26, 'THE AMOUNT HISTOGRAM: 27 BARS, 370 SLIPS EACH', 14, c7C.slate, 'middle', '700'))
  const x0 = 70
  const stride = 27.5
  const barW = 26
  const baseY = 360
  for (let i = 0; i < 27; i++) {
    const v = i * 10
    const count = v === 0 ? 380 : 370
    const h = (count / 380) * 250
    const x = x0 + i * stride
    const shade = v > 200
    p.push(db7CRect(x, baseY - h, barW, h, shade ? c7C.teal : c7C.panel, c7C.slate, 1.5))
  }
  p.push(db7CLine(58, baseY + 0.75, 824, baseY + 0.75, c7C.slate, 2))
  for (const i of [0, 5, 10, 15, 20, 25]) {
    const x = x0 + i * stride + barW / 2
    p.push(db7CLine(x, baseY + 2, x, baseY + 8, c7C.slate, 1.5))
    p.push(db7CTxt(x, baseY + 24, String(i * 10), 11, c7C.mid, 'middle', '600'))
  }
  /* the > 200 cut line and its labels */
  const cutX = x0 + 21 * stride - 0.75
  p.push(db7CLine(cutX, 96, cutX, baseY, c7C.sep, 1.5, '5 4'))
  p.push(db7CTxt(cutX - 10, 92, 'the > 200 cut', 11.5, c7C.ink, 'end', '700'))
  p.push(db7CTxt(x0 + 21 * stride + 3 * stride - barW / 2 + 13, 96, '6 bars × 370 = 2,220 slips', 12, c7C.teal, 'middle', '700'))
  p.push(db7CTxt(x0 + 21 * stride + 3 * stride - barW / 2 + 13, 114, 'selectivity 2,220 / 10,000 = 0.222', 11.5, c7C.teal, 'middle', '600'))
  p.push(db7CTxt(x0 + 13, 100, '380 at 0', 11.5, c7C.ink, 'middle', '700'))
  p.push(db7CTxt(441, 404, 'amount on a slip', 11.5, c7C.mid, 'middle', '600'))
  p.push(db7CTxt(441, 432, 'the uniform census: 26 bars × 370, plus one 380-bar at zero = 10,000 fee rows', 12.5, c7C.ink, 'middle', '700'))
  return db7CSvg(860, 452, 'The amount histogram: 27 bars of 370 slips each with 380 at zero, the six bars above 200 shaded teal totalling 2,220 slips, a selectivity of 0.222', p)
}

/* ==================================================================
 * solution figures (exactly 3 — one per selected exercise solution)
 * ================================================================== */

/* S1 — the fully pushed plan tree for the Pune + amount query */
const db7CS1 = (): string => {
  const p: string[] = []
  p.push(...db7CNode(160, 26, 120, 38, 'π mname'))
  p.push(...db7CNode(190, 94, 60, 38, '⋈'))
  p.push(...db7CNode(60, 168, 110, 38, 'σ amount > 200', c7C.teal))
  p.push(...db7CNode(270, 168, 110, 38, 'σ mcity = Pune', c7C.teal))
  p.push(...db7CNode(80, 240, 70, 34, 'fee'))
  p.push(...db7CNode(290, 240, 70, 34, 'member'))
  p.push(db7CLine(220, 64, 220, 94, c7C.slate, 2))
  p.push(db7CLine(220, 132, 115, 168, c7C.slate, 2))
  p.push(db7CLine(220, 132, 325, 168, c7C.slate, 2))
  p.push(db7CLine(115, 206, 115, 240, c7C.slate, 2))
  p.push(db7CLine(325, 206, 325, 240, c7C.slate, 2))
  p.push(db7CTxt(115, 292, '2,220 rows survive', 11, c7C.teal, 'middle', '700'))
  p.push(db7CTxt(325, 292, '120 of 400 rows', 11, c7C.violet, 'middle', '700'))
  return db7CSvg(440, 306, 'The fully pushed plan tree: the projection on top, the join below it, and one selection sitting on each table — the amount filter on fee and the Pune filter on member', p)
}

/* S2 — the Pune decision: the scan against the tree path */
const db7CS2 = (): string => {
  const p: string[] = []
  p.push(db7CTxt(220, 24, 'PUNE: TREE PATH 123 VS SCAN 4', 12.5, c7C.slate, 'middle', '700'))
  p.push(db7CTxt(112, 54, 'the scan', 12, c7C.teal, 'middle', '700'))
  for (let i = 0; i < 4; i++) {
    p.push(db7CRect(40, 64 + i * 30, 145, 24, c7C.panel, c7C.slate, 1.5))
    p.push(db7CTxt(112, 80 + i * 30, 'member page ' + (i + 1), 11, c7C.ink, 'middle', '600'))
  }
  p.push(db7CTxt(112, 208, '4 reads — the winner', 12.5, c7C.teal, 'middle', '700'))
  p.push(db7CLine(225, 44, 225, 224, c7C.sep, 1.5, '5 4'))
  p.push(db7CCircle(300, 68, 15, c7C.white))
  p.push(db7CTxt(300, 72, 'root', 11, c7C.ink, 'middle', '700'))
  p.push(db7CLine(300, 83, 300, 120, c7C.slate, 2))
  p.push(db7CCircle(300, 135, 15, c7C.panel))
  p.push(db7CTxt(300, 139, 'leaf', 11, c7C.ink, 'middle', '700'))
  p.push(db7CTxt(322, 72, 'descend: 2 reads', 11, c7C.amber, 'start', '600'))
  p.push(db7CTxt(322, 139, 'Pune: 1 leaf', 11, c7C.amber, 'start', '600'))
  p.push(db7CTxt(300, 178, '120 row fetches', 11.5, c7C.amber, 'middle', '700'))
  p.push(db7CTxt(300, 208, '123 reads — rejected', 12.5, c7C.amber, 'middle', '700'))
  p.push(db7CLine(225, 44, 225, 224, c7C.sep, 1.5, '5 4'))
  p.push(db7CTxt(220, 244, 'pushdown cut the rows to 120 — the pages never fell', 11.5, c7C.ink, 'middle', '600'))
  return db7CSvg(440, 258, 'The Pune decision side by side: the four member pages cost 4 reads as a scan, while the tree path costs 2 reads to descend, 1 leaf, and 120 scattered row fetches — 123 in all', p)
}

/* S3 — two selectivity bars read straight off the census */
const db7CS3 = (): string => {
  const p: string[] = []
  p.push(db7CTxt(220, 24, 'TWO SELECTIVITIES, ONE CENSUS', 12.5, c7C.slate, 'middle', '700'))
  p.push(db7CTxt(220, 54, 'fee: 2,220 of 10,000 slips are over 200', 12, c7C.ink, 'middle', '600'))
  p.push(db7CRect(40, 66, 360, 40, c7C.panel, c7C.slate, 1.5))
  p.push(db7CRect(40, 66, 80, 40, c7C.teal, c7C.slate, 1.5))
  p.push(db7CTxt(40, 126, '0', 11.5, c7C.mid, 'middle', '600'))
  p.push(db7CTxt(120, 126, '0.222', 11.5, c7C.teal, 'middle', '700'))
  p.push(db7CTxt(400, 126, '1', 11.5, c7C.mid, 'middle', '600'))
  p.push(db7CTxt(220, 158, 'member: 120 of 400 rows live in Pune', 12, c7C.ink, 'middle', '600'))
  p.push(db7CRect(40, 170, 360, 40, c7C.panel, c7C.slate, 1.5))
  p.push(db7CRect(40, 170, 108, 40, c7C.violet, c7C.slate, 1.5))
  p.push(db7CTxt(40, 230, '0', 11.5, c7C.mid, 'middle', '600'))
  p.push(db7CTxt(148, 230, '0.3', 11.5, c7C.violet, 'middle', '700'))
  p.push(db7CTxt(400, 230, '1', 11.5, c7C.mid, 'middle', '600'))
  p.push(db7CTxt(220, 262, 'kept rows ÷ all rows — read from the census, not from a scan', 11.5, c7C.mid, 'middle', '600'))
  return db7CSvg(440, 276, 'Two selectivity bars: 2,220 of 10,000 fee slips shade to 0.222, and 120 of 400 member rows shade to 0.3 — both counted from the census before any plan is priced', p)
}

/* ==================================================================
 * lessonDb7C — assembled below; sections are appended above the export
 * ================================================================== */
const lessonDb7C: Lesson = {
  id: 'db-optimizer-transform-rules',
  number: '7.3',
  title: 'The Optimizer’s Transformation Rules',
  concepts: ['query plan', 'equivalence rules', 'selection pushdown', 'projection pushdown', 'cost-based optimization', 'selectivity estimate'],
  objectives: [
    'count the plans hiding behind a query: left-deep orders and full join trees for any small number of tables',
    'apply the six equivalence rules — especially selection pushdown and projection pushdown — without changing the answer',
    'price the four candidate plans of the chapter’s spine query and explain every difference between them',
    'decide when an index beats a scan, using selectivity, table size and clustering — not hope',
    'predict answer sizes with the estimate law and say honestly when that prediction is exact',
  ],
  prerequisites: ['db-join-algorithms-compared', 'db-operator-cost-census'],
  sources: ['cs-db-sks7e-ch9-10', 'cs-db-gate-s9', 'cs-db-ch07-ground'],
  blocks: [
    { kind: 'para', text: 'Try a tiny game. You have three errands: the library, the bakery, and the post box. The errands are the same three every day. But the ORDER you walk them in changes everything. One order criss-crosses the town twice. One order loops the whole map once. Same errands, same bags home — a very different morning. That little game is the whole lesson. A database question can be answered many ways too. The ways differ only in order and in packing. But the time they take can differ by hundreds.' },
    { kind: 'para', text: 'Here is a secret about your morning. The smart part happens at home, before you step out. You pick the order of the three errands. You go. The club’s counter works the same way. Lesson 7.1 priced every single operator: a scan, a tree lookup, a sort. Lesson 7.2 priced the big join five different ways. Now the last piece of the chapter walks in: the piece that decides HOW to answer. It is not the librarian. It is not you. It is a quiet part of the DBMS called the **query optimizer** — the planner that tries answers in advance and keeps the cheapest. This lesson opens its toolbox.' },
    { kind: 'heading', text: 'Who Chooses the Plan?' },
    { kind: 'para', text: 'Every question the counter asks is really two questions. The first is WHAT the answer is. The second — quietly, always — is HOW to get it. Think of baking a cake. The flour and sugar are one thing. The recipe is another. A **query plan** (the recipe the DBMS actually follows) fixes the how: which table is read first, which algorithm joins what, and which access path each step uses. Here is the chapter’s spine query, the one this lesson prices to the last page read:' },
    { kind: 'para', text: 'It asks for **the name of every member whose season fees exceed 200**. In algebra the counter’s words become $\\pi_{mname}(\\sigma_{amount>200}(fee \\Join member))$. Read it from the inside out. Take the fee table. Join on the member table. Keep only the rows with amount over 200. Then keep only the name column. That is one plan. It is not the only plan. It may not even be a good plan.' },
    { kind: 'callout', tone: 'definition', title: 'Query plan and equivalence', text: 'A **query plan** is said to be a chosen sequence of physical operators — an order for the joins, an algorithm for each operator, and an access path for every input — that computes the result of one relational-algebra expression. In five-year-old words: a plan is your recipe for building the Lego castle. The same castle can be built in many orders. One order makes you cross the room a hundred times. Another keeps every brick near your hand. Same castle — very different tired legs. Two plans are **equivalent** if they return the same answer for every possible state of the database. Equivalent plans are two recipes for the same castle.' },
    { kind: 'para', text: 'The optimizer plays the whole game in three moves. Think of shopping with one coin in your pocket. **Enumerate**: list the shops worth a visit — cleverly, never all of them. **Price**: cost each candidate with the very formulas you met in 7.1 and 7.2. Page reads. Nothing fancier. **Pick**: keep the cheapest. That is the entire trade. The rest of this lesson plays the three moves slowly, on the spine query, with the archive’s own numbers.' },
    { kind: 'para', text: 'One picture first. A plan is a **tree** — a picture like a family tree stood on its head: the tables sit at the leaves, operators sit at the internal nodes, and data flows upward to the root. For the spine query the leaves are fee and member. A join node ⋈ sits above them. A selection σ sits above the join. A projection π sits at the top. The tree shape is not sacred. The rules of the next sections slide its pieces around. The prices tell the optimizer which arrangement to keep.' },
    { kind: 'figure', caption: 'Selection pushdown, the optimizer’s favourite move. Left: the filter sits above the join. The join reads all 10,000 fee rows and throws 7,780 away. Right: the same filter slid down onto the fee scan. Only 2,220 rows ever reach the join. The answer is identical. The work is not.', svg: db7CFig1() },
    { kind: 'heading', text: 'How Many Plans Are There?' },
    { kind: 'para', text: 'Before the optimizer can pick a winner, it should know how big the game is. Start with three tables — say the counter joins fee, member and film. Count the simplest plans first. Picture a staircase. You climb it one step at a time, and every step is a plain table. A **left-deep plan** is a join tree like that: every join’s right side is one plain table, so the tree leans left. Why do optimizers love these? Because one left side stays open in memory while the right side streams in, table after table. Left-deep plans are the cheap ones to run.' },
    { kind: 'para', text: 'How many left-deep plans for three tables? Count the choices. Any of the 3 tables may join first. Then 2 remain for the second spot. Then 1 is forced. So $3 \\times 2 \\times 1 = 6$ orders — three factorial, written $3!$. Figure 2 draws all six staircases. The engine below your feet lists them: fee-member-film, fee-film-member, member-fee-film, member-film-fee, film-fee-member, film-member-fee. Six little staircases, six honest plans.' },
    { kind: 'example', title: 'Enumerate the six left-deep orders — then break the staircase', steps: [
      'Sol. Set up: a left-deep order is just the table names in a row, read left to right.',
      'Take the first join: 3 choices. The second: 2. The last: 1. Multiply: $3 \\times 2 \\times 1 = 6$.',
      'Now, write them out: fee-member-film, fee-film-member, member-fee-film, member-film-fee, film-fee-member, film-member-fee.',
      'Check one: (fee ⋈ member) ⋈ film — every right side is a bare table, so it leans left. Good.',
      'So, six left-deep plans. But parentheses can nest the other way too: fee ⋈ (member ⋈ film) is NOT left-deep. Its root’s right side is itself a join.',
      'Hence the fuller count: 6 orders × 2 shapes for three leaves. The two shapes are the two ways to place one pair of parentheses. That makes 12 join trees in all.',
    ], answer: '6 left-deep orders, 12 join trees total for 3 relations' },
    { kind: 'para', text: 'That factor of 2 has a name worth keeping. Where does it come from? Two little joins can tuck into brackets two ways. The ways to parenthesize $n - 1$ joins over $n$ leaves are the **Catalan numbers**: for 3 leaves, Catalan(2) $= 2$; for 4 leaves, Catalan(3) $= 5$. The engine re-multiplies the whole ladder: 3 tables give $6 \\times 2 = 12$ trees; 4 tables give $24 \\times 5 = 120$; 5 tables give $120 \\times 14 = 1{,}680$.' },
    { kind: 'para', text: 'Feel the growth. Five tables: 1,680 plans. Ten tables: $10! \\times \\text{Catalan}(9)$. The engine computes 17,643,225,600 of them. Seventeen billion plans for one question. No machine prices seventeen billion anything — not this year, not ever. So the optimizer searches SMARTLY. It prunes to left-deep shapes. It builds big plans only from already-priced small ones. It lets the prices kill bad branches early. That trick — due, as you will see, to System R — is why real optimizers finish at all.' },
    { kind: 'figure', caption: 'The plan space for three relations: the six left-deep staircases. Any table may join first. Then either of the two remaining joins next. Then the last one — $3 \\times 2 \\times 1 = 6$. Each order also carries 2 parenthesis shapes, making 12 join trees in all.', svg: db7CFig2() },
    { kind: 'callout', tone: 'insight', title: 'The plan space explodes, the search does not', text: 'The counts grow like cookies from one cutter: orders multiply by factorial, shapes by Catalan. Twelve plans at three tables become seventeen billion at ten. An optimizer that tried everything would still be pricing when the counter closed for the decade. So the craft called **cost-based optimization** — price plans, keep the cheapest — is the art of NEVER listing most of the space. Price the little plans first. Throw away the branches they already lose. That is the whole secret.' },
    { kind: 'heading', text: 'The Equivalence Rules' },
    { kind: 'para', text: 'How can one plan become another without cheating? You can tidy your room in many orders — toys first, then books, or books first, then toys — and the room ends up tidy either way. Plans have that trick too. It has a name: **equivalence rules**, the legal moves. Each rule is a tiny theorem. It says two algebra shapes always give the same answer, for any data. The optimizer rewrites expressions with these moves, and every rewrite is a new candidate plan to price. Here is the working set, each rule with one archive instance to hold it down. Read the Greek letters as machines: σ filters rows, π keeps columns, ⋈ joins tables.' },
    { kind: 'para', text: 'Each rule sounds tiny. Together they are the search’s engine. Every plan the optimizer will ever price is the original algebra rearranged by these six moves. Nothing more. Nothing else. So the moves deserve a slow read. Take them one at a time, with a club instance beside each. Watch the same three letters keep returning: σ for sieves, π for narrow rows, ⋈ for pairing tables.' },
    { kind: 'list', marker: 'roman', items: [
      'Cascade: $\\sigma_{c1 \\wedge c2}(E) = \\sigma_{c1}(\\sigma_{c2}(E))$ — one filter with two conditions splits into two small filters. The archive’s "amount over 200 and slip below 5000" becomes two sieves, one after the other.',
      'Selections commute: $\\sigma_{c1}(\\sigma_{c2}(E)) = \\sigma_{c2}(\\sigma_{c1}(E))$ — sieving by amount then by slip is the same as slip then amount. Sieves do not care about order. Socks and shoes DO care: socks then shoes is not shoes then socks. Order matters there. It never matters for sieves.',
      'Selection pushdown: $\\sigma_{c}(E_1 \\Join E_2) = \\sigma_{c}(E_1) \\Join E_2$ when $c$ names only $E_1$’s own columns — THE workhorse. A filter that mentions only fee may slide down onto fee.',
      'The split pushdown: $\\sigma_{c1 \\wedge c2}(E_1 \\Join E_2) = \\sigma_{c1}(E_1) \\Join \\sigma_{c2}(E_2)$ — each side of a join keeps the condition it can carry alone. Pune’s filter rides member. The amount filter rides fee.',
      'Projection pushdown: $\\pi_{L}(E_1 \\Join E_2) = \\pi_{L}(\\pi_{L \\cup keys}(E_1) \\Join \\pi_{L \\cup keys}(E_2))$ — carry only the columns the answer needs, plus the join keys that hold the pairs together. Narrow rows mean narrow intermediates.',
      'Join commutativity and associativity: $E_1 \\Join E_2 = E_2 \\Join E_1$ and $(E_1 \\Join E_2) \\Join E_3 = E_1 \\Join (E_2 \\Join E_3)$ — the join order is negotiable. That is exactly what the six orders of the last section were counting.',
    ] },
    { kind: 'para', text: 'Rule iii is the one the chapter has been waiting for. The spine query’s filter mentions amount — a fee column, not a member column. So the selection may slide all the way down the tree and sit directly on the fee scan. That single slide turns "join 10,000 rows, then throw away 7,780" into "throw away 7,780 first, then join 2,220". Filter early. Join less. Figure 1 drew the slide. The price ladder below pays for it.' },
    { kind: 'equation', latex: '\\sigma_{amount>200}(fee \\Join member) \\;\\equiv\\; \\sigma_{amount>200}(fee) \\Join member', note: 'rule iii on the spine query: the filter cites only fee’s columns, so it may move below the join. Equivalence — the answer never changes, for any data.' },
    { kind: 'callout', tone: 'warn', title: 'A rule is not a discount', text: 'Here is the trap this lesson exists to disarm. An equivalence rule is free to APPLY. But the plan it produces must still be PRICED. Sliding a filter down does not always pay. The pushed plan may pair the small input with an expensive algorithm. Then it loses to a plan the rule never touched. And an index is not a discount either: 7.2’s census showed the amount tree path costing 2,229 reads against the scan’s 79. Rules rewrite. Prices decide. Never skip the second step.' },
    { kind: 'para', text: 'With the toolbox on the table, the optimizer can now generate honest candidates for the spine query. It writes four of them — four plans the archive can actually run. Then it prices each one with the 7.1/7.2 formulas. Watch every price land. Nothing below is hand-waved. Each sum is recomputed by the engine.' },
    { kind: 'heading', text: 'Four Plans, Four Prices' },
    { kind: 'para', text: 'Plan **P0** is the naive one — the algebra read literally. Join first. Filter later. Print names at the top. Which join algorithm? The pool-aware block nested loop from 7.2, fee leading: read fee in 62-page chunks, and hold all of member in the pool. The price was already computed: $79 + \\lceil 79/62 \\rceil \\times 4 = 79 + 2 \\times 4 = 87$ page reads.' },
    { kind: 'para', text: 'Now the storage question. What happens to the join’s 10,000 output rows while the filter waits above them? Think of moving house. Every box goes out to the garden, then all the way back in. If the plan MATERIALIZES the intermediate — writes it to disk, reads it back — the tax from 7.1 applies. The derivation walks it, page by page.' },
    { kind: 'derivation', title: 'Pricing plan P0 end to end', statement: 'The join-first plan must move its 10,000-row intermediate through the disk before the filter and projection above it can run. Every term below is a census number.', steps: [
      { label: 'Price the join', formula: '79 + \\lceil 79/62 \\rceil \\times 4 = 79 + 2 \\times 4 = 87', explanation: 'The pool-aware block nested loop with fee as outer: scan fee’s 79 pages, then 2 chunks × member’s 4 pages. This is 7.2’s winner, kept honest.' },
      { label: 'Weigh the intermediate', formula: '\\lceil 10{,}000 \\times 32 / 4072 \\rceil = \\lceil 78.59 \\rceil = 79 \\text{ pages}', explanation: 'The join emits 10,000 rows. The census prices the intermediate at the fee record’s 32-byte width. Ceilings only — partial rows buy whole pages, as 6.1 taught.' },
      { label: 'Charge the tax', formula: '79 + 79 = 158', explanation: 'Write the intermediate (79), read it back (79). That is 7.1’s materialization tax, unchanged.' },
      { label: 'Add the bill', formula: '87 + 158 = 245', explanation: 'Join cost plus tax. Plan P0, priced in page reads.' },
    ], result: '$P0 = 87 + 158 = 245$ I/Os — join first, materialized' },
    { kind: 'para', text: 'One change erases most of that bill. Pass the plates hand to hand, and nobody sets them on the table first. That is **pipelining**. If the filter consumes each join row the instant the join produces it, tuples flow up the tree like water in a pipe — never parked on disk. The tax is 0. The same tree now costs 87 reads. Remember that trick; P3 will buy it back another way. But note what pipelining does NOT do. It does not stop the join from reading all 10,000 fee rows in the first place. The waste is still being joined. A smarter arrangement would never join it at all.' },
    { kind: 'para', text: 'Plan **P1** applies rule iii. The selection rides the fee scan. All 79 fee pages still get read — the qualifying rows live sprinkled through every page, about 28 survivors per page. But only 2,220 rows come OUT of the scan. Then the join runs pipelined, tuple-wise from 7.2, and probes member for each survivor: $79 + 2{,}220 \\times 4 = 8{,}959$ reads. Now compare it fairly with its own unpushed twin, the tuple-wise plan from 7.2 at $79 + 10{,}000 \\times 4 = 40{,}079$: the pushdown saved 31,120 probes — a $4.47\\times$ win. The rule worked. Against its own baseline.' },
    { kind: 'para', text: 'But look up the ladder, not sideways. 8,959 is far WORSE than plain pipelined P0 at 87. Pushdown shrank the row count. The tuple-wise algorithm threw away the pool. The rule was never at fault — the join algorithm was. This is the warn-callout’s warning, now with numbers: a rule is not a discount. Every rewrite must land in a plan whose ALGORITHM is also chosen well.' },
    { kind: 'para', text: 'Plan **P2** is the ch.6 temptation, now wearing an optimizer’s hat: filter fee through a B+ tree on amount instead of a scan. The census prices the walk. Descend: 2 reads. Then $\\lceil 2{,}220/339 \\rceil = 7$ leaves of range entries — 9 index reads in all. But the tree on amount is unclustered. The 2,220 matching rows live scattered across fee’s 79 pages, and the plan must fetch each one — 2,220 more reads. Total: $9 + 2{,}220 = 2{,}229$.' },
    { kind: 'para', text: 'The optimizer does what ch.6’s librarian should have done. It PRICES the tree path. It sees 2,229 against the scan’s 79 — twenty-eight times worse, 17,832 ms against 11.24 ms in wall clock — and throws P2 away. The trap from chapter 6 is now a built-in instinct. An index is not automatically faster. The pricing is how the machine knows. Plan P2 never reaches the ladder as a candidate. It reaches it as a rejected line.' },
    { kind: 'para', text: 'Plan **P3** applies rule v, projection pushdown. The answer needs only three columns: the 4-byte mid to drive the join, the 4-byte amount for the filter, and the 16-byte name to print. Carry just those, and the intermediate’s row shrinks to 24 bytes: $4 + 16 + 4 = 24$. Lighter school bags fit more of them in the same locker. The page arithmetic follows: $\\lfloor 4072/24 \\rfloor = 169$ rows per page, so the 10,000-row intermediate now parks in $\\lceil 10{,}000/169 \\rceil = 60$ pages, and the tax falls from 158 to $2 \\times 60 = 120$ I/Os. Total: $87 + 120 = 207$.' },
    { kind: 'figure', caption: 'The price ladder for the spine query. The pipelined floor sits at 87 reads. Among the materialized plans, P3’s projection pushdown wins at 207. P0’s materialization tax lifts it to 245. The rejected tree path prices 2,229. And the pushed-but-tuple-wise P1 shows what an unpriced algorithm choice costs: 8,959.', svg: db7CFig3() },
    { kind: 'table', caption: 'The four priced plans of the spine query. Every number is recomputed by the engine.', head: ['plan', 'rule it applies', 'algorithm and access path', 'price (reads)', 'verdict'], rows: [
      ['P0 join-first', 'none — the algebra as written', 'block nested loop (fee outer), materialized', '245', 'the tax is the story'],
      ['P0 pipelined', 'none, plus pipelining', 'block nested loop, tuples stream up', '87', 'the pipelined floor'],
      ['P1 pushdown', 'iii — selection pushdown', 'filtered fee scan + tuple-wise probes', '8,959', 'right rule, wrong algorithm'],
      ['P2 tree path', 'iii, via the amount B+ tree', '9 index reads + 2,220 scattered fetches', '2,229', 'priced and REJECTED'],
      ['P3 projection pushdown', 'v — projection pushdown', 'block nested loop, 24-B rows materialized', '207', 'best materialized plan'],
    ] },
    { kind: 'para', text: 'Read Figure 3’s ladder as a lesson, not a scoreboard. 87 is the floor — pipelining erasing the tax. 207 is the best fully materialized plan. The 38-read gap from 245 is exactly the projection pushdown’s tax cut. 8,959 teaches that rules need good algorithms underneath them. 2,229 teaches that indexes need pricing on top of them. Four plans, four different morals, all from one small query.' },
    { kind: 'heading', text: 'Pushdown Saves Rows; Paths Save Pages' },
    { kind: 'para', text: 'One more variant — and it will sharpen the sharpest idea in this lesson. The counter now asks a different question: **the names of the members who live in Pune**. In algebra: $\\pi_{mname}(\\sigma_{mcity=Pune}(member))$. No join at all this time. Just one filter on the little member table. Pushdown obviously applies: the filter cites member’s own column, so it slides onto the table. The question is what it slides ONTO. The 4-page scan, or the mcity B+ tree?' },
    { kind: 'para', text: 'Price the tree first. The archive’s mcity index carries 20-byte entries, so one leaf holds $\\lfloor 4072/20 \\rfloor = 203$ entries, and the roster’s 400 rows fill $\\lceil 400/203 \\rceil = 2$ leaves. Pune’s 120 entries fit on one leaf. Walking the tree costs 2 reads to descend, plus 1 more to sweep the leaf where Pune lives — 3 index reads. Then the truth about scattered rows: the 120 Pune members live across member’s 4 pages, one fetch each. That is $3 + 120 = 123$ reads in total.' },
    { kind: 'example', title: 'Price the Pune tree against the scan — and keep the scan', steps: [
      'Sol. Set up: two candidate access paths for the same tiny filter. Price both.',
      'Take the tree path: descend 2 reads. Pune’s 120 entries sit on 1 of the 2 leaves, so 1 more. Then 120 row fetches, because the index is unclustered. Sum: $2 + 1 + 120 = 123$ reads.',
      'Now, the scan: member is 400 rows on 4 pages — the whole table in one sweep. Price: 4 reads.',
      'Check the selectivity anyway, for the record: 120 of 400 members live in Pune — $120/400 = 0.3$ of the roster.',
      'So, the optimizer compares 123 against 4 and keeps the 4-page scan. The tree loses by thirty times.',
      'Hence the moral: pushdown cut the ROWS to 120, but no PAGES. The access path still had to touch the data row by row. On a 4-page table, reading all of it is the cheapest plan there is.',
    ], answer: 'tree path 123 reads vs scan 4 reads — the optimizer keeps the scan' },
    { kind: 'para', text: 'Put the two pushdown stories side by side and the rule of thumb writes itself. On fee, pushdown cut rows from 10,000 to 2,220. But every page still held survivors, so the scan price never moved: 79. On member, pushdown cut rows to 120, and the tree path COULD skip pages in the index. But the fetches it bought back cost more than the 4-page scan saves. **Selection pushdown always cuts rows. It cuts pages only when an access path can skip pages — and then only if the pages it skips outweigh the fetches it adds.** That whole sentence is the optimizer’s decision. Only the pricing makes it.' },
    { kind: 'callout', tone: 'warn', title: 'Small tables eat indexes', text: 'The member table is 4 pages. Any B+ tree on it is at most as tall as its own overhead: 2 reads to descend, then the fetches. When the whole table fits in a handful of pages, the scan is already the best way in. The optimizer knows it. The Pune pricing is exactly this comparison, made in reads. On GATE papers the tell is table size. If the table fits in one or two pages, answer "scan" before you answer "index". Save the index enthusiasm for the 1,575-page federation archive.' },
    { kind: 'heading', text: 'The Optimizer’s Recipe' },
    { kind: 'para', text: 'Stand back and watch what the machine actually did. You now own every piece of it. First it **enumerated** — wrote down candidate plans: the literal tree, the pushed trees, the flipped join orders, the tree-path variant. It never wrote all of them. Twelve here, billions in real work. It wrote the ones its search believed promising. Then it **priced** each candidate with the only two formula families this chapter owns: the operator census of 7.1 and the join algorithms of 7.2. Then it **picked** the minimum. Enumerate. Price. Pick. Three verbs, one optimizer.' },
    { kind: 'para', text: 'Even the join order inside P0 is negotiable, and the pricing settles it. Fee leading costs $79 + \\lceil 79/62 \\rceil \\times 4 = 87$. Member leading costs $4 + \\lceil 4/62 \\rceil \\times 79 = 83$ — member’s 4 pages fit in one 62-page chunk, the outer-fits special case worth $M + N$. Same answer, 4 reads cheaper, so the optimizer flips the order and member leads. Small numbers here. At the federation’s scale the same flip was worth hundreds of reads.' },
    { kind: 'para', text: 'How does the search avoid the seventeen-billion trap? Build the tall tower from your best small towers. The search builds plans **bottom-up** the same way: price every one-table plan, then every two-table join built from the already-priced winners, then three-table joins from those. A five-table join is priced from the best four-table pieces. Never from scratch. This is **dynamic programming** — big answers built from the best little answers. It trusts one assumption: the best big plan is built from the best small plans. It can rarely be fooled. And with the statistics of the next section feeding the prices, it is right enough to run the world’s databases.' },
    { kind: 'callout', tone: 'historical', title: 'Selinger, 1979: the paper that taught machines to shop', text: 'In 1979, Patricia Selinger and her colleagues at IBM’s San Jose laboratory published "Access Path Selection in a Relational Database Management System". Those were the design notes of **System R** — the research prototype that turned relational databases from demos into products. The paper’s idea is this lesson in miniature. Treat query optimization as a SEARCH over plans. Price each plan from table statistics and access-path formulas. Choose the best bottom-up, by dynamic programming over join orders. Selinger’s team also named the estimate machinery: selectivities stored with the data, consulted before any plan is priced. Every optimizer you will ever meet — from commercial engines to the one imagined in this chapter — is Selinger’s shopping list with forty years of upgrades.' },
    { kind: 'heading', text: 'The Statistics That Feed the Prices' },
    { kind: 'para', text: 'Notice something quiet but enormous in the ladder. Several prices DEPEND on how many rows survive. P1’s 8,959 needs "2,220 survivors". P2’s rejection needs "2,220 fetches". The join-order prices need "10,000 output rows". Where does the optimizer get those numbers BEFORE running anything? You would not open every cookie tin to count the cookies. You read the labels on the tins. The DBMS does the same. It keeps **statistics** — small summaries stored beside the data. The archive’s summary for amount is a **histogram**: 27 bars, one per value 0, 10, 20 up to 260, each bar holding 370 slips — except the 0 bar, which holds 380.' },
    { kind: 'para', text: 'A histogram is a friendly thing. The data’s values get sorted into buckets. One count sits in each bucket. No rows are stored at all — just the counts. The archive’s version is nearly the simplest histogram there is: one bar per value, because the club’s slips land on multiples of 10 from 0 to 260. Figure 4 draws all 27 bars. Six of them sit above the 200 line. Those six are about to price this lesson’s biggest plans.' },
    { kind: 'figure', caption: 'The archive’s amount histogram: 27 bars of 370 slips each, with 380 at zero — one bar per multiple of 10 from 0 to 260. The filter amount > 200 shades exactly 6 bars. That is the estimate 6 × 370 = 2,220 slips, a selectivity of 0.222, read before any plan is run.', svg: db7CFig4() },
    { kind: 'para', text: 'The selection estimate is now almost embarrassing in its simplicity. "Amount > 200" shades the bars at 210, 220, 230, 240, 250, 260 — six of them. Six bars × 370 slips = 2,220. Divide by the archive’s 10,000 rows and you have the **selectivity** — the fraction of rows the filter keeps. Here it is 0.222. No rows were read. No plans were run. The optimizer counted BARS.' },
    { kind: 'derivation', title: 'The estimate laws, on the archive’s own statistics', statement: 'Two small laws turn statistics into row counts. For a selection, the kept fraction times the table size. For a join on column a, divide the product of the sizes by the more selective column’s distinct-count.', steps: [
      { label: 'Estimate the selection', formula: '0.222 \\times 10{,}000 = 2{,}220', explanation: 'The histogram shades 6 of 27 bars; each bar holds 370 slips. The estimate equals the truth here, because the census really is 370 per bar.' },
      { label: 'Read the column census', formula: 'V(fee, mid) = 400, \\quad V(member, mid) = 400', explanation: 'V counts distinct values. Every member holds slips, so fee’s mid spans all 400 members — and member has 400 rows of course.' },
      { label: 'Apply the join law', formula: '\\frac{T(fee) \\times T(member)}{\\max(V(fee, mid), V(member, mid))} = \\frac{10{,}000 \\times 400}{400} = 10{,}000', explanation: 'Divide by the LARGER distinct-count — the more selective column wins the division. One number in, one estimate out.' },
      { label: 'Grade the estimate', formula: '10{,}000 \\text{ predicted vs } 10{,}000 \\text{ true}', explanation: 'Exact — because every member holds exactly 25 slips. The census is uniform. The law is uniform. The two agree perfectly.' },
    ], result: '$T(\\sigma) = 2{,}220$ and $T(fee \\Join member) = 10{,}000$ — the estimates that priced the ladder' },
    { kind: 'para', text: 'And honesty demands the last word. That perfection was LUCK — good luck, built into the archive. The join law divides by a distinct-count and assumes the values pair up evenly. Here they truly do: every member holds exactly 25 slips, so 400 × 25 = 10,000 exactly. Real data is not so polite. The city census itself is lopsided — Pune 120, Mumbai 80, a quiet 1.5-to-1 skew. And the amount histogram carries its 380-bar at zero. When data skews, uniform formulas lie. That is precisely why histograms exist: count bars, not averages, and the estimate survives the skew.' },
    { kind: 'para', text: 'One last honesty about prices themselves. The optimizer’s numbers are ESTIMATES of page reads. CPU time, luck, and the buffer pool’s goodwill are all rounded away. That is fine, and here is why. The optimizer does not need the true price. It needs the RANKING. 87 against 8,959 is not a close call — a 100-fold estimation error cannot flip it. Estimates steer. The census arithmetic decides. The ranking holds.' },
    { kind: 'heading', text: 'The Honest Close' },
    { kind: 'para', text: 'The chapter’s arc closes where the counter’s questions live. The DBMS answers fast because it answers by PLAN. Rules rewrite the question into cheaper shapes. Statistics guess the sizes. Formulas price the candidates. The minimum wins. Nothing in that sentence is magic. Every piece is small. The ladder you priced — 87, 207, 245, 2,229, 8,959 — is five arithmetic exercises wearing a trench coat.' },
    { kind: 'para', text: 'And the exam asks this lesson in exactly three voices. "What does this plan cost?" — walk the census: 87 plus the tax, or 79 plus the fetches. "Which rewrite applies here, and what does it buy?" — name the rule, then PRICE what it buys. "How many join orders are there for n tables?" — n! left-deep, n! × Catalan(n−1) in all. Three questions. Three sections of this lesson. All answered by the same small census. The exercises below run each voice at exam depth.' },
    { kind: 'callout', tone: 'exam', title: 'The lesson’s exam surface', text: 'GATE CSE loves this material. It turns three formulas into five-mark decisions. Given two or four plan costs? Pick the minimum and SAY why — the census answers. Given an algebra tree? Name the equivalence rule that rewrites it and the cost effect — the pushdowns answer. Given n relations? Count left-deep orders or full trees — the factorial and Catalan answers. UGC-NET and university papers ask the same three in gentler words. One habit to carry into every such question: never compare a pushed plan with an unpriced algorithm under it. Price the whole plan, then compare.' },
    { kind: 'para', text: 'So the club’s counter keeps asking, and the machine keeps answering. But now you know what happens in the quiet half-second before the first page moves. A small search over priced plans, run on statistics, won by arithmetic. The counter never sees it. You will never un-see it. That is the optimizer’s transformation rules, whole.' },
    { kind: 'formula', name: 'Selection estimate', latex: 'T(\\sigma_c(R)) = \\mathrm{sel}(c) \\cdot T(R)', note: 'sel(c) comes from the histogram: shaded bars over all bars. Here 0.222 × 10,000 = 2,220' },
    { kind: 'formula', name: 'Join size estimate', latex: 'T(R \\Join S) = \\frac{T(R) \\cdot T(S)}{\\max(V(R,a),\\, V(S,a))}', note: 'divide by the larger distinct-count on the join column; exact here at 10,000 × 400 / 400' },
    { kind: 'formula', name: 'Materialization tax', latex: '2 \\cdot \\left\\lceil \\frac{T \\cdot w}{U} \\right\\rceil', note: 'write + read a T-row intermediate of width w bytes: 158 I/Os at 32 B; 120 at the projected 24 B' },
    { kind: 'formula', name: 'Pool block nested loop', latex: 'B_o + \\left\\lceil \\frac{B_o}{M-2} \\right\\rceil \\times B_i', note: 'the 87 and 83 of the join-order question; the outer-fits case M + N = 83' },
    { kind: 'formula', name: 'Plan space size', latex: 'n! \\cdot C_{n-1}', note: 'left-deep orders times Catalan shapes: 6 × 2 = 12 trees at three tables, 17,643,225,600 at ten' },
    { kind: 'terms', items: [
      { term: 'query plan', def: 'the exact recipe the DBMS runs — join order, algorithm per operator, access path per input. One candidate among many equivalent recipes.' },
      { term: 'equivalence rules', def: 'the legal rewrites of relational algebra — cascade, commute, pushdowns, join re-ordering. They change a plan’s shape without ever changing its answer.' },
      { term: 'selection pushdown', def: 'sliding a filter below a join, onto the table whose columns it cites. 10,000 rows to join becomes 2,220 — the workhorse of rule iii.' },
      { term: 'projection pushdown', def: 'carrying only the columns the answer needs, plus the join keys. Intermediates narrow: the 32-B row becomes 24 B and the tax drops 158 to 120 I/Os.' },
      { term: 'materialization tax', def: 'the write-then-read price of parking an intermediate on disk — 2 × 79 = 158 I/Os here. Pipelining erases it by consuming tuples as they stream.' },
      { term: 'cost-based optimization', def: 'Selinger’s recipe. Enumerate a pruned set of plans. Price each with the operator and join cost formulas. Keep the minimum.' },
      { term: 'selectivity estimate', def: 'the predicted fraction of rows a filter keeps — 0.222 for amount > 200, 0.3 for Pune — read from statistics before any plan runs.' },
    ] },
    { kind: 'quiz', items: [
      {
        q: 'The optimizer wants to shrink the spine query’s join before pricing anything else. Which rewrite comes first, and why that one?',
        options: [
          'Selection pushdown — the filter cites only fee’s columns, so rule iii slides it onto the fee scan. The join meets 2,220 rows instead of 10,000',
          'Projection pushdown, because removing the ftitle and paid-on columns makes the fee scan itself cheaper to run',
          'Flipping the join to member leading, because the 83-read order beats the 87-read order on every query',
          'Building a B+ tree on amount so the filter can jump straight to the qualifying rows',
          'Materializing the join output first, so the filter above it reads a tidy sorted file',
        ],
        answer: 0,
        explain: 'Rule iii applies whenever the condition names one input’s own columns. It attacks the join’s biggest input first — the row count. Option 2 narrows the ROWS’ WIDTH (that is P3’s 24-byte move, worth 38 I/Os). It does not narrow the count reaching the join. Option 3 is a real but small win (4 reads); it does not shrink the join input. Option 4 is P2, priced at 2,229 and rejected because the tree is unclustered. Option 5 is the naive P0, whose 158-I/O tax the ladder exists to beat.',
      },
      {
        q: 'A query joins fee, member and film. How large is the plan space the optimizer must search smartly rather than exhaustively?',
        options: [
          '3 plans — one per choice of the first table, since the rest is forced',
          '6 plans — the left-deep orders are the whole space',
          '9 plans — three orders times three algorithms',
          '6 left-deep orders and 12 join trees in all — 3! orders times the 2 Catalan(2) parenthesis shapes',
          '12 left-deep orders and 6 trees, because associativity doubles the orders',
        ],
        answer: 3,
        explain: 'Left-deep plans are permutations: 3 × 2 × 1 = 6. Full trees multiply by the ways to parenthesize two joins over three leaves — Catalan(2) = 2 — giving 12. Option 1 forgets that the second and third positions are still choices. Option 2 ignores the nested (fee ⋈ (member ⋈ film)) shape. Option 3 invents a 3× product that counts nothing. Option 5 swaps the two factors and miscounts both — orders are 6, not 12, and trees are 12, not 6.',
      },
      {
        q: 'The amount B+ tree path for σ_amount>200(fee) prices at 2,229 reads against the scan’s 79. What single fact makes the tree path so expensive?',
        options: [
          'The tree’s height — descending two levels costs two arm movements per query',
          'The seven leaves the range scan must sweep for the qualifying entries',
          'The 2,220 scattered record fetches — the tree on amount is unclustered. Each qualifying slip costs one more page read of its own',
          'The buffer pool evicting the index pages before the fetches can use them',
          'The histogram being skewed, so the estimate 2,220 is wrong and the true count is larger',
        ],
        answer: 2,
        explain: '9 index reads (2 to descend plus 7 leaves) are nothing. The 2,220 fetches are everything. Rows qualifying on amount live scattered across all 79 pages, because fee is clustered on slip, not on amount. Option 1 prices 2 reads of a 2,229-read bill. Option 2 prices 7 more. Option 3 is the real cost. Option 4 invents pool behaviour the census never charges. Option 5 is false here — the histogram is exact at 2,220, which is precisely what makes the fetch bill so damning.',
      },
      {
        q: 'For the Pune question on member, the tree path prices at 2 + 1 + 120 = 123 reads while the whole-table scan prices at 4. What does the optimizer do, and on what principle?',
        options: [
          'Takes the tree path, because a selectivity of 0.3 is low enough for an index to pay',
          'Takes the tree path, because an index is always at least as fast as a scan',
          'Builds a hash index on mcity first, then answers through it',
          'Takes the scan but only because the mcity tree happens to be missing today',
          'Keeps the 4-page scan — pushdown cut the ROWS to 120, but pages only fall when an access path can skip them. On a 4-page table, the sweep is the cheapest path',
        ],
        answer: 4,
        explain: 'The lesson’s sharpest rule: pushdown always cuts rows. It cuts PAGES only when the access path beneath it skips pages, without adding fetches that outweigh the saving. Here 120 unclustered fetches plus 3 index reads lose to 4 pages. Option 1 misreads 0.3 as "selective" when a third of the table qualifies. Option 2 is the ch.6 trap the pricing exists to catch. Option 3 invents a structure and a cost nobody priced. Option 4 blames absence of an index, when the index was priced and lost honestly.',
      },
      {
        q: 'fee ⋈ member runs on mid. The statistics say T(fee) = 10,000, T(member) = 400, and 400 distinct mids on both sides. What does the join estimate law predict, and when is it exact?',
        options: [
          '10,000 × 400 / 400 = 10,000 — exact here, because every member holds exactly 25 slips and the census is uniform',
          '10,000 × 400 / 25 = 160,000 — dividing by the slips-per-member gives the true outer size',
          '400 — the estimate should just return the smaller table’s size',
          '2,220 — the same selectivity law as the amount filter applies unchanged',
          '4,000,000 — the product of the sizes, since joins always multiply the inputs',
        ],
        answer: 0,
        explain: 'The law divides the product of table sizes by the LARGER distinct-count on the join column: 10,000 × 400 / 400 = 10,000. That matches the true output exactly, because each of the 400 members holds exactly 25 of the 10,000 slips. Option 2 divides by the wrong statistic. Option 3 confuses the estimate with an input size. Option 4 reuses the selection estimate where a join law belongs. Option 5 forgets the division entirely — it is the size of a cross product, not of an equijoin on mid.',
      },
    ] },
    {
      kind: 'exercises', sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Write the counter’s question — "the name of every member whose season fees exceed 200" — in relational algebra, and say what each symbol does.',
              solution: [
                'Sol. Set up: translate the sentence inside-out, like unpacking a bag one layer at a time.',
                'Take the data first: the fees live in fee and the names live in member. So the inside is the join $fee \\Join member$.',
                'Now, the filter "exceed 200" touches the amount column: it becomes $\\sigma_{amount>200}$ wrapped around the join.',
                'So, the printing step keeps one column only: $\\pi_{mname}$ wraps everything.',
                'Hence the full expression: $\\pi_{mname}(\\sigma_{amount>200}(fee \\Join member))$ — π keeps columns, σ keeps rows, ⋈ pairs the tables.',
              ],
              answer: 'π_mname(σ_amount>200(fee ⋈ member)) — projection keeps the name, selection keeps the big fees, join pairs the tables',
            },
            {
              q: 'Count the left-deep join orders for two tables and for three tables, and write out the three-table orders.',
              solution: [
                'Sol. Set up: a left-deep order is the table names in a row, read left to right.',
                'Take two tables: $2 \\times 1 = 2$ orders — fee first or member first.',
                'Take three: $3 \\times 2 \\times 1 = 3! = 6$ orders.',
                'Now, write the six: fee-member-film, fee-film-member, member-fee-film, member-film-fee, film-fee-member, film-member-fee.',
                'Hence 2 orders for two tables and 6 for three. These are the counts the optimizer searches before pricing.',
              ],
              answer: '2 orders for 2 tables; 3! = 6 left-deep orders for 3 tables',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Rewrite $\\sigma_{amount>200 \\wedge slip<5000}(fee)$ with the cascade rule and the commute rule, naming each move.',
              solution: [
                'Sol. Set up: the filter carries two conditions joined by AND, so rule i (the cascade) applies first.',
                'Take the cascade: $\\sigma_{amount>200 \\wedge slip<5000}(fee) = \\sigma_{amount>200}(\\sigma_{slip<5000}(fee))$ — one sieve becomes two.',
                'Now, rule ii says selections commute, so the order of the two sieves is free: $\\sigma_{slip<5000}(\\sigma_{amount>200}(fee))$ is the same expression. Like sieving flour through two nets — either net first.',
                'So, both shapes return identical rows for any fee table. The choice between them is a pricing matter, not a correctness one.',
                'Hence the rewritten tree: two small filters instead of one wide one, either order. Ready for the optimizer to price.',
              ],
              answer: 'σ_amount>200(σ_slip<5000(fee)) = σ_slip<5000(σ_amount>200(fee)) — cascade, then commute',
            },
            {
              q: 'The query $\\pi_{mname}(\\sigma_{amount>200}(fee \\Join member) \\Join \\sigma_{mcity=Pune}(member))$ has two selections. Push each one as low as it can go, name the rules you used, and draw the resulting tree.',
              solution: [
                'Sol. Set up: a selection may slide below a join exactly when it cites only that side’s own columns — rule iii and its split form, rule iv.',
                'Take the amount filter: it cites amount, a fee column, so it slides onto the fee scan — rule iii.',
                'Take the Pune filter: it cites mcity, a member column, so it slides onto the member side — the same rule from the other side.',
                'Now, the tree stands as: $\\pi_{mname}$ over the join, the join over $\\sigma_{amount>200}(fee)$ and $\\sigma_{mcity=Pune}(member)$.',
                'So, the join meets 2,220 filtered fee rows and 120 filtered member rows instead of 10,000 and 400.',
                'Hence the pushed tree below — same answer, smaller join, the optimizer’s favourite shape.',
              ],
              answer: 'both selections slide to their own scans (rules iii/iv); the join reads 2,220 fee rows and 120 member rows',
              figures: [{ caption: 'The pushed plan tree: one selection sits on each table it names. The join above meets only the survivors — 2,220 fee rows against 120 Pune members.', svg: db7CS1() }],
            },
            {
              q: 'The join emits 10,000 rows at the fee record’s 32-byte width. Compute the pages the intermediate occupies and the materialization tax in I/Os. What does pipelining charge instead?',
              solution: [
                'Sol. Set up: the tax is write plus read, and pages come from the ceiling division — 6.1’s page discipline.',
                'Take the bytes: $10{,}000 \\times 32 = 320{,}000$ bytes against the usable 4,072.',
                'Now, divide: $\\lceil 320000/4072 \\rceil = \\lceil 78.59 \\rceil = 79$ pages.',
                'So, the tax is $79 + 79 = 158$ I/Os — write the intermediate, read it back.',
                'Hence pipelining charges 0. Tuples stream from the join to the filter as they are born, and no page is ever parked.',
              ],
              answer: '79 pages; the tax is 158 I/Os; pipelining pays 0',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'exam-style (GATE CSE pattern): Plan A joins fee and member with the pool-aware block nested loop (fee leading) and materializes its 10,000-row output. Plan B runs the same join but pipelines its output to the consumer. Compute both prices in page reads.',
              solution: [
                'Sol. Set up: the join itself prices $79 + \\lceil 79/62 \\rceil \\times 4$ with fee as the outer input.',
                'Take the chunks: $\\lceil 79/62 \\rceil = 2$, so the join is $79 + 2 \\times 4 = 87$ reads.',
                'Now, Plan A must materialize: the 10,000-row intermediate at 32 B is $\\lceil 10000 \\times 32/4072 \\rceil = 79$ pages, written and read back: $79 + 79 = 158$.',
                'So, Plan A costs $87 + 158 = 245$ reads.',
                'Plan B streams: the tax is 0, so Plan B costs 87 reads.',
                'Hence 245 versus 87 — pipelining erased the entire tax. That is exactly the 7.1 lesson applied to a full plan.',
              ],
              answer: 'Plan A 245 reads; Plan B 87 reads',
            },
            {
              q: 'exam-style (GATE CSE pattern): With σ_amount>200 pushed onto the fee scan, 2,220 rows survive and the join runs tuple-wise against member (4 pages). Price the plan, compare it with the unpushed tuple-wise plan at 79 + 10,000 × 4, and state the saving.',
              solution: [
                'Sol. Set up: tuple-wise pricing from 7.2 — scan the outer once, probe the inner once per surviving row.',
                'Take the pushed plan: $79 + 2{,}220 \\times 4 = 79 + 8{,}880 = 8{,}959$ reads.',
                'Now, the unpushed twin: $79 + 10{,}000 \\times 4 = 40{,}079$ reads.',
                'So, the pushdown saved $40{,}079 - 8{,}959 = 31{,}120$ probes — a $4.47 \\times$ win against its own baseline.',
                'Check the honesty too: 8,959 is still far above the pipelined block-loop plan at 87. Tuple-wise threw away the pool.',
                'Hence the rule worked and the algorithm did not — price the whole plan, never one rule in isolation.',
              ],
              answer: '8,959 reads vs 40,079 unpushed — 31,120 probes saved, a 4.47× improvement over its own baseline',
            },
            {
              q: 'The Pune filter σ_mcity=Pune(member) can run through the mcity B+ tree (20-byte entries) or a scan of member’s 4 pages. Price both and say which the optimizer keeps, and why the pushdown alone did not win it.',
              solution: [
                'Sol. Set up: the index carries 20-byte entries, so a leaf holds $\\lfloor 4072/20 \\rfloor = 203$ of them.',
                'Take the tree: the roster’s 400 rows fill $\\lceil 400/203 \\rceil = 2$ leaves, and Pune’s 120 entries sit on 1 of them.',
                'Now, the walk: 2 reads to descend, 1 more for Pune’s leaf, then 120 scattered row fetches — $2 + 1 + 120 = 123$ reads.',
                'So, the scan: member is 400 rows on 4 pages — the sweep costs 4 reads.',
                'Check the selectivity for the record: $120/400 = 0.3$ of the roster — pushdown did cut the rows to 120.',
                'Hence the optimizer keeps the 4-page scan. The tree’s 123 reads buy page-skips in the index but pay one fetch per row. On a 4-page table, reading everything is cheapest.',
              ],
              answer: 'tree path 123 reads vs scan 4 reads — the optimizer keeps the scan',
              figures: [{ caption: 'The Pune pricing side by side: four member pages against a descent of 2, one leaf, and 120 fetches. Pushdown cut the rows to 120. The pages never fell.', svg: db7CS2() }],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'exam-style (GATE CSE pattern): Four plans for the spine query price at 245, 8,959, 2,229 and 207 reads, with a pipelined variant at 87. Rank them, name the cheapest materialized plan, and identify the single rewrite that took 245 down to 207 with its exact saving.',
              solution: [
                'Sol. Set up: rank the five prices in page reads before naming anything.',
                'Take the order: $87 < 207 < 245 < 2{,}229 < 8{,}959$.',
                'Now, the cheapest MATERIALIZED plan is 207 — projection pushdown (rule v). The intermediate’s row shrinks to 24 bytes.',
                'Check the arithmetic: $\\lfloor 4072/24 \\rfloor = 169$ rows per page, so 10,000 rows park in $\\lceil 10000/169 \\rceil = 60$ pages, and the tax is $2 \\times 60 = 120$ I/Os.',
                'So, the saving is $158 - 120 = 38$ I/Os — the tax cut is the plan cut, and $87 + 120 = 207$.',
                'Hence: 87 pipelined is the floor. P3 at 207 is the best materialized plan. And the 38-I/O move was projection pushdown.',
              ],
              answer: '87 < 207 < 245 < 2,229 < 8,959; cheapest materialized = P3 at 207 via projection pushdown, saving 38 I/Os (tax 158 → 120)',
            },
            {
              q: 'exam-style (GATE CSE pattern): A B+ tree on amount (unclustered) offers the range σ_amount>200(fee). The tree holds 339 entries per leaf. Compute the full price of the tree path, compare it with the 79-read scan in reads and in wall-clock milliseconds, and state the optimizer’s verdict.',
              solution: [
                'Sol. Set up: the histogram predicts $6 \\times 370 = 2{,}220$ qualifying rows before anything runs.',
                'Take the index work: 2 reads to descend, plus $\\lceil 2220/339 \\rceil = 7$ leaves of range entries — 9 index reads.',
                'Now, the fetches: the tree on amount is unclustered, so the 2,220 matching rows live scattered and each costs one fetch — $9 + 2{,}220 = 2{,}229$ reads.',
                'So, against the scan: $2{,}229 / 79 = 28.2 \\times$ worse in reads.',
                'In time: all-random fetches give $2{,}229 \\times 8 = 17{,}832$ ms, against the sweep’s $8 + 79 \\times 0.041 = 11.24$ ms — about $1{,}586 \\times$ worse.',
                'Hence the verdict: PRICED and REJECTED. The index loses to the scan. The optimizer’s pricing is what catches the ch.6 trap automatically.',
              ],
              answer: '2 + 7 = 9 index reads + 2,220 fetches = 2,229 reads (17,832 ms) — rejected; the 79-read scan wins',
            },
            {
              q: 'exam-style (UGC-NET pattern): Using the archive’s statistics — T(fee) = 10,000, T(member) = 400, V(mid) = 400 on both sides, and the 27-bar amount histogram with 370 slips per bar — estimate (a) the size of fee ⋈ member on mid and (b) the rows kept by σ_amount>200(fee). Give both selectivities.',
              solution: [
                'Sol. Set up: two estimate laws. Join sizes divide by the larger distinct-count. Selections multiply the kept fraction.',
                'Take the join: $\\frac{10{,}000 \\times 400}{\\max(400, 400)} = \\frac{10{,}000 \\times 400}{400} = 10{,}000$ rows.',
                'Now, grade it: the true output is exactly 10,000 — every member holds exactly 25 slips, so the law is exact on this census.',
                'Take the selection: the filter shades 6 bars of 370 — $6 \\times 370 = 2{,}220$ rows.',
                'So, the selectivities: the join keeps everything on mid ($10{,}000$ of $10{,}000$ fee rows), and the selection keeps $2{,}220/10{,}000 = 0.222$.',
                'Hence both estimates are exact here — the histogram and the uniform pairing make the statistics tell the truth.',
              ],
              answer: 'join estimate 10,000 × 400 / 400 = 10,000 (exact); selection estimate 6 × 370 = 2,220, selectivity 0.222',
              figures: [{ caption: 'Both selectivities as bars: 0.222 of the fee archive survives the amount filter. And 0.3 of the member roster lives in Pune. Both counted from the census, not from a scan.', svg: db7CS3() }],
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Explain the optimizer’s three-move recipe — enumerate, price, pick — and why the plan-space counts (12 trees at three tables, 1,680 at five) force the search to be smart. Name the classical technique that prunes the space.',
              solution: [
                'Sol. Set up: enumerate means list CANDIDATE plans — pruned, never exhaustive.',
                'Take the counts: 3 tables give $6 \\times 2 = 12$ join trees; 5 tables give $120 \\times 14 = 1{,}680$; 10 tables give 17,643,225,600.',
                'Now, pricing: each candidate is costed with the 7.1 operator census and the 7.2 join algorithms — page reads only.',
                'So, picking: keep the minimum. But pricing 17.6 billion plans is impossible, so the search prunes.',
                'Take the technique: bottom-up DYNAMIC PROGRAMMING — price all one-table plans, build two-table joins only from the priced winners, and let bad branches die early.',
                'Hence Selinger’s 1979 System R design: a small, priced search beats a huge, unpriced truth.',
              ],
              answer: 'enumerate (pruned) → price (census formulas) → pick (minimum); dynamic programming over join orders keeps the search finite',
            },
            {
              q: 'The join order inside the block nested loop is negotiable. Price fee-leading and member-leading for fee ⋈ member on mid, explain why the difference exists, and say what the optimizer does with the result.',
              solution: [
                'Sol. Set up: the pool gives $M - 2 = 62$ slots for outer chunks; the inner table wants to sit in the pool whole.',
                'Take fee leading: $79 + \\lceil 79/62 \\rceil \\times 4 = 79 + 2 \\times 4 = 87$ reads.',
                'Take member leading: $4 + \\lceil 4/62 \\rceil \\times 79 = 4 + 1 \\times 79 = 83$ reads — member’s 4 pages fit in ONE chunk.',
                'Now, name the case: when the outer fits, the price collapses to $M + N = 4 + 79 = 83$, the outer-fits special case from 7.2.',
                'So, the optimizer flips the order and member leads — 4 reads saved, for free, by pricing alone.',
                'Hence join order is not taste: it is arithmetic, and the minimum wins.',
              ],
              answer: 'fee leading 87 vs member leading 83 (the M+N outer-fits case) — the optimizer flips to member leading',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Derive the plan-space formula: a query over n relations has n! left-deep orders and n! × Catalan(n−1) join trees in all. Verify the formula at n = 2, 3 and 4, and explain what the optimizer sacrifices by searching only left-deep shapes.',
              solution: [
                'Sol. Set up: left-deep plans are permutations of the n names — $n!$ by the multiplication rule.',
                'Take the shapes: the ways to parenthesize $n - 1$ joins over $n$ leaves are the Catalan numbers $C_{n-1}$, so full trees multiply out to $n! \\times C_{n-1}$.',
                'Now, verify: $n = 2$ gives $2! \\times C_1 = 2$; $n = 3$ gives $3! \\times C_2 = 6 \\times 2 = 12$; $n = 4$ gives $4! \\times C_3 = 24 \\times 5 = 120$.',
                'So, the counts match the generated spaces: 2, 12 and 120 — the formula holds.',
                'Take the sacrifice: bushy trees (both children joins) are excluded — fee ⋈ (member ⋈ film) is not left-deep. Some cheap plans live only in the bushy space. The left-deep search never sees them.',
                'Hence the trade: $n! \\times C_{n-1}$ total plans against $n!$ searched — the price of a search that finishes. System R paid it. So does every optimizer since.',
              ],
              answer: 'n! left-deep, n! × Catalan(n−1) total — verified 2, 12, 120; left-deep-only search forfeits bushy plans to stay tractable',
            },
            {
              q: 'The ladder’s strangest fact: plan P1 (pushdown applied, tuple-wise join) prices at 8,959 — a hundred times WORSE than the unpushed pipelined plan at 87. Explain exactly where P1’s price went wrong, and describe the plan an optimizer would actually keep: which rules, which algorithm, which pipeline.',
              solution: [
                'Sol. Set up: separate what the RULE bought from what the ALGORITHM cost.',
                'Take the rule’s win: pushdown cut the join’s outer input from 10,000 rows to 2,220 — against its own tuple-wise baseline of 40,079, that is a $4.47 \\times$ saving of 31,120 probes.',
                'Now, the algorithm’s loss: tuple-wise pricing probes member’s 4 pages once PER ROW — $2{,}220 \\times 4 = 8{,}880$ reads — while the block nested loop holds member in the pool and pays 4 reads per CHUNK.',
                'So, the kept plan combines every lesson at once: selection pushdown (rule iii) AND projection pushdown (rule v) feeding a pipelined, pool-aware block nested loop — the 87-read floor with the narrow 24-byte rows.',
                'Check the moral: rules rewrite, algorithms price, pipelines erase — and only the combination is cheap. P1 shipped one rule with the wrong algorithm and lost to a plan with no rules at all.',
                'Hence the optimizer’s discipline: never credit a rewrite until the whole plan — rules, algorithm, pipeline — has been priced end to end.',
              ],
              answer: 'the tuple-wise inner probes (2,220 × 4 = 8,880) sank P1; the winning plan pushes selection AND projection into a pipelined pool-aware block loop at the 87-read floor',
            },
          ],
        },
      ],
    },
  ],
}

export { lessonDb7C }

export const chapter7: Chapter = {
  number: 7,
  slug: 'query-processing-and-optimization',
  title: 'Query Processing and Optimization',
  summary: 'The query engine\u2019s shopping trip, priced page by page: every operator gets a cost tag — scans, access paths (the phone-book halving), external merge sort at 316 I/Os (the kitchen-table exam-paper stacks), the aggregation census (the jar-of-coins tallies) and the materialization tax (the warehouse versus the conveyor belt). Then the join algorithms race on the archive join: nested loops (matching socks one by one), the pool law 87 and 83 (the crayon box in your lap), indexed joins (the lookup book), sort-merge at 399 (two sorted sticker books side by side), hash at 249 (the name-tag game). And the optimizer\u2019s transformation rules rearrange the errands — cheap ones first — with the four priced plans (245/207/8,959/2,229) showing why order matters and the estimate law keeping the guesses honest.',
  status: 'complete',
  lessons: [lessonDb7A, lessonDb7B, lessonDb7C],
}
