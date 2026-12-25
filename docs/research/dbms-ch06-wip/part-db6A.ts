import type { Lesson } from '../../../src/data/library/types'

/* ==================================================================
 * seat A — lesson 6.1 'The Page Discipline'
 * Database Management Systems ch.6 'Storage and Indexing'
 * (EXAM-GAP LANE RUN 51; orchestrator direct-write per the RUN
 * 33/37/40/41/42 law — four consecutive empty subagent deaths for
 * this seat, the proven fallback carries the lesson whole).
 *
 * Every number below is recomputed by the seat-A engine
 * docs/research/dbms-ch06-wip/v-db6A.ts (31 checks, section G
 * enforcing the format floors) from the pinned archive census of
 * COMMON_SPEC.md: page 4096 B, header 24 B, usable 4072 B; the fee
 * record 32 B (slip 4 + mid 4 + ftitle 16 + amount 4 + paid_on 4);
 * floor(4072/32) = 127 records/page with 8 B slack; the archive of
 * 10 seasons x 1000 slips = 10,000 fee rows on 79 pages = 316.0 KiB;
 * member 36 B x 400 -> 4 pages; film 36 B x 120 -> 2 pages; hallinfo
 * 26 B x 3 -> 1 page; 86 pages = 344.0 KiB; the I/O census 8 ms
 * random vs 0.041 ms sequential transfer, scan 11.24 ms vs 632 ms
 * (56.2x); binary search ceil(log2(80)) = 7 reads (11.3x); the
 * buffer pool 64 pages: 5 passes cost 395 reads at pool 64 and 79 at
 * pool 79 (316 saved); Cara's city move = 2 I/Os.
 *
 * STUDY-NEVER-REPRODUCE: every paragraph, figure, quiz item and
 * exercise below is OUR OWN; the SKS 7e storage-chapter ground is
 * absorbed, not copied (provenance: cs-db-sks7e-ch9-10,
 * cs-db-gate-s9, cs-db-ugcnet-u4).
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat A palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const c6A = {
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
const f6A = 'ui-sans-serif, system-ui, sans-serif'
const r6A = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* db6A SVG helpers (plain text only — no $, minus is U+2212)          */
/* ------------------------------------------------------------------ */
const db6ATxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c6A.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${c6A.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r6A(x)}" y="${r6A(y)}" font-family="${f6A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const db6ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c6A.ink, w = 2, dash = '',
): string =>
  `<line x1="${r6A(x1)}" y1="${r6A(y1)}" x2="${r6A(x2)}" y2="${r6A(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const db6AFill = (
  x: number, y: number, s: string,
  size = 12.5, color = c6A.white, anchor = 'middle', weight = '700',
): string =>
  `<text x="${r6A(x)}" y="${r6A(y)}" font-family="${f6A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const db6ARect = (
  x: number, y: number, w: number, h: number,
  fill: string, stroke: string, sw = 2, dash = '',
): string =>
  `<rect x="${r6A(x)}" y="${r6A(y)}" width="${r6A(w)}" height="${r6A(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const db6ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const db6ACircle = (cx: number, cy: number, r: number, fill: string): string =>
  `<circle cx="${r6A(cx)}" cy="${r6A(cy)}" r="${r}" fill="${fill}" stroke="${c6A.slate}" stroke-width="1.5"/>`

/* ================================================================== */
/* body figures                                                        */
/* ================================================================== */

/* Fig 1 — the anatomy of one fee page */
const db6AFig1 = (): string => {
  const p: string[] = []
  p.push(db6ATxt(430, 26, 'ONE FEE PAGE: 4096 BYTES, SPEND TO THE LAST SLOT', 14, c6A.slate, 'middle', '700'))
  p.push(db6ARect(60, 44, 740, 42, c6A.panel, c6A.slate))
  p.push(db6ATxt(70, 70, 'page header 24 B', 12, c6A.ink, 'start', '700'))
  p.push(db6ATxt(250, 70, 'page id · slot count · free-space pointer · checksum', 11.5, c6A.mid, 'start'))
  p.push(db6ARect(60, 90, 740, 380, c6A.white, c6A.slate))
  for (let i = 0; i < 8; i++) {
    const y = 100 + i * 44
    const fields: Array<[string, number, string]> = [
      ['slip 4', 84, c6A.teal], ['mid 4', 84, c6A.violet], ['ftitle 16', 344, c6A.blue], ['amount 4', 84, c6A.amber], ['paid_on 4', 84, c6A.red],
    ]
    let x = 72
    for (const [name, w, col] of fields) {
      p.push(db6ARect(x, y, w - 8, 34, col, c6A.slate, 1.5))
      p.push(db6AFill(x + (w - 8) / 2, y + 22, name, 11.5, c6A.white, 'middle', '700'))
      x += w
    }
    p.push(db6ATxt(790, y + 22, 'slot ' + i, 11.5, c6A.mid, 'end'))
  }
  p.push(db6ATxt(430, 460, '· · · slots 8 through 126 identical · · ·', 12, c6A.mid, 'middle', '600'))
  p.push(db6ARect(60, 474, 740, 26, c6A.panel, c6A.amber, 2, '6 4'))
  p.push(db6ATxt(430, 492, 'the 8 B slack: 4096 − 24 − 127 × 32 = 8 wasted bytes per page', 11.5, c6A.ink, 'middle', '700'))
  return db6ASvg(860, 512, 'One fee page anatomy: a 24 byte header, a slot directory, 127 record slots of 32 bytes each, and an 8 byte slack', p)
}

/* Fig 2 — the archive as page stacks */
const db6AFig2 = (): string => {
  const p: string[] = []
  p.push(db6ATxt(430, 26, 'THE ARCHIVE ON DISK: 86 PAGES, 344.0 KiB', 14, c6A.slate, 'middle', '700'))
  const stacks: Array<[string, number, number, string, string]> = [
    ['fee', 79, 316.0, c6A.teal, '32 B × 10,000 rows'],
    ['member', 4, 16.0, c6A.violet, '36 B × 400 rows'],
    ['film', 2, 8.0, c6A.blue, '36 B × 120 rows'],
    ['hallinfo', 1, 4.0, c6A.amber, '26 B × 3 rows'],
  ]
  const x0 = 90
  const colW = 170
  for (let s = 0; s < 4; s++) {
    const [name, pages, kib, col, note] = stacks[s]
    const x = x0 + s * colW
    const drawn = Math.min(pages, 14)
    for (let i = 0; i < drawn; i++) {
      p.push(db6ARect(x, 420 - i * 24, 120, 20, i === 0 ? col : c6A.panel, c6A.slate, 1.5))
    }
    if (pages > drawn) {
      p.push(db6ATxt(x + 60, 420 - drawn * 24 - 8, '× ' + pages + ' pages', 12.5, c6A.ink, 'middle', '700'))
    } else {
      p.push(db6ATxt(x + 60, 420 - drawn * 24 - 8, pages + (pages === 1 ? ' page' : ' pages'), 12.5, c6A.ink, 'middle', '700'))
    }
    p.push(db6ATxt(x + 60, 448, name, 13, c6A.slate, 'middle', '700'))
    p.push(db6ATxt(x + 60, 466, note, 11, c6A.mid, 'middle'))
    p.push(db6ATxt(x + 60, 484, kib.toFixed(1) + ' KiB', 12, c6A.teal, 'middle', '700'))
  }
  p.push(db6ATxt(430, 520, '79 + 4 + 2 + 1 = 86 pages · 86 × 4096 = 352,256 B = 344.0 KiB', 12.5, c6A.ink, 'middle', '700'))
  return db6ASvg(860, 540, 'The archive as four page stacks: fee 79 pages, member 4, film 2, hallinfo 1, totalling 86 pages and 344.0 KiB', p)
}

/* Fig 3 — the I/O cost bars */
const db6AFig3 = (): string => {
  const p: string[] = []
  p.push(db6ATxt(430, 26, 'THE SAME 79 PAGES, TWO PRICES', 14, c6A.slate, 'middle', '700'))
  p.push(db6ARect(150, 60, 600, 54, c6A.red, c6A.slate))
  p.push(db6ATxt(430, 132, '79 random reads: 79 × 8 ms = 632 ms', 13, c6A.red, 'middle', '700'))
  p.push(db6ARect(150, 144, 11, 54, c6A.teal, c6A.slate))
  p.push(db6ATxt(180, 176, 'one sequential sweep: 8 + 79 × 0.041 = 11.24 ms', 13, c6A.ink, 'start', '700'))
  p.push(db6ALine(150, 220, 750, 220, c6A.sep, 1.5))
  p.push(db6ATxt(430, 244, 'ratio 632 / 11.24 = 56.2x', 14, c6A.slate, 'middle', '700'))
  p.push(db6ATxt(430, 280, 'WHERE ONE RANDOM 8 ms GOES', 12.5, c6A.slate, 'middle', '700'))
  const parts: Array<[string, number, string]> = [
    ['seek 5 ms', 300, c6A.amber], ['rotation 2.4 ms', 144, c6A.violet], ['transfer 0.6 ms', 36, c6A.teal],
  ]
  let x = 90
  for (const [name, w, col] of parts) {
    p.push(db6ARect(x, 296, w, 40, col, c6A.slate, 1.5))
    p.push(db6ATxt(x + w / 2, 358, name, 11.5, col, 'middle', '700'))
    x += w + 6
  }
  p.push(db6ATxt(430, 318, 'the moving parts own 7.4 of the 8 ms', 11.5, c6A.ink, 'middle', '700'))
  p.push(db6ATxt(430, 366, 'the transfer is 0.6 ms of an 8 ms read — the disk arm is the price, not the bytes', 12, c6A.mid, 'middle'))
  p.push(db6ATxt(430, 392, 'sequential amortizes the arm: one seek, then 4096 B every 0.041 ms', 12, c6A.mid, 'middle'))
  return db6ASvg(860, 410, 'Cost bars comparing 79 random reads at 632 ms against one sequential sweep at 11.24 ms, 56.2 times faster, with the 8 ms random read decomposed into seek, rotation and transfer', p)
}

/* Fig 4 — heap vs sorted: the binary-search probe ladder */
const db6AFig4 = (): string => {
  const p: string[] = []
  p.push(db6ATxt(430, 26, 'HEAP VERSUS SORTED: FINDING SLIP 3761', 14, c6A.slate, 'middle', '700'))
  p.push(db6ATxt(230, 52, 'heap (arrival order)', 12.5, c6A.ink, 'middle', '700'))
  for (let i = 0; i < 9; i++) {
    p.push(db6ARect(80 + i * 34, 64, 28, 28, c6A.panel, c6A.slate, 1.5))
  }
  p.push(db6ATxt(420, 82, '· · · 79 pages · · ·', 11.5, c6A.mid, 'middle'))
  p.push(db6ATxt(230, 116, 'a scan reads every page: 79 reads, 632 ms random worst case', 11.5, c6A.red, 'middle', '600'))
  p.push(db6ATxt(640, 52, 'sorted by slip', 12.5, c6A.ink, 'middle', '700'))
  for (let i = 0; i < 9; i++) {
    p.push(db6ARect(530 + i * 26, 64, 22, 28, i === 4 ? c6A.teal : c6A.panel, c6A.slate, 1.5))
  }
  const probes: number[] = [40, 60, 70, 75, 78]
  for (let i = 0; i < probes.length; i++) {
    const lvl = i + 1
    const px = probes[i]
    p.push(db6ACircle(541 + px * 2.6, 150 + lvl * 34, 7, c6A.amber))
    p.push(db6ATxt(600, 154 + lvl * 34, 'probe ' + lvl, 11.5, c6A.ink, 'start', '700'))
  }
  p.push(db6ATxt(640, 336, 'binary search: ceil(log2(80)) = 7 reads worst case', 11.5, c6A.teal, 'middle', '700'))
  p.push(db6ATxt(640, 356, '11.3x fewer reads than the scan — but inserts must shift', 11.5, c6A.mid, 'middle'))
  p.push(db6ATxt(430, 396, 'the compromise the next lesson removes: order the data WITHOUT paying the shift', 12.5, c6A.ink, 'middle', '700'))
  return db6ASvg(860, 414, 'Heap layout scanned page by page versus sorted layout found by a seven probe binary search ladder', p)
}

/* Fig 5 — the buffer pool timeline over 5 passes */
const db6AFig5 = (): string => {
  const p: string[] = []
  p.push(db6ATxt(430, 26, 'FIVE DOOR-DESK PASSES, TWO POOLS', 14, c6A.slate, 'middle', '700'))
  const rows: Array<[string, number, string]> = [
    ['pool 64 pages (256 KiB) — too small', 395, c6A.red],
    ['pool 79+ pages — the fee table fits', 79, c6A.teal],
  ]
  for (let r = 0; r < rows.length; r++) {
    const [name, reads, col] = rows[r]
    const y = 60 + r * 74
    p.push(db6ATxt(80, y + 14, name, 12.5, c6A.ink, 'start', '700'))
    const w = (reads / 395) * 560
    p.push(db6ARect(80, y + 24, w, 34, col, c6A.slate))
    p.push(db6ATxt(90 + w + 10, y + 46, reads + ' reads', 12.5, col, 'start', '700'))
  }
  p.push(db6ATxt(430, 232, '5 passes × 79 pages = 395 reads when the table does not fit', 12, c6A.mid, 'middle'))
  p.push(db6ATxt(430, 254, 'with the table resident, passes 2 through 5 are free: 79 reads', 12, c6A.mid, 'middle'))
  p.push(db6ATxt(430, 286, 'the pool law saves 395 − 79 = 316 reads — cache the working set', 13, c6A.slate, 'middle', '700'))
  for (let i = 0; i < 5; i++) {
    p.push(db6ARect(110 + i * 132, 306, 120, 30, i === 0 ? c6A.panel : c6A.white, c6A.slate, 1.5, i === 0 ? '' : '5 3'))
    p.push(db6ATxt(170 + i * 132, 326, 'pass ' + (i + 1) + (i === 0 ? ' reads 79' : ' free'), 11, i === 0 ? c6A.ink : c6A.teal, 'middle', '700'))
  }
  return db6ASvg(860, 350, 'Buffer pool timeline: five passes cost 395 reads with a 64 page pool and 79 reads with the whole table resident, saving 316 reads', p)
}

/* ================================================================== */
/* solution figures (used inside exercise figures arrays)              */
/* ================================================================== */

const db6AS1 = (): string => {
  const p: string[] = []
  p.push(db6ATxt(300, 24, 'THE BYTE MAP: floor(4072 / 32)', 13, c6A.slate, 'middle', '700'))
  p.push(db6ARect(40, 40, 520, 34, c6A.panel, c6A.slate))
  p.push(db6ATxt(300, 62, 'usable 4072 B (4096 − 24 header)', 12, c6A.ink, 'middle', '700'))
  for (let i = 0; i < 10; i++) p.push(db6ARect(40 + i * 51, 84, 47, 30, c6A.teal, c6A.slate, 1.5))
  p.push(db6ATxt(295, 104, '10 of the 127 record slots drawn', 10.5, c6A.mid, 'middle'))
  p.push(db6ARect(40, 124, 471, 30, c6A.white, c6A.slate, 1.5))
  p.push(db6ATxt(275, 144, '127 × 32 = 4064 B', 12, c6A.ink, 'middle', '700'))
  p.push(db6ARect(515, 124, 45, 30, c6A.amber, c6A.slate, 1.5))
  p.push(db6ATxt(537, 144, '8', 12, c6A.ink, 'middle', '700'))
  p.push(db6ATxt(300, 178, '4072 = 127 × 32 + 8: one hundred twenty-seven rows, eight bytes idle', 11.5, c6A.ink, 'middle', '600'))
  return db6ASvg(600, 196, 'The byte map showing 4072 usable bytes divided into 127 record slots of 32 bytes with an 8 byte remainder', p)
}

const db6AS2 = (): string => {
  const p: string[] = []
  p.push(db6ATxt(300, 24, 'SEVEN PROBES OVER 79 PAGES', 13, c6A.slate, 'middle', '700'))
  const labels = ['page 40 (midpoint)', 'page 60', 'page 70', 'page 75', 'page 78', 'page 79', 'found']
  for (let i = 0; i < 7; i++) {
    const y = 44 + i * 30
    p.push(db6ACircle(90, y, 9, i === 6 ? c6A.teal : c6A.amber))
    p.push(db6ATxt(110, y + 4, 'probe ' + (i + 1) + ': ' + labels[i], 11.5, c6A.ink, 'start', '600'))
    if (i < 6) p.push(db6ALine(90, y + 9, 90, y + 21, c6A.sep, 1.5))
  }
  p.push(db6ATxt(300, 268, 'each probe halves what remains: 79 → 40 → 20 → 10 → 5 → 2 → 1', 11.5, c6A.ink, 'middle', '600'))
  p.push(db6ATxt(300, 288, 'worst case reads = ceil(log2(79 + 1)) = 7', 12, c6A.teal, 'middle', '700'))
  return db6ASvg(600, 306, 'The binary search probe ladder halving 79 pages to one target in seven reads', p)
}

const db6AS3 = (): string => {
  const p: string[] = []
  p.push(db6ATxt(300, 24, 'THE POOL LEDGER: 395 VERSUS 79', 13, c6A.slate, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['pass 1', '79 reads (nothing cached)', c6A.panel],
    ['pass 2', '79 reads re-read — every page evicted (79 > 64)', c6A.red],
    ['pass 3', '79 reads again', c6A.red],
    ['pass 4', '79 reads again', c6A.red],
    ['pass 5', '79 reads again', c6A.red],
    ['total', '5 × 79 = 395 reads', c6A.slate],
  ]
  for (let i = 0; i < rows.length; i++) {
    const [name, note, col] = rows[i]
    const y = 40 + i * 34
    p.push(db6ARect(40, y, 60, 26, col, c6A.slate, 1.5))
    p.push(db6ATxt(70, y + 18, name, 11.5, i === 5 ? c6A.white : c6A.ink, 'middle', '700'))
    p.push(db6ATxt(112, y + 18, note, 11.5, c6A.ink, 'start', '600'))
  }
  p.push(db6ATxt(300, 260, 'with pool ≥ 79: pass 1 = 79 reads, passes 2 to 5 = 0 → total 79', 11.5, c6A.teal, 'middle', '700'))
  p.push(db6ATxt(300, 282, 'saved: 395 − 79 = 316 reads', 12.5, c6A.ink, 'middle', '700'))
  return db6ASvg(600, 300, 'The buffer pool ledger showing five passes at 395 reads with a small pool and 79 reads with the table resident', p)
}

/* ================================================================== */
/* the lesson                                                          */
/* ================================================================== */

const lessonDb6A: Lesson = {
  id: 'db-page-discipline',
  number: '6.1',
  title: 'The Page Discipline',
  concepts: [
    'the page discipline',
    'fixed-width record layout',
    'slot directory',
    'heap versus sorted file',
    'sequential versus random I/O',
    'the buffer pool',
    'the normalization dividend in I/Os',
  ],
  objectives: [
    'explain why a DBMS moves data in fixed-size pages and account for every byte of one page',
    'lay out a fixed-width record and compute records per page, slack, and the page cost of a table',
    'price a scan versus random reads, and state where the 8 milliseconds of one random read goes',
    'find a row by binary search over a sorted file and derive the ceil(log2(n + 1)) read bound',
    'predict buffer-pool read counts for a repeated workload from the pool size and the working set',
    'price an update on the normalized archive in page I/Os and connect it to chapter 5’s redundancy verdict',
  ],
  prerequisites: ['db-when-to-stop-normalizing', 'db-relations-tuples-keys'],
  sources: ['cs-db-sks7e-ch9-10', 'cs-db-gate-s9', 'cs-db-ugcnet-u4'],
  blocks: [
    { kind: 'para', text: 'Chapter 5 ended with a verdict: the club’s door-desk ledger had to be split, and the split design — member, film, hallinfo, fee — was the honest home for every fact. But a schema is only an argument until something stores it. This chapter is about the something. The club buys the office machine, the DBMS moves in, and the first thing the machine teaches is a discipline the ledger never had: **data moves in pages, and pages have a price.**' },
    { kind: 'para', text: 'The word *discipline* is chosen carefully. The club’s paper slips could be any length, stapled anywhere, read in any order. A disk is not paper: it serves fixed-size blocks, the memory between the disk and the CPU wants aligned chunks, and every subsystem that touches data — the buffer, the write-ahead log, the OS cache — accounts storage in the same fixed unit. From this chapter on, the unit of account for every cost in the club’s database is the **page**: 4096 bytes, no more, no less.' },
    { kind: 'heading', text: 'The Club Buys a Machine' },
    { kind: 'para', text: 'The festival outgrew the door desk. Seasons that once carried five slips now carry a thousand, and the club’s archive holds **ten seasons: 1000 slips per season, 10,000 fee rows**, alongside a member roster of 400 names (the six founders of chapters 1 through 5 — Ana, Bala, Cara, Divya, Esha, Farid — and 394 later joiners), 120 film titles, and the same three halls: Alpha with 120 seats and Meera, Beta with 80 and Joseph, Gamma with 150 and Leela. The DBMS lays all of this on the disk in pages.' },
    { kind: 'callout', tone: 'definition', title: 'The page', text: 'A **page** is the fixed-size unit of disk storage and transfer: 4096 bytes in the club’s machine. The DBMS reads and writes whole pages — never a record, never a byte. The first bytes of a page form the **page header** (24 B here): the page id, the count of records stored, the free-space pointer, and a checksum. What remains, $4096 - 24 = 4072$ bytes, is the usable space records may occupy.' },
    { kind: 'para', text: 'Two numbers now govern every layout decision in this chapter: how many bytes one record occupies, and how many such records fit in 4072. Everything else — the I/O census, the buffer pool, the index of the next lesson — is arithmetic on those two numbers. For example, the fee table’s record:' },
    {
      kind: 'list', marker: 'roman', items: [
        '(i) slip: INT, 4 bytes — the slip number 1, 2, 3, and so on;',
        '(ii) mid: CHAR(4), 4 bytes — m1 through m400, fixed width by the DDL of chapter 3;',
        '(iii) ftitle: CHAR(16), 16 bytes — Sahib, Ravan, Vastra, and the other 117 titles, padded to sixteen;',
        '(iv) amount: INT, 4 bytes — the fee in rupees (the shipped census: 60, 260, 70, 120, 0);',
        '(v) paid_on: DATE, 4 bytes — a day number, not a string.',
      ],
    },
    { kind: 'para', text: 'The record is **fixed-width**: four plus four plus sixteen plus four plus four equals **32 bytes**, the same for every row, with no per-record header and no nulls (the fee table’s shipped census has none). Fixed width is the page discipline’s first dividend: record $i$ of a page sits at a byte offset the DBMS can compute, not search for. When Cara’s city changes, her member row is rewritten in place — nothing moves, nothing shifts.' },
    { kind: 'para', text: 'It is worth pausing on where the widths come from, because they are not guesses. Chapter 3’s DDL fixed the fee table’s columns as slip INT, mid CHAR(4), ftitle CHAR(16), amount INT and paid_on DATE, and chapter 5’s BCNF verdict fixed which table owns which column. The byte width of an INT is a machine fact (4 bytes for the archive’s range of values); the width of a CHAR(n) is the DDL’s promise (n bytes, padded); a DATE stored as a day number is 4 bytes by construction. So the 32-byte record was fully determined the moment the DDL was written — the page discipline did not choose it, it only *priced* it.' },
    { kind: 'figure', caption: 'The anatomy of one fee page: a 24-byte header, then 127 record slots of 32 bytes each, then the 8-byte slack. The colored fields show one record’s layout; every slot below is identical.', svg: db6AFig1() },
    { kind: 'heading', text: 'Laying the Fee Table Down' },
    { kind: 'para', text: 'How many fee rows fit on one page? The usable 4072 bytes divide by the 32-byte record: $4072 / 32 = 127.25$, and a partial record cannot be stored, so the count is $\\lfloor 4072 / 32 \\rfloor = 127$ records per page. The division leaves $4072 - 127 \\times 32 = 8$ bytes per page that no record can use — the **slack**. Slack looks like waste; it is better read as the price of the fixed page contract: no record ever spans two pages, so no read ever needs two pages to reassemble one row.' },
    { kind: 'derivation', title: 'The records-per-page floor', statement: 'Every page calculation reduces to one question: how many whole records of width w fit in the usable U bytes, and what does the remainder cost?', steps: [
      { label: 'Setup', explanation: 'usable bytes $U = 4072$; record width $w = 32$.' },
      { label: 'Divide', explanation: '$U / w = 4072 / 32 = 127.25$ — the true quotient.' },
      { label: 'Floor', explanation: 'records must be whole: $\\lfloor 127.25 \\rfloor = 127$ records per page.' },
      { label: 'Slack', explanation: '$U - 127 \\times 32 = 4072 - 4064 = 8$ bytes per page are idle.' },
      { label: 'Hence', explanation: 'a full fee page holds 127 rows and wastes 8 bytes — 0.2 percent of the page.' },
    ], result: '$\\lfloor 4072 / 32 \\rfloor = 127$ records/page, slack $= 8$ B' },
    { kind: 'para', text: 'Now price the archive. The fee table holds 10,000 rows, so its page count is $\\lceil 10000 / 127 \\rceil = \\lceil 78.74 \\rceil = 79$ pages. On disk that is $79 \\times 4096 = 323{,}584$ bytes — divide by 1024 and the fee table occupies exactly **316.0 KiB**. The other tables are small: the member table’s record is mid 4 + mname CHAR(16) 16 + mcity CHAR(16) 16 = 36 bytes, and 400 rows need $14400 / 4072 = 3.54$ pages, so 4; the film table’s record (ftitle 16, fgenre 8, fminutes 2, hall 8, hour 2) is also 36 bytes and 120 rows fill $4320 / 4072 = 1.06$ pages, so 2; the hallinfo table’s 26-byte rows — hall 8, seats 2, caretaker 16 — amount to 78 bytes and still occupy **1 whole page**, because the page is the smallest unit the disk will sell.' },
    { kind: 'table', caption: 'The archive’s four tables priced: record width, row count, page count, and bytes on disk.', head: ['table', 'record width', 'rows', 'pages', 'on disk'], rows: [
      ['table', 'record width', 'rows', 'pages', 'on disk'],
      ['fee', '32 B', '10,000', '79', '316.0 KiB'],
      ['member', '36 B', '400', '4', '16.0 KiB'],
      ['film', '36 B', '120', '2', '8.0 KiB'],
      ['hallinfo', '26 B', '3', '1', '4.0 KiB'],
      ['total', '—', '—', '86', '344.0 KiB'],
    ] },
    { kind: 'figure', caption: 'The archive as page stacks: the fee table’s 79 pages tower over the member table’s 4, the film table’s 2, and hallinfo’s single page. The totals: 86 pages, 352,256 bytes, 344.0 KiB.', svg: db6AFig2() },
    {
      kind: 'example',
      title: 'Account for every byte of the hallinfo page — the smallest table the club owns',
      steps: [
        'Sol. Split: hallinfo’s record is hall CHAR(8) 8 + seats SMALLINT 2 + cname CHAR(16) 16 = 26 bytes.',
        'Take the three rows: Alpha 120 Meera, Beta 80 Joseph, Gamma 150 Leela — 3 × 26 = 78 bytes of fact.',
        'Now, the page: usable 4072 bytes, so one page is bought and 4072 — 78 = 3994 bytes of it stay empty.',
        'So, the occupancy is 78 / 4072 = 1.9 percent — the disk’s minimum sale is a whole page, whatever the tenant.',
        'Hence the archive’s page census counts hallinfo as 1 page, and the ceiling law is the arithmetic behind it.',
      ],
    },
    { kind: 'callout', tone: 'insight', title: 'The page is the unit of honesty', text: 'Notice what the hallinfo page teaches: 78 bytes of fact occupy 4096 bytes of disk. That is not incompetence — it is the contract. The disk sells 4096-byte units, so a three-row table costs one page the way a single postage stamp costs the price of postage. Every page count in the archive is a ceiling, never an average: $\\lceil \\cdot \\rceil$, always.' },
    { kind: 'heading', text: 'The I/O Census' },
    { kind: 'para', text: 'Pages are stored; now they are *moved*. Reading one page at random — the arm swings, the platter spins, the bytes cross the wire — costs the club’s disk **8 milliseconds**. Reading pages that lie next to each other changes the economics completely: one seek positions the arm, and then each 4096-byte page crosses at 100 MB/s, which is $4096 / 100{,}000{,}000$ seconds, about $0.041$ milliseconds. The difference between those two numbers is the whole subject of physical database design.' },
    { kind: 'para', text: 'Price the club’s weekly audit — read all 79 fee pages. One sequential sweep: a single 8 ms seek, then 79 transfers of 0.041 ms, so $8 + 79 \\times 0.041 = 11.24$ ms. The same pages read as 79 independent random reads: $79 \\times 8 = 632$ ms. The sweep is $632 / 11.24 = 56.2$ times faster. Same pages, same bytes, same order — the only change is whether the disk arm moves 79 times or once.' },
    { kind: 'figure', caption: 'The same 79 pages at two prices: 632 ms as random reads against 11.24 ms as one sequential sweep — 56.2x. Below, the anatomy of one 8 ms random read: seek 5 ms, rotation 2.4 ms, transfer 0.6 ms.', svg: db6AFig3() },
    { kind: 'callout', tone: 'exam', title: 'Why sequential beats random', text: 'GATE asks this as a two-mark banker and as a five-mark design question, and the answer is always the same decomposition: a random read spends its 8 ms mostly on the moving parts (seek 5 ms, rotational delay 2.4 ms) and only 0.6 ms on the data transfer itself; a sequential sweep pays the moving parts once and then transfers page after page at the raw bandwidth. Any design that turns random I/O into sequential I/O — clustering, indexes read in leaf order, bulk loading — buys the same 56x on this disk.' },
    { kind: 'heading', text: 'Heap versus Sorted' },
    { kind: 'para', text: 'How should the fee pages be organized? The simplest answer is a **heap file**: rows go where there is room, in arrival order, and the pages form an unordered pile. Insertion is cheap — append to the last page with free space — but *finding* one slip means reading until it turns up: worst case all 79 pages, 632 ms if the reads are random, and the club’s counter asks for a specific slip hundreds of times a day.' },
    { kind: 'para', text: 'The sorted file is the classical answer: keep the fee rows in slip order across the pages, exactly as the ledger once lay on the desk. Then slip 3761 can be found the way a dictionary is read — halve the remaining pages at every step. The archive’s 79 pages halve as $79 \\to 40 \\to 20 \\to 10 \\to 5 \\to 2 \\to 1$: at most $\\lceil \\log_2(79 + 1) \\rceil = \\lceil 6.32 \\rceil = 7$ page reads in the worst case, $79 / 7 = 11.3$ times fewer than the scan.' },
    { kind: 'figure', caption: 'Heap versus sorted. Left: the heap’s pages form an unordered chain and a lookup scans. Right: the sorted pages support the binary-search ladder — five probes drawn, seven in the worst case — but every insert must shift rows to keep the order.', svg: db6AFig4() },
    {
      kind: 'example',
      title: 'Find slip 3761 in the sorted fee file, probe by probe',
      steps: [
        'Sol. Split: the sorted file’s 79 pages hold slips in ascending order; slip 3761 sits in the page whose range covers it.',
        'Take probe 1: open page 40, the midpoint of 1..79. Its rows run from slip 3841 upward, so 3761 lies below — the search moves to pages 1..39.',
        'Now, probe 2: the midpoint of 1..39 is page 20, rows from slip 1921 to 2011 — 3761 is above; the range narrows to pages 21..39.',
        'So, the ladder continues: page 30, then 35, then 37, then 38 — each probe halves what remains, the 79 to 40 to 20 to 10 to 5 to 2 to 1 chain.',
        'Check the count: even the unluckiest key is found within ceil(log2(79 + 1)) = 7 reads, and the 8 ms price of each is the whole reason the next lesson builds a tree with fanout 509.',
      ],
    },
    { kind: 'para', text: 'The sorted file’s weakness is the other half of its strength. Keeping slip order means every insertion must find its page and shift rows to make room, and when the season’s 1000 slips arrive in ticket order the shifting is constant. The heap inserts freely and finds nothing quickly. Both files are compromises, and the next lesson builds the structure that ends the compromise — but notice what each already bought: the sorted file turned a 79-read lookup into 7, and 7 is close enough to expose the next cost: even 7 reads is 7 arm movements.' },
    { kind: 'callout', tone: 'definition', title: 'Heap file and sorted file', text: 'A **heap file** stores records in arrival order with no key discipline: inserts are O(1) page appends, lookups are full scans. A **sorted file** keeps records in search-key order: lookups cost $\\lceil \\log_2(n + 1) \\rceil$ page reads by binary search over $n$ pages, but inserts must locate and shift. The two costs are mirror images.' },
    { kind: 'heading', text: 'The Buffer Pool' },
    { kind: 'para', text: 'Between the disk and the query sits the machine’s memory, and the DBMS organizes its share as the **buffer pool**: a fixed number of pages held in RAM so that repeated reads of the same page hit memory instead of the arm. The club’s pool holds **64 pages = 262,144 bytes = 256 KiB**. When a query wants a page, the pool answers if it has it (a hit); otherwise it reads one from disk and — if full — evicts a resident page, by the classic least-recently-used rule.' },
    { kind: 'para', text: 'The pool’s value depends entirely on whether the working set fits. The club’s door-desk program runs a weekly job of **five full passes** over the 79 fee pages. If the pool holds 64 pages, the table cannot fit, and the arithmetic is brutal: each pass reads all 79 pages, each page is evicted before its next visit (79 pages pass through a 64-page pool), so all five passes pay the disk — $5 \\times 79 = 395$ reads. If the pool holds 79 or more pages, the first pass reads everything and passes two through five are free: **79 reads total**. The pool law saved $395 - 79 = 316$ reads — eighty percent of the work, removed by RAM.' },
    { kind: 'figure', caption: 'The buffer-pool timeline: five passes cost 395 disk reads when the 64-page pool cannot hold the 79-page fee table, and 79 reads when it can. Pass 1 always reads; the rest are free once the table is resident.', svg: db6AFig5() },
    {
      kind: 'example',
      title: 'Trace pass 2 of the five-pass job at pool 64, page by page',
      steps: [
        'Sol. Split: after pass 1 the pool holds the LAST 64 pages read — pages 16 through 79.',
        'Take pass 2’s first request: page 1. It left the pool 63 reads ago (79 — 16 pages have passed through since), so it misses and evicts page 16.',
        'Now, the same death meets pages 2 through 15: each is older than the pool’s 64-slot window, so each misses.',
        'So, pass 2 pays all 79 reads again, and so do passes 3, 4 and 5 — the window arithmetic never lets a page survive to its next visit.',
        'Hence 5 × 79 = 395 reads at pool 64, against 79 at pool 79 or more: the working set must fit, or the pool is a bystander.',
      ],
    },
    { kind: 'callout', tone: 'warn', title: 'A scan re-references nothing', text: 'Do not over-credit the pool. A single pass over 79 pages touches each page exactly once — there is nothing to reuse, so the hit rate of one scan is zero at any pool size. The 316-read saving comes from the *repetition* across passes. This is also why the pool’s LRU rule struggles with big scans: a scan floods the pool with pages that will never be asked for again, evicting the pages a concurrent lookup still needs. Real systems add scan-resistant variants for exactly this reason; the club’s five-pass job simply buys enough memory to hold the table, which is the honest fix.' },
    { kind: 'heading', text: 'The Normalization Dividend, Priced in I/Os' },
    { kind: 'para', text: 'Chapter 5’s verdict was moral: the ledger’s 17 redundant fact-copies were a standing invitation to lie. This chapter prices the same verdict in milliseconds. When Cara moves from Pune to Mumbai, the BCNF archive updates **one row in one page**: read the member page that holds m3, rewrite her 36-byte row in place, write the page back — 2 page I/Os in total. The ledger world of chapter 5 had to walk *two* fee slips and carried copies of her city in both; the archive carries it once.' },
    { kind: 'para', text: 'That is the **normalization dividend**: the design that removed redundancy also removed the update’s fan-out. One fact, one row, one page, two I/Os. The archive’s page layout is where chapter 5’s argument finally touches the disk — correctness and I/O economy were the same decision, seen from two chapters.' },
    { kind: 'callout', tone: 'insight', title: 'Count facts, then count pages', text: 'The two chapters’ ledgers now agree. Chapter 5 counted *cells*: 65 ledger cells against 61 in the split design, crossover at 4.5 slips. This chapter counts *pages and I/Os*: 86 pages for the whole archive, 2 I/Os for a city move. Both ledgers reward the same design, for the same reason — the archive stores each fact once, so both the update cost and the storage cost scale with the truth, not with the copies.' },
    { kind: 'heading', text: 'What the Page Cannot Give' },
    { kind: 'para', text: 'Set the gains side by side and one cost remains. The sorted file finds a slip in 7 reads; the heap finds it in 79; the pool may hold the hot pages and make both cheaper on repetition. But 7 reads is still 7 arm movements, inserts still shift rows, and the archive is only 79 pages — the federation’s shared archive (twenty clubs, the software’s real customer) will carry two hundred thousand. Scaling the binary-search ladder by adding pages cannot keep lookups at a handful of reads: the structure itself must change. The disk wants a structure that stores the order *between* pages, so that finding a key costs one page per level and the order survives every insert.' },
    { kind: 'para', text: 'That structure is the B+ tree, and it is the next lesson’s whole subject: the fanout arithmetic that makes three levels cover sixteen billion rows, the split and merge walks that keep it honest, and the height bound that turns the club’s 79-page table into a two-read lookup. The page discipline remains underneath it all — every node of that tree is one of these 4096-byte pages, and every read it saves is one 8 ms arm swing that never happens.' },
    { kind: 'callout', tone: 'exam', title: 'The lesson’s exam surface', text: 'GATE CSE’s file-organization lines ask exactly this lesson’s arithmetic: records per block from a record size and a block size (the floor with slack), the difference between heap and clustered files, the binary-search bound over sorted blocks, and buffer-pool read counts for nested-loop and repeated-scan workloads. UGC-NET and university internals papers ask the same five computations. Every formula used here — the floor, the ceiling, the log bound, the pool ledger — is exercised in the set below with the club’s own numbers.' },
    { kind: 'para', text: 'From the above discussion, it follows that the page discipline reduces every storage question to four small laws, each verified on the club’s own numbers:' },
    {
      kind: 'list', marker: 'roman', items: [
        '(i) the floor law — a page holds floor(U / w) records and idles U — floor(U / w) × w bytes (the fee page: 127 rows, 8 B slack);',
        '(ii) the ceiling law — a table of N rows occupies the ceiling of N over rows-per-page, never fewer (the archive: 79 + 4 + 2 + 1 = 86 pages);',
        '(iii) the arm law — sequential sweeps beat random reads by the ratio nS / (S + nt) (here 56.2x), because seek and rotation dwarf transfer;',
        '(iv) the pool law — k passes over an n-page table cost k × n reads when the pool is smaller than n, and n reads when it fits (395 vs 79, 316 saved).',
      ],
    },
    { kind: 'para', text: 'Hold onto those four laws: the exercises below run each one at exam depth, and the next lesson’s B+ tree is nothing more than the arm law and the floor law applied to a structure that keeps the order between pages. The page discipline never gets repealed — it gets inherited.' },
    { kind: 'formula', name: 'Records per page', latex: '\\left\\lfloor \\frac{U}{w} \\right\\rfloor', note: 'usable bytes U (page minus header), record width w; slack = U − floor(U/w)·w' },
    { kind: 'formula', name: 'Table page count', latex: '\\left\\lceil \\frac{N}{\\lfloor U/w \\rfloor} \\right\\rceil', note: 'N rows of width w; ceilings only — partial records buy whole pages' },
    { kind: 'formula', name: 'Sequential sweep cost', latex: 'S + n \\cdot t', note: 'one seek S (8 ms) plus n pages at transfer t (0.041 ms each) versus n · S random' },
    { kind: 'formula', name: 'Binary-search bound', latex: '\\lceil \\log_2(n + 1) \\rceil', note: 'worst-case page reads over n sorted pages' },
    { kind: 'formula', name: 'The pool ledger', latex: '\\max(P,\\ k \\cdot n) \\ \\text{vs}\\ \\min(k, 1)\\cdot n', note: 'k passes over n pages with pool P: repeated passes cost k·n reads when P < n, and n reads when P ≥ n' },
    {
      kind: 'terms', items: [
        { term: 'page', def: 'the fixed 4096-byte unit of storage and transfer; the DBMS reads and writes whole pages, never records or bytes.' },
        { term: 'page header', def: 'the first 24 bytes of a page: page id, record count, free-space pointer, checksum; leaves 4072 usable bytes.' },
        { term: 'fixed-width record', def: 'a record whose byte width is the same for every row (the fee row: 32 B), letting the DBMS compute any row’s offset directly.' },
        { term: 'slack', def: 'the bytes a page cannot use: 4072 − 127 × 32 = 8 B per fee page — the price of never splitting a record across pages.' },
        { term: 'heap file', def: 'records stored in arrival order; inserts append, lookups scan all pages in the worst case.' },
        { term: 'sorted file', def: 'records kept in search-key order across pages; lookups binary-search in ceil(log2(n + 1)) reads, inserts shift rows.' },
        { term: 'buffer pool', def: 'the DBMS’s RAM cache of pages (the club’s: 64 pages, 256 KiB); hits answer from memory, misses read disk and evict by LRU.' },
        { term: 'normalization dividend', def: 'the I/O economy of storing each fact once: Cara’s city move costs 2 page I/Os on the archive instead of a 2-row ledger walk.' },
      ],
    },
    {
      kind: 'quiz', items: [
        {
          q: 'Why does the DBMS move data in 4096-byte pages rather than record by record?',
          options: [
            'Because the disk serves fixed-size blocks and every layer above it — buffer, log, cache — accounts storage in that same unit, so one contract prices all of them',
            'Because records are always smaller than 4096 bytes, so one page per record wastes nothing',
            'Because the page size equals the record size in the club’s fee table, making the arithmetic trivial',
            'Because pages compress better than raw records when the archive grows past 86 pages',
            'Because the operating system forbids reading fewer than 4096 bytes from any file handle',
          ],
          answer: 0,
          explain: 'The page is the disk’s own block unit and the shared currency of every subsystem; option 2 confuses the fee record’s 32 B with a general rule (member and film rows are 36 B, hallinfo 26 B), option 3 inverts the relationship (the record must fit the page, not vice versa), option 4 invents compression the chapter never claims, and option 5 confuses the DBMS’s design contract with an OS coercion that does not exist.',
        },
        {
          q: 'How many fee records fit on one usable page, and how many bytes are left idle?',
          options: [
            '128 records with 0 bytes of slack, since 4096 / 32 = 128 exactly',
            '127 records with 8 bytes of slack, because floor(4072 / 32) = 127 and 4072 − 4064 = 8',
            '127 records with 40 bytes of slack, because the header is counted inside the 4072 usable bytes',
            '126 records with 40 bytes of slack, because the slot directory occupies 32 bytes',
            '127 records with 0 bytes of slack, because the header absorbs the remainder',
          ],
          answer: 1,
          explain: 'The usable 4072 bytes divide by 32 to 127.25, floored to 127 rows costing 4064 bytes and leaving exactly 8; option 1 forgets the 24-byte header (4096/32 = 128 holds only before the header), option 3 miscounts the header twice, option 4 invents a slot-directory cost the fixed-width layout does not charge per page, and option 5 claims the remainder vanishes when it is real idle space.',
        },
        {
          q: 'Reading all 79 fee pages sequentially costs 11.24 ms. Reading them as 79 independent random reads costs 632 ms. What single change produces the 56.2x gain?',
          options: [
            'Reading the pages in a different order',
            'Amortizing the disk arm’s seek and rotation across all 79 pages — one seek, then transfer at 0.041 ms per page',
            'Compressing the pages so fewer bytes transfer',
            'Upgrading the records to variable width so each page holds more rows',
            'Reading through the buffer pool instead of the disk',
          ],
          answer: 1,
          explain: 'The gain is the arm’s motion, not the bytes: seek 5 ms and rotation 2.4 ms are paid once instead of 79 times; option 1 changes no physics (order only helps when pages are adjacent), option 3 invents compression with no pinned numbers, option 4 confuses layout width with transfer cost, and option 5 mistakes the pool’s cache role for transfer speed — the 632 ms figure already assumes every read misses.',
        },
        {
          q: 'The door-desk job makes 5 full passes over the 79 fee pages. The pool holds 64 pages. How many disk reads does the job pay?',
          options: [
            '79 reads, because the first pass caches everything it needs',
            '158 reads, because every page is read twice at most under LRU',
            '316 reads, because the pool absorbs 79 of the 395 requests',
            '64 reads, because the pool can only ever miss 64 times',
            '395 reads — 5 × 79 — because with 79 pages cycling through a 64-page pool, every page is evicted before its next visit',
          ],
          answer: 4,
          explain: 'The working set (79 pages) exceeds the pool (64), so each pass finds every page evicted: all 395 requests reach the disk; option 1 describes a pool large enough to hold the table (79 or more), option 2 invents a two-pass cache lifetime the eviction arithmetic contradicts, option 3 names the SAVING (395 − 79) as if it were the cost, and option 4 confuses pool capacity with miss count.',
        },
        {
          q: 'Cara moves from Pune to Mumbai. On the normalized archive, what does the update cost in page I/Os — and why is it so cheap?',
          options: [
            '2 I/Os: read and write both of her fee slips, which carry the city in the fixed-width fee record',
            '79 I/Os: every fee page mentioning Cara must be found and rewritten',
            '4 I/Os: two reads and two writes, because the member row spans two pages at 36 bytes each',
            '2 I/Os: read and write the one member page holding her row in place — the archive stores her city once',
            '0 I/Os: the buffer pool absorbs the write before it reaches the disk',
          ],
          answer: 3,
          explain: 'Fixed width lets the row be rewritten in place, and normalization means the city lives in exactly one row of one page: one read plus one write; option 2 wrongly moves the city into the fee table — that was the ledger’s disease in chapter 5, option 3 prices a scan for a keyed update, option 4 splits a 36-byte row that fits four times over in one page, and option 5 mistakes the write-back policy for a free update (the page must still be written).',
        },
      ],
    },
    {
      kind: 'exercises', sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Name the five fields of the club’s fee record in order and give each field’s byte width.',
              solution: [
                'Sol. Split: read the DDL of chapter 3 in fixed widths.',
                'Take the fields in storage order: slip INT, mid CHAR(4), ftitle CHAR(16), amount INT, paid_on DATE.',
                'Now, price each: 4, 4, 16, 4, 4 bytes.',
                'Hence the record totals 4 + 4 + 16 + 4 + 4 = 32 bytes — the width every page calculation in this lesson uses.',
              ],
              answer: 'slip 4 B, mid 4 B, ftitle 16 B, amount 4 B, paid_on 4 B — 32 B total',
            },
            {
              q: 'What are the three parts of one page, and how many usable bytes does the club’s page offer?',
              solution: [
                'Sol. Split: a page is header, body, and the leftover.',
                'Take the header: 24 bytes — page id, record count, free-space pointer, checksum.',
                'Now, the body holds the records, and what remains after it is slack.',
                'So, the usable body is 4096 − 24 = 4072 bytes — the number every records-per-page floor divides.',
              ],
              answer: 'header (24 B), record body, slack; usable = 4072 B',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Compute the records per page for the fee table and the idle bytes that remain.',
              solution: [
                'Sol. Split: divide usable bytes by record width, then floor.',
                'Take the division: 4072 / 32 = 127.25.',
                'Now, floor to whole records: 127 rows, costing 127 × 32 = 4064 bytes.',
                'So, the slack is 4072 − 4064 = 8 bytes — 0.2 percent of the page.',
                'Hence one fee page holds 127 rows with 8 bytes idle.',
              ],
              answer: '127 records/page, 8 B slack',
              figures: [{ caption: 'The byte map: 4072 usable bytes split into 127 record slots of 32 bytes with an 8-byte remainder — the floor and the slack drawn to scale.', svg: db6AS1() }],
            },
            {
              q: 'How many pages does the member table occupy, and how many bytes of that last page are actually used?',
              solution: [
                'Sol. Split: the member record is mid 4 + mname 16 + mcity 16 = 36 bytes.',
                'Take 400 rows: 400 × 36 = 14,400 bytes.',
                'Now, divide by the usable 4072: 14400 / 4072 = 3.54 pages, so the ceiling buys 4 pages.',
                'So, the used bytes on the last page are 14400 − 3 × 4072 = 14400 − 12216 = 2184 bytes.',
                'Hence the member table lies on 4 pages, the fourth holding 2184 of its 4072 bytes.',
              ],
              answer: '4 pages; the last page uses 2,184 B of 4,072',
            },
            {
              q: 'Express the archive’s total 352,256 bytes in KiB and name which table consumes most of it.',
              solution: [
                'Sol. Split: 86 pages × 4096 bytes = 352,256 bytes.',
                'Take the conversion: 352256 / 1024 = 344.0 KiB.',
                'Now, compare the tables: fee 316.0 KiB, member 16.0, film 8.0, hallinfo 4.0.',
                'So, the fee table alone is 316 / 344 = 91.9 percent of the archive — ten seasons of slips outweigh every other fact the club keeps.',
              ],
              answer: '344.0 KiB total; the fee table (316.0 KiB, 91.9%) dominates',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The disk reads one random page in 8 ms and transfers sequential pages at 0.041 ms each. Compute the cost of scanning the 79 fee pages both ways and the ratio.',
              solution: [
                'Sol. Split: sequential pays one seek; random pays 79 of them.',
                'Take the sweep: 8 + 79 × 0.041 = 8 + 3.239 = 11.24 ms.',
                'Now, the random price: 79 × 8 = 632 ms.',
                'So, the ratio is 632 / 11.24 = 56.2 — the sweep wins by 56.2 times on the same bytes.',
              ],
              answer: '11.24 ms vs 632 ms — 56.2x',
            },
            {
              q: 'Derive the worst-case read count for finding a slip by binary search over the 79 sorted fee pages.',
              solution: [
                'Sol. Split: each probe halves the remaining pages.',
                'Take the halving chain: 79 → 40 → 20 → 10 → 5 → 2 → 1 — seven probes.',
                'Now, the closed form: the worst case is ceil(log2(79 + 1)) = ceil(6.32) = 7.',
                'So, a sorted lookup costs at most 7 reads against the scan’s 79: 79 / 7 = 11.3 times fewer.',
              ],
              answer: 'ceil(log2(80)) = 7 reads worst case — 11.3x fewer than the scan',
              figures: [{ caption: 'The binary-search ladder: each probe halves the remaining pages — 79 to 40 to 20 to 10 to 5 to 2 to 1 in seven reads.', svg: db6AS2() }],
            },
            {
              q: 'A 20-season archive carries 20,000 fee rows. How many pages does its fee table fill, and how many rows sit on the last page?',
              solution: [
                'Sol. Split: the page count is a ceiling over rows per page.',
                'Take 20000 / 127 = 157.48 pages.',
                'Now, ceil: 158 pages — the last page carries 20000 − 157 × 127 = 20000 − 19939 = 61 rows.',
                'So, the 20-season fee table doubles the archive’s fee span from 79 to 158 pages.',
              ],
              answer: '158 pages (the last holds 61 rows)',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The pool is 64 pages and the job makes 5 passes over the 79-page fee table. Account for all 395 reads, then state the saving a 79-page pool buys.',
              solution: [
                'Sol. Split: with 79 pages cycling through 64 slots, nothing survives a pass.',
                'Take pass 1: 79 reads, the pool ends holding the last 64 pages seen.',
                'Now, passes 2 through 5: every page’s next visit is 79 pages away — beyond the pool — so each pass re-reads all 79.',
                'So, the total is 5 × 79 = 395 reads.',
                'Check the big pool: at 79 slots the whole table stays resident, passes 2 to 5 are free, total 79 reads.',
                'Hence the pool law saves 395 − 79 = 316 reads.',
              ],
              answer: '395 reads at pool 64; 79 at pool 79+; 316 saved',
              figures: [{ caption: 'The pool ledger, pass by pass: 395 reads when 79 pages cycle through 64 slots, 79 reads when the table fits, 316 saved.', svg: db6AS3() }],
            },
            {
              q: 'Explain why a single scan shows a zero percent hit rate at any pool size, and what that means for designing the weekly five-pass job.',
              solution: [
                'Sol. Split: a hit needs a REPEAT visit inside the pool’s lifetime.',
                'Take one pass: each of the 79 pages is touched once — no repeats, so every read misses regardless of pool size.',
                'Now, the saving appeared only across passes (395 vs 79), which is repetition, not locality inside one scan.',
                'So, for the job the honest fix is capacity: make the pool hold the whole working set (79 pages) and the repetition is free.',
                'Hence scan hit rate 0 always; the 316-read saving is a working-set fit, not a scan property.',
              ],
              answer: '0% within a scan; savings need repetition or a pool that fits the table',
            },
            {
              q: 'Cara moves city. Walk the update on the archive and on the old ledger, and price both in page I/Os.',
              solution: [
                'Sol. Split: the archive stores mcity once; the ledger stored it per slip.',
                'Take the archive: find the member page holding m3 (1 read), rewrite her 36-byte row in place, write the page (1 write) — 2 I/Os.',
                'Now, the ledger: Cara’s city rode on 2 of the 5 slips — both rows must change (chapter 5’s 2-row walk), each on its page.',
                'So, the normalized design also removed the missed-row hazard: one row cannot contradict another that no longer exists.',
                'Hence archive 2 I/Os vs the ledger’s multi-row walk — the dividend priced in milliseconds.',
              ],
              answer: 'archive: 2 I/Os (1 read + 1 write in place); the ledger walked 2 rows',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Prove the pool ledger rule: k passes over an n-page table with an n-page pool cost n reads in total, while with a pool smaller than n they cost k · n reads.',
              solution: [
                'Sol. Split: the rule turns on whether the working set survives between passes.',
                'Take pool at least n: pass 1 reads all n pages; the table stays resident; passes 2 through k find every page — 0 further reads.',
                'Now, pool smaller than n: page p’s next visit comes n reads later (next pass), but fewer than n pages have passed through the pool, so p was evicted — every request misses.',
                'So, reads = k × n in the small-pool case and n in the fit case; the difference is (k − 1) × n = 4 × 79 = 316 here.',
                'Hence the rule, verified on the club’s own numbers: 395 reads at pool 64, 79 at pool 79 or more.',
              ],
              answer: 'pool ≥ n: n reads total; pool < n: k·n reads; here 79 vs 395, saving (k−1)·n = 316',
            },
            {
              q: 'Derive the transfer rate at which the sequential sweep over 79 pages stops beating 79 random reads.',
              solution: [
                'Sol. Split: the sweep wins while S + n·t < n·S.',
                'Take the inequality: 8 + 79t < 632, so t < 624 / 79 = 7.9 ms per page.',
                'Now, translate: a 4096-byte page transferring in 7.9 ms corresponds to about 518,000 bytes per second — call it 0.52 MB/s.',
                'So, the sweep wins on any disk transferring faster than about 0.52 MB/s — the club’s 100 MB/s disk beats the crossover by roughly 193 times.',
                'Hence the crossover is absurdly low: sequential dominance is not a fast-disk luxury but a property of how little the bytes cost compared with the arm.',
              ],
              answer: 'sweep wins while t < 624/79 ≈ 7.9 ms/page (~0.52 MB/s) — the 100 MB/s disk clears it ~193x',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Redesign the fee record as variable-width: each field carries a 1-byte length prefix and stores only the characters it needs. Using the archive’s actual title lengths (Sahib 5, Ravan 5, Vastra 6), price the average record and its page cost against the fixed 32-byte layout, and name what the fixed layout buys with its 8 bytes of slack.',
              solution: [
                'Sol. Split: fixed width trades bytes for computability; variable width trades computability for bytes.',
                'Take the fee record’s fields: slip 4, mid 4, amount 4, paid_on 4 are fixed by their types — only ftitle varies (5 or 6 characters plus a 1-byte length).',
                'Now, the widths: ftitle costs 6 or 7 bytes instead of 16, so a record is 22 or 23 bytes — average 22.5.',
                'So, by the widest row: floor(4072 / 23) = 177 records; by the average: floor(4072 / 22.5) = 181.',
                'Check the honest accounting: variable width must also store a slot directory (2 bytes per slot) to find rows whose offsets vary — 180 slots cost 360 bytes, cutting capacity to floor((4072 − 360) / 23) = 161.',
                'Hence the fixed 32-byte layout’s 127 rows with computed offsets is within about 21 percent of the variable layout’s 161 — and it finds any row by arithmetic, not by directory walk. The slack was the cheap half of the contract.',
              ],
              answer: 'variable ≈ 161-181 rows/page after the directory tax vs 127 fixed — the fixed layout’s computed offsets are worth the slack',
            },
            {
              q: 'The federation’s shared archive holds 200,000 fee rows (20 clubs × 10 seasons). Design its storage: page count with the 127-row layout, and the fraction of the archive’s pages the fee table consumes if the other tables scale tenfold (member 4,000 rows, film 1,200 rows, hallinfo 30 rows).',
              solution: [
                'Sol. Split: price each table at the same record widths.',
                'Take the fee table: 200000 / 127 = 1574.8, so 1575 pages.',
                'Now, member: 4000 × 36 = 144,000 bytes / 4072 = 35.36, so 36 pages; film: 1200 × 36 = 43,200 / 4072 = 10.6, so 11 pages; hallinfo: 30 × 26 = 780 bytes, so 1 page.',
                'So, the archive totals 1575 + 36 + 11 + 1 = 1623 pages = 6,647,808 bytes = 6492.0 KiB — about 6.34 MiB.',
                'Check the fee share: 1575 / 1623 = 97.0 percent — at federation scale the fee table IS the archive.',
                'Hence the design target for the next lesson’s index: make lookups over 1575 pages cost a constant handful of reads.',
              ],
              answer: 'fee 1575 pages; archive 1623 pages ≈ 6.34 MiB; the fee table is 97.0% of it',
            },
          ],
        },
      ],
    },
  ],
}

export { lessonDb6A }
