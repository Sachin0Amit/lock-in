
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
